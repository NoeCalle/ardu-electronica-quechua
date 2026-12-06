"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Solo la URL y la clave pública (publishable/anon). Next.js las copia al código del navegador al
// compilar, por eso hay que leerlas así, con el nombre completo. Nunca poner aquí la service_role:
// la seguridad la dan las políticas RLS de supabase/migrations.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Si faltan las variables, el curso funciona igual, solo que sin cuentas. */
export const supabaseConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!supabaseConfigured || typeof window === "undefined") return null;
  client ??= createClient(url!, anonKey!, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      // Lee la sesión que traen los enlaces del correo (confirmar cuenta, recuperar contraseña).
      detectSessionInUrl: true,
      // "implicit" permite abrir el enlace del correo en otro navegador o en el celular.
      flowType: "implicit",
    },
  });
  return client;
}

export type Rol = "alumno" | "docente" | "admin";

export type Perfil = {
  id: string;
  apodo: string;
  idioma: "es" | "qu";
  rol: Rol;
};

/** Mensaje sencillo para los errores más comunes de Supabase. */
export function errorMessage(error: { code?: string; message?: string } | null | undefined): string {
  if (!error) return "";
  const code = error.code ?? "";
  const message = error.message ?? "";
  if (code === "invalid_credentials" || /invalid login credentials/i.test(message))
    return "El correo o la contraseña no son correctos.";
  if (code === "email_not_confirmed" || /email not confirmed/i.test(message))
    return "Primero confirma tu correo: abre el enlace que te enviamos.";
  if (code === "user_already_exists" || code === "email_exists" || /already registered/i.test(message))
    return "Ese correo ya tiene una cuenta. Entra con tu contraseña.";
  if (code === "weak_password" || /password should be/i.test(message))
    return "La contraseña es muy corta o muy fácil. Usa al menos 8 letras y números.";
  if (code === "same_password") return "La contraseña nueva debe ser distinta de la anterior.";
  if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit" || /rate limit/i.test(message))
    return "Hubo muchos intentos seguidos. Espera unos minutos y vuelve a probar.";
  if (code === "signup_disabled") return "Por ahora no se pueden crear cuentas nuevas.";
  if (code === "email_address_invalid" || /invalid.*email|email.*invalid/i.test(message))
    return "Ese correo no es válido. Revisa que esté bien escrito.";
  if (/Código de aula no válido/.test(message)) return "Ese código de aula no existe o el aula está cerrada.";
  if (/Failed to fetch|NetworkError|network/i.test(message))
    return "No hay conexión. Revisa tu internet y vuelve a probar.";
  return "Algo salió mal. Vuelve a probar en un momento.";
}
