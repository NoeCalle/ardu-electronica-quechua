"use client";

import {
  createContext,
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useLang } from "../lib/i18n";

/**
 * Multímetro y osciloscopio virtuales.
 *
 * Cada simulador dibuja dentro de su SVG un <ProbePoints> con los puntos del
 * circuito donde se pueden apoyar las puntas y el voltaje de cada punto
 * respecto a GND (el negativo de la pila o la tierra del Arduino). El voltaje
 * puede ser un número (cambia cuando cambia el estado del simulador) o una
 * función del tiempo en segundos, para señales rápidas como el PWM o un tono.
 */

export type ProbeValue = number | ((t: number) => number);
export type ProbePoint = {
  id: string;
  x: number;
  y: number;
  v: ProbeValue;
  /** Punto de tierra: ahí va la punta negra al abrir el multímetro. */
  gnd?: boolean;
};

/** Parte de un ciclo (0 a 1), también para tiempos negativos. */
const cycle = (x: number) => x - Math.floor(x);

/** Señal PWM de un pin del Arduino: 5 V una fracción `duty` (0 a 1) de cada ciclo. */
export const pwmWave =
  (duty: number, hz = 490, high = 5) =>
  (t: number) =>
    duty <= 0 ? 0 : duty >= 1 ? high : cycle(t * hz) < duty ? high : 0;

/** Tono de un zumbador: onda cuadrada de 5 V a `hz` hertz (0 = en silencio). */
export const toneWave = (hz: number) => (hz > 0 ? pwmWave(0.5, hz) : 0);

/**
 * Línea de datos de un DHT11 que se lee cada 2 s: el Arduino la baja 18 ms para
 * despertarlo y el sensor responde con 40 bits (humedad, temperatura y
 * verificación). Un bit 0 es un pulso alto corto (26 µs); un 1, uno largo (70 µs).
 */
export const dhtWave = (hum: number, temp: number) => {
  const bytes = [Math.round(hum), 0, Math.max(0, Math.round(temp)), 0];
  bytes.push(bytes.reduce((sum, byte) => sum + byte, 0) & 255);
  const bits = bytes.flatMap((byte) =>
    Array.from({ length: 8 }, (_, i) => (byte >> (7 - i)) & 1),
  );
  return (t: number) => {
    let p = cycle(t / 2) * 2e6; // microsegundos desde la última lectura
    if (p < 18000) return 0;
    p -= 18000;
    if (p < 30) return 5;
    p -= 30;
    if (p < 80) return 0; // respuesta del sensor
    p -= 80;
    if (p < 80) return 5;
    p -= 80;
    for (const bit of bits) {
      if (p < 50) return 0;
      p -= 50;
      const high = bit ? 70 : 26;
      if (p < high) return 5;
      p -= high;
    }
    return 5; // en reposo, la resistencia de pull-up deja la línea en 5 V
  };
};

type Tool = "dmm" | "scope";
type Tip = "red" | "black" | "ch1" | "ch2";
type Tips = Record<Tip, string | null>;
type Sample = { t: number; vals: Record<string, number> };

const TIP_COLOR: Record<Tip, string> = {
  red: "#d1495b",
  black: "#232a36",
  ch1: "#e0a100",
  ch2: "#2a7fb8",
};
const TIP_MARK: Record<Tip, string> = {
  red: "+",
  black: "−",
  ch1: "1",
  ch2: "2",
};

const TIME_DIVS = [0.001, 0.01, 0.1, 1];
const VOLT_DIVS = [0.5, 1, 2, 5];
const GRID_X = 10;
const GRID_Y = 8;
const HISTORY = 12; // segundos de historia que guarda el osciloscopio
const now = () => performance.now() / 1000;

