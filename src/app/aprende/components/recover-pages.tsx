"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { finishRecovery, useAccount } from "../lib/account";
import { useLang } from "../lib/i18n";
import { errorMessage, getSupabase } from "../lib/supabase";
import AccountShell, { AccountsOff, Loading, Notice } from "./account-shell";

/** /aprende/cuenta/recuperar: pide el correo y manda el enlace para cambiar la contraseña. */
export function RecoverPage() {
  const { t } = useLang();
  const { enabled } = useAccount();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/aprende/cuenta/nueva-clave`,
    });
    setBusy(false);
    if (error) return setError(errorMessage(error));
    setSent(true);
  };

  return (
    <AccountShell title={t("Recuperar contraseña")}>
      {!enabled ? (
        <AccountsOff />
      ) : sent ? (
        <p className="ap-account-note">
          {t("Si {correo} tiene una cuenta, te llegará un correo con un enlace para poner una contraseña nueva. Revisa también la carpeta de spam.", { correo: email.trim() })}
        </p>
      ) : (
        <form className="ap-form" onSubmit={submit}>
          <p className="ap-account-note">{t("Escribe el correo de tu cuenta y te enviaremos un enlace para poner una contraseña nueva.")}</p>
          <label className="ap-field">
            <span>{t("Correo")}</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" required />
          </label>
          <Notice kind="error">{error && t(error)}</Notice>
          <button type="submit" className="ap-button" disabled={busy}>
            {busy ? t("Un momento…") : t("Enviar enlace")}
          </button>
        </form>
      )}
      <p className="ap-account-small">
        <Link href="/aprende/cuenta">{t("Volver a entrar")}</Link>
      </p>
    </AccountShell>
  );
}

/** /aprende/cuenta/nueva-clave: el enlace del correo abre esta página con una sesión temporal. */
export function NewPasswordPage() {
  const { t } = useLang();
  const router = useRouter();
  const { enabled, ready, user } = useAccount();
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase) return;
    if (password !== repeat) return setError("Las dos contraseñas no son iguales.");
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(errorMessage(error));
    finishRecovery();
    router.push("/aprende/cuenta");
  };

  let body;
  if (!enabled) body = <AccountsOff />;
  else if (!ready) body = <Loading />;
  else if (!user)
    body = (
      <>
        <p className="ap-account-note">{t("El enlace ya no sirve o venció. Pide otro.")}</p>
        <Link href="/aprende/cuenta/recuperar" className="ap-button">{t("Pedir otro enlace")}</Link>
      </>
    );
  else
    body = (
      <form className="ap-form" onSubmit={submit}>
        <label className="ap-field">
          <span>{t("Contraseña nueva")}</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password" minLength={8} required />
          <small>{t("Al menos 8 letras y números.")}</small>
        </label>
        <label className="ap-field">
          <span>{t("Repite la contraseña")}</span>
          <input type="password" value={repeat} onChange={(e) => setRepeat(e.target.value)} autoComplete="new-password" minLength={8} required />
        </label>
        <Notice kind="error">{error && t(error)}</Notice>
        <button type="submit" className="ap-button" disabled={busy}>
          {busy ? t("Un momento…") : t("Guardar contraseña")}
        </button>
      </form>
    );

  return <AccountShell title={t("Contraseña nueva")}>{body}</AccountShell>;
}
