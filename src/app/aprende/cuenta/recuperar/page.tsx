import type { Metadata } from "next";
import { RecoverPage } from "../../components/recover-pages";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function Page() {
  return <RecoverPage />;
}
