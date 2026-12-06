"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { readyLessons } from "../lib/curriculum";
import { reloadPerfil, signOut, useAccount } from "../lib/account";
import { useLang, type Lang } from "../lib/i18n";
import { guestProgress, importGuestProgress, useProgress } from "../lib/progress";
import { errorMessage, getSupabase, type Perfil } from "../lib/supabase";
import AccountShell, { AccountsOff, Loading, Notice } from "./account-shell";

const APODO_MAX = 40;

/** /aprende/cuenta: entrar, crear cuenta o, con sesión, el perfil. */
export default function AccountPage() {
  const { t } = useLang();
  const { enabled, ready, user, perfil } = useAccount();

  if (!enabled)
    return (
      <AccountShell title={t("Mi cuenta")}>
        <AccountsOff />
      </AccountShell>
    );
  if (!ready) return <AccountShell title={t("Mi cuenta")}><Loading /></AccountShell>;
  if (!user) return <SignIn />;
  return (
    <AccountShell title={t("Mi cuenta")} wide>
      {perfil ? <Profile perfil={perfil} email={user.email} /> : <Loading />}
    </AccountShell>
  );
}

// --- Entrar y crear cuenta ---------------------------------------------------------------------

function SignIn() {
  const { t, lang, setLang } = useLang();
  const [mode, setMode] = useState<"entrar" | "crear">("entrar");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [apodo, setApodo] = useState("");
  const [idioma, setIdioma] = useState<Lang>(lang);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError("");
    if (mode === "entrar") {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      setBusy(false);
      if (error) return setError(errorMessage(error));
      // Muestra el curso en el idioma que eligió al registrarse.
      const { data: perfil } = await supabase
        .from("perfiles")
        .select("idioma")
        .eq("id", data.user.id)
        .maybeSingle<Pick<Perfil, "idioma">>();
      if (perfil) setLang(perfil.idioma);
      return;
    }
    const nombre = apodo.trim();
    if (!nombre) {
      setBusy(false);
      return setError("Escribe un apodo.");
    }
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { apodo: nombre.slice(0, APODO_MAX), idioma },
        emailRedirectTo: `${window.location.origin}/aprende/cuenta`,
      },
    });
    setBusy(false);
    if (error) return setError(errorMessage(error));
    setLang(idioma);
    // Con la confirmación por correo activada, Supabase no da error si el correo ya existe:
    // devuelve un usuario sin identidades.
    if (data.user && data.user.identities?.length === 0)
      return setError("Ese correo ya tiene una cuenta. Entra con tu contraseña.");
    if (data.session) {
      // Cuenta nueva en este navegador: lo hecho sin cuenta es de esta misma persona.
      await importGuestProgress();
      return;
    }
    setSent(true);
  };

  if (sent)
    return (
      <AccountShell title={t("Revisa tu correo")}>
        <p className="ap-account-note">
          {t("Te enviamos un enlace a {correo}. Ábrelo para activar tu cuenta y luego entra con tu contraseña.", { correo: email.trim() })}
        </p>
        <button type="button" className="ap-button ap-button-ghost" onClick={() => { setSent(false); setMode("entrar"); }}>
          {t("Ya lo abrí, quiero entrar")}
        </button>
      </AccountShell>
    );

  return (
    <AccountShell title={mode === "entrar" ? t("Entrar a mi cuenta") : t("Crear una cuenta")}>
      <div className="ap-account-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={mode === "entrar"} className={mode === "entrar" ? "is-on" : ""} onClick={() => { setMode("entrar"); setError(""); }}>
          {t("Entrar")}
        </button>
        <button type="button" role="tab" aria-selected={mode === "crear"} className={mode === "crear" ? "is-on" : ""} onClick={() => { setMode("crear"); setError(""); }}>
          {t("Crear cuenta")}
        </button>
      </div>
      <p className="ap-account-note">
        {mode === "entrar"
          ? t("Con una cuenta, tu progreso se guarda y lo ves en cualquier celular o computadora.")
          : t("Solo pedimos un correo, una contraseña y un apodo. No hace falta tu nombre completo.")}
      </p>
      <form className="ap-form" onSubmit={submit}>
        {mode === "crear" && (
          <label className="ap-field">
            <span>{t("Apodo")}</span>
            <input value={apodo} onChange={(e) => setApodo(e.target.value)} maxLength={APODO_MAX} autoComplete="nickname" required />
            <small>{t("Así te verá tu docente. Puede ser tu primer nombre o un sobrenombre.")}</small>
          </label>
        )}
        <label className="ap-field">
          <span>{t("Correo")}</span>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" required />
        </label>
        <label className="ap-field">
          <span>{t("Contraseña")}</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "entrar" ? "current-password" : "new-password"} minLength={mode === "crear" ? 8 : undefined} required />
          {mode === "crear" && <small>{t("Al menos 8 letras y números.")}</small>}
        </label>
        {mode === "crear" && <LangChoice value={idioma} onChange={setIdioma} />}
        <Notice kind="error">{error && t(error)}</Notice>
        <button type="submit" className="ap-button" disabled={busy}>
          {busy ? t("Un momento…") : mode === "entrar" ? t("Entrar") : t("Crear cuenta")}
        </button>
      </form>
      {mode === "entrar" && (
        <p className="ap-account-small">
          <Link href="/aprende/cuenta/recuperar">{t("¿Olvidaste tu contraseña?")}</Link>
        </p>
      )}
    </AccountShell>
  );
}

