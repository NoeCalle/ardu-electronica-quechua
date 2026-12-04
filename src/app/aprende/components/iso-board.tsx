"use client";

import { CSSProperties, PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { BOARD, Box, parts as rawParts, traces } from "../lib/board";
import { useLang } from "../lib/i18n";
import {
  CloseIcon,
  CubeIcon,
  CompassIcon,
  MinusIcon,
  PlusIcon,
  PulseIcon,
  RotateLeftIcon,
  RotateRightIcon,
  TagIcon,
} from "./icons";

const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;
const ZOOMS = [1, 1.4, 1.9, 2.6];
const PAD = 10;
const MAX_HEIGHT = 46;
const DOT = 24;
const LABEL_GAP = 16;

type Rotation = 0 | 1 | 2 | 3;
type Point = [number, number];

function rotate(x: number, y: number, k: Rotation): Point {
  const { width: W, depth: D } = BOARD;
  if (k === 1) return [D - y, x];
  if (k === 2) return [W - x, D - y];
  if (k === 3) return [y, W - x];
  return [x, y];
}

function rotateRect(r: { x: number; y: number; w: number; d: number }, k: Rotation) {
  const [ax, ay] = rotate(r.x, r.y, k);
  const [bx, by] = rotate(r.x + r.w, r.y + r.d, k);
  return { x: Math.min(ax, bx), y: Math.min(ay, by), w: Math.abs(bx - ax), d: Math.abs(by - ay) };
}

const project = (x: number, y: number, z: number): Point => [(x - y) * COS, (x + y) * SIN - z];

const poly = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.round(c * (1 - amount));
  return `rgb(${f(n >> 16)}, ${f((n >> 8) & 255)}, ${f(n & 255)})`;
}

type Rect = { x: number; y: number; w: number; h: number };

const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

type Solid = { key: string; partId: string; box: Box; depth: number; z: number };

function IsoSolid({ box, k, base, className }: { box: Box; k: Rotation; base: number; className?: string }) {
  const r = rotateRect(box, k);
  const z0 = base + (box.z ?? 0);
  const z1 = z0 + box.h;
  const x1 = r.x + r.w;
  const y1 = r.y + r.d;
  const top = [project(r.x, r.y, z1), project(x1, r.y, z1), project(x1, y1, z1), project(r.x, y1, z1)];
  const right = [project(x1, r.y, z1), project(x1, y1, z1), project(x1, y1, z0), project(x1, r.y, z0)];
  const front = [project(r.x, y1, z1), project(x1, y1, z1), project(x1, y1, z0), project(r.x, y1, z0)];

  return (
    <g className={className}>
      <polygon points={poly(right)} fill={shade(box.color, 0.18)} />
      <polygon points={poly(front)} fill={shade(box.color, 0.32)} />
      <polygon points={poly(top)} fill={box.color} />
      {box.details?.map((detail, i) => {
        const d = rotateRect(detail, k);
        return (
          <polygon
            key={i}
            className="ap-iso-detail"
            points={poly([
              project(d.x, d.y, z1),
              project(d.x + d.w, d.y, z1),
              project(d.x + d.w, d.y + d.d, z1),
              project(d.x, d.y + d.d, z1),
            ])}
            fill={detail.color}
          />
        );
      })}
    </g>
  );
}

const highestPoint = (boxes: Box[]) => Math.max(...boxes.map((b) => (b.z ?? 0) + b.h));

function Minimap({
  rotation,
  full,
  view,
  zoomed,
  selected,
  onCenter,
}: {
  rotation: Rotation;
  full: { x: number; y: number; w: number; h: number };
  view: { x: number; y: number; w: number; h: number };
  zoomed: boolean;
  selected: string | null;
  onCenter: (x: number, y: number) => void;
}) {
  const { t } = useLang();
  const flat = (r: { x: number; y: number; w: number; d: number }) => {
    const q = rotateRect(r, rotation);
    return poly([project(q.x, q.y, 0), project(q.x + q.w, q.y, 0), project(q.x + q.w, q.y + q.d, 0), project(q.x, q.y + q.d, 0)]);
  };
  // La flecha apunta hacia el borde de los puertos traseros (el "norte" de la placa).
  const [nx, ny] = rotate(0, BOARD.depth / 2, rotation);
  const [cx, cy] = rotate(BOARD.width / 2, BOARD.depth / 2, rotation);
  const [ax, ay] = project(nx, ny, 0);
  const [bx, by] = project(cx, cy, 0);
  const angle = (Math.atan2(ay - by, ax - bx) * 180) / Math.PI + 90;

  return (
    <div className="ap-minimap">
      <svg
        viewBox={`${full.x} ${full.y} ${full.w} ${full.h}`}
        aria-label={t("Minimapa: toca para centrar la vista")}
        role="img"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          onCenter(full.x + ((event.clientX - rect.left) / rect.width) * full.w, full.y + ((event.clientY - rect.top) / rect.height) * full.h);
        }}
      >
        <polygon points={flat({ x: 0, y: 0, w: BOARD.width, d: BOARD.depth })} className="ap-minimap-board" />
        {rawParts.map((part) =>
          part.boxes
            .filter((box) => !box.z)
            .map((box, i) => (
              <polygon key={`${part.id}-${i}`} points={flat(box)} className={`ap-minimap-part${part.id === selected ? " is-selected" : ""}`} />
            )),
        )}
        {zoomed && <rect x={view.x} y={view.y} width={view.w} height={view.h} className="ap-minimap-view" />}
      </svg>
      <svg className="ap-minimap-compass" viewBox="-10 -10 20 20" aria-hidden style={{ transform: `rotate(${angle}deg)` }}>
        <path d="M0 -8 4 4 0 1.5 -4 4Z" />
      </svg>
    </div>
  );
}

