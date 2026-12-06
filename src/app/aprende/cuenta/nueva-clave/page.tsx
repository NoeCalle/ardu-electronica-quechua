import type { Metadata } from "next";
import { NewPasswordPage } from "../../components/recover-pages";

export const metadata: Metadata = { title: "Contraseña nueva" };

export default function Page() {
  return <NewPasswordPage />;
}
