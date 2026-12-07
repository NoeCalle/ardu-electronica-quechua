"""Mide dónde cae cada capa dentro de su imagen y lo guarda en un JSON para la web.

Uso:  python tools/blender/layer_manifest.py <carpeta> <prefijo> <capa-base> salida.json
El JSON se va completando: cada llamada añade o reemplaza la escena <prefijo>.
Toma todos los <prefijo>-*.webp de la carpeta. De cada capa (menos la base) guarda la caja
de sus píxeles visibles, en fracciones de 0 a 1 del ancho y alto de la imagen.
"""
import glob
import json
import os
import sys

from PIL import Image

folder, prefix, base, out = sys.argv[1:5]
manifest = {"layers": {}}
merged = json.load(open(out)) if os.path.exists(out) else {}
for path in sorted(glob.glob(os.path.join(folder, f"{prefix}-*.webp"))):
    layer = os.path.basename(path)[len(prefix) + 1 : -5]
    image = Image.open(path)
    w, h = image.size
    manifest["aspect"] = round(w / h, 4)
    if layer in (base, "final"):  # la foto final no es una capa
        continue
    box = image.getchannel("A").point(lambda a: 255 if a > 40 else 0).getbbox()
    if box:
        manifest["layers"][layer] = [round(box[0] / w, 4), round(box[1] / h, 4), round(box[2] / w, 4), round(box[3] / h, 4)]
merged[prefix] = manifest  # un mismo JSON guarda todas las escenas
json.dump(merged, open(out, "w"), indent=1)
print(out, len(manifest["layers"]), "capas")
