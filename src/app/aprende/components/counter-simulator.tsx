"use client";

import { useEffect, useState } from "react";
import {
  CodeBlock,
  Segment,
  SimFrame,
  SimProps,
  Slider,
  Status,
  Tone,
  useFlags,
  ProbePoints,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

const GATE = 214; // x de la puerta del corral
const HALF = 16; // medio cuerpo de una alpaca
const SPEED = 6; // avance por paso
const TICK_MS = 70;
const START = -22;
const GONE = 362;
const LIT = 800; // lectura con la luz llegando al LDR
const BLOCKED = 150; // lectura con una alpaca delante

type Mode = "level" | "edge";
type Animal = { id: number; x: number; coat: number; glued: boolean };
type World = {
  animals: Animal[];
  nextId: number;
  tick: number;
  count: number; // lo que muestra la pantalla
  real: number; // las que entraron de verdad
  pairs: number; // alpacas que pasaron pegadas a otra
  before: boolean; // ¿estaba oscuro en la vuelta anterior?
};

const EMPTY: World = {
  animals: [],
  nextId: 1,
  tick: 0,
  count: 0,
  real: 0,
  pairs: 0,
  before: false,
};

const COATS = [
  ["#f4ecdc", "#d5c8b0"],
  ["#b98558", "#8f6240"],
  ["#e3cda3", "#c2aa7e"],
  ["#6a4d3b", "#4c3628"],
  ["#cbc6bd", "#a59f95"],
] as const;

const covers = (animal: Animal) => Math.abs(animal.x - GATE) < HALF;
const isBlocked = (world: World) => world.animals.some(covers);
const readingOf = (world: World) =>
  Math.round(
    (isBlocked(world) ? BLOCKED : LIT) + 6 * Math.sin(world.tick * 1.3),
  );

/** Una vuelta del loop: las alpacas avanzan y el programa mira el sensor. */
function step(world: World, mode: Mode, limit: number): World {
  let { real, pairs, count } = world;
  const animals = world.animals.map((animal) => {
    const moved = { ...animal, x: animal.x + SPEED };
    if (!covers(animal) && covers(moved)) {
      real += 1;
      if (animal.glued) pairs += 1;
    }
    return moved;
  });
  const next: World = {
    ...world,
    animals: animals.filter((animal) => animal.x < GONE),
    tick: world.tick + 1,
    real,
    pairs,
  };
  const dark = readingOf(next) < limit;
  if (mode === "level" ? dark : dark && !world.before) count += 1;
  return { ...next, count, before: dark };
}

/** Suma alpacas al final de la fila. `gaps` es la distancia de cada una con la anterior. */
function enqueue(world: World, gaps: number[]): World {
  let x = Math.min(START, ...world.animals.map((animal) => animal.x - 58));
  let nextId = world.nextId;
  const animals = [...world.animals];
  gaps.forEach((gap, i) => {
    if (i > 0) x -= gap;
    animals.push({
      id: nextId,
      x,
      coat: nextId % COATS.length,
      glued: gap < 32 && i > 0,
    });
    nextId += 1;
  });
  return { ...world, animals, nextId };
}

function achievedIn(world: World, mode: Mode) {
  const idle = world.animals.length === 0;
  const flags: string[] = [];
  if (mode === "level" && world.real >= 1 && world.count > world.real)
    flags.push("overcount");
  if (mode === "edge" && idle && world.real >= 5 && world.count === world.real)
    flags.push("exact-five");
  if (mode === "edge" && idle && world.pairs >= 1 && world.count < world.real)
    flags.push("glued");
  if (idle && world.real >= 3 && world.count === 0) flags.push("blind");
  return flags;
}

function Alpaca({ x, coat }: { x: number; coat: number }) {
  const [wool, shade] = COATS[coat];
  const swing = 2.4 * Math.sin(x / 5);
  return (
    <g transform={`translate(${x} 106)`}>
      <g stroke={shade} strokeWidth="3.2" strokeLinecap="round">
        <path d={`M-9 6 L${-9 + swing} 22`} />
        <path d={`M-4 6 L${-4 - swing} 22`} />
        <path d={`M6 6 L${6 - swing} 22`} />
        <path d={`M11 6 L${11 + swing} 22`} />
      </g>
      <circle cx="-16" cy="-4" r="3.4" fill={wool} />
      <path
        d="M10 -4 L14 -24"
        stroke={wool}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <ellipse rx="16" ry="11" fill={wool} />
      <g fill={wool}>
        <circle cx="-11" cy="-7" r="5" />
        <circle cx="-3" cy="-10" r="5.5" />
        <circle cx="6" cy="-9" r="5" />
        <circle cx="-14" cy="3" r="4.5" />
      </g>
      <path d="M12.5 -30 l-0.5 -6 3.5 4.5Z M16 -31 l1 -6 2.5 5Z" fill={shade} />
      <ellipse cx="18" cy="-27" rx="6.5" ry="4.6" fill={wool} />
      <circle cx="14" cy="-30.5" r="3.2" fill={wool} />
      <ellipse cx="22.6" cy="-26" rx="2.4" ry="2.2" fill={shade} />
      <circle cx="19" cy="-28.5" r="1" fill="#2b1d12" />
      {/* Arete de lana de color, como en el señalakuy */}
      <circle cx="12.4" cy="-36" r="1.7" fill="#d6336c" />
    </g>
  );
}

export default function CounterSimulator({ onFlags }: SimProps) {
  const [world, setWorld] = useState<World>(EMPTY);
  const [mode, setMode] = useState<Mode>("level");
  const [limit, setLimit] = useState(400);
  const report = useFlags(onFlags);
  const { t } = useLang();

  const idle = world.animals.length === 0;

  // El loop solo corre mientras hay alpacas caminando.
  useEffect(() => {
    if (idle) return;
    const timer = setTimeout(() => {
      const next = step(world, mode, limit);
      setWorld(next);
      report([], achievedIn(next, mode));
    }, TICK_MS);
    return () => clearTimeout(timer);
  }, [world, mode, limit, idle, report]);

  const blocked = isBlocked(world);
  const reading = readingOf(world);
  const dark = reading < limit;
  const crowded = world.animals.length > 7;
  const send = (gaps: number[]) => setWorld(enqueue(world, gaps));

  let tone: Tone = "idle";
  let message: string;
  if (world.real === 0) {
    message = idle
      ? t(
          "El corral espera. Suelta una alpaca y compara la pantalla con las que entraron de verdad.",
        )
      : t("Ahí vienen. Mira la luz roja de la puerta cuando pasen.");
  } else if (world.count === 0) {
    tone = "danger";
    message = t(
      "Entraron {real} y la pantalla sigue en 0. Con una alpaca delante el sensor marca unos 150: el límite debe ser mayor que eso.",
      { real: world.real },
    );
  } else if (world.count > world.real) {
    tone = "danger";
    message = t(
      "Entraron {real}, pero la pantalla dice {cuenta}. Este programa suma en cada vuelta mientras la luz está tapada.",
      { real: world.real, cuenta: world.count },
    );
  } else if (world.count < world.real) {
    tone = "warn";
    message = t(
      "Entraron {real}, pero la pantalla dice {cuenta}. Dos alpacas pegadas tapan la luz una sola vez: para la barrera son un solo animal.",
      { real: world.real, cuenta: world.count },
    );
  } else {
    tone = "ok";
    message = t(
      "Entraron {real} y la pantalla dice {cuenta}. El programa suma solo cuando la luz pasa de claro a oscuro.",
      { real: world.real, cuenta: world.count },
    );
  }

  const stones = (x0: number, y: number, n: number) =>
    Array.from({ length: n }, (_, i) => (
      <path
        key={`${y}-${i}`}
        d={`M${x0 + i * 17 + ((y / 9) % 2) * 8} ${y} v9`}
        stroke="#5f594f"
        strokeWidth="1"
      />
    ));

  return (
    <SimFrame
      title={t("La puerta del corral")}
      caption={t("LDR en A0 · LED siempre encendido")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Puerta del corral con una barrera de luz. Entraron {real} alpacas y la pantalla cuenta {cuenta}",
              { real: world.real, cuenta: world.count },
            )}
          >
            <defs>
              <clipPath id="ap-counter-scene">
                <rect x="4" y="4" width="332" height="156" rx="10" />
              </clipPath>
            </defs>
            <g clipPath="url(#ap-counter-scene)">
              {/* Atardecer en la puna */}
              <rect x="4" y="4" width="332" height="70" fill="#f3dcb4" />
              <circle cx="170" cy="62" r="13" fill="#f2a541" />
              <path
                d="M4 74 L40 44 L66 60 L104 30 L140 62 L186 46 L226 66 L270 38 L306 58 L336 48 V76 H4Z"
                fill="#a3928a"
              />
              <path d="M104 30 l-10 10 7 -2 4 5 5 -6 6 3Z" fill="#f7f1e6" />
              <path d="M270 38 l-9 8 6 -2 4 4 4 -5 5 2Z" fill="#f7f1e6" />
              <rect x="4" y="74" width="332" height="86" fill="#c4b06c" />
              <path d="M4 104 H336 V150 H4Z" fill="#d6c594" />
              {[
                [20, 96],
                [58, 90],
                [96, 98],
                [140, 92],
                [34, 156],
                [112, 157],
                [170, 155],
              ].map(([x, y]) => (
                <path
                  key={`${x}-${y}`}
                  d={`M${x} ${y} l-3 -8 M${x} ${y} l0 -10 M${x} ${y} l3 -8`}
                  stroke="#8f8a3c"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              ))}
              {/* Pirca del fondo y poste con el LDR */}
              <rect
                x={GATE + 14}
                y="78"
                width="130"
                height="27"
                fill="#8d867c"
              />
              <path
                d={`M${GATE + 14} 87 H336 M${GATE + 14} 96 H336`}
                stroke="#5f594f"
                strokeWidth="1"
              />
              {stones(GATE + 22, 78, 7)}
              {stones(GATE + 22, 87, 7)}
              {stones(GATE + 22, 96, 7)}
              <rect
                x={GATE + 9}
                y="64"
                width="6"
                height="42"
                rx="1.5"
                fill="#6b4a2f"
              />
              <circle
                cx={GATE + 12}
                cy="84"
                r="3.4"
                fill="#ecd3a8"
                stroke="#7a4a2a"
                strokeWidth="1.2"
              />
              {[...world.animals]
                .sort((a, b) => a.x - b.x)
                .map((animal) => (
                  <Alpaca key={animal.id} x={animal.x} coat={animal.coat} />
                ))}
              {/* Rayo de luz: entero si llega al LDR, cortado si hay un animal */}
              <path
                d={
                  blocked
                    ? `M${GATE - 9} 126 L${GATE - 4} 116`
                    : `M${GATE - 9} 126 L${GATE + 12} 84`
                }
                stroke="#ff5a3c"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={blocked ? undefined : "5 3"}
              />
              {blocked && (
                <circle cx={GATE - 4} cy="116" r="3" fill="#ff5a3c" />
              )}
              {/* Poste de adelante con el LED y pirca del frente */}
              <rect
                x={GATE - 12}
                y="106"
                width="6"
                height="44"
                rx="1.5"
                fill="#7a5539"
              />
              <circle
                cx={GATE - 9}
                cy="126"
                r="3.2"
                fill="#ff5a3c"
                stroke="#8a2a1a"
                strokeWidth="1"
              />
              <rect
                x={GATE - 6}
                y="141"
                width="140"
                height="19"
                fill="#7d766c"
              />
              <path
                d={`M${GATE - 6} 150 H336`}
                stroke="#5f594f"
                strokeWidth="1"
              />
              {stones(GATE + 2, 141, 8)}
              {stones(GATE + 2, 150, 8)}
              {/* Pantalla LCD */}
              <rect
                x="12"
                y="11"
                width="112"
                height="40"
                rx="4"
                fill="#1f6b45"
              />
              <rect
                x="16"
                y="15"
                width="104"
                height="32"
                rx="2"
                fill="#c5d86d"
              />
              {[`Alpacas: ${world.count}`, `Luz: ${reading}`].map((line, i) => (
                <text
                  key={i}
                  x="21"
                  y={28 + i * 14}
                  style={{
                    fontFamily: "var(--ap-font-mono), monospace",
                    fontSize: 12,
                    fill: "#24301a",
                    whiteSpace: "pre",
                  }}
                >
                  {line}
                </text>
              ))}
            </g>
            <rect
              x="4"
              y="4"
              width="332"
              height="156"
              rx="10"
              fill="none"
              stroke="var(--ap-line-strong)"
              strokeWidth="1.5"
            />
            <text x="12" y="180" className="ap-sim-tick">
              {t("ENTRARON DE VERDAD")}
            </text>
            <text
              x="328"
              y="181"
              textAnchor="end"
              className="ap-sim-value"
              style={
                world.count !== world.real && idle
                  ? { fill: "var(--ap-red)" }
                  : undefined
              }
            >
              {world.real}
            </text>
            <ProbePoints
              points={[
                // El LDR forma un divisor: con luz da voltaje alto; si una alpaca corta el rayo, baja.
                { id: "ldr", x: GATE + 12, y: 84, v: (reading / 1023) * 5 },
                { id: "laser", x: GATE - 9, y: 126, v: 5 },
                { id: "gnd", x: GATE - 9, y: 146, v: 0, gnd: true },
              ]}
            />
          </svg>
          <div
            className="ap-sim-toggles"
            style={{ flexWrap: "wrap", marginTop: 8 }}
          >
            <button
              type="button"
              className="ap-button ap-button-small"
              disabled={crowded}
              onClick={() => send([0])}
            >
              {t("Una alpaca")}
            </button>
            <button
              type="button"
              className="ap-button ap-button-small"
              disabled={crowded}
              onClick={() => send([0, 26])}
            >
              {t("Dos pegadas")}
            </button>
            <button
              type="button"
              className="ap-button ap-button-small"
              disabled={crowded}
              onClick={() => send([0, 58, 58, 58, 58])}
            >
              {t("Rebaño de 5")}
            </button>
            <button
              type="button"
              className="ap-button ap-button-ghost ap-button-small"
              onClick={() => setWorld(EMPTY)}
            >
              {t("Volver a cero")}
            </button>
          </div>
        </>
      }
    >
      <Segment
        label={t("El programa suma…")}
        value={mode}
        onChange={(value) => {
          setMode(value);
          setWorld(EMPTY);
        }}
        options={[
          { value: "level", label: t("Si está oscuro") },
          { value: "edge", label: t("Solo en el cambio") },
        ]}
      />
      <Slider
        label={t("Límite de oscuro")}
        display={String(limit)}
        value={limit}
        min={100}
        max={700}
        step={50}
        onChange={setLimit}
      />
      <CodeBlock
        label={t("Programa de Arduino")}
        active={dark ? 2 : 0}
        lines={[
          "luz = analogRead(A0);",
          `oscuro = luz < ${limit};`,
          ...(mode === "level"
            ? ["if (oscuro) cuenta++;"]
            : ["if (oscuro && !antes) cuenta++;", "antes = oscuro;"]),
          "lcd.print(cuenta);",
        ]}
      />
      <Status tone={tone}>{message}</Status>
    </SimFrame>
  );
}
