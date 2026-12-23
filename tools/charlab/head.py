"""Heads with a real side view: MPFB's CC0 head, shaped by its own sliders and fitted to the painted face of the game's figure.

  python head.py <bake.json> <man|woman> <out.npz>        (run after body.py, before build.py)

The painted face is a plain front projection, so the head keeps that projection and only bends it around the eyes, nose and mouth
until the paint sits on the modelled lids and lips.  Proportions are general ones (forehead, nose, lips, chin line), nobody's likeness.
Coordinates are the game's: x = the figure's left, y up, z front.
"""
import bpy, addon_utils, json, os, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

BAKE, WHO, OUT = sys.argv[1:4]; MAN = WHO == 'man'
V = next(v for v in json.load(open(BAKE)) if v['id'] == ('pm4' if MAN else 'hf1')); K = .9 / ((V['J']['hipL'][1] + V['J']['hipR'][1]) / 2)
H = next(c for c in V['chunks'] if c['name'] == 'head'); eP = np.array(H['pos']).reshape(-1, 3) * K; eU = np.array(H['uv']).reshape(-1, 2)
f = (eP[:, 2] > .02) & (np.abs(eU - .5) < .45).all(1); SU, U0 = np.polyfit(eP[f, 0], eU[f, 0], 1); SV, V0 = np.polyfit(eP[f, 1], eU[f, 1], 1)
ty = lambda row: (1 - row / 512 - V0) / SV; tx = lambda c: (c / 512 - U0) / SU           # picture row / column to metres

if MAN:
    UP = 2; AGE, CAU, MUS = .44, .38, .5
    T = {'nose/nose-width2-decr': .6, 'nose/nose-width3-decr': .8, 'nose/nose-scale-horiz-decr': .35, 'chin/chin-width-decr': .45, 'chin/chin-bones-decr': .3, 'nose/nose-point-width-decr': .35, 'nose/nose-scale-depth-decr': .30, 'nose/nose-width1-decr': .3, 'eyes/eye-bag-decr': 1., 'eyes/eye-height2-incr': .7, 'eyes/eye-height1-incr': .5, 'eyes/eye-height3-incr': .5, 'eyes/eye-scale-incr': .6, 'nose/nose-volume-decr': .45, 'nose/nose-hump-incr': .10, 'nose/nose-point-up': .25, 'chin/chin-prominent-incr': .35,
         'mouth/mouth-trans-backward': .35, 'mouth/mouth-scale-horiz-decr': .6, 'mouth/mouth-upperlip-height-decr': .4, 'mouth/mouth-lowerlip-height-decr': .3, 'ears/ear-wing-decr': .5}
    PAINT = dict(eye=(149, 244, 78, 23.5), mouth=(379, 38)); EYE = (.0445, .0276, .0124); Y = dict(top=1.805, brow=1.694, nose=1.620, mouth=1.595, chin=1.545); WIDE, FZ, BZ = .15, .112, -.142; SINK = .002; SK = [.108, .126, .128]
else:
    UP = 2; AGE, CAU, MUS = .36, .35, .4
    T = {'nose/nose-width2-decr': .4, 'nose/nose-width3-decr': .5, 'nose/nose-point-width-decr': .45, 'nose/nose-point-up': .4, 'nose/nose-scale-depth-decr': .40, 'nose/nose-width1-decr': .3, 'eyes/eye-bag-decr': 1., 'eyes/eye-height2-incr': .9, 'eyes/eye-height1-incr': .7, 'eyes/eye-height3-incr': .7, 'eyes/eye-scale-incr': .8, 'nose/nose-volume-decr': .45, 'nose/nose-curve-concave': .25, 'chin/chin-prominent-incr': .25, 'chin/chin-width-decr': .4,
         'mouth/mouth-trans-backward': .30, 'mouth/mouth-scale-horiz-decr': .6, 'mouth/mouth-upperlip-volume-incr': .15, 'mouth/mouth-lowerlip-volume-incr': .15, 'mouth/mouth-upperlip-height-decr': .3, 'mouth/mouth-lowerlip-height-decr': .3, 'forehead/forehead-nubian-incr': .6, 'ears/ear-wing-decr': .6}
    PAINT = dict(eye=(146, 228, 85, 27), mouth=(376, 38)); EYE = (.0455, .0285, .0130); Y = dict(top=1.795, brow=1.680, nose=1.603, mouth=1.577, chin=1.533); WIDE, FZ, BZ = .21, .112, -.142; SINK = .003; SK = [.109, .124, .128]

