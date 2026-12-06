"use client";

import { useState } from "react";
import {
  fmt,
  fmtOhms,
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
const GAIN = 200; // ganancia típica de un BC547 o un 2N2222
const CAPACITY = 500; // mAh de una pila alcalina de 9 V
const STEPS = 288; // el día se recorre de 5 en 5 minutos
const NIGHTS_GOAL = 12;

type Place = "ventana" | "cuarto" | "corral";
type Wiring = "arriba" | "abajo";
type LedR = 470 | 1000 | 2200;
type State = {
  place: Place;
  wiring: Wiring;
  pot: number; // 0–100 % de la perilla de 1 MΩ
  ledR: LedR;
  slider: number; // horas desde el mediodía (0–24)
};

const smooth = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;

/** Luz del cielo (0–100): noche hasta las 5, amanece hasta las 7, anochece de 17 a 19. */
const skyAt = (hour: number) => {
  if (hour < 5 || hour >= 19) return 4;
  if (hour < 7) return 4 + 76 * smooth((hour - 5) / 2);
  if (hour < 17) return 80 + 20 * Math.sin((Math.PI * (hour - 7)) / 10);
  return 80 - 76 * smooth((hour - 17) / 2);
};

const bulbOn = (hour: number) => hour >= 18.5 && hour < 21;

/** Luz que llega al LDR según dónde esté la lámpara. */
const lightAt = (place: Place, hour: number) => {
  const sky = skyAt(hour);
  if (place === "ventana") return sky * 0.9;
  if (place === "corral") return sky;
  return Math.max(sky * 0.45, bulbOn(hour) ? 55 : 0);
};

/** El mismo LDR de la lección del divisor: 1 MΩ a oscuras, unos 300 Ω a pleno sol. */
const ldrOf = (light: number) =>
  Number((10 ** (6 - 3.523 * (light / 100))).toPrecision(2));

const r1Of = (pot: number) => 10000 + pot * 10000;

/**
 * El circuito en un momento del día. A la base llega la corriente que trae la
 * resistencia de arriba, menos la que se escapa por la de abajo. El transistor
 * la multiplica, y la resistencia del LED pone el tope.
 */
function circuitOf(state: State, hour: number) {
  const ldr = ldrOf(lightAt(state.place, hour));
  const r1 = r1Of(state.pot);
  const [top, bottom] = state.wiring === "abajo" ? [r1, ldr] : [ldr, r1];
  const divider = (SUPPLY * bottom) / (top + bottom);
  const base = Math.max(0, (SUPPLY - BASE_ON) / top - BASE_ON / bottom);
  const lit = base > 0;
  const led = Math.min(GAIN * base, (SUPPLY - 2 - 0.2) / state.ledR) * 1000;
  const drain =
    led + (lit ? (SUPPLY - BASE_ON) / top : SUPPLY / (top + bottom)) * 1000;
  return { ldr, r1, top, bottom, divider, lit, led, drain };
}

const onAt = (state: State, hour: number) => circuitOf(state, hour).lit;

/** Recorre el día entero: cuándo alumbra, cuántas horas y cuánto gasta. */
function dayOf(state: State) {
  const on: boolean[] = [];
  let hours = 0;
  let mah = 0;
  for (let i = 0; i < STEPS; i++) {
    const now = circuitOf(state, (12 + (i * 24) / STEPS) % 24);
    on.push(now.lit);
    if (now.lit) hours += 24 / STEPS;
    mah += now.drain * (24 / STEPS);
  }
  const afternoon = on.slice(0, STEPS / 4).some(Boolean); // de 12:00 a 18:00
  return {
    on,
    hours,
    nights: CAPACITY / mah,
    noon: onAt(state, 12),
    midnight: onAt(state, 0),
    afternoon,
  };
}

function flagsOf(state: State) {
  const day = dayOf(state);
  const right = state.wiring === "abajo" && !day.noon && day.midnight;
  const flags: string[] = [];
  if (right) flags.push("wired");
  if (right && state.place === "ventana" && !day.afternoon) flags.push("dusk");
  if (right && state.place === "cuarto" && !onAt(state, 20) && onAt(state, 22))
    flags.push("room");
  if (right && state.place === "corral" && day.nights >= NIGHTS_GOAL)
    flags.push("nights");
  return flags;
}

const clockOf = (hour: number) => {
  const minutes = Math.round(hour * 60) % 1440;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
};

const mix = (a: number[], b: number[], k: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(" ")})`;

const NIGHT = [34, 49, 79];
const DAY = [198, 229, 238];

// Línea de tiempo: de 12:00 a 12:00 del día siguiente.
const TX = 20;
const TW = 300;
const TY = 166;
const TH = 40;

const PLACES: { value: Place; label: string }[] = [
  { value: "ventana", label: "Ventana" },
  { value: "cuarto", label: "Cuarto" },
  { value: "corral", label: "Corral" },
];

const LED_OPTIONS: { value: LedR; label: string }[] = [
  { value: 470, label: "470 Ω" },
  { value: 1000, label: "1 kΩ" },
  { value: 2200, label: "2,2 kΩ" },
];

export default function NightlightSimulator({ onFlags }: SimProps) {
  const [state, setState] = useState<State>({
    place: "ventana",
    wiring: "arriba",
    pot: 20,
    ledR: 470,
    slider: 0,
  });
  const report = useFlags(onFlags);
  const { t } = useLang();
  const { place, wiring, pot, ledR, slider } = state;

  const hour = (12 + slider) % 24;
  const sky = skyAt(hour);
  const light = lightAt(place, hour);
  const { r1, ldr, divider, lit, led } = circuitOf(state, hour);
  const day = dayOf(state);
  const nights = Math.floor(day.nights);
  const bulb = place === "cuarto" && bulbOn(hour);
  const glow = Math.min(1, Math.sqrt(led / 14.5));

  const update = (patch: Partial<State>) => {
    const next = { ...state, ...patch };
    setState(next);
    report(flagsOf(next));
  };

  // Umbral de luz: por debajo de él la lámpara enciende (solo con el LDR abajo).
  const threshold =
    ((6 - Math.log10((BASE_ON / (SUPPLY - BASE_ON)) * r1)) / 3.523) * 100;

  const curve = Array.from({ length: STEPS + 1 }, (_, i) => {
    const x = TX + (i / STEPS) * TW;
    const y = TY - (lightAt(place, (12 + (i * 24) / STEPS) % 24) / 100) * TH;
    return `${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" L");

  const bars: { from: number; to: number }[] = [];
  day.on.forEach((isOn, i) => {
    if (!isOn) return;
    const last = bars[bars.length - 1];
    if (last && last.to === i) last.to = i + 1;
    else bars.push({ from: i, to: i + 1 });
  });

  // El sol cruza el cielo de 5:30 a 18:30; el resto del tiempo cruza la luna.
  const sunny = hour >= 5.5 && hour < 18.5;
  const arc = sunny ? (hour - 5.5) / 13 : ((hour + 24 - 18.5) % 24) / 11;
  const orbX = 22 + arc * 178;
  const orbY = 74 - Math.sin(Math.PI * arc) * 54;
  const dark = 1 - (place === "cuarto" ? light : sky) / 100;

  const top = wiring === "abajo" ? "R1" : "LDR";
  const bottom = wiring === "abajo" ? "LDR" : "R1";
  const valueOf = (name: string) => fmtOhms(name === "LDR" ? ldr : r1);

  const allDay = day.noon && day.midnight;
  const tone = wiring === "arriba" || day.noon ? "warn" : lit ? "ok" : "idle";
  const message =
    wiring === "arriba"
      ? allDay
        ? t(
            "Con el LDR arriba, la base siempre tiene más de 0,7 V: la lámpara no se apaga nunca. Cambia el LDR de sitio.",
          )
        : t(
            "Está al revés: enciende de día y se apaga de noche. Cambia el LDR de sitio.",
          )
      : day.noon
        ? t(
            "Aquí la lámpara queda encendida a mediodía y la pila se gasta de día. Gira la perilla hacia más resistencia.",
          )
        : bulb && !lit
          ? t(
              "El foco del cuarto está prendido: el LDR ve luz y la lámpara se apaga sola.",
            )
          : !lit
            ? t(
                "Son las {hora}. Hay luz: el divisor da solo {v} V y la lámpara descansa.",
                { hora: clockOf(hour), v: fmt(divider, 2) },
              )
            : led < 2
              ? t(
                  "Son las {hora}. La lámpara alumbra débil, con {ma} mA: llega muy poca corriente a la base.",
                  { hora: clockOf(hour), ma: fmt(led, 1) },
                )
              : t(
                  "Son las {hora}. Llega poca luz: el divisor da {v} V y el LED alumbra con {ma} mA.",
                  { hora: clockOf(hour), v: fmt(divider, 2), ma: fmt(led, 1) },
                );

  return (
    <SimFrame
      title={t("Luz de noche")}
      caption={t("LDR, transistor y LED con pila de 9 V")}
      view={
        <>
          <svg
            className="ap-sim-svg"
            viewBox="0 0 340 190"
            role="img"
            aria-label={t(
              "Lámpara en {lugar} a las {hora}: {estado}. Alumbra {h} horas al día.",
              {
                lugar: t(PLACES.find((p) => p.value === place)!.label),
                hora: clockOf(hour),
                estado: lit ? t("encendida") : t("apagada"),
                h: fmt(day.hours, 1),
              },
            )}
          >
            <defs>
              <clipPath id="ap-night-scene">
                <rect x="8" y="8" width="206" height="96" rx="10" />
              </clipPath>
            </defs>

            {/* Escena: el lugar donde está la lámpara */}
            <g clipPath="url(#ap-night-scene)">
              <rect
                x="8"
                y="8"
                width="206"
                height="96"
                fill={mix(NIGHT, DAY, sky / 100)}
              />
              <circle
                cx={orbX}
                cy={orbY}
                r={sunny ? 9 : 6}
                fill={sunny ? "#f2a541" : "#f3ead8"}
              />
              <rect x="8" y="88" width="206" height="16" fill="#b59f78" />

              {place === "ventana" && (
                <>
                  <rect x="118" y="22" width="96" height="82" fill="#e3cfa6" />
                  <path d="M112 24 L166 6 L220 24 Z" fill="#b5653f" />
                  <rect
                    x="140"
                    y="38"
                    width="50"
                    height="38"
                    rx="2"
                    fill="#5b4a3c"
                    stroke="#3d3229"
                    strokeWidth="2"
                  />
                  <path
                    d="M165 38 V76 M140 57 H190"
                    stroke="#3d3229"
                    strokeWidth="1.5"
                  />
                  <rect x="134" y="76" width="62" height="5" fill="#8a6a4a" />
                </>
              )}

              {place === "cuarto" && (
                <>
                  <rect x="8" y="8" width="206" height="80" fill="#e3cfa6" />
                  <rect
                    x="22"
                    y="24"
                    width="40"
                    height="34"
                    rx="2"
                    fill={mix(NIGHT, DAY, sky / 100)}
                    stroke="#8a6a4a"
                    strokeWidth="3"
                  />
                  <path
                    d="M42 24 V58 M22 41 H62"
                    stroke="#8a6a4a"
                    strokeWidth="1.5"
                  />
                  <path d="M104 8 V20" stroke="#3d3229" strokeWidth="1.5" />
                  <rect x="134" y="76" width="62" height="5" fill="#8a6a4a" />
                  <path
                    d="M140 81 V100 M190 81 V100"
                    stroke="#8a6a4a"
                    strokeWidth="4"
                  />
                </>
              )}

              {place === "corral" && (
                <>
                  <path d="M8 88 L60 54 L104 88 Z" fill="#8f9c86" />
                  {[62, 84, 106, 128, 150, 172, 194].map((x, i) => (
                    <rect
                      key={x}
                      x={x}
                      y={i % 2 ? 77 : 79}
                      width="20"
                      height={i % 2 ? 13 : 11}
                      rx="4"
                      fill="#9a938a"
                      stroke="#5d574f"
                      strokeWidth="1"
                    />
                  ))}
                  {/* Alpaca */}
                  <g fill="#f3ead8" stroke="#5d574f" strokeWidth="1.2">
                    <path d="M97 80 V90 M103 80 V90 M113 80 V90 M119 80 V90" />
                    <ellipse cx="108" cy="74" rx="14" ry="8" />
                    <path d="M118 72 L121 56 L127 56 L125 74 Z" />
                    <ellipse cx="126" cy="54" rx="5.5" ry="4" />
                    <path d="M123 51 L122 46 L125 50 Z" />
                  </g>
                  <rect x="163" y="60" width="4" height="30" fill="#8a6a4a" />
                </>
              )}

              {/* Oscuridad del momento */}
              <rect
                x="8"
                y="8"
                width="206"
                height="96"
                fill="#0f1930"
                opacity={dark * 0.6}
              />

              {bulb && (
                <circle cx="104" cy="26" r="26" fill="#f2c14e" opacity="0.3" />
              )}
              {place === "cuarto" && (
                <circle
                  cx="104"
                  cy="26"
                  r="6"
                  fill={bulb ? "#f7d774" : "#cfc4ad"}
                  stroke="#3d3229"
                  strokeWidth="1.2"
                />
              )}

              {/* La lámpara */}
              {lit && (
                <>
                  <circle
                    cx="165"
                    cy={place === "corral" ? 54 : 68}
                    r={12 + glow * 18}
                    fill="#f2c14e"
                    opacity={0.18 + glow * 0.2}
                  />
                  <circle
                    cx="165"
                    cy={place === "corral" ? 54 : 68}
                    r={6 + glow * 6}
                    fill="#f7d774"
                    opacity={0.35 + glow * 0.3}
                  />
                </>
              )}
              <g transform={`translate(165 ${place === "corral" ? 60 : 74})`}>
                <path
                  d="M-5 0 V-7 a5 5 0 0 1 10 0 V0 Z"
                  fill={lit ? "#f7d774" : "#efe6d2"}
                  stroke="#3d3229"
                  strokeWidth="1.2"
                />
                <rect
                  x="-7"
                  y="0"
                  width="14"
                  height="3"
                  fill="#3d3229"
                  rx="1"
                />
              </g>
            </g>
            <rect
              x="8"
              y="8"
              width="206"
              height="96"
              rx="10"
              fill="none"
              className="ap-symbol ap-symbol-thin"
            />

            {/* Esquema del divisor: quién va arriba y quién abajo */}
            <text x="250" y="16" className="ap-sim-tick" textAnchor="middle">
              +9 V
            </text>
            <path d="M250 20 V94" className="ap-wire" />
            <path
              d="M242 94 h16 M245 98 h10 M248 102 h4"
              className="ap-symbol ap-symbol-thin"
            />
            {[
              { name: top, y: 24 },
              { name: bottom, y: 66 },
            ].map(({ name, y }) => (
              <g key={y}>
                <rect
                  x="241"
                  y={y}
                  width="18"
                  height="22"
                  rx="2"
                  fill={
                    name === "LDR" ? "var(--ap-orange-soft)" : "var(--ap-card)"
                  }
                  className="ap-symbol"
                />
                <text x="266" y={y + 9} className="ap-sim-tick">
                  {name}
                </text>
                <text
                  x="266"
                  y={y + 22}
                  className="ap-sim-value"
                  style={{ fontSize: 12 }}
                >
                  {valueOf(name)}
                </text>
              </g>
            ))}
            <path
              d="M250 56 H286"
              className="ap-wire"
              style={lit ? { stroke: "var(--ap-teal)" } : undefined}
            />
            <circle cx="250" cy="56" r="3.5" fill="var(--ap-ink)" />
            <text
              x="291"
              y="60"
              className="ap-sim-current"
              style={{
                fontSize: 13,
                fill: lit ? "var(--ap-teal-strong)" : undefined,
              }}
            >
              {fmt(divider, 2)} V
            </text>

            {/* Línea de tiempo del día */}
            <text
              x={TX}
              y="119"
              className="ap-sim-tick"
              style={{ fill: "var(--ap-ink)" }}
            >
              {t("ALUMBRA {h} H AL DÍA", { h: fmt(day.hours, 1) })}
            </text>
            <text
              x={TX + TW}
              y="119"
              className="ap-sim-tick"
              textAnchor="end"
              style={{
                fill:
                  nights >= NIGHTS_GOAL
                    ? "var(--ap-teal-strong)"
                    : "var(--ap-ink)",
              }}
            >
              {nights < 1
                ? t("PILA: MENOS DE 1 NOCHE")
                : nights === 1
                  ? t("PILA: 1 NOCHE")
                  : t("PILA: {n} NOCHES", { n: nights })}
            </text>
            <path
              d={`M${TX} ${TY} L${curve} L${TX + TW} ${TY} Z`}
              fill="#f2c14e"
              fillOpacity="0.4"
              stroke="#d9a02b"
              strokeWidth="1"
            />
            <line
              x1={TX}
              y1={TY}
              x2={TX + TW}
              y2={TY}
              className="ap-symbol ap-symbol-thin"
            />
            {wiring === "abajo" && threshold > 0 && threshold < 100 && (
              <line
                x1={TX}
                x2={TX + TW}
                y1={TY - (threshold / 100) * TH}
                y2={TY - (threshold / 100) * TH}
                stroke="var(--ap-teal-strong)"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
            )}
            {bars.map(({ from, to }) => (
              <rect
                key={from}
                x={TX + (from / STEPS) * TW}
                y={TY + 3}
                width={((to - from) / STEPS) * TW}
                height="5"
                rx="2"
                fill="var(--ap-orange)"
              />
            ))}
            <line
              x1={TX + (slider / 24) * TW}
              x2={TX + (slider / 24) * TW}
              y1={TY - TH - 2}
              y2={TY + 10}
              stroke="var(--ap-ink)"
              strokeWidth="1.5"
            />
            {["12:00", "18:00", "0:00", "6:00", "12:00"].map((label, i) => (
              <text
                key={i}
                x={TX + (i / 4) * TW}
                y="187"
                className="ap-sim-tick"
                textAnchor={i === 0 ? "start" : i === 4 ? "end" : "middle"}
              >
                {label}
              </text>
            ))}
            <ProbePoints
              points={[
                { id: "pos", x: 250, y: 22, v: SUPPLY },
                { id: "mid", x: 278, y: 56, v: divider },
                { id: "gnd", x: 250, y: 90, v: 0, gnd: true },
              ]}
            />
          </svg>
          <Status tone={tone}>{message}</Status>
        </>
      }
    >
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Dónde pones la lámpara")}
          value={place}
          onChange={(value) => update({ place: value })}
          options={PLACES.map((p) => ({ value: p.value, label: t(p.label) }))}
        />
      </div>
      <div className="ap-sim-toggles" style={{ flexWrap: "wrap" }}>
        <Segment
          label={t("Sitio del LDR en el divisor")}
          value={wiring}
          onChange={(value) => update({ wiring: value })}
          options={[
            { value: "arriba", label: t("LDR arriba") },
            { value: "abajo", label: t("LDR abajo") },
          ]}
        />
        <Segment
          label={t("Resistencia del LED")}
          value={ledR}
          onChange={(value) => update({ ledR: value })}
          options={LED_OPTIONS}
        />
      </div>
      <div className="ap-sim-controls">
        <Slider
          label={t("Perilla R1")}
          display={fmtOhms(r1)}
          min={0}
          max={100}
          value={pot}
          onChange={(value) => update({ pot: value })}
        />
        <Slider
          label={t("Hora del día")}
          display={clockOf(hour)}
          min={0}
          max={24}
          step={0.25}
          value={slider}
          onChange={(value) => update({ slider: value })}
        />
      </div>
    </SimFrame>
  );
}
