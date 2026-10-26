import { parts } from "./lib/board";
import CourseHome from "./components/course-home";

export default async function AprendePage({ searchParams }: PageProps<"/aprende">) {
  const { pieza } = await searchParams;
  const initialPart = typeof pieza === "string" && parts.some((part) => part.id === pieza) ? pieza : null;

  return <CourseHome initialPart={initialPart} />;
}
