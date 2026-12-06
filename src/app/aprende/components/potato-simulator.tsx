"use client";

import { useState } from "react";
import {
  fmt,
  LedLamp,
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

/** Una papa con un clavo galvanizado (zinc) y un cobre: unos 0,85 V. */
const CELL_VOLTS = 0.85;
/** Resistencia interna de cada papa. Hervida deja pasar la corriente mucho mejor. */
const OHMS_RAW = 3000;
const OHMS_BOILED = 400;
/** Un LED rojo empieza a encender cerca de 1,7 V. */
const LED_VOLTS = 1.7;
const LIT_MA = 0.1;

type Wiring = "serie" | "paralelo";
type Metals = "distintos" | "iguales";
type State = { count: number; wiring: Wiring; boiled: boolean; metals: Metals };

function solve({ count, wiring, boiled, metals }: State) {
  const cell = metals === "distintos" ? CELL_VOLTS : 0;
  const inner = boiled ? OHMS_BOILED : OHMS_RAW;
  const volts = wiring === "serie" ? cell * count : cell;
  const ohms = wiring === "serie" ? inner * count : inner / count;
  const milliamps = Math.max(0, ((volts - LED_VOLTS) / ohms) * 1000);
  return { volts, ohms, milliamps };
}

function flagsOf(state: State) {
  const { milliamps } = solve(state);
  const flags: string[] = [];
  if (!state.boiled && milliamps >= LIT_MA) flags.push("lit-raw");
  if (
    state.wiring === "paralelo" &&
    state.count >= 4 &&
    state.metals === "distintos"
  )
    flags.push("parallel");
  if (state.metals === "iguales" && state.count >= 2) flags.push("same-metal");
  if (state.count === 3 && milliamps >= LIT_MA) flags.push("three-lit");
  return flags;
}

const ZINC = "#8a929c";
const COPPER = "#c9773a";
const TOP = 102;

export default function PotatoSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({
    count: 2,
    wiring: "serie",
    boiled: false,
    metals: "distintos",
  });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { count, wiring, boiled, metals } = state;
  const { volts, ohms, milliamps } = solve(state);
  const lit = milliamps >= LIT_MA;
  const level = milliamps < 0.05 ? 0 : Math.min(1, 0.15 + milliamps * 0.6);
  const series = wiring === "serie";
  const same = metals === "iguales";

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const xs = Array.from(
    { length: count },
    (_, i) => 170 + (i - (count - 1) / 2) * 50,
  );
  const first = xs[0];
  const last = xs[count - 1];
  const zincBus = 74;
  const copperBus = 88;
  const negative = series
    ? `M${first - 9} ${TOP} V57 H156`
    : `M${first - 9} ${zincBus} V57 H156`;
  const positive = series
    ? `M${last + 9} ${TOP} V57 H184`
    : `M${last + 9} ${copperBus} V57 H184`;

  const cellVolts = same ? 0 : CELL_VOLTS;
  const tone = lit ? "ok" : same || !series ? "warn" : "idle";
  const message = same
    ? t(
        "Con dos metales iguales no hay voltaje: ninguno empuja más que el otro. Hacen falta zinc y cobre.",
      )
    : !series
      ? t(
          "En paralelo el voltaje no se suma: sigue en {v} V y el LED rojo pide 1,7 V. Conéctalas en serie.",
          { v: fmt(volts, 2) },
        )
      : volts < LED_VOLTS
        ? t(
            "{v} V no alcanzan. El LED rojo empieza a encender cerca de 1,7 V: agrega más papas.",
            { v: fmt(volts, 2) },
          )
        : milliamps === 0
          ? t(
              "Con {v} V el LED queda justo en el límite: todavía no pasa corriente. Agrega una papa más.",
              { v: fmt(volts, 2) },
            )
          : !lit
            ? t(
                "Pasan apenas {i} mA. El LED brilla tan poco que solo se nota a oscuras. Agrega una papa más.",
                { i: fmt(milliamps, 2) },
              )
            : milliamps < 0.5
              ? t(
                  "¡Enciende! Pasan {i} mA: un brillo débil, que se ve mejor en un cuarto oscuro.",
                  { i: fmt(milliamps, 2) },
                )
              : t(
                  "Pasan {i} mA y el LED se ve claro. La papa hervida deja pasar mucho mejor la corriente.",
                  { i: fmt(milliamps, 2) },
                );

  return (
    <SimFrame
      title={t("Pila de papas")}
      caption={t("Papas, clavos, cobre y un LED rojo")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "{n} papas {conexion}: {v} V, {i} mA por el LED, que está {estado}",
              {
                n: count,
                conexion: series ? t("en serie") : t("en paralelo"),
                v: fmt(volts, 2),
                i: fmt(milliamps, 2),
                estado: lit ? t("encendido") : t("apagado"),
              },
            )}
          >
            {/* Lecturas */}
            <text x="10" y="18" className="ap-sim-tick">
              {t("VOLTAJE")}
            </text>
            <text x="10" y="36" className="ap-sim-current">
              {fmt(volts, 2)} V
            </text>
            <text x="330" y="18" className="ap-sim-tick" textAnchor="end">
              {t("CORRIENTE")}
            </text>
            <text x="330" y="36" className="ap-sim-current" textAnchor="end">
              {fmt(milliamps, 2)} mA
            </text>

            {/* Cables hasta el LED */}
            <path d={negative} className="ap-wire" />
            <path d={positive} className="ap-wire" />
            {milliamps >= 0.05 && (
              <>
                <path d={negative} className="ap-wire-flow" />
                <path d={positive} className="ap-wire-flow" />
              </>
            )}
            <text x="146" y="50" className="ap-sim-sign" textAnchor="middle">
              −
            </text>
            <text x="194" y="50" className="ap-sim-sign" textAnchor="middle">
              +
            </text>
            <LedLamp x={170} y={44} level={level} />

            {/* Uniones entre papas */}
            {series
              ? xs
                  .slice(0, -1)
                  .map((x, i) => (
                    <path
                      key={i}
                      d={`M${x + 9} ${TOP} Q${x + 25} 76 ${x + 41} ${TOP}`}
                      className="ap-wire"
                    />
                  ))
              : count > 1 && (
                  <>
                    <path
                      d={`M${first + 9} ${copperBus} H${last + 9}`}
                      className="ap-wire"
                    />
                    {xs.map((x, i) => (
                      <g key={i}>
                        <path
                          d={`M${x + 9} ${TOP} V${copperBus}`}
                          className="ap-wire"
                        />
                        <circle
                          cx={x + 9}
                          cy={copperBus}
                          r="3"
                          fill="var(--ap-ink)"
                        />
                      </g>
                    ))}
                    {xs.map((x, i) => (
                      <g key={i}>
                        <path
                          d={`M${x - 9} ${TOP - 6} V${zincBus + 6}`}
                          stroke="var(--ap-card)"
                          strokeWidth="8"
                          fill="none"
                        />
                        <path
                          d={`M${x - 9} ${TOP} V${zincBus}`}
                          className="ap-wire"
                        />
                        <circle
                          cx={x - 9}
                          cy={zincBus}
                          r="3"
                          fill="var(--ap-ink)"
                        />
                      </g>
                    ))}
                    <path
                      d={`M${first - 9} ${zincBus} H${last - 9}`}
                      className="ap-wire"
                    />
                  </>
                )}
            {!series && count === 1 && (
              <>
                <path
                  d={`M${first + 9} ${TOP} V${copperBus}`}
                  className="ap-wire"
                />
                <path
                  d={`M${first - 9} ${TOP} V${zincBus}`}
                  className="ap-wire"
                />
              </>
            )}

            {/* Papas con sus dos metales */}
            {xs.map((x, i) => (
              <g key={i}>
                <ellipse
                  cx={x}
                  cy="142"
                  rx="21"
                  ry="16"
                  fill={boiled ? "#efdcab" : "#d6b274"}
                  className="ap-symbol"
                />
                <circle cx={x - 2} cy="150" r="1.4" fill="var(--ap-ink)" />
                <circle cx={x + 12} cy="145" r="1.2" fill="var(--ap-ink)" />
                <path
                  d={`M${x - 9} ${TOP} V146`}
                  stroke={ZINC}
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M${x - 14} ${TOP} H${x - 4}`}
                  stroke={ZINC}
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d={`M${x + 9} ${TOP} V146`}
                  stroke={same ? ZINC : COPPER}
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                {same && (
                  <path
                    d={`M${x + 4} ${TOP} H${x + 14}`}
                    stroke={ZINC}
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                )}
              </g>
            ))}
            <text
              x={first - 16}
              y="118"
              className="ap-sim-tick"
              textAnchor="end"
            >
              Zn
            </text>
            <text x={last + 16} y="118" className="ap-sim-tick">
              {same ? "Zn" : "Cu"}
            </text>
            <text x="170" y="180" className="ap-sim-tick" textAnchor="middle">
              {boiled ? t("PAPAS HERVIDAS") : t("PAPAS CRUDAS")}
            </text>
            <ProbePoints
              points={[
                { id: "neg", x: first - 9, y: 64, v: 0, gnd: true },
                // Con corriente, cada papa pierde un poco de voltaje dentro de sí misma.
                { id: "pos", x: last + 9, y: 64, v: volts - (milliamps / 1000) * ohms },
                ...(series
                  ? xs.slice(0, -1).map((x, i) => ({
                      id: `union-${i}`,
                      x: x + 25,
                      y: 89,
                      v: ((i + 1) * (volts - (milliamps / 1000) * ohms)) / count,
                    }))
                  : []),
              ]}
            />
          </svg>
          <div className="ap-sim-formula">
            {series ? (
              <>
                {count} × {fmt(cellVolts, 2)} V ={" "}
                <b className={lit ? "is-ok" : undefined}>{fmt(volts, 2)} V</b>
              </>
            ) : (
              <>
                {t("En paralelo")}:{" "}
                <b className={lit ? "is-ok" : undefined}>{fmt(volts, 2)} V</b>
              </>
            )}{" "}
            · LED: <b>{fmt(milliamps, 2)} mA</b>
          </div>
        </>
      }
    >
      <div className="ap-sim-controls ap-sim-controls-single">
        <Slider
          label={t("Número de papas")}
          display={String(count)}
          min={1}
          max={6}
          value={count}
          onChange={(value) => update({ count: value })}
        />
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Conexión")}
          value={wiring}
          onChange={(value) => update({ wiring: value })}
          options={[
            { value: "serie", label: t("En serie") },
            { value: "paralelo", label: t("En paralelo") },
          ]}
        />
        <Segment
          label={t("Tipo de papa")}
          value={boiled ? "hervida" : "cruda"}
          onChange={(value) => update({ boiled: value === "hervida" })}
          options={[
            { value: "cruda", label: t("Crudas") },
            { value: "hervida", label: t("Hervidas") },
          ]}
        />
        <Segment
          label={t("Metales")}
          value={metals}
          onChange={(value) => update({ metals: value })}
          options={[
            { value: "distintos", label: t("Zinc y cobre") },
            { value: "iguales", label: t("Dos de zinc") },
          ]}
        />
      </div>
      <Status tone={tone}>{message}</Status>
    </SimFrame>
  );
}
