"use client";

import { useState } from "react";
import { Segment, SimFrame, SimProps, Status, Tone, useFlags } from "./sim-kit";
import { useLang } from "../lib/i18n";

type Mode = "explorar" | "armar";
// Cada grupo es un conjunto de agujeros unidos por dentro con una lámina de metal.
type Group =
  | { kind: "plus" }
  | { kind: "minus" }
  | { kind: "strip"; column: number; half: "up" | "down" };
type LedSpot = "side" | "same" | "reversed" | "bridge";
type WireSpot = "u4" | "l3" | "u7";
type State = { mode: Mode; group: Group | null; led: LedSpot; wire: WireSpot };

const COLUMNS = 10;
const X0 = 96;
const STEP = 23;
const colX = (column: number) => X0 + (column - 1) * STEP;
const PLUS_Y = 18;
const MINUS_Y = 182;
const UP_Y = [42, 54, 66, 78, 90];
const DOWN_Y = [112, 124, 136, 148, 160];

// Dónde quedan las patas del LED (ánodo = pata larga) y de dónde sale el cable de regreso.
const LED_SPOTS: Record<
  LedSpot,
  {
    anode: string;
    cathode: string;
    ax: number;
    ay: number;
    kx: number;
    ky: number;
  }
> = {
  side: {
    anode: "u3",
    cathode: "u4",
    ax: colX(3),
    ay: UP_Y[3],
    kx: colX(4),
    ky: UP_Y[3],
  },
  same: {
    anode: "u3",
    cathode: "u3",
    ax: colX(3),
    ay: UP_Y[2],
    kx: colX(3),
    ky: UP_Y[4],
  },
  reversed: {
    anode: "u4",
    cathode: "u3",
    ax: colX(4),
    ay: UP_Y[3],
    kx: colX(3),
    ky: UP_Y[3],
  },
  bridge: {
    anode: "u3",
    cathode: "l3",
    ax: colX(3),
    ay: UP_Y[4],
    kx: colX(3),
    ky: DOWN_Y[0],
  },
};

const WIRE_SPOTS: Record<WireSpot, { node: string; x: number; y: number }> = {
  u4: { node: "u4", x: colX(4), y: UP_Y[4] },
  l3: { node: "l3", x: colX(3), y: DOWN_Y[2] },
  u7: { node: "u7", x: colX(7), y: UP_Y[4] },
};

type Result = "on" | "same" | "reversed" | "open";

// La resistencia siempre va del riel + a la columna 3 de arriba.
function resultOf({ led, wire }: State): Result {
  const spot = LED_SPOTS[led];
  const back = WIRE_SPOTS[wire].node;
  if (spot.anode === spot.cathode) return "same";
  if (spot.anode === "u3" && spot.cathode === back) return "on";
  if (spot.cathode === "u3" && spot.anode === back) return "reversed";
  return "open";
}

function flagsOf(state: State) {
  const flags: string[] = [];
  if (state.mode === "explorar" && state.group) {
    flags.push(state.group.kind === "strip" ? "strip-touched" : "rail-touched");
  }
  if (state.mode === "armar" && resultOf(state) === "on") {
    flags.push("led-on");
    if (state.led === "bridge") flags.push("bridge-on");
  }
  return flags;
}

const sameGroup = (a: Group | null, b: Group) =>
  !!a &&
  a.kind === b.kind &&
  (a.kind !== "strip" ||
    (b.kind === "strip" && a.column === b.column && a.half === b.half));

