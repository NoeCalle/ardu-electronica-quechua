"""Herramientas para describir las escenas del modo "Armar" (ver armar_escenas.py).

Todo se mide en mm, con el Arduino Uno en el origen y la protoboard a su derecha (parts.BB).
Las columnas de la protoboard se cuentan de 1 a 30, como las "filas" numeradas de las lecciones,
y las hileras con letras: a–e adelante (hacia la cámara) y f–j atrás (hacia el Arduino).
"""
import math

import parts as P
from partlib import box, cyl, lathe, mat, place, sphere, text, wire

TOP = 1.6 + 8.5  # altura de las tiras de pines del Arduino
BBH = P.BB["h"]
RED, BLACK, YELLOW, GREEN = "#c8362b", "#22262c", "#e8b923", "#2f9e5a"
ORANGE, BLUE, WHITE, PURPLE, BROWN = "#e8862a", "#2f66b3", "#e9e6dc", "#7d4bb3", "#7a4a21"


# ───────────────────────── Pines del Arduino ─────────────────────────


def pin(name):
    """Punta de un pin del Arduino Uno: "13", "2", "a0", "5v", "3v3", "vin", "gnd" (arriba), "gnd1", "gnd2"."""
    name = str(name).lower()
    top = {"scl": 0, "sda": 1, "aref": 2, "gnd": 3, "13": 4, "12": 5, "11": 6, "10": 7, "9": 8, "8": 9}
    if name in top:
        return (18.5 + 1.27 + top[name] * 2.54, 50.9, TOP)
    if name in ("7", "6", "5", "4", "3", "2", "1", "0"):
        return (44.9 + 1.27 + (7 - int(name)) * 2.54, 50.9, TOP)
    power = {"ioref": 1, "reset": 2, "3v3": 3, "5v": 4, "gnd1": 5, "gnd2": 6, "vin": 7}
    if name in power:
        return (27.4 + 1.27 + power[name] * 2.54, 2.5, TOP)
    if name.startswith("a"):
        return (49.8 + 1.27 + int(name[1:]) * 2.54, 2.5, TOP)
    raise KeyError(name)


# ───────────────────────── Protoboard ─────────────────────────


def H(col, row, dz=0.0):
    """Agujero de la protoboard: columna 1–30 y letra a–j."""
    x, y = P.bb_hole(col - 1, ord(row) - ord("a"))
    return (x, y, BBH + dz)


def rail(sign, col, side="atras"):
    """Agujero del riel + o − más cercano a la columna `col`. `side`: "atras" (junto al Arduino) o "frente"."""
    x0, y0 = P.BB["x"], P.BB["y"]
    d = P.BB_SIZE[1]
    ys = {("-", "frente"): 3.34, ("+", "frente"): 5.88, ("-", "atras"): d - 5.88, ("+", "atras"): d - 3.34}
    xs = [x0 + 4.6 + 1.27 + k * 2.54 for k in range(29) if k % 6 != 5]
    target = H(col, "a")[0]
    x = min(xs, key=lambda v: abs(v - target))
    return (x, y0 + ys[(sign, side)], BBH)


def mid(a, b):
    return tuple((a[i] + b[i]) / 2 for i in range(3))


# ───────────────────────── Cables ─────────────────────────


def jumper(a, b, color, lift=14.0):
    """Cable puente macho-macho entre dos agujeros o pines."""
    P.jumper(a, b, color, lift=lift)


def bezier(a, da, b, db, steps=32):
    c1 = [a[i] + da[i] for i in range(3)]
    c2 = [b[i] + db[i] for i in range(3)]
    points = []
    for i in range(steps + 1):
        t = i / steps
        u = 1 - t
        points.append(tuple(u**3 * a[j] + 3 * u * u * t * c1[j] + 3 * u * t * t * c2[j] + t**3 * b[j] for j in range(3)))
    return points


def lead(a, da, b, db, color, r=0.8, via=None):
    """Cable suelto de a a b: sale de a en la dirección da y llega a b desde la dirección db.

    `via` = (punto, dirección) hace pasar el cable por ese punto, por ejemplo sobre el borde de un vaso.
    """
    if via:
        (v, dv), back = via, tuple(-x for x in via[1])
        points = bezier(a, da, v, back) + bezier(v, dv, b, db)[1:]
    else:
        points = bezier(a, da, b, db)
    wire(points, r, mat("cable", color, 0.45))


