"""Componentes sueltos del kit básico: resistencia, condensador, diodo, LED, transistor, pulsador y potenciómetro. Medidas reales en mm."""
import math


import bpy

from partkit import part
from partlib import M, S, arc, box, cut, cyl, lathe, mat, paint, prism, wire, font


def _round_path(points, rad, steps=5):
    """Redondea las esquinas de un recorrido (lista de puntos 3D) con un radio `rad`."""
    out = [points[0]]
    for a, b, c in zip(points, points[1:], points[2:]):
        ab = [b[i] - a[i] for i in range(3)]
        bc = [c[i] - b[i] for i in range(3)]
        la, lc = math.sqrt(sum(v * v for v in ab)), math.sqrt(sum(v * v for v in bc))
        k = min(rad, la * 0.45, lc * 0.45)
        p0 = [b[i] - ab[i] / la * k for i in range(3)]
        p1 = [b[i] + bc[i] / lc * k for i in range(3)]
        for s in range(steps + 1):  # curva de Bézier cuadrática con la esquina como control
            t = s / steps
            out.append(tuple((1 - t) ** 2 * p0[i] + 2 * t * (1 - t) * b[i] + t * t * p1[i] for i in range(3)))
    out.append(points[-1])
    return out


def bent_leads(half, drop, r, material, y=0, z=0, reach=3.0):
    """Dos patas que salen por los extremos de un componente axial y bajan, con el doblez redondeado."""
    for side in (-1, 1):
        x = side * (half + reach)
        wire(_round_path([(side * half, y, z), (x, y, z), (x, y, z - drop)], 1.1), r, material)


def text(body, c, size, material, rot=(0, 0, 0), depth=0.02, align="CENTER"):
    """Como partlib.text, pero con la tipografía Inter que trae Blender: su «1» no se confunde con una «I»."""
    bpy.ops.object.text_add(rotation=[math.radians(a) for a in rot])
    o = bpy.context.object
    o.data.font = font()
    o.data.body = body
    o.data.resolution_u = 3
    o.data.size = size * S
    o.data.extrude = depth * S
    o.data.align_x = align
    o.data.align_y = "CENTER"
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    o.data.materials.append(material)
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def _side_text(body, radius, angle, z, size, material, vertical=True):
    """Texto impreso sobre la pared de un cilindro vertical. angle = 0 mira a la cámara (−Y)."""
    a = math.radians(angle)
    c = (radius * math.sin(a), -radius * math.cos(a), z)
    return text(body, c, size, material, rot=(90, -90 if vertical else 0, angle), depth=0.02)


def tact(size=6.0, cap="#17191d"):
    """Pulsador táctil de 4 patas, apoyado en z = 0. Las puntas de las patas quedan en z = −3,2."""
    m = M()
    k = size / 6.0
    base, cover = 3.2 * k, 0.3 * k
    h = base + cover
    box((0, 0, base / 2), (size, size, base), m["black"], bevel=0.25 * k)
    # Tapa de chapa con dos pestañas que abrazan la base por los lados sin patas.
    box((0, 0, base + cover / 2), (size, size, cover), m["metal"], bevel=0.08 * k)
    for sy in (-1, 1):
        box((0, sy * (size / 2 + 0.06), base - 0.75 * k), (2.3 * k, 0.2, 1.9 * k), m["metal"])
        box((0, sy * (size / 2 + 0.1), base - 1.3 * k), (1.1 * k, 0.3, 0.5 * k), m["black"])
    # Los cuatro remaches de plástico que sujetan la tapa.
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl((sx * size * 0.36, sy * size * 0.36, h + 0.07), 0.5 * k, 0.16, m["black"], verts=16, bevel=0.05)
    # Émbolo redondo que asoma por el agujero de la tapa.
    cyl((0, 0, h + 0.03), 2.1 * k, 0.08, m["black"], verts=32)
    r = 1.75 * k
    lathe([(r, h), (r, h + 1.25 * k), (r - 0.12 * k, h + 1.42 * k), (r - 0.4 * k, h + 1.5 * k), (0, h + 1.5 * k)], mat("boton", cap, 0.45), steps=32)
    # Patas: salen por los costados, bajan pegadas al cuerpo y hacen una pancita que las traba en el agujero.
    for sx in (-1, 1):
        for sy in (-1, 1):
            y = sy * size * 0.375
            x0, tip = size / 2, size / 2 + 1.1
            wire(
                [
                    (sx * (x0 - 0.3), y, 1.5),
                    (sx * (x0 + 0.55), y, 1.5),
                    (sx * (x0 + 0.55), y, 0.2),
                    (sx * (tip + 0.2), y, -0.7),
                    (sx * tip, y, -1.6),
                    (sx * tip, y, -3.2),
                ],
                0.35,
                m["metal"],
                square=True,
            )


