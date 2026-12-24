# 행인 길 고치기 JP21 · 옛 시대 폰 PH23 · 말풍선 BU22 (2026-12-24)

- JP21 (dev v10.234): 화면 안 0.9m 넘는 순간이동은 되돌리고 돌아섬, 제자리 걸음(stk>.5) 돌아섬, 뒤로 밀리면 돌아섬.
- JP21 part 2 (dev v10.237): 시대마다 걸음길을 0.5m씩 훑어 폭 전체가 막힌 구간을 찾고(현재 4, 1897 6 — 전략팀 npc-path.js 목록과 같음), 행인은 1.5m 앞에서 길 끝처럼 돌아섬. window.NOWALK=[{x,z,hw,hd,ry,era}] 바닥 좌판은 행인 판정(sepTick~carsTick 사이)에서만 막힘으로 보고, 그 위에 선 사람은 가장 가까운 가장자리 밖으로 옮김. 시험 tests/walker-jump/jp21p.js.
- PH23: 현재 시대가 아니면 phone→look, film→point, selfie→wave.
- BU22: 말풍선 폭 300px까지 늘고 3줄까지 접힘. tests/bubble-fit/bubble.js.
- 블록 원본 blocks/. 개발판 hitFx 앞에 붙임.
