"use client";

import { useState } from "react";
import { LedLamp, Segment, SimFrame, SimProps, Status, useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const GATES = {
  and: { label: "Y", name: "Y (AND)", inputs: 2, fn: (a: boolean, b: boolean) => a && b, rule: "La salida es 1 solo si A y B son 1 a la vez." },
  or: { label: "O", name: "O (OR)", inputs: 2, fn: (a: boolean, b: boolean) => a || b, rule: "La salida es 1 si A, B o las dos son 1." },
  not: { label: "NO", name: "NO (NOT)", inputs: 1, fn: (a: boolean) => !a, rule: "La salida es lo contrario de la entrada." },
  xor: { label: "XOR", name: "O exclusiva (XOR)", inputs: 2, fn: (a: boolean, b: boolean) => a !== b, rule: "La salida es 1 si A y B son distintas." },
} as const;

type GateId = keyof typeof GATES;
type State = { gate: GateId; a: boolean; b: boolean };

const outputOf = ({ gate, a, b }: State) => GATES[gate].fn(a, b);

function flagsOf(state: State) {
  const out = outputOf(state);
  const flags: string[] = [];
  if (state.gate === "and" && out) flags.push("and-on");
  if (state.gate === "or" && out && state.a !== state.b) flags.push("or-single");
  if (state.gate === "not" && out) flags.push("not-on");
  if (state.gate === "xor" && state.a && state.b) flags.push("xor-both");
  return flags;
}

const SHAPES: Record<GateId, React.ReactNode> = {
  and: <path d="M-30 -30 H0 a30 30 0 0 1 0 60 H-30 Z" />,
  or: <path d="M-34 -30 H-6 Q22 -28 36 0 Q22 28 -6 30 H-34 Q-20 0 -34 -30 Z" />,
  xor: (
    <>
      <path d="M-28 -30 H-6 Q22 -28 36 0 Q22 28 -6 30 H-28 Q-14 0 -28 -30 Z" />
      <path d="M-38 -30 Q-24 0 -38 30" fill="none" />
    </>
  ),
  not: (
    <>
      <path d="M-30 -28 L22 0 L-30 28 Z" />
      <circle cx="29" cy="0" r="7" />
    </>
  ),
};

// En quechua se usan los nombres internacionales para no confundir con "y", "o", "no" del castellano.
const QU_LABELS: Record<GateId, string> = { and: "AND", or: "OR", not: "NOT", xor: "XOR" };

const bit = (value: boolean) => (value ? 1 : 0);

export default function GatesSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ gate: "and", a: false, b: false });
  const report = useFlags(onFlags);
  const { t, lang } = useLang();
  const labelOf = (id: GateId) => (lang === "qu" ? QU_LABELS[id] : GATES[id].label);
  const { gate, a, b } = state;
  const info = GATES[gate];
  const single = info.inputs === 1;
  const out = outputOf(state);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const rows = single ? [[false], [true]] : [[false, false], [false, true], [true, false], [true, true]];
  const wire = (on: boolean) => ({ stroke: on ? "var(--ap-teal)" : "var(--ap-ink)", strokeWidth: on ? 4 : 2.5, fill: "none" });

  const inputSwitch = (name: "a" | "b", y: number) => {
    const on = state[name];
    return (
      <g transform={`translate(52 ${y})`} onClick={() => update({ [name]: !on })} style={{ cursor: "pointer" }}>
        <rect x="-26" y="-17" width="52" height="34" rx="8" fill={on ? "var(--ap-ink)" : "var(--ap-paper)"} className="ap-symbol" />
        <text x="-8" y="6" textAnchor="middle" className="ap-sim-value" fill={on ? "var(--ap-paper)" : "var(--ap-ink)"}>
          {name.toUpperCase()}
        </text>
        <text x="11" y="6" textAnchor="middle" className="ap-sim-value" fill={on ? "#5fd3c2" : "var(--ap-muted)"}>
          {bit(on)}
        </text>
      </g>
    );
  };

  return (
    <SimFrame
      title={t("Compuerta")}
      caption={t(info.name)}
      view={
        <>
          <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={t("Compuerta {name} con salida {out}", { name: t(info.name), out: bit(out) })}>
            {single ? (
              <path d="M78 95 H150" {...wire(a)} />
            ) : (
              <>
                <path d="M78 65 H120 V80 H150" {...wire(a)} />
                <path d="M78 125 H120 V110 H150" {...wire(b)} />
              </>
            )}
            <path d="M206 95 H270" {...wire(out)} />
            <g transform="translate(176 95)" fill="var(--ap-card-strong)" className="ap-symbol">
              {SHAPES[gate]}
            </g>
            <text x="176" y="100" textAnchor="middle" className="ap-sim-value">
              {labelOf(gate)}
            </text>
            {single ? inputSwitch("a", 95) : (
              <>
                {inputSwitch("a", 65)}
                {inputSwitch("b", 125)}
              </>
            )}
            <LedLamp x={290} y={92} level={out ? 1 : 0} color="#2a9d8f" label={t("Salida {n}", { n: bit(out) })} />
            <text x="52" y="170" textAnchor="middle" className="ap-sim-tick">
              {t("TOCA PARA CAMBIAR")}
            </text>
            <ProbePoints
              points={[
                ...(single
                  ? [{ id: "a", x: 110, y: 95, v: a ? 5 : 0 }]
                  : [
                      { id: "a", x: 100, y: 65, v: a ? 5 : 0 },
                      { id: "b", x: 100, y: 125, v: b ? 5 : 0 },
                    ]),
                { id: "out", x: 240, y: 95, v: out ? 5 : 0 },
                { id: "gnd", x: 290, y: 108, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {single ? `${labelOf("not")} ${bit(a)}` : `${bit(a)} ${labelOf(gate)} ${bit(b)}`} = <b className="is-ok">{bit(out)}</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Tipo de compuerta")}
          value={gate}
          onChange={(value) => update({ gate: value })}
          options={(Object.keys(GATES) as GateId[]).map((id) => ({ value: id, label: labelOf(id) }))}
        />
      </div>
      <div className="ap-sim-toggles">
        <button type="button" className="ap-button ap-button-ghost ap-button-small" aria-pressed={a} onClick={() => update({ a: !a })}>
          A = {bit(a)}
        </button>
        {!single && (
          <button type="button" className="ap-button ap-button-ghost ap-button-small" aria-pressed={b} onClick={() => update({ b: !b })}>
            B = {bit(b)}
          </button>
        )}
        <span className="ap-sim-note">{t("Entradas")}</span>
      </div>

      <table className="ap-truth">
        <caption>{t("Tabla de verdad")}</caption>
        <thead>
          <tr>
            <th>A</th>
            {!single && <th>B</th>}
            <th>{t("Salida")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const current = row[0] === a && (single || row[1] === b);
            return (
              <tr key={row.join()} className={current ? "is-current" : ""}>
                {row.map((value, i) => (
                  <td key={i}>{bit(value)}</td>
                ))}
                <td>{bit(info.fn(row[0], row[1] ?? false))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Status tone="ok">{t(info.rule)}</Status>
    </SimFrame>
  );
}