# Colores de las tres primeras bandas según el valor (la cuarta, dorada, es la tolerancia).
BANDS = {
    "56": ("#2e8b57", "#3c6fd1", "#16181c"),
    "220": ("#c8362b", "#c8362b", "#7a4a21"),
    "330": ("#e07b24", "#e07b24", "#7a4a21"),
    "470": ("#e8c12a", "#7d4bb3", "#7a4a21"),
    "1k": ("#7a4a21", "#16181c", "#c8362b"),
    "4k7": ("#e8c12a", "#7d4bb3", "#c8362b"),
    "10k": ("#7a4a21", "#16181c", "#e07b24"),
    "470k": ("#e8c12a", "#7d4bb3", "#e8c12a"),
    "1M": ("#7a4a21", "#16181c", "#2e8b57"),
}


@part("resistencia")
def resistor(value="220", span=5):
    """Resistencia de película de carbón de 1/4 W (cuerpo de 6,3 × 2,4 mm), 220 Ω ±5 %.

    En las escenas: `value` cambia las bandas y `span` es cuántos agujeros (de 2,54 mm) separan las patas.
    """
    m = M()
    z = 9

    def radius(h):  # perfil «hueso de perro»: centro fino, extremos abombados
        a = abs(h)
        if a <= 1.25:
            return 1.0
        if a <= 2.0:
            return 1.0 + 0.2 * (1 - math.cos(math.pi * (a - 1.25) / 0.75)) / 2
        if a <= 2.55:
            return 1.2
        return max(0.3, 1.2 * math.sqrt(max(0.0, 1 - ((a - 2.55) / 0.6) ** 2)))

    # 220 Ω ±5 %: rojo, rojo, marrón y, separada, la dorada.
    c1, c2, c3 = BANDS[value]
    bands = ((-2.6, -2.0, c1, 0), (-1.2, -0.65, c2, 0), (-0.15, 0.4, c3, 0), (1.95, 2.55, "#c9a227", 1))
    edges = {round(v, 3) for a, b, _, _ in bands for v in (a, b)}
    heights = sorted({round(-3.15 + i * 0.105, 3) for i in range(61)} | edges)
    body = lathe([(radius(h), h) for h in heights], mat("cuerpo-resistencia", "#d8bb8a", 0.4), c=(0, 0, z), axis="x", steps=32)
    bpy.context.view_layer.update()
    for a, b, color, metallic in bands:
        paint(body, mat("banda-" + color, color, 0.4 if metallic else 0.5, float(metallic)), lambda c, n, a=a, b=b: a < c.x < b)
    bent_leads(3.0, 9, 0.275, m["metal"], z=z, reach=span * 1.27 - 2.95)


@part("condensador")
def capacitor():
    """Condensador electrolítico radial de 8 × 11,5 mm, 470 µF 16 V."""
    m = M()
    r, h = 4.0, 11.5
    sleeve = mat("funda", "#1f2f4a", 0.35)
    # Funda de plástico: reborde abajo (donde el aluminio aprieta el tapón de goma) y hombro redondeado arriba.
    profile = [(3.1, 0), (3.7, 0), (r, 0.3), (r, 1.3), (r - 0.32, 1.65), (r - 0.32, 1.95), (r, 2.3), (r, h - 0.55), (r - 0.12, h - 0.2), (r - 0.45, h), (3.15, h)]
    can = lathe(profile, sleeve, steps=48)
    bpy.context.view_layer.update()
    # Franja clara que marca la pata negativa, con sus signos «−».
    paint(
        can,
        mat("franja", "#cfd6df", 0.45),
        lambda c, n: abs(math.atan2(c.y, c.x)) < math.radians(30) and 0.05 < c.z < h - 0.05 and math.hypot(c.x, c.y) > 3.4,
    )
    for i in range(3):
        box((r - 0.03, 0, 4.1 + i * 2.7), (0.14, 1.7, 0.5), sleeve)
    # Tapa de aluminio con las ranuras de seguridad.
    cyl((0, 0, h), 3.2, 0.06, m["metal"], verts=48)
    for angle in (45, 135):
        box((0, 0, h + 0.035), (5.4, 0.2, 0.03), m["steel"], rot=(0, 0, angle))
    cyl((0, 0, 0), 3.15, 0.12, m["black"], verts=48)  # tapón de goma
    wire([(-1.75, 0, 0), (-1.75, 0, -15)], 0.3, m["metal"])  # positivo: la pata larga
    wire([(1.75, 0, 0), (1.75, 0, -12)], 0.3, m["metal"])  # negativo: del lado de la franja
    _side_text("470µF 16V", r + 0.02, -8, 6.9, 1.65, m["mark"])
    _side_text("105°C", r + 0.02, -44, 6.9, 1.2, m["mark"])


