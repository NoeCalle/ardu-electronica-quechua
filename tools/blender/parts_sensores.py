"""Multímetro y sensores. Medidas reales en mm."""
import math

from partkit import part
from partlib import M, box, cut, cyl, join, mat, paint, place, plane, sphere, text, union, wire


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
    for i in range(4):
        box((-3.81 + i * 2.54, 1.6, -3), (0.64, 0.64, 9), m["gold"])
