"""Piezas de la placa madre de una computadora. Medidas reales en mm."""
import math

import bpy
from mathutils import Euler, Vector

from partkit import part
from partlib import S, M, arc, box, cut, cyl, join, lathe, mat, prism, torus, wire, font

# ───────────────────────── Utilidades de la familia ─────────────────────────


def _mesh(name, verts, faces, material):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([(x * S, y * S, z * S) for x, y, z in verts], [], faces)
    mesh.update()
    o = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(material)
    return o


def bricks(items, material):
    """Muchas cajitas en una sola malla: items = [((x, y, z), (sx, sy, sz)), …]. Para patas y contactos."""
    verts, faces = [], []
    for (x, y, z), (sx, sy, sz) in items:
        n = len(verts)
        a, b, c = sx / 2, sy / 2, sz / 2
        verts += [
            (x - a, y - b, z - c), (x + a, y - b, z - c), (x + a, y + b, z - c), (x - a, y + b, z - c),
            (x - a, y - b, z + c), (x + a, y - b, z + c), (x + a, y + b, z + c), (x - a, y + b, z + c),
        ]  # fmt: skip
        for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)):
            faces.append(tuple(n + i for i in f))
    return _mesh("cajitas", verts, faces, material)


def tiles(items, material, normal="z"):
    """Rectángulos planos en una sola malla: items = [((x, y, z), (ancho, alto)), …].

    normal "z"/"-z": tumbados (ancho en X, alto en Y). normal "-y"/"y": de pie (ancho en X, alto en Z).
    """
    verts, faces = [], []
    for (x, y, z), (w, h) in items:
        n = len(verts)
        if normal in ("z", "-z"):
            quad = [(x - w / 2, y - h / 2, z), (x + w / 2, y - h / 2, z), (x + w / 2, y + h / 2, z), (x - w / 2, y + h / 2, z)]
        else:
            quad = [(x - w / 2, y, z - h / 2), (x + w / 2, y, z - h / 2), (x + w / 2, y, z + h / 2), (x - w / 2, y, z + h / 2)]
        verts += quad
        faces.append((n, n + 1, n + 2, n + 3) if normal in ("z", "-y") else (n + 3, n + 2, n + 1, n))
    return _mesh("placas", verts, faces, material)


def text(body, c, size, material, rot=(0, 0, 0), depth=0.03, align="CENTER"):
    """Texto impreso o grabado: plano y con pocas curvas, para que el modelo pese poco.

    Mismos argumentos que `partlib.text`; `depth` es cuánto se separa de la superficie.
    """
    euler = Euler([math.radians(a) for a in rot])
    bpy.ops.object.text_add(rotation=euler)
    o = bpy.context.object
    o.data.font = font()
    o.data.body = body
    o.data.size = size * S
    o.data.resolution_u = 2
    o.data.align_x = align
    o.data.align_y = "CENTER"
    lift = euler.to_matrix() @ Vector((0, 0, max(depth, 0.02)))
    o.location = ((c[0] + lift.x) * S, (c[1] + lift.y) * S, (c[2] + lift.z) * S)
    o.data.materials.append(material)
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def rrect(w, h, r, cx=0.0, cy=0.0, steps=5):
    """Contorno de un rectángulo de esquinas redondeadas, para `prism()`."""
    a, b = w / 2 - r, h / 2 - r
    return (
        arc(cx + a, cy + b, r, 0, 90, steps)
        + arc(cx - a, cy + b, r, 90, 180, steps)
        + arc(cx - a, cy - b, r, 180, 270, steps)
        + arc(cx + a, cy - b, r, 270, 360, steps)
    )


def prof_y(outline_xz, y0, y1, material, bevel=0.0):
    """Extruye un perfil dibujado en el plano XZ desde y0 hasta y1."""
    return prism(outline_xz, y1 - y0, material, c=(0, y1, 0), bevel=bevel, axis="y")


def prof_x(outline_yz, x0, x1, material, bevel=0.0):
    """Extruye un perfil dibujado en el plano YZ desde x0 hasta x1."""
    return prism([(-z, y) for y, z in outline_yz], x1 - x0, material, c=(x0, 0, 0), bevel=bevel, axis="x")


def silk():
    return mat("serigrafia", "#e9edf2", 0.7)


# ───────────────────────── Bloques reutilizables ─────────────────────────

# Forma de cada celda de un conector Mini-Fit: C = con dos esquinas recortadas, S = cuadrada.
CELLS = "SCSSCCSCSSCC"


