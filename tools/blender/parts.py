"""Biblioteca de piezas 3D de Aprende electrónica. Cada función modela una pieza a escala real (mm).

Para añadir una pieza: escribe una función con @part("id"), genera con build_library.py
y regístrala en src/app/aprende/lib/models.ts.
"""
import math

from partlib import M, box, cut, cyl, join, mat, paint, place, plane, sphere, text, union, wire

PARTS = {}


def part(name, view="front"):
    def register(fn):
        PARTS[name] = (fn, view)
        return fn

    return register


# ───────────────────────── Bloques reutilizables ─────────────────────────


def dip(pins, label, sublabel=None):
    """Chip DIP (dos filas de patas) tumbado, centrado, con la base de las patas en z = 0."""
    m = M()
    n = pins // 2
    length, width, height, base = n * 2.54 + 0.6, 6.6, 3.4, 3.6
    body = box((0, 0, base + height / 2), (length, width, height), m["black"], bevel=0.25)
    cut(body, cyl((-length / 2, 0, base + height), 1.1, 1.2, m["dark"]))
    cyl((-length / 2 + 2.2, -width / 2 + 1.4, base + height), 0.5, 0.06, m["mark"], verts=16)
    text(label, (0.8, 0.5 if sublabel else 0, base + height), 1.9, m["mark"])
    if sublabel:
        text(sublabel, (0.8, -1.7, base + height), 1.2, m["mark"])
    for i in range(n):
        x = -(n - 1) * 1.27 + i * 2.54
        for side in (-1, 1):
            y = side * 3.81
            box((x, side * (width / 2 + 0.25), base + 1.9), (1.4, 0.9, 0.28), m["metal"])
            box((x, y, base + 0.95), (1.4, 0.28, 2.1), m["metal"])
            box((x, y, 1.5), (0.5, 0.28, 3.0), m["metal"])


def pin_header(cols, tab=True):
    """Conector de energía tipo ATX: dos filas de `cols` celdas, de pie sobre z = 0."""
    m = M()
    pitch, height = 4.2, 12.6
    length, width = cols * pitch + 1.4, 2 * pitch + 1.4
    body = box((0, 0, height / 2), (length, width, height), m["white"], bevel=0.3)
    holes = []
    for i in range(cols):
        x = -(cols - 1) * pitch / 2 + i * pitch
        for row in (-1, 1):
            y = row * pitch / 2
            holes.append(box((x, y, height / 2 + 2), (3.3, 3.3, height), m["white"]))
            box((x, y, 5.5), (1.1, 1.1, 9), m["brass"])
            box((x, y, -1.6), (0.9, 0.9, 3.2), m["metal"])
    cut(body, join(holes))
    if tab:  # pestaña donde engancha el seguro del cable
        box((0, -width / 2 - 0.9, height - 4), (5.5, 1.8, 3.2), m["white"], bevel=0.2)
        box((0, -width / 2 - 0.5, height - 8), (3, 1.0, 5), m["white"])


def tact(size=6.0, cap="#17191d"):
    """Pulsador táctil de 4 patas, apoyado en z = 0."""
    m = M()
    h = 3.5
    box((0, 0, h / 2), (size, size, h), m["black"], bevel=0.2)
    box((0, 0, h + 0.15), (size, size, 0.3), m["metal"], bevel=0.1)
    cyl((0, 0, h + 1.1), size * 0.29, 1.8, mat("boton", cap, 0.45), bevel=0.2)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl((sx * size * 0.36, sy * size * 0.36, h + 0.32), 0.45, 0.12, m["black"], verts=12)
            y = sy * size * 0.375
            wire([(sx * size / 2, y, 1.6), (sx * (size / 2 + 1.1), y, 1.2), (sx * (size / 2 + 1.1), y, -3.2)], 0.35, m["metal"], square=True)


def half_mark(c, r, material):
    """Media luna de color en la tapa de un condensador: marca la polaridad."""
    disc = cyl(c, r, 0.08, material)
    cut(disc, box((c[0] + r, c[1], c[2]), (r * 2, r * 3, 1), material))


def smd_cap(r=3.1, h=5.6):
    m = M()
    box((0, 0, 0.5), (r * 2 + 0.6, r * 2 + 0.6, 1.0), m["black"], bevel=0.3)
    cyl((0, 0, 1.0 + h / 2), r, h, m["metal"], bevel=0.3)
    half_mark((0, 0, 1.0 + h), r - 0.5, m["black"])


def passives(points, size=(1.6, 0.8, 0.6), z=0.0, color="smd"):
    m = M()
    for x, y in points:
        box((x, y, z + size[2] / 2), size, m[color])
        for end in (-1, 1):
            box((x + end * size[0] * 0.42, y, z + size[2] / 2), (size[0] * 0.2, size[1] + 0.04, size[2] + 0.04), m["metal"])


def bent_leads(half, drop, r, material, y=0, z=0, reach=3.0):
    """Dos patas que salen por los extremos de un componente axial y bajan."""
    for side in (-1, 1):
        wire([(side * half, y, z), (side * (half + reach), y, z), (side * (half + reach), y, z - drop)], r, material)


# ───────────────────────── Componentes sueltos ─────────────────────────


