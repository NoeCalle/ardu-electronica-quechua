"""Registro de piezas de la biblioteca 3D."""

PARTS = {}


def part(name, view="front"):
    """Registra una función que modela una pieza. `view`: "front" o "top" para la miniatura."""

    def register(fn):
        PARTS[name] = (fn, view)
        return fn

    return register