def pin_header(cols, tab=True):
    """Conector de energía tipo ATX: dos filas de `cols` celdas, de pie sobre z = 0."""
    m = M()
    nylon = mat("nailon", "#ebe6d8", 0.62)
    pitch, height, cell, floor = 4.2, 12.8, 3.5, 2.6
    length, width = cols * pitch + 1.2, 2 * pitch + 1.2
    body = box((0, 0, height / 2), (length, width, height), nylon, bevel=0.35)
    holes, pins, tails = [], [], []
    for i in range(cols):
        x = -(cols - 1) * pitch / 2 + i * pitch
        for row in (-1, 1):
            y = row * pitch / 2
            chamfered = (CELLS[i % len(CELLS)] == "C") == (row > 0)
            h, k = cell / 2, 1.05
            if chamfered:  # las esquinas recortadas miran hacia fuera del conector
                outline = [(-h, -h), (h, -h), (h, h - k), (h - k, h), (-h + k, h), (-h, h - k)]
            else:
                outline = [(-h, -h), (h, -h), (h, h), (-h, h)]
            outline = [(x + px, y + row * py) for px, py in outline]
            if row < 0:
                outline.reverse()
            holes.append(prism(outline, height, nylon, c=(0, 0, floor)))
            pins.append(((x, y, floor + 3.4), (1.07, 1.07, 7.0)))
            tails.append(((x, y, -1.7), (1.0, 0.64, 3.4)))
    cut(body, join(holes))
    bricks(pins, m["brass"])
    bricks(tails, m["metal"])
    # Nervios de refuerzo en los costados cortos y tetones que la fijan a la placa.
    for side in (-1, 1):
        cyl((side * (length / 2 - 2.5), 0, -1.2), 1.1, 2.4, nylon, verts=16)
    if tab:  # rampa donde engancha el seguro del cable, entre dos guías
        y0 = -width / 2
        prof_x([(y0 + 0.1, height - 2.0), (y0 - 1.5, height - 4.6), (y0 - 1.5, height - 5.4), (y0 + 0.1, height - 5.4)], -2.6, 2.6, nylon, bevel=0.12)
        for sx in (-1, 1):
            box((sx * 3.6, y0 - 0.45, height - 4.6), (0.9, 0.9, 8.0), nylon, bevel=0.15)


def half_mark(c, r, material):
    """Media luna de color en la tapa de un condensador: marca la polaridad."""
    disc = cyl(c, r, 0.08, material)
    cut(disc, box((c[0] + r, c[1], c[2]), (r * 2, r * 3, 1), material))


def smd_cap(r=3.1, h=5.6):
    """Condensador electrolítico SMD de aluminio, apoyado en z = 0 y centrado."""
    m = M()
    b, k = r * 2 + 0.6, r * 0.42
    # Base de plástico: las dos esquinas recortadas señalan el lado positivo.
    base = [(-b / 2, -b / 2), (b / 2 - k, -b / 2), (b / 2, -b / 2 + k), (b / 2, b / 2 - k), (b / 2 - k, b / 2), (-b / 2, b / 2)]
    prism(base, 1.0, m["black"], bevel=0.12)
    for side in (-1, 1):  # terminales que se sueldan a la placa
        box((side * (b / 2 + 0.25), 0, 0.1), (1.1, r * 0.42, 0.2), m["metal"])
    top = 1.0 + h
    lathe(
        [(r - 0.45, 0.9), (r, 1.25), (r, 1.9), (r - 0.28, 2.2), (r, 2.5), (r, top - 0.55), (r - 0.16, top - 0.16), (r - 0.55, top)],
        m["metal"],
        steps=40,
    )
    half_mark((0, 0, top + 0.03), r - 0.62, m["black"])
    text("47", (r * 0.4, r * 0.3, top + 0.02), r * 0.42, m["black"], rot=(0, 0, 90), depth=0.02)
    text("25V", (r * 0.78, 0, top + 0.02), r * 0.3, m["black"], rot=(0, 0, 90), depth=0.02)


def passives(points, size=(1.6, 0.8, 0.6), z=0.0, color="smd"):
    """Resistencias y condensadores SMD diminutos: cuerpo de cerámica con dos extremos metálicos."""
    m = M()
    sx, sy, sz = size
    bricks([((x, y, z + sz / 2), (sx * 0.62, sy, sz)) for x, y in points], m[color])
    ends = []
    for x, y in points:
        for end in (-1, 1):
            ends.append(((x + end * sx * 0.4, y, z + sz / 2), (sx * 0.2, sy + 0.04, sz + 0.04)))
    bricks(ends, m["metal"])


def chip(c, size, label=None, label_size=1.6, sub=None, dot=True, rotz=0):
    """Chip plano (BGA o QFN) apoyado en c, con punto de la pata 1 y texto grabado."""
    m = M()
    x, y, z = c
    sx, sy, sz = size
    box((x, y, z + sz / 2), size, m["black"], bevel=min(0.15, sz / 3))
    if dot:
        cyl((x - sx / 2 + 0.9, y - sy / 2 + 0.9, z + sz), 0.32, 0.04, m["mark"], verts=12)
    if label:
        text(label, (x, y + (label_size * 0.6 if sub else 0), z + sz), label_size, m["mark"], rot=(0, 0, rotz))
    if sub:
        text(sub, (x, y - label_size * 0.7, z + sz), label_size * 0.6, m["mark"], rot=(0, 0, rotz))


# ───────────────────────── Procesador, memoria y almacenamiento ─────────────────────────


