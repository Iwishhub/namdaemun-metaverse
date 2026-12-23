"""Character test bodies: the body, hands, joints and bone weights come from MPFB (see body.py), face, head and shoes from the
game's own character engine (tools/charbake); clothes are cut from the body's surface so every layer bends with it.

  python build.py <bake.json> <man|woman|hman|robe> <out dir>        (needs: pip install bpy, Python 3.13; body.py's <out dir>/<who>.npz and head.py's <out dir>/<who>_head.npz)

man = white shirt, woman = hanbok, hman = men's hanbok (jeogori, baji), robe = long outer coat over baji.
Materials ending in _a / _b are alternatives the game picks from: woman a = braid, b = bun with a pin; hman and robe a = braid, b = topknot.

Coordinates below are the game's (x = the figure's left, y up, z front); B() turns them into Blender's.
"""
import bpy, bmesh, json, math, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree

BAKE, WHO, OUT = sys.argv[1:4]
BODY = 'woman' if WHO == 'woman' else 'man'; HMAN = WHO in ('hman', 'robe'); ROBE = WHO == 'robe'; SKIRT = WHO in ('woman', 'robe')
VID = {'man': 'pm4', 'woman': 'hf1'}[BODY]
V = next(v for v in json.load(open(BAKE)) if v['id'] == VID)
K = .9 / ((V['J']['hipL'][1] + V['J']['hipR'][1]) / 2)
J = {k: np.array(p) * K for k, p in V['J'].items()}
CH = {c['name'] or 'ribbon': c for c in V['chunks']}
MAN = BODY == 'man'
RAISE = math.radians(38)        # the clothes are built with the arms lifted, so sleeve and body do not fuse at the armpit
rng = np.random.default_rng(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
C = bpy.context
S = C.scene
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1))
B = lambda p: np.c_[np.asarray(p)[:, 0], -np.asarray(p)[:, 2], np.asarray(p)[:, 1]]
G = lambda p: np.c_[np.asarray(p)[:, 0], np.asarray(p)[:, 2], -np.asarray(p)[:, 1]]
norm = lambda v: v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)

Z = np.load(f'{OUT}/{BODY}.npz'); BN = [str(x) for x in Z['bones']]; M = {k: np.array(v) for k, v in json.loads(str(Z['joints'])).items()}
def lean(p):
    """bring hips and ankles under the game's own shoes and pivots"""
    p = np.array(p, float); q = np.atleast_2d(p); q[:, 2] += np.interp(q[:, 1], [0, .084, .9, 1.44], [J['anL'][2] - M['anL'][2]] * 2 + [.026 if MAN else -.004, 0]); return q.reshape(p.shape)
tP, tF, tW, bP, bF, bW = lean(Z['tP']), Z['tF'], Z['tW'], lean(Z['bP']), Z['bF'], Z['bW']
J = {k: lean(v) for k, v in M.items()}; J['head'][2] = 0
if MAN:
    def narrow(p):
        """slimmer shoulders: everything outside the neck moves in, arms and their joints together, so the arm itself keeps its length"""
        p = np.array(p, float); q = np.atleast_2d(p); q[:, 0] -= np.sign(q[:, 0]) * .020 * sm(.055, .165, np.abs(q[:, 0])) * sm(1.12, 1.30, q[:, 1] + .9 * np.clip(np.abs(q[:, 0]) - .19, 0, 1)); q[:, 1] -= .016 * sm(.075, .17, np.abs(q[:, 0])) * sm(1.12, 1.30, q[:, 1] + .9 * np.clip(np.abs(q[:, 0]) - .17, 0, 1)); return q.reshape(p.shape)
    tP, bP = narrow(tP), narrow(bP)
    for k in J:
        if k[:-1] in ('clav', 'sh', 'el', 'wr'): J[k] = narrow(J[k])

