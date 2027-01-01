# charlab: characters on an MPFB body (3D test page only, not the game)

1. `node dump-current.js <three.min.js r128> current.json`: the two bodies as the game shows them now
2. `tools/charbake` high-resolution bake of pm4 and hf1 (face, head, shoes) -> `two.json`
3. `python body.py two.json man man.npz mpfb.zip` (and `woman`): MPFB body, posed and scaled to the game figure. MPFB: extensions.blender.org, 2.0.18
   Then `python head.py two.json man man_head.npz` (and `woman`): the cartoon head. MPFB's head gives the structure; the face is rebuilt as one calm surface with a small nose, lips and chin along the middle, so it is smooth in front and still has a clear profile. `game/face.js` draws eyes, brows and mouth as line art inside the game (`node faces.js <out.png>` makes a preview sheet) (man: base/happy/beam/playful, woman: three variants, each with a `_talk` and `_ah` mouth that replaces the game's dark mouth disc), laid on as a front projection; the game's expressions pick the matching drawing. Proportions are general, not anyone's likeness.
4. `python build.py two.json man <dir>` (and `woman`, `hman`, `robe`): clothes cut from the body surface, hair, skeleton, `*_near.glb`, `*_far.glb`, `*_tiny.glb`
5. `python pack.py <dir> two.json page`, then `node shoot.js page <three.min.js> out.jpg man stand,cheer full 0,60,120`

Needs `pip install bpy` (Python 3.13). MPFB's code is GPLv3 and only used as a tool; its base body is CC0.

## 게임 복사본 (3D 테스트 버전)

`node game/build-game.js <게임 index.html> page <출력 폴더> [시험용 three.min.js]`: 게임 원본은 바꾸지 않고 새 몸을 넣은 복사본을 만든다. chars.js, data.js, dc11.js, img/, vox/는 따로 복사한다.

- `game/nb3.js`: 화면을 그리기 직전에 게임의 자세(P.b, P.legs, P.arms, P.head)를 새 뼈대로 옮기고 옛 메시를 숨겼다가 그린 뒤 되돌린다. 게임 코드는 차이를 모른다. 주인공 pm4와 1897년 hf1에만 적용. 끄기 `NB3.set(false)`.
- `game/panel.js`: 새 몸/지금 몸 바꾸기, 1897년 한복 여성 앞으로 가기, 지금 화면 속도 재기.
- `game/test/`: `node run.js <시험용 index.html> s2.js`(동작 시트, JOB은 jobs.py가 만듦), `s3.js`(거리 화면과 속도).
- 주의: 블록 안 함수 선언은 게임의 같은 이름 함수(pose 등)를 덮어쓰므로 nb3.js는 함수로 감쌌다. CD1이 툰 재질의 onBeforeCompile을 덮어쓰므로 먼저 적용한 뒤 덧붙인다.

## 6th round: cuter ratio, clearer expression, 2.5D cartoon rendering
- `build.py` `grow()`: head, hair and lashes +6.5 % (man) / +7.5 % (woman) about the top of the neck, fading out down the neck so collars still fit; rounder cheeks.
- `faces.js`: larger eyes, heavier lash, brow and mouth lines. Keep `EYE` in `head.py` in step with the woman's eye size (lash strip).
- `game/nb3.js`: `cel()` two-tone shading (the face keeps about 3/4 of its light in the shade), hair shine band, `INKM`/`inkGeo()` inverted-hull ink line for near people only (7 m, phones 3.5 m; `NB3.ink=0` turns it off).
- three r128 flips `transformedNormal` for BackSide materials, so the hull is pushed out with `-=`.

- Before uploading: build without the 4th argument (that one is for tests on this machine) and run `game/check-release.sh <folder>`.

## 7th round: the neck
- `NECK` (build.py) = how far the head comes down; `DROP`/`GROW` (nb3.js) must match it and `grow()`, so hats and glasses follow.
- The game turns heads about their middle; `PIV` (nb3.js) turns the new head about the top of the neck instead.
- `neck_skin` lies under the head's own neck and must share its weights (`w_head`), or it pokes through when the head turns. The head's neck is cut into rings after thinning, so it bends without creases.
- Neck and hands use the face's shading; no baked shadow round the collar.

