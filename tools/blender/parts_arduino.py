"""Arduino Uno, protoboard y cables puente. Medidas reales en mm.

Contrato con render_scenes.py (modo «Armar»): no cambian las posiciones de las tiras de pines del
Arduino (`HEADERS`), ni `bb_hole`, ni `BB`, ni la firma de `jumper`.
"""
import math

import bmesh
import bpy

from partkit import part
from partlib import M, S, arc, box, cut, cyl, join, lathe, mat, place, plane, prism, wire, font
from parts_componentes import tact
from parts_placa import passives, smd_cap
from parts_varios import dip

# ───────────────────────── Geometría directa ─────────────────────────


def _link(name, bm, materials):
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    for material in materials:
        mesh.materials.append(material)
    o = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(o)
    return o


def perforated(rect, holes, top, bottom, body, floor, mouth=1.7, hole=1.0, taper=0.45, depth=2.4, edge=0.3, well=None):
    """Bloque de plástico con agujeros cuadrados de embudo, sin usar booleanos.

    rect = (x0, y0, x1, y1); holes = centros (x, y). Cada agujero baja en chaflán de `mouth` a `hole`,
    sigue recto hasta `depth` y termina en un fondo de material `floor` (la lámina de contacto).
    """
    xa, ya, xb, yb = rect
    well = well or body
    bm = bmesh.new()

    def v(x, y, z):
        return bm.verts.new((x * S, y * S, z * S))

    def square(cx, cy, half, z):
        return [v(cx - half, cy - half, z), v(cx + half, cy - half, z), v(cx + half, cy + half, z), v(cx - half, cy + half, z)]

    def band(a, b, index):
        for i in range(4):
            face = bm.faces.new((a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]))
            face.material_index = index

    # Cara superior: un rectángulo con todas las bocas recortadas.
    rim = [v(xa + edge, ya + edge, top), v(xb - edge, ya + edge, top), v(xb - edge, yb - edge, top), v(xa + edge, yb - edge, top)]
    edges = [bm.edges.new((rim[i], rim[(i + 1) % 4])) for i in range(4)]
    mouths = []
    for cx, cy in holes:
        loop = square(cx, cy, mouth / 2, top)
        edges += [bm.edges.new((loop[i], loop[(i + 1) % 4])) for i in range(4)]
        mouths.append(loop)
    bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=False, edges=edges, normal=(0, 0, 1))
    bm.normal_update()
    for face in bm.faces:
        if face.normal.z < 0:
            face.normal_flip()
    # Embudo, pozo y fondo de cada agujero.
    for (cx, cy), loop in zip(holes, mouths):
        throat = square(cx, cy, hole / 2, top - taper)
        deep = square(cx, cy, hole / 2, top - depth)
        band(throat, loop, 0)
        band(deep, throat, 1)
        bm.faces.new(deep).material_index = 2
    # Canto en chaflán, paredes y base.
    upper = [v(xa, ya, top - edge), v(xb, ya, top - edge), v(xb, yb, top - edge), v(xa, yb, top - edge)]
    lower = [v(xa, ya, bottom), v(xb, ya, bottom), v(xb, yb, bottom), v(xa, yb, bottom)]
    band(upper, rim, 0)
    band(lower, upper, 0)
    bm.faces.new(list(reversed(lower)))
    return _link("bloque", bm, [body, well, floor])


def ribbon(points, width, z, material):
    """Pista de cobre bajo el barniz: una cinta plana que sigue `points` (x, y) con las esquinas a inglete."""
    bm = bmesh.new()
    half = width / 2
    left, right = [], []
    for i, (x, y) in enumerate(points):
        dirs = []
        for (xa, ya), (xb, yb) in ((points[max(i - 1, 0)], (x, y)), ((x, y), points[min(i + 1, len(points) - 1)])):
            length = math.hypot(xb - xa, yb - ya)
            if length:
                dirs.append(((xb - xa) / length, (yb - ya) / length))
        nx, ny = sum(-dy for _dx, dy in dirs), sum(dx for dx, _dy in dirs)
        norm = math.hypot(nx, ny)
        nx, ny = nx / norm, ny / norm
        reach = half / max(nx * -dirs[0][1] + ny * dirs[0][0], 0.3)
        left.append(bm.verts.new(((x + nx * reach) * S, (y + ny * reach) * S, z * S)))
        right.append(bm.verts.new(((x - nx * reach) * S, (y - ny * reach) * S, z * S)))
    for i in range(len(points) - 1):
        bm.faces.new((right[i], right[i + 1], left[i + 1], left[i]))
    return _link("pista", bm, [material])


