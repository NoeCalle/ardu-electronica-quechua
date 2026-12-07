"""Relé, servo, zumbador, panel solar y fitotoldo. Medidas reales en mm."""
import math

import bpy

from partkit import part
from partlib import M, S, arc, box, cut, cyl, join, lathe, mat, plane, prism, sphere, text, wire, font  # noqa: F401


# ───────────────────────── Utilidades de esta familia ─────────────────────────


def smooth(points, steps=6):
    """Curva suave (Catmull-Rom) que pasa por todos los puntos: para cables que cuelgan o se doblan."""
    ext = [points[0], *points, points[-1]]
    out = []
    for i in range(1, len(ext) - 2):
        p0, p1, p2, p3 = ext[i - 1], ext[i], ext[i + 1], ext[i + 2]
        for k in range(steps):
            t = k / steps
            out.append(
                tuple(
                    0.5
                    * (
                        2 * p1[j]
                        + (p2[j] - p0[j]) * t
                        + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t
                        + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t**3
                    )
                    for j in range(3)
                )
            )
    out.append(tuple(points[-1]))
    return out


def ribbon(center, offsets, r, materials):
    """Cable plano: varios hilos pegados que siguen la misma curva, uno al lado del otro."""
    for off, material in zip(offsets, materials):
        pts = []
        for i, p in enumerate(center):
            a, b = center[max(i - 1, 0)], center[min(i + 1, len(center) - 1)]
            tx, ty = b[0] - a[0], b[1] - a[1]
            d = math.hypot(tx, ty) or 1.0
            pts.append((p[0] - ty / d * off, p[1] + tx / d * off, p[2]))
        wire(pts, r, material)


def rounded_rect(sx, sy, r, steps=5):
    """Contorno de un rectángulo de esquinas redondeadas, centrado, para `prism()`."""
    hx, hy = sx / 2 - r, sy / 2 - r
    return (
        arc(hx, hy, r, 0, 90, steps)
        + arc(-hx, hy, r, 90, 180, steps)
        + arc(-hx, -hy, r, 180, 270, steps)
        + arc(hx, -hy, r, 270, 360, steps)
    )


def sheet(rows, material):
    """Lámina fina a partir de filas de puntos (todas con la misma cantidad): plásticos y toldos."""
    n = len(rows[0])
    verts = [(x * S, y * S, z * S) for row in rows for x, y, z in row]
    faces = [
        (i * n + k, i * n + k + 1, (i + 1) * n + k + 1, (i + 1) * n + k)
        for i in range(len(rows) - 1)
        for k in range(n - 1)
    ]
    mesh = bpy.data.meshes.new("lamina")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    o = bpy.data.objects.new("lamina", mesh)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(material)
    return o


def label(body, c, size, material, rot=(0, 0, 0), depth=0.02, align="CENTER"):
    """Texto impreso (serigrafía, etiquetas). Como `text()` de partlib pero con menos polígonos."""
    bpy.ops.object.text_add(rotation=[math.radians(a) for a in rot])
    o = bpy.context.object
    o.data.font = font()
    o.data.body = body
    o.data.size = size * S
    o.data.extrude = depth * S
    o.data.resolution_u = 2
    o.data.align_x = align
    o.data.align_y = "CENTER"
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    o.data.materials.append(material)
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def smd(c, size, body, ends, along="x"):
    """Componente de montaje superficial: cuerpo con sus dos extremos metálicos."""
    x, y, z = c
    box((x, y, z + size[2] / 2), size, body)
    for e in (-1, 1):
        if along == "x":
            box((x + e * size[0] * 0.42, y, z + size[2] / 2), (size[0] * 0.2, size[1] + 0.06, size[2] + 0.06), ends)
        else:
            box((x, y + e * size[1] * 0.42, z + size[2] / 2), (size[0] + 0.06, size[1] * 0.2, size[2] + 0.06), ends)


# ───────────────────────── Módulo relé de 1 canal ─────────────────────────


