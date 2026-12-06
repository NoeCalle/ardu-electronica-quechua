"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { ResetIcon } from "./icons";
import {
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  Tone,
  useFlags,
  ProbePoints,
  pwmWave,
} from "./sim-kit";

// --- modelo
const STEPS = 288; // pasos de 5 minutos, de 04:00 a 04:00
const HENS = 5;
const DAWN = 5; // hora en que empieza a clarear
const DUSK = 18.3; // hora en que se va la última luz
const CLOUD = [108, 111]; // 13:00–13:15: un nubarrón tapa el sol
const TORCH = [210, 212]; // 21:30–21:40: alguien alumbra con linterna
const FOX_FROM = 186; // 19:30: el zorro empieza a rondar
const FOX_UNTIL = 12; // 05:00: el zorro se va
const SIX = 24; // paso de las 06:00
// Hora a la que cada gallina vuelve sola: de 17:20 a 18:05.
const HEN_HOME = [160, 162, 164, 166, 169];

type Hen = "in" | "out" | "wait" | "lost";
type Params = {
  open: number; // abrir por encima de (lectura del LDR)
  close: number; // cerrar por debajo de
  wait: number; // pasos seguidos que debe durar el cambio de luz
};
type Sim = {
  step: number;
  day: boolean; // lo que cree el programa
  count: number;
  target: number; // 1 abierta, 0 cerrada
  pos: number; // posición real de la puerta
  moves: number;
  hens: Hen[];
  fox: boolean; // ¿entró el zorro?
  firstOpen: number | null;
  cloudClose: boolean;
};

const hourOf = (step: number) => 4 + step / 12;

function baseLight(hour: number) {
  const h = hour >= 24 ? hour - 24 : hour;
  if (h <= DAWN || h >= DUSK) return 20;
  const sun = Math.sin((Math.PI * (h - DAWN)) / (DUSK - DAWN));
  return 20 + 950 * Math.pow(sun, 0.8);
}

/** Lectura del LDR (0–1023): sube con el sol y tiembla un poco con cada nube. */
function light(step: number) {
  const base = baseLight(hourOf(step));
  const wobble =
    (35 * Math.sin(step * 2.4) + 20 * Math.sin(step * 5.3 + 1)) *
    Math.min(1, Math.max(0, (base - 30) / 100));
  let value = base + wobble;
  if (step >= CLOUD[0] && step < CLOUD[1]) value = 180 + 10 * Math.sin(step);
  if (step >= TORCH[0] && step < TORCH[1]) value = 450;
  return Math.round(Math.max(0, Math.min(1023, value)));
}

function fresh(): Sim {
  return {
    step: 0,
    day: false,
    count: 0,
    target: 0,
    pos: 0,
    moves: 0,
    hens: Array<Hen>(HENS).fill("in"),
    fox: false,
    firstOpen: null,
    cloudClose: false,
  };
}

function advance(sim: Sim, params: Params, manual = false): Sim {
  if (sim.step >= STEPS) return sim;
  const step = sim.step;
  const reading = light(step);
  let { day, count, target, moves, firstOpen, cloudClose } = sim;

  // El programa: cuenta cuánto tiempo seguido la luz contradice lo que cree.
  if (reading > params.open && !day) count++;
  else if (reading < params.close && day) count++;
  else count = 0;
  if (count > params.wait) {
    day = !day;
    target = day ? 1 : 0;
    moves++;
    count = 0;
    if (!day && step >= CLOUD[0] && step <= CLOUD[1] + 6) cloudClose = true;
  }
  if (manual) {
    target = target ? 0 : 1;
    moves++;
  }
  if (target === 1 && firstOpen === null) firstOpen = step;

  // El servo mueve la puerta despacio.
  const pos = Math.max(
    0,
    Math.min(1, sim.pos + Math.sign(target - sim.pos) * 0.5),
  );
  const open = pos > 0.3;
  const foxAround = step >= FOX_FROM || step < FOX_UNTIL;
  const hens = sim.hens.map((hen, index): Hen => {
    if (
      hen === "in" &&
      open &&
      reading > 150 &&
      step < HEN_HOME[0] &&
      step >= 12 + index
    )
      return "out";
    if (hen === "out" && step >= HEN_HOME[index]) return open ? "in" : "wait";
    if (hen === "wait" && open) return "in";
    if (hen === "wait" && step >= FOX_FROM) return "lost";
    return hen;
  });
  return {
    step: step + 1,
    day,
    count,
    target,
    pos,
    moves,
    hens,
    fox: sim.fox || (foxAround && open),
    firstOpen,
    cloudClose,
  };
}
// --- fin modelo