def plug(tip, direction, color, length=40.0, lift=12.0):
    """Cable puente cuyo conector entra de costado en `tip`, viniendo desde `direction` (unitario en XY).

    Devuelve el punto donde empieza el cable, por si hay que seguirlo con `lead`.
    """
    m = P.M()
    dx, dy = direction
    angle = math.degrees(math.atan2(dy, dx))
    x, y, z = tip
    box((x + dx * 5.5, y + dy * 5.5, z), (9.0, 2.4, 2.4), m["black"], rot=(0, 0, angle), bevel=0.3)
    cyl((x + dx * 0.4, y + dy * 0.4, z), 0.32, 1.6, m["metal"], axis="x").rotation_euler[2] = math.radians(angle)
    return (x + dx * 10, y + dy * 10, z)


def side_jumper(a, tip, direction, color, lift=14.0):
    """Cable desde un pin o agujero `a` (vertical) hasta un conector que entra de costado en `tip`."""
    start = plug(tip, direction, color)
    m = P.M()
    x, y, z = a
    lathe([(0.75, 0), (1.25, 1.2), (1.25, 6.4), (1.0, 7.6), (0.7, 10.0)], m["black"], c=(x, y, z + 1.0), steps=14)
    cyl((x, y, z + 0.6), 0.32, 1.2, m["metal"], verts=8)
    dx, dy = direction
    lead((x, y, z + 10.4), (0, 0, lift + 6), start, (dx * 18, dy * 18, 4), color, r=0.65)


# ───────────────────────── Piezas sobre la protoboard ─────────────────────────


def led(anode, cathode, color="rojo", bend=None):
    """LED con la pata larga en `anode` y la corta en `cathode` (agujeros vecinos de una hilera).

    Con `bend` (un agujero), la pata corta se dobla hasta ahí, por ejemplo hasta el riel −.
    """
    ax, ay, _ = anode
    cx, cy, _ = cathode
    angle = math.degrees(math.atan2(ay - cy, ax - cx))
    center = ((ax + cx) / 2, (ay + cy) / 2, BBH + 8)
    shift = (0.0, 0.0)
    if bend:
        # Pasa el doblez a las coordenadas de la pieza (girada `angle`).
        bx, by = bend[0] - cx, bend[1] - cy
        r = math.radians(-angle)
        shift = (bx * math.cos(r) - by * math.sin(r), bx * math.sin(r) + by * math.cos(r))
    place(lambda: P.led(color, bend=shift), center, rotz=angle)


def res(a, b, value="220"):
    """Resistencia con una pata en el agujero `a` y la otra en `b`."""
    span = math.dist(a[:2], b[:2]) / 2.54
    angle = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
    place(lambda: P.resistor(value, span), (*mid(a, b)[:2], BBH - 4.5), rotz=angle)


def button(col):
    """Pulsador sobre el canal del centro, con sus patas en las columnas col − 1 y col + 1."""
    x, y, _ = H(col, "e")
    place(P.push_button, (x, y + 3.81, BBH), rotz=90)


def transistor(col, row, label=("2N", "2222")):
    """Transistor (o LM35) con la cara plana hacia la cámara y sus patas en col − 1, col y col + 1."""
    place(lambda: P.transistor(label), H(col, row, 8.0))


def pot(col, row):
    """Potenciómetro con sus tres patas en col − 2, col y col + 2."""
    place(P.potentiometer, H(col, row, 14.0))


def trimpot(col, row):
    """Potenciómetro de ajuste (trimpot) azul de 6,5 mm, con sus tres patas en col − 1, col y col + 1."""
    x, y, z = H(col, row)
    blue = mat("trimpot", "#2f6fd0", 0.45)
    white = mat("trimpot-tornillo", "#f0ede4", 0.5)
    metal = P.M()["metal"]
    box((x, y, z + 3.4), (7.0, 6.6, 4.8), blue, bevel=0.4)
    cyl((x, y, z + 6.1), 2.4, 1.2, white, verts=24)
    box((x, y, z + 6.75), (3.6, 0.6, 0.3), mat("ranura", "#3a3d42", 0.6), rot=(0, 0, 35))
    for dx in (-2.54, 0, 2.54):
        wire([(x + dx, y, z + 1.0), (x + dx, y, z - 3.0)], 0.25, metal, square=True)


