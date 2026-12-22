"""Hero loop: growth chart <-> AI sparkle. Original scene, rendered with Blender Cycles.
blender -b -P video/hero.py -- <outdir> <start> <end> [step] [percent] [samples]
"""
import bpy, math, random, sys
from mathutils import Vector, Quaternion, Euler

argv = sys.argv[sys.argv.index('--') + 1:]
OUT = argv[0]; START = int(argv[1]); END = int(argv[2])
STEP = int(argv[3]) if len(argv) > 3 else 1
PCT = int(argv[4]) if len(argv) > 4 else 100
SPP = int(argv[5]) if len(argv) > 5 else 48
N_FRAMES = 300  # 10 s at 30 fps, frame 300 == frame 0

random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return [(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c] + [1]

def mat(name, col, rough=.38, emit=0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(col)
    b.inputs['Roughness'].default_value = rough
    if emit:
        b.inputs['Emission Color'].default_value = lin(col)
        b.inputs['Emission Strength'].default_value = emit
    return m

MATS = {k: mat(k, c) for k, c in dict(blue='#2340f0', pink='#f4a0bd', cream='#f3eee8', peri='#8c9cff').items()}
MATS['lime'] = mat('lime', '#c6f000', .42, .12)
LINE = mat('line', '#ccf500', .35, .55)

# ---------- one bevelled block, instanced ----------
S = .30
bpy.ops.mesh.primitive_cube_add(size=S * .93)
proto = bpy.context.object
bv = proto.modifiers.new('b', 'BEVEL'); bv.width = .035; bv.segments = 3
bpy.ops.object.modifier_apply(modifier='b')
bpy.ops.object.shade_smooth()
me0 = proto.data
bpy.data.objects.remove(proto)
meshes = {}
for k, m in MATS.items():
    me = me0.copy(); me.materials.append(m); meshes[k] = me

# state A: 8 rising bars, 3x3 blocks in plan
HEIGHTS = [2, 4, 3, 6, 8, 7, 11, 15]
BAR_COL = ['peri', 'blue', 'pink', 'blue', 'cream', 'pink', 'blue', 'lime']
A = []
for b, h in enumerate(HEIGHTS):
    x0 = (b - 3.5) * 1.12
    for z in range(h):
        for i in range(3):
            for j in range(3):
                A.append((b, z, Vector((x0 + (i - 1) * S, (j - 1) * S, z * S + S / 2 - 2.1))))
N = len(A)

# state B: four-point sparkle, filled on a block grid
def inside(x, y, d):
    r = (abs(x) ** .56 + abs(y) ** .56) ** (1 / .56)
    return r + abs(d) * .55 <= 1
R, pts, g = 2.95, [], S
while True:
    pts = []
    n = int(R / g) + 1
    for a in range(-n, n + 1):
        for c in range(-n, n + 1):
            for d in range(-3, 4):
                if inside(a * g / R, c * g / R, d * g / R * 2.6):
                    pts.append(Vector((a * g, d * g, c * g)))
    if len(pts) >= N: break
    R += .03
# keep the outer blocks (drop hidden centre ones first)
pts.sort(key=lambda p: -(abs(p.x) + abs(p.z) + 2 * abs(p.y)))
pts = pts[:N]
# match so that blocks travel sideways as little as possible
A.sort(key=lambda t: (t[2].x, t[2].z)); pts.sort(key=lambda p: (round(p.x / g), p.z))
SPARK_C = Vector((0, 0, .35))

objs = []
for (b, z, pa), pb in zip(A, pts):
    k = BAR_COL[b]
    o = bpy.data.objects.new('blk', meshes[k]); sc.collection.objects.link(o)
    o.rotation_mode = 'QUATERNION'
    axis = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))).normalized()
    objs.append(dict(o=o, a=pa, b=pb, bar=b, z=z, axis=axis, turns=random.choice([1, 1, -1]), j=random.random(),
                     arc=Vector((random.uniform(-.5, .5), random.uniform(-2.2, .8), random.uniform(.2, 1.3)))))

# ---------- lime line: growth curve <-> orbit ----------
M = 96
cu = bpy.data.curves.new('line', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .055; cu.bevel_resolution = 6; cu.use_fill_caps = True
sp = cu.splines.new('POLY'); sp.points.add(M - 1)
line = bpy.data.objects.new('line', cu); sc.collection.objects.link(line); cu.materials.append(LINE)
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=.2, depth=.42)
head = bpy.context.object; head.data.materials.append(LINE); head.rotation_mode = 'QUATERNION'
bpy.ops.object.shade_smooth_by_angle()

tops = [Vector(((b - 3.5) * 1.12, -.75, h * S - 2.1 + .55)) for b, h in enumerate(HEIGHTS)]
def growth_pt(u):
    f = u * (len(tops) - 1); i = min(int(f), len(tops) - 2); t = f - i
    p = [tops[max(0, min(len(tops) - 1, i + k))] for k in (-1, 0, 1, 2)]
    return .5 * ((2 * p[1]) + (p[2] - p[0]) * t + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * t * t + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * t ** 3)
TILT = Euler((math.radians(-20), math.radians(-24), 0)).to_quaternion()
def orbit_pt(u, ph):
    a = math.pi * 1.08 + u * math.tau * .93 + ph
    return SPARK_C + TILT @ Vector((math.cos(a) * 3.35, math.sin(a) * 3.35, 0))

