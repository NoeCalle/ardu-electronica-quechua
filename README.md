# Aprende electrónica

Curso interactivo de electrónica: de la placa madre de una computadora a los
fundamentos de electricidad y las simulaciones con Arduino.

Este repo nació del sitio de Quipu Labs (`NoeCalle/quipulabs`, rama
`claude/aprende-electronica`) y conserva el historial de los archivos del curso.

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
