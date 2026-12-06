"use client";

import { ReactNode, useCallback, useEffect, useRef } from "react";
import { useLang } from "../lib/i18n";
import { InstrumentButtons, InstrumentDock, ProbeProvider } from "./instruments";

export { ProbePoints, dhtWave, pwmWave, toneWave } from "./instruments";
export type { ProbePoint } from "./instruments";

export type Tone = "ok" | "warn" | "danger" | "idle";
export type SimProps = { onFlags?: (flags: string[]) => void };

export const fmt = (value: number, digits = 1) =>
  value.toLocaleString("es", { maximumFractionDigits: digits });
export const fmtOhms = (ohms: number) =>
  ohms >= 1e6
    ? `${fmt(ohms / 1e6, 2)} MΩ`
    : ohms >= 1000
      ? `${fmt(ohms / 1000, 2)} kΩ`
      : `${fmt(ohms, 2)} Ω`;

/**
 * Los retos de la lección comprueban "flags". `current` describe el estado de
 * este instante; `achieved` se queda marcado aunque el estado cambie después
 * (para cosas que pasan en el tiempo, como un condensador cargándose).
 */
export function useFlags(onFlags?: (flags: string[]) => void) {
  const kept = useRef(new Set<string>());
  const last = useRef("");
  return useCallback(
    (current: string[], achieved: string[] = []) => {
      achieved.forEach((flag) => kept.current.add(flag));
      const all = [...new Set([...current, ...kept.current])];
      const signature = all.join("|");
      if (signature === last.current) return;
      last.current = signature;
      onFlags?.(all);
    },
    [onFlags],
  );
}

