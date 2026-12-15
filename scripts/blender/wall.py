"""Exploded wall, five independent layers, one transparent render per layer.

Needs the `bpy` package (pip install bpy, Python 3.13). Cycles on CPU.
  GAP=0.9 EL=26 AZ=-34 OS=5.2 SAMPLES=80 python wall.py final 1800
then: python3 scripts/wall-layers.py scripts/blender/out
usage: python wall.py preview|final [res]"""
import bpy, math, sys, os
from mathutils import Vector

MODE = sys.argv[1] if len(sys.argv) > 1 else 'preview'
RES = int(sys.argv[2]) if len(sys.argv) > 2 else 700
OUT = os.path.join(os.path.dirname(__file__), 'out')

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------------- geometry helpers ----------------
W, H = 2.0, 2.2
OPEN = (0.12, 0.80, 0.78, 1.78)  # x0, x1, z0, z1 window opening
GAP = float(os.environ.get('GAP', 0.78))
XSHIFT = float(os.environ.get('XSHIFT', 0.0))

def box(name, x0, x1, y0, y1, z0, z1):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.active_object
    o.name = name
    o.scale = ((x1 - x0), (y1 - y0), (z1 - z0))
    o.location = ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    bpy.ops.object.transform_apply(scale=True)
    return o

def cut_opening(o, y0, y1, dx=0.0):
    c = box('cut', OPEN[0] + dx, OPEN[1] + dx, y0 - 0.2, y1 + 0.2, OPEN[2], OPEN[3])
    m = o.modifiers.new('open', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = c
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier=m.name)
    bpy.data.objects.remove(c)
    o.data.materials.clear()

def bevel(o, w=0.004):
    m = o.modifiers.new('bev', 'BEVEL'); m.width = w; m.segments = 2; m.limit_method = 'ANGLE'

# ---------------- shader helpers ----------------
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    return m, nt, bsdf

def coord_xz(nt):
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Object'], sep.inputs[0])
    comb = nt.nodes.new('ShaderNodeCombineXYZ')
    nt.links.new(sep.outputs[0], comb.inputs[0]); nt.links.new(sep.outputs[2], comb.inputs[1])
    nt.links.new(sep.outputs[1], comb.inputs[2])
    return comb.outputs[0], tc

def noise(nt, vec, scale, detail=6, rough=0.6):
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale
    n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough
    nt.links.new(vec, n.inputs['Vector']); return n

def bump(nt, bsdf, height, strength, dist=0.01):
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = strength
    b.inputs['Distance'].default_value = dist
    nt.links.new(height, b.inputs['Height']); nt.links.new(b.outputs[0], bsdf.inputs['Normal'])
    return b

def mix(nt, a, b, fac, mode='MIX'):
    m = nt.nodes.new('ShaderNodeMix'); m.data_type = 'RGBA'; m.blend_type = mode
    nt.links.new(fac, m.inputs['Factor']) if not isinstance(fac, float) else None
    if isinstance(fac, float): m.inputs['Factor'].default_value = fac
    for sock, v in ((m.inputs[6], a), (m.inputs[7], b)):
        if isinstance(v, tuple): sock.default_value = v
        else: nt.links.new(v, sock)
    return m.outputs[2]

def brick_tex(nt, vec, w, h, mortar, c1, c2, cm, bias=0.0, offset=0.5, smooth=0.1, row=1):
    b = nt.nodes.new('ShaderNodeTexBrick')
    b.inputs['Scale'].default_value = 1.0
    b.inputs['Brick Width'].default_value = w; b.inputs['Row Height'].default_value = h
    b.inputs['Mortar Size'].default_value = mortar; b.inputs['Mortar Smooth'].default_value = smooth
    b.inputs['Bias'].default_value = bias; b.offset = offset; b.offset_frequency = row
    b.inputs['Color1'].default_value = c1; b.inputs['Color2'].default_value = c2
    b.inputs['Mortar'].default_value = cm
    nt.links.new(vec, b.inputs['Vector'])
    return b

def srgb(h, a=1.0):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    lin = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return (*lin, a)

# ---------------- materials ----------------
def m_plaster():
    m, nt, bsdf = mat('plaster'); v, _ = coord_xz(nt)
    n = noise(nt, v, 9, 8, 0.55); n2 = noise(nt, v, 60, 4, 0.5)
    col = mix(nt, srgb('#DCD4C6'), srgb('#EAE4D9'), n.outputs['Fac'])
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.85
    h = nt.nodes.new('ShaderNodeMath'); h.operation = 'ADD'
    nt.links.new(n.outputs['Fac'], h.inputs[0]); nt.links.new(n2.outputs['Fac'], h.inputs[1])
    bump(nt, bsdf, h.outputs[0], 0.18, 0.004)
    return m