export default function ProtoboardSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [state, setState] = useState<State>({
    mode: "explorar",
    group: null,
    led: "same",
    wire: "u7",
  });
  const report = useFlags(onFlags);
  const { mode, group, led, wire } = state;
  const exploring = mode === "explorar";
  const result = resultOf(state);
  const lit = !exploring && result === "on";

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const columns = Array.from({ length: COLUMNS }, (_, i) => i + 1);
  const active = (candidate: Group) => exploring && sameGroup(group, candidate);
  const holeFill = (candidate: Group) =>
    active(candidate) ? "var(--ap-teal)" : "var(--ap-ink)";

  // Zona que se puede tocar: toda la tira de agujeros, no solo un agujero.
  const hit = (
    candidate: Group,
    x: number,
    y: number,
    width: number,
    height: number,
    label: string,
  ) => (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx="5"
      fill={active(candidate) ? "var(--ap-teal-soft)" : "transparent"}
      stroke={active(candidate) ? "var(--ap-teal)" : "none"}
      strokeWidth="1.5"
      role="button"
      tabIndex={exploring ? 0 : -1}
      aria-label={label}
      aria-pressed={active(candidate)}
      style={{ cursor: exploring ? "pointer" : "default", outline: "none" }}
      onClick={() => exploring && update({ group: candidate })}
      onKeyDown={(event) => {
        if (exploring && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          update({ group: candidate });
        }
      }}
    />
  );

  const spot = LED_SPOTS[led];
  const back = WIRE_SPOTS[wire];
  const ledX = (spot.ax + spot.kx) / 2;
  const ledY = (spot.ay + spot.ky) / 2 - (spot.ay === spot.ky ? 9 : 0);
  const ledSide = spot.ay === spot.ky ? 0 : 11;

  let tone: Tone = "idle";
  let message: string;
  if (exploring) {
    if (!group) {
      message = t(
        "Toca cualquier agujero para ver cuáles están unidos con él por dentro.",
      );
    } else if (group.kind === "plus") {
      tone = "ok";
      message = t(
        "Riel +: todos los agujeros de esta línea están unidos. Aquí se conecta el positivo de la pila.",
      );
    } else if (group.kind === "minus") {
      tone = "ok";
      message = t(
        "Riel −: todos los agujeros de esta línea están unidos. Aquí se conecta el negativo de la pila.",
      );
    } else {
      tone = "ok";
      message =
        group.half === "up"
          ? t(
              "Columna {n}, mitad de arriba: estos 5 agujeros están unidos. El canal del medio los separa de los de abajo.",
              { n: group.column },
            )
          : t(
              "Columna {n}, mitad de abajo: estos 5 agujeros están unidos. El canal del medio los separa de los de arriba.",
              { n: group.column },
            );
    }
  } else if (result === "on") {
    tone = "ok";
    message =
      led === "bridge"
        ? t(
            "¡Encendió! El LED cruza el canal: cada pata queda en una tira distinta y el cable cierra el camino.",
          )
        : t(
            "¡Encendió! La corriente va del riel + por la resistencia, pasa por el LED y vuelve por el cable al riel −.",
          );
  } else if (result === "same") {
    tone = "warn";
    message = t(
      "Las dos patas del LED están en la misma tira de 5: el metal las une y la corriente no pasa por el LED.",
    );
  } else if (result === "reversed") {
    tone = "warn";
    message = t(
      "El camino está cerrado, pero el LED está al revés: la pata larga debe ir del lado de la resistencia.",
    );
  } else {
    tone = "warn";
    message = t(
      "El circuito está abierto: el cable de regreso no sale de la tira donde está la pata corta del LED.",
    );
  }

  return (
    <SimFrame
      title={t("Protoboard")}
      caption={
        exploring
          ? t("Qué agujeros están unidos")
          : t("Pila · resistencia · LED")
      }
      view={
        <svg
          className="ap-sim-svg"
          viewBox="0 0 340 200"
          role="img"
          aria-label={t(
            "Protoboard con un riel positivo, un riel negativo y dos bloques de tiras de cinco agujeros separados por un canal",
          )}
        >
          {/* Tablero */}
          <rect
            x="78"
            y="4"
            width="254"
            height="192"
            rx="10"
            fill="var(--ap-card-strong)"
            className="ap-symbol ap-symbol-thin"
          />
          <rect
            x="84"
            y="97"
            width="242"
            height="8"
            rx="3"
            fill="var(--ap-line)"
          />
          <line
            x1="88"
            y1={PLUS_Y - 9}
            x2="322"
            y2={PLUS_Y - 9}
            stroke="var(--ap-red)"
            strokeWidth="1.5"
          />
          <line
            x1="88"
            y1={MINUS_Y + 9}
            x2="322"
            y2={MINUS_Y + 9}
            stroke="#3b6fb5"
            strokeWidth="1.5"
          />
          <text
            x="86"
            y={PLUS_Y + 4}
            className="ap-sim-sign"
            textAnchor="end"
            fontSize="13"
          >
            +
          </text>
          <text
            x="86"
            y={MINUS_Y + 4}
            className="ap-sim-value"
            textAnchor="end"
            fill="#3b6fb5"
            fontSize="13"
          >
            −
          </text>
          {columns.map((column) => (
            <text
              key={column}
              x={colX(column)}
              y="33"
              textAnchor="middle"
              className="ap-sim-tick"
              fontSize="8"
            >
              {column}
            </text>
          ))}

          {/* Zonas tocables */}
          {hit({ kind: "plus" }, 88, PLUS_Y - 7, 234, 14, t("Riel positivo"))}
          {hit({ kind: "minus" }, 88, MINUS_Y - 7, 234, 14, t("Riel negativo"))}
          {columns.map((column) => (
            <g key={column}>
              {hit(
                { kind: "strip", column, half: "up" },
                colX(column) - 9,
                UP_Y[0] - 6,
                18,
                60,
                t("Columna {n}, arriba", { n: column }),
              )}
              {hit(
                { kind: "strip", column, half: "down" },
                colX(column) - 9,
                DOWN_Y[0] - 6,
                18,
                60,
                t("Columna {n}, abajo", { n: column }),
              )}
            </g>
          ))}

          {/* Agujeros */}
          <g pointerEvents="none">
            {columns.map((column) => (
              <g key={column}>
                <circle
                  cx={colX(column)}
                  cy={PLUS_Y}
                  r="3"
                  fill={holeFill({ kind: "plus" })}
                />
                <circle
                  cx={colX(column)}
                  cy={MINUS_Y}
                  r="3"
                  fill={holeFill({ kind: "minus" })}
                />
                {UP_Y.map((y) => (
                  <circle
                    key={y}
                    cx={colX(column)}
                    cy={y}
                    r="3"
                    fill={holeFill({ kind: "strip", column, half: "up" })}
                  />
                ))}
                {DOWN_Y.map((y) => (
                  <circle
                    key={y}
                    cx={colX(column)}
                    cy={y}
                    r="3"
                    fill={holeFill({ kind: "strip", column, half: "down" })}
                  />
                ))}
              </g>
            ))}
          </g>

          {/* Piezas del modo armar */}
          {!exploring && (
            <g pointerEvents="none">
              {/* Pila y sus dos cables a los rieles */}
              <path
                d={`M40 64 V${PLUS_Y} H${colX(1)}`}
                fill="none"
                stroke="var(--ap-red)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d={`M40 136 V${MINUS_Y} H${colX(1)}`}
                fill="none"
                stroke="var(--ap-ink)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <rect
                x="22"
                y="64"
                width="36"
                height="72"
                rx="6"
                fill="var(--ap-ink)"
              />
              <rect
                x="22"
                y="64"
                width="36"
                height="26"
                rx="6"
                fill="var(--ap-orange)"
              />
              <text
                x="40"
                y="82"
                textAnchor="middle"
                className="ap-sim-value"
                fill="#fff"
                fontSize="13"
              >
                +
              </text>
              <text
                x="40"
                y="118"
                textAnchor="middle"
                className="ap-sim-value"
                fill="#fff"
                fontSize="12"
              >
                9 V
              </text>

              {/* Resistencia: del riel + a la columna 3 */}
              <line
                x1={colX(3)}
                y1={PLUS_Y}
                x2={colX(3)}
                y2={UP_Y[1]}
                stroke="#8a8f99"
                strokeWidth="2"
              />
              <rect
                x={colX(3) - 5}
                y={PLUS_Y + 8}
                width="10"
                height="20"
                rx="4"
                fill="#d9b98a"
                stroke="var(--ap-ink)"
                strokeWidth="1.2"
              />
              <path
                d={`M${colX(3) - 5} ${PLUS_Y + 14}h10M${colX(3) - 5} ${PLUS_Y + 18}h10M${colX(3) - 5} ${PLUS_Y + 22}h10`}
                stroke="var(--ap-orange)"
                strokeWidth="1.6"
              />
              <circle cx={colX(3)} cy={PLUS_Y} r="3" fill="#8a8f99" />
              <circle cx={colX(3)} cy={UP_Y[1]} r="3" fill="#8a8f99" />

              {/* Cable de regreso al riel − */}
              <path
                d={`M${back.x} ${back.y} C${back.x + 14} ${back.y + 30} ${back.x + 14} ${MINUS_Y - 30} ${back.x} ${MINUS_Y}`}
                className={lit ? "ap-wire-flow ap-wire-flow-teal" : undefined}
                fill="none"
                stroke="var(--ap-teal-strong)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle
                cx={back.x}
                cy={back.y}
                r="3.4"
                fill="var(--ap-teal-strong)"
              />
              <circle
                cx={back.x}
                cy={MINUS_Y}
                r="3.4"
                fill="var(--ap-teal-strong)"
              />

              {/* LED */}
              <path
                d={`M${spot.ax} ${spot.ay} L${ledX - ledSide} ${ledY} M${spot.kx} ${spot.ky} L${ledX - ledSide} ${ledY}`}
                fill="none"
                stroke="#8a8f99"
                strokeWidth="2"
                strokeLinecap="round"
              />
              {lit && (
                <circle
                  cx={ledX - ledSide}
                  cy={ledY}
                  r="19"
                  fill="var(--ap-red)"
                  opacity="0.28"
                />
              )}
              <circle
                cx={ledX - ledSide}
                cy={ledY}
                r="8.5"
                fill={lit ? "#ff5a4d" : "#e9b3ab"}
                stroke="var(--ap-red)"
                strokeWidth="1.8"
              />
              <circle cx={spot.ax} cy={spot.ay} r="3.2" fill="var(--ap-red)" />
              <circle cx={spot.kx} cy={spot.ky} r="3.2" fill="#8a8f99" />
              <text
                x={
                  spot.ay === spot.ky
                    ? spot.ax + (spot.ax > spot.kx ? 7 : -7)
                    : spot.ax + 9
                }
                y={spot.ay + (spot.ay === spot.ky ? 14 : 4)}
                textAnchor="middle"
                className="ap-sim-sign"
                fontSize="11"
              >
                +
              </text>
            </g>
          )}
        </svg>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Modo")}
          value={mode}
          onChange={(value) => update({ mode: value })}
          options={[
            { value: "explorar", label: t("Explorar") },
            { value: "armar", label: t("Armar") },
          ]}
        />
        <span className="ap-sim-note">
          {exploring ? t("Toca los agujeros") : t("Pata larga del LED = +")}
        </span>
      </div>

      {!exploring && (
        <>
          <div className="ap-sim-toggles">
            <Segment
              label={t("Dónde va el LED")}
              value={led}
              onChange={(value) => update({ led: value })}
              options={[
                { value: "same", label: t("3 y 3") },
                { value: "side", label: t("3 y 4") },
                { value: "reversed", label: t("Al revés") },
                { value: "bridge", label: t("Sobre el canal") },
              ]}
            />
            <span className="ap-sim-note">{t("LED")}</span>
          </div>
          <div className="ap-sim-toggles">
            <Segment
              label={t("De dónde sale el cable al riel negativo")}
              value={wire}
              onChange={(value) => update({ wire: value })}
              options={[
                { value: "u7", label: t("Col. 7") },
                { value: "u4", label: t("Col. 4") },
                { value: "l3", label: t("Col. 3 abajo") },
              ]}
            />
            <span className="ap-sim-note">{t("Cable al −")}</span>
          </div>
        </>
      )}

      <Status tone={tone}>{message}</Status>
    </SimFrame>
  );
}
