"""Chips, motor, pilas, foco y semáforo. Medidas reales en mm."""
import math

from partkit import part
from partlib import M, box, cut, cyl, join, mat, paint, place, plane, sphere, text, union, wire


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


@part("microcontrolador", view="top")
def atmega():
    dip(28, "ATMEGA328P", "ARDUINO UNO")


@part("chip-logico", view="top")
def logic_ic():
    dip(14, "74HC08", "4 x AND")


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


@part("pila-cmos", view="top")
def coin_cell():
    m = M()
    cyl((0, 0, 1.75), 10, 2.9, m["metal"], bevel=0.4, verts=48)
    cyl((0, 0, 0.25), 8.8, 0.5, m["steel"], verts=48)
    cyl((0, 0, 0.5), 9.4, 0.3, m["black"], verts=48)
    text("CR2032", (0, 3.2, 3.2), 3.0, m["steel"])
    text("3V", (0, -4.5, 3.2), 2.6, m["steel"])
    text("+", (0, -0.6, 3.2), 4.5, m["steel"])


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
