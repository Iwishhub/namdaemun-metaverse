"""Base bodies from MPFB (MakeHuman's CC0 body), posed and scaled to the game's figure.

  python body.py <bake.json> <man|woman> <out.npz> [mpfb.zip]     (needs: pip install bpy, Python 3.13; MPFB from extensions.blender.org)

Writes the smooth 'tights' surface the clothes are cut from, the skin, the joints and the bone weights.
Coordinates are the game's: x = the figure's left, y up, z front.
"""
import bpy, addon_utils, json, math, os, sys, zipfile
import numpy as np
from mathutils import Vector, Quaternion

BAKE, WHO, OUT = sys.argv[1:4]
MAN = WHO == 'man'; RAISE = math.radians(38)
V = next(v for v in json.load(open(BAKE)) if v['id'] == ('pm4' if MAN else 'hf1'))
K = .9 / ((V['J']['hipL'][1] + V['J']['hipR'][1]) / 2); J0 = {k: np.array(p) * K for k, p in V['J'].items()}
bpy.ops.wm.read_factory_settings(use_empty=True)
d = os.path.join(bpy.utils.user_resource('EXTENSIONS'), 'user_default', 'mpfb')
if not os.path.exists(d): os.makedirs(d); zipfile.ZipFile(sys.argv[4]).extractall(d)
addon_utils.enable('bl_ext.user_default.mpfb', default_set=True)
from bl_ext.user_default.mpfb.services.humanservice import HumanService
kind = dict(gender=1., muscle=.42, weight=.36, proportions=.65) if MAN else dict(gender=0., muscle=.42, weight=.38, proportions=.65)
o = HumanService.create_human(mask_helpers=False, macro_detail_dict=dict(age=.5, height=.5, cupsize=.35, firmness=.6, race=dict(asian=1., caucasian=0., african=0.), **kind))
r = HumanService.add_builtin_rig(o, 'game_engine'); C = bpy.context
for a in (o, r): assert a.matrix_world.to_scale()[:] == (1, 1, 1)

# ---- pose: straight arms lifted a little, legs straight down, relaxed fingers
C.view_layer.objects.active = r; bpy.ops.object.mode_set(mode='POSE'); PB = r.pose.bones
g2b = lambda v: Vector((v[0], -v[2], v[1])); b2g = lambda v: np.array([v[0], v[2], -v[1]])
def spin(b, q):
    """turn a bone about its head by a world rotation"""
    m = PB[b].matrix.copy(); h = m.to_translation(); n = q.to_matrix().to_4x4() @ m; n.translation = h; PB[b].matrix = n; C.view_layer.update()
def aim(b, child, to): spin(b, (PB[child].head - PB[b].head).rotation_difference(g2b(to)))
S = 1.05 if MAN else 1.11
for s, g in (('l', 1), ('r', -1)):
    arm = [g * math.sin(RAISE), -math.cos(RAISE), 0]
    aim('upperarm_' + s, 'lowerarm_' + s, arm); aim('lowerarm_' + s, 'hand_' + s, arm); aim('hand_' + s, 'middle_01_' + s, arm)
    ax = g2b(arm).normalized(); t = PB['index_01_' + s].head - PB['pinky_01_' + s].head; t -= ax * t.dot(ax); f = g2b([0, 0, 1])       # knuckles in line with the figure's front
    a = t.angle(f) * (1 if ax.dot(t.cross(f)) > 0 else -1); a *= .85; spin('lowerarm_' + s, Quaternion(ax, a * .45)); spin('hand_' + s, Quaternion(ax, a * .55))
    side = (PB['index_01_' + s].head - PB['pinky_01_' + s].head).normalized()
    PALM = 1 if ax.cross((PB['index_01_' + s].head - PB['pinky_01_' + s].head)).dot(g2b([-g, 0, 0])) > 0 else -1      # which way along the palm's normal the palm faces (towards the thigh)
    # fingers lie side by side like a hand at rest: first closed up next to the middle finger, then bent a little more towards the little finger
    pn = ax.cross(side).normalized(); fd = lambda b, c: (PB[c].head - PB[b].head)
    m_ = fd('middle_01_' + s, 'middle_02_' + s); m_ = (m_ - pn * m_.dot(pn)).normalized()
    for f, sp in (('index', 2.5), ('ring', -2.), ('pinky', -3.5)):
        q = fd(f'{f}_01_{s}', f'{f}_02_{s}'); q = (q - pn * q.dot(pn)).normalized(); to = Quaternion(m_.cross(side).normalized(), math.radians(sp)) @ m_
        spin(f'{f}_01_{s}', q.rotation_difference(to))
    for f, cs in (('index', (9, 17, 9)), ('middle', (14, 23, 13)), ('ring', (19, 27, 16)), ('pinky', (23, 29, 18))):
        for i, c in enumerate(cs, 1): spin(f'{f}_0{i}_{s}', Quaternion(side, -g * math.radians(c)))
    # the thumb rests along the edge of the palm instead of sticking out
    for i, k in ((1, .45), (2, .55)):
        q = fd(f'thumb_0{i}_{s}', f'thumb_0{i + 1}_{s}').normalized(); to = (m_ + side * .22 + pn * (.25 * PALM)).normalized(); r_ = q.rotation_difference(to); spin(f'thumb_0{i}_{s}', Quaternion().slerp(r_, k))
    hx = J0['anL'][0] / S; k = PB['thigh_' + s].head; aim('thigh_' + s, 'calf_' + s, [g * (hx * 1.02) - k.x, -(k.z - .47), 0]); aim('calf_' + s, 'foot_' + s, [g * hx - PB['calf_' + s].head.x, -1 * (PB['calf_' + s].head.z - .067), -.02])