## 8th round: the grown-ups of 1897
- Two more models on the man's body: `hman` (jeogori, baji tied at the ankle) and `robe` (long coat over baji). `woman` now also has a bun. Hair materials ending `_a` (braid) / `_b` (bun, topknot) are picked per person in `KIND` (nb3.js), so six kinds of people come from three models.
- `side()` finds the leg of each trouser point by walking up the mesh from the knee. Going by left/right of the midline stitched the legs together, because the thighs touch.
- Details that could not be checked against a source (cut of the coat, width of the ties) are kept plain.
- The street has about 55 of them at once. Three levels now: `near` for the 6 people closest (4 on phones), `far`, and `tiny` beyond 20 m (14 m) or just out of view, where only the shadow can show. Ink lines for the 5 (3) closest. Server without GPU: 238 -> 261 ms (+10 %, 53 people); before these limits it was +39 %.

## 9th round: different people, and a player who stands out
- `game/face.js` makes the drawn face as SVG text from a few numbers. `gene(kind, seed)` mixes 7 eye types, 6 brow types, nose, mouth, moustache, wrinkles; `mood()` adds talking, smiling, laughing, sad, surprised, blinking. Painted on first use, 512 px close by and 256 px further off, dropped when unused. No face pictures in models.js any more.
- `SHAPE` (nb3.js) reshapes the resting model in the vertex shader: jaw, cheeks, chin, nose, head size, girth, belly, chest. One model, any number of builds, no extra download. `TYPES` holds the mix (slim + standard 60 %, average 17 %), dealt like cards. Old people have their own three builds.
- The player keeps the big bright eyes, full colours, hair shine, a warm rim light and a stronger ink line; people of the street are drawn with smaller, darker eyes, duller cloth and varied skin tones.
- Hands: `body.py` closes the fingers and lays the thumb along the palm. `both()` (nb3.js) lets hands meet: laid one over the other (man left on top, woman right), or palm to palm for clapping.
- Galmo: worn over the gat (Encyclopedia of Korean Culture, E0000643). Folded ones in museums are about 32 cm long (Hopp Museum 2017.138.1; AGGV 14775), which is the slope from tip to rim, so on a 50 cm gat it stands about 20 cm high instead of the earlier 37 cm.
- Server without GPU: 227 -> 243 ms (+7 %, 56 people).

## 10th round: rain, missing heads, age builds

- Missing heads were a bug of the base game, not of the new body: when an event actor runs for cover and the first point of the route is where they already stand, `ac10Tick` divides by zero, and `jd10CrowdPose` then writes NaN into the head rotation of every plaza walker. `build-game.js` patches both lines (only when the old text is there), and `before()` in `nb3.js` resets any NaN head rotation as a safety net.
- The modern raincoat is cut from the old body, so the new shirt and hair came through it. `rainG()` makes one from the new body: shirt pushed out 8.5 mm, a skirt panel, a hood fitted round the hair and face, and a cowl. `rain()` swaps it in for the render.
- `AGE` in `nb3.js` separates young and adult: height, waist, belly, shoulders, head and jaw. `MIX` gives each age its own share of builds.

## 11th round: every era, clothes and things carried
- Two modern wardrobes, `man` and `lady` (`build.py`, `tagged(tag, kind)`): 7 tops, 4 bottoms, 13 hair styles, 4 shoes in one model each; `KIND[..].W` (nb3.js) picks the pieces per person, so all the people of 1950, 1970 and now, and the children, come from two files. The children's bodies are the grown-up ones scaled bone by bone (`kidP`). Models are gzipped.
- Shoes are rings lofted round the outline of the foot; the trouser hem breaks over them.
- `game/worn.js` measures the new body and refits what the game hangs on it: caps, bucket hats, glasses, backpack, cross bag, camera, scarf, felt hat, work and school caps, baskets, porter's frame. It is pulled into `nb3.js` at the `/*WORN*/` mark by `build-game.js`.
- The palace guards' sleeveless coat, sash and cuffs were loose shells that sank into the new robe. They are now drawn on the robe by the body shader (`OVER`, `nbOver`), in rest-pose coordinates, with an ink edge.
- `calm()` smooths the normals of clothes, so the two-tone shade falls in large clean shapes.
- Seated skirts: the front chains swing 1.61 rad for `lady`; less and the thighs come through, more and the hem flares up.
- Checked: 28 modern kinds front and back, six player kinds with all accessories, raincoats and umbrellas on 24 people, 48 special characters, 13 head checks through era changes and rain (none missing). Server without GPU: now 345 -> 362 ms (+5 %, 28 people), 1950 181 -> 187 (+3 %), 1970 204 -> 217 (+6 %).

