"""Utilidades comunes para modelar piezas con Blender sin interfaz.

Todas las medidas se dan en milímetros. Ejes: X = ancho, Y = fondo (−Y mira a la cámara), Z = alto.
Cada pieza se construye llamando a estas funciones y termina con `finish()`, que une todo,
exporta el `.glb` para el visor web y renderiza una miniatura.
"""
import math
import os

import bpy
from mathutils import Matrix, Vector

S = 0.001  # mm -> metros (glTF usa metros)
_mats = {}


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear()


def _lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def mat(name, hexcolor, rough=0.6, metallic=0.0, alpha=1.0, emission=0.0):
    key = (name, hexcolor, rough, metallic, alpha, emission)
    if key not in _mats:
        m = bpy.data.materials.new(name)
        m.use_nodes = True
        bsdf = m.node_tree.nodes["Principled BSDF"]
        n = int(hexcolor[1:], 16)
        color = (_lin(n >> 16), _lin((n >> 8) & 255), _lin(n & 255), 1)
        bsdf.inputs["Base Color"].default_value = color
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Metallic"].default_value = metallic
        if alpha < 1:
            bsdf.inputs["Alpha"].default_value = alpha
            m.blend_method = "BLEND"
        if emission:
            bsdf.inputs["Emission Color"].default_value = color
            bsdf.inputs["Emission Strength"].default_value = emission
        _mats[key] = m
    return _mats[key]


# Materiales que se repiten en casi todas las piezas.
def M():
    return {
        "metal": mat("metal", "#c5c9cf", 0.3, 1.0),
        "steel": mat("acero", "#9aa0a8", 0.38, 1.0),
        "gold": mat("oro", "#d9ad45", 0.28, 1.0),
        "brass": mat("laton", "#b8944a", 0.35, 1.0),
        "black": mat("plastico-negro", "#17191d", 0.5),
        "dark": mat("gris-oscuro", "#2a2e35", 0.55),
        "white": mat("blanco", "#ece8de", 0.7),
        "mark": mat("marca", "#aeb4bd", 0.6),
        "pcb": mat("pcb", "#1f6b45", 0.55),
        "pcb_dark": mat("pcb-oscuro", "#1c2a3a", 0.55),
        "smd": mat("smd", "#b79d72", 0.5),
    }


def _new(material, bevel=0.0, segments=2):
    o = bpy.context.object
    if bevel:
        b = o.modifiers.new("b", "BEVEL")
        b.width = bevel * S
        b.segments = segments
        b.limit_method = "ANGLE"
    if material is not None:
        o.data.materials.append(material)
    return o


def box(c, size, material, bevel=0.0, rot=None):
    """Caja centrada en c = (x, y, z) con tamaño size = (sx, sy, sz). rot en grados."""
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    o.scale = (size[0] * S, size[1] * S, size[2] * S)
    bpy.ops.object.transform_apply(scale=True)
    if rot:
        o.rotation_euler = [math.radians(a) for a in rot]
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    return _new(material, bevel)


_AXIS = {"z": (0, 0, 0), "x": (0, 90, 0), "y": (90, 0, 0)}


def cyl(c, r, h, material, axis="z", verts=32, r2=None, bevel=0.0):
    """Cilindro (o cono truncado si se da r2) centrado en c, con eje x, y o z."""
    rot = [math.radians(a) for a in _AXIS[axis]]
    if r2 is None:
        bpy.ops.mesh.primitive_cylinder_add(radius=r * S, depth=h * S, vertices=verts, rotation=rot)
    else:
        bpy.ops.mesh.primitive_cone_add(radius1=r * S, radius2=r2 * S, depth=h * S, vertices=verts, rotation=rot)
    o = bpy.context.object
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    return _new(material, bevel)


def sphere(c, r, material, scale=(1, 1, 1), segments=32):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r * S, segments=segments, ring_count=segments // 2)
    o = bpy.context.object
    o.scale = scale
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    bpy.ops.object.transform_apply(scale=True)
    return _new(material)


def plane(c, size, material, normal="z"):
    """Rectángulo plano de size = (ancho, alto), mirando hacia +z, -z, +y o -y."""
    bpy.ops.mesh.primitive_plane_add(size=1)
    o = bpy.context.object
    o.scale = (size[0] * S, size[1] * S, 1)
    bpy.ops.object.transform_apply(scale=True)
    o.rotation_euler = {"z": (0, 0, 0), "-z": (math.pi, 0, 0), "-y": (math.pi / 2, 0, 0), "y": (-math.pi / 2, 0, 0)}[normal]
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    return _new(material)



