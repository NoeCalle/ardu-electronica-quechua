"use client";

import { CSSProperties, useState } from "react";
import { fmt, ResistorSymbol, SimFrame, SimProps, Slider, Status, useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const SUPPLY = 9;
const LOAD_OHMS = 45;
const BASE_OHMS = 1000;
const GAIN = 100;
const BASE_DROP = 0.7;
const MAX_MA = (SUPPLY / LOAD_OHMS) * 1000;

function solve(control: number) {
  const baseMa = Math.max(0, ((control - BASE_DROP) / BASE_OHMS) * 1000);
  const collectorMa = Math.min(baseMa * GAIN, MAX_MA);
  const region = baseMa === 0 ? "corte" : collectorMa >= MAX_MA ? "saturación" : "activa";
  return { baseMa, collectorMa, region } as const;
}

function flagsOf(control: number) {
  const { collectorMa, region } = solve(control);
  const flags: string[] = [];
  if (region === "saturación") flags.push("saturated");
  if (collectorMa >= 80 && collectorMa <= 120) flags.push("half");
  if (region === "corte" && control >= 0.3) flags.push("cutoff-with-signal");
  return flags;
}

export default function TransistorSimulator({ onFlags }: SimProps) {
  const [control, setControl] = useState(0);
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { baseMa, collectorMa, region } = solve(control);
  const level = collectorMa / MAX_MA;

  const update = (value: number) => {
    setControl(value);
    report(flagsOf(value));
  };

  const flow = (milliamps: number, scale: number) =>
    ({ "--ap-flow-duration": `${Math.max(0.3, 2.4 - milliamps / scale)}s` }) as CSSProperties;

  const status =
    region === "corte"
      ? control === 0
        ? { tone: "idle" as const, text: t("Sin señal en la base, el transistor está cerrado: no deja pasar corriente al foco.") }
        : { tone: "idle" as const, text: t("Hay señal, pero por debajo de 0,7 V la base no se abre. El transistor sigue en corte.") }
      : region === "activa"
        ? { tone: "ok" as const, text: t("Zona activa: cada miliamperio en la base deja pasar unos 100 por el foco. Así amplifica.") }
        : { tone: "ok" as const, text: t("Saturación: el transistor está abierto del todo, como un interruptor cerrado. El foco recibe su máximo.") };

  return (
    <SimFrame
      caption={t("Transistor NPN como interruptor")}
      view={
        <>
          <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={t("Transistor NPN que controla un foco")}>
            <defs>
              <radialGradient id="ap-tr-glow">
                <stop offset="0%" stopColor="#f2c14e" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#f2c14e" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Rama de potencia: +9 V → foco → colector → emisor → tierra */}
            <path d="M230 18 V94 M230 126 V172" className="ap-wire" />
            {collectorMa > 0 && <path d="M230 18 V94 M230 126 V172" className="ap-wire-flow" style={flow(collectorMa, 90)} />}
            <text x="230" y="12" className="ap-sim-value" textAnchor="middle">
              +9 V
            </text>
            <path d="M216 172 h28 M221 178 h18 M226 184 h8" className="ap-symbol ap-symbol-thin" />

            <g transform="translate(230 52)">
              <rect x="-15" y="-15" width="30" height="30" fill="var(--ap-card)" />
              {level > 0 && <circle r={16 + level * 24} fill="url(#ap-tr-glow)" opacity={0.3 + level * 0.7} />}
              <circle r="13" className="ap-symbol" fill={level > 0 ? `rgba(242, 193, 78, ${0.25 + level * 0.75})` : "var(--ap-card)"} />
              <path d="M-9 -9 L9 9 M9 -9 L-9 9" className="ap-symbol ap-symbol-thin" />
              <text x="24" y="5" className="ap-sim-value">
                {t("Foco")}
              </text>
            </g>

            {/* Rama de control: señal → resistencia → base */}
            <path d="M40 110 H206" className="ap-wire" />
            {baseMa > 0 && <path d="M40 110 H206" className="ap-wire-flow ap-wire-flow-teal" style={flow(baseMa, 2)} />}
            <ResistorSymbol x={120} y={110} label="1 kΩ" />
            <circle cx="40" cy="110" r="6" fill="var(--ap-teal)" stroke="var(--ap-ink)" strokeWidth="2" />
            <text x="40" y="136" className="ap-sim-value" textAnchor="middle">
              {fmt(control)} V
            </text>
            <text x="40" y="92" className="ap-sim-tick" textAnchor="middle">
              {t("SEÑAL")}
            </text>

            {/* Símbolo del transistor */}
            <g transform="translate(220 110)">
              <circle r="24" fill="var(--ap-card)" className="ap-symbol" />
              <line x1="-10" y1="-14" x2="-10" y2="14" className="ap-symbol ap-symbol-thick" />
              <line x1="-24" y1="0" x2="-10" y2="0" className="ap-symbol" />
              <path d="M-10 -6 L10 -16 M-10 6 L10 16" className="ap-symbol" />
              <path d="M10 16 l-9 -1 l4 -8 Z" fill="var(--ap-ink)" />
              <text x="30" y="-10" className="ap-sim-tick">
                C
              </text>
              <text x="30" y="18" className="ap-sim-tick">
                E
              </text>
              <text x="-30" y="-8" className="ap-sim-tick" textAnchor="end">
                B
              </text>
            </g>

            <text x="290" y="100" className="ap-sim-current" textAnchor="middle">
              {fmt(collectorMa, 0)} mA
            </text>
            <text x="290" y="118" className="ap-sim-tick" textAnchor="middle">
              {t("POR EL FOCO")}
            </text>
            <text x="120" y="150" className="ap-sim-value" textAnchor="middle" fill="var(--ap-teal-strong)">
              {t("{ma} mA en la base", { ma: fmt(baseMa, 2) })}
            </text>
            <ProbePoints
              points={[
                { id: "signal", x: 40, y: 110, v: control },
                // Con corriente en la base, la base se queda en unos 0,7 V.
                { id: "base", x: 180, y: 110, v: baseMa > 0 ? BASE_DROP : control },
                { id: "pos", x: 230, y: 26, v: SUPPLY },
                // El foco gasta voltaje según la corriente que pasa; lo que sobra queda en el colector.
                { id: "collector", x: 230, y: 80, v: Math.max(0.1, SUPPLY - (collectorMa / 1000) * LOAD_OHMS) },
                { id: "gnd", x: 230, y: 160, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Base")} <b>{fmt(baseMa, 2)} mA</b> × 100 → {t("foco")} <b className="is-ok">{fmt(collectorMa, 0)} mA</b>
            {region === "saturación" && t(" (tope)")}
          </div>
        </>
      }
    >
      <div className="ap-readout ap-readout-pairs" role="table" aria-label={t("Lecturas del transistor")}>
        <div role="row">
          <span role="rowheader">{t("Estado")}</span>
          <span role="cell">{t(region)}</span>
        </div>
        <div role="row">
          <span role="rowheader">{t("Corriente de base")}</span>
          <span role="cell">{fmt(baseMa, 2)} mA</span>
        </div>
        <div role="row">
          <span role="rowheader">{t("Corriente del foco")}</span>
          <span role="cell">{fmt(collectorMa, 0)} mA</span>
        </div>
      </div>
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider label={t("Señal de control")} display={`${fmt(control)} V`} min={0} max={5} step={0.1} value={control} onChange={update} />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
