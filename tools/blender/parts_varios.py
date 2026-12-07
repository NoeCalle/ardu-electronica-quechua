"""Chips, motor, pilas, foco y semáforo. Medidas reales en mm."""
import math

import bpy

from partkit import part
from partlib import S, M, arc, box, cut, cyl, lathe, mat, prism, sphere, text, torus, wire

# ───────────────────────── Utilidades de esta familia ─────────────────────────


def _mesh(verts, faces, material, bevel=0.0, name="malla"):
    """Malla a partir de vértices (mm) y caras; recalcula las normales hacia fuera."""
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([(x * S, y * S, z * S) for x, y, z in verts], [], faces)
    mesh.update()
    o = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width = bevel * S
        b.segments = 2
        b.limit_method = "ANGLE"
    o.data.materials.append(material)
    return o


def molded(c, size, material, draft=0.22, bevel=0.08):
    """Cuerpo de chip moldeado: dos mitades con los lados inclinados que se juntan en una línea central."""
    (x, y, z), (length, width, height) = c, size
    rings = [
        (length - 2 * draft, width - 2 * draft, -height / 2),
        (length, width, -0.1),
        (length, width, 0.1),
        (length - 2 * draft, width - 2 * draft, height / 2),
    ]
    verts = []
    for sx, sy, dz in rings:
        verts += [(x - sx / 2, y - sy / 2, z + dz), (x + sx / 2, y - sy / 2, z + dz), (x + sx / 2, y + sy / 2, z + dz), (x - sx / 2, y + sy / 2, z + dz)]
    faces = [(3, 2, 1, 0), (12, 13, 14, 15)]
    for r in range(3):
        for k in range(4):
            a, b = r * 4 + k, r * 4 + (k + 1) % 4
            faces.append((a, b, b + 4, a + 4))
    return _mesh(verts, faces, material, bevel, "cuerpo")


def _ribbon(path, t):
    """Contorno cerrado de una cinta de grosor `t` que sigue `path`, una lista de puntos 2D."""
    left, right = [], []
    n = len(path)
    for i, (a, b) in enumerate(path):
        dirs = []
        if i > 0:
            dirs.append((a - path[i - 1][0], b - path[i - 1][1]))
        if i < n - 1:
            dirs.append((path[i + 1][0] - a, path[i + 1][1] - b))
        units = [(dx / math.hypot(dx, dy), dy / math.hypot(dx, dy)) for dx, dy in dirs]
        nx = sum(-u[1] for u in units) / len(units)
        ny = sum(u[0] for u in units) / len(units)
        norm = math.hypot(nx, ny)
        nx, ny = nx / norm, ny / norm
        k = (t / 2) / max(0.4, nx * -units[0][1] + ny * units[0][0])  # inglete en los codos
        left.append((a + nx * k, b + ny * k))
        right.append((a - nx * k, b - ny * k))
    return left + right[::-1]


def strip(path_yz, x, width, t, material):
    """Lámina doblada: sigue `path_yz` (puntos (y, z)) y mide `width` a lo largo de X, centrada en x."""
    outline = [(-z, y) for y, z in _ribbon(path_yz, t)]
    return prism(outline, width, material, c=(x - width / 2, 0, 0), axis="x")


# ───────────────────────── Chips ─────────────────────────