bpy.ops.object.mode_set(mode='OBJECT')
for m in o.modifiers:
    if m.type == 'ARMATURE': m.use_deform_preserve_volume = True
    else: m.show_viewport = False
e = o.evaluated_get(C.evaluated_depsgraph_get()).data; n = len(o.data.vertices); assert len(e.vertices) == n
P = np.empty(n * 3); e.vertices.foreach_get('co', P); P = P.reshape(-1, 3); P = np.c_[P[:, 0], P[:, 2], -P[:, 1]]
JM = {b.name: b2g(b.head) for b in PB}

# ---- scale to the game's heights
ym = [0, JM['foot_l'][1], JM['thigh_l'][1], JM['upperarm_l'][1], JM['neck_01'][1], JM['head'][1], 2]; ny, hy = (1.470, 1.560) if MAN else (1.440, 1.522)
sy = .9 + (ny - .9) * (ym[3] - ym[2]) / (ym[4] - ym[2]) + (.022 if MAN else .012)      # shoulders a touch higher: the game's heads sit on short necks
yt = [0, J0['anL'][1], .9, sy, ny, hy, hy + (2 - JM['head'][1]) * S]; z0 = -.022 - JM['neck_01'][2] * S
def fit(p): p = np.atleast_2d(p); return np.c_[p[:, 0] * S, np.interp(p[:, 1], ym, yt), p[:, 2] * S + z0 * np.interp(p[:, 1], [.05, .8], [0, 1])]
P = fit(P); JM = {k: fit(v)[0] for k, v in JM.items()}

# ---- bones of the game figure
TO = {'pelvis': 'hips', 'Root': 'hips', 'spine_01': 'spine', 'spine_02': 'spine', 'spine_03': 'chest', 'neck_01': 'neck', 'head': 'head'}
for s, g in (('l', 'L'), ('r', 'R')):
    TO.update({f'clavicle_{s}': 'clav' + g, f'upperarm_{s}': 'uarm' + g, f'lowerarm_{s}': 'farm' + g, f'thigh_{s}': 'thigh' + g, f'calf_{s}': 'shin' + g, f'foot_{s}': 'foot' + g, f'ball_{s}': 'toe' + g, f'hand_{s}': 'hand' + g})
    for f in ('index', 'middle', 'ring', 'pinky', 'thumb'):
        for i in '123': TO[f'{f}_0{i}_{s}'] = 'hand' + g
names = sorted(set(TO.values())); W = np.zeros((n, len(names))); gi = {v.index: names.index(TO[v.name]) for v in o.vertex_groups if v.name in TO}; lab = {v.name: v.index for v in o.vertex_groups}
tag = {k: np.zeros(n, bool) for k in ('body', 'helper-tights')}
for v in o.data.vertices:
    for x in v.groups:
        if x.group in gi: W[v.index, gi[x.group]] += x.weight
        for k in tag:
            if x.group == lab[k]: tag[k][v.index] = True
W /= np.maximum(W.sum(1, keepdims=True), 1e-9)
def part(m):
    F = [p.vertices[:] for p in o.data.polygons if all(m[i] for i in p.vertices)]; F = np.array([f if len(f) == 4 else (*f, f[-1]) for f in F]); u, inv = np.unique(F, return_inverse=True); return P[u], inv.reshape(-1, 4), W[u]
R = {}
for k, m in (('t', tag['helper-tights']), ('b', tag['body'])): R[k + 'P'], R[k + 'F'], R[k + 'W'] = part(m)
j = {'hips': (JM['thigh_l'] + JM['thigh_r']) / 2, 'spine': JM['spine_01'], 'chest': JM['spine_03'], 'neck': JM['neck_01'], 'head': JM['head']}
for s, g in (('l', 'L'), ('r', 'R')): j.update({'clav' + g: JM['clavicle_' + s], 'sh' + g: JM['upperarm_' + s], 'el' + g: JM['lowerarm_' + s], 'wr' + g: JM['hand_' + s], 'kk' + g: JM['middle_01_' + s], 'hip' + g: JM['thigh_' + s], 'kn' + g: JM['calf_' + s], 'an' + g: JM['foot_' + s], 'ba' + g: JM['ball_' + s]})
np.savez_compressed(OUT, bones=names, joints=json.dumps({k: v.tolist() for k, v in j.items()}), **R)
print(WHO, 'tights', R['tP'].shape, R['tF'].shape, 'body', R['bP'].shape, {k: v.round(3).tolist() for k, v in j.items() if not k.endswith('R')})
