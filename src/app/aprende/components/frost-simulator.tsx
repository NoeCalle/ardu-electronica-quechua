"use client";

import { useEffect, useState } from "react";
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
  toneWave,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const NIGHT = 720; // minutos, de las 18:00 a las 06:00
const STEP = 5; // minutos simulados por paso
const TICK_MS = 100;
const HEAD_START = 60; // minutos que hacen falta para salir a tapar

type Sky = "clear" | "cloudy";

/** Aire junto a las plantas: con cielo limpio hiela de madrugada; con nubes se queda en unos 5 °C. */
function airAt(minute: number, sky: Sky) {
  const progress = Math.min(minute, 690) / 690;
  const lowest = sky === "clear" ? -3 : 5;
  const dawn = minute > 690 ? (minute - 690) * 0.02 : 0;
  return (
    11 - (11 - lowest) * progress ** 0.9 + dawn + 0.3 * Math.sin(minute / 26)
  );
}

/** Pequeño baile de la medida: ráfagas de aire y ruido del sensor. */
const wobble = (minute: number) =>
  0.4 * Math.sin(minute * 1.7) + 0.22 * Math.sin(minute * 0.63 + 1);

/** Lo que entrega analogRead con un LM35: 10 mV por grado y nunca menos de unos 2 °C. */
const readingAt = (minute: number, sky: Sky) =>
  Math.max(4, Math.round(((airAt(minute, sky) + wobble(minute)) * 1023) / 500));

const toDegrees = (reading: number) => (reading * 500) / 1023;

type Night = {
  air: number;
  reading: number;
  degrees: number;
  alarm: boolean;
  rings: number;
  first: number | null;
  frost: number | null;
  lowest: number;
  spans: [number, number][];
};

/** Repite la noche desde las 18:00 hasta `minute` con el programa elegido. */
function replay(
  minute: number,
  sky: Sky,
  limit: number,
  twoLimits: boolean,
): Night {
  const night: Night = {
    air: 0,
    reading: 0,
    degrees: 0,
    alarm: false,
    rings: 0,
    first: null,
    frost: null,
    lowest: 99,
    spans: [],
  };
  for (let m = 0; m <= minute; m += STEP) {
    night.air = airAt(m, sky);
    night.reading = readingAt(m, sky);
    night.degrees = toDegrees(night.reading);
    night.lowest = Math.min(night.lowest, night.air);
    const was = night.alarm;
    if (night.degrees < limit) night.alarm = true;
    else if (!twoLimits || night.degrees > limit + 1) night.alarm = false;
    if (night.alarm && !was) {
      night.rings += 1;
      night.first ??= m;
      night.spans.push([m, m]);
    }
    if (night.alarm) night.spans[night.spans.length - 1][1] = m + STEP;
    if (night.air < 0 && night.frost === null) night.frost = m;
  }
  return night;
}

const headStart = (night: Night) =>
  night.frost !== null && night.first !== null
    ? night.frost - night.first
    : null;

function achievedAt(
  minute: number,
  sky: Sky,
  limit: number,
  twoLimits: boolean,
) {
  const night = replay(minute, sky, limit, twoLimits);
  const lead = headStart(night);
  const done = minute >= NIGHT;
  const flags: string[] = [];
  if (sky === "clear" && night.frost !== null) {
    if (lead !== null && lead >= HEAD_START) flags.push("warned");
    else flags.push("missed");
    if (done && night.rings === 1 && lead !== null && lead >= HEAD_START)
      flags.push("one-ring");
  }
  if (sky === "cloudy" && done && night.rings === 0 && limit >= 2)
    flags.push("quiet-cloudy");
  return flags;
}

const clock = (minute: number) => {
  const total = (18 * 60 + minute) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};

const TRACK = { left: 34, right: 326 };
const xOf = (minute: number) =>
  TRACK.left + (Math.min(minute, NIGHT) / NIGHT) * (TRACK.right - TRACK.left);

const STARS = [
  [112, 16, 1.1],
  [140, 34, 0.8],
  [168, 12, 1],
  [196, 30, 0.7],
  [222, 14, 1.2],
  [246, 40, 0.8],
  [312, 46, 0.9],
  [92, 38, 0.7],
  [266, 20, 0.7],
] as const;
const PLANTS = [136, 162, 188, 214, 240, 266, 292];

