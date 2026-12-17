// Runs inside the game page (through a test-only eval hook) and lists every sentence the era-tour docent can say in
// the current language, the way the game builds them: intros, each stop's lines, the question + wrap-up, walking
// teasers and stories, the leg announcements (story / plain / "just nearby") and the goodbye.
(()=>{const out=[],seen=new Set(),bad=[];const ko=LANG==='ko',H=/[가-힣]/;
 const add=(kind,t,src)=>{if(t==null)return;t=String(t).trim();if(!t)return;if(!ko&&H.test(t)){bad.push({kind,t,src});return}if(seen.has(t))return;seen.add(t);out.push({kind,t,src:src||null})};
 const L=k=>ko?k:LX(k);const saved=tour;
 const quiet=f=>{const _s=say,_r=renderTourBar,_d=docLine;say=()=>{};renderTourBar=()=>{};docLine=()=>{};try{f()}finally{say=_s;renderTourBar=_r;docLine=_d}};
 try{for(const T of TOURS.filter(t=>t.era))for(const lv of['adult','kid']){const W=(window.WALKT||{})[T.id]||{};
  ((lv==='kid'&&T.introK)||T.intro||[]).forEach(k=>add('intro',L(k),k));
  T.stops.forEach((id,i)=>{const f=FP[id],nm=fN(f);tour={T,i,lv,path:[],pi:0,x:0,z:0,state:'here'};
   const S=(lv==='kid'&&T.S[i].sayK)||T.S[i].say;stopSay().forEach((x,j)=>add('stop',x[0],S[j]&&S[j][0]));
   const tz=(W.lead||{})[id];if(tz)(lv==='kid'&&tz.k?tz.k:tz.a||tz).forEach(k=>add('lead',L(k),k));
   if(i===0)add('ann',ko?`첫 번째 장소 「${nm}」${roJ(nm)} 갈게요. 저를 따라오세요.`:TCF('첫 번째 장소 「{0}」(으)로 갈게요. 저를 따라오세요.',nm));
   else{add('ann',ko?`이번엔 「${nm}」${roJ(nm)} 가요. 걸으면서 이야기 하나 들려 드릴게요.`:TCF('이번엔 「{0}」(으)로 가요. 걸으면서 이야기 하나 들려 드릴게요.',nm));
    add('ann',ko?`이번엔 「${nm}」${roJ(nm)} 가요.`:TCF('이번엔 「{0}」(으)로 가요.',nm));
    add('ann',ko?`이번엔 「${nm}」${roJ(nm)} 가요. 바로 근처예요.`:TCF('이번엔 「{0}」(으)로 가요. 바로 근처예요.',nm))}
   const Tt={T,i,lv,x:0,z:0};quiet(()=>docDone(Tt));add('wrap',Tt.wrapL)});
  ((lv==='kid'&&W.themeK)||W.theme||[]).forEach(k=>add('theme',L(k),k))}}
 finally{tour=saved}
 add('bye',ko?'함께해 줘서 고마워! 즐거운 시간 보내!':tr('감사합니다. 행복한 시간 되세요!'));add('bye',ko?'감사합니다. 행복한 시간 되세요!':null);
 const have=Object.keys((typeof DOCX!=='undefined'&&DOCX[LANG])||{});
 return {lang:LANG,lines:out,untranslated:bad,recorded:have}})()
