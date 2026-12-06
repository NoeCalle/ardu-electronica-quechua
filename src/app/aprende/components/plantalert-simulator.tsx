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
/** Voltaje que necesita la base para que el transistor empiece a conducir. */
const BASE_ON = 0.65;
/** Ganancia del transistor: cuánto multiplica la corriente de la base. */
const GAIN = 200;
const LED_OHMS = 470;
const LED_VOLTS = 2;
/** Con menos de 0,5 mA el LED no se distingue. */
const VISIBLE_MA = 0.5;

type Pull = 100000 | 470000 | 1000000;
type State = { moisture: number; pull: Pull };

/** Tierra entre dos clavos a 3 cm: unos 2 MΩ seca y unos 2 kΩ empapada. */
const soilOf = (moisture: number) =>
  Number((10 ** (6.3 - 3 * (moisture / 100))).toPrecision(2));

function solve({ moisture, pull }: State) {
  const soil = soilOf(moisture);
  const open = (SUPPLY * soil) / (pull + soil);
  const base = open > BASE_ON ? (SUPPLY - BASE_ON) / pull - BASE_ON / soil : 0;
  const limit = (SUPPLY - LED_VOLTS - 0.2) / LED_OHMS;
  const milliamps = Math.min(Math.max(base, 0) * GAIN, limit) * 1000;
  return {
    soil,
    baseVolts: Math.min(open, BASE_ON),
    milliamps,
    on: milliamps >= VISIBLE_MA,
    level: Math.min(1, milliamps / (limit * 1000)),
  };
}

function flagsOf(state: State) {
  const { on } = solve(state);
  const flags: string[] = [];
  if (on && state.moisture <= 30) flags.push("dry-on");
  if (!on && state.moisture >= 70) flags.push("wet-off");
  if (on && state.moisture >= 60) flags.push("false-alarm");
  if (on && state.pull === 1000000 && state.moisture >= 30)
    flags.push("late-alarm");
  return flags;
}

const PULL_OPTIONS: { value: Pull; label: string }[] = [
  { value: 100000, label: "100 kΩ" },
  { value: 470000, label: "470 kΩ" },
  { value: 1000000, label: "1 MΩ" },
];

const soilName = (moisture: number) =>
  moisture <= 25
    ? "Seca"
    : moisture <= 55
      ? "Poco húmeda"
      : moisture <= 80
        ? "Húmeda"
        : "Empapada";

/** Mezcla dos colores #rrggbb; `k` va de 0 (el primero) a 1 (el segundo). */
function mix(from: string, to: string, k: number) {
  const part = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return `rgb(${[1, 3, 5]
    .map((i) => Math.round(part(from, i) + (part(to, i) - part(from, i)) * k))
    .join(" ")})`;
}