def buzzer(plus, minus):
    """Zumbador con la pata + en `plus` y la − en `minus` (tres agujeros más allá)."""
    angle = math.degrees(math.atan2(plus[1] - minus[1], plus[0] - minus[0])) + 180
    place(P.buzzer, (*mid(plus, minus)[:2], BBH - 2.5), rotz=angle)


def ldr(a, b, height=0.0):
    """LDR con sus patas en dos agujeros. Si están lejos, las patas se doblan para llegar."""
    angle = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
    if math.dist(a[:2], b[:2]) < 4.0 and not height:
        place(P.ldr, (*mid(a, b)[:2], BBH - 2.5), rotz=angle)
        return
    lift = height or 6.0
    c = mid(a, b)
    place(P.ldr, (c[0], c[1], BBH + lift), rotz=angle)
    r = math.radians(angle)
    metal = P.M()["metal"]
    for side, hole in ((-1, a), (1, b)):
        leg = (c[0] + side * 1.7 * math.cos(r), c[1] + side * 1.7 * math.sin(r), BBH + lift)
        wire([leg, (leg[0], leg[1], BBH + 2.0), (hole[0], hole[1], BBH + 2.0), (hole[0], hole[1], BBH - 2.0)], 0.25, metal)


def dht(col, row, model="dht11"):
    """Módulo DHT11/DHT22 de cara a la cámara: + en col − 1, OUT en col y − en col + 1."""
    x, y, _ = H(col, row)
    place(P.dht11 if model == "dht11" else P.dht22, (x, y + 5.1, BBH + 3.9))


def sonar(col, row):
    """HC-SR04 de cara a la cámara: Vcc en col, Trig en col + 1, Echo en col + 2 y Gnd en col + 3."""
    x, y, _ = H(col, row)
    place(P.ultrasonic, (x + 3.81, y + 5.1, BBH + 3.6))


# ───────────────────────── Piezas sobre la mesa ─────────────────────────


class Relay:
    """Módulo relé girado 180°: los pines miran al Arduino (−X) y la bornera hacia +X."""

    def __init__(self, x, y):
        self.x, self.y = x, y

    def build(self):
        place(P.relay, (self.x, self.y, 0), rotz=180)

    def pin(self, name):
        dy = {"vcc": 2.54, "gnd": 0.0, "in": -2.54}[name]
        return (self.x - 21.6, self.y - dy, 4.0)

    def screw(self, name):
        dy = {"no": 5.08, "com": 0.0, "nc": -5.08}[name]
        return (self.x + 21.2, self.y - dy, 1.6 + 3.1)


class Pack:
    """Portapilas de 4 AA. Los cables salen por el lado +Y (o −Y si `flip`)."""

    def __init__(self, x, y, flip=False):
        self.x, self.y, self.flip = x, y, flip

    def build(self):
        place(P.battery_holder, (self.x, self.y, 0), rotz=180 if self.flip else 0)

    def out(self, sign):
        s = -1 if self.flip else 1
        dx = -6 if sign == "+" else 6
        return (self.x + s * dx, self.y + s * 29, 5)

    def away(self, k=25):
        return (0, -k if self.flip else k, 0)


def battery9v(x, y):
    """Pila de 9 V parada, con su broche puesto. Devuelve dónde salen los cables (+, −)."""
    place(P.battery, (x, y, 0))
    clip = mat("broche", "#1b1d21", 0.5)
    box((x, y, 51.0), (24.0, 13.0, 4.5), clip, bevel=0.8)
    return (x - 4.0, y + 6.5, 51.0), (x + 4.0, y + 6.5, 51.0)


def to_hole(start, da, hole, color, r=0.8):
    """Cable suelto (de una pila, un sensor…) que termina con su punta metida en un agujero o pin."""
    m = P.M()
    x, y, z = hole
    cyl((x, y, z + 1.2), 0.35, 4.0, m["metal"], verts=8)
    lead(start, da, (x, y, z + 3.0), (0, 0, 14), color, r=r)


