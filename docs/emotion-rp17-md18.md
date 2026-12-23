# Emotion next step: RP17 attitude + MD18 market mood (dev v10.211, 2026-12-24)

## RP17 How each keeper feels about you builds up
- **Warmth per keeper:** each stall keeper has a warmth value from -1 to 1, stored only in this browser in a new key, `ndm-rp17`. Existing `ndm-*` records are not touched.
  - Greeting: +.12
  - Buying: +.22
  - Small haggle (5–10 %): +.03
  - Hard haggle (20 %): -.12 if it worked, -.05 if it failed
  - Each new day the value fades by 10 %.
- **What the player sees:**
  - Warm keepers (≥ .45) wave and nod from 12 m, once per visit.
  - Regulars (≥ .6), up close: "우리 단골 왔네! 하나 더 얹어 드릴게요~". This is a line only; prices do not change.
  - Hurt keepers (≤ -.2), up close: "아까는 너무 깎으셨어요~ 그래도 또 와 줬네요". Each return adds +.1.
- **Line limits:** one line per keeper per visit, at most one every 15 s. No RP17 line within 6 s of another keeper line (MEM14, DR15, AG16).
- **Era speech:** 1897 lines use 하오체. English, Japanese and Chinese are included.

## MD18 Market mood
- **What sets the mood:** the market's valence and energy are read once per second from:
  - rain
  - the time of day (DR15)
  - the plaza busking
  - N11 events (a sale is cheerful, a lost child is worrying)
  - the player's own purchases
- **How it spreads:** the market mood follows slowly (about 20 s). People within 40 m of the player catch it a few at a time, and more strongly near its source, so it ripples outward.
- **Effects:**
  - Walking pace ±12 %.
  - Chatter frequency and lines that match the reason ("오늘 시장 북적북적하네!", "비 오니까 손님이 없네…", "저기 공연한대!").
  - Laughing or sighing poses.
- Nothing new is drawn and nothing is saved.

## Tests (headless, PC and phone)
**RP17:**
- warmth .8: wave + regular line
- warmth -.5: sulk line, then recovers to -.3
- greeting: +.12 recorded

**MD18:**
| Mood | People's average mood | Walking pace |
|---|---|---|
| Forced cheerful | .71 | ×1.10 |
| Forced gloomy | -.53 | ×0.92 |

- Real rain was detected on phone.

**Both:** 0 errors, 0–0.2 ms (one 3 ms spike, a speech bubble being created). Also passed on the dev build that already includes the new 3D body (v10.210).
