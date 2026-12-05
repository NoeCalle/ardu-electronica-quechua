"""Componentes sueltos del kit básico: resistencia, condensador, diodo, LED, transistor, pulsador y potenciómetro. Medidas reales en mm."""
import math

from partkit import part
from partlib import M, box, cut, cyl, join, mat, paint, place, plane, sphere, text, union, wire


def bent_leads(half, drop, r, material, y=0, z=0, reach=3.0):
    """Dos patas que salen por los extremos de un componente axial y bajan."""
    for side in (-1, 1):
        wire([(side * half, y, z), (side * (half + reach), y, z), (side * (half + reach), y, z - drop)], r, material)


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
