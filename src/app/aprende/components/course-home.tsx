"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LevelId,
  levels,
  lessons,
  modules,
  readyLessons,
} from "../lib/curriculum";
import { useLang } from "../lib/i18n";
import { models } from "../lib/models";
import { useProgress } from "../lib/progress";
import { ProjectTheme, projectThemes, projects } from "../lib/projects";
import { ArrowRightIcon, BrandMark, CheckIcon, LockIcon } from "./icons";
import { AccountLink } from "./account-shell";
import LangSwitch from "./lang-switch";
import ProjectIcon from "./project-icon";

type Filter = "todos" | ProjectTheme;

export default function CourseHome() {
  const { t, loc } = useLang();
  const { completed } = useProgress();
  const [filter, setFilter] = useState<Filter>("todos");

  const doneCount = readyLessons.filter((lesson) =>
    completed.includes(lesson.slug),
  ).length;
  const nextUp = loc(
    readyLessons.find((lesson) => !completed.includes(lesson.slug)) ??
      readyLessons[0],
  );
  const started = doneCount > 0;
  const levelName = (id: LevelId) =>
    loc(levels).find((level) => level.id === id)!.title;
  const themes = loc(projectThemes);
  const shown = loc(projects).filter(
    (project) => filter === "todos" || project.theme === filter,
  );

  const stats = [
    { value: readyLessons.length, label: t("lecciones listas") },
    { value: models.length, label: t("piezas en 3D") },
    { value: projects.length, label: t("proyectos") },
    { value: 2, label: t("idiomas") },
  ];

  return (
    <div className="ap-home">
      <header className="ap-home-top">
        <Link
          href="/aprende"
          className="ap-brand"
          aria-label={t("Aprende electrónica, inicio")}
        >
          <BrandMark />
          <span className="ap-brand-text">
            <span className="ap-brand-title">{t("Aprende electrónica")}</span>
            <span className="ap-brand-tagline">
              {t("Explora · Entiende · Construye")}
            </span>
          </span>
        </Link>
        <div className="ap-home-tools">
          <AccountLink />
          <LangSwitch />
        </div>
      </header>

      <section className="ap-hero">
        <div className="ap-hero-text">
          <p className="ap-eyebrow">{t("Para niñas, niños y adolescentes")}</p>
          <h1 className="ap-display">
            {t("Electrónica para armar, jugar y ayudar")}
          </h1>
          <p className="ap-lede">
            {t(
              "Empieza sin saber nada y termina construyendo inventos que sirven: una maceta que avisa cuando tiene sed, una alarma de helada o un semáforo de verdad.",
            )}
          </p>
          <div className="ap-hero-actions">
            <Link
              href={`/aprende/leccion/${nextUp.slug}`}
              className="ap-button"
            >
              {started
                ? t("Continuar: {titulo}", { titulo: nextUp.title })
                : t("Empezar la primera lección")}
              <ArrowRightIcon width={18} height={18} />
            </Link>
            <a href="#proyectos" className="ap-button ap-button-ghost">
              {t("Ver los proyectos")}
            </a>
          </div>
          <ul className="ap-hero-stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <b>{stat.value}</b> {stat.label}
              </li>
            ))}
          </ul>
        </div>
        <div className="ap-hero-art" aria-hidden>
          <img src="/aprende/board-0.webp" alt="" className="ap-hero-board" />
          <img
            src="/aprende/models/arduino-uno.webp"
            alt=""
            className="ap-hero-chip is-a"
          />
          <img
            src="/aprende/models/led.webp"
            alt=""
            className="ap-hero-chip is-b"
          />
          <img
            src="/aprende/models/motor.webp"
            alt=""
            className="ap-hero-chip is-c"
          />
        </div>
      </section>

      <section className="ap-home-section" aria-labelledby="ap-camino">
        <div className="ap-home-head">
          <h2 id="ap-camino" className="ap-home-title">
            {t("Tu camino")}
          </h2>
          <p>
            {t(
              "Tres niveles, paso a paso. Cada lección tiene un simulador para probar sin miedo a quemar nada.",
            )}
          </p>
        </div>

        <div className="ap-levels">
          {loc(levels).map((level, index) => {
            const levelModules = loc(modules).filter(
              (module) => module.level === level.id,
            );
            const levelLessons = lessons.filter(
              (lesson) => lesson.level === level.id,
            );
            const ready = levelLessons.filter((lesson) => lesson.ready);
            const done = ready.filter((lesson) =>
              completed.includes(lesson.slug),
            ).length;
            return (
              <article key={level.id} className={`ap-level is-${level.id}`}>
                <header className="ap-level-head">
                  <span className="ap-level-number">{index + 1}</span>
                  <div>
                    <h3 className="ap-level-title">
                      {t("Nivel {nombre}", { nombre: level.title })}
                    </h3>
                    <p className="ap-level-tagline">{level.tagline}</p>
                  </div>
                  <span className="ap-level-count">
                    {ready.length > 0
                      ? t("{n}/{total} hechas", {
                          n: done,
                          total: ready.length,
                        })
                      : t("En preparación")}
                  </span>
                </header>
                <p className="ap-level-desc">{level.description}</p>
                {ready.length > 0 && (
                  <div
                    className="ap-level-track"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={ready.length}
                    aria-valuenow={done}
                    aria-label={t("Lecciones completadas")}
                  >
                    <div style={{ width: `${(done / ready.length) * 100}%` }} />
                  </div>
                )}
                {levelModules.map((module) => (
                  <div key={module.id} className="ap-level-module">
                    <p className="ap-level-module-title">{module.title}</p>
                    <ol className="ap-lesson-cards">
                      {module.lessons.map((lesson) => {
                        const isDone = completed.includes(lesson.slug);
                        const inner = (
                          <>
                            {lesson.image && (
                              <img src={lesson.image} alt="" loading="lazy" />
                            )}
                            <span className="ap-lesson-card-text">
                              <b>{lesson.title}</b>
                              <span>
                                {lesson.ready
                                  ? lesson.subtitle
                                  : t("Próximamente")}
                              </span>
                            </span>
                            <span className="ap-lesson-card-state">
                              {isDone ? (
                                <CheckIcon width={16} height={16} />
                              ) : lesson.ready ? (
                                <ArrowRightIcon width={16} height={16} />
                              ) : (
                                <LockIcon width={14} height={14} />
                              )}
                            </span>
                          </>
                        );
                        return (
                          <li key={lesson.slug}>
                            {lesson.ready ? (
                              <Link
                                href={`/aprende/leccion/${lesson.slug}`}
                                className={`ap-lesson-card${isDone ? " is-done" : ""}`}
                              >
                                {inner}
                              </Link>
                            ) : (
                              <span className="ap-lesson-card is-locked">
                                {inner}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ))}
              </article>
            );
          })}
        </div>
      </section>

      <section
        className="ap-home-section"
        id="proyectos"
        aria-labelledby="ap-proyectos"
      >
        <div className="ap-home-head">
          <h2 id="ap-proyectos" className="ap-home-title">
            {t("Proyectos")}
          </h2>
          <p>
            {t(
              "Aquí se junta todo lo aprendido. Hay proyectos para jugar y proyectos pensados para la vida en la sierra: la chacra, los animales y el agua.",
            )}
          </p>
        </div>

        <div
          className="ap-filter"
          role="group"
          aria-label={t("Filtrar proyectos")}
        >
          <button
            type="button"
            className={filter === "todos" ? "is-active" : ""}
            aria-pressed={filter === "todos"}
            onClick={() => setFilter("todos")}
          >
            {t("Todos")} <span>{projects.length}</span>
          </button>
          {themes.map((theme) => (
            <button
              key={theme.id}
              type="button"
              className={filter === theme.id ? "is-active" : ""}
              aria-pressed={filter === theme.id}
              onClick={() => setFilter(theme.id)}
            >
              {theme.title}{" "}
              <span>
                {
                  projects.filter((project) => project.theme === theme.id)
                    .length
                }
              </span>
            </button>
          ))}
        </div>

        <ul className="ap-projects">
          {shown.map((project) => (
            <li key={project.id} className={`ap-project is-${project.level}`}>
              <div className="ap-project-top">
                <span className="ap-project-icon">
                  <ProjectIcon icon={project.icon} />
                </span>
                <span className="ap-project-tags">
                  <span className="ap-tag is-level">
                    {levelName(project.level)}
                  </span>
                  <span className="ap-tag">
                    {themes.find((theme) => theme.id === project.theme)!.title}
                  </span>
                </span>
              </div>
              <h3 className="ap-project-title">{project.title}</h3>
              <p className="ap-project-hook">{project.hook}</p>
              <p className="ap-project-build">{project.build}</p>
              <details className="ap-project-more">
                <summary>{t("Qué necesitas y qué usarás")}</summary>
                <p className="ap-eyebrow">{t("Piezas")}</p>
                <p>{project.parts.join(" · ")}</p>
                <p className="ap-eyebrow">{t("Lo que usarás del curso")}</p>
                <p>{project.skills.join(" · ")}</p>
              </details>
              {project.lesson ? (
                <Link
                  href={`/aprende/leccion/${project.lesson}`}
                  className="ap-button ap-button-small"
                >
                  {t("Hacer el proyecto")}
                  <ArrowRightIcon width={16} height={16} />
                </Link>
              ) : (
                <span className="ap-project-soon">
                  <LockIcon width={14} height={14} /> {t("Próximamente")}
                </span>
              )}
            </li>
          ))}
        </ul>

        <p className="ap-safety">
          <b>{t("Seguridad primero.")}</b>{" "}
          {t(
            "Todos los proyectos funcionan con pilas o con el cable USB. Nunca conectes tus circuitos al enchufe de la pared, y pide ayuda a una persona adulta para cortar, pelar cables o usar agua.",
          )}
        </p>
      </section>

      <footer className="ap-home-foot">
        <span>{t("Diseñado por")}</span> Quipu Labs
      </footer>
    </div>
  );
}
