"""Cartoon heads with a real side view: MPFB's CC0 head gives the structure, then the face is redrawn as smooth, simple volumes.

  python head.py <bake.json> <man|woman> <out.npz>        (run after body.py, before build.py)

The face is one calm surface plus a small nose, lips and chin along the middle, so the outline from the side stays clear while cheeks,
lids and mouth corners carry no bumps.  Eyes, brows and mouth are drawn (faces.js) and laid on as a plain front projection.
Proportions are general ones, nobody's likeness.  Coordinates are the game's: x = the figure's left, y up, z front.
"""
import bpy, addon_utils, json, os, sys
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

BAKE, WHO, OUT = sys.argv[1:4]; MAN = WHO == 'man'
if MAN:
    AGE, CAU, MUS = .36, .35, .45
    T = {'nose/nose-scale-depth-decr': .25, 'nose/nose-width1-decr': .3, 'nose/nose-point-up': .25, 'chin/chin-prominent-incr': .35, 'mouth/mouth-trans-backward': .35, 'ears/ear-wing-decr': .5}
    Y = dict(top=1.808, brow=1.694, eye=1.652, nose=1.612, mouth=1.588, chin=1.543); WIDE, FZ, BZ = .20, .112, -.142; SK = [.110, .128, .128]
    EYE = (.0440, .0265, .0165); NOSE, LIPS, CHIN = (.0065, .0125, 1.0), .75, 1.0
else:
    AGE, CAU, MUS = .30, .30, .35
    T = {'nose/nose-scale-depth-decr': .45, 'nose/nose-width1-decr': .3, 'nose/nose-point-up': .5, 'nose/nose-curve-concave': .25, 'chin/chin-prominent-incr': .25, 'chin/chin-width-decr': .4, 'mouth/mouth-trans-backward': .30, 'forehead/forehead-nubian-incr': .6, 'ears/ear-wing-decr': .6}
    Y = dict(top=1.803, brow=1.690, eye=1.645, nose=1.605, mouth=1.584, chin=1.546); WIDE, FZ, BZ = .23, .112, -.142; SK = [.112, .126, .128]
    EYE = (.0452, .0297, .0208); NOSE, LIPS, CHIN = (.0055, .0110, .95), .70, 1.0
JAW = ([-.02, 0, .014, .028, .042, .056, .075, .100, .130], [0, .08, .17, .19, .12, .04, -.02, -.02, 0] if MAN else [0, .08, .19, .22, .15, .05, -.03, -.03, 0]); NK = (.030, .004)      # lower face: extra width by height above the chin; neck: starts and is a plain column this far under the jaw line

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
g = {v.name: v.index for v in o.vertex_groups}; W = {k: np.zeros(n) for k in ('body', 'lips', 'ears', 'helper-l-eye', 'helper-r-eye')}; inv = {g[k]: k for k in W}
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
S = 1.32; ety = Y['eye']; body = P[np.unique(skin)]; zb = body[(body[:, 1] > eyy), 2].min()
def smooth(xs, ys, w=.012):
    """piecewise-linear landmark map with rounded corners"""
    t = np.linspace(-1, 1, 21); k = 1 - np.abs(t); k /= k.sum(); lo, hi = (ys[1] - ys[0]) / (xs[1] - xs[0]), (ys[-1] - ys[-2]) / (xs[-1] - xs[-2])
    f = lambda x: np.where(x < xs[0], ys[0] + (x - xs[0]) * lo, np.where(x > xs[-1], ys[-1] + (x - xs[-1]) * hi, np.interp(x, xs, ys))); return lambda x: sum(a * f(x + b * w) for a, b in zip(k, t))
fy = smooth([chin - .1, chin, my, nbase[0], eyy, top], [Y['chin'] - .132, Y['chin'], Y['mouth'], Y['nose'], ety, Y['top']]); zm = (fz + zb) / 2 - .01; fz_ = smooth([zb, zm, fz], [BZ, FZ - S * (fz - zm), FZ])
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((np.asarray(x, float) - a) / (b - a), 0, 1)); hw = np.abs(body[(body[:, 1] > eyy + .025), 0]).max()
def fit(p): return np.c_[p[:, 0] * S * (1 + WIDE * np.clip(np.abs(p[:, 0]) / hw, 0, 1) ** 2), fy(p[:, 1]), fz_(p[:, 2])]
A = fit(P); c0 = fit(np.array([[(ex0 + ex1) / 2, eyy, 0], [ex0, ey0, 0], [ex1, ey1, 0]])); ca, cb = (c0[2, 0] - c0[1, 0]) / 2, (c0[2, 1] - c0[1, 1]) / 2
E = np.concatenate([skin[:, [i, (i + 1) % 4]] for i in range(4)]); deg = np.bincount(E.ravel(), minlength=len(A))[:, None].clip(1)
def relax(k, it):
    for _ in range(it): q = np.zeros_like(A); np.add.at(q, E[:, 0], A[E[:, 1]]); np.add.at(q, E[:, 1], A[E[:, 0]]); A[:] += .5 * k[:, None] * (q / deg - A)

