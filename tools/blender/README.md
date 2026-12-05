# Modelos 3D de Aprende electrónica

Las imágenes de la placa y los modelos de las piezas se generan con Blender, sin interfaz,
a partir de scripts. Nada se modela a mano: para cambiar algo, se edita el script y se vuelve a generar.

## Preparación

```bash
python3 -m venv .blender-venv
.blender-venv/bin/pip install bpy   # Blender como módulo de Python (probado con 5.3)
```

## La placa (imágenes)

`render_board.py` construye la placa a partir de `src/app/aprende/lib/board.ts` y la renderiza en las
cuatro vistas del visor. La cámara reproduce la proyección de `iso-board.tsx`, así que los puntos,
las etiquetas y el flujo de energía quedan alineados sobre la imagen.

```bash
node tools/blender/export-board.mjs /tmp/board.json
.blender-venv/bin/python tools/blender/render_board.py /tmp/board.json public/aprende/board
```

Genera `public/aprende/board-0.webp` … `board-3.webp` (unos 2 minutos por vista en CPU).
Si cambian `PAD` o `MAX_HEIGHT` en `iso-board.tsx`, hay que cambiarlos también en el script.

## La biblioteca de piezas (modelos para el visor 3D)

Todas las piezas sueltas salen de una sola biblioteca:

- `partlib.py`: funciones comunes (cajas, cilindros, patas, texto, cortes, exportar y miniatura).
- `partlib.py` también trae `lathe` (sólidos torneados), `prism` + `arc` (siluetas extruidas) y `torus`.
- `parts_<familia>.py`: una función por pieza, a escala real en milímetros, registrada con `@part("id")`.
  Familias: `componentes`, `varios`, `placa`, `arduino`, `sensores` y `actuadores`. `parts.py` las reúne.
  Hay bloques reutilizables (`dip`, `pin_header`, `tact`, `smd_cap`) con los que se arman piezas más
  grandes: el Arduino Uno reutiliza el chip DIP, el pulsador y los condensadores.
- `build_library.py`: genera por cada pieza `<id>.glb` (modelo) y `<id>.webp` (miniatura).

```bash
.blender-venv/bin/python tools/blender/build_library.py --list
.blender-venv/bin/python tools/blender/build_library.py public/aprende/models             # todas (~4 min)
.blender-venv/bin/python tools/blender/build_library.py public/aprende/models led motor   # solo algunas
```

La RAM tiene su propio script, anterior a la biblioteca:

```bash
.blender-venv/bin/python tools/blender/build_ram.py public/aprende/models/ram.glb
.blender-venv/bin/python tools/blender/thumbnail.py public/aprende/models/ram.glb
```

### Añadir una pieza

1. Escribir su función en `parts.py` con `@part("mi-pieza")` (o `view="top"` si es plana).
2. Generarla con `build_library.py public/aprende/models mi-pieza`.
3. Registrarla en `src/app/aprende/lib/models.ts` con nombre, grupo y notas. Con eso ya aparece
   en la galería de Piezas.
4. Para enlazarla, poner su id en el campo `model` de una pieza de `board.ts` o de un elemento
   de `circuitParts` en `curriculum.ts`.

## Modo "Armar" (piezas por capas)

El armado tipo Lego de las lecciones usa una imagen base y una capa transparente por pieza,
todas renderizadas con la misma cámara para que encajen al superponerlas.

```bash
# Placa madre: base vacía + una capa por pieza
python tools/blender/render_board.py board.json out/board 1600 0 layers
# -> out/board-bare.webp y out/board-part-<id>.webp (se copian como placa-base.webp y placa-<id>.webp)

# Circuitos de Arduino (parpadeo, boton, sensor): base + capas
python tools/blender/render_scenes.py public/aprende/armar

# Mide dónde cae cada capa y lo guarda para la web
python tools/blender/layer_manifest.py public/aprende/armar <escena> base src/app/aprende/lib/assembly-layout.json
```

Las escenas se describen en `src/app/aprende/lib/assembly.ts` (nombre y pista de cada pieza).