class Cup:
    """Vaso transparente con agua, de 21 mm de radio y 48 mm de alto."""

    def __init__(self, x, y, water=36.0):
        self.x, self.y, self.water = x, y, water

    def build(self):
        glass = mat("vaso", "#e8f1f4", 0.05, alpha=0.28)
        water = mat("agua", "#5aa9d6", 0.1, alpha=0.5)
        c = (self.x, self.y, 0)
        lathe([(0, 0), (19.0, 0), (21.0, 48.0), (20.2, 48.0), (18.2, 1.2), (0, 1.2)], glass, c=c, steps=48)
        lathe([(0, 1.2), (18.3, 1.2), (18.3 + 1.3 * self.water / 36, self.water), (0, self.water)], water, c=c, steps=48)


def pot_with_soil(x, y):
    """Maceta de barro con tierra: 26 mm de radio, 40 mm de alto. La tierra queda a z = 36."""
    clay = mat("maceta", "#b8643a", 0.75)
    soil = mat("tierra", "#4a3423", 0.95)
    lathe([(0, 0), (20, 0), (26, 40), (24.5, 40), (18.8, 1.5), (0, 1.5)], clay, c=(x, y, 0), steps=48)
    lathe([(0, 1.5), (18.8, 1.5), (24.0, 36), (0, 36)], soil, c=(x, y, 0), steps=48)
    lathe([(26.0, 37.5), (27.5, 37.5), (27.5, 42), (24.6, 42), (24.6, 40)], clay, c=(x, y, 0), steps=48)


def potato(x, y, size=1.0, rot=0.0):
    """Papa: un elipsoide marrón con algunos ojos. `rot` solo cambia un poco su forma."""
    skin = mat("papa", "#b88a52", 0.85)
    eye = mat("papa-ojo", "#7a5530", 0.9)
    k = 1.0 + 0.004 * rot
    sx, sy, sz = 30 * size * k, 21 * size / k, 15 * size
    sphere((x, y, sz), 1.0, skin, scale=(sx, sy, sz))
    for fx, fy in ((-0.5, -0.55), (0.35, -0.65), (0.6, 0.3)):
        # Punto sobre la superficie del elipsoide, un poco hundido.
        fz = math.sqrt(max(0.0, 1 - fx * fx - fy * fy))
        sphere((x + fx * sx, y + fy * sy, sz + fz * sz - 0.3), 1.2, eye, scale=(1.4, 1.0, 0.6))


def label(body, c, size=4.0, color="#3a3f47", rot=(0, 0, 0)):
    text(body, c, size, mat("rotulo", color, 0.6), rot=rot)


# ───────────────────────── Módulos y piezas grandes (solo para las escenas) ─────────────────────────


def pcb_pins(x, y, names, pitch=2.54, along="y", height=8.5):
    """Tira de pines machos verticales en (x, y). Devuelve {nombre: punta donde se enchufa un cable}."""
    m = P.M()
    n = len(names)
    out = {}
    for i, name in enumerate(names):
        off = (i - (n - 1) / 2) * pitch
        px, py = (x, y + off) if along == "y" else (x + off, y)
        box((px, py, 1.6 + 1.27), (2.5, 2.5, 2.54), m["black"], bevel=0.3)
        box((px, py, 1.6 + height / 2), (0.64, 0.64, height), m["gold"])
        out[name] = (px, py, 1.6 + height - 7.0)
    return out


class SoilModule:
    """Módulo comparador (LM393) del sensor de suelo o de lluvia: 30 × 15 mm, sobre la mesa.

    Los 4 pines (VCC, GND, DO, AO) miran a −X; los 2 de la sonda, a +X.
    """

    def __init__(self, x, y):
        self.x, self.y = x, y
        self.pins, self.probe = {}, {}

    def build(self):
        m = P.M()
        x, y = self.x, self.y
        box((x, y, 0.8), (30, 15, 1.6), mat("modulo-pcb", "#1d2330", 0.5), bevel=0.3)
        box((x - 2, y + 3, 1.6 + 2.2), (6.5, 6.5, 4.4), mat("trimpot", "#2f6fd0", 0.45), bevel=0.4)
        cyl((x - 2, y + 3, 1.6 + 4.6), 2.2, 0.8, mat("trimpot-tornillo", "#f0ede4", 0.5), verts=20)
        box((x + 3, y - 3, 1.6 + 0.8), (5.0, 4.0, 1.6), m["black"])  # chip LM393
        for k, color in ((0, "#e24a3b"), (1, "#4fcf6a")):
            box((x + 2 + 3 * k, y + 4.5, 1.6 + 0.4), (1.6, 0.9, 0.8), mat("led-" + color, color, 0.35, emission=0.8))
        self.pins = pcb_pins(x - 12.5, y, ["vcc", "gnd", "do", "ao"])
        self.probe = pcb_pins(x + 12.5, y, ["a", "b"])


