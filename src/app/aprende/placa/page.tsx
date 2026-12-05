import type { Metadata } from "next";
import { parts } from "../lib/board";
import { lessons } from "../lib/curriculum";
import Workspace from "../components/workspace";

export const metadata: Metadata = { title: "La placa madre" };

// Abre la primera lección con una pieza de la placa ya seleccionada (?pieza=cmos).
export default async function PlacaPage({ searchParams }: PageProps<"/aprende/placa">) {
  const { pieza } = await searchParams;
  const initialPart = typeof pieza === "string" && parts.some((part) => part.id === pieza) ? pieza : null;

  return <Workspace slug={lessons[0].slug} initialPart={initialPart} />;
}