def dip(pins, label, sublabel=None):
    """Chip DIP (dos filas de patas) tumbado, centrado, con la base de las patas en z = 0."""
    m = M()
    n = pins // 2
    length, width, height, base = n * 2.54 + 0.5, 6.5, 3.3, 3.7
    top, seam = base + height, base + height / 2
    body = molded((0, 0, seam), (length, width, height), m["black"])
    # Muesca en media luna del extremo de la pata 1 y hoyuelo junto a ella.
    cut(body, cyl((-length / 2 + 0.2, 0, top), 1.0, 1.0, m["dark"], verts=24))
    cut(body, cyl((-length / 2 + 2.3, -width / 2 + 1.5, top), 0.55, 0.3, m["dark"], verts=20))
    cyl((-length / 2 + 2.3, -width / 2 + 1.5, top - 0.13), 0.5, 0.04, m["dark"], verts=20)
    # Marca circular del expulsor del molde, en el otro extremo.
    cyl((length / 2 - 1.8, 0, top + 0.005), 0.7, 0.02, m["dark"], verts=20)
    text(label, (0.9, 0.55 if sublabel else 0, top), 1.75, m["mark"])
    if sublabel:
        text(sublabel, (0.9, -1.6, top), 1.15, m["mark"])
    # Patas de lámina: hombro ancho que sale del costado, baja algo abierto y termina en punta fina.
    t, row, splay = 0.26, 3.81, 0.055
    outline = [(-0.7, seam + t / 2), (0.7, seam + t / 2), (0.7, 3.05), (0.25, 2.5), (0.25, 0.25), (0.12, 0), (-0.12, 0), (-0.25, 0.25), (-0.25, 2.5), (-0.7, 3.05)]
    count = len(outline)
    verts, faces = [], []
    for i in range(n):
        x = -(n - 1) * 1.27 + i * 2.54
        for side in (-1, 1):
            start = len(verts)
            for px, pz in outline:
                y = row - t / 2 + (seam - pz) * splay
                verts += [(x + px, side * y, pz), (x + px, side * (y + t), pz)]
            faces.append(tuple(start + 2 * k for k in range(count)))
            faces.append(tuple(start + 2 * k + 1 for k in reversed(range(count))))
            for k in range(count):
                a, b = start + 2 * k, start + 2 * ((k + 1) % count)
                faces.append((a, b, b + 1, a + 1))
            box((x, side * (width / 2 - 0.2 + row + t / 2) / 2, seam), (1.4, row + t / 2 - width / 2 + 0.2, t), m["metal"])
    _mesh(verts, faces, m["metal"], name="patas")


@part("microcontrolador", view="top")
def atmega():
    dip(28, "ATMEGA328P", "PU  2145")


@part("chip-logico", view="top")
def logic_ic():
    dip(14, "74HC08N", "2219")


@part("chip-bios", view="top")
def bios():
    """Memoria flash 25Q128 en encapsulado SOIC-8 ancho (5,3 × 5,3 mm)."""
    m = M()
    seam, height = 1.05, 1.8
    top = seam + height / 2
    body = molded((0, 0, seam), (5.3, 5.3, height), m["black"], draft=0.18, bevel=0.05)
    cut(body, cyl((-1.75, -1.75, top), 0.38, 0.2, m["dark"], verts=20))
    cyl((-1.75, -1.75, top - 0.08), 0.34, 0.03, m["dark"], verts=20)
    text("25Q128", (0.15, 0.55, top), 0.95, m["mark"])
    text("FLASH 2230", (0.15, -0.75, top), 0.55, m["mark"])
    for i in range(4):  # patas en ala de gaviota
        x = -1.905 + i * 1.27
        for side in (-1, 1):
            path = [(2.45, seam), (2.95, seam), (3.1, seam - 0.12), (3.32, 0.24), (3.47, 0.11), (3.95, 0.11)]
            strip([(side * y, z) for y, z in path], x, 0.42, 0.2, m["metal"])


# ───────────────────────── Motor ─────────────────────────


def _stadium(r, flat, steps=10):
    """Círculo de radio r recortado por dos lados planos a ±flat (sección de un motor de juguete)."""
    a = math.degrees(math.asin(flat / r))
    return arc(0, 0, r, -a, a, steps) + arc(0, 0, r, 180 - a, 180 + a, steps)


def _swap(outline):
    """Gira un contorno para extruirlo a lo largo de X: los lados planos quedan arriba y abajo."""
    return [(-y, x) for x, y in outline]


