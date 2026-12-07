"""Escenas del modo "Armar": qué piezas lleva cada circuito y dónde van.

SCENES[escena] es la lista de capas en orden de dibujo (lo del fondo primero): (id, función).
BASES[escena] dice qué va en la imagen base (por defecto, Arduino y protoboard).
Los nombres y las pistas que ve el alumno están en src/app/aprende/lib/assembly.ts.
"""
import parts as P
from armar_kit import (
    BLACK, BLUE, GREEN, ORANGE, PURPLE, RED, WHITE, YELLOW,
    Cup, H, Pack, Relay,
    battery9v, button, buzzer, trimpot, dht, jumper, lead, led, ldr, pin, pot, pot_with_soil, rail, res,
    side_jumper, sonar, to_hole, transistor,
)
from partlib import box, cyl, mat, place


def group(*builders):
    """Una capa hecha de varias piezas iguales (por ejemplo, los tres LEDs del semáforo)."""
    def build():
        for b in builders:
            b()
    return build


# ───────────────────────── Relés y bombas ─────────────────────────

RELAY = Relay(110.0, 40.0)
PACK = Pack(178.0, 2.0)
CUP = Cup(178.0, 78.0)


def pump_in_cup(cup, relay, pack):
    def build():
        cup.build()
        place(P.pump, (cup.x, cup.y, 1.3))
        px, py = cup.x, cup.y
        rim = ((px - 16, py - 11, 56), (-12, -8, 0))  # los cables salen del agua por encima del borde
        lead((px - 5, py + 6, 36), (0, 0, 14), relay.screw("no"), (40, 0, 0), RED, via=rim)
        rim = ((px - 12, py - 16, 56), (-6, -12, 0))
        lead((px - 1, py + 8, 36), (0, 0, 14), pack.out("-"), pack.away(30), BLACK, via=rim)
    return build


def pack_to_com(pack, relay):
    def build():
        pack.build()
        lead(pack.out("+"), pack.away(), relay.screw("com"), (30, 0, 0), RED)
    return build


# ───────────────────────── Servo sobre la mesa ─────────────────────────


class Servo:
    """Micro servo girado 180°: su conector queda en x − 15, abierto hacia −X (hacia el Arduino)."""

    def __init__(self, x, y):
        self.x, self.y = x, y

    def build(self):
        place(P.servo, (self.x, self.y, 0), rotz=180)

    def socket(self, name):
        dy = {"gnd": -2.54, "5v": 0.0, "senal": 2.54}[name]
        return (self.x - 15.0, self.y + 19.0 - dy, 1.27)


SERVO = Servo(105.0, 30.0)
SERVO_G = Servo(200.0, 32.0)
PACK_G = Pack(205.0, -40.0)


def servo_pack_wires(servo, pack):
    """El servo toma energía de su portapilas, y el − del portapilas se une al GND del Arduino."""
    def build():
        pack.build()
        from armar_kit import plug
        for name, sign, color in (("5v", "+", RED), ("gnd", "-", BROWN_WIRE)):
            start = plug(servo.socket(name), (-1, 0), color)
            lead(pack.out(sign), pack.away(20), start, (-20, 0, 6), color, r=0.65)
        to_hole(pack.out("-"), pack.away(30), pin("gnd2"), BLACK)
    return build


BROWN_WIRE = "#6b3f1d"


# ───────────────────────── Escenas ─────────────────────────

BASES = {
    "rele": [P.arduino],
    "servo": [P.arduino],
    "noche": [P.breadboard],
    "maceta": [P.breadboard],
}


def leds_to_rail(items):
    """LEDs en la mitad de atrás, cada uno con su resistencia de 220 Ω hasta el riel −.

    items: lista de (columna del ánodo, color). El cátodo queda en la columna anterior.
    """
    def leds():
        for col, color in items:
            led(H(col, "h"), H(col - 1, "h"), color)

    def resistors(value="220"):
        def build():
            for col, _ in items:
                res(H(col - 1, "j"), rail("-", col - 1), value)
        return build

    return leds, resistors()


SEMAFORO_LEDS, SEMAFORO_RES = leds_to_rail([(5, "rojo"), (11, "amarillo"), (17, "verde")])
REFLEJOS_LEDS, REFLEJOS_RES = leds_to_rail([(17, "amarillo"), (21, "verde"), (25, "rojo")])
VIGIA_LEDS, VIGIA_RES = leds_to_rail([(11, "rojo"), (14, "amarillo"), (17, "verde"), (20, "verde"), (23, "verde")])
DADO_ANODES = (3, 5, 9, 11, 15, 17, 21)


