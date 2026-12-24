# FD20: food shapes and eating motions (dev build v10.242)

- `fd20.js`: about 50 foods built from code, the shape after each bite, dishes, tools, and the table that maps a menu name to a food (`LIST`).
- `fd20b.js`: the eating motion. The food is placed first and the arm follows; `userData.fd = {grip, r, L}` tells the 3D body (NB3) how to close the hand. Also other people eating near the player and the goods on the street stalls (`FD20.stall`).
- `python3 build.py live.html out.html [test folder]`: inserts or replaces the block `// ==== FD20 begin` to `// ==== FD20 end` and removes the old balls and rings from the stalls. The copy in the test folder also gets the `window.__E` hook; never upload that one.
- `python3 bump.py out.html`: raises the version number by one.
- Pictures (paths assume /tmp/w): `gal.js` all foods, `shot.js` the player, `npc.js` other people, `stall.js` the stalls. `ERA` is now, 1970, 1950 or 1897; `AV` is ba, ga, by, gy, bk or gk.

To add a food, write its shape in `fd20.js` and add one line to `LIST`. Shop item numbers and their order must not change: users' records depend on them.
