"""Multímetro y sensores. Medidas reales en mm."""
import math

import bpy

from partkit import part
from partlib import S, M, arc, box, cut, cyl, join, lathe, mat, prism, torus, wire, font

# ───────────────────────── Ayudas de esta familia ─────────────────────────


def boxes(items, material, warp=None):
    """Muchas cajitas en una sola malla: rejillas, mallas, segmentos, patas de chip.

    `items` es una lista de (centro, tamaño). `warp(x, y, z)` permite inclinar o deformar.
    """
    verts, faces = [], []
    for (x, y, z), (sx, sy, sz) in items:
        b = len(verts)
        for dz in (-sz / 2, sz / 2):
            for dy in (-sy / 2, sy / 2):
                for dx in (-sx / 2, sx / 2):
                    p = (x + dx, y + dy, z + dz)
                    if warp:
                        p = warp(*p)
                    verts.append((p[0] * S, p[1] * S, p[2] * S))
        faces += [
            (b, b + 2, b + 3, b + 1),
            (b + 4, b + 5, b + 7, b + 6),
            (b, b + 1, b + 5, b + 4),
            (b + 2, b + 6, b + 7, b + 3),
            (b, b + 4, b + 6, b + 2),
            (b + 1, b + 3, b + 7, b + 5),
        ]
    mesh = bpy.data.meshes.new("cajitas")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    o = bpy.data.objects.new("cajitas", mesh)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(material)
    return o


def smooth(points, steps=10):
    """Curva suave (Catmull-Rom) que pasa por los puntos: para cables que cuelgan."""
    pts = [points[0]] + list(points) + [points[-1]]
    out = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        for k in range(steps):
            t = k / steps
            out.append(
                tuple(
                    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t**3)
                    for a, b, c, d in zip(p0, p1, p2, p3)
                )
            )
    out.append(tuple(points[-1]))
    return out


