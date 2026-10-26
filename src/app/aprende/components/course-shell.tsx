"use client";

import Link from "next/link";
import { ReactNode, useEffect, useState } from "react";
import { parts } from "../lib/board";
import { lessonNumberLabel, lessons, modules } from "../lib/curriculum";
import { useClock, useProgress } from "../lib/progress";
import {
  BookIcon,
  BrandMark,
  CheckIcon,
  ChipIcon,
  CloseIcon,
  CrosshairIcon,
  GearIcon,
  HomeIcon,
  LockIcon,
  PlayIcon,
} from "./icons";

type Sheet = "lessons" | "parts" | "settings" | null;

const SIMULATOR_SLUG = "voltaje-corriente-resistencia";

const dateFormat = new Intl.DateTimeFormat("es-PE", { day: "2-digit", month: "short", year: "numeric" });
const timeFormat = new Intl.DateTimeFormat("es-PE", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

function Clock() {
  const now = useClock();
  return (
    <div className="ap-clock" aria-hidden>
      <span>{now ? dateFormat.format(now).replace(/\./g, "") : "-- --- ----"}</span>
      <span>{now ? timeFormat.format(now) : "--:--:--"}</span>
    </div>
  );
}

export function ProgressCard() {
  const { completed } = useProgress();
  const done = lessons.filter((lesson) => completed.includes(lesson.slug)).length;
  const current = lessons.find((lesson) => lesson.ready && !completed.includes(lesson.slug));
  const moduleTitle = current?.moduleTitle ?? "Fundamentos";

  return (
    <div className="ap-progress-card">
      <BookIcon width={34} height={34} strokeWidth={1.6} />
      <div className="ap-progress-body">
        <span className="ap-progress-title">{moduleTitle}</span>
        <div className="ap-progress-row">
          <div className="ap-progress-track" role="progressbar" aria-valuemin={0} aria-valuemax={lessons.length} aria-valuenow={done} aria-label="Lecciones completadas">
            <div className="ap-progress-fill" style={{ width: `max(14px, ${(done / lessons.length) * 100}%)` }} />
          </div>
          <span className="ap-progress-count">
            {done}/{lessons.length}
          </span>
        </div>
      </div>
    </div>
  );
}

export function LessonList({ onNavigate }: { onNavigate?: () => void }) {
  const { completed } = useProgress();
  return (
    <div className="ap-lesson-groups">
      {modules.map((module, moduleIndex) => (
        <div key={module.id} className="ap-lesson-group">
          <p className="ap-group-title">
            <span>Módulo {moduleIndex + 1}</span> {module.title}
          </p>
          <ol className="ap-lesson-list">
            {module.lessons.map((lesson) => {
              const meta = lessons.find((item) => item.slug === lesson.slug)!;
              const done = completed.includes(lesson.slug);
              const content = (
                <>
                  <span className={`ap-lesson-badge${done ? " is-done" : ""}`}>
                    {done ? <CheckIcon width={18} height={18} /> : lesson.ready ? lessonNumberLabel(meta.number) : <LockIcon width={16} height={16} />}
                  </span>
                  <span className="ap-lesson-text">
                    <span className="ap-lesson-title">{lesson.title}</span>
                    <span className="ap-lesson-sub">{lesson.ready ? lesson.subtitle : `${lesson.subtitle} · próximamente`}</span>
                  </span>
                </>
              );
              return (
                <li key={lesson.slug}>
                  {lesson.ready ? (
                    <Link href={`/aprende/leccion/${lesson.slug}`} className={`ap-lesson-row${done ? " is-done" : ""}`} onClick={onNavigate}>
                      {content}
                    </Link>
                  ) : (
                    <div className="ap-lesson-row is-locked" aria-disabled>
                      {content}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

function SheetFrame({ title, meta, onClose, children }: { title: string; meta?: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="ap-sheet-layer">
      <button type="button" className="ap-sheet-scrim" aria-label="Cerrar" onClick={onClose} />
      <section className="ap-sheet" role="dialog" aria-modal="true" aria-label={title}>
        <header className="ap-sheet-head">
          <h2>{title}</h2>
          {meta && <span className="ap-sheet-meta">{meta}</span>}
          <button type="button" className="ap-icon-button" onClick={onClose} aria-label="Cerrar">
            <CloseIcon />
          </button>
        </header>
        <div className="ap-sheet-body">{children}</div>
      </section>
    </div>
  );
}

export default function CourseShell({
  children,
  active = "home",
  onPickPart,
}: {
  children: ReactNode;
  active?: "home" | "lesson" | "simulator";
  onPickPart?: (id: string) => void;
}) {
  const [sheet, setSheet] = useState<Sheet>(null);
  const { completed, reset } = useProgress();
  const close = () => setSheet(null);
  const doneCount = lessons.filter((lesson) => completed.includes(lesson.slug)).length;

  const navItem = (key: string, label: string, icon: ReactNode, isActive: boolean, onClick?: () => void, href?: string) => {
    const className = `ap-nav-item${isActive ? " is-active" : ""}`;
    return href ? (
      <Link key={key} href={href} className={className} aria-label={label} aria-current={isActive ? "page" : undefined}>
        {icon}
        <span>{label}</span>
      </Link>
    ) : (
      <button key={key} type="button" className={className} onClick={onClick} aria-label={label} aria-expanded={isActive}>
        {icon}
        <span>{label}</span>
      </button>
    );
  };

  return (
    <div className="ap-shell">
      <header className="ap-header">
        <Link href="/aprende" className="ap-brand" aria-label="Aprende electrónica, inicio">
          <BrandMark />
          <span className="ap-brand-text">
            <span className="ap-brand-title">Aprende electrónica</span>
            <span className="ap-brand-tagline">Explora · Entiende · Construye</span>
          </span>
        </Link>
      </header>

      <div className="ap-status-row">
        <ProgressCard />
        <Clock />
      </div>

      <main className="ap-main">{children}</main>

      <nav className="ap-bottom-nav" aria-label="Navegación del curso">
        {navItem("home", "Inicio", <HomeIcon />, active === "home" && !sheet, undefined, "/aprende")}
        {navItem("lessons", "Lecciones", <BookIcon />, sheet === "lessons", () => setSheet(sheet === "lessons" ? null : "lessons"))}
        {navItem("parts", "Piezas", <ChipIcon />, sheet === "parts", () => setSheet(sheet === "parts" ? null : "parts"))}
        {navItem("sim", "Simular", <PlayIcon />, active === "simulator" && !sheet, undefined, `/aprende/leccion/${SIMULATOR_SLUG}`)}
        {navItem("settings", "Ajustes", <GearIcon />, sheet === "settings", () => setSheet(sheet === "settings" ? null : "settings"))}
      </nav>

      {sheet === "lessons" && (
        <SheetFrame title="Lecciones" meta={`${doneCount}/${lessons.length} hechas`} onClose={close}>
          <LessonList onNavigate={close} />
        </SheetFrame>
      )}

      {sheet === "parts" && (
        <SheetFrame title="Piezas de la placa" meta={`${parts.length} en vista`} onClose={close}>
          <ul className="ap-part-list">
            {parts.map((part) => {
              const content = (
                <>
                  <span className="ap-part-list-icon">
                    <CrosshairIcon width={18} height={18} />
                  </span>
                  <span className="ap-lesson-text">
                    <span className="ap-lesson-title">{part.name}</span>
                    <span className="ap-lesson-sub">{part.summary}</span>
                  </span>
                </>
              );
              return (
                <li key={part.id}>
                  {onPickPart ? (
                    <button
                      type="button"
                      className="ap-lesson-row"
                      onClick={() => {
                        onPickPart(part.id);
                        close();
                      }}
                    >
                      {content}
                    </button>
                  ) : (
                    <Link href={`/aprende?pieza=${part.id}`} className="ap-lesson-row" onClick={close}>
                      {content}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </SheetFrame>
      )}

      {sheet === "settings" && (
        <SheetFrame title="Ajustes" onClose={close}>
          <div className="ap-settings">
            <p>
              Tu progreso se guarda solo en este navegador. Si cambias de dispositivo, empezarás de cero.
            </p>
            <button
              type="button"
              className="ap-button ap-button-ghost"
              onClick={() => {
                if (window.confirm("¿Borrar el progreso de todas las lecciones?")) reset();
              }}
            >
              Reiniciar progreso
            </button>
          </div>
        </SheetFrame>
      )}
    </div>
  );
}