# ---------------------------------------------------------------- mesh helpers
MATS = {}
def mat(name, col):
    if name not in MATS:
        m = bpy.data.materials.new(name); m.use_nodes = True
        rgb = [((int(col[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5)]
        b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*rgb, 1); b.inputs['Roughness'].default_value = .85
        MATS[name] = m
    return MATS[name]

PARTS = []
def mk(name, P, F, m, uv=None, keep=True):
    me = bpy.data.meshes.new(name); me.from_pydata(B(P).tolist(), [], [list(map(int, f)) for f in F]); me.update(); me.materials.append(m)
    o = bpy.data.objects.new(name, me); S.collection.objects.link(o)
    if uv is not None:
        l = me.uv_layers.new(name='UVMap'); vi = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', vi)
        l.data.foreach_set('uv', np.asarray(uv)[vi].ravel())
    me.shade_smooth()
    if keep: PARTS.append(o)
    return o
def act(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); C.view_layer.objects.active = o
def outward(o):
    act(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
def mod(o, typ, **kw):
    act(o); m = o.modifiers.new('m', typ)
    for k, v in kw.items(): setattr(m, k, v)
    bpy.ops.object.modifier_apply(modifier='m')
def verts(o):
    a = np.empty(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', a); return G(a.reshape(-1, 3))
def setv(o, P): o.data.vertices.foreach_set('co', B(P).ravel()); o.data.update()
def tris(o): return sum(len(p.vertices) - 2 for p in o.data.polygons)
def loft(R, cap=True, closed=True):
    R = np.asarray(R); n, m = R.shape[:2]; F = []
    for i in range(n - 1):
        for j in range(m if closed else m - 1):
            k = (j + 1) % m; F.append((i * m + j, i * m + k, (i + 1) * m + k, (i + 1) * m + j))
    P = R.reshape(-1, 3)
    if cap: F += [tuple(range(m))[::-1], tuple((n - 1) * m + j for j in range(m))]
    return P, F
def ell(y, rx, zf, zb, n=40, cx=0, cz=0, p=2.3):
    """one level cross-section, front depth zf and back depth zb"""
    a = np.linspace(0, 2 * np.pi, n, endpoint=False); s, c = np.sin(a), np.cos(a)
    f = lambda t: np.sign(t) * np.abs(t) ** (2 / p)
    return np.c_[cx + rx * f(s), np.full(n, y), cz + np.where(c > 0, zf, zb) * f(c)]
def rows(T, n):
    """smooth interpolation of a table of cross-sections"""
    T = np.array(T, float); t = np.linspace(0, 1, len(T)); q = np.linspace(0, 1, n); out = []
    for c in T.T:
        d = np.gradient(c, t); i = np.clip(np.searchsorted(t, q) - 1, 0, len(t) - 2); h = t[i + 1] - t[i]; u = (q - t[i]) / h
        out.append((2 * u**3 - 3 * u**2 + 1) * c[i] + (u**3 - 2 * u**2 + u) * h * d[i] + (3 * u**2 - 2 * u**3) * c[i + 1] + (u**3 - u**2) * h * d[i + 1])
    return np.array(out).T
def tube(path, r, n=20, up=(0, 0, 1), drop=None):
    """sleeve or leg along a path; r = radius per point; drop = extra depth on the underside per point"""
    path = np.array(path, float); D = norm(np.gradient(path, axis=0)); R = []
    a = np.linspace(0, 2 * np.pi, n, endpoint=False)
    for i, (p, d) in enumerate(zip(path, D)):
        u = norm(np.cross(d, up)); w = np.cross(u, d)
        if u[1] > 0: u = -u                    # u points down
        k = np.cos(a) * r[i]; k = np.where(k > 0, k * (1 + (drop[i] / r[i] if drop is not None else 0)), k)
        R.append(p + np.outer(k, u) + np.outer(np.sin(a) * r[i], w))
    return R
def lerp(a, b, n): return a + (b - a) * np.linspace(0, 1, n)[:, None]
def fuse(name, solids, m, faces, vox=.007, smooth=8):
    """one clean surface from overlapping solids: fuse, relax, then rebuild with even quads"""
    P, F, k = [], [], 0
    for p, f in solids: P.append(p); F += [tuple(i + k for i in q) for q in f]; k += len(p)
    o = mk(name, np.concatenate(P), F, m); outward(o)
    mod(o, 'REMESH', mode='VOXEL', voxel_size=vox); mod(o, 'SMOOTH', factor=.6, iterations=smooth)
    act(o); r = bpy.ops.object.quadriflow_remesh(target_faces=faces, use_mesh_symmetry=False, seed=3)
    if 'FINISHED' not in r: print('quad remesh skipped', name); mod(o, 'DECIMATE', ratio=min(1, faces * 2 / tris(o)))
    mod(o, 'SMOOTH', factor=.4, iterations=2); o.data.shade_smooth(); return o
def cut(o, co, no):
    """flat cut: everything on the side the normal points to goes, the edge left behind is a clean line"""
    bm = bmesh.new(); bm.from_mesh(o.data); g = bm.verts[:] + bm.edges[:] + bm.faces[:]
    bmesh.ops.bisect_plane(bm, geom=g, plane_co=Vector(B([co])[0]), plane_no=Vector(B([no])[0]), clear_outer=True, dist=1e-5)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0025); bm.to_mesh(o.data); bm.free(); o.data.shade_smooth()
def rim(o, w=.006, inn=.004):
    """fold the open edges inward so cloth has a thickness"""
    bm = bmesh.new(); bm.from_mesh(o.data); bm.normal_update(); e = [x for x in bm.edges if x.is_boundary]
    r = bmesh.ops.extrude_edge_only(bm, edges=e); nv = [x for x in r['geom'] if isinstance(x, bmesh.types.BMVert)]
    ns = {v: v.normal.copy() for v in nv}; src = {}
    for v in nv:
        for l in v.link_edges:
            q = l.other_vert(v)
            if q not in ns: src[v] = q.normal.copy()
    for v in nv: v.co -= src.get(v, Vector((0, 0, 0))) * inn
    bm.to_mesh(o.data); bm.free(); o.data.shade_smooth()
def clip(P, F, f):
    """keep the part of a triangle mesh where f > 0, cutting triangles exactly along f = 0"""
    P = [tuple(p) for p in P]; f = list(f); out, E = [], {}
    def mid(a, b):
        k = (min(a, b), max(a, b))
        if k not in E:
            t = f[a] / (f[a] - f[b]); E[k] = len(P); P.append(tuple(np.array(P[a]) + (np.array(P[b]) - np.array(P[a])) * t)); f.append(0.)
        return E[k]
    for t in F:
        q = []
        for i in range(3):
            a, b = t[i], t[(i + 1) % 3]
            if f[a] > 0: q.append(a)
            if (f[a] > 0) != (f[b] > 0): q.append(mid(a, b))
        for i in range(1, len(q) - 1): out.append((q[0], q[i], q[i + 1]))
    P = np.array(P); u, inv = np.unique(np.array(out), return_inverse=True); return P[u], inv.reshape(-1, 3), np.array(f)[u]
def bvh(P, F): return BVHTree.FromPolygons([Vector(p) for p in np.asarray(P).tolist()], [tuple(map(int, f)) for f in F])
def bvh_of(o):
    me = o.data; me.calc_loop_triangles(); return bvh(verts(o), [t.vertices for t in me.loop_triangles])
def strip(path, half, side, thick, name, m, edge=.0012):
    """ribbon or band along a path; half = half width per point, side = width direction, thick = lift off the surface"""
    path = np.asarray(path); side = norm(np.asarray(side)); n = len(path); half = np.broadcast_to(half, n)[:, None]; T = np.gradient(path, axis=0); N = norm(np.cross(side, T))
    if (N[:, 2].mean() < 0): N = -N
    P = np.stack([path - side * half, path - side * half * .8 + N * thick, path + N * thick * 1.25, path + side * half * .8 + N * thick, path + side * half], 1)
    p, F = loft(P, cap=False, closed=False); o = mk(name, p, F, m); return o

# ---------------------------------------------------------------- skeleton
BONES = {}
def bone(n, a, b, p): BONES[n] = (np.array(a, float), np.array(b, float), p)
NECK = .022 if MAN else .042      # how much shorter the neck gets: the head comes down by this much (nb3.js: DROP, for hats and glasses)
hip, nk, hd, sp0, ch0 = (J[k] for k in ('hips', 'neck', 'head', 'spine', 'chest')); hd = hd - [0, NECK, 0]
bone('hips', hip, sp0, None); bone('spine', sp0, ch0, 'hips'); bone('chest', ch0, nk - [0, .02, 0], 'spine'); bone('neck', nk, hd, 'chest'); bone('head', hd, hd + [0, .22, 0], 'neck')
for s, sg in (('L', 1), ('R', -1)):
    sh, el, wr, h, k, a = (J[b + s] for b in ('sh', 'el', 'wr', 'hip', 'kn', 'an'))
    bone('clav' + s, J['clav' + s], sh, 'chest'); bone('uarm' + s, sh, el, 'clav' + s); bone('farm' + s, el, wr, 'uarm' + s); bone('hand' + s, wr, wr + norm(wr - el) * .1, 'farm' + s)
    bone('thigh' + s, h, k, 'hips'); bone('shin' + s, k, a, 'thigh' + s); b = a + [0, -.045, .1]; bone('foot' + s, a, b, 'shin' + s); bone('toe' + s, b, b + [0, 0, .06], 'foot' + s)
NSK = 8
if SKIRT:
    for i in range(NSK):     # skirt or coat: eight chains of two bones around the waist
        a = 2 * np.pi * i / NSK; d = np.array([math.sin(a), 0, math.cos(a)]); p0, p1, p2 = [np.array([0, y, 0]) + d * r for y, r in (((.98, .11), (.52, .20), (.07, .30)) if ROBE else ((.98, .11), (.52, .27), (.07, .41)))]
        bone(f'sk{i}a', p0, p1, 'hips'); bone(f'sk{i}b', p1, p2, f'sk{i}a')

WT = {}
def weigh(o, fn): WT[o.name] = (o, fn)
kd = KDTree(len(tP))
for i, p in enumerate(tP): kd.insert(Vector(p), i)
kd.balance()
def near(P, tree, W, k=6, soft=.004):
    """bone weights borrowed from the closest points of another surface"""
    out = np.empty((len(P), W.shape[1]))
    for i, p in enumerate(P):
        h = tree.find_n(Vector(p), k); w = 1 / (np.array([x[2] for x in h]) + soft) ** 2; out[i] = w @ W[[x[1] for x in h]] / w.sum()
    return out
named = lambda W: {b: W[:, i] for i, b in enumerate(BN) if W[:, i].max() > 0}
col = lambda W, *n: sum(W[:, BN.index(x)] for x in n)
def w_body(P): return named(near(P, kd, tW))
def w_head(P):
    # one long even bend from the collar to the jaw
    t = np.clip((P[:, 1] + .25 * np.clip(P[:, 2], 0, 1) - nk[1] + .022) / (hd[1] - nk[1] + .044), 0, 1); n = sm(.42, 1, t); c = 1 - sm(0, .58, t)
    return {'head': n * (1 - c), 'neck': (1 - n) * (1 - c), 'chest': c}
def w_one(b): return lambda P: {b: np.ones(len(P))}
def w_shoe(P):
    L = P[:, 0] > 0; t = sm(J['anL'][2] + .085, J['anL'][2] + .125, P[:, 2]); return {'footL': L * (1 - t), 'toeL': L * t, 'footR': ~L * (1 - t), 'toeR': ~L * t}
def w_skirt(P):
    y = P[:, 1]; up = w_body(P); s = 1 - sm(.86, 1.02, y); lo = 1 - sm(.43, .61, y); a = (np.arctan2(P[:, 0], P[:, 2]) / (2 * np.pi) * NSK) % NSK; i = np.floor(a).astype(int); f = a - i; f = f * f * (3 - 2 * f)
    W = {b: v * (1 - s) for b, v in up.items()}
    for j in range(NSK):
        k = np.where(i == j, 1 - f, 0) + np.where((i + 1) % NSK == j, f, 0); W[f'sk{j}a'] = s * k * (1 - lo); W[f'sk{j}b'] = s * k * lo
    return W

def kdt(P):
    t = KDTree(len(P))
    for i, p in enumerate(P): t.insert(Vector(p), i)
    t.balance(); return t

# ---------------------------------------------------------------- head, face, hands, shoes from the engine
arr = lambda c: (np.array(c['pos']).reshape(-1, 3) * K, np.array(c['idx']).reshape(-1, 3))
SKIN = CH['head']['color']; HAIR = '#26211f' if MAN else '#1f1b1c'
HD = np.load(f'{OUT}/{BODY}_head.npz'); fP, fF, fU = HD['P'], HD['F'], HD['uv']; hP, hF = fP.copy(), fF
E = np.concatenate([fF[:, [i, (i + 1) % 3]] for i in range(3)]); d = np.bincount(E.ravel(), minlength=len(hP))[:, None]; k = .9 * (HD['ears'] > .01)[:, None]
for _ in range(400): q = np.zeros_like(hP); np.add.at(q, E[:, 0], hP[E[:, 1]]); np.add.at(q, E[:, 1], hP[E[:, 0]]); hP += k * (q / d - hP)
hbvh = bvh(hP, hF)      # the skull with its ears flattened, for the hair
HC = np.array([0, hP[:, 1].max() - .115, (hP[:, 2].min() + hP[:, 2].max()) / 2 - .01])     # centre of the skull
o = mk('head', fP, fF, mat('face', SKIN), uv=fU); outward(o); fk = kdt(fP)
mod(o, 'DECIMATE', ratio=5000 / tris(o))
T = fF; t0 = bvh(fP, T); P = verts(o); UVN = np.empty((len(P), 2))      # each point left takes the paint that was under it
for i, p in enumerate(P): q, _, f, _ = t0.find_nearest(Vector(p)); a, b, c = fP[T[f]]; UVN[i] = np.linalg.lstsq(np.c_[[*a, 1], [*b, 1], [*c, 1]], np.array([*q, 1]), rcond=None)[0] @ fU[T[f]]
vi = np.array([l.vertex_index for l in o.data.loops]); o.data.uv_layers[0].data.foreach_set('uv', UVN[vi].ravel()); weigh(o, w_head); FACE = o
# thinning leaves long slivers down the neck, which crease when the head turns: cut them into even rings
import bmesh
b_ = bmesh.new(); b_.from_mesh(FACE.data)
for yc in np.arange(1.452, 1.540, .017):
    e_ = [x for x in b_.edges if min(q.co.z for q in x.verts) < yc < max(q.co.z for q in x.verts) and all(q.co.y > -.055 for q in x.verts)]; f_ = {f for x in e_ for f in x.link_faces}
    bmesh.ops.bisect_plane(b_, geom=list({v for f in f_ for v in f.verts}) + list({x for f in f_ for x in f.edges}) + list(f_), plane_co=(0, 0, yc), plane_no=(0, 0, 1), dist=.0008)
bmesh.ops.triangulate(b_, faces=b_.faces[:]); b_.to_mesh(FACE.data); b_.free(); FACE.data.update()
if not MAN: o = mk('lash', HD['lashP'], HD['lashF'], mat('hair', HAIR)); weigh(o, w_one('head'))
for n, t in (('_upper', 420), ('_sole', 300)):
    nm = ('loafers' if MAN else 'gomusin') + n; p, f = arr(CH[nm]); o = mk(nm, p, f, mat('shoes' if MAN or n == '_upper' else 'shoes', '#2a211d' if MAN else '#f0eee8')); outward(o); mod(o, 'DECIMATE', ratio=t / len(f)); weigh(o, w_shoe)

def skull(az, el):
    az += .0013; d = np.array([math.sin(az) * math.cos(el), math.sin(el), math.cos(az) * math.cos(el)]); h = hbvh.ray_cast(Vector(HC + d * .4), Vector(-d)); return np.array(h[0]) if h[0] else HC + d * .1
def to_height(az, y):
    a, b = -1.2, 1.5
    for _ in range(22):
        m = (a + b) / 2
        if skull(az, m)[1] < y: a = m
        else: b = m
    return (a + b) / 2
def cap(line, lift, name, m, target, groove=None):
    """hair base: the skull above a smooth hairline, lifted gradually so the edge melts into the skin"""
    az = np.arctan2(hP[:, 0], hP[:, 2] - HC[2]); f = hP[:, 1] - line(np.abs(az)); P, F, f = clip(hP, hF, f); d = norm(P - HC); r = lift * sm(0, .035, f) + .0008
    if groove is not None: r = r * groove(P)
    # ears stick out of the skull: hair passes over them instead of following them
    lim = .104 if MAN else .108; P = P + d * r[:, None]; o = mk(name, P, F, m); outward(o); mod(o, 'DECIMATE', ratio=min(1, target / len(F))); weigh(o, w_one('head')); return o

if WHO == 'man':
    # ------------------------------------------------------------ man: short layered hair
    H = mat('hair', HAIR); top = hP[:, 1].max(); brow = 1.703
    key = np.array([0, .5, .85, 1.10, 1.28, 1.42, 1.60, 1.85, 2.4, np.pi]); yl = np.array([1.752, 1.748, 1.735, 1.700, 1.662, 1.660, 1.695, 1.660, 1.602, 1.592])
    line = lambda a: np.interp(a, key, yl)
    cap(line, .010, 'hair_base', H, 1300)
    crown = (np.pi * .93, 1.08)
    def clump(az, yend, w, h, start=0., bend=0., n=9, lift=.004, tip=3.2):
        e = to_height(az, yend); d0 = np.array([math.sin(crown[0]) * math.cos(crown[1]), math.sin(crown[1]), math.cos(crown[0]) * math.cos(crown[1])]); d1 = np.array([math.sin(az) * math.cos(e), math.sin(e), math.cos(az) * math.cos(e)])
        om = math.acos(np.clip(d0 @ d1, -1, 1)); pts, nr = [], []
        for t in np.linspace(start, 1, n):
            d = (math.sin((1 - t) * om) * d0 + math.sin(t * om) * d1) / math.sin(om); a = math.atan2(d[0], d[2]) + bend * t * t; el = math.asin(np.clip(d[1], -1, 1)); p = skull(a, el); u = norm(p - HC)
            pts.append(p); nr.append(u)
        pts, nr = np.array(pts), np.array(nr); t = np.linspace(0, 1, n); T = norm(np.gradient(pts, axis=0)); sd = norm(np.cross(T, nr))
        wd = w * np.clip(.35 + 2.6 * t, 0, 1) * (1 - t ** tip) + .0012; ht = h * np.sin(np.pi * np.clip(t * .82 + .16, 0, 1)) ** .7 + lift * (1 - .6 * t)
        P = np.stack([pts - sd * wd[:, None] + nr * (lift * .3), pts - sd * wd[:, None] * .5 + nr * (ht * .82)[:, None], pts + nr * ht[:, None], pts + sd * wd[:, None] * .5 + nr * (ht * .82)[:, None], pts + sd * wd[:, None] + nr * (lift * .3)], 1)
        return loft(P, cap=False, closed=False)
    PP, FF, k = [], [], 0
    def add(*a, **q):
        global k
        p, f = clump(*a, **q); PP.append(p); FF.extend([tuple(i + k for i in x) for x in f]); k += len(p)
    j = lambda s: rng.uniform(-s, s)
    for a in np.linspace(-np.pi, np.pi, 21)[:-1]:                       # lower layer, ends just past the hairline
        A = abs(a); y = line(A) - (.012 if A < 1 else .004); add(a + j(.04), y + j(.004), .026, .015, start=.25, bend=j(.06))
    for a in np.linspace(-np.pi, np.pi, 17)[:-1]:                       # middle layer
        A = abs(a); add(a + j(.07), max(line(A) + .028, 1.70) + j(.008), .031, .023, start=.12, bend=.10 + j(.06))
    for a in np.linspace(-np.pi, np.pi, 12)[:-1]:                       # top layer gives height
        add(a + j(.1), 1.768 + j(.008), .034, .029, start=.0, bend=.14 + j(.08))
    for s in (-1, 1):                                                 # sideburns, in front of the ears
        for a, y in ((1.20, 1.668), (1.30, 1.650), (1.40, 1.656)): add(s * a, y, .010, .007, start=.62, bend=j(.02), lift=.003)
    for a, y, b in ((-.94, 1.688, -.12), (-.70, 1.694, -.26), (-.47, 1.690, -.34), (-.25, 1.699, -.38), (-.04, 1.710, -.32), (.36, 1.712, .24), (.60, 1.698, .30), (.86, 1.690, .18)):   # fringe opening a little left of centre
        add(a - b * .45, y + j(.004), .029, .027, start=.3, bend=b, n=13, tip=4)
    o = mk('hair', np.concatenate(PP), FF, H); weigh(o, w_one('head'))
    for s in (-1, 1): pass
else:
    # ------------------------------------------------------------ hanbok hair: drawn back from a smooth hairline; a long braid (daenggi meori) or, once grown up, a bun with a pin (woman) or a topknot (man)
    H = mat('hair', HAIR); key = np.array([0, .35, .8, 1.15, 1.4, 1.75, 2.3, np.pi]); yl = np.array([1.742, 1.733, 1.708, 1.672, 1.640, 1.612, 1.565, 1.548]); yl = yl + (np.interp(key, [0, 1.15, 1.75, np.pi], [.010, .018, .030, .022]) if MAN else 0); line = lambda a: np.interp(a, key, yl); HA, HB = mat('hair_a', HAIR), mat('hair_b', HAIR)
    def groove(P):
        part = 1 - .45 * np.exp(-(P[:, 0] / .0045) ** 2) * sm(-.06, .0, P[:, 2]); a = np.arctan2(np.abs(P[:, 0]), (P[:, 1] - 1.60)); comb = 1 + .10 * np.sin(a * 46 + P[:, 2] * 40); return part * comb
    cap(line, .013, 'hair_base', H, 2600, groove)
    for s in (() if MAN else (-1, 1)):      # fine loose hair in front of the ears
        for a0, y0, y1, w in ((1.03, 1.688, 1.604, .0046),):
            t = np.linspace(0, 1, 8); q = np.array([skull(s * (a0 + .13 * u * u), to_height(s * a0, y0 + (y1 - y0) * u)) for u in t]); q += norm(q - HC) * (.0035 - .0015 * t)[:, None]; o = strip(q, w * (1 - .85 * t ** 2), np.tile([0, 0, 1.], (8, 1)), .001, 'hair', H); weigh(o, w_one('head'))
    t = np.linspace(.0, 1, 16); e0 = to_height(0, line(0) - .005); pt = np.array([skull(0, e0 + (1.55 - e0) * u) for u in t]); pn = norm(pt - HC)      # the parting: a thin line of scalp from the hairline to the crown
    o = strip(pt + pn * (.0012 + .0113 * sm(0, .035, pt[:, 1] - line(0)))[:, None], .0013 * np.clip(2.2 * (1 - t), 0, 1) + .0002, np.tile([1., 0, 0], (16, 1)), .0012, 'parting', mat('skin_a' if MAN else 'skin', SKIN)); weigh(o, w_one('head'))
    n = 15; PP, FF, k = [], [], 0; yb = np.linspace(1.05, 1.60, 24); zb = np.array([tP[(np.abs(tP[:, 1] - q) < .02) & (np.abs(tP[:, 0]) < .05), 2].min(initial=0) for q in yb])
    def sp(t):
        y = 1.592 - .517 * t; z = -.110 - .012 * math.sin(np.pi * t) + .012 * t; return np.array([0, y, min(z, np.interp(y, yb, zb) - .046) if MAN and y < 1.50 else z])
    for i in range(n):
        for s in (-1, 1):
            t = (i + (.5 if s > 0 else 0)) / n; c = sp(t); r = .0205 * (1 - .45 * t); a, b = np.meshgrid(np.linspace(0, 2 * np.pi, 9)[:-1], np.linspace(0, np.pi, 6)); q = np.stack([np.sin(b) * np.cos(a) * r * .80, np.cos(b) * r * 1.55, np.sin(b) * np.sin(a) * r * .85], -1)
            th = s * .62; q = np.stack([q[..., 0] * math.cos(th) - q[..., 1] * math.sin(th), q[..., 0] * math.sin(th) + q[..., 1] * math.cos(th), q[..., 2]], -1) + c + [s * r * .48, 0, 0]
            p, f = loft(q, cap=False); PP.append(p); FF += [tuple(x + k for x in y) for y in f]; k += len(p)
    w_braid = lambda P: (lambda h: {'head': h * .8, 'neck': h * .2, 'chest': 1 - h})(sm(1.34, 1.56, P[:, 1]))
    o = mk('hair_braid', np.concatenate(PP), FF, HA); outward(o); weigh(o, w_braid)
    RB = mat('ribbon_a', '#b3323c'); e = sp(1.0)
    for x, w, L, z in ((-.013, .013, .17, 0), (.013, .013, .19, .004)):
        t = np.linspace(0, 1, 7); path = np.c_[x * (.4 + t), e[1] + .015 - L * t, e[2] - .012 - z - .006 * np.sin(t * 5)]; o = strip(path, w * (.55 + .45 * t), np.tile([-1., 0, 0], (7, 1)), -.002, 'ribbon', RB); o.data.materials[0].use_backface_culling = False; weigh(o, w_braid)
    p, f = loft([ell(e[1] + .025 - y, .015, .013, .013, 12, 0, e[2]) for y in (0, .012, .024)]); o = mk('ribbon_knot', p, f, RB); weigh(o, w_braid)

    if not MAN:      # married: a low bun at the nape, a long pin through it
        c = np.array([0, 1.578, -.128]); a = np.linspace(0, 2 * np.pi, 22, endpoint=False); q = []
        for u in np.linspace(0, np.pi, 11): r = math.sin(u); q.append(np.c_[np.cos(a) * r * .040 * (1 + .05 * np.cos(a * 2 + 1)), np.sin(a) * r * .029, np.full(22, -math.cos(u) * .024)] * (1 + .045 * np.cos(a * 5 + u * 3))[:, None] + c)
        p, f = loft(q, cap=False); o = mk('hair_bun', p, f, HB); outward(o); weigh(o, w_one('head'))
        p, f = loft([np.c_[np.full(8, x), .0033 * k * np.sin(np.linspace(0, 2 * np.pi, 8, endpoint=False)), .0033 * k * np.cos(np.linspace(0, 2 * np.pi, 8, endpoint=False))] + c + [0, .006 + x * .10, -.004] for x, k in ((-.058, .2), (-.056, 1), (.042, 1), (.047, 2.0), (.054, 2.0), (.057, .3))]); o = mk('hair_pin', p, f, mat('pin_b', '#cdd6cf')); outward(o); weigh(o, w_one('head'))
    else:            # grown men: a topknot, and the black headband (mangeon) that holds the hairline
        y1 = hP[:, 1].max(); c = np.array([0, y1 - .004, HC[2] + .004]); p, f = loft([ell(c[1] + y, r, r, r, 14, 0, c[2]) for y, r in ((0, .030), (.010, .021), (.016, .015), (.024, .016), (.034, .0185), (.046, .0175), (.054, .011), (.057, .003))]); o = mk('hair_knot', p, f, HB); outward(o); weigh(o, w_one('head'))
        az = np.linspace(-np.pi, np.pi, 49); y = np.interp(np.abs(az), [0, .6, 1.1, 1.5, 2.2, np.pi], [1.747, 1.745, 1.735, 1.716, 1.680, 1.662]); q = np.array([[skull(a, to_height(a, b + d)) for d in (-.013, -.0125, .0125, .013)] for a, b in zip(az, y)]); q += norm(q - HC) * np.array([.0005, .0030, .0135, .0120])[None, :, None]
        p, f = loft(q, cap=False, closed=False); o = mk('hairband', p, f, mat('band_b', '#1b1716')); outward(o); weigh(o, w_one('head'))

# ---------------------------------------------------------------- cloth cut from the body surface
def nrm(P, F):
    N = np.zeros((len(P), 3)); n = np.cross(P[F[:, 2]] - P[F[:, 0]], P[F[:, -1]] - P[F[:, 1]])
    for i in range(F.shape[1]): np.add.at(N, F[:, i], n)
    return norm(N)
def edges(F): e = np.concatenate([np.c_[F[:, i], F[:, (i + 1) % F.shape[1]]] for i in range(F.shape[1])]); e = np.unique(np.sort(e, 1), axis=0); return e[e[:, 0] != e[:, 1]]
def lap(A, E, it=1, k=.5, hold=None):
    A = A.astype(float).copy(); d = np.bincount(E.ravel(), minlength=len(A))[:, None].clip(1)
    for _ in range(it):
        s = np.zeros_like(A); np.add.at(s, E[:, 0], A[E[:, 1]]); np.add.at(s, E[:, 1], A[E[:, 0]]); s = s / d - A
        A += k * (s if hold is None else s * hold[:, None])
    return A
def take(m):
    """the part of the smooth body surface whose points satisfy m"""
    F = tF[m[tF].all(1)]; u, i = np.unique(F, return_inverse=True); return tP[u], i.reshape(-1, 4), tW[u]
def drape(P, F, off, it, cap=np.inf):
    """lift the cloth off the body, then pull it taut along the normals: it may bridge hollows but never sink closer than its own offset"""
    N, E = nrm(P, F), edges(F); N = norm(lap(N, E, 10)); Q = P + N * off[:, None]
    for _ in range(it):
        Q = P + N * np.maximum(((lap(Q, E, 1, .6) - P) * N).sum(1).clip(None, np.maximum(cap, off)), off)[:, None]
    return Q
def tailor(P, F, W, f):
    """trim exactly along f = 0; bone weights are carried along"""
    T = np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]]); T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]
    A, T, _ = clip(np.c_[P, W], T, f)
    keep = np.ones(len(A), bool); r = np.arange(len(A)); t = KDTree(len(A))         # weld slivers left by the cut
    for i, p in enumerate(A): t.insert(Vector(p[:3]), i)
    t.balance()
    for i in range(len(A)):
        if keep[i]:
            for _, j, _ in t.find_range(Vector(A[i, :3]), .0016):
                if j > i and keep[j]: r[j] = i; keep[j] = False
    T = r[T]; T = T[(T[:, 0] != T[:, 1]) & (T[:, 1] != T[:, 2]) & (T[:, 0] != T[:, 2])]; _, n_, c_ = np.unique(np.sort(T, 1), axis=0, return_index=True, return_counts=True); T = T[np.sort(n_[c_ == 1])]; u, i = np.unique(T, return_inverse=True); return A[u, :3], i.reshape(-1, 3), A[u, 3:]
