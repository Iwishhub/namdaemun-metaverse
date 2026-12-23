# AG16: NPCs that remember what you did yesterday (stage 4 prep, dev build v10.202, 2026-12-24)

## What it does
- A **day journal** kept only in this browser (localStorage `ndm-ag16`, last 7 days; nothing is sent anywhere). It records:
  - what you bought (item name, and whether the stall was food or goods)
  - which old eras you visited
  - whether you took a docent tour
  - whether you watched the plaza busking (only where the busking show exists, i.e. the dev build)
- On a later day, when you walk up to a present-day stall keeper, the keeper mentions **only what they could have heard as market talk**:
  - "어제 호떡 드셨다면서요? 오늘은 우리 집 것도 맛보세요~" (food you bought at another stall)
  - "어제 1897년 남대문까지 다녀오셨다고요? 그땐 성벽도 있었다던데!"
  - "어제 해설 들으며 한 바퀴 도셨죠?"
  - "어제 광장 공연 보셨어요?"
  - For a gap of 2 days or more, "어제" becomes "지난번에". English, Japanese and Chinese are included.
- **Limits:** each topic is mentioned once a day; at most 2 remarks per visit, at least 40 s apart. Keepers who already greeted you through MEM14 (remembering a returning customer) say nothing extra. Present-day era only.

## Stage-4 skeleton
- **know(V):** what this listener could know. It is filtered by the listener's position: purchases at their own stall are excluded.
- **plan(V):** scores each fact by salience (recency, fit with the keeper's trade, not yet told today, a small random factor).
- **say:** the line plus a nod and turning to face you.
- Only plan/say would later be swapped for an LLM. The data stays on the device.

## Tests (headless, PC and phone)
- I wrote a fake previous day and walked up to a stall keeper. Lines appeared for food, busking and 1897.
- Recording: going to 1897 and back logged the 1897 visit. After moving the record back one day and reloading, the keeper said "어제 1897년…".
- Errors: 0. Cost: 0.3 ms or less.
- Draw calls: no meshes are added, so no effect.
