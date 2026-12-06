# Ardu · Electrónica con Arduino en quechua

**Ardu** es un aula virtual de clases de electrónica con Arduino, en quechua, para niños.

> Proyecto en desarrollo.

## Objetivo
Acercar la electrónica y la programación básica a niñas y niños quechuahablantes, con clases en su propio idioma, para que aprendan haciendo.

## Público
Niñas y niños, empezando desde cero.

## Idioma
Quechua, con apoyo en español.

## Contenido de las clases (en construcción)
- Qué es la electricidad y cómo funciona un circuito.
- Primeros pasos con la placa Arduino.
- Encender y hacer parpadear un LED.
- Leer un botón.
- Usar un sensor (por ejemplo, un potenciómetro).
- Armar los componentes sobre la placa paso a paso, de forma interactiva.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:3000 (te lleva a `/aprende`).

## Cuentas de alumnos (Supabase)

El curso funciona sin cuenta (el progreso queda en el navegador). Con las variables de Supabase,
además se puede crear una cuenta, entrar a un aula con un código y guardar el progreso en la nube.

1. La base se prepara una sola vez con `supabase/migrations/20261206000000_cuentas_alumnos.sql`
   (en Supabase → SQL Editor).
2. Copia `.env.example` como `.env.local` y pon la clave pública. Para Netlify, ver abajo.
3. Páginas: `/aprende/cuenta` (entrar, crear cuenta, perfil, aulas), `/aprende/cuenta/recuperar`,
   `/aprende/cuenta/nueva-clave` y `/aprende/docente` (panel del docente).

### Variables en Netlify

En Netlify → *Site configuration* → *Environment variables* → *Add a variable*, con alcance
*Builds* (o todos) y el mismo valor en todos los contextos:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://kzmgaxwsdcnpqsucevez.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | la clave `anon` o `publishable` de Supabase → Project Settings → API Keys |

Next.js las copia al código al compilar: después de agregarlas o cambiarlas hay que volver a
desplegar (*Deploys* → *Trigger deploy*). No uses la clave `service_role`/`secret`.

### Roles

Toda cuenta nueva es `alumno`. Para hacer docente a alguien, en el SQL Editor:

```sql
update perfiles set rol = 'docente'
where id = (select id from auth.users where email = 'correo@ejemplo.com');
```

(Un admin con sesión también puede usar la función `cambiar_rol`.)

## Dónde está cada cosa

- `src/app/aprende/` — páginas, lecciones y componentes del curso.
- `public/aprende/` — imágenes de la placa, modelos 3D (`.glb`) y miniaturas.
- `tools/blender/` — scripts de Blender que generan los modelos y renders
  (ver `tools/blender/README.md`).

El código del curso nació en el sitio de Quipu Labs (rama `claude/aprende-electronica`)
y aquí conserva su historial.

## Autor
Noe Calle · [Quipu Labs](https://quipulabs.io)