def side(P, F):
    """which leg a point belongs to (0 = the middle seam). Thighs touch, so a few points of one lie past the midline: below the crotch the leg is found by walking up the mesh from the knee"""
    s_ = np.where(np.abs(P[:, 0]) >= 1e-3, np.sign(P[:, 0]), 0.); E = edges(F); y = P[:, 1]; own = np.where(y < .55, np.sign(P[:, 0]), 0.)
    for top in np.arange(.56, .7971, .006):
        for _ in range(3):
            q = np.zeros(len(P)); np.add.at(q, E[:, 0], own[E[:, 1]]); np.add.at(q, E[:, 1], own[E[:, 0]]); own = np.where((own == 0) & (y < top), np.sign(q), own)
    return np.where((y < .797) & (own != 0), own, s_)
def garment(name, P, F, W, m, w=.012, inn=.0035):
    """mesh with its edges folded inward; returns the object, plus a surface and weights for trims to follow"""
    N = nrm(P, F); c = {}
    for t in F:
        for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): c[(a, b)] = 1
    e = [(a, b) for a, b in c if (b, a) not in c]; v = sorted({x for q in e for x in q}); ix = {x: i for i, x in enumerate(v)}; n = len(P)
    inner = lap(P, edges(F), 3)[v]; d = norm(inner - P[v]); A = P[v] - N[v] * inn; B_ = A + d * w * .5
    k = len(v); Q = np.concatenate([P, A, B_]); G_ = [tuple(t) for t in F]
    for a, b in e: i, j = ix[a], ix[b]; G_ += [(b, a, n + i, n + j), (n + j, n + i, n + k + i, n + k + j)]
    WW = np.concatenate([W, W[v], W[v]]); o = mk(name, Q, G_, m); weigh(o, lambda P_: named(WW))
    t = KDTree(n)
    for i, p in enumerate(P): t.insert(Vector(p), i)
    t.balance(); return o, bvh(P, F), (lambda q: named(near(q, t, W)))