def m_block():
    m, nt, bsdf = mat('block'); v, tc = coord_xz(nt)
    face = brick_tex(nt, v, 0.39, 0.19, 0.009, srgb('#B87756'), srgb('#C38665'), srgb('#9E968A'), bias=0.0, smooth=0.05)
    # vertical scoring on the block faces
    wv = nt.nodes.new('ShaderNodeTexWave'); wv.wave_type = 'BANDS'; wv.bands_direction = 'X'
    wv.inputs['Scale'].default_value = 1.0
    sx = nt.nodes.new('ShaderNodeVectorMath'); sx.operation = 'SCALE'; sx.inputs['Scale'].default_value = 44
    nt.links.new(v, sx.inputs[0]); nt.links.new(sx.outputs[0], wv.inputs['Vector'])
    n = noise(nt, v, 25, 6, 0.6)
    col = mix(nt, face.outputs['Color'], n.outputs['Color'], 0.08, 'OVERLAY')
    # top face: perforations
    holes = brick_tex(nt, v, 0.028, 0.028, 0.009, srgb('#2B1A14'), srgb('#3A2219'), srgb('#B9704F'), offset=0.0)
    geo = nt.nodes.new('ShaderNodeNewGeometry'); sepn = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(geo.outputs['Normal'], sepn.inputs[0])
    gt = nt.nodes.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = 0.5
    nt.links.new(sepn.outputs[2], gt.inputs[0])
    col2 = mix(nt, col, holes.outputs['Color'], gt.outputs[0])
    nt.links.new(col2, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.9
    h = nt.nodes.new('ShaderNodeMath'); h.operation = 'ADD'
    nt.links.new(face.outputs['Fac'], h.inputs[0]); nt.links.new(wv.outputs['Fac'], h.inputs[1])
    inv = nt.nodes.new('ShaderNodeMath'); inv.operation = 'MULTIPLY'; inv.inputs[1].default_value = -1
    nt.links.new(h.outputs[0], inv.inputs[0])
    bump(nt, bsdf, inv.outputs[0], 0.55, 0.004)
    return m

def m_insul():
    m, nt, bsdf = mat('insulation'); v, _ = coord_xz(nt)
    boards = brick_tex(nt, v, 1.0, 0.6, 0.004, srgb('#E9DDAE'), srgb('#E4D7A4'), srgb('#9C8F6A'), offset=0.5, smooth=0.0)
    grid = brick_tex(nt, v, 0.1, 0.1, 0.0016, (1, 1, 1, 1), (1, 1, 1, 1), (0.55, 0.52, 0.42, 1), offset=0.0, smooth=0.0)
    n = noise(nt, v, 40, 8, 0.7)
    col = mix(nt, boards.outputs['Color'], grid.outputs['Color'], 0.35, 'MULTIPLY')
    col = mix(nt, col, n.outputs['Color'], 0.06, 'OVERLAY')
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.75
    inv = nt.nodes.new('ShaderNodeMath'); inv.operation = 'MULTIPLY'; inv.inputs[1].default_value = -1
    nt.links.new(boards.outputs['Fac'], inv.inputs[0])
    bump(nt, bsdf, inv.outputs[0], 0.3, 0.004)
    return m

def m_washer():
    m, nt, bsdf = mat('washer'); bsdf.inputs['Base Color'].default_value = srgb('#ECE8DF')
    bsdf.inputs['Roughness'].default_value = 0.45; return m

def m_brick():
    m, nt, bsdf = mat('brick'); v, _ = coord_xz(nt)
    n = noise(nt, v, 3.0, 2, 0.5)
    vn = nt.nodes.new('ShaderNodeVectorMath'); vn.operation = 'ADD'
    nt.links.new(v, vn.inputs[0]); nt.links.new(n.outputs['Color'], vn.inputs[1])
    b = brick_tex(nt, v, 0.22, 0.075, 0.007, srgb('#7B3626'), srgb('#9A4E36'), srgb('#A39B8E'), bias=-0.1, smooth=0.18)
    # per-brick hue shift via a second, coarse brick lookup with random colour
    b2 = brick_tex(nt, v, 0.22, 0.075, 0.007, srgb('#5A2A20'), srgb('#A8664A'), srgb('#A39B8E'), bias=0.5, smooth=0.18)
    col = mix(nt, b.outputs['Color'], b2.outputs['Color'], 0.45)
    g = noise(nt, v, 70, 8, 0.75)
    col = mix(nt, col, g.outputs['Color'], 0.28, 'OVERLAY')
    spk = noise(nt, v, 400, 2, 0.5)
    col = mix(nt, col, spk.outputs['Color'], 0.12, 'OVERLAY')
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.88
    h = nt.nodes.new('ShaderNodeMath'); h.operation = 'SUBTRACT'
    nt.links.new(g.outputs['Fac'], h.inputs[0]); nt.links.new(b.outputs['Fac'], h.inputs[1])
    s = nt.nodes.new('ShaderNodeMath'); s.operation = 'MULTIPLY'; s.inputs[1].default_value = 1.0
    nt.links.new(h.outputs[0], s.inputs[0])
    bump(nt, bsdf, s.outputs[0], 0.7, 0.006)
    return m

def m_alu():
    m, nt, bsdf = mat('alu'); bsdf.inputs['Base Color'].default_value = srgb('#2F3236')
    bsdf.inputs['Metallic'].default_value = 0.55; bsdf.inputs['Roughness'].default_value = 0.38; return m

def m_glass():
    m, nt, bsdf = mat('glass'); bsdf.inputs['Base Color'].default_value = srgb('#DDE6E8')
    bsdf.inputs['Transmission Weight'].default_value = 1.0; bsdf.inputs['Roughness'].default_value = 0.02
    bsdf.inputs['IOR'].default_value = 1.45; return m

def m_stone():
    m, nt, bsdf = mat('bluestone'); v, _ = coord_xz(nt)
    n = noise(nt, v, 14, 10, 0.65); n2 = noise(nt, v, 120, 6, 0.6)
    col = mix(nt, srgb('#4A5054'), srgb('#6B7175'), n.outputs['Fac'])
    col = mix(nt, col, n2.outputs['Color'], 0.12, 'OVERLAY')
    nt.links.new(col, bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = 0.55
    bump(nt, bsdf, n2.outputs['Fac'], 0.25, 0.003)
    return m

# ---------------- layers ----------------
LAYERS = []  # (key, [objects])

def layer(i, key, t):
    """i = 0 back (interior) .. 3 front (street)."""
    yc = (3 - i) * GAP          # back layers further away (+Y)
    dx = -(3 - i) * XSHIFT
    return yc - t / 2, yc + t / 2, dx

y0, y1, dx = layer(0, 'platre', 0.03)
o = box('platre', -W/2 + dx, W/2 + dx, y0, y1, 0, H); cut_opening(o, y0, y1, dx); bevel(o, 0.003)
o.data.materials.append(m_plaster()); LAYERS.append(('platre', [o]))

y0, y1, dx = layer(1, 'maconnerie', 0.14)
o = box('maconnerie', -W/2 + dx, W/2 + dx, y0, y1, 0, H); cut_opening(o, y0, y1, dx); bevel(o, 0.004)
o.data.materials.append(m_block()); LAYERS.append(('maconnerie', [o]))

y0, y1, dx = layer(2, 'isolation', 0.10)
o = box('isolation', -W/2 + dx, W/2 + dx, y0, y1, 0, H); cut_opening(o, y0, y1, dx); bevel(o, 0.003)
o.data.materials.append(m_insul())
objs = [o]; wm = m_washer()
for xi in (-0.75, -0.3, 0.98 - 0.15):
    for zi in (0.35, 0.95, 1.55, 2.0):
        x = xi + dx
        if OPEN[0] + dx - 0.08 < x < OPEN[1] + dx + 0.08 and OPEN[2] - 0.08 < zi < OPEN[3] + 0.08: continue
        bpy.ops.mesh.primitive_cylinder_add(radius=0.032, depth=0.01, vertices=32, location=(x, y0 - 0.004, zi), rotation=(math.pi/2, 0, 0))
        w = bpy.context.active_object; w.data.materials.append(wm); bevel(w, 0.002); objs.append(w)
LAYERS.append(('isolation', objs))

y0, y1, dx = layer(3, 'brique', 0.10)
o = box('brique', -W/2 + dx, W/2 + dx, y0, y1, 0, H); cut_opening(o, y0, y1, dx); bevel(o, 0.004)
o.data.materials.append(m_brick()); LAYERS.append(('brique', [o]))
brick_obj = o

# window: frame in the brick opening, slightly proud, glass, blue-stone sill
alu, glass, stone = m_alu(), m_glass(), m_stone()
fx0, fx1, fz0, fz1 = OPEN[0] + dx, OPEN[1] + dx, OPEN[2], OPEN[3]
fy0, fy1 = y0 - 0.03, y0 + 0.06
F = 0.065
win = []
for (a, b, c, d) in ((fx0, fx1, fz1 - F, fz1), (fx0, fx1, fz0, fz0 + F), (fx0, fx0 + F, fz0, fz1), (fx1 - F, fx1, fz0, fz1)):
    p = box('frame', a, b, fy0, fy1, c, d); p.data.materials.append(alu); bevel(p, 0.004); win.append(p)
S = 0.045  # sash
sx0, sx1, sz0, sz1 = fx0 + F, fx1 - F, fz0 + F, fz1 - F
for (a, b, c, d) in ((sx0, sx1, sz1 - S, sz1), (sx0, sx1, sz0, sz0 + S), (sx0, sx0 + S, sz0, sz1), (sx1 - S, sx1, sz0, sz1)):
    p = box('sash', a, b, fy0 + 0.015, fy1 - 0.02, c, d); p.data.materials.append(alu); bevel(p, 0.003); win.append(p)
g = box('glass', sx0 + S, sx1 - S, fy0 + 0.035, fy0 + 0.043, sz0 + S, sz1 - S); g.data.materials.append(glass); win.append(g)
sill = box('sill', fx0 - 0.06, fx1 + 0.06, y0 - 0.075, y0 + 0.04, fz0 - 0.055, fz0); sill.data.materials.append(stone); bevel(sill, 0.004)
win.append(sill)
LAYERS.append(('chassis', win))

# ---------------- floor (shadow catcher) ----------------
bpy.ops.mesh.primitive_plane_add(size=12, location=(0, GAP * 1.5, 0))
floor = bpy.context.active_object; floor.is_shadow_catcher = True

# ---------------- light & camera ----------------
world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
bg = world.node_tree.nodes['Background']; bg.inputs[0].default_value = srgb('#B9AE9F'); bg.inputs[1].default_value = 0.25

def area(name, loc, size, energy, color='#FFF3E2'):
    l = bpy.data.lights.new(name, 'AREA'); l.size = size; l.energy = energy; l.color = srgb(color)[:3]
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); o.location = loc
    t = o.constraints.new('TRACK_TO'); t.target = target; return o

target = bpy.data.objects.new('target', None); sc.collection.objects.link(target)
target.location = (float(os.environ.get('TX', 0.0)), GAP * 1.5, 1.05)
area('key', (-4.6, -2.4, 4.2), 2.2, float(os.environ.get('KEY', 300)))
area('fill', (4.5, -3.5, 2.5), 6.0, 60, '#E8EEF5')
area('rim', (-1.0, 5.5, 4.0), 3.0, 120)

cam_d = bpy.data.cameras.new('cam'); cam_d.type = 'ORTHO'; cam_d.ortho_scale = float(os.environ.get('OS', 4.9))
cam = bpy.data.objects.new('cam', cam_d); sc.collection.objects.link(cam); sc.camera = cam
az, el, dist = math.radians(float(os.environ.get('AZ', 34))), math.radians(float(os.environ.get('EL', 24))), 12
cam.location = target.location + Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))) * dist
t = cam.constraints.new('TRACK_TO'); t.target = target

