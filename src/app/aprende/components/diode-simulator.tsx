"use client";

import { CSSProperties, useState } from "react";
import { useLang } from "../lib/i18n";
import { Battery, fmt, ResistorSymbol, Segment, SimFrame, SimProps, Slider, Status, useFlags,
  ProbePoints,
} from "./sim-kit";

const RESISTANCE = 330;

const TYPES = [
  { id: "diodo", label: "Diodo", name: "Diodo de silicio", drop: 0.7, color: null },
  { id: "rojo", label: "Rojo", name: "LED rojo", drop: 1.8, color: "#d1495b" },
  { id: "verde", label: "Verde", name: "LED verde", drop: 2.1, color: "#3d9950" },
  { id: "azul", label: "Azul", name: "LED azul", drop: 3, color: "#3a78d6" },
] as const;

type TypeId = (typeof TYPES)[number]["id"];
type State = { voltage: number; type: TypeId; reversed: boolean };

const solve = ({ voltage, type, reversed }: State) => {
  const part = TYPES.find((item) => item.id === type)!;
  const milliamps = reversed ? 0 : Math.max(0, ((voltage - part.drop) / RESISTANCE) * 1000);
  return { part, milliamps };
};

function flagsOf(state: State) {
  const { milliamps } = solve(state);
  const flags: string[] = [];
  if (state.reversed && state.voltage >= 3) flags.push("reverse");
  if (milliamps >= 1) flags.push(`${state.type}-on`);
  return flags;
}

export default function DiodeSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [state, setState] = useState<State>({ voltage: 5, type: "diodo", reversed: false });
  const report = useFlags(onFlags);
  const { voltage, type, reversed } = state;
  const { part, milliamps } = solve(state);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const partName = t(part.name.toLowerCase());
  const conducting = milliamps > 0;
  const level = Math.min(1, milliamps / 20);
  const flowStyle = { "--ap-flow-duration": `${Math.max(0.3, 2.4 - milliamps / 10)}s` } as CSSProperties;

  const status = reversed
    ? voltage === 0
      ? { tone: "idle" as const, text: t("Sin voltaje no pasa nada, esté como esté el diodo.") }
      : { tone: "warn" as const, text: t("Al revés, el diodo bloquea el paso: la corriente es cero aunque haya voltaje.") }
    : conducting
      ? {
          tone: "ok" as const,
          text: t("Conduce. El {name} se queda con {v} V y el resto cae en la resistencia.", { name: partName, v: fmt(part.drop) }),
        }
      : { tone: "idle" as const, text: t("Todavía no conduce: el {name} necesita al menos {v} V para abrirse.", { name: partName, v: fmt(part.drop) }) };

  return (
    <SimFrame
      title={t("Esquema")}
      caption={`${t("Batería")} · 330 Ω · ${partName}`}
      view={
        <>
          <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={t("Circuito con batería, resistencia y {name}", { name: partName })}>
            <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire" />
            {conducting && <path d="M60 60 V30 H300 V160 H60 V120" className="ap-wire-flow" style={flowStyle} />}
            <Battery x={60} y={90} label={`${fmt(voltage)} V`} />
            <ResistorSymbol x={150} y={30} label="330 Ω" />

            <g transform="translate(300 95)">
              <rect x="-18" y="-24" width="36" height="48" fill="var(--ap-card)" />
              {part.color && level > 0 && <circle r={18 + level * 26} fill={part.color} opacity={0.15 + level * 0.35} />}
              <g transform={reversed ? "rotate(180)" : undefined}>
                <path d="M-14 -11 H14 L0 11 Z" className="ap-symbol" fill={part.color && level > 0 ? part.color : "var(--ap-card)"} />
                <line x1="-14" y1="11" x2="14" y2="11" className="ap-symbol" />
                <line x1="0" y1="-24" x2="0" y2="-11" className="ap-symbol" />
                <line x1="0" y1="11" x2="0" y2="24" className="ap-symbol" />
                {part.color && <path d="M18 -6 l9 -7 m-4 0 h4 v4 M18 4 l9 -7 m-4 0 h4 v4" className="ap-symbol ap-symbol-thin" />}
              </g>
              <text x="-26" y="5" className="ap-sim-value" textAnchor="end">
                {reversed ? t("Al revés") : t("Al derecho")}
              </text>
            </g>

            <text x="180" y="110" className="ap-sim-current" textAnchor="middle">
              I = {fmt(milliamps)} mA
            </text>
            {!conducting && voltage > 0 && (
              <text x="180" y="130" className="ap-sim-alert" textAnchor="middle">
                {reversed ? t("BLOQUEADO") : t("AÚN CERRADO")}
              </text>
            )}
            <ProbePoints
              points={[
                { id: "pos", x: 100, y: 30, v: voltage },
                // Sin corriente, la resistencia no gasta voltaje y la pieza recibe todo.
                { id: "part", x: 250, y: 30, v: conducting ? part.drop : voltage },
                { id: "gnd", x: 200, y: 160, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {reversed ? (
              <>{t("Diodo al revés")} → I = <b className="is-warn">0 mA</b></>
            ) : (
              <>
                I = (<b>{fmt(voltage)} V</b> − <b>{fmt(part.drop)} V</b>) ÷ 330 Ω ={" "}
                <b className={conducting ? "is-ok" : "is-warn"}>{fmt(milliamps)} mA</b>
              </>
            )}
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Tipo de diodo")}
          value={type}
          onChange={(value) => update({ type: value })}
          options={TYPES.map((item) => ({ value: item.id, label: t(item.label) }))}
        />
      </div>
      <div className="ap-sim-toggles">
        <button type="button" className="ap-button ap-button-ghost ap-button-small" aria-pressed={reversed} onClick={() => update({ reversed: !reversed })}>
          {reversed ? t("Ponerlo al derecho") : t("Darle la vuelta")}
        </button>
        <span className="ap-sim-note">{t("Necesita {v} V para conducir", { v: fmt(part.drop) })}</span>
      </div>
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider label={t("Voltaje")} display={`${fmt(voltage)} V`} min={0} max={9} step={0.5} value={voltage} onChange={(value) => update({ voltage: value })} />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
    </SimFrame>
  );
}
