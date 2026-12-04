import { redirect } from "next/navigation";

// El curso vive en /aprende. La raíz del sitio lleva directo ahí.
export default function Home() {
  redirect("/aprende");
}
