# charlab: characters on an MPFB body (3D test page only, not the game)

1. `node dump-current.js <three.min.js r128> current.json`: the two bodies as the game shows them now
2. `tools/charbake` high-resolution bake of pm4 and hf1 (face, head, shoes) -> `two.json`
3. `python body.py two.json man man.npz mpfb.zip` (and `woman`): MPFB body, posed and scaled to the game figure. MPFB: extensions.blender.org, 2.0.18
4. `python build.py two.json man <dir>` (and `woman`): clothes cut from the body surface, hair, skeleton, `*_near.glb`, `*_far.glb`
5. `python pack.py <dir> two.json page`, then `node shoot.js page <three.min.js> out.jpg man stand,cheer full 0,60,120`

Needs `pip install bpy` (Python 3.13). MPFB's code is GPLv3 and only used as a tool; its base body is CC0.