def discs(points, r, z, material, verts=10):
    """Círculos planos (vías, marcas) en los puntos (x, y): una sola cara cada uno."""
    bm = bmesh.new()
    for x, y in points:
        bm.faces.new([bm.verts.new(((x + r * math.cos(2 * math.pi * k / verts)) * S, (y + r * math.sin(2 * math.pi * k / verts)) * S, z * S)) for k in range(verts)])
    return _link("discos", bm, [material])


def solder(points, material, r=0.55, drop=0.85):
    """Puntas soldadas que asoman por debajo de la placa: un conito de estaño por pata."""
    bm = bmesh.new()
    for x, y in points:
        ring = [bm.verts.new(((x + r * math.cos(math.pi * k / 3)) * S, (y + r * math.sin(math.pi * k / 3)) * S, 0)) for k in range(6)]
        tip = bm.verts.new((x * S, y * S, -drop * S))
        for k in range(6):
            bm.faces.new((ring[(k + 1) % 6], ring[k], tip))
    return _link("soldadura", bm, [material])


def silk(body, c, size, material, rotz=0.0, align="CENTER"):
    """Serigrafía: texto plano y liviano pegado a la superficie (c es el punto de apoyo en mm)."""
    curve = bpy.data.curves.new("serigrafia", "FONT")
    curve.font = font()
    curve.body = body
    curve.size = size * S
    curve.resolution_u = 2
    curve.align_x = align
    curve.align_y = "CENTER"
    o = bpy.data.objects.new("serigrafia", curve)
    bpy.context.collection.objects.link(o)
    o.rotation_euler = (0, 0, math.radians(rotz))
    o.location = (c[0] * S, c[1] * S, (c[2] + 0.03) * S)
    o.data.materials.append(material)
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def smd_ic(c, size, leads, material, pitch=0.65, reach=0.9, dot=True):
    """Chip de montaje superficial con `leads` patitas en cada lado largo (ala de gaviota)."""
    m = M()
    x, y, z = c
    sx, sy, sz = size
    box((x, y, z + 0.1 + sz / 2), size, material, bevel=0.08)
    for i in range(leads):
        px = x - (leads - 1) * pitch / 2 + i * pitch
        for side in (-1, 1):
            box((px, y + side * (sy / 2 + reach / 2), z + 0.12), (pitch * 0.5, reach, 0.24), m["metal"])
    if dot:
        cyl((x - sx / 2 + 0.6, y - sy / 2 + 0.6, z + 0.1 + sz), 0.25, 0.03, m["mark"], verts=12)


# ───────────────────────── Arduino Uno ─────────────────────────

BOARD = {"w": 68.58, "d": 53.34, "th": 1.6}
# Tiras de pines hembra: (x inicial, y del eje, número de pines). Las usa render_scenes.pin().
HEADERS = {
    "digital-alto": (18.5, 53.4 - 2.5, 10),  # SCL, SDA, AREF, GND, 13 … 8
    "digital-bajo": (44.9, 53.4 - 2.5, 8),  # 7 … 0
    "energia": (27.4, 2.5, 8),  # NC, IOREF, RESET, 3.3V, 5V, GND, GND, Vin
    "analogicas": (49.8, 2.5, 6),  # A0 … A5
}
HEADER_H = 8.5


