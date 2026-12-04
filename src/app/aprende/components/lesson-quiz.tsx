"use client";

import Link from "next/link";
import { useState } from "react";
import type { QuizQuestion } from "../lib/curriculum";
import { useProgress } from "../lib/progress";
import { ArrowRightIcon, CheckIcon } from "./icons";

export default function LessonQuiz({
  slug,
  questions,
  next,
}: {
  slug: string;
  questions: QuizQuestion[];
  next?: { slug: string; title: string; ready: boolean };
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const { isDone, markDone } = useProgress();
  const correct = answers.filter((answer, i) => answer === questions[i].answer).length;
  const allCorrect = correct === questions.length;
  const done = isDone(slug);

  return (
    <section className="ap-quiz" aria-labelledby="ap-quiz-title">
      <header className="ap-quiz-head">
        <h2 id="ap-quiz-title" className="ap-section-title">
          Comprueba
        </h2>
        <span className="ap-sheet-meta">
          {correct}/{questions.length} correctas
        </span>
      </header>

      {questions.map((question, qi) => {
        const answer = answers[qi];
        const answered = answer !== null;
        return (
          <fieldset key={qi} className="ap-question">
            <legend>
              <span className="ap-question-number">{qi + 1}</span>
              {question.question}
            </legend>
            <div className="ap-options">
              {question.options.map((option, oi) => {
                const state = !answered || answer !== oi ? "" : oi === question.answer ? " is-right" : " is-wrong";
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`ap-option${state}`}
                    aria-pressed={answer === oi}
                    onClick={() => setAnswers((current) => current.map((value, i) => (i === qi ? oi : value)))}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {answered && (
              <p className={`ap-explanation ${answer === question.answer ? "is-right" : "is-wrong"}`}>
                <b>{answer === question.answer ? "¡Bien!" : "Casi."}</b> {question.explanation}
              </p>
            )}
          </fieldset>
        );
      })}

      <div className="ap-quiz-actions">
        {done ? (
          <p className="ap-done-note">
            <CheckIcon width={18} height={18} /> Lección completada
          </p>
        ) : (
          <button type="button" className="ap-button" disabled={!allCorrect} onClick={() => markDone(slug)}>
            {allCorrect ? "Marcar como completada" : "Responde todo bien para completar"}
          </button>
        )}
        {!next && done && <p className="ap-next-soon">¡Terminaste el curso! Ya tienes las bases para armar tu primer proyecto con un Arduino de verdad.</p>}
        {next &&
          (next.ready ? (
            <Link href={`/aprende/leccion/${next.slug}`} className="ap-button ap-button-ghost">
              Siguiente: {next.title}
              <ArrowRightIcon width={18} height={18} />
            </Link>
          ) : (
            <span className="ap-next-soon">Siguiente: {next.title} · próximamente</span>
          ))}
      </div>
    </section>
  );
}