type Ctx = {
  tool: Tool | null;
  tips: Tips;
  active: Tip;
  hasPoints: boolean;
  setTool: (tool: Tool | null) => void;
  setActive: (tip: Tip) => void;
  setTip: (tip: Tip, id: string | null) => void;
  place: (id: string) => void;
  /** Dónde quedó cada punta que no toca ningún punto (coordenadas del esquema). */
  free: Record<Tip, { x: number; y: number } | null>;
  /** Suelta una punta: sobre un punto (id) o en el aire (id null, en la posición dada). */
  drop: (tip: Tip, id: string | null, at: { x: number; y: number }) => void;
  register: (points: ProbePoint[]) => void;
  unregister: () => void;
  valueAt: (id: string, t: number) => number | null;
  isFast: (id: string) => boolean;
  points: () => ProbePoint[];
  /** Recuerda la última imagen disparada; sin disparo nuevo devuelve la anterior (hasta 3 s). */
  holdTrigger: (start: number | null, end: number) => number | null;
  timeDiv: number;
  voltDiv: number;
  setScale: (timeDiv: number, voltDiv: number) => void;
};

const InstrumentContext = createContext<Ctx | null>(null);

export function ProbeProvider({ children }: { children: ReactNode }) {
  const [tool, setToolState] = useState<Tool | null>(null);
  const [tips, setTips] = useState<Tips>({
    red: null,
    black: null,
    ch1: null,
    ch2: null,
  });
  const [active, setActive] = useState<Tip>("red");
  const tipsRef = useRef(tips);
  useEffect(() => {
    tipsRef.current = tips;
  }, [tips]);
  const [hasPoints, setHasPoints] = useState(false);
  const [scale, setScaleState] = useState({ timeDiv: 1, voltDiv: 1 });
  const pointsRef = useRef<ProbePoint[]>([]);
  const history = useRef<Sample[]>([]);
  const lastTrigger = useRef<number | null>(null);
  const holdTrigger = useCallback((start: number | null, end: number) => {
    if (start !== null) lastTrigger.current = start;
    else if (lastTrigger.current !== null && end - lastTrigger.current > 3)
      lastTrigger.current = null;
    return lastTrigger.current;
  }, []);

  const register = useCallback((points: ProbePoint[]) => {
    pointsRef.current = points;
    // Solo se guardan los cambios: entre dos muestras el valor se mantiene.
    const vals: Record<string, number> = {};
    for (const point of points)
      if (typeof point.v === "number") vals[point.id] = point.v;
    const list = history.current;
    const last = list[list.length - 1];
    const same =
      last &&
      Object.keys(vals).length === Object.keys(last.vals).length &&
      Object.keys(vals).every((id) => last.vals[id] === vals[id]);
    if (same) return;
    const t = now();
    list.push({ t, vals });
    while (list.length > 2 && list[1].t < t - HISTORY) list.shift();
    setHasPoints(true);
  }, []);

  const unregister = useCallback(() => {
    pointsRef.current = [];
    setHasPoints(false);
  }, []);

  const valueAt = useCallback((id: string, t: number) => {
    const point = pointsRef.current.find((item) => item.id === id);
    if (!point) return null;
    if (typeof point.v === "function") return point.v(t);
    const list = history.current;
    let lo = 0;
    let hi = list.length - 1;
    // Última muestra tomada antes de t (búsqueda binaria).
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (list[mid].t <= t) lo = mid;
      else hi = mid - 1;
    }
    const value = list[lo]?.vals[id];
    return value ?? point.v;
  }, []);

  const isFast = useCallback(
    (id: string) =>
      typeof pointsRef.current.find((item) => item.id === id)?.v ===
      "function",
    [],
  );

  // Al poner el canal 1 en un punto, se eligen escalas que muestren bien la señal.
  const autoScale = useCallback(
    (id: string | null) => {
      if (!id) return;
      const end = now();
      const fast = isFast(id);
      let max = 0;
      let changes = 0;
      let previous = valueAt(id, end - 0.2) ?? 0;
      for (let i = 1; i <= 2000; i++) {
        const value = valueAt(id, end - 0.2 + (0.2 * i) / 2000) ?? 0;
        max = Math.max(max, Math.abs(value));
        if (fast && Math.abs(value - previous) > 0.1) changes++;
        previous = value;
      }
      for (const point of pointsRef.current)
        if (typeof point.v === "number") max = Math.max(max, Math.abs(point.v));
      const voltDiv = VOLT_DIVS.find((div) => div * (GRID_Y - 2) >= max) ?? 5;
      let timeDiv = 1;
      if (changes >= 2) {
        const period = (0.2 * 2) / changes;
        timeDiv = TIME_DIVS.find((div) => div * GRID_X >= period * 2) ?? 1;
      }
      setScaleState({ timeDiv, voltDiv });
    },
    [isFast, valueAt],
  );

  const setScale = useCallback(
    (timeDiv: number, voltDiv: number) => setScaleState({ timeDiv, voltDiv }),
    [],
  );

  const setTool = useCallback((next: Tool | null) => {
    setToolState(next);
    if (!next) return;
    const points = pointsRef.current;
    const ground = points.find((point) => point.gnd)?.id ?? null;
    const first = points.find((point) => !point.gnd)?.id ?? null;
    const exists = (id: string | null) =>
      id !== null && points.some((point) => point.id === id);
    setTips((current) =>
      next === "dmm"
        ? {
            ...current,
            red: exists(current.red) ? current.red : first,
            black: exists(current.black) ? current.black : ground,
          }
        : {
            ...current,
            ch1: exists(current.ch1) ? current.ch1 : first,
            ch2: exists(current.ch2) ? current.ch2 : null,
          },
    );
    setActive(next === "dmm" ? "red" : "ch1");
    if (next === "scope")
      autoScale(
        tipsRef.current.ch1 ??
          points.find((point) => !point.gnd)?.id ??
          null,
      );
  }, [autoScale]);

  const setTip = useCallback((tip: Tip, id: string | null) => {
    setTips((current) => ({ ...current, [tip]: id }));
  }, []);

  const [free, setFree] = useState<Ctx["free"]>({
    red: null,
    black: null,
    ch1: null,
    ch2: null,
  });

  const drop = useCallback(
    (tip: Tip, id: string | null, at: { x: number; y: number }) => {
      setTips((current) => ({ ...current, [tip]: id }));
      setFree((current) => ({ ...current, [tip]: id ? null : at }));
      setActive(tip);
      if (tip === "ch1" && id) autoScale(id);
    },
    [autoScale],
  );

  const place = useCallback(
    (id: string) => {
      setTips((current) => ({ ...current, [active]: id }));
      setFree((current) => ({ ...current, [active]: null }));
      if (active === "ch1") autoScale(id);
      // Después de la punta roja toca la negra, y al revés.
      if (active === "red") setActive("black");
      else if (active === "black") setActive("red");
    },
    [active, autoScale],
  );

  const value = useMemo<Ctx>(
    () => ({
      tool,
      tips,
      active,
      hasPoints,
      setTool,
      setActive,
      setTip,
      place,
      free,
      drop,
      register,
      unregister,
      valueAt,
      isFast,
      points: () => pointsRef.current,
      ...scale,
      setScale,
      holdTrigger,
    }),
    [
      tool,
      tips,
      active,
      hasPoints,
      setTool,
      setTip,
      place,
      free,
      drop,
      register,
      unregister,
      valueAt,
      isFast,
      scale,
      setScale,
      holdTrigger,
    ],
  );

  return (
    <InstrumentContext.Provider value={value}>
      {children}
    </InstrumentContext.Provider>
  );
}

