import type { ReactNode } from "react";
import type { ProjectIcon as IconId } from "../lib/projects";

// Pictogramas sencillos de trazo, uno por proyecto.
const GLYPHS: Record<IconId, ReactNode> = {
  papa: (
    <>
      <path d="M7 6c4-3 11-1 12 5s-4 9-9 8-7-9-3-13Z" />
      <path d="M11 10h.01M15 12h.01M10 15h.01" />
    </>
  ),
  brote: (
    <path d="M12 21v-9m0 0c0-4-3-6-7-6 0 4 3 6 7 6Zm0 3c0-3 2-5 6-5 0 3-2 5-6 5ZM8 21h8" />
  ),
  luna: (
    <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5ZM17 4v3M15.5 5.5h3" />
  ),
  semaforo: (
    <>
      <rect x="8" y="2.5" width="8" height="16" rx="3" />
      <path d="M12 6.5h.01M12 10.5h.01M12 14.5h.01M12 18.5V22" />
    </>
  ),
  dado: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3.5" />
      <path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01" />
    </>
  ),
  rayo: <path d="M13 2 5 13.5h6L10 22l9-12.5h-6L13 2Z" />,
  nota: (
    <>
      <path d="M9 18V5l10-2v13" />
      <circle cx="6.5" cy="18" r="2.5" />
      <circle cx="16.5" cy="16" r="2.5" />
    </>
  ),
  copo: (
    <path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5" />
  ),
  alpaca: (
    <path d="M7 3v2.5M10 3v2.5M6 6.5c0-1 1-1.5 2.5-1.5S11 5.5 11 6.5V12h6.5c1.5 0 2.5 1 2.5 2.5V21M17 16.5V21M11 16.5V21M7.5 21v-6C6.5 14.5 6 13 6 11.5V6.5Z" />
  ),
  puerta: (
    <>
      <path d="M4 21h16M6 21V5.5L15 3v18M15 6h3v15" />
      <path d="M11.5 12.5h.01" />
    </>
  ),
  termometro: (
    <>
      <path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0Z" />
      <path d="M12 9v8M17 6h3M17 9.5h2" />
    </>
  ),
  gota: (
    <path d="M12 3c3.5 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 2.5-6.5 6-11ZM9.5 14.5A2.5 2.5 0 0 0 12 17" />
  ),
  bebedero: (
    <path d="M3 13h18l-2 7H5l-2-7ZM6.5 16.5c1.5-1 3-1 4.5 0s3 1 4.5 0M12 3v6m0 0-2.5-2.5M12 9l2.5-2.5" />
  ),
  huevo: (
    <path d="M12 3c3.5 0 6.5 5.5 6.5 10.5a6.5 6.5 0 0 1-13 0C5.5 8.5 8.5 3 12 3ZM9 11l1.5 2 1.5-2 1.5 2 1.5-2" />
  ),
  nube: (
    <path d="M7 16.5a4 4 0 0 1 .500-8 5.5 5.5 0 0 1 10.5 1.5 3.3 3.3 0 0 1-.500 6.5H7ZM9 19.5v1.5M12.5 19.5v1.5M16 19.5v1.5" />
  ),
  olas: (
    <path d="M3 8c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 13c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0" />
  ),
  carrito: (
    <>
      <path d="M3 15V9.5h10l3 2.5h5v3M3 15h1.5M9.5 15h5M19.5 15H21" />
      <circle cx="7" cy="15.5" r="2.5" />
      <circle cx="17" cy="15.5" r="2.5" />
    </>
  ),
  sol: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7" />
    </>
  ),
};

export default function ProjectIcon({ icon }: { icon: IconId }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="30"
      height="30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {GLYPHS[icon]}
    </svg>
  );
}
