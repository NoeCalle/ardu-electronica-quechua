"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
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
  dhtWave,
} from "./sim-kit";

const T_HIGH = 28; // sobre esto, ventilar
const T_LOW = 5; // bajo esto, abrigar
const H_HIGH = 80; // sobre esto, ventilar (hongos)
const TICK_MS = 500;
const TICKS = 4; // 4 × 500 ms = una lectura cada 2 s

type SceneId = "helada" | "fitotoldo" | "lluvia";
type Ambient = { temp: number; hum: number; scene: SceneId | "" };
type Sensor = { temp: number; hum: number; tick: number };

const SCENES: Record<SceneId, { temp: number; hum: number }> = {
  helada: { temp: -3, hum: 70 },
  fitotoldo: { temp: 33, hum: 55 },
  lluvia: { temp: 14, hum: 92 },
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** El DHT11 real entrega enteros y solo cubre 0–50 °C y 20–90 % de humedad. */
const measure = (ambient: { temp: number; hum: number }) => ({
  temp: clamp(Math.round(ambient.temp), 0, 50),
  hum: clamp(Math.round(ambient.hum), 20, 90),
});

export default function DhtSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const clipId = useId();
  const [ambient, setAmbient] = useState<Ambient>({
    temp: 18,
    hum: 55,
    scene: "",
  });
  const [sensor, setSensor] = useState<Sensor>({ temp: 18, hum: 55, tick: 0 });
  const report = useFlags(onFlags);

  const live = useRef(ambient);
  useEffect(() => {
    live.current = ambient;
  }, [ambient]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSensor((previous) => {
        const tick = (previous.tick + 1) % TICKS;
        return tick === 0
          ? { ...measure(live.current), tick }
          : { ...previous, tick };
      });
    }, TICK_MS);
    return () => clearInterval(timer);
  }, []);

  const hot = sensor.temp > T_HIGH;
  const cold = sensor.temp < T_LOW;
  const humid = sensor.hum > H_HIGH;
  const ventilate = hot || humid;
  const fresh = measure(ambient);
  const stale = fresh.temp !== sensor.temp || fresh.hum !== sensor.hum;
  const belowRange = ambient.temp < 0 && sensor.temp === 0;

  useEffect(() => {
    const flags: string[] = [];
    if (cold) flags.push("abrigar");
    if (hot) flags.push("vent");
    if (humid && !hot) flags.push("vent-humid");
    if (belowRange) flags.push("floor");
    report(flags);
  }, [cold, hot, humid, belowRange, report]);

  const activeLine =
    sensor.tick === 0
      ? 2
      : sensor.tick === 1
        ? 3
        : sensor.tick === 2
          ? ventilate
            ? 4
            : cold
              ? 5
              : 6
          : 6;
  const reading = sensor.tick < 2;
  const wait = fmt(((TICKS - sensor.tick) * TICK_MS) / 1000);

  const mercury =
    ambient.temp < T_LOW
      ? "#3a7ca5"
      : ambient.temp > T_HIGH
        ? "var(--ap-red)"
        : "var(--ap-orange)";
  const mercuryHeight = ((ambient.temp + 5) / 45) * 50;
  const action = ventilate
    ? t("VENTILAR")
    : cold
      ? t("ABRIGAR")
      : t("TODO BIEN");
  const actionColor = ventilate
    ? "var(--ap-orange)"
    : cold
      ? "#3a7ca5"
      : "var(--ap-teal-strong)";

  let status: { tone: Tone; text: string };
  if (stale) {
    status = {
      tone: "idle",
      text: t(
        "El ambiente cambió, pero el sensor todavía muestra la lectura anterior. Espera un momento.",
      ),
    };
  } else if (belowRange) {
    status = {
      tone: "danger",
      text: t(
        "Afuera hay {t} °C, pero el DHT11 marca 0: no mide bajo cero. Igual avisa que hay que abrigar.",
        { t: ambient.temp },
      ),
    };
  } else if (cold) {
    status = {
      tone: "danger",
      text: t(
        "El sensor marca {t} °C: puede caer helada. El programa avisa que hay que abrigar las plantas y los cuyes.",
        { t: sensor.temp },
      ),
    };
  } else if (hot) {
    status = {
      tone: "warn",
      text: t(
        "El sensor marca {t} °C: hace demasiado calor en el fitotoldo. El programa manda ventilar.",
        { t: sensor.temp },
      ),
    };
  } else if (humid) {
    status = {
      tone: "warn",
      text: t(
        "Humedad de {h} %: con el aire tan húmedo salen hongos. El programa manda ventilar.",
        { h: sensor.hum },
      ),
    };
  } else {
    status = {
      tone: "ok",
      text: t(
        "Todo en orden: {t} °C y {h} % de humedad. El programa sigue vigilando.",
        { t: sensor.temp, h: sensor.hum },
      ),
    };
  }

  return (
    <SimFrame
      title={t("Sensor de clima")}
      caption={t("DHT11 en el pin 2")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 176"
            role="img"
            aria-label={t(
              "Ambiente a {t} grados y {h} por ciento de humedad. El sensor marca {st} grados y {sh} por ciento.",
              {
                t: ambient.temp,
                h: ambient.hum,
                st: sensor.temp,
                sh: sensor.hum,
              },
            )}
          >
            <defs>
              <clipPath id={clipId}>
                <path d="M0 -30C14 -8 20 2 20 12A20 20 0 0 1 -20 12C-20 2 -14 -8 0 -30Z" />
              </clipPath>
            </defs>

            {/* Ambiente real */}
            <text x="62" y="24" className="ap-sim-tick" textAnchor="middle">
              {t("AMBIENTE")}
            </text>
            <g transform="translate(36 80)">
              <rect
                x="-6"
                y="-44"
                width="12"
                height="58"
                rx="6"
                fill="var(--ap-card-strong)"
                className="ap-symbol"
              />
              <circle cy="18" r="10" fill={mercury} className="ap-symbol" />
              <rect
                x="-2.5"
                y={10 - mercuryHeight}
                width="5"
                height={mercuryHeight + 2}
                rx="2.5"
                fill={mercury}
              />
            </g>
            <text x="36" y="132" className="ap-sim-value" textAnchor="middle">
              {ambient.temp} °C
            </text>
            <g transform="translate(88 78)">
              <g clipPath={`url(#${clipId})`}>
                <rect
                  x="-22"
                  y="-32"
                  width="44"
                  height="66"
                  fill="var(--ap-card-strong)"
                />
                <rect
                  x="-22"
                  y={32 - (ambient.hum / 100) * 62}
                  width="44"
                  height="66"
                  fill="#4a90c2"
                />
              </g>
              <path
                d="M0 -30C14 -8 20 2 20 12A20 20 0 0 1 -20 12C-20 2 -14 -8 0 -30Z"
                className="ap-symbol"
              />
            </g>
            <text x="88" y="132" className="ap-sim-value" textAnchor="middle">
              {ambient.hum} %
            </text>

            {/* El aire llega al sensor */}
            <path
              d="M114 72H144"
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="2 7"
              style={{
                stroke: stale ? "var(--ap-orange)" : "var(--ap-line-strong)",
              }}
            />

            {/* Sensor DHT11 */}
            <text x="170" y="40" className="ap-sim-tick" textAnchor="middle">
              DHT11
            </text>
            <path
              d="M158 96V134H234"
              className="ap-wire"
              style={{ stroke: "var(--ap-red)" }}
            />
            <path d="M182 96V114H234" className="ap-wire" />
            <path
              d="M170 96V124H234"
              className={reading ? "ap-wire-flow" : "ap-wire"}
              style={reading ? undefined : { stroke: "var(--ap-amber)" }}
            />
            <rect
              x="150"
              y="48"
              width="40"
              height="50"
              rx="4"
              fill="#3d8fd1"
              className="ap-symbol"
            />
            {[58, 66, 74, 82].map((y) => (
              <path
                key={y}
                d={`M157 ${y}H163M167 ${y}H173M177 ${y}H183`}
                fill="none"
                stroke="#1f2b3d"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.55"
              />
            ))}

            {/* Arduino */}
            <rect
              x="234"
              y="34"
              width="94"
              height="108"
              rx="8"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <text x="281" y="50" textAnchor="middle" className="ap-uno-silk">
              ARDUINO
            </text>
            <rect x="246" y="56" width="70" height="46" rx="4" fill="#11151c" />
            <text x="281" y="76" textAnchor="middle" className="ap-sim-lcd">
              {sensor.temp} °C
            </text>
            <text x="281" y="96" textAnchor="middle" className="ap-sim-lcd">
              {sensor.hum} %
            </text>
            <text x="240" y="117" className="ap-uno-silk">
              GND
            </text>
            <text x="240" y="127" className="ap-uno-silk">
              PIN 2
            </text>
            <text x="240" y="137" className="ap-uno-silk">
              5V
            </text>
            <text
              x="281"
              y="164"
              className="ap-sim-value"
              textAnchor="middle"
              style={{ fill: actionColor }}
            >
              {action}
            </text>
            <ProbePoints
              points={[
                { id: "5v", x: 186, y: 134, v: 5 },
                // Cada 2 s el Arduino pide una lectura y el sensor responde con 40 bits.
                { id: "data", x: 210, y: 124, v: dhtWave(sensor.hum, sensor.temp) },
                { id: "gnd", x: 226, y: 114, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Sensor")}:{" "}
            <b className={cold ? "is-danger" : hot ? "is-warn" : "is-ok"}>
              {sensor.temp} °C
            </b>{" "}
            · <b className={humid ? "is-warn" : "is-ok"}>{sensor.hum} %</b> ·{" "}
            {t("próxima lectura en {s} s", { s: wait })}
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment<SceneId | "">
          label={t("Escena")}
          value={ambient.scene}
          onChange={(scene) => {
            if (scene) setAmbient({ ...SCENES[scene], scene });
          }}
          options={[
            { value: "helada", label: t("Helada") },
            { value: "fitotoldo", label: t("Fitotoldo") },
            { value: "lluvia", label: t("Lluvia") },
          ]}
        />
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        active={activeLine}
        lines={[
          "DHT sensor(2, DHT11);",
          "void loop() {",
          `  t = sensor.readTemperature(); // ${sensor.temp}`,
          `  h = sensor.readHumidity();    // ${sensor.hum}`,
          `  if (t > ${T_HIGH} || h > ${H_HIGH}) ventilar();`,
          `  if (t < ${T_LOW}) abrigar();`,
          "  delay(2000);",
          "}",
        ]}
      />
      <div className="ap-sim-controls">
        <Slider
          label={t("Temperatura")}
          display={`${ambient.temp} °C`}
          min={-5}
          max={40}
          value={ambient.temp}
          onChange={(temp) =>
            setAmbient((previous) => ({ ...previous, temp, scene: "" }))
          }
        />
        <Slider
          label={t("Humedad")}
          display={`${ambient.hum} %`}
          min={10}
          max={100}
          value={ambient.hum}
          onChange={(hum) =>
            setAmbient((previous) => ({ ...previous, hum, scene: "" }))
          }
        />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
