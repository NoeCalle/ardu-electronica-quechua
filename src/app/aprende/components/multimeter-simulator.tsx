"use client";

import { useState } from "react";
import {
  Battery,
  LedLamp,
  ResistorSymbol,
  Segment,
  SimFrame,
  SimProps,
  Status,
  Tone,
  fmt,
  useFlags,
} from "./sim-kit";
import { useLang } from "../lib/i18n";

type Mode = "v" | "ohm" | "beep";
type Point = "A" | "B" | "C" | "D" | "E";
type State = {
  mode: Mode;
  red: Point;
  black: Point;
  power: boolean;
  fault: boolean;
};

const POINTS: Point[] = ["A", "B", "C", "D", "E"];
const POSITION: Record<Point, { x: number; y: number }> = {
  A: { x: 40, y: 30 },
  B: { x: 118, y: 30 },
  C: { x: 222, y: 30 },
  D: { x: 300, y: 160 },
  E: { x: 40, y: 160 },
};

const SUPPLY = 9;
const LED_DROP = 2;
const RESISTOR = 330;
const WIRE = 0.2;

// Voltaje de cada punto respecto al negativo de la pila (E).
function voltages({ power, fault }: State): Record<Point, number> {
  if (!power) return { A: 0, B: 0, C: 0, D: 0, E: 0 };
  // Con el cable roto no circula corriente: nada "gasta" voltaje antes del corte.
  if (fault) return { A: SUPPLY, B: SUPPLY, C: SUPPLY, D: SUPPLY, E: 0 };
  return { A: SUPPLY, B: SUPPLY, C: LED_DROP, D: 0, E: 0 };
}

// Resistencia de cada tramo de la cadena A-B-C-D-E, con la pila desconectada.
function ohmsBetween({ red, black, fault }: State): number {
  const segments = [WIRE, RESISTOR, Infinity, fault ? Infinity : WIRE];
  const from = Math.min(POINTS.indexOf(red), POINTS.indexOf(black));
  const to = Math.max(POINTS.indexOf(red), POINTS.indexOf(black));
  let total = 0;
  for (let i = from; i < to; i++) total += segments[i];
  return total;
}

type Reading = {
  text: string;
  unit: string;
  beep: boolean;
  blocked: boolean;
  value: number;
};

function readingOf(state: State): Reading {
  const { mode, red, black, power } = state;
  if (mode === "v") {
    const levels = voltages(state);
    const value = levels[red] - levels[black];
    return {
      text: fmt(value, 1),
      unit: "V",
      beep: false,
      blocked: false,
      value,
    };
  }
  // Resistencia y continuidad se miden siempre sin energía.
  if (power)
    return { text: "- - -", unit: "", beep: false, blocked: true, value: NaN };
  const value = ohmsBetween(state);
  if (mode === "beep")
    return {
      text: value < 50 ? "BIP" : "OL",
      unit: "",
      beep: value < 50,
      blocked: false,
      value,
    };
  return {
    text: Number.isFinite(value) ? fmt(value, 1) : "OL",
    unit: Number.isFinite(value) ? "Ω" : "",
    beep: false,
    blocked: false,
    value,
  };
}

const between = (state: State, a: Point, b: Point) =>
  (state.red === a && state.black === b) ||
  (state.red === b && state.black === a);

function flagsOf(state: State) {
  const flags: string[] = [];
  if (
    state.mode === "v" &&
    state.power &&
    state.red === "A" &&
    state.black === "E"
  )
    flags.push("battery-9v");
  if (
    state.mode === "v" &&
    state.power &&
    !state.fault &&
    between(state, "C", "D") &&
    state.red === "C"
  )
    flags.push("led-drop");
  if (state.mode === "ohm" && !state.power && between(state, "B", "C"))
    flags.push("resistor-ohms");
  if (
    state.fault &&
    !state.power &&
    state.mode !== "v" &&
    between(state, "D", "E")
  )
    flags.push("found-break");
  return flags;
}