def lathe(profile, material, c=(0, 0, 0), axis="z", steps=48, bevel=0.0):
    """Sólido de revolución: `profile` es una lista de (radio, altura) de abajo hacia arriba.

    Sirve para todo lo torneado: cúpulas de LED, ampollas de foco, roscas, ejes, perillas.
    Un radio 0 al principio o al final cierra la punta. `c` es el punto donde queda altura = 0.
    """
    verts, faces = [], []
    n = len(profile)
    for r, h in profile:
        for k in range(steps):
            a = 2 * math.pi * k / steps
            verts.append((r * S * math.cos(a), r * S * math.sin(a), h * S))
    for i in range(n - 1):
        for k in range(steps):
            a, b = i * steps + k, i * steps + (k + 1) % steps
            faces.append((a, b, b + steps, a + steps))
    if profile[0][0] > 0:
        faces.append(tuple(reversed(range(steps))))
    if profile[-1][0] > 0:
        faces.append(tuple(range((n - 1) * steps, n * steps)))
    mesh = bpy.data.meshes.new("torneado")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    o = bpy.data.objects.new("torneado", mesh)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=1e-7)
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    o.rotation_euler = [math.radians(a) for a in _AXIS[axis]]
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    return _new(material, bevel)


def prism(outline, height, material, c=(0, 0, 0), bevel=0.0, axis="z"):
    """Extruye un contorno 2D (lista de (x, y) en orden) hasta `height`. La base queda en `c`.

    Sirve para siluetas que no son rectángulos: la placa del Arduino, el cuerpo en D de un
    transistor, tuercas hexagonales, terminales con forma. Usa `arc()` para tramos curvos.
    """
    n = len(outline)
    verts = [(x * S, y * S, 0) for x, y in outline] + [(x * S, y * S, height * S) for x, y in outline]
    faces = [tuple(reversed(range(n))), tuple(range(n, 2 * n))]
    faces += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    mesh = bpy.data.meshes.new("prisma")
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    o = bpy.data.objects.new("prisma", mesh)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    o.rotation_euler = [math.radians(a) for a in _AXIS[axis]]
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    return _new(material, bevel)


def arc(cx, cy, r, start, end, steps=12):
    """Puntos (x, y) de un arco de circunferencia entre dos ángulos en grados, para `prism()`."""
    return [
        (cx + r * math.cos(math.radians(start + (end - start) * i / steps)), cy + r * math.sin(math.radians(start + (end - start) * i / steps)))
        for i in range(steps + 1)
    ]


def torus(c, R, r, material, axis="z", segments=40, ring=12):
    """Anillo de radio mayor R y grosor r: juntas, rebordes, arandelas redondeadas, cables enrollados."""
    bpy.ops.mesh.primitive_torus_add(
        major_radius=R * S, minor_radius=r * S, major_segments=segments, minor_segments=ring, rotation=[math.radians(a) for a in _AXIS[axis]]
    )
    o = bpy.context.object
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    return _new(material)


def wire(points, r, material, square=False):
    """Alambre o pata que pasa por una lista de puntos."""
    curve = bpy.data.curves.new("alambre", "CURVE")
    curve.dimensions = "3D"
    curve.bevel_depth = r * S
    curve.bevel_resolution = 0 if square else 3
    curve.use_fill_caps = True
    spline = curve.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for point, (x, y, z) in zip(spline.points, points):
        point.co = (x * S, y * S, z * S, 1)
    o = bpy.data.objects.new("alambre", curve)
    bpy.context.collection.objects.link(o)
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")
    o = bpy.context.object
    o.data.materials.append(material)
    return o


def font():
    """Tipografía Inter (viene con Blender): su «1» no se confunde con una «I», como pasa con la de por defecto."""
    path = os.path.join(bpy.utils.system_resource("DATAFILES"), "fonts", "Inter.woff2")
    if not os.path.exists(path):
        return bpy.data.fonts.get("Bfont Regular") or bpy.data.fonts[0]
    return next((f for f in bpy.data.fonts if f.filepath == path), None) or bpy.data.fonts.load(path)


