"""Renderiza la placa madre en las cuatro vistas isométricas que usa el visor.

Uso:  python tools/blender/render_board.py board.json public/aprende/board [ancho_px] [vistas]

La cámara reproduce exactamente la proyección de iso-board.tsx, así que los puntos,
etiquetas y el flujo de energía del visor caen en su sitio sobre la imagen.
"""
import json
import math
import random
import sys

import bpy
from mathutils import Vector

src, out = sys.argv[1], sys.argv[2]
width_px = int(sys.argv[3]) if len(sys.argv) > 3 else 2000
views = [int(v) for v in sys.argv[4].split(",")] if len(sys.argv) > 4 else [0, 1, 2, 3]

data = json.load(open(src))
W, D, T = data["BOARD"]["width"], data["BOARD"]["depth"], data["BOARD"]["thickness"]
S = 0.01  # mm -> unidades de Blender

# Deben coincidir con las constantes de iso-board.tsx.
PAD, MAX_HEIGHT = 10, 46
COS, SIN = math.cos(math.radians(30)), 0.5
ISO_SCALE = COS * math.sqrt(2)  # la proyección del visor es isométrica real ampliada por este factor

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
no_ink = bpy.data.collections.new("no-ink")  # detalles finos sin contorno de tinta
scene.collection.children.link(no_ink)


def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


mats = {}


def mat(hexcolor, rough=0.75, metallic=0.0):
    key = (hexcolor, rough, metallic)
    if key not in mats:
        m = bpy.data.materials.new(hexcolor)
        m.use_nodes = True
        bsdf = m.node_tree.nodes["Principled BSDF"]
        n = int(hexcolor[1:], 16)
        bsdf.inputs["Base Color"].default_value = (lin(n >> 16), lin((n >> 8) & 255), lin(n & 255), 1)
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Metallic"].default_value = metallic
        mats[key] = m
    return mats[key]


CURRENT = None  # id de la pieza que se está construyendo (para renderizarla por separado)


def fine(o):
    for c in o.users_collection:
        c.objects.unlink(o)
    no_ink.objects.link(o)
    return o


def box(x, y, w, d, z0, h, color, bevel=0.6, rough=0.75, ink=True):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    if CURRENT:
        o["part"] = CURRENT
    o.scale = (w * S, d * S, h * S)
    o.location = ((x + w / 2) * S, -(y + d / 2) * S, (z0 + h / 2) * S)
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width = min(bevel, min(w, d, h) * 0.3) * S
        b.segments = 2
    o.data.materials.append(mat(color, rough))
    return o if ink else fine(o)


def cyl(x, y, r, z0, h, color, rough=0.5, axis="z", ink=True):
    bpy.ops.mesh.primitive_cylinder_add(radius=r * S, depth=h * S, vertices=32)
    o = bpy.context.object
    if CURRENT:
        o["part"] = CURRENT
    if axis == "x":
        o.rotation_euler = (0, math.radians(90), 0)
        o.location = ((x + h / 2) * S, -y * S, z0 * S)
    else:
        o.location = (x * S, -y * S, (z0 + h / 2) * S)
    bpy.ops.object.shade_smooth()
    o.data.materials.append(mat(color, rough))
    return o if ink else fine(o)


METAL, DARK, SLOT, CREAM, HOLE = "#c9ccd2", "#2b3445", "#2b3445", "#efe7d6", "#8f8672"
HEATSINK, HEATSINK_DARK = "#5c6880", "#465066"

# ---------- Placa ----------
box(0, 0, W, D, 0, T, "#34507c", bevel=1.2, rough=0.6)
for hole in data["screwHoles"]:
    cyl(hole["x"], hole["y"], 4.2, T, 0.5, "#d8c69c", 0.35)
    cyl(hole["x"], hole["y"], 1.8, T, 0.7, "#26395a")

for tr in data["traces"]:
    pts = tr["points"]
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        box(min(x0, x1) - 0.9, min(y0, y1) - 0.9, abs(x1 - x0) + 1.8, abs(y1 - y0) + 1.8, T, 0.3, "#5b7db0", bevel=0, ink=False)

