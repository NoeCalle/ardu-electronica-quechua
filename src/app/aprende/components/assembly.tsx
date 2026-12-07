"use client";

import {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  useRef,
  useState,
} from "react";
import type { AssemblyScene } from "../lib/assembly";
import { useLang } from "../lib/i18n";
import { CheckIcon, ResetIcon } from "./icons";

type Drag = { id: string; x: number; y: number; moved: boolean };

const THUMB = { w: 76, h: 58 };
const SNAP = 0.11; // qué tan cerca hay que soltar la pieza, en fracción del ancho

export default function Assembly({
  scene,
  doneLabel,
  onDone,
}: {
  scene: AssemblyScene;
  doneLabel: string;
  onDone: () => void;
}) {
  const { t } = useLang();
  const [placed, setPlaced] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [wrong, setWrong] = useState<string | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);

  const pending = scene.pieces.filter((piece) => !placed.includes(piece.id));
  const done = pending.length === 0;
  const active = scene.pieces.find(
    (piece) => piece.id === (drag?.id ?? selected),
  );
  const center = (box: number[]) => [
    (box[0] + box[2]) / 2,
    (box[1] + box[3]) / 2,
  ];

  const tryPlace = (pieceId: string, slotId: string) => {
    if (pieceId === slotId) {
      setPlaced((list) => [...list, pieceId]);
      setSelected(null);
      setWrong(null);
    } else {
      setWrong(slotId);
      setTimeout(
        () => setWrong((current) => (current === slotId ? null : current)),
        700,
      );
    }
  };

  // Recorta la capa de la pieza para usarla como ficha en la bandeja.
  const thumbStyle = (box: number[], size = THUMB): CSSProperties => {
    const W = 1000;
    const H = W / scene.aspect;
    const bw = (box[2] - box[0]) * W;
    const bh = (box[3] - box[1]) * H;
    const s = Math.min((size.w - 8) / bw, (size.h - 8) / bh);
    return {
      width: size.w,
      height: size.h,
      backgroundSize: `${W * s}px ${H * s}px`,
      backgroundPosition: `${(size.w - bw * s) / 2 - box[0] * W * s}px ${(size.h - bh * s) / 2 - box[1] * H * s}px`,
    };
  };

  // Gana el hueco más cercano al punto donde se soltó o tocó, aunque otro hueco lo tape.
  const nearestSlot = (clientX: number, clientY: number) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return undefined;
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    return pending
      .map((piece) => {
        const [cx, cy] = center(piece.box);
        return {
          id: piece.id,
          distance: Math.hypot(x - cx, (y - cy) / scene.aspect),
        };
      })
      .sort((a, b) => a.distance - b.distance)[0];
  };

  const onPointerDown =
    (id: string) => (event: ReactPointerEvent<HTMLButtonElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      start.current = { x: event.clientX, y: event.clientY };
      setDrag({ id, x: event.clientX, y: event.clientY, moved: false });
    };

  const onPointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag || !start.current) return;
    const moved =
      drag.moved ||
      Math.hypot(
        event.clientX - start.current.x,
        event.clientY - start.current.y,
      ) > 8;
    setDrag({ ...drag, x: event.clientX, y: event.clientY, moved });
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLButtonElement>) => {
    if (!drag) return;
    const { id, moved } = drag;
    setDrag(null);
    start.current = null;
    if (!moved) {
      setSelected(selected === id ? null : id);
      return;
    }
    const nearest = nearestSlot(event.clientX, event.clientY);
    if (nearest && nearest.distance < SNAP) tryPlace(id, nearest.id);
  };

  const dragging = drag?.moved
    ? scene.pieces.find((piece) => piece.id === drag.id)
    : undefined;

  return (
    <div className="ap-stage ap-stage-sim">
      <div className="ap-sim ap-build">
        <div className="ap-sim-head">
          <span className="ap-eyebrow-strong">{t("Armar")}</span>
          <span className="ap-eyebrow">{scene.title}</span>
          <span className="ap-build-count">
            {placed.length}/{scene.pieces.length}
          </span>
        </div>

        <div className="ap-build-body">
          <div
            className="ap-build-board"
            ref={boardRef}
            style={{ aspectRatio: String(scene.aspect) }}
          >
            <img src={scene.base} alt={scene.baseAlt} draggable={false} />
            {scene.pieces
              .filter((piece) => placed.includes(piece.id))
              .map((piece) => (
                <img
                  key={piece.id}
                  src={piece.image}
                  alt=""
                  className="ap-build-layer"
                  draggable={false}
                />
              ))}
            {done && (scene.finished ?? scene.final) && (
              <img
                src={scene.finished ?? scene.final}
                alt=""
                className="ap-build-layer"
                draggable={false}
              />
            )}
            {pending.map((piece, i) => {
              const [cx, cy] = center(piece.box);
              return (
                <button
                  key={piece.id}
                  type="button"
                  className={`ap-build-slot${wrong === piece.id ? " is-wrong" : ""}${active ? " is-armed" : ""}`}
                  style={{ left: `${cx * 100}%`, top: `${cy * 100}%` }}
                  aria-label={t("Hueco {n}", { n: i + 1 })}
                  onClick={(event) => {
                    if (!selected) return;
                    // Con teclado no hay coordenadas: vale el hueco enfocado.
                    const target =
                      event.detail === 0
                        ? piece.id
                        : (nearestSlot(event.clientX, event.clientY)?.id ??
                          piece.id);
                    tryPlace(selected, target);
                  }}
                />
              );
            })}
          </div>

          <div className="ap-build-side">
            <div className="ap-build-side-in">
              {done ? (
                <div className="ap-build-done" role="status">
                  <p>
                    <CheckIcon width={20} height={20} /> <b>{t("¡Armado!")}</b>{" "}
                    {scene.doneText}
                  </p>
                  <div className="ap-sim-toggles">
                    <button
                      type="button"
                      className="ap-button ap-button-small"
                      onClick={onDone}
                    >
                      {doneLabel}
                    </button>
                    <button
                      type="button"
                      className="ap-button ap-button-ghost ap-button-small"
                      onClick={() => setPlaced([])}
                    >
                      <ResetIcon width={16} height={16} /> {t("Desarmar")}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p
                    className={`ap-sim-status${wrong ? " is-warn" : active ? "" : " is-idle"}`}
                    role="status"
                  >
                    {wrong
                      ? t("Ahí no encaja. Prueba en otro hueco.")
                      : active
                        ? `${active.name}: ${active.hint}`
                        : t("Arrastra cada pieza hasta su lugar. También puedes tocar una pieza y luego su hueco.")}
                  </p>
                  <div
                    className="ap-build-tray"
                    role="group"
                    aria-label={t("Piezas por colocar")}
                  >
                    {pending.map((piece) => (
                      <button
                        key={piece.id}
                        type="button"
                        className={`${selected === piece.id ? "is-active" : ""}${drag?.moved && drag.id === piece.id ? " is-lifted" : ""}`}
                        aria-pressed={selected === piece.id}
                        onPointerDown={onPointerDown(piece.id)}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                        onPointerCancel={() => setDrag(null)}
                        onKeyDown={(event) =>
                          (event.key === "Enter" || event.key === " ") &&
                          setSelected(selected === piece.id ? null : piece.id)
                        }
                      >
                        <i
                          style={{
                            backgroundImage: `url(${piece.image})`,
                            ...thumbStyle(piece.box),
                          }}
                          aria-hidden
                        />
                        <span>{piece.name}</span>
                      </button>
                    ))}
                  </div>
                  {placed.length > 0 && (
                    <button
                      type="button"
                      className="ap-button ap-button-ghost ap-button-small ap-build-reset"
                      onClick={() => setPlaced([])}
                    >
                      <ResetIcon width={16} height={16} /> {t("Empezar de nuevo")}
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {dragging && drag && (
        <i
          className="ap-build-ghost"
          aria-hidden
          style={{
            left: drag.x,
            top: drag.y,
            backgroundImage: `url(${dragging.image})`,
            ...thumbStyle(dragging.box, { w: 120, h: 92 }),
          }}
        />
      )}
    </div>
  );
}