def mark(body, c, size, material, rot=(0, 0, 0)):
    """Serigrafía plana y ligera (pocas caras): para letras pequeñas pintadas sobre una pieza."""
    bpy.ops.object.text_add(rotation=[math.radians(a) for a in rot])
    o = bpy.context.object
    o.data.font = font()
    o.data.body = body
    o.data.size = size * S
    o.data.resolution_u = 2
    o.data.align_x = "CENTER"
    o.data.align_y = "CENTER"
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    o.data.materials.append(material)
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def cable(points, r, material):
    """Cable redondo de 8 caras que pasa por los puntos (más ligero que `wire`)."""
    curve = bpy.data.curves.new("cable", "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = r * S
    curve.bevel_resolution = 1
    curve.use_fill_caps = True
    spline = curve.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for point, (x, y, z) in zip(spline.points, points):
        point.co = (x * S, y * S, z * S, 1)
    o = bpy.data.objects.new("cable", curve)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")
    o = bpy.context.object
    o.data.materials.append(material)
    return o


SEGMENTS = {
    "0": "abcdef",
    "1": "bc",
    "2": "abged",
    "3": "abgcd",
    "4": "fgbc",
    "5": "afgcd",
    "6": "afgedc",
    "7": "abc",
    "8": "abcdefg",
    "9": "abcdfg",
}


def seven_segments(value, c, height, material):
    """Número con dígitos de 7 segmentos, tumbado sobre z = c[2] y centrado en c."""
    w, t = height * 0.52, height * 0.125
    pitch = w * 1.45
    digits = [ch for ch in value if ch != "."]
    x0 = c[0] - pitch * (len(digits) - 1) / 2
    items, i = [], 0
    for ch in value:
        if ch == ".":
            items.append(((x0 + (i - 0.5) * pitch, c[1] - height / 2 + t / 2, c[2]), (t, t, 0.06)))
            continue
        x = x0 + i * pitch
        long, tall = w - t * 1.12, height / 2 - t * 1.12
        where = {
            "a": ((x, c[1] + height / 2 - t / 2), (long, t)),
            "g": ((x, c[1]), (long, t)),
            "d": ((x, c[1] - height / 2 + t / 2), (long, t)),
            "f": ((x - w / 2 + t / 2, c[1] + height / 4), (t, tall)),
            "b": ((x + w / 2 - t / 2, c[1] + height / 4), (t, tall)),
            "e": ((x - w / 2 + t / 2, c[1] - height / 4), (t, tall)),
            "c": ((x + w / 2 - t / 2, c[1] - height / 4), (t, tall)),
        }
        for seg in SEGMENTS[ch]:
            (sx, sy), (lx, ly) = where[seg]
            items.append(((sx, sy, c[2]), (lx, ly, 0.06)))
        i += 1
    # Los dígitos de un LCD van un poco inclinados hacia la derecha.
    return boxes(items, material, warp=lambda x, y, z: (x + (y - c[1]) * 0.1, y, z))


def right_angle_header(xs, material, y_face, z, drop, plastic):
    """Tira de pines acodados sobre la cara frontal de una plaquita vertical: salen y bajan."""
    width = (max(xs) - min(xs)) + 2.54
    box(((max(xs) + min(xs)) / 2, y_face - 1.27, z), (width, 2.54, 2.54), plastic, bevel=0.15)
    for x in xs:
        wire([(x, y_face + 2.6, z), (x, y_face - 4.3, z), (x, y_face - 4.3, z - drop)], 0.32, material, square=True)


# ───────────────────────── Multímetro ─────────────────────────


def probe(x, tip_y, color, jack, top, lift=0.0):
    """Punta de prueba tumbada sobre la mesa, con su cable enchufado en el borne `jack`."""
    m = M()
    plastic = mat("punta-" + color, color, 0.45)
    z = 5.6
    # Aguja de acero y mango torneado con su aro para que el dedo no resbale hacia la punta.
    lathe([(0, 0), (0.35, 0.8), (0.95, 3.5), (0.95, 20)], m["metal"], c=(x, tip_y, z), axis="y", steps=20)
    profile = [(1.6, 17), (2.3, 19), (3.0, 31), (3.2, 33), (5.6, 34), (5.6, 36), (4.4, 37.5), (4.2, 40)]
    for i in range(5):  # estrías del agarre
        h = 41 + i * 3.6
        profile += [(4.2, h), (4.7, h + 0.5), (4.7, h + 1.8), (4.2, h + 2.3)]
    profile += [(4.25, 60), (4.7, 96), (4.2, 102), (2.7, 106)]
    for i in range(3):  # anillos del pasacables
        h = 107 + i * 3.4
        profile += [(2.3, h), (2.9, h + 0.5), (2.9, h + 1.7), (2.3, h + 2.2)]
    profile += [(2.2, 118), (0, 118)]
    lathe(profile, plastic, c=(x, tip_y, z), axis="y", steps=16)
    tail = tip_y - 118
    # Clavija banana con funda, de pie en el borne.
    jx, jy = jack
    lathe([(4.3, 0), (4.3, 9), (3.9, 11), (3.6, 20), (2.4, 22), (2.1, 30), (0, 30)], plastic, c=(jx, jy, top), steps=20)
    path = smooth(
        [
            (jx, jy, top + 29),
            (jx, jy - 3, top + 42),
            (jx + 2, jy - 20, top + 44),
            (jx + 6, jy - 40, top + 14),
            (jx + 12, jy - 52, 1.8),
            (x - 22, tail - 46, 1.8 + lift),
            (x - 4, tail - 50, 1.8 + lift),
            (x, tail - 26, 2.6),
            (x, tail + 2, z),
        ],
        steps=6,
    )
    cable(path, 1.5, plastic)


@part("multimetro", view="top")
def multimeter():
    m = M()
    # Tumbado boca arriba: 126 × 70 mm de aparato dentro de su funda de goma.
    holster = mat("funda-goma", "#e2a62b", 0.75)
    face = mat("caratula", "#25282e", 0.55)
    white = mat("serigrafia", "#e8e8e2", 0.6)
    red = mat("serigrafia-roja", "#e2574a", 0.6)
    top = 28.0
    shell = box((0, 0, 15), (78, 134, 30), holster, bevel=7)
    cut(shell, box((0, 0, 30), (67, 123, 4.4), holster, bevel=2.5))
    box((0, 0, top - 1), (66.4, 122.4, 2), face, bevel=0.8)
    for side in (-1, 1):  # costillas de agarre a los lados de la funda
        for i in range(6):
            box((side * 39, -30 + i * 9, 15), (1.5, 4.2, 19), holster)
    # Pie plegable y tapa de la pila, por detrás.
    box((0, 6, 0.2), (40, 78, 1.2), mat("pie", "#2f3238", 0.6), bevel=0.5)
    box((0, -46, 0.3), (46, 22, 1.0), holster, bevel=0.4)

    # Pantalla LCD de 3 dígitos y medio.
    box((0, 41, top + 0.3), (54, 27, 1.0), m["black"], bevel=0.5)
    box((0, 41, top + 0.75), (48, 20, 0.3), mat("lcd", "#a9b49a", 0.35), bevel=0.1)
    seven_segments("12.60", (1.5, 41, top + 0.93), 13.5, mat("lcd-digito", "#20251d", 0.5))

    # Perilla selectora: disco estriado con una barra para agarrar y la flecha blanca.
    cy = -3.0
    lathe([(17, 0), (17, 2.2), (16.2, 3.2), (0, 3.2)], m["black"], c=(0, cy, top), steps=40)
    for i in range(36):
        a = math.radians(i * 10)
        box((16.9 * math.sin(a), cy + 16.9 * math.cos(a), top + 1.3), (1.1, 0.9, 2.4), m["black"], rot=(0, 0, -i * 10))
    pointer = 54.0  # apunta a 20 V de corriente continua
    box((0, cy, top + 5.6), (8.5, 32.5, 5.4), mat("perilla", "#33363d", 0.5), bevel=1.6, rot=(0, 0, -pointer))
    pa = math.radians(pointer)
    box((10.5 * math.sin(pa), cy + 10.5 * math.cos(pa), top + 8.34), (1.5, 9, 0.12), white, rot=(0, 0, -pointer))

    # Escalas alrededor de la perilla: 20 posiciones, como en los multímetros de bolsillo.
    labels = ["OFF", "600", "200", "20", "2", "200m", "200µ", "2m", "20m", "200m", "10A", "hFE", "", "200", "2k", "20k", "200k", "2M", "200", "600"]
    for i, label in enumerate(labels):
        a = math.radians(i * 18)
        sx, sy = math.sin(a), math.cos(a)
        box((18.9 * sx, cy + 18.9 * sy, top + 0.04), (0.6, 1.6, 0.08), white, rot=(0, 0, -i * 18))
        ink = red if label in ("OFF", "10A") else white
        if label:
            mark(label, (23.1 * sx, cy + 23.1 * sy, top + 0.05), 2.1, ink)
    # Símbolo del diodo en la posición 12: un triángulo y una raya.
    a = math.radians(12 * 18)
    dx, dy = 23.1 * math.sin(a), cy + 23.1 * math.cos(a)
    prism([(-1.3, -1.1), (0.7, 0), (-1.3, 1.1)], 0.06, white, c=(dx, dy, top + 0.02))
    box((dx + 1.0, dy, top + 0.05), (0.4, 2.4, 0.06), white)
    # Un arco y una letra por cada zona: voltios en continua, amperios, ohmios y voltios en alterna.
    for start, end, name, ink in ((1, 5, "V⎓", white), (6, 10, "A⎓", white), (13, 17, "Ω", white), (18, 19, "V~", red)):
        pts = [(26.4 * math.sin(math.radians(d)), cy + 26.4 * math.cos(math.radians(d)), top + 0.05) for d in range(start * 18 - 6, end * 18 + 7, 6)]
        wire(pts, 0.22, ink, square=True)
        mid = math.radians((start + end) * 9)
        mark(name, (29.6 * math.sin(mid), cy + 29.6 * math.cos(mid), top + 0.05), 3.0, ink)

    # Tres bornes: 10 A, el de voltios/ohmios/miliamperios y COM (el común, para la punta negra).
    jacks = ((-21, "#c8362b", "10A"), (0, "#c8362b", "VΩmA"), (21, "#17191d", "COM"))
    jy = -47.0
    for x, color, label in jacks:
        ring = mat("borne" + color, color, 0.5)
        lathe([(6.2, 0), (6.2, 1.6), (5.4, 2.4), (4.4, 2.4), (4.4, 0.4), (0, 0.4)], ring, c=(x, jy, top), steps=24)
        cyl((x, jy, top + 0.5), 2.1, 0.5, m["metal"], verts=20)
        mark(label, (x, jy - 9.6, top + 0.05), 2.6, white)
    probe(58, 62, "#c8362b", (0, jy), top + 0.4)
    probe(74, 56, "#1d1f24", (21, jy), top + 0.4, lift=3.0)  # este cable pasa por encima del rojo


# ───────────────────────── Sensores ─────────────────────────


@part("ldr", view="top")
def ldr():
    m = M()
    # Pastilla de 5 mm con dos lados planos, mirando hacia arriba; las patas salen por detrás.
    flat = math.degrees(math.asin(2.15 / 2.55))
    outline = arc(0, 0, 2.55, -flat, flat, 10) + arc(0, 0, 2.55, 180 - flat, 180 + flat, 10)
    inner = [(x * 0.9, y * 0.9) for x, y in outline]
    base = 18.0
    prism(outline, 1.9, mat("ldr-ceramica", "#e7dfcb", 0.6), c=(0, 0, base), bevel=0.15)
    prism(inner, 0.06, mat("ldr-electrodo", "#cdbb8c", 0.4, 0.6), c=(0, 0, base + 1.9))
    # La pista sensible serpentea entre los dos electrodos.
    track, rows = [], 8
    for i in range(rows):
        y = -1.54 + i * 0.44
        half = math.sqrt(max(2.0**2 - y * y, 0.1)) * 0.86
        left, right = (-half, y, base + 2.0), (half, y, base + 2.0)
        track += [left, right] if i % 2 == 0 else [right, left]
    wire(track, 0.085, mat("ldr-pista", "#b23a22", 0.55))
    for x in (-1.7, 1.7):
        cyl((x, 0, base + 1.98), 0.36, 0.1, m["metal"], verts=16)
        wire([(x, 0, base + 0.2), (x, 0, 0)], 0.25, m["metal"])
        cyl((x, 0, base - 0.1), 0.55, 0.3, mat("ldr-gota", "#c8b98f", 0.5), verts=16)
    # Capa de resina transparente que protege la pista.
    prism(outline, 0.5, mat("ldr-resina", "#f6f2e8", 0.06, alpha=0.16), c=(0, 0, base + 1.9), bevel=0.2)


@part("dht11")
def dht11():
    m = M()
    pcb = mat("dht-pcb", "#1c3f7a", 0.5)
    blue = mat("dht", "#3f92d8", 0.5)
    silk = mat("dht-serigrafia", "#e8e8e2", 0.6)
    # Plaquita de 16 × 40 mm con agujero para tornillo; el frente mira hacia −Y.
    board = box((0, 0, 20), (16, 1.6, 40), pcb, bevel=0.25)
    cut(board, cyl((0, 0, 36.2), 1.6, 4, pcb, axis="y", verts=24))
    torus((0, -0.82, 36.2), 2.1, 0.12, m["metal"], axis="y", segments=24, ring=6)

    # Sensor: caja azul de 12 × 15,5 × 5,5 mm con su rejilla.
    y_face = -0.8 - 5.5
    body = box((0, -0.8 - 2.75, 24.2), (12, 5.5, 15.5), blue, bevel=0.35)
    box((0, -0.8 - 0.6, 15.9), (12, 1.2, 1.4), blue, bevel=0.2)  # escalón por donde salen las patas
    holes = []
    for col in range(4):
        for row in range(5):
            if (col, row) in ((1, 3), (2, 3)):
                continue
            holes.append(box((-3.9 + col * 2.6, y_face, 19.1 + row * 2.55), (1.55, 2.4, 1.55), blue))
    holes.append(box((0, y_face, 19.1 + 3 * 2.55), (4.15, 2.4, 1.55), blue))  # la ventana ancha
    cut(body, join(holes))
    box((0, y_face + 1.3, 24.2), (10.6, 0.2, 13.4), m["black"])  # el fondo oscuro tras la rejilla
    for x in (-3.81, -1.27, 1.27, 3.81):  # las 4 patas del sensor, soldadas a la plaquita
        wire([(x, -1.4, 15.4), (x, -1.4, 13.2), (x, 1.4, 13.2)], 0.25, m["metal"], square=True)
        cyl((x, 0.9, 13.2), 0.7, 0.3, m["metal"], axis="y", verts=12)

    # Resistencia y LED de montaje superficial, y los 3 pines acodados.
    boxes([((-4.2, -1.1, 9.6), (2.0, 0.6, 1.2))], m["black"])
    boxes([((-5.1, -1.1, 9.6), (0.4, 0.66, 1.3)), ((-3.3, -1.1, 9.6), (0.4, 0.66, 1.3))], m["metal"])
    boxes([((4.2, -1.1, 9.6), (2.0, 0.6, 1.2))], mat("dht-led", "#f0d9a0", 0.3, alpha=0.85))
    boxes([((5.1, -1.1, 9.6), (0.4, 0.66, 1.3)), ((3.3, -1.1, 9.6), (0.4, 0.66, 1.3))], m["metal"])
    right_angle_header((-2.54, 0, 2.54), m["gold"], -0.8, 2.6, 9.5, m["black"])
    for x, label in ((-4.2, "+"), (0, "OUT"), (4.2, "−")):
        mark(label, (x, -0.82, 5.6), 1.5, silk, rot=(90, 0, 0))


@part("dht22")
def dht22():
    """DHT22 (AM2302) en módulo: el hermano mayor del DHT11, blanco y más grande."""
    m = M()
    pcb = mat("dht22-pcb", "#1d2330", 0.5)
    white = mat("dht22", "#eeeee8", 0.5)
    silk = mat("dht-serigrafia", "#e8e8e2", 0.6)
    # Plaquita de 18 × 32 mm; el sensor sobresale por arriba con su oreja para el tornillo.
    box((0, 0, 16), (18, 1.6, 32), pcb, bevel=0.25)

    # Sensor: caja blanca de 15,1 × 25 × 7,7 mm con rejilla de 4 × 6 ventanas y una oreja arriba.
    depth = 7.7
    y_face = -0.8 - depth
    z0, h = 14.0, 25.0  # base y alto de la caja
    body = box((0, -0.8 - depth / 2, z0 + h / 2), (15.1, depth, h), white, bevel=0.4)
    ear = box((0, -0.8 - 1.0, z0 + h + 3.2), (8.4, 2.0, 7.0), white, bevel=0.5)
    cut(ear, cyl((0, -1.8, z0 + h + 3.6), 1.6, 4, white, axis="y", verts=24))
    holes = []
    for col in range(4):
        for row in range(6):
            holes.append(box((-4.65 + col * 3.1, y_face, z0 + 3.6 + row * 3.3), (2.1, 2.4, 2.3), white))
    cut(body, join(holes))
    box((0, y_face + 0.9, z0 + h / 2 + 0.6), (13.2, 0.2, 20.5), m["black"])  # el fondo oscuro tras la rejilla
    # Escalón por donde salen las 4 patas, soldadas a la plaquita.
    box((0, -0.8 - 0.8, z0 - 0.6), (15.1, 1.6, 1.2), white, bevel=0.2)
    for x in (-3.81, -1.27, 1.27, 3.81):
        wire([(x, -1.4, z0 - 1.0), (x, -1.4, z0 - 2.6), (x, 1.4, z0 - 2.6)], 0.25, m["metal"], square=True)
        cyl((x, 0.9, z0 - 2.6), 0.7, 0.3, m["metal"], axis="y", verts=12)

    # Resistencia de 10 kΩ y condensador de montaje superficial, y los 3 pines acodados.
    boxes([((-4.6, -1.1, 8.4), (2.0, 0.6, 1.2))], m["black"])
    boxes([((-5.5, -1.1, 8.4), (0.4, 0.66, 1.3)), ((-3.7, -1.1, 8.4), (0.4, 0.66, 1.3))], m["metal"])
    boxes([((4.6, -1.1, 8.4), (2.0, 0.6, 1.2))], mat("smd-cap", "#b58a5a", 0.5))
    boxes([((5.5, -1.1, 8.4), (0.4, 0.66, 1.3)), ((3.7, -1.1, 8.4), (0.4, 0.66, 1.3))], m["metal"])
    right_angle_header((-2.54, 0, 2.54), m["gold"], -0.8, 2.6, 9.5, m["black"])
    for x, label in ((-4.2, "+"), (0, "OUT"), (4.2, "−")):
        mark(label, (x, -0.82, 5.6), 1.5, silk, rot=(90, 0, 0))


@part("sensor-suelo")
def soil_sensor():
    m = M()
    mask = mat("suelo-pcb", "#1d2330", 0.5)
    tin = mat("estanado", "#c9ccd0", 0.32, 1.0)

    def leg(inset, tip, top):
        """Contorno de la pata derecha, con la punta en `tip` y el borde metido `inset` mm."""
        return [(3.5 + inset, tip + 8), (6.75, tip), (10 - inset, tip + 8), (10 - inset, top), (3.5 + inset, top)]

    # Horquilla de 60 × 20 mm: cabeza con el conector y dos patas que acaban en punta.
    outline = (
        [(-10, 8), (-6.75, 0), (-3.5, 8), (-3.5, 41)]
        + arc(0, 41, 3.5, 180, 0, 10)[1:-1]
        + [(3.5, 41), (3.5, 8), (6.75, 0), (10, 8)]
        + arc(8, 58, 2, 0, 90, 5)
        + arc(-8, 58, 2, 90, 180, 5)
    )
    board = prism(outline, 1.6, mask, c=(0, 0.8, 0), axis="y")
    holes = [cyl((x, 0, 54.5), 1.5, 4, mask, axis="y", verts=20) for x in (-6.2, 6.2)]
    cut(board, join(holes))
    for face_y, depth in ((-0.8, 0.05), (0.85, 0.05)):  # las patas van estañadas por las dos caras
        for sign in (-1, 1):
            shape = [(sign * x, z) for x, z in leg(0.55, 1.2, 43)]
            if sign < 0:
                shape.reverse()
            prism(shape, depth, tin, c=(0, face_y, 0), axis="y")
    # Pistas que suben de cada pata al conector.
    for sign in (-1, 1):
        wire([(sign * 6.75, -0.82, 43), (sign * 6.75, -0.82, 49), (sign * 1.27, -0.82, 52.5), (sign * 1.27, -0.82, 55)], 0.3, tin, square=True)
        torus((sign * 6.2, -0.82, 54.5), 1.95, 0.12, tin, axis="y", segments=20, ring=6)
    # Conector de 2 pines acodados que asoman por arriba.
    box((0, -0.8 - 1.27, 56.4), (5.08, 2.54, 2.54), m["black"], bevel=0.15)
    for x in (-1.27, 1.27):
        wire([(x, 1.8, 56.4), (x, -5.1, 56.4), (x, -5.1, 65.5)], 0.32, m["gold"], square=True)


def soic(c, long, material, metal):
    """Chip de montaje superficial pegado a la cara trasera (+Y) de una plaquita vertical."""
    x, y, z = c
    box((x, y + 0.75, z), (long, 1.5, 3.9), material, bevel=0.15)
    legs = []
    n = int(long // 1.27)
    for i in range(n):
        lx = x - (n - 1) * 0.635 + i * 1.27
        for side in (-1, 1):
            legs.append(((lx, y + 0.25, z + side * 2.55), (0.42, 0.5, 1.3)))
    boxes(legs, metal)


@part("ultrasonido")
def ultrasonic():
    m = M()
    pcb = mat("hc-pcb", "#2459a6", 0.5)
    silk = mat("hc-serigrafia", "#e8e8e2", 0.6)
    alu = mat("aluminio", "#c9ccd1", 0.28, 1.0)
    # Plaquita de 45 × 20 mm con un agujero en cada esquina. El frente mira hacia −Y.
    board = box((0, 0, 10), (45, 1.6, 20), pcb, bevel=0.25)
    cut(board, join([cyl((x, 0, z), 0.9, 4, pcb, axis="y", verts=16) for x in (-21, 21) for z in (1.5, 18.5)]))

    # Los dos «ojos»: cápsulas de aluminio de 16 mm con el borde doblado y una malla al frente.
    for x in (-13, 13):
        lathe(
            [(7.6, 0), (8, 0.5), (8, 10.9), (7.75, 11.7), (7.25, 12), (6.75, 11.8), (6.55, 11.2), (6.55, 10.6), (0, 10.6)],
            alu,
            c=(x, -0.8, 10),
            axis="y",
            steps=48,
        )
        cyl((x, -0.8 - 10.68, 10), 6.5, 0.1, mat("hc-fondo", "#15171a", 0.7), axis="y", verts=32)
        mesh = []
        for i in range(-8, 9):
            d = i * 0.75
            half = math.sqrt(6.5**2 - d * d)
            mesh.append(((x + d, -0.8 - 10.95, 10), (0.2, 0.18, half * 2)))
            mesh.append(((x, -0.8 - 11.05, 10 + d), (half * 2, 0.18, 0.2)))
        boxes(mesh, m["steel"])
    for x, label in ((-19.6, "T"), (19.6, "R")):
        mark(label, (x, -0.82, 9.9), 1.7, silk, rot=(90, 0, 0))

    # Cristal de cuarzo: la cápsula ovalada entre los dos ojos.
    oval = arc(3.2, 0, 2.3, -90, 90, 8) + arc(-3.2, 0, 2.3, 90, 270, 8)
    prism(oval, 3.5, alu, c=(0, -0.8, 16.6), axis="y", bevel=0.4)
    prism([(px * 1.06, pz * 1.12) for px, pz in oval], 0.5, alu, c=(0, -0.8, 16.6), axis="y")

    # Cuatro pines acodados y sus nombres.
    xs = (-3.81, -1.27, 1.27, 3.81)
    right_angle_header(xs, m["gold"], -0.8, 1.9, 8.5, m["black"])
    for x, label in zip(xs, ("Vcc", "Trig", "Echo", "Gnd")):
        mark(label, (x * 1.22, -0.82, 4.4), 1.05, silk, rot=(90, 0, 0))
    mark("HC-SR04", (0, -0.82, 7.0), 1.25, silk, rot=(90, 0, 0))

    # Por detrás: los tres chips que generan el pulso y escuchan el eco, y las soldaduras.
    for x, long in ((-13.5, 8.7), (0, 9.9), (13.5, 8.7)):
        soic((x, 0.8, 11.5), long, m["black"], m["metal"])
    parts_back, pads = [], []
    for x, z in ((-19, 5), (-8, 4.2), (7.5, 4.2), (19, 5), (-6.5, 17.2), (6.5, 17.2), (-19, 16), (19, 16)):
        parts_back.append(((x, 1.1, z), (1.6, 0.6, 0.8)))
        pads += [((x - 0.75, 1.1, z), (0.35, 0.66, 0.86)), ((x + 0.75, 1.1, z), (0.35, 0.66, 0.86))]
    boxes(parts_back, m["smd"])
    boxes(pads, m["metal"])
    for x in (-13, 13):
        for dx in (-2.5, 2.5):
            cyl((x + dx, 0.95, 5.2), 0.8, 0.35, m["metal"], axis="y", verts=12)