export default function PlantalertSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ moisture: 85, pull: 470000 });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { moisture, pull } = state;
  const { soil, baseVolts, milliamps, on, level } = solve(state);
  const wet = moisture / 100;
  const falseAlarm = on && moisture >= 60;
  const dim = on && pull === 1000000;
  const thirsty = moisture <= 30;

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  return (
    <SimFrame
      title={t("La maceta que avisa")}
      caption={t("Dos clavos, un transistor y un LED")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Maceta con {h} por ciento de humedad: la tierra mide {r}, la base tiene {v} V y el LED está {estado}",
              {
                h: moisture,
                r: fmtOhms(soil),
                v: fmt(baseVolts, 2),
                estado: on ? t("encendido") : t("apagado"),
              },
            )}
          >
            {/* Rieles y pila */}
            <path d="M36 70 V30 H185 M245 30 H296 V42" className="ap-wire" />
            <path d="M36 130 V170 H242 V116" className="ap-wire" />
            <Battery x={36} y={100} label={`${SUPPLY} V`} />

            {/* R1 lleva corriente del positivo a la base */}
            <path d="M138 30 V112" className="ap-wire" />
            <ResistorSymbol x={138} y={64} vertical />
            <circle cx="138" cy="30" r="3.5" fill="var(--ap-ink)" />
            <text x="156" y="55" className="ap-sim-tick">
              R1
            </text>
            <text x="156" y="71" className="ap-sim-value">
              {fmtOhms(pull)}
            </text>

            {/* Maceta en corte: tierra, planta y los dos clavos */}
            <path d="M156 114 H174 V170" className="ap-wire" />
            <circle cx="174" cy="170" r="3.5" fill="var(--ap-ink)" />
            <path
              d="M108 124 H168 L161 164 H115 Z"
              fill={mix("#d8bd8d", "#5d3f26", wet)}
              className="ap-symbol"
            />
            <path
              d={
                thirsty
                  ? "M120 124 C119 114 112 109 104 113"
                  : "M120 124 C120 112 117 104 113 97"
              }
              className="ap-symbol ap-symbol-thin"
              style={{ stroke: mix("#a08a3c", "#3d8a4e", wet) }}
              fill="none"
            />
            <ellipse
              cx={thirsty ? 101 : 109}
              cy={thirsty ? 116 : 96}
              rx="6"
              ry="3.2"
              transform={thirsty ? "rotate(35 101 116)" : "rotate(-35 109 96)"}
              fill={mix("#c2a94e", "#4fa862", wet)}
              className="ap-symbol ap-symbol-thin"
            />
            <ellipse
              cx={thirsty ? 111 : 121}
              cy={thirsty ? 107 : 103}
              rx="5.5"
              ry="3"
              transform={thirsty ? "rotate(-20 111 107)" : "rotate(30 121 103)"}
              fill={mix("#c2a94e", "#4fa862", wet)}
              className="ap-symbol ap-symbol-thin"
            />
            {[138, 156].map((x) => (
              <g key={x}>
                <path
                  d={`M${x} 114 V154`}
                  stroke="#8a929c"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M${x - 5} 113 H${x + 5}`}
                  stroke="#8a929c"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ))}
            <text x="181" y="138" className="ap-sim-tick">
              {t("TIERRA")}
            </text>
            <text x="181" y="154" className="ap-sim-value">
              {fmtOhms(soil)}
            </text>

            {/* Del punto del medio a la base */}
            <path
              d="M138 100 H224"
              className="ap-wire"
              style={on ? { stroke: "var(--ap-teal)" } : undefined}
            />
            <circle cx="138" cy="100" r="4" fill="var(--ap-ink)" />
            <text x="181" y="92" className="ap-sim-current" textAnchor="middle">
              {fmt(baseVolts, 2)} V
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

            {/* Rama del LED */}
            <ResistorSymbol x={215} y={30} label="470 Ω" />
            <path d="M296 73 V84 H242" className="ap-wire" />
            {on && (
              <path
                d="M36 70 V30 H296 V84 H242 M242 116 V170 H36 V130"
                className="ap-wire-flow"
              />
            )}
            <LedLamp x={296} y={58} level={on ? Math.max(0.2, level) : 0} />
            <text x="292" y="134" className="ap-sim-tick" textAnchor="middle">
              {t("AVISO")}
            </text>
            <text x="292" y="150" className="ap-sim-value" textAnchor="middle">
              {on ? t("Pide agua") : t("Apagado")}
            </text>
            <ProbePoints
              points={[
                { id: "pos", x: 90, y: 30, v: SUPPLY },
                { id: "base", x: 212, y: 100, v: baseVolts },
                // Después de la resistencia de 470 Ω y del LED, según la corriente que pasa.
                { id: "anode", x: 270, y: 30, v: SUPPLY - (milliamps / 1000) * LED_OHMS },
                {
                  id: "collector",
                  x: 270,
                  y: 84,
                  v: milliamps > 0 ? Math.max(0.2, SUPPLY - LED_VOLTS - (milliamps / 1000) * LED_OHMS) : SUPPLY - 1.5,
                },
                { id: "gnd", x: 110, y: 170, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {t("Tierra")}: <b>{fmtOhms(soil)}</b> · {t("Base")}:{" "}
            <b className={on ? "is-ok" : undefined}>{fmt(baseVolts, 2)} V</b> ·
            LED: <b>{fmt(milliamps, 1)} mA</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider
          label={t("Humedad de la tierra")}
          display={`${moisture} % · ${t(soilName(moisture))}`}
          min={0}
          max={100}
          value={moisture}
          onChange={(value) => update({ moisture: value })}
        />
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <button
          type="button"
          className="ap-button ap-button-small"
          onClick={() => update({ moisture: Math.min(100, moisture + 35) })}
        >
          {t("Regar")}
        </button>
        <button
          type="button"
          className="ap-button ap-button-ghost ap-button-small"
          onClick={() => update({ moisture: Math.max(0, moisture - 12) })}
        >
          {t("Día de sol")}
        </button>
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Resistencia R1")}
          value={pull}
          onChange={(value) => update({ pull: value })}
          options={PULL_OPTIONS}
        />
        <span className="ap-sim-note">{t("Resistencia R1")}</span>
      </div>
      <Status tone={falseAlarm ? "warn" : on ? "ok" : "idle"}>
        {falseAlarm
          ? t(
              "Falsa alarma: la tierra todavía está húmeda y el LED ya pide agua. Prueba con una R1 más grande.",
            )
          : dim
            ? t(
                "La tierra está seca y el LED pide agua, pero brilla poco: por una R1 tan grande llega muy poca corriente a la base.",
              )
            : on
              ? t(
                  "La tierra seca casi no conduce. La corriente de R1 entra a la base, el transistor conduce y el LED pide agua.",
                )
              : t(
                  "La tierra húmeda conduce y se lleva la corriente de R1. A la base le quedan {v} V: con menos de 0,65 V el transistor no conduce.",
                  { v: fmt(baseVolts, 2) },
                )}
      </Status>
    </SimFrame>
  );
}