export function SimFrame({
  title,
  caption,
  view,
  children,
}: {
  title?: string;
  caption: string;
  view: ReactNode;
  children: ReactNode;
}) {
  const { t } = useLang();
  const simRef = useRef<HTMLDivElement>(null);

  // En pantallas bajas (laptops de 768 px de alto) el escenario tiene altura fija:
  // si el simulador no cabe, se encoge lo justo para verse entero sin desplazarse.
  useEffect(() => {
    const sim = simRef.current;
    const stage = sim?.parentElement;
    if (!sim || !stage) return;
    let frame = 0;
    const fit = () => {
      sim.style.zoom = "";
      const style = getComputedStyle(stage);
      if (style.overflowY !== "auto") return;
      const room =
        stage.clientHeight -
        parseFloat(style.paddingTop) -
        parseFloat(style.paddingBottom);
      const natural = sim.offsetHeight;
      if (natural > room + 1)
        sim.style.zoom = Math.max(0.8, room / natural).toFixed(3);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(stage);
    if (sim.firstElementChild) observer.observe(sim.lastElementChild!);
    fit();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <ProbeProvider>
      <div className="ap-stage ap-stage-sim">
        <div className="ap-sim" ref={simRef}>
          <div className="ap-sim-head">
            <span className="ap-eyebrow-strong">{title ?? t("Esquema")}</span>
            <span className="ap-eyebrow">{caption}</span>
            <InstrumentButtons />
          </div>
          <div className="ap-sim-body">
            <div className="ap-sim-view">{view}</div>
            <div className="ap-sim-panel">{children}</div>
          </div>
        </div>
        <InstrumentDock />
      </div>
    </ProbeProvider>
  );
}

export function Slider({
  label,
  display,
  value,
  min,
  max,
  step = 1,
  disabled,
  onChange,
}: {
  label: string;
  display: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  disabled?: boolean;
  onChange: (value: number) => void;
}) {
  return (
    <label className="ap-slider">
      <span className="ap-slider-head">
        <span>{label}</span>
        <output>{display}</output>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}

export function Segment<T extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="ap-segment" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={value === option.value ? "is-active" : ""}
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Status({
  tone,
  children,
}: {
  tone: Tone;
  children: ReactNode;
}) {
  return (
    <p className={`ap-sim-status is-${tone}`} role="status">
      {children}
    </p>
  );
}

/** Símbolo de batería centrado en (x, y); ocupa 60 de alto sobre un cable vertical. */
export function Battery({
  x,
  y,
  label,
  labelSide = "right",
}: {
  x: number;
  y: number;
  label: string;
  labelSide?: "left" | "right";
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        x="-26"
        y="-30"
        width="52"
        height="60"
        fill="var(--ap-card)"
        stroke="none"
      />
      <line x1="-22" y1="-10" x2="22" y2="-10" className="ap-symbol" />
      <line
        x1="-12"
        y1="2"
        x2="12"
        y2="2"
        className="ap-symbol ap-symbol-thick"
      />
      <line x1="-22" y1="14" x2="22" y2="14" className="ap-symbol" />
      <line x1="0" y1="-30" x2="0" y2="-10" className="ap-symbol" />
      <line x1="0" y1="14" x2="0" y2="30" className="ap-symbol" />
      <text x="-34" y="-12" className="ap-sim-sign">
        +
      </text>
      <text
        x={labelSide === "right" ? 30 : -30}
        y="7"
        className="ap-sim-value"
        textAnchor={labelSide === "right" ? "start" : "end"}
      >
        {label}
      </text>
    </g>
  );
}

/** Símbolo de resistencia horizontal (zigzag) centrado en (x, y), 60 de ancho. */
export function ResistorSymbol({
  x,
  y,
  label,
  vertical = false,
}: {
  x: number;
  y: number;
  label?: string;
  vertical?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={vertical ? "rotate(90)" : undefined}>
        <rect
          x="-30"
          y="-10"
          width="60"
          height="20"
          fill="var(--ap-card)"
          stroke="none"
        />
        <path
          d="M-30 0h6l4-8 8 16 8-16 8 16 8-16 4 8h6"
          className="ap-symbol"
        />
      </g>
      {label && (
        <text
          x={vertical ? 16 : 0}
          y={vertical ? 5 : -16}
          className="ap-sim-value"
          textAnchor={vertical ? "start" : "middle"}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** LED dibujado como pieza (cúpula + patas) centrado en (x, y). `level` va de 0 a 1. */
export function LedLamp({
  x,
  y,
  level,
  color = "#d1495b",
  label,
}: {
  x: number;
  y: number;
  level: number;
  color?: string;
  label?: string;
}) {
  const on = level > 0.02;
  return (
    <g transform={`translate(${x} ${y})`}>
      {on && (
        <circle
          r={16 + level * 26}
          fill={color}
          opacity={0.12 + level * 0.28}
        />
      )}
      {on && (
        <circle r={10 + level * 12} fill={color} opacity={0.25 + level * 0.3} />
      )}
      <path
        d="M-11 12V-4a11 11 0 0 1 22 0v16Z"
        fill={on ? color : "var(--ap-card)"}
        fillOpacity={on ? 0.45 + level * 0.55 : 1}
        className="ap-symbol"
      />
      <rect
        x="-14"
        y="10"
        width="28"
        height="5"
        rx="1.5"
        fill="var(--ap-card)"
        className="ap-symbol"
      />
      {label && (
        <text x="0" y="34" className="ap-sim-value" textAnchor="middle">
          {label}
        </text>
      )}
    </g>
  );
}

/** Bloque de código con una línea resaltada. Los `{llaves}` del texto no se interpretan. */
export function CodeBlock({
  lines,
  active,
  label,
}: {
  lines: ReactNode[];
  active?: number | null;
  label: string;
}) {
  return (
    <pre className="ap-code" aria-label={label}>
      {lines.map((content, i) => (
        <span
          key={i}
          className={`ap-code-line${active === i ? " is-active" : ""}`}
        >
          <i aria-hidden>{i + 1}</i>
          <code>{content}</code>
        </span>
      ))}
    </pre>
  );
}