def soil_fork(x, y, soil_z=36.0, depth=26.0):
    """Horquilla del sensor de suelo clavada en la tierra. Devuelve las puntas de sus dos pines."""
    place(P.soil_sensor, (x, y, soil_z - depth))
    top = soil_z - depth + 65.5
    return (x - 1.27, y - 5.1, top - 9.0), (x + 1.27, y - 5.1, top - 9.0)


def lcd(x, y, lines=("Hola", "")):
    """Pantalla LCD 16×2 con su módulo I2C, echada sobre la mesa. Pines GND, VCC, SDA, SCL a la izquierda.

    Devuelve {nombre: punta del pin} para enchufar cables que llegan de costado desde −X.
    """
    m = P.M()
    box((x, y, 0.8 + 6.0), (80, 36, 1.6), mat("lcd-pcb", "#1f6b45", 0.55), bevel=0.3)
    box((x + 2, y, 3.0), (42, 19, 6.0), mat("i2c-pcb", "#1c2a3a", 0.55), bevel=0.3)  # módulo I2C, debajo
    box((x, y + 1, 7.6 + 3.5), (71, 24, 7.0), mat("lcd-marco", "#202327", 0.4, 0.4), bevel=0.6)
    box((x, y + 1, 7.6 + 7.02), (64.5, 14.5, 0.1), mat("lcd-pantalla", "#2f7fd6", 0.25, emission=0.35))
    ink = mat("lcd-letras", "#f1f6ff", 0.4, emission=1.0)
    for i, line in enumerate(lines):
        if line:
            text(line, (x - 29.0, y + 4.2 - i * 6.4, 7.6 + 7.1), 4.6, ink, align="LEFT")
    out = {}
    for i, name in enumerate(("gnd", "vcc", "sda", "scl")):
        py = y + 3.81 - i * 2.54
        box((x - 41.5, py, 3.0), (2.54, 2.5, 2.5), m["black"])
        box((x - 44.5, py, 3.0), (6.0, 0.64, 0.64), m["gold"])
        out[name] = (x - 47.0, py, 3.0)
    return out


def rain_plate(x, y):
    """Placa del sensor de lluvia (40 × 55 mm) con sus pistas en peine. Devuelve las puntas de sus pines."""
    box((x, y, 0.8), (40, 55, 1.6), mat("lluvia-pcb", "#1c3f7a", 0.5), bevel=0.4)
    nickel = mat("estanado", "#c9ccd0", 0.32, 1.0)
    for k in range(9):
        yy = y - 22 + k * 5.0
        box((x + (1.5 if k % 2 else -1.5), yy, 1.65), (33, 1.2, 0.08), nickel)
    for side in (-1, 1):
        box((x + side * 17.5, y, 1.65), (1.4, 46, 0.08), nickel)
    return pcb_pins(x, y + 31.0, ["a", "b"], along="x")


def fan(x, y):
    """Ventilador de 40 mm echado. Devuelve dónde salen sus cables (rojo, negro)."""
    black = mat("ventilador", "#1b1d21", 0.5)
    frame = box((x, y, 5), (40, 40, 10), black, bevel=1.0)
    from partlib import cut
    cut(frame, cyl((x, y, 5), 19, 12, black, verts=48))
    cyl((x, y, 5), 7.5, 9, mat("ventilador-centro", "#2a2e35", 0.4), verts=32)
    for k in range(7):
        box((x + 12 * math.cos(k * 0.8976), y + 12 * math.sin(k * 0.8976), 5), (11, 5, 1.0), black, rot=(25, 0, math.degrees(k * 0.8976) + 90))
    return (x + 18, y + 18, 6), (x + 18, y + 15, 6)


