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

## Las piezas (modelos para el visor 3D)

Cada pieza suelta tiene su script y se exporta a `.glb`. El visor (`part-viewer.tsx`) la carga con three.js
cuando alguien toca "Ver la pieza en 3D".

```bash
.blender-venv/bin/python tools/blender/build_ram.py public/aprende/models/ram.glb
```

Para añadir una pieza: crear su `build_<pieza>.py`, exportar el `.glb` y enlazarlo en el campo `model`
de la pieza en `board.ts`.
