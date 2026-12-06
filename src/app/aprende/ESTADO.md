# Estado del curso «Aprende electrónica»

Nota de traspaso para continuar el trabajo en otra conversación. El curso vive en su propio repositorio,
`NoeCalle/ardu-electronica-quechua` (rama `main`). La rama `claude/aprende-electronica` de `quipulabs`
quedó como copia antigua: ya no se trabaja ahí.

## Qué hay

- 46 lecciones en `lib/lessons/`, ordenadas en módulos en `lib/curriculum.ts`. Cada una tiene teoría,
  piezas, retos, preguntas y un simulador (`components/*-simulator.tsx`, registrados en
  `components/workspace.tsx`).
- 16 de esas lecciones son proyectos (`proyecto-*`), enlazados desde las tarjetas de `lib/projects.ts`.
- Biblioteca de 38 piezas en 3D (`public/aprende/models/`, catálogo en `lib/models.ts`), generadas con
  Blender desde `tools/blender/` (ver su README).
- Multímetro y osciloscopio virtuales (`components/instruments.tsx`): botones en la cabecera de cada
  simulador con circuito. El alumno toca un punto del esquema para poner las puntas; el multímetro
  marca el voltaje entre dos puntos (el promedio si la señal es rápida, como el PWM) y el osciloscopio
  dibuja el voltaje en el tiempo de uno o dos puntos, con disparo y escalas que se ajustan solas.
  Cada simulador declara sus puntos con `<ProbePoints>` al final de su SVG: voltaje respecto a GND,
  como número o como función del tiempo (`pwmWave`, `toneWave`, `dhtWave`). Sin puntos (y sin
  botones): placa madre, resistencias, señales digitales, Arduino, multímetro (ya tiene el suyo),
  protoboard, guardar datos, carrito y lámpara solar.
- Todo el curso en español y en quechua chanka (Ayacucho): diccionarios en `lib/qu/`, reglas y
  términos en `lib/qu/GLOSARIO.md`.
- Pruebas en navegador en `tools/pruebas/` (ver su README).
- Cuentas con Supabase (proyecto «aprende»): registro, perfil, aulas con código, panel del docente y
  progreso guardado en la tabla `progreso`. Esquema en `supabase/migrations/`, cliente en
  `lib/supabase.ts`, `lib/account.ts` y `lib/progress.ts`. Sin las variables `NEXT_PUBLIC_SUPABASE_*`
  el curso funciona como antes, solo en el navegador. Ver «Cuentas de alumnos» en el README.

## Cómo se trabaja

- Leer `AGENTS.md`: este Next.js tiene cambios; consultar `node_modules/next/dist/docs/` antes de
  escribir código.
- Público: niñas, niños y jóvenes de la sierra que quizá no pueden comprar las piezas. Lenguaje
  sencillo, ejemplos del campo y piezas lo más parecidas posible a las reales.
- Una lección nueva: archivo en `lib/lessons/`, simulador en `components/`, alta en
  `lib/curriculum.ts` y `components/workspace.tsx`, sus puntos de medida (`<ProbePoints>`), y su diccionario en `lib/qu/` (la clave es el
  texto exacto en español) sumado en `lib/qu/index.ts`.
- Antes de subir: compilar, revisar tipos y pasar `qu.js`, `fit.js` y `home.js`.

## Pendiente

1. **Revisión del quechua por una persona hablante de quechua chanka.** La traducción la hizo una IA.
   Se comprobó la ortografía y los sufijos, no que suene natural. Hay muchos términos nuevos en los
   proyectos.
2. **Probar en un celular real.** Solo se simuló el tamaño de pantalla.
3. **Probar los programas de Arduino en una placa real.** Ninguno se ha compilado ni cargado.
4. **Vista previa del sitio:** falta decidir cómo publicarlo desde el repositorio propio.
5. **Retos de los 16 proyectos:** no hay prueba automática de que cada uno se pueda resolver.
6. **Cuentas:** probadas solo con un Supabase simulado (`tools/pruebas/cuentas.js`). Falta probarlas
   con el proyecto real y decidir el envío de correos (el correo gratis de Supabase solo llega al
   equipo del proyecto). Los textos de cuenta en quechua también necesitan revisión.

## Límites conocidos

- Las piezas 3D no tienen texturas y algunos detalles se modelaron de memoria: el servo es opaco, la
  tapa del pulsador es oscura y los chips no llevan texto.
- Pila de papas: con 4 papas crudas el LED apenas brilla y solo se ve a oscuras (la lección lo dice).
- Carrito esquiva-obstáculos: en quechua el simulador es alto y depende del ajuste automático de
  tamaño de `SimFrame`.
- El DHT11 no mide bajo cero ni con precisión: las lecciones que lo usan lo advierten.
