"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { ResetIcon } from "./icons";
import {
  CodeBlock,
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  Tone,
  useFlags,
} from "./sim-kit";

// Todo se mide en centímetros: 1 unidad del dibujo = 1 cm de patio.
const W = 340;
const H = 200;
const BODY = 6.5; // radio con el que el carrito toca las cosas
const NOSE = 8; // del centro del carrito al sensor
const DT = 0.02; // segundos por paso
const PING = 0.06; // el sensor mide cada 60 ms
const DECEL = 90; // cm/s² al frenar
const ACCEL = 160; // cm/s² al arrancar
const BACK_SPEED = 20; // cm/s al retroceder
const BACK_TIME = 0.4; // s
const PAUSE = 0.15; // s quieto antes de retroceder
const SPIN = 200; // grados por segundo al girar
const END = 240; // s que dura la prueba
const TICK = 40; // ms entre cuadros
const CELL = 10; // el patio se cuenta en cuadros de 10 cm
const COLS = W / CELL;
const ROWS = H / CELL;
const SEE = 18; // el carrito «pisa» lo que está a menos de 18 cm
const GOAL = 60; // % del patio que cuenta como recorrido
const STALL = 20; // s sin terreno nuevo = está repitiendo camino

const RAD = Math.PI / 180;
const CONE = 25; // el sensor ve unos 25° a cada lado
const RAYS = [-CONE, -CONE / 2, 0, CONE / 2, CONE].map((deg) => deg * RAD);
const FRONT = Math.cos(35 * RAD);

type Obstacle = { x: number; y: number; r: number; kind: "stone" | "bucket" };
const OBSTACLES: Obstacle[] = [
  { x: 96, y: 62, r: 13, kind: "stone" },
  { x: 178, y: 128, r: 15, kind: "bucket" },
  { x: 258, y: 58, r: 12, kind: "stone" },
  { x: 60, y: 150, r: 9, kind: "stone" },
];

// Cuadros del patio a los que el carrito puede llegar (los que no tapa un obstáculo).
const REACH = Array.from({ length: COLS * ROWS }, (_, k) => {
  const px = (k % COLS) * CELL + CELL / 2;
  const py = Math.floor(k / COLS) * CELL + CELL / 2;
  return !OBSTACLES.some((o) => Math.hypot(o.x - px, o.y - py) < o.r);
});
const REACH_TOTAL = REACH.filter(Boolean).length;

type Turn = "same" | "alt" | "rand";
type Mode = "go" | "brake" | "pause" | "back" | "turn";
type Params = { pwm: number; limit: number; angle: number; turn: Turn };
type Sim = {
  x: number;
  y: number;
  a: number;
  v: number;
  mode: Mode;
  timer: number;
  ping: number;
  d: number;
  turnLeft: number;
  dir: number;
  flip: number;
  t: number;
  crashes: number;
  lastCrash: number;
  seen: Uint8Array;
  count: number;
  lastNew: number;
  seed: number;
  trail: string;
  tx: number;
  ty: number;
};

/** Velocidad del carrito, en cm/s, para cada valor de PWM. Con menos de 70 los motores no arrancan. */
const speedOf = (pwm: number) => (pwm - 70) * 0.35;
/** Distancia para detenerse: lo que avanza hasta la próxima medida más lo que resbala frenando. */
const stopDistance = (v: number) => v * PING + (v * v) / (2 * DECEL);
const coverage = (sim: Sim) => Math.round((sim.count / REACH_TOTAL) * 100);

const fresh = (seed: number): Sim => ({
  x: 40,
  y: 100,
  a: 0,
  v: 0,
  mode: "go",
  timer: 0,
  ping: 0,
  d: 400,
  turnLeft: 0,
  dir: 1,
  flip: 1,
  t: 0,
  crashes: 0,
  lastCrash: -9,
  seen: new Uint8Array(COLS * ROWS),
  count: 0,
  lastNew: 0,
  seed,
  trail: "40,100",
  tx: 40,
  ty: 100,
});

// Azar repetible: el mismo número de prueba da siempre el mismo recorrido.
function random(sim: Sim) {
  sim.seed = (sim.seed + 0x6d2b79f5) | 0;
  let n = Math.imul(sim.seed ^ (sim.seed >>> 15), 1 | sim.seed);
  n = (n + Math.imul(n ^ (n >>> 7), 61 | n)) ^ n;
  return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
}