export type IsoBoardProps = {
  selected?: string | null;
  onSelectedChange?: (id: string | null) => void;
  defaultEnergy?: boolean;
  focus?: string[];
  onView3D?: (modelId: string) => void;
  className?: string;
};

export default function IsoBoard({
  selected: selectedProp,
  onSelectedChange,
  defaultEnergy = false,
  focus,
  onView3D,
  className,
}: IsoBoardProps) {
  const { t, loc } = useLang();
  const parts = loc(rawParts);
  const [rotation, setRotation] = useState<Rotation>(0);
  const [zoomIndex, setZoomIndex] = useState(0);
  const [pan, setPan] = useState<Point>([0, 0]);
  const [showLabels, setShowLabels] = useState(true);
  const [energy, setEnergy] = useState(defaultEnergy);
  const [innerSelected, setInnerSelected] = useState<string | null>(null);
  const drag = useRef<{ id: number; x: number; y: number; moved: boolean } | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [frameSize, setFrameSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const observer = new ResizeObserver(([entry]) =>
      setFrameSize({ w: entry.contentRect.width, h: entry.contentRect.height }),
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Descarga las otras vistas en segundo plano para que el primer giro no parpadee.
  useEffect(() => {
    const id = window.setTimeout(() => {
      for (let k = 1; k < 4; k += 1) new Image().src = `/aprende/board-${k}.webp`;
    }, 1500);
    return () => window.clearTimeout(id);
  }, []);

  const selected = selectedProp !== undefined ? selectedProp : innerSelected;
  const select = (id: string | null) => {
    setInnerSelected(id);
    onSelectedChange?.(id);
  };

  const zoom = ZOOMS[zoomIndex];
  const base = BOARD.thickness;

  // Al girar, ancho y fondo se intercambian, así que el encuadre depende de la rotación.
  const full = useMemo(() => {
    const odd = rotation % 2 === 1;
    const depth = odd ? BOARD.width : BOARD.depth;
    const span = BOARD.width + BOARD.depth;
    return {
      x: -depth * COS - PAD,
      y: -MAX_HEIGHT - PAD,
      w: span * COS + PAD * 2,
      h: span * SIN + base + MAX_HEIGHT + PAD * 2,
    };
  }, [base, rotation]);

  const view = useMemo(() => {
    const w = full.w / zoom;
    const h = full.h / zoom;
    const cx = full.x + full.w / 2 + pan[0];
    const cy = full.y + full.h / 2 + pan[1];
    return { x: cx - w / 2, y: cy - h / 2, w, h };
  }, [full, zoom, pan]);

  const solids = useMemo(() => {
    const list: Solid[] = [];
    const push = (key: string, box: Box, partId: string) => {
      const r = rotateRect(box, rotation);
      list.push({ key, partId, box, depth: r.x + r.w / 2 + r.y + r.d / 2, z: box.z ?? 0 });
    };
    rawParts.forEach((part) => part.boxes.forEach((box, i) => push(`${part.id}-${i}`, box, part.id)));
    return list.sort((a, b) => a.depth - b.depth || a.z - b.z);
  }, [rotation]);

  const hotspots = parts.map((part) => {
    const [x, y] = rotate(part.hotspot.x, part.hotspot.y, rotation);
    const [px, py] = project(x, y, base + highestPoint(part.boxes) + 2);
    return { part, left: ((px - view.x) / view.w) * 100, top: ((py - view.y) / view.h) * 100 };
  });

  // Coloca cada etiqueta en el primer lado libre (afuera, adentro, arriba, abajo); si no cabe, solo queda el punto.
  const labelFont = frameSize ? Math.min(13.5, Math.max(10, frameSize.w * 0.026)) : 12;
  const labels = new Map<string, Rect>();
  if (frameSize && showLabels) {
    const { w: W, h: H } = frameSize;
    const toPx = (spot: (typeof hotspots)[number]) => [(spot.left / 100) * W, (spot.top / 100) * H] as const;
    const compact = W < 560;
    // En pantallas chicas una etiqueta puede tapar el punto de una pieza secundaria.
    const taken: Rect[] = hotspots
      .filter(({ part }) => !compact || part.primary || part.id === selected)
      .map((spot) => {
        const [x, y] = toPx(spot);
        return { x: x - DOT / 2, y: y - DOT / 2, w: DOT, h: DOT };
      });
    const queue = hotspots
      .filter(({ part }) => !(focus && !focus.includes(part.id)))
      .filter(({ part }) => part.id === selected || part.primary || !compact)
      .sort((a, b) => Number(b.part.id === selected) - Number(a.part.id === selected) || Number(Boolean(b.part.primary)) - Number(Boolean(a.part.primary)));

    for (const spot of queue) {
      const [x, y] = toPx(spot);
      const w = spot.part.label.length * labelFont * 0.7 + 24;
      const h = labelFont * 1.2 + 12;
      const right = { x: x + LABEL_GAP, y: y - h / 2, w, h };
      const left = { x: x - LABEL_GAP - w, y: y - h / 2, w, h };
      const above = { x: x - w / 2, y: y - LABEL_GAP - h, w, h };
      const below = { x: x - w / 2, y: y + LABEL_GAP, w, h };
      const diagonals = [
        { x: x + LABEL_GAP * 0.6, y: y - LABEL_GAP * 0.6 - h, w, h },
        { x: x - LABEL_GAP * 0.6 - w, y: y - LABEL_GAP * 0.6 - h, w, h },
        { x: x + LABEL_GAP * 0.6, y: y + LABEL_GAP * 0.6, w, h },
        { x: x - LABEL_GAP * 0.6 - w, y: y + LABEL_GAP * 0.6, w, h },
      ];
      const candidates = [...(x < W / 2 ? [left, right] : [right, left]), above, below, ...diagonals];
      const fit = candidates.find(
        (rect) =>
          rect.x >= 4 && rect.y >= 4 && rect.x + rect.w <= W - 4 && rect.y + rect.h <= H - 4 && !taken.some((other) => overlaps(rect, other)),
      );
      if (fit) {
        labels.set(spot.part.id, fit);
        taken.push(fit);
      }
    }
  }

  const activePart = parts.find((part) => part.id === selected);

  const clampPan = (next: Point, scale = zoom): Point => {
    const limitX = (full.w - full.w / scale) / 2;
    const limitY = (full.h - full.h / scale) / 2;
    return [Math.max(-limitX, Math.min(limitX, next[0])), Math.max(-limitY, Math.min(limitY, next[1]))];
  };

  const setZoom = (index: number) => {
    const nextIndex = Math.max(0, Math.min(ZOOMS.length - 1, index));
    setZoomIndex(nextIndex);
    setPan((current) => (nextIndex === 0 ? [0, 0] : clampPan(current, ZOOMS[nextIndex])));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (zoomIndex === 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const frame = frameRef.current;
    if (!state || state.id !== event.pointerId || !frame) return;
    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (!state.moved && Math.hypot(dx, dy) < 4) return;
    if (!state.moved) frame.setPointerCapture(event.pointerId);
    state.moved = true;
    const scale = view.w / frame.clientWidth;
    setPan((current) => clampPan([current[0] - dx * scale, current[1] - dy * scale]));
    state.x = event.clientX;
    state.y = event.clientY;
  };

  const onPointerUp = () => {
    drag.current = null;
  };

  const traceClass = (from: string, to: string) =>
    selected && (selected === from || selected === to) ? "ap-flow is-active" : "ap-flow";

  return (
    <div className={`ap-stage ap-stage-board ${className ?? ""}`}>
      <div
        ref={frameRef}
        className={`ap-board-frame${zoomIndex > 0 ? " is-pannable" : ""}`}
        style={{ aspectRatio: `${full.w} / ${full.h}`, "--ap-aspect": full.w / full.h } as CSSProperties}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <svg
          className="ap-board-svg"
          viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
          role="img"
          aria-label={t("Placa madre en vista isométrica")}
          onClick={(event) => {
            if (event.target === event.currentTarget) select(null);
          }}
        >
          {/* Render de Blender (tools/blender/render_board.py) con la misma proyección que este visor. */}
          <image href={`/aprende/board-${rotation}.webp`} x={full.x} y={full.y} width={full.w} height={full.h} />

          {traces.map((trace) => {
            const points = trace.points.map(([x, y]) => {
              const [rx, ry] = rotate(x, y, rotation);
              return project(rx, ry, base);
            });
            return energy ? <polyline key={trace.id} points={poly(points)} className={traceClass(trace.from, trace.to)} /> : null;
          })}

          {/* Zonas invisibles para tocar cada pieza; solo se dibujan al seleccionarla. */}
          {solids.map((solid) => (
            <g
              key={solid.key}
              className={`ap-solid${solid.partId === selected ? " is-selected" : ""}`}
              onClick={() => select(solid.partId === selected ? null : solid.partId)}
            >
              <IsoSolid box={solid.box} k={rotation} base={base} />
            </g>
          ))}
        </svg>

        <div className="ap-hotspots">
          {hotspots.map(({ part, left, top }) => {
            const dimmed = focus && !focus.includes(part.id);
            const isSelected = part.id === selected;
            const toggle = () => select(isSelected ? null : part.id);
            const label = labels.get(part.id);
            return (
              <div key={part.id}>
                <button
                  type="button"
                  className={`ap-hotspot${isSelected ? " is-selected" : ""}${dimmed ? " is-dimmed" : ""}`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  onClick={toggle}
                  aria-pressed={isSelected}
                  aria-label={part.name}
                >
                  <span className="ap-hotspot-dot" />
                </button>
                {label && (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden
                    className={`ap-hotspot-label${isSelected ? " is-selected" : ""}`}
                    style={{ left: label.x, top: label.y, height: label.h, fontSize: labelFont }}
                    onClick={toggle}
                  >
                    {part.label}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <Minimap
        rotation={rotation}
        full={full}
        view={view}
        zoomed={zoomIndex > 0}
        selected={selected}
        onCenter={(x, y) => {
          if (zoomIndex === 0) setZoom(1);
          setPan(clampPan([x - (full.x + full.w / 2), y - (full.y + full.h / 2)], zoomIndex === 0 ? ZOOMS[1] : zoom));
        }}
      />

      <div className="ap-toolbar" role="toolbar" aria-label={t("Controles de la placa")}>
        <button type="button" className="ap-tool" onClick={() => setRotation(((rotation + 3) % 4) as Rotation)} aria-label={t("Girar a la izquierda")}>
          <RotateLeftIcon />
        </button>
        <button type="button" className="ap-tool" onClick={() => setRotation(((rotation + 1) % 4) as Rotation)} aria-label={t("Girar a la derecha")}>
          <RotateRightIcon />
        </button>
        <span className="ap-tool-sep" />
        <button type="button" className="ap-tool" onClick={() => setZoom(zoomIndex - 1)} disabled={zoomIndex === 0} aria-label={t("Alejar")}>
          <MinusIcon />
        </button>
        <button type="button" className="ap-tool" onClick={() => setZoom(zoomIndex + 1)} disabled={zoomIndex === ZOOMS.length - 1} aria-label={t("Acercar")}>
          <PlusIcon />
        </button>
        <span className="ap-tool-sep" />
        <button
          type="button"
          className="ap-tool"
          onClick={() => {
            setRotation(0);
            setZoom(0);
            select(null);
          }}
          aria-label={t("Restablecer vista")}
        >
          <CompassIcon />
        </button>
        <span className="ap-tool-sep" />
        <button type="button" className={`ap-tool${showLabels ? " is-on" : ""}`} onClick={() => setShowLabels(!showLabels)} aria-pressed={showLabels} aria-label={t("Mostrar etiquetas")}>
          <TagIcon />
        </button>
        <button type="button" className={`ap-tool${energy ? " is-on" : ""}`} onClick={() => setEnergy(!energy)} aria-pressed={energy} aria-label={t("Mostrar flujo de energía")}>
          <PulseIcon />
        </button>
      </div>
      {activePart && (
        <section className="ap-part-panel" aria-live="polite">
          <header className="ap-part-panel-head">
            <span className="ap-eyebrow-strong">{t("Componente")}</span>
            <span className="ap-eyebrow">{activePart.label}</span>
            <button type="button" className="ap-icon-button" onClick={() => select(null)} aria-label={t("Cerrar ficha")}>
              <CloseIcon />
            </button>
          </header>
          <h3 className="ap-part-title">{activePart.name}</h3>
          <p className="ap-part-body">{activePart.body}</p>
          <dl className="ap-facts">
            {activePart.facts.map((fact) => (
              <div key={fact.label} className="ap-fact">
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          {activePart.model && onView3D && (
            <button type="button" className="ap-button ap-button-small ap-view3d" onClick={() => onView3D(activePart.model!)}>
              <CubeIcon width={18} height={18} /> {t("Ver la pieza en 3D")}
            </button>
          )}
        </section>
      )}

    </div>
  );
}