def surf(b, x, y, z0=.5, d=(0, 0, -1)):
    h = b.ray_cast(Vector((x, y, z0)), Vector(d)); return np.array(h[0]) if h[0] else None
def limb(P, s):
    """distance past the shoulder along the straight arm, direction, and offset from the arm's axis"""
    d = norm(J['wr' + s] - J['sh' + s]); q = P - J['sh' + s]; t = q @ d; return t, d, q - t[:, None] * d
def girth(y, h=.02, src=None):
    P = tP[(np.abs(tP[:, 1] - y) < h) & (col(tW, 'uarmL', 'uarmR', 'farmL', 'farmR') < .2)]; return np.abs(P[:, 0]).max(), P[:, 2].max(), P[:, 2].min()
ALEN = np.linalg.norm(J['wrL'] - J['shL'])
for s in 'LR':       # the body's smooth surface stops short of the wrist: draw it out to reach
    t, d, _ = limb(tP, s); k = tW[:, [i for i, b in enumerate(BN) if b in ('uarm' + s, 'farm' + s, 'hand' + s)]].sum(1) > .5; e = t[k].max(); print('sleeve reach', s, round(e / ALEN, 3)); tP += np.outer(k * sm(.6, 1, t / e) * max(0, ALEN * 1.02 - e), d)