# ---------------- render settings ----------------
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
sc.cycles.samples = 24 if MODE == 'preview' else int(os.environ.get('SAMPLES', 72))
sc.cycles.use_denoising = True
sc.render.film_transparent = True; sc.cycles.film_transparent_glass = True
sc.render.resolution_x = RES; sc.render.resolution_y = int(RES * 1.08)
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Base Contrast' if 'AgX - Base Contrast' in [i.identifier for i in bpy.types.ColorManagedViewSettings.bl_rna.properties['look'].enum_items] else 'None'
sc.cycles.max_bounces = 6
sc.view_settings.exposure = float(os.environ.get('EXP', 0))

def render(path):
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)

all_objs = [o for _, objs in LAYERS for o in objs]
if MODE == 'preview':
    render(os.path.join(OUT, 'preview.png'))
else:
    # one image per layer, the others hidden; the window uses the brick as holdout
    for key, objs in LAYERS:
        for o in all_objs:
            o.hide_render = o not in objs
            o.is_holdout = False
        floor.hide_render = True
        if key == 'chassis':
            brick_obj.hide_render = False; brick_obj.is_holdout = True
        render(os.path.join(OUT, f'layer-{key}.png'))
    # floor shadow of the whole wall, layers invisible to the camera
    for o in all_objs:
        o.hide_render = False; o.is_holdout = False; o.visible_camera = False
    floor.hide_render = False
    render(os.path.join(OUT, 'layer-shadow.png'))
print('done', MODE)
