"use client";

import { useState } from "react";
import {
  Battery,
  fmt,
  fmtOhms,
  LedLamp,
  ResistorSymbol,
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const SUPPLY = 9;
const BASE_ON = 0.7;

type Fixed = 10000 | 100000 | 1000000;
type State = { light: number; fixed: Fixed };

/** LDR típico: 1 MΩ a oscuras, unos 300 Ω a pleno sol (escala logarítmica). */
const ldrOf = (light: number) =>
  Number((10 ** (6 - 3.523 * (light / 100))).toPrecision(2));

const outOf = ({ light, fixed }: State) => {
  const ldr = ldrOf(light);
  return (SUPPLY * ldr) / (fixed + ldr);
};

function flagsOf(state: State) {
  const out = outOf(state);
  const on = out > BASE_ON;
  const flags: string[] = [];
  if (on && state.light <= 15) flags.push("night-on");
  if (out >= 4 && out <= 5) flags.push("half");
  if (on && state.light >= 60) flags.push("cloudy-on");
  if (!on && state.light >= 35 && state.light <= 50) flags.push("only-night");
  return flags;
}

const FIXED_OPTIONS: { value: Fixed; label: string }[] = [
  { value: 10000, label: "10 kΩ" },
  { value: 100000, label: "100 kΩ" },
  { value: 1000000, label: "1 MΩ" },
];

const skyOf = (light: number) =>
  light <= 15
    ? "Noche"
    : light < 35
      ? "Anochecer"
      : light < 60
        ? "Atardecer"
        : light < 90
          ? "Nublado"
          : "Pleno sol";

export default function DividerSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ light: 80, fixed: 100000 });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { light, fixed } = state;
  const ldr = ldrOf(light);
  const out = outOf(state);
  const on = out > BASE_ON;
  const wasteful = on && light >= 60;
  const sun = light / 100;

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  return (
    <SimFrame
      title={t("Divisor de voltaje")}
      caption={t("Luz de noche con LDR y transistor")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Divisor con R1 de {r1} y LDR de {ldr}: {v} V en el medio, LED {estado}",
              {
                r1: fmtOhms(fixed),
                ldr: fmtOhms(ldr),
                v: fmt(out, 2),
                estado: on ? t("encendido") : t("apagado"),
              },
            )}
          >
            {/* Rieles y batería */}
            <path d="M36 70 V30 H185 M245 30 H296 V42" className="ap-wire" />
            <path d="M36 130 V170 H242 V116" className="ap-wire" />
            <Battery x={36} y={100} label={`${SUPPLY} V`} />

            {/* Divisor: R1 arriba, LDR abajo */}
            <path d="M130 30 V170" className="ap-wire" />
            <ResistorSymbol x={130} y={64} vertical />
            <text x="148" y="55" className="ap-sim-tick">
              R1
            </text>
            <text x="148" y="71" className="ap-sim-value">
              {fmtOhms(fixed)}
            </text>
            <ResistorSymbol x={130} y={136} vertical />
            <circle
              cx="130"
              cy="136"
              r="21"
              className="ap-symbol ap-symbol-thin"
            />
            <text x="158" y="134" className="ap-sim-tick">
              LDR
            </text>
            <text x="158" y="150" className="ap-sim-value">
              {fmtOhms(ldr)}
            </text>

            {/* Sol o luna que ilumina el LDR */}
            <circle
              cx="84"
              cy="146"
              r="8"
              fill="#f2a541"
              fillOpacity={0.12 + sun * 0.88}
              className="ap-symbol ap-symbol-thin"
            />
            <path
              d="M95 141 L106 138 M95 150 L106 150"
              className="ap-symbol ap-symbol-thin"
              style={{ stroke: "var(--ap-orange)" }}
              opacity={0.15 + sun * 0.85}
            />

            {/* Punto del medio hacia la base del transistor */}
            <path
              d="M130 100 H224"
              className="ap-wire"
              style={on ? { stroke: "var(--ap-teal)" } : undefined}
            />
            <circle cx="130" cy="100" r="4" fill="var(--ap-ink)" />
            <text x="178" y="92" className="ap-sim-current" textAnchor="middle">
              {fmt(out, 2)} V
            </text>

            {/* Transistor NPN */}
            <circle
              cx="232"
              cy="100"
              r="17"
              fill="var(--ap-card)"
              className="ap-symbol"
            />
            <line
              x1="224"
              y1="89"
              x2="224"
              y2="111"
              className="ap-symbol ap-symbol-thick"
            />
            <path d="M224 95 L242 84 M224 105 L242 116" className="ap-symbol" />
            <path d="M242 116 L233.4 114.8 L237 108.8 Z" fill="var(--ap-ink)" />

            {/* Rama del LED: resistencia de 470 Ω, LED y colector */}
            <ResistorSymbol x={215} y={30} label="470 Ω" />
            <path d="M296 73 V84 H242" className="ap-wire" />
            {on && (
              <path
                d="M36 70 V30 H296 V84 H242 M242 116 V170 H36 V130"
                className="ap-wire-flow"
              />
            )}
            <LedLamp x={296} y={58} level={on ? 0.55 : 0} color="#f2a541" />
            <text x="292" y="134" className="ap-sim-tick" textAnchor="middle">
              {t("LUZ DE NOCHE")}
            </text>
            <text x="292" y="150" className="ap-sim-value" textAnchor="middle">
              {on ? t("Encendida") : t("Apagada")}
            </text>
            <ProbePoints
              points={[
                { id: "pos", x: 80, y: 30, v: SUPPLY },
                { id: "mid", x: 212, y: 100, v: out },
                { id: "gnd", x: 80, y: 170, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {SUPPLY} V × <b>{fmtOhms(ldr)}</b> ÷ ({fmtOhms(fixed)} +{" "}
            <b>{fmtOhms(ldr)}</b>) ={" "}
            <b className={on ? "is-ok" : undefined}>{fmt(out, 2)} V</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Resistencia fija R1")}
          value={fixed}
          onChange={(value) => update({ fixed: value })}
          options={FIXED_OPTIONS}
        />
        <span className="ap-sim-note">{t("Resistencia fija R1")}</span>
      </div>
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider
          label={t("Luz que llega al LDR")}
          display={`${light} % · ${t(skyOf(light))}`}
          min={0}
          max={100}
          value={light}
          onChange={(value) => update({ light: value })}
        />
      </div>
      <Status tone={wasteful ? "warn" : on ? "ok" : "idle"}>
        {wasteful
          ? t(
              "Todavía hay luz y el LED ya está encendido: la pila se gasta de día. Prueba con una R1 más grande.",
            )
          : on
            ? t(
                "El LDR se queda con {v} V. Pasa de 0,7 V: el transistor conduce y la luz de noche se enciende.",
                { v: fmt(out, 2) },
              )
            : t(
                "Al LDR le tocan solo {v} V. Con menos de 0,7 V el transistor no conduce y el LED queda apagado.",
                { v: fmt(out, 2) },
              )}
      </Status>
    </SimFrame>
  );
}
