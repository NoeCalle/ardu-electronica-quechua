"use client";

import { useState } from "react";
import { fmt, SimFrame, SimProps, Slider, Status, useFlags } from "./sim-kit";
import { useLang } from "../lib/i18n";

const LOW_MAX = 1.5;
const HIGH_MIN = 3;
const WEIGHTS = [8, 4, 2, 1];

type Bits = [boolean, boolean, boolean, boolean];
type State = { voltage: number; bits: Bits };

const readLevel = (voltage: number) => (voltage >= HIGH_MIN ? "1" : voltage <= LOW_MAX ? "0" : "?");
const valueOf = (bits: Bits) => bits.reduce((sum, bit, i) => sum + (bit ? WEIGHTS[i] : 0), 0);

function flagsOf({ voltage, bits }: State) {
  const level = readLevel(voltage);
  return [level === "1" ? "high" : level === "?" ? "undefined" : "low", `n-${valueOf(bits)}`];
}

export default function SignalSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({ voltage: 0, bits: [false, false, false, false] });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { voltage, bits } = state;
  const level = readLevel(voltage);
  const value = valueOf(bits);

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const toggle = (index: number) => update({ bits: bits.map((bit, i) => (i === index ? !bit : bit)) as Bits });

  const x = (volts: number) => 30 + (volts / 5) * 280;
  const sum = bits.map((bit, i) => (bit ? WEIGHTS[i] : null)).filter((item) => item !== null);

  const status =
    level === "1"
      ? { tone: "ok" as const, text: t("Por encima de 3 V, el chip lo lee como un 1 (ALTO), sin importar si son 3,2 V o 5 V.") }
      : level === "0"
        ? { tone: "idle" as const, text: t("Por debajo de 1,5 V, el chip lo lee como un 0 (BAJO).") }
        : { tone: "warn" as const, text: t("Zona indefinida: el chip no puede asegurar si es 0 o 1. Los circuitos digitales la evitan.") };

  return (
    <SimFrame
      title={t("Señal y bits")}
      caption={t("Lógica de 5 V")}
      view={
        <>
          <svg className="ap-sim-svg" viewBox="0 0 340 190" role="img" aria-label={t("Voltaje de {v} voltios leído como {level}", { v: fmt(voltage), level })}>
            <text x="30" y="20" className="ap-sim-tick">
              {t("UN CABLE: ¿0 O 1?")}
            </text>
            <rect x={x(0)} y="30" width={x(LOW_MAX) - x(0)} height="22" fill="#cdd5df" />
            <rect x={x(LOW_MAX)} y="30" width={x(HIGH_MIN) - x(LOW_MAX)} height="22" fill="#fbe6d5" />
            <rect x={x(HIGH_MIN)} y="30" width={x(5) - x(HIGH_MIN)} height="22" fill="var(--ap-teal-soft)" />
            <rect x={x(0)} y="30" width="280" height="22" rx="4" className="ap-symbol ap-symbol-thin" />
            <text x={(x(0) + x(LOW_MAX)) / 2} y="46" className="ap-sim-value" textAnchor="middle">
              0
            </text>
            <text x={(x(LOW_MAX) + x(HIGH_MIN)) / 2} y="46" className="ap-sim-value" textAnchor="middle">
              ?
            </text>
            <text x={(x(HIGH_MIN) + x(5)) / 2} y="46" className="ap-sim-value" textAnchor="middle">
              1
            </text>
            {[0, LOW_MAX, HIGH_MIN, 5].map((mark) => (
              <text key={mark} x={x(mark)} y="68" className="ap-sim-tick" textAnchor="middle">
                {fmt(mark)} V
              </text>
            ))}
            <path d={`M${x(voltage)} 28 l-7 -11 h14 Z`} fill="var(--ap-orange)" stroke="var(--ap-ink)" strokeWidth="1.5" />
            <line x1={x(voltage)} x2={x(voltage)} y1="28" y2="54" stroke="var(--ap-ink)" strokeWidth="2.5" />

            <text x="30" y="96" className="ap-sim-tick">
              {t("CUATRO CABLES: UN NÚMERO")}
            </text>
            {bits.map((bit, i) => (
              <g key={i} transform={`translate(${62 + i * 56} 130)`} onClick={() => toggle(i)} style={{ cursor: "pointer" }}>
                <rect x="-22" y="-24" width="44" height="48" rx="8" fill={bit ? "var(--ap-ink)" : "var(--ap-paper)"} className="ap-symbol" />
                <text y="9" textAnchor="middle" className="ap-sim-bit" fill={bit ? "#5fd3c2" : "var(--ap-muted)"}>
                  {bit ? 1 : 0}
                </text>
                <text y="42" textAnchor="middle" className="ap-sim-tick">
                  {t("vale {n}", { n: WEIGHTS[i] })}
                </text>
              </g>
            ))}
            <text x="296" y="128" className="ap-sim-tick" textAnchor="middle">
              {t("NÚMERO")}
            </text>
            <text x="296" y="156" className="ap-sim-big" textAnchor="middle">
              {value}
            </text>
          </svg>
          <div className="ap-sim-formula">
            {t("{bits} en binario =", { bits: bits.map((bit) => (bit ? 1 : 0)).join("") })} {sum.length ? `${sum.join(" + ")} = ` : ""}
            <b className="is-ok">{value}</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider label={t("Voltaje del cable")} display={`${fmt(voltage)} V → ${level}`} min={0} max={5} step={0.1} value={voltage} onChange={(next) => update({ voltage: next })} />
      </div>
      <Status tone={status.tone}>{status.text}</Status>
      <div className="ap-bit-row" role="group" aria-label={t("Bits")}>
        {bits.map((bit, i) => (
          <button key={i} type="button" className={bit ? "is-active" : ""} aria-pressed={bit} onClick={() => toggle(i)}>
            <b>{bit ? 1 : 0}</b>
            <small>{t("bit del {n}", { n: WEIGHTS[i] })}</small>
          </button>
        ))}
      </div>
      <p className="ap-sim-note">{t("Enciende y apaga los bits. Con 4 bits puedes escribir del 0 al 15.")}</p>
    </SimFrame>
  );
}