SCENES = {
    "rele": [
        ("cable-gnd", lambda: jumper(pin("gnd"), RELAY.pin("gnd"), BLACK, lift=8)),
        ("cable-7", lambda: jumper(pin("7"), RELAY.pin("in"), YELLOW, lift=6)),
        ("cable-5v", lambda: jumper(pin("5v"), RELAY.pin("vcc"), RED, lift=16)),
        ("rele", RELAY.build),
        ("portapilas", pack_to_com(PACK, RELAY)),
        ("bomba", pump_in_cup(CUP, RELAY, PACK)),
    ],
    "pwm": [
        ("cable-gnd", lambda: jumper(pin("gnd"), H(9, "j"), BLACK)),
        ("cable-9", lambda: jumper(pin("9"), H(15, "j"), GREEN, lift=18)),
        ("resistencia", lambda: res(H(10, "h"), H(15, "h"))),
        ("led", lambda: led(H(10, "g"), H(9, "g"))),
    ],
    "semaforo": [
        ("cable-gnd", lambda: jumper(pin("gnd"), rail("-", 2), BLACK, lift=8)),
        ("resistencias", SEMAFORO_RES),
        ("leds", SEMAFORO_LEDS),
        ("cables-leds", group(
            lambda: jumper(pin("12"), H(5, "j"), RED, lift=10),
            lambda: jumper(pin("11"), H(11, "j"), YELLOW, lift=14),
            lambda: jumper(pin("10"), H(17, "j"), GREEN, lift=18),
        )),
        ("pulsador", lambda: button(24)),
        ("resistencia-10k", lambda: res(H(25, "j"), rail("-", 25), "10k")),
        ("cable-2", lambda: jumper(pin("2"), H(25, "h"), BLUE, lift=10)),
        ("cable-5v", lambda: jumper(pin("5v"), H(23, "a"), RED, lift=16)),
    ],
    "dht": [
        ("dht11", lambda: dht(15, "j")),
        ("cable-5v", lambda: jumper(pin("5v"), H(14, "g"), RED, lift=20)),
        ("cable-2", lambda: jumper(pin("2"), H(15, "g"), YELLOW, lift=46)),
        ("cable-gnd", lambda: jumper(pin("gnd"), H(16, "g"), BLACK, lift=50)),
    ],
    "distancia": [
        ("cable-5v", lambda: jumper(pin("5v"), rail("+", 2, "frente"), RED, lift=10)),
        ("cable-gnd", lambda: jumper(pin("gnd1"), rail("-", 3, "frente"), BLACK, lift=8)),
        ("ultrasonido", lambda: sonar(6, "j")),
        ("cables-sensor", group(
            lambda: jumper(rail("+", 6, "frente"), H(6, "g"), RED, lift=6),
            lambda: jumper(pin("9"), H(7, "g"), YELLOW, lift=40),
            lambda: jumper(pin("10"), H(8, "g"), GREEN, lift=44),
            lambda: jumper(rail("-", 9, "frente"), H(9, "g"), BLACK, lift=8),
        )),
        ("ldr", lambda: ldr(H(20, "c"), H(21, "c"))),
        ("resistencia", lambda: res(H(21, "a"), rail("-", 21, "frente"), "10k")),
        ("cable-ldr", lambda: jumper(rail("+", 20, "frente"), H(20, "a"), RED, lift=3)),
        ("cable-a0", lambda: jumper(pin("a0"), H(21, "e"), ORANGE, lift=10)),
    ],
    "servo": [
        ("servo", SERVO.build),
        ("cable-gnd", lambda: side_jumper(pin("gnd"), SERVO.socket("gnd"), (-1, 0), BLACK, lift=10)),
        ("cable-5v", lambda: side_jumper(pin("5v"), SERVO.socket("5v"), (-1, 0), RED, lift=16)),
        ("cable-9", lambda: side_jumper(pin("9"), SERVO.socket("senal"), (-1, 0), ORANGE, lift=8)),
    ],
    "zumbador": [
        ("zumbador", lambda: buzzer(H(12, "g"), H(15, "g"))),
        ("cable-8", lambda: jumper(pin("8"), H(12, "j"), ORANGE, lift=10)),
        ("cable-gnd", lambda: jumper(pin("gnd"), H(15, "j"), BLACK, lift=14)),
    ],
    "dado": [
        ("cable-gnd", lambda: jumper(pin("gnd"), rail("-", 1), BLACK, lift=8)),
        ("cable-5v", lambda: jumper(pin("5v"), rail("+", 2), RED, lift=16)),
        ("leds", group(*[
            (lambda c=c: led(H(c, "j"), H(c - 1, "j"), "rojo", bend=rail("-", c - 1)))
            for c in DADO_ANODES
        ])),
        ("resistencias", group(
            lambda: res(H(3, "f"), H(4, "e"), "330"), lambda: res(H(5, "f"), H(4, "d"), "330"),
            lambda: res(H(9, "f"), H(10, "e"), "330"), lambda: res(H(11, "f"), H(10, "d"), "330"),
            lambda: res(H(15, "f"), H(16, "e"), "330"), lambda: res(H(17, "f"), H(16, "d"), "330"),
            lambda: res(H(21, "f"), H(21, "e"), "330"),
        )),
        ("cables-leds", group(
            lambda: jumper(pin("4"), H(4, "a"), ORANGE, lift=22),
            lambda: jumper(pin("5"), H(10, "a"), YELLOW, lift=20),
            lambda: jumper(pin("6"), H(16, "a"), GREEN, lift=18),
            lambda: jumper(pin("3"), H(21, "a"), BLUE, lift=24),
        )),
        ("pulsador", lambda: button(27)),
        ("cable-boton", lambda: jumper(H(26, "j"), rail("+", 26), RED, lift=3)),
        ("resistencia-10k", lambda: res(H(28, "j"), rail("-", 28), "10k")),
        ("cable-2", lambda: jumper(pin("2"), H(28, "h"), PURPLE, lift=12)),
    ],
    "reflejos": [
        ("cable-gnd", lambda: jumper(pin("gnd"), rail("-", 1), BLACK, lift=8)),
        ("cable-5v", lambda: jumper(pin("5v"), rail("+", 2), RED, lift=16)),
        ("pulsadores", group(lambda: button(5), lambda: button(11))),
        ("cables-pulsadores", group(
            lambda: jumper(H(4, "j"), rail("+", 4), RED, lift=3),
            lambda: jumper(H(10, "j"), rail("+", 10), RED, lift=3),
        )),
        ("resistencias-10k", group(
            lambda: res(H(6, "j"), rail("-", 6), "10k"),
            lambda: res(H(12, "j"), rail("-", 12), "10k"),
        )),
        ("cables-2-3", group(
            lambda: jumper(pin("2"), H(6, "h"), BLUE, lift=10),
            lambda: jumper(pin("3"), H(12, "h"), PURPLE, lift=12),
        )),
        ("resistencias", REFLEJOS_RES),
        ("leds", REFLEJOS_LEDS),
        ("cables-leds", group(
            lambda: jumper(pin("5"), H(17, "j"), YELLOW, lift=14),
            lambda: jumper(pin("6"), H(21, "j"), GREEN, lift=16),
            lambda: jumper(pin("7"), H(25, "j"), RED, lift=18),
        )),
        ("zumbador", lambda: buzzer(H(27, "f"), H(30, "f"))),
        ("cables-zumbador", group(
            lambda: jumper(pin("8"), H(27, "j"), ORANGE, lift=20),
            lambda: jumper(H(30, "j"), rail("-", 30), BLACK, lift=3),
        )),
    ],
    "vigia": [
        ("cable-gnd", lambda: jumper(pin("gnd"), rail("-", 8), BLACK, lift=8)),
        ("ultrasonido", lambda: sonar(3, "a")),
        ("cables-sensor", group(
            lambda: jumper(pin("5v"), H(3, "d"), RED, lift=30),
            lambda: jumper(pin("9"), H(4, "d"), YELLOW, lift=34),
            lambda: jumper(pin("10"), H(5, "d"), GREEN, lift=36),
            lambda: jumper(pin("gnd1"), H(6, "d"), BLACK, lift=30),
        )),
        ("resistencias", VIGIA_RES),
        ("leds", VIGIA_LEDS),
        ("cables-leds", group(*[
            (lambda p=p, c=c, color=color: jumper(pin(p), H(c, "j"), color, lift=8 + 2 * i))
            for i, (p, c, color) in enumerate((("3", 11, RED), ("4", 14, YELLOW), ("5", 17, GREEN), ("6", 20, GREEN), ("7", 23, GREEN)))
        ])),
        ("zumbador", lambda: buzzer(H(26, "f"), H(29, "f"))),
        ("cables-zumbador", group(
            lambda: jumper(pin("8"), H(26, "j"), ORANGE, lift=22),
            lambda: jumper(H(29, "j"), rail("-", 29), BLACK, lift=3),
        )),
    ],
    "gallinero": [
        ("cable-5v", lambda: jumper(pin("5v"), rail("+", 2, "frente"), RED, lift=10)),
        ("cable-gnd", lambda: jumper(pin("gnd1"), rail("-", 3, "frente"), BLACK, lift=8)),
        ("ldr", lambda: ldr(H(6, "c"), H(7, "c"))),
        ("resistencia-ldr", lambda: res(H(7, "a"), rail("-", 7, "frente"), "10k")),
        ("cables-ldr", group(
            lambda: jumper(rail("+", 6, "frente"), H(6, "a"), RED, lift=3),
            lambda: jumper(pin("a0"), H(7, "e"), ORANGE, lift=12),
        )),
        ("pulsador", lambda: button(14)),
        ("resistencia-boton", lambda: res(H(15, "a"), rail("-", 15, "frente"), "10k")),
        ("cables-boton", group(
            lambda: jumper(rail("+", 13, "frente"), H(13, "a"), RED, lift=3),
            lambda: jumper(pin("2"), H(15, "j"), BLUE, lift=10),
        )),
        ("servo", SERVO_G.build),
        ("cable-9", lambda: side_jumper(pin("9"), SERVO_G.socket("senal"), (-1, 0), ORANGE, lift=34)),
        ("portapilas", servo_pack_wires(SERVO_G, PACK_G)),
    ],
    "helada": [
        ("cable-gnd", lambda: jumper(pin("gnd"), rail("-", 2), BLACK, lift=8)),
        ("cable-5v", lambda: jumper(pin("5v"), rail("+", 1), RED, lift=16)),
        ("lm35", lambda: transistor(2, "h", ("LM", "35"))),
        ("cables-lm35", group(
            lambda: jumper(H(1, "j"), rail("+", 1), RED, lift=3),
            lambda: jumper(pin("a0"), H(2, "f"), ORANGE, lift=14),
            lambda: jumper(H(3, "j"), rail("-", 3), BLACK, lift=3),
        )),
        ("resistencia", lambda: res(H(8, "g"), H(10, "g"), "220")),
        ("led", lambda: led(H(10, "h"), H(11, "h"), "rojo")),
        ("cables-led", group(
            lambda: jumper(pin("13"), H(8, "j"), GREEN, lift=10),
            lambda: jumper(H(11, "j"), rail("-", 11), BLACK, lift=3),
        )),
        ("zumbador", lambda: buzzer(H(15, "g"), H(18, "g"))),
        ("cables-zumbador", group(
            lambda: jumper(pin("8"), H(15, "j"), YELLOW, lift=14),
            lambda: jumper(H(18, "j"), rail("-", 18), BLACK, lift=3),
        )),
    ],
}