def female(x0, y, pins, th):
    """Tira de pines hembra: cada agujero tiene su embudo y, al fondo, el contacto dorado."""
    m = M()
    centers = [(x0 + 1.27 + i * 2.54, y) for i in range(pins)]
    perforated((x0, y - 1.27, x0 + pins * 2.54, y + 1.27), centers, th + HEADER_H, th, m["black"], m["brass"], mouth=1.75, hole=0.95, taper=0.5, depth=3.2, edge=0.18, well=m["dark"])
    # Puntas soldadas que asoman por debajo de la placa.
    solder(centers, m["metal"])


def pin_block(xs, ys, th, height=2.5, pin=6.0):
    """Conector macho (ICSP): base negra y postes dorados cuadrados."""
    m = M()
    box(((xs[0] + xs[-1]) / 2, (ys[0] + ys[-1]) / 2, th + height / 2), (xs[-1] - xs[0] + 2.54, ys[-1] - ys[0] + 2.54, height), m["black"], bevel=0.25)
    posts = []
    for x in xs:
        for y in ys:
            posts.append(box((x, y, th + (height + pin) / 2), (0.64, 0.64, height + pin), m["gold"]))
    join(posts)


def usb_b(th):
    """Conector USB tipo B: caja de chapa con la boca de esquinas recortadas y el bloque blanco dentro."""
    m = M()
    x0, cy, length, width, height = -6.35, 38.4, 16.4, 12.0, 10.9
    cz = th + height / 2
    shell = box((x0 + length / 2, cy, cz), (length, width, height), m["metal"], bevel=0.45)
    # Boca: 8,45 × 7,78 mm con las dos esquinas de arriba en chaflán.
    half_w, half_h, chamfer = 4.25, 3.9, 1.7
    mouth = [(-half_w, -half_h), (half_w, -half_h), (half_w, half_h - chamfer), (half_w - chamfer, half_h), (-half_w + chamfer, half_h), (-half_w, half_h - chamfer)]
    cut(shell, prism([(-z, y) for y, z in mouth], 10.5, m["steel"], c=(x0 - 0.5, cy, cz), axis="x"))
    box((x0 + 5.2, cy, cz), (9.0, 5.6, 3.1), m["white"], bevel=0.15)
    for dy in (-1.25, 1.25):
        for dz in (-1, 1):
            box((x0 + 4.4, cy + dy, cz + dz * 1.58), (6.4, 1.0, 0.08), m["gold"])
    # Costura de la chapa doblada y pestañas de retención.
    box((x0 + length / 2, cy, th + height + 0.01), (length - 1.2, 0.18, 0.04), m["steel"])
    for dy in (-3.0, 3.0):
        box((x0 + 5.0, cy + dy, th + height + 0.01), (3.2, 1.3, 0.05), m["steel"])
    for side in (-1, 1):
        box((x0 + 6.0, cy + side * (width / 2 + 0.01), cz + 0.6), (3.4, 0.05, 1.8), m["steel"])
        box((x0 + 12.4, cy + side * (width / 2 - 0.3), th - 1.2), (1.6, 0.4, 2.6), m["metal"])  # patas de anclaje


def power_jack(th):
    """Conector de barril de 5,5/2,1 mm: frente cuadrado, lomo redondo y espiga en el centro."""
    m = M()
    x0, cy, length, width = -1.8, 7.7, 14.2, 9.0
    axis_z = th + 6.6
    front = box((x0 + 1.9, cy, th + 5.5), (3.8, width, 11.0), m["black"], bevel=0.35)
    cut(front, cyl((x0 + 1.0, cy, axis_z), 3.2, 6, m["dark"], axis="x"))
    box((x0 + length / 2 + 1.9, cy, th + 3.4), (length - 3.8, width, 6.8), m["black"], bevel=0.3)
    barrel = cyl((x0 + 3.8 + 4.4, cy, axis_z), 4.5, 8.8, m["black"], axis="x", bevel=0.25)
    cut(barrel, cyl((x0 + 4.0, cy, axis_z), 3.2, 10, m["dark"], axis="x"))
    cyl((x0 + 9.2, cy, axis_z), 3.2, 0.1, m["dark"], axis="x")  # fondo del hueco
    lathe([(1.0, 0), (1.0, 7.0), (0.75, 7.6), (0, 7.8)], m["metal"], c=(x0 + 9.2, cy, axis_z), axis="x", steps=16).rotation_euler[1] = -math.pi / 2
    box((x0 + 6.5, cy + width / 2 + 0.2, th + 2.2), (2.6, 0.4, 4.4), m["metal"])  # contacto lateral
    box((x0 + length + 0.1, cy, th + 2.6), (0.4, 3.0, 5.2), m["metal"])  # contacto trasero
    join([box((x, y, -0.6), (0.5, 2.2, 1.2), m["metal"]) for x, y in ((x0 + 6.5, cy + 4.5), (x0 + 13.6, cy), (x0 + 10.5, cy - 0.2))])


