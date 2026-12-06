-- Ardu · Aprende electrónica: cuentas de alumnos, aulas, inscripción y progreso.
-- Proyecto Supabase «aprende» (kzmgaxwsdcnpqsucevez). Solo usa funciones del plan Free.
-- Se puede ejecutar más de una vez sin duplicar nada.
-- Datos personales mínimos: solo un apodo y el idioma. El correo queda en auth.users.

begin;

-- 1. Roles --------------------------------------------------------------------
do $$ begin
  create type public.rol_usuario as enum ('alumno', 'docente', 'admin');
exception when duplicate_object then null; end $$;

-- Esquema privado para funciones de ayuda: no se expone por la API.
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

-- 2. Perfiles -----------------------------------------------------------------
create table if not exists public.perfiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  apodo       text not null default 'Alumno' check (char_length(apodo) between 1 and 40),
  idioma      text not null default 'es' check (idioma in ('es', 'qu')),
  rol         public.rol_usuario not null default 'alumno',
  creado_en   timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);
comment on table public.perfiles is 'Un perfil por cuenta. Solo apodo e idioma: no guardar nombres completos, edad ni escuela de niños.';

-- Funciones de ayuda (security definer para no caer en recursión de RLS).
create or replace function private.mi_rol()
returns public.rol_usuario
language sql stable security definer set search_path = ''
as $$ select rol from public.perfiles where id = (select auth.uid()) $$;

create or replace function private.es_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce(private.mi_rol() = 'admin', false) $$;

create or replace function private.es_docente()
returns boolean
language sql stable security definer set search_path = ''
as $$ select coalesce(private.mi_rol() in ('docente', 'admin'), false) $$;

-- Trigger al registrarse: siempre crea un alumno. El rol NUNCA se toma de los
-- metadatos que manda el navegador; solo el apodo y el idioma.
create or replace function private.crear_perfil()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_apodo  text := left(nullif(btrim(new.raw_user_meta_data ->> 'apodo'), ''), 40);
  v_idioma text := new.raw_user_meta_data ->> 'idioma';