# ---------------------------------------------------------------- the head from MPFB
bpy.ops.wm.read_factory_settings(use_empty=True); addon_utils.enable('bl_ext.user_default.mpfb', default_set=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService
from bl_ext.user_default.mpfb.services.targetservice import TargetService
TD = os.path.join(bpy.utils.user_resource('EXTENSIONS'), 'user_default', 'mpfb', 'data', 'targets')
o = HumanService.create_human(mask_helpers=False, macro_detail_dict=dict(gender=float(MAN), age=AGE, muscle=MUS, weight=.40, proportions=.65, height=.5, cupsize=.35, firmness=.6, race=dict(asian=1 - CAU, caucasian=CAU, african=0.)))
for k, w in T.items():
    d, n = k.split('/')
    for s in ('l-', 'r-') if d in ('ears', 'eyes') else ('',): TargetService.load_target(o, f'{TD}/{d}/{s}{n}.target.gz', weight=w, name=s + n)
for m in o.modifiers: m.show_viewport = False
sub = o.modifiers.new('sub', 'SUBSURF'); sub.levels = 1
bpy.context.view_layer.update(); e = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).data; n = len(e.vertices); P = np.empty(n * 3); e.vertices.foreach_get('co', P); P = P.reshape(-1, 3); P = np.c_[P[:, 0], P[:, 2], -P[:, 1]]
g = {v.name: v.index for v in o.vertex_groups}; W = {k: np.zeros(n) for k in ('body', 'lips', 'ears', 'helper-l-eye', 'helper-r-eye', 'helper-l-eyelashes-1', 'helper-l-eyelashes-2', 'helper-r-eyelashes-1', 'helper-r-eyelashes-2')}; inv = {g[k]: k for k in W}
for v in e.vertices:
    for x in v.groups:
        if x.group in inv: W[inv[x.group]][v.index] = x.weight
Q = np.array([p.vertices[:] for p in e.polygons]); has = lambda *ks: (sum(W[k] for k in ks)[Q] > .5).all(1)
top = P[W['body'] > .5, 1].max(); skin = Q[has('body') & (P[Q, 1] > top - .29).all(1)]; ball = Q[has('helper-l-eye') | has('helper-r-eye')]
tri = lambda q: np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
tree = lambda q: BVHTree.FromPolygons([Vector(p) for p in P.tolist()], tri(q).tolist())

# ---------------------------------------------------------------- only what can be seen: no mouth cavity, eye sockets or backs of the eyeballs
def seen(q, A):
    t = BVHTree.FromPolygons([Vector(p) for p in A.tolist()], np.concatenate([tri(skin), tri(ball)]).tolist()); c = A[q].mean(1); N = np.cross(A[q[:, 2]] - A[q[:, 0]], A[q[:, 3]] - A[q[:, 1]]); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-12; ok = np.zeros(len(q), bool)
    for d in np.array([[x, y, z] for x in (-1, -.5, 0, .5, 1) for y in (-.7, 0, .7) for z in (-1, -.3, .4, 1)]):
        d = d / np.linalg.norm(d)
        for i in np.nonzero(~ok & (N @ d > .05))[0]:
            if t.ray_cast(Vector(c[i] + N[i] * 2e-4), Vector(d))[0] is None: ok[i] = True
    return ok
