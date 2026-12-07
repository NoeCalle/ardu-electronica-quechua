"""Renderiza por capas las escenas del modo "Armar" de las lecciones de Arduino.

Cada escena produce <escena>-base.webp (Arduino + protoboard), <escena>-<capa>.webp (una pieza o
cable sobre fondo transparente, con el mismo encuadre) y <escena>-final.webp (todo armado, con sombras). Después hay que ejecutar layer_manifest.py.

Uso:  python tools/blender/render_scenes.py public/aprende/armar [escena ...]
      FINAL=1 … solo vuelve a hacer la foto final; PREVIEW=1 … la hace rápida para revisar el encuadre.
"""
import math
import os
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import parts as P  # noqa: E402
from partlib import lathe, mat, place, reset, wire  # noqa: E402

TOP = 1.6 + 8.5  # altura de las tiras de pines del Arduino
BBH = P.BB["h"]


def pin(name):
    """Posición de un pin del Arduino Uno (ver `female` en parts.arduino)."""
    digital = {"gnd": 3, "13": 4, "12": 5, "11": 6, "10": 7, "9": 8, "8": 9}
    if name in digital:
        return (18.5 + 1.27 + digital[name] * 2.54, 50.9, TOP)
    if name in "765432":
        return (44.9 + 1.27 + (7 - int(name)) * 2.54, 50.9, TOP)
    power = {"5v": 4, "gnd1": 5, "gnd2": 6}
    if name in power:
        return (27.4 + 1.27 + power[name] * 2.54, 2.5, TOP)
    return (49.8 + 1.27, 2.5, TOP)  # A0


def hole(col, row):
    return (*P.bb_hole(col, row), BBH)


def at(col, row, dz=0.0, dx=0.0, dy=0.0):
    x, y = P.bb_hole(col, row)
    return (x + dx, y + dy, BBH + dz)


RED, BLACK, YELLOW, GREEN = "#c8362b", "#22262c", "#e8b923", "#2f9e5a"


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


# ── Módulo relé (girado 180°: los pines miran al Arduino y la bornera hacia afuera) ──
RELAY = (110.0, 40.0)


def relay_pin(name):
    """Punta de un pin del módulo relé donde se enchufa un cable hembra."""
    y = {"vcc": 2.54, "gnd": 0.0, "in": -2.54}[name]
    return (RELAY[0] - 21.6, RELAY[1] - y, 4.0)


def relay_screw(name):
    """Boca de un borne del relé (NO, COM o NC): el cable entra desde +X."""
    y = {"no": 5.08, "com": 0.0, "nc": -5.08}[name]
    return (RELAY[0] + 21.2, RELAY[1] - y, 1.6 + 3.1)


PACK = (178.0, 2.0)  # portapilas de 4 AA
PUMP = (178.0, 78.0)  # bomba dentro de su vaso de agua


def cup():
    """Vaso transparente con agua, para que la bomba quede sumergida."""
    glass = mat("vaso", "#e8f1f4", 0.05, alpha=0.28)
    water = mat("agua", "#5aa9d6", 0.1, alpha=0.5)
    lathe([(0, 0), (19.0, 0), (21.0, 48.0), (20.2, 48.0), (18.2, 1.2), (0, 1.2)], glass, c=(*PUMP, 0), steps=48)
    lathe([(0, 1.2), (18.3, 1.2), (19.6, 36.0), (0, 36.0)], water, c=(*PUMP, 0), steps=48)


def pump_scene():
    cup()
    place(P.pump, (*PUMP, 1.3))
    px, py = PUMP
    # Rojo de la bomba al borne NO; negro de la bomba al − del portapilas.
    rim = ((px - 16, py - 11, 56), (-12, -8, 0))  # los cables salen del agua por encima del borde
    lead((px - 5, py + 6, 36), (0, 0, 14), relay_screw("no"), (40, 0, 0), RED, via=rim)
    rim = ((px - 12, py - 16, 56), (-6, -12, 0))
    lead((px - 1, py + 8, 36), (0, 0, 14), (PACK[0] + 6, PACK[1] + 29, 5), (0, 30, 0), BLACK, via=rim)


def pack_scene():
    place(P.battery_holder, (*PACK, 0))
    lead((PACK[0] - 6, PACK[1] + 29, 5), (0, 25, 0), relay_screw("com"), (30, 0, 0), RED)

# Cada capa: (id, función que la construye). El orden es el de dibujo: lo del fondo primero.
# BASES dice qué va en la imagen base de cada escena (por defecto, Arduino y protoboard).
BASES = {
    "rele": [P.arduino],
}

