"""Character test bodies: the body, hands, joints and bone weights come from MPFB (see body.py), face, head and shoes from the
game's own character engine (tools/charbake); clothes are cut from the body's surface so every layer bends with it.

  python build.py <bake.json> <man|lady|woman|hman|robe> <out dir>        (needs: pip install bpy, Python 3.13; body.py's <out dir>/<who>.npz and head.py's <out dir>/<who>_head.npz)

man, lady = wardrobes of today's clothes: every top, bottom, hair style and pair of shoes is there once, each under its own tag
(material "top__knit", "hair__bob"), and the game puts a person together from them.  woman = hanbok, hman = men's hanbok (jeogori, baji), robe = long outer coat over baji.
Hanbok materials ending in _a / _b are alternatives the game picks from: woman a = braid, b = bun with a pin; hman and robe a = braid, b = topknot.

Coordinates below are the game's (x = the figure's left, y up, z front); B() turns them into Blender's.
"""
import bpy, bmesh, json, math, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.kdtree import KDTree

BAKE, WHO, OUT = sys.argv[1:4]
LADY = WHO == 'lady'; MODERN = WHO in ('man', 'lady'); BODY = 'woman' if WHO in ('woman', 'lady') else 'man'; HMAN = WHO in ('hman', 'robe'); ROBE = WHO == 'robe'; SKIRT = WHO in ('woman', 'robe', 'lady')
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

PARTS, TAGS = [], {}
class tagged:
    """parts made inside belong to one choice of the wardrobe; kind = what they are an alternative to (top, hair, bottom, shoes)"""
    def __init__(self, tag, kind): self.t, self.k = tag, kind
    def __enter__(self): self.i = len(PARTS)
    def __exit__(self, *a):
        TAGS.setdefault(self.k, []).append(self.t) if self.t not in TAGS.get(self.k, []) else None
        for o in PARTS[self.i:]:
            m = o.data.materials[0]; n = f'{m.name.split("__")[0]}__{self.t}'
            if n not in MATS: MATS[n] = m.copy(); MATS[n].name = n
            o.data.materials[0] = MATS[n]; o['tag'], o['kind'] = self.t, self.k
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
S0 = len(PARTS)
for n, t in (() if MODERN else (('_upper', 420), ('_sole', 300))):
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

def clump(az, yend, w, h, start=0., bend=0., n=9, lift=.004, tip=3.2, crown=(np.pi * .93, 1.08)):
    """one flat, pointed tuft lying on the skull, from the crown to a point given by direction and height"""
    e = to_height(az, yend); d0 = np.array([math.sin(crown[0]) * math.cos(crown[1]), math.sin(crown[1]), math.cos(crown[0]) * math.cos(crown[1])]); d1 = np.array([math.sin(az) * math.cos(e), math.sin(e), math.cos(az) * math.cos(e)])
    om = max(.05, math.acos(np.clip(d0 @ d1, -1, 1))); pts, nr = [], []
    for t in np.linspace(start, 1, n):
        d = (math.sin((1 - t) * om) * d0 + math.sin(t * om) * d1) / math.sin(om); a = math.atan2(d[0], d[2]) + bend * t * t; el = math.asin(np.clip(d[1], -1, 1)); p = skull(a, el); u = norm(p - HC)
        pts.append(p); nr.append(u)
    return tuft(np.array(pts), np.array(nr), w, h, lift, tip)
def tuft(pts, nr, w, h, lift=.004, tip=3.2):
    n = len(pts); t = np.linspace(0, 1, n); T = norm(np.gradient(pts, axis=0)); sd = norm(np.cross(T, nr))
    wd = w * np.clip(.35 + 2.6 * t, 0, 1) * (1 - t ** tip) + .0012; ht = h * np.sin(np.pi * np.clip(t * .82 + .16, 0, 1)) ** .7 + lift * (1 - .6 * t)
    P = np.stack([pts - sd * wd[:, None] + nr * (lift * .3), pts - sd * wd[:, None] * .5 + nr * (ht * .82)[:, None], pts + nr * ht[:, None], pts + sd * wd[:, None] * .5 + nr * (ht * .82)[:, None], pts + sd * wd[:, None] + nr * (lift * .3)], 1)
    return loft(P, cap=False, closed=False)
class Tufts:
    def __init__(self): self.P, self.F, self.k = [], [], 0
    def put(self, pf): p, f = pf; self.P.append(p); self.F += [tuple(i + self.k for i in x) for x in f]; self.k += len(p)
    def add(self, *a, **q): self.put(clump(*a, **q))
    def done(self, name, m, w=None): o = mk(name, np.concatenate(self.P), self.F, m); weigh(o, w or w_one('head')); return o
def fringe(cuts, base, depth, skew=0., open_=0., lift=.017, e_top=.98):
    """the fringe as one sheet, cut into a few broad locks of unequal width with rounded tips. cuts: directions between the locks; base(a): height of the cuts;
    skew: how far each strand runs sideways on its way down"""
    cuts = np.array(cuts, float); A = np.unique(np.round(np.concatenate([np.linspace(a, b, 11) for a, b in zip(cuts[:-1], cuts[1:])]), 5)); R_ = []; T_ = np.linspace(0, 1, 15); sd = np.interp(np.abs(np.linspace(-1, 1, len(A))), [.78, 1], [1, .35])
    for t in T_:
        q = []
        for m, a in enumerate(A):
            n = min(max(int(np.searchsorted(cuts, a, 'right')) - 1, 0), len(cuts) - 2); u = 2 * (a - cuts[n]) / (cuts[n + 1] - cuts[n]) - 1; v = u + .22 * (1 - u * u) * (1 if a > (open_ or 0) else -1); dp = depth[n] if np.ndim(depth) else depth
            ye = base(a) - dp * (1 - abs(v) ** 1.75); a_ = a - skew * (1 - t) ** 1.3 * (np.sign(a - open_) if open_ is not None else 1); e = e_top + (to_height(a_, ye) - e_top) * t; s_ = skull(a_, e)
            l = (.004 + (lift - .004) * sm(.02, .45, t)) * sd[m] + (.0042 * (n % 2) + .002 - .0075 * abs(u) ** 4) * sm(.20, .7, t) - .003 * sm(.75, 1, t); q.append(s_ + norm(s_ - HC) * l)
        R_.append(q)
    R_ = np.array(R_); back_ = R_[::-1][:5] - norm(R_[::-1][:5] - HC) * np.array([.004, .0075, .009, .010, .011])[:, None, None]
    p, f = loft(np.concatenate([R_, back_]), cap=False, closed=False); o = mk('fringe', p, f, H); weigh(o, w_one('head')); return o
