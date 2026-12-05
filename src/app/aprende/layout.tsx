import type { Metadata } from "next";
import {
  Barlow,
  Barlow_Semi_Condensed,
  JetBrains_Mono,
} from "next/font/google";
import "./aprende.css";
import { LangProvider } from "./lib/i18n";

const display = Barlow_Semi_Condensed({
  variable: "--ap-font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Barlow({
  variable: "--ap-font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--ap-font-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "Aprende electrónica",
    template: "%s · Aprende electrónica",
  },
  description:
    "Curso interactivo de electrónica para niñas, niños y adolescentes, en español y quechua: de las piezas y la electricidad básica a Arduino y proyectos para la vida en la sierra.",
  // Sección en construcción: no indexar hasta que esté lista para publicarse.
  robots: { index: false, follow: false },
};

export default function AprendeLayout({ children }: LayoutProps<"/aprende">) {
  return (
    <div
      className={`ap-root ${display.variable} ${body.variable} ${mono.variable}`}
    >
      <LangProvider>{children}</LangProvider>
    </div>
  );
}