ARM = ('uarm', 'farm', 'hand')
armw = lambda W, s: col(W, *(a + s for a in ARM))
NR, NC = .0513 if MAN else .0482, -.022
def neckfit(P, r, y0, y1, W=None):
    """ease the base of the neck into the game head's own round neck"""
    P = P.copy(); q = P[:, [0, 2]] - [0, NC]; l = np.linalg.norm(q, axis=1, keepdims=True); k = sm(y0, y1, P[:, 1])[:, None] * (np.abs(P[:, :1]) < .16); q = q * (1 - k) + q / (l + 1e-9) * r * k; P[:, 0] = q[:, 0]; P[:, 2] = NC + q[:, 1]; return P
SK = mat('skin', SKIN); NT = 1.515 if MAN else 1.478
tP, bP = neckfit(tP, NR, NT - .085, NT - .03), neckfit(bP, NR, NT - .085, NT - .03)

# visible skin: neck with the top of the chest, and the hands
def skin(name, f, n, relax=0):
    F = np.concatenate([bF[:, [0, 1, 2]], bF[:, [0, 2, 3]]]); F = F[(f[F] > 0).any(1)]; u, i = np.unique(F, return_inverse=True); i = i.reshape(-1, 3); i = i[(i[:, 0] != i[:, 1]) & (i[:, 1] != i[:, 2]) & (i[:, 0] != i[:, 2])]
    A, T, _ = clip(np.c_[bP[u], bW[u]], i, f[u]); o = mk(name, A[:, :3], T, SK); act(o)
    o2 = mod(o, 'DECIMATE', ratio=min(1, n / len(T))); t = KDTree(len(bP))
    for k, p in enumerate(bP): t.insert(Vector(p), k)
    t.balance(); 
    def w(P):
        W = named(near(P, t, bW, 4, .001))
        if name != 'neck_skin': return W
        # the neck under the head's own neck must bend exactly like it, or it pokes through when the head turns
        k = sm(nk[1] - .055, nk[1] - .025, P[:, 1]); H = w_head(P); return {b: W.get(b, 0) * (1 - k) + H.get(b, 0) * k for b in {**W, **H}}
    weigh(o, w); return o
y = bP[:, 1]; aw = armw(bW, 'L') + armw(bW, 'R'); CUT = 1.484 if MAN else 1.456; full_ = bP.copy(); q = bP[:, [0, 2]] - [0, NC]; bP[:, [0, 2]] -= q / (np.linalg.norm(q, axis=1, keepdims=True) + 1e-9) * (.007 * sm(1.440, 1.454, y) * (np.abs(q[:, 0]) < .12))[:, None]      # tucked in under the head's own neck
skin('neck_skin', np.where((np.abs(bP[:, 0]) < .125) & (aw < .05), np.minimum(y - (1.37 if MAN else 1.33), CUT - y), -.02), 700); bP = full_
for s in 'LR': skin('hand' + s, np.where(armw(bW, s) > .5, limb(bP, s)[0] - ALEN + .045, -.02), 760)

if WHO == 'man':
    TOP, BOT = mat('top', '#f4f4f0'), mat('bottom', '#30353d')
    # ------------------------------------------------------------ white shirt, worn over the trousers
    P0, F, W = take(tP[:, 1] > .74); m = (col(W, 'thighL', 'thighR') < .9) | (armw(W, 'L') + armw(W, 'R') > .5); arm = armw(W, 'L') + armw(W, 'R')
    y = P0[:, 1]; off = np.interp(y, [.8, 1.0, 1.15, 1.32, 1.42, 1.47], [.025, .026, .020, .013, .008, .008]); al = np.maximum(limb(P0, 'L')[0], limb(P0, 'R')[0]) / ALEN
    off = off * (1 - arm) + arm * np.interp(al, [0, .2, .5, .85, 1.02], [.007, .010, .014, .013, .009]); P = drape(P0, F, off, 70); h = (arm < .3) * (1 - sm(1.02, 1.14, P[:, 1])) * (P[:, 2] < -.02)      # the back falls straight from its fullest point, as one rounded panel
    yy = np.linspace(.80, 1.16, 19); bk = np.array([(lambda m: (P[m, 2].min(), np.abs(P[m, 0]).max()))((np.abs(P[:, 1] - q) < .022) & (arm < .3)) for q in yy]); i = bk[:, 0].argmin(); bk[:i, 0] = bk[i, 0] + .010 * (1 - np.arange(i) / max(i, 1)); zb, xa = np.interp(P[:, 1], yy, bk[:, 0]), np.interp(P[:, 1], yy, bk[:, 1])
    ze = NC - (NC - zb) * (1 - np.clip(np.abs(P[:, 0]) / xa, 0, 1) ** 2.3) ** (1 / 2.3); P[:, 2] += h * np.minimum(0, ze - P[:, 2]); P = lap(P, edges(F), 6, .4, h * (P[:, 1] > .80))
    for s in 'LR': t, d, q = limb(P, s); P -= q * (armw(W, s) * (.20 * sm(.72, .93, t / ALEN) + .29 * sm(-.10, .10, t / ALEN) * (1 - sm(.40, .70, t / ALEN))))[:, None]
    fh = P[:, 1] - (.862 + .020 * np.cos(np.clip(np.abs(P[:, 0]) / .17, 0, 1) * np.pi) * -1); fn = (np.array([0, 1.474, NC]) - P) @ norm(np.array([0, 1., .42])); fw = 1.005 - al
    f = np.where(arm > .5, fw * ALEN, np.where(P[:, 1] > 1.3, fn, fh)); P, F, W = tailor(P, F, W, f)
    shirt, sb, w_top = garment('shirt', P, F, W, TOP); N = nrm(P, F)
    # placket and buttons
    ys = np.linspace(1.432, .850, 17); pl = np.array([surf(sb, 0, q) if surf(sb, 0, q) is not None else [0, q, np.nan] for q in ys]); pl = pl[~np.isnan(pl[:, 2])]; o = strip(pl + [0, 0, .0006], .0135, np.tile([1., 0, 0], (len(pl), 1)), .0024, 'placket', TOP); weigh(o, w_top)
    for q in np.linspace(1.392, .930, 6):
        c = surf(sb, 0, q); p, f = loft([ell(0, r, r, r, 10, p=2) * [1, 0, 1] + [0, h, 0] for r, h in ((.0056, 0), (.0056, .0022), (.0042, .0030))]); p = np.c_[p[:, 0], p[:, 2], p[:, 1]] + c + [0, 0, .0028]; o = mk('button', p, f, mat('button', '#d9d4c8')); outward(o); weigh(o, w_top)
    # chest pocket on the figure's left
    g = np.array([[surf(sb, x, y) + [0, 0, .0022] for x in np.linspace(.050, .112, 6)] for y in np.linspace(1.300, 1.216, 6)]); g[-1, 0, 1] += .008; g[-1, -1, 1] += .008
    e = g.copy(); e[0, :, 2] += .002; e[1:-1, 1:-1, 2] += .0018; p, f = loft(e, cap=False, closed=False); o = mk('pocket', p, [q[::-1] for q in f], TOP); weigh(o, w_top)
    # collar: stand + folded leaf with points, resting on the shirt
    m = 27; a = np.linspace(.20, 2 * np.pi - .20, m); rows_ = []; F1 = np.clip((np.cos(a) + .1) / 1.1, 0, 1); s_, c_ = np.sin(a), np.cos(a); ring = lambda r, y: np.c_[r * s_, y, NC + r * c_]
    y0 = 1.470 - .030 * F1; rows_ += [ring(.0655 + .004 * (1 - F1), y0 - .006), ring(.0625, y0 + .018), ring(.0610, y0 + .034 - .004 * F1), ring(.0655, y0 + .0365 - .004 * F1), ring(.0715, y0 + .028 - .004 * F1), ring(.079 + .004 * F1, y0 + .009 - .012 * F1 ** 2), ring(.0865 + .012 * F1 ** 4, y0 - .008 - .030 * F1 ** 3)]
    q = np.array(rows_)
    for i in range(4, 7):
        for k in range(m):
            h = sb.find_nearest(Vector(q[i, k])); n_ = np.array(h[1]); n_ = n_ * np.sign(n_ @ (np.array(h[0]) - [0, 1.2, NC])); g = (q[i, k] - np.array(h[0])) @ n_
            if g < .005: q[i, k] += n_ * (.005 - g)
    p, f = loft(q, cap=False, closed=False); o = mk('collar', p, f, TOP); weigh(o, lambda P: {'chest': .6 + 0 * P[:, 0], 'neck': .4 + 0 * P[:, 0]})
    # cuffs
    for s in 'LR':
        d = norm(J['wr' + s] - J['sh' + s]); t, _, q = limb(P, s); k = (np.abs(t / ALEN - .97) < .05) & (armw(W, s) > .5); c = J['wr' + s] + q[k].mean(0); r = np.linalg.norm(q[k] - q[k].mean(0), axis=1).max() - .001
        o = mk('cuff', *loft(tube([c - d * .056, c - d * .054, c - d * .02, c + d * .010, c + d * .011, c - d * .012], [r, r + .0022, r + .0020, r + .0018, r - .001, r - .003], 20), cap=False), TOP); outward(o); weigh(o, w_top)
    # ------------------------------------------------------------ trousers
    P0, F, W = take((tP[:, 1] < 1.10) & (tP[:, 1] > .03) & (armw(tW, 'L') + armw(tW, 'R') < .3) & (col(tW, 'toeL', 'toeR') < .5)); off = np.interp(P0[:, 1], [.05, .8, .95, 1.05], [.007, .009, .011, .010]); P = drape(P0, F, off, 14, np.where(P0[:, 1] < .88, off + .003, np.inf))
    x, y = P[:, 0], P[:, 1]; sg = side(P0, F); ax = np.interp(y, [.084, J['knL'][1], .80], [J['anL'][0], J['knL'][0] + .003, .088]); az = np.interp(y, [.084, J['knL'][1], .80], [J['anL'][2] + .012, J['knL'][2] - .004, J['hips'][2] + .004])
    q = np.c_[x - sg * ax, P[:, 2] - az]; l = np.linalg.norm(q, axis=1); u = q / (l[:, None] + 1e-9); R0 = np.interp(y, [.06, .30, .50, .66, .80], [.0665, .0655, .0690, .0770, .084]) * (1 + .05 * u[:, 1] ** 2)
    g = (l + 1e-9); r = np.maximum(l, R0); k = (1 - sm(.68, .82, y)) * sm(.006, .03, np.abs(x)); r = l * (1 - k) + r * k; q = u * r[:, None]; x = q[:, 0] + sg * ax; P = np.c_[np.where((y < .87) & (P[:, 2] < .09), sg * np.maximum(x * sg, np.interp(y, [.74, .80], [.005, .0015])), x), y, q[:, 1] + az]; P = np.where((y < .74)[:, None], lap(P, edges(F), 2, .4), P)
    P, F, W = tailor(P, F, W, np.minimum(1.02 - P[:, 1], P[:, 1] - .064)); f = 1 - sm(.50, .80, P[:, 1]); lx = np.abs(P[:, 0]) - np.interp(P[:, 1], [.084, .49, .8], [J['anL'][0], J['knL'][0] + .003, .09]); P[:, 2] += np.sign(P[:, 2] - np.interp(P[:, 1], [.084, .49, .8], [J['anL'][2] + .012, J['knL'][2], 0])) * .006 * f * np.exp(-(lx / .012) ** 2)
    garment('pants', P, F, W, BOT)
