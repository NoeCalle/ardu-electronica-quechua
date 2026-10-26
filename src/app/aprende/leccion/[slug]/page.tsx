import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Workspace from "../../components/workspace";
import { getLesson, lessons } from "../../lib/curriculum";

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
  if (!getLesson(slug)) notFound();

  return <Workspace key={slug} slug={slug} />;
}
