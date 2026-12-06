"use client";

import { useState } from "react";
import {
  fmt,
  Segment,
  SimFrame,
  SimProps,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const FIXED_SEED = 1; // sin randomSeed, el Arduino arranca siempre igual
const KEEP = 4; // tiradas de cada intento que se muestran para comparar
const BULK = 60;
const BUTTON = {
  flex: "1 1 auto",
  justifyContent: "center",
  textAlign: "center",
  padding: "8px 10px",
  fontSize: "0.82rem",
  whiteSpace: "nowrap",
} as const;

type Program = "sin" | "con";
type State = {
  program: Program;
  rng: number;
  a0: number | null; // lo que leyó el pin A0 al arrancar
  face: number | null;
  counts: number[];
  total: number;
  first: number[]; // primeras tiradas desde el último reinicio
  prev: number[] | null; // primeras tiradas del intento anterior
  resets: number;
};

/** Generador de números pseudoaleatorios: misma semilla, misma lista. */
function nextRandom(rng: number): [number, number] {
  const next = (rng + 0x6d2b79f5) | 0;
  let x = Math.imul(next ^ (next >>> 15), 1 | next);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
  return [((x ^ (x >>> 14)) >>> 0) / 4294967296, next];
}

/** random(1, 7): un número del 1 al 6. */
function rollOnce(rng: number): [number, number] {
  const [value, next] = nextRandom(rng);
  return [1 + Math.floor(value * 6), next];
}

function firstThree(rng: number) {
  const rolls: number[] = [];
  let state = rng;
  for (let i = 0; i < 3; i++) {
    const [face, next] = rollOnce(state);
    rolls.push(face);
    state = next;
  }
  return rolls.join();
}

const isFair = (state: State) =>
  state.total >= BULK && Math.min(...state.counts) >= 5;

/** Compara el comienzo de este intento con el del anterior. */
function compare(state: State) {
  if (!state.prev || state.prev.length < 3 || state.first.length < 3)
    return null;
  return state.first.slice(0, 3).join() === state.prev.slice(0, 3).join()
    ? "same"
    : "different";
}

const LEDS = [
  { x: 34, y: 30, pin: 4 },
  { x: 90, y: 86, pin: 4 },
  { x: 90, y: 30, pin: 5 },
  { x: 34, y: 86, pin: 5 },
  { x: 34, y: 58, pin: 6 },
  { x: 90, y: 58, pin: 6 },
  { x: 62, y: 58, pin: 3 },
];

/** Lo mismo que hace el programa con cada pin. */
const pinHigh = (pin: number, n: number | null) =>
  n !== null &&
  (pin === 3 ? n % 2 === 1 : pin === 4 ? n >= 2 : pin === 5 ? n >= 4 : n === 6);

const CODE = (program: Program) => [
  "void setup() {",
  program === "con"
    ? "  randomSeed(analogRead(A0));"
    : "  // randomSeed(analogRead(A0));",
  "}",
  "void loop() {",
  "  if (digitalRead(2) == HIGH) {",
  "    int n = random(1, 7);",
  "    digitalWrite(3, n % 2);",
  "    digitalWrite(4, n >= 2);",
  "    digitalWrite(5, n >= 4);",
  "    digitalWrite(6, n == 6);",
  "    delay(300);",
  "  }",
  "}",
];

const BAR_X = 140;
const BAR_PITCH = 32;
const BAR_BASE = 92;
const BAR_MAX = 62;

export default function DiceSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({
    program: "sin",
    rng: FIXED_SEED,
    a0: null,
    face: null,
    counts: [0, 0, 0, 0, 0, 0],
    total: 0,
    first: [],
    prev: null,
    resets: 0,
  });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { program, a0, face, counts, total, first, prev, resets } = state;

  const throwDice = (times: number) => {
    let rng = state.rng;
    let shown = state.face;
    let six = false;
    const nextCounts = [...state.counts];
    const nextFirst = [...state.first];
    for (let i = 0; i < times; i++) {
      const [value, nextRng] = rollOnce(rng);
      rng = nextRng;
      shown = value;
      nextCounts[value - 1] += 1;
      if (nextFirst.length < KEEP) nextFirst.push(value);
      if (value === 6) six = true;
    }
    const next: State = {
      ...state,
      rng,
      face: shown,
      counts: nextCounts,
      first: nextFirst,
      total: state.total + times,
    };
    setState(next);
    const achieved: string[] = [];
    const result = compare(next);
    if (six) achieved.push("six");
    if (isFair(next)) achieved.push("fair");
    if (result === "same" && next.program === "sin") achieved.push("repeat");
    if (result === "different" && next.program === "con")
      achieved.push("seeded");
    report([], achieved);
  };

  // Reiniciar el Arduino (o subirle otro programa) empieza todo de nuevo.
  const restart = (nextProgram: Program) => {
    const kept = state.first.length >= 3 ? state.first : state.prev;
    let rng = FIXED_SEED;
    let reading: number | null = null;
    if (nextProgram === "con") {
      const avoid = [kept?.slice(0, 3).join(), firstThree(FIXED_SEED)];
      do {
        reading = Math.floor(Math.random() * 1024);
        rng = reading * 7919 + 104729;
      } while (avoid.includes(firstThree(rng)));
    }
    setState({
      program: nextProgram,
      rng,
      a0: reading,
      face: null,
      counts: [0, 0, 0, 0, 0, 0],
      total: 0,
      first: [],
      prev: kept,
      resets: state.resets + 1,
    });
  };

  const result = compare(state);
  const fair = isFair(state);
  let tone: Tone = "idle";
  let message: string;
  if (total === 0) {
    message =
      resets === 0
        ? t(
            "Pulsa «Tirar». El Arduino elige un número del 1 al 6 y enciende los LEDs.",
          )
        : program === "con"
          ? t(
              "Arduino reiniciado. El pin A0 leyó {a}: esa es la nueva semilla.",
              { a: a0 ?? 0 },
            )
          : t(
              "Arduino reiniciado. Sin semilla, random() empieza siempre por el mismo número.",
            );
  } else if (result === "same" && total <= KEEP) {
    tone = "warn";
    message = t(
      "¡Los mismos números que antes! Sin semilla, random() repite siempre la misma lista.",
    );
  } else if (result === "different" && program === "con" && total <= KEEP) {
    tone = "ok";
    message = t(
      "Ahora salen otros números. La semilla cambió el comienzo de la lista.",
    );
  } else if (fair) {
    tone = "ok";
    message = t(
      "Con {k} tiradas las seis barras se parecen. Ningún número es el favorito.",
      { k: total },
    );
  } else if (face === 6) {
    tone = "ok";
    message = t("Tirada {k}: ¡salió un 6!", { k: total });
  } else {
    message = t("Tirada {k}: salió un {n}.", { k: total, n: face ?? 0 });
  }

  const activeLine = total === 0 ? 1 : 5;
  const scale = Math.max(6, Math.max(...counts) * 1.12);
  const barHeight = (count: number) => (count / scale) * BAR_MAX;
  const even = total / 6;
  const list = (rolls: number[] | null) =>
    rolls && rolls.length ? rolls.join(" · ") : "—";

  return (
    <SimFrame
      title={t("Dado electrónico")}
      caption={t("7 LEDs en los pines 3 a 6 · pulsador en el pin 2")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 150"
            role="img"
            aria-label={
              face === null
                ? t("Dado electrónico apagado.")
                : t("Dado electrónico: muestra un {n}. Tiradas: {k}.", {
                    n: face,
                    k: total,
                  })
            }
          >
            {/* El dado: 7 LEDs en una caja */}
            <rect
              x="10"
              y="6"
              width="104"
              height="104"
              rx="16"
              fill="var(--ap-card-strong)"
              className="ap-symbol"
            />
            {LEDS.map(({ x, y, pin }) => {
              const lit = pinHigh(pin, face);
              return (
                <g key={`${x}-${y}`}>
                  {lit && (
                    <circle
                      cx={x}
                      cy={y}
                      r="13"
                      fill="#e5484d"
                      opacity="0.22"
                    />
                  )}
                  <circle
                    cx={x}
                    cy={y}
                    r="8"
                    fill={lit ? "#e5484d" : "var(--ap-paper)"}
                    stroke="var(--ap-ink)"
                    strokeOpacity={lit ? 0.7 : 0.3}
                    strokeWidth="1.5"
                  />
                  {lit && (
                    <circle
                      cx={x - 2.5}
                      cy={y - 2.5}
                      r="2.2"
                      fill="#fff"
                      opacity="0.7"
                    />
                  )}
                </g>
              );
            })}

            {/* Qué pines están en HIGH */}
            <text x="10" y="128" className="ap-sim-tick">
              {t("PINES")}
            </text>
            {[3, 4, 5, 6].map((pin, i) => {
              const high = pinHigh(pin, face);
              return (
                <g key={pin}>
                  <rect
                    x={49 + i * 17}
                    y="116"
                    width="14"
                    height="16"
                    rx="4"
                    fill={high ? "#e5484d" : "var(--ap-card)"}
                    className="ap-symbol ap-symbol-thin"
                  />
                  <text
                    x={56 + i * 17}
                    y="128"
                    textAnchor="middle"
                    className="ap-sim-tick"
                    style={{ fill: high ? "#fff" : undefined }}
                  >
                    {pin}
                  </text>
                </g>
              );
            })}
            <text x="10" y="146" className="ap-sim-tick">
              {t("TIRADAS: {k}", { k: total })}
            </text>

            {/* Cuántas veces salió cada número */}
            <text
              x="230"
              y="14"
              textAnchor="middle"
              className="ap-sim-tick"
              style={{ fill: "var(--ap-ink)" }}
            >
              {t("CUÁNTAS VECES SALIÓ")}
            </text>
            {counts.map((count, i) => (
              <g key={i}>
                <rect
                  x={BAR_X + i * BAR_PITCH}
                  y={BAR_BASE - barHeight(count)}
                  width="20"
                  height={barHeight(count)}
                  rx="3"
                  fill={face === i + 1 ? "var(--ap-orange)" : "var(--ap-teal)"}
                />
                <text
                  x={BAR_X + 10 + i * BAR_PITCH}
                  y={BAR_BASE - barHeight(count) - 4}
                  textAnchor="middle"
                  className="ap-sim-tick"
                >
                  {count}
                </text>
                <text
                  x={BAR_X + 10 + i * BAR_PITCH}
                  y="107"
                  textAnchor="middle"
                  className="ap-sim-value"
                >
                  {i + 1}
                </text>
              </g>
            ))}
            <line
              x1="134"
              x2="326"
              y1={BAR_BASE}
              y2={BAR_BASE}
              className="ap-symbol ap-symbol-thin"
            />
            {total >= 6 && (
              <line
                x1="134"
                x2="326"
                y1={BAR_BASE - barHeight(even)}
                y2={BAR_BASE - barHeight(even)}
                stroke="var(--ap-ink)"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
            )}
            <line
              x1="134"
              x2="152"
              y1="118"
              y2="118"
              stroke="var(--ap-ink)"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <text x="157" y="121" className="ap-sim-tick">
              {t("PAREJO: {n}", { n: total >= 6 ? fmt(even, 1) : "—" })}
            </text>

            {/* El comienzo de este intento y el del anterior */}
            <text x="134" y="134" className="ap-sim-tick">
              {t("ANTES")}:{" "}
              <tspan style={{ fill: "var(--ap-ink)" }}>{list(prev)}</tspan>
            </text>
            <text x="134" y="147" className="ap-sim-tick">
              {t("AHORA")}:{" "}
              <tspan
                style={{
                  fill:
                    result === "same"
                      ? "var(--ap-orange)"
                      : result === "different"
                        ? "var(--ap-teal-strong)"
                        : "var(--ap-ink)",
                }}
              >
                {list(first)}
              </tspan>
            </text>
            <ProbePoints
              points={[
                ...[3, 4, 5, 6].map((pin, i) => ({
                  id: `pin${pin}`,
                  x: 56 + i * 17,
                  y: 113,
                  v: pinHigh(pin, face) ? 5 : 0,
                })),
                { id: "gnd", x: 62, y: 104, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div
            className="ap-sim-toggles"
            style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}
          >
            <button
              type="button"
              className="ap-button ap-button-small"
              style={BUTTON}
              onClick={() => throwDice(1)}
            >
              {t("Tirar")}
            </button>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              style={BUTTON}
              onClick={() => throwDice(BULK)}
            >
              {t("{n} veces", { n: BULK })}
            </button>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              style={BUTTON}
              onClick={() => restart(program)}
            >
              {t("Reiniciar")}
            </button>
          </div>
          <Status tone={tone}>{message}</Status>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Programa")}
          value={program}
          onChange={(value) => value !== program && restart(value)}
          options={[
            { value: "sin", label: t("Sin semilla") },
            { value: "con", label: t("Con semilla") },
          ]}
        />
      </div>
      {/* El programa completo cabe mejor con la letra un poco más chica. */}
      <pre
        className="ap-code"
        aria-label={t("Programa de Arduino")}
        style={{ fontSize: "0.72rem" }}
      >
        {CODE(program).map((line, i) => (
          <span
            key={i}
            className={`ap-code-line${i === activeLine ? " is-active" : ""}`}
          >
            <i aria-hidden>{i + 1}</i>
            <code>{line}</code>
          </span>
        ))}
      </pre>
    </SimFrame>
  );
}