@part("motor")
def motor():
    """Motor de juguete tipo 130: carcasa de 20 × 15 × 25 mm con dos caras planas, eje de 2 mm."""
    m = M()
    can_mat = mat("carcasa", "#c9ccd1", 0.32, 1.0)
    ivory = mat("tapa", "#ece6d6", 0.6)
    can = prism(_swap(_stadium(10.05, 7.55)), 25, can_mat, c=(-12.5, 0, 0), axis="x", bevel=0.7)
    for y in (-6.6, 6.6):  # agujeros de montaje del frente
        cut(can, cyl((-12.5, y, 0), 0.95, 3, m["dark"], axis="x", verts=16))
        cyl((-11.1, y, 0), 0.9, 0.1, m["black"], axis="x", verts=16)
    for side in (-1, 1):  # ventanas por las que se ve el bobinado
        cut(can, box((7.2, 0, side * 7.55), (6.5, 9, 4.6), m["dark"]))
        box((7.2, 0, side * 5.3), (6.3, 8.8, 0.1), m["black"])
    copper = mat("cobre", "#b5652f", 0.4, 1.0)
    for y in (-2.4, 0, 2.4):  # tres bobinas de alambre de cobre
        cyl((7.2, y, 0), 6.5, 2.1, copper, axis="y", verts=24)
    # Casquillo delantero y eje.
    lathe([(3.05, 0), (3.05, 1.2), (2.7, 1.6), (1.4, 1.6)], m["steel"], c=(-12.5, 0, 0), axis="x", steps=32).rotation_euler[1] = math.radians(-90)
    cyl((-17.5, 0, 0), 1.0, 10.5, m["metal"], axis="x", verts=20, bevel=0.15)
    # Piñón de plástico de 10 dientes.
    teeth = []
    for k in range(10):
        a0 = 360 / 10 * k
        teeth += arc(0, 0, 2.15, a0 - 9, a0 + 9, 2) + arc(0, 0, 3.1, a0 + 13, a0 + 23, 2)
    prism(teeth, 4.2, mat("pinon", "#f2ecdc", 0.55), c=(-22.6, 0, 0), axis="x", bevel=0.12)
    cyl((-18.0, 0, 0), 1.9, 0.8, mat("pinon", "#f2ecdc", 0.55), axis="x", verts=24)
    # Tapa trasera de plástico, con el alojamiento del cojinete.
    prism(_swap(_stadium(9.4, 7.0)), 3.2, ivory, c=(11.6, 0, 0), axis="x", bevel=0.5)
    lathe([(3.3, 0), (3.3, 1.5), (2.8, 2.0), (0, 2.0)], ivory, c=(14.8, 0, 0), axis="x", steps=32)
    cyl((16.85, 0, 0), 0.95, 0.12, m["metal"], axis="x", verts=16)
    for y in (-9.9, 9.9):  # pestañas de la carcasa dobladas sobre la tapa
        box((12.9, y * 0.985, 0), (1.6, 0.45, 3.0), can_mat, bevel=0.1)
    for side in (-1, 1):  # terminales de lámina con agujero para soldar el cable
        outline = [(0, -1.3), (3.6, -1.3)] + arc(3.6, 0, 1.3, -90, 90, 8) + [(0, 1.3)]
        lug = prism(outline, 0.4, m["brass"], c=(14.6, side * 6.2 + 0.2, 0), axis="y")
        cut(lug, cyl((18.3, side * 6.2, 0), 0.65, 2, m["brass"], axis="y", verts=14))
        box((15.0, side * 6.2, 0), (0.9, 1.6, 3.6), ivory, bevel=0.2)


# ───────────────────────── Pilas ─────────────────────────


@part("bateria-9v")
def battery():
    """Batería de 9 V (6LR61): 26,5 × 17,5 mm y 48,5 mm de alto contando los broches."""
    m = M()
    w, d, h = 26.5, 17.5, 45.6
    jacket = mat("pila", "#20242b", 0.38, 0.6)
    band = mat("pila-franja", "#e5713a", 0.42, 0.4)
    box((0, 0, h * 0.31), (w - 0.5, d - 0.5, h * 0.62 - 0.01), jacket, bevel=1.4)
    box((0, 0, h * 0.8), (w - 0.5, d - 0.5, h * 0.4), band, bevel=1.4)
    for z in (0.75, h - 0.75):  # rebordes de la funda metálica, doblados sobre las tapas
        box((0, 0, z), (w, d, 1.5), m["metal"], bevel=0.7)
    box((0, 0, 0.03), (w - 3, d - 3, 0.1), m["dark"])
    box((0, 0, h - 0.03), (w - 2.2, d - 2.2, 0.3), m["dark"], bevel=0.1)
    # Broche macho (positivo): un botón redondo con el borde ensanchado.
    lathe(
        [(3.7, 0), (3.7, 0.35), (2.45, 0.5), (2.35, 1.5), (2.85, 1.95), (2.85, 2.5), (2.4, 2.9), (1.3, 2.9), (1.0, 2.6), (0, 2.6)],
        m["metal"],
        c=(-6.35, 0, h + 0.1),
        steps=32,
    )
    # Broche hembra (negativo): una corona hexagonal hueca, más grande.
    lathe([(4.6, 0), (4.6, 0.35), (4.0, 0.5), (4.0, 0.35)], m["metal"], c=(6.35, 0, h + 0.1), steps=32)
    lathe(
        [(4.15, 0.3), (4.3, 2.3), (4.05, 2.8), (3.35, 2.8), (3.05, 2.4), (3.05, 0.5), (0, 0.5)],
        m["metal"],
        c=(6.35, 0, h + 0.1),
        steps=6,
    )
    for k in range(6):  # cortes entre los seis pétalos de la corona
        a = math.radians(60 * k)
        box((6.35 + 3.7 * math.cos(a), 3.7 * math.sin(a), h + 2.0), (1.5, 0.28, 1.9), m["black"], rot=(0, 0, 60 * k))
    text("9V", (0, -d / 2 + 0.2, h * 0.32), 9, m["white"], rot=(90, 0, 0), depth=0.1)
    text("+", (-6.35, -d / 2 + 0.2, h * 0.8), 5, m["black"], rot=(90, 0, 0), depth=0.1)
    text("-", (6.35, -d / 2 + 0.2, h * 0.8), 6, m["black"], rot=(90, 0, 0), depth=0.1)
    text("6LR61", (0, -d / 2 + 0.2, h * 0.1), 2.2, m["mark"], rot=(90, 0, 0), depth=0.1)


