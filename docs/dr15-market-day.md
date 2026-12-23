# Market day routine DR15 (dev build v10.190, 2026-12-23)

## How it works
- The game had no clock, only the day, dusk and night button. While it is day, a **market clock** now runs.
  - It starts at the player's own local hour (8–17; outside that range it starts at 10).
  - It moves forward one hour every 2.5 minutes and stops at 17.
  - Dusk counts as closing time. Night means the market is closed. Switching from night back to day is the next morning (8:00).
- When the time of day changes, a short notice appears once (🕗 opening, 🍚 lunch, ☕ lull, 🌇 closing, 🌙 closed).
- One stall keeper near the player (within 26 m) does something for the time of day every 7–12 seconds (10–15 on phone). Each keeper then rests 55–85 seconds. Busy hours (10:30–12, 15–17) stay as the normal market.

| Time | Stall keepers | To the player (within 4 m, one word, at most every 12 s) |
|---|---|---|
| Opening 8–10:30 | Set out goods and count stock, greet the neighbour "일찍 나오셨네요" (the neighbour nods) | "오늘 첫 손님이세요?" / first purchase gets "**마수걸이** 고마워요!" with a bow |
| Lunch 12–13:30 | "교대로 밥 먹고 올게요", "점심 뭐 시켜 먹지?" | "점심은 드셨어요?" (to a child: "밥은 먹었니?") |
| Lull 13:30–15 | Stretch, "아함~ 한가하네" | – |
| Dusk (closing) | "떨이요, 떨이!" | "떨이니까 싸게 드릴게요!" (lines only; prices unchanged) |
| Night (closed) | Count the takings, "이제 들어가야지" | "내일 또 오세요!" |

- Speech style by era: modern era uses 해요체; 1950 and 1970 use a slightly older style; 1897 uses 하오체/하게체 (e.g. "장 섰소", "파장이오", counting copper coins).
- English, Japanese and Chinese lines and notices are included.
- If the keeper already greeted you through "remembering yesterday's visitor" (MEM14), DR15 does not speak to you again.
- Prices and the economy are not changed. The busking show (DS14) and N11–N13 are left as they are.

## Tests (headless, files in this folder)
- PC and phone, modern era and 1897, all 5 time periods plus the next morning: lines, poses and notices all appeared. "마수걸이" worked.
- Errors: 0.
- Cost: usually 0–0.3 ms, with a one-off 1.8 ms spike once.
- 1897 N13 regression: all 9 behaviours, 0 stuck.

## Panel (Claude plays each viewpoint)
- **Anthropology:** "마수걸이" and "떨이" are real market customs. "점심 드셨어요?" is a Korean greeting.
- **Environmental psychology:** the place's mood changes with the time of day.
- **Game design:** a day passes in about 22 minutes, so in one visit the player sees 2–3 periods. Coming back after night makes it the next morning.
- **Engineering:** in 1897 the stalls stand close together, so lines came too often. Lines to the player are now limited to one every 12 seconds.
- **Stage 4:** the time of day gives NPCs a goal to plan around, which is the basis for agent-driven NPCs.