j = lambda s: rng.uniform(-s, s)
if WHO == 'man':
    # ------------------------------------------------------------ men: always short at the back
    H = mat('hair', HAIR); key = np.array([0, .5, .85, 1.10, 1.28, 1.42, 1.60, 1.85, 2.4, np.pi]); yl = np.array([1.752, 1.748, 1.735, 1.700, 1.662, 1.660, 1.695, 1.660, 1.602, 1.592])
    line = lambda a: np.interp(a, key, yl); ring = lambda n: np.linspace(-np.pi, np.pi, n + 1)[:-1]
    def sideburns(X, h=.007):
        for s in (-1, 1):
            for a, y in ((1.20, 1.668), (1.30, 1.650), (1.40, 1.656)): X.add(s * a, y, .010, h, start=.62, bend=j(.02), lift=.003)
    with tagged('layer', 'hair'):      # soft layers, fringe opening a little left of centre
        cap(line, .010, 'hair_base', H, 1300); X = Tufts()
        for a in ring(20):
            A = abs(a)
            if A > 1: X.add(a + j(.04), line(A) - .004 + j(.003), .029, .015, start=.25, bend=j(.06), tip=6)
        for a in ring(16):
            A = abs(a)
            if A > .9: X.add(a + j(.07), max(line(A) + .028, 1.70) + j(.006), .034, .021, start=.12, bend=.10 + j(.06), tip=6)
        for a in ring(11): X.add(a + j(.1), 1.768 + j(.006), .038, .025, start=.0, bend=.14 + j(.08), tip=6)
        sideburns(X)
        fringe([-1.06, -.80, -.30, .10, .66, 1.06], lambda a: 1.720 - .026 * abs(a - .10) ** 1.5, [.010, .025, .014, .024, .012], .30, .10)
        X.done('hair', H)
    with tagged('twoblock', 'hair'):   # clipped sides, a longer top falling over them, straight fringe swept to one side
        cap(line, .0065, 'hair_base', H, 1300); X = Tufts()
        for a in ring(18):
            A = abs(a)
            if A > 1.0: X.add(a + j(.05), np.interp(A, [1., 1.6, 2.4, np.pi], [1.738, 1.735, 1.712, 1.700]) + j(.005), .034, .024, start=.05, bend=.05 + j(.05), tip=5)
        for a in ring(12): X.add(a + j(.1), 1.766 + j(.006), .039, .026, start=.0, bend=-.10 + j(.08), tip=6)
        fringe([-1.06, -.78, -.22, .12, .66, 1.08], lambda a: 1.714 + .016 * a - .010 * a * a, [.012, .025, .015, .024, .013], -.36, None, .019)
        X.done('hair', H)
    with tagged('sport', 'hair'):      # cropped, brushed up at the front
        cap(line, .011, 'hair_base', H, 1300); X = Tufts()
        for a in ring(20): A = abs(a); X.add(a + j(.05), max(line(A) + .010, 1.665) + j(.005), .023, .011, start=.35, bend=j(.08))
        for a in ring(13): X.add(a + j(.08), 1.757 + j(.008), .026, .021, start=.10, bend=.12 + j(.1))
        for a in np.linspace(-.85, .85, 8): X.add(a, 1.748 + j(.004), .020, .024, start=.45, bend=.10 + j(.06), lift=.006, tip=5)
        sideburns(X, .004); X.done('hair', H)
    up = lambda a: line(a) + .012 * np.exp(-((a - .75) / .35) ** 2)      # temples a little higher
    with tagged('combed', 'hair'):     # older men: parted at the side and combed over
        cap(up, .010, 'hair_base', H, 1300); X = Tufts(); C0 = (.62, .86)
        for a in ring(18):
            A = abs(a)
            if A > .95: X.add(a, up(A) + .004 + j(.003), .025, .011, start=.35, bend=j(.04), crown=(np.pi, 1.2))
        for a in np.linspace(-1.25, -.05, 7): X.add(a, 1.742 + .010 * abs(a) + j(.003), .027, .022, start=.02, bend=-.08, n=12, crown=C0, tip=5)
        for a in np.linspace(-2.9, -1.35, 7): X.add(a, 1.725 + j(.004), .030, .021, start=.02, bend=.04, n=12, crown=C0, tip=5)
        for a in np.linspace(.85, 2.9, 8): X.add(a, 1.728 + j(.004), .026, .015, start=.02, bend=.05, n=11, crown=C0, tip=5)
        sideburns(X, .004); X.done('hair', H)
    with tagged('bald', 'hair'):       # a wreath of hair round the sides and back
        az = np.arctan2(hP[:, 0], hP[:, 2] - HC[2]); A = np.abs(az); f = np.minimum(hP[:, 1] - np.maximum(line(A), np.interp(A, [1.0, 1.2], [1.80, 1.655])), np.interp(A, [1.1, 1.5, 2.2, np.pi], [1.705, 1.722, 1.728, 1.722]) - hP[:, 1]); P, F, f = clip(hP, hF, f); P = P + norm(P - HC) * (.0065 * sm(0, .030, f) + .0008)[:, None]
        o = mk('hair_base', P, F, H); outward(o); mod(o, 'DECIMATE', ratio=min(1, 900 / len(F))); weigh(o, w_one('head'))
        X = Tufts()
        for a in [q for q in ring(26) if abs(q) > 1.25]: X.add(a, max(line(abs(a)) - .004, 1.60) + j(.004), .019, .0045, start=.66, bend=j(.04), lift=.003)
        X.done('hair', H)
    # ---- five more short cuts of today. They are made with dice of their own, so everything else in the model stays exactly as it was
    dice, rng = rng, np.random.default_rng(11)
    low = lambda a: line(a) + np.interp(a, [0, 1.3, 1.8, np.pi], [0, 0, .006, .016])       # clipped higher at the nape
    with tagged('down', 'hair'):       # an even fringe down to the brows, a round top
        cap(line, .011, 'hair_base', H, 1300); X = Tufts()
        for a in ring(20):
            A = abs(a)
            if A > 1.0: X.add(a + j(.03), max(line(A) + .002, 1.606) + j(.003), .030, .014, start=.15, bend=j(.04), tip=7)
        for a in ring(14): X.add(a + j(.05), 1.742 + j(.004), .038, .020, start=.0, bend=j(.05), tip=7)
        fringe([-1.22, -.90, -.52, -.18, .16, .50, .88, 1.22], lambda a: 1.702 - .006 * a * a, [.010, .011, .012, .010, .012, .011, .010], .06, 0, .021)
        X.done('hair', H)
    with tagged('part', 'hair'):       # parted left of the middle, both sides falling away from an open forehead
        cap(line, .010, 'hair_base', H, 1300); X = Tufts(); C0 = (.42, .98)
        for a in ring(20):
            A = abs(a)
            if A > 1.05: X.add(a + j(.03), max(line(A), 1.604) + j(.003), .027, .012, start=.22, bend=j(.04), tip=6)
        for a in ring(12):
            if abs(a) > 1.2: X.add(a + j(.06), 1.735 + j(.006), .037, .023, start=.0, bend=j(.06), tip=6)
        for a, y, h in ((-1.28, 1.690, .026), (-1.06, 1.692, .032), (-.84, 1.708, .036), (-.60, 1.728, .036), (-.34, 1.748, .032)): X.add(a, y, .029, h, start=.02, bend=-.16, n=13, crown=C0, tip=5)
        for a, y, h in ((1.26, 1.692, .022), (1.06, 1.702, .027), (.86, 1.722, .027)): X.add(a, y, .025, h, start=.04, bend=.14, n=12, crown=C0, tip=5)
        sideburns(X, .005); X.done('hair', H)
    with tagged('swept', 'hair'):      # clipped sides, the front combed up and back with some height
        cap(low, .0062, 'hair_base', H, 1300); X = Tufts()
        for k_, (a0, w_) in enumerate(((-.98, .020), (-.72, .024), (-.44, .026), (-.15, .027), (.15, .027), (.44, .026), (.72, .024), (.98, .020))):
            n_ = 13; t_ = np.linspace(0, 1, n_); e0 = to_height(a0, line(abs(a0)) - .001); x0 = skull(a0, e0); x1 = skull(np.sign(a0) * (np.pi - .30 - .40 * abs(a0)), .86); q = []
            for t in t_:
                v = norm(norm(x0 - HC) * (1 - t) + norm(x1 - HC) * t + np.array([0, .9 * math.sin(math.pi * t), 0])); q.append(skull(math.atan2(v[0], v[2]), math.asin(np.clip(v[1], -1, 1))))
            q = np.array(q); nr = norm(q - HC); rise = (.030 - .010 * abs(a0) + .003 * (k_ % 2)) * np.interp(t_, [0, .10, .24, .55, 1], [.10, .62, 1, .55, .10]); q = q + nr * rise[:, None]
            wd = w_ * np.interp(t_, [0, .12, .6, 1], [.72, 1, 1.05, .15]); ht = .010 * np.sin(np.pi * np.clip(t_ * .9 + .1, 0, 1)) ** .6 + .002; sd = norm(np.cross(norm(np.gradient(q, axis=0)), nr)); dn = (rise + .004)[:, None]
            X.put(loft(np.stack([q - sd * wd[:, None] - nr * dn, q - sd * wd[:, None] * .6 + nr * (ht * .7)[:, None], q + nr * ht[:, None], q + sd * wd[:, None] * .6 + nr * (ht * .7)[:, None], q + sd * wd[:, None] - nr * dn], 1), cap=False, closed=False))
        for a in ring(16):
            if abs(a) > 1.5: X.add(a + j(.04), 1.722 + j(.005), .030, .012, start=.05, bend=j(.05), tip=6)
        sideburns(X, .003); X.done('hair', H)
    with tagged('curl', 'hair'):       # a short perm: round curls on top and over the forehead, close sides
        lump = lambda P: (lambda a, e: 1 + .16 * np.sin(a * 7 + 2 * np.sin(e * 9)) * np.cos(e * 13 + a * 2))(np.arctan2(P[:, 0], P[:, 2] - HC[2]), P[:, 1] / .10)
        cap(low, .013, 'hair_base', H, 1500, lump); X = Tufts(); gold = np.pi * (3 - math.sqrt(5))
        for i in range(36):                # curls: flat spirals, evenly spread over the top
            el = math.asin(1 - (i + .5) / 36 * .62); az = (i * gold + np.pi) % (2 * np.pi) - np.pi; c_ = skull(az, el)
            if c_[1] < (1.738 if abs(az) < 1.0 else 1.700): continue
            u = norm(c_ - HC); e1 = norm(np.cross(u, [0, 0, 1.])); e2 = np.cross(u, e1); ph = j(3.1); r0 = .0225 + j(.003); t_ = np.linspace(0, 1, 9); g_ = ph + t_ * 4.9 * (1 if i % 2 else -1); rr = r0 * (1 - .62 * t_); q = c_ + (e1 * np.cos(g_)[:, None] + e2 * np.sin(g_)[:, None]) * rr[:, None] + u * (.010 + .013 * t_)[:, None]
            X.put(tuft(q, np.tile(u, (9, 1)), .0135, .010, .002, 14))
        fringe([-1.02, -.74, -.46, -.14, .18, .48, .76, 1.02], lambda a: 1.726 - .010 * a * a, [.012, .018, .014, .019, .014, .018, .012], .42, -.02, .023)
        sideburns(X, .004); X.done('hair', H)
    with tagged('crop', 'hair'):       # cut very short all round
        cap(lambda a: line(a) + .002, .0095, 'hair_base', H, 1500); X = Tufts()
        for a in ring(26): X.add(a + j(.04), max(line(abs(a)) + .004, 1.62) + j(.004), .016, .008, start=.55, bend=j(.08), lift=.005, tip=4)
        for a in ring(20): X.add(a + j(.06), 1.752 + j(.008), .019, .012, start=.35, bend=.10 + j(.10), lift=.006, tip=4)
        for a in ring(11): X.add(a + j(.06), 1.785 + j(.006), .019, .012, start=.05, bend=.12 + j(.10), lift=.006, tip=4)
        for a in np.linspace(-.95, .95, 12): X.add(a + j(.02), 1.742 + .004 * abs(a) + j(.004), .013, .011, start=.68, bend=.06 + j(.05), lift=.005, tip=4)
        sideburns(X, .003); X.done('hair', H)
    rng = dice