# ---------------------------------------------------------------- cartoon: one calm surface for the whole face, then nose, lips and chin added back along the middle
D = .001; gx, gy = np.arange(-.120, .1201, D), np.arange(1.47, 1.8101, D); t = BVHTree.FromPolygons([Vector(p) for p in A.tolist()], np.concatenate([tri(skin), tri(ball)]).tolist())
Zf = np.array([[(lambda h: h[0].z if h[0] else -.05)(t.ray_cast(Vector((x + 1e-5, y, 1)), Vector((0, 0, -1)))) for x in gx] for y in gy]); Zf = np.maximum(Zf, -.05)
def slide(a, n, f): b = np.pad(a, ((0, 0), (n, n)), mode='edge'); return f(np.stack([b[:, i:i + a.shape[1]] for i in range(2 * n + 1)]), 0)
Zf = np.maximum(Zf, slide(slide(Zf, 7, np.max), 7, np.min))      # small gaps in the skin are no hollows
def blur(a, sx, sy):
    for ax, s_ in ((1, sx), (0, sy)):
        r_ = int(3 * s_ / D); k = np.exp(-.5 * (np.arange(-r_, r_ + 1) * D / s_) ** 2); k /= k.sum(); a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r_, mode='edge'), k, 'valid'), ax, a)
    return a
