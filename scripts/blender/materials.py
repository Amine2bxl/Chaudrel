"""Material library: eleven physical samples, each turned on a turntable.

Needs the `bpy` package (pip install bpy, Python 3.13). Cycles on CPU.
  python materials.py preview            one frame per sample, 360 px
  python materials.py final [res] [ids]  FRAMES angles per sample
then: python3 scripts/material-sprites.py scripts/blender/out-mat

Every sample sits on the same 0.30 m footprint, under the same studio light
and the same camera, so their sizes compare. Real geometry (planks, setts,
slates, bricks, a gutter) rather than a picture on a slab: turning the
sample shows its thickness and its edges.
"""
import bpy, math, os, sys, random
from mathutils import Vector

MODE = sys.argv[1] if len(sys.argv) > 1 else 'preview'
RES = int(sys.argv[2]) if len(sys.argv) > 2 else (360 if MODE == 'preview' else 560)
ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 else None
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out-mat')
os.makedirs(OUT, exist_ok=True)
# Turntable: camera azimuths, degrees. The rest view is FRAMES[REST].
FRAMES = [-100, -85, -70, -55, -40, -25, -10, 5, 20]
REST = 4
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene


def srgb(h, a=1.0):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return (*[x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c], a)


# ---------------- geometry helpers ----------------
def box(name, x0, x1, y0, y1, z0, z1, coll, bev=0.0015, segs=2):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.active_object; o.name = name
    o.scale = (x1 - x0, y1 - y0, z1 - z0)
    o.location = ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)
    bpy.ops.object.transform_apply(scale=True)
    if bev:
        m = o.modifiers.new('bev', 'BEVEL'); m.width = bev; m.segments = segs; m.limit_method = 'ANGLE'
    link(o, coll)
    return o


def link(o, coll):
    for c in list(o.users_collection):
        c.objects.unlink(o)
    coll.objects.link(o)


def clip(o, half=0.15, coll=None):
    """Keep only the part of `o` inside the square footprint."""
    bpy.ops.mesh.primitive_cube_add(size=1)
    c = bpy.context.active_object
    c.scale = (2 * half, 2 * half, 1); c.location = (0, 0, 0.3)
    bpy.ops.object.transform_apply(scale=True)
    m = o.modifiers.new('clip', 'BOOLEAN'); m.operation = 'INTERSECT'; m.object = c; m.solver = 'EXACT'
    bpy.context.view_layer.objects.active = o
    # bevel (if any) after the clip, so cut edges are softened too
    if 'bev' in o.modifiers:
        bpy.ops.object.modifier_move_to_index(modifier='clip', index=0)
    bpy.ops.object.modifier_apply(modifier='clip')
    bpy.data.objects.remove(c)
    o.data.materials.clear()


def setmat(o, m):
    o.data.materials.clear(); o.data.materials.append(m)


def smooth(o):
    for p in o.data.polygons:
        p.use_smooth = True


# ---------------- shader helpers ----------------
def mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    return m, nt, bsdf


def node(nt, kind, **inputs):
    n = nt.nodes.new(kind)
    for k, v in inputs.items():
        n.inputs[k].default_value = v
    return n


def obj_coord(nt, scale=(1, 1, 1)):
    tc = nt.nodes.new('ShaderNodeTexCoord')
    m = node(nt, 'ShaderNodeVectorMath'); m.operation = 'MULTIPLY'
    m.inputs[1].default_value = scale
    nt.links.new(tc.outputs['Object'], m.inputs[0])
    return m.outputs[0]


def rand(nt):
    """Per-object random value, 0..1 (Object Info)."""
    return nt.nodes.new('ShaderNodeObjectInfo').outputs['Random']


def noise(nt, vec, scale, detail=6, rough=0.6):
    n = node(nt, 'ShaderNodeTexNoise', Scale=scale, Detail=detail, Roughness=rough)
    nt.links.new(vec, n.inputs['Vector'])
    return n