const SNAP = 22; // distancia (en unidades del esquema) a la que una punta se pega a un punto

type Drag = { tip: Tip; x: number; y: number; moved: boolean };

/**
 * Puntos de medida y puntas del instrumento, dibujados encima del esquema. Va al
 * final del SVG. Las puntas se arrastran como las de verdad: al soltarlas cerca
 * de un cable se pegan a él; si no, quedan en el aire y no miden nada.
 */
export function ProbePoints({ points }: { points: ProbePoint[] }) {
  const ctx = useContext(InstrumentContext);
  const { t } = useLang();
  const layer = useRef<SVGGElement | null>(null);
  const [box, setBox] = useState({ x: 0, y: 0, w: 340, h: 190 });
  const [drag, setDrag] = useState<Drag | null>(null);

  useLayoutEffect(() => {
    ctx?.register(points);
  });
  const unregister = ctx?.unregister;
  useEffect(() => () => unregister?.(), [unregister]);

  // Al aparecer la capa se lee el tamaño del esquema, para guardar las puntas y sus cables.
  const attach = useCallback((element: SVGGElement | null) => {
    layer.current = element;
    const view = element?.ownerSVGElement?.viewBox.baseVal;
    if (view && view.width)
      setBox({ x: view.x, y: view.y, w: view.width, h: view.height });
  }, []);

  if (!ctx?.tool) return null;
  const tipList: Tip[] = ctx.tool === "dmm" ? ["red", "black"] : ["ch1", "ch2"];

  const toSvg = (event: ReactPointerEvent) => {
    const svg = layer.current?.ownerSVGElement;
    const matrix = svg?.getScreenCTM();
    if (!matrix) return null;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix.inverse(),
    );
    return {
      x: Math.min(box.x + box.w, Math.max(box.x, point.x)),
      y: Math.min(box.y + box.h, Math.max(box.y, point.y)),
    };
  };
  const nearest = (x: number, y: number) => {
    let best: ProbePoint | null = null;
    let bestDistance = SNAP;
    for (const point of points) {
      const distance = Math.hypot(point.x - x, point.y - y);
      if (distance < bestDistance) {
        best = point;
        bestDistance = distance;
      }
    }
    return best;
  };

  // Dónde está cada punta: pegada a su punto, en el aire o guardada al pie del esquema.
  const parked = (tip: Tip) => ({
    x: box.x + box.w * (tip === "red" || tip === "ch1" ? 0.42 : 0.58),
    y: box.y + box.h - 42,
  });
  const positionOf = (tip: Tip) => {
    if (drag?.tip === tip) return { x: drag.x, y: drag.y };
    const point = points.find((item) => item.id === ctx.tips[tip]);
    if (point) return { x: point.x, y: point.y };
    return ctx.free[tip] ?? parked(tip);
  };

  const onDown = (tip: Tip) => (event: ReactPointerEvent<SVGGElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = positionOf(tip);
    setDrag({ tip, x: at.x, y: at.y, moved: false });
  };
  const onMove = (event: ReactPointerEvent<SVGGElement>) => {
    if (!drag) return;
    const at = toSvg(event);
    if (!at) return;
    const moved =
      drag.moved || Math.hypot(at.x - drag.x, at.y - drag.y) > 3;
    if (moved) setDrag({ ...drag, x: at.x, y: at.y, moved });
  };
  const onUp = () => {
    if (!drag) return;
    if (drag.moved) {
      const point = nearest(drag.x, drag.y);
      ctx.drop(drag.tip, point?.id ?? null, { x: drag.x, y: drag.y });
    } else ctx.setActive(drag.tip);
    setDrag(null);
  };
  const onKey = (event: KeyboardEvent, id: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      ctx.place(id);
    }
  };
  const target = drag?.moved ? nearest(drag.x, drag.y) : null;

  return (
    <g className="ap-probe-layer" ref={attach}>
      {points.map((point, index) => (
        <g
          key={point.id}
          className={`ap-probe-point${target?.id === point.id ? " is-target" : ""}`}
          role="button"
          tabIndex={0}
          aria-label={t("Punto {n}", { n: index + 1 })}
          transform={`translate(${point.x} ${point.y})`}
          onClick={() => ctx.place(point.id)}
          onKeyDown={(event) => onKey(event, point.id)}
        >
          <circle r="9" fill="transparent" stroke="none" />
          <circle r="4" className="ap-probe-dot" />
        </g>
      ))}
      {tipList.map((tip) => {
        const at = positionOf(tip);
        const anchor = {
          x: box.x + box.w * (tip === "red" || tip === "ch1" ? 0.46 : 0.54),
          y: box.y + box.h,
        };
        const lean = tip === "red" || tip === "ch1" ? -16 : 16;
        const tail = {
          x: at.x + Math.sin((lean * Math.PI) / 180) * -34,
          y: at.y + Math.cos((lean * Math.PI) / 180) * 34,
        };
        return (
          <g key={tip} className="ap-probe-lead">
            <path
              d={`M${tail.x} ${tail.y} C${tail.x} ${tail.y + 30} ${anchor.x} ${anchor.y - 30} ${anchor.x} ${anchor.y}`}
              stroke={TIP_COLOR[tip]}
              className="ap-probe-cable"
            />
            <g
              className={`ap-probe-pen${ctx.active === tip ? " is-active" : ""}${drag?.tip === tip ? " is-dragging" : ""}`}
              transform={`translate(${at.x} ${at.y}) rotate(${lean})`}
              onPointerDown={onDown(tip)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              <rect x="-9" y="-4" width="18" height="42" fill="transparent" />
              <line x1="0" y1="0" x2="0" y2="9" className="ap-probe-needle" />
              <rect
                x="-4.5"
                y="9"
                width="9"
                height="25"
                rx="3"
                fill={TIP_COLOR[tip]}
                stroke="var(--ap-card)"
                strokeWidth="1.2"
              />
              <rect x="-6" y="12" width="12" height="2.5" rx="1" fill={TIP_COLOR[tip]} />
              <text y="27" textAnchor="middle" className="ap-probe-mark">
                {TIP_MARK[tip]}
              </text>
            </g>
          </g>
        );
      })}
    </g>
  );
}