/** Lo que mide el HC-SR04: lo más cercano dentro de su cono, sea pared u obstáculo. */
function sonar(x: number, y: number, a: number) {
  const sx = x + Math.cos(a) * NOSE;
  const sy = y + Math.sin(a) * NOSE;
  let best = 400;
  for (const offset of RAYS) {
    const dx = Math.cos(a + offset);
    const dy = Math.sin(a + offset);
    let d = 400;
    if (dx > 1e-6) d = Math.min(d, (W - sx) / dx);
    else if (dx < -1e-6) d = Math.min(d, -sx / dx);
    if (dy > 1e-6) d = Math.min(d, (H - sy) / dy);
    else if (dy < -1e-6) d = Math.min(d, -sy / dy);
    for (const o of OBSTACLES) {
      const ox = o.x - sx;
      const oy = o.y - sy;
      const along = ox * dx + oy * dy;
      const inside = ox * ox + oy * oy - o.r * o.r;
      const disc = along * along - inside;
      if (disc < 0) continue;
      const hit = along - Math.sqrt(disc);
      if (hit >= 0) d = Math.min(d, hit);
      else if (inside < 0) d = 0;
    }
    best = Math.min(best, d);
  }
  return Math.max(0, best);
}

/** Saca al carrito de paredes y obstáculos. Un golpe de frente es un choque; un roce de costado solo lo desvía. */
function contact(x: number, y: number, heading: number) {
  const hx = Math.cos(heading);
  const hy = Math.sin(heading);
  let frontal = false;
  for (const o of OBSTACLES) {
    const dx = x - o.x;
    const dy = y - o.y;
    const d = Math.hypot(dx, dy);
    if (d >= o.r + BODY) continue;
    if ((-dx * hx - dy * hy) / d > FRONT) frontal = true;
    x = o.x + (dx / d) * (o.r + BODY);
    y = o.y + (dy / d) * (o.r + BODY);
  }
  if (x < BODY) {
    if (-hx > FRONT) frontal = true;
    x = BODY;
  }
  if (x > W - BODY) {
    if (hx > FRONT) frontal = true;
    x = W - BODY;
  }
  if (y < BODY) {
    if (-hy > FRONT) frontal = true;
    y = BODY;
  }
  if (y > H - BODY) {
    if (hy > FRONT) frontal = true;
    y = H - BODY;
  }
  return { x, y, frontal };
}