if LADY:
    # ------------------------------------------------------------ women: one smooth cap over the skull, a curtain that hangs from it, pointed locks on top for the drawn lines
    H = mat('hair', HAIR); key = np.array([0, .35, .8, 1.10, 1.30, 1.50, 1.80, 2.3, np.pi]); yl = np.array([1.752, 1.748, 1.730, 1.690, 1.650, 1.625, 1.605, 1.572, 1.556]); line = lambda a: np.interp(a, key, yl); ring = lambda n: np.linspace(-np.pi, np.pi, n + 1)[:-1]
    bodyb = bvh(tP, [t for q in tF for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3]))])
    def fall(az, y, out=.014, curl=0.):
        """where hair hanging from the widest part of the skull is at height y: straight down, but never inside the neck, back or shoulders"""
        d = np.array([math.sin(az), 0, math.cos(az)]); y = float(y); e = [skull(az, to_height(az, q)) for q in (1.665, 1.70)]; r = max(math.hypot(p[0], p[2] - HC[2]) for p in e) + out
        if y >= 1.665: p = skull(az, to_height(az, y)); return p + norm(p - HC) * out
        c = np.array([0, y, HC[2]]); r += curl * sm(1.665, 1.665 - .10, y) + .009 * sm(2.0, 1.35, min(abs(az), 2 * np.pi - abs(az))) * sm(1.668, 1.635, y) * sm(1.49, 1.53, y)      # clear of the cheeks
        if y < 1.50:
            h = bodyb.ray_cast(Vector(c + d * .6), Vector(-d)); b = np.linalg.norm(np.array(h[0]) - c) + .016 if h[0] else 0; r = max(r, min(b, r + .10))
        return c + d * r
    w_long = lambda P: (lambda h: {'head': h, 'chest': 1 - h})(sm(1.40, 1.585, P[:, 1]))
    def ends(a, y1):
        """the lower edge of long hair at the back: four locks of unequal width, longest in the middle"""
        c = np.array([1.75, 2.30, 2.95, 3.62, 4.15, 4.53]); w = min(1, max(0, (1.50 - y1) / .24))
        if a <= c[0] or a >= c[-1] or w <= 0: return 0.
        n = int(np.searchsorted(c, a, 'right')) - 1; u = 2 * (a - c[n]) / (c[n + 1] - c[n]) - 1; return w * ((.050, .066, .060, .052, .040)[min(n, 4)] * (1 - abs(u) ** 1.7) - .012 * abs(a - np.pi))
    def curtain(az0, y1, out=.013, curl=0., wave=0., y1s=None):
        """y1 = lower edge at the back, y1s = at the sides"""
        A = np.linspace(az0, 2 * np.pi - az0, 49); y1s = y1 if y1s is None else y1s; R_ = []
        for u in np.linspace(0, 1, 15):
            q = []
            for a in A: s_ = min(a, 2 * np.pi - a); ye = np.interp(s_, [az0, 1.75, 2.15, np.pi], [y1s, y1s, y1, y1]) - ends(a, y1); y = 1.705 + (ye - 1.705) * u; p = fall(a, y, out, curl * (1 + .0 * u)); d = np.array([math.sin(a), 0, math.cos(a)]); q.append(p + d * wave * math.sin(u * 11 + 2.2 * math.sin(a * 5)) * u)
            R_.append(q)
        R_ = np.array(R_); R_[1:-1] = (R_[:-2] + 2 * R_[1:-1] + R_[2:]) / 4; n_ = R_ - [0, 0, HC[2]]; n_[..., 1] = 0; n_ = norm(n_); T = np.concatenate([R_, (R_ - n_ * .010)[::-1]]); p, f = loft(T, cap=False, closed=False); o = mk('curtain', p, f, H); weigh(o, w_long); return o
    def locks(L, w, h, out=.013, curl=0., wave=0.):
        """(direction, end height) pairs: locks lying on the curtain"""
        X = Tufts()
        for a, y1 in L:
            y = np.linspace(1.735, y1, 17); b = j(.05); pts = np.array([fall(a + b * u, q, out - .004, curl) for q, u in zip(y, np.linspace(0, 1, 17))]); d = pts - [0, 0, HC[2]]; d[:, 1] = 0; d = norm(d); pts += d * (wave * np.sin(np.linspace(0, 1, 17) * 11 + 2.2 * math.sin(a * 5)) * np.linspace(0, 1, 17))[:, None]; X.put(tuft(pts, d, w, h, .004, 5))
        return X.done('lock', H, w_long)
    def bangs(X, kind):
        if kind == 'full': fringe([-1.10, -.80, -.36, .20, .62, .88, 1.10], lambda a: 1.693 - .016 * abs(a) ** 2, [.016, .022, .027, .023, .018, .012], .12)
        elif kind == 'see':      # light fringe, open a little beside the middle
            fringe([-1.12, -.84, -.42, .10, .44, .82, 1.12], lambda a: 1.712 - .022 * abs(a - .10), [.015, .022, .021, .018, .022, .014], .26, .10)
        elif kind == 'side':     # swept from a parting on one side
            fringe([-1.12, -.80, -.38, .06, .46, .78, 1.12], lambda a: np.interp(a, [-1.12, .46, 1.12], [1.682, 1.734, 1.682]), [.014, .021, .022, .013, .015, .014], .42, .46)
    def topping(X, n=13, y=1.735, h=.020):
        for a in ring(n):
            if abs(a) > .9: X.add(a + j(.06), y + j(.01), .036, h, start=.02, bend=j(.06), n=11, tip=6)
    def frontlock(X, a, y, w=.013): X.add(a, y, w, .012, start=.45, bend=0, n=11, tip=3, lift=.008)
    with tagged('long', 'hair'):
        cap(line, .013, 'cap', H, 1500); curtain(1.16, 1.245, curl=-.004, y1s=1.455); locks([(a, 1.245 - ends(a, 1.245) + .012) for a in (2.02, 2.42, 2.80, 3.28, 3.75, 4.20)] + [(s * a, y) for s in (-1, 1) for a, y in ((1.24, 1.500), (1.50, 1.475), (1.78, 1.450))], .036, .0065); X = Tufts(); topping(X); bangs(X, 'full'); X.done('hair', H)
    with tagged('wavy', 'hair'):
        cap(line, .015, 'cap', H, 1500); curtain(1.16, 1.280, out=.018, curl=.010, wave=.009, y1s=1.440); locks([(a, 1.280 - ends(a, 1.280) + .012) for a in (2.02, 2.42, 2.80, 3.28, 3.75, 4.20)] + [(s * a, y) for s in (-1, 1) for a, y in ((1.22, 1.480), (1.48, 1.455), (1.78, 1.430))], .036, .009, out=.018, curl=.010, wave=.009); X = Tufts(); topping(X, h=.024); bangs(X, 'side'); X.done('hair', H)
    with tagged('medium', 'hair'):
        cap(line, .013, 'cap', H, 1500); curtain(1.16, 1.440, curl=-.012, y1s=1.470); locks([(a, 1.440 - ends(a, 1.440) + .008) for a in (2.02, 2.42, 2.80, 3.28, 3.75, 4.20)] + [(s * a, y) for s in (-1, 1) for a, y in ((1.22, 1.485), (1.50, 1.470), (1.78, 1.455))], .036, .0065, curl=-.012); X = Tufts(); topping(X); bangs(X, 'see'); X.done('hair', H)
    with tagged('bob', 'hair'):
        cap(line, .015, 'cap', H, 1500); curtain(1.10, 1.548, out=.018, curl=-.010, y1s=1.560); locks([(a, 1.546 + j(.004)) for a in np.linspace(1.16, 2 * np.pi - 1.16, 11)], .038, .006, out=.018, curl=-.010); X = Tufts(); topping(X, h=.024); bangs(X, 'full'); X.done('hair', H)
    def tail(c0, path, r, n=11):
        """a tied tail: a tapering bundle with a few locks along it, and the band that holds it"""
        path = np.array(path, float); t = np.linspace(0, 1, n); q = np.array([np.interp(t, np.linspace(0, 1, len(path)), path[:, i]) for i in range(3)]).T
        for _ in range(2): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
        rr = r * np.interp(t, [0, .12, .45, .8, 1], [.45, .85, 1, .72, .12]); p, f = loft(tube(q, rr, 12, up=(1, 0, .01)), cap=True); o = mk('tail', p, f, H); outward(o); wt = lambda P: (lambda h: {'head': .35 + .65 * h, 'chest': .65 * (1 - h)})(sm(1.40, 1.60, P[:, 1])); weigh(o, wt); X = Tufts()
        for a in np.linspace(0, 2 * np.pi, 7)[:-1]:
            d = np.array([math.cos(a), 0, math.sin(a)]); X.put(tuft(q + d * rr[:, None] * .80, np.tile(d, (n, 1)), r * .55, r * .22, .003, 4))
        X.done('lock', H, wt); D = norm(q[1] - q[0]); k = q[0] + D * .012; p, f = loft(tube([k - D * .010, k - D * .009, k + D * .009, k + D * .010], np.array([.4, .62, .62, .4]) * r, 14, up=(1, 0, .01)), cap=False); o = mk('tie', p, f, mat('ribbon', '#b3323c')); outward(o); weigh(o, w_one('head'))
    back = lambda a: np.interp(a, key, yl + np.interp(key, [0, 1.1, 1.5, np.pi], [0, 0, .012, .012]))      # hairline when the hair is drawn up
    def drawn(X, c, n=22):      # strands running to the knot
        d = norm(np.array(c) - HC); cr = (math.atan2(d[0], d[2]), math.asin(d[1]))
        for a in ring(n):
            if abs(a) > 1.02: X.add(a, back(abs(a)) + .004, .024, .008, start=.10, bend=0, n=11, crown=cr, tip=6, lift=.007)
    with tagged('pony', 'hair'):
        cap(back, .012, 'cap', H, 1500); X = Tufts(); c = (0, 1.715, -.150); drawn(X, c); topping(X, 9, 1.755, .014); bangs(X, 'see'); [frontlock(X, s * 1.00, 1.612) for s in (-1, 1)]; X.done('hair', H); tail(c, [(0, 1.722, -.138), (0, 1.728, -.180), (0, 1.675, -.212), (0, 1.590, -.208), (0, 1.500, -.186), (0, 1.420, -.176)], .034)
    with tagged('updo', 'hair'):
        cap(back, .012, 'cap', H, 1500); X = Tufts(); c = (0, 1.775, -.115); drawn(X, c); bangs(X, 'side'); [frontlock(X, s * 1.00, 1.622, .014) for s in (-1, 1)]; X.done('hair', H); c = np.array([0, 1.800, -.118]); a = np.linspace(0, 2 * np.pi, 22, endpoint=False); q = []
        for u in np.linspace(0, np.pi, 11): r = math.sin(u); q.append(np.c_[np.cos(a) * r * .046, -math.cos(u) * .032 * np.ones(22), np.sin(a) * r * .046] * (1 + .05 * np.cos(a * 4 + u * 4))[:, None] + c)
        p, f = loft(q, cap=False); o = mk('tail', p, f, H); outward(o); weigh(o, w_one('head'))
    with tagged('perm', 'hair'):       # short curls
        lump = lambda P: (lambda a, e: 1 + .17 * np.sin(a * 7 + 2 * np.sin(e * 9)) * np.cos(e * 13 + a * 2))(np.arctan2(P[:, 0], P[:, 2] - HC[2]), P[:, 1] / .10)
        cap(lambda a: np.interp(a, key, yl + np.interp(key, [0, 1.3, 1.8, np.pi], [0, .004, .010, .020])), .025, 'cap', H, 2000, lump); X = Tufts()
        for a in ring(22): abs(a) > 1 and X.add(a + j(.05), max(line(abs(a)) + .012, 1.585) + j(.008), .027, .016, start=.35, bend=j(.18), lift=.009, tip=6)
        for a in ring(16): X.add(a + j(.07), 1.728 + j(.012), .034, .018, start=.15, bend=j(.20), lift=.010)
        fringe([-1.10, -.82, -.40, -.02, .40, .74, 1.10], lambda a: 1.722 - .018 * a * a, [.012, .017, .020, .016, .020, .013], .34, -.02, .022)
        X.done('hair', H)
    with tagged('twin', 'hair'):       # children: two bunches
        cap(back, .013, 'cap', H, 1500); X = Tufts(); bangs(X, 'full')
        for s in (-1, 1):
            for a in np.linspace(.9, 3.0, 8): X.add(s * a, back(a) + .004 if a > 1.25 else 1.70, .026, .009, start=.10, bend=0, n=10, crown=(s * 1.75, .42), tip=6, lift=.007)
        X.done('hair', H)
        for s in (-1, 1): tail(None, [(s * .108, 1.722, -.050), (s * .150, 1.728, -.058), (s * .178, 1.672, -.060), (s * .180, 1.600, -.056), (s * .168, 1.530, -.050)], .030)