## 12th round: the beauty review
- `fringe()` replaces the row of pointed tufts: one sheet cut into a few broad locks of unequal width with rounded tips. `ends()` gives long hair a lower edge of four locks.
- `tame()` puts a ceiling on how pure and bright street clothes and raincoats may be; the sun of the game brightens every colour. The player's clothes keep theirs.
- The raincoat's skirt starts at the waist (`WY`), so there is no step at the hem of the shirt. Umbrellas hang lower.
- Seated: hands rest on the thighs (`both()`, m = 3 man, 4 woman); skirt sides hang close.
- A warm shade under the chin separates jaw and neck (`vJaw`).
- Porters' boxes became cloth bundles (`bundleG`), the head ring is flat, straw hats sit lower on a slightly roomier crown.
- The first frame of a person may still show the old body while the face is being painted; stills taken then are not faults of the new one.

## 13th round: knitted hat, face outline, soft men's fringe

- `head.py`: `JAW` widens the lower face by height above the chin, so the cheeks run into a soft jaw corner instead of a straight wedge from ear to neck; `NK` sets how far under the jaw line the neck starts and is a plain column. The rim filter of the face patch had to be widened with it (an open rim gives no triangles: "arrays used as indices must be of integer type").
- `build.py`: `fringe()` is shared by men and women; the men's `layer` and `twoblock`, and the women's `perm`, use it instead of pointed tufts. `fall()` keeps hanging hair clear of the wider cheeks. Loose locks in front of the ears moved forward, off the ear.
- `game/worn.js`: `beanG` is the knitted hat (thin crown, turned-up edge, ribs as faint colour lines, no pompom). `shell()` closes the crown and joins the seam normals.
- `game/nb3.js`: the shade under the jaw has a clean edge and a lighter tone.
- Rebuild all five models after a change to `head.py`.
- `game/nb3.js` `wide()`: a hand with a shopping bag stays outside a wide skirt or coat, and a bag set down stands clear of the hem.

## 14th round: the star group '다시봄'