if WHO != 'man':
    TOP, BOT = mat('top', '#f3eee2'), mat('bottom', '#7f2b3c'); WHITE, RIB = mat('collar_white', '#ffffff'), mat('ribbon', '#b3323c')
    # ------------------------------------------------------------ jeogori: wide sleeves with a curved underside (baerae); short on women, over the hips on men; the long coat (durumagi) starts the same way
    DY = .037 if MAN else 0; RN = .0615 if MAN else .0585; HEM = 1.000 if ROBE else .905 if HMAN else 1.222; P0, F, W = take(tP[:, 1] > (.80 if HMAN else .9)); arm = armw(W, 'L') + armw(W, 'R'); y = P0[:, 1]; al = np.maximum(limb(P0, 'L')[0], limb(P0, 'R')[0]) / ALEN
    off = (np.interp(y, [.85, 1.05, 1.25, 1.36, 1.43, 1.475], np.array([.034, .036, .027, .017, .011, .009]) + (np.array([.014, .012, .008, .004, .002, .001]) if ROBE else 0)) if HMAN else np.interp(y, [1.1, 1.25, 1.35, 1.40, 1.44], [.026, .022, .013, .009, .008])) * (1 - arm) + arm * np.interp(al, [0, .3, .6, 1.02], [.011, .015, .015, .012]); P = drape(P0, F, off, 60 if HMAN else 30)
    for s in 'LR':
        t, d, q = limb(P, s); t = t / ALEN; dn = np.array([0, -1., 0]); dn = norm(dn - d * (dn @ d)); c = norm(q) @ dn; P += dn * (armw(W, s) * np.interp(t, [0, .12, .3, .5, .68, .86, 1.0], [0, .016, .050, .078, .088, .088, .080] if ROBE else [0, .014, .040, .058, .062, .056, .044] if HMAN else [0, .012, .040, .058, .056, .036, .020]) * sm(-.35, .9, c))[:, None]
    E_ = edges(F); P = lap(P, E_, 3, .4, arm); full = bvh(P, np.concatenate([F[:, :3], F[:, [0, 2, 3]]]))
    fn = np.minimum((np.array([0, 1.450 + DY, NC]) - P) @ norm(np.array([0, 1., .30])), np.where(P[:, 2] > NC + .02, np.abs(P[:, 0]) - (P[:, 1] - 1.362 - DY) * .72, 1.)); f = np.where(arm > .5, (1.01 - al) * ALEN, np.where(P[:, 1] > 1.32, fn, P[:, 1] - HEM + .010 * np.clip(-P[:, 2] * 10, 0, 1))); P, F, W = tailor(P, F, W, f)
    if ROBE:      # the coat hangs on from the waist as one surface: the lower edge is drawn out row by row
        c = {}
        for t in F:
            for a, d in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): c[(a, d)] = 1
        e = [(a, d) for a, d in c if (d, a) not in c and P[a, 1] < HEM + .012 and P[d, 1] < HEM + .012 and abs(P[a, 0]) < .3]; v = sorted({x for q in e for x in q}); ix = {x: i for i, x in enumerate(v)}; top = P[v]; an = np.arctan2(top[:, 0], top[:, 2] + .010); prev = np.array(v); add, faces_ = [], []; ys = np.linspace(HEM, .235, 15)[1:]
        for r_, y_ in enumerate(ys):
            u = (HEM - y_) / (HEM - .235); fold = (.002 + .010 * u) * (np.cos(an * 7 + .6) + .4 * np.cos(an * 12)); rx, rf, rb = np.interp(y_, [.235, .60, .80, 1.0], [.318, .254, .214, .182]), np.interp(y_, [.235, .60, .80, 1.0], [.282, .222, .184, .152]), np.interp(y_, [.235, .60, .80, 1.0], [.276, .222, .188, .160]); rz = np.where(np.cos(an) > 0, rf, rb)
            rad = 1 / np.sqrt((np.sin(an) / rx) ** 2 + (np.cos(an) / rz) ** 2) + fold; tgt = np.c_[np.sin(an) * rad, np.full(len(an), y_), np.cos(an) * rad - .010]; k = sm(0, .42, u); q = top.copy(); q[:, 1] = y_; q = q * (1 - k) + tgt * k; new = len(P) + len(add) * len(v) + np.arange(len(v)); add.append(q)
            faces_ += [(prev[ix[d]], prev[ix[a]], new[ix[a]]) for a, d in e] + [(prev[ix[d]], new[ix[a]], new[ix[d]]) for a, d in e]; prev = new
        q = np.concatenate(add); P = np.concatenate([P, q]); F = np.concatenate([F, np.array(faces_)]); W = np.concatenate([W, np.repeat(near(top, kd, tW)[None], len(ys), 0).reshape(-1, W.shape[1])]); P = np.where((np.abs(P[:, 1] - HEM) < .07)[:, None], lap(P, edges(F), 4, .5), P)
    jg, jb, w_top = garment('coat' if ROBE else 'jeogori', P, F, W, TOP)
    if ROBE:
        w0_ = WT[jg.name][1]
        def w_coat(P_): A, B2 = w0_(P_), w_skirt(P_); k = (P_[:, 1] < 1.02) & (sum(v for b, v in A.items() if b[:-1] in ARM) < .3); return {b: np.where(k, B2.get(b, 0), A.get(b, 0)) for b in {**A, **B2}}
        weigh(jg, w_coat)
    # collar (git) crossing over the chest, white edge (dongjeong) on it
    def band(off, w, lift, name, m, t1):
        for sg, l2, y1 in ((-1, 0., 1.290), (1, .0026, 1.262)):      # the figure's left front lies over the right
            q = []
            for t in np.linspace(0, t1, 30):
                if t < .5: a = np.pi * (1 - t / .5 * .70); p = [sg * math.sin(a) * RN, 1.450 + DY - .30 * math.cos(a) * RN - .010 * sm(.3, .5, t), NC + math.cos(a) * RN]
                else: u = (t - .5) / .5; y = 1.428 + DY + (y1 - 1.428) * u; x = sg * (y - 1.362 - DY) * .72 * (1 if y > 1.362 + DY else .45); h = full.ray_cast(Vector((x, y, .5)), Vector((0, 0, -1))); p = [x, y, h[0][2]]
                q.append(p)
            q = np.array(q)
            for _ in range(4): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
            n_ = np.array([np.array(full.find_nearest(Vector(p))[1]) for p in q]); n_ *= np.sign((n_ * (q - [0, 1.36 + DY, NC - .03])).sum(1, keepdims=True)); T = norm(np.gradient(q, axis=0))
            for _ in range(4): n_[1:-1] = (n_[:-2] + 2 * n_[1:-1] + n_[2:]) / 4
            sd = norm(np.cross(n_, T)); sd *= np.sign(sd[18, 0] * sg); n_ = norm(np.cross(T, sd)); n_ *= np.sign(n_[18, 2]); c = q + sd * off
            c = np.array([(lambda h: p + n_[i] * max(0, .0005 - (p - np.array(h[0])) @ n_[i]))(full.find_nearest(Vector(p))) for i, p in enumerate(c)]) + n_ * (lift + l2)
            R = np.stack([c - sd * w - n_ * lift * .7, c - sd * w * .85 + n_ * .0015, c + sd * w * .85 + n_ * .0015, c + sd * w - n_ * lift * .7], 1); p, f = loft(R, cap=False, closed=False); o = mk(name, p, f, m); weigh(o, w_top)
    band(.0120, .0150, .0030, 'git', TOP, 1.0); band(.0035, .0060, .0062, 'dongjeong', WHITE, .84)
