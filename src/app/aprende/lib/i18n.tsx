"use client";

import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import qu from "./qu";

export type Lang = "es" | "qu";
type Vars = Record<string, string | number>;

const KEY = "ap-lang";
const EVENT = "ap-lang-change";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readLang(): Lang {
  try {
    return window.localStorage.getItem(KEY) === "qu" ? "qu" : "es";
  } catch {
    return "es";
  }
}

const missing = new Set<string>();

/** Traduce un texto escrito en español. Admite huecos: translate(lang, "Faltan {n}", { n: 3 }). */
export function translate(lang: Lang, text: string, vars?: Vars): string {
  let out = text;
  if (lang === "qu") {
    const found = qu[text];
    if (found) out = found;
    else if (/[a-záéíóúñ]{3}/i.test(text) && !text.startsWith("#"))
      missing.add(text);
  }
  return vars
    ? out.replace(/\{(\w+)\}/g, (match, name) =>
        name in vars ? String(vars[name]) : match,
      )
    : out;
}

// Campos que son identificadores o rutas, no texto para mostrar.
const SKIP = new Set([
  "id",
  "slug",
  "widget",
  "thumb",
  "image",
  "assembly",
  "model",
  "flag",
  "kind",
  "target",
  "icon",
  "view",
  "group",
  "base",
  "finished",
  "final",
  "level",
  "theme",
  "lesson",
  "status",
]);
const cache = new WeakMap<object, unknown>();

/** Copia un dato del curso (lección, pieza, modelo...) con todos sus textos traducidos. */
export function localize<T>(lang: Lang, value: T): T {
  if (lang === "es") return value;
  if (typeof value === "string") return translate(lang, value) as T;
  if (!value || typeof value !== "object") return value;
  const hit = cache.get(value);
  if (hit) return hit as T;
  const copy = Array.isArray(value)
    ? value.map((item) => localize(lang, item))
    : Object.fromEntries(
        Object.entries(value).map(([key, item]) => [
          key,
          SKIP.has(key) ? item : localize(lang, item),
        ]),
      );
  cache.set(value, copy);
  return copy as T;
}

type LangContext = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Traduce un texto de la interfaz. */
  t: (text: string, vars?: Vars) => string;
  /** Traduce un dato completo del curso. */
  loc: <T>(value: T) => T;
};

const Context = createContext<LangContext>({
  lang: "es",
  setLang: () => {},
  t: (text, vars) => translate("es", text, vars),
  loc: (value) => value,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "es");

  const setLang = useCallback((next: Lang) => {
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      // Sin almacenamiento el idioma no se recuerda: no pasa nada.
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  useEffect(() => {
    // Para pruebas: textos que se pidieron en quechua y no están en el diccionario.
    (window as unknown as { __apMissing?: Set<string> }).__apMissing = missing;
  }, []);

  const value = useMemo<LangContext>(
    () => ({
      lang,
      setLang,
      t: (text, vars) => translate(lang, text, vars),
      loc: (data) => localize(lang, data),
    }),
    [lang, setLang],
  );

  return (
    <Context.Provider value={value}>
      <div lang={lang === "qu" ? "qu" : "es"} style={{ display: "contents" }}>
        {children}
      </div>
    </Context.Provider>
  );
}

export function useLang() {
  return useContext(Context);
}