ix = np.abs(gx) < .024; line = Zf[:, len(gx) // 2].copy(); flat = Zf.copy()
for r_ in range(len(gy)):      # no nose, lips or eye sockets in the calm surface: bridge them across the face
    if gy[r_] > Y['chin'] + .004:
        q = np.polyfit(np.r_[-.060, -.052, -.030, -.026, .026, .030, .052, .060] ** 2, np.interp([-.060, -.052, -.030, -.026, .026, .030, .052, .060], gx, Zf[r_]), 1); flat[r_, ix] = np.polyval(q, gx[ix] ** 2)
base = blur(flat, .010, .014); mb = base[:, len(gx) // 2]; ln = blur(line[:, None], .001, .0028)[:, 0]; n_ = int(.006 / D); pad = np.pad(ln, n_, mode='edge'); mx = np.array([pad[i:i + 2 * n_ + 1].max() for i in range(len(ln))]); pad = np.pad(mx, n_, mode='edge'); cl = np.array([pad[i:i + 2 * n_ + 1].min() for i in range(len(ln))]); ln = np.where(np.abs(gy - Y['mouth']) < .012, ln + .78 * (cl - ln), ln); ln = blur(ln[:, None], .001, .0012)[:, 0]      # closed lips: only a shallow line between them
d = ln - mb; up = sm(Y['nose'] - .006, Y['nose'] + .003, gy); lo = 1 - sm(Y['chin'] + .012, Y['chin'] + .024, gy); br = sm(ety - .004, ety + .016, gy)
nw = np.interp(gy, [Y['nose'], ety - .012, ety + .02], [NOSE[1], NOSE[0] * 1.15, .016]); w_ = up * nw + (1 - up) * (lo * .024 + (1 - lo) * .0135); a_ = up * (NOSE[2] * (1 - br) + .7 * br) + (1 - up) * (lo * CHIN + (1 - lo) * LIPS)
relief = (d * a_)[:, None] * np.exp(-(np.abs(gx)[None] / w_[:, None]) ** 2.4); face = base + relief; face -= .004 * np.exp(-(((np.abs(gx)[None] - EYE[0]) / .030) ** 2 + ((gy[:, None] - ety) / .022) ** 2) ** 2)      # and a soft, wide dip where the eyes are drawn
def at(x, y): u, v = np.clip((x - gx[0]) / D, 0, len(gx) - 1.001), np.clip((y - gy[0]) / D, 0, len(gy) - 1.001); i, j = u.astype(int), v.astype(int); f, g_ = u - i, v - j; return (face[j, i] * (1 - f) + face[j, i + 1] * f) * (1 - g_) + (face[j + 1, i] * (1 - f) + face[j + 1, i + 1] * f) * g_
r = np.hypot((np.abs(A[:, 0]) - c0[0, 0]) / ca, (A[:, 1] - c0[0, 1]) / cb); yc, yh = (Y['chin'] + .013 + ety + .034) / 2, (ety + .021 - Y['chin']) / 2; oval = lambda x, y: (np.abs(x) / .068) ** 4 + ((y - yc) / yh) ** 4
skin = skin[~((A[:, 2] > .02) & (oval(A[:, 0], A[:, 1]) < 1))[skin].any(1)]      # lids, nostrils and lips go: a clean patch closes the face below
under = sm(Y['chin'] - .002, Y['chin'] + .010, A[:, 1]); w = sm(.030, .062, A[:, 2]) * under * (1 - sm(.074, .092, np.abs(A[:, 0]))); A[:, 2] += w * (at(A[:, 0], A[:, 1]) - A[:, 2])
relax((W['ears'] < .01) * sm(.045, .075, np.abs(A[:, 0])) * sm(-.03, .01, A[:, 2]) * sm(1.50, 1.54, A[:, 1]), 60)
# a round skull: the slider head is long and flat on top
q = (A - [0, 1.677, -.017]) / SK; q = q / np.linalg.norm(q, axis=1, keepdims=True) * SK + [0, 1.677, -.017]; w = np.maximum(sm(Y['brow'] + .012, Y['brow'] + .060, A[:, 1]), sm(.02, .09, -A[:, 2]) * sm(1.60, 1.67, A[:, 1]))[:, None] * (W['ears'] < .01)[:, None]; A += w * (q - A)
# neck: melts into the plain column the body and collars expect
relax((W['ears'] < .01) * (1 - sm(1.57, 1.61, A[:, 1])) * (1 - sm(.0, .04, A[:, 2])), 80)
# a fuller, rounder lower face: cheeks run down into a soft jaw corner instead of a straight wedge from the ear to the neck
h = A[:, 1] - Y['chin']; A[:, 0] *= 1 + np.interp(h, *JAW) * sm(-.050, .005, A[:, 2]) * (W['ears'] < .01)
jl = Y['chin'] + .42 * np.clip(.095 - A[:, 2], 0, .105) + .35 * np.clip(-A[:, 2] - .010, 0, .2)      # the jaw line, chin to ear, then up the nape; right below it the neck starts
n = 1 - sm(jl - NK[0], jl - NK[1], A[:, 1] + .6 * np.clip(A[:, 2] - .035, 0, .1)); nc, nr = -.022, .0535 if MAN else .0508; d = np.c_[A[:, 0], A[:, 2] - nc]; q = d / np.maximum(np.linalg.norm(d, axis=1), 1e-6)[:, None] * nr; d += n[:, None] * (q - d); A[:, 0], A[:, 2] = d[:, 0], d[:, 1] + nc
relax((W['ears'] < .01) * sm(1.50, 1.52, A[:, 1]) * (1 - sm(1.585, 1.61, A[:, 1])) * sm(.030, .045, np.abs(A[:, 0])) * (1 - sm(.045, .070, A[:, 2])), 12)

# ---------------------------------------------------------------- the clean face patch, front projection for the drawing: u = x / .26 + .5, v = (y - 1.52) / .26
from mathutils.geometry import delaunay_2d_cdt
skin = skin[(A[skin, 1] > 1.44).all(1)]; u, F = np.unique(skin, return_inverse=True); F = F.reshape(-1, 4); B_ = A[u]; ear = W['ears'][u]; e = {}
for q in F:
    for a, b in zip(q, np.roll(q, -1)): e[(a, b)] = 1
rim = [(a, b) for a, b in e if (b, a) not in e and B_[a, 2] > .02 and 1.47 < B_[a, 1] < 1.75 and .6 < oval(*B_[a, :2]) < 5]; ri = sorted({v for q in rim for v in q}); ix = {v: i for i, v in enumerate(ri)}
x, y = [v.ravel() for v in np.meshgrid(np.arange(-.070, .0701, .0020), np.arange(Y['chin'], ety + .05, .0020))]; k = oval(x, y) < .93; x, y = x[k], y[k]; nr = len(ri)
co, _, tr, ov, _, _ = delaunay_2d_cdt([Vector(B_[v, :2]) for v in ri] + [Vector(p) for p in np.c_[x, y]], [(ix[a], ix[b]) for a, b in rim], [], 1, 1e-6); xy = np.array([c[:] for c in co]); org = [min(o) if o else -1 for o in ov]; new = np.empty(len(co), int); extra = []
for i, o in enumerate(org):
    if 0 <= o < nr: new[i] = ri[o]
    else: new[i] = len(B_) + len(extra); extra.append(xy[i])
extra = np.array(extra); B_ = np.concatenate([B_, np.c_[extra, at(extra[:, 0], extra[:, 1])]]); ear = np.r_[ear, np.zeros(len(extra))]; tr = np.array([t for t in tr if len(t) == 3]); q = xy[tr]; s1, s2 = q[:, 1] - q[:, 0], q[:, 2] - q[:, 0]; ccw = s1[:, 0] * s2[:, 1] - s1[:, 1] * s2[:, 0] > 0; tr = np.where(ccw[:, None], tr, tr[:, ::-1]); Fq = np.concatenate([tri(F), new[tr]]); keep, Fq = np.unique(Fq, return_inverse=True); Fq = Fq.reshape(-1, 3); B_, ear = B_[keep], ear[keep]
E = np.concatenate([Fq[:, [i, (i + 1) % 3]] for i in range(3)]); deg = np.bincount(E.ravel(), minlength=len(B_))[:, None].clip(1); X, y, z = np.abs(B_[:, 0]), B_[:, 1], B_[:, 2]
def calm(k, it):
    for _ in range(it): q = np.zeros_like(B_); np.add.at(q, E[:, 0], B_[E[:, 1]]); np.add.at(q, E[:, 1], B_[E[:, 0]]); B_[:] += .5 * k[:, None] * (q / deg - B_)
calm(sm(.02, .05, z) * (1 - sm(.045, .06, X)) * sm(Y['chin'] + .01, Y['chin'] + .02, y) * (1 - sm(ety, ety + .015, y)), 10)      # seams of the closed gaps
k = oval(B_[:, 0], y); calm(sm(.0, .02, z) * sm(.35, .8, k) * (1 - sm(1.6, 3.2, k)) * sm(Y['chin'] + .006, Y['chin'] + .02, y), 40)
calm(sm(.0, .04, z) * sm(Y['chin'] - .022, Y['chin'] - .010, y) * (1 - sm(Y['chin'] + .012, Y['chin'] + .026 + .016 * sm(.02, .05, X), y)), 14)      # round jaw line
X = np.abs(B_[:, 0]); UV = np.c_[B_[:, 0] / .26 + .5, (B_[:, 1] - 1.52) / .26]; k = 1 - sm(-.03, .0, B_[:, 2]); UV[:, 0] += k * (np.where(B_[:, 0] > 0, .998, .002) - UV[:, 0]); k = 1 - sm(-.07, -.035, B_[:, 2]); UV[:, 1] += k * (.99 - UV[:, 1]); UV = UV.clip(.002, .998)      # sides and back take the blank rim of the picture

# ---------------------------------------------------------------- upper lash: a crisp tapered line standing off the lid, so the eye reads from the side too
ex, ea, eb = EYE; t = BVHTree.FromPolygons([Vector(p) for p in B_.tolist()], Fq.tolist()); LP, LF = [], []
for s_ in (-1, 1):
    a = np.radians(np.linspace(128, 14, 13)); n0 = len(LP)
    for i, q in enumerate(a):
        x, y = ex + ea * np.cos(q) * 1.02, ety + eb * np.sin(q); k = i / 12; h = t.ray_cast(Vector((s_ * x, y, 1)), Vector((0, 0, -1)))[0]; th = (.0011 if MAN else .0016) * np.sin(np.pi * min(1, .12 + k * .75)); out = (.0016 if MAN else .0042) * k ** 1.3 + .0004
        p = np.array(h); LP += [p + [0, -th * .5, .0002], p + [s_ * out * .5, out * .45, out], p + [0, th, .0002]]
        if i: j = n0 + i * 3; LF += [(j - 3, j, j + 1, j - 2), (j - 2, j + 1, j + 2, j - 1)]
print('mouth z', round(float(at(np.array([0.]), np.array([Y['mouth'] - .003]))[0]), 4))
np.savez_compressed(OUT, P=B_, F=Fq, uv=UV, ears=ear, lashP=np.array(LP), lashF=np.array(LF)); print('head', len(B_), len(Fq), 'patch', len(tr), 'rim', len(rim), B_.min(0).round(3), B_.max(0).round(3))