if not MODERN:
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
    s_ = np.where(np.abs(P[:, 0]) >= 1e-3, np.sign(P[:, 0]), 0.); E = edges(F); y = P[:, 1]; own = np.where(y < .45, np.sign(P[:, 0]), 0.)
    for top in np.arange(.46, .7971, .006):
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
    P = P.copy(); q = P[:, [0, 2]] - [0, NC]; l = np.linalg.norm(q, axis=1, keepdims=True); k = sm(y0, y1, P[:, 1])[:, None] * (np.abs(P[:, :1]) < .16) * (1 - sm(.072, .125, l) if WHO == 'lady' else 1); q = q * (1 - k) + q / (l + 1e-9) * r * k; P[:, 0] = q[:, 0]; P[:, 2] = NC + q[:, 1]; return P
SK = mat('skin', SKIN); NT = 1.515 if MAN else 1.478
tP, bP = neckfit(tP, NR, NT - .085, NT - .03), neckfit(bP, NR, NT - .085, NT - .03)

i_ = (np.abs(tP[:, 0]) < .004) & (tP[:, 1] < .95)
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

if MODERN:
    TOP, BOT, WHITE = mat('top', '#f4f4f0'), mat('bottom', '#30353d'), mat('collar_white', '#ffffff'); DN = 0 if MAN else -.030      # DN: the women's collar sits lower
    legs_ = lambda W: col(W, 'thighL', 'thighR'); arms_ = lambda W: armw(W, 'L') + armw(W, 'R')
    along = lambda P: np.maximum(limb(P, 'L')[0], limb(P, 'R')[0]) / ALEN
    # ------------------------------------------------------------ tops: lifted off the body, hanging straight at the back
    def top(name, hem, body, sleeve, end=1.005, neck=(1.474, .42), vee=None, relax=70, slim=1., gather=0., straight=True, dip=.020):
        """body = (heights, distances), sleeve = (shares of the arm, distances); vee = (depth, half width at the collar) opens the front"""
        P0, F, W = take(tP[:, 1] > hem - .10); arm = arms_(W); y = P0[:, 1]; al = along(P0); off = np.interp(y, *body) * (1 - arm) + arm * np.interp(al, *sleeve); P = drape(P0, F, off, relax)
        if straight:
            h = (arm < .3) * (1 - sm(1.02, 1.14, P[:, 1])) * (P[:, 2] < NC); yy = np.linspace(hem - .05, 1.16, 19); bk = np.array([(lambda m: (P[m, 2].min(), np.abs(P[m, 0]).max()))((np.abs(P[:, 1] - q) < .024) & (arm < .3)) for q in yy]); i = bk[:, 0].argmin(); bk[:i, 0] = bk[i, 0] + .010 * (1 - np.arange(i) / max(i, 1)); zb, xa = np.interp(P[:, 1], yy, bk[:, 0]), np.interp(P[:, 1], yy, bk[:, 1])
            ze = NC - (NC - zb) * (1 - np.clip(np.abs(P[:, 0]) / xa, 0, 1) ** 2.3) ** (1 / 2.3); P[:, 2] += h * np.minimum(0, ze - P[:, 2]); P = lap(P, edges(F), 6, .4, h * (P[:, 1] > hem - .05))
        if MAN:
            for s in 'LR': t, d, q = limb(P, s); P -= q * (armw(W, s) * (.20 * sm(.72, .93, t / ALEN) + .29 * sm(-.10, .10, t / ALEN) * (1 - sm(.40, .70, t / ALEN))) * slim)[:, None]
        if LADY and end > .5:
            for s in 'LR': t, d, q = limb(P, s); P -= q * (armw(W, s) * .22 * sm(.62, .95, t / ALEN))[:, None]
        if gather:      # ribbed hem pulls the cloth in
            k = gather * (1. if MAN else .5) * np.exp(-((P[:, 1] - hem) / .030) ** 2) * (arm < .3); P[:, 0] *= 1 - k; P[:, 2] = NC + (P[:, 2] - NC) * (1 - k)
        full = bvh(P, np.concatenate([F[:, :3], F[:, [0, 2, 3]]]))
        fh = P[:, 1] - (hem + dip * np.cos(np.clip(np.abs(P[:, 0]) / .17, 0, 1) * np.pi) * -1); fn = (np.array([0, neck[0] + DN + (0 if MAN else .010), NC]) - P) @ norm(np.array([0, 1., neck[1]]))
        if vee: fn = np.minimum(fn, np.where(P[:, 2] > NC + .02, np.abs(P[:, 0]) - np.interp(P[:, 1], [vee[0], 1.45 + DN], [0, vee[1]]) * (P[:, 1] > vee[0]), 1.))
        f = np.where(arm > .5, (end - al) * ALEN, np.where(P[:, 1] > (vee[0] - .02 if vee else 1.3 + DN), fn if not vee else np.minimum(fn, fh), fh)); P, F, W = tailor(P, F, W, f)
        o, b, w = garment(name, P, F, W, TOP); return dict(o=o, b=b, w=w, P=P, F=F, W=W, full=full, hem=hem)
    def frontline(b, x, ys): return np.array([p for p in (surf(b, x, q) for q in ys) if p is not None])
    def placket(G_, y0, y1, half=.0135, buttons=6, x=0., colour='#d9d4c8', yb=None):
        pl = frontline(G_['b'], x, np.linspace(y0, y1, 17)); o = strip(pl + [0, 0, .0006], half, np.tile([1., 0, 0], (len(pl), 1)), .0024, 'placket', TOP); weigh(o, G_['w'])
        for q in np.linspace(*(yb or (y0 - .040, y1 + .080)), buttons):
            c = surf(G_['b'], x, q)
            if c is None: continue
            p, f = loft([ell(0, r, r, r, 10, p=2) * [1, 0, 1] + [0, h, 0] for r, h in ((.0056, 0), (.0056, .0022), (.0042, .0030))]); p = np.c_[p[:, 0], p[:, 2], p[:, 1]] + c + [0, 0, .0028]; o = mk('button', p, f, mat('button', colour)); outward(o); weigh(o, G_['w'])
    def shirtcollar(b, m_=None, leaf=1., over=.005, rs=None):
        """stand and folded leaf with points, resting on the cloth"""
        rs = rs or (1. if MAN else .945); m = 27; a = np.linspace(.20, 2 * np.pi - .20, m); F1 = np.clip((np.cos(a) + .1) / 1.1, 0, 1); s_, c_ = np.sin(a), np.cos(a); ring = lambda r, y: np.c_[r * rs * s_, y, NC + r * rs * c_]
        y0 = 1.470 + DN - .030 * F1; q = np.array([ring(.0655 + .004 * (1 - F1), y0 - .006), ring(.0625, y0 + .018), ring(.0610, y0 + .034 - .004 * F1), ring(.0655, y0 + .0365 - .004 * F1), ring(.0715, y0 + .028 - .004 * F1), ring(.079 + .004 * F1, y0 + .009 - .012 * F1 ** 2), ring(.0865 + .012 * leaf * F1 ** 4, y0 - .008 - .030 * leaf * F1 ** 3)])
        for i in range(4, 7):
            for k in range(m):
                h = b.find_nearest(Vector(q[i, k])); n_ = np.array(h[1]); n_ = n_ * np.sign(n_ @ (np.array(h[0]) - [0, 1.2, NC])); g = (q[i, k] - np.array(h[0])) @ n_
                if g < over: q[i, k] += n_ * (over - g)
        p, f = loft(q, cap=False, closed=False); o = mk('collar', p, f, m_ or TOP); weigh(o, lambda P: {'chest': .6 + 0 * P[:, 0], 'neck': .4 + 0 * P[:, 0]})
    def cuffs(G_, wide=1., name='cuff', at=.97, len_=1., m_=None):
        P, W = G_['P'], G_['W']
        for s in 'LR':
            d = norm(J['wr' + s] - J['sh' + s]); t, _, q = limb(P, s); k = (np.abs(t / ALEN - at) < .05) & (armw(W, s) > .5); c = J['sh' + s] + d * (at + .03) * ALEN + q[k].mean(0); r = np.linalg.norm(q[k] - q[k].mean(0), axis=1); r = (.35 * r.max() + .65 * r.mean()) * wide
            o = mk(name, *loft(tube([c - d * .056 * len_, c - d * .054 * len_, c - d * .02, c + d * .010, c + d * .011, c - d * .012], [r, r + .0022, r + .0020, r + .0018, r - .001, r - .003], 20), cap=False), m_ or TOP); outward(o); weigh(o, G_['w'])
    def neckband(G_, h=.016, thick=.0045, m_=None):
        """knitted band round the neck opening"""
        P, F = G_['P'], G_['F']; c = {}
        for t in F:
            for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): c[(a, b)] = 1
        v = np.array(sorted({x for a, b in c if (b, a) not in c for x in (a, b)})); E = P[v]; E = E[(E[:, 1] > 1.36 + DN) & (np.abs(E[:, 0]) < .13)]; an = np.arctan2(E[:, 0], E[:, 2] - NC); i = an.argsort(); a = np.linspace(-np.pi, np.pi, 41)[:-1]
        q = np.c_[[np.interp(a, an[i], x[i], period=2 * np.pi) for x in (np.hypot(E[:, 0], E[:, 2] - NC), E[:, 1])]].T
        for _ in range(4): q = (np.roll(q, 1, 0) + 2 * q + np.roll(q, -1, 0)) / 4
        d = np.c_[np.sin(a), 0 * a, np.cos(a)]; e = np.c_[0 * a, q[:, 1], 0 * a] + d * q[:, :1] + [0, 0, NC]; up = norm(np.array([0, 1., 0]) - d * .55); n_ = norm(d + [0, .55, 0])
        R_ = [e - up * h * .55 + n_ * .0012, e - up * h * .45 + n_ * thick, e + up * h * .35 + n_ * thick, e + up * h * .5 + n_ * thick * .3, e + up * h * .35 - n_ * thick * .6, e - up * h * .3 - n_ * thick * .6]; p, f = loft(np.array(R_), cap=False); o = mk('rib', p, f, m_ or TOP); outward(o); weigh(o, G_['w'])
    def hemband(G_, h=.040):
        P, F, W = G_['P'], G_['F'], G_['W']; hem = G_['hem']; m = (P[:, 1] < hem + h) & (arms_(W) < .3); T = F[m[F].all(1)]; u, i = np.unique(T, return_inverse=True); q = P[u] + nrm(P, F)[u] * .0035; WW = W[u]; o = mk('rib', q, i.reshape(-1, 3), TOP); weigh(o, lambda P_: named(WW))
    def lapels(G_, vee, wide, narrow, thick=.0050, m_=None):
        """collar and lapels in one band: round the neck, down both edges of the opening"""
        full = G_['full']; r0 = .0665 if MAN else .0615
        for sg in (-1, 1):
            q = []
            for t in np.linspace(0, 1, 30):
                if t < .45: a = np.pi * (1 - t / .45 * .70); p = [sg * math.sin(a) * r0, 1.470 + DN - .30 * math.cos(a) * r0 - .012 * sm(.27, .45, t), NC + math.cos(a) * r0]
                else: u = (t - .45) / .55; y = 1.440 + DN + (vee[0] + .004 - 1.440 - DN) * u; x = sg * (np.interp(y, [vee[0], 1.45 + DN], [0, vee[1]]) + .004); h = full.ray_cast(Vector((x, y, .5)), Vector((0, 0, -1))); p = [x, y, h[0][2] if h[0] else .1]
                q.append(p)
            q = np.array(q) + [[0, 0 if MAN else .007 * (1 - float(sm(.40, .60, t))), 0] for t in np.linspace(0, 1, 30)]
            for _ in range(4): q[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4
            n_ = np.array([np.array(full.find_nearest(Vector(p))[1]) for p in q]); n_ *= np.sign((n_ * (q - [0, 1.36 + DN, NC - .03])).sum(1, keepdims=True)); T = norm(np.gradient(q, axis=0))
            for _ in range(4): n_[1:-1] = (n_[:-2] + 2 * n_[1:-1] + n_[2:]) / 4
            sd = norm(np.cross(n_, T)); sd *= np.sign(sd[20, 0] * sg); t = np.linspace(0, 1, 30); w = (narrow + (wide - narrow) * sm(.35, .56, t)) * (1 - sm(.62, 1., t) * .72); w = w * (1 - .30 * np.exp(-((t - .555) / .012) ** 2)) if wide > .03 else w
            K_ = np.array([0, .33, .66, 1.]); R_ = []
            for k_ in K_:
                p = q + sd * (w * k_)[:, None]; g = [full.find_nearest(Vector(x)) for x in p]; p = np.array([np.array(h[0]) for h in g]) + n_ * thick * (1. if 0 < k_ < 1 else .8); R_.append(p)
            R_ = [q - n_ * .002] + R_ + [R_[-1] - n_ * thick * .7]; p, f = loft(np.array(R_).transpose(1, 0, 2), cap=False, closed=False); o = mk('lapel', p, f, m_ or TOP); weigh(o, G_['w'])
    def inner(depth, m_, neck=(1.474, .42)):
        """what shows in the opening of a jacket"""
        P0, F, W = take((tP[:, 1] > depth - .05) & (np.abs(tP[:, 0]) < .125) & (arms_(tW) < .3) & (tP[:, 2] > NC - .01)); P = drape(P0, F, np.full(len(P0), .0055), 20); fn = (np.array([0, neck[0] + DN + (0 if MAN else .010), NC]) - P) @ norm(np.array([0, 1., neck[1]])); P, F, W = tailor(P, F, W, np.minimum(np.minimum(P[:, 1] - depth + .03, fn), .100 - np.abs(P[:, 0]))); o = mk('inner', P, F, m_); weigh(o, lambda P_: named(near(P_, kd, tW))); return dict(b=bvh(P, F), w=lambda P_: named(near(P_, kd, tW)), P=P, F=F)
    yb_ = [.8, 1.0, 1.15, 1.32, 1.42, 1.47]; ys_ = [0, .2, .5, .85, 1.02]
    if MAN: SB, SS, KB, KS = (yb_, [.025, .026, .020, .013, .008, .008]), (ys_, [.007, .010, .014, .013, .009]), (yb_, [.026, .030, .025, .016, .010, .009]), (ys_, [.010, .014, .018, .018, .012]); HEM = .862
    else: yb_ = [.85, 1.0, 1.12, 1.25, 1.38, 1.44]; SB, SS, KB, KS = (yb_, [.027, .023, .016, .010, .008, .007]), (ys_, [.009, .011, .013, .013, .009]), (yb_, [.030, .027, .020, .013, .010, .008]), (ys_, [.010, .013, .016, .017, .012]); HEM = .905
    with tagged('shirt', 'top'):
        G_ = top('shirt', HEM, SB, SS); placket(G_, 1.432 + DN, HEM - .012); shirtcollar(G_['b']); cuffs(G_); sb = G_['b']
        if MAN: g = np.array([[surf(sb, x, y) + [0, 0, .0022] for x in np.linspace(.050, .112, 6)] for y in np.linspace(1.300, 1.216, 6)]); g[-1, 0, 1] += .008; g[-1, -1, 1] += .008; e = g.copy(); e[0, :, 2] += .002; e[1:-1, 1:-1, 2] += .0018; p, f = loft(e, cap=False, closed=False); o = mk('pocket', p, [q[::-1] for q in f], TOP); weigh(o, G_['w'])
    if LADY:
        def ribbon(RIB, G_, sb, big=1.):      # tied under the shirt collar
            c = np.array([0, 1.408, surf(sb, 0, 1.408)[2] + .012]); t = np.linspace(0, 2 * np.pi, 15)
            for s in (-1, 1):
                q = np.c_[s * (.024 - .024 * np.cos(t)) * big, .013 * big * np.sin(t) + .004 * (1 - np.cos(t)), .004 * (1 - np.cos(t))] + c; o = strip(q, .0085 * np.ones(15), np.tile([0, .3, 1.], (15, 1)), .001, 'bow', RIB); weigh(o, G_['w']); t2 = np.linspace(0, 1, 8); q = np.array([[s * (.006 + .020 * u), c[1] - .085 * u, (surf(sb, s * (.006 + .020 * u), c[1] - .085 * u)[2]) + .008] for u in t2]); o = strip(q, .0085 * (.6 + .4 * t2), np.tile([1., 0, 0], (8, 1)), .0014, 'bow', RIB); weigh(o, G_['w'])
            p, f = loft([ell(c[1] + y, r, r * .8, r * .5, 12, 0, c[2]) for y, r in ((-.009, .006), (-.005, .009), (.004, .0095), (.009, .006))]); o = mk('bow', p, f, RIB); outward(o); weigh(o, G_['w'])
        with tagged('bow', 'extra'): ribbon(mat('ribbon', '#b3323c'), G_, sb)
    with tagged('knit', 'top'): G_ = top('knit', HEM + .010, KB, KS, gather=.05, dip=0, neck=(1.466, .42)); neckband(G_); hemband(G_); cuffs(G_, 1.02, 'rib')
    with tagged('hoodie', 'top'):
        G_ = top('knit', HEM + .004, (KB[0], [x + .004 for x in KB[1]]), KS, gather=.05, dip=0, neck=(1.462 if MAN else 1.482, .46)); hemband(G_); cuffs(G_, 1.02, 'rib'); b = G_['b']; rs = 1. if MAN else .94; a = np.linspace(.42, 2 * np.pi - .42, 33); B1 = np.clip(-np.cos(a) * .5 + .5, 0, 1); s_, c_ = np.sin(a), np.cos(a)      # the hood lies folded on the back, its edges meet at the throat
        R_ = np.array([np.c_[r * rs * s_, 1.470 + DN + (0 if MAN else .010) + y, NC + z + r * rs * c_] for r, y, z in ((.066, -.016 - .020 * (1 - B1), 0 * a), (.063, .012 - .020 * (1 - B1), 0 * a), (.066 + .004 * B1, .034 * B1 + .006 - .016 * (1 - B1), -.004 * B1), (.080 + .016 * B1, .036 * B1 + .002 - .018 * (1 - B1), -.012 * B1), (.092 + .026 * B1, .008 * B1 - .010 - .018 * (1 - B1), -.018 * B1), (.094 + .024 * B1, -.036 * B1 - .024 - .014 * (1 - B1), -.012 * B1), (.082 + .012 * B1, -.080 * B1 - .036 - .010 * (1 - B1), .004 * B1))])
        ups = np.zeros(R_.shape[:2])
        for i in range(2, 7):
            for k in range(R_.shape[1]):
                h = b.ray_cast(Vector(R_[i, k] + [0, .3, 0]), Vector((0, -1, 0))); ups[i, k] = max(0, h[0][1] + .007 - R_[i, k, 1]) if h[0] else 0
        for _ in range(3): ups[:, 1:-1] = np.maximum(ups[:, 1:-1], (ups[:, :-2] + 2 * ups[:, 1:-1] + ups[:, 2:]) / 4)
        R_[..., 1] += np.minimum(ups, .05)
        for i in range(3, 7):      # what still sits inside the back goes straight out of it
            for k in range(R_.shape[1]):
                h = b.find_nearest(Vector(R_[i, k])); n_ = np.array(h[1]); n_ = n_ * np.sign(n_ @ (np.array(h[0]) - [0, 1.2, NC])); g = (R_[i, k] - np.array(h[0])) @ n_
                if g < .005: R_[i, k] += n_ * (.005 - g)
        p, f = loft(R_, cap=False, closed=False); o = mk('hoodie', p, f, TOP); weigh(o, lambda P: {'chest': .8 + 0 * P[:, 0], 'neck': .2 + 0 * P[:, 0]})
        for s in (-1, 1): q = np.array([surf(b, s * (.020 + .006 * u), 1.405 + DN - .12 * u) + [0, 0, .004] for u in np.linspace(0, 1, 8)]); p, f = loft(tube(q, np.full(8, .0028), 6)); o = mk('bow', p, f, WHITE); outward(o); weigh(o, G_['w'])
        g = np.array([[surf(b, x * (1 if v > .4 else .78 + .55 * v), y) + [0, 0, .003] for x in np.linspace(-.105, .105, 9)] for v, y in zip(np.linspace(0, 1, 6), np.linspace(HEM + .200, HEM + .060, 6))]); e = g.copy(); e[1:-1, 1:-1, 2] += .003; p, f = loft(e, cap=False, closed=False); o = mk('pocket', p, [q[::-1] for q in f], TOP); weigh(o, G_['w'])
    with tagged('tee', 'top'): G_ = top('tee', HEM + .008, SB, ([0, .2, .45], [.010, .017, .022]), end=.40, dip=0, neck=(1.464, .42), slim=.3); neckband(G_, .013, .0030)
    V_ = (1.175, .062) if MAN else (1.190, .055)
    with tagged('jacket', 'top'):      # tailored jacket over a white shirt
        I_ = inner(1.12, WHITE); shirtcollar(I_['b'], WHITE, over=.003); G_ = top('jacket', HEM - .045, (SB[0], [x + y for x, y in zip(SB[1], [.012, .010, .010, .010, .009, .008])]), (SS[0], [.012, .016, .019, .019, .015]), end=.965, vee=V_, dip=0, slim=.5); lapels(G_, V_, .046, .022); placket(G_, V_[0] - .004, HEM - .040, .0040, 2, .012, '#3a3430', (V_[0] - .022, V_[0] - .125))
        if MAN: TIE = mat('ribbon', '#7a2f35'); y = np.linspace(1.428, 1.14, 13); q = np.array([(lambda p: p if p is not None else np.array([0, a, .1]))(surf(I_['b'], 0, a)) for a in y]) + [0, 0, .006]; o = strip(q, np.interp(y, [1.14, 1.39, 1.41, 1.428], [.027, .014, .011, .016]), np.tile([1., 0, 0], (13, 1)), .004, 'bow', TIE); weigh(o, I_['w'])
    with tagged('cardigan', 'top'):    # knitted, open at the neck, over a plain light top
        V2 = (1.215, .050); I_ = inner(1.15, mat('inner', '#efe9dc'), (1.464, .42)); neckband(dict(P=I_['P'], F=I_['F'], w=I_['w']), .012, .003, mat('inner', '#efe9dc')) if False else None; G_ = top('jacket', HEM - .030, (KB[0], [x + .006 for x in KB[1]]), (KS[0], [x + .003 for x in KS[1]]), vee=V2, gather=.03, dip=0); lapels(G_, V2, .018, .016, .0045); hemband(G_, .035); cuffs(G_, 1.02, 'rib'); placket(G_, V2[0] - .002, HEM - .028, .016, 5, 0, '#e8e0d0', (V2[0] - .020, HEM + .03))
    # ------------------------------------------------------------ long hair lies on the shoulders and back instead of sinking in
    bb = bvh(tP, [t for q in tF for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3]))])
    for o in PARTS:
        if o.get('kind') == 'hair' and LADY:
            P = verts(o)
            for i in np.flatnonzero(P[:, 1] < 1.46):
                h = bb.find_nearest(Vector(P[i])); n_ = np.array(h[1]); n_ *= np.sign(n_ @ (np.array(h[0]) - [0, 1.25, NC])) or 1; d = (P[i] - np.array(h[0])) @ n_
                if -.08 < d < .036: P[i] += n_ * ((.022 + .014 * max(0, d + .02) / .056) - d) * sm(1.46, 1.43, P[i, 1])
            setv(o, P)
    # ------------------------------------------------------------ trousers
    def trousers(tag, low, wide=1., up=None):
        up = up or HEM + .060
        P0, F, W = take((tP[:, 1] < max(1.10, up + .060)) & (tP[:, 1] > .03) & (arms_(tW) < .3) & (col(tW, 'toeL', 'toeR') < .5)); off = np.interp(P0[:, 1], [.05, .8, .95, 1.05], [.007, .009, .011, .010]); P = drape(P0, F, off, 14, np.where(P0[:, 1] < .88, off + .003, np.inf))
        x, y = P[:, 0], P[:, 1]; sg = side(P0, F); ax = np.interp(y, [.084, J['knL'][1], .80], [J['anL'][0], J['knL'][0] + .003, .088 if MAN else .084]); az = np.interp(y, [.084, J['knL'][1], .80], [J['anL'][2] + .012, J['knL'][2] - .004, J['hips'][2] + .004]); f0 = 1. if MAN else .90
        q = np.c_[x - sg * ax, P[:, 2] - az]; l = np.linalg.norm(q, axis=1); u = q / (l[:, None] + 1e-9); R0 = np.interp(y, [.06, .30, .50, .66, .80], [.0665, .0655, .0690, .0770, .084]) * f0 * np.interp(y, [.45, .75], [wide, 1]) * (1 + .05 * u[:, 1] ** 2)
        g = (l + 1e-9); r = np.maximum(l, R0); k = (1 - sm(.68, .82, y)) * sm(.006, .03, np.abs(x)); r = l * (1 - k) + r * k; q = u * r[:, None]; x = q[:, 0] + sg * ax; P = np.c_[np.where((y < .87) & (P[:, 2] < .09), sg * np.maximum(x * sg, np.interp(y, [.74, .80], [.005, .0015])), x), y, q[:, 1] + az]; P = np.where((y < .74)[:, None], lap(P, edges(F), 2, .4), P)
        W = W.copy(); own = 1 - sm(.775, .85, y)
        for b in ('thigh', 'shin', 'foot', 'toe'): l_, r_ = BN.index(b + 'L'), BN.index(b + 'R'); a = np.where(sg > 0, W[:, r_], 0) * own; c = np.where(sg < 0, W[:, l_], 0) * own; W[:, l_] += a - c; W[:, r_] += c - a
        P[:, 2] += np.where(P[:, 2] > az, .020 * u[:, 1].clip(0, 1) * (1 - sm(.06, .17, P[:, 1])), -.007 * (1 - sm(.06, .17, P[:, 1]))) if low < .2 else 0      # the hem breaks over the shoe
        P, F, W = tailor(P, F, W, np.minimum(up - P[:, 1], P[:, 1] - low))
        if low < .2: f = 1 - sm(.50, .80, P[:, 1]); lx = np.abs(P[:, 0]) - np.interp(P[:, 1], [.084, .49, .8], [J['anL'][0], J['knL'][0] + .003, .09]); P[:, 2] += np.sign(P[:, 2] - np.interp(P[:, 1], [.084, .49, .8], [J['anL'][2] + .012, J['knL'][2], 0])) * .006 * f * np.exp(-(lx / .012) ** 2)
        garment(tag, P, F, W, BOT)
    with tagged('pants', 'bottom'): trousers('pants', .064 if MAN else .052)
    if MAN:
        with tagged('shorts', 'bottom'): trousers('shorts', .475, 1.30)
    if LADY:
        # -------------------------------------------------------- skirts, from the waist under the top; one to the knee, one to the calf
        def skirt(tab, pl, n=20, ys=(.965, .93, .88, .83), wf=None, lift=.0085):
            na = 96; R_ = []; an = np.linspace(0, 2 * np.pi, na, endpoint=False); gw = {y: girth(y) for y in ys}; bb = bvh(tP, [t for q in tF for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3]))])
            T_ = [(y, gw[y][0] + .009, gw[y][1] + .011, max(-gw[y][2], (-gw[.93][2] - (.93 - y) * .10) if wf and y < .93 else 0) + .009, 0.) for y in gw] + tab
            for y, a, b, c, w in rows(T_, n):
                q = ell(y, a, b, c, na, p=2.1); fd = norm(q - [0, y, 0])
                if y > .80:      # over the hips the cloth follows the body
                    h = [bb.ray_cast(Vector((0, y, -.01)) + Vector(d_) * .30, -Vector(d_)) for d_ in fd]; r_ = np.array([np.linalg.norm(np.array(x[0]) - [0, y, -.01]) if x[0] is not None else 9 for x in h]); r_ = np.where(r_ < .22, r_ + lift + (.013 * (fd[:, 2] < 0) * -fd[:, 2] * sm(.96, 1.02, y) if wf else 0), 0); q0 = np.array([0, y, -.01]) + fd * r_[:, None]; k = sm(.88, .96, y) if wf else sm(.80, .90, y); q = np.where((r_ > 0)[:, None], q0 * k + q * (1 - k), q)
                R_.append(q + fd * (w * (np.cos(an * pl) + .4 * np.cos(an * 7 + 1)))[:, None])
            p, f = loft(R_, cap=False); o = mk('skirt', p, f, BOT); outward(o); rim(o, inn=.005); weigh(o, wf or w_skirt)
        with tagged('kneeskirt', 'bottom'): skirt([(.72, .222, .182, .188, .005), (.60, .252, .212, .216, .009), (.500, .272, .232, .236, .011)], 18)
        with tagged('longskirt', 'bottom'): skirt([(.70, .212, .176, .184, .004), (.45, .252, .216, .222, .008), (.215, .288, .254, .258, .011)], 16, 26)
    if LADY:
        # -------------------------------------------------------- stage wear of the group '다시봄': a shirt tucked into a high waist, white collar and cuffs, ribbon or tie, a pencil skirt or slacks
        WB, ACC = 1.062, mat('accent', '#c23a74')
        with tagged('stage', 'top'):
            S_ = top('shirt', 1.000, ([1.0, 1.055, 1.075, 1.13, 1.25, 1.38, 1.44], [.0005, .001, .006, .014, .010, .008, .007]), SS, straight=False, dip=0, relax=24); placket(S_, 1.432 + DN, 1.050); shirtcollar(S_['b'], WHITE); cuffs(S_, 1.13, m_=WHITE)
        def tie(y0, y1, lean=0., w=1.):
            b = S_['b']; y = np.linspace(y0, y1, 15); x = lean * np.linspace(0, 1, 15) ** 1.3; q = np.array([(lambda p: p if p is not None else np.array([u, a, .1]))(surf(b, u, a)) for u, a in zip(x, y)]); z = q[:, 2].copy()
            for _ in range(6): z[1:-1] = np.maximum(z[1:-1], (z[:-2] + z[2:]) / 2)      # it hangs over the hollows
            q[:, 2] = z + .006; d = y0 - y; hw = np.interp(d, [0, .030, .24, .262, .300], np.array([.0135, .0095, .0245, .0245, .002]) * w) if y0 - y1 > .25 else np.interp(d, [0, .030, .24], np.array([.0135, .0095, .0245]) * w); o = strip(q, hw, np.tile([1., 0, 0], (15, 1)), .004, 'bow', ACC); weigh(o, S_['w'])
            p, f = loft([ell(y0 + v, a * w, c * w, c * w * .4, 12, 0, z[0] + .007) for v, a, c in ((-.032, .0095, .006), (-.022, .0125, .009), (-.004, .0170, .010), (.004, .0165, .008), (.008, .012, .004))]); o = mk('bow', p, f, ACC); outward(o); weigh(o, S_['w'])
        with tagged('tie', 'extra'): tie(1.412, 1.112)
        with tagged('tieshort', 'extra'): tie(1.412, 1.196)
        with tagged('tieloose', 'extra'): tie(1.376, 1.076, .012, 1.04)
        with tagged('stagebow', 'extra'):      # a full satin bow: two pillowy loops, a knot, two tails
            c = np.array([0, 1.404, surf(S_['b'], 0, 1.404)[2] + .008]); t = np.linspace(0, 1, 9)
            for s in (-1, 1):
                x = .004 + .046 * t; q = np.array([[s * a, c[1] + .010 * u, max(c[2], surf(S_['b'], s * a, c[1])[2] + .006)] for a, u in zip(x, t)]); o = strip(q, np.interp(t, [0, .25, .7, .92, 1], [.005, .011, .0185, .0165, .010]), np.tile(norm(np.array([-s * .22, 1., 0])), (9, 1)), .009, 'bow', ACC); weigh(o, S_['w'])
                q = np.array([[s * (.005 + .020 * u), c[1] - .004 - .080 * u, surf(S_['b'], s * (.005 + .020 * u), c[1] - .080 * u)[2] + .007] for u in t]); o = strip(q, .0105 * (.55 + .45 * t), np.tile(norm(np.array([1., .22 * s, 0])), (9, 1)), .0022, 'bow', ACC); weigh(o, S_['w'])
            p, f = loft([ell(c[1] + v, a, a * .9, a * .4, 12, 0, c[2]) for v, a in ((-.012, .006), (-.007, .0095), (.006, .0100), (.012, .0065))]); o = mk('bow', p, f, ACC); outward(o); weigh(o, S_['w'])
        YW = (WB, 1.03, 1.0, .965, .93, .88, .83)
        def w_pencil(P):      # a narrow skirt goes where the thighs go, one half each, stretched between them
            up = w_body(P); k = 1 - sm(.80, .98, P[:, 1]); L = sm(-.085, .085, P[:, 0]); W = {b: v * (1 - k) for b, v in up.items()}
            for b, v in (('thighL', L), ('thighR', 1 - L)): W[b] = W.get(b, 0) + k * v
            return W
        with tagged('pencil', 'bottom'): skirt([(.74, .176, .134, .146, 0), (.64, .169, .130, .134, 0), (.555, .162, .124, .124, 0)], 1, 26, YW, w_pencil, .0125)
        with tagged('slacks', 'bottom'): trousers('slacks', .046, 1.02, WB)
    # ------------------------------------------------------------ shoes drawn over the foot, on a flat sole
    def shoes(tag, tops, off, sole, n=32):
        """rings round the foot, each the taut outline of the foot at that height"""
        with tagged(tag, 'shoes'):
            for sg in (-1, 1):
                E = edges(tF); E = E[(tP[E][:, :, 1].min(1) < tops[-1] + .02) & (tP[E][:, :, 0].mean(1) * sg > 0)]; A, B_ = tP[E[:, 0]], tP[E[:, 1]]; low = min(A[:, 1].min(), B_[:, 1].min()); an = np.linspace(0, 2 * np.pi, n, endpoint=False); D = np.c_[np.sin(an), np.cos(an)]
                def ring(y, e):
                    y_ = max(y, low + .010); m = (A[:, 1] - y_) * (B_[:, 1] - y_) < 0; u = ((y_ - A[m, 1]) / (B_[m, 1] - A[m, 1]))[:, None]; q = (A[m] + (B_[m] - A[m]) * u)[:, [0, 2]]; c = np.array([(q[:, 0].min() + q[:, 0].max()) / 2, 0]); sp = lambda d: ((q - c) @ d.T).max(0) + e; a = np.linspace(0, 2 * np.pi, 181)[:-1]; d = np.c_[np.sin(a), np.cos(a)]; r = sp(d); r = .5 * r + .25 * (np.roll(r, 3) + np.roll(r, -3)); dr = (np.roll(r, -1) - np.roll(r, 1)) / (2 * (a[1] - a[0])); o = c + d * r[:, None] + np.c_[np.cos(a), -np.sin(a)] * dr[:, None]      # outline from its tangent lines
                    o = np.r_[o, o[:1]]; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(o, axis=0), axis=1))]; t = np.linspace(0, l[-1], n + 1)[:-1]; return np.c_[np.interp(t, l, o[:, 0]), np.full(n, y), np.interp(t, l, o[:, 1])]
                R_ = [ring(sole, off - .001)] + [ring(y, off) for y in tops]; inn = R_[-1].copy(); c = inn.mean(0); d = norm(inn - c); R_ += [inn - d * .002 + [0, .0025, 0], inn - d * .005 - [0, .004, 0]]
                p, f = loft(R_, cap=False); o = mk('shoe', p, f, mat('shoes', '#2a211d')); outward(o); weigh(o, w_shoe)
                p, f = loft([ring(0, off - .001), ring(.003, off + .0018), ring(sole, off + .0018), ring(sole + .002, off - .003)]); o = mk('sole', p, f, mat('sole', '#bdbab3') if tag == 'sneaker' else mat('shoes', '#2a211d')); outward(o); weigh(o, w_shoe)
    shoes('sneaker', [.034, .044, .054, .064, .072, .080] if MAN else [.032, .042, .052, .062, .072, .082], .0030, .018)
    if LADY: shoes('flat', [.020, .030, .040, .050], .0045, .010); shoes('boots', [.030, .042, .055, .070, .090, .115, .15, .19, .23, .27], .0075, .016)
    else: shoes('loafer', [.028, .038, .049, .060, .070], .0055, .018)
    # ------------------------------------------------------------ bare skin some of these leave open
    y = bP[:, 1]
    with tagged('barearm', 'skin1'):
        for s in 'LR': skin('barearm', np.where(armw(bW, s) > .5, np.minimum(limb(bP, s)[0] - ALEN * .16, ALEN - .035 - limb(bP, s)[0]), -.02), 420)
    if LADY:
        with tagged('hoseleg', 'skin2'): skin('bareleg', np.where((col(bW, 'uarmL', 'uarmR', 'farmL', 'farmR', 'handL', 'handR') < .2), np.minimum(.76 - y, y - .040), -.02), 1700)
    with tagged('bareleg', 'skin2'): skin('bareleg', np.where((col(bW, 'uarmL', 'uarmR', 'farmL', 'farmR', 'handL', 'handR') < .2), np.minimum((.72 if MAN else .60) - y, y - .040), -.02), 1400)
