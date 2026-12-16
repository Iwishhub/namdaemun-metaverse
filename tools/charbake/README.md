# Character bake (v10)

Builds the game's NPC and player bodies from the character engine (SDF modelling, see project files `namdaemun/char12`) and writes `chars.js`.

1. Serve this folder with `three.min.js` (r128) next to it, and put `bake1.js` in `jobs/`.
2. `node bake.js bake1 /tmp/bake1.json` builds the 21 variants in headless Chromium, poses the arms down and dumps the posed triangles per joint segment.
3. `ERR=0.01 node process.mjs /tmp/bake1.json ../../chars.js 0.02` (needs `npm i meshoptimizer@0.21`) splits each piece at the joints, simplifies it to about 4.5k–6k triangles per character and writes the game data.

In the game, `person()` builds these bodies when `chars.js` is loaded. Open the page with `#chars=old`, or set localStorage `ndm-chars` to `"old"`, to get the v9.9 bodies back.
