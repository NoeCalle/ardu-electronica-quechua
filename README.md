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

## Dónde está cada cosa

- `src/app/aprende/` — páginas, lecciones y componentes del curso.
- `public/aprende/` — imágenes de la placa, modelos 3D (`.glb`) y miniaturas.
- `tools/blender/` — scripts de Blender que generan los modelos y renders
  (ver `tools/blender/README.md`).

El código del curso nació en el sitio de Quipu Labs (rama `claude/aprende-electronica`)
y aquí conserva su historial.

## Autor
Noe Calle · [Quipu Labs](https://quipulabs.io)
