"""Renderiza por capas las escenas del modo "Armar" de las lecciones de Arduino.

Cada escena produce <escena>-base.webp (Arduino + protoboard) y <escena>-<capa>.webp (una pieza o
cable sobre fondo transparente, con el mismo encuadre). Después hay que ejecutar layer_manifest.py.

Uso:  python tools/blender/render_scenes.py public/aprende/armar [escena ...]
"""
import math
import os
import sys

import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import parts as P  # noqa: E402
from partlib import place, reset  # noqa: E402

TOP = 1.6 + 8.5  # altura de las tiras de pines del Arduino
BBH = P.BB["h"]


def pin(name):
    """Posición de un pin del Arduino Uno (ver `female` en parts.arduino)."""
    digital = {"gnd": 3, "13": 4, "9": 8}
    if name in digital:
        return (18.5 + 1.27 + digital[name] * 2.54, 50.9, TOP)
    if name == "2":
        return (44.9 + 1.27 + 5 * 2.54, 50.9, TOP)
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

# Cada capa: (id, función que la construye). El orden es el de dibujo: lo del fondo primero.
SCENES = {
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
    tagged(P.arduino, "base")
    tagged(P.breadboard, "base")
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

    for layer in ["base"] + [layer for layer, _ in SCENES[name]]:
        for o in meshes:
            o.hide_render = o["layer"] != layer
        scene.render.filepath = os.path.join(out_dir, f"{name}-{layer}.webp")
        bpy.ops.render.render(write_still=True)
        print("OK", name, layer, flush=True)


out = sys.argv[1]
os.makedirs(out, exist_ok=True)
for scene_name in sys.argv[2:] or list(SCENES):
    render_scene(scene_name, out)
