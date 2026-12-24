// ---------- LV17 begin: 건물 층수를 건축물대장(국토교통부, 2026-12-24 받음, 도시정보팀 game_buildings.json)에 맞춤. 도시정보팀이 2026-12-24 확정한 15동 가운데 게임 값과 달랐던 4동(87·149·172·216번)과 임의 값이던 170번만 적음. 끄기 #lv=old ----------
{const LV={87:6,149:10,170:3,172:8,216:5};try{if(!/[#&]lv=old/.test(location.hash))for(const i in LV)if(blds[i])blds[i].lv=LV[i]}catch(e){}window.LV17={n:Object.keys(LV).length}}
// ---------- LV17 end ----------