function useTicker(active: boolean) {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let last = 0;
    const loop = (time: number) => {
      if (time - last > 40) {
        last = time;
        setTick((value) => value + 1);
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [active]);
}

const fmtV = (value: number, digits = 2) =>
  value.toLocaleString("es", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

/** Botones para sacar el multímetro o el osciloscopio. Van en la cabecera del simulador. */
export function InstrumentButtons() {
  const ctx = useContext(InstrumentContext);
  const { t } = useLang();
  if (!ctx?.hasPoints) return null;
  const toggle = (tool: Tool) => ctx.setTool(ctx.tool === tool ? null : tool);
  return (
    <span
      className="ap-instrument-buttons"
      role="group"
      aria-label={t("Instrumentos de medida")}
    >
      <button
        type="button"
        className={ctx.tool === "dmm" ? "is-active" : ""}
        aria-pressed={ctx.tool === "dmm"}
        onClick={() => toggle("dmm")}
      >
        <MeterIcon /> {t("Multímetro")}
      </button>
      <button
        type="button"
        className={ctx.tool === "scope" ? "is-active" : ""}
        aria-pressed={ctx.tool === "scope"}
        onClick={() => toggle("scope")}
      >
        <ScopeIcon /> {t("Osciloscopio")}
      </button>
    </span>
  );
}

/** El instrumento abierto: pantalla, puntas y controles. Va debajo del simulador. */
export function InstrumentDock() {
  const ctx = useContext(InstrumentContext);
  useTicker(Boolean(ctx?.tool));
  const tool = ctx?.tool;
  useEffect(() => {
    if (!tool) return;
    // Que el instrumento recién abierto se vea sin tener que buscarlo.
    document
      .querySelector(".ap-instrument")
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [tool]);
  if (!ctx?.tool || !ctx.hasPoints) return null;
  return ctx.tool === "dmm" ? <Multimeter ctx={ctx} /> : <Scope ctx={ctx} />;
}

function TipButton({
  ctx,
  tip,
  label,
  removable,
}: {
  ctx: Ctx;
  tip: Tip;
  label: string;
  removable?: boolean;
}) {
  const { t } = useLang();
  const index = ctx.points().findIndex((point) => point.id === ctx.tips[tip]);
  return (
    <span className="ap-tip-row">
      <button
        type="button"
        className={`ap-tip-button${ctx.active === tip ? " is-active" : ""}`}
        aria-pressed={ctx.active === tip}
        onClick={() => ctx.setActive(tip)}
        style={{ ["--ap-tip" as string]: TIP_COLOR[tip] }}
      >
        <i aria-hidden>{TIP_MARK[tip]}</i>
        <span>{label}</span>
        <small>
          {index >= 0 ? t("Punto {n}", { n: index + 1 }) : t("Sin poner")}
        </small>
      </button>
      {removable && index >= 0 && (
        <button
          type="button"
          className="ap-tip-remove"
          onClick={() => ctx.setTip(tip, null)}
        >
          {t("Quitar")}
        </button>
      )}
    </span>
  );
}

function Multimeter({ ctx }: { ctx: Ctx }) {
  const { t } = useLang();
  const { red, black } = ctx.tips;
  let reading: number | null = null;
  if (red && black) {
    // Como un multímetro real: si la señal cambia muy rápido, muestra el promedio.
    const end = now();
    const fast = ctx.isFast(red) || ctx.isFast(black);
    const steps = fast ? 240 : 1;
    let sum = 0;
    for (let i = 0; i < steps; i++) {
      const at = fast ? end - 0.3 + (0.3 * i) / steps : end;
      sum += (ctx.valueAt(red, at) ?? 0) - (ctx.valueAt(black, at) ?? 0);
    }
    reading = sum / steps;
    if (Math.abs(reading) < 0.005) reading = 0;
  }

  return (
    <section className="ap-instrument ap-dmm" aria-label={t("Multímetro")}>
      <div className="ap-instrument-inner">
      <div className="ap-dmm-body">
        <div className="ap-dmm-screen" role="status" aria-live="off">
          <span className="ap-dmm-digits">
            {reading === null ? "– – –" : fmtV(reading)}
          </span>
          <span className="ap-dmm-unit">V ⎓</span>
        </div>
        <span className="ap-dmm-mode">{t("Voltaje")}</span>
      </div>
      <div className="ap-instrument-side">
        <div className="ap-tip-buttons">
          <TipButton ctx={ctx} tip="red" label={t("Punta roja")} />
          <TipButton ctx={ctx} tip="black" label={t("Punta negra")} />
        </div>
        {reading === null && (
          <p className="ap-instrument-note is-warn">
            {t("Una punta no toca ningún cable: acércala a uno hasta que se pegue.")}
          </p>
        )}
        <p className="ap-instrument-note">
          {t(
            "Arrastra las puntas roja y negra a dos puntos del circuito. El multímetro marca el voltaje entre ellas; si la señal cambia muy rápido, marca el promedio.",
          )}
        </p>
      </div>
      </div>
    </section>
  );
}

const W = 300;
const H = 160;

const fmtTime = (seconds: number) =>
  seconds >= 1
    ? `${fmtV(seconds, 0)} s`
    : `${fmtV(seconds * 1000, 0)} ms`;

function Scope({ ctx }: { ctx: Ctx }) {
  const { t } = useLang();
  const { timeDiv, voltDiv, setScale } = ctx;
  const setTimeDiv = (value: number) => setScale(value, voltDiv);
  const setVoltDiv = (value: number) => setScale(timeDiv, value);
  const [frozen, setFrozen] = useState<number | null>(null);
  const ch1 = ctx.tips.ch1;

  const end = frozen ?? now();
  const span = timeDiv * GRID_X;
  const zeroY = H - H / GRID_Y;
  const toY = (volts: number) =>
    Math.max(-4, Math.min(H + 4, zeroY - (volts / voltDiv) * (H / GRID_Y)));

  // Disparo: si el canal 1 sube y baja, la imagen empieza en una subida y queda quieta.
  let start = end - span;
  if (ch1 && timeDiv < 1) {
    let lo = Infinity;
    let hi = -Infinity;
    // Se busca hacia atrás lo suficiente para no perder pulsos que llegan de vez en cuando.
    const look = Math.max(2 * span, Math.min(0.2, 10 * span));
    const probe = Math.min(4000, Math.round((look / span) * 400));
    const from = end - look;
    const vals: number[] = [];
    for (let i = 0; i <= probe; i++) {
      const value = ctx.valueAt(ch1, from + (look * i) / probe) ?? 0;
      vals.push(value);
      lo = Math.min(lo, value);
      hi = Math.max(hi, value);
    }
    let found = false;
    if (hi - lo > 0.2) {
      const level = (hi + lo) / 2;
      const rises: number[] = [];
      for (let i = 1; i <= probe; i++)
        if (vals[i - 1] < level && vals[i] >= level) {
          const at = from + (look * i) / probe;
          if (at <= end - span) rises.push(at);
        }
      // Primera subida del último grupo de pulsos: así un mensaje se ve desde su inicio.
      let k = rises.length - 1;
      while (k > 0 && rises[k] - rises[k - 1] < span) k--;
      if (k >= 0) {
        start = rises[k];
        found = true;
      }
    }
    // Sin subida reciente, se queda la última imagen disparada un rato (como el
    // modo «normal» de un osciloscopio), para ver señales que llegan de vez en cuando.
    start = ctx.holdTrigger(found ? start : null, end) ?? start;
  }

  const channels = (["ch1", "ch2"] as const)
    .filter((tip) => ctx.tips[tip])
    .map((tip) => {
      const id = ctx.tips[tip]!;
      const n = 300;
      const values: number[] = [];
      const parts: string[] = [];
      let top = -Infinity;
      let bottom = Infinity;
      // En señales rápidas se miran varios instantes por columna de la pantalla,
      // para no perder pulsos cortos (como hace un osciloscopio real).
      const sub = ctx.isFast(id) ? 12 : 1;
      for (let i = 0; i <= n; i++) {
        let lo = Infinity;
        let hi = -Infinity;
        let first = 0;
        for (let k = 0; k < sub; k++) {
          const value =
            ctx.valueAt(id, start + (span * (i + k / sub)) / n) ?? 0;
          if (k === 0) first = value;
          lo = Math.min(lo, value);
          hi = Math.max(hi, value);
        }
        values.push(first);
        top = Math.max(top, hi);
        bottom = Math.min(bottom, lo);
        const x = ((W * i) / n).toFixed(1);
        parts.push(`${i ? "L" : "M"}${x} ${toY(first).toFixed(1)}`);
        if (hi - lo > 0.05)
          parts.push(
            `L${x} ${toY(first === hi ? lo : hi).toFixed(1)} L${x} ${toY(first).toFixed(1)}`,
          );
      }
      const d = parts.join(" ");
      const max = top;
      const min = bottom;
      let frequency: number | null = null;
      if (max - min > 0.2) {
        const level = (max + min) / 2;
        const rises: number[] = [];
        for (let i = 1; i <= n; i++)
          if (values[i - 1] < level && values[i] >= level) rises.push(i);
        if (rises.length >= 2)
          frequency =
            (rises.length - 1) /
            (((rises[rises.length - 1] - rises[0]) / n) * span);
      }
      return { tip, d, max, min, frequency };
    });

  return (
    <section className="ap-instrument ap-scope" aria-label={t("Osciloscopio")}>
      <div className="ap-instrument-inner">
      <div className="ap-scope-body">
        <svg
          className="ap-scope-screen"
          viewBox={`-2 -2 ${W + 4} ${H + 4}`}
          role="img"
          aria-label={t("Pantalla del osciloscopio")}
        >
          <rect x="-2" y="-2" width={W + 4} height={H + 4} rx="6" />
          {Array.from({ length: GRID_X + 1 }, (_, i) => (
            <line
              key={`x${i}`}
              x1={(W * i) / GRID_X}
              x2={(W * i) / GRID_X}
              y1="0"
              y2={H}
              className={i === GRID_X / 2 ? "is-axis" : undefined}
            />
          ))}
          {Array.from({ length: GRID_Y + 1 }, (_, i) => (
            <line
              key={`y${i}`}
              y1={(H * i) / GRID_Y}
              y2={(H * i) / GRID_Y}
              x1="0"
              x2={W}
            />
          ))}
          <line x1="0" x2={W} y1={zeroY} y2={zeroY} className="is-zero" />
          <text x="4" y={zeroY - 4}>
            0 V
          </text>
          {channels.map((channel) => (
            <path
              key={channel.tip}
              d={channel.d}
              stroke={TIP_COLOR[channel.tip]}
              className="ap-scope-trace"
            />
          ))}
          <text x={W - 4} y="12" textAnchor="end">
            {fmtTime(timeDiv)}/div · {fmtV(voltDiv, voltDiv < 1 ? 1 : 0)} V/div
          </text>
        </svg>
        <div className="ap-scope-readings">
          {channels.length === 0 && <span>{t("Pon el canal 1 en un punto del circuito.")}</span>}
          {channels.map((channel) => (
            <span key={channel.tip} style={{ color: TIP_COLOR[channel.tip] }}>
              <b>{channel.tip === "ch1" ? "CH1" : "CH2"}</b> {t("máx.")}{" "}
              {fmtV(channel.max, 1)} V · {t("mín.")} {fmtV(channel.min, 1)} V
              {channel.frequency !== null &&
                ` · ${fmtV(channel.frequency, channel.frequency < 10 ? 1 : 0)} Hz`}
            </span>
          ))}
        </div>
      </div>
      <div className="ap-instrument-side">
        <div className="ap-tip-buttons">
          <TipButton ctx={ctx} tip="ch1" label={t("Canal 1")} />
          <TipButton ctx={ctx} tip="ch2" label={t("Canal 2")} removable />
        </div>
        <div className="ap-scope-controls">
          <ScaleSelect
            label={t("Tiempo por cuadro")}
            value={timeDiv}
            options={TIME_DIVS.map((div) => ({ value: div, label: fmtTime(div) }))}
            onChange={setTimeDiv}
          />
          <ScaleSelect
            label={t("Voltaje por cuadro")}
            value={voltDiv}
            options={VOLT_DIVS.map((div) => ({
              value: div,
              label: `${fmtV(div, div < 1 ? 1 : 0)} V`,
            }))}
            onChange={setVoltDiv}
          />
          <button
            type="button"
            className="ap-button ap-button-ghost ap-button-small"
            aria-pressed={frozen !== null}
            onClick={() => setFrozen(frozen === null ? now() : null)}
          >
            {frozen === null ? t("Pausar") : t("Continuar")}
          </button>
        </div>
        <p className="ap-instrument-note">
          {t(
            "Arrastra la punta de un canal a un punto del circuito. El osciloscopio dibuja cómo cambia el voltaje de ese punto con el tiempo, medido desde GND.",
          )}
        </p>
      </div>
      </div>
    </section>
  );
}

function ScaleSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: number;
  options: { value: number; label: string }[];
  onChange: (value: number) => void;
}) {
  return (
    <label className="ap-scale">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function MeterIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
      <rect
        x="5"
        y="2.5"
        width="14"
        height="19"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect x="8" y="5.5" width="8" height="5" rx="1" fill="currentColor" />
      <circle
        cx="12"
        cy="15.5"
        r="2.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function ScopeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
      <rect
        x="2.5"
        y="4"
        width="19"
        height="16"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M5 14 H8 V9 H12 V14 H15 V9 H19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
