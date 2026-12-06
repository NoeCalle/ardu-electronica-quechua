"use client";

import { useSyncExternalStore } from "react";
import { getSupabase, supabaseConfigured, type Perfil } from "./supabase";

export type AccountState = {
  /** false mientras se averigua si hay una sesión guardada. */
  ready: boolean;
  user: { id: string; email: string | null } | null;
  perfil: Perfil | null;
  /** true si la persona llegó con el enlace de "recuperar contraseña". */
  recovering: boolean;
};

const SERVER_STATE: AccountState = { ready: false, user: null, perfil: null, recovering: false };
let state: AccountState = SERVER_STATE;
const listeners = new Set<() => void>();
let started = false;

function setState(next: Partial<AccountState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  const supabase = getSupabase();
  if (!supabase) {
    setState({ ready: true });
    return;
  }
  supabase.auth.onAuthStateChange((event, session) => {
    const user = session?.user ?? null;
    if (!user) {
      setState({ ready: true, user: null, perfil: null, recovering: false });
      return;
    }
    const changed = state.user?.id !== user.id;
    setState({
      ready: true,
      user: { id: user.id, email: user.email ?? null },
      perfil: changed ? null : state.perfil,
      recovering: event === "PASSWORD_RECOVERY" ? true : state.recovering,
    });
    // Supabase pide no esperar otras llamadas dentro de este aviso: se hacen en el siguiente turno.
    if (changed) window.setTimeout(() => void reloadPerfil(), 0);
  });
}

/** Vuelve a leer el perfil de la persona que entró. */
export async function reloadPerfil(): Promise<Perfil | null> {
  const supabase = getSupabase();
  const id = state.user?.id;
  if (!supabase || !id) return null;
  const { data } = await supabase
    .from("perfiles")
    .select("id, apodo, idioma, rol")
    .eq("id", id)
    .maybeSingle<Perfil>();
  if (state.user?.id === id) setState({ perfil: data ?? null });
  return data ?? null;
}

export function finishRecovery() {
  setState({ recovering: false });
}

export function subscribeAccount(callback: () => void) {
  start();
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

export function getAccount(): AccountState {
  return state;
}

export function useAccount(): AccountState & { enabled: boolean } {
  const current = useSyncExternalStore(subscribeAccount, getAccount, () => SERVER_STATE);
  return { ...current, enabled: supabaseConfigured };
}

export async function signOut() {
  await getSupabase()?.auth.signOut();
}