export default function FrostSimulator({ onFlags }: SimProps) {
  const [minute, setMinute] = useState(0);
  const [sky, setSky] = useState<Sky>("clear");
  const [limit, setLimit] = useState(6);
  const [twoLimits, setTwoLimits] = useState(false);
  const [running, setRunning] = useState(true);
  const report = useFlags(onFlags);
  const { t } = useLang();

  const done = minute >= NIGHT;

  // La noche avanza sola: 5 minutos simulados en cada paso.
  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(() => {
      const next = Math.min(NIGHT, minute + STEP);
      setMinute(next);
      report([], achievedAt(next, sky, limit, twoLimits));
    }, TICK_MS);
    return () => clearTimeout(timer);
  }, [minute, sky, limit, twoLimits, running, done, report]);

  const restart = () => {
    setMinute(0);
    setRunning(true);
  };

  const night = replay(minute, sky, limit, twoLimits);
  const lead = headStart(night);
  const frozen = night.frost !== null;
  const onTime = lead !== null && lead >= HEAD_START;
  const awake = night.first !== null;
  const covered = awake && minute >= (night.first ?? 0) + 40;
  const burnt = frozen && !onTime;
  const beep = night.alarm && (minute / STEP) % 2 === 0;
  const span = (minutes: number) =>
    t("{h} h {min} min", {
      h: Math.floor(minutes / 60),
      min: minutes % 60,
    });

  let tone: Tone = "idle";
  let message: string;
  if (sky === "cloudy" && done) {
    if (night.rings === 0) {
      tone = limit >= 2 ? "ok" : "warn";
      message =
        limit >= 2
          ? t(
              "Noche nublada sin helada: el aire no bajó de {min} °C y la alarma no sonó. Todos durmieron tranquilos.",
              { min: fmt(night.lowest) },
            )
          : t(
              "La alarma no sonó, pero con el límite en {lim} °C tampoco avisaría una helada de verdad.",
              { lim: limit },
            );
    } else {
      tone = "warn";
      message = t(
        "Falsa alarma: no heló (mínimo {min} °C), pero la alarma se encendió {n} veces. Baja el límite.",
        { min: fmt(night.lowest), n: night.rings },
      );
    }
  } else if (frozen && !onTime) {
    tone = "danger";
    message =
      lead === null
        ? t(
            "La helada llegó a las {hora} y la alarma no sonó. Este sensor no mide menos de 2 °C: nunca vio el límite de {lim} °C.",
            { hora: clock(night.frost ?? 0), lim: limit },
          )
        : t(
            "La helada llegó a las {hora}. La alarma avisó muy tarde: no hubo tiempo de tapar las plantas.",
            { hora: clock(night.frost ?? 0) },
          );
  } else if (frozen && done) {
    tone = night.rings === 1 ? "ok" : "warn";
    message =
      night.rings === 1
        ? t(
            "Noche completa. La alarma avisó {tiempo} antes de la helada y se encendió una sola vez.",
            { tiempo: span(lead ?? 0) },
          )
        : t(
            "La alarma avisó {tiempo} antes, pero se encendió {n} veces. Con dos límites sonaría una sola vez.",
            { tiempo: span(lead ?? 0), n: night.rings },
          );
  } else if (frozen) {
    tone = "ok";
    message = t(
      "Empezó a helar a las {hora}. La alarma avisó {tiempo} antes: dio tiempo de tapar los almácigos.",
      { hora: clock(night.frost ?? 0), tiempo: span(lead ?? 0) },
    );
  } else if (night.alarm) {
    tone = "warn";
    message = t(
      "¡Alarma! El sensor marca {grados} °C, menos que el límite de {lim} °C. La familia se levanta a mirar la chacra.",
      { grados: fmt(night.degrees), lim: limit },
    );
  } else if (awake) {
    message = t(
      "La alarma calló porque el sensor volvió a marcar {grados} °C. Lleva {n} encendidas esta noche.",
      { grados: fmt(night.degrees), n: night.rings },
    );
  } else {
    message = t(
      "Todo tranquilo. El sensor marca {grados} °C y la alarma espera a que baje de {lim} °C.",
      { grados: fmt(night.degrees), lim: limit },
    );
  }

  const readouts = [
    { label: t("AIRE"), value: `${fmt(night.air)} °C`, cold: night.air < 0 },
    { label: "A0", value: String(night.reading) },
    { label: t("SENSOR"), value: `${fmt(night.degrees)} °C` },
  ];

  return (
    <SimFrame
      title={t("Una noche en la chacra")}
      caption={t("LM35 en A0 · zumbador en el pin 8")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 200"
            role="img"
            aria-label={t(
              "Chacra de noche a las {hora}. Aire a {aire} grados, sensor en {grados} grados, alarma {estado}",
              {
                hora: clock(minute),
                aire: fmt(night.air),
                grados: fmt(night.degrees),
                estado: night.alarm ? t("encendida") : t("apagada"),
              },
            )}
          >
            <defs>
              <clipPath id="ap-frost-scene">
                <rect x="4" y="4" width="332" height="118" rx="10" />
              </clipPath>
            </defs>
            <g clipPath="url(#ap-frost-scene)">
              <rect
                x="4"
                y="4"
                width="332"
                height="118"
                fill={sky === "clear" ? "#1b2740" : "#2c3546"}
              />
              {minute > 660 && (
                <rect
                  x="4"
                  y="4"
                  width="332"
                  height="118"
                  fill="#e5713a"
                  opacity={((minute - 660) / 60) * 0.28}
                />
              )}
              {sky === "clear" ? (
                <>
                  {STARS.map(([cx, cy, r]) => (
                    <circle
                      key={`${cx}-${cy}`}
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="#f5eedf"
                    />
                  ))}
                  <circle cx="296" cy="24" r="9" fill="#f3e7c2" />
                  <circle cx="300" cy="21" r="8" fill="#1b2740" />
                </>
              ) : (
                [
                  [130, 24],
                  [214, 36],
                  [292, 20],
                ].map(([cx, cy]) => (
                  <g key={cx} fill="#56627a">
                    <ellipse cx={cx} cy={cy} rx="30" ry="9" />
                    <ellipse cx={cx - 14} cy={cy - 6} rx="14" ry="8" />
                    <ellipse cx={cx + 12} cy={cy - 7} rx="16" ry="9" />
                  </g>
                ))
              )}
              {/* Cerros */}
              <path
                d="M4 96 L46 62 L78 84 L128 50 L176 88 L228 58 L276 86 L312 66 L336 82 V122 H4Z"
                fill="#121a2b"
              />
              <path d="M128 50 l-9 9 6 -2 4 5 5 -6 6 3Z" fill="#dfe6ee" />
              {/* Suelo de la chacra */}
              <rect x="4" y="100" width="332" height="22" fill="#3b3325" />
              {frozen && (
                <rect
                  x="4"
                  y="100"
                  width="332"
                  height="22"
                  fill="#e6f0f8"
                  opacity="0.45"
                />
              )}
              {[112, 118].map((y) => (
                <path
                  key={y}
                  d={`M112 ${y} H336`}
                  stroke="#2a2419"
                  strokeWidth="1.2"
                />
              ))}
              {/* Plantas del almácigo */}
              {PLANTS.map((x) => (
                <g
                  key={x}
                  transform={`translate(${x} 110)`}
                  stroke={burnt ? "#8a6a3c" : "#6fb46a"}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                >
                  {burnt ? (
                    <path d="M0 0 V-5 M0 -5 q-6 0 -6 5 M0 -5 q6 0 6 5" />
                  ) : (
                    <path d="M0 0 V-8 M0 -5 q-6 -1 -7 -7 M0 -5 q6 -1 7 -7" />
                  )}
                </g>
              ))}
              {covered && (
                <path
                  d="M124 112 q4 -24 20 -24 H284 q16 0 20 24Z"
                  fill="#d9b56a"
                  fillOpacity="0.88"
                  stroke="#8f7435"
                  strokeWidth="1.5"
                />
              )}
              {/* Casa */}
              <path d="M14 112 V84 H62 V112Z" fill="#7a5539" />
              <path d="M8 86 L38 66 L68 86Z" fill="#4c3524" />
              <rect
                x="28"
                y="92"
                width="13"
                height="11"
                rx="1.5"
                fill={awake ? "#f2c14e" : "#232d42"}
                stroke="#2b1d12"
                strokeWidth="1.2"
              />
              {/* Poste con el sensor */}
              <path d="M96 112 V84" stroke="#b9a98a" strokeWidth="3" />
              <rect
                x="88"
                y="74"
                width="16"
                height="11"
                rx="2"
                fill="#f5eedf"
                stroke="#1f2b3d"
                strokeWidth="1.2"
              />
              <circle
                cx="96"
                cy="79.5"
                r="2.6"
                fill={night.alarm ? "#ff5a3c" : "#6b3a32"}
              />
              {beep && (
                <g
                  fill="none"
                  stroke="#f2a541"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M108 72 q5 7 0 15" />
                  <path d="M113 68 q8 11 0 23" />
                  <path d="M84 72 q-5 7 0 15" />
                  <path d="M79 68 q-8 11 0 23" />
                </g>
              )}
              <text
                x="16"
                y="24"
                className="ap-sim-value"
                style={{ fill: "#f5eedf" }}
              >
                {clock(minute)}
              </text>
            </g>
            <rect
              x="4"
              y="4"
              width="332"
              height="118"
              rx="10"
              fill="none"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />

            {/* Lo que pasa de verdad y lo que ve el Arduino */}
            {readouts.map((item, i) => (
              <g key={item.label} transform={`translate(${34 + i * 106} 142)`}>
                <text className="ap-sim-tick">{item.label}</text>
                <text
                  x={item.label.length * 7 + 8}
                  className="ap-sim-value"
                  style={item.cold ? { fill: "#3f6f95" } : undefined}
                >
                  {item.value}
                </text>
              </g>
            ))}

            {/* Línea de la noche: cuándo sonó la alarma y cuándo heló */}
            <rect
              x={TRACK.left}
              y="160"
              width={TRACK.right - TRACK.left}
              height="12"
              rx="3"
              fill="var(--ap-line)"
            />
            {night.spans.map(([from, to]) => (
              <rect
                key={from}
                x={xOf(from)}
                y="160"
                width={Math.max(1.5, xOf(Math.min(to, minute)) - xOf(from))}
                height="6"
                fill="var(--ap-orange)"
              />
            ))}
            {night.frost !== null && (
              <rect
                x={xOf(night.frost)}
                y="166"
                width={Math.max(1.5, xOf(minute) - xOf(night.frost))}
                height="6"
                fill="#7fb2d9"
              />
            )}
            <path
              d={`M${xOf(minute)} 156 V176`}
              stroke="var(--ap-ink)"
              strokeWidth="1.5"
            />
            {[0, 180, 360, 540, 720].map((m) => (
              <text
                key={m}
                x={xOf(m)}
                y="187"
                textAnchor="middle"
                className="ap-sim-tick"
              >
                {clock(m)}
              </text>
            ))}
            <g transform="translate(34 198)">
              <rect y="-7" width="9" height="6" fill="var(--ap-orange)" />
              <text x="13" className="ap-sim-tick">
                {t("ALARMA")}
              </text>
              <rect x="150" y="-7" width="9" height="6" fill="#7fb2d9" />
              <text x="163" className="ap-sim-tick">
                {t("HELADA")}
              </text>
            </g>
            <ProbePoints
              points={[
                // LM35: 10 mV por grado (lo que lee analogRead en A0).
                { id: "sensor", x: 96, y: 100, v: (night.reading * 5) / 1023 },
                // El zumbador suena a ratos: recibe una onda de 2000 Hz cuando pita.
                { id: "buzzer", x: 96, y: 72, v: beep ? toneWave(2000) : 0 },
                { id: "gnd", x: 72, y: 112, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div
            className="ap-sim-toggles"
            style={{ flexWrap: "wrap", marginTop: 8 }}
          >
            <Segment
              label={t("Cielo")}
              value={sky}
              onChange={(value) => {
                setSky(value);
                restart();
              }}
              options={[
                { value: "clear", label: t("Despejado") },
                { value: "cloudy", label: t("Nublado") },
              ]}
            />
            <button
              type="button"
              className="ap-button ap-button-small"
              disabled={done}
              aria-pressed={!running}
              onClick={() => setRunning(!running)}
            >
              {running && !done ? t("Pausar") : t("Seguir")}
            </button>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              onClick={restart}
            >
              {t("Otra noche")}
            </button>
          </div>
        </>
      }
    >
      <Segment
        label={t("Límites del programa")}
        value={twoLimits ? "two" : "one"}
        onChange={(value) => {
          setTwoLimits(value === "two");
          restart();
        }}
        options={[
          { value: "one", label: t("Un límite") },
          { value: "two", label: t("Dos límites") },
        ]}
      />
      <Slider
        label={t("Avisar bajo")}
        display={`${limit} °C`}
        value={limit}
        min={1}
        max={8}
        onChange={(value) => {
          setLimit(value);
          restart();
        }}
      />
      <CodeBlock
        label={t("Programa de Arduino")}
        active={night.alarm ? 2 : 1}
        lines={[
          "lectura = analogRead(A0);",
          "grados = lectura * 500.0 / 1023;",
          `if (grados < ${limit}) alarma = true;`,
          twoLimits
            ? `if (grados > ${limit + 1}) alarma = false;`
            : "else alarma = false;",
          "digitalWrite(13, alarma);",
          "if (alarma) tone(8, 2000, 300);",
        ]}
      />
      <Status tone={tone}>{message}</Status>
    </SimFrame>
  );
}
