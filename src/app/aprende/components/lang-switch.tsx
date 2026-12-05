"use client";

import { useLang } from "../lib/i18n";

/** Interruptor de idioma: apagado = español, encendido = quechua. */
export default function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  const on = lang === "qu";
  return (
    <button type="button" role="switch" aria-checked={on} className={`ap-lang${on ? " is-on" : ""} ${className}`} onClick={() => setLang(on ? "es" : "qu")}>
      <span className="ap-lang-label">Quechua</span>
      <span className="ap-lang-track" aria-hidden>
        <span className="ap-lang-thumb" />
      </span>
    </button>
  );
}