def ramp(nt, fac, stops):
    r = nt.nodes.new('ShaderNodeValToRGB')
    els = r.color_ramp.elements
    els[0].position, els[0].color = stops[0][0], srgb(stops[0][1])
    els[1].position, els[1].color = stops[-1][0], srgb(stops[-1][1])
    for pos, col in stops[1:-1]:
        e = els.new(pos); e.color = srgb(col)
    nt.links.new(fac, r.inputs['Fac'])
    return r.outputs['Color']


def add(nt, a, b, op='ADD', clamp=False):
    m = node(nt, 'ShaderNodeMath'); m.operation = op; m.use_clamp = clamp
    for i, v in enumerate((a, b)):
        if isinstance(v, (int, float)):
            m.inputs[i].default_value = v
        else:
            nt.links.new(v, m.inputs[i])
    return m.outputs[0]


def bump(nt, bsdf, height, strength, dist=0.002):
    b = node(nt, 'ShaderNodeBump', Strength=strength, Distance=dist)
    nt.links.new(height, b.inputs['Height']); nt.links.new(b.outputs[0], bsdf.inputs['Normal'])


def hue_shift(nt, col, r, amount=0.08, val=0.18):
    """Vary value (and a little hue) per piece, from the object's random value."""
    hsv = nt.nodes.new('ShaderNodeHueSaturation')
    nt.links.new(col, hsv.inputs['Color'])
    h = add(nt, r, -0.5); h = add(nt, h, amount, 'MULTIPLY'); h = add(nt, h, 0.5)
    v = add(nt, r, -0.5); v = add(nt, v, val * 2, 'MULTIPLY'); v = add(nt, v, 1.0)
    nt.links.new(h, hsv.inputs['Hue']); nt.links.new(v, hsv.inputs['Value'])
    return hsv.outputs['Color']


def m_wood(name, light, mid, dark, rough=0.5, ring=7.0, grey=0.0):
    """Wood: grain along local X (planks are built long in X)."""
    m, nt, bsdf = mat(name)
    r = rand(nt)
    v = obj_coord(nt, (1, 12, 12))
    off = node(nt, 'ShaderNodeVectorMath'); off.operation = 'ADD'
    comb = node(nt, 'ShaderNodeCombineXYZ'); nt.links.new(add(nt, r, 37, 'MULTIPLY'), comb.inputs[0])
    nt.links.new(r, comb.inputs[1])
    nt.links.new(v, off.inputs[0]); nt.links.new(comb.outputs[0], off.inputs[1])
    wv = node(nt, 'ShaderNodeTexWave', Scale=ring, Distortion=6.0, Detail=4.0)
    wv.wave_type = 'BANDS'; wv.bands_direction = 'Y'
    nt.links.new(off.outputs[0], wv.inputs['Vector'])
    fine = noise(nt, off.outputs[0], 60, 4, 0.7)
    f = add(nt, wv.outputs['Fac'], fine.outputs['Fac'], 'MULTIPLY')
    col = ramp(nt, f, [(0.0, dark), (0.45, mid), (1.0, light)])
    col = hue_shift(nt, col, r, 0.03, 0.22)
    if grey:
        g = nt.nodes.new('ShaderNodeHueSaturation'); g.inputs['Saturation'].default_value = 1 - grey
        nt.links.new(col, g.inputs['Color']); col = g.outputs['Color']
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = rough
    bump(nt, bsdf, f, 0.25, 0.001)
    return m


def m_stone(name, base, light, dark, rough=0.8, scale=18, bumpk=0.6, speckle=0.0, var=0.12):
    m, nt, bsdf = mat(name)
    r = rand(nt)
    v = obj_coord(nt)
    n = noise(nt, v, scale, 10, 0.62)
    col = ramp(nt, n.outputs['Fac'], [(0.25, dark), (0.5, base), (0.78, light)])
    if speckle:
        vor = node(nt, 'ShaderNodeTexVoronoi', Scale=speckle)
        nt.links.new(v, vor.inputs['Vector'])
        sp = add(nt, vor.outputs['Distance'], 0.08, 'LESS_THAN')
        mx = node(nt, 'ShaderNodeMix'); mx.data_type = 'RGBA'
        nt.links.new(sp, mx.inputs['Factor']); nt.links.new(col, mx.inputs[6])
        mx.inputs[7].default_value = srgb('#1E1F21')
        col = mx.outputs[2]
    col = hue_shift(nt, col, r, 0.02, var)
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = rough
    n2 = noise(nt, v, scale * 5, 6, 0.6)
    bump(nt, bsdf, add(nt, n.outputs['Fac'], n2.outputs['Fac']), bumpk, 0.002)
    return m