@part("resistencia")
def resistor():
    m = M()
    body = mat("cuerpo-resistencia", "#d9c08f", 0.55)
    z = 9
    cyl((0, 0, z), 1.0, 6.4, body, axis="x")
    for side in (-1, 1):
        sphere((side * 2.3, 0, z), 1.25, body, scale=(1.25, 1, 1))
    # 220 Ω ±5 %: rojo, rojo, marrón, dorado.
    for x, color, r in ((-2.3, "#c8362b", 1.28), (-0.9, "#c8362b", 1.03), (0.3, "#7a4a21", 1.03), (2.3, "#c9a227", 1.28)):
        cyl((x, 0, z), r, 0.62, mat("banda", color, 0.5, 1.0 if color == "#c9a227" else 0.0), axis="x")
    bent_leads(3.6, 9, 0.3, m["metal"], z=z, reach=2.8)


@part("condensador")
def capacitor():
    m = M()
    r, h = 4.0, 11.5
    sleeve = mat("funda", "#22344f", 0.4)
    can = cyl((0, 0, 0.8 + h / 2), r, h, sleeve, bevel=0.5)
    # Franja clara que marca la pata negativa.
    paint(can, mat("franja", "#c9d2de", 0.5), lambda c, n: n.x > 0.8 and abs(n.z) < 0.5)
    for i in range(3):
        box((r + 0.02, 0, 3.6 + i * 3.2), (0.06, 1.5, 0.5), sleeve)
    cyl((0, 0, 0.8 + h + 0.02), r - 0.7, 0.08, m["metal"])
    for angle in (0, 60, 120):  # ranuras de seguridad de la tapa
        box((0, 0, 0.8 + h + 0.07), (r * 1.2, 0.18, 0.04), m["steel"], rot=(0, 0, angle))
    cyl((0, 0, 0.5), r - 0.4, 1.0, m["black"])
    wire([(-1.75, 0, 0.4), (-1.75, 0, -15)], 0.3, m["metal"])  # positivo: la pata larga
    wire([(1.75, 0, 0.4), (1.75, 0, -12)], 0.3, m["metal"])  # negativo: del lado de la franja
    text("470 uF  16 V", (0, -r - 0.03, 7), 1.5, m["mark"], rot=(90, -90, 0))


@part("diodo")
def diode():
    m = M()
    z = 9
    cyl((0, 0, z), 1.35, 5.2, m["black"], axis="x", bevel=0.2)
    cyl((1.6, 0, z), 1.38, 0.9, m["mark"], axis="x")  # la banda marca el cátodo
    bent_leads(2.6, 9, 0.38, m["metal"], z=z, reach=3.4)


@part("led")
def led():
    m = M()
    red = mat("led-rojo", "#e0323a", 0.15, alpha=0.62, emission=0.25)
    dome = cyl((0, 0, 1.0 + 3.0), 2.5, 6.0, red)
    union(dome, sphere((0, 0, 7.0), 2.5, red))
    flange = cyl((0, 0, 0.5), 2.95, 1.0, red)
    cut(flange, box((-3.6, 0, 0.5), (2.0, 8, 2), red))  # el lado plano marca el cátodo
    # Por dentro: el yunque (cátodo, grande) y el poste (ánodo).
    box((-0.9, 0, 3.4), (1.9, 0.5, 2.6), m["metal"])
    box((-0.6, 0, 4.9), (2.4, 0.5, 0.6), m["metal"])
    box((1.25, 0, 3.6), (0.7, 0.5, 3.0), m["metal"])
    wire([(1.27, 0, 2.2), (1.27, 0, -17)], 0.26, m["metal"], square=True)  # ánodo: pata larga
    wire([(-1.27, 0, 2.2), (-1.27, 0, -14)], 0.26, m["metal"], square=True)


@part("transistor")
def transistor():
    m = M()
    body = cyl((0, 0, 2.4), 2.4, 4.8, m["black"], bevel=0.25)
    cut(body, box((0, -3.4, 2.4), (8, 4, 8), m["black"]))  # cara plana con el nombre
    text("2N", (0, -1.42, 3.3), 1.3, m["mark"], rot=(90, 0, 0))
    text("2222", (0, -1.42, 1.6), 1.2, m["mark"], rot=(90, 0, 0))
    for x in (-1.27, 0, 1.27):
        wire([(x, 0, 0.2), (x, 0, -13)], 0.24, m["metal"], square=True)


@part("pulsador")
def push_button():
    tact(6.0, "#c4452f")


@part("potenciometro")
def potentiometer():
    m = M()
    # La perilla apunta hacia la cámara (−Y).
    cyl((0, 3.5, 0), 8.2, 7.0, m["metal"], axis="y", bevel=0.4)
    cyl((0, -0.4, 0), 8.3, 1.0, mat("baquelita", "#7b5a3a", 0.7), axis="y")
    for i in range(7):  # casquillo roscado
        cyl((0, -1.3 - i * 0.9, 0), 3.5 if i % 2 else 3.25, 0.9, m["brass"], axis="y")
    cyl((0, -2.3, 0), 5.2, 1.6, m["steel"], axis="y", verts=6)  # tuerca
    shaft = cyl((0, -14.5, 0), 3.0, 15, m["metal"], axis="y", bevel=0.3)
    cut(shaft, box((0, -20.5, 0), (1.0, 4, 8), m["metal"]))  # ranura para destornillador
    for x in (-5, 0, 5):  # tres patas: extremos y cursor
        lug = box((x, -0.4, -11.2), (2.4, 0.5, 6.5), m["brass"])
        cut(lug, cyl((x, -0.4, -12.6), 0.7, 2, m["brass"], axis="y", verts=12))
    box((0, -0.4, -8.4), (14, 1.0, 1.6), mat("baquelita", "#7b5a3a", 0.7))