const PRESSED = {
  background: "var(--ap-teal-soft)",
  borderColor: "var(--ap-teal)",
};
const HEN_TONES = ["#f6f3ea", "#c98a4b", "#3d3a36", "#e2b96b", "#a8552f"];
const HEN_FIELD = [182, 208, 236, 262, 292];

function clock(step: number) {
  const total = 240 + Math.min(step, STEPS) * 5;
  return `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function HenShape({ x, tone }: { x: number; tone: string }) {
  return (
    <g
      transform={`translate(${x} 146)`}
      stroke="var(--ap-ink)"
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <path
        d="M-2 -3 V0 M2 -3 V0"
        fill="none"
        stroke="var(--ap-orange)"
        strokeWidth="1.3"
      />
      <path d="M-5 -10 l-5 -4 l1 7 Z" fill={tone} />
      <ellipse cx="0" cy="-7" rx="6.500" ry="4.800" fill={tone} />
      <circle cx="6" cy="-13" r="3" fill={tone} />
      <circle cx="6" cy="-16.500" r="1.400" fill="var(--ap-red)" />
      <path d="M8.800 -13.500 l3 1 l-3 1 Z" fill="var(--ap-amber)" />
    </g>
  );
}

function FoxShape({ x }: { x: number }) {
  return (
    <g
      transform={`translate(${x} 146) scale(-1 1)`}
      stroke="var(--ap-ink)"
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <path d="M-5 -3 V0 M6 -3 V0" fill="none" strokeWidth="1.300" />
      <path d="M-9 -7 q-9 -6 -14 1 q7 4 14 2 Z" fill="var(--ap-orange)" />
      <path d="M-23 -6 q2 -3 5 -2 l-1 3 Z" fill="#f6f3ea" />
      <ellipse cx="0" cy="-7" rx="10" ry="4.500" fill="var(--ap-orange)" />
      <path
        d="M7 -9 l2 -8 l3 4 l3 -4 l1 7 l6 4 l-8 2 Z"
        fill="var(--ap-orange)"
      />
    </g>
  );
}

export default function CoopSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    open: 400,
    close: 400,
    wait: 0,
  });
  const [sim, setSim] = useState<Sim>(fresh);
  const report = useFlags(onFlags);

  const live = useRef(params);
  useEffect(() => {
    live.current = params;
  }, [params]);
  const pressed = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const manual = pressed.current;
      pressed.current = false;
      setSim((previous) => advance(previous, live.current, manual));
    }, 60);
    return () => clearInterval(timer);
  }, []);

  const done = sim.step >= STEPS;
  const inside = sim.hens.filter((hen) => hen === "in").length;
  const outsideAtNight = sim.hens.filter(
    (hen) => hen === "wait" || hen === "lost",
  ).length;
  const safe = done && !sim.fox && inside === HENS;

  useEffect(() => {
    const achieved: string[] = [];
    if (sim.moves >= 6) achieved.push("dance");
    if (safe) {
      achieved.push("all-safe");
      if (sim.moves === 2) achieved.push("two-moves");
      if (sim.firstOpen !== null && sim.firstOpen < SIX) achieved.push("early");
    }
    report([], achieved);
  }, [sim, safe, report]);

  // Cambiar el programa empieza un día nuevo: así la comparación es justa.
  const update = (patch: Partial<Params>) => {
    setParams({ ...params, ...patch });
    setSim(fresh());
  };

  const step = Math.min(sim.step, STEPS - 1);
  const hour = hourOf(step) % 24;
  const reading = light(step);
  const open = sim.pos > 0.3;
  const isDay = hour > DAWN && hour < DUSK;
  const dayPhase = (hour - DAWN) / (DUSK - DAWN);
  const moonPhase =
    hour >= DUSK
      ? (hour - DUSK) / (24 - DUSK + DAWN)
      : (hour + 24 - DUSK) / (24 - DUSK + DAWN);
  const skyX = 20 + (isDay ? dayPhase : moonPhase) * 300;
  const skyY =
    52 - Math.sin(Math.PI * (isDay ? dayPhase : moonPhase)) * (isDay ? 38 : 34);
  const cloud = step >= CLOUD[0] - 2 && step < CLOUD[1] + 2;
  const cloudOver = step >= CLOUD[0] && step < CLOUD[1];
  const torch = step >= TORCH[0] && step < TORCH[1];
  const night =
    (1 - Math.min(1, baseLight(hourOf(step)) / 380)) * 0.72 +
    (cloudOver ? 0.22 : 0);
  const foxAround = step >= FOX_FROM || step < FOX_UNTIL;
  const doorY = 114 - 32 * sim.pos;
  const time = clock(sim.step);
  const waitMin = params.wait * 5;

  let status: { tone: Tone; text: string };
  if (done) {
    const summary = t(
      "Día terminado: la puerta se movió {n} veces · {g} de 5 gallinas adentro.",
      { n: sim.moves, g: inside },
    );
    const problems = [
      sim.fox && t("El zorro entró."),
      outsideAtNight > 0 &&
        t("{n} gallinas pasaron la noche afuera.", { n: outsideAtNight }),
      !sim.fox &&
        outsideAtNight === 0 &&
        sim.moves > 2 &&
        t("Se salvaron, pero la puerta se movió de más."),
    ].filter(Boolean);
    status =
      problems.length === 0
        ? { tone: "ok", text: `${summary} ${t("¡Todas a salvo!")}` }
        : {
            tone: sim.fox || outsideAtNight > 0 ? "danger" : "warn",
            text: `${summary} ${problems.join(" ")} ${t("Cambia los límites o la espera.")}`,
          };
  } else if (sim.fox && open && foxAround) {
    status = {
      tone: "danger",
      text: t("¡El zorro entró! La puerta está abierta de noche."),
    };
  } else if (outsideAtNight > 0) {
    status = {
      tone: "danger",
      text: t("La puerta cerró muy temprano: {n} gallinas quedaron afuera.", {
        n: outsideAtNight,
      }),
    };
  } else if (params.close > params.open) {
    status = {
      tone: "warn",
      text: t(
        "CERRAR es mayor que ABRIR: entre los dos límites la puerta no sabe qué hacer.",
      ),
    };
  } else if (cloudOver && !open) {
    status = {
      tone: "warn",
      text: t("Pasó un nubarrón y la puerta se cerró en pleno día."),
    };
  } else if (sim.moves >= 6) {
    status = {
      tone: "warn",
      text: t(
        "La puerta ya se movió {n} veces: baila con cada cambio de luz.",
        {
          n: sim.moves,
        },
      ),
    };
  } else if (cloudOver) {
    status = {
      tone: "ok",
      text: t("Pasa un nubarrón, pero la puerta espera y no se mueve."),
    };
  } else if (torch) {
    status = {
      tone: "ok",
      text: t("Alguien alumbra con linterna, pero la puerta espera."),
    };
  } else if (!open && isDay && reading > 150 && step < HEN_HOME[0]) {
    status = {
      tone: "idle",
      text: t(
        "Ya hay luz, pero la puerta sigue cerrada. Las gallinas esperan.",
      ),
    };
  } else if (open && step >= HEN_HOME[0] - 6) {
    status = {
      tone: "ok",
      text: t("Atardece: las gallinas vuelven solas al gallinero."),
    };
  } else if (open && !isDay) {
    status = {
      tone: "danger",
      text: t("Está oscuro y la puerta sigue abierta: el zorro puede entrar."),
    };
  } else if (open) {
    status = {
      tone: "ok",
      text: t("De día: puerta abierta, las gallinas comen afuera."),
    };
  } else {
    status = {
      tone: "ok",
      text: t("De noche: puerta cerrada, gallinas a salvo."),
    };
  }

  const chips = [
    { x: 16, label: open ? t("ABIERTA") : t("CERRADA"), on: open },
    { x: 120, label: `${t("ADENTRO")} ${inside}/${HENS}`, on: inside === HENS },
    { x: 224, label: `${t("MOVIDAS")} ${sim.moves}`, on: sim.moves <= 2 },
  ];

  return (
    <SimFrame
      title={t("Un día en el gallinero")}
      caption={t("LDR · servo · espera")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Gallinero con puerta automática. Son las {h}, el sensor de luz lee {l} y la puerta está {p}.",
              {
                h: time,
                l: reading,
                p: open ? t("abierta") : t("cerrada"),
              },
            )}
          >
            <rect x="0" y="0" width="340" height="152" rx="8" fill="#cfe7ee" />
            <circle
              cx={skyX}
              cy={skyY}
              r={isDay ? 10 : 7}
              fill={isDay ? "var(--ap-amber)" : "#f3ead2"}
            />
            <path
              d="M0 140 L40 100 L70 122 L128 74 L176 118 L230 88 L272 122 L308 98 L340 118 V140 Z"
              fill="#aebba6"
            />
            <path d="M128 74 l-10 9 l7 -1 l4 5 l5 -6 l5 2 Z" fill="#f6f3ea" />
            <rect x="0" y="140" width="340" height="12" fill="#b7a47c" />
            {cloud && (
              <path
                d="M-34 8 q-16 0 -14 -12 q2 -10 14 -8 q4 -12 18 -8 q10 -8 20 2 q14 -2 14 12 q0 14 -14 14 Z"
                transform={`translate(${skyX} ${skyY})`}
                fill="#8f98a3"
                stroke="var(--ap-ink)"
                strokeWidth="1"
              />
            )}
            <rect
              x="0"
              y="0"
              width="340"
              height="152"
              rx="8"
              fill="#1f2b3d"
              opacity={night}
            />

            {/* Gallinero de adobe */}
            <path
              d="M44 146 V92 L96 62 L148 92 V146 Z"
              fill="#c9a06e"
              className="ap-symbol"
            />
            <path
              d="M36 96 L96 60 L156 96"
              fill="none"
              stroke="#7a5536"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="82" y="114" width="28" height="32" fill="#2b2118" />
            {inside > 0 && !open && (
              <path
                d="M88 126 h2 M100 126 h2"
                stroke="var(--ap-amber)"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.7"
              />
            )}
            {/* Guías, hilo, servo y puerta */}
            <path
              d={`M96 78 V${doorY}`}
              stroke="var(--ap-ink)"
              strokeWidth="1"
              fill="none"
            />
            <rect
              x="82"
              y={doorY}
              width="28"
              height="32"
              rx="1.500"
              fill="#e8cf9c"
              className="ap-symbol ap-symbol-thin"
            />
            <path
              d={`M89 ${doorY + 2} V${doorY + 30} M96 ${doorY + 2} V${doorY + 30} M103 ${doorY + 2} V${doorY + 30}`}
              stroke="var(--ap-ink)"
              strokeWidth="0.800"
              opacity="0.35"
              fill="none"
            />
            <path
              d="M80.500 80 V146 M111.500 80 V146"
              stroke="#7a5536"
              strokeWidth="2"
              fill="none"
            />
            <rect
              x="88"
              y="70"
              width="16"
              height="9"
              rx="1.500"
              fill="#3f6fb5"
              className="ap-symbol ap-symbol-thin"
            />
            {/* LDR en el techo */}
            <path d="M138 84 V72" className="ap-symbol ap-symbol-thin" />
            <circle
              cx="138"
              cy="69"
              r="4.500"
              fill={torch ? "var(--ap-amber)" : "#e9a23b"}
              className="ap-symbol ap-symbol-thin"
            />
            <path
              d="M135.500 69 q1.200 -2.500 2.500 0 q1.300 2.500 2.500 0"
              fill="none"
              stroke="var(--ap-ink)"
              strokeWidth="0.900"
            />
            {torch && (
              <>
                <path
                  d="M250 132 L142 64 L142 76 Z"
                  fill="var(--ap-amber)"
                  opacity="0.45"
                />
                <rect
                  x="248"
                  y="128"
                  width="16"
                  height="7"
                  rx="2"
                  transform="rotate(32 250 132)"
                  fill="#6f7f8c"
                  className="ap-symbol ap-symbol-thin"
                />
              </>
            )}

            {sim.hens.map((hen, index) =>
              hen === "out" ? (
                <HenShape
                  key={index}
                  x={
                    HEN_FIELD[index] +
                    Math.round(5 * Math.sin(step / 5 + index * 2))
                  }
                  tone={HEN_TONES[index]}
                />
              ) : hen === "wait" ? (
                <HenShape
                  key={index}
                  x={120 + index * 11}
                  tone={HEN_TONES[index]}
                />
              ) : null,
            )}
            {foxAround && !done && (
              <FoxShape
                x={
                  sim.fox && open
                    ? 136
                    : 300 + Math.round(16 * Math.sin(step / 6))
                }
              />
            )}

            <rect
              x="8"
              y="8"
              width="54"
              height="22"
              rx="6"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text x="35" y="24" textAnchor="middle" className="ap-sim-value">
              {time}
            </text>
            <rect
              x="252"
              y="8"
              width="80"
              height="22"
              rx="6"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text
              x="292"
              y="23"
              textAnchor="middle"
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              LDR {reading}
            </text>

            <rect x="0" y="152" width="340" height="38" fill="var(--ap-card)" />
            <line
              x1="0"
              y1="152"
              x2="340"
              y2="152"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />
            {chips.map((chip) => (
              <g key={chip.x}>
                <rect
                  x={chip.x}
                  y="161"
                  width="100"
                  height="20"
                  rx="6"
                  fill={
                    chip.on ? "var(--ap-teal-soft)" : "var(--ap-card-strong)"
                  }
                  stroke={chip.on ? "var(--ap-teal)" : "var(--ap-line-strong)"}
                  strokeWidth="1.2"
                />
                <circle
                  cx={chip.x + 12}
                  cy="171"
                  r="3.500"
                  fill={chip.on ? "var(--ap-teal)" : "#c9c5bb"}
                />
                <text
                  x={chip.x + 56}
                  y="174"
                  textAnchor="middle"
                  className="ap-sim-chip"
                  fill="var(--ap-ink)"
                >
                  {chip.label}
                </text>
              </g>
            ))}
            <ProbePoints
              points={[
                { id: "ldr", x: 138, y: 80, v: (reading / 1023) * 5 },
                // El servo recibe un pulso cada 20 ms: de 1 ms (cerrada) a 2 ms (abierta).
                { id: "servo", x: 96, y: 66, v: pwmWave((1 + sim.pos) / 20, 50) },
                { id: "gnd", x: 66, y: 146, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Luz")} <b>{reading}</b> · {t("El programa cree")}{" "}
            <b className={sim.day === isDay ? "is-ok" : "is-warn"}>
              {sim.day ? t("día") : t("noche")}
            </b>{" "}
            · {t("Cuenta")}{" "}
            <b>
              {sim.count * 5}/{waitMin} min
            </b>
          </div>
        </>
      }
    >
      <div
        className="ap-sim-controls ap-sim-controls-single"
        style={{ gap: 10 }}
      >
        <Slider
          label={t("Abrir sobre")}
          display={String(params.open)}
          min={100}
          max={800}
          step={50}
          value={params.open}
          onChange={(value) => update({ open: value })}
        />
        <Slider
          label={t("Cerrar bajo")}
          display={String(params.close)}
          min={50}
          max={800}
          step={50}
          value={params.close}
          onChange={(value) => update({ close: value })}
        />
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Espera")}
          value={params.wait}
          onChange={(value) => update({ wait: value })}
          options={[
            { value: 0, label: "0 min" },
            { value: 2, label: "10 min" },
            { value: 4, label: "20 min" },
          ]}
        />
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          style={sim.target !== (sim.day ? 1 : 0) ? PRESSED : undefined}
          disabled={done}
          onClick={() => {
            pressed.current = true;
          }}
        >
          {t("Botón manual")}
        </button>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-label={t("Reiniciar el día")}
          title={t("Reiniciar el día")}
          onClick={() => setSim(fresh())}
        >
          <ResetIcon width={16} height={16} />
        </button>
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