@part("procesador", view="top")
def cpu():
    m = M()
    size, th = 37.5, 1.1
    sub = box((0, 0, th / 2), (size, size, th), m["pcb"])
    for side in (-1, 1):  # muescas que impiden colocarlo girado
        cut(sub, cyl((side * size / 2, 7.5, th / 2), 1.15, 3, m["pcb"], verts=20))
    prism([(0, 0), (2.6, 0), (0, 2.6)], 0.03, m["gold"], c=(-size / 2 + 0.6, -size / 2 + 0.6, th))  # marca de la esquina

    # Tapa metálica (IHS): una pestaña baja con dos orejas y la meseta que toca el disipador.
    nickel = mat("niquel", "#c9ccd1", 0.34, 1.0)
    engrave = mat("grabado", "#7d838c", 0.5, 1.0)
    ears = [(-15.2, -16), (15.2, -16), (15.2, -11), (17, -11), (17, 11), (15.2, 11), (15.2, 16), (-15.2, 16), (-15.2, 11), (-17, 11), (-17, -11), (-15.2, -11)]
    prism(ears, 0.9, nickel, c=(0, 0, th + 0.1), bevel=0.25)
    prism(rrect(29.2, 27.8, 2.2), 2.1, nickel, c=(0, 0, th + 0.9), bevel=0.55)
    top = th + 3.0
    text("CPU", (-3.5, 5.2, top), 4.6, engrave)
    text("6 NUCLEOS  4.6 GHZ", (-0.6, 0.2, top), 1.7, engrave)
    text("L2105A738", (-5.6, -3.4, top), 1.4, engrave)
    text("ZOCALO LGA", (-5.9, -6.2, top), 1.1, engrave)
    code = []  # código de matriz, como el que identifica cada unidad
    for i in range(10):
        for j in range(10):
            if i in (0,) or j in (0,) or (i * 7 + j * 13 + i * j) % 3 == 0:
                code.append(((8.2 + i * 0.42, -7.4 + j * 0.42, top + 0.01), (0.42, 0.42)))
    tiles(code, engrave)

    # Por debajo: los contactos dorados que tocan los pines del zócalo.
    pads, n, pitch = [], 34, 1.0
    for i in range(n):
        for j in range(n):
            if 11 <= i < 23 and 11 <= j < 23:
                continue
            if (i, j) in ((0, 0), (0, 1), (1, 0)):
                continue
            pads.append(((-(n - 1) * pitch / 2 + i * pitch, -(n - 1) * pitch / 2 + j * pitch, -0.01), (0.62, 0.62)))
    tiles(pads, m["gold"], normal="-z")
    passives([(-3.75 + 1.5 * (i % 6), -3.5 + 1.4 * (i // 6)) for i in range(36) if i not in (14, 15, 20, 21)], size=(1.0, 0.5, 0.45), z=-0.46)


@part("ram")
def ram():
    """Módulo DDR4 de pie: X = largo, Y = grosor, Z = alto. Los chips miran a la cámara (−Y)."""
    m = M()
    L, H, TH, nx = 133.35, 31.25, 1.2, 5.2
    right = (
        [(L / 2 - 1.5, 0), (L / 2, 1.5), (L / 2, 7.2), (L / 2 - 1.1, 7.6), (L / 2 - 1.1, 9.6), (L / 2, 10.0)]
        + arc(L / 2, 16.5, 1.5, 270, 90, 8)
        + arc(L / 2 - 1, H - 1, 1, 0, 90, 4)
    )
    left = [(-x, z) for x, z in reversed(right)]
    # La muesca del borde de contactos no está centrada: el módulo solo entra en una posición.
    notch = arc(nx, 2.3, 0.75, 180, 0, 6)
    outline = [(nx - 0.75, 0)] + notch + [(nx + 0.75, 0)] + right + left
    prof_y(outline, -TH / 2, TH / 2, m["pcb"])
    front, back = -TH / 2, TH / 2

    # 288 contactos dorados: 144 por cara.
    pitch = 0.85
    xs = [x for x in (-(143 * pitch) / 2 + i * pitch for i in range(144)) if abs(x - nx) > 1.6]
    tiles([((x, front - 0.012, 1.95), (0.6, 2.9)) for x in xs], m["gold"], normal="-y")
    tiles([((x, back + 0.012, 1.95), (0.6, 2.9)) for x in xs], m["gold"], normal="y")

    # Ocho chips de memoria, cuatro a cada lado del centro.
    chip_xs = [side * (11 + i * 14.2) for side in (-1, 1) for i in range(4)]
    solder, marks, caps = [], [], []
    for x in chip_xs:
        box((x, front - 0.65, 17.6), (9.2, 1.0, 11.6), m["black"], bevel=0.14)
        solder.append(((x, front - 0.1, 17.6), (8.4, 0.2, 10.8)))  # bolitas de soldadura bajo el chip
        cyl((x - 3.5, front - 1.16, 12.9), 0.45, 0.04, m["mark"], axis="y", verts=12)
        text("DDR4", (x, front - 1.15, 19.6), 1.7, m["mark"], rot=(90, 0, 0))
        marks.append(((x, front - 1.16, 17.2), (5.6, 0.32)))
        marks.append(((x - 0.8, front - 1.16, 16.2), (4.0, 0.32)))
        for dx in (-3.2, 0, 3.2):  # condensadores de desacople bajo cada chip
            caps.append((x + dx, 9.3))
        caps.append((x - 5.9, 22.5))
    bricks(solder, m["metal"])
    tiles(marks, m["mark"], normal="-y")
    cbody = [((x, front - 0.3, z), (1.0, 0.6, 0.8)) for x, z in caps]
    cends = [((x + e * 0.62, front - 0.31, z), (0.3, 0.62, 0.84)) for x, z in caps for e in (-1, 1)]
    bricks(cbody, m["smd"])
    bricks(cends, m["metal"])

    # Chip SPD (guarda la ficha técnica del módulo) con sus patas.
    box((0, front - 0.45, 24.2), (3.0, 0.9, 4.4), m["black"], bevel=0.1)
    bricks([((side * 1.9, front - 0.15, 22.6 + i * 1.07), (0.9, 0.2, 0.4)) for side in (-1, 1) for i in range(4)], m["metal"])
    # Redes de resistencias sobre los contactos.
    rn = [x for x in (-60 + i * 5.45 for i in range(23)) if abs(x - nx) > 3]
    bricks([((x, front - 0.22, 5.7), (2.0, 0.44, 1.0)) for x in rn], m["black"])
    tiles([((x + dx, front - 0.445, 5.7 + dz), (0.3, 0.24)) for x in rn for dx in (-0.75, -0.25, 0.25, 0.75) for dz in (-0.4, 0.4)], m["metal"], normal="-y")
    text("DDR4 UDIMM", (-52, front - 0.01, 28.4), 1.5, silk(), rot=(90, 0, 0), depth=0.01)
    tiles([((x, front - 0.012, 28.6), (0.9, 0.9)) for x in (-L / 2 + 4, L / 2 - 4)], m["gold"], normal="-y")  # marcas de montaje

    # Cara posterior: etiqueta con la capacidad y la velocidad, y más condensadores.
    label = mat("etiqueta", "#f1ede2", 0.85)
    ink = mat("tinta", "#1a1d22", 0.8)
    box((-20, back + 0.05, 17.5), (64, 0.1, 15), label)
    text("8 GB  DDR4-3200", (-9, back + 0.1, 20.2), 4.4, ink, rot=(90, 0, 180), depth=0.02)
    text("PC4-25600U   1.2 V", (-9.5, back + 0.1, 15.2), 2.0, ink, rot=(90, 0, 180), depth=0.02)
    tiles([((-48.5 + i * 1.02, back + 0.112, 16.6), (0.3 + 0.35 * ((i * 7) % 3 == 0), 9.5)) for i in range(11)], ink, normal="y")
    tiles([((14 - i * 1.02, back + 0.112, 12.2), (0.3 + 0.35 * ((i * 5) % 3 == 0), 2.6)) for i in range(34)], ink, normal="y")
    bricks([((x + 4, back + 0.3, dz), (0.8, 0.6, 1.6)) for x in chip_xs[4:] for dz in (9, 14, 19, 24)], m["smd"])
    bricks([((x, back + 0.22, 5.7), (2.0, 0.44, 1.0)) for x in rn[::2]], m["black"])


@part("ssd-m2", view="top")
def m2_ssd():
    m = M()
    w, length, th = 22.0, 80.0, 0.8
    x0, x1 = -length / 2, length / 2
    pcb = box((0, 0, th / 2), (length, w, th), m["pcb_dark"])
    cut(pcb, cyl((x1, 0, th / 2), 1.75, 3, m["pcb_dark"], verts=24))  # media luna del tornillo
    notch = box((x0 + 1.3, 5.4, th / 2), (3.4, 1.2, 3), m["pcb_dark"])  # muesca tipo M
    notch = join([notch, cyl((x0 + 3.0, 5.4, th / 2), 0.6, 3, m["pcb_dark"], verts=16)])
    cut(pcb, notch)
    ring = arc(x1, 0, 3.3, 90, 270, 14) + arc(x1, 0, 1.75, 270, 90, 14)  # zona dorada donde aprieta el tornillo
    prism(ring, 0.03, m["gold"], c=(0, 0, th))
    prism(ring, 0.03, m["gold"], c=(0, 0, -0.03))
    ys = [y for y in (-9.75 + i * 0.5 for i in range(40)) if not 4.5 < y < 6.3]
    tiles([((x0 + 1.25, y, th + 0.012), (2.3, 0.32)) for y in ys], m["gold"])
    tiles([((x0 + 1.25, y, -0.012), (2.3, 0.32)) for y in ys], m["gold"], normal="-z")

    chip((-23, 0.5, th), (10, 10, 1.1), "NVMe", 2.0, sub="CTRL")  # controlador
    chip((-9.5, 2.2, th), (7.5, 11, 1.0), "RAM", 1.5, rotz=90)  # memoria caché
    for x in (6.5, 24.5):  # chips de memoria NAND: aquí se guardan los archivos
        chip((x, 0, th), (14, 18, 1.2), "NAND", 2.6, sub="256 GB")
    chip((-33.5, 5.5, th), (3, 3, 0.8), dot=True)  # regulador de energía
    box((-33.2, -0.2, th + 0.9), (3.2, 3.2, 1.8), mat("ferrita", "#4b5058", 0.75), bevel=0.3)  # bobina
    box((-33.2, -5.6, th + 0.6), (2.6, 2.0, 1.2), m["smd"], bevel=0.1)
    passives([(-29.6, -8.6 + i * 1.7) for i in range(4)] + [(-36.4, -8.8 + i * 1.7) for i in range(3)], z=th, size=(1.2, 0.6, 0.5))
    passives([(-15.4, -8.6 + i * 1.8) for i in range(8)] + [(-9.5 + i * 1.8, -6) for i in range(-2, 3)], z=th, size=(1.0, 0.5, 0.45))
    passives([(15.5, -8.4 + i * 2.1) for i in range(9)] + [(34.4, -6 + i * 2.4) for i in range(3)], z=th, size=(1.0, 0.5, 0.45))
    tiles([((-27 + i * 1.6, 8.4, th + 0.012), (0.8, 0.8)) for i in range(5)] + [((33.8, 6.5 + i * 1.5, th + 0.012), (0.8, 0.8)) for i in range(2)], m["gold"])
    text("M.2 2280", (-4.5, -9.0, th), 1.3, silk(), depth=0.01)

    # Por debajo, la etiqueta con la capacidad.
    label = mat("etiqueta", "#f1ede2", 0.85)
    ink = mat("tinta", "#1a1d22", 0.8)
    box((2, 0, -0.05), (56, 18, 0.1), label)
    text("SSD NVMe  500 GB", (4, 2.4, -0.1), 4.0, ink, rot=(180, 0, 0), depth=0.02)
    text("M.2 2280   3.3 V  2.5 A", (4, -3.6, -0.1), 2.0, ink, rot=(180, 0, 0), depth=0.02)


# ───────────────────────── Conectores ─────────────────────────


@part("conector-atx", view="top")
def atx():
    pin_header(12)


@part("conector-eps", view="top")
def eps():
    pin_header(4)


@part("ranura-pcie", view="top")
def pcie():
    m = M()
    length, w, h = 89.0, 7.5, 11.25
    x0 = -length / 2
    body = box((0, 0, h / 2), (length, w, h), m["black"], bevel=0.3)
    key = x0 + 14.5  # el tabique separa la parte de energía de la de datos
    slot = join(
        [
            box(((x0 + 2.4 + key - 0.9) / 2, 0, h / 2 + 2.6), (key - 0.9 - x0 - 2.4, 1.9, h), m["black"]),
            box(((key + 0.9 + length / 2 - 2.6) / 2, 0, h / 2 + 2.6), (length / 2 - 2.6 - key - 0.9, 1.9, h), m["black"]),
        ]
    )
    cut(body, slot)
    box((0, 0, 1.3), (length + 0.6, w + 0.7, 2.6), m["black"], bevel=0.25)  # zócalo que apoya en la placa
    xs = [x for x in (x0 + 3.2 + i for i in range(82)) if abs(x - key) > 1.4]
    bricks([((x, side * 0.83, h - 4.4), (0.55, 0.26, 7.2)) for x in xs for side in (-1, 1)], m["gold"])
    ribs = [((x0 + 4.5 + i * 4.0, side * (w / 2 + 0.05), 6.6), (1.5, 0.5, 6.0)) for i in range(21) for side in (-1, 1)]
    bricks(ribs, m["black"])  # ventanas moldeadas a lo largo de los costados
    # Seguro que sujeta la tarjeta: una palanca blanca que bascula entre dos mejillas.
    x1 = length / 2
    box((x1 + 2.7, 0, 1.3), (5.4, w + 0.7, 2.6), m["black"], bevel=0.25)
    for side in (-1, 1):
        box((x1 + 2.7, side * 3.1, 4.6), (5.4, 1.3, 6.6), m["black"], bevel=0.25)
    arm = [(x1 + 0.8, 3.2), (x1 + 3.8, 3.2), (x1 + 4.3, 10.4), (x1 + 3.0, 11.6), (x1 + 0.3, 11.6), (x1 + 0.3, 10.5), (x1 + 0.9, 10.2)]
    prof_y(arm, -2.3, 2.3, m["white"], bevel=0.2)
    paddle = [(x1 + 3.2, 9.4), (x1 + 8.6, 12.4), (x1 + 7.9, 13.7), (x1 + 2.6, 10.9)]  # donde se apoya el dedo
    prof_y(paddle, -3.7, 3.7, m["white"], bevel=0.3)
    cyl((x1 + 2.9, 0, 4.8), 0.9, w + 0.9, m["white"], axis="y", verts=16)  # eje de la palanca
    bricks([((x0 + 4 + i * 2, side * 2.4, -1.5), (0.5, 0.3, 3.0)) for i in range(41) for side in (-1, 1)], m["metal"])
    for x in (x0 + 14.5, x1 - 8):
        cyl((x, 0, -1.2), 1.2, 2.4, m["black"], verts=16)


@part("puerto-sata", view="top")
def sata():
    m = M()
    lx, ly, h = 16.9, 6.6, 8.6
    box((0, 0.6, -0.8), (25, 14, 1.6), m["pcb_dark"])  # trocito de placa
    body = box((0, 0, h / 2), (lx, ly, h), m["black"], bevel=0.3)
    cut(body, box((0, 0, 1.8 + h / 2), (14.7, 4.3, h), m["black"]))
    cut(body, box((-1.2, -ly / 2, h - 1.4), (5.2, 2.0, 3.2), m["black"]))  # ventana donde encaja el clip del cable
    # Lengüeta en forma de L: el cable solo entra en una posición.
    tongue = [(-5.9, 0.35), (4.5, 0.35), (4.5, -1.05), (5.65, -1.05), (5.65, 1.45), (-5.9, 1.45)]
    prism(tongue, 6.0, m["dark"], c=(0, 0, 1.7), bevel=0.12)
    bricks([((-4.45 + i * 1.27, 0.3, 4.9), (0.72, 0.14, 5.0)) for i in range(7)], m["gold"])  # siete contactos
    for side in (-1, 1):
        box((side * (lx / 2 + 0.1), 0, 3.4), (0.6, 3.0, 6.8), m["black"], bevel=0.12)
        box((side * (lx / 2 - 1.0), 2.2, -1.8), (1.2, 0.4, 2.0), m["metal"])  # anclajes soldados
    tiles([((-4.45 + i * 1.27, 4.4, 0.012), (0.7, 1.6)) for i in range(7)], m["metal"])  # soldaduras
    tiles([((0, -4.5, 0.012), (17.4, 0.25)), ((-8.6, -3.2, 0.012), (0.25, 2.6)), ((8.6, -3.2, 0.012), (0.25, 2.6))], silk())
    text("SATA6G_1", (0, -5.6, 0), 1.5, silk(), depth=0.01)


# ───────────────────────── Sobre la placa ─────────────────────────


def solid_cap(x, y, r=3.15, h=8.0, color="#3a4a8c"):
    """Condensador sólido (de polímero): lata de aluminio con la marca de polaridad en la tapa."""
    m = M()
    cyl((x, y, 0.25), r - 0.25, 0.5, m["black"], verts=24)  # tapón de goma
    lathe([(r - 0.3, 0.3), (r, 0.6), (r, 1.3), (r - 0.22, 1.55), (r, 1.8), (r, h - 0.6), (r - 0.18, h - 0.18), (r - 0.6, h)], m["metal"], c=(x, y, 0), steps=36)
    ink = mat("marca-cap", color, 0.5)
    half_mark((x, y, h + 0.03), r - 0.7, ink)
    text("560", (x + r * 0.4, y + r * 0.2, h + 0.02), r * 0.36, ink, rot=(0, 0, 90), depth=0.02)
    text("6.3V", (x + r * 0.76, y, h + 0.02), r * 0.27, ink, rot=(0, 0, 90), depth=0.02)


@part("fase-vrm", view="top")
def vrm():
    m = M()
    white = silk()
    box((0, 0, -0.8), (38, 26, 1.6), m["pcb_dark"], bevel=0.1)
    # Bobina: un cubo de ferrita con el alambre grueso asomando por dos lados.
    ferrite = mat("ferrita", "#4b5058", 0.75)
    box((2, 2.5, 4.6), (10.4, 10.4, 9.0), ferrite, bevel=1.1)
    for side in (-1, 1):
        box((2 + side * 5.3, 2.5, 1.4), (0.5, 4.2, 2.8), m["metal"])
        box((2 + side * 5.9, 2.5, 0.12), (1.6, 4.6, 0.24), m["metal"])
    text("R22", (2, 3.3, 9.1), 3.3, m["mark"])
    text("2105", (2, -0.4, 9.1), 1.5, m["mark"])
    # Transistores MOSFET: los interruptores de la fase.
    legs = []
    for x in (-2.6, 6.6):
        box((x, -8.0, 0.5), (5.0, 6.0, 1.0), m["black"], bevel=0.1)
        cyl((x - 1.7, -9.9, 1.0), 0.35, 0.04, m["mark"], verts=12)
        text("4C10", (x, -7.4, 1.0), 1.1, m["mark"])
        box((x, -4.7, 0.3), (4.4, 1.0, 0.6), m["metal"])  # aleta de cobre por donde sale el calor
        for i in range(4):
            legs.append(((x - 1.905 + i * 1.27, -11.25, 0.2), (0.5, 0.9, 0.4)))
    bricks(legs, m["metal"])
    # Condensadores sólidos: mantienen estable el voltaje de salida.
    for y in (-6.2, 6.2):
        solid_cap(13.5, y)
    # Chip que da las órdenes, con sus patas alrededor.
    chip((-12, 4.5, 0), (4, 4, 0.9), dot=True)
    qfn = [((-12 + sx * 2.05, 4.5 - 1.5 + i * 0.6, 0.15), (0.3, 0.3, 0.3)) for sx in (-1, 1) for i in range(6)]
    qfn += [((-12 - 1.5 + i * 0.6, 4.5 + sy * 2.05, 0.15), (0.3, 0.3, 0.3)) for sy in (-1, 1) for i in range(6)]
    bricks(qfn, m["metal"])
    passives([(-15.2 + (i % 3) * 2.6, -3.4 - (i // 3) * 2.4) for i in range(9)] + [(-15.5, 10.2), (-12.6, 10.2), (-9.7, 10.2), (-6.4, 10.4)], z=0)
    passives([(-6.2, 4.8), (-6.2, 1.6)], z=0, size=(2.0, 1.2, 1.0))
    # Serigrafía y puntos de prueba, como en una placa de verdad.
    for label, x, y in (("L1", -5.4, 9.2), ("Q1", -2.6, -12.2), ("Q2", 6.6, -12.2), ("C1", 13.5, 11.3), ("U1", -16.2, 7.4)):
        text(label, (x, y, 0), 1.2, white, depth=0.01)
    frame = [((2, 2.5 + s * 6.0, 0.012), (12.4, 0.2)) for s in (-1, 1)] + [((2 + s * 7.1, 2.5 + t * 4.4, 0.012), (0.2, 3.2)) for s in (-1, 1) for t in (-1, 1)]
    tiles(frame, white)
    tiles([((-17 + i * 1.5, -11.4, 0.012), (0.8, 0.8)) for i in range(3)] + [((17.2, 0, 0.012), (1.0, 1.0))], m["gold"])


def push_pin(x, y, z):
    """Pin de plástico con resorte que aprieta el disipador contra el chip."""
    m = M()
    cyl((x, y, z + 2.2), 1.25, 8.4, m["black"], verts=16)
    cyl((x, y, z + 6.5), 2.7, 1.3, m["black"], verts=24, bevel=0.25)
    box((x, y, z + 7.17), (4.2, 0.7, 0.2), m["dark"], rot=(0, 0, 45))
    for i in range(6):
        torus((x, y, z + 0.5 + i * 0.95), 2.0, 0.26, m["steel"], segments=20, ring=6)
    cyl((x, y, -2.9), 1.5, 1.6, m["black"], verts=16, r2=0.7)  # punta abierta que agarra por debajo de la placa


@part("chipset", view="top")
def chipset():
    m = M()
    box((0, 0, -0.8), (50, 50, 1.6), m["pcb_dark"], bevel=0.1)
    box((0, 0, 0.55), (33, 33, 1.1), m["pcb"])  # el chip: su borde verde asoma bajo el disipador
    box((0, 0, 1.5), (13, 12, 0.8), mat("silicio", "#5b6470", 0.25, 0.6))
    prism([(0, 0), (1.8, 0), (0, 1.8)], 0.03, m["gold"], c=(-16.2, -16.2, 1.1))
    alu = mat("aluminio", "#5d6470", 0.42, 1.0)
    # Disipador: una sola pieza de aluminio extruido, base y aletas.
    half, base0, base1, top, n = 15.0, 1.9, 4.6, 14.2, 9
    pitch = (2 * half - 1.5) / (n - 1)
    comb = [(-half, base0), (half, base0)]
    for i in range(n):
        xr = half - i * pitch
        comb += [(xr, base1), (xr - 0.2, top), (xr - 1.3, top), (xr - 1.5, base1)]
    prof_y(comb, -15, 15, alu, bevel=0.12)
    for sx, sy in ((-1, 1), (1, -1)):  # orejas en diagonal con los pines de resorte
        px, py = sx * 19.5, sy * 19.5
        box((sx * 16.5, sy * 16.5, 2.7), (10.5, 6.4, 1.6), alu, rot=(0, 0, -45))
        cyl((px, py, 2.7), 3.2, 1.6, alu, verts=24)
        push_pin(px, py, 3.5)
    passives([(-22 + i * 2.6, -22.5) for i in range(6)] + [(22.5, 0 + i * 2.6) for i in range(6)] + [(-22.5, -10 + i * 2.6) for i in range(4)], z=0)
    passives([(2 + i * 2.4, 21.5) for i in range(5)], z=0, size=(1.0, 0.5, 0.45))
    text("PCH", (-20.5, -18.6, 0), 1.6, silk(), depth=0.01)
    tiles([((0, s * 17.6, 0.012), (36, 0.2)) for s in (-1, 1)] + [((s * 17.6, 0, 0.012), (0.2, 36)) for s in (-1, 1)], silk())


@part("panel-io")
def io_panel():
    m = M()
    blue = mat("usb-azul", "#2f66b3", 0.5)
    shadow = mat("ranura", "#3a3d42", 0.6)
    front = -3.0  # plano donde asoman los puertos
    box((0, 6, -0.8), (76, 26, 1.6), m["pcb_dark"], bevel=0.1)

    # Dos USB 3.0 apilados, con la lengüeta azul.
    ux, uw, uh, ud = -27.5, 14.4, 15.7, 17.0
    usb = box((ux, front + ud / 2, uh / 2 + 0.1), (uw, ud, uh), m["metal"], bevel=0.25)
    for z in (4.25, 11.55):
        cut(usb, box((ux, front, z), (13.1, 20, 5.2), m["metal"]))
        box((ux, front + 5.6, z - 1.0), (11.6, 9.6, 1.9), blue, bevel=0.15)
        bricks([((ux + dx, front + 3.4, z - 0.02), (1.0, 4.4, 0.1)) for dx in (-3.5, -1.0, 1.0, 3.5)], m["gold"])
        bricks([((ux - 4.0 + i * 2.0, front + 8.6, z - 0.02), (0.7, 1.6, 0.1)) for i in range(5)], m["gold"])
        box((ux, front + 9.8, z), (13.0, 0.4, 5.1), m["black"])
    tiles([((ux + s * 3.4, front + 5.0, uh + 0.11), (2.2, 5.0)) for s in (-1, 1)], shadow)
    tiles([((ux + s * 3.4, front + 5.0, uh + 0.12), (1.5, 4.2)) for s in (-1, 1)], m["metal"])
    bricks([((ux + s * (uw / 2 - 0.2), front + y, -1.8), (0.4, 1.6, 2.0)) for s in (-1, 1) for y in (4, 14)], m["metal"])

    # HDMI: plano, con las dos esquinas de abajo recortadas.
    hx = -9.0

    def hdmi_outline(grow):
        w, top, mid, low, k = 7.0 + grow, 5.2 + grow, 2.9, 0.75 - grow, 1.5
        return [(hx - w, top), (hx - w, mid), (hx - w + k, low), (hx + w - k, low), (hx + w, mid), (hx + w, top)]

    hdmi = prof_y(hdmi_outline(0.35), front, front + 12, m["metal"], bevel=0.12)
    cut(hdmi, prof_y(hdmi_outline(0), front - 1, front + 9, m["metal"]))
    box((hx, front + 5.0, 3.0), (10.6, 8.4, 1.0), m["black"], bevel=0.1)
    bricks([((hx - 4.5 + i * 1.0, front + 3.2, 3.55), (0.45, 4.6, 0.1)) for i in range(10)], m["gold"])
    bricks([((hx - 4.0 + i * 1.0, front + 3.2, 2.45), (0.45, 4.6, 0.1)) for i in range(9)], m["gold"])
    box((hx, front + 9.2, 3.0), (13.8, 0.4, 4.4), m["black"])
    tiles([((hx + s * 3.6, front + 4.6, 5.56), (2.0, 4.4)) for s in (-1, 1)], shadow)
    bricks([((hx + s * 7.4, front + y, -1.6), (0.4, 1.4, 2.4)) for s in (-1, 1) for y in (3, 10)], m["metal"])

    # Red (RJ45): carcasa metálica, hueco escalonado para la pestaña del cable y dos luces.
    rx, rw, rh, rd = 10.5, 16.2, 13.6, 21.0
    rj = box((rx, front + rd / 2, rh / 2 + 0.1), (rw, rd, rh), m["metal"], bevel=0.25)
    cut(rj, box((rx, front, 7.0), (14.6, 3.0, 11.6), m["metal"]))
    plastic = box((rx, front + 8.0, 7.0), (14.6, 15.4, 11.6), m["black"])
    hole = [(-5.9, 2.0), (5.9, 2.0), (5.9, 8.8), (3.1, 8.8), (3.1, 10.2), (1.7, 10.2), (1.7, 11.5), (-1.7, 11.5), (-1.7, 10.2), (-3.1, 10.2), (-3.1, 8.8), (-5.9, 8.8)]
    cut(plastic, prof_y([(rx + x, z) for x, z in hole], front - 1, front + 12.6, m["black"]))
    for i in range(8):  # ocho contactos dorados
        x = rx - 3.556 + i * 1.016
        wire([(x, front + 1.6, 2.15), (x, front + 7.0, 2.3), (x, front + 11.0, 5.4)], 0.2, m["gold"])
    box((rx - 5.5, front + 0.35, 10.9), (2.1, 0.3, 1.3), mat("luz-verde", "#57c26a", 0.4, emission=0.6))
    box((rx + 5.5, front + 0.35, 10.9), (2.1, 0.3, 1.3), mat("luz-ambar", "#f2a541", 0.4, emission=0.6))
    tiles([((rx + s * 4.2, front + 5.5, rh + 0.11), (2.4, 5.6)) for s in (-1, 1)], shadow)
    tiles([((rx + s * 4.2, front + 5.5, rh + 0.12), (1.7, 4.8)) for s in (-1, 1)], m["metal"])
    bricks([((rx + s * (rw / 2 - 0.2), front + y, -1.8), (0.4, 1.8, 2.0)) for s in (-1, 1) for y in (5, 17)], m["metal"])

    # Audio: tres conectores de colores en una torre de plástico.
    ax = 29.5
    box((ax, front + 7.0, 17.6), (12.4, 14, 35.0), m["black"], bevel=0.35)
    for z, color in ((6.6, "#e8829a"), (17.6, "#7fd08a"), (28.6, "#6aa5e0")):
        jack = [(1.8, -5.0), (1.8, 2.3), (3.1, 2.3), (3.45, 1.95), (3.45, 0.7), (4.3, 0.7), (4.3, -0.3)]
        lathe(jack, mat("audio", color, 0.5), c=(ax, front, z), axis="y", steps=32)
        cyl((ax, front + 3.6, z), 1.75, 0.3, m["black"], axis="y", verts=20)
        torus((ax, front + 0.6, z), 1.95, 0.18, m["metal"], axis="y", segments=24, ring=6)  # casquillo de contacto
    bricks([((ax + s * 4.0, front + 12, -1.6), (0.8, 0.4, 2.4)) for s in (-1, 1)], m["metal"])