# ── Circuitos con pila de 9 V, sin Arduino ──

def nine_volt(x, y):
    def build():
        plus, minus = battery9v(x, y)
        to_hole(plus, (0, 0, 20), rail("+", 1, "frente"), RED)
        to_hole(minus, (0, 0, 20), rail("-", 2, "frente"), BLACK)
    return build


SCENES["noche"] = [
    ("transistor", lambda: transistor(11, "c")),
    ("cable-emisor", lambda: jumper(H(10, "a"), rail("-", 10, "frente"), BLACK, lift=3)),
    ("led", lambda: led(H(16, "d"), H(15, "d"), "blanco", bend=H(12, "d"))),
    ("resistencia-led", lambda: res(H(16, "a"), rail("+", 16, "frente"), "470")),
    ("ldr", lambda: ldr(H(11, "e"), rail("-", 8, "frente"), height=10)),
    ("potenciometro", lambda: trimpot(21, "c")),
    ("resistencia-pot", lambda: res(H(20, "a"), rail("+", 20, "frente"), "10k")),
    ("cable-cursor", lambda: jumper(H(21, "e"), H(11, "b"), YELLOW, lift=6)),
    ("pila", nine_volt(62.0, 28.0)),
]


def nails():
    """Dos clavos en una maceta, detrás de la protoboard, con sus cables largos."""
    px, py = 198.0, 26.0
    pot_with_soil(px, py)
    steel = mat("clavo", "#9aa0a8", 0.35, 1.0)
    for x in (px - 9, px + 9):
        cyl((x, py, 40.0), 0.9, 28.0, steel, verts=12)
        cyl((x, py, 54.5), 2.2, 1.0, steel, verts=20)
    to_hole((px - 9, py, 55.0), (-10, 0, 25), H(11, "e"), GREEN)
    to_hole((px + 9, py, 55.0), (0, -10, 25), rail("-", 18, "frente"), BLACK)


