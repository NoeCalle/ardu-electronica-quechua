"""Arduino Uno, protoboard y cables puente. Medidas reales en mm."""
import math

from partkit import part
from partlib import M, box, cut, cyl, join, mat, paint, place, plane, sphere, text, union, wire
from parts_componentes import tact
from parts_placa import passives, smd_cap
from parts_varios import dip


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


@part("protoboard", view="top")
def protoboard():
    breadboard()
