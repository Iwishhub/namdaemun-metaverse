# Fix: walkers glide while answering when you talk to them (dev v10.223, TK19)

**User report:** "When I talk to someone walking along the road, their face looks at me, but they keep sliding along the way they were going while they answer."

## Measurement method
- Every 0.1 s, track the position of every stopped walker within 45 m of the player.
- Count only movement while the legs are not stepping. This is "gliding".
- Scope:
  - Four eras, with 4 spots per era, 15–25 s at each spot.
  - In each round, talk to 3 walkers nearby.
  - Run on PC and on a phone screen.
- Data is in the subfolders of this folder (before*, after*, final).

## Cause
The cause is not today's attitude or market mood changes (RP17/MD18), and not the new body. It is older movement code: after a walker stopped, these kept running.
- **Alley and road walkers:**
  - Changing lane to get past the person ahead.
  - Two people pushing apart along the path (sepTick).
- **1897/1950/1970 era walkers:** stepping aside off their line and easing back to the line (w97o/w97sep), with the legs still.
- **Standing people:** being pushed apart from each other (sp12).
- **Other problems found:**
  - When a walker stopped, the body snapped sideways to the path and only the face turned.
  - The walker's friends kept walking.
  - On a slow device, the "hold" ended earlier than the game clock, so the walker started moving again too early.

## Fix (no edits to the existing code, a block added at the end)
- **Someone you talk to, greet or haggle with (every reaction except a glance):**
  - Pinned to the same spot and the same place on the path.
  - The whole body turns smoothly to face the player, with legs standing.
  - Friends in the same group within 4 m wait and look at them.
  - When it ends, they turn back toward their way over 0.5 s and walk on from where they stood.
- **The same hold also covers:** N11 "I saw you there" talks.
- **Others who are standing (browsing, watching, letting someone pass, resting at the end of a line):** when they are pushed a little, they take steps instead of gliding.
- **Not affected:** vendors and seated people.

## Results
| | Before | After |
|---|---|---|
| Glides during a conversation | About 1 in 3 | 0 of 43 (PC and phone, four eras) |
| All stopped walkers | About 110 glides (about 15 %) | 9 (of 517 stops, under 2 %) |
| Cost | | 0.06 ms per frame on average (max 0.2 ms) |

- Page errors: 0.

Tests: tests/talk-slide/ (slide3.js = all stopped walkers, slide2.js = talking to road walkers).
