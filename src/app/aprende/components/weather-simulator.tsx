"use client";

import { useEffect, useState } from "react";
import { useLang } from "../lib/i18n";
import {
  CodeBlock,
  Segment,
  SimFrame,
  SimProps,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";

// --- modelo: una semana de la chacra, hora por hora
const WEEK = 168; // horas
const TICK_MS = 90;
const SUN_LIMIT = 500; // lectura del LDR: por encima hay sol fuerte
const RAIN_LIMIT = 500; // lectura del sensor de lluvia: por debajo está mojado

type Spot = "sol" | "garita" | "pared";
type Sky = "sol" | "nube" | "lluvia";
type Tab = "cuaderno" | "programa";
type Day = {
  name: string;
  short: string;
  sky: Sky;
  min: number; // aire de verdad, °C
  max: number;
  hum: number; // humedad media, %
  rain: number[]; // horas del día en que llueve
  clear: number; // 1 = cielo limpio
};

// Las dos heladas caen en noches despejadas y secas, como enseñan los mayores.
const DAYS: Day[] = [
  {
    name: "Lunes",
    short: "Lun",
    sky: "sol",
    min: 3,
    max: 19,
    hum: 45,
    rain: [],
    clear: 1,
  },
  {
    name: "Martes",
    short: "Mar",
    sky: "sol",
    min: -2,
    max: 18,
    hum: 30,
    rain: [],
    clear: 1,
  },
  {
    name: "Miércoles",
    short: "Mié",
    sky: "nube",
    min: 5,
    max: 15,
    hum: 62,
    rain: [16],
    clear: 0.6,
  },
  {
    name: "Jueves",
    short: "Jue",
    sky: "lluvia",
    min: 7,
    max: 13,
    hum: 86,
    rain: [12, 13, 14, 15, 16, 17],
    clear: 0.3,
  },
  {
    name: "Viernes",
    short: "Vie",
    sky: "lluvia",
    min: 6,
    max: 14,
    hum: 80,
    rain: [15, 16, 17],
    clear: 0.45,
  },
  {
    name: "Sábado",
    short: "Sáb",
    sky: "sol",
    min: 4,
    max: 18,
    hum: 58,
    rain: [],
    clear: 0.9,
  },
  {
    name: "Domingo",
    short: "Dom",
    sky: "sol",
    min: -1,
    max: 19,
    hum: 34,
    rain: [],
    clear: 1,
  },
];

const ease = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;

/** Temperatura del aire: mínima cerca de las 5:30 y máxima cerca de las 14:30. */
function airAt(day: number, hour: number) {
  const today = DAYS[day];
  if (hour < 5.5) {
    const before = DAYS[Math.max(0, day - 1)].max;
    return before - (before - today.min) * ease((hour + 9.5) / 15);
  }
  if (hour < 14.5)
    return today.min + (today.max - today.min) * ease((hour - 5.5) / 9);
  const next = DAYS[Math.min(DAYS.length - 1, day + 1)].min;
  return today.max - (today.max - next) * ease((hour - 14.5) / 15);
}

/** Lectura del LDR (0 a 1023): sube con el sol y baja con las nubes. */
const lightAt = (day: number, hour: number) =>
  hour > 6 && hour < 18
    ? Math.round(
        20 + 1000 * DAYS[day].clear * Math.sin((Math.PI * (hour - 6)) / 12),
      )
    : 5;

type Reading = {
  air: number; // lo que de verdad hace
  temp: number; // lo que marca el DHT11 (grados enteros, nunca bajo 0)
  hum: number;
  light: number;
  rain: boolean;
};

function readingAt(tick: number, spot: Spot): Reading {
  const day = Math.min(DAYS.length - 1, Math.floor(tick / 24));
  const hour = tick - day * 24;
  const air = airAt(day, hour);
  const light = lightAt(day, hour);
  const rain = DAYS[day].rain.includes(hour);
  const mid = (DAYS[day].min + DAYS[day].max) / 2;
  // Mal puesta, la estación mide su propio calor y no el del aire.
  const bias =
    spot === "sol"
      ? rain
        ? 0
        : (9 * light) / 1023
      : spot === "pared"
        ? light < 100
          ? 3
          : 1.5
        : 0;
  return {
    air,
    temp: Math.max(0, Math.min(50, Math.round(air + bias))),
    hum: Math.max(
      20,
      Math.min(
        90,
        Math.round(DAYS[day].hum + (mid - air) * 2.2 + (rain ? 6 : 0)),
      ),
    ),
    light,
    rain,
  };
}

type Row = {
  hours: number; // horas ya medidas de ese día
  min: number;
  max: number;
  rain: number;
  sun: number;
  realMax: number;
  realFrost: boolean;
};

/** El cuaderno: lo que la estación lleva anotado de cada día hasta la hora `tick`. */
function notebook(tick: number, spot: Spot): Row[] {
  const rows: Row[] = DAYS.map(() => ({
    hours: 0,
    min: 99,
    max: -99,
    rain: 0,
    sun: 0,
    realMax: -99,
    realFrost: false,
  }));
  for (let i = 0; i < Math.min(tick, WEEK); i++) {
    const row = rows[Math.floor(i / 24)];
    const reading = readingAt(i, spot);
    row.hours += 1;
    row.min = Math.min(row.min, reading.temp);
    row.max = Math.max(row.max, reading.temp);
    row.rain += Number(reading.rain);
    row.sun += Number(reading.light > SUN_LIMIT);
    row.realMax = Math.max(row.realMax, Math.round(reading.air));
    row.realFrost = row.realFrost || reading.air < 0;
  }
  return rows;
}

const rainiestOf = (rows: Row[]) =>
  rows.reduce((best, row, i) => (row.rain > rows[best].rain ? i : best), 0);

function achievedOf(tick: number, spot: Spot, selected: number | null) {
  const flags: string[] = [];
  const rows = notebook(tick, spot);
  if (spot === "sol")
    for (let i = 0; i < Math.min(tick, WEEK); i++) {
      const reading = readingAt(i, spot);
      if (reading.temp - reading.air >= 6) {
        flags.push("sun-error");
        break;
      }
    }
  if (spot === "garita" && tick >= WEEK) flags.push("week-good");
  if (selected !== null && rows[selected].hours > 0) {
    if (rows[selected].min <= 0) flags.push("frost-night");
    if (tick >= WEEK && selected === rainiestOf(rows)) flags.push("rain-day");
  }
  return flags;
}

const pad = (text: string) => text.padEnd(16).slice(0, 16);
const clock = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

const SKY: Record<Sky | "noche", string> = {
  noche: "#1f2b3d",
  sol: "#cfe6f2",
  nube: "#d9dee2",
  lluvia: "#b9c4cf",
};

export default function WeatherSimulator({ onFlags }: SimProps) {
  const [tick, setTick] = useState(0);
  const [spot, setSpot] = useState<Spot>("sol");
  const [running, setRunning] = useState(true);
  const [selected, setSelected] = useState<number | null>(null);
  const [tab, setTab] = useState<Tab>("cuaderno");
  const [screen, setScreen] = useState(0);
  const report = useFlags(onFlags);
  const { t } = useLang();

  const done = tick >= WEEK;

  // La semana avanza sola: una hora simulada en cada paso.
  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(() => {
      setTick(tick + 1);
      report([], achievedOf(tick + 1, spot, selected));
    }, TICK_MS);
    return () => clearTimeout(timer);
  }, [tick, spot, selected, running, done, report]);

  // La pantalla LCD rota entre tres vistas.
  useEffect(() => {
    const timer = setInterval(
      () => setScreen((value) => (value + 1) % 3),
      1800,
    );
    return () => clearInterval(timer);
  }, []);

  const restart = (nextSpot: Spot = spot) => {
    setSpot(nextSpot);
    setTick(0);
    setSelected(null);
    setRunning(true);
  };
  const pick = (index: number) => {
    const next = selected === index ? null : index;
    setSelected(next);
    report([], achievedOf(tick, spot, next));
  };

  const now = Math.min(tick, WEEK - 1);
  const day = Math.floor(now / 24);
  const hour = now - day * 24;
  const reading = readingAt(now, spot);
  const rows = notebook(tick, spot);
  const today = rows[day];
  const rainiest = rainiestOf(rows);
  const night = reading.light < 100;
  const sky = night ? "noche" : DAYS[day].sky;
  const error = reading.temp - Math.round(reading.air);
  const frostNow = reading.air < 0;

  const lcd = [
    [`Temp ${reading.temp} C`, `Humedad ${reading.hum} %`],
    [`Lluvia: ${reading.rain ? "SI" : "no"}`, `Luz: ${reading.light}`],
    [
      `Min ${today.hours ? today.min : reading.temp} C`,
      `Max ${today.hours ? today.max : reading.temp} C`,
    ],
  ][screen];

  // Línea del programa que más importa en esta hora.
  const codeLine = reading.rain
    ? 3
    : reading.light > SUN_LIMIT
      ? 4
      : hour === 23
        ? 6
        : reading.temp <= today.min
          ? 1
          : reading.temp >= today.max
            ? 2
            : 0;

  let tone: Tone = "idle";
  let message: string;
  if (selected !== null && rows[selected].hours > 0) {
    const row = rows[selected];
    const vars = {
      dia: t(DAYS[selected].name),
      min: row.min,
      max: row.max,
      real: row.realMax,
      lluvia: row.rain,
      sol: row.sun,
    };
    if (row.min <= 0) {
      tone = "danger";
      message = t(
        "{dia}: la mínima fue {min} °C. ¡Helada! El cielo estuvo limpio y el aire seco, como avisan los mayores.",
        vars,
      );
    } else if (row.realFrost) {
      tone = "warn";
      message = t(
        "{dia}: el cuaderno dice mínima {min} °C, pero esa noche heló. La pared guardó calor y engañó al sensor.",
        vars,
      );
    } else if (row.max - row.realMax >= 5) {
      tone = "warn";
      message = t(
        "{dia}: el cuaderno dice máxima {max} °C, pero el aire llegó solo a {real} °C. El sol calentó el sensor.",
        vars,
      );
    } else if (done && selected === rainiest) {
      tone = "ok";
      message = t(
        "{dia}: llovió {lluvia} horas, el día más lluvioso. La tierra quedó húmeda: buen momento para sembrar.",
        vars,
      );
    } else {
      message = t(
        "{dia}: mínima {min} °C, máxima {max} °C, {lluvia} h de lluvia y {sol} h de sol fuerte.",
        vars,
      );
    }
  } else if (done) {
    tone = spot === "garita" ? "ok" : "warn";
    message =
      spot === "garita"
        ? t(
            "Semana completa y bien medida. Toca un día del cuaderno para ver sus datos.",
          )
        : t(
            "Semana completa, pero los datos engañan. Lleva la estación a la garita y mide otra vez.",
          );
  } else if (spot === "sol" && error >= 5) {
    tone = "warn";
    message = t(
      "Al sol el sensor marca {s} °C, pero el aire está a {a} °C. El cuaderno anota un calor que no existe.",
      { s: reading.temp, a: Math.round(reading.air) },
    );
  } else if (spot === "pared" && error >= 2) {
    tone = "warn";
    message = t(
      "La pared de adobe guarda calor: el sensor marca {s} °C y el aire está a {a} °C.",
      { s: reading.temp, a: Math.round(reading.air) },
    );
  } else if (frostNow) {
    tone = "danger";
    message = t(
      "Helada: el aire bajó a {a} °C. El DHT11 no baja de 0 °C: cuando marca 0, el cuaderno anota helada.",
      { a: Math.round(reading.air) },
    );
  } else if (reading.rain) {
    message = t(
      "Llueve: las gotas unen las pistas del sensor de lluvia y el programa cuenta una hora más.",
    );
  } else {
    message = t(
      "La estación mide cada hora y guarda la mínima, la máxima, la lluvia y el sol de cada día.",
    );
  }

  // Dibujo
  const sunX = 60 + ((hour - 6) / 12) * 230;
  const sunY = 86 - 62 * Math.sin((Math.PI * (hour - 6)) / 12);
  const sensorX = spot === "pared" ? 66 : 132;
  const bad = Math.abs(error) >= 2;

  return (
    <SimFrame
      title={t("Estación del clima")}
      caption={t("DHT11 · lluvia · LDR · LCD")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 200"
            role="img"
            aria-label={t(
              "Estación del clima. {dia}, {hora}. El sensor marca {s} grados y {h} por ciento de humedad.",
              {
                dia: t(DAYS[day].name),
                hora: clock(hour),
                s: reading.temp,
                h: reading.hum,
              },
            )}
          >
            <defs>
              <clipPath id="ap-weather-sky">
                <rect x="6" y="6" width="328" height="118" rx="10" />
              </clipPath>
            </defs>
            <g clipPath="url(#ap-weather-sky)">
              <rect x="6" y="6" width="328" height="118" fill={SKY[sky]} />
              {night ? (
                <>
                  <circle cx="286" cy="30" r="9" fill="#f5eedf" />
                  <circle cx="290" cy="27" r="8" fill={SKY.noche} />
                  {DAYS[day].clear > 0.8 &&
                    [
                      [150, 22],
                      [182, 40],
                      [214, 18],
                      [242, 46],
                      [120, 44],
                      [308, 56],
                      [196, 62],
                      [262, 20],
                    ].map(([x, y]) => (
                      <circle
                        key={`${x}-${y}`}
                        cx={x}
                        cy={y}
                        r="1.4"
                        fill="#f5eedf"
                      />
                    ))}
                </>
              ) : (
                <>
                  <circle
                    cx={sunX}
                    cy={sunY}
                    r="20"
                    fill="var(--ap-amber)"
                    opacity={0.25 * DAYS[day].clear}
                  />
                  <circle
                    cx={sunX}
                    cy={sunY}
                    r="11"
                    fill="var(--ap-amber)"
                    opacity={0.35 + 0.65 * DAYS[day].clear}
                  />
                </>
              )}
              {DAYS[day].sky !== "sol" &&
                [
                  [176, 30],
                  [248, 44],
                  [112, 46],
                ].map(([x, y]) => (
                  <g
                    key={x}
                    fill={
                      night
                        ? "#4a566b"
                        : DAYS[day].sky === "lluvia"
                          ? "#8795a5"
                          : "#f5f2ea"
                    }
                  >
                    <ellipse cx={x} cy={y} rx="26" ry="10" />
                    <ellipse cx={x - 12} cy={y - 7} rx="13" ry="9" />
                    <ellipse cx={x + 9} cy={y - 9} rx="15" ry="10" />
                  </g>
                ))}
              {reading.rain &&
                Array.from({ length: 18 }, (_, i) => {
                  const x = 96 + ((i * 53) % 232);
                  const y = 54 + ((i * 29 + tick * 17) % 50);
                  return (
                    <path
                      key={i}
                      d={`M${x} ${y} l-3 9`}
                      stroke="#3f6f95"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  );
                })}
              {/* Cerros y chacra */}
              <path
                d="M6 104 L70 62 L118 92 L176 54 L236 96 L286 70 L334 100 V124 H6Z"
                fill={night ? "#2c3b52" : "#9db59a"}
              />
              <rect
                x="6"
                y="104"
                width="328"
                height="20"
                fill={night ? "#3a3f3a" : frostNow ? "#dfe9ec" : "#c9a36b"}
              />
              {frostNow && (
                <rect
                  x="6"
                  y="104"
                  width="328"
                  height="4"
                  fill="#f4fbff"
                  opacity="0.9"
                />
              )}
              {/* Casa de adobe */}
              <rect
                x="14"
                y="62"
                width="46"
                height="46"
                fill="#b9824f"
                stroke="var(--ap-ink)"
                strokeWidth="1.5"
              />
              <path
                d="M9 64 L37 44 L65 64Z"
                fill="#8a4b32"
                stroke="var(--ap-ink)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <rect x="24" y="82" width="12" height="26" fill="#5c3a22" />
              {/* Estación: poste, garita y sensores */}
              {spot !== "pared" && (
                <path
                  d={`M${sensorX} 108 V78`}
                  stroke="var(--ap-ink)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
              {spot === "garita" && (
                <>
                  <rect
                    x={sensorX - 15}
                    y="56"
                    width="30"
                    height="24"
                    rx="2"
                    fill="#fffaf1"
                    stroke="var(--ap-ink)"
                    strokeWidth="1.5"
                  />
                  {[62, 67, 72, 77].map((y) => (
                    <path
                      key={y}
                      d={`M${sensorX - 12} ${y} H${sensorX + 12}`}
                      stroke="var(--ap-line-strong)"
                      strokeWidth="1.5"
                    />
                  ))}
                  <path
                    d={`M${sensorX - 20} 57 L${sensorX} 48 L${sensorX + 20} 57Z`}
                    fill="#fffaf1"
                    stroke="var(--ap-ink)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </>
              )}
              <rect
                x={sensorX - 6}
                y={spot === "garita" ? 63 : 66}
                width="12"
                height="13"
                rx="1.5"
                fill="#3f8fd0"
                stroke="var(--ap-ink)"
                strokeWidth="1.2"
              />
              {spot === "sol" &&
                !night &&
                !reading.rain &&
                DAYS[day].clear > 0.5 && (
                  <path
                    d={`M${sensorX + 12} 60 l8 -7 M${sensorX + 15} 70 l10 -2 M${sensorX - 12} 60 l-8 -7`}
                    stroke="var(--ap-orange)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              {/* Placa del sensor de lluvia, inclinada sobre su poste */}
              <path
                d="M188 108 V92"
                stroke="var(--ap-ink)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M176 94 L200 86 L202 90 L178 98Z"
                fill={reading.rain ? "#3f6f95" : "#c9b458"}
                stroke="var(--ap-ink)"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>
            <rect
              x="6"
              y="6"
              width="328"
              height="118"
              rx="10"
              fill="none"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />
            <rect
              x="14"
              y="13"
              width="92"
              height="20"
              rx="10"
              fill="var(--ap-card)"
              opacity="0.92"
            />
            <text
              x="60"
              y="27"
              textAnchor="middle"
              className="ap-sim-tick"
              style={{ fill: "var(--ap-ink)" }}
            >
              {t(DAYS[day].short).toUpperCase()} · {clock(hour)}
            </text>

            {/* Pantalla LCD de 16×2 */}
            <rect
              x="6"
              y="134"
              width="196"
              height="60"
              rx="6"
              fill="#1f6b45"
              className="ap-symbol"
            />
            <rect
              x="16"
              y="141"
              width="176"
              height="46"
              rx="3"
              fill="#c5d86d"
              stroke="#12301f"
              strokeWidth="2"
            />
            {lcd.map((line, row) => (
              <text
                key={row}
                x="23"
                y={159 + row * 20}
                textLength="162"
                lengthAdjust="spacing"
                fill="#24301a"
                style={{
                  fontFamily: "var(--ap-font-mono), monospace",
                  fontSize: 13,
                  fontWeight: 600,
                  whiteSpace: "pre",
                }}
              >
                {pad(line)}
              </text>
            ))}

            {/* El sensor frente al aire de verdad */}
            <text x="216" y="148" className="ap-sim-tick">
              {t("SENSOR")}
            </text>
            <text
              x="334"
              y="150"
              textAnchor="end"
              className="ap-sim-value"
              style={bad ? { fill: "var(--ap-red)" } : undefined}
            >
              {reading.temp} °C
            </text>
            <text x="216" y="170" className="ap-sim-tick">
              {t("AIRE")}
            </text>
            <text x="334" y="172" textAnchor="end" className="ap-sim-value">
              {Math.round(reading.air)} °C
            </text>
            <text x="216" y="192" className="ap-sim-tick">
              {t("HUMEDAD")}
            </text>
            <text x="334" y="194" textAnchor="end" className="ap-sim-value">
              {reading.hum} %
            </text>
            <ProbePoints
              points={[
                // El módulo de lluvia da 0 V cuando la placa se moja y 5 V cuando está seca.
                { id: "rain", x: 196, y: 98, v: reading.rain ? 0 : 5 },
                { id: "gnd", x: 188, y: 110, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-toggles" style={{ marginTop: 10 }}>
            <Segment
              label={t("Dónde está la estación")}
              value={spot}
              onChange={(value) => restart(value)}
              options={[
                { value: "sol", label: t("Al sol") },
                { value: "garita", label: t("Garita") },
                { value: "pared", label: t("Pared") },
              ]}
            />
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              disabled={done}
              aria-pressed={!running}
              onClick={() => setRunning(!running)}
            >
              {running && !done ? t("Pausar") : t("Seguir")}
            </button>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              onClick={() => restart()}
            >
              {t("Otra semana")}
            </button>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ marginTop: 12 }}>
        <Segment
          label={t("Qué ver")}
          value={tab}
          onChange={setTab}
          options={[
            { value: "cuaderno", label: t("Cuaderno") },
            { value: "programa", label: t("Programa") },
          ]}
        />
        <span className="ap-sim-note">
          {tab === "cuaderno" ? t("Toca un día.") : t("Se repite cada hora.")}
        </span>
      </div>
      {tab === "cuaderno" ? (
        <div
          role="group"
          aria-label={t("Cuaderno de campo de la semana")}
          style={{
            display: "grid",
            marginTop: 10,
            border: "1.5px solid var(--ap-line-strong)",
            borderRadius: 12,
            overflow: "hidden",
            background: "var(--ap-paper)",
            fontSize: "0.84rem",
          }}
        >
          <div
            aria-hidden
            className="ap-eyebrow"
            style={{
              display: "grid",
              gridTemplateColumns: "1.3fr repeat(4, 1fr)",
              padding: "4px 10px",
              fontSize: "0.68rem",
              letterSpacing: "0.06em",
              borderBottom: "1.5px solid var(--ap-line)",
            }}
          >
            <span>{t("Día")}</span>
            <span>{t("Mín")}</span>
            <span>{t("Máx")}</span>
            <span>{t("Lluvia")}</span>
            <span>{t("Sol")}</span>
          </div>
          {rows.map((row, i) => {
            const started = row.hours > 0;
            const frost = started && row.min <= 0;
            return (
              <button
                key={DAYS[i].name}
                type="button"
                disabled={!started}
                aria-pressed={selected === i}
                aria-label={
                  started
                    ? t(
                        "{dia}: mínima {min}, máxima {max}, {lluvia} horas de lluvia, {sol} horas de sol",
                        {
                          dia: t(DAYS[i].name),
                          min: row.min,
                          max: row.max,
                          lluvia: row.rain,
                          sol: row.sun,
                        },
                      )
                    : t("{dia}: todavía sin datos", { dia: t(DAYS[i].name) })
                }
                onClick={() => pick(i)}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.3fr repeat(4, 1fr)",
                  alignItems: "center",
                  minHeight: 23,
                  padding: "1px 10px",
                  border: 0,
                  borderTop: i ? "1px solid var(--ap-line)" : 0,
                  background:
                    selected === i
                      ? "var(--ap-teal-soft)"
                      : i === day && !done
                        ? "var(--ap-card-strong)"
                        : "transparent",
                  textAlign: "left",
                  fontVariantNumeric: "tabular-nums",
                  opacity: started ? 1 : 0.45,
                  cursor: started ? "pointer" : "default",
                }}
              >
                <b>{t(DAYS[i].short)}</b>
                <span
                  style={
                    frost ? { color: "#2f6690", fontWeight: 700 } : undefined
                  }
                >
                  {started ? `${row.min}°` : "–"}
                </span>
                <span>{started ? `${row.max}°` : "–"}</span>
                <span
                  style={
                    row.rain ? { color: "#2f6690", fontWeight: 600 } : undefined
                  }
                >
                  {started ? `${row.rain} h` : "–"}
                </span>
                <span>{started ? `${row.sun} h` : "–"}</span>
              </button>
            );
          })}
        </div>
      ) : (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={codeLine}
          lines={[
            `t = dht.readTemperature();  // ${reading.temp}`,
            "if (t < minima) minima = t;",
            "if (t > maxima) maxima = t;",
            `if (analogRead(A1) < ${RAIN_LIMIT}) horasLluvia++;`,
            `if (analogRead(A0) > ${SUN_LIMIT}) horasSol++;`,
            "mostrarEnLCD();",
            "if (++horas == 24) anotarDia();",
            "delay(3600000);  // 1 hora",
          ]}
        />
      )}
      <Status tone={tone}>{message}</Status>
    </SimFrame>
  );
}