function advance(sim: Sim, params: Params, steps: number): Sim {
  if (sim.t >= END) return sim;
  const s = { ...sim };
  const target = speedOf(params.pwm);
  let ownSeen = false;
  for (let i = 0; i < steps && s.t < END; i++) {
    s.t += DT;
    s.ping += DT;
    if (s.ping >= PING) {
      s.ping -= PING;
      s.d = sonar(s.x, s.y, s.a);
      if (s.mode === "go" && s.d < params.limit) s.mode = "brake";
    }

    let move = 0;
    if (s.mode === "go") {
      s.v = Math.min(target, s.v + ACCEL * DT);
      move = s.v * DT;
    } else if (s.mode === "brake") {
      s.v = Math.max(0, s.v - DECEL * DT);
      move = s.v * DT;
      if (s.v === 0) {
        s.mode = "pause";
        s.timer = PAUSE;
      }
    } else if (s.mode === "pause") {
      s.timer -= DT;
      if (s.timer <= 0) {
        s.mode = "back";
        s.timer = BACK_TIME;
      }
    } else if (s.mode === "back") {
      move = -BACK_SPEED * DT;
      s.timer -= DT;
      if (s.timer <= 0) {
        s.mode = "turn";
        if (params.turn === "same") s.dir = 1;
        else if (params.turn === "alt") {
          s.dir = s.flip;
          s.flip = -s.flip;
        } else s.dir = random(s) < 0.5 ? 1 : -1;
        s.turnLeft =
          params.turn === "rand"
            ? params.angle * (0.5 + random(s))
            : params.angle;
      }
    } else {
      const step = Math.min(s.turnLeft, SPIN * DT);
      s.a += s.dir * step * RAD;
      s.turnLeft -= step;
      if (s.turnLeft <= 1e-6) {
        s.mode = "go";
        s.ping = PING;
      }
    }

    if (move !== 0) {
      const hit = contact(
        s.x + Math.cos(s.a) * move,
        s.y + Math.sin(s.a) * move,
        move > 0 ? s.a : s.a + Math.PI,
      );
      if (!hit.frontal) {
        s.x = hit.x;
        s.y = hit.y;
      } else if (move > 0) {
        if (s.t - s.lastCrash > 0.5) s.crashes += 1;
        s.lastCrash = s.t;
        s.v = 0;
        s.mode = "pause";
        s.timer = 0.3;
      } else {
        s.timer = 0; // topó algo por detrás: deja de retroceder
      }
    }

    const ci = Math.floor(s.x / CELL);
    const cj = Math.floor(s.y / CELL);
    for (let j = cj - 2; j <= cj + 2; j++) {
      for (let k = ci - 2; k <= ci + 2; k++) {
        if (k < 0 || j < 0 || k >= COLS || j >= ROWS) continue;
        const cell = j * COLS + k;
        if (s.seen[cell] || !REACH[cell]) continue;
        const cx = k * CELL + CELL / 2;
        const cy = j * CELL + CELL / 2;
        if (Math.hypot(cx - s.x, cy - s.y) >= SEE) continue;
        if (!ownSeen) {
          s.seen = s.seen.slice();
          ownSeen = true;
        }
        s.seen[cell] = 1;
        s.count += 1;
        s.lastNew = s.t;
      }
    }

    if (Math.hypot(s.x - s.tx, s.y - s.ty) >= 8) {
      s.tx = s.x;
      s.ty = s.y;
      s.trail += ` ${s.x.toFixed(0)},${s.y.toFixed(0)}`;
    }
  }
  return s;
}

const num = (value: number | string) => (
  <span className="ap-code-num">{value}</span>
);

function Stone({ x, y, r }: Obstacle) {
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx={r}
        ry={r * 0.94}
        fill="#9b978c"
        stroke="var(--ap-ink)"
        strokeWidth="1.2"
      />
      <ellipse
        cx={x - r * 0.25}
        cy={y - r * 0.3}
        rx={r * 0.45}
        ry={r * 0.3}
        fill="#c2beb2"
        opacity="0.8"
      />
    </g>
  );
}

function Bucket({ x, y, r }: Obstacle) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="#3f7fa6"
        stroke="var(--ap-ink)"
        strokeWidth="1.2"
      />
      <circle cx={x} cy={y} r={r - 3.5} fill="#8fc4dc" />
      <path
        d={`M${x - r + 1} ${y} Q${x} ${y - r * 1.25} ${x + r - 1} ${y}`}
        fill="none"
        stroke="var(--ap-ink)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>
  );
}

