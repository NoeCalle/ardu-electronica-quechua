"use client";

import { CSSProperties, useState } from "react";
import { useLang } from "../lib/i18n";
import { InstrumentButtons, InstrumentDock, ProbePoints, ProbeProvider } from "./instruments";

const RESISTORS = [10, 22, 47, 100, 220, 470, 1000];
const RATINGS = [0.25, 0.5, 1, 2];
const RATING_LABELS = ["1/4 W", "1/2 W", "1 W", "2 W"];
const EPSILON = 1e-9;

type State = { voltage: number; resistance: number; rating: number };

const powerOf = ({ voltage, resistance }: State) => (voltage * voltage) / resistance;

// Lo que los retos de la lección pueden comprobar.
export function powerFlags(state: State): string[] {
  const watts = powerOf(state);
  const safe = watts <= state.rating + EPSILON;
  const flags: string[] = [];
  if (safe && watts >= 0.1 - EPSILON && watts <= 0.25 + EPSILON) flags.push("warm");
  if (!safe) flags.push("overload");
  if (safe && watts >= 0.5 - EPSILON) flags.push("big-safe");
  return flags;
}

const INITIAL: State = { voltage: 3, resistance: 220, rating: 0.25 };

const format = (value: number, digits = 2) => value.toLocaleString("es", { maximumFractionDigits: digits });
const formatOhms = (ohms: number) => (ohms >= 1000 ? `${format(ohms / 1000)} kΩ` : `${ohms} Ω`);

const COOL = [233, 211, 168];
const HOT = [214, 69, 47];

function bodyColor(ratio: number) {
  if (ratio > 2) return "#4a433c";
  const t = Math.min(1, ratio / 1.6);
  return `rgb(${COOL.map((c, i) => Math.round(c + (HOT[i] - c) * t)).join(", ")})`;
}