SCENES = {
    "rele": [
        ("cable-gnd", lambda: P.jumper(pin("gnd"), relay_pin("gnd"), BLACK, lift=8)),
        ("cable-7", lambda: P.jumper(pin("7"), relay_pin("in"), YELLOW, lift=6)),
        ("cable-5v", lambda: P.jumper(pin("5v"), relay_pin("vcc"), RED, lift=16)),
        ("rele", lambda: place(P.relay, (*RELAY, 0), rotz=180)),
        ("portapilas", pack_scene),
        ("bomba", pump_scene),
    ],
    "parpadeo": [
        ("cable-gnd", lambda: P.jumper(pin("gnd"), hole(8, 9), BLACK)),
        ("cable-13", lambda: P.jumper(pin("13"), hole(14, 9), RED, lift=18)),
        ("resistencia", lambda: place(P.resistor, at(11.5, 7, dz=-4.5))),
        ("led", lambda: place(P.led, at(8.5, 6, dz=8))),
    ],
    "boton": [
        ("cable-2", lambda: P.jumper(pin("2"), hole(12, 9), YELLOW)),
        ("pulsador", lambda: place(P.push_button, at(11, 4, dy=3.81), rotz=90)),
        ("resistencia", lambda: place(P.resistor, at(14.5, 6, dz=-4.5))),
        ("cable-5v", lambda: P.jumper(pin("5v"), hole(10, 0), RED)),
        ("cable-gnd", lambda: P.jumper(pin("gnd"), hole(17, 9), BLACK, lift=10)),
    ],
    "sensor": [
        ("cable-9", lambda: P.jumper(pin("9"), hole(24, 9), GREEN, lift=18)),
        ("cable-gnd-led", lambda: P.jumper(pin("gnd"), hole(18, 9), BLACK)),
        ("resistencia", lambda: place(P.resistor, at(21.5, 7, dz=-4.5))),
        ("led", lambda: place(P.led, at(18.5, 6, dz=8))),
        ("potenciometro", lambda: place(P.potentiometer, at(6, 2, dz=14))),
        ("cable-5v", lambda: P.jumper(pin("5v"), hole(4, 0), RED)),
        ("cable-a0", lambda: P.jumper(pin("a0"), hole(6, 0), YELLOW, lift=9)),
        ("cable-gnd", lambda: P.jumper(pin("gnd1"), hole(8, 0), BLACK, lift=20)),
    ],
}


def tagged(build, tag):
    before = set(bpy.data.objects)
    build()
    for o in set(bpy.data.objects) - before:
        o["layer"] = tag


def render_scene(name, out_dir):
    reset()
    for build in BASES.get(name, [P.arduino, P.breadboard]):
        tagged(build, "base")
    for layer, build in SCENES[name]:
        tagged(build, layer)

    scene = bpy.context.scene
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    for o in meshes:
        for poly in o.data.polygons:
            poly.use_smooth = True
        o.data.set_sharp_from_angle(angle=math.radians(35))

    cam_data = bpy.data.cameras.new("cam")
    cam_data.type = "ORTHO"
    cam_data.clip_start, cam_data.clip_end = 0.001, 10
    cam = bpy.data.objects.new("cam", cam_data)
    scene.collection.objects.link(cam)
    direction = Vector((0.0, -0.72, 1.0)).normalized()
    cam.location = direction
    cam.rotation_euler = (-direction).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    world = bpy.data.worlds.new("mundo")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
    scene.world = world
    sun_data = bpy.data.lights.new("sol", "SUN")
    sun_data.energy, sun_data.angle = 3.0, math.radians(12)
    sun = bpy.data.objects.new("sol", sun_data)
    sun.rotation_euler = (math.radians(42), 0, math.radians(-30))
    scene.collection.objects.link(sun)

    scene.render.engine = "CYCLES"
    scene.cycles.samples = 40
    scene.cycles.use_denoising = True
    scene.render.film_transparent = True
    scene.render.resolution_x, scene.render.resolution_y = 1500, 1000
    scene.render.image_settings.file_format = "WEBP"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.image_settings.quality = 86
    scene.view_settings.view_transform = "Standard"

    # Encuadre: proyecta las esquinas de todo sobre los ejes de la cámara y ajusta escala y proporción.
    bpy.context.view_layer.update()
    to_cam = cam.matrix_world.to_3x3().transposed()
    points = [to_cam @ (o.matrix_world @ Vector(corner)) for o in meshes for corner in o.bound_box]
    xs, ys, zs = ([p[i] for p in points] for i in range(3))
    width, height = (max(xs) - min(xs)) * 1.05, (max(ys) - min(ys)) * 1.08
    cam.location = cam.matrix_world.to_3x3() @ Vector(((max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2, max(zs) + 1))
    cam_data.ortho_scale = width
    scene.render.resolution_y = round(1500 * height / width)

    # FINAL=1: solo la foto final. PREVIEW=1: solo la foto final, rápida, para revisar el encuadre.
    preview = os.environ.get("PREVIEW") == "1"
    if preview:
        scene.cycles.samples = 12
    for layer in [] if preview or os.environ.get("FINAL") == "1" else ["base"] + [layer for layer, _ in SCENES[name]]:
        for o in meshes:
            o.hide_render = o["layer"] != layer
        scene.render.filepath = os.path.join(out_dir, f"{name}-{layer}.webp")
        bpy.ops.render.render(write_still=True)
        print("OK", name, layer, flush=True)

    # Foto final: todo junto, con sus sombras, para mostrar cómo queda armado.
    for o in meshes:
        o.hide_render = False
    scene.render.filepath = os.path.join(out_dir, f"{name}-final.webp")
    bpy.ops.render.render(write_still=True)
    print("OK", name, "final", flush=True)


out = sys.argv[1]
os.makedirs(out, exist_ok=True)
for scene_name in sys.argv[2:] or list(SCENES):
    render_scene(scene_name, out)