def shown(q): ok = seen(q, P); vis = np.zeros(len(P), bool); vis[q[ok]] = True; return q[vis[q].any(1)]
skin = shown(skin); c = np.cross(P[ball[:, 2]] - P[ball[:, 0]], P[ball[:, 3]] - P[ball[:, 1]]); ball = ball[c[:, 2] > .15 * np.linalg.norm(c, axis=1)]

# ---------------------------------------------------------------- landmarks
ts, te = tree(skin), tree(ball); hit = lambda t, x, y: (lambda h: h[0].z if h[0] else -9)(t.ray_cast(Vector((x, y, 1)), Vector((0, 0, -1)))); b = P[np.unique(ball)]; b = b[b[:, 0] > 0]
gx, gy = np.meshgrid(np.arange(b[:, 0].min(), b[:, 0].max(), .0005), np.arange(b[:, 1].min(), b[:, 1].max(), .0005)); m = np.array([hit(te, x, y) > hit(ts, x, y) for x, y in zip(gx.ravel(), gy.ravel())]).reshape(gx.shape)      # what the open lids show
ex0, ex1, ey0, ey1 = gx[m].min(), gx[m].max(), gy[m].min(), gy[m].max(); mid = np.array([[y, hit(ts, 0, y)] for y in np.arange(top - .26, top - .01, .001)]); lip = P[(W['lips'] > .5)]
eyy = (ey0 + ey1) / 2; i = np.argmax(np.where(np.abs(mid[:, 0] - eyy + .035) < .03, mid[:, 1], -9)); ntip = mid[i]; q = mid[(mid[:, 0] < ntip[0]) & (mid[:, 0] > ntip[0] - .02)]; nbase = q[np.argmax(np.diff(q[:, 1], prepend=q[0, 1]))]
j = np.abs(lip[:, 0]) > np.abs(lip[:, 0]).max() * .97; my = lip[j, 1].mean(); mw = np.abs(lip[:, 0]).max(); q = mid[(mid[:, 0] < my - .02) & (mid[:, 1] > ntip[1] - .034)]; chin = q[:, 0].min(); fz = mid[np.argmin(np.abs(mid[:, 0] - eyy - .035)), 1]
print(WHO, 'eye', np.round([ex0, ex1, ey0, ey1], 4), 'nose', ntip.round(4), nbase.round(4), 'mouth', round(my, 4), round(mw, 4), 'chin', round(chin, 4), 'top', round(top, 4))

# ---------------------------------------------------------------- fit: tall and wide like the game's heads, features at the painted heights
S = 1.32; ety = ty(PAINT['eye'][1]); used = np.unique(np.concatenate([skin.ravel(), ball.ravel()])); body = P[np.unique(skin)]; zb = body[(body[:, 1] > eyy), 2].min()
def smooth(xs, ys, w=.012):
    """piecewise-linear landmark map with rounded corners"""
    t = np.linspace(-1, 1, 21); k = 1 - np.abs(t); k /= k.sum(); lo, hi = (ys[1] - ys[0]) / (xs[1] - xs[0]), (ys[-1] - ys[-2]) / (xs[-1] - xs[-2])
    f = lambda x: np.where(x < xs[0], ys[0] + (x - xs[0]) * lo, np.where(x > xs[-1], ys[-1] + (x - xs[-1]) * hi, np.interp(x, xs, ys))); return lambda x: sum(a * f(x + b * w) for a, b in zip(k, t))