# network nodes riding the orbit
nodes = []
for k, (c, r) in enumerate([('pink', .17), ('cream', .12), ('peri', .2), ('cream', .1), ('pink', .13), ('blue', .19)]):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=40, ring_count=20)
    o = bpy.context.object; bpy.ops.object.shade_smooth(); o.data.materials.append(MATS[c])
    nodes.append((o, k / 6 * math.tau, 2.5 + .42 * (k % 3), 20 * (-1) ** k))

rig = bpy.data.objects.new('rig', None); sc.collection.objects.link(rig)
for d in objs: d['o'].parent = rig
line.parent = head.parent = rig
for n in nodes: n[0].parent = rig

# ---------- timing ----------
def ease(t):
    t = max(0, min(1, t)); return t * t * t * (t * (6 * t - 15) + 10)
def seg(f, a, b): return ease((f - a) / (b - a))
def mix(f, d0, d1):
    """0 = chart, 1 = sparkle. d0/d1 are per-block delays (0..1)."""
    return seg(f, 34 + 38 * d0, 92 + 38 * d0) - seg(f, 204 + 44 * d1, 248 + 44 * d1)

def pose(f):
    th = f / N_FRAMES * math.tau
    g_all = mix(f, .5, .5)
    spin = Quaternion((0, 0, 1), math.radians(18) * math.sin(math.tau * (f - 165) / N_FRAMES))
    for d in objs:
        d0 = .55 * (d['bar'] / 7) + .25 * (1 - d['z'] / 15) + .2 * d['j']
        d1 = .62 * (d['bar'] / 7) + .33 * (d['z'] / HEIGHTS[d['bar']]) + .05 * d['j']
        m = mix(f, d0, d1)
        pb = SPARK_C + spin @ (d['b'] * (1 + .025 * math.sin(3 * th)))
        # a ripple of "thinking" runs through the sparkle
        ripple = max(0, math.sin(d['b'].length * 1.6 - 5 * th)) ** 3
        pb = pb + spin @ Vector((0, -.22 * ripple * (1 if d['b'].y <= 0 else -1), 0))
        bump = math.sin(math.pi * m)
        # while it is a chart, a small hop travels up the bars
        hop = max(0, math.sin((f + 40) % N_FRAMES / 70 * math.tau - d['bar'] * .55)) ** 4 * (1 - m) * .16 * (d['z'] / 15)
        d['o'].location = d['a'].lerp(pb, m) + d['arc'] * bump + Vector((0, 0, hop))
        q = Quaternion(d['axis'], math.tau * d['turns'] * m * .5 if m < 1 else math.pi * d['turns'])
        tumble = Quaternion(d['axis'], math.pi * d['turns'] * bump)
        d['o'].rotation_quaternion = Quaternion().slerp(spin, m) @ tumble
        s = 1 - .28 * bump
        d['o'].scale = (s, s, s)
    ml = seg(f, 42, 122) - seg(f, 210, 292)
    P = []
    for i in range(M):
        u = i / (M - 1)
        P.append(growth_pt(u).lerp(orbit_pt(u, th * 1.0 - math.tau * .55), ml) + Vector((0, -1.2, .5)) * math.sin(math.pi * ml) * .6)
    for i, p in enumerate(P): sp.points[i].co = (*p, 1)
    tan = (P[-1] - P[-3]).normalized()
    head.location = P[-1] + tan * .16
    head.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(tan)
    for o, ph, r, tilt in nodes:
        a = ph + th
        q = Euler((math.radians(tilt), math.radians(tilt * .7), 0)).to_quaternion()
        o.location = SPARK_C + q @ Vector((math.cos(a) * r * 1.25, math.sin(a) * r * 1.25, 0))
        s = max(.0001, g_all); o.scale = (s, s, s)
    rig.rotation_euler = (0, 0, math.radians(-24 + 5 * math.sin(th)))
    rig.location = (0, 0, .07 * math.sin(2 * th))

# ---------- light, camera, render ----------
def area(loc, size, power, col):
    l = bpy.data.lights.new('a', 'AREA'); l.size = size; l.energy = power; l.color = lin(col)[:3]
    o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
area((-6, -8, 8), 6, 1350, '#ffffff'); area((8, -3, 2), 5, 500, '#f4b8cb'); area((2, 8, 6), 6, 1100, '#5a72ff'); area((-8, 1, -3), 5, 350, '#2340f0')
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = lin('#2a2a3a'); w.node_tree.nodes['Background'].inputs[1].default_value = .7

cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co
cam.lens = 52; co.location = (0, -19, 3.1)
co.rotation_euler = (Vector((0, 0, .42)) - co.location).to_track_quat('-Z', 'Y').to_euler()

r = sc.render
r.engine = 'CYCLES'; sc.cycles.samples = SPP; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 3; sc.cycles.adaptive_threshold = .03
try:
    pr = bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX', 'CUDA'):
        try:
            pr.compute_device_type = t; pr.get_devices()
            if any(d.type == t for d in pr.devices):
                for d in pr.devices: d.use = d.type == t
                sc.cycles.device = 'GPU'; print('GPU', t)
                if t == 'OPTIX': sc.cycles.denoiser = 'OPTIX'
                sc.cycles.denoising_use_gpu = True
                break
        except Exception as e: print(t, e)
except Exception as e: print('cpu', e)
r.use_persistent_data = True
r.film_transparent = True
r.resolution_x = 1600; r.resolution_y = 900; r.resolution_percentage = PCT
r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.compression = 15
sc.view_settings.view_transform = 'Standard'
print('blocks', N)
import time
for f in range(START, END, STEP):
    t = time.time(); pose(f); r.filepath = f'{OUT}/{f:04d}.png'; bpy.ops.render.render(write_still=True); print('FRAME', f, round(time.time() - t, 1), flush=True)