if WHO == 'woman':
    # ------------------------------------------------------------ chima: pleats from a band under the jeogori
    GX = {y: girth(y) for y in (1.28, 1.25, 1.21, 1.12, 1.03)}; w0 = lambda y, e: (GX[y][0] + e, GX[y][1] + .010 + e, -GX[y][2] - .010 + e); cz = -.010
    PL = 28; rr = rows([(1.250, *w0(1.25, .004), 0), (1.205, *w0(1.21, .007), .0015), (1.12, *(max(a, b) for a, b in zip(w0(1.12, .014), (.150, .128, .122))), .0035), (.97, .205, .180, .175, .006), (.75, .272, .245, .240, .009), (.50, .340, .315, .312, .012), (.25, .392, .372, .370, .015), (.055, .425, .405, .405, .017)], 26); R = []; na = 112
    for y, a, b, c, w in rr:
        q = ell(y, a, b, c, na, cz=cz, p=2.05); an = np.linspace(0, 2 * np.pi, na, endpoint=False); fd = norm(q - [0, y, cz]); R.append(q + fd * (w * (np.cos(an * PL) + .35 * np.cos(an * 9 + 1)))[:, None])
    p, f = loft(R, cap=False); ch = mk('chima', p, f, BOT); outward(ch); cb = bvh_of(ch); rim(ch, inn=.005); weigh(ch, w_skirt)
    # ribbon (goreum): a small knot with one loop and two long tails over the chima
    kx, ky = -.030, 1.266; k0 = surf(jb, kx, ky); front = lambda x, y: max([h[2] for h in (surf(jb, x, y), surf(cb, x, y)) if h is not None] or [.1])
    for dx, L, w in ((-.012, .40, .0155), (.018, .34, .0155)):
        t = np.linspace(0, 1, 15); q = np.array([[kx + dx * (.3 + 1.4 * u), ky - L * u, front(kx + dx * (.3 + 1.4 * u), ky - L * u)] for u in t]); q[:, 2] = np.maximum.accumulate(q[:, 2]) + .006; o = strip(q, w * (.55 + .45 * sm(0, .25, t)), np.tile([1., 0, 0], (15, 1)), .0016, 'goreum', RIB); weigh(o, w_skirt)
    t = np.linspace(0, 2 * np.pi, 15); q = np.c_[kx + .034 + .034 * np.cos(t + np.pi), ky + .006 + .011 * np.sin(t), np.full(15, k0[2] + .010)]; o = strip(q, .0125, np.c_[0 * t, .35 + 0 * t, 1 + 0 * t], .001, 'goreum_loop', RIB); weigh(o, w_top)
    p, f = loft([ell(ky + y, r, r * .8, r * .5, 12, kx, k0[2] + .008) for y, r in ((-.013, .008), (-.008, .013), (.004, .0135), (.012, .009))]); o = mk('goreum_knot', p, f, RIB); outward(o); weigh(o, w_top)
    # white under-trousers seen when the skirt lifts
    P0, F, W = take((tP[:, 1] < 1.0) & (tP[:, 1] > .03) & (armw(tW, 'L') + armw(tW, 'R') < .3) & (col(tW, 'toeL', 'toeR') < .5)); P = drape(P0, F, np.full(len(P0), .008), 6); P[:, 0] = np.where(P[:, 1] < .8, np.sign(P[:, 0]) * np.maximum(np.abs(P[:, 0]), .003), P[:, 0]); garment('sokbaji', *tailor(P, F, W, np.minimum(.58 - P[:, 1], P[:, 1] - .05)), mat('under', '#f4f1ea'))

if HMAN:
    # ribbon ties of the same cloth, at the figure's right breast
    kx, ky = -.034, 1.262; front = lambda x, y: (surf(jb, x, y) if surf(jb, x, y) is not None else np.array([x, y, .12]))[2]
    for dx, L, w in ((-.010, .30 if ROBE else .20, .0135), (.016, .25 if ROBE else .165, .0135)):
        t = np.linspace(0, 1, 13); q = np.array([[kx + dx * (.3 + 1.4 * u), ky - L * u, front(kx + dx * (.3 + 1.4 * u), ky - L * u)] for u in t]); q[:, 2] = np.maximum.accumulate(q[:, 2] - .02 * t) + .02 * t + .008; o = strip(q, w * (.55 + .45 * sm(0, .25, t)), np.tile([1., 0, 0], (13, 1)), .0016, 'goreum', TOP); weigh(o, w_top)
    z = front(kx, ky); t = np.linspace(0, 2 * np.pi, 13); q = np.c_[kx + .028 + .028 * np.cos(t + np.pi), ky + .005 + .010 * np.sin(t), np.full(13, z + .012)]; o = strip(q, .0110, np.c_[0 * t, .35 + 0 * t, 1 + 0 * t], .001, 'goreum_loop', TOP); weigh(o, w_top)
    p, f = loft([ell(ky + y, r, r * .8, r * .5, 10, kx, z + .006) for y, r in ((-.012, .007), (-.007, .0115), (.004, .012), (.011, .008))]); o = mk('goreum_knot', p, f, TOP); outward(o); weigh(o, w_top)
    # ------------------------------------------------------------ baji: very full trousers, gathered and tied at the ankle, white socks (beoseon) below
    P0, F, W = take((tP[:, 1] < 1.10) & (tP[:, 1] > .03) & (armw(tW, 'L') + armw(tW, 'R') < .3) & (col(tW, 'toeL', 'toeR') < .5)); off = np.interp(P0[:, 1], [.05, .8, .95, 1.05], [.007, .016, .018, .012]); P = drape(P0, F, off, 14, np.where(P0[:, 1] < .88, off + .003, np.inf))
    x, y = P[:, 0], P[:, 1]; sg = side(P0, F); ax = np.interp(y, [.084, J['knL'][1], .80], [J['anL'][0], J['knL'][0] + .006, .096]); az = np.interp(y, [.084, J['knL'][1], .80], [J['anL'][2] + .008, J['knL'][2] - .004, J['hips'][2] + .004])
    q = np.c_[x - sg * ax, P[:, 2] - az]; l = np.linalg.norm(q, axis=1) + 1e-9; u = q / l[:, None]; an = np.arctan2(u[:, 0] * sg, u[:, 1]); R0 = np.interp(y, [.100, .118, .135, .165, .22, .34, .50, .66, .80], [.050, .046, .049, .078, .097, .106, .108, .108, .100]) * (1 + .05 * np.cos(an * 9 + 1) * np.interp(y, [.12, .16, .30, .45], [1, 1, .35, 0]))
    k = (1 - sm(.70, .86, y)) * sm(.004, .02, np.abs(x)); r = l * (1 - k) + np.where(y < .30, R0, np.maximum(l, R0)) * k; q = u * r[:, None]; x = q[:, 0] + sg * ax; P = np.c_[np.where(y < .87, sg * np.maximum(x * sg, np.interp(y, [.74, .80], [.005, .004])), x), y, q[:, 1] + az]; P = np.where(((y < .74) & (y > .17))[:, None], lap(P, edges(F), 2, .4), P)
    P[:, 0] = np.where((y < .785) & (sg != 0), sg * np.maximum(P[:, 0] * sg, .004), P[:, 0]); own = 1 - sm(.775, .85, y); W = W.copy()
    for b in ('thigh', 'shin', 'foot', 'toe'):      # below the crotch a point follows its own leg only: borrowed weight pulls it across as a strand
        l_, r_ = BN.index(b + 'L'), BN.index(b + 'R'); a = np.where(sg > 0, W[:, r_], 0) * own; c = np.where(sg < 0, W[:, l_], 0) * own; W[:, l_] += a - c; W[:, r_] += c - a
    garment('baji', *tailor(P, F, W, np.minimum((.74 if ROBE else 1.03) - P[:, 1], P[:, 1] - .104)), BOT)      # nothing under the coat's seat: it would come through when he bows
    TIE = mat('tie', '#4a5a8a'); SOCK = mat('under', '#f4f1ea')
    for s in 'LR':
        c = np.array([J['an' + s][0], 0, J['an' + s][2] + .008]); p, f = loft([ell(yy, r, r, r, 18, c[0], c[2], 2) for yy, r in ((.1085, .046), (.1100, .0565), (.1240, .0565), (.1260, .047))], cap=False); o = mk('daenim', p, f, TIE); outward(o); weigh(o, lambda P_, s=s: {'shin' + s: np.ones(len(P_))})
    P0, F, W = take((tP[:, 1] < .17) & (tP[:, 1] > .02) & (col(tW, 'toeL', 'toeR') < .5)); garment('sock', *tailor(drape(P0, F, np.full(len(P0), .0045), 4), F, W, np.minimum(.128 - P0[:, 1], P0[:, 1] - .035)), SOCK)

