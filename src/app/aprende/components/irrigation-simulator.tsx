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
  Slider,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";

// --- modelo
const DT = 0.05; // horas por paso (3 minutos)
const DAY = 480; // pasos de un día
const STEPS = DAY * 3; // tres días seguidos
const TICK = 50; // ms entre fotogramas
const BUCKET = 12; // litros del balde
const START = 55; // % de humedad al empezar
const THIRST = 25; // % de humedad: por debajo, las plantas tienen sed
const SOIL_PER_LITRE = 13; // lo que sube la humedad con 1 litro
const SOAK = 1; // horas que tarda el agua en bajar hasta el sensor
const PUDDLE = 0.4; // litros que el suelo aguanta encima sin que escurran
const RUNOFF = 0.3; // horas en que el charco se escurre fuera
const SUN_LOSS = 0.45; // parte del agua que el sol fuerte evapora al caer
const HAND = 3; // litros de la regadera, cada mañana
const PULSE = 0.2; // litros de un pulso (20 s de bomba)
const FLOOD = 1.8; // litros de 3 minutos de bomba sin parar
const SAVER = 7; // litros: menos que esto es regar ahorrando

type Mode = "hand" | "dry" | "pulse";
type Params = {
  mode: Mode;
  limit: number; // regar por debajo de (%)
  wait: number; // minutos de espera entre pulsos
  rest: boolean; // no regar al mediodía
  skip: boolean; // a mano: el día 2 nadie riega
};
type Sim = {
  step: number;
  soil: number;
  pending: number; // agua que todavía no llega al sensor
  bucket: number;
  used: number;
  runoff: number; // litros escurridos en charco
  evap: number; // litros evaporados al caer
  thirst: number; // pasos con sed
  wait: number; // pasos que faltan para el próximo pulso
  starts: number; // arranques de la bomba
  pump: boolean;
  hand: boolean; // la regadera está regando
  missed: boolean; // un día sin regar a mano
};

const fresh = (): Sim => ({
  step: 0,
  soil: START,
  pending: 0,
  bucket: BUCKET,
  used: 0,
  runoff: 0,
  evap: 0,
  thirst: 0,
  wait: 0,
  starts: 0,
  pump: false,
  hand: false,
  missed: false,
});

const sunlight = (hour: number) =>
  Math.max(0, Math.sin((Math.PI * (hour - 6)) / 12));
const isNoon = (hour: number) => hour >= 11 && hour < 15;

function advance(sim: Sim, params: Params): Sim {
  if (sim.step >= STEPS) return sim;
  const dayStep = sim.step % DAY;
  const hour = dayStep * DT;
  const day = Math.floor(sim.step / DAY);
  const sun = sunlight(hour);
  const blocked = params.rest && isNoon(hour);

  let amount = 0;
  let pump = false;
  let hand = false;
  let wait = sim.wait;
  let missed = sim.missed;
  if (params.mode === "hand") {
    // A las 7:00, tres pasadas de regadera.
    if (dayStep >= 140 && dayStep < 143) {
      if (params.skip && day === 1) missed = true;
      else {
        hand = true;
        amount = Math.min(HAND / 3, sim.bucket);
      }
    }
  } else if (params.mode === "dry") {
    // Bomba encendida mientras el sensor diga "seco".
    if (sim.soil < params.limit && !blocked && sim.bucket > 0) {
      pump = true;
      amount = Math.min(FLOOD, sim.bucket);
    }
  } else if (wait > 0) {
    wait -= 1;
  } else {
    // Mide cada cierto tiempo; si está seco, un pulso corto.
    wait = Math.round(params.wait / 3) - 1;
    if (sim.soil < params.limit && !blocked && sim.bucket > 0) {
      pump = true;
      amount = Math.min(PULSE, sim.bucket);
    }
  }

  const lost = amount * SUN_LOSS * sun;
  let pending = sim.pending + amount - lost;
  const soaked = (pending * DT) / SOAK;
  pending -= soaked;
  let soil = sim.soil + soaked * SOIL_PER_LITRE;
  let runoff = sim.runoff;
  // La regadera reparte el agua por todo el almácigo: no hace charco.
  if (params.mode !== "hand" && pending > PUDDLE) {
    const away = ((pending - PUDDLE) * DT) / RUNOFF;
    pending -= away;
    runoff += away;
  }
  if (soil > 90) {
    runoff += (soil - 90) / SOIL_PER_LITRE;
    soil = 90;
  }
  soil = Math.max(0, soil - (0.3 + 3.4 * sun) * (0.55 + soil / 110) * DT);

  return {
    step: sim.step + 1,
    soil,
    pending,
    bucket: Math.max(0, sim.bucket - amount),
    used: sim.used + amount,
    runoff,
    evap: sim.evap + lost,
    thirst: sim.thirst + Number(soil < THIRST),
    wait,
    starts: sim.starts + Number(pump && !sim.pump),
    pump,
    hand,
    missed,
  };
}
// --- fin modelo

