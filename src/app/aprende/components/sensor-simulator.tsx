"use client";

import { useState } from "react";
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

const THRESHOLD = 600;

type Mode = "brillo" | "alarma";
type State = { position: number; mode: Mode };

const readingOf = (position: number) => Math.round((position / 100) * 1023);

function flagsOf({ position, mode }: State) {
  const reading = readingOf(position);
  const flags: string[] = [];
  if (reading >= 480 && reading <= 540) flags.push("half");
  if (reading === 1023) flags.push("max");
  if (mode === "alarma" && reading > THRESHOLD) flags.push("alarm-on");
  return flags;
}

export default function SensorSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ position: 20, mode: "brillo" });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { position, mode } = state;
  const reading = readingOf(position);
  const volts = (reading / 1023) * 5;
  const pwm = Math.floor(reading / 4);
  const alarm = reading > THRESHOLD;
  const level = mode === "brillo" ? pwm / 255 : alarm ? 1 : 0;

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const angle = -135 + (position / 100) * 270;

  return (
    <SimFrame
      title={t("Entrada analógica")}
      caption={t("Perilla en A0 · LED en el pin 9")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Perilla al {position} por ciento, lectura {reading}",
              { position, reading },
            )}
          >
            {/* Potenciómetro */}
            <g transform="translate(62 84)">
              <circle
                r="40"
                fill="var(--ap-card-strong)"
                className="ap-symbol"
              />
              <path
                d="M-28.3 28.3 A40 40 0 1 1 28.3 28.3"
                fill="none"
                stroke="var(--ap-line-strong)"
                strokeWidth="6"
                strokeLinecap="round"
                transform="scale(0.78)"
              />
              <g transform={`rotate(${angle})`}>
                <circle r="20" fill="#2b3445" className="ap-symbol" />
                <line
                  y1="-6"
                  y2="-18"
                  stroke="#f5eedf"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
              <text x="-38" y="58" className="ap-sim-tick" textAnchor="middle">
                0 V
              </text>
              <text x="38" y="58" className="ap-sim-tick" textAnchor="middle">
                5 V
              </text>
              <text y="-50" className="ap-sim-tick" textAnchor="middle">
                {t("PERILLA")}
              </text>
            </g>
            <text x="62" y="166" className="ap-sim-current" textAnchor="middle">
              {fmt(volts, 2)} V
            </text>

            <path d="M102 84 H140" className="ap-wire" />
            <rect
              x="140"
              y="40"
              width="104"
              height="96"
              rx="8"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <text x="192" y="60" textAnchor="middle" className="ap-uno-silk">
              ARDUINO
            </text>
            <text x="150" y="88" className="ap-uno-silk">
              A0
            </text>
            <text x="234" y="88" className="ap-uno-silk" textAnchor="end">
              PIN 9
            </text>
            <rect x="152" y="98" width="80" height="28" rx="4" fill="#11151c" />
            <text x="192" y="118" textAnchor="middle" className="ap-sim-lcd">
              {reading}
            </text>
            <text x="192" y="154" textAnchor="middle" className="ap-sim-tick">
              {t("LECTURA: 0 A 1023")}
            </text>

            <path
              d="M244 84 H276"
              className="ap-wire"
              stroke={level > 0 ? "var(--ap-orange)" : undefined}
            />
            <LedLamp x={298} y={82} level={level} color="#f2a541" />
            <text x="298" y="126" className="ap-sim-value" textAnchor="middle">
              {mode === "brillo"
                ? `${Math.round(level * 100)} %`
                : alarm
                  ? t("¡Alarma!")
                  : t("Tranquilo")}
            </text>
            <ProbePoints
              points={[
                { id: "a0", x: 122, y: 84, v: volts },
                // En modo brillo el pin 9 da PWM: 5 V solo una parte de cada ciclo.
                { id: "pin9", x: 260, y: 84, v: mode === "brillo" ? pwmWave(pwm / 255) : alarm ? 5 : 0 },
                { id: "gnd", x: 298, y: 99, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            <b>{fmt(volts, 2)} V</b> ÷ 5 V × 1023 ={" "}
            <b className="is-ok">{reading}</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Programa")}
          value={mode}
          onChange={(value) => update({ mode: value })}
          options={[
            { value: "brillo", label: t("Brillo") },
            { value: "alarma", label: t("Alarma") },
          ]}
        />
        <span className="ap-sim-note">
          {t("Qué hace el programa con la lectura")}
        </span>
      </div>
      {mode === "brillo" ? (
        <CodeBlock
          label={t("Programa de Arduino")}
          lines={[
            "void loop() {",
            `  valor = analogRead(A0);   // ${reading}`,
            `  brillo = valor / 4;       // ${pwm}`,
            "  analogWrite(9, brillo);",
            "}",
          ]}
        />
      ) : (
        <CodeBlock
          label={t("Programa de Arduino")}
          active={alarm ? 3 : 5}
          lines={[
            "void loop() {",
            `  valor = analogRead(A0);   // ${reading}`,
            `  if (valor > ${THRESHOLD}) {`,
            "    digitalWrite(9, HIGH);",
            "  } else {",
            "    digitalWrite(9, LOW);",
            "  }",
            "}",
          ]}
        />
      )}
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider
          label={t("Gira la perilla")}
          display={`${position} %`}
          min={0}
          max={100}
          value={position}
          onChange={(value) => update({ position: value })}
        />
      </div>
      <Status tone={mode === "alarma" && alarm ? "warn" : "ok"}>
        {mode === "brillo"
          ? t(
              "El Arduino mide el voltaje de la perilla, lo convierte en un número y lo usa para regular el brillo.",
            )
          : alarm
            ? t(
                "La lectura pasó de {limit}: el programa enciende el LED de alarma.",
                { limit: THRESHOLD },
              )
            : t(
                "Mientras la lectura no pase de {limit}, el LED queda apagado. Así funciona una luz que se enciende sola al oscurecer.",
                { limit: THRESHOLD },
              )}
      </Status>
    </SimFrame>
  );
}