def m_flat(name, color, rough=0.6, metal=0.0, bumpk=0.08, scale=40, spec=None):
    m, nt, bsdf = mat(name)
    v = obj_coord(nt)
    n = noise(nt, v, scale, 8, 0.6)
    col = ramp(nt, n.outputs['Fac'], [(0.3, color), (0.7, color)])
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    bump(nt, bsdf, n.outputs['Fac'], bumpk, 0.002)
    return m


def m_brick():
    m, nt, bsdf = mat('brick')
    r = rand(nt)
    v = obj_coord(nt)
    n = noise(nt, v, 22, 10, 0.65)
    col = ramp(nt, n.outputs['Fac'], [(0.2, '#4E2820'), (0.5, '#6E3A2D'), (0.8, '#8A5443')])
    col = hue_shift(nt, col, r, 0.05, 0.3)
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.9
    n2 = noise(nt, v, 140, 6, 0.7)
    bump(nt, bsdf, add(nt, n.outputs['Fac'], n2.outputs['Fac']), 0.7, 0.002)
    return m


def m_plaster(color='#E3D8C6', strokes=True):
    m, nt, bsdf = mat('plaster')
    v = obj_coord(nt, (1, 3.5, 1))  # trowel strokes, stretched along Y
    n = noise(nt, v, 9, 9, 0.6)
    col = ramp(nt, n.outputs['Fac'], [(0.35, '#D7CAB4'), (0.65, color)])
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.78
    n2 = noise(nt, obj_coord(nt), 90, 4, 0.5)
    bump(nt, bsdf, add(nt, n.outputs['Fac'], n2.outputs['Fac'], 'ADD'), 0.22 if strokes else 0.1, 0.002)
    return m


def m_eps():
    m, nt, bsdf = mat('eps')
    v = obj_coord(nt)
    vor = node(nt, 'ShaderNodeTexVoronoi', Scale=180)
    nt.links.new(v, vor.inputs['Vector'])
    col = ramp(nt, vor.outputs['Distance'], [(0.0, '#D9CC9A'), (0.6, '#ECE2BC')])
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.85
    bump(nt, bsdf, vor.outputs['Distance'], 0.35, 0.001)
    return m


def m_zinc():
    m, nt, bsdf = mat('zinc')
    v = obj_coord(nt, (1, 1, 6))
    n = noise(nt, v, 14, 8, 0.55)
    col = ramp(nt, n.outputs['Fac'], [(0.3, '#7D8487'), (0.7, '#949A9D')])
    nt.links.new(col, bsdf.inputs['Base Color'])
    bsdf.inputs['Metallic'].default_value = 1.0
    rr = ramp(nt, n.outputs['Fac'], [(0.3, '#BDBDBD'), (0.7, '#D0D0D0')])  # roughness ~0.75..0.85
    nt.links.new(rr, bsdf.inputs['Roughness'])
    bump(nt, bsdf, n.outputs['Fac'], 0.05, 0.002)
    return m


# ---------------- samples ----------------
SAMPLES = {}


def sample(fn):
    SAMPLES[fn.__name__] = fn
    return fn