@part("microcontrolador", view="top")
def atmega():
    dip(28, "ATMEGA328P", "ARDUINO UNO")


@part("chip-logico", view="top")
def logic_ic():
    dip(14, "74HC08", "4 x AND")


@part("motor")
def motor():
    m = M()
    can = cyl((0, 0, 0), 10, 25, m["metal"], axis="x", bevel=0.6)
    for side in (-1, 1):  # los motores pequeños tienen dos caras planas
        cut(can, box((0, 0, side * 12.5), (30, 30, 10), m["metal"]))
    box((14.5, 0, 0), (4.5, 17, 14.4), m["white"], bevel=1.5)
    cyl((-13.4, 0, 0), 3.0, 1.8, m["steel"], axis="x")
    cyl((-18.5, 0, 0), 1.0, 9, m["metal"], axis="x")
    cyl((-21, 0, 0), 3.2, 3.5, mat("pinon", "#e8e2d0", 0.6), axis="x", verts=12)
    for y in (-5.5, 5.5):
        lug = box((18.5, y, 0), (4.5, 0.4, 2.6), m["brass"])
        cut(lug, cyl((19.4, y, 0), 0.7, 2, m["brass"], axis="y", verts=12))
    for y in (-6.5, 6.5):
        box((0, y * 1.52, 0), (7, 0.2, 4), m["black"])


@part("bateria-9v")
def battery():
    m = M()
    w, d, h = 26.5, 17.5, 46.5
    box((0, 0, h * 0.31), (w, d, h * 0.62), mat("pila", "#20242b", 0.4), bevel=1.2)
    box((0, 0, h * 0.8), (w, d, h * 0.4), mat("pila-franja", "#e5713a", 0.45), bevel=1.2)
    box((0, 0, h + 0.2), (w - 2, d - 2, 0.6), m["dark"])
    cyl((-6.4, 0, h + 1.6), 2.9, 2.6, m["metal"], bevel=0.3)  # borne positivo
    cyl((6.4, 0, h + 1.5), 4.0, 2.4, m["metal"], verts=6)  # borne negativo
    cyl((6.4, 0, h + 2.2), 2.9, 1.2, m["dark"])
    text("9V", (0, -d / 2 - 0.02, h * 0.34), 9, m["white"], rot=(90, 0, 0))
    text("+", (-6.4, -d / 2 - 0.02, h * 0.8), 5, m["black"], rot=(90, 0, 0))
    text("-", (6.4, -d / 2 - 0.02, h * 0.8), 6, m["black"], rot=(90, 0, 0))


# ───────────────────────── Piezas de la placa madre ─────────────────────────


