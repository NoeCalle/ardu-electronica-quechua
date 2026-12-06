"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useState, type FormEvent } from "react";
import { modules, readyLessons } from "../lib/curriculum";
import { useAccount } from "../lib/account";
import { useLang } from "../lib/i18n";
import { errorMessage, getSupabase } from "../lib/supabase";
import AccountShell, { AccountsOff, Loading, Notice } from "./account-shell";

type Aula = { id: string; nombre: string; codigo: string; activa: boolean; docente_id: string };
type Alumno = { id: string; apodo: string; hechas: string[]; ultima: string | null };

const TOTAL = readyLessons.length;
const READY = new Set(readyLessons.map((lesson) => lesson.slug));

/** /aprende/docente: aulas del docente, su código y el progreso de sus alumnos. */
export default function TeacherPanel() {
  const { t } = useLang();
  const { enabled, ready, user, perfil } = useAccount();

  let body;
  if (!enabled) body = <AccountsOff />;
  else if (!ready || (user && !perfil)) body = <Loading />;
  else if (!user)
    body = (
      <>
        <p className="ap-account-note">{t("Entra con tu cuenta de docente para ver tus aulas.")}</p>
        <Link href="/aprende/cuenta" className="ap-button">{t("Entrar")}</Link>
      </>
    );
  else if (perfil!.rol === "alumno")
    body = (
      <p className="ap-account-note">
        {t("Este panel es para docentes. Si enseñas este curso, pide a quien administra el sitio que cambie tu cuenta a docente.")}
      </p>
    );
  else body = <Classrooms userId={user.id} />;

  return (
    <AccountShell title={t("Panel del docente")} wide>
      {body}
    </AccountShell>
  );
}

function Classrooms({ userId }: { userId: string }) {
  const { t } = useLang();
  const [aulas, setAulas] = useState<Aula[] | null>(null);
  const [nombre, setNombre] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { data, error } = await supabase
      .from("aulas")
      .select("id, nombre, codigo, activa, docente_id")
      .eq("docente_id", userId)
      .order("creado_en", { ascending: false });
    if (error) setError(errorMessage(error));
    setAulas(data ?? []);
  }, [userId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const create = async (event: FormEvent) => {
    event.preventDefault();
    const supabase = getSupabase();
    if (!supabase || !nombre.trim()) return;
    setBusy(true);
    setError("");
    const { error } = await supabase.from("aulas").insert({ nombre: nombre.trim().slice(0, 80), docente_id: userId });
    setBusy(false);
    if (error) return setError(errorMessage(error));
    setNombre("");
    void load();
  };

  return (
    <div className="ap-teacher">
      <form className="ap-form ap-form-row ap-account-box" onSubmit={create}>
        <label className="ap-field">
          <span>{t("Nombre del aula nueva")}</span>
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={80} placeholder={t("Por ejemplo: 5.º grado A")} required />
        </label>
        <button type="submit" className="ap-button" disabled={busy}>
          {t("Crear aula")}
        </button>
      </form>
      <Notice kind="error">{error && t(error)}</Notice>
      {!aulas ? (
        <Loading />
      ) : aulas.length === 0 ? (
        <p className="ap-account-note">{t("Todavía no tienes aulas. Crea una y comparte su código con tus alumnos.")}</p>
      ) : (
        aulas.map((aula) => <Classroom key={aula.id} aula={aula} onChange={load} />)
      )}
    </div>
  );
}