def screw_terminal(cx, cy, z0, labels, pitch=5.08):
    """Bornera de tornillo: las bocas para el cable miran hacia −X."""
    m = M()
    green = mat("bornera", "#3fa35b", 0.45)
    groove = mat("bornera-junta", "#27713c", 0.6)
    ways = len(labels)
    width = ways * pitch
    profile = [(-3.8, 0), (3.8, 0), (3.8, 10), (-0.9, 10), (-3.8, 6.4)]
    body = prism(profile, width, green, c=(cx, cy + width / 2, z0), axis="y", bevel=0.25)
    ys = [cy + (i - (ways - 1) / 2) * pitch for i in range(ways)]
    tools = []
    for y in ys:
        tools.append(box((cx - 3.8, y, z0 + 3.1), (5.2, 3.5, 3.8), green))  # boca del cable
        tools.append(cyl((cx + 1.4, y, z0 + 10), 2.0, 2.2, green, verts=20))  # pozo del tornillo
    cut(body, join(tools))
    for i, y in enumerate(ys):
        box((cx - 2.3, y, z0 + 2.2), (2.6, 3.3, 1.2), m["steel"])  # mordaza de abajo
        box((cx - 2.3, y, z0 + 4.6), (2.6, 3.3, 0.5), m["steel"])  # lámina que aprieta
        box((cx - 1.0, y, z0 + 3.1), (0.3, 3.3, 3.6), mat("boca", "#0c0d0f", 0.9))
        cyl((cx + 1.4, y, z0 + 8.9), 1.8, 0.8, m["metal"], verts=20, bevel=0.15)
        box((cx + 1.4, y, z0 + 9.28), (3.0, 0.5, 0.12), mat("ranura", "#3a3d42", 0.6), rot=(0, 0, 25 + 50 * i))
        cyl((cx + 0.2, y, z0 - 2.4), 0.5, 1.8, m["metal"], verts=10)  # pata soldada por debajo
    for i in range(1, ways):  # juntas entre los módulos de la bornera
        yb = cy + (i - ways / 2) * pitch
        prism([(x * 1.006, z * 1.004) for x, z in profile], 0.14, groove, c=(cx, yb + 0.07, z0), axis="y")


@part("rele", view="top")
def relay():
    m = M()
    th = 1.6
    blue_pcb = mat("rele-pcb", "#1d4f91", 0.5)
    silk = mat("serigrafia", "#f1f1ec", 0.6)
    pcb = box((0, 0, th / 2), (50, 26, th), blue_pcb, bevel=0.3)
    cut(pcb, join([cyl((sx * 22.0, sy * 10.4, th / 2), 1.5, 4, blue_pcb, verts=20) for sx in (-1, 1) for sy in (-1, 1)]))

    # Bornera: lo que se quiere prender.
    screw_terminal(-20.6, 0, th, ("NO", "COM", "NC"))
    for name, y in (("NO", 5.08), ("COM", 0), ("NC", -5.08)):
        label(name, (-15.0, y, th), 1.25, silk, rot=(0, 0, 90))

    # El relé: cubo azul de 19 × 15,5 × 15 mm.
    rx = -3.2
    box((rx, 0, th + 0.45), (18.4, 14.9, 0.9), m["black"])
    box((rx, 0, th + 0.6 + 7.5), (19, 15.5, 15), mat("rele", "#2f7fd6", 0.4), bevel=0.9)
    top = th + 0.6 + 15
    cyl((rx + 7.6, 5.9, top), 0.55, 0.5, mat("rele", "#2f7fd6", 0.4), verts=12)  # tetón del respiradero
    label("5VDC", (rx - 0.5, 3.0, top), 2.7, silk)
    label("10A 250VAC", (rx - 0.5, -0.9, top), 1.55, silk)
    label("10A 30VDC", (rx - 0.5, -3.5, top), 1.55, silk)
    plane((rx - 0.5, 0.95, top + 0.02), (15.5, 0.18), silk)

    # Electrónica que maneja la bobina.
    dark, tin = m["black"], m["metal"]
    smd((10.5, 8.2, th), (4.3, 2.6, 2.2), dark, tin)  # diodo que protege al transistor
    box((9.0, 8.2, th + 1.1), (0.7, 2.64, 2.24), mat("banda-diodo", "#c9ccd1", 0.5))
    box((10.5, 1.8, th + 0.55), (2.9, 1.4, 1.1), dark, bevel=0.1)  # transistor SOT-23
    for x, y in ((9.55, 0.6), (11.45, 0.6), (10.5, 3.0)):
        box((x, y, th + 0.15), (0.45, 1.0, 0.3), tin)
    for x, y in ((9.6, -4.2), (13.4, -4.2), (14.6, 3.0)):  # resistencias
        smd((x, y, th), (2.0, 1.25, 0.5), dark, tin)
    smd((15.2, 9.4, th), (2.0, 1.25, 0.8), mat("led-rele", "#e24a3b", 0.35, emission=1.4), tin)  # encendido
    smd((15.2, -9.4, th), (2.0, 1.25, 0.8), mat("led-rele-senal", "#4fcf6a", 0.35, emission=0.9), tin)  # relé activo
    label("PWR", (11.8, 9.4, th), 1.0, silk)
    label("ON", (12.2, -9.4, th), 1.0, silk)

    # Tres pines: alimentación y señal.
    for name, y in (("VCC", 2.54), ("GND", 0), ("IN", -2.54)):
        box((21.6, y, th + 1.27), (2.5, 2.44, 2.54), dark, bevel=0.3)
        box((21.6, y, th + 3.5), (0.64, 0.64, 11.4), m["gold"])
        label(name, (19.9, y, th), 1.15, silk, align="RIGHT")