const SEEDLINGS = [124, 160, 196, 232, 268];

// Un botón de ajuste que está activado.
const PRESSED = {
  background: "var(--ap-teal-soft)",
  borderColor: "var(--ap-teal)",
};

// Filas del panel un poco más juntas, para que todo quepa sin desplazarse.
const COMPACT = { flexWrap: "wrap", marginTop: 10 } as const;

function Seedling({ x, thirsty }: { x: number; thirsty: boolean }) {
  const color = thirsty ? "#a98850" : "#3f9a5a";
  return (
    <g
      transform={`translate(${x} 108)`}
      fill={color}
      stroke="var(--ap-ink)"
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <path
        d={thirsty ? "M0 0 V-9 q1 -5 5 -5" : "M0 0 V-15"}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {thirsty ? (
        <path d="M0 -6 q-9 0 -10 7 q7 0 10 -7 Z M5 -14 q7 0 8 6 q-6 0 -8 -6 Z" />
      ) : (
        <path d="M0 -7 q-9 -6 -12 -1 q6 5 12 1 Z M0 -11 q9 -6 12 -1 q-6 5 -12 1 Z M0 -14 q-5 -6 0 -11 q5 5 0 11 Z" />
      )}
    </g>
  );
}

function clock(step: number) {
  const total = (Math.min(step, STEPS - 1) % DAY) * 3;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

export default function IrrigationSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [params, setParams] = useState<Params>({
    mode: "hand",
    limit: 40,
    wait: 30,
    rest: false,
    skip: true,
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
      () =>
        setSim((previous) => {
          let next = previous;
          for (let i = 0; i < speed * 2; i += 1)
            next = advance(next, live.current);
          return next;
        }),
      TICK,
    );
    return () => clearInterval(timer);
  }, [speed]);

  const done = sim.step >= STEPS;
  const { mode } = params;

  useEffect(() => {
    const achieved: string[] = [];
    if (mode === "dry" && sim.runoff + sim.evap >= 3) achieved.push("puddle");
    if (sim.step >= STEPS) {
      if (mode === "hand" && sim.missed) achieved.push("hand-miss");
      if (mode === "pulse" && sim.thirst === 0) {
        if (sim.bucket > 0) achieved.push("pulse-ok");
        if (sim.used < SAVER) achieved.push("saver");
      }
    }
    report([], achieved);
  }, [sim, mode, report]);

  const update = (patch: Partial<Params>) => setParams({ ...params, ...patch });
  // Cada forma de regar empieza sus tres días desde cero.
  const changeMode = (next: Mode) => {
    update({ mode: next });
    setSim(fresh());
  };

  const shown = Math.min(sim.step, STEPS - 1);
  const hour = (shown % DAY) * DT;
  const day = Math.floor(shown / DAY) + 1;
  const sun = sunlight(hour);
  const noon = isNoon(hour);
  const soil = Math.round(sim.soil);
  const thirsty = sim.soil < THIRST;
  const empty = sim.bucket <= 0.001;
  const resting =
    mode !== "hand" && params.rest && noon && sim.soil < params.limit;
  const puddle = mode !== "hand" && sim.pending > PUDDLE;
  const wasted = sim.runoff + sim.evap;
  const night = (1 - Math.min(1, sun * 3)) * 0.72;
  const isDay = hour >= 6 && hour < 18;
  const moonPhase = hour >= 18 ? (hour - 18) / 12 : (hour + 6) / 12;
  const skyX = 20 + (isDay ? (hour - 6) / 12 : moonPhase) * 300;
  const skyY = isDay ? 52 - sun * 38 : 52 - Math.sin(Math.PI * moonPhase) * 34;
  const waterY = 144 - (sim.bucket / BUCKET) * 28;
  const bucketLeft = 14 + ((waterY - 114) * 6) / 32;

  let status: { tone: Tone; text: string };
  if (done) {
    const summary = t(
      "Tres días: {u} L gastados · {p} L perdidos · {s} h de sed.",
      { u: fmt(sim.used), p: fmt(wasted), s: fmt(sim.thirst * DT) },
    );
    const verdict =
      sim.thirst > 0
        ? mode === "hand" && sim.missed
          ? t("El día sin riego, las plantas sufrieron.")
          : t("Cambia los ajustes y reinicia.")
        : wasted >= 4
          ? t("Sin sed, pero se perdió mucha agua.")
          : sim.used < SAVER
            ? t("¡Poca agua y ninguna sed!")
            : t("Sin sed. ¿Puedes gastar menos agua?");
    status = {
      tone: sim.thirst > 0 || wasted >= 4 ? "warn" : "ok",
      text: `${summary} ${verdict}`,
    };
  } else if (empty && mode !== "hand") {
    status = {
      tone: "danger",
      text: t(
        "Balde vacío: el seguro apagó la bomba para que no trabaje en seco.",
      ),
    };
  } else if (puddle) {
    status = {
      tone: "warn",
      text: t("Mucha agua de golpe: se hace charco y se escurre fuera."),
    };
  } else if (sim.hand) {
    status = {
      tone: "ok",
      text: t("Riegas con regadera, despacio y temprano."),
    };
  } else if (thirsty) {
    status = {
      tone: "danger",
      text: t("El almácigo tiene sed: el suelo está en {s} %.", { s: soil }),
    };
  } else if (mode === "hand" && params.skip && day === 2) {
    status = {
      tone: "warn",
      text: t("Día 2: hoy nadie pudo venir a regar."),
    };
  } else if (resting) {
    status = {
      tone: "idle",
      text: t("Mediodía: el sol se llevaría el agua. El riego descansa."),
    };
  } else if (sim.pump) {
    status = {
      tone: "ok",
      text:
        mode === "pulse"
          ? t("Pulso corto. Ahora espera: el agua baja hasta el sensor.")
          : t("Suelo seco: la bomba riega sin parar."),
    };
  } else if (mode === "pulse" && sim.soil < params.limit) {
    status = {
      tone: "ok",
      text: t("Espera: el agua del pulso todavía baja hasta el sensor."),
    };
  } else {
    status = {
      tone: "ok",
      text: t("Suelo húmedo: {s} %. No hace falta regar.", { s: soil }),
    };
  }

  const condition = `h < ${params.limit}${params.rest ? " && !mediodia" : ""}`;
  const chips = [
    {
      x: 16,
      label: mode === "hand" ? t("REGADERA") : t("BOMBA"),
      on: sim.pump || sim.hand,
      alert: false,
    },
    { x: 120, label: t("DESCANSO"), on: resting, alert: false },
    { x: 224, label: t("BALDE VACÍO"), on: empty, alert: true },
  ];

  return (
    <SimFrame
      title={t("Tres días en el almácigo")}
      caption={t("Sensor · bomba · balde")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Almácigo con sensor de humedad, bomba y balde. El suelo está en {s} % y quedan {b} L en el balde.",
              { s: soil, b: fmt(sim.bucket) },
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
              d="M0 140 L34 96 L58 118 L104 70 L150 116 L214 82 L262 120 L302 92 L340 116 V140 Z"
              fill="#aebba6"
            />
            <path d="M104 70 l-10 10 l7 -1 l4 5 l5 -6 l5 3 Z" fill="#f6f3ea" />
            <rect x="0" y="140" width="340" height="12" fill="#b7a47c" />
            {puddle && (
              <ellipse
                cx="200"
                cy="147"
                rx={Math.min(70, 20 + sim.pending * 25)}
                ry="3"
                fill="var(--ap-teal)"
                opacity="0.7"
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

            {/* Balde con su agua */}
            {sim.bucket > 0.05 && (
              <path
                d={`M${bucketLeft} ${waterY} L20 146 H60 L${80 - bucketLeft} ${waterY} Z`}
                fill="var(--ap-teal)"
                opacity="0.55"
              />
            )}
            <path
              d="M14 114 L20 146 H60 L66 114"
              fill="none"
              className="ap-symbol"
            />
            <path
              d="M14 114 Q40 98 66 114"
              fill="none"
              className="ap-symbol ap-symbol-thin"
            />
            <text x="40" y="94" textAnchor="middle" className="ap-sim-value">
              {fmt(sim.bucket)} L
            </text>

            {/* Bomba y manguera */}
            <path
              d="M40 136 V101 H94 V105 H284"
              stroke={sim.pump ? "var(--ap-teal)" : "#6f7f8c"}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <rect
              x="32"
              y="134"
              width="16"
              height="10"
              rx="3"
              fill={sim.pump ? "var(--ap-teal-soft)" : "var(--ap-card-strong)"}
              className="ap-symbol ap-symbol-thin"
            />
            <circle
              cx="40"
              cy="139"
              r="3"
              fill={sim.pump ? "var(--ap-teal)" : "#c9c5bb"}
            />

            {/* Almácigo: tierra más oscura cuanto más húmeda */}
            <path
              d="M108 124 V146 M292 124 V146"
              stroke="#a9815a"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <rect
              x="100"
              y="106"
              width="200"
              height="19"
              rx="2"
              fill="#a9815a"
              className="ap-symbol ap-symbol-thin"
            />
            <rect x="103" y="108" width="194" height="14" fill="#cdae7d" />
            <rect
              x="103"
              y="108"
              width="194"
              height="14"
              fill="#5b3d22"
              opacity={Math.min(1, sim.soil / 100)}
            />
            {puddle && (
              <rect
                x="103"
                y="106.500"
                width="194"
                height="3"
                rx="1.500"
                fill="var(--ap-teal)"
                opacity="0.75"
              />
            )}
            {sim.pump &&
              [142, 178, 214, 250].map((x) => (
                <path
                  key={x}
                  d={`M${x} 96 q-3.500 5 0 7 q3.500 -2 0 -7 Z`}
                  fill="var(--ap-teal)"
                />
              ))}
            {SEEDLINGS.map((x) => (
              <Seedling key={x} x={x} thirsty={thirsty} />
            ))}

            {/* Regadera del riego a mano */}
            {sim.hand && (
              <g>
                <path
                  d="M176 61 h22 v16 h-22 Z M176 67 l-16 10 M198 65 q10 0 8 10"
                  fill="var(--ap-card-strong)"
                  className="ap-symbol ap-symbol-thin"
                />
                {[150, 156, 162].map((x) => (
                  <path
                    key={x}
                    d={`M${x} 83 q-3.500 5 0 7 q3.500 -2 0 -7 Z`}
                    fill="var(--ap-teal)"
                  />
                ))}
              </g>
            )}

            {/* Sensor de humedad clavado en la tierra */}
            <path
              d="M284 98 V117 M290 98 V117"
              stroke="var(--ap-ink)"
              strokeWidth="1.800"
              strokeLinecap="round"
              fill="none"
            />
            <rect
              x="280"
              y="87"
              width="14"
              height="12"
              rx="2"
              fill={thirsty ? "var(--ap-orange)" : "var(--ap-teal)"}
              className="ap-symbol ap-symbol-thin"
            />
            <text x="287" y="82" textAnchor="middle" className="ap-sim-value">
              {soil} %
            </text>

            <rect
              x="8"
              y="8"
              width="124"
              height="22"
              rx="6"
              fill="var(--ap-card-strong)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.2"
            />
            <text
              x="70"
              y="23"
              textAnchor="middle"
              className="ap-sim-tick"
              fill="var(--ap-ink)"
            >
              {t("DÍA {d}", { d: day })} · {clock(sim.step)}
            </text>
            {noon && (
              <>
                <rect
                  x="232"
                  y="8"
                  width="100"
                  height="22"
                  rx="6"
                  fill="#fbeccd"
                  stroke="var(--ap-line-strong)"
                  strokeWidth="1.2"
                />
                <text
                  x="282"
                  y="23"
                  textAnchor="middle"
                  className="ap-sim-tick"
                  fill="var(--ap-ink)"
                >
                  {t("SOL FUERTE")}
                </text>
              </>
            )}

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
                    width="100"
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
                    x={chip.x + 56}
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
                // Pin que manda el relé de la bomba.
                { id: "pump", x: 40, y: 128, v: sim.pump ? 5 : 0 },
                // Sensor de humedad: más seca la tierra, más voltaje (como en la lección del sensor de humedad).
                { id: "sensor", x: 287, y: 93, v: 5 - (sim.soil / 100) * 3.5 },
                { id: "gnd", x: 290, y: 115, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Gastado")} <b>{fmt(sim.used)} L</b> · {t("Perdido")}{" "}
            <b className={wasted >= 2 ? "is-warn" : undefined}>
              {fmt(wasted)} L
            </b>{" "}
            · {t("Sed")}{" "}
            <b className={sim.thirst > 0 ? "is-danger" : "is-ok"}>
              {fmt(sim.thirst * DT)} h
            </b>
          </div>
          {mode !== "hand" && (
            <CodeBlock
              label={t("Programa de Arduino")}
              active={sim.pump ? 1 : mode === "dry" ? 2 : null}
              lines={
                mode === "dry"
                  ? [
                      `h = humedad();  // ${soil} %`,
                      `if (${condition}) bomba(ON);`,
                      "else bomba(OFF);",
                    ]
                  : [
                      `h = humedad();  // ${soil} %`,
                      `if (${condition}) pulso(20);  // s`,
                      `esperar(${params.wait});  // min`,
                    ]
              }
            />
          )}
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Riego")}
          value={mode}
          onChange={changeMode}
          options={[
            { value: "hand", label: t("A mano") },
            { value: "dry", label: t("Si está seco") },
            { value: "pulse", label: t("Pulsos") },
          ]}
        />
      </div>
      {mode === "hand" ? (
        <>
          <p className="ap-sim-note">
            {t("Sin programa: riegas tú, cada mañana a las 7:00.")}
          </p>
          <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              aria-pressed={params.skip}
              style={params.skip ? PRESSED : undefined}
              onClick={() => update({ skip: !params.skip })}
            >
              {t("Faltar el día 2")}
            </button>
          </div>
        </>
      ) : (
        <>
          <div
            className="ap-sim-controls ap-sim-controls-single"
            style={{ gap: 10, marginTop: 12 }}
          >
            <Slider
              label={t("Regar bajo")}
              display={`${params.limit} %`}
              min={20}
              max={60}
              step={5}
              value={params.limit}
              onChange={(value) => update({ limit: value })}
            />
            {mode === "pulse" && (
              <Slider
                label={t("Espera")}
                display={`${params.wait} min`}
                min={15}
                max={120}
                step={15}
                value={params.wait}
                onChange={(value) => update({ wait: value })}
              />
            )}
          </div>
          <div className="ap-sim-toggles" style={COMPACT}>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              aria-pressed={params.rest}
              style={params.rest ? PRESSED : undefined}
              onClick={() => update({ rest: !params.rest })}
            >
              {t("Descanso al mediodía")}
            </button>
          </div>
        </>
      )}
      <div className="ap-sim-toggles" style={COMPACT}>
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
          <ResetIcon width={16} height={16} /> {t("Reiniciar")}
        </button>
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
