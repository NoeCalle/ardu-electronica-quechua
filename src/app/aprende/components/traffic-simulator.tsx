"use client";

import { CSSProperties, useEffect, useState } from "react";
import {
  CodeBlock,
  fmt,
  SimFrame,
  SimProps,
  Slider,
  Status,
  useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const YELLOW_MS = 1500;
const HURRY_MS = 700;

type Phase = "verde" | "amarillo" | "rojo";
type Times = { greenMs: number; redMs: number };

const NEXT: Record<Phase, Phase> = {
  verde: "amarillo",
  amarillo: "rojo",
  rojo: "verde",
};
const LAMPS: { phase: Phase; color: string; y: number }[] = [
  { phase: "rojo", color: "#d1495b", y: 46 },
  { phase: "amarillo", color: "#f2c14e", y: 86 },
  { phase: "verde", color: "#3d9950", y: 126 },
];

export default function TrafficSimulator({ onFlags }: SimProps) {
  const [times, setTimes] = useState<Times>({ greenMs: 5000, redMs: 4000 });
  const [phase, setPhase] = useState<Phase>("verde");
  const [request, setRequest] = useState(false);
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { greenMs, redMs } = times;

  const duration =
    phase === "verde"
      ? request
        ? HURRY_MS
        : greenMs
      : phase === "amarillo"
        ? YELLOW_MS
        : redMs;
  const current = redMs > greenMs ? ["red-longer"] : [];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (phase === "amarillo") setRequest(false);
      if (phase === "rojo") report(current, ["cycle"]);
      setPhase(NEXT[phase]);
    }, duration);
    return () => clearTimeout(timer);
    // `current` se recalcula en cada render; solo importa su valor al vencer el temporizador.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, duration, report]);

  const update = (patch: Partial<Times>) => {
    const next = { ...times, ...patch };
    setTimes(next);
    report(next.redMs > next.greenMs ? ["red-longer"] : []);
  };

  const askToCross = () => {
    if (phase !== "verde" || request) return;
    setRequest(true);
    report(current, ["ped-request"]);
  };

  const walk = phase === "rojo";
  const barStyle = { animationDuration: `${duration}ms` } as CSSProperties;
  const activeLine = phase === "verde" ? 1 : phase === "amarillo" ? 2 : 3;

  return (
    <SimFrame
      title={t("Proyecto")}
      caption={t("Semáforo con botón de peatón")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t("Semáforo en {phase}", { phase: t(phase) })}
          >
            <rect x="0" y="150" width="340" height="40" fill="#3d4757" />
            <path
              d="M10 170 h40 M80 170 h40 M150 170 h40 M220 170 h40 M290 170 h40"
              stroke="#f5eedf"
              strokeWidth="3"
              opacity="0.7"
            />

            {/* Semáforo de autos */}
            <path d="M112 150 V20" stroke="var(--ap-ink)" strokeWidth="6" />
            <rect
              x="86"
              y="20"
              width="52"
              height="132"
              rx="12"
              fill="#232a36"
              className="ap-symbol"
            />
            {LAMPS.map((lamp) => {
              const on = lamp.phase === phase;
              return (
                <g key={lamp.phase}>
                  {on && (
                    <circle
                      cx="112"
                      cy={lamp.y}
                      r="26"
                      fill={lamp.color}
                      opacity="0.3"
                    />
                  )}
                  <circle
                    cx="112"
                    cy={lamp.y}
                    r="15"
                    fill={on ? lamp.color : "#3a4354"}
                    stroke="var(--ap-ink)"
                    strokeWidth="2"
                  />
                </g>
              );
            })}
            <text x="112" y="12" textAnchor="middle" className="ap-sim-tick">
              {t("AUTOS")}
            </text>

            {/* Semáforo de peatones */}
            <rect
              x="214"
              y="40"
              width="46"
              height="92"
              rx="10"
              fill="#232a36"
              className="ap-symbol"
            />
            <path d="M237 132 V150" stroke="var(--ap-ink)" strokeWidth="6" />
            <circle
              cx="237"
              cy="64"
              r="13"
              fill={walk ? "#3a4354" : "#d1495b"}
              stroke="var(--ap-ink)"
              strokeWidth="2"
            />
            <circle
              cx="237"
              cy="106"
              r="13"
              fill={walk ? "#3d9950" : "#3a4354"}
              stroke="var(--ap-ink)"
              strokeWidth="2"
            />
            {walk && (
              <circle cx="237" cy="106" r="22" fill="#3d9950" opacity="0.3" />
            )}
            <text x="237" y="30" textAnchor="middle" className="ap-sim-tick">
              {t("PEATONES")}
            </text>
            <text x="290" y="90" textAnchor="middle" className="ap-sim-value">
              {walk ? t("Cruza") : t("Espera")}
            </text>
            {request && (
              <text
                x="290"
                y="110"
                textAnchor="middle"
                className="ap-sim-alert"
              >
                {t("PEDIDO")}
              </text>
            )}

            <text x="34" y="80" textAnchor="middle" className="ap-sim-current">
              {t(phase).toUpperCase()}
            </text>
            <text x="34" y="98" textAnchor="middle" className="ap-sim-tick">
              {fmt(duration / 1000, 1)} s
            </text>
            <ProbePoints
              points={[
                ...LAMPS.map((lamp) => ({
                  id: lamp.phase,
                  x: 132,
                  y: lamp.y,
                  v: lamp.phase === phase ? 5 : 0,
                })),
                { id: "walk-no", x: 254, y: 64, v: walk ? 0 : 5 },
                { id: "walk-yes", x: 254, y: 106, v: walk ? 5 : 0 },
                { id: "gnd", x: 112, y: 146, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-phase" aria-hidden>
            <div
              key={`${phase}-${request}-${duration}`}
              className={`ap-phase-bar is-${phase}`}
              style={barStyle}
            />
          </div>
          <Status tone={request ? "warn" : "ok"}>
            {request
              ? t(
                  "El programa vio el botón mientras esperaba y acorta el verde. Por eso no usa delay(): con delay() no habría visto nada.",
                )
              : t(
                  "Tres salidas, una entrada y un programa que repite los mismos pasos. Es todo lo que aprendiste, junto.",
                )}
          </Status>
        </>
      }
    >
      <CodeBlock
        label={t("Programa del semáforo")}
        active={activeLine}
        lines={[
          "void loop() {",
          `  luz(VERDE);    esperar(${greenMs});`,
          `  luz(AMARILLO); esperar(${YELLOW_MS});`,
          `  luz(ROJO);     esperar(${redMs});`,
          "}",
        ]}
      />
      <div className="ap-sim-controls">
        <Slider
          label={t("Verde")}
          display={`${fmt(greenMs / 1000)} s`}
          min={2000}
          max={8000}
          step={500}
          value={greenMs}
          onChange={(value) => update({ greenMs: value })}
        />
        <Slider
          label={t("Rojo")}
          display={`${fmt(redMs / 1000)} s`}
          min={2000}
          max={8000}
          step={500}
          value={redMs}
          onChange={(value) => update({ redMs: value })}
        />
      </div>
      <div className="ap-press-row">
        <button
          type="button"
          className="ap-press"
          onClick={askToCross}
          disabled={phase !== "verde" || request}
        >
          {t("Botón del peatón")}
        </button>
        <span className="ap-sim-note">
          {phase === "verde"
            ? request
              ? t("Pedido recibido")
              : t("Púlsalo para pedir paso")
            : t("Solo actúa en verde")}
        </span>
      </div>
    </SimFrame>
  );
}
