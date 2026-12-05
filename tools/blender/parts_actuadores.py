"""Relé, servo, zumbador, panel solar y fitotoldo. Medidas reales en mm."""
import math

from partkit import part
from partlib import M, box, cut, cyl, join, mat, paint, place, plane, sphere, text, union, wire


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
            sphere((-48 + i * 16, y, 10), 4.4, green, scale=(1, 1, 0.8), segments=12)
    for x in (-58, -29, 0, 29, 58):
        arc = [(x, 40 * math.cos(math.pi * k / 16), 6 + 40 * math.sin(math.pi * k / 16)) for k in range(17)]
        wire(arc, 0.9, mat("palo", "#8a6a45", 0.8))
    cover = cyl((0, 0, 6), 40.6, 118, mat("plastico", "#eef6f1", 0.3, alpha=0.3), axis="x", verts=48)
    cut(cover, box((0, 0, -34), (130, 90, 80), m["white"]))
