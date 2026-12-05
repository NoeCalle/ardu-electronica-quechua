"""Biblioteca de piezas 3D de Aprende electrónica. Cada función modela una pieza a escala real (mm).

Las piezas están repartidas por familias en parts_<familia>.py. Para añadir una: escribe una función
con @part("id") en la familia que toque, genera con build_library.py y regístrala en
src/app/aprende/lib/models.ts.
"""
from partkit import PARTS, part  # noqa: F401
from parts_componentes import *  # noqa: F401,F403
from parts_varios import *  # noqa: F401,F403
from parts_placa import *  # noqa: F401,F403
from parts_arduino import *  # noqa: F401,F403
from parts_sensores import *  # noqa: F401,F403
from parts_actuadores import *  # noqa: F401,F403