SCENES["maceta"] = [
    ("transistor", lambda: transistor(11, "c")),
    ("cable-emisor", lambda: jumper(H(10, "a"), rail("-", 10, "frente"), BLACK, lift=3)),
    ("led", lambda: led(H(13, "c"), H(12, "c"), "rojo")),
    ("resistencia-led", lambda: res(H(13, "a"), rail("+", 14, "frente"), "470")),
    ("resistencia-base", lambda: res(H(11, "a"), rail("+", 8, "frente"), "470k")),
    ("clavos", nails),
    ("pila", nine_volt(62.0, 28.0)),
]


# ── Las tres primeras escenas (LED, botón y perilla), con la numeración de agujeros desde 0 ──

def hole(col, row):
    return (*P.bb_hole(col, row), P.BB["h"])


def at(col, row, dz=0.0, dx=0.0, dy=0.0):
    x, y = P.bb_hole(col, row)
    return (x + dx, y + dy, P.BB["h"] + dz)


SCENES.update({
    "parpadeo": [
        ("cable-gnd", lambda: jumper(pin("gnd"), hole(8, 9), BLACK)),
        ("cable-13", lambda: jumper(pin("13"), hole(14, 9), RED, lift=18)),
        ("resistencia", lambda: place(P.resistor, at(11.5, 7, dz=-4.5))),
        ("led", lambda: place(P.led, at(8.5, 6, dz=8))),
    ],
    "boton": [
        ("cable-2", lambda: jumper(pin("2"), hole(12, 9), YELLOW)),
        ("pulsador", lambda: place(P.push_button, at(11, 4, dy=3.81), rotz=90)),
        ("resistencia", lambda: place(P.resistor, at(14.5, 6, dz=-4.5))),
        ("cable-5v", lambda: jumper(pin("5v"), hole(10, 0), RED)),
        ("cable-gnd", lambda: jumper(pin("gnd"), hole(17, 9), BLACK, lift=10)),
    ],
    "sensor": [
        ("cable-9", lambda: jumper(pin("9"), hole(24, 9), GREEN, lift=18)),
        ("cable-gnd-led", lambda: jumper(pin("gnd"), hole(18, 9), BLACK)),
        ("resistencia", lambda: place(P.resistor, at(21.5, 7, dz=-4.5))),
        ("led", lambda: place(P.led, at(18.5, 6, dz=8))),
        ("potenciometro", lambda: place(P.potentiometer, at(6, 2, dz=14))),
        ("cable-5v", lambda: jumper(pin("5v"), hole(4, 0), RED)),
        ("cable-a0", lambda: jumper(pin("a0"), hole(6, 0), YELLOW, lift=9)),
        ("cable-gnd", lambda: jumper(pin("gnd1"), hole(8, 0), BLACK, lift=20)),
    ],
})


# ═════════════════════ Escenas con piezas grandes sobre la mesa ═════════════════════
import armar_kit as K  # noqa: E402


def female(a, b, color, lift=14.0):
    """Cable desde un pin del Arduino o un agujero hasta un pin macho de un módulo (conector hembra)."""
    jumper(a, b, color, lift=lift)


def probe_wires(fork_pins, module):
    def build():
        for (tip, name, color) in ((fork_pins[0], "a", "#c8362b"), (fork_pins[1], "b", "#22262c")):
            jumper(tip, module.probe[name], color, lift=6)
    return build


