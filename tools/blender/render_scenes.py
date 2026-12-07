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
from partlib import reset  # noqa: E402

from armar_escenas import BASES, SCENES  # noqa: E402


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
    cam_data.sensor_fit = "HORIZONTAL"  # ortho_scale es siempre el ancho, aunque la escena sea alta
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