def crystal(c, material):
    """Cristal de cuarzo HC-49S: lata ovalada baja sobre su base."""
    x, y, z = c
    outline = lambda r, half: arc(half, 0, r, -90, 90, 8) + arc(-half, 0, r, 90, 270, 8)  # noqa: E731
    prism(outline(2.5, 3.2), 0.5, material, c=(x, y, z))
    prism(outline(2.15, 3.2), 3.1, material, c=(x, y, z + 0.5), bevel=0.35)


def dip_socket(c, pins):
    """Zócalo DIP: dos largueros con sus contactos y travesaños que los unen."""
    m = M()
    x, y, z = c
    n = pins // 2
    length, height = n * 2.54 + 1.0, 3.0
    for side in (-1, 1):
        centers = [(x - (n - 1) * 1.27 + i * 2.54, y + side * 3.81) for i in range(n)]
        perforated((x - length / 2, y + side * 3.81 - 1.3, x + length / 2, y + side * 3.81 + 1.3), centers, z + height, z, m["black"], m["brass"], mouth=1.5, hole=0.9, taper=0.35, depth=1.6, edge=0.15, well=m["dark"])
        solder(centers, m["metal"])
    for dx in (-length / 2 + 0.7, -length / 6, length / 6, length / 2 - 0.7):
        box((x + dx, y, z + 1.1), (1.4, 5.2, 2.2), m["black"])