@part("procesador", view="top")
def cpu():
    m = M()
    size = 37.5
    sub = box((0, 0, 0.6), (size, size, 1.2), m["pcb"])
    for side in (-1, 1):  # muescas que impiden colocarlo girado
        cut(sub, box((side * size / 2, 7, 0.6), (1.6, 2.2, 3), m["pcb"]))
    box((0, 0, 1.6), (34, 32, 0.8), m["metal"], bevel=0.3)
    box((0, 0, 3.0), (29.5, 27.5, 2.2), m["metal"], bevel=0.9)
    text("CPU", (0, 2.5, 4.1), 5.5, m["steel"])
    text("6 NUCLEOS  4.6 GHZ", (0, -4.5, 4.1), 1.8, m["steel"])
    plane((-16.6, -16.6, 1.21), (1.6, 1.6), m["gold"])  # triángulo/punto de orientación
    pads = []
    for i in range(30):
        for j in range(30):
            if 10 <= i < 20 and 10 <= j < 20:
                continue
            pads.append(plane((-15.95 + i * 1.1, -15.95 + j * 1.1, -0.01), (0.7, 0.7), m["gold"], normal="-z"))
    join(pads)
    passives([(-3 + 2 * (i % 4), -3 + 2 * (i // 4)) for i in range(16)], size=(1.0, 0.5, 0.4), z=-0.5)


@part("pila-cmos", view="top")
def coin_cell():
    m = M()
    cyl((0, 0, 1.75), 10, 2.9, m["metal"], bevel=0.4, verts=48)
    cyl((0, 0, 0.25), 8.8, 0.5, m["steel"], verts=48)
    cyl((0, 0, 0.5), 9.4, 0.3, m["black"], verts=48)
    text("CR2032", (0, 3.2, 3.2), 3.0, m["steel"])
    text("3V", (0, -4.5, 3.2), 2.6, m["steel"])
    text("+", (0, -0.6, 3.2), 4.5, m["steel"])


@part("ssd-m2", view="top")
def m2_ssd():
    m = M()
    w, length, th = 22.0, 80.0, 0.8
    pcb = box((0, 0, th / 2), (length, w, th), m["pcb_dark"])
    cut(pcb, cyl((length / 2, 0, th / 2), 1.75, 3, m["pcb_dark"]))  # media luna del tornillo
    cut(pcb, box((-length / 2 + 1.6, 5.4, th / 2), (3.6, 1.2, 3), m["pcb_dark"]))  # muesca M
    plane((length / 2 - 2.6, 0, th + 0.01), (4.4, 6.5), m["gold"])
    fingers = []
    for i in range(37):
        y = -9.75 + i * 0.5
        if 4.6 < y < 6.2:
            continue
        fingers.append(plane((-length / 2 + 1.3, y, th + 0.01), (2.2, 0.32), m["gold"]))
        fingers.append(plane((-length / 2 + 1.3, y, -0.01), (2.2, 0.32), m["gold"], normal="-z"))
    join(fingers)
    box((-24, 0, th + 0.6), (10, 10, 1.2), m["black"], bevel=0.15)  # controlador
    text("CTRL", (-24, 0, th + 1.2), 1.8, m["mark"])
    box((-10, 2, th + 0.5), (8, 11, 1.0), m["black"], bevel=0.15)  # memoria caché
    for x in (6, 24):  # chips de memoria NAND: aquí se guardan los archivos
        box((x, 0, th + 0.6), (14, 17, 1.2), m["black"], bevel=0.15)
        text("NAND", (x, 0, th + 1.2), 2.4, m["mark"])
    passives([(-33 + (i % 3) * 2.4, -7 + (i // 3) * 2.2) for i in range(9)], z=th, size=(1.2, 0.6, 0.5))
    passives([(-16.5, -8 + i * 2.6) for i in range(6)] + [(15, -9.6 + i * 2.2) for i in range(3)], z=th, size=(1.2, 0.6, 0.5))


@part("conector-atx", view="top")
def atx():
    pin_header(12)


@part("conector-eps", view="top")
def eps():
    pin_header(4)


@part("ranura-pcie", view="top")
def pcie():
    m = M()
    length, w, h = 89.0, 7.5, 11.0
    body = box((0, 0, h / 2), (length, w, h), m["black"], bevel=0.3)
    key = -length / 2 + 14.5  # el tabique separa la parte de energía de la de datos
    cut(body, box((key - 6.3, 0, h / 2 + 2.5), (11.6, 1.9, h), m["black"]))
    cut(body, box(((key + 1 + length / 2 - 3.5) / 2, 0, h / 2 + 2.5), (length / 2 - 3.5 - key - 1, 1.9, h), m["black"]))
    contacts = []
    for i in range(82):
        x = -length / 2 + 2.2 + i
        if abs(x - key) < 1.3:
            continue
        for side in (-1, 1):
            contacts.append(box((x, side * 0.8, h - 3.2), (0.55, 0.25, 5.4), m["gold"]))
    join(contacts)
    box((length / 2 + 3.5, 0, 5), (7, 5.5, 3.5), m["white"], bevel=0.4)  # seguro que sujeta la tarjeta
    box((length / 2 + 5.6, 0, 9.5), (2.8, 5.5, 9), m["white"], bevel=0.4)
    for i in range(40):
        for side in (-1, 1):
            box((-length / 2 + 4 + i * 2, side * 2.2, -1.4), (0.5, 0.3, 2.8), m["metal"])


@part("puerto-sata", view="top")
def sata():
    m = M()
    body = box((0, 0, 4), (17, 6.6, 8), m["black"], bevel=0.3)
    cut(body, box((0, 0, 5.5), (14.4, 4.0, 8), m["black"]))
    box((-0.6, 0.9, 4.2), (10.4, 1.1, 6.4), m["dark"])  # lengüeta en forma de L
    box((5.1, 0.2, 4.2), (1.1, 2.5, 6.4), m["dark"])
    for i in range(7):
        box((-4.4 + i * 1.27, 0.3, 4.6), (0.7, 0.12, 5.2), m["gold"])
    for i in range(7):
        box((-4.4 + i * 1.27, 1.6, -1.4), (0.5, 0.3, 2.8), m["metal"])
    text("SATA 6G", (0, -3.32, 2.2), 1.6, m["mark"], rot=(90, 0, 0))


@part("fase-vrm", view="top")
def vrm():
    m = M()
    box((0, 0, -0.8), (36, 24, 1.6), m["pcb_dark"])
    box((2, 2, 4.5), (10.5, 10.5, 9), mat("ferrita", "#4b5058", 0.75), bevel=1.0)  # bobina
    text("R22", (2, 2, 9.02), 3.4, m["mark"])
    for y in (-7.5,):
        for x in (-2.5, 6.5):  # transistores MOSFET: los interruptores de la fase
            box((x, y, 0.5), (5, 6, 1.0), m["black"], bevel=0.1)
            box((x, y + 3.2, 0.3), (4.4, 1.0, 0.6), m["metal"])
            for i in range(4):
                box((x - 1.9 + i * 1.27, y - 3.3, 0.2), (0.5, 0.9, 0.4), m["metal"])
    for y in (-5.5, 5.5):  # condensadores sólidos: suavizan la salida
        cyl((13, y, 4.2), 3.15, 8.4, m["metal"], bevel=0.35)
        half_mark((13, y, 8.4), 2.7, mat("marca-cap", "#3a4a8c", 0.5))
    box((-11.5, 3, 0.5), (4, 4, 1.0), m["black"], bevel=0.1)  # chip que da las órdenes
    passives([(-14 + (i % 3) * 2.6, -4 - (i // 3) * 2.4) for i in range(9)] + [(-6, 9.5), (-3, 9.5), (8, 9.8)], z=0)


@part("chipset", view="top")
def chipset():
    m = M()
    box((0, 0, -0.8), (48, 48, 1.6), m["pcb_dark"])
    box((0, 0, 0.5), (31, 31, 1.0), m["pcb"])
    alu = mat("aluminio", "#5d6470", 0.45, 1.0)
    box((0, 0, 2.6), (38, 38, 3.2), alu, bevel=0.5)
    for i in range(11):
        box((-17.5 + i * 3.5, 0, 8.6), (1.5, 38, 9), alu, bevel=0.25)
    for sx, sy in ((-1, 1), (1, -1)):  # pines con resorte que lo sujetan a la placa
        box((sx * 21.5, sy * 21.5, 2.2), (6, 6, 1.6), alu, bevel=0.4)
        cyl((sx * 21.5, sy * 21.5, 4.5), 1.6, 4, m["black"])
    passives([(-21 + i * 2.6, -21.5) for i in range(6)] + [(21.5, -8 + i * 2.6) for i in range(5)], z=0)


@part("chip-bios", view="top")
def bios():
    m = M()
    box((0, 0, 1.15), (5.3, 5.3, 1.9), m["black"], bevel=0.15)
    cyl((-1.7, -1.7, 2.1), 0.4, 0.06, m["mark"], verts=16)
    text("25Q128", (0.2, 0.5, 2.1), 1.05, m["mark"])
    text("BIOS", (0.2, -1.0, 2.1), 0.9, m["mark"])
    for i in range(4):
        x = -1.905 + i * 1.27
        for side in (-1, 1):
            wire([(x, side * 2.6, 1.2), (x, side * 3.3, 1.2), (x, side * 3.6, 0.12), (x, side * 4.2, 0.12)], 0.2, m["metal"], square=True)


@part("panel-io")
def io_panel():
    m = M()
    blue = mat("usb-azul", "#2f66b3", 0.5)
    box((0, 6, -0.8), (74, 26, 1.6), m["pcb_dark"])

    def shell(cx, w, h, depth=14):
        return box((cx, 4, h / 2), (w, depth, h), m["metal"], bevel=0.3)

    # Dos USB apilados.
    usb = shell(-27, 14.2, 15.6)
    for z in (4.2, 11.6):
        cut(usb, box((-27, -2, z), (12.4, 6, 5.0), m["metal"]))
        box((-27, 1.5, z - 0.9), (11.4, 9, 1.8), blue)
        for i in range(4):
            box((-27 - 3.75 + i * 2.5, -1.4, z + 0.08), (1.0, 3, 0.1), m["gold"])
    # HDMI.
    hdmi = shell(-9, 15.2, 6.4)
    cut(hdmi, box((-9, -2, 3.3), (13.6, 6, 4.4), m["metal"]))
    box((-9, 1.5, 3.2), (11.6, 9, 1.3), m["black"])
    # Red (RJ45), con sus dos luces.
    rj = shell(10, 16.2, 13.6, depth=16)
    cut(rj, box((10, -3, 6.2), (11.8, 6, 8.2), m["metal"]))
    cut(rj, box((10, -3, 11.2), (4.4, 6, 2.6), m["metal"]))
    box((10, 3.5, 6.5), (13, 12, 10.5), m["black"])
    for i in range(8):
        box((10 - 3.55 + i * 1.016, -1.5, 3.0), (0.5, 4, 0.5), m["gold"])
    box((4.2, -3.9, 12.3), (2.2, 0.3, 1.4), mat("luz-verde", "#57c26a", 0.4, emission=0.6))
    box((15.8, -3.9, 12.3), (2.2, 0.3, 1.4), mat("luz-ambar", "#f2a541", 0.4, emission=0.6))
    # Audio: tres conectores de colores.
    box((29, 5, 17), (12.6, 12, 34), m["black"], bevel=0.3)
    for z, color in ((6, "#e8829a"), (17, "#7fd08a"), (28, "#6aa5e0")):
        ring = cyl((29, -1.6, z), 4.0, 2.4, mat("audio", color, 0.5), axis="y")
        cut(ring, cyl((29, -2, z), 1.8, 6, m["black"], axis="y", verts=20))


# ───────────────────────── Arduino Uno ─────────────────────────


@part("arduino-uno", view="top")
def arduino():
    m = M()
    w, d, th = 68.6, 53.4, 1.6
    teal = mat("pcb-arduino", "#0f7f8c", 0.5)
    silk = m["white"]
    pcb = box((w / 2, d / 2, th / 2), (w, d, th), teal, bevel=0.2)
    cut(pcb, box((w, d, th / 2), (7, 7, 4), teal, rot=(0, 0, 45)))
    for x, y in ((14, 2.5), (15.3, 50.7), (66.1, 7.6), (66.1, 35.5)):
        cut(pcb, cyl((x, y, th / 2), 1.6, 4, teal, verts=20))

    def female(x0, y, pins):
        length = pins * 2.54
        box((x0 + length / 2, y, th + 4.25), (length, 2.5, 8.5), m["black"])
        holes = [plane((x0 + 1.27 + i * 2.54, y, th + 8.51), (1.0, 1.0), m["brass"]) for i in range(pins)]
        join(holes)

    female(18.5, d - 2.5, 10)  # digitales 8–13, GND, AREF, SDA, SCL
    female(44.9, d - 2.5, 8)  # digitales 0–7
    female(27.4, 2.5, 8)  # energía
    female(49.8, 2.5, 6)  # analógicas A0–A5

    # USB tipo B y conector de energía.
    usb = box((0, 38.5, th + 5.5), (16, 12, 11), m["metal"], bevel=0.4)
    cut(usb, box((-7, 38.5, th + 5.5), (6, 8.2, 7.6), m["metal"]))
    box((-3, 38.5, th + 5.5), (8, 5.4, 3), m["white"])
    jack = box((5, 7.5, th + 5.5), (14, 9, 11), m["black"], bevel=0.4)
    cut(jack, cyl((-2, 7.5, th + 6.5), 3.2, 8, m["black"], axis="x"))
    cyl((0, 7.5, th + 6.5), 1.0, 6, m["metal"], axis="x")

    place(lambda: dip(28, "ATMEGA328P"), (48, 14.5, th))
    place(lambda: tact(6.0, "#c4452f"), (8.5, 49.5, th + 3.2))
    place(smd_cap, (22, 9, th))
    place(smd_cap, (30, 9, th))
    box((17, 26, th + 1.75), (11, 4.6, 3.5), m["metal"], bevel=1.6)  # cristal de 16 MHz
    box((22, 39, th + 0.6), (7, 7, 1.2), m["black"], bevel=0.1)  # chip que traduce el USB
    box((12, 20, th + 0.8), (6.5, 3.5, 1.6), m["black"], bevel=0.1)  # regulador de 5 V
    box((12, 22.6, th + 0.4), (3, 1.6, 0.8), m["metal"])
    # Conector ICSP (2×3) y LEDs.
    box((64.5, 26, th + 1.25), (5.1, 7.6, 2.5), m["black"])
    for i in range(6):
        box((63.2 + (i % 2) * 2.54, 23.5 + (i // 2) * 2.54, th + 5), (0.64, 0.64, 7), m["gold"])
    for y, color, label in ((43.5, "#f2c14e", "L"), (40.5, "#f2c14e", "TX"), (37.5, "#f2c14e", "RX")):
        box((30.5, y, th + 0.4), (1.6, 0.8, 0.8), mat("led-" + label, color, 0.4, emission=0.3))
        text(label, (33.4, y, th), 1.3, silk)
    box((58, 34, th + 0.4), (1.6, 0.8, 0.8), mat("led-on", "#57c26a", 0.4, emission=0.5))
    text("ON", (58, 36, th), 1.3, silk)
    passives([(26 + i * 2.4, 33) for i in range(4)] + [(36, 38 + i * 2) for i in range(4)] + [(14 + i * 2.4, 31) for i in range(3)], z=th, size=(1.2, 0.6, 0.5))

    text("UNO", (49, 31.5, th), 6.5, silk)
    text("ARDUINO", (49, 25.2, th), 3.0, silk)
    text("DIGITAL (PWM~)", (42, d - 6.2, th), 1.7, silk)
    text("POWER", (37.5, 6.3, th), 1.5, silk)
    text("ANALOG IN", (57.4, 6.3, th), 1.5, silk)
    text("RESET", (8.5, 44.3, th), 1.2, silk)


# ───────────────────────── Piezas para escenas y miniaturas ─────────────────────────


@part("foco")
def bulb():
    m = M()
    glass = mat("vidrio", "#f6dc8a", 0.1, alpha=0.55, emission=0.6)
    globe = sphere((0, 0, 14), 6.5, glass)
    union(globe, cyl((0, 0, 7), 4.2, 5, glass, r2=5.6))
    cyl((0, 0, 2.6), 4.3, 5.2, m["brass"], bevel=0.3)
    for i in range(4):
        cyl((0, 0, 0.9 + i * 1.1), 4.5, 0.45, m["metal"])
    cyl((0, 0, -0.4), 2.2, 0.9, m["black"], r2=3.6)
    cyl((0, 0, -1.1), 1.6, 0.6, m["metal"])
    wire([(-1.6, 0, 5), (-1.6, 0, 12), (1.6, 0, 12), (1.6, 0, 5)], 0.2, m["steel"])


@part("semaforo")
def traffic_light():
    m = M()
    box((0, 0, 21), (13, 9, 34), m["dark"], bevel=1.6)
    cyl((0, 0, 0), 1.6, 12, m["dark"])
    for z, color in ((31, "#d1495b"), (21, "#f2c14e"), (11, "#3d9950")):
        cyl((0, -4.6, z), 4.0, 1.2, mat("luz", color, 0.3, emission=1.2), axis="y")
        box((0, -5.6, z + 4.2), (9, 3.2, 0.8), m["black"], bevel=0.2)


BB = {"x": 80.0, "y": 0.0, "h": 8.5}  # dónde va la protoboard en las escenas con Arduino


def bb_hole(col, row):
    """Centro (x, y) de un agujero de la protoboard: col 0–29, row 0–9 (el canal queda entre 4 y 5)."""
    return (BB["x"] + 4.6 + col * 2.54, BB["y"] + 13.5 + (row + (2 if row > 4 else 0)) * 2.54)


def breadboard():
    m = M()
    w, d, h = 82.5, 55.0, BB["h"]
    x0, y0 = BB["x"], BB["y"]
    body = box((x0 + w / 2, y0 + d / 2, h / 2), (w, d, h), m["white"], bevel=0.5)
    cut(body, box((x0 + w / 2, bb_hole(0, 4)[1] + 3.81, h), (w + 2, 2.6, 3), m["white"]))
    holes = []
    for col in range(30):
        for row in range(10):
            hx, hy = bb_hole(col, row)
            holes.append(plane((hx, hy, h + 0.02), (1.1, 1.1), m["dark"]))
    for rail_y, color in ((y0 + 3.2, "#2f66b3"), (y0 + 6.2, "#c8362b"), (y0 + d - 6.2, "#2f66b3"), (y0 + d - 3.2, "#c8362b")):
        for col in range(30):
            if col % 6 != 5:
                holes.append(plane((bb_hole(col, 0)[0], rail_y, h + 0.02), (1.1, 1.1), m["dark"]))
        plane((x0 + w / 2, rail_y + (1.5 if rail_y < y0 + d / 2 else -1.5) * (1 if color == "#c8362b" else -1), h + 0.02), (w - 8, 0.35), mat("riel", color, 0.6))
    join(holes)


def jumper(start, end, color, lift=14.0):
    """Cable de conexión entre dos puntos (x, y, z), con sus puntas negras."""
    plastic = mat("cable", color, 0.45)
    (x1, y1, z1), (x2, y2, z2) = start, end
    top = max(z1, z2) + lift
    mid = ((x1 + x2) / 2, (y1 + y2) / 2, top + 4)
    wire([(x1, y1, z1 + 5), (x1, y1, top - 3), (x1 * 0.8 + x2 * 0.2, y1 * 0.8 + y2 * 0.2, top + 2), mid,
          (x1 * 0.2 + x2 * 0.8, y1 * 0.2 + y2 * 0.8, top + 2), (x2, y2, top - 3), (x2, y2, z2 + 5)], 0.75, plastic)
    for x, y, z in (start, end):
        cyl((x, y, z + 4), 1.15, 8, M()["black"], verts=12)


# ───────────────────────── Taller, sensores y actuadores ─────────────────────────


@part("protoboard", view="top")
def protoboard():
    breadboard()


@part("multimetro")
def multimeter():
    m = M()
    box((0, 0, 70), (72, 30, 140), mat("multimetro", "#e3b53a", 0.6), bevel=7)
    box((0, -14.6, 70), (60, 2, 126), m["dark"], bevel=3)
    box((0, -15.4, 110), (46, 1, 26), mat("lcd", "#b9c7a8", 0.4), bevel=1)
    text("12.6", (0, -16, 110), 15, m["black"], rot=(90, 0, 0))
    cyl((0, -15.5, 62), 19, 3, m["black"], axis="y", verts=48)
    box((0, -17.6, 62), (5, 1.6, 32), m["mark"], bevel=0.8, rot=(0, 35, 0))
    for x, color in ((-18, "#c8362b"), (0, "#17191d"), (18, "#c8362b")):
        cyl((x, -15.6, 20), 5, 2.4, mat("borne" + color, color, 0.5), axis="y")
        cyl((x, -16.9, 20), 2.2, 0.3, m["metal"], axis="y")


@part("ldr")
def ldr():
    m = M()
    cyl((0, 0, 14), 2.7, 2.0, mat("ldr", "#c9772f", 0.5), axis="y")
    cyl((0, -1.03, 14), 2.25, 0.1, mat("cds", "#ecdcae", 0.5), axis="y")
    zigzag = [(-1.5 if i % 2 == 0 else 1.5, -1.12, 15.4 - i * 0.56) for i in range(6)]
    wire(zigzag, 0.13, mat("pista-ldr", "#8a3d1c", 0.6))
    for x in (-1.4, 1.4):
        wire([(x, 0, 11.6), (x, 0, 0)], 0.25, m["metal"])


@part("dht11")
def dht11():
    m = M()
    box((0, 1.6, 15), (16, 1.6, 30), mat("dht-pcb", "#1c3f7a", 0.55), bevel=0.2)
    box((0, -2.2, 19.5), (12.5, 6, 15.5), mat("dht", "#4a9be0", 0.5), bevel=0.5)
    grid = []
    for i in range(4):
        for j in range(5):
            grid.append(plane((-3.6 + i * 2.4, -5.22, 14.5 + j * 2.5), (1.5, 1.5), m["dark"], normal="-y"))
    join(grid)
    box((0, -0.2, 3.4), (8, 2.5, 2.5), m["black"])
    for x in (-2.54, 0, 2.54):
        box((x, -0.2, -1.5), (0.64, 0.64, 8), m["gold"])


@part("sensor-suelo")
def soil_sensor():
    m = M()
    black = mat("suelo-pcb", "#1b1d22", 0.55)
    box((0, 0, 52), (23, 1.6, 16), black, bevel=0.3)
    for x in (-8, 8):
        box((x, 0, 24), (7, 1.6, 42), black, bevel=0.3)
        box((x, -0.85, 22), (4.6, 0.1, 40), m["gold"])
    box((0, -2.2, 55), (8, 3, 5), m["white"], bevel=0.3)
    text("H2O", (0, -0.9, 48.5), 3.2, m["mark"], rot=(90, 0, 0))


@part("ultrasonido")
def ultrasonic():
    m = M()
    box((0, 0, 10), (45, 1.6, 20), mat("hc-pcb", "#2a5ea8", 0.5), bevel=0.3)
    for x in (-13, 13):
        cyl((x, -6.8, 10), 8, 12, m["metal"], axis="y", verts=48)
        cyl((x, -12.85, 10), 6.6, 0.1, m["black"], axis="y", verts=48)
    box((0, -2.2, 17.2), (10, 3.4, 3.4), m["metal"], bevel=1)
    text("HC-SR04", (0, -0.85, 2.6), 2.6, m["white"], rot=(90, 0, 0))
    for i in range(4):
        box((-3.81 + i * 2.54, 1.6, -3), (0.64, 0.64, 9), m["gold"])


@part("rele", view="top")
def relay():
    m = M()
    box((0, 0, 0.8), (50, 26, 1.6), mat("rele-pcb", "#1d4f91", 0.55), bevel=0.4)
    box((2, 0, 9.35), (19, 15.5, 15.5), mat("rele", "#3b8ae0", 0.45), bevel=0.6)
    text("RELE 5V", (2, 0, 17.12), 2.6, m["white"])
    box((-18.5, 0, 6.6), (8, 15, 10), mat("bornera", "#3fa35b", 0.5), bevel=0.4)
    for y in (-5, 0, 5):
        cyl((-18.5, y, 11.65), 1.6, 0.3, m["metal"], verts=16)
    box((21, 0, 2.85), (2.5, 7.6, 2.5), m["black"])
    for y in (-2.54, 0, 2.54):
        box((21, y, 6), (0.64, 0.64, 7), m["gold"])
    box((13.5, 9.5, 2.0), (2.2, 1.3, 0.8), mat("led-rele", "#e24a3b", 0.4, emission=1.5))


@part("servo")
def servo():
    m = M()
    blue = mat("servo", "#2f6fd0", 0.5)
    box((0, 0, 11.25), (22.5, 12, 22.5), blue, bevel=0.6)
    box((0, 0, 17), (32.5, 12, 2.4), blue, bevel=0.4)
    cyl((-5.5, 0, 24.5), 5.9, 4, blue)
    cyl((-5.5, 0, 27.6), 2.3, 3.2, m["white"])
    box((2, 0, 29.8), (21, 5, 1.6), m["white"], bevel=0.7)
    for i, color in enumerate(("#7a4a21", "#c8362b", "#e39a2b")):
        y = (i - 1) * 1.25
        wire([(11.25, y, 4), (17, y, 2.5), (30, y, 0.7)], 0.55, mat("cable-servo" + color, color, 0.6))


@part("zumbador")
def buzzer():
    m = M()
    cyl((0, 0, 10.75), 6, 9.5, m["black"], bevel=0.5)
    cyl((0, 0, 15.52), 1.2, 0.05, mat("hueco", "#050608", 0.9), verts=24)
    text("+", (-3.6, 0, 15.5), 3, m["mark"])
    for x in (-3.8, 3.8):
        wire([(x, 0, 6.2), (x, 0, 0)], 0.3, m["metal"])


@part("panel-solar", view="top")
def solar_panel():
    m = M()
    box((0, 0, 1.5), (110, 70, 3), m["metal"], bevel=0.5)
    box((0, 0, 3.02), (104, 64, 0.2), mat("celda", "#16305e", 0.25))
    for i in range(1, 6):
        plane((-52 + i * 104 / 6, 0, 3.14), (0.6, 64), m["mark"])
    for j in range(1, 4):
        plane((0, -32 + j * 64 / 4, 3.14), (104, 0.6), m["mark"])


@part("fitotoldo")
def greenhouse():
    m = M()
    box((0, 0, 3), (124, 84, 6), mat("adobe", "#b98a5e", 0.9), bevel=0.5)
    box((0, 0, 6.1), (116, 76, 0.6), mat("tierra", "#5b3d27", 0.95))
    green = mat("hoja", "#3f9a4f", 0.7)
    for i in range(7):
        for y in (-22, 0, 22):
            sphere((-48 + i * 16, y, 10), 4.4, green, scale=(1, 1, 0.8))
    for x in (-58, -29, 0, 29, 58):
        arc = [(x, 40 * math.cos(math.pi * k / 16), 6 + 40 * math.sin(math.pi * k / 16)) for k in range(17)]
        wire(arc, 0.9, mat("palo", "#8a6a45", 0.8))
    cover = cyl((0, 0, 6), 40.6, 118, mat("plastico", "#eef6f1", 0.3, alpha=0.3), axis="x", verts=48)
    cut(cover, box((0, 0, -34), (130, 90, 80), m["white"]))