- `build.py` (lady): `stage` (shirt tucked in, white collar and cuffs), `pencil` (bound to the two thighs with `w_pencil`, not to the skirt bones), `slacks`, `tie`, `tieshort`, `tieloose`, `stagebow`, `hoseleg`. Ties and bow use the material `accent`, which takes the member's own colour.
- `game/nb3.js`: `STAR` says what each member (`P.ds14m`, 0-3) wears. `nbStage` draws the waistcoat, tie stripes, waistband and hem line. The fringe of the four falls a little lower. Head at .965. Stars come before the crowd for the detailed body. While they dance, `both()` does not join the hands; `X.gap` keeps low hands from crossing. `scan()` hides the knee pieces and shirt lining made for the old body.
- `game/face.js` `STAR`: four drawn faces of their own (invented; nobody's likeness). `game/worn.js`: flower pin and headset microphone for the new head.
- Ink line: thickness follows the field of view, and a polygon offset keeps it behind buttons and hair in photos, whose depth is only 16 bit.
- Base game is now dev build v10.200 (choreography `ds14Put` works on the new body as it is).
- Tests: `game/test/star-st.js` (poses, J), `star-ph.js` (whole show and group photo), `star-fm.js` (film strip by bar, B), `star-sp.js` (speed), run with the page runner. Server without GPU, stage with 42 people: old 383, new 453 ms (+18 %).

## 15th round: a lighter show

- `game/nb3.js`: joints live outside the scene (`X.rig`) and are refreshed only when the pose changed (`stirred`, `X.dirty`). The build of a person is worked out once on the CPU (`shapeOf`, attribute `aSh`), no longer for each point of each frame in the shader. Only the simplest body casts the shadow.
- Detailed body for bystanders only within 2.5 m (2 m on phones), times the zoom of the lens, so photos still get it. Stars never drop below the light body, whose ties and bows remain.
- Light bodies are drawn from outside only: `outward()` turns parts that Blender left inside out and doubles small or flat ones. Never draw these double-sided, the doubled triangles fight.
- `borrow()` gives the light body the shading directions of the detailed one. Without it cheeks and sleeves are blotchy at 3 m.
- `game/panel.js`: the speed button counts everybody as moving (`NB3.all`), so the number is not flattering.
- Server without GPU, show, 5 runs each, smallest value: before +15 % over the old bodies, now about +3 to +6 %. The user measured 31.6 against 36.3 ms before this round (device not known).
- Tests: `game/test/near-far.js`, `one-side.js`, `show-speed.js`.

## 16th round: into the dev build, everybody at once

- `game/build-game.js` with `DEV=1 VER=vX` writes the dev build: the block between `NB3 begin` and `NB3 end` in index.html, models in `nb3/` loaded after the first frame. `game/switch.js` puts the old/new button inside the speed box only. Always build on the live page, never on an older copy.
- New bodies are made a few per frame, nearest first (`spent`, `warm`); the old body stands in until then.
- `GRIP`: fingers close round a held thing; `holds()` tells rods, round things and others apart. A guard's spear stands upright beside the robe.
- Raincoats: with a hat the hood is let down (`rainG(who,cap)`). Clothes bought for the player come through `bought()`.
- Steps match the speed: animate phase 2.2 to 3.2, player 2.8 steps/s walking and 4 running.
- Looking aside: the head stays over the collar (`SIDE` .8 cm, `BACK` 13 cm times 1-cos), turn before nod (Euler order YXZ), at most `TURN` = .65 rad; the further round, the less it nods or tilts. An earlier try with an axis 6.5 cm behind the head pushed it 5 cm to the side: do not bring that back.
- Knee skirt: while moving the knee bend above .45 rad is cut to a third and the back of the hem lifts with the calf, so the calf stays under the skirt.
- Speed on the server without GPU, 1950 and 1970, against the old bodies: -0.2 % each.
- Tests: `game/test/look.js` (WHO, SET, VW, COLS, OUT; needs gr.js in the working folder), `skirtrun.js` (AV = avatar label, OUT), `gr.js`, `pl.js`, `wk.js`, `pb.js`, `soak.js`, `spike.js`.
- Held things: the game puts them back into its own hand after every picture, so `keep()` stores where they lay in the new hand and `again()` lays them there whenever `pose()` is skipped. `still()` holds the bob of the trunk and the turn of the head for those pictures too.
- `after()` restores in reverse order, since a thing can be moved twice.
- Walkers: build-game.js lets the drawn place glide (0.12 s) after the worked-out one (`walkers glide`, `gl8`); making room had changed sides in every picture.
- Slow devices: `LV`, `GV`, `pace()`. Over 33 ms on average for 4 s: one level lighter (0 to 4, 4 = old bodies); under 21 ms for 20 s: one back. Level 4 is taken back if it does not help. Kept in `ndm-nb3lv`. Tests must set `NB3.auto=0;NB3.gv.lv=0`.
- Memory: `forget()` drops clothes nobody of this time wears (15 s on phones, 40 s else).
- Download: `lean()` in build-game.js rounds the models, 7.0 to 4.9 MB as files, about 3.7 MB gzipped.
- `samoG` in worn.js: the official's hat of the two historical figures.
- Tests: `jit.js`, `wj.js` (trembling), `gov.js` (levels), `mem.js` (memory over two rounds of all times).
- v10.222: `handful()` makes a body look through its hands again as soon as something is picked up or put down (before, up to 1.2 s later). A hanbok keeps its full walking step (`soft(a,.46,.12)`), so the feet slide no more than those of the old body; the back of a robe lifts for the heel in a run. Tests: `pick.js`, `slip.js`, `robe-run.js`.

## After the release: v10.230 to v10.236

- `ease()`: arms go to a new gesture at 14 rad/s at most. Hands high overhead stay a shoulder's width apart; "hands together" (`both()`) only below 1.62 m, or it catches the cheer.
- Food (`eats()`, `foodHold()`): the game says how a thing is held with `userData.fd = {grip, r, L}`, grip `palm`, `pinch`, `cup`, `stick`, `bar` or `pick`; without it the shape decides. The hand goes to the food, the food follows if the arm is too short. The palm turns with the forearm. The shapes and the way of eating belong to the food team's block (FD20).
- Bag handles and the bar of a trolley lie in the fist (`place()`, `trolley()`).
- The chima came out of the modeller inside out in the detailed model: it is turned in `pack()`, its pleats get calmer light, the drawn line keeps the true normals (`userData.inkN`) and lies 6 cm deeper on skirts, so folds are not dotted.
- `handful()` also counts what is visible, and a change takes a new pose in the same picture (`X.hl = null`). Before, things of people far off left the hand for two pictures.
- `load70()`: the box on the back is a cloth bundle for the old body too.
- Not solved: at level 3 for slow devices the old body has a longer skirt than the new one.
- Tests: `game/test/eat.js` (AV, F, Y), `eaters.js` (bystanders), `emotes.js`, `ease.js`, `skirt.js`; they need `gr.js` beside them or in the working folder.

## v10.246: the four singers and a knit hem

- The stars' packs are prepared first and their bodies are built without the time budget (`before()`, `warm()`); they keep the detailed model 2.6 times as far as others (`NB3.sn`, 1.2 times on slow devices).
- Photo pose `fly`: `both()` mode 5, wrists crossed on the chest, so no hand covers a face.
- `pack()`, lady: over a skirt the top's hem follows the hips, not the thighs; the ribbed band over a knit's hem is left out (thinning had made it ragged; `NB3.cutHem` counts the triangles); the skirt draws in a little under a loose top.
- Tests: `game/test/star.js` (the show: who has a new body, which model, old pieces left), `hemz.js`.

## v10.254: skirts on a bicycle

- `cycling(P)`: the player on `drive.c.cyc`, or a peer with a bicycle. "Sitting" was read from both thighs being raised past 1 rad; on pedals that is true only for part of each turn, so the skirt jumped between two shapes. On a bicycle `sit` is off, the hands stay where the game puts them and the legs keep their full stroke.
- The front of the skirt lies on each thigh (`CY`: lift, and how far the lower half falls), the back is gathered short over the saddle; a long skirt stands off at the sides.
- Test: `game/test/bike.js` (WHOS=gy:f5,gy ERA=1970 Y=1.2,-1.6), one turn of the pedals in six pictures.

## v10.256: hands on the handlebar

- `grips()`: the fists are placed from the grips of the bicycle's own steering part, so they follow it when it turns. The curl's centre lies `GRIP.t` along and `GRIP.m + GRIP.R` below the wrist.
- Everybody's own few per cent of height (`tall`) is applied after the bones, so it moves the hands off anything they were aimed at: it is left out on a bicycle.
- Test: `game/test/grip.js` (WHOS, ERA); `bike.js` takes the picture height from VH and ends with the rider getting off.

## v10.260: far people drawn with less
- Slow machines never go back to the old bodies (level 4 is gone, levels 2 and 3 keep the tiny new body at any distance). The old bodies take three times the draw calls.
- `mini(who)`: under `LV[].px` points tall, body and face are one mesh; accessories smaller than about 2 points are hidden; under `LV[].sh` points the figure casts no shadow. Each has a 10 % margin so nothing flickers at the limit.
- `unseen(P,X)`: people behind a building are not drawn. A wall of `blds` counts only after 15 rays (`CG10.los`) have hit something solid there in this era; until then everybody is drawn. A hidden person is checked every frame, a visible one every 9th. The person's `g.visible` is false only while the picture is drawn. Awnings and stall roofs do not hide anybody.
- `NB3.occ=0` turns the hiding off, `NB3.un` is the number hidden, `NB3.walls()` the state of the walls.
- Tests: `test/occ1.js` (picture with and without hiding), `test/move1.js` (the same while walking and turning), `test/mini.js` (pictures), `test/crowd-calls.js` (draw calls by kind).

## v10.272: robe run, hidden people looked at again
- A robe keeps the whole stride in a run (`soft(a,.46,1.15)`): slide .56 → .47, the old body .48. A skirt is still cut.
- A hidden person is drawn for one frame about every 3 s so that `scan()` sees an umbrella that has gone up meanwhile.
- `test/occ2.js`: the picture with and without hiding, from places with a building between; `MODE=night`, `rain` or `nightrain`.

## v10.313: long skirt on a seat
- Seated in a `longskirt`, thighs and knees came through the front of the skirt (worst on the simplest body, seen from above). `kneeless()` leaves the skin above the shin out of the drawing while the person sits (`X.fl===2`; 1 is the full skirt on the ground), and the long triangles of the simplest body are shortened to the shin.
- The front hangs a little further forward (`z=.12`) and the back panels no longer cross.
- Tests: `test/sitlong.js` (pictures, `WHO`, `LODS`, `SH` seat height), `test/stand.js` (the body is whole again after standing up).

## v10.323: men of today further apart
- `build.py`: five more short cuts (`down`, `part`, `swept`, `curl`, `crop`), made with dice of their own so the rest of the model stays byte for byte the same. `WEAR` gives almost every body number its own cut, so no extra packs; `OLDER` maps them back to the old cuts, so 1950 and 1970 are unchanged.
- `face.js` `gene(..., wide)`: wider brows, eyes, nose and mouth; `nb3.js` `mNow`, `HS` (head shapes), `HAIRS` (dark browns): only grown men of today, not the player, seniors or other eras.
- `game/test/heads.js`: line-up sheet; `GEAR=coat` checks the raincoat hood (loose shop hats are fitted for the player only, so `GEAR=cap` on others shows the raw hat).