# ── Humedad del suelo: horquilla en la maceta, módulo y Arduino ──
SOIL_MOD = K.SoilModule(100.0, 22.0)
SOIL_POT = (158.0, 22.0)
BASES["suelo"] = [P.arduino, lambda: K.pot_with_soil(*SOIL_POT)]
SCENES["suelo"] = [
    ("modulo", SOIL_MOD.build),
    ("horquilla", lambda: K.soil_fork(*SOIL_POT)),
    ("cables-sonda", lambda: probe_wires(_fork_tips(SOIL_POT), SOIL_MOD)()),
    ("cable-5v", lambda: female(pin("5v"), SOIL_MOD.pins["vcc"], RED, lift=16)),
    ("cable-gnd", lambda: female(pin("gnd1"), SOIL_MOD.pins["gnd"], BLACK, lift=12)),
    ("cable-a0", lambda: female(pin("a0"), SOIL_MOD.pins["ao"], ORANGE, lift=8)),
]


def _fork_tips(pos, soil_z=36.0, depth=26.0):
    x, y = pos
    top = soil_z - depth + 65.5
    return (x - 1.27, y - 5.1, top - 9.0), (x + 1.27, y - 5.1, top - 9.0)


# ── Riego automático: sensor de suelo + relé + bomba ──
R_RELAY = Relay(110.0, 92.0)
R_PACK = Pack(205.0, 46.0)
R_CUP = Cup(205.0, 128.0)
R_MOD = K.SoilModule(120.0, -32.0)
R_POT = (178.0, -42.0)
BASES["riego"] = [P.arduino, P.breadboard, lambda: K.pot_with_soil(*R_POT)]


def power_rails_front():
    jumper(pin("5v"), rail("+", 2, "frente"), RED, lift=10)
    jumper(pin("gnd1"), rail("-", 3, "frente"), BLACK, lift=8)


SCENES["riego"] = [
    ("cables-energia", power_rails_front),
    ("modulo", R_MOD.build),
    ("horquilla", lambda: K.soil_fork(*R_POT)),
    ("cables-sonda", lambda: probe_wires(_fork_tips(R_POT), R_MOD)()),
    ("cables-modulo", group(
        lambda: female(rail("+", 10, "frente"), R_MOD.pins["vcc"], RED, lift=8),
        lambda: female(rail("-", 11, "frente"), R_MOD.pins["gnd"], BLACK, lift=6),
        lambda: female(pin("a0"), R_MOD.pins["ao"], ORANGE, lift=10),
    )),
    ("rele", R_RELAY.build),
    ("cables-rele", group(
        lambda: female(rail("+", 1, "frente"), R_RELAY.pin("vcc"), RED, lift=40),
        lambda: female(pin("gnd"), R_RELAY.pin("gnd"), BLACK, lift=8),
        lambda: female(pin("7"), R_RELAY.pin("in"), YELLOW, lift=6),
    )),
    ("portapilas", pack_to_com(R_PACK, R_RELAY)),
    ("bomba", pump_in_cup(R_CUP, R_RELAY, R_PACK)),
]


# ── Bebedero: relé + bomba en el bidón, sonda de alambres en el bebedero y LED de aviso ──
B_RELAY = Relay(110.0, 92.0)
B_PACK = Pack(200.0, 30.0)
B_CUP = Cup(205.0, 112.0)
B_TRAY = (262.0, 108.0)
BASES["bebedero"] = [P.arduino, P.breadboard, lambda: K.tray(*B_TRAY)]


def probe_in_tray():
    tx, ty = B_TRAY
    metal = P.M()["metal"]
    stick = mat("tablita", "#c49a6c", 0.7)
    box((tx - 10, ty, 26), (8, 30, 4), stick, bevel=0.5)
    for (dy, bottom, p, color) in ((-8, 2.5, "gnd1", BLACK), (0, 10.0, "a1", YELLOW), (8, 15.0, "a2", GREEN)):
        from partlib import wire as _w
        _w([(tx - 10, ty + dy, 28), (tx - 10, ty + dy, bottom)], 0.45, metal)
        to_hole((tx - 10, ty + dy, 29), (0, 0, 30), pin(p), color)


SCENES["bebedero"] = [
    ("resistencia", lambda: res(H(5, "h"), H(10, "h"), "220")),
    ("led", lambda: led(H(10, "g"), H(11, "g"), "rojo")),
    ("cables-led", group(
        lambda: jumper(pin("8"), H(5, "j"), ORANGE, lift=10),
        lambda: jumper(pin("gnd2"), H(11, "f"), BLACK, lift=14),
    )),
    ("rele", B_RELAY.build),
    ("cables-rele", group(
        lambda: female(pin("5v"), B_RELAY.pin("vcc"), RED, lift=40),
        lambda: female(pin("gnd"), B_RELAY.pin("gnd"), BLACK, lift=8),
        lambda: female(pin("7"), B_RELAY.pin("in"), YELLOW, lift=6),
    )),
    ("portapilas", pack_to_com(B_PACK, B_RELAY)),
    ("bomba", pump_in_cup(B_CUP, B_RELAY, B_PACK)),
    ("sonda", probe_in_tray),
]


# ── Incubadora: DHT22, relé con foco de 12 V y servo con sus pilas ──
I_RELAY = Relay(110.0, 92.0)
I_SERVO = Servo(205.0, 22.0)
I_PACK = Pack(210.0, -48.0)
I_SRC = (205.0, 96.0)
I_BULB = (258.0, 70.0)


