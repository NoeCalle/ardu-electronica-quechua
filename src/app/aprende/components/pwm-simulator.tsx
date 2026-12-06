"use client";

import { CSSProperties, useState } from "react";
import {
  CodeBlock,
  fmt,
  LedLamp,
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  useFlags,
  ProbePoints,
  pwmWave,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

type Device = "led" | "motor";
type State = { duty: number; device: Device };

function flagsOf({ duty, device }: State) {
  const flags: string[] = [];
  if (duty === 50) flags.push("half");
  if (duty >= 5 && duty <= 20) flags.push("dim");
  if (device === "motor" && duty === 100) flags.push("motor-full");
  return flags;
}

const CYCLES = 5;

export default function PwmSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ duty: 25, device: "led" });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { duty, device } = state;
  const value = Math.round((duty / 100) * 255);
  const average = (duty / 100) * 5;

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const width = 280 / CYCLES;
  const wave =
    duty === 0
      ? "M30 76 H310"
      : duty === 100
        ? "M30 36 H310"
        : Array.from({ length: CYCLES }, (_, i) => {
            const x = 30 + i * width;
            return `M${x} 76 V36 H${x + (width * duty) / 100} V76 H${x + width}`;
          }).join(" ");
  const averageY = 76 - (duty / 100) * 40;
  const spin = {
    "--ap-spin-duration": `${duty > 0 ? Math.max(0.25, 2.5 - duty / 45) : 0}s`,
  } as CSSProperties;

  return (
    <SimFrame
      title="PWM"
      caption={`Pin 9 · ${device === "led" ? "LED" : t("motor")}`}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t("Señal PWM al {duty} por ciento", { duty })}
          >
            <text x="30" y="22" className="ap-sim-tick">
              {t("SEÑAL DEL PIN: SOLO 0 V O 5 V, MUY RÁPIDO")}
            </text>
            <rect
              x="30"
              y="30"
              width="280"
              height="52"
              rx="4"
              fill="var(--ap-paper)"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />
            <path
              d={wave}
              fill="none"
              stroke="var(--ap-teal)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <line
              x1="30"
              x2="310"
              y1={averageY}
              y2={averageY}
              stroke="var(--ap-orange)"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <text x="314" y="40" className="ap-sim-tick">
              5 V
            </text>
            <text x="314" y="80" className="ap-sim-tick">
              0 V
            </text>

            {device === "led" ? (
              <LedLamp x={92} y={128} level={duty / 100} color="#f2a541" />
            ) : (
              <g transform="translate(92 132)">
                <circle
                  r="30"
                  fill="var(--ap-card-strong)"
                  className="ap-symbol"
                />
                <g
                  className={duty > 0 ? "ap-fan is-on" : "ap-fan"}
                  style={spin}
                >
                  {[0, 120, 240].map((angle) => (
                    <path
                      key={angle}
                      d="M0 0 C-10 -8 -10 -22 2 -25 C10 -18 8 -8 0 0 Z"
                      transform={`rotate(${angle})`}
                      fill="var(--ap-teal)"
                      className="ap-symbol ap-symbol-thin"
                    />
                  ))}
                </g>
                <circle r="4.5" fill="var(--ap-ink)" />
              </g>
            )}
            <text x="170" y="118" className="ap-sim-tick">
              {t("ENCENDIDO EL")}
            </text>
            <text x="170" y="150" className="ap-sim-big">
              {duty} %
            </text>
            <text
              x="170"
              y="170"
              className="ap-sim-value"
              fill="var(--ap-orange)"
            >
              {t("equivale a ≈ {v} V", { v: fmt(average, 2) })}
            </text>
            <ProbePoints
              points={[
                { id: "pin", x: 92, y: device === "led" ? 106 : 98, v: pwmWave(duty / 100) },
                { id: "gnd", x: 92, y: device === "led" ? 148 : 166, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            <b>{duty} %</b> {t("de 255")} = analogWrite(9,{" "}
            <b className="is-ok">{value}</b>)
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Qué controla el pin")}
          value={device}
          onChange={(next) => update({ device: next })}
          options={[
            { value: "led", label: "LED" },
            { value: "motor", label: t("Motor") },
          ]}
        />
        <span className="ap-sim-note">{t("Pieza conectada al pin 9")}</span>
      </div>
      <CodeBlock
        label={t("Programa de Arduino")}
        lines={[
          "void loop() {",
          `  analogWrite(9, ${value});   // ${t("de 0 a 255")}`,
          "}",
        ]}
        active={1}
      />
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider
          label={t("Tiempo encendido")}
          display={`${duty} %`}
          min={0}
          max={100}
          step={5}
          value={duty}
          onChange={(next) => update({ duty: next })}
        />
      </div>
      <Status tone={duty === 0 ? "idle" : "ok"}>
        {duty === 0
          ? t("Siempre en 0 V: apagado.")
          : duty === 100
            ? t("Siempre en 5 V: a toda potencia.")
            : device === "led"
              ? t(
                  "El LED se enciende y apaga unas 490 veces por segundo. Tu ojo no lo nota: solo ve un brillo más suave.",
                )
              : t(
                  "El motor recibe empujones cortos de 5 V. Mientras más largos, más rápido gira.",
                )}
      </Status>
    </SimFrame>
  );
}