fy = smooth([chin - .1, chin, my, nbase[0], eyy, top], [Y['chin'] - .132, Y['chin'], Y['mouth'], Y['nose'], ety, Y['top']]); zm = (fz + zb) / 2 - .01; fz_ = smooth([zb, zm, fz], [BZ, FZ - S * (fz - zm), FZ])
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1)); hw = np.abs(body[(body[:, 1] > eyy + .025), 0]).max()
def fit(p): return np.c_[p[:, 0] * S * (1 + WIDE * np.clip(np.abs(p[:, 0]) / hw, 0, 1) ** 2), fy(p[:, 1]), fz_(p[:, 2])]
A = fit(P); ce = fit(np.array([[(ex0 + ex1) / 2, eyy, 0], [ex0, ey0, 0], [ex1, ey1, 0]])); c0 = ce[0]; a0, b0 = (ce[2, 0] - ce[1, 0]) / 2, (ce[2, 1] - ce[1, 1]) / 2; cx, a1, b1 = EYE
A0 = A.copy(); t0 = BVHTree.FromPolygons([Vector(p) for p in A0.tolist()], tri(skin).tolist())
s = np.sign(A[:, 0]); X = np.abs(A[:, 0]); r = np.hypot((X - c0[0]) / a0, (A[:, 1] - c0[1]) / b0 * .55); near = (A[:, 2] > .03) * (1 - sm(1.0, 3.0, r)); r2 = np.hypot((X - c0[0]) / a0, (A[:, 1] - c0[1]) / b0); near = np.maximum(near, (A[:, 2] > .03) * (1 - sm(1.1, 3.2, r2)))
nx = cx + (X - c0[0]) * a1 / a0; ny = c0[1] + (A[:, 1] - c0[1]) * b1 / b0; keep = sm(0, .012, X); A[:, 0] = s * (X + near * keep * (nx - X)); A[:, 1] += near * (ny - A[:, 1])
# enlarging the eyes folds the skin around them: relax the ring between the lids and the cheek, brow and temple
E = np.concatenate([skin[:, [0, 1]], skin[:, [1, 2]], skin[:, [2, 3]], skin[:, [3, 0]]]); deg = np.bincount(E.ravel(), minlength=len(A))[:, None].clip(1)
def relax(k, it):
    for _ in range(it): q = np.zeros_like(A); np.add.at(q, E[:, 0], A[E[:, 1]]); np.add.at(q, E[:, 1], A[E[:, 0]]); A[:] += .5 * k[:, None] * (q / deg - A)
X = np.abs(A[:, 0]); r = np.hypot((X - cx) / a1, (A[:, 1] - c0[1]) / b1 * .8); front = np.zeros(len(A), bool); front[np.unique(skin)] = True; front &= (A[:, 2] > .035) & (r > 1.) & (r < 4.4); A[:, 2] -= (SINK * sm(.006, .018, X) + .30 * np.clip(X - cx + .008, 0, .040)) * (A[:, 2] > .02) * (1 - sm(1.0, 1.9, r))      # the eyes turn a little outwards, so they show from the side
for i in np.nonzero(front)[0]:      # the skin outside the lids goes back onto the face as it was before the eyes grew
    h = t0.ray_cast(Vector((A[i, 0], A[i, 1], 1)), Vector((0, 0, -1)))[0]; A[i, 2] += (h.z - A[i, 2]) * sm(1.0, 1.7, r[i]) * (1 - sm(3.2, 4.4, r[i])) if h else 0
relax(front * sm(1.05, 1.4, r) * (1 - sm(2.6, 3.6, r)) * sm(.010, .020, X) * sm(Y['mouth'] + .012, Y['mouth'] + .030, A[:, 1]), 40)
i = np.unique(ball); q = A[i]; X = np.abs(q[:, 0]) - cx; q[:, 0] += np.sign(q[:, 0]) * X * .16; q[:, 1] += (q[:, 1] - c0[1]) * .12; q[:, 2] -= .0012 * sm(.7, 1.3, np.abs(X) / a1); A[i] = q      # eyeballs reach behind the lids
# a round skull: the slider head is long and flat on top
q = (A - [0, 1.672, -.017]) / SK; q = q / np.linalg.norm(q, axis=1, keepdims=True) * SK + [0, 1.672, -.017]; w = np.maximum(sm(Y['brow'] + .012, Y['brow'] + .060, A[:, 1]), sm(.02, .09, -A[:, 2]) * sm(1.60, 1.67, A[:, 1]))[:, None] * (W['ears'] < .01)[:, None]; A += w * (q - A)
# neck: melts into the plain column the body and collars expect
relax((W['ears'] < .01) * (1 - sm(1.57, 1.61, A[:, 1])) * (1 - sm(.0, .04, A[:, 2])), 80)
n = 1 - sm(Y['chin'] - .040, Y['chin'] + .004, A[:, 1] - .022 * (1 - sm(-.01, .05, A[:, 2])) - .35 * np.clip(-A[:, 2], 0, .2) + .6 * np.clip(A[:, 2] - .035, 0, .1)); nc, nr = -.022, .0535 if MAN else .0508; d = np.c_[A[:, 0], A[:, 2] - nc]; q = d / np.maximum(np.linalg.norm(d, axis=1), 1e-6)[:, None] * nr; d += n[:, None] * (q - d); A[:, 0], A[:, 2] = d[:, 0], d[:, 1] + nc