def bulb_circuit(relay, src, bulb):
    def build():
        plus, minus = K.source12(*src)
        a, b = K.bulb_on_base(*bulb)
        lead(plus, (-20, 0, 10), relay.screw("com"), (30, 0, 0), RED)
        lead(minus, (-20, 0, 18), b, (0, -15, 20), BLACK)
        lead(relay.screw("no"), (30, 0, 0), a, (0, -15, 20), RED)
    return build


SCENES["incubadora"] = [
    ("cables-energia", power_rails_front),
    ("dht22", lambda: dht(15, "j", "dht22")),
    ("cables-dht", group(
        lambda: jumper(rail("+", 14, "frente"), H(14, "g"), RED, lift=8),
        lambda: jumper(pin("2"), H(15, "g"), YELLOW, lift=58),
        lambda: jumper(rail("-", 16, "frente"), H(16, "g"), BLACK, lift=8),
    )),
    ("rele", I_RELAY.build),
    ("cables-rele", group(
        lambda: female(rail("+", 1, "frente"), I_RELAY.pin("vcc"), RED, lift=40),
        lambda: female(pin("gnd"), I_RELAY.pin("gnd"), BLACK, lift=8),
        lambda: female(pin("7"), I_RELAY.pin("in"), ORANGE, lift=6),
    )),
    ("foco", bulb_circuit(I_RELAY, I_SRC, I_BULB)),
    ("servo", I_SERVO.build),
    ("cable-9", lambda: side_jumper(pin("9"), I_SERVO.socket("senal"), (-1, 0), ORANGE, lift=60)),
    ("portapilas", servo_pack_wires(I_SERVO, I_PACK)),
]


# ── Fitotoldo: DHT11, sensor de suelo y tres relés (ventilador, foco y bomba) ──
F_RELAYS = [Relay(110.0, 88.0 + 34.0 * i) for i in range(3)]
F_SRC = (262.0, 122.0)
F_MOD = K.SoilModule(120.0, -32.0)
F_POT = (178.0, -42.0)
F_CUP = Cup(185.0, 158.0)
BASES["fitotoldo"] = [P.arduino, P.breadboard, lambda: K.pot_with_soil(*F_POT)]


def fito_loads():
    plus, minus = K.source12(*F_SRC)
    for r in F_RELAYS:
        lead(plus, (-25, 0, 12), r.screw("com"), (30, 0, 0), RED, r=0.7)
    red, black = K.fan(180.0, 88.0)
    lead(F_RELAYS[0].screw("no"), (25, 0, 0), red, (12, 12, 10), RED, r=0.7)
    lead(black, (12, 0, 10), minus, (-30, 0, 0), BLACK, r=0.7)
    a, b = K.bulb_on_base(180.0, 122.0)
    lead(F_RELAYS[1].screw("no"), (25, 0, 0), a, (0, -12, 18), RED, r=0.7)
    lead(b, (0, -12, 18), minus, (-30, 0, 0), BLACK, r=0.7)


def fito_pump():
    F_CUP.build()
    place(P.pump, (F_CUP.x, F_CUP.y, 1.3))
    px, py = F_CUP.x, F_CUP.y
    rim = ((px - 16, py - 11, 56), (-12, -8, 0))
    lead((px - 5, py + 6, 36), (0, 0, 14), F_RELAYS[2].screw("no"), (40, 0, 0), RED, via=rim)
    rim = ((px + 14, py - 12, 56), (12, -6, 0))
    lead((px - 1, py + 8, 36), (0, 0, 14), (F_SRC[0] - 21, F_SRC[1] + 4, 10), (-30, 0, 0), BLACK, via=rim)


SCENES["fitotoldo"] = [
    ("cables-energia", power_rails_front),
    ("dht11", lambda: dht(6, "j")),
    ("cables-dht", group(
        lambda: jumper(rail("+", 5, "frente"), H(5, "g"), RED, lift=8),
        lambda: jumper(pin("2"), H(6, "g"), YELLOW, lift=50),
        lambda: jumper(rail("-", 7, "frente"), H(7, "g"), BLACK, lift=8),
    )),
    ("modulo", F_MOD.build),
    ("horquilla", lambda: K.soil_fork(*F_POT)),
    ("cables-sonda", lambda: probe_wires(_fork_tips(F_POT), F_MOD)()),
    ("cables-modulo", group(
        lambda: female(rail("+", 10, "frente"), F_MOD.pins["vcc"], RED, lift=8),
        lambda: female(rail("-", 11, "frente"), F_MOD.pins["gnd"], BLACK, lift=6),
        lambda: female(pin("a0"), F_MOD.pins["ao"], ORANGE, lift=10),
    )),
    ("reles", group(*[r.build for r in F_RELAYS])),
    ("cables-reles", group(*[
        (lambda r=r, i=i, p=p, color=color: (
            female(rail("+", 20 + 3 * i, "frente"), r.pin("vcc"), RED, lift=46 + 10 * i),
            female(pin("gnd"), r.pin("gnd"), BLACK, lift=10 + 8 * i),
            female(pin(p), r.pin("in"), color, lift=8 + 8 * i),
        ))
        for i, (r, p, color) in enumerate(zip(F_RELAYS, ("7", "6", "5"), (YELLOW, ORANGE, GREEN)))
    ])),
    ("cargas", fito_loads),
    ("bomba", fito_pump),
]


# ── Contador de alpacas: LDR, LED de barrera, botón y pantalla ──
C_LCD = (118.0, -44.0)


def rails_back():
    jumper(pin("5v"), rail("+", 1), RED, lift=16)
    jumper(pin("gnd"), rail("-", 2), BLACK, lift=8)


