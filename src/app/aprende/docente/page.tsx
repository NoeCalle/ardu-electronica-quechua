import type { Metadata } from "next";
import TeacherPanel from "../components/teacher-panel";

export const metadata: Metadata = { title: "Panel del docente" };

export default function Page() {
  return <TeacherPanel />;
}
