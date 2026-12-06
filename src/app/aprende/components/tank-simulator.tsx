"use client";

import { useEffect, useState } from "react";
import { useLang } from "../lib/i18n";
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
  toneWave,
  pwmWave,
} from "./sim-kit";

// --- modelo: un reservorio de 4 m × 5 m visto de costado
const ALTURA = 200; // cm del sensor al fondo
const LLENO = 180; // cm de agua cuando llega al borde
const TICK_MS = 160; // un paso = 0,1 horas
const ENTRA = 1.5; // cm por paso con el turno de agua abierto
const SALE = 1; // cm por paso al regar
const GASTO = 10; // cm que baja el agua en una hora de riego
const BAJO = 20; // %: por debajo suena el aviso
const ALTO = 90; // %: por encima suena el aviso

type Mode = "una" | "promedio";
type Sim = {
  tick: number;
  level: number; // agua de verdad, en cm
  turno: boolean;
  riego: boolean;
  mode: Mode;
  spill: boolean; // se está rebalsando ahora
  clean: boolean; // no se rebalsó desde la última vez que estuvo por debajo de 85 %
  single: number; // pasos mirando con una sola medida
  calm: number; // pasos seguidos con el promedio, después de ver los saltos
};

const START: Sim = {
  tick: 0,
  level: 38,
  turno: false,
  riego: false,
  mode: "una",
  spill: false,
  clean: true,
  single: 0,
  calm: 0,
};

function advance(sim: Sim): Sim {
  const raw = sim.level + (sim.turno ? ENTRA : 0) - (sim.riego ? SALE : 0);
  const level = Math.max(0, Math.min(LLENO, raw));
  const spill = raw > LLENO;
  const single = sim.mode === "una" ? sim.single + 1 : sim.single;
  return {
    ...sim,
    tick: sim.tick + 1,
    level,
    spill,
    clean: spill ? false : level < LLENO * 0.85 ? true : sim.clean,
    single,
    calm: sim.mode === "promedio" && single >= 20 ? sim.calm + 1 : 0,
  };
}

/** Olas y rebotes: un error distinto en cada medida, pero siempre el mismo para el mismo paso. */
function wobble(tick: number, k: number, size: number) {
  const x = Math.sin((tick * 7 + k) * 12.9898) * 43758.5453;
  return (x - Math.floor(x)) * 2 * size - size;
}

/** Lo que hace el programa con cada lectura, con las mismas cuentas enteras del Arduino. */
function measure(sim: Sim) {
  const size = sim.turno ? 10 : 6;
  const samples = sim.mode === "promedio" ? 5 : 1;
  let sum = 0;
  for (let k = 0; k < samples; k++)
    sum += ALTURA - sim.level + wobble(sim.tick, k, size);
  const d = Math.max(2, Math.round(sum / samples)); // el HC-SR04 no mide menos de 2 cm
  const nivel = ALTURA - d;
  const pct = Math.trunc((nivel * 100) / LLENO);
  const count = Math.trunc((pct + 19) / 20); // la cuenta tal como sale
  const leds = Math.max(0, Math.min(5, count)); // solo hay 5 luces
  return { d, nivel, pct, count, leds, buzzer: pct < BAJO || pct > ALTO };
}

function achievedOf(sim: Sim) {
  const flags: string[] = [];
  const real = (sim.level * 100) / LLENO;
  if (!sim.riego && real >= 10 && real < BAJO) flags.push("low-alarm");
  if (sim.calm >= 30) flags.push("calm-bar");
  if (!sim.turno && sim.clean && real >= ALTO) flags.push("full-stop");
  if (!sim.turno && !sim.riego && sim.level >= 60 && sim.level < 70)
    flags.push("six-hours");
  return flags;
}

const PRESSED = {
  background: "var(--ap-teal-soft)",
  borderColor: "var(--ap-teal)",
};
const LED_COLORS = [
  "var(--ap-red)",
  "var(--ap-amber)",
  "var(--ap-teal)",
  "var(--ap-teal)",
  "var(--ap-teal)",
];
const FLOOR = 184; // y del fondo en el dibujo
const SCALE = 0.75; // px por cm
const WATER = "#5fa8d3";
const fmtPx = (value: number) => Math.round(value * 10) / 10;