@part("pila-cmos", view="top")
def coin_cell():
    """CR2032: 20 mm de diámetro y 3,2 mm de alto. La cara + es la grande; la − es la tapa pequeña."""
    m = M()
    shell = mat("niquel", "#c9cdd2", 0.28, 1.0)
    # Vaso positivo: la cara plana de arriba, el canto y el borde doblado hacia dentro por abajo.
    lathe(
        [(0, 0.95), (8.7, 0.95), (9.3, 0.75), (9.75, 0.55), (10, 0.95), (10, 2.75), (9.85, 3.05), (9.5, 3.2), (0, 3.2)],
        shell,
        steps=64,
    )
    torus((0, 0, 0.72), 8.85, 0.42, mat("junta", "#3a3f47", 0.7), segments=64)  # aro aislante
    # Tapa negativa: más pequeña, sobresale por debajo.
    lathe([(0, 0), (7.6, 0), (8.15, 0.25), (8.3, 0.95), (0, 0.95)], mat("tapa-negativa", "#b4b9c0", 0.42, 1.0), steps=64)
    for r in (2.5, 5.0):  # anillos estampados de la tapa
        torus((0, 0, 0.02), r, 0.06, m["steel"], segments=48, ring=6)
    stamp = mat("grabado", "#8d939b", 0.45, 1.0)
    text("+", (0, 5.0, 3.2), 5.5, stamp, depth=0.02)
    text("CR2032", (0, 0.3, 3.2), 3.0, stamp, depth=0.02)
    text("3V", (0, -4.2, 3.2), 2.6, stamp, depth=0.02)
    text("LITHIUM", (0, -7.2, 3.2), 1.3, stamp, depth=0.02)


# ───────────────────────── Foco y semáforo ─────────────────────────


@part("foco")
def bulb():
    """Foquito de linterna con rosca E10: ampolla de 11 mm y unos 23 mm de alto."""
    m = M()
    glass = mat("vidrio", "#e6eef2", 0.04, alpha=0.36)
    nickel = mat("casquillo", "#c2b280", 0.3, 1.0)
    # Ampolla torneada: cuello que sale del casquillo y globo.
    profile = [(4.0, 8.6), (4.0, 11.4), (4.08, 12.3)]
    for k in range(13):
        a = math.radians(-40 + (130 * k / 12))
        profile.append((5.5 * math.cos(a), 16.5 + 5.5 * math.sin(a)))
    lathe(profile, glass, steps=40)
    # Casquillo: reborde, rosca con sus crestas y estrechamiento hacia la punta.
    shell = [(3.2, 0.9), (4.2, 1.7)]
    for k in range(29):
        z = 1.7 + k * 0.2
        shell.append((4.45 + 0.3 * math.sin(2 * math.pi * (z - 1.7) / 1.4 - math.pi / 2), z))
    shell += [(4.85, 7.6), (4.95, 8.2), (4.8, 8.8), (4.1, 8.9), (0, 8.9)]
    lathe(shell, nickel, steps=40)
    lathe([(0, 0.15), (2.0, 0.15), (3.2, 0.9), (0, 0.9)], mat("aislante", "#1d1f23", 0.35), steps=32)
    lathe([(0, -0.55), (0.9, -0.5), (1.6, -0.15), (1.75, 0.2), (0, 0.2)], mat("estano", "#c9ccd0", 0.4, 1.0), steps=24)
    # Por dentro: dos alambres de soporte unidos por una perla de vidrio y el filamento en espiral.
    for side in (-1, 1):
        wire([(side * 0.9, 0, 8.8), (side * 0.9, 0, 12.2), (side * 1.5, 0, 16.2)], 0.14, m["steel"])
    sphere((0, 0, 12.0), 1.0, mat("perla", "#dfe9ee", 0.1, alpha=0.75), scale=(1.5, 1, 0.9), segments=16)
    coil = []
    for k in range(73):
        a = 2 * math.pi * k / 8
        coil.append((-1.5 + 3.0 * k / 72, 0.28 * math.cos(a), 16.2 + 0.28 * math.sin(a)))
    wire(coil, 0.085, mat("filamento", "#ff9a2e", 0.4, emission=1.6))