if not MODERN:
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
    if o.name.startswith(('head', 'hair', 'lash', 'parting', 'cap', 'curtain', 'lock', 'tail')): setv(o, grow(verts(o)))
fk = kdt(grow(fP)); HC[1] -= NECK

# ---------------------------------------------------------------- shading in the folds, stored on the vertices
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = 24
S.world = bpy.data.worlds.new('w'); S.world.light_settings.distance = .12
for o in PARTS:
    a = o.data.color_attributes.new('Col', 'BYTE_COLOR', 'POINT'); o.data.color_attributes.active_color = a; o.data.color_attributes.render_color_index = 0
bpy.ops.object.select_all(action='DESELECT')
for o in PARTS: o.select_set(True)
C.view_layer.objects.active = PARTS[0]
if MODERN:      # every choice is shaded together with one of each other kind, not with its rivals
    for r_ in range(max(len(v) for v in TAGS.values())):
        now = {k: v[r_] if r_ < len(v) else None for k, v in TAGS.items()}; show = {k: t or TAGS[k][0] for k, t in now.items()}
        bpy.ops.object.select_all(action='DESELECT'); act_ = None
        for o in PARTS:
            t, k = o.get('tag'), o.get('kind'); o.hide_render = bool(t) and show[k] != t
            if (t and now[k] == t) or (not t and r_ == 0): o.select_set(True); act_ = act_ or o
        if act_: C.view_layer.objects.active = act_; bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    for o in PARTS: o.hide_render = False
