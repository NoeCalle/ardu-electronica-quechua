"""Renderiza la miniatura de un .glb ya existente (por ejemplo, ram.glb).

Uso:  python tools/blender/thumbnail.py public/aprende/models/ram.glb [front|top]
"""
import os
import sys

import bpy

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from partlib import _thumbnail, join, reset  # noqa: E402

src = sys.argv[1]
reset()
bpy.ops.import_scene.gltf(filepath=src)
obj = join([o for o in bpy.data.objects if o.type == "MESH"])
_thumbnail(obj, src[:-4] + ".webp", sys.argv[2] if len(sys.argv) > 2 else "front")