# ───────────────────────── Micro servo de 9 g ─────────────────────────


@part("servo")
def servo():
    m = M()
    blue = mat("servo", "#2a72e0", 0.3)
    length, width = 22.2, 11.8

    # Caja en tres secciones (tapa de abajo, cuerpo y tapa de arriba) con sus juntas.
    for z0, z1 in ((0, 4.5), (4.68, 15.75), (15.93, 22.7)):
        prism(rounded_rect(length, width, 1.0), z1 - z0, blue, c=(0, 0, z0), bevel=0.25)
    ears = prism(rounded_rect(32.3, width - 0.3, 1.2), 2.5, blue, c=(0, 0, 15.95), bevel=0.25)
    cut(ears, join([cyl((side * 13.9, 0, 17), 1.1, 6, blue, verts=20) for side in (-1, 1)]))
    cut(ears, join([box((side * 15.6, 0, 17), (3.0, 1.3, 6), blue) for side in (-1, 1)]))
    box((0, 0, 11.3), (length - 0.5, width - 0.5, 22.0), mat("servo-junta", "#164aa3", 0.6))  # fondo de las juntas

    # Torreta escalonada: cilindro grande del eje y cilindro pequeño pegado.
    ax = -5.2
    lathe([(5.9, 0), (5.9, 3.5), (5.4, 4.0), (0, 4.0)], blue, c=(ax, 0, 22.7), steps=40)
    lathe([(2.7, 0), (2.7, 3.5), (2.3, 4.0), (0, 4.0)], blue, c=(ax + 6.4, 0, 22.7), steps=24)
    cyl((ax, 0, 27.0), 3.1, 0.7, blue, verts=28)

    # Eje estriado y brazo blanco con su tornillo.
    white = mat("brazo", "#f4f3ee", 0.45)
    cyl((ax, 0, 28.3), 2.35, 2.2, white, verts=21)
    for k in range(21):
        a = 2 * math.pi * k / 21
        box((ax + 2.38 * math.cos(a), 2.38 * math.sin(a), 28.3), (0.3, 0.34, 2.2), white, rot=(0, 0, math.degrees(a)))
    lathe([(3.5, 0), (3.5, 3.45), (3.2, 3.75), (0, 3.75)], white, c=(ax, 0, 28.6), steps=32)
    outline = arc(0, 0, 3.6, 55, 305, 16) + arc(16.2, 0, 1.9, -90, 90, 8)
    arm = prism(outline, 1.5, white, c=(ax, 0, 30.7), bevel=0.2)
    cut(arm, join([cyl((ax + 5.8 + 2.0 * i, 0, 31.4), 0.5, 4, white, verts=12) for i in range(6)]))
    cyl((ax, 0, 32.6), 1.7, 0.6, m["metal"], verts=20, bevel=0.2)
    slot = mat("ranura", "#3a3d42", 0.6)
    box((ax, 0, 32.87), (2.2, 0.45, 0.12), slot, rot=(0, 0, 20))
    box((ax, 0, 32.87), (2.2, 0.45, 0.12), slot, rot=(0, 0, 110))

    # Etiqueta del costado.
    plane((0, -width / 2 - 0.03, 10.2), (13.0, 7.0), mat("etiqueta", "#dfe3ea", 0.3, 0.4), normal="-y")
    ink = mat("tinta", "#16233f", 0.6)
    label("MICRO SERVO", (0, -width / 2 - 0.05, 11.5), 1.45, ink, rot=(90, 0, 0), depth=0.01)
    label("9 g", (0, -width / 2 - 0.05, 8.7), 2.0, ink, rot=(90, 0, 0), depth=0.01)

    # Cable plano de tres hilos y su conector.
    box((-length / 2 - 0.3, 0, 2.3), (1.0, 4.4, 2.0), mat("pasacable", "#1d4fa8", 0.5), bevel=0.2)
    path = smooth(
        [(-11.3, 0, 2.3), (-14.5, -0.3, 1.5), (-17.8, -3.5, 0.75), (-18.6, -9.5, 0.65), (-15.5, -15.5, 0.65), (-9, -18.6, 0.75), (-2.5, -19.0, 1.1), (1.0, -19.0, 1.27)],
        steps=5,
    )
    colors = [mat("hilo-" + c, c, 0.55) for c in ("#6b3f1d", "#c8362b", "#e8912a")]  # GND, 5 V, señal
    ribbon(path, (1.27, 0, -1.27), 0.6, colors)
    housing = box((8.0, -19.0, 1.27), (14.0, 7.62, 2.54), m["black"], bevel=0.25)
    cut(housing, join([box((15.0, -19.0 + y, 1.27), (4.0, 1.1, 1.1), m["black"]) for y in (-2.54, 0, 2.54)]))
    for y in (-2.54, 0, 2.54):
        box((12.2, -19.0 + y, 1.27), (1.5, 0.9, 0.9), m["gold"])
        box((4.6, -19.0 + y, 2.55), (2.4, 1.1, 0.06), m["metal"])  # ventanita con la lengüeta del contacto
        box((8.0, -19.0 + y + 1.27, 2.55), (13.4, 0.12, 0.05), mat("junta-conector", "#2c2f35", 0.6)) if y < 2 else None


