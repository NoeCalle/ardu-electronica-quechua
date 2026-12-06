"use client";

import { useSyncExternalStore } from "react";
import { getAccount, subscribeAccount } from "./account";
import { getSupabase } from "./supabase";

// Sin cuenta, el progreso vive en este navegador (GUEST_KEY). Con sesión, la lista de la cuenta se
// guarda en la tabla `progreso` de Supabase y se copia aquí (una clave por cuenta) para que se vea
// al instante y aguante cortes de internet. Las marcas que no se pudieron subir esperan en PENDING.
const GUEST_KEY = "quipu-aprende-progress-v1";
const userKey = (id: string) => `quipu-aprende-progress-u-${id}`;
const pendingKey = (id: string) => `quipu-aprende-progress-p-${id}`;
const CHANGE_EVENT = "quipu-aprende-progress";
const EMPTY: string[] = [];

let cachedKey: string | null = null;
let cachedRaw: string | null = null;
let cachedValue: string[] = EMPTY;
const memory = new Map<string, string>();

function currentKey(): string {
  const user = getAccount().user;
  return user ? userKey(user.id) : GUEST_KEY;
}

function load(key: string): string | null {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function parse(raw: string | null): string[] {
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}

function readKey(key: string): string[] {
  return parse(load(key));
}

function read(): string[] {
  const key = currentKey();
  const raw = load(key);
  if (key === cachedKey && raw === cachedRaw) return cachedValue;
  cachedKey = key;
  cachedRaw = raw;
  cachedValue = parse(raw);
  return cachedValue;
}

function save(key: string, next: string[]) {
  const raw = JSON.stringify(next);
  try {
    window.localStorage.setItem(key, raw);
    memory.delete(key);
  } catch {
    // Sin almacenamiento (modo privado): el progreso vive solo en esta pestaña.
    memory.set(key, raw);
  }
}

function write(key: string, next: string[]) {
  save(key, next);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];

// --- Sincronización con Supabase --------------------------------------------------------------

let syncedUser: string | null = null;
// Las sincronizaciones van en fila, para que ninguna se salte lo que otra dejó pendiente.
let queue: Promise<void> = Promise.resolve();

async function pushPending(id: string) {
  const supabase = getSupabase();
  const pending = readKey(pendingKey(id));
  if (!supabase || pending.length === 0) return;
  const { error } = await supabase.from("progreso").upsert(
    pending.map((slug) => ({ alumno_id: id, leccion_slug: slug })),
    { onConflict: "alumno_id,leccion_slug", ignoreDuplicates: true },
  );
  const drop = (done: string[]) =>
    save(pendingKey(id), readKey(pendingKey(id)).filter((slug) => !done.includes(slug)));
  if (!error) {
    drop(pending);
    return;
  }
  // 23503: una lección que la base no conoce (por ejemplo, renombrada). Se sube una por una y se
  // descartan solo esas, para que no bloqueen a las demás.
  if (error.code !== "23503") return;
  const keep: string[] = [];
  for (const slug of pending) {
    const { error: one } = await supabase
      .from("progreso")
      .upsert({ alumno_id: id, leccion_slug: slug }, { onConflict: "alumno_id,leccion_slug", ignoreDuplicates: true });
    if (one && one.code !== "23503") keep.push(slug);
  }
  drop(pending.filter((slug) => !keep.includes(slug)));
}

/** Trae el progreso de la cuenta y sube lo que quedó pendiente. */
export function syncProgress(): Promise<void> {
  queue = queue.then(runSync, runSync);
  return queue;
}

async function runSync() {
  const supabase = getSupabase();
  const id = getAccount().user?.id;
  if (!supabase || !id) return;
  await pushPending(id);
  const { data, error } = await supabase.from("progreso").select("leccion_slug").eq("alumno_id", id);
  if (error || getAccount().user?.id !== id) return;
  const remote = (data ?? []).map((row: { leccion_slug: string }) => row.leccion_slug);
  write(userKey(id), union(remote, readKey(pendingKey(id))));
}

async function uploadDone(id: string, slug: string) {
  save(pendingKey(id), union(readKey(pendingKey(id)), [slug]));
  await syncProgress();
}

function onAccountChange() {
  const id = getAccount().user?.id ?? null;
  if (id === syncedUser) return;
  syncedUser = id;
  window.dispatchEvent(new Event(CHANGE_EVENT));
  if (id) void syncProgress();
}

let watchingAccount = false;

function subscribe(callback: () => void) {
  if (!watchingAccount) {
    watchingAccount = true;
    subscribeAccount(onAccountChange);
    onAccountChange();
    // Al volver a tener internet, sube lo pendiente.
    window.addEventListener("online", () => void syncProgress());
  }
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

/** Lecciones hechas en este navegador sin cuenta (para pasarlas a la cuenta). */
export function guestProgress(): string[] {
  return readKey(GUEST_KEY);
}

/** Pasa el progreso hecho sin cuenta a la cuenta abierta y lo borra del modo sin cuenta. */
export async function importGuestProgress(): Promise<number> {
  const id = getAccount().user?.id;
  const guest = guestProgress();
  if (!id || guest.length === 0) return 0;
  write(userKey(id), union(readKey(userKey(id)), guest));
  save(pendingKey(id), union(readKey(pendingKey(id)), guest));
  write(GUEST_KEY, []);
  await syncProgress();
  return guest.length;
}

export function useProgress() {
  const completed = useSyncExternalStore(subscribe, read, () => EMPTY);

  return {
    completed,
    isDone: (slug: string) => completed.includes(slug),
    markDone: (slug: string) => {
      const key = currentKey();
      if (read().includes(slug)) return;
      write(key, [...read(), slug]);
      const id = getAccount().user?.id;
      if (id) void uploadDone(id, slug);
    },
    reset: () => {
      const key = currentKey();
      write(key, []);
      const id = getAccount().user?.id;
      const supabase = getSupabase();
      if (id && supabase) {
        save(pendingKey(id), []);
        void supabase.from("progreso").delete().eq("alumno_id", id);
      }
    },
  };
}

function subscribeClock(callback: () => void) {
  const id = window.setInterval(callback, 1000);
  return () => window.clearInterval(id);
}

const getSecond = () => Math.floor(Date.now() / 1000);

export function useClock() {
  const second = useSyncExternalStore(subscribeClock, getSecond, () => null);
  return second === null ? null : new Date(second * 1000);
}