@part("arduino-uno", view="top")
def arduino():
    m = M()
    w, d, th = BOARD["w"], BOARD["d"], BOARD["th"]
    teal = mat("pcb-arduino", "#0f7f8c", 0.5)
    copper = mat("pista-arduino", "#1b97a4", 0.45)
    silk_white = m["white"]

    # Placa con su contorno real: esquina recortada arriba y saliente a la derecha.
    outline = [(0, 0), (66.04, 0), (66.04, 2.54), (w, 5.08), (w, 37.85), (66.04, 40.39), (66.04, 51.82), (64.52, d), (0, d)]
    pcb = prism(outline, th, teal, bevel=0.12)
    holes = join([cyl((x, y, th / 2), 1.6, 4, teal, verts=24) for x, y in ((14.0, 2.54), (15.24, 50.8), (66.04, 7.62), (66.04, 35.56))])
    cut(pcb, holes)

    for x0, y, pins in HEADERS.values():
        female(x0, y, pins, th)

    usb_b(th)
    power_jack(th)

    # Microcontrolador en su zócalo. La muesca mira hacia el conector ICSP, como en la placa real.
    chip = (47.0, 14.8)
    dip_socket((*chip, th), 28)
    place(lambda: dip(28, "ATMEGA328P"), (*chip, th), rotz=180)

    place(lambda: tact(6.0, "#c4452f"), (6.4, 49.3, th))  # botón de reinicio
    place(smd_cap, (18.9, 8.3, th))
    place(smd_cap, (26.0, 8.3, th))

    # Cristal de 16 MHz.
    crystal((17.6, 29.6, th), m["metal"])
    silk("16.000", (17.6, 29.6, th + 3.6), 1.5, m["steel"])

    # Chip que traduce el USB (QFN de 5 × 5 mm) con sus patitas por los cuatro lados.
    ux, uy = 23.6, 38.4
    box((ux, uy, th + 0.5), (5.0, 5.0, 0.9), m["black"], bevel=0.08)
    pads = []
    for i in range(8):
        offset = -1.75 + i * 0.5
        for dx, dy, sx, sy in ((offset, -2.55, 0.25, 0.5), (offset, 2.55, 0.25, 0.5), (-2.55, offset, 0.5, 0.25), (2.55, offset, 0.5, 0.25)):
            pads.append(box((ux + dx, uy + dy, th + 0.1), (sx, sy, 0.2), m["metal"]))
    join(pads)
    cyl((ux - 1.8, uy - 1.8, th + 0.95), 0.3, 0.03, m["mark"], verts=12)
    silk("16U2", (ux + 0.3, uy + 0.2, th + 0.95), 1.0, m["mark"])
    pin_block((17.2, 19.74, 22.28), (44.1, 46.64), th)  # ICSP del chip USB

    # Regulador de 5 V (SOT-223): aleta ancha arriba y tres patas abajo.
    rx, ry = 14.6, 19.6
    box((rx, ry, th + 0.9), (6.5, 3.5, 1.6), m["black"], bevel=0.12)
    box((rx, ry + 2.6, th + 0.15), (3.0, 1.9, 0.3), m["metal"])
    join([box((rx + dx, ry - 2.6, th + 0.15), (0.75, 1.9, 0.3), m["metal"]) for dx in (-2.3, 0, 2.3)])
    # Diodo de protección junto al conector de energía.
    box((15.6, 14.2, th + 1.1), (4.3, 2.6, 2.0), m["black"], bevel=0.12)
    plane((14.2, 14.2, th + 2.12), (0.6, 2.4), m["mark"])
    join([box((15.6 + s * 2.4, 14.2, th + 0.5), (0.8, 1.5, 1.0), m["metal"]) for s in (-1, 1)])
    # Fusible rearmable, regulador de 3,3 V, transistor y amplificador.
    box((22.6, 24.4, th + 0.5), (4.5, 3.2, 0.9), mat("fusible", "#3c4a3a", 0.45), bevel=0.1)
    join([box((22.6 + s * 2.0, 24.4, th + 0.5), (0.6, 3.3, 1.0), m["metal"]) for s in (-1, 1)])
    silk("501", (22.6, 24.4, th + 0.95), 1.2, m["mark"])
    smd_ic((24.6, 15.6, th), (2.9, 1.6, 1.0), 3, m["black"], pitch=0.95, reach=0.6, dot=False)
    smd_ic((24.6, 20.2, th), (2.9, 1.3, 0.95), 2, m["black"], pitch=1.9, reach=0.55, dot=False)
    smd_ic((28.3, 26.0, th), (3.0, 3.0, 0.9), 4, m["black"], pitch=0.65, reach=0.9)
    # Resonador del microcontrolador.
    box((37.0, 22.6, th + 0.55), (3.2, 1.3, 0.9), mat("ceramica", "#d8d2c4", 0.6), bevel=0.08)
    join([box((37.0 + dx, 22.6, th + 0.35), (0.5, 1.4, 0.7), m["metal"]) for dx in (-1.2, 0, 1.2)])

    pin_block((63.64, 66.18), (25.4, 27.94, 30.48), th)  # ICSP del microcontrolador
    silk("ICSP", (60.6, 27.9, th), 1.1, silk_white, rotz=90)

    # LEDs L, TX y RX (ámbar) y ON (verde), con sus terminales metálicos.
    def chip_led(x, y, color, label, glow, label_at=(2.7, 0)):
        box((x, y, th + 0.4), (1.3, 0.85, 0.7), mat("led-" + label, color, 0.35, emission=glow))
        join([box((x + s * 0.82, y, th + 0.3), (0.4, 0.9, 0.6), m["metal"]) for s in (-1, 1)])
        silk(label, (x + label_at[0], y + label_at[1], th), 1.25, silk_white)

    for y, label in ((43.4, "L"), (40.4, "TX"), (37.4, "RX")):
        chip_led(28.8, y, "#f2c14e", label, 0.3)
    chip_led(58.4, 34.4, "#57c26a", "ON", 0.5, label_at=(0, 1.9))

    # Redes de resistencias, resistencias y condensadores sueltos.
    for cx, cy in ((35.4, 41.9), (35.4, 38.3)):
        box((cx, cy, th + 0.3), (1.6, 3.2, 0.55), m["black"])
        join([box((cx + s * 0.75, cy - 1.2 + i * 0.8, th + 0.3), (0.35, 0.45, 0.6), m["metal"]) for s in (-1, 1) for i in range(4)])
    small = (1.25, 0.65, 0.5)
    passives([(12.6, 35.0), (12.6, 36.6), (12.6, 41.6), (28.4, 33.6), (30.6, 33.6), (17.0, 35.4), (17.0, 37.0), (17.0, 41.2)], z=th, size=small)
    passives([(28.6, 20.2), (28.6, 21.8), (33.0, 22.6), (41.0, 21.6), (56.0, 21.4), (59.0, 21.4), (20.6, 14.4), (20.6, 16.0)], z=th, size=small, color="smd")
    passives([(30.8, 29.8), (33.2, 29.8), (10.6, 22.6), (10.6, 24.4)], z=th, size=(1.6, 0.8, 0.55), color="dark")

    # Pistas visibles bajo el barniz.
    traces = [
        [(26.2, 38.9), (27.2, 39.9), (27.2, 40.4)],
        [(26.2, 37.9), (27.4, 37.4), (28.0, 37.4)],
        [(21.1, 38.4), (19.6, 36.9), (19.6, 32.3)],
        [(22.4, 35.8), (22.4, 33.4), (21.0, 32.0)],
        [(9.8, 36.6), (11.8, 36.6)],
        [(9.8, 40.2), (11.2, 41.6), (11.8, 41.6)],
        [(36.4, 44.0), (36.4, 46.4), (40.2, 50.2)],
        [(35.0, 44.0), (35.0, 47.0), (36.6, 48.6)],
        [(38.6, 22.6), (40.2, 22.6)],
        [(60.2, 30.5), (62.2, 30.5)],
        [(60.2, 25.4), (62.2, 25.4)],
        [(58.4, 33.6), (58.4, 32.4), (59.2, 31.6)],
        [(12.4, 14.2), (13.0, 14.2)],
        [(18.4, 19.6), (22.6, 19.6), (22.6, 22.4)],
        [(26.0, 12.2), (26.0, 14.4)],
    ]
    join([ribbon(points, 0.32, th + 0.015, copper) for points in traces])
    vias = [points[k] for points in traces for k in (0, -1)]
    discs(vias, 0.42, th + 0.02, copper)
    discs(vias, 0.17, th + 0.03, m["dark"], verts=8)

    # Serigrafía: nombre de la placa y de cada pin.
    silk("UNO", (49.4, 32.6, th), 6.5, silk_white)
    silk("ARDUINO", (49.4, 26.4, th), 2.9, silk_white)
    labels = {
        "digital-alto": ["", "", "AREF", "GND", "13", "12", "~11", "~10", "~9", "8"],
        "digital-bajo": ["7", "~6", "~5", "4", "~3", "2", "TX>1", "RX<0"],
        "energia": ["", "IOREF", "RESET", "3.3V", "5V", "GND", "GND", "Vin"],
        "analogicas": ["A0", "A1", "A2", "A3", "A4", "A5"],
    }
    words = []
    for key, (x0, y, _pins) in HEADERS.items():
        upper = y > d / 2
        for i, label in enumerate(labels[key]):
            if label:
                anchor = y - 1.8 if upper else y + 1.95
                words.append(silk(label, (x0 + 1.27 + i * 2.54, anchor, th), 1.1, silk_white, rotz=90, align="RIGHT" if upper else "LEFT"))
    join(words)
    silk("DIGITAL (PWM~)", (48.0, 44.6, th), 1.4, silk_white)
    silk("POWER", (37.6, 8.5, th), 1.1, silk_white)
    silk("ANALOG IN", (57.4, 8.5, th), 1.1, silk_white)
    silk("RESET", (6.4, 45.0, th), 1.1, silk_white)
    plane((36.9, 7.75, th + 0.03), (17.6, 0.18), silk_white)
    plane((57.4, 7.75, th + 0.03), (14.0, 0.18), silk_white)