def lcd_scene(pos, lines, vcc_from, gnd_from):
    def build():
        pins = K.lcd(*pos, lines)
        side_jumper(vcc_from, pins["vcc"], (-1, 0), RED, lift=10)
        side_jumper(gnd_from, pins["gnd"], (-1, 0), BLACK, lift=8)
        side_jumper(pin("a4"), pins["sda"], (-1, 0), BLUE, lift=6)
        side_jumper(pin("a5"), pins["scl"], (-1, 0), GREEN, lift=4)
    return build


SCENES["contador"] = [
    ("cables-energia", rails_back),
    ("ldr", lambda: ldr(H(5, "h"), H(8, "h"), height=8)),
    ("resistencia-ldr", lambda: res(H(8, "j"), rail("-", 8), "10k")),
    ("cables-ldr", group(
        lambda: jumper(H(5, "j"), rail("+", 5), RED, lift=3),
        lambda: jumper(pin("a0"), H(8, "f"), ORANGE, lift=10),
    )),
    ("resistencia-led", lambda: res(rail("+", 14), H(14, "j"), "220")),
    ("led", lambda: led(H(14, "h"), H(15, "h"), "rojo")),
    ("cable-led", lambda: jumper(H(15, "j"), rail("-", 15), BLACK, lift=3)),
    ("pulsador", lambda: button(21)),
    ("resistencia-boton", lambda: res(H(22, "j"), rail("-", 22), "10k")),
    ("cables-boton", group(
        lambda: jumper(H(20, "j"), rail("+", 20), RED, lift=3),
        lambda: jumper(pin("2"), H(22, "h"), BLUE, lift=10),
    )),
    ("pantalla", lcd_scene(C_LCD, ("Alpacas: 12", "Total hoy"), rail("+", 1), rail("-", 1))),
]


# ── Estación del clima: DHT11, LDR, sensor de lluvia y pantalla ──
E_MOD = K.SoilModule(190.0, 22.0)
E_PLATE = (236.0, 10.0)
E_LCD = (118.0, -44.0)


def rain_scene():
    E_MOD.build()
    pins = K.rain_plate(*E_PLATE)
    jumper(pins["a"], E_MOD.probe["a"], "#c8362b", lift=6)
    jumper(pins["b"], E_MOD.probe["b"], "#22262c", lift=6)


SCENES["estacion"] = [
    ("cables-energia", power_rails_front),
    ("dht11", lambda: dht(4, "j")),
    ("cables-dht", group(
        lambda: jumper(rail("+", 3, "frente"), H(3, "g"), RED, lift=8),
        lambda: jumper(pin("2"), H(4, "g"), YELLOW, lift=50),
        lambda: jumper(rail("-", 5, "frente"), H(5, "g"), BLACK, lift=8),
    )),
    ("ldr", lambda: ldr(H(10, "c"), H(11, "c"))),
    ("resistencia", lambda: res(H(11, "a"), rail("-", 11, "frente"), "10k")),
    ("cables-ldr", group(
        lambda: jumper(rail("+", 10, "frente"), H(10, "a"), RED, lift=3),
        lambda: jumper(pin("a0"), H(11, "e"), ORANGE, lift=12),
    )),
    ("sensor-lluvia", rain_scene),
    ("cables-lluvia", group(
        lambda: female(rail("+", 29, "frente"), E_MOD.pins["vcc"], RED, lift=6),
        lambda: female(rail("-", 30, "frente"), E_MOD.pins["gnd"], BLACK, lift=6),
        lambda: female(pin("a1"), E_MOD.pins["ao"], GREEN, lift=14),
    )),
    ("pantalla", lcd_scene(E_LCD, ("T 18C  H 64%", "Luz 820 Seco"), rail("+", 1, "frente"), rail("-", 1, "frente"))),
]


# ── Piano de papas ──
PAPAS = [(96.0 + 32.0 * i, -44.0) for i in range(5)]
STRIPS = [4, 8, 12, 16, 20]
BASES["piano"] = [P.arduino, P.breadboard, lambda: [K.potato(x, y, 0.55, rot=10 * i) for i, (x, y) in enumerate(PAPAS)]]

SCENES["piano"] = [
    ("cables-energia", power_rails_front),
    ("resistencias", group(*[(lambda c=c: res(rail("+", c - 1, "frente"), H(c, "a"), "1M")) for c in STRIPS])),
    ("cables-a", group(*[
        (lambda c=c, i=i: jumper(pin(f"a{i}"), H(c, "d"), [ORANGE, YELLOW, GREEN, BLUE, PURPLE][i], lift=8 + 2 * i))
        for i, c in enumerate(STRIPS)
    ])),
    ("cables-papas", group(*[
        (lambda c=c, p=p, i=i: to_hole((p[0], p[1] + 2, 15.0), (0, 0, 16), H(c, "e"), [ORANGE, YELLOW, GREEN, BLUE, PURPLE][i], r=0.7))
        for i, (c, p) in enumerate(zip(STRIPS, PAPAS))
    ])),
    ("zumbador", lambda: buzzer(H(24, "c"), H(27, "c"))),
    ("cables-zumbador", group(
        lambda: jumper(pin("8"), H(24, "e"), ORANGE, lift=24),
        lambda: jumper(H(27, "a"), rail("-", 27, "frente"), BLACK, lift=3),
    )),
    ("cable-tierra", lambda: to_hole((262.0, -30.0, 1.0), (-30, 0, 0), rail("-", 30, "frente"), BLACK)),
]


