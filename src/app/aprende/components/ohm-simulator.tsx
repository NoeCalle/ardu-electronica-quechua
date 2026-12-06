"use client";

import { CSSProperties, useState } from "react";
import { useLang } from "../lib/i18n";
import { InstrumentButtons, InstrumentDock, ProbePoints, ProbeProvider } from "./instruments";

const LED_VOLTAGE = 2;
const LED_MAX_MA = 20;
const LED_BURN_MA = 30;
const RESISTORS = [47, 100, 150, 220, 330, 470, 680, 1000, 2200];

const formatOhms = (ohms: number) => (ohms >= 1000 ? `${(ohms / 1000).toLocaleString("es")} kΩ` : `${ohms} Ω`);

export type OhmReading = { milliamps: number; burnt: boolean };

export function readCircuit(voltage: number, resistance: number): OhmReading {
  const milliamps = Math.max(0, ((voltage - LED_VOLTAGE) / resistance) * 1000);
  return { milliamps, burnt: milliamps > LED_BURN_MA };
}

export const INITIAL_READING = readCircuit(5, RESISTORS[3]);

export default function OhmSimulator({ onReading }: { onReading?: (reading: OhmReading) => void }) {
  const { t } = useLang();
  const [voltage, setVoltage] = useState(5);
  const [resistorIndex, setResistorIndex] = useState(3);
  const resistance = RESISTORS[resistorIndex];
  const { milliamps, burnt } = readCircuit(voltage, resistance);

  const update = (nextVoltage: number, nextIndex: number) => {
    setVoltage(nextVoltage);
    setResistorIndex(nextIndex);
    onReading?.(readCircuit(nextVoltage, RESISTORS[nextIndex]));
  };
  const brightness = burnt ? 0 : Math.min(1, milliamps / LED_MAX_MA);
  const status = burnt
    ? { tone: "danger", text: t("¡Demasiada corriente! El LED se quemaría. Sube la resistencia o baja el voltaje.") }
    : milliamps > LED_MAX_MA
      ? { tone: "warn", text: t("Por encima de 20 mA: brilla mucho, pero se está forzando.") }
      : milliamps === 0
        ? { tone: "idle", text: t("El voltaje no alcanza los 2 V que necesita el LED para encender.") }
        : { tone: "ok", text: t("Dentro del rango seguro del LED.") };

  // Más corriente, partículas más rápidas.
  const flowDuration = milliamps > 0 ? Math.max(0.25, 2.4 - milliamps / 12) : 0;
  const flowStyle = { "--ap-flow-duration": `${flowDuration}s` } as CSSProperties;

  return (
    <ProbeProvider>
    <div className="ap-stage ap-stage-sim">
      <div className="ap-sim">
        <div className="ap-sim-head">
          <span className="ap-eyebrow-strong">{t("Esquema")}</span>
          <span className="ap-eyebrow">{t("Batería · resistencia · LED")}</span>
          <InstrumentButtons />
        </div>

        <div className="ap-sim-body">
          <div className="ap-sim-view">
            <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={t("Circuito con batería, resistencia y LED")}>
              <defs>
                <radialGradient id="ap-led-glow">
                  <stop offset="0%" stopColor="#f2a541" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#f2a541" stopOpacity="0" />
                </radialGradient>
              </defs>

              <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire" />
              {milliamps > 0 && !burnt && <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire-flow" style={flowStyle} />}

              {/* Batería */}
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
                  {voltage.toLocaleString("es")} V
                </text>
              </g>

              {/* Resistencia */}
              <g transform="translate(150 30)">
                <rect x="-34" y="-12" width="68" height="24" fill="var(--ap-card)" />
                <path d="M-34 0 H-24 L-19 -9 L-11 9 L-3 -9 L5 9 L13 -9 L19 0 H34" className="ap-symbol" />
                <text x="0" y="-18" className="ap-sim-value" textAnchor="middle">
                  {formatOhms(resistance)}
                </text>
              </g>

              {/* LED */}
              <g transform="translate(300 95)">
                <rect x="-16" y="-20" width="32" height="40" fill="var(--ap-card)" />
                {brightness > 0 && <circle r={18 + brightness * 26} fill="url(#ap-led-glow)" opacity={0.35 + brightness * 0.65} />}
                <path
                  d="M-12 -10 H12 L0 10 Z"
                  className="ap-symbol"
                  fill={burnt ? "#5b5650" : brightness > 0 ? `rgba(242, 165, 65, ${0.35 + brightness * 0.65})` : "var(--ap-card)"}
                />
                <line x1="-12" y1="10" x2="12" y2="10" className="ap-symbol" />
                <path
                  d="M16 -6 l9 -9 m-5 0 h5 v5 M18 4 l9 -9 m-5 0 h5 v5"
                  className="ap-symbol ap-symbol-thin"
                  opacity={brightness > 0 ? 1 : 0.35}
                />
                <text x="-22" y="4" className="ap-sim-value" textAnchor="end">
                  LED
                </text>
                {burnt && (
                  <text x="-22" y="22" className="ap-sim-alert" textAnchor="end">
                    {t("QUEMADO")}
                  </text>
                )}
              </g>

              <text x="180" y="150" className="ap-sim-current" textAnchor="middle">
                I = {milliamps.toLocaleString("es", { maximumFractionDigits: 1 })} mA
              </text>
              <ProbePoints
                points={[
                  { id: "pos", x: 100, y: 30, v: voltage },
                  // Un LED quemado queda abierto: no pasa corriente y la resistencia no gasta voltaje.
                  { id: "led", x: 300, y: 50, v: burnt || milliamps === 0 ? voltage : LED_VOLTAGE },
                  { id: "gnd", x: 110, y: 160, v: 0, gnd: true },
                ]}
              />
            </svg>

            <div className="ap-sim-formula">
              I = (<b>{voltage.toLocaleString("es")} V</b> − 2 V) ÷ <b>{formatOhms(resistance)}</b> ={" "}
              <b className={`is-${status.tone}`}>{milliamps.toLocaleString("es", { maximumFractionDigits: 1 })} mA</b>
            </div>
          </div>

          <div className="ap-sim-panel">
            <div className="ap-sim-controls">
              <label className="ap-slider">
                <span className="ap-slider-head">
                  <span>{t("Voltaje")}</span>
                  <output>{voltage.toLocaleString("es")} V</output>
                </span>
                <input
                  type="range"
                  min={0}
                  max={12}
                  step={0.5}
                  value={voltage}
                  onChange={(event) => update(Number(event.target.value), resistorIndex)}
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
                  value={resistorIndex}
                  onChange={(event) => update(voltage, Number(event.target.value))}
                />
              </label>
            </div>

            <div className="ap-meter" aria-hidden>
              <div className="ap-meter-track">
                <div className={`ap-meter-fill is-${status.tone}`} style={{ width: `${Math.min(100, (milliamps / 40) * 100)}%` }} />
                <span className="ap-meter-mark" style={{ left: "50%" }} />
              </div>
              <div className="ap-meter-scale">
                <span>0 mA</span>
                <span>{t("20 mA · límite")}</span>
                <span>40 mA</span>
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
