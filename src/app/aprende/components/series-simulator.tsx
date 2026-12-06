"use client";

import { CSSProperties, useState } from "react";
import { useLang } from "../lib/i18n";
import { InstrumentButtons, InstrumentDock, ProbePoints, ProbeProvider } from "./instruments";

const VOLTAGE = 9;
const RESISTORS = [50, 100, 150, 220, 330];

type Mode = "serie" | "paralelo";
type State = { mode: Mode; r1: number; r2: number; removed: boolean };

type Bulb = { volts: number; milliamps: number; watts: number };

function solve({ mode, r1, r2, removed }: State): { bulbs: [Bulb, Bulb]; total: number | null; milliamps: number } {
  const off: Bulb = { volts: 0, milliamps: 0, watts: 0 };
  const branch = (r: number): Bulb => ({ volts: VOLTAGE, milliamps: (VOLTAGE / r) * 1000, watts: (VOLTAGE * VOLTAGE) / r });

  if (mode === "serie") {
    if (removed) return { bulbs: [off, off], total: null, milliamps: 0 };
    const amps = VOLTAGE / (r1 + r2);
    const bulb = (r: number): Bulb => ({ volts: amps * r, milliamps: amps * 1000, watts: amps * amps * r });
    return { bulbs: [bulb(r1), bulb(r2)], total: r1 + r2, milliamps: amps * 1000 };
  }

  if (removed) return { bulbs: [branch(r1), off], total: r1, milliamps: (VOLTAGE / r1) * 1000 };
  const total = (r1 * r2) / (r1 + r2);
  return { bulbs: [branch(r1), branch(r2)], total, milliamps: (VOLTAGE / total) * 1000 };
}

// Lo que los retos de la lección pueden comprobar.
export function seriesFlags(state: State): string[] {
  const flags: string[] = [];
  if (state.mode === "paralelo") flags.push(state.removed ? "parallel-open" : "parallel");
  if (state.mode === "serie" && state.removed) flags.push("series-open");
  if (state.mode === "serie" && !state.removed && state.r1 > state.r2) flags.push("series-r1-brighter");
  return flags;
}

const INITIAL: State = { mode: "serie", r1: RESISTORS[1], r2: RESISTORS[1], removed: false };

const format = (value: number, digits = 1) => value.toLocaleString("es", { maximumFractionDigits: digits });

const brightness = (watts: number) => Math.min(1, Math.sqrt(watts / 1.2));

const flowStyle = (milliamps: number) => ({ "--ap-flow-duration": `${Math.max(0.3, 2.4 - milliamps / 90)}s` }) as CSSProperties;

function BulbSymbol({ x, y, bulb, removed = false }: { x: number; y: number; bulb: Bulb; removed?: boolean }) {
  const level = brightness(bulb.watts);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-15" y="-15" width="30" height="30" fill="var(--ap-card)" />
      {level > 0 && <circle r={16 + level * 24} fill="url(#ap-bulb-glow)" opacity={0.3 + level * 0.7} />}
      {removed ? (
        <circle r="13" className="ap-symbol ap-symbol-thin" strokeDasharray="4 4" opacity={0.5} />
      ) : (
        <>
          <circle r="13" className="ap-symbol" fill={level > 0 ? `rgba(242, 193, 78, ${0.25 + level * 0.75})` : "var(--ap-card)"} />
          <path d="M-9 -9 L9 9 M9 -9 L-9 9" className="ap-symbol ap-symbol-thin" />
        </>
      )}
    </g>
  );
}