begin
  insert into public.perfiles (id, apodo, idioma, rol)
  values (
    new.id,
    coalesce(v_apodo, 'Alumno'),
    case when v_idioma in ('es', 'qu') then v_idioma else 'es' end,
    'alumno'
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists al_registrarse on auth.users;
create trigger al_registrarse
  after insert on auth.users
  for each row execute function private.crear_perfil();

-- Nadie cambia su propio rol: el rol solo cambia con private.es_admin() vía
-- public.cambiar_rol, o desde el panel/SQL (rol postgres o service_role).
create or replace function private.proteger_rol()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if new.rol is distinct from old.rol
     and coalesce(current_setting('app.cambio_rol_autorizado', true), '') <> 'si'
     and (select auth.role()) in ('anon', 'authenticated') then
    raise exception 'No se puede cambiar el rol desde la aplicación';
  end if;
  new.id := old.id;
  new.creado_en := old.creado_en;
  new.actualizado_en := now();
  return new;
end $$;

drop trigger if exists proteger_rol on public.perfiles;
create trigger proteger_rol
  before update on public.perfiles
  for each row execute function private.proteger_rol();

-- 3. Catálogo de lecciones (los slugs de src/app/aprende/lib/curriculum.ts) ---
create table if not exists public.lecciones (
  slug         text primary key,
  modulo       text not null,
  orden        integer not null,
  es_proyecto  boolean not null default false,
  titulo       text not null
);

-- 4. Aulas (grupos de un docente) e inscripciones ----------------------------
create table if not exists public.aulas (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null check (char_length(nombre) between 1 and 80),
  docente_id  uuid not null references public.perfiles (id) on delete cascade,
  codigo      text not null unique default upper(substr(md5(gen_random_uuid()::text), 1, 6)),
  activa      boolean not null default true,
  creado_en   timestamptz not null default now()
);
create index if not exists aulas_docente_idx on public.aulas (docente_id);

create table if not exists public.inscripciones (
  aula_id     uuid not null references public.aulas (id) on delete cascade,
  alumno_id   uuid not null references public.perfiles (id) on delete cascade,
  creado_en   timestamptz not null default now(),
  primary key (aula_id, alumno_id)
);
create index if not exists inscripciones_alumno_idx on public.inscripciones (alumno_id);

create or replace function private.es_docente_de_aula(p_aula uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.aulas a
                 where a.id = p_aula and a.docente_id = (select auth.uid()))
$$;

create or replace function private.es_mi_alumno(p_alumno uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.inscripciones i
                 join public.aulas a on a.id = i.aula_id
                 where i.alumno_id = p_alumno and a.docente_id = (select auth.uid()))
$$;

-- 5. Progreso por lección -----------------------------------------------------
create table if not exists public.progreso (
  alumno_id      uuid not null references public.perfiles (id) on delete cascade,
  leccion_slug   text not null references public.lecciones (slug) on update cascade,
  completada_en  timestamptz not null default now(),
  primary key (alumno_id, leccion_slug)
);
create index if not exists progreso_leccion_idx on public.progreso (leccion_slug);

-- 6. Permisos de tabla (además de RLS) ----------------------------------------
revoke all on public.perfiles, public.lecciones, public.aulas, public.inscripciones, public.progreso from anon, authenticated;
grant select on public.lecciones to anon, authenticated;
grant select on public.perfiles to authenticated;
grant update (apodo, idioma) on public.perfiles to authenticated;   -- nunca "rol"
grant select, insert, delete on public.aulas to authenticated;
grant update (nombre, activa) on public.aulas to authenticated;
grant select, delete on public.inscripciones to authenticated;       -- unirse: solo con unirse_a_aula()
grant select, insert, delete on public.progreso to authenticated;

grant execute on function private.mi_rol(), private.es_admin(), private.es_docente(),
  private.es_docente_de_aula(uuid), private.es_mi_alumno(uuid) to authenticated;
revoke execute on function private.crear_perfil(), private.proteger_rol() from public, anon, authenticated;

-- 7. RLS ------------------------------------------------------------------------
alter table public.perfiles      enable row level security;
alter table public.lecciones     enable row level security;
alter table public.aulas         enable row level security;
alter table public.inscripciones enable row level security;
alter table public.progreso      enable row level security;

drop policy if exists "perfiles: ver" on public.perfiles;
create policy "perfiles: ver" on public.perfiles for select to authenticated
  using (id = (select auth.uid()) or (select private.es_admin()) or private.es_mi_alumno(id));

drop policy if exists "perfiles: editar el mío" on public.perfiles;
create policy "perfiles: editar el mío" on public.perfiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

drop policy if exists "lecciones: todos leen" on public.lecciones;
create policy "lecciones: todos leen" on public.lecciones for select to anon, authenticated using (true);

drop policy if exists "aulas: ver" on public.aulas;
create policy "aulas: ver" on public.aulas for select to authenticated
  using (docente_id = (select auth.uid())
         or (select private.es_admin())
         or exists (select 1 from public.inscripciones i
                    where i.aula_id = aulas.id and i.alumno_id = (select auth.uid())));

drop policy if exists "aulas: crear (docente)" on public.aulas;
create policy "aulas: crear (docente)" on public.aulas for insert to authenticated
  with check (docente_id = (select auth.uid()) and (select private.es_docente()));

drop policy if exists "aulas: editar (su docente)" on public.aulas;
create policy "aulas: editar (su docente)" on public.aulas for update to authenticated
  using (docente_id = (select auth.uid()) or (select private.es_admin()))
  with check (docente_id = (select auth.uid()) or (select private.es_admin()));

drop policy if exists "aulas: borrar (su docente)" on public.aulas;
create policy "aulas: borrar (su docente)" on public.aulas for delete to authenticated
  using (docente_id = (select auth.uid()) or (select private.es_admin()));

drop policy if exists "inscripciones: ver" on public.inscripciones;
create policy "inscripciones: ver" on public.inscripciones for select to authenticated
  using (alumno_id = (select auth.uid()) or private.es_docente_de_aula(aula_id) or (select private.es_admin()));

drop policy if exists "inscripciones: salir o quitar" on public.inscripciones;
create policy "inscripciones: salir o quitar" on public.inscripciones for delete to authenticated
  using (alumno_id = (select auth.uid()) or private.es_docente_de_aula(aula_id) or (select private.es_admin()));

drop policy if exists "progreso: ver" on public.progreso;
create policy "progreso: ver" on public.progreso for select to authenticated
  using (alumno_id = (select auth.uid()) or private.es_mi_alumno(alumno_id) or (select private.es_admin()));

drop policy if exists "progreso: marcar el mío" on public.progreso;
create policy "progreso: marcar el mío" on public.progreso for insert to authenticated
  with check (alumno_id = (select auth.uid()));

drop policy if exists "progreso: borrar el mío" on public.progreso;
create policy "progreso: borrar el mío" on public.progreso for delete to authenticated
  using (alumno_id = (select auth.uid()));

-- 8. Funciones que llama el sitio (RPC) ---------------------------------------
-- Un alumno entra a un aula con el código que le da su docente.
create or replace function public.unirse_a_aula(p_codigo text)
returns uuid
language plpgsql security definer set search_path = ''
as $$
declare v_aula uuid;
begin
  if (select auth.uid()) is null then raise exception 'Debes iniciar sesión'; end if;
  select id into v_aula from public.aulas
   where codigo = upper(btrim(p_codigo)) and activa;
  if v_aula is null then raise exception 'Código de aula no válido'; end if;
  insert into public.inscripciones (aula_id, alumno_id)
  values (v_aula, (select auth.uid())) on conflict do nothing;
  return v_aula;
end $$;

-- Solo un admin cambia roles (p. ej., convertir a una persona en docente).
create or replace function public.cambiar_rol(p_usuario uuid, p_rol public.rol_usuario)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not private.es_admin() then raise exception 'Solo un admin puede cambiar roles'; end if;
  if p_usuario = (select auth.uid()) then raise exception 'No puedes cambiar tu propio rol'; end if;
  perform set_config('app.cambio_rol_autorizado', 'si', true);
  update public.perfiles set rol = p_rol where id = p_usuario;
  if not found then raise exception 'Usuario no encontrado'; end if;
  perform set_config('app.cambio_rol_autorizado', '', true);
end $$;

revoke execute on function public.unirse_a_aula(text), public.cambiar_rol(uuid, public.rol_usuario) from public, anon;
grant execute on function public.unirse_a_aula(text), public.cambiar_rol(uuid, public.rol_usuario) to authenticated;

-- 9. Catálogo: las 46 lecciones -------------------------------------------------
insert into public.lecciones (slug, modulo, orden, es_proyecto, titulo) values
  ('conoce-la-placa-madre', 'placa', 1, false, 'Conoce la placa madre'),
  ('el-camino-de-la-energia', 'placa', 2, false, 'El camino de la energía'),
  ('voltaje-corriente-resistencia', 'electricidad', 3, false, 'Voltaje, corriente y resistencia'),
  ('serie-y-paralelo', 'electricidad', 4, false, 'Serie y paralelo'),
  ('potencia-y-calor', 'electricidad', 5, false, 'Potencia y calor'),
  ('resistencias', 'componentes', 6, false, 'Resistencias'),
  ('condensadores', 'componentes', 7, false, 'Condensadores'),
  ('diodos-y-leds', 'componentes', 8, false, 'Diodos y LEDs'),
  ('transistores', 'componentes', 9, false, 'Transistores'),
  ('la-protoboard', 'taller', 10, false, 'La protoboard'),
  ('el-multimetro', 'taller', 11, false, 'El multímetro'),
  ('divisor-de-voltaje', 'taller', 12, false, 'El divisor de voltaje'),
  ('proyecto-pila-de-papas', 'proyectos-basico', 13, true, 'Proyecto: pila de papas'),
  ('proyecto-maceta-que-avisa', 'proyectos-basico', 14, true, 'Proyecto: la maceta que avisa'),
  ('proyecto-luz-de-noche', 'proyectos-basico', 15, true, 'Proyecto: luz de noche automática'),
  ('senales-digitales', 'digital', 16, false, 'Señales digitales'),
  ('compuertas-logicas', 'digital', 17, false, 'Compuertas lógicas'),
  ('el-microcontrolador', 'digital', 18, false, 'El microcontrolador'),
  ('conoce-el-arduino', 'arduino', 19, false, 'Conoce el Arduino'),
  ('parpadea-un-led', 'arduino', 20, false, 'Parpadea un LED'),
  ('pulsa-un-boton', 'arduino', 21, false, 'Pulsa un botón'),
  ('lee-un-sensor', 'arduino', 22, false, 'Lee un sensor'),
  ('regula-con-pwm', 'control', 23, false, 'Regula con PWM'),
  ('proyecto-semaforo', 'control', 24, true, 'Proyecto: semáforo'),
  ('proyecto-dado-electronico', 'proyectos-arduino', 25, true, 'Proyecto: dado electrónico'),
  ('proyecto-juego-de-reflejos', 'proyectos-arduino', 26, true, 'Proyecto: ¿quién es más rápido?'),
  ('proyecto-piano-de-papas', 'proyectos-arduino', 27, true, 'Proyecto: piano de papas'),
  ('proyecto-alarma-de-helada', 'proyectos-arduino', 28, true, 'Proyecto: alarma de helada'),
  ('proyecto-contador-de-alpacas', 'proyectos-arduino', 29, true, 'Proyecto: contador de alpacas'),
  ('temperatura-y-humedad', 'sensores', 30, false, 'Temperatura y humedad'),
  ('humedad-del-suelo', 'sensores', 31, false, 'Humedad del suelo'),
  ('luz-y-distancia', 'sensores', 32, false, 'Luz y distancia'),
  ('reles-y-bombas', 'actuadores', 33, false, 'Relés y bombas'),
  ('motores-y-servos', 'actuadores', 34, false, 'Motores y servos'),
  ('sonidos-y-pantallas', 'actuadores', 35, false, 'Sonidos y pantallas'),
  ('energia-solar', 'energia-datos', 36, false, 'Energía solar y baterías'),
  ('guardar-datos', 'energia-datos', 37, false, 'Guardar y enviar datos'),
  ('proyecto-fitotoldo', 'proyectos-sierra', 38, true, 'Proyecto: fitotoldo inteligente'),
  ('proyecto-riego-automatico', 'proyectos-sierra', 39, true, 'Proyecto: riego que no desperdicia'),
  ('proyecto-bebedero-automatico', 'proyectos-sierra', 40, true, 'Proyecto: bebedero para cuyes y gallinas'),
  ('proyecto-puerta-del-gallinero', 'proyectos-sierra', 41, true, 'Proyecto: puerta del gallinero'),
  ('proyecto-incubadora', 'proyectos-sierra', 42, true, 'Proyecto: incubadora de huevos'),
  ('proyecto-estacion-del-clima', 'proyectos-sierra', 43, true, 'Proyecto: estación del clima de la chacra'),
  ('proyecto-vigia-del-reservorio', 'proyectos-sierra', 44, true, 'Proyecto: vigía del reservorio'),
  ('proyecto-carrito-esquiva', 'proyectos-mas', 45, true, 'Proyecto: carrito que esquiva'),
  ('proyecto-lampara-solar', 'proyectos-mas', 46, true, 'Proyecto: lámpara solar para estudiar')
on conflict (slug) do update set modulo = excluded.modulo, orden = excluded.orden,
  es_proyecto = excluded.es_proyecto, titulo = excluded.titulo;

commit;
