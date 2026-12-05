"use client";

import { useEffect, useState } from "react";
import { CodeBlock, fmt, Segment, SimFrame, SimProps, Status, useFlags } from "./sim-kit";
import { useLang } from "../lib/i18n";

const DAY = 1440; // minutos
const STEP = 10; // minutos simulados por paso
const TICK_MS = 110;

type Interval = 10 | 60 | 180;

/** Temperatura de un día en la chacra: tibio al mediodía y una helada corta cerca de las 5:30. */
function tempAt(minute: number) {
  const hour = minute / 60;
  const base = 10 + 8.5 * Math.sin((2 * Math.PI * (hour - 8.5)) / 24);
  const frost = 5.5 * Math.exp(-(((hour - 5.5) / 0.35) ** 2));
  return Math.round((base - frost) * 10) / 10;
}

const REAL = Array.from({ length: DAY / STEP + 1 }, (_, i) => tempAt(i * STEP));

const PLOT = { left: 34, right: 326, top: 30, bottom: 160 };
const xOf = (minute: number) => PLOT.left + (minute / DAY) * (PLOT.right - PLOT.left);
const yOf = (temp: number) => PLOT.bottom - ((temp + 4) / 26) * (PLOT.bottom - PLOT.top);
const clock = (minute: number) => `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;

function samplesUntil(minute: number, interval: Interval) {
  const list: { minute: number; temp: number }[] = [];
  for (let m = 0; m <= minute; m += interval) list.push({ minute: m, temp: tempAt(m) });
  return list;
}

function achievedAt(minute: number, interval: Interval) {
  const flags: string[] = [];
  if (samplesUntil(minute, interval).some((sample) => sample.temp < 0)) flags.push("frost-caught");
  if (minute >= DAY) {
    flags.push("day-done");
    if (interval === 180) flags.push("sparse-day");
  }
  return flags;
}

export default function LoggerSimulator({ onFlags }: SimProps) {
  const [minute, setMinute] = useState(0);
  const [interval, setEvery] = useState<Interval>(60);
  const [running, setRunning] = useState(true);
  const report = useFlags(onFlags);
  const { t } = useLang();

  const done = minute >= DAY;

  // El día avanza solo: 10 minutos simulados en cada paso.
  useEffect(() => {
    if (!running || done) return;
    const timer = setTimeout(() => {
      const next = Math.min(DAY, minute + STEP);
      setMinute(next);
      report([], achievedAt(next, interval));
    }, TICK_MS);
    return () => clearTimeout(timer);
  }, [minute, interval, running, done, report]);

  const restart = (nextInterval: Interval = interval) => {
    setEvery(nextInterval);
    setMinute(0);
    setRunning(true);
  };

  const samples = samplesUntil(minute, interval);
  const temps = samples.map((sample) => sample.temp);
  const min = Math.min(...temps);
  const max = Math.max(...temps);
  const average = temps.reduce((sum, value) => sum + value, 0) / temps.length;
  const frost = samples.find((sample) => sample.temp < 0);
  const frostPassed = minute >= 360;
  const last = samples[samples.length - 1];
  const intervalLabel = interval === 10 ? t("10 minutos") : interval === 60 ? t("1 hora") : t("3 horas");

  const realPath = REAL.slice(0, minute / STEP + 1)
    .map((temp, i) => `${i === 0 ? "M" : "L"}${xOf(i * STEP).toFixed(1)} ${yOf(temp).toFixed(1)}`)
    .join(" ");
  const samplePath = samples.map((sample, i) => `${i === 0 ? "M" : "L"}${xOf(sample.minute).toFixed(1)} ${yOf(sample.temp).toFixed(1)}`).join(" ");
  const monitor = samples.slice(-3);

  const stats: { label: string; value: number; danger?: boolean }[] = [
    { label: t("MÍN"), value: min, danger: min < 0 },
    { label: t("MÁX"), value: max },
    { label: t("PROM"), value: average },
  ];

  return (
    <SimFrame
      title={t("Registro")}
      caption={t("Un día de temperatura en la chacra")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t("Gráfica de temperatura. Hora {hora}, {n} medidas, mínimo {min} grados y máximo {max} grados", {
              hora: clock(minute),
              n: samples.length,
              min: fmt(min),
              max: fmt(max),
            })}
          >
            {stats.map((stat, i) => (
              <g key={stat.label} transform={`translate(${PLOT.left + i * 100} 14)`}>
                <text className="ap-sim-tick">{stat.label}</text>
                <text x="32" className="ap-sim-value" style={stat.danger ? { fill: "var(--ap-red)" } : undefined}>
                  {fmt(stat.value)} °C
                </text>
              </g>
            ))}

            {/* Zona de helada: por debajo de 0 °C */}
            <rect x={PLOT.left} y={yOf(0)} width={PLOT.right - PLOT.left} height={PLOT.bottom - yOf(0)} fill="#cfe3f1" opacity="0.7" />
            <path d={`M${PLOT.left} ${PLOT.top} V${PLOT.bottom} H${PLOT.right}`} fill="none" stroke="var(--ap-line-strong)" strokeWidth="1.5" />
            <path d={`M${PLOT.left} ${yOf(0)} H${PLOT.right}`} stroke="#6c9cc0" strokeWidth="1.2" strokeDasharray="4 3" />
            {[0, 10, 20].map((temp) => (
              <text key={temp} x={PLOT.left - 5} y={yOf(temp) + 3} textAnchor="end" className="ap-sim-tick">
                {temp}°
              </text>
            ))}
            {[0, 6, 12, 18, 24].map((hour) => (
              <text key={hour} x={xOf(hour * 60)} y={PLOT.bottom + 13} textAnchor="middle" className="ap-sim-tick">
                {hour}:00
              </text>
            ))}
            <text x={PLOT.right} y={yOf(0) + 11} textAnchor="end" className="ap-sim-tick" style={{ fill: "#3f6f95" }}>
              {t("HELADA")}
            </text>

            {/* Lo que pasó de verdad y lo que quedó anotado */}
            <path d={realPath} fill="none" stroke="var(--ap-muted)" strokeWidth="1.2" opacity="0.55" />
            <path d={samplePath} fill="none" stroke="var(--ap-teal)" strokeWidth="2" strokeLinejoin="round" />
            {samples.map((sample) => (
              <circle
                key={sample.minute}
                cx={xOf(sample.minute)}
                cy={yOf(sample.temp)}
                r={interval === 10 ? 1.6 : 3.2}
                fill={sample.temp < 0 ? "var(--ap-red)" : "var(--ap-teal)"}
              />
            ))}
            {!done && <path d={`M${xOf(minute)} ${PLOT.top} V${PLOT.bottom}`} stroke="var(--ap-orange)" strokeWidth="1.5" />}

            <g transform="translate(34 186)">
              <path d="M0 -3 H14" stroke="var(--ap-muted)" strokeWidth="1.2" opacity="0.7" />
              <text x="18" className="ap-sim-tick">
                {t("LO QUE PASÓ")}
              </text>
              <circle cx="128" cy="-3" r="3.2" fill="var(--ap-teal)" />
              <text x="136" className="ap-sim-tick">
                {t("LO QUE SE ANOTÓ")}
              </text>
              <text x="292" textAnchor="end" className="ap-sim-tick" style={{ fill: "var(--ap-ink)" }}>
                {clock(minute)}
              </text>
            </g>
          </svg>
          <pre className="ap-code" aria-label={t("Monitor serie")} style={{ marginTop: 8 }}>
            {monitor.map((sample, i) => (
              <span key={sample.minute} className={`ap-code-line${i === monitor.length - 1 ? " is-active" : ""}`}>
                <i aria-hidden>&gt;</i>
                <code>
                  {clock(sample.minute)} -&gt; {sample.temp.toFixed(2)}
                </code>
              </span>
            ))}
          </pre>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Medir cada")}
          value={interval}
          onChange={(value) => restart(value)}
          options={[
            { value: 10, label: "10 min" },
            { value: 60, label: "1 h" },
            { value: 180, label: "3 h" },
          ]}
        />
        <span className="ap-sim-note">{t("Cada cuánto mide. Al cambiarlo, el día empieza de nuevo.")}</span>
      </div>
      <div className="ap-sim-toggles">
        <button type="button" className="ap-button ap-button-small" disabled={done} aria-pressed={!running} onClick={() => setRunning(!running)}>
          {running && !done ? t("Pausar") : t("Seguir")}
        </button>
        <button type="button" className="ap-button ap-button-ghost ap-button-small" onClick={() => restart()}>
          {t("Nuevo día")}
        </button>
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        active={2}
        lines={[
          "void loop() {",
          "  float t = dht.readTemperature();",
          `  Serial.println(t);           // ${last.temp.toFixed(2)}`,
          "  if (t < minimo) minimo = t;",
          `  delay(${interval * 60000});${" ".repeat(10 - String(interval * 60000).length)}// ${interval === 10 ? "10 min" : interval === 60 ? "1 h" : "3 h"}`,
          "}",
        ]}
      />
      <Status tone={frost ? "danger" : frostPassed ? "warn" : "idle"}>
        {frost
          ? done
            ? t("Día completo con {n} medidas. La helada quedó anotada: mínimo {min} °C.", { n: samples.length, min: fmt(min) })
            : t("¡Helada registrada! A las {hora} el sensor midió {temp} °C. Con este dato sabes que hay que proteger los cultivos.", {
                hora: clock(frost.minute),
                temp: fmt(frost.temp),
              })
          : done
            ? t("Día completo con {n} medidas. El registro dice que el mínimo fue {min} °C, pero a las 5:30 heló: faltaron medidas.", {
                n: samples.length,
                min: fmt(min),
              })
            : frostPassed
              ? t("De madrugada heló unos minutos, pero ninguna medida cayó en ese momento. Según el registro, no pasó nada.")
              : t("El programa mide cada {intervalo} y anota cada valor en el monitor serie.", { intervalo: intervalLabel })}
      </Status>
    </SimFrame>
  );
}