# ───────────────────────── Protoboard ─────────────────────────

BB = {"x": 80.0, "y": 0.0, "h": 8.5}  # dónde va la protoboard en las escenas con Arduino
BB_SIZE = (82.5, 55.0)


def bb_hole(col, row):
    """Centro (x, y) de un agujero de la protoboard: col 0–29, row 0–9 (el canal queda entre 4 y 5)."""
    return (BB["x"] + 4.6 + col * 2.54, BB["y"] + 13.5 + (row + (2 if row > 4 else 0)) * 2.54)


def breadboard():
    """Protoboard de 400 puntos: dos bloques de 30 × 5 agujeros, canal central y dos rieles dobles."""
    m = M()
    (w, d), h = BB_SIZE, BB["h"]
    x0, y0 = BB["x"], BB["y"]
    plastic = mat("protoboard", "#e3dfd3", 0.6)
    well = mat("protoboard-pozo", "#a9a59a", 0.7)
    clip = mat("lamina", "#8f959c", 0.4, 1.0)
    red, blue, ink = mat("riel-rojo", "#c8362b", 0.6), mat("riel-azul", "#2f66b3", 0.6), mat("tinta", "#3a3f47", 0.7)

    channel_y = (bb_hole(0, 4)[1] + bb_hole(0, 5)[1]) / 2
    seat = h - 3.4  # hasta aquí llega el cuerpo macizo; encima van los bloques con agujeros
    base = box((x0 + w / 2, y0 + d / 2, (0.3 + seat) / 2), (w, d, seat - 0.3), plastic, bevel=0.35)
    # Encastres: ranuras en dos lados y pestañas en los otros dos, para unir varias protoboards.
    slots = [box((x0 + w * f, y0, 2.4), (5.0, 3.2, 4.4), plastic) for f in (0.22, 0.78)]
    slots.append(box((x0, y0 + d / 2, 2.4), (3.2, 5.0, 4.4), plastic))
    cut(base, join(slots))
    for f in (0.22, 0.78):
        prism([(-2.0, 0), (2.0, 0), (2.5, 1.5), (-2.5, 1.5)], 4.0, plastic, c=(x0 + w * f, y0 + d - 0.05, 0.3), bevel=0.15)
    prism([(0, -2.0), (0, 2.0), (1.5, 2.5), (1.5, -2.5)], 4.0, plastic, c=(x0 + w - 0.05, y0 + d / 2, 0.3), bevel=0.15)
    # Lámina adhesiva de la base, con su papel protector.
    box((x0 + w / 2, y0 + d / 2, 0.15), (w - 1.2, d - 1.2, 0.3), mat("papel", "#e6dfc6", 0.85))

    rail_rows = (3.34, 5.88, d - 5.88, d - 3.34)  # −, +, −, + (de abajo hacia arriba)
    rail_x = [x0 + 4.6 + 1.27 + k * 2.54 for k in range(29) if k % 6 != 5]
    lower_rail = [(x, y0 + y) for y in rail_rows[:2] for x in rail_x]
    upper_rail = [(x, y0 + y) for y in rail_rows[2:] for x in rail_x]
    lower_half = [bb_hole(col, row) for row in range(5) for col in range(30)]
    upper_half = [bb_hole(col, row) for row in range(5, 10) for col in range(30)]
    groove_low, groove_high = y0 + 9.1, y0 + d - 9.1
    blocks = (
        ((x0, y0, x0 + w, groove_low), lower_rail),
        ((x0, groove_low + 0.8, x0 + w, channel_y - 1.5), lower_half),
        ((x0, channel_y + 1.5, x0 + w, groove_high - 0.8), upper_half),
        ((x0, groove_high, x0 + w, y0 + d), upper_rail),
    )
    for rect, holes in blocks:
        perforated(rect, holes, h, seat - 0.2, plastic, clip, mouth=1.75, hole=1.05, taper=0.45, depth=2.6, edge=0.35, well=well)
    # Fondo del canal central y de las dos rendijas que separan los rieles.
    box((x0 + w / 2, channel_y, seat + 0.2), (w - 0.6, 3.4, 0.4), plastic)
    for gy in (groove_low + 0.4, groove_high - 0.4):
        box((x0 + w / 2, gy, h - 1.4), (w - 0.4, 1.0, 1.0), plastic)

    # Líneas de los rieles: azul junto a la fila −, roja junto a la fila +, con sus signos.
    lines = ((y0 + 1.75, blue, "-"), (y0 + 7.45, red, "+"), (y0 + d - 7.45, blue, "-"), (y0 + d - 1.75, red, "+"))
    marks = []
    for y, color, sign in lines:
        plane((x0 + w / 2, y, h + 0.02), (w - 9.0, 0.4), color)
        for x in (x0 + 2.2, x0 + w - 2.2):
            marks.append(plane((x, y, h + 0.02), (1.3, 0.3), color))
            if sign == "+":
                marks += [plane((x, y + side * 0.4, h + 0.02), (0.3, 0.5), color) for side in (-1, 1)]
    join(marks)
    # Números de columna (de 5 en 5) y letras de fila, como en la placa real.
    words = []
    for number in (1, 5, 10, 15, 20, 25, 30):
        x = bb_hole(number - 1, 0)[0]
        for y in (bb_hole(0, 0)[1] - 2.25, bb_hole(0, 9)[1] + 2.25):
            words.append(silk(str(number), (x, y, h), 1.25, ink, rotz=90))
    for row, letter in enumerate("abcdefghij"):
        y = bb_hole(0, row)[1]
        for x in (x0 + 1.95, x0 + w - 1.95):
            words.append(silk(letter, (x, y, h), 1.35, ink, rotz=90))
    join(words)


