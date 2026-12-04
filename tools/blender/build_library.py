"""Genera la biblioteca de piezas 3D: un .glb (visor web) y una miniatura .webp por pieza.

Uso:
  python tools/blender/build_library.py public/aprende/models            # todas
  python tools/blender/build_library.py public/aprende/models led motor  # solo algunas
  python tools/blender/build_library.py --list
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from partlib import finish, reset  # noqa: E402
from parts import PARTS  # noqa: E402

args = sys.argv[1:]
if args[:1] == ["--list"] or not args:
    print("\n".join(PARTS))
    sys.exit(0)

out_dir, wanted = args[0], args[1:] or list(PARTS)
for name in wanted:
    build, view = PARTS[name]
    reset()
    build()
    finish(name, out_dir, view)
    size = os.path.getsize(os.path.join(out_dir, f"{name}.glb")) / 1024
    print(f"OK {name}: {size:.0f} KB", flush=True)
