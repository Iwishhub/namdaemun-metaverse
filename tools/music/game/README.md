# Place music in the game (BG15)

`bg15-block.js` picks one of twelve pieces from era (1897, 1950, 1970, now) and spot (calm: gate, wall, rest seats; lane: alleys and food streets; busy: the middle of the market), and moves to the next at the end of a bar once the new spot has held for 2.5 s. Night goes one mood down, rain and dusk take the top off, speech, rites and performances push it back. Off: `localStorage ndm-bg15 = "off"`; with data saver on or a file missing the old generated music plays.

1. `../place/make.py GUIDES`, `../place/play.py GUIDES TAKES` (in the folder with the ACE-Step weights, see `../README.md`; 4 to 8 minutes a piece on 4 cores and about 12 GB of memory, so run nothing heavy beside it), `../place/loop.py GUIDES TAKES BGM`.
2. `build.py live.html BGM/loops.json out.html` puts the block in, or replaces the one that is there. Upload `BGM/*.mp3` as `bgm/`.
3. `test.js SITE page.html` walks it through every case in the real page.

`../place/listen.html` is the listening page (replace `/*T*/{}` with loops.json). `../sfx/measure.js` measures the game's sound effects.
