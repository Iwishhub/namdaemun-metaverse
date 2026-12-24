# 행인 길 고치기 JP21 · 옛 시대 폰 PH23 · 말풍선 BU22 (2026-12-24)

- JP21 (dev v10.234): 화면 안 0.9m 넘는 순간이동은 되돌리고 돌아섬, 제자리 걸음(stk>.5) 돌아섬, 뒤로 밀리면 돌아섬.
- JP21 part 2 (dev v10.237): 시대마다 걸음길을 0.5m씩 훑어 폭 전체가 막힌 구간을 찾고(현재 4, 1897 6 — 전략팀 npc-path.js 목록과 같음), 행인은 1.5m 앞에서 길 끝처럼 돌아섬. window.NOWALK=[{x,z,hw,hd,ry,era}] 바닥 좌판은 행인 판정(sepTick~carsTick 사이)에서만 막힘으로 보고, 그 위에 선 사람은 가장 가까운 가장자리 밖으로 옮김. 시험 tests/walker-jump/jp21p.js.
- PH23: 현재 시대가 아니면 phone→look, film→point, selfie→wave.
- BU22: 말풍선 폭 300px까지 늘고 3줄까지 접힘. tests/bubble-fit/bubble.js.
- 블록 원본 blocks/. 개발판 hitFx 앞에 붙임.
- v10.244 (2026-12-24): 배경팀 NW18 실제 NOWALK(now 269·1897 482·1950 605·1970 527)에 맞춤. 사각형 판정은 three.js rotation.y 방향(lx=dx*cos(ry)-dz*sin(ry)), hw/hd에 0.3m 여유 포함. 2m 격자. 길 행인은 옆 빈 줄로 2m/s 비킴(안 보이면 바로, 빈 줄 없으면 앞으로), 옛 시대 a→b 골목 행인은 선을 좌판 앞까지로 줄임, 광장 산책은 지금 자리를 지나는 다른 원으로, 서 있는 사람은 가장 가까운 가장자리 밖으로(상인·앉은 사람·식탁에서 먹는 사람 제외). 시험 tests/walker-jump/jp21p.js·probe4.js(NOWALK.hit 사용).
- v10.245: 좌판 안 사람을 옮길 때 화면 안이면 1.2m/s로 걸어 나감(P.jpo), 화면 밖이면 바로. 옛 시대 선 행인은 화면 안에서 맑은 구간 밖이면 먼저 걸어 들어간 뒤 선을 줄임. 시험 tests/walker-jump/hop.js(시대 연 직후 20초 화면 안 0.5m 넘는 튐: 1950 20·1970 13 → 0).