@sample
def parquet(c):
    wood = m_wood('oak', '#BE9A6C', '#9C7A52', '#6E5236', rough=0.42)
    W, L, T, s = 0.034, 0.17, 0.014, 0.034  # plank width, length, thickness; unit = W
    base = box('screed', -0.15, 0.15, -0.15, 0.15, 0, 0.01, c, 0.001)
    setmat(base, m_flat('screed', '#8E877C', 0.9))
    ca, sa = math.cos(math.pi / 4), math.sin(math.pi / 4)
    n = 0
    for strand in range(-8, 9):
        for k in range(-14, 15):
            for (x0, x1, y0, y1, along_x) in (
                (k, k + 5, k, k + 1, True),           # H
                (k, k + 1, k + 1, k + 6, False),      # V
            ):
                ox, oy = 5 * strand, -5 * strand
                cx = ((x0 + x1) / 2 + ox) * s; cy = ((y0 + y1) / 2 + oy) * s
                rx, ry = cx * ca - cy * sa, cx * sa + cy * ca
                if abs(rx) > 0.26 or abs(ry) > 0.26:
                    continue
                o = box(f'plank{n}', -L / 2 * (5 * s / L), L / 2 * (5 * s / L), -W / 2, W / 2, 0.01, 0.01 + T, c, 0.0012)
                o.location = (rx, ry, 0)
                o.rotation_euler = (0, 0, math.pi / 4 + (0 if along_x else math.pi / 2))
                bpy.context.view_layer.objects.active = o
                bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
                clip(o)
                setmat(o, wood); n += 1


