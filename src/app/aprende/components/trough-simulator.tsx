"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { ResetIcon } from "./icons";
import {
  CodeBlock,
  fmt,
  Segment,
  SimFrame,
  SimProps,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";

// --- modelo
const DT = 0.05; // horas por paso (3 minutos)
const STEPS = 480; // un día completo
const CAP = 2; // litros del bebedero
const BIDON = 5; // litros del bidón
const FILL = 0.3; // litros que da la bomba en un paso
const BOYA = 70; // % donde flota la boya
const MIN = 40; // % del nivel mínimo
const FULL = 90; // % del nivel lleno
const OVER = 0.04; // litros que se pasa la bomba antes de que la boya corte
const MAX_RUN = 8; // pasos seguidos de bomba que permite el seguro
const BURN = 20; // pasos girando en seco hasta malograrse
const DAILY = { fresh: 3.5, hot: 8 }; // litros que beben los animales en un día
const NORM = 0.15 * 24 + (0.85 * 28) / Math.PI;

type Sensor = "one" | "two";
type Weather = "fresh" | "hot";
type Params = { sensor: Sensor; weather: Weather; guard: boolean };
type Sim = {
  step: number;
  level: number; // litros en el bebedero
  bidon: number; // litros en el bidón
  pump: boolean;
  run: number; // pasos seguidos con la bomba encendida
  dry: number; // pasos seguidos girando en seco
  alarm: boolean;
  alarms: number;
  burned: boolean;
  clicks: number;
  thirst: number; // pasos con el bebedero vacío
  drunk: number;
};

const fresh = (): Sim => ({
  step: 0,
  level: 1.8,
  bidon: BIDON,
  pump: false,
  run: 0,
  dry: 0,
  alarm: false,
  alarms: 0,
  burned: false,
  clicks: 0,
  thirst: 0,
  drunk: 0,
});

// Los animales beben sobre todo de día, entre las 5:00 y las 19:00.
const activity = (hour: number) =>
  Math.max(0, Math.sin((Math.PI * (hour - 5)) / 14));

function advance(sim: Sim, params: Params): Sim {
  if (sim.step >= STEPS) return sim;
  const hour = sim.step * DT;
  const percent = (sim.level / CAP) * 100;

  let pump = sim.pump;
  if (sim.burned || sim.alarm) pump = false;
  else if (params.sensor === "one") pump = percent < BOYA;
  else if (percent < MIN) pump = true;

  let { level, bidon, run, dry, alarm, alarms, burned } = sim;
  if (pump) {
    const target =
      params.sensor === "one" ? (BOYA / 100) * CAP + OVER : (FULL / 100) * CAP;
    const moved = Math.max(0, Math.min(FILL, bidon, target - level));
    bidon -= moved;
    level += moved;
    run += 1;
    dry = bidon <= 0.001 ? dry + 1 : 0;
    if (params.sensor === "two" && level >= target - 0.001) {
      pump = false; // llegó a lleno
    } else if (params.guard && run > MAX_RUN) {
      // Demasiado tiempo bombeando sin llenar: algo anda mal.
      alarm = true;
      alarms += 1;
      pump = false;
    } else if (!params.guard && dry >= BURN) {
      burned = true;
      pump = false;
    }
  }
  if (!pump) {
    run = 0;
    dry = 0;
  }

  const want =
    ((DAILY[params.weather] * (0.15 + 0.85 * activity(hour))) / NORM) * DT;
  const sip = Math.min(level, want);
  return {
    step: sim.step + 1,
    level: level - sip,
    bidon,
    pump,
    run,
    dry,
    alarm,
    alarms,
    burned,
    clicks: sim.clicks + Number(pump !== sim.pump),
    thirst: sim.thirst + Number(want - sip > 1e-9),
    drunk: sim.drunk + sip,
  };
}
// --- fin modelo

const TROUGH_BOTTOM = 144;
const TROUGH_HEIGHT = 40;
const yOf = (percent: number) =>
  TROUGH_BOTTOM - (percent / 100) * TROUGH_HEIGHT;

// Un botón de ajuste que está activado.
const PRESSED = {
  background: "var(--ap-teal-soft)",
  borderColor: "var(--ap-teal)",
};

function Cuy({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cx="6"
        cy="0"
        rx="13"
        ry="7.500"
        fill={color}
        className="ap-symbol ap-symbol-thin"
      />
      <ellipse
        cx="-8"
        cy="-2"
        rx="6.500"
        ry="5.500"
        fill={color}
        className="ap-symbol ap-symbol-thin"
      />
      <path
        d="M-6 -7 q2 -4 5 -1"
        fill="#e9b9a6"
        className="ap-symbol ap-symbol-thin"
      />
      <circle cx="-10" cy="-3" r="1.100" fill="var(--ap-ink)" />
    </g>
  );
}

function Hen({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-2 14 V22 M5 14 V22"
        fill="none"
        stroke="var(--ap-orange)"
        strokeWidth="1.800"
        strokeLinecap="round"
      />
      <path
        d="M-12 2 Q-10 15 3 15 Q16 15 17 0 L22 -9 Q12 -5 6 -4 Q-2 -3 -6 -8 Z"
        fill="#f6f3ea"
        className="ap-symbol ap-symbol-thin"
      />
      <circle
        cx="-9"
        cy="-9"
        r="5.500"
        fill="#f6f3ea"
        className="ap-symbol ap-symbol-thin"
      />
      <path
        d="M-12 -14 q1 -4 3 -1 q2 -4 4 0 q2 -2 2 2 Z"
        fill="#d8553f"
        className="ap-symbol ap-symbol-thin"
      />
      <path d="M-14 -9 l-6 2 l6 2 Z" fill="var(--ap-amber)" />
      <circle cx="-10" cy="-10" r="1" fill="var(--ap-ink)" />
    </g>
  );
}

function clock(step: number) {
  const total = Math.min(step, STEPS - 1) * 3;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export default function TroughSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    sensor: "one",
    weather: "fresh",
    guard: true,
  });
  const [speed, setSpeed] = useState(2);
  const [sim, setSim] = useState<Sim>(fresh);
  const report = useFlags(onFlags);

  const live = useRef(params);
  useEffect(() => {
    live.current = params;
  }, [params]);

  useEffect(() => {
    const timer = setInterval(
      () => setSim((previous) => advance(previous, live.current)),
      100 / speed,
    );
    return () => clearInterval(timer);
  }, [speed]);

  const done = sim.step >= STEPS;
  const { sensor, weather, guard } = params;

  useEffect(() => {
    const achieved: string[] = [];
    if (sim.burned) achieved.push("dry-burn");
    if (sim.step >= STEPS) {
      if (sensor === "one" && sim.clicks >= 60) achieved.push("chatter");
      if (
        sensor === "two" &&
        weather === "fresh" &&
        sim.thirst === 0 &&
        sim.clicks <= 16
      )
        achieved.push("two-levels");
      if (
        weather === "hot" &&
        guard &&
        sim.alarms > 0 &&
        !sim.burned &&
        sim.thirst <= 20
      )
        achieved.push("protected");
    }
    report([], achieved);
  }, [sim, sensor, weather, guard, report]);

  // Cada ajuste empieza un día nuevo, para comparar días completos.
  const change = (patch: Partial<Params>) => {
    setParams({ ...params, ...patch });
    setSim(fresh());
  };
  const refill = () =>
    setSim((previous) => ({ ...previous, bidon: BIDON, alarm: false }));

  const hour = Math.min(sim.step, STEPS - 1) * DT;
  const percent = Math.round((sim.level / CAP) * 100);
  const sun = Math.max(0, Math.sin((Math.PI * (hour - 6)) / 12));
  const temp = Math.round(
    (weather === "hot" ? 15 : 9) +
      (weather === "hot" ? 11 : 7) * Math.cos((2 * Math.PI * (hour - 15)) / 24),
  );
  const noWater = sim.level <= 0.001;
  const bidonEmpty = sim.bidon <= 0.001;
  const flowing = sim.pump && !bidonEmpty;
  const night = (1 - Math.min(1, sun * 3)) * 0.72;
  const isDay = hour >= 6 && hour < 18;
  const moonPhase = hour >= 18 ? (hour - 18) / 12 : (hour + 6) / 12;
  const skyX = 20 + (isDay ? (hour - 6) / 12 : moonPhase) * 300;
  const skyY = isDay ? 50 - sun * 34 : 50 - Math.sin(Math.PI * moonPhase) * 30;
  const waterY = yOf(Math.min(100, (sim.level / CAP) * 100));
  const bidonY = 138 - (sim.bidon / BIDON) * 36;

  let status: { tone: Tone; text: string };
  if (sim.burned) {
    status = {
      tone: "danger",
      text: t(
        "La bomba giró en seco y se malogró. Con el seguro, el programa la apaga a tiempo.",
      ),
    };
  } else if (done) {
    const summary = t(
      "Día terminado: bebieron {b} L · {c} clics del relé · {s} h sin agua.",
      { b: fmt(sim.drunk), c: sim.clicks, s: fmt(sim.thirst * DT) },
    );
    status =
      sim.thirst > 20
        ? {
            tone: "warn",
            text: `${summary} ${t("Llena el bidón apenas suene el aviso.")}`,
          }
        : sim.clicks >= 60
          ? {
              tone: "warn",
              text: `${summary} ${t("Tantos clics gastan el relé: prueba con dos niveles.")}`,
            }
          : { tone: "ok", text: `${summary} ${t("¡Buen día en el corral!")}` };
  } else if (sim.alarm) {
    status = {
      tone: "danger",
      text: t(
        "¡Aviso! La bomba no logró llenar: el bidón está vacío. Llénalo pronto.",
      ),
    };
  } else if (sim.pump && bidonEmpty) {
    status = {
      tone: "danger",
      text: t("Bidón vacío y la bomba sigue girando en seco: se calienta."),
    };
  } else if (noWater) {
    status = {
      tone: "danger",
      text: t("El bebedero está vacío: los animales no tienen agua."),
    };
  } else if (sensor === "one" && sim.clicks > 20) {
    status = {
      tone: "warn",
      text: t(
        "Con una sola boya, la bomba arranca a cada sorbo: ya van {c} clics.",
        { c: sim.clicks },
      ),
    };
  } else if (sim.pump) {
    status = {
      tone: "ok",
      text: t("Nivel bajo: la bomba llena el bebedero."),
    };
  } else {
    status = {
      tone: "ok",
      text: t("Hay agua para todos: el bebedero está en {n} %.", {
        n: percent,
      }),
    };
  }

  const code =
    sensor === "one"
      ? ["if (boya == ABAJO) bomba(ON);", "else bomba(OFF);"]
      : ["if (nivel < MINIMO) bomba(ON);", "if (nivel > LLENO) bomba(OFF);"];
  if (guard) code.push("if (tiempo > MAXIMO) avisar();");
  const activeLine = sim.alarm
    ? 2
    : sim.pump
      ? 0
      : sensor === "one" && !sim.burned
        ? 1
        : null;

  const chips = [
    { x: 16, w: 84, label: t("BOMBA"), on: sim.pump, alert: false },
    { x: 108, w: 84, label: t("AVISO"), on: sim.alarm, alert: true },
    {
      x: 200,
      w: 124,
      label: t("BOMBA MALOGRADA"),
      on: sim.burned,
      alert: true,
    },
  ];

  return (
    <SimFrame
      title={t("Un día en el corral")}
      caption={t("Bidón · bomba · bebedero")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Corral con cuyes y una gallina. El bebedero está en {n} % y quedan {b} L en el bidón.",
              { n: percent, b: fmt(sim.bidon) },
            )}
          >
            <rect x="0" y="0" width="340" height="152" rx="8" fill="#cfe7ee" />
            <circle
              cx={skyX}
              cy={skyY}
              r={isDay ? 10 : 7}
              fill={isDay ? "var(--ap-amber)" : "#f3ead2"}
            />
            {/* Cerco del corral */}
            <path
              d="M0 84 H340 M0 104 H340"
              stroke="#b89a6c"
              strokeWidth="4"
              fill="none"
            />
            {[96, 156, 216, 276, 332].map((x) => (
              <rect
                key={x}
                x={x}
                y="72"
                width="6"
                height="70"
                rx="2"
                fill="#a9815a"
              />
            ))}
            <rect x="0" y="140" width="340" height="12" fill="#b7a47c" />
            <rect
              x="0"
              y="0"
              width="340"
              height="152"
              rx="8"
              fill="#1f2b3d"
              opacity={night}
            />

            {/* Bidón en el suelo: la manguera sale más alta que su agua */}
            <rect
              x="14"
              y="98"
              width="52"
              height="42"
              rx="6"
              fill="var(--ap-card-strong)"
              className="ap-symbol ap-symbol-thin"
            />
            {sim.bidon > 0.05 && (
              <rect
                x="16"
                y={bidonY}
                width="48"
                height={138 - bidonY}
                rx="3"
                fill="var(--ap-teal)"
                opacity="0.55"
              />
            )}
            <rect
              x="33"
              y="91"
              width="14"
              height="7"
              rx="2"
              fill="var(--ap-orange)"
              className="ap-symbol ap-symbol-thin"
            />
            <text x="40" y="72" textAnchor="middle" className="ap-sim-value">
              {fmt(sim.bidon)} L
            </text>

            {/* Bomba y manguera */}
            <path
              d="M40 128 V80 H120 V86"
              stroke={flowing ? "var(--ap-teal)" : "#6f7f8c"}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <rect
              x="32"
              y="125"
              width="16"
              height="14"
              rx="3"
              fill={
                sim.burned
                  ? "#fbe3d6"
                  : sim.pump
                    ? "var(--ap-teal-soft)"
                    : "var(--ap-card-strong)"
              }
              className="ap-symbol ap-symbol-thin"
            />
            <circle
              cx="40"
              cy="132"
              r="3"
              fill={
                sim.burned
                  ? "var(--ap-orange)"
                  : sim.pump
                    ? "var(--ap-teal)"
                    : "#c9c5bb"
              }
            />

            {/* Bebedero */}
            {sim.level > 0.02 && (
              <rect
                x="113"
                y={waterY}
                width="90"
                height={TROUGH_BOTTOM - waterY}
                fill="var(--ap-teal)"
                opacity="0.55"
              />
            )}
            {flowing && (
              <path
                d={`M120 87 V${waterY}`}
                stroke="var(--ap-teal)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )}
            <path
              d="M108 100 L112 146 H204 L208 100"
              fill="none"
              className="ap-symbol"
            />
            {sensor === "one" ? (
              <>
                <path
                  d={`M206 ${yOf(BOYA) - 3} L180 ${waterY - 4}`}
                  className="ap-symbol ap-symbol-thin"
                  fill="none"
                />
                <circle
                  cx="180"
                  cy={waterY - 4}
                  r="5"
                  fill="var(--ap-orange)"
                  className="ap-symbol ap-symbol-thin"
                />
                <path
                  d={`M207 ${yOf(BOYA)} h7`}
                  className="ap-symbol ap-symbol-thin"
                />
                <text
                  x="217"
                  y={yOf(BOYA) + 3}
                  className="ap-sim-chip"
                  fill="var(--ap-ink)"
                >
                  {t("BOYA")}
                </text>
              </>
            ) : (
              <>
                <path
                  d={`M178 92 H194 M182 92 V${yOf(FULL)} M190 92 V${yOf(MIN)}`}
                  stroke="var(--ap-ink)"
                  strokeWidth="1.800"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M207 ${yOf(FULL)} h7 M207 ${yOf(MIN)} h7`}
                  className="ap-symbol ap-symbol-thin"
                />
                <text
                  x="217"
                  y={yOf(FULL) + 3}
                  className="ap-sim-chip"
                  fill="var(--ap-ink)"
                >
                  {t("LLENO")}
                </text>
                <text
                  x="217"
                  y={yOf(MIN) + 3}
                  className="ap-sim-chip"
                  fill="var(--ap-ink)"
                >
                  {t("MÍNIMO")}
                </text>
              </>
            )}

            <Hen x={314} y={119} />
            <Cuy x={276} y={138} color="#c98d54" />
            <Cuy x={306} y={143} color="#f1e6d0" />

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
              {clock(sim.step)}
            </text>
            <rect
              x="212"
              y="8"
              width="120"
              height="22"
              rx="6"
              fill={weather === "hot" ? "#fbeccd" : "var(--ap-card-strong)"}
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text
              x="272"
              y="23"
              textAnchor="middle"
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              {weather === "hot" ? t("CALOR") : t("FRESCO")} {temp} °C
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
            {chips.map((chip) => {
              const color = chip.alert ? "var(--ap-orange)" : "var(--ap-teal)";
              return (
                <g key={chip.x}>
                  <rect
                    x={chip.x}
                    y="161"
                    width={chip.w}
                    height="20"
                    rx="6"
                    fill={
                      !chip.on
                        ? "var(--ap-card-strong)"
                        : chip.alert
                          ? "#fbe3d6"
                          : "var(--ap-teal-soft)"
                    }
                    stroke={chip.on ? color : "var(--ap-line-strong)"}
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={chip.x + 12}
                    cy="171"
                    r="3.500"
                    fill={chip.on ? color : "#c9c5bb"}
                  />
                  <text
                    x={chip.x + chip.w / 2 + 6}
                    y="174"
                    textAnchor="middle"
                    className="ap-sim-chip"
                    fill="var(--ap-ink)"
                  >
                    {chip.label}
                  </text>
                </g>
              );
            })}
            <ProbePoints
              points={[
                { id: "pump", x: 40, y: 118, v: sim.pump ? 5 : 0 },
                // La boya es un interruptor: cuando el agua la levanta, cierra y el pin lee 5 V.
                { id: "boya", x: 214, y: yOf(BOYA), v: (sim.level / CAP) * 100 >= BOYA ? 5 : 0 },
                { id: "gnd", x: 40, y: 146, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Bebedero")}{" "}
            <b className={noWater ? "is-danger" : "is-ok"}>{percent} %</b> ·{" "}
            {t("Clics")}{" "}
            <b className={sim.clicks >= 60 ? "is-warn" : undefined}>
              {sim.clicks}
            </b>{" "}
            · {t("Sin agua")}{" "}
            <b className={sim.thirst > 0 ? "is-danger" : "is-ok"}>
              {fmt(sim.thirst * DT)} h
            </b>
          </div>
          <CodeBlock
            label={t("Programa de Arduino")}
            active={activeLine}
            lines={code}
          />
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Sensor")}
          value={sensor}
          onChange={(value) => change({ sensor: value })}
          options={[
            { value: "one", label: t("Una boya") },
            { value: "two", label: t("Dos niveles") },
          ]}
        />
        <Segment
          label={t("Día")}
          value={weather}
          onChange={(value) => change({ weather: value })}
          options={[
            { value: "fresh", label: t("Fresco") },
            { value: "hot", label: t("Calor") },
          ]}
        />
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-pressed={guard}
          style={guard ? PRESSED : undefined}
          onClick={() => change({ guard: !guard })}
        >
          {t("Seguro de tiempo")}
        </button>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          disabled={sim.bidon > BIDON - 0.05 || done}
          onClick={refill}
        >
          {t("Llenar el bidón")}
        </button>
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Velocidad")}
          value={speed}
          onChange={setSpeed}
          options={[
            { value: 1, label: "1×" },
            { value: 2, label: "2×" },
            { value: 4, label: "4×" },
          ]}
        />
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          onClick={() => setSim(fresh())}
        >
          <ResetIcon width={16} height={16} /> {t("Reiniciar el día")}
        </button>
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