def jumper(start, end, color, lift=14.0):
    """Cable puente entre dos puntos (x, y, z): punta metálica, mango negro moldeado y cable flexible."""
    m = M()
    plastic = mat("cable", color, 0.45)
    (x1, y1, z1), (x2, y2, z2) = start, end
    grip = 11.0  # altura a la que el cable sale del mango
    apex = max(z1, z2) + grip + max(lift, 6.0) * 0.9 - 2.0
    # Curva suave: sube recto desde cada mango y se arquea hasta el punto más alto.
    a, b = (x1, y1, z1 + grip - 0.6), (x2, y2, z2 + grip - 0.6)
    k1, k2 = (apex - a[2]) / 0.75, (apex - b[2]) / 0.75
    c1, c2 = (a[0], a[1], a[2] + k1), (b[0], b[1], b[2] + k2)
    points = []
    for i in range(25):
        t = i / 24
        u = 1 - t
        points.append(tuple(u**3 * a[j] + 3 * u * u * t * c1[j] + 3 * u * t * t * c2[j] + t**3 * b[j] for j in range(3)))
    wire(points, 0.65, plastic)
    handle = [(0.75, 0), (1.2, 0.35), (1.25, 1.2), (1.1, 1.5), (1.25, 1.8), (1.1, 2.1), (1.25, 2.4), (1.25, 6.4), (1.0, 7.6), (0.85, 9.9), (0.7, 10.0)]
    for x, y, z in (start, end):
        lathe(handle, m["black"], c=(x, y, z + 1.0), steps=14)
        cyl((x, y, z + 0.6), 0.32, 1.2, m["metal"], verts=8)


@part("protoboard", view="top")
def protoboard():
    breadboard()