@part("semaforo")
def traffic_light():
    """Semáforo de maqueta: caja de tres luces con viseras, sobre un poste con base."""
    m = M()
    yellow = mat("caja-semaforo", "#e0a31c", 0.45)
    w, d, top = 15, 9, 62
    for i, color in enumerate(("#3d9950", "#f2c14e", "#d1495b")):  # verde abajo, rojo arriba
        z = top - 33 + 5.5 + i * 11
        box((0, 0, z), (w, d, 10.6), yellow, bevel=1.1)  # un módulo por luz
        cyl((0, -d / 2 - 0.25, z), 4.5, 0.5, m["black"], axis="y", verts=32)  # aro de la lente
        lens = mat("lente-" + color, color, 0.25, emission=1.0)
        sphere((0, -d / 2 - 0.2, z), 3.9, lens, scale=(1, 0.32, 1), segments=24)
        visor = arc(0, 0, 4.9, -25, 205, 14) + arc(0, 0, 4.5, 205, -25, 14)
        prism(visor, 5.0, m["black"], c=(0, -d / 2, z), axis="y")
    box((0, d / 2 + 0.4, top - 16.5), (9, 0.8, 28), m["dark"], bevel=0.3)  # tapa trasera
    box((0, 0, top + 0.5), (w - 3, d - 2, 1.4), yellow, bevel=0.5)
    # Poste y base.
    cyl((0, 0, top - 34.2), 2.6, 2.4, m["steel"], verts=24)
    cyl((0, 0, (top - 33) / 2 + 2), 1.7, top - 33 - 4, m["steel"], verts=24)
    lathe([(8.5, 0), (8.5, 1.4), (7.6, 2.2), (3.2, 2.8), (2.4, 5.5), (0, 5.5)], m["dark"], steps=40)


@part("portapilas")
def battery_holder():
    """Portapilas de 4 pilas AA (6 V): caja abierta de 62 × 58 × 15 mm con las pilas puestas.

    Los cables salen por el lado +Y: el rojo (+) en x = -6 y el negro (−) en x = +6, a 5 mm de alto.
    """
    m = M()
    body = mat("portapilas", "#1b1d21", 0.55)
    w, d, h = 62.0, 58.0, 15.0
    shell = box((0, 0, h / 2), (w, d, h), body, bevel=1.2)
    cut(shell, box((0, 0, h / 2 + 1.6), (w - 3.0, d - 3.0, h), body))
    for k in range(1, 4):  # tabiques bajos entre pilas
        box((-w / 2 + 1.5 + k * 14.75, 0, 3.0), (0.8, d - 3.2, 3.0), body)
    jacket = (mat("pila-aa", "#2e6fd0", 0.35, 0.3), mat("pila-aa-2", "#d9a93a", 0.35, 0.3))
    for k in range(4):
        x = -w / 2 + 1.5 + 14.75 * (k + 0.5)
        sign = 1 if k % 2 == 0 else -1
        cyl((x, 0, 1.6 + 7.25), 7.25, 47.0, jacket[0], axis="y", verts=40, bevel=0.6)
        cyl((x, sign * 12.0, 1.6 + 7.25), 7.3, 20.0, jacket[1], axis="y", verts=40)
        cyl((x, sign * 24.3, 1.6 + 7.25), 2.6, 2.2, m["metal"], axis="y", verts=20, bevel=0.3)  # botón +
        cyl((x, -sign * 23.9, 1.6 + 7.25), 6.6, 0.8, m["metal"], axis="y", verts=32)  # base −
        cyl((x, -sign * 26.4, 1.6 + 7.25), 4.5, 3.0, m["steel"], axis="y", verts=8)  # resorte
        text("AA", (x, -sign * 4, 1.6 + 14.45), 4.0, m["white"], rot=(0, 0, 90 * sign))
    text("6V", (0, -d / 2 - 0.02, h * 0.5), 6.0, m["white"], rot=(90, 0, 0), depth=0.1)
