"use client";

import { useState } from "react";
import { useLang } from "../lib/i18n";
import { fmtOhms, Segment, SimFrame, SimProps, Status, useFlags } from "./sim-kit";

const COLORS = [
  { name: "Negro", hex: "#1b1b1b" },
  { name: "Marrón", hex: "#7a4a21" },
  { name: "Rojo", hex: "#c8362b" },
  { name: "Naranja", hex: "#e8822a" },
  { name: "Amarillo", hex: "#f0cf3a" },
  { name: "Verde", hex: "#3d9950" },
  { name: "Azul", hex: "#2f66b3" },
  { name: "Violeta", hex: "#7c4aa8" },
  { name: "Gris", hex: "#8b8f96" },
  { name: "Blanco", hex: "#f7f5ee" },
];

const TOLERANCES = [
  { name: "Marrón", hex: "#7a4a21", percent: 1 },
  { name: "Rojo", hex: "#c8362b", percent: 2 },
  { name: "Dorado", hex: "#c9a227", percent: 5 },
  { name: "Plateado", hex: "#b9bdc4", percent: 10 },
];

const MAX_MULTIPLIER = 6;
const BAND_X = [-46, -26, -6, 40];
const BAND_LABELS = ["1.ª cifra", "2.ª cifra", "Ceros", "Tolerancia"];

type Bands = [number, number, number, number];

const ohmsOf = ([a, b, m]: Bands) => (a * 10 + b) * 10 ** m;

export default function ResistorSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [bands, setBands] = useState<Bands>([1, 0, 2, 2]);
  const [active, setActive] = useState(0);
  const report = useFlags(onFlags);

  const ohms = ohmsOf(bands);
  const tolerance = TOLERANCES[bands[3]];
  const bandHex = (i: number) => (i === 3 ? tolerance.hex : COLORS[bands[i]].hex);

  const pick = (value: number) => {
    const next = [...bands] as Bands;
    next[active] = value;
    setBands(next);
    report([`r-${ohmsOf(next)}`, `r-${ohmsOf(next)}-${TOLERANCES[next[3]].percent}`]);
  };

  const options =
    active === 3
      ? TOLERANCES.map((item) => ({ ...item, hint: `±${item.percent} %` }))
      : COLORS.slice(0, active === 2 ? MAX_MULTIPLIER + 1 : COLORS.length).map((item, i) => ({
          ...item,
          hint: active === 2 ? (i === 0 ? "×1" : `×1${"0".repeat(i)}`.replace(/(\d)(?=(\d{3})+$)/g, "$1 ")) : String(i),
        }));

  const low = ohms * (1 - tolerance.percent / 100);
  const high = ohms * (1 + tolerance.percent / 100);

  return (
    <SimFrame
      title={t("Código de colores")}
      caption={t("Resistencia de 4 bandas")}
      view={
        <>
          <svg className="ap-sim-svg" viewBox="0 0 340 170" role="img" aria-label={t("Resistencia de {v}", { v: fmtOhms(ohms) })}>
            <path d="M20 80h80M240 80h80" stroke="#8a8f99" strokeWidth="5" strokeLinecap="round" />
            <g transform="translate(170 80)">
              <path
                d="M-74 -22 q-8 0 -8 8 v28 q0 8 8 8 h18 q6 -5 12 -5 h88 q6 0 12 5 h18 q8 0 8 -8 v-28 q0 -8 -8 -8 h-18 q-6 5 -12 5 h-88 q-6 0 -12 -5 Z"
                fill="#e9d3a8"
                className="ap-symbol"
              />
              {BAND_X.map((x, i) => (
                <g key={i} onClick={() => setActive(i)} style={{ cursor: "pointer" }}>
                  <rect x={x - 6} y={i === 0 ? -21 : -16} width="12" height={i === 0 ? 42 : 32} fill={bandHex(i)} stroke="var(--ap-ink)" strokeWidth="1" />
                  <rect x={x - 11} y="-30" width="22" height="60" fill="transparent" />
                  {active === i && <path d={`M${x} 36 l-7 11 h14 Z`} fill="var(--ap-teal)" />}
                </g>
              ))}
            </g>
            <text x="170" y="152" className="ap-sim-current" textAnchor="middle">
              {fmtOhms(ohms)} ±{tolerance.percent} %
            </text>
          </svg>
          <div className="ap-sim-formula">
            <b>{bands[0]}</b>
            <b>{bands[1]}</b> × 10<sup>{bands[2]}</sup> = <b className="is-ok">{fmtOhms(ohms)}</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Banda que quieres cambiar")}
          value={active}
          onChange={setActive}
          options={BAND_LABELS.map((label, i) => ({ value: i, label: `${i + 1}` }))}
        />
        <span className="ap-sim-note">{t("Banda {n}: {what}", { n: active + 1, what: t(BAND_LABELS[active].toLowerCase()) })}</span>
      </div>

      <div className="ap-swatches" role="group" aria-label={t("Color de la banda {n}", { n: active + 1 })}>
        {options.map((option, i) => (
          <button
            key={option.name}
            type="button"
            className={bands[active] === i ? "is-active" : ""}
            aria-pressed={bands[active] === i}
            onClick={() => pick(i)}
          >
            <i style={{ background: option.hex }} aria-hidden />
            <span>{t(option.name)}</span>
            <small>{option.hint}</small>
          </button>
        ))}
      </div>

      <Status tone="ok">
        {t("Con ±{p} % de tolerancia, el valor real puede estar entre {low} y {high}.", {
          p: tolerance.percent,
          low: fmtOhms(Math.round(low * 100) / 100),
          high: fmtOhms(Math.round(high * 100) / 100),
        })}
      </Status>
    </SimFrame>
  );
}
