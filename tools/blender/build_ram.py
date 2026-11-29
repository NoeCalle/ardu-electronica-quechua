"""Modela un módulo de memoria DDR4 a escala real (133,35 × 31,25 × 1,2 mm) y lo exporta a glTF.

Uso:  python tools/blender/build_ram.py public/aprende/models/ram.glb
"""
import math
import sys

import bpy

out = sys.argv[1]
S = 0.001  # mm -> metros (glTF usa metros)
L, H, TH = 133.35, 31.25, 1.2
NOTCH_X = 5.2  # la muesca no está centrada: impide insertar el módulo al revés

bpy.ops.wm.read_factory_settings(use_empty=True)


def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


mats = {}


def mat(name, hexcolor, rough=0.6, metallic=0.0):
    if name not in mats:
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        bsdf = m.node_tree.nodes["Principled BSDF"]
        n = int(hexcolor[1:], 16)
        bsdf.inputs["Base Color"].default_value = (lin(n >> 16), lin((n >> 8) & 255), lin(n & 255), 1)
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Metallic"].default_value = metallic
        mats[name] = m
    return mats[name]


PCB = mat("pcb", "#1f6b45", 0.55)
GOLD = mat("oro", "#d9ad45", 0.28, 1.0)
CHIP = mat("chip", "#15181d", 0.45)
MARK = mat("marca", "#8d939c", 0.6)
SMD = mat("smd", "#b79d72", 0.5)
SOLDER = mat("soldadura", "#c9ccd2", 0.3, 1.0)
LABEL = mat("etiqueta", "#f1ede2", 0.85)
PRINT = mat("impresion", "#1a1d22", 0.8)


def box(cx, cy, cz, sx, sy, sz, material, bevel=0.0):
    """Caja centrada en (cx, cy, cz) mm. X = largo, Y = grosor, Z = alto."""
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    o.scale = (sx * S, sy * S, sz * S)
    o.location = (cx * S, cy * S, cz * S)
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width = bevel * S
        b.segments = 2
    o.data.materials.append(material)
    return o


def cut(target, cutter):
    mod = target.modifiers.new("cut", "BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.object = cutter
    bpy.context.view_layer.objects.active = target
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(cutter)


# Placa: Z va de 0 (borde de contactos) a H.
pcb = box(0, 0, H / 2, L, TH, H, PCB)
cut(pcb, box(NOTCH_X, 0, 1.5, 2.4, 4, 5, PCB))  # muesca de posición
for side in (-1, 1):  # muescas laterales donde encajan los seguros de la ranura
    bpy.ops.mesh.primitive_cylinder_add(radius=1.6 * S, depth=4 * S, vertices=24, rotation=(math.radians(90), 0, 0))
    cyl = bpy.context.object
    cyl.location = (side * L / 2 * S, 0, 16.5 * S)
    cut(pcb, cyl)
    cut(pcb, box(side * L / 2, 0, 9.5, 1.6, 4, 3, PCB))

# Contactos dorados: 144 por cara, 288 en total.
PITCH, PIN_W = 0.85, 0.6
first = -(143 * PITCH) / 2
for face in (-1, 1):
    for i in range(144):
        x = first + i * PITCH
        if abs(x - NOTCH_X) < 1.8:
            continue
        box(x, face * (TH / 2 + 0.02), 2.0, PIN_W, 0.06, 3.2, GOLD)

# Chips de memoria en la cara frontal: cuatro a cada lado del centro.
front = -(TH / 2)
chip_xs = [side * (11 + i * 14.2) for side in (-1, 1) for i in range(4)]
for x in chip_xs:
    box(x, front - 0.5, 17.5, 10.5, 1.0, 12.5, CHIP, bevel=0.15)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.55 * S, depth=0.1 * S, vertices=16, rotation=(math.radians(90), 0, 0))
    dot = bpy.context.object
    dot.location = ((x - 3.9) * S, (front - 1.02) * S, 12.6 * S)
    dot.data.materials.append(MARK)
    for row in range(3):  # marcas impresas
        box(x + 0.6, front - 1.02, 20.5 - row * 1.5, 6.5 - row * 1.4, 0.04, 0.5, MARK)
    for dx in (-3.2, 0, 3.2):  # condensadores de desacople bajo cada chip
        box(x + dx, front - 0.3, 7.6, 1.6, 0.6, 0.8, SMD)
        for end in (-0.65, 0.65):
            box(x + dx + end, front - 0.31, 7.6, 0.3, 0.62, 0.82, SOLDER)

# Chip SPD (guarda la ficha técnica del módulo) y resistencias junto a los contactos.
box(0, front - 0.4, 24, 3.2, 0.8, 4.2, CHIP, bevel=0.1)
for i in range(18):
    x = -58 + i * 6.8
    if abs(x - NOTCH_X) > 3:
        box(x, front - 0.2, 5.2, 2.4, 0.4, 0.7, PRINT)

# Cara posterior: etiqueta con texto y código de barras.
back = TH / 2
box(-20, back + 0.05, 17.5, 62, 0.1, 15, LABEL)
for i in range(34):
    box(-47 + i * 1.05, back + 0.11, 13.2, 0.3 + 0.35 * ((i * 7) % 3 == 0), 0.03, 4.2, PRINT)
bpy.ops.object.text_add(rotation=(math.radians(90), 0, math.radians(180)))
text = bpy.context.object
text.data.body = "8 GB  DDR4-3200"
text.data.size = 4.6 * S
text.data.extrude = 0.02 * S
text.location = (9 * S, (back + 0.11) * S, 18.8 * S)
text.data.materials.append(PRINT)
bpy.context.view_layer.objects.active = text
bpy.ops.object.convert(target="MESH")
for x in chip_xs[4:]:  # condensadores también por detrás
    for dz in (9, 14, 19, 24):
        box(x + 4, back + 0.3, dz, 0.8, 0.6, 1.6, SMD)

# Une todo en una sola malla, centrada en el origen.
bpy.ops.object.select_all(action="SELECT")
for o in bpy.context.selected_objects:
    bpy.context.view_layer.objects.active = o
    for m in list(o.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)
bpy.context.view_layer.objects.active = pcb
bpy.ops.object.join()
pcb.name = "modulo-ram"
pcb.location.z -= H / 2 * S
bpy.ops.object.transform_apply(location=True)
bpy.ops.export_scene.gltf(filepath=out, export_format="GLB", export_apply=True, use_selection=True)
