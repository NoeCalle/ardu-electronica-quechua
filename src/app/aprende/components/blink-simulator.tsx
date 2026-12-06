"use client";

import { useEffect, useState } from "react";
import {
  CodeBlock,
  fmt,
  LedLamp,
  ProbePoints,
  SimFrame,
  SimProps,
  Slider,
  Status,
  useFlags,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

type State = { onMs: number; offMs: number };

function flagsOf({ onMs, offMs }: State) {
  const flags: string[] = [];
  if (onMs <= 200 && offMs <= 200) flags.push("fast");
  if (onMs <= 200 && offMs >= 1000) flags.push("beacon");
  if (onMs === 500 && offMs === 500) flags.push("one-hz");
  return flags;
}

const Num = ({ children }: { children: number }) => (
  <b className="ap-code-num">{children}</b>
);

export default function BlinkSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ onMs: 1000, offMs: 1000 });
  const [lit, setLit] = useState(true);
  const [running, setRunning] = useState(true);
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { onMs, offMs } = state;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(
      () => setLit((value) => !value),
      lit ? onMs : offMs,
    );
    return () => clearTimeout(timer);
  }, [lit, running, onMs, offMs]);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const period = onMs + offMs;
  const scale = 280 / (period * 2);
  const wave = [0, 1].map((cycle) => {
    const x = 30 + cycle * period * scale;
    return `M${x} 150 V120 H${x + onMs * scale} V150 H${x + period * scale}`;
  });

  return (
    <SimFrame
      title={t("Programa")}
      caption={t("LED en el pin 13")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={lit ? t("LED encendido") : t("LED apagado")}
          >
            <rect
              x="30"
              y="16"
              width="130"
              height="74"
              rx="8"
              fill="#1f7a8c"
              className="ap-symbol"
            />
            <rect x="44" y="24" width="102" height="10" rx="2" fill="#11151c" />
            <rect x="62" y="56" width="70" height="20" rx="3" fill="#232a36" />
            <text x="96" y="50" textAnchor="middle" className="ap-uno-silk">
              ARDUINO UNO
            </text>
            <circle
              cx="56"
              cy="29"
              r="4"
              fill={lit ? "#f2c14e" : "#c9a227"}
              stroke="var(--ap-ink)"
              strokeWidth="1"
            />
            <text x="56" y="12" textAnchor="middle" className="ap-sim-tick">
              PIN 13
            </text>
            <path
              d="M160 40 H216"
              className="ap-wire"
              stroke={lit ? "var(--ap-orange)" : undefined}
            />
            <LedLamp x={240} y={44} level={lit ? 1 : 0} color="#f2a541" />
            <text x="290" y="40" className="ap-sim-current" textAnchor="middle">
              {lit ? "5 V" : "0 V"}
            </text>
            <text x="290" y="58" className="ap-sim-tick" textAnchor="middle">
              {lit ? "HIGH" : "LOW"}
            </text>

            <text x="30" y="110" className="ap-sim-tick">
              {t("SEÑAL DEL PIN 13 EN EL TIEMPO")}
            </text>
            <line
              x1="30"
              x2="310"
              y1="150"
              y2="150"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />
            <path
              d={wave.join(" ")}
              fill="none"
              stroke="var(--ap-teal)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <text x="30" y="170" className="ap-sim-tick">
              0 s
            </text>
            <text x="310" y="170" className="ap-sim-tick" textAnchor="end">
              {fmt((period * 2) / 1000, 2)} s
            </text>
            <ProbePoints
              points={[
                { id: "pin13", x: 188, y: 40, v: lit ? 5 : 0 },
                { id: "gnd", x: 240, y: 62, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Un ciclo dura")} <b>{onMs}</b> + <b>{offMs}</b> ={" "}
            <b className="is-ok">{fmt(period / 1000, 2)} s</b>
          </div>
          <Status tone={running ? "ok" : "idle"}>
            {running
              ? t(
                  "El Arduino repite loop() sin parar: enciende, espera, apaga, espera… La línea resaltada es donde está ahora.",
                )
              : t(
                  "En pausa. En un Arduino real el programa nunca se detiene mientras tenga energía.",
                )}
          </Status>
        </>
      }
    >
      <CodeBlock
        label={t("Programa de Arduino")}
        active={running ? (lit ? 6 : 8) : null}
        lines={[
          "void setup() {",
          "  pinMode(13, OUTPUT);",
          "}",
          "",
          "void loop() {",
          "  digitalWrite(13, HIGH);",
          <>
            {"  delay("}
            <Num>{onMs}</Num>
            {");"}
          </>,
          "  digitalWrite(13, LOW);",
          <>
            {"  delay("}
            <Num>{offMs}</Num>
            {");"}
          </>,
          "}",
        ]}
      />
      <div className="ap-sim-controls">
        <Slider
          label={t("Encendido")}
          display={`${onMs} ms`}
          min={100}
          max={2000}
          step={100}
          value={onMs}
          onChange={(value) => update({ onMs: value })}
        />
        <Slider
          label={t("Apagado")}
          display={`${offMs} ms`}
          min={100}
          max={2000}
          step={100}
          value={offMs}
          onChange={(value) => update({ offMs: value })}
        />
      </div>
      <div className="ap-sim-toggles">
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          aria-pressed={!running}
          onClick={() => setRunning(!running)}
        >
          {running ? t("Pausar") : t("Continuar")}
        </button>
        <span className="ap-sim-note">{t("1000 ms = 1 segundo")}</span>
      </div>
    </SimFrame>
  );
}