# ───────────────────────── Zumbador activo de 12 mm ─────────────────────────


@part("zumbador")
def buzzer():
    m = M()
    black = mat("zumbador", "#16171a", 0.42)
    z0 = 7.5  # la pata positiva mide 7,5 mm; la negativa es más corta
    body = lathe(
        [(5.3, 0.6), (5.3, 0), (5.85, 0), (6.0, 0.2), (6.0, 1.5), (5.92, 1.6), (6.0, 1.7), (6.0, 8.8), (5.8, 9.3), (5.3, 9.5), (0, 9.5)],
        black,
        c=(0, 0, z0),
        steps=48,
    )
    cut(body, cyl((0, 0, z0 + 9.5), 1.15, 5.0, black, verts=24))
    cyl((0, 0, z0 + 7.3), 1.4, 0.2, mat("hueco", "#020203", 1.0), verts=24)  # fondo del agujero
    relief = mat("relieve", "#5a5e67", 0.5)
    box((-3.6, 0, z0 + 9.56), (2.6, 0.55, 0.12), relief)  # signo + moldeado, del lado de la pata larga
    box((-3.6, 0, z0 + 9.56), (0.55, 2.6, 0.12), relief)
    cyl((0, 0, z0 + 0.5), 5.3, 0.3, mat("resina", "#0a0a0c", 0.12), verts=40)  # base sellada con resina
    wire([(-3.8, 0, z0 + 0.6), (-3.8, 0, 0)], 0.3, m["metal"])  # positivo: la pata larga
    wire([(3.8, 0, z0 + 0.6), (3.8, 0, 1.5)], 0.3, m["metal"])


# ───────────────────────── Panel solar de 6 V ─────────────────────────


