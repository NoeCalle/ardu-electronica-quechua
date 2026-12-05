"""Piezas de la placa madre de una computadora. Medidas reales en mm."""
import math

from partkit import part
from partlib import M, box, cut, cyl, join, mat, paint, place, plane, sphere, text, union, wire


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