export default function RoverSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    pwm: 230,
    limit: 12,
    angle: 90,
    turn: "same",
  });
  const [fast, setFast] = useState(false);
  const [sim, setSim] = useState<Sim>(() => fresh(1));
  const report = useFlags(onFlags);
  const runs = useRef(1);

  const live = useRef({ params, steps: 4 });
  useEffect(() => {
    live.current = { params, steps: fast ? 12 : 4 };
  }, [params, fast]);

  useEffect(() => {
    const timer = setInterval(
      () =>
        setSim((previous) =>
          advance(previous, live.current.params, live.current.steps),
        ),
      TICK,
    );
    return () => clearInterval(timer);
  }, []);

  const { pwm, limit, angle, turn } = params;
  const percent = coverage(sim);
  const stalled = sim.t - sim.lastNew;
  const looping = stalled >= STALL && percent < GOAL;

  useEffect(() => {
    const achieved: string[] = [];
    if (sim.t >= 30 && sim.crashes === 0) {
      if (pwm >= 200) achieved.push("safe-30");
      if (pwm >= 250) achieved.push("full-speed");
    }
    if (looping) achieved.push("loop");
    if (percent >= GOAL && sim.crashes === 0) achieved.push("explore");
    report([], achieved);
  }, [sim, pwm, looping, percent, report]);

  // Cada prueba empieza de cero y con otro azar, para que la cuenta sea limpia.
  const restart = () => {
    runs.current += 1;
    setSim(fresh(runs.current));
  };
  const change = (patch: Partial<Params>) => {
    setParams({ ...params, ...patch });
    restart();
  };

  const speed = Math.round(speedOf(pwm));
  const needed = Math.ceil(stopDistance(speedOf(pwm)));
  const late = needed > limit;
  const done = sim.t >= END;
  const seeing = sim.mode !== "go";
  const crashed = sim.t - sim.lastCrash < 0.6;
  const reading = Math.min(400, Math.round(sim.d));
  const seconds = Math.floor(sim.t);

  let status: { tone: Tone; text: string };
  if (done) {
    status =
      sim.crashes > 0
        ? {
            tone: "danger",
            text: t(
              "Fin de la prueba: {n} choques. Baja la velocidad o frena desde más lejos.",
              { n: sim.crashes },
            ),
          }
        : percent >= GOAL
          ? {
              tone: "ok",
              text: t(
                "Fin de la prueba: recorrió el {c} % del patio sin chocar.",
                { c: percent },
              ),
            }
          : {
              tone: "warn",
              text: t(
                "Fin de la prueba sin choques, pero solo recorrió el {c} % del patio.",
                { c: percent },
              ),
            };
  } else if (sim.t - sim.lastCrash < 2.5) {
    status = {
      tone: "danger",
      text: t(
        "¡Chocó! A {v} cm/s necesita {x} cm para detenerse y recién frena a {l} cm.",
        { v: speed, x: needed, l: limit },
      ),
    };
  } else if (looping || (stalled >= 10 && percent < GOAL)) {
    status = {
      tone: "warn",
      text: t("Hace {s} s que no pisa terreno nuevo: repite el mismo camino.", {
        s: Math.floor(stalled),
      }),
    };
  } else if (sim.crashes > 0) {
    status = {
      tone: "danger",
      text: t(
        "Lleva {n} choques. Para frenar a tiempo, baja la velocidad o sube la distancia.",
        { n: sim.crashes },
      ),
    };
  } else if (percent >= GOAL) {
    status = {
      tone: "ok",
      text: t("¡Bien! Ya recorrió el {c} % del patio sin chocar.", {
        c: percent,
      }),
    };
  } else {
    status = {
      tone: "ok",
      text: t("El sensor ve {d} cm. Frena si ve menos de {l} cm.", {
        d: reading,
        l: limit,
      }),
    };
  }

  const coneEnd = (deg: number) =>
    `${(NOSE + Math.cos(deg * RAD) * limit).toFixed(1)} ${(Math.sin(deg * RAD) * limit).toFixed(1)}`;
  const turnCall =
    turn === "same"
      ? "girarDerecha"
      : turn === "alt"
        ? "girarAlternando"
        : "girarAlAzar";
  const active = sim.mode === "go" ? 1 : sim.mode === "turn" ? 3 : 2;

  return (
    <SimFrame
      title={t("El patio")}
      caption={`${t("Choques")}: ${sim.crashes} · ${t("Patio")}: ${percent} %`}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="-10 -10 360 220"
            role="img"
            aria-label={t(
              "Patio visto desde arriba con piedras y un balde. El carrito lleva {s} s, {n} choques y recorrió el {c} % del patio.",
              { s: seconds, n: sim.crashes, c: percent },
            )}
          >
            <rect
              x="-10"
              y="-10"
              width="360"
              height="220"
              rx="8"
              fill="#b98a5e"
            />
            <path
              d="M-10 0 H350 M-10 200 H350 M0 -10 V210 M340 -10 V210"
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
              opacity="0.35"
            />
            <rect x="0" y="0" width={W} height={H} fill="#ecdcbc" />
            <polyline
              points={sim.trail}
              fill="none"
              stroke="var(--ap-teal)"
              strokeWidth={SEE * 2}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.2"
            />
            <polyline
              points={sim.trail}
              fill="none"
              stroke="var(--ap-teal-strong)"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.55"
            />
            {OBSTACLES.map((o) =>
              o.kind === "bucket" ? (
                <Bucket key={o.x} {...o} />
              ) : (
                <Stone key={o.x} {...o} />
              ),
            )}

            <g
              transform={`translate(${sim.x.toFixed(1)} ${sim.y.toFixed(1)}) rotate(${(sim.a / RAD).toFixed(1)})`}
            >
              <path
                d={`M${NOSE} 0 L${coneEnd(-CONE)} A${limit} ${limit} 0 0 1 ${coneEnd(CONE)} Z`}
                fill={seeing ? "var(--ap-red)" : "var(--ap-orange)"}
                opacity={seeing ? 0.34 : 0.22}
                stroke={seeing ? "var(--ap-red)" : "var(--ap-orange)"}
                strokeWidth="0.8"
              />
              <rect
                x="-6"
                y="-9.500"
                width="9"
                height="3.500"
                rx="1.2"
                fill="var(--ap-ink)"
              />
              <rect
                x="-6"
                y="6"
                width="9"
                height="3.500"
                rx="1.2"
                fill="var(--ap-ink)"
              />
              <rect
                x="-9"
                y="-6.500"
                width="17"
                height="13"
                rx="2.500"
                fill="#d19a58"
                stroke="var(--ap-ink)"
                strokeWidth="1.2"
              />
              <rect
                x="-6.500"
                y="-3.500"
                width="7"
                height="7"
                rx="1"
                fill="var(--ap-teal)"
              />
              <rect
                x="4.500"
                y="-5"
                width="3"
                height="10"
                rx="0.800"
                fill="#2f6fb5"
              />
              <circle cx="6" cy="-2.500" r="1.500" fill="#dfe6ee" />
              <circle cx="6" cy="2.500" r="1.500" fill="#dfe6ee" />
              {crashed && (
                <path
                  d="M11 0 l5 -2 l-3 -4 l5 1 l1 -5 l3 4 l4 -3 l-1 5 l5 1 l-4 3 l3 4 l-5 -1 l-1 5 l-3 -4 l-4 3 l1 -5 Z"
                  fill="var(--ap-red)"
                  stroke="var(--ap-ink)"
                  strokeWidth="0.8"
                />
              )}
            </g>
            <rect
              x="298"
              y="4"
              width="38"
              height="16"
              rx="5"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1"
              opacity="0.92"
            />
            <text
              x="317"
              y="15.500"
              textAnchor="middle"
              className="ap-sim-tick"
              style={{ fill: "var(--ap-ink)" }}
            >
              {seconds} s
            </text>
          </svg>
          <CodeBlock
            label={t("Programa del carrito")}
            active={done ? null : active}
            lines={[
              <>d = medir();</>,
              <>
                if (d &gt; {num(limit)}) avanzar({num(pwm)});
              </>,
              <>
                else {"{"} parar(); retroceder({num(400)});
              </>,
              <>
                {"  "}
                {turnCall}({num(angle)}); {"}"}
              </>,
            ]}
          />
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Cómo gira")}
          value={turn}
          onChange={(value) => change({ turn: value })}
          options={[
            { value: "same", label: t("Igual") },
            { value: "alt", label: t("Alterna") },
            { value: "rand", label: t("Al azar") },
          ]}
        />
      </div>
      <div className="ap-sim-controls">
        <Slider
          label={t("Velocidad")}
          display={`PWM ${pwm}`}
          min={100}
          max={255}
          step={5}
          value={pwm}
          onChange={(value) => change({ pwm: value })}
        />
        <Slider
          label={t("Frena a")}
          display={`${limit} cm`}
          min={5}
          max={50}
          value={limit}
          onChange={(value) => change({ limit: value })}
        />
        <Slider
          label={t("Giro")}
          display={`${angle}°`}
          min={30}
          max={180}
          step={15}
          value={angle}
          onChange={(value) => change({ angle: value })}
        />
        <div
          className="ap-sim-formula"
          style={{ margin: 0, alignSelf: "center" }}
        >
          {speed} cm/s → {t("frena en")}{" "}
          <b className={late ? "is-danger" : "is-ok"}>
            ≈&nbsp;{needed}&nbsp;cm
          </b>
        </div>
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Velocidad del reloj")}
          value={fast ? "fast" : "normal"}
          onChange={(value) => setFast(value === "fast")}
          options={[
            { value: "normal", label: t("Normal") },
            { value: "fast", label: t("Rápido") },
          ]}
        />
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-label={t("Reiniciar la prueba")}
          onClick={restart}
        >
          <ResetIcon width={16} height={16} /> {t("Reiniciar")}
        </button>
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