@part("panel-solar", view="top")
def solar_panel():
    m = M()
    length, width, th = 110.0, 60.0, 1.6
    box((0, 0, th / 2), (length, width, th), mat("panel-base", "#14181d", 0.6), bevel=0.4)
    box((0, 0, th + 0.02), (105.4, 55.4, 0.04), mat("panel-fondo", "#e6e8ea", 0.6))  # lámina blanca entre celdas

    # Doce celdas en serie: 12 × 0,5 V = 6 V.
    cols, rows, gap = 6, 2, 0.9
    cw, ch = (104.6 - (cols - 1) * gap) / cols, (54.6 - (rows - 1) * gap) / rows
    shades = ("#11204f", "#14265a", "#0f1c47")
    silver = mat("colector", "#d4d7dc", 0.35, 0.6)
    for i in range(cols):
        for j in range(rows):
            x = -52.3 + cw / 2 + i * (cw + gap)
            y = -27.3 + ch / 2 + j * (ch + gap)
            box((x, y, th + 0.1), (cw, ch, 0.12), mat("celda", shades[(i * 2 + j) % 3], 0.22, 0.35))
            n = 9
            for k in range(n):  # líneas colectoras finas
                plane((x, y - ch / 2 + (k + 0.5) * ch / n, th + 0.17), (cw - 0.6, 0.1), silver)
    for i in range(cols):  # barra que recoge la corriente y une las celdas en serie
        x = -52.3 + cw / 2 + i * (cw + gap)
        plane((x, 0, th + 0.18), (1.3, 54.2), silver)
    for i in range(cols - 1):  # puente de una columna a la siguiente
        x = -52.3 + cw / 2 + i * (cw + gap)
        y = 27.75 if i % 2 == 0 else -27.75
        plane((x + (cw + gap) / 2, y, th + 0.18), (cw + gap + 1.3, 0.7), silver)

    # Capa de resina transparente que protege las celdas.
    box((0, 0, th + 0.85), (length - 1.0, width - 1.0, 1.5), mat("resina-epoxi", "#f4f8ff", 0.05, alpha=0.1), bevel=1.2)

    # Por detrás: dos puntos de soldadura y los cables.
    for y, sign, color in ((7, "+", "#c8362b"), (-7, "-", "#17191d")):
        plane((44, y, -0.02), (6, 5), m["metal"], normal="-z")
        sphere((44, y, -0.3), 1.9, m["metal"], scale=(1, 1, 0.35), segments=14)
        text(sign, (36.5, y, -0.02), 5, mat("serigrafia", "#f1f1ec", 0.6), rot=(180, 0, 0), depth=0.02)
        path = smooth([(44, y, -0.75), (53, y, -0.75), (62, y * 1.1, -0.75), (70, y * 0.5 + 7, -0.75), (78, y * 0.6 + 12, -0.75), (86, y * 0.8 + 12, -0.75)], steps=5)
        wire(path, 0.75, mat("cable-panel" + color, color, 0.5))
        end, prev = path[-1], path[-2]
        d = math.hypot(end[0] - prev[0], end[1] - prev[1])
        ux, uy = (end[0] - prev[0]) / d, (end[1] - prev[1]) / d
        wire([end, (end[0] + ux * 4.5, end[1] + uy * 4.5, end[2])], 0.38, m["metal"])  # punta pelada y estañada


# ───────────────────────── Fitotoldo andino ─────────────────────────