def text(body, c, size, material, rot=(0, 0, 0), depth=0.03, align="CENTER"):
    """Texto en relieve. Sin rotación queda tumbado mirando hacia arriba; rot=(90,0,0) mira al frente."""
    bpy.ops.object.text_add(rotation=[math.radians(a) for a in rot])
    o = bpy.context.object
    o.data.font = font()
    o.data.resolution_u = 3
    o.data.body = body
    o.data.size = size * S
    o.data.extrude = depth * S
    o.data.align_x = align
    o.data.align_y = "CENTER"
    o.location = (c[0] * S, c[1] * S, c[2] * S)
    o.data.materials.append(material)
    bpy.ops.object.convert(target="MESH")
    return bpy.context.object


def _boolean(target, tool, operation):
    mod = target.modifiers.new("bool", "BOOLEAN")
    mod.operation = operation
    mod.object = tool
    bpy.context.view_layer.objects.active = target
    # Los modificadores se aplican en orden: primero los biseles pendientes.
    for m in list(target.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.data.objects.remove(tool)
    return target


def cut(target, tool):
    return _boolean(target, tool, "DIFFERENCE")


def union(target, tool):
    return _boolean(target, tool, "UNION")


def join(objects):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    if len(objects) > 1:
        bpy.ops.object.join()
    return bpy.context.object


def paint(o, material, test):
    """Asigna otro material a las caras cuyo (centro en mm, normal) cumplan `test`."""
    o.data.materials.append(material)
    index = len(o.data.materials) - 1
    world = o.matrix_world
    rot = world.to_3x3()
    for poly in o.data.polygons:
        center = world @ poly.center / S
        if test(center, rot @ poly.normal):
            poly.material_index = index
    return o


def place(build, loc=(0, 0, 0), rotz=0.0):
    """Ejecuta `build()` y mueve todo lo que haya creado: gira sobre Z y luego traslada."""
    before = set(bpy.data.objects)
    build()
    transform = Matrix.Translation(Vector(loc) * S) @ Matrix.Rotation(math.radians(rotz), 4, "Z")
    bpy.context.view_layer.update()
    for o in set(bpy.data.objects) - before:
        o.matrix_world = transform @ o.matrix_world


VIEWS = {"front": (0.45, -1.0, 0.35), "top": (0.4, -0.8, 1.0)}


def finish(name, out_dir, view="front", thumb=True):
    """Aplica modificadores, une, centra, exporta <name>.glb y renderiza <name>.webp."""
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    for o in meshes:
        bpy.context.view_layer.objects.active = o
        for m in list(o.modifiers):
            bpy.ops.object.modifier_apply(modifier=m.name)
    obj = join(meshes)
    obj.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
    obj.location = (0, 0, 0)
    bpy.ops.object.transform_apply(location=True)
    for poly in obj.data.polygons:
        poly.use_smooth = True
    obj.data.set_sharp_from_angle(angle=math.radians(35))

    os.makedirs(out_dir, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=os.path.join(out_dir, f"{name}.glb"), export_format="GLB", export_apply=True, use_selection=True, export_texcoords=False
    )
    if thumb:
        _thumbnail(obj, os.path.join(out_dir, f"{name}.webp"), view)
    return obj


def _thumbnail(obj, path, view):
    scene = bpy.context.scene
    cam_data = bpy.data.cameras.new("cam")
    cam_data.lens = 85
    cam_data.clip_start = 0.0005
    cam_data.clip_end = 10
    cam = bpy.data.objects.new("cam", cam_data)
    scene.collection.objects.link(cam)
    direction = Vector(VIEWS[view]).normalized()
    cam.location = direction
    cam.rotation_euler = (-direction).to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    world = bpy.data.worlds.new("mundo")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (1, 1, 1, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
    scene.world = world
    sun_data = bpy.data.lights.new("sol", "SUN")
    sun_data.energy = 3.0
    sun_data.angle = math.radians(12)
    sun = bpy.data.objects.new("sol", sun_data)
    sun.rotation_euler = (math.radians(50), 0, math.radians(-35))
    scene.collection.objects.link(sun)

    scene.render.engine = "CYCLES"
    scene.cycles.samples = 32
    scene.cycles.use_denoising = True
    scene.render.film_transparent = True
    scene.render.resolution_x = 480
    scene.render.resolution_y = 360
    scene.render.image_settings.file_format = "WEBP"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.image_settings.quality = 85
    scene.view_settings.view_transform = "Standard"
    scene.render.filepath = path

    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.view3d.camera_to_view_selected()
    cam.location += direction * (cam.location - Vector((0, 0, 0))).length * 0.12  # un poco de margen
    bpy.ops.render.render(write_still=True)
