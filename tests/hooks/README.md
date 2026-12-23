# 추가 검사 자리

여기에 `이름.js` 파일을 두면 `tests/smoke.js`가 마지막에 함께 실행합니다.

```js
// tests/hooks/char-break.js (예: 캐릭터 스레드의 옷 깨짐 감시)
module.exports=async ({page,E,W,mode,add})=>{
  // E('게임 내부 식') 로 게임 안 값을 읽을 수 있음
  return {ok:true,detail:'설명'};
};
```
