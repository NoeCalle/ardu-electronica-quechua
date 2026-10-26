import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CourseShell from "../../components/course-shell";
import { ArrowLeftIcon } from "../../components/icons";
import LessonQuiz from "../../components/lesson-quiz";
import LessonWidget from "../../components/lesson-widget";
import { getLesson, getNextLesson, lessonNumberLabel, lessons } from "../../lib/curriculum";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({ params }: PageProps<"/aprende/leccion/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLesson(slug);
  return lesson ? { title: lesson.title, description: lesson.intro ?? lesson.subtitle } : {};
}

export default async function LessonPage({ params }: PageProps<"/aprende/leccion/[slug]">) {
  const { slug } = await params;
  const lesson = getLesson(slug);
  if (!lesson) notFound();

  const next = getNextLesson(slug);
  const isSimulator = lesson.widget === "ohm";

  return (
    <CourseShell active={isSimulator ? "simulator" : "lesson"}>
      <article className="ap-lesson">
        <Link href="/aprende" className="ap-back">
          <ArrowLeftIcon width={18} height={18} /> Todas las lecciones
        </Link>

        <header className="ap-lesson-head">
          <p className="ap-eyebrow">
            Lección {lessonNumberLabel(lesson.number)} · {lesson.moduleTitle}
          </p>
          <h1 className="ap-display">{lesson.title}</h1>
          {lesson.intro && <p className="ap-lede">{lesson.intro}</p>}
        </header>

        {!lesson.ready ? (
          <div className="ap-soon">
            <p className="ap-eyebrow-strong">Próximamente</p>
            <p>Esta lección todavía está en preparación. Mientras tanto, sigue con las que ya están disponibles.</p>
            <Link href="/aprende" className="ap-button">
              Ver lecciones disponibles
            </Link>
          </div>
        ) : (
          <>
            {lesson.widget && (
              <div className="ap-lesson-widget">
                <LessonWidget widget={lesson.widget} />
                {lesson.widgetHint && <p className="ap-hint">{lesson.widgetHint}</p>}
              </div>
            )}

            <div className="ap-lesson-sections">
              {lesson.sections?.map((section) => (
                <section key={section.title} className="ap-lesson-section">
                  <h2 className="ap-section-title">{section.title}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>

            {lesson.quiz && (
              <LessonQuiz
                slug={lesson.slug}
                questions={lesson.quiz}
                next={next && { slug: next.slug, title: next.title, ready: next.ready }}
              />
            )}
          </>
        )}
      </article>
    </CourseShell>
  );
}