export default function PowerSimulator({ onFlags }: { onFlags?: (flags: string[]) => void }) {
  const { t } = useLang();
  const [state, setState] = useState<State>(INITIAL);
  const { voltage, resistance, rating } = state;
  const amps = voltage / resistance;
  const watts = powerOf(state);
  const ratio = watts / rating;
  const burnt = ratio > 2;
  // Modelo simplificado: unos 100 °C por encima del ambiente a potencia máxima.
  const temperature = Math.round(25 + 100 * ratio);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    onFlags?.(powerFlags(next));
  };

  const status = burnt
    ? {
        tone: "danger",
        text: t("¡Quemada! Estaba disipando más del doble de lo que aguanta. Baja el voltaje o usa una resistencia más grande."),
      }
    : ratio > 1 + EPSILON
      ? { tone: "warn", text: t("Sobrecargada: disipa más de lo que aguanta. Con el tiempo se quemará.") }
      : watts === 0
        ? { tone: "idle", text: t("Sin voltaje no hay corriente, y sin corriente no hay calor.") }
        : ratio > 0.5
          ? { tone: "ok", text: t("Caliente, pero dentro de su límite.") }
          : { tone: "ok", text: t("Trabaja fresca: usa menos de la mitad de su potencia máxima.") };

  const ratingIndex = RATINGS.indexOf(rating);
  const bodyWidth = 56 + ratingIndex * 16;
  const bodyHeight = 20 + ratingIndex * 6;
  const flowDuration = amps > 0 ? Math.max(0.25, 2.4 - amps * 4) : 0;
  const flowStyle = { "--ap-flow-duration": `${flowDuration}s` } as CSSProperties;
  const glow = burnt ? 0 : Math.min(1, Math.max(0, (ratio - 0.5) / 1.5));

  return (
    <ProbeProvider>
    <div className="ap-stage ap-stage-sim">
      <div className="ap-sim">
        <div className="ap-sim-head">
          <span className="ap-eyebrow-strong">{t("Esquema")}</span>
          <span className="ap-eyebrow">{t("Batería · resistencia de {w}", { w: RATING_LABELS[ratingIndex] })}</span>
          <InstrumentButtons />
        </div>

        <div className="ap-sim-body">
          <div className="ap-sim-view">
            <svg
              className="ap-sim-svg"
              viewBox="0 0 340 190"
              role="img"
              aria-label={t("Circuito con una batería y una resistencia que se calienta")}
            >
              <defs>
                <radialGradient id="ap-heat-glow">
                  <stop offset="0%" stopColor="#e5713a" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#e5713a" stopOpacity="0" />
                </radialGradient>
              </defs>

              <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire" />
              {amps > 0 && !burnt && <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire-flow" style={flowStyle} />}

              <g transform="translate(60 90)">
                <rect x="-26" y="-30" width="52" height="60" fill="var(--ap-card)" stroke="none" />
                <line x1="-22" y1="-10" x2="22" y2="-10" className="ap-symbol" />
                <line x1="-12" y1="2" x2="12" y2="2" className="ap-symbol ap-symbol-thick" />
                <line x1="-22" y1="14" x2="22" y2="14" className="ap-symbol" />
                <line x1="0" y1="-30" x2="0" y2="-10" className="ap-symbol" />
                <line x1="0" y1="14" x2="0" y2="30" className="ap-symbol" />
                <text x="-34" y="-12" className="ap-sim-sign">
                  +
                </text>
                <text x="30" y="7" className="ap-sim-value">
                  {format(voltage, 1)} V
                </text>
              </g>

              <g transform="translate(190 30)">
                {glow > 0 && (
                  <ellipse rx={bodyWidth * 0.6 + glow * 30} ry={bodyHeight * 0.6 + glow * 30} fill="url(#ap-heat-glow)" opacity={glow} />
                )}
                <rect
                  x={-bodyWidth / 2}
                  y={-bodyHeight / 2}
                  width={bodyWidth}
                  height={bodyHeight}
                  rx={bodyHeight / 2}
                  fill={bodyColor(ratio)}
                  className="ap-symbol"
                />
                {[-0.28, -0.1, 0.08, 0.3].map((offset, i) => (
                  <line
                    key={i}
                    x1={offset * bodyWidth}
                    x2={offset * bodyWidth}
                    y1={-bodyHeight / 2 + 1.5}
                    y2={bodyHeight / 2 - 1.5}
                    stroke={burnt ? "#2e2925" : ["#8b5a2b", "#1f2b3d", "#c4452f", "#c9a227"][i]}
                    strokeWidth="4"
                  />
                ))}
                {burnt && (
                  <path
                    d="M-12 -22 q-6 -8 0 -16 q6 -8 0 -16 M6 -22 q-6 -8 0 -16 q6 -8 0 -16"
                    className="ap-smoke"
                    transform={`translate(0 ${-bodyHeight / 2 + 14})`}
                  />
                )}
                <text x="0" y={bodyHeight / 2 + 20} className="ap-sim-value" textAnchor="middle">
                  {formatOhms(resistance)}
                </text>
                {burnt && (
                  <text x="0" y={bodyHeight / 2 + 36} className="ap-sim-alert" textAnchor="middle">
                    {t("QUEMADA")}
                  </text>
                )}
              </g>

              <text x="180" y="128" className="ap-sim-current" textAnchor="middle">
                P = {format(watts)} W
              </text>
              {!burnt && (
                <text x="180" y="148" className="ap-sim-value" textAnchor="middle">
                  ≈ {temperature} °C
                </text>
              )}
              <ProbePoints
                points={[
                  { id: "pos", x: 110, y: 30, v: voltage },
                  { id: "after", x: 300, y: 90, v: 0 },
                  { id: "gnd", x: 120, y: 160, v: 0, gnd: true },
                ]}
              />
            </svg>

            <div className="ap-sim-formula">
              P = V × I = <b>{format(voltage, 1)} V</b> × <b>{format(amps, 3)} A</b> ={" "}
              <b className={`is-${status.tone}`}>{format(watts)} W</b>
            </div>
          </div>

          <div className="ap-sim-panel">
            <div className="ap-sim-toggles">
              <div className="ap-segment" role="group" aria-label={t("Potencia máxima de la resistencia")}>
                {RATINGS.map((option, i) => (
                  <button
                    key={option}
                    type="button"
                    className={rating === option ? "is-active" : ""}
                    aria-pressed={rating === option}
                    onClick={() => update({ rating: option })}
                  >
                    {RATING_LABELS[i]}
                  </button>
                ))}
              </div>
              <span className="ap-sim-note">{t("Tamaño de la resistencia")}</span>
            </div>

            <div className="ap-sim-controls">
              <label className="ap-slider">
                <span className="ap-slider-head">
                  <span>{t("Voltaje")}</span>
                  <output>{format(voltage, 1)} V</output>
                </span>
                <input
                  type="range"
                  min={0}
                  max={12}
                  step={0.5}
                  value={voltage}
                  onChange={(event) => update({ voltage: Number(event.target.value) })}
                />
              </label>
              <label className="ap-slider">
                <span className="ap-slider-head">
                  <span>{t("Resistencia")}</span>
                  <output>{formatOhms(resistance)}</output>
                </span>
                <input
                  type="range"
                  min={0}
                  max={RESISTORS.length - 1}
                  step={1}
                  value={RESISTORS.indexOf(resistance)}
                  onChange={(event) => update({ resistance: RESISTORS[Number(event.target.value)] })}
                />
              </label>
            </div>

            <div className="ap-meter" aria-hidden>
              <div className="ap-meter-track">
                <div className={`ap-meter-fill is-${status.tone}`} style={{ width: `${Math.min(100, ratio * 50)}%` }} />
                <span className="ap-meter-mark" style={{ left: "50%" }} />
              </div>
              <div className="ap-meter-scale">
                <span>0 W</span>
                <span>{t("{w} W · límite", { w: format(rating) })}</span>
                <span>{format(rating * 2)} W</span>
              </div>
            </div>

            <p className={`ap-sim-status is-${status.tone}`} role="status">
              {status.text}
            </p>
          </div>
        </div>
      </div>
      <InstrumentDock />
    </div>
    </ProbeProvider>
  );
}