# ---------------------------------------------------------------- paint: front projection, bent onto lids and lips; the pages leave the painted nose out
X, y = np.abs(A[:, 0]), A[:, 1]; px, prow, pw, ph = PAINT['eye']; pcx, pa, pb = abs(tx(px)), pw / 512 / SU, ph / 512 / SV; r = np.hypot((X - cx) / a1, (y - c0[1]) / b1); w = 1 - sm(1.12, 2.3, r)
qx = X + w * (pcx + (X - cx) * pa / a1 - X); qy = y + w * (ety + (y - c0[1]) * pb / b1 - y); ml = fit(np.array([[mw, my, 0]]))[0]; pm, pmw = ty(PAINT['mouth'][0]), PAINT['mouth'][1] / 512 / SU
w = (1 - sm(1., 1.8, X / ml[0])) * (1 - sm(.005, .024, np.abs(y - ml[1]))); qx = qx + w * X * (pmw / ml[0] - 1); qy = qy + w * (pm - ml[1])
if not MAN: qy = qy - .0055 * sm(ety + .018, ety + .026, y) * (1 - sm(ety + .05, ety + .07, y)) * (1 - sm(.012, .055, X))      # calmer brows: the inner ends sit higher
UV = np.c_[SU * np.sign(A[:, 0]) * qx + U0, SV * qy + V0]; k = 1 - sm(-.03, .0, A[:, 2]); UV[:, 0] += k * (np.where(A[:, 0] > 0, .998, .002) - UV[:, 0]); k = 1 - sm(-.07, -.035, A[:, 2]); UV[:, 1] += k * (.97 - UV[:, 1]); UV = UV.clip(.002, .998)      # sides and back take the blank rim of the picture

# ---------------------------------------------------------------- the eyeballs become part of the head
F = np.concatenate([skin, ball]); F = F[(A[F, 1] > 1.44).all(1)]
L = np.concatenate([Q[has(f'helper-{x}-eyelashes-{UP}')] for x in 'lr'])
t = BVHTree.FromPolygons([Vector(p) for p in A.tolist()], np.concatenate([tri(skin), tri(ball)]).tolist())
for i in np.unique(L): q = np.array(t.find_nearest(Vector(A[i]))[0]); A[i] = q + (A[i] - q) * (.28 if MAN else .36) * sm(cx - a1 * .40, cx + a1 * .8, abs(A[i, 0]))      # short lashes
L = L[(np.abs(A[L, 0]) > cx - .35 * a1).all(1)]
def pack(q): u, i = np.unique(q, return_inverse=True); return u, i.reshape(-1, 4)
u, F = pack(F); lu, LF = pack(L); np.savez_compressed(OUT, P=A[u], F=F, uv=UV[u], lips=W['lips'][u], eye=(W['helper-l-eye'] + W['helper-r-eye'])[u], ears=W['ears'][u], lashP=A[lu], lashF=LF, mouth=[ml[0], ml[1]], eyes=[cx, c0[1], a1, b1]); print('head', len(u), len(F), 'lash', len(lu), A[u].min(0).round(3), A[u].max(0).round(3))