export default function TankSimulator({ onFlags }: SimProps) {
  const [sim, setSim] = useState<Sim>(START);
  const report = useFlags(onFlags);
  const { t } = useLang();

  // El agua y las olas no se detienen.
  useEffect(() => {
    const timer = setTimeout(() => {
      const next = advance(sim);
      setSim(next);
      report([], achievedOf(next));
    }, TICK_MS);
    return () => clearTimeout(timer);
  }, [sim, report]);

  const update = (patch: Partial<Sim>) => {
    const next = { ...sim, ...patch };
    setSim(next);
    report([], achievedOf(next));
  };

  const { d, nivel, pct, count, leds, buzzer } = measure(sim);
  const real = Math.round((sim.level * 100) / LLENO);
  const hours = Math.max(0, nivel) / GASTO;
  const average = sim.mode === "promedio";

  let tone: Tone = "idle";
  let message: string;
  if (sim.spill) {
    tone = "danger";
    message = t(
      "¡Se rebalsa! El agua del turno se pierde por el borde. Cierra la compuerta o empieza a regar.",
    );
  } else if (sim.riego && sim.level <= 0) {
    tone = "danger";
    message = t(
      "El reservorio quedó vacío. Ya no sale agua para regar hasta el próximo turno.",
    );
  } else if (buzzer && real > ALTO) {
    tone = "warn";
    message = t(
      "Casi lleno: {pct} %. El zumbador avisa para cerrar la compuerta antes de que rebalse.",
      { pct },
    );
  } else if (buzzer && real < BAJO) {
    tone = "warn";
    message = t(
      "Queda poca agua: {pct} %. Solo queda la luz roja y suena el zumbador.",
      { pct },
    );
  } else if (buzzer) {
    tone = "warn";
    message = t(
      "Falsa alarma: el agua está en {real} %, pero una ola hizo medir {pct} %. Prueba con el promedio.",
      { real, pct },
    );
  } else if (!average && Math.abs(nivel - sim.level) >= 4) {
    tone = "warn";
    message = t(
      "Las olas mueven la medida: ahora {d} cm. La barra salta aunque el agua casi no cambia.",
      { d },
    );
  } else if (average) {
    tone = "ok";
    message = t(
      "Con el promedio de 5 medidas las olas casi no se notan. Nivel = {alt} − {d} = {nivel} cm.",
      { alt: ALTURA, d, nivel },
    );
  } else {
    message = t(
      "El sensor mide {d} cm hasta el agua. Nivel = {alt} − {d} = {nivel} cm.",
      { alt: ALTURA, d, nivel },
    );
  }

  // Dibujo
  const yWater = FLOOR - sim.level * SCALE;
  const yEcho = Math.min(FLOOR, FLOOR - nivel * SCALE);
  const swell = sim.turno ? 2.4 : 1.2;
  const surface = Array.from({ length: 15 }, (_, i) => {
    const x = 86 + (i * 164) / 14;
    const y = yWater + Math.sin(i * 0.9 + sim.tick * 0.8) * swell;
    return `${i ? "L" : "M"}${fmtPx(x)} ${fmtPx(y)}`;
  }).join(" ");
  const spread = 5 + (yEcho - 44) * 0.11;

  return (
    <SimFrame
      title={t("Vigía del reservorio")}
      caption={t("HC-SR04 · 5 LEDs · zumbador")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 200"
            role="img"
            aria-label={t(
              "Reservorio con sensor de ultrasonido. Nivel medido: {nivel} centímetros, {pct} por ciento. {leds} de 5 luces encendidas. Zumbador {estado}.",
              {
                nivel,
                pct,
                leds,
                estado: buzzer ? t("sonando") : t("en silencio"),
              },
            )}
          >
            {/* Suelo y surcos */}
            <rect x="6" y="188" width="328" height="8" rx="3" fill="#c9a36b" />
            {[16, 30, 44].map((x) => (
              <path
                key={x}
                d={`M${x} 188 v-7 M${x} 184 l-4 -4 M${x} 184 l4 -4`}
                stroke="var(--ap-teal-strong)"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
            ))}

            {/* Agua */}
            {sim.level > 0 && (
              <path
                d={`${surface} L250 ${FLOOR} L86 ${FLOOR} Z`}
                fill={WATER}
                opacity="0.85"
              />
            )}
            {sim.turno && (
              <path
                d={`M84 45 Q94 46 96 ${fmtPx(Math.max(52, yWater))}`}
                stroke={WATER}
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              />
            )}
            {sim.spill && (
              <path
                d="M246 48 Q262 44 262 60 V186"
                stroke={WATER}
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            )}

            {/* Paredes y fondo */}
            <path
              d={`M78 49 H86 V${FLOOR} H250 V49 H258 V190 H78 Z`}
              fill="#b8b0a2"
              stroke="var(--ap-ink)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Acequia y compuerta del turno */}
            <rect
              x="6"
              y="40"
              width="76"
              height="9"
              fill="#b8b0a2"
              stroke="var(--ap-ink)"
              strokeWidth="1.5"
            />
            <rect x="8" y="42" width="52" height="4" fill={WATER} />
            {sim.turno && (
              <rect x="60" y="42" width="22" height="4" fill={WATER} />
            )}
            <rect
              x="58"
              y={sim.turno ? 28 : 38}
              width="5"
              height="12"
              fill="#8a5a33"
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            <text x="8" y="34" className="ap-sim-tick">
              {t("TURNO")}
            </text>

            {/* Salida para regar */}
            <rect
              x="54"
              y="172"
              width="26"
              height="7"
              fill="#6b7280"
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            {sim.riego && sim.level > 0 && (
              <path
                d="M54 176 Q44 176 40 188 H12"
                stroke={WATER}
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            )}
            <text x="8" y="166" className="ap-sim-tick">
              {t("RIEGO")}
            </text>

            {/* Travesaño, techito y sensor mirando hacia abajo */}
            <path
              d="M82 49 V30 M254 49 V30"
              stroke="var(--ap-ink)"
              strokeWidth="3"
            />
            <rect
              x="70"
              y="26"
              width="196"
              height="5"
              rx="1.5"
              fill="#8a5a33"
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            <path
              d="M136 26 L155 16 L174 26 Z"
              fill="#fffaf1"
              stroke="var(--ap-ink)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect
              x="142"
              y="31"
              width="26"
              height="9"
              rx="1.5"
              fill="#2f6fb0"
              stroke="var(--ap-ink)"
              strokeWidth="1.2"
            />
            {[149, 161].map((x) => (
              <circle
                key={x}
                cx={x}
                cy="41"
                r="3.5"
                fill="#d9d9d9"
                stroke="var(--ap-ink)"
                strokeWidth="1.2"
              />
            ))}

            {/* El eco: hasta donde el sensor cree que está el agua */}
            <path
              d={`M155 45 L${fmtPx(155 - spread)} ${fmtPx(yEcho)} H${fmtPx(155 + spread)} Z`}
              fill="var(--ap-orange)"
              opacity="0.16"
            />
            <path
              d={`M92 ${fmtPx(yEcho)} H244`}
              stroke="var(--ap-orange)"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
            <text
              x="180"
              y={fmtPx(Math.max(64, (45 + yEcho) / 2 + 5))}
              className="ap-sim-value"
            >
              {d} cm
            </text>

            {/* Altura del sensor */}
            <path
              d={`M266 45 h8 M270 45 V${FLOOR} M266 ${FLOOR} h8`}
              stroke="var(--ap-muted)"
              strokeWidth="1.5"
              fill="none"
            />
            <text
              className="ap-sim-tick"
              textAnchor="middle"
              transform="translate(283 116) rotate(-90)"
            >
              {ALTURA} cm
            </text>

            {/* Barra de 5 LEDs y zumbador */}
            <rect
              x="297"
              y="46"
              width="30"
              height="118"
              rx="9"
              fill="var(--ap-card)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />
            {LED_COLORS.map((color, i) => {
              const on = i < leds;
              const y = 150 - i * 22;
              return (
                <g key={i}>
                  {on && (
                    <circle cx="312" cy={y} r="11" fill={color} opacity="0.3" />
                  )}
                  <circle
                    cx="312"
                    cy={y}
                    r="7.5"
                    fill={on ? color : "var(--ap-card-strong)"}
                    stroke="var(--ap-ink)"
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
            <circle
              cx="312"
              cy="180"
              r="8.5"
              fill="#2b2f36"
              stroke="var(--ap-ink)"
              strokeWidth="1.5"
            />
            <circle cx="312" cy="180" r="2" fill="#f5eedf" />
            {buzzer && (
              <path
                d="M298 173 q-5 7 0 14 M326 173 q5 7 0 14 M293 169 q-8 11 0 22 M331 169 q8 11 0 22"
                stroke="var(--ap-red)"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            )}
            <ProbePoints
              points={[
                // Pin ECHO del HC-SR04: un pulso de 58 µs por cada centímetro, unas 16 veces por segundo.
                { id: "echo", x: 161, y: 48, v: pwmWave((d * 58e-6) / 0.06, 1 / 0.06) },
                ...LED_COLORS.map((_, i) => ({
                  id: `led${i}`,
                  x: 296,
                  y: 150 - i * 22,
                  v: i < leds ? 5 : 0,
                })),
                { id: "buzzer", x: 296, y: 180, v: buzzer ? toneWave(2000) : 0 },
                { id: "gnd", x: 82, y: 36, v: 0, gnd: true },
              ]}
            />
          </svg>
          <p className="ap-sim-formula">
            <b>{Math.max(0, nivel)} cm</b> ÷ {GASTO} cm/h ={" "}
            <b className={pct < BAJO ? "is-danger" : "is-ok"}>{fmt(hours)} h</b>{" "}
            {t("de riego")}
          </p>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-pressed={sim.turno}
          style={sim.turno ? PRESSED : undefined}
          onClick={() => update({ turno: !sim.turno })}
        >
          {t("Turno de agua")}
        </button>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-pressed={sim.riego}
          style={sim.riego ? PRESSED : undefined}
          onClick={() => update({ riego: !sim.riego })}
        >
          {t("Regar")}
        </button>
        <Segment
          label={t("Cómo mide el programa")}
          value={sim.mode}
          onChange={(mode) => update({ mode })}
          options={[
            { value: "una", label: t("1 medida") },
            { value: "promedio", label: t("Promedio de 5") },
          ]}
        />
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        active={buzzer ? 5 : 6}
        lines={[
          `int d = ${average ? "promedio(5)" : "medir()"};  // ${d} cm`,
          `int nivel = ALTURA - d;  // ${nivel} cm`,
          `int pct = nivel * 100 / LLENO;  // ${pct} %`,
          `int leds = (pct + 19) / 20;  // ${count}`,
          "encenderBarra(leds);",
          `if (pct < ${BAJO} || pct > ${ALTO}) tone(8, 880);`,
          "else noTone(8);",
        ]}
      />
      <Status tone={tone}>{message}</Status>
    </SimFrame>
  );
}
