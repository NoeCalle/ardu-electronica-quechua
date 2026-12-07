# Pruebas del curso «Aprende electrónica»

Programas de Playwright para revisar `/aprende` en un navegador de verdad. No son pruebas
unitarias: abren la web ya compilada y miran lo que vería una persona.

## Preparar

```bash
npm run build && npx tsc --noEmit   # debe compilar sin errores
npx eslint src/app/aprende          # se esperan 0 errores y 9 avisos de no-img-element
npx next start -p 3100 &            # las pruebas usan el puerto 3100
```

Hace falta `playwright` con Chromium instalado. Las capturas `.png` se guardan en esta carpeta y
git las ignora.

## Programas

| Programa   | Qué revisa                                                                                           | Uso                                                            |
| ---------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `qu.js`    | Lecciones en quechua, en computadora y celular: textos sin traducir (`MISSING`), desbordes y errores | `node tools/pruebas/qu.js <slug> [<slug>…]`                    |
| `fit.js`   | Que el simulador quepa en su recuadro, en español y quechua, computadora y celular                   | `node tools/pruebas/fit.js <slug> [<slug>…]`                   |
| `home.js`  | Portada: desbordes, filtros de proyectos y textos sin traducir                                       | `node tools/pruebas/home.js`                                   |
| `flags.js` | Que el primer reto de las 12 lecciones avanzadas se pueda resolver                                   | `node tools/pruebas/flags.js`                                  |
| `retos.js` | Que los retos de las primeras lecciones se puedan resolver                                           | `node tools/pruebas/retos.js`                                  |
| `armar.js` | El modo «armar» paso a paso de las lecciones con circuito                                            | `node tools/pruebas/armar.js`                                  |
| `view.js`  | Visor 3D de la biblioteca de piezas (captura por pieza)                                              | `node tools/pruebas/view.js "Arduino Uno" "Relé"`              |
| `sheet.py` | Hoja con las miniaturas de las piezas, para compararlas de un vistazo                                | `python3 tools/pruebas/sheet.py hoja.png arduino-uno rele led` |
| `cuentas.js` | Registro, perfil, unirse a un aula, panel del docente y recuperar contraseña, con un Supabase simulado | ver nota abajo |
| `cuentas-qu.js` | Textos sin traducir en las páginas de cuenta, en quechua | ver nota abajo |

El `slug` es el nombre del archivo de la lección en `src/app/aprende/lib/lessons/` sin `.ts`
(por ejemplo `proyecto-incubadora`).

Resultado esperado en `qu.js` y `home.js`: `MISSING 0` y `errors []`.

Los retos de las 16 lecciones de proyectos (`proyecto-*`) todavía no tienen prueba automática.

Las pruebas de cuentas no usan el Supabase real: `cuentas-mock.js` responde como Supabase. Compila con
`NEXT_PUBLIC_SUPABASE_URL=http://sb.test NEXT_PUBLIC_SUPABASE_ANON_KEY=anon-test npm run build`, levanta
el servidor en el puerto 3100 y corre `node tools/pruebas/cuentas.js` (resultado esperado: solo `OK`)
y `node tools/pruebas/cuentas-qu.js` (`MISSING 0`). Después vuelve a compilar sin esas variables.
