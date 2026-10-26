import { parts } from "./lib/board";
import { lessons } from "./lib/curriculum";
import Workspace from "./components/workspace";

export default async function AprendePage({ searchParams }: PageProps<"/aprende">) {
  const { pieza } = await searchParams;
  const initialPart = typeof pieza === "string" && parts.some((part) => part.id === pieza) ? pieza : null;

  return <Workspace slug={lessons[0].slug} initialPart={initialPart} />;
}