@part("diodo")
def diode():
    """Diodo rectificador 1N4007 en cápsula DO-41 (cuerpo de 5,2 × 2,7 mm)."""
    m = M()
    z = 9
    profile = [(0.4, -2.6), (1.15, -2.6), (1.35, -2.4), (1.35, 0.95), (1.35, 1.95), (1.35, 2.4), (1.15, 2.6), (0.4, 2.6)]
    body = lathe(profile, m["black"], c=(0, 0, z), axis="x", steps=32)
    bpy.context.view_layer.update()
    paint(body, mat("banda-diodo", "#cfd2d6", 0.45), lambda c, n: 0.95 < c.x < 1.95)  # la banda marca el cátodo
    text("1N4007", (-0.85, -1.33, z + 0.05), 0.9, m["mark"], rot=(90, 0, 0), depth=0.02)
    bent_leads(2.6, 9, 0.4, m["metal"], z=z, reach=3.4)


LED_COLORS = {"rojo": "#e0323a", "amarillo": "#f2b51c", "verde": "#2fbf4f", "blanco": "#f3f1e6", "azul": "#2f6fe0"}


@part("led")
def led(color="rojo", bend=(0.0, 0.0)):
    """LED rojo de 5 mm: 8,6 mm de alto con reborde de 5,8 mm. Patas a 2,54 mm.

    En las escenas, `bend` = (dx, dy) dobla la pata corta para llevarla a otro agujero (por ejemplo, al riel).
    """
    m = M()
    red = mat("led-" + color, LED_COLORS[color], 0.1, alpha=0.45, emission=0.2)
    dome = [(2.5 * math.cos(math.radians(a)), 6.1 + 2.5 * math.sin(math.radians(a))) for a in range(0, 91, 9)]
    dome[-1] = (0, 8.6)
    body = lathe([(0, 0), (2.9, 0), (2.9, 1.0), (2.5, 1.0)] + dome, red, steps=40)
    cut(body, box((-3.6, 0, 0.5), (2.0, 8, 2), red))  # el lado plano del reborde marca el cátodo
    # Por dentro: el yunque (cátodo, grande, con la copa donde va el chip) y el poste (ánodo).
    frame = m["steel"]
    prism([(-1.52, 0.1), (-1.02, 0.1), (-1.02, 3.0), (0.7, 3.7), (0.7, 5.3), (-1.95, 5.3), (-1.95, 3.7), (-1.52, 3.2)], 0.5, frame, c=(0, 0.25, 0), axis="y")
    prism([(1.02, 0.1), (1.52, 0.1), (1.52, 3.2), (1.95, 3.7), (1.95, 5.0), (1.15, 5.0), (1.15, 3.7), (1.02, 3.4)], 0.5, frame, c=(0, 0.25, 0), axis="y")
    cyl((-0.35, 0, 5.5), 0.55, 0.4, frame, r2=0.85, verts=20)  # copa reflectora
    box((-0.35, 0, 5.62), (0.32, 0.32, 0.2), mat("chip-led", "#ffd9a8", 0.3, emission=1.5))
    wire(_round_path([(-0.35, 0, 5.7), (0.6, 0, 6.25), (1.5, 0, 5.0)], 0.6), 0.03, m["gold"])  # hilo de oro
    for x, tip in ((1.27, -17), (-1.27, -14)):  # ánodo: la pata larga
        if x < 0 and bend != (0.0, 0.0):
            dx, dy = bend
            wire([(x, 0, 0.2), (x, 0, -3.0), (x + dx, dy, -3.0), (x + dx, dy, tip)], 0.26, frame, square=True)
        else:
            wire([(x, 0, 0.2), (x, 0, tip)], 0.26, frame, square=True)
        box((x, 0, -2.0), (0.95, 0.5, 0.7), frame)  # tope que frena la pata al enchufarla