export default function MultimeterSimulator({ onFlags }: SimProps) {
  const { t } = useLang();
  const [state, setState] = useState<State>({
    mode: "v",
    red: "B",
    black: "C",
    power: true,
    fault: false,
  });
  const report = useFlags(onFlags);
  const { mode, red, black, power, fault } = state;
  const reading = readingOf(state);
  const lit = power && !fault;
  const found = flagsOf(state).includes("found-break");

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  const modeLabel =
    mode === "v"
      ? t("VOLTAJE")
      : mode === "ohm"
        ? t("RESISTENCIA")
        : t("CONTINUIDAD");

  let tone: Tone = "ok";
  let message: string;
  if (reading.blocked) {
    tone = "danger";
    message = t(
      "Primero desconecta la pila: la resistencia y la continuidad se miden siempre con el circuito apagado.",
    );
  } else if (red === black) {
    tone = "idle";
    message = t(
      "Las dos puntas están en el mismo punto. Pon cada punta a un lado de la pieza que quieres medir.",
    );
  } else if (mode === "v") {
    if (!power) {
      tone = "idle";
      message = t("La pila está desconectada: no hay voltaje que medir.");
    } else if (reading.value < 0) {
      tone = "warn";
      message = t(
        "El signo menos avisa que las puntas están al revés: la roja va hacia el lado positivo.",
      );
    } else if (fault && between(state, "D", "E")) {
      tone = "warn";
      message = t(
        "¡Aquí aparecen los 9 V completos! Cuando un cable está cortado, todo el voltaje queda en el corte.",
      );
    } else if (reading.value === 0) {
      tone = "idle";
      message = fault
        ? t(
            "0 V: no circula corriente, así que aquí no se queda nada de voltaje.",
          )
        : t(
            "0 V: un buen cable casi no gasta voltaje. Entre sus dos extremos no hay diferencia.",
          );
    } else {
      message = t(
        "Entre {a} y {b} hay {v} V. El voltaje siempre se mide entre dos puntos.",
        { a: red, b: black, v: fmt(reading.value, 1) },
      );
    }
  } else if (found) {
    tone = "warn";
    message = t(
      "¡Lo encontraste! Entre D y E no hay paso: ese cable está roto por dentro aunque por fuera se vea bien.",
    );
  } else if (mode === "beep") {
    if (reading.beep) {
      message = t("¡Bip! Entre {a} y {b} hay un camino de metal sin cortes.", {
        a: red,
        b: black,
      });
    } else {
      tone = "idle";
      message = t(
        "Sin sonido: entre {a} y {b} no hay un camino directo de metal. Puede haber una pieza en medio o un corte.",
        { a: red, b: black },
      );
    }
  } else if (Number.isFinite(reading.value)) {
    message = t("Entre {a} y {b} hay {r} Ω.", {
      a: red,
      b: black,
      r: fmt(reading.value, 1),
    });
  } else {
    tone = "idle";
    message = t(
      "OL significa «fuera de rango»: por ahí la corriente del multímetro no logra pasar.",
    );
  }

  const probe = (point: Point, color: string, fromX: number) => {
    const { x, y } = POSITION[point];
    const lift = y < 95 ? 18 : -18;
    return (
      <g>
        <path
          d={`M${fromX} ${y < 95 ? 78 : 122} Q${fromX} ${y + lift * 1.6} ${x} ${y + lift}`}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line
          x1={x}
          y1={y + lift}
          x2={x}
          y2={y + lift * 0.35}
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <SimFrame
      title={t("Multímetro")}
      caption={modeLabel}
      view={
        <svg
          className="ap-sim-svg"
          viewBox="0 0 340 190"
          role="img"
          aria-label={t(
            "Circuito con pila, resistencia y LED, y un multímetro que marca {lectura}",
            { lectura: `${reading.text} ${reading.unit}`.trim() },
          )}
        >
          {/* Lazo del circuito */}
          {power ? (
            <line x1="40" y1="30" x2="40" y2="65" className="ap-wire" />
          ) : (
            <line x1="40" y1="65" x2="24" y2="38" className="ap-wire" />
          )}
          <line x1="40" y1="125" x2="40" y2="160" className="ap-wire" />
          <line
            x1="40"
            y1="30"
            x2="118"
            y2="30"
            className="ap-wire"
            stroke="var(--ap-red)"
          />
          <line x1="118" y1="30" x2="300" y2="30" className="ap-wire" />
          <line x1="300" y1="30" x2="300" y2="160" className="ap-wire" />
          <line x1="300" y1="160" x2="40" y2="160" className="ap-wire" />
          {found && (
            <g>
              <rect
                x="158"
                y="152"
                width="24"
                height="16"
                fill="var(--ap-card)"
              />
              <path
                d="M163 153l14 14M177 153l-14 14"
                stroke="var(--ap-red)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          )}
          {lit && <path d="M40 30 H300 V160 H40" className="ap-wire-flow" />}

          <Battery x={40} y={95} label={power ? "9 V" : ""} />
          <ResistorSymbol x={170} y={30} label="330 Ω" />
          <LedLamp x={300} y={95} level={lit ? 0.8 : 0} />

          {/* Multímetro */}
          <g transform="translate(170 100)">
            <rect
              x="-52"
              y="-30"
              width="104"
              height="60"
              rx="10"
              fill="var(--ap-amber)"
              className="ap-symbol"
            />
            <rect
              x="-42"
              y="-22"
              width="84"
              height="30"
              rx="5"
              fill="#1f2b3d"
            />
            <text x="34" y="-1" textAnchor="end" className="ap-sim-lcd">
              {reading.text}
              {reading.unit ? ` ${reading.unit}` : ""}
            </text>
            <text
              x="0"
              y="22"
              textAnchor="middle"
              className="ap-sim-chip"
              fill="var(--ap-ink)"
            >
              {modeLabel}
            </text>
            {reading.beep && (
              <path
                d="M-40 -34q-8 -8 0 -16M-48 -30q-14 -12 0 -24"
                fill="none"
                stroke="var(--ap-teal-strong)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Puntas */}
          {probe(black, "var(--ap-ink)", 188)}
          {probe(red, "var(--ap-red)", 152)}

          {/* Puntos de medición */}
          {POINTS.map((point) => {
            const { x, y } = POSITION[point];
            return (
              <g key={point}>
                <circle
                  cx={x}
                  cy={y}
                  r="7"
                  fill="var(--ap-card-strong)"
                  className="ap-symbol ap-symbol-thin"
                />
                <text
                  x={x}
                  y={y + 3.5}
                  textAnchor="middle"
                  className="ap-sim-chip"
                  fill="var(--ap-ink)"
                  fontSize="9"
                >
                  {point}
                </text>
              </g>
            );
          })}
        </svg>
      }
    >
      <div className="ap-sim-toggles">
        <Segment
          label={t("Qué mide el multímetro")}
          value={mode}
          onChange={(value) => update({ mode: value })}
          options={[
            { value: "v", label: "V" },
            { value: "ohm", label: "Ω" },
            { value: "beep", label: t("Bip") },
          ]}
        />
        <span className="ap-sim-note">{t("Modo")}</span>
      </div>
      <div className="ap-sim-toggles">
        <Segment
          label={t("Punta roja")}
          value={red}
          onChange={(value) => update({ red: value })}
          options={POINTS.map((point) => ({ value: point, label: point }))}
        />
        <span
          className="ap-sim-note"
          style={{ color: "var(--ap-red)", fontWeight: 600 }}
        >
          {t("Punta roja")}
        </span>
      </div>
      <div className="ap-sim-toggles">
        <Segment
          label={t("Punta negra")}
          value={black}
          onChange={(value) => update({ black: value })}
          options={POINTS.map((point) => ({ value: point, label: point }))}
        />
        <span
          className="ap-sim-note"
          style={{ color: "var(--ap-ink)", fontWeight: 600 }}
        >
          {t("Punta negra")}
        </span>
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Pila")}
          value={power ? "on" : "off"}
          onChange={(value) => update({ power: value === "on" })}
          options={[
            { value: "on", label: t("Pila puesta") },
            { value: "off", label: t("Sin pila") },
          ]}
        />
        <Segment
          label={t("Estado del circuito")}
          value={fault ? "fault" : "ok"}
          onChange={(value) => update({ fault: value === "fault" })}
          options={[
            { value: "ok", label: t("Sano") },
            { value: "fault", label: t("Con falla") },
          ]}
        />
      </div>
      <Status tone={tone}>{message}</Status>
    </SimFrame>
  );
}