function LangChoice({ value, onChange }: { value: Lang; onChange: (lang: Lang) => void }) {
  const { t } = useLang();
  return (
    <fieldset className="ap-field ap-choice">
      <legend>{t("Idioma del curso")}</legend>
      {(["es", "qu"] as const).map((code) => (
        <label key={code}>
          <input type="radio" name="idioma" value={code} checked={value === code} onChange={() => onChange(code)} />
          {code === "es" ? "Español" : "Quechua"}
        </label>
      ))}
    </fieldset>
  );
}

// --- Perfil ------------------------------------------------------------------------------------

const ROLES: Record<Perfil["rol"], string> = { alumno: "Alumno", docente: "Docente", admin: "Administrador" };

function Profile({ perfil, email }: { perfil: Perfil; email: string | null }) {
  const { t, setLang } = useLang();
  const { completed } = useProgress();
  const [apodo, setApodo] = useState(perfil.apodo);
  const [idioma, setIdioma] = useState<Lang>(perfil.idioma);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  // Se recalcula con cada cambio de progreso (pasar lo hecho sin cuenta también avisa).
  const guest = guestProgress();

  const done = readyLessons.filter((lesson) => completed.includes(lesson.slug)).length;
  const changed = apodo.trim() !== perfil.apodo || idioma !== perfil.idioma;

  const save = async (event: FormEvent) => {
    event.preventDefault();
    const supabase = getSupabase();
    const nombre = apodo.trim();
    if (!supabase || !nombre) return;
    setSaving(true);
    const { error } = await supabase.from("perfiles").update({ apodo: nombre, idioma }).eq("id", perfil.id);
    setSaving(false);
    if (error) return setStatus({ kind: "error", text: errorMessage(error) });
    setLang(idioma);
    await reloadPerfil();
    setStatus({ kind: "ok", text: "Guardado." });
  };

  return (
    <div className="ap-account-grid">
      <section className="ap-account-box">
        <h2>{t("Hola, {apodo}", { apodo: perfil.apodo })}</h2>
        <dl className="ap-account-facts">
          <dt>{t("Correo")}</dt>
          <dd>{email}</dd>
          <dt>{t("Rol")}</dt>
          <dd>{t(ROLES[perfil.rol])}</dd>
          <dt>{t("Lecciones completadas")}</dt>
          <dd>{done}/{readyLessons.length}</dd>
        </dl>
        {guest.length > 0 && (
          <div className="ap-account-import">
            <p>{t("En este navegador hay {n} lecciones hechas sin cuenta. ¿Son tuyas?", { n: guest.length })}</p>
            <button type="button" className="ap-button ap-button-small" onClick={() => void importGuestProgress()}>
              {t("Guardarlas en mi cuenta")}
            </button>
          </div>
        )}
        {(perfil.rol === "docente" || perfil.rol === "admin") && (
          <Link href="/aprende/docente" className="ap-button">{t("Panel del docente")}</Link>
        )}
      </section>

      <section className="ap-account-box">
        <h2>{t("Mis datos")}</h2>
        <form className="ap-form" onSubmit={save}>
          <label className="ap-field">
            <span>{t("Apodo")}</span>
            <input value={apodo} onChange={(e) => { setApodo(e.target.value); setStatus(null); }} maxLength={APODO_MAX} required />
          </label>
          <LangChoice value={idioma} onChange={(lang) => { setIdioma(lang); setStatus(null); }} />
          <Notice kind={status?.kind ?? "ok"}>{status && t(status.text)}</Notice>
          <button type="submit" className="ap-button ap-button-ghost" disabled={saving || !changed}>
            {saving ? t("Un momento…") : t("Guardar cambios")}
          </button>
        </form>
      </section>

      <JoinClassroom />

      <section className="ap-account-box">
        <h2>{t("Sesión")}</h2>
        <p className="ap-account-note">{t("Si usas una computadora de la escuela o de otra persona, cierra la sesión al terminar.")}</p>
        <button type="button" className="ap-button ap-button-ghost" onClick={() => void signOut()}>
          {t("Cerrar sesión")}
        </button>
      </section>
    </div>
  );
}