@sample
def charpente(c):
    wood = m_wood('pine', '#D9B07A', '#BE8D57', '#8F6239', rough=0.62, ring=5)
    a = box('beam_a', -0.17, 0.17, -0.045, 0.045, 0, 0.12, c, 0.003)
    # lap joint: notch beam_a where beam_b sits
    cut = box('cut', -0.04, 0.04, -0.2, 0.2, 0.06, 0.3, c, 0)
    m = a.modifiers.new('notch', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = cut; m.solver = 'EXACT'
    bpy.context.view_layer.objects.active = a
    bpy.ops.object.modifier_move_to_index(modifier='notch', index=0)
    bpy.ops.object.modifier_apply(modifier='notch'); bpy.data.objects.remove(cut)
    a.data.materials.clear(); setmat(a, wood)
    # beam_b built along X (grain follows X), then turned across beam_a
    b = box('beam_b', -0.17, 0.17, -0.04, 0.04, 0.06, 0.16, c, 0.003)
    b.rotation_euler = (0, 0, math.pi / 2); setmat(b, wood)
    peg = bpy.ops.mesh.primitive_cylinder_add(radius=0.009, depth=0.11, location=(0.0, 0.0, 0.11))
    p = bpy.context.active_object; link(p, c); setmat(p, m_wood('peg', '#8C5E36', '#76502E', '#5A3B22', 0.6)); smooth(p)


@sample
def terrasse_bois(c):
    wood = m_wood('ipe', '#9C8670', '#7E6A56', '#5D4C3D', rough=0.68, ring=9, grey=0.25)
    joist = m_wood('joist', '#8B7B67', '#6F6050', '#54483C', 0.8)
    for x in (-0.09, 0.09):
        j = box(f'joist{x}', x - 0.022, x + 0.022, -0.16, 0.16, 0, 0.045, c, 0.002)
        j.rotation_euler = (0, 0, 0); setmat(j, joist)
    w, gap = 0.068, 0.008
    for i in range(4):
        y0 = -0.15 + i * (w + gap)
        o = box(f'board{i}', -0.16, 0.16, y0, y0 + w, 0.045, 0.067, c, 0.002)
        setmat(o, wood)


@sample
def carrelage(c):
    tile = m_stone('tile', '#E6DCCB', '#EFE8DC', '#D8CDB9', rough=0.32, scale=6, bumpk=0.05, var=0.05)
    grout = m_flat('grout', '#B7AFA3', 0.9, bumpk=0.3, scale=200)
    base = box('bed', -0.15, 0.15, -0.15, 0.15, 0, 0.012, c, 0.001); setmat(base, grout)
    t, g = 0.146, 0.004
    for i in range(2):
        for j in range(2):
            x0 = -0.15 + i * (t + g) + g / 2; y0 = -0.15 + j * (t + g) + g / 2
            o = box(f'tile{i}{j}', x0, x0 + t, y0, y0 + t, 0.012, 0.021, c, 0.0012)
            setmat(o, tile)


@sample
def dallage(c):
    stone = m_stone('bluestone', '#4A5155', '#62696D', '#363C40', rough=0.72, scale=55, bumpk=0.9, var=0.06)
    bed = box('bed', -0.15, 0.15, -0.15, 0.15, 0, 0.01, c, 0.001); setmat(bed, m_flat('joint', '#77716A', 0.95, bumpk=0.3, scale=200))
    for k, (y0, y1) in enumerate(((-0.15, -0.003), (0.003, 0.15))):
        o = box(f'slab{k}', -0.15, 0.15, y0, y1, 0.008, 0.043, c, 0.003, 3)
        setmat(o, stone)


@sample
def paves(c):
    st = m_stone('granite', '#6E6B67', '#8A8681', '#4F4C49', rough=0.85, scale=30, bumpk=0.8, speckle=260, var=0.25)
    sand = m_stone('sand', '#9C8D74', '#B09F84', '#7F725E', rough=1.0, scale=300, bumpk=0.5)
    base = box('sand', -0.15, 0.15, -0.15, 0.15, 0, 0.045, c, 0.002); setmat(base, sand)
    s, g = 0.092, 0.012
    for i in range(3):
        for j in range(3):
            x0 = -0.15 + i * (s + g) + g / 2; y0 = -0.15 + j * (s + g) + g / 2
            h = 0.065 + random.uniform(-0.004, 0.004)
            dx, dy = random.uniform(-0.004, 0.004), random.uniform(-0.004, 0.004)
            o = box(f'sett{i}{j}', x0 + dx, x0 + s + dx, y0 + dy, y0 + s + dy, 0.01, 0.01 + h, c, 0.006, 3)
            o.rotation_euler = (random.uniform(-0.03, 0.03), random.uniform(-0.03, 0.03), random.uniform(-0.05, 0.05))
            setmat(o, st)


@sample
def enduit(c):
    block = box('block', -0.15, 0.15, -0.15, 0.15, 0, 0.05, c, 0.002)
    setmat(block, m_stone('block', '#8A847B', '#9C968C', '#6F6A62', 0.95, 40, 0.8, speckle=120))
    coat = box('base_coat', -0.15, 0.15, -0.15, 0.09, 0.05, 0.064, c, 0.003, 3)
    setmat(coat, m_stone('base', '#B0A796', '#C0B8A8', '#978F80', 0.95, 30, 0.6))
    fin = box('finish', -0.15, 0.15, -0.15, 0.02, 0.064, 0.07, c, 0.0025, 3)
    setmat(fin, m_plaster())


@sample
def brique(c):
    brick = m_brick()
    mortar = m_stone('mortar', '#B3AA9B', '#C4BCAE', '#9C9385', 0.95, 120, 0.5)
    L, D, H, j = 0.188, 0.088, 0.05, 0.011
    core = box('mortar', -0.151, 0.151, -0.04, 0.04, 0, 3 * H + 2.5 * j - 0.004, c, 0.001); setmat(core, mortar)
    for row in range(3):
        z0 = row * (H + j) + j / 2
        off = 0 if row % 2 == 0 else (L + j) / 2
        for k in range(-2, 3):
            x0 = k * (L + j) - off - L / 2
            if x0 + L < -0.16 or x0 > 0.16:
                continue
            o = box(f'brick{row}{k}', x0, x0 + L, -D / 2, D / 2, z0, z0 + H, c, 0.003, 3)
            clip(o, 0.155)
            setmat(o, brick)


@sample
def isolation(c):
    o = box('board', -0.15, 0.15, -0.15, 0.15, 0, 0.09, c, 0.002)
    setmat(o, m_eps())
    # scoring grid on the face
    for k in (-0.05, 0.05):
        for along in ('x', 'y'):
            g = box('groove', -0.16, 0.16, k - 0.002, k + 0.002, 0.086, 0.1, c, 0) if along == 'x' else \
                box('groove', k - 0.002, k + 0.002, -0.16, 0.16, 0.086, 0.1, c, 0)
            m = o.modifiers.new('g', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = g; m.solver = 'EXACT'
            bpy.context.view_layer.objects.active = o
            bpy.ops.object.modifier_move_to_index(modifier='g', index=0)
            bpy.ops.object.modifier_apply(modifier='g'); bpy.data.objects.remove(g)
    o.data.materials.clear(); setmat(o, m_eps())
    bpy.ops.mesh.primitive_cylinder_add(radius=0.03, depth=0.004, location=(0.0, 0.0, 0.092), vertices=48)
    wsh = bpy.context.active_object; link(wsh, c); smooth(wsh)
    setmat(wsh, m_flat('washer', '#EDEDE8', 0.45, bumpk=0.02))
    bpy.ops.mesh.primitive_cylinder_add(radius=0.006, depth=0.004, location=(0.0, 0.0, 0.095), vertices=24)
    pin = bpy.context.active_object; link(pin, c); setmat(pin, m_flat('pin', '#C9C9C4', 0.5))


@sample
def ardoise(c):
    slate = m_stone('slate', '#33393D', '#454C51', '#262B2E', rough=0.55, scale=7, bumpk=0.5, var=0.12)
    batten = m_wood('batten', '#A88458', '#8D6C45', '#6B5133', 0.8)
    for y in (-0.1, 0.0, 0.1):
        b = box('batten', -0.16, 0.16, y - 0.015, y + 0.015, 0, 0.018, c, 0.001); setmat(b, batten)
    w, l, t = 0.095, 0.19, 0.005
    for row in range(3):
        y0 = -0.17 + row * 0.085
        off = 0 if row % 2 == 0 else w / 2
        for k in range(-2, 3):
            x0 = k * (w + 0.003) - off - w / 2
            if x0 + w < -0.16 or x0 > 0.16:
                continue
            o = box(f'slate{row}{k}', x0, x0 + w, y0, y0 + l, 0, t, c, 0.0008)
            o.location.z = 0.018 + row * (t + 0.0004)
            o.rotation_euler = (0, 0, random.uniform(-0.01, 0.01))
            clip(o, 0.16)
            setmat(o, slate)


@sample
def zinguerie(c):
    R, t = 0.07, 0.0022
    bpy.ops.mesh.primitive_cylinder_add(radius=R, depth=0.3, vertices=96, location=(0, 0, R + 0.004))
    o = bpy.context.active_object; o.rotation_euler = (0, math.pi / 2, 0)
    bpy.ops.object.transform_apply(rotation=True)
    link(o, c)
    # keep the lower half: a half-round gutter
    cut = box('cut', -0.2, 0.2, -0.2, 0.2, R + 0.004, 0.4, c, 0)
    m = o.modifiers.new('half', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = cut; m.solver = 'EXACT'
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier='half'); bpy.data.objects.remove(cut)
    # open the top: delete the cap faces left by the cut
    import bmesh
    bm = bmesh.new(); bm.from_mesh(o.data)
    top = [f for f in bm.faces if f.normal.z > 0.9 or abs(f.normal.x) > 0.9]
    bmesh.ops.delete(bm, geom=top, context='FACES'); bm.to_mesh(o.data); bm.free()
    s = o.modifiers.new('solid', 'SOLIDIFY'); s.thickness = t; s.offset = 1
    smooth(o)
    zinc = m_zinc(); setmat(o, zinc)
    # end cap
    bpy.ops.mesh.primitive_cylinder_add(radius=R + t, depth=t * 1.5, vertices=96, location=(0.15, 0, R + 0.004))
    cap = bpy.context.active_object; cap.rotation_euler = (0, math.pi / 2, 0); link(cap, c)
    cut = box('cut', 0.1, 0.2, -0.2, 0.2, R + 0.004, 0.4, c, 0)
    m = cap.modifiers.new('half', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = cut; m.solver = 'EXACT'
    bpy.context.view_layer.objects.active = cap
    bpy.ops.object.modifier_apply(modifier='half'); bpy.data.objects.remove(cut); setmat(cap, zinc)
    # rolled bead on the front edge, hanger brackets
    bpy.ops.mesh.primitive_cylinder_add(radius=0.006, depth=0.3, vertices=32, location=(0, -R - 0.004, R + 0.004))
    bead = bpy.context.active_object; bead.rotation_euler = (0, math.pi / 2, 0); link(bead, c); smooth(bead); setmat(bead, zinc)
    for x in (-0.1, 0.1):
        bpy.ops.mesh.primitive_torus_add(major_radius=R + 0.004, minor_radius=0.003, location=(x, 0, R + 0.004),
                                         major_segments=64, minor_segments=12)
        h = bpy.context.active_object; h.rotation_euler = (0, math.pi / 2, 0); link(h, c); smooth(h)
        cut = box('cut', x - 0.1, x + 0.1, -0.2, 0.2, R + 0.004, 0.4, c, 0)
        m = h.modifiers.new('half', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = cut; m.solver = 'EXACT'
        bpy.context.view_layer.objects.active = h
        bpy.ops.object.modifier_apply(modifier='half'); bpy.data.objects.remove(cut)
        h.data.materials.clear(); setmat(h, m_flat('steel', '#6E7275', 0.4, 1.0))


# ---------------- studio ----------------
def studio():
    world = bpy.data.worlds.new('w'); sc.world = world; world.use_nodes = True
    bg = world.node_tree.nodes['Background']; bg.inputs[0].default_value = srgb('#BFB2A2'); bg.inputs[1].default_value = 0.35

    def area(name, loc, size, energy, color='#FFF4E6'):
        l = bpy.data.lights.new(name, 'AREA'); l.size = size; l.energy = energy; l.color = srgb(color)[:3]
        o = bpy.data.objects.new(name, l); o.location = loc; sc.collection.objects.link(o)
        d = Vector((0, 0, 0.05)) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

    area('key', (-0.9, -0.7, 1.1), 0.9, 90)
    area('fill', (1.0, -0.9, 0.6), 1.2, 22, '#E8EEF5')
    area('rim', (0.4, 1.1, 0.9), 0.6, 45)

    bpy.ops.mesh.primitive_plane_add(size=6, location=(0, 0, 0))
    floor = bpy.context.active_object; floor.is_shadow_catcher = True

    cam = bpy.data.cameras.new('cam'); cam.lens = 85
    co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
    return co


def aim(co, az, el=30, dist=1.4, target=(0, 0, 0.05)):
    a, e = math.radians(az), math.radians(el)
    t = Vector(target)
    co.location = t + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * dist
    co.rotation_euler = (t - co.location).to_track_quat('-Z', 'Y').to_euler()


def main():
    cams = studio()
    colls = {}
    for name, fn in SAMPLES.items():
        c = bpy.data.collections.new(name); sc.collection.children.link(c)
        fn(c); colls[name] = c

    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
    sc.cycles.samples = 16 if MODE == 'preview' else int(os.environ.get('SAMPLES', 40))
    sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.render.resolution_x = sc.render.resolution_y = RES
    sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.exposure = float(os.environ.get('EXPO', -1.2))
    for look in ('AgX - Medium High Contrast', 'Medium High Contrast'):
        try:
            sc.view_settings.look = look; break
        except TypeError:
            pass
    sc.cycles.max_bounces = 6

    names = ONLY or list(SAMPLES)
    for name in names:
        for other, c in colls.items():
            c.hide_render = other != name
        angles = [FRAMES[REST]] if MODE == 'preview' else FRAMES
        for i, az in enumerate(angles):
            aim(cams, az)
            sc.render.filepath = os.path.join(OUT, f'{name}-{i if MODE != "preview" else "rest"}.png')
            bpy.ops.render.render(write_still=True)
    print('done', MODE)


main()