def source12(x, y):
    """Fuente de 12 V (adaptador) con su cable pelado. Devuelve las puntas (+, −)."""
    body = mat("fuente", "#1b1d21", 0.45)
    box((x, y, 16), (40, 30, 32), body, bevel=2.0)
    text("12V", (x, y - 15.05, 18), 7, mat("rotulo-blanco", "#ece8de", 0.6), rot=(90, 0, 0))
    text("2A", (x, y - 15.05, 9), 4, mat("rotulo-blanco", "#ece8de", 0.6), rot=(90, 0, 0))
    return (x - 21, y - 4, 10), (x - 21, y + 4, 10)


def bulb_on_base(x, y):
    """Foquito en un portafoco sobre la mesa. Devuelve los dos bornes del portafoco."""
    wood = mat("madera", "#c49a6c", 0.7)
    box((x, y, 3), (26, 20, 6), wood, bevel=1.0)
    cyl((x, y, 9), 6.5, 7, mat("portafoco", "#2a2e35", 0.5), verts=32)
    place(P.bulb, (x, y, 12.5))
    metal = P.M()["metal"]
    pts = []
    for side in (-1, 1):
        cyl((x + side * 9.5, y - 5, 6.6), 1.6, 1.2, metal, verts=16)
        pts.append((x + side * 9.5, y - 5, 7.2))
    return pts


def slide_switch(x, y):
    """Interruptor deslizante con dos cables. Devuelve sus puntas."""
    box((x, y, 3.5), (12, 6, 7), mat("interruptor", "#1b1d21", 0.5), bevel=0.5)
    box((x - 1.5, y, 8), (3, 2.5, 3), mat("interruptor-palanca", "#e9e6dc", 0.5))
    return (x - 6, y, 2), (x + 6, y, 2)


def tray(x, y, w=60.0, d=40.0, h=22.0, water=14.0):
    """Bebedero: bandeja abierta de plástico con agua."""
    plastic = mat("bandeja", "#d9a441", 0.5)
    from partlib import cut
    shell = box((x, y, h / 2), (w, d, h), plastic, bevel=1.2)
    cut(shell, box((x, y, h / 2 + 1.5), (w - 3, d - 3, h), plastic))
    box((x, y, 1.5 + water / 2), (w - 3.2, d - 3.2, water), mat("agua", "#5aa9d6", 0.1, alpha=0.5))


def charger(x, y):
    """Módulo de carga TP4056 (26 × 17 mm). Devuelve sus 6 bornes: in+, in−, b+, b−, out+, out−."""
    box((x, y, 0.8), (26, 17, 1.6), mat("tp4056", "#1d4f91", 0.5), bevel=0.3)
    box((x - 11, y, 2.2), (6, 8, 2.8), P.M()["metal"], bevel=0.3)  # micro USB
    box((x + 1, y, 2.0), (4, 4, 1.0), P.M()["black"])
    tin = mat("estanado", "#c9ccd0", 0.32, 1.0)
    pads = {}
    for name, px, py in (("in+", -8, 7), ("in-", -8, -7), ("b+", 11, 5), ("b-", 11, -5), ("out+", 11, 7.5), ("out-", 11, -7.5)):
        cyl((x + px, y + py, 1.65), 1.1, 0.1, tin, verts=16)
        pads[name] = (x + px, y + py, 1.8)
    return pads


def cell18650(x, y):
    """Portapila con una batería 18650. Devuelve sus puntas (+, −)."""
    body = mat("portapila-18650", "#1b1d21", 0.55)
    from partlib import cut
    shell = box((x, y, 9), (78, 22, 18), body, bevel=1.0)
    cut(shell, box((x, y, 12), (74, 19, 18), body))
    cyl((x, y, 11), 9, 65, mat("bateria-18650", "#2f9e5a", 0.35, 0.3), axis="x", verts=40, bevel=0.6)
    text("18650", (x, y - 1, 20.2), 5, mat("rotulo-blanco", "#ece8de", 0.6))
    return (x + 40, y + 4, 4), (x - 40, y + 4, 4)
