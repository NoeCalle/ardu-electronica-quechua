"use client";

import Link from "next/link";
import { useState } from "react";
import { lessons } from "../lib/curriculum";
import { useProgress } from "../lib/progress";
import CourseShell, { LessonList } from "./course-shell";
import { ArrowRightIcon } from "./icons";
import IsoBoard from "./iso-board";

export default function CourseHome({ initialPart }: { initialPart: string | null }) {
  const [selected, setSelected] = useState<string | null>(initialPart);
  const { completed } = useProgress();
  const next = lessons.find((lesson) => lesson.ready && !completed.includes(lesson.slug));

  return (
    <CourseShell active="home" onPickPart={setSelected}>
      <IsoBoard selected={selected} onSelectedChange={setSelected} />

      <section className="ap-intro">
        <p className="ap-eyebrow">Curso de electrónica</p>
        <h1 className="ap-display">Antes de programar, entiende la placa.</h1>
        <p className="ap-lede">
          Empezamos por la placa madre de una computadora, pasamos por los fundamentos de electricidad y componentes, y
          terminamos simulando circuitos con Arduino. Toca cualquier pieza de arriba para empezar a explorar.
        </p>
        {next && (
          <Link href={`/aprende/leccion/${next.slug}`} className="ap-button">
            {completed.length === 0 ? "Empezar" : "Continuar"}: {next.title}
            <ArrowRightIcon width={18} height={18} />
          </Link>
        )}
      </section>

      <section className="ap-section" aria-labelledby="ap-lessons-title">
        <h2 id="ap-lessons-title" className="ap-section-title">
          Lecciones
        </h2>
        <LessonList />
      </section>
    </CourseShell>
  );
}