// --- Aulas -------------------------------------------------------------------------------------

type MyClassroom = { aula_id: string; aulas: { nombre: string } | null };

function JoinClassroom() {
  const { t } = useLang();
  const { user } = useAccount();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [rooms, setRooms] = useState<MyClassroom[] | null>(null);

  const load = async () => {
    const supabase = getSupabase();
    if (!supabase || !user) return;
    const { data } = await supabase
      .from("inscripciones")
      .select("aula_id, aulas(nombre)")
      .eq("alumno_id", user.id)
      .order("creado_en")
      .returns<MyClassroom[]>();
    setRooms(data ?? []);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const join = async (event: FormEvent) => {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.rpc("unirse_a_aula", { p_codigo: code.trim().toUpperCase() });
    setBusy(false);
    if (error) return setStatus({ kind: "error", text: errorMessage(error) });
    setCode("");
    setStatus({ kind: "ok", text: "¡Listo! Ya estás en el aula." });
    void load();
  };

  const leave = async (aulaId: string) => {
    const supabase = getSupabase();
    if (!supabase || !user || !window.confirm(t("¿Salir de esta aula? Tu docente ya no verá tu progreso."))) return;
    await supabase.from("inscripciones").delete().eq("aula_id", aulaId).eq("alumno_id", user.id);
    void load();
  };

  return (
    <section className="ap-account-box">
      <h2>{t("Mis aulas")}</h2>
      {rooms && rooms.length > 0 ? (
        <ul className="ap-account-list">
          {rooms.map((room) => (
            <li key={room.aula_id}>
              <span>{room.aulas?.nombre ?? "—"}</span>
              <button type="button" className="ap-link-button" onClick={() => void leave(room.aula_id)}>
                {t("Salir")}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        rooms && <p className="ap-account-note">{t("Todavía no estás en ninguna aula.")}</p>
      )}
      <form className="ap-form ap-form-row" onSubmit={join}>
        <label className="ap-field">
          <span>{t("Código del aula")}</span>
          <input
            value={code}
            onChange={(e) => { setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6)); setStatus(null); }}
            placeholder="ABC123"
            autoCapitalize="characters"
            autoComplete="off"
            spellCheck={false}
            pattern="[A-Z0-9]{6}"
            className="ap-code-input"
            required
          />
          <small>{t("Tu docente te da un código de 6 letras y números.")}</small>
        </label>
        <button type="submit" className="ap-button" disabled={busy || code.length !== 6}>
          {t("Unirme")}
        </button>
      </form>
      <Notice kind={status?.kind ?? "ok"}>{status && t(status.text)}</Notice>
    </section>
  );
}
