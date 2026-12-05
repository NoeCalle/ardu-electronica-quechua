"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "quipu-aprende-progress-v1";
const CHANGE_EVENT = "quipu-aprende-progress";
const EMPTY: string[] = [];

let cachedRaw: string | null = null;
let cachedValue: string[] = EMPTY;

function read(): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedValue;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    cachedValue = Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : EMPTY;
  } catch {
    cachedValue = EMPTY;
  }
  return cachedValue;
}

function write(next: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Sin almacenamiento (modo privado): el progreso vive solo en esta pestaña.
    cachedRaw = JSON.stringify(next);
    cachedValue = next;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

export function useProgress() {
  const completed = useSyncExternalStore(subscribe, read, () => EMPTY);

  return {
    completed,
    isDone: (slug: string) => completed.includes(slug),
    markDone: (slug: string) => {
      if (!read().includes(slug)) write([...read(), slug]);
    },
    reset: () => write([]),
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