function Classroom({ aula, onChange }: { aula: Aula; onChange: () => void }) {
  const { t, loc } = useLang();
  const [alumnos, setAlumnos] = useState<Alumno[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    const { data: rows } = await supabase
      .from("inscripciones")
      .select("alumno_id, perfiles(apodo)")
      .eq("aula_id", aula.id)
      .returns<{ alumno_id: string; perfiles: { apodo: string } | null }[]>();
    const ids = (rows ?? []).map((row) => row.alumno_id);
    const { data: progreso } = ids.length
      ? await supabase
          .from("progreso")
          .select("alumno_id, leccion_slug, completada_en")
          .in("alumno_id", ids)
          .returns<{ alumno_id: string; leccion_slug: string; completada_en: string }[]>()
      : { data: [] };
    const list = (rows ?? []).map((row) => {
      const mine = (progreso ?? []).filter((item) => item.alumno_id === row.alumno_id && READY.has(item.leccion_slug));
      const ultima = mine.map((item) => item.completada_en).sort().at(-1) ?? null;
      return { id: row.alumno_id, apodo: row.perfiles?.apodo ?? "—", hechas: mine.map((item) => item.leccion_slug), ultima };
    });
    list.sort((a, b) => a.apodo.localeCompare(b.apodo, "es"));
    setAlumnos(list);
  }, [aula.id]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  const toggle = async () => {
    await getSupabase()?.from("aulas").update({ activa: !aula.activa }).eq("id", aula.id);
    onChange();
  };

  const remove = async (alumno: Alumno) => {
    if (!window.confirm(t("¿Quitar a {apodo} de esta aula?", { apodo: alumno.apodo }))) return;
    await getSupabase()?.from("inscripciones").delete().eq("aula_id", aula.id).eq("alumno_id", alumno.id);
    void load();
  };

  const localModules = loc(modules);

  return (
    <section className="ap-account-box ap-classroom">
      <div className="ap-classroom-head">
        <div>
          <h2>{aula.nombre}</h2>
          <p className="ap-account-note">
            {aula.activa
              ? t("Comparte este código para que tus alumnos se unan:")
              : t("Aula cerrada: nadie más puede unirse con el código.")}
          </p>
        </div>
        <p className={`ap-classroom-code${aula.activa ? "" : " is-off"}`} aria-label={t("Código del aula")}>
          {aula.codigo}
        </p>
      </div>
      <div className="ap-classroom-actions">
        <button type="button" className="ap-button ap-button-ghost ap-button-small" onClick={() => void navigator.clipboard?.writeText(aula.codigo)}>
          {t("Copiar código")}
        </button>
        <button type="button" className="ap-button ap-button-ghost ap-button-small" onClick={() => void toggle()}>
          {aula.activa ? t("Cerrar inscripciones") : t("Abrir inscripciones")}
        </button>
        <button type="button" className="ap-button ap-button-ghost ap-button-small" onClick={() => void load()}>
          {t("Actualizar")}
        </button>
      </div>

      {!alumnos ? (
        <Loading />
      ) : alumnos.length === 0 ? (
        <p className="ap-account-note">{t("Todavía no hay alumnos en esta aula.")}</p>
      ) : (
        <div className="ap-table-wrap">
          <table className="ap-table">
            <thead>
              <tr>
                <th>{t("Alumno")}</th>
                <th>{t("Lecciones")}</th>
                <th>{t("Última lección")}</th>
                <th aria-label={t("Acciones")} />
              </tr>
            </thead>
            <tbody>
              {alumnos.map((alumno) => (
                <Fragment key={alumno.id}>
                  <tr>
                    <td>
                      <button type="button" className="ap-link-button" aria-expanded={open === alumno.id} onClick={() => setOpen(open === alumno.id ? null : alumno.id)}>
                        {alumno.apodo}
                      </button>
                    </td>
                    <td>
                      <span className="ap-meter" aria-hidden>
                        <span style={{ width: `${(alumno.hechas.length / TOTAL) * 100}%` }} />
                      </span>
                      {alumno.hechas.length}/{TOTAL}
                    </td>
                    <td>{alumno.ultima ? new Date(alumno.ultima).toLocaleDateString("es-PE") : "—"}</td>
                    <td>
                      <button type="button" className="ap-link-button" onClick={() => void remove(alumno)}>
                        {t("Quitar")}
                      </button>
                    </td>
                  </tr>
                  {open === alumno.id && (
                    <tr className="ap-table-detail">
                      <td colSpan={4}>
                        <ul>
                          {localModules.map((module) => {
                            const ready = module.lessons.filter((lesson) => READY.has(lesson.slug));
                            if (ready.length === 0) return null;
                            const done = ready.filter((lesson) => alumno.hechas.includes(lesson.slug)).length;
                            return (
                              <li key={module.id}>
                                <span className="ap-table-count">{done}/{ready.length}</span>
                                <span>{module.title}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