def blob(c, r, material, scale=(1, 1, 1)):
    """Bola de pocos polígonos para hojas y frutos."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=r * S)
    o = bpy.context.object
    o.scale = scale
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(material)
    return o


def lettuce(x, y, z):
    blob((x, y, z + 1.6), 3.7, mat("lechuga", "#6fb646", 0.7), (1, 1, 0.55))
    blob((x, y, z + 2.5), 2.3, mat("lechuga-cogollo", "#a9da68", 0.7), (1, 1, 0.7))


def chard(x, y, z):
    leaf = mat("acelga", "#2a7436", 0.65)
    for dx, dy in ((0.2, 1.6), (1.8, -0.8), (-1.8, -0.9)):
        cyl((x + dx * 0.6, y + dy * 0.6, z + 2.2), 0.4, 4.4, mat("penca", "#f0e9d6", 0.6), verts=6)
        blob((x + dx, y + dy, z + 6.2), 2.2, leaf, (0.8, 0.5, 1.5))


def tomato(x, y, z):
    wire([(x, y, z), (x, y, z + 19)], 0.35, mat("tutor", "#b89b6b", 0.8))
    leaf = mat("tomatera", "#3c8f45", 0.7)
    for k, r in enumerate((3.5, 3.1, 2.4)):
        blob((x + (0.6 if k == 1 else -0.3), y, z + 4.2 + k * 4.6), r, leaf, (1, 1, 0.9))
    red = mat("tomate", "#d9382c", 0.35)
    for dx, dy, dz in ((2.7, -1.9, 4.6), (-2.5, -1.7, 8.6), (2.0, -1.8, 11.6)):
        blob((x + dx, y + dy, z + dz), 1.15, red)


@part("fitotoldo")
def greenhouse():
    length, width, wall_h, wall_t = 124.0, 84.0, 15.0, 6.0
    half_l, half_w = length / 2, width / 2

    # Suelo y muros bajos de adobe, con sus hiladas trabadas.
    box((0, 0, -1.2), (length + 14, width + 14, 2.4), mat("suelo", "#8d7150", 0.95), bevel=0.8)
    mortar = mat("barro", "#8f6a45", 0.95)
    adobes = [mat("adobe-" + str(i), c, 0.92) for i, c in enumerate(("#b98a5e", "#b08055", "#c29468"))]
    door_w = 15.0
    count = 0

    def run(start, end, offset):
        """Tramos de adobe de 10,4 de largo entre start y end; `offset` desplaza la traba."""
        pos = start - offset
        while pos < end - 0.1:
            lo, hi = max(pos, start), min(pos + 10.4, end)
            if hi - lo > 0.8:
                yield lo, hi
            pos += 10.4

    for course in range(3):
        z = 2.5 + course * 5.0
        odd = course % 2 == 1
        # En las esquinas las hiladas se cruzan: una vez manda el muro largo y otra el corto.
        x_in = half_l - (wall_t if odd else 0)
        y_in = half_w - (0 if odd else wall_t)
        for sy in (-1, 1):
            for lo, hi in run(-x_in, x_in, 5.2 if odd else 0.0):
                box(((lo + hi) / 2, sy * (half_w - wall_t / 2), z), (hi - lo - 0.5, wall_t, 4.5), adobes[count % 3])
                count += 1
        for sx in (-1, 1):  # el muro de +X deja el vano de la puerta
            spans = [(-y_in, y_in)] if sx == -1 else [(-y_in, -door_w / 2), (door_w / 2, y_in)]
            for start, end in spans:
                for lo, hi in run(start, end, 0.0 if odd else 5.2):
                    box((sx * (half_l - wall_t / 2), (lo + hi) / 2, z), (wall_t, hi - lo - 0.5, 4.5), adobes[count % 3])
                    count += 1
    # Barro entre los adobes (un núcleo un poco más pequeño que el muro).
    for sy in (-1, 1):
        box((0, sy * (half_w - wall_t / 2), wall_h / 2 - 0.1), (length - 0.6, wall_t - 0.6, wall_h - 0.4), mortar)
    inner = half_w - wall_t + 0.2
    box((-half_l + wall_t / 2, 0, wall_h / 2 - 0.1), (wall_t - 0.6, inner * 2, wall_h - 0.4), mortar)
    for sy in (-1, 1):
        box((half_l - wall_t / 2, sy * (door_w / 2 + inner) / 2, wall_h / 2 - 0.1), (wall_t - 0.6, inner - door_w / 2 - 0.3, wall_h - 0.4), mortar)

    # Camas de cultivo con surcos, y pasillos de tierra pisada.
    soil = mat("tierra", "#4d3423", 0.95)
    furrow = mat("surco", "#3a2619", 0.95)
    beds = (-24.0, 0.0, 24.0)
    for y in beds:
        box((-3, y, 1.4), (100, 17, 2.8), soil, bevel=1.0)
        for dy in (-5.6, 0, 5.6):
            box((-3, y + dy + 2.8, 2.82), (97, 0.9, 0.1), furrow)
    for i in range(9):
        lettuce(-47 + i * 11, beds[0], 2.8)
        chard(-47 + i * 11, beds[1], 2.8)
    for i in range(7):
        tomato(-45 + i * 14, beds[2], 2.8)

    # Arcos y largueros que sostienen el plástico.
    pole = mat("palo", "#8a6a45", 0.8)
    a, b = half_w - 1.2, 27.0
    stations = [-half_l + 2 + i * (length - 4) / 5 for i in range(6)]
    for x in stations:
        wire([(x, a * math.cos(math.pi * k / 16), wall_h + b * math.sin(math.pi * k / 16)) for k in range(17)], 0.85, pole)
    for deg in (38, 90, 142):
        y, z = a * math.cos(math.radians(deg)), wall_h + b * math.sin(math.radians(deg)) - 0.9
        wire([(-half_l + 2, y, z), (half_l - 2, y, z)], 0.6, pole)

    # Cubierta de agrofilm: se apoya en los arcos y cuelga un poco entre uno y otro.
    film = mat("agrofilm", "#f6f0c4", 0.45, alpha=0.2)
    rows = []
    per = 4
    for i in range(5 * per + 1):
        x = stations[0] + (stations[-1] - stations[0]) * i / (5 * per)
        sag = 1.5 * math.sin(math.pi * (i % per) / per) ** 2
        if i == 0:
            x -= 1.5
        if i == 5 * per:
            x += 1.5
        row = [(x, half_w + 0.7, wall_h - 6.0)]
        for k in range(25):
            t = math.pi * k / 24
            droop = sag * math.sin(t) ** 0.6
            row.append((x, (a + 1.3 - droop * 0.4) * math.cos(t), wall_h + (b + 1.3 - droop) * math.sin(t)))
        row.append((x, -half_w - 0.7, wall_h - 6.0))
        rows.append(row)
    sheet(rows, film)

    # Testeros: el fondo cerrado con plástico y el frente con su puerta.
    def gable(x, door):
        pts = [((a + 1.0) * math.cos(math.pi * k / 24), wall_h + (b + 1.0) * math.sin(math.pi * k / 24)) for k in range(25)]
        if door:
            pts += [(-door_w / 2, wall_h), (-door_w / 2, 31.0), (door_w / 2, 31.0), (door_w / 2, wall_h)]
        prism([(-z, y) for y, z in pts], 0.3, film, c=(x, 0, 0), axis="x")

    gable(-half_l + 0.4, False)
    gable(half_l - 1.9, True)
    wood = mat("madera", "#7a5a38", 0.8)
    xd = half_l - 1.8
    for sy in (-1, 1):
        box((xd, sy * (door_w / 2 + 0.8), 16.0), (1.8, 1.6, 32.0), wood)
    box((xd, 0, 31.8), (1.8, door_w + 3.2, 1.6), wood)
    box((xd, 0, (32.6 + wall_h + b) / 2), (1.2, 1.2, wall_h + b - 32.6), wood)  # parante hasta el arco

    # Hoja de la puerta, entreabierta: marco de madera forrado de plástico.
    hinge_y, open_deg = door_w / 2, 38.0
    ca, sa = math.cos(math.radians(open_deg)), math.sin(math.radians(open_deg))

    def door_box(u, z, size_u, size_z, material, thick=1.0):
        # u = distancia a la bisagra a lo largo de la hoja
        box((xd + 0.6 + u * sa, hinge_y - u * ca, z), (thick, size_u, size_z), material, rot=(0, 0, -open_deg))

    leaf_w = door_w - 0.6
    door_box(leaf_w / 2, 15.5, leaf_w, 29.6, film, 0.25)
    door_box(0.6, 15.5, 1.2, 30.0, wood)
    door_box(leaf_w - 0.6, 15.5, 1.2, 30.0, wood)
    for z in (1.1, 15.5, 29.9):
        door_box(leaf_w / 2, z, leaf_w, 1.2, wood)


# ───────────────────────── Mini bomba de agua sumergible ─────────────────────────


@part("bomba")
def pump():
    """Mini bomba sumergible de 3–6 V: cuerpo de 24 mm de diámetro y 33 mm de alto.

    El agua entra por la rejilla de abajo y sale por la boquilla de arriba. Los cables salen por
    arriba, en (−5, 6) el rojo y (−1, 8) el negro, a 33 mm de alto.
    """
    m = M()
    shell = mat("bomba", "#f0ece2", 0.45)
    dark = mat("bomba-base", "#1d1f23", 0.55)
    lathe([(0, 0), (12.0, 0), (12.0, 8.0), (11.4, 8.6)], dark, steps=48)
    for k in range(10):  # rejilla de entrada
        a = math.radians(36 * k)
        box((12.0 * math.cos(a), 12.0 * math.sin(a), 4.2), (1.2, 2.2, 4.4), m["black"], rot=(0, 0, 36 * k))
    lathe([(11.4, 8.6), (12.0, 9.2), (12.0, 30.5), (10.8, 33.0), (0, 33.0)], shell, steps=48)
    # Boquilla de salida, con la manguera transparente.
    cyl((4.5, -2.0, 37.5), 3.4, 9.0, shell, verts=24)
    tube = mat("manguera", "#cfe6ef", 0.15, alpha=0.55)
    wire([(4.5, -2.0, 40.0), (4.5, -2.0, 52.0), (10.0, -4.0, 62.0), (22.0, -6.0, 66.0)], 4.0, tube)
    text("DC 3-6V", (0, -12.05, 20.0), 3.0, m["mark"], rot=(90, 0, 0), depth=0.1)
    for x, y, color in ((-5.0, 6.0, "#c8362b"), (-1.0, 8.0, "#22262c")):
        cyl((x, y, 34.0), 1.3, 2.4, mat("cable-" + color, color, 0.45), verts=12)