@part("transistor")
def transistor(label=("2N", "2222")):
    """Transistor 2N2222 en cápsula TO-92: 4,8 mm de ancho, cara plana al frente.

    En las escenas, `label` cambia lo impreso: el LM35 usa la misma cápsula."""
    m = M()
    r, flat = 2.4, 1.3
    a = math.degrees(math.asin(flat / r))
    prism(arc(0, 0, r, -a, 180 + a, steps=24), 4.8, m["black"], bevel=0.22)  # cuerpo en D
    text(label[0], (0, -flat - 0.01, 3.35), 1.4, m["mark"], rot=(90, 0, 0), depth=0.02)
    text(label[1], (0, -flat - 0.01, 1.7), 1.3, m["mark"], rot=(90, 0, 0), depth=0.02)
    # Tres patas: salen juntas (1,27 mm) y se abren a 2,54 mm para entrar en la protoboard.
    for x in (-1.27, 0, 1.27):
        wire([(x, 0, 0.2), (x, 0, -1.3), (2 * x, 0, -3.4), (2 * x, 0, -13)], 0.24, m["metal"], square=True)


@part("pulsador")
def push_button():
    tact(6.0, "#2b2e34")


@part("potenciometro")
def potentiometer():
    """Potenciómetro giratorio de 16 mm con eje estriado de 6 mm. El eje apunta hacia la cámara (−Y)."""
    m = M()
    wafer = mat("baquelita", "#8a5a34", 0.75)
    # Caja metálica (detrás) y oblea de baquelita con la lengüeta de los terminales (delante).
    lathe([(0, -8.2), (7.3, -8.2), (7.95, -7.95), (8.25, -7.3), (8.25, -0.1), (0, -0.1)], m["metal"], axis="y", steps=48)
    outline = arc(0, 0, 8.6, -40, 220, steps=40) + [(-7.3, -6.4), (-7.3, -9.8), (7.3, -9.8), (7.3, -6.4)]
    prism(outline, 1.2, wafer, c=(0, 0.1, 0), axis="y", bevel=0.12)
    for sx in (-1, 1):  # pestañas de la caja dobladas sobre la oblea
        box((sx * 8.5, -0.4, 0), (0.5, 2.0, 2.4), m["metal"], bevel=0.1)
    box((0, -1.9, 7.3), (2.2, 1.8, 0.7), m["metal"], bevel=0.1)  # tope que evita que gire en el panel
    # Casquillo roscado M7 con arandela y tuerca.
    cyl((0, -1.35, 0), 5.0, 0.5, m["metal"], axis="y", verts=40)
    thread = [(3.2, 1.6)]
    for i in range(9):
        thread += [(3.5, 1.6 + i * 0.78 + 0.39), (3.2, 1.6 + (i + 1) * 0.78)]
    lathe(thread, m["brass"], axis="y", steps=32)
    cyl((0, -2.0, 0), 6.0, 0.5, m["steel"], axis="y", verts=40)
    cyl((0, -3.3, 0), 5.75, 2.0, m["steel"], axis="y", verts=6, bevel=0.2)
    # Eje: tramo liso y punta estriada con la ranura.
    lathe([(3.0, 8.6), (3.0, 14.2), (2.6, 14.4), (2.6, 14.8)], m["metal"], axis="y", steps=32)
    star = [((3.0 if i % 2 else 2.72) * math.cos(math.radians(i * 10)), (3.0 if i % 2 else 2.72) * math.sin(math.radians(i * 10))) for i in range(36)]
    knurl = prism(star, 6.8, m["metal"], c=(0, -14.8, 0), axis="y")
    cut(knurl, box((0, -19.0, 0), (1.0, 5.4, 8), m["metal"]))
    # Tres terminales con ojal: los extremos de la pista y, al centro, el cursor.
    for x in (-5, 0, 5):
        lug = prism([(-1.2, 0), (-1.2, -5.05)] + arc(0, -5.05, 1.2, 180, 360, steps=10) + [(1.2, 0)], 0.5, m["brass"], c=(x, -0.15, -8.2), axis="y")
        cut(lug, cyl((x, -0.4, -13.2), 0.65, 2, m["brass"], axis="y", verts=16))
        cyl((x, -1.15, -8.3), 0.85, 0.3, m["brass"], axis="y", verts=16)  # remache