# Buses de datos decorativos: CPU-RAM y chipset-PCIe.
for i in range(14):
    box(181, 58 + i * 3.2, 30, 0.9, T, 0.2, "#4a6da3", bevel=0, ink=False)
for i in range(8):
    box(150 + i * 3, 168, 0.9, 20 + i * 3, T, 0.2, "#4a6da3", bevel=0, ink=False)

# Serigrafía
bpy.ops.object.text_add()
text = bpy.context.object
text.data.body = "QUIPU LABS   QL-ATX01"
text.data.size = 5.2 * S
text.location = (44 * S, -253 * S, (T + 0.06) * S)
text.data.materials.append(mat("#e9e2cf", 0.9))
fine(text)

footprints = []


def generic(b):
    z0 = T + b.get("z", 0)
    box(b["x"], b["y"], b["w"], b["d"], z0, b["h"], b["color"])
    for dt in b.get("details", []):
        box(dt["x"], dt["y"], dt["w"], dt["d"], z0 + b["h"], 0.7, dt["color"], bevel=0.2, ink=False)


def fins(b):
    x, y, w, d, h = b["x"], b["y"], b["w"], b["d"], b["h"]
    box(x, y, w, d, T, 5, HEATSINK_DARK)
    along_y = d > w
    count = int((d if along_y else w) // 7)
    step = ((d if along_y else w) - 3) / (count - 1)
    for i in range(count):
        if along_y:
            box(x, y + i * step, w, 3, T + 5, h - 5, HEATSINK, bevel=0.4)
        else:
            box(x + i * step, y, 3, d, T + 5, h - 5, HEATSINK, bevel=0.4)


def slot(b, latch=True, key=None):
    x, y, w, d, h = b["x"], b["y"], b["w"], b["d"], b["h"]
    box(x, y, w, d, T, h, SLOT)
    along_y = d > w
    if along_y:
        box(x + w * 0.3, y + 3, w * 0.4, d - 6, T + h, 0.4, "#10151e", bevel=0, ink=False)
        if latch:
            for ly in (y - 3, y + d - 2):
                box(x - 0.5, ly, w + 1, 5, T, h + 4, CREAM, bevel=0.5)
    else:
        box(x + 3, y + d * 0.3, w - 6, d * 0.4, T + h, 0.4, "#10151e", bevel=0, ink=False)
        if latch:
            box(x + w - 4, y - 1, 7, d + 2, T, h + 2, "#2a9d8f", bevel=0.5)


def pin_grid(b, cols, rows, color=CREAM):
    x, y, w, d, h = b["x"], b["y"], b["w"], b["d"], b["h"]
    box(x, y, w, d, T, h, color)
    along_y = d > w
    nx, ny = (cols, rows) if along_y else (rows, cols)
    cw, cd = w / nx, d / ny
    for i in range(nx):
        for j in range(ny):
            box(x + i * cw + cw * 0.22, y + j * cd + cd * 0.22, cw * 0.56, cd * 0.56, T + h, 0.5, HOLE, bevel=0, ink=False)
    box(x + (w if along_y else w * 0.35), y + d * 0.4, 2 if along_y else w * 0.3, d * 0.2 if along_y else 2, T + h * 0.4, h * 0.5, color, bevel=0.3)


for part in data["parts"]:
    CURRENT = part["id"]
    pid, boxes = part["id"], part["boxes"]
    for b in boxes:
        footprints.append((b["x"] - 2, b["y"] - 2, b["x"] + b["w"] + 2, b["y"] + b["d"] + 2))

    if pid == "vrm":
        for b in boxes:
            fins(b)
    elif pid == "ram":
        for b in boxes:
            if b["h"] < 10:
                slot(b)
                continue
            x, y, d, h, z0 = b["x"], b["y"], b["d"], b["h"], T + b["z"]
            cx = x + b["w"] / 2
            box(cx - 0.8, y, 1.6, d, z0, h, "#2f7a55", bevel=0.2)
            for i in range(8):
                box(cx + 0.8, y + 5 + i * (d - 10) / 8, 1.0, (d - 10) / 8 - 3, z0 + 8, 13, "#1a212c", bevel=0.2)
            box(cx - 1.4, y + d * 0.3, 0.6, d * 0.4, z0 + 12, 12, "#efe7d6", bevel=0, ink=False)
    elif pid == "atx":
        pin_grid(boxes[0], 2, 12)
    elif pid == "eps":
        pin_grid(boxes[0], 2, 4)
    elif pid == "pcie":
        for i, b in enumerate(boxes):
            slot(b, latch=i != 1)
    elif pid == "cmos":
        b = boxes[0]
        cx, cy = b["x"] + b["w"] / 2, b["y"] + b["d"] / 2
        cyl(cx, cy, 11.6, T, 2.6, DARK)
        cyl(cx, cy, 10, T + 1, 3.2, METAL, 0.3)
        box(cx - 3, cy + 8, 6, 5, T, 4.6, METAL, bevel=0.3, rough=0.3)
    elif pid == "chipset":
        b = boxes[0]
        x, y, w, d, h = b["x"], b["y"], b["w"], b["d"], b["h"]
        box(x, y, w, d, T, h - 3, HEATSINK_DARK)
        for i in range(6):
            box(x + 2, y + 2 + i * (d - 6) / 5, w - 4, 2.4, T + h - 3, 3, HEATSINK, bevel=0.3)
        box(x + w / 2 - 8, y + d / 2 - 8, 16, 16, T + h - 3, 3.4, "#2a9d8f", bevel=0.5)
    elif pid == "cpu":
        generic(boxes[0])
        s = boxes[0]
        for bx, by, bw, bd in (
            (s["x"] + 3, s["y"] + 3, s["w"] - 6, 4),
            (s["x"] + 3, s["y"] + s["d"] - 7, s["w"] - 6, 4),
            (s["x"] + 3, s["y"] + 3, 4, s["d"] - 6),
            (s["x"] + s["w"] - 7, s["y"] + 3, 4, s["d"] - 6),
        ):
            box(bx, by, bw, bd, T + s["h"], 1.6, "#aeb3bb", bevel=0.3, rough=0.35)
        box(s["x"] + s["w"] - 1, s["y"] + 10, 2.4, s["d"] - 14, T + 1, 2.4, "#aeb3bb", bevel=0.4, rough=0.35)
        ihs = boxes[1]
        box(ihs["x"], ihs["y"], ihs["w"], ihs["d"], T + ihs["z"], ihs["h"], "#d7dae0", bevel=1.4, rough=0.3)
        box(ihs["x"] + 5, ihs["y"] + 5, ihs["w"] - 10, ihs["d"] - 10, T + ihs["z"] + ihs["h"], 0.8, "#e3e6ea", bevel=0.4, rough=0.3)
    elif pid == "io":
        b = boxes[0]
        x, w = b["x"], b["w"]
        ports = [(14, 22, 28, 2), (40, 18, 14, 1), (62, 30, 28, 3), (96, 28, 24, 0)]
        for py, pd, ph, openings in ports:
            box(x, py, w, pd, T, ph, "#c3c7ce", bevel=0.8, rough=0.35)
            for k in range(openings):
                box(x - 0.4, py + 3, 1, pd - 6, T + 4 + k * (ph - 6) / max(openings, 1), (ph - 6) / max(openings, 1) - 2.5, "#1a212c", bevel=0, ink=False)
        for k, color in enumerate(("#6fbf73", "#e58fb1", "#6fa8dc")):
            cyl(x - 1.2, 102 + k * 8, 2.6, T + 12, 2, color, axis="x")
    else:
        for b in boxes:
            generic(b)

CURRENT = None

for b in data["decorations"]:
    footprints.append((b["x"] - 2, b["y"] - 2, b["x"] + b["w"] + 2, b["y"] + b["d"] + 2))
    if b["w"] == b["d"] and b["w"] <= 6:  # condensadores
        cx, cy, r = b["x"] + b["w"] / 2, b["y"] + b["d"] / 2, b["w"] / 2
        cyl(cx, cy, r, T, b["h"], DARK)
        cyl(cx, cy, r - 0.5, T + b["h"], 0.3, METAL, 0.3, ink=False)
    else:
        generic(b)

# Componentes de montaje superficial repartidos por las zonas libres.
random.seed(7)
placed = 0
while placed < 150:
    x, y = random.uniform(8, W - 12), random.uniform(8, D - 14)
    horizontal = random.random() < 0.5
    w, d = (2.4, 1.3) if horizontal else (1.3, 2.4)
    if any(x + w > fx0 and x < fx1 and y + d > fy0 and y < fy1 for fx0, fy0, fx1, fy1 in footprints):
        continue
    if any(abs(x - hole["x"]) < 8 and abs(y - hole["y"]) < 8 for hole in data["screwHoles"]):
        continue
    box(x, y, w, d, T, 0.9, random.choice(["#cdbf9f", "#1a212c", "#1a212c", "#8a6a4a"]), bevel=0, ink=False)
    placed += 1

# ---------- Escena ----------
root = bpy.data.objects.new("root", None)
scene.collection.objects.link(root)
for o in list(scene.objects):
    if o is not root:
        o.parent = root

bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -0.02))
bpy.context.object.is_shadow_catcher = True