# ---------------------------------------------------------------- a slightly bigger head with rounder cheeks: cuter, and the face reads from further away
def grow(p):
    p = np.array(p, float); c = np.array([0, 1.535, -.02]); w = sm(1.495, 1.545, p[:, 1])[:, None]; puff = (.030 if MAN else .055) * np.exp(-((p[:, 1] - 1.598) / .024) ** 2) * sm(.02, .07, np.abs(p[:, 0])) * sm(-.02, .03, p[:, 2]); p[:, 0] *= 1 + puff
    p = p + (p - c) * w * (.065 if MAN else .075); p[:, 1] -= NECK * np.clip((p[:, 1] - 1.44) / (1.54 - 1.44), 0, 1); return p
for o in PARTS:
    if o.name.startswith(('head', 'hair', 'lash', 'parting')): setv(o, grow(verts(o)))
fk = kdt(grow(fP)); HC[1] -= NECK

# ---------------------------------------------------------------- shading in the folds, stored on the vertices
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = 24
S.world = bpy.data.worlds.new('w'); S.world.light_settings.distance = .12
for o in PARTS:
    a = o.data.color_attributes.new('Col', 'BYTE_COLOR', 'POINT'); o.data.color_attributes.active_color = a; o.data.color_attributes.render_color_index = 0
bpy.ops.object.select_all(action='DESELECT')
for o in PARTS: o.select_set(True)
C.view_layer.objects.active = PARTS[0]
bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
for o in PARTS:
    a = o.data.color_attributes['Col']; n = len(o.data.vertices); c = np.empty(n * 4); a.data.foreach_get('color', c); c = c.reshape(-1, 4); E = np.empty(len(o.data.edges) * 2, int); o.data.edges.foreach_get('vertices', E); E = E.reshape(-1, 2); v = c[:, 0]
    for _ in range(3):
        s_, d_ = v.copy(), np.ones(n); np.add.at(s_, E[:, 0], v[E[:, 1]]); np.add.at(s_, E[:, 1], v[E[:, 0]]); np.add.at(d_, E[:, 0], 1); np.add.at(d_, E[:, 1], 1); v = s_ / d_
    lo = .93 if o.name.startswith(('head', 'placket', 'pocket', 'collar', 'button', 'git', 'dongjeong', 'goreum', 'cuff', 'neck')) else .80 if o.name.startswith('hand') else .66; lo = lo + (np.maximum(lo, .95) - lo) * sm(1.33, 1.40, verts(o)[:, 1]) * (np.abs(verts(o)[:, 0]) < .13); v = lo + (1 - lo) * np.clip(v / .85, 0, 1); c = np.c_[v, v, v, np.ones(n)]      # no baked shadow round the collar: it showed as a ragged brown patch beside the neck
    if o.name.startswith('parting'): P = verts(o); c[:, :3] = np.interp(P[:, 2], [.0, .054, .102], [.04, .11, .30])[:, None]      # the parting is a soft line that fades into the hair
    if o == FACE: P = verts(o); k = (sm(.0, .05, P[:, 2]) * sm(hd[1] - .035, hd[1] - .005, P[:, 1]))[:, None]; c[:, :3] += k * (1 - c[:, :3])      # no grey in the face, only under the jaw
    a.data.foreach_set('color', c.ravel())

# the face is painted, so its light should be calm: normals lean towards a plain egg shape
P = verts(FACE); N0 = np.empty(len(P) * 3); FACE.data.vertices.foreach_get('normal', N0); N0 = G(N0.reshape(-1, 3)); egg = norm((P - [0, HC[1] - .03, HC[2] - .02]) / [.9, 1.25, 1.]); ix = [fk.find(Vector(p))[1] for p in P]; k = np.maximum((np.where((np.abs(P[:, 0]) < .013) & (P[:, 1] < 1.64 - NECK), .72, .90) * sm(HC[2] - .02, HC[2] + .05, P[:, 2]) * sm(hd[1] + .01, hd[1] + .05, P[:, 1])), .8 * (HD['ears'][ix] > .01))[:, None]
FACE.data.normals_split_custom_set_from_vertices(B(norm(N0 * (1 - k) + egg * k)).tolist())

# ---------------------------------------------------------------- rig
ar = bpy.data.armatures.new('rig'); R = bpy.data.objects.new('rig', ar); S.collection.objects.link(R); act(R); bpy.ops.object.mode_set(mode='EDIT')
for n, (a, b, p) in BONES.items():
    e = ar.edit_bones.new(n); e.head = Vector(B([a])[0]); e.tail = Vector(B([b])[0]); e.roll = 0
    if p: e.parent = ar.edit_bones[p]
bpy.ops.object.mode_set(mode='OBJECT')
for o, fn in WT.values():
    P = verts(o); W = fn(P); names = list(W); M = np.stack([np.broadcast_to(np.asarray(W[b], float), len(P)) for b in names], 1)
    if M.shape[1] > 4: M = np.where(M >= np.sort(M, 1)[:, -4][:, None], M, 0)
    M = M / np.maximum(M.sum(1, keepdims=True), 1e-9)
    for i, b in enumerate(names):
        g = None
        for v in np.nonzero(M[:, i] > .004)[0]:
            g = g or o.vertex_groups.new(name=b); g.add([int(v)], float(M[v, i]), 'REPLACE')
    m = o.modifiers.new('rig', 'ARMATURE'); m.object = R; o.parent = R
missing = [o.name for o in PARTS if o.name not in WT]; assert not missing, missing

# ---------------------------------------------------------------- one mesh per material, near and far versions
print(WHO, 'bones', len(BONES), {o.name: tris(o) for o in PARTS})
def thin(o, n):
    """bring a part down to about n triangles while it is still on its own, so that no part vanishes into its neighbour"""
    if tris(o) > n: act(o); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = n / tris(o); bpy.ops.object.modifier_move_to_index(modifier='d', index=0); bpy.ops.object.modifier_apply(modifier='d')
def join(parts):
    groups, out = {}, []
    for o in parts: groups.setdefault(o.data.materials[0].name, []).append(o)
    for m, L in groups.items():
        bpy.ops.object.select_all(action='DESELECT')
        for o in L: o.select_set(True)
        C.view_layer.objects.active = L[0]
        if len(L) > 1: bpy.ops.object.join()
        L[0].name = m; out.append(L[0])
    return out
def export(f, objs):
    bpy.ops.object.select_all(action='DESELECT'); R.select_set(True)
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f, use_selection=True, export_yup=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_skins=True, export_animations=False, export_materials='EXPORT')
part = lambda o: o.name.split('.')[0]
NEAR = {'hair': 3000 if MAN else 1700, 'hair_base': 700 if WHO == 'man' else 1400, 'hair_braid': 1100, 'ribbon': 90, 'daenim': 72, 'sock': 260, 'baji': 2600, 'hairband': 288, 'neck_skin': 320, 'handL': 550, 'handR': 550, 'sokbaji': 580, 'button': 28}      # detail nobody sees at arm's length
FAR = {'head': 1000, 'lash': 60, 'hair': 640 if MAN else 300, 'hair_base': 260 if WHO == 'man' else 420, 'hair_braid': 200, 'hair_bun': 60, 'hair_pin': 0, 'hair_knot': 50, 'hairband': 96, 'coat': 1100, 'baji': 600, 'daenim': 24, 'sock': 0, 'neck_skin': 90, 'handL': 110, 'handR': 110, 'shirt': 560, 'pants': 400, 'jeogori': 520, 'chima': 900, 'collar': 90, 'cuff': 60, 'placket': 30, 'pocket': 20, 'button': 0, 'sokbaji': 0, 'git': 60, 'dongjeong': 60, 'goreum': 30, 'goreum_loop': 40, 'goreum_knot': 24, 'parting': 24}
TINY = {'head': 330, 'lash': 0, 'hair': 200 if MAN else 120, 'hair_base': 110 if WHO == 'man' else 150, 'hair_braid': 60, 'hair_bun': 24, 'hair_knot': 20, 'hairband': 32, 'coat': 380, 'baji': 220, 'daenim': 0, 'neck_skin': 0, 'handL': 36, 'handR': 36, 'shirt': 220, 'pants': 150, 'jeogori': 190, 'chima': 300, 'collar': 30, 'cuff': 0, 'placket': 0, 'pocket': 0, 'git': 24, 'dongjeong': 24, 'goreum': 12, 'goreum_loop': 0, 'goreum_knot': 0, 'parting': 8}      # across the street: a person is a finger tall on the screen
def copies(N, d):
    out = []
    for o in PARTS:
        n = N.get(part(o), FAR.get(part(o), 80) and d)
        if n: q = o.copy(); q.data = o.data.copy(); S.collection.objects.link(q); thin(q, n); out.append(q)
    return out
light, tiny = copies(FAR, 80), copies(TINY, 40)
for o in PARTS:
    if part(o) in NEAR: thin(o, NEAR[part(o)])
light, tiny = join(light), join(tiny)
for o in light: o.name = 'far_' + o.name
for o in tiny: o.name = 'tiny_' + o.name
full = join(PARTS)
for k, q in (('near', full), ('far', light), ('tiny', tiny)): export(f'{OUT}/{WHO}_{k}.glb', q)
print('triangles near', sum(tris(o) for o in full), 'far', sum(tris(o) for o in light), 'tiny', sum(tris(o) for o in tiny), 'meshes', len(full)); light += tiny
for o in light: o.hide_set(True); o.hide_render = True
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{WHO}.blend')