else: bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
for o in PARTS:
    a = o.data.color_attributes['Col']; n = len(o.data.vertices); c = np.empty(n * 4); a.data.foreach_get('color', c); c = c.reshape(-1, 4); E = np.empty(len(o.data.edges) * 2, int); o.data.edges.foreach_get('vertices', E); E = E.reshape(-1, 2); v = c[:, 0]
    for _ in range(3):
        s_, d_ = v.copy(), np.ones(n); np.add.at(s_, E[:, 0], v[E[:, 1]]); np.add.at(s_, E[:, 1], v[E[:, 0]]); np.add.at(d_, E[:, 0], 1); np.add.at(d_, E[:, 1], 1); v = s_ / d_
    lo = .93 if o.name.startswith(('head', 'placket', 'pocket', 'collar', 'button', 'git', 'dongjeong', 'goreum', 'cuff', 'neck', 'lapel', 'rib', 'bow', 'bare')) else .80 if o.name.startswith('hand') else .66; lo = lo + (np.maximum(lo, .95) - lo) * sm(1.33, 1.40, verts(o)[:, 1]) * (np.abs(verts(o)[:, 0]) < .13); v = lo + (1 - lo) * np.clip(v / .85, 0, 1); c = np.c_[v, v, v, np.ones(n)]      # no baked shadow round the collar: it showed as a ragged brown patch beside the neck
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
NEAR = {**{k: 1700 for k in ('shirt', 'knit', 'pants')}, 'tee': 1300, 'jacket': 2000, 'shorts': 900, 'skirt': 1500, 'barearm': 420, 'bareleg': 700, 'cap': 700, 'curtain': 900, 'lock': 1500, 'tail': 420, 'collar': 300, 'cuff': 90, 'rib': 220, 'lapel': 260, 'shoe': 520, 'sole': 160, 'hoodie': 420, 'hair': 1900 if WHO == 'man' else 1700, 'hair_base': 700 if WHO == 'man' else 1400, 'hair_braid': 1100, 'ribbon': 90, 'daenim': 72, 'sock': 260, 'baji': 2600, 'hairband': 288, 'neck_skin': 320, 'handL': 550, 'handR': 550, 'sokbaji': 580, 'button': 28}      # detail nobody sees at arm's length
FAR = {'knit': 480, 'tee': 380, 'jacket': 560, 'shorts': 200, 'skirt': 520, 'barearm': 80, 'bareleg': 160, 'cap': 220, 'curtain': 240, 'lock': 260, 'tail': 90, 'rib': 40, 'lapel': 70, 'shoe': 150, 'sole': 40, 'hoodie': 90, 'bow': 40, 'inner': 60, 'head': 1000, 'lash': 60, 'hair': 640 if MAN else 300, 'hair_base': 260 if WHO == 'man' else 420, 'hair_braid': 200, 'hair_bun': 60, 'hair_pin': 0, 'hair_knot': 50, 'hairband': 96, 'coat': 1100, 'baji': 600, 'daenim': 24, 'sock': 0, 'neck_skin': 90, 'handL': 110, 'handR': 110, 'shirt': 560, 'pants': 400, 'jeogori': 520, 'chima': 900, 'collar': 90, 'cuff': 60, 'placket': 30, 'pocket': 20, 'button': 0, 'sokbaji': 0, 'git': 60, 'dongjeong': 60, 'goreum': 30, 'goreum_loop': 40, 'goreum_knot': 24, 'parting': 24}
TINY = {'knit': 180, 'tee': 150, 'jacket': 200, 'shorts': 80, 'skirt': 190, 'barearm': 30, 'bareleg': 60, 'cap': 90, 'curtain': 90, 'lock': 80, 'tail': 30, 'rib': 0, 'lapel': 24, 'shoe': 50, 'sole': 0, 'hoodie': 30, 'bow': 0, 'inner': 20, 'head': 330, 'lash': 0, 'hair': 200 if MAN else 120, 'hair_base': 110 if WHO == 'man' else 150, 'hair_braid': 60, 'hair_bun': 24, 'hair_knot': 20, 'hairband': 32, 'coat': 380, 'baji': 220, 'daenim': 0, 'neck_skin': 0, 'handL': 36, 'handR': 36, 'shirt': 220, 'pants': 150, 'jeogori': 190, 'chima': 300, 'collar': 30, 'cuff': 0, 'placket': 0, 'pocket': 0, 'git': 24, 'dongjeong': 24, 'goreum': 12, 'goreum_loop': 0, 'goreum_knot': 0, 'parting': 8}      # across the street: a person is a finger tall on the screen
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