export default function SeriesSimulator({ onFlags }: { onFlags?: (flags: string[]) => void }) {
  const { t } = useLang();
  const [state, setState] = useState<State>(INITIAL);
  const { mode, r1, r2, removed } = state;
  const { bulbs, total, milliamps } = solve(state);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    onFlags?.(seriesFlags(next));
  };

  const series = mode === "serie";
  const status = series
    ? removed
      ? { tone: "warn", text: t("Circuito abierto: al quitar un foco en serie, el camino se corta y el otro también se apaga.") }
      : { tone: "ok", text: t("En serie la corriente es la misma en los dos focos y el voltaje de la batería se reparte entre ellos.") }
    : removed
      ? { tone: "ok", text: t("El foco 1 sigue encendido: en paralelo cada rama es independiente.") }
      : { tone: "ok", text: t("En paralelo cada foco recibe los 9 V completos y toma su propia corriente.") };

  const formula = series
    ? removed
      ? t("Circuito abierto · I = 0 mA")
      : t("R total = {a} Ω + {b} Ω = {c} Ω", { a: r1, b: r2, c: r1 + r2 })
    : removed
      ? t("R total = {a} Ω (solo queda el foco 1)", { a: r1 })
      : t("R total = 1 ÷ (1/{a} + 1/{b}) = {c} Ω", { a: r1, b: r2, c: format(total ?? 0) });

  const battery = (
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
      <text x="-30" y="8" className="ap-sim-value" textAnchor="end">
        {VOLTAGE} V
      </text>
    </g>
  );

  return (
    <ProbeProvider>
    <div className="ap-stage ap-stage-sim">
      <div className="ap-sim">
        <div className="ap-sim-head">
          <span className="ap-eyebrow-strong">{t("Esquema")}</span>
          <span className="ap-eyebrow">{series ? t("Batería · dos focos · en serie") : t("Batería · dos focos · en paralelo")}</span>
          <InstrumentButtons />
        </div>

        <div className="ap-sim-body">
          <div className="ap-sim-view">
            <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={series ? t("Circuito con una batería y dos focos en serie") : t("Circuito con una batería y dos focos en paralelo")}>
              <defs>
                <radialGradient id="ap-bulb-glow">
                  <stop offset="0%" stopColor="#f2c14e" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#f2c14e" stopOpacity="0" />
                </radialGradient>
              </defs>

              {series ? (
                <>
                  <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire" />
                  {milliamps > 0 && <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire-flow" style={flowStyle(milliamps)} />}
                  {battery}
                  <BulbSymbol x={140} y={30} bulb={bulbs[0]} />
                  <BulbSymbol x={240} y={30} bulb={bulbs[1]} removed={removed} />
                  <text x="140" y="64" className="ap-sim-value" textAnchor="middle">
                    {t("Foco 1")} · {r1} Ω
                  </text>
                  <text x="240" y="64" className="ap-sim-value" textAnchor="middle" opacity={removed ? 0.45 : 1}>
                    {removed ? t("Foco 2 · quitado") : `${t("Foco 2")} · ${r2} Ω`}
                  </text>
                </>
              ) : (
                <>
                  <path d="M60 60 V30 H270 V160 H60 V120 M170 30 V160" className="ap-wire" />
                  <path d="M60 60 V30 H170 V160 H60 V120" className="ap-wire-flow" style={flowStyle(bulbs[0].milliamps)} />
                  {!removed && <path d="M60 60 V30 H270 V160 H60 V120" className="ap-wire-flow" style={flowStyle(bulbs[1].milliamps)} />}
                  {battery}
                  <BulbSymbol x={170} y={95} bulb={bulbs[0]} />
                  <BulbSymbol x={270} y={95} bulb={bulbs[1]} removed={removed} />
                  <text x="190" y="92" className="ap-sim-value">
                    {t("Foco 1")}
                  </text>
                  <text x="190" y="108" className="ap-sim-value">
                    {r1} Ω
                  </text>
                  <text x="290" y="92" className="ap-sim-value" opacity={removed ? 0.45 : 1}>
                    {t("Foco 2")}
                  </text>
                  <text x="290" y="108" className="ap-sim-value" opacity={removed ? 0.45 : 1}>
                    {removed ? t("quitado") : `${r2} Ω`}
                  </text>
                </>
              )}

              <text x={series ? 180 : 115} y="150" className="ap-sim-current" textAnchor="middle">
                I = {format(milliamps)} mA
              </text>
              <ProbePoints
                points={[
                  ...(series
                    ? [
                        { id: "pos", x: 100, y: 30, v: VOLTAGE },
                        // Entre los dos focos queda lo que no gastó el foco 1.
                        { id: "mid", x: 190, y: 30, v: VOLTAGE - bulbs[0].volts },
                        { id: "after", x: 300, y: 90, v: 0 },
                      ]
                    : [
                        { id: "pos", x: 120, y: 30, v: VOLTAGE },
                        { id: "mid", x: 220, y: 30, v: VOLTAGE },
                      ]),
                  { id: "gnd", x: 120, y: 160, v: 0, gnd: true },
                ]}
              />
            </svg>

            <div className="ap-sim-formula">{formula}</div>
          </div>

          <div className="ap-sim-panel">
            <div className="ap-readout" role="table" aria-label={t("Lecturas de cada foco")}>
              <div role="row" className="ap-readout-head">
                <span role="columnheader" />
                <span role="columnheader">{t("Voltaje")}</span>
                <span role="columnheader">{t("Corriente")}</span>
                <span role="columnheader">{t("Potencia")}</span>
              </div>
              {bulbs.map((bulb, i) => (
                <div role="row" key={i} className={i === 1 && removed ? "is-off" : ""}>
                  <span role="rowheader">{t(i === 0 ? "Foco 1" : "Foco 2")}</span>
                  <span role="cell">{format(bulb.volts)} V</span>
                  <span role="cell">{format(bulb.milliamps)} mA</span>
                  <span role="cell">{format(bulb.watts, 2)} W</span>
                </div>
              ))}
            </div>

            <div className="ap-sim-toggles">
              <div className="ap-segment" role="group" aria-label={t("Tipo de conexión")}>
                {(["serie", "paralelo"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={mode === option ? "is-active" : ""}
                    aria-pressed={mode === option}
                    onClick={() => update({ mode: option })}
                  >
                    {t(option === "serie" ? "En serie" : "En paralelo")}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="ap-button ap-button-ghost ap-button-small"
                aria-pressed={removed}
                onClick={() => update({ removed: !removed })}
              >
                {removed ? t("Poner foco 2") : t("Quitar foco 2")}
              </button>
            </div>

            <div className="ap-sim-controls">
              <label className="ap-slider">
                <span className="ap-slider-head">
                  <span>{t("Foco 1")}</span>
                  <output>{r1} Ω</output>
                </span>
                <input
                  type="range"
                  min={0}
                  max={RESISTORS.length - 1}
                  step={1}
                  value={RESISTORS.indexOf(r1)}
                  onChange={(event) => update({ r1: RESISTORS[Number(event.target.value)] })}
                />
              </label>
              <label className="ap-slider">
                <span className="ap-slider-head">
                  <span>{t("Foco 2")}</span>
                  <output>{r2} Ω</output>
                </span>
                <input
                  type="range"
                  min={0}
                  max={RESISTORS.length - 1}
                  step={1}
                  value={RESISTORS.indexOf(r2)}
                  disabled={removed}
                  onChange={(event) => update({ r2: RESISTORS[Number(event.target.value)] })}
                />
              </label>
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