cam_data = bpy.data.cameras.new("cam")
cam_data.type = "ORTHO"
cam = bpy.data.objects.new("cam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam

sun = bpy.data.lights.new("sun", "SUN")
sun.energy = 3.2
sun.angle = math.radians(6)
so = bpy.data.objects.new("sun", sun)
so.rotation_euler = (math.radians(34), math.radians(-10), math.radians(-70))
scene.collection.objects.link(so)

world = bpy.data.worlds.new("w")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (1, 0.97, 0.92, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.8
scene.world = world

scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 48
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.view_settings.view_transform = "Standard"
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.color_mode = "RGBA"
scene.render.image_settings.quality = 88

scene.render.use_freestyle = True
scene.render.line_thickness = 1.1 * width_px / 800
vl = bpy.context.view_layer
vl.freestyle_settings.crease_angle = math.radians(140)
ls = vl.freestyle_settings.linesets.new("ink")
ls.select_crease = True
ls.select_border = True
ls.select_silhouette = True
ls.select_by_collection = True
ls.collection = no_ink
ls.collection_negation = "EXCLUSIVE"
ls.linestyle.color = (lin(31), lin(43), lin(61))

span = W + D
frame_w = span * COS + PAD * 2
frame_h = span * SIN + T + MAX_HEIGHT + PAD * 2
scene.render.resolution_x = width_px
scene.render.resolution_y = round(width_px * frame_h / frame_w)
cam_data.ortho_scale = frame_w / ISO_SCALE * S

# Giro k del visor: (x, y) -> rotate(x, y, k) de iso-board.tsx, expresado en coordenadas de Blender.
ROOT = {
    0: (0, (0, 0)),
    1: (-90, (D, 0)),
    2: (180, (W, -D)),
    3: (90, (0, -W)),
}

def aim(k):
    angle, (tx, ty) = ROOT[k]
    root.rotation_euler = (0, 0, math.radians(angle))
    root.location = (tx * S, ty * S, 0)

    depth = W if k % 2 else D
    cx = -depth * COS - PAD + frame_w / 2
    cy = -MAX_HEIGHT - PAD + frame_h / 2
    target = Vector(((cy + cx / (2 * COS)) * S, -(cy - cx / (2 * COS)) * S, 0))
    cam.location = target + Vector((1, -1, 1)).normalized() * 12
    cam.rotation_euler = (target - cam.location).to_track_quat("-Z", "Y").to_euler()


def render(path):
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)


if len(sys.argv) > 5 and sys.argv[5] == "layers":
    # Capas para el modo "Armar": la placa vacía y cada pieza sola, todas con el mismo encuadre (vista 0).
    aim(0)
    tagged = [o for o in bpy.data.objects if o.get("part")]
    rest = [o for o in bpy.data.objects if o.type in {"MESH", "FONT"} and not o.get("part")]
    for o in tagged:
        o.hide_render = True
    render(f"{out}-bare.webp")
    for o in rest:
        o.hide_render = True
    for part in data["parts"]:
        for o in tagged:
            o.hide_render = o["part"] != part["id"]
        render(f"{out}-part-{part['id']}.webp")
else:
    for k in views:
        aim(k)
        render(f"{out}-{k}.webp")
