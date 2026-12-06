"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useAccount } from "../lib/account";
import { useLang } from "../lib/i18n";
import { BrandMark } from "./icons";
import LangSwitch from "./lang-switch";

/** Marco común de las páginas de cuenta: cabecera del curso y una tarjeta centrada. */
export default function AccountShell({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
  const { t } = useLang();
  return (
    <div className="ap-home ap-account">
      <header className="ap-home-top">
        <Link href="/aprende" className="ap-brand" aria-label={t("Aprende electrónica, inicio")}>
          <BrandMark />
          <span className="ap-brand-text">
            <span className="ap-brand-title">{t("Aprende electrónica")}</span>
            <span className="ap-brand-tagline">{t("Explora · Entiende · Construye")}</span>
          </span>
        </Link>
        <LangSwitch />
      </header>
      <main className={`ap-account-card${wide ? " is-wide" : ""}`}>
        <h1 className="ap-account-title">{title}</h1>
        {children}
      </main>
      <p className="ap-account-back">
        <Link href="/aprende">{t("Volver al curso")}</Link>
      </p>
    </div>
  );
}

/** Aviso cuando el sitio se compiló sin las variables de Supabase. */
export function AccountsOff() {
  const { t } = useLang();
  return (
    <p className="ap-account-note">
      {t("Las cuentas todavía no están activas en este sitio. Puedes seguir usando el curso: tu progreso se guarda en este navegador.")}
    </p>
  );
}

export function Loading() {
  const { t } = useLang();
  return <p className="ap-account-note" role="status">{t("Cargando…")}</p>;
}

export function Notice({ kind, children }: { kind: "error" | "ok"; children: ReactNode }) {
  if (!children) return null;
  return (
    <p className={`ap-account-msg is-${kind}`} role={kind === "error" ? "alert" : "status"}>
      {children}
    </p>
  );
}

/** Enlace pequeño a la cuenta para las cabeceras del curso. */
export function AccountLink({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const { enabled, user, perfil } = useAccount();
  if (!enabled) return null;
  return (
    <Link href="/aprende/cuenta" className={`ap-button ap-button-ghost ap-button-small ap-account-link ${className}`}>
      {user ? (perfil?.apodo ?? t("Mi cuenta")) : t("Entrar")}
    </Link>
  );
}