# ── Pila de papas (sin Arduino) ──
PILA = [(0.0 + 46.0 * i, 0.0) for i in range(4)]
BASES["papas"] = [lambda: [K.potato(x, y, 0.75, rot=-8 + 6 * i) for i, (x, y) in enumerate(PILA)]]


def nail(x, y):
    steel = mat("clavo-galvanizado", "#aeb4bb", 0.35, 1.0)
    cyl((x, y, 26.0), 0.9, 22.0, steel, verts=12)
    cyl((x, y, 37.2), 2.2, 0.8, steel, verts=20)
    return (x, y, 37.8)


def copper(x, y):
    cu = mat("cobre", "#c06a32", 0.35, 1.0)
    from partlib import wire as _w
    _w([(x, y, 4.0), (x, y, 34.0), (x + 3, y, 38.0)], 0.7, cu)
    return (x + 3, y, 38.0)


def nails_scene():
    for x, y in PILA:
        nail(x - 9, y)


def coppers_scene():
    for x, y in PILA:
        copper(x + 9, y)


def links_scene():
    for (x1, y1), (x2, y2) in zip(PILA, PILA[1:]):
        lead((x1 + 12, y1, 38), (4, 0, 14), (x2 - 9, y2, 38.2), (-4, 0, 14), [RED, YELLOW, GREEN][PILA.index((x1, y1))], r=0.75)


def led_scene():
    lx, ly = 69.0, -30.0
    place(lambda: P.led("rojo"), (lx, ly, 17.0))
    lead((PILA[-1][0] + 12, 0, 38), (0, -10, 16), (lx + 1.27, ly, 1.0), (6, 0, 0), RED, r=0.75)
    lead((PILA[0][0] - 9, 0, 38), (0, -10, 16), (lx - 1.27, ly, 4.0), (-6, 0, 0), BLACK, r=0.75)


SCENES["papas"] = [
    ("clavos", nails_scene),
    ("cobres", coppers_scene),
    ("cables", links_scene),
    ("led", led_scene),
]


# ── Divisor de voltaje: LDR, resistencia fija, transistor y LED, con pila de 9 V ──
BASES["divisor"] = [P.breadboard]
SCENES["divisor"] = [
    ("transistor", lambda: transistor(11, "c")),
    ("cable-emisor", lambda: jumper(H(10, "a"), rail("-", 10, "frente"), BLACK, lift=3)),
    ("led", lambda: led(H(16, "d"), H(15, "d"), "rojo", bend=H(12, "d"))),
    ("resistencia-led", lambda: res(H(16, "a"), rail("+", 16, "frente"), "470")),
    ("resistencia-fija", lambda: res(H(11, "a"), rail("+", 8, "frente"), "10k")),
    ("ldr", lambda: ldr(H(11, "e"), rail("-", 6, "frente"), height=10)),
    ("pila", nine_volt(62.0, 28.0)),
]


# ── Lámpara solar (sin Arduino) ──
L_PANEL = (122.0, 104.0)
L_CHG = (40.0, 34.0)
L_CELL = (30.0, -10.0)
L_SW = (58.0, 64.0)
BASES["lampara"] = [P.breadboard]


def lamp_power():
    pads = K.charger(*L_CHG)
    plus, minus = K.cell18650(*L_CELL)
    lead(plus, (10, 6, 10), pads["b+"], (6, -6, 10), RED, r=0.6)
    lead(minus, (-10, 6, 10), pads["b-"], (6, -6, 10), BLACK, r=0.6)
    to_hole(pads["out-"], (0, 0, 14), rail("-", 1, "frente"), BLACK)
    a, b = K.slide_switch(*L_SW)
    lead(pads["out+"], (0, 0, 14), a, (-10, 0, 6), RED, r=0.6)
    to_hole(b, (10, 0, 8), rail("+", 2, "frente"), RED)


def lamp_panel():
    place(P.solar_panel, (*L_PANEL, 0), rotz=180)
    pads = {"in+": (L_CHG[0] - 8, L_CHG[1] + 7, 1.8), "in-": (L_CHG[0] - 8, L_CHG[1] - 7, 1.8)}
    # Los cables del panel terminan unos 90 mm a la izquierda de su centro; desde ahí siguen al cargador.
    for dy, pad, color in ((18.5, "in+", RED), (6.6, "in-", BLACK)):
        lead((L_PANEL[0] - 90.5, L_PANEL[1] - dy, 0.0), (-12, 0, 6), pads[pad], (0, 12, 12), color, r=0.7)


SCENES["lampara"] = [
    ("bateria-y-cargador", lamp_power),
    ("panel", lamp_panel),
    ("resistencias", group(*[(lambda c=c: res(rail("+", c, "frente"), H(c, "a"), "56")) for c in (6, 9, 12)])),
    ("leds", group(*[(lambda c=c: led(H(c, "c"), H(c - 1, "c"), "blanco", bend=H(17, "e"))) for c in (6, 9, 12)])),
    ("transistor", lambda: transistor(16, "c")),
    ("cable-emisor", lambda: jumper(H(15, "a"), rail("-", 15, "frente"), BLACK, lift=3)),
    ("resistencia-base", lambda: res(rail("+", 20, "frente"), H(16, "a"), "4k7")),
    ("ldr", lambda: ldr(H(16, "e"), rail("-", 24, "frente"), height=12)),
]
