// LIB: character profiles (JSON), the 12 representative characters, era/job/situation rules, a constraint-checked
// generator with stored seeds, and a Korean keyword parser for natural-language requests.
(function(G){const C=G.C;const LB={};
LB.SCHEMA_VERSION='1.0.0';
// ---- 12 representative characters ----
LB.REPS=[
 {id:'C01',name:'서윤',sex:'f',age:'young',ageN:23,region:'동아시아',occupation:'대학생·관광객',personality:['호기심이 많음','밝고 활발함'],interests:['사진','시장 먹거리'],
  face:{type:'egg',cheek:.5},eyes:{eyeType:'round',iris:'hazel'},brows:{browType:'arch'},skin:{tone:'fair'},skinFx:{blush:.45},hair:{style:'medium',color:'chestnut'},
  outfit:[{item:'blouse',color:'#f4efe6',ribbon:'#b53a4a'},{item:'pleated',color:'#4a5a78'},{item:'socks',color:'#f2f0ea'},{item:'loafers',color:'#3b2a22'}],acc:[{item:'bag',color:'#b07a4a'}],expression:[['lightSmile',1]]},
 {id:'C02',name:'도현',sex:'m',age:'young',ageN:27,region:'동아시아',occupation:'카페 직원',personality:['차분함','친근함'],interests:['커피','자전거'],
  face:{type:'oval',jawAngle:.35},eyes:{eyeType:'almond',iris:'darkbrown'},brows:{browType:'straight'},skin:{tone:'warm'},hair:{style:'sidepart',color:'darkbrown'},
  outfit:[{item:'shirt',color:'#e9eef2'},{item:'vest',color:'#8a6e4f',mat:'knit'},{item:'pants',color:'#4b463e'},{item:'sneakers',color:'#dad6cf'}],acc:[{item:'watch'}],expression:[['relaxed',1]]},
 {id:'C03',name:'하린',sex:'f',age:'child',ageN:8,region:'동아시아',occupation:'초등학생',personality:['장난스러움','활동적임'],interests:['달리기','해치'],
  face:{type:'round'},eyes:{eyeType:'curious',iris:'brown'},brows:{browType:'round',browThick:.9},skin:{tone:'light'},skinFx:{blush:.6},hair:{style:'twintail',color:'darkbrown',tie:'#ff8fa3'},
  outfit:[{item:'hoodie',color:'#f6c453'},{item:'skirt',color:'#e86a5e',flare:.5},{item:'socks',color:'#ffffff'},{item:'sneakers',color:'#ff8fa3'}],acc:[{item:'backpack',color:'#5a8dd6'}],expression:[['joy',1]]},
 {id:'C04',name:'준호',sex:'m',age:'child',ageN:9,region:'동아시아',occupation:'초등학생',personality:['호기심이 많음','사교적임'],interests:['곤충','블록'],
  face:{type:'chubby'},eyes:{eyeType:'bright',iris:'darkbrown'},brows:{browType:'thick',browThick:.8},skin:{tone:'warm'},hair:{style:'kidBowl',color:'black'},
  outfit:[{item:'tshirt',color:'#3e8fd6',pat:1,color2:'#f4f4f4',patS:22},{item:'shorts',color:'#c9a46b'},{item:'socks',color:'#f4f4f4'},{item:'sneakers',color:'#2c3a52'}],hat:{item:'cap',color:'#e4572e'},expression:[['beam',1]]},
 {id:'C05',name:'민지',sex:'f',age:'teen',ageN:16,region:'동아시아',occupation:'고등학생',personality:['신중함','조용함'],interests:['독서','그림'],
  face:{type:'oval'},eyes:{eyeType:'almond',iris:'brown',lashLen:.8},brows:{browType:'soft'},skin:{tone:'porcelain'},hair:{style:'ponytail',color:'black',tie:'#2a3550'},
  outfit:[{item:'blouse',color:'#fbfbf8',ribbon:'#2a3a6a'},{item:'vest',color:'#2a3550',mat:'wool'},{item:'pleated',color:'#3a4466',pat:2,color2:'#2a3550',patS:18},{item:'socks',color:'#1f2333'},{item:'loafers',color:'#2a1d18'}],expression:[['polite',1]]},
 {id:'C06',name:'태양',sex:'m',age:'teen',ageN:17,region:'동아시아',occupation:'고등학생',personality:['밝고 활발함','장난스러움'],interests:['농구','게임'],
  face:{type:'invtri'},eyes:{eyeType:'upturned',iris:'darkbrown'},brows:{browType:'angular'},skin:{tone:'light'},hair:{style:'short',color:'black'},
  outfit:[{item:'hoodie',color:'#5c6b7a'},{item:'jeans',color:'#3f5d86'},{item:'sneakers',color:'#f2f2ee'}],expression:[['confident',1]]},
 {id:'C07',name:'은숙',sex:'f',age:'middle',ageN:56,region:'동아시아',occupation:'시장 상인',personality:['친근함','사교적임'],interests:['단골 손님','트로트'],
  face:{type:'round',cheek:.7},eyes:{eyeType:'bright',iris:'darkbrown'},brows:{browType:'arch',browThick:.8},skin:{tone:'warm'},skinFx:{blush:.4},hair:{style:'permMid',color:'darkbrown'},body:{build:['chubby']},
  outfit:[{item:'sweater',color:'#b5525a'},{item:'pants',color:'#3f3a44'},{item:'apron',color:'#e9d6a8',half:0},{item:'sneakers',color:'#e0dcd5'}],expression:[['beam',1]]},
 {id:'C08',name:'성호',sex:'m',age:'adult',ageN:44,region:'동아시아',occupation:'회사원',personality:['진지함','신중함'],interests:['등산','뉴스'],
  face:{type:'square'},eyes:{eyeType:'calm',iris:'darkbrown'},brows:{browType:'thick'},skin:{tone:'medium'},hair:{style:'classic',color:'black',beard:'stubble'},
  outfit:[{item:'shirt',color:'#eef1f5'},{item:'jacket',color:'#35404f'},{item:'pants',color:'#35404f'},{item:'loafers',color:'#1e1a18'}],acc:[{item:'glasses',color:'#3a2c24'},{item:'tie',color:'#7a2f3a'}],expression:[['listen',1]]},
 {id:'C09',name:'순자',sex:'f',age:'senior',ageN:74,region:'동아시아',occupation:'은퇴 · 손주와 시장 나들이',personality:['느긋함','친근함'],interests:['꽃','손주'],
  face:{type:'soft'},eyes:{eyeType:'elder',iris:'darkbrown'},brows:{browType:'thin'},skin:{tone:'light'},hair:{style:'elderShort',color:'grey'},
  outfit:[{item:'blouse',color:'#e9e4f2',ribbon:'#7a6aa0'},{item:'cardigan',color:'#8c6f9e'},{item:'longskirt',color:'#5a4e60'},{item:'loafers',color:'#4a3a34'}],acc:[{item:'necklace',color:'#f4f0e8'}],expression:[['happy',1]]},
 {id:'C10',name:'영철',sex:'m',age:'senior',ageN:78,region:'동아시아',occupation:'은퇴 · 동네 산책',personality:['조용함','신중함'],interests:['바둑','신문'],
  face:{type:'long'},eyes:{eyeType:'elder',iris:'darkbrown'},brows:{browType:'thick',browColor:'#9b9896'},skin:{tone:'tan'},hair:{style:'balding',color:'white',beard:'mustache'},body:{build:['thin']},
  outfit:[{item:'shirt',color:'#e6e1d4'},{item:'jacket',color:'#7a6a52',mat:'wool'},{item:'pants',color:'#5a5448'},{item:'loafers',color:'#2a2420'}],hat:{item:'fedora',color:'#5b5142'},hold:{R:{item:'cane'}},expression:[['content',1]]},
 {id:'C11',name:'아라',sex:'f',age:'toddler',ageN:2,region:'동아시아',occupation:'아기',personality:['호기심이 많음'],interests:['비눗방울'],
  face:{type:'chubby'},eyes:{eyeType:'round',iris:'darkbrown',lashLen:.6},brows:{browType:'soft',browThick:.6},skin:{tone:'porcelain'},skinFx:{blush:.7},hair:{style:'babyTuft',color:'darkbrown'},
  outfit:[{item:'onesie',color:'#f7d9a8',pat:3,color2:'#ffffff',patS:30},{item:'sneakers',color:'#f2a5b6'}],expression:[['happy',1]]},
 {id:'C12',name:'Amara',sex:'f',age:'young',ageN:29,region:'아프리카',occupation:'해외 관광객',personality:['사교적임','밝고 활발함'],interests:['사진','시장 탐방'],
  face:{type:'heart'},eyes:{eyeType:'mature',iris:'darkbrown'},brows:{browType:'arch'},skin:{tone:'deep'},hair:{style:'curly',color:'black'},
  outfit:[{item:'tshirt',color:'#f0b429'},{item:'jeans',color:'#2f4a6d'},{item:'sneakers',color:'#f2f2ee'}],acc:[{item:'backpack',color:'#2d6a4f'},{item:'earring',color:'#e8c56a'}],expression:[['beam',1]]}];
// ---- eras: allowed garments/items and Korean design notes (with what is grounded vs. assumed) ----
LB.ERAS={
 '1897':{label:'개항기 (1897)',note:'갓·두루마기·쪽머리·짚신. 고무신은 1920년대 이후 보급이라 쓰지 않음.',allow:['jeogoriM','jeogoriF','baji','chima','durumagi','jipsin','apron'],hats:['gat'],hair:['sangtu','jjok','daenggi'],ban:['phone','camera','glasses','backpack','sneakers','jeans','hoodie']},
 '1950':{label:'1950년대',note:'전후. 한복과 서양식 복장이 섞임. 중절모·재킷·고무신.',allow:['jeogoriF','chima','shirt','jacket','pants','coat','gomusin','loafers','skirt','longskirt','blouse','vest'],hats:['fedora'],hair:['jjok','permMid','classic','short','sidepart','medium'],ban:['phone','sneakers','jeans','hoodie','techsuit']},
 '1960':{label:'1960년대',note:'원피스·단발 파마, 남성 셔츠와 바지.',allow:['dress','blouse','skirt','shirt','pants','jacket','loafers','gomusin','cardigan'],hats:['fedora'],hair:['bob','permMid','classic','sidepart','short'],ban:['phone','hoodie','techsuit']},
 '1970':{label:'1970년대',note:'검정 교복과 학생모, 나팔바지, 미니 원피스, 긴 생머리.',allow:['gakuran','pants','bellbottom','dress','blouse','skirt','shirt','loafers','sneakers','longtee'],hats:['schoolcap'],hair:['longStraight','short','sidepart','permMid','bob'],ban:['phone','hoodie','techsuit']},
 '1980':{label:'1980년대',note:'점퍼, 청바지, 운동화. 교복 자율화(1983) 이후 사복.',allow:['jumper','jeans','sweater','shirt','skirt','sneakers','longtee','tshirt','pants'],hats:['cap'],hair:['wavy','permMid','short','medium'],ban:['phone','techsuit']},
 '1990':{label:'1990년대',note:'큰 후드티, 통 넓은 청바지, 모자.',allow:['hoodie','jeans','tshirt','longtee','sneakers','skirt','jumper'],hats:['cap','beanie'],hair:['short','medium','longStraight','bob'],ban:['phone','techsuit']},
 '2020':{label:'2020년대 (현재)',note:'현재 시장 풍경. 스마트폰 허용.',allow:'*',hats:['cap','beanie','strawhat'],hair:'*',ban:['techsuit']},
 'future':{label:'근미래',note:'테크웨어와 발광 라인. 가상의 디자인.',allow:'*',hats:[],hair:'*',ban:['jipsin','gomusin']}};
LB.JOBS={student:'학생',teacher:'교사',office:'회사원',police:'경찰관',doctor:'의사',nurse:'간호사',engineer:'기술자',merchant:'상인',artist:'예술가',safety:'안전요원',chef:'요리사',delivery:'배달원',porter:'짐꾼'};
// ---- palettes that keep a crowd harmonious ----
LB.PAL={warm:['#c8584d','#e2a45a','#e9d6a8','#7a5a3a','#f4efe6','#4a5a78','#2f4a6d','#8c6f9e','#5a8a6a','#b5525a','#35404f','#d9c6a5'],
 era1897:['#f4efe2','#e8e1cf','#d9cfb8','#4a4038','#8a3a3a','#2f3a4a','#c9b07a'],era1970:['#2a2a2e','#e9e4d6','#c8584d','#3f5d86','#d9a441','#7a5a3a'],future:['#e9eef2','#2c3038','#59e3ff','#9b7bff','#cfd5dc']};
// ---- generator ----
const pick=(r,a)=>a[Math.floor(r()*a.length)];
LB.generate=function(req={}){const seed=req.seed!=null?req.seed:Math.floor(Math.random()*1e9);const r=C.rng(seed);const era=req.era||'2020';const E=LB.ERAS[era];
 const age=req.age||pick(r,['child','teen','young','young','adult','adult','middle','middle','senior']);const sex=req.sex||(r()<.5?'f':'m');const kid=['infant','toddler','child'].includes(age);
 const tone=req.skin||pick(r,req.region==='아프리카'?['brown','deep','ebony']:req.region==='남아시아'?['tan','olive','brown']:req.region==='유럽'?['porcelain','fair','light']:['porcelain','fair','light','warm','medium','tan']);
 const types=Object.keys(G.HEAD.TYPES);const ft=req.faceType||pick(r,kid?['round','chubby','soft','egg']:types);
 const eyeTypes=age==='senior'?['elder','calm','droopy']:kid?['round','curious','bright']:['round','almond','narrow','droopy','upturned','calm','curious','bright','mature'];
 const hairOK=s=>E.hair==='*'||E.hair.includes(s);
 let hs=req.hair||pick(r,(age==='senior'?(sex==='f'?['elderShort','permMid','jjok']:['elderShort','balding','classic','sangtu']):age==='middle'?(sex==='f'?['permMid','bob','medium','updo','jjok']:['classic','sidepart','short','balding','sangtu']):
  kid?(sex==='f'?['twintail','bob','kidBowl','ponytail','braid','daenggi']:['kidBowl','short','sports','daenggi']):(sex==='f'?['medium','longStraight','bob','ponytail','wavy','updo','braid','curly','jjok','daenggi']:['short','sidepart','classic','sports','curly','medium','sangtu','daenggi'])).filter(hairOK).concat([]));
 if(!hs)hs=sex==='f'?'jjok':'sangtu';
 const pal=era==='1897'?LB.PAL.era1897:era==='1970'?LB.PAL.era1970:era==='future'?LB.PAL.future:LB.PAL.warm;const col=()=>pick(r,pal);
 const ok=it=>(E.allow==='*'||E.allow.includes(it))&&!E.ban.includes(it);
 let outfit=[];
 if(era==='1897'){outfit=sex==='f'?[{item:'jeogoriF',color:pick(r,['#f4efe2','#e8d9a8','#e2c4c4'])},{item:'chima',color:pick(r,['#8a3a3a','#2f3a4a','#e8e1cf','#5a6a8a'])},{item:'jipsin'}]:
  [{item:'jeogoriM',color:'#f1ece0'},{item:'baji',color:'#ece6d6'},...(age==='child'||age==='teen'?[]:[{item:'durumagi',color:pick(r,['#f4efe2','#d9cfb8','#cfd6dc'])}]),{item:'jipsin'}]}
 else if(req.job)outfit=LB.jobOutfit(req.job,sex,r,era);
 else if(req.situation)outfit=LB.situationOutfit(req.situation,sex,age,r);
 else{const tops=['tshirt','longtee','shirt','blouse','sweater','hoodie','dress','gakuran','jumper','cardigan'].filter(ok).filter(t=>sex==='f'||!['blouse','dress'].includes(t)).filter(t=>t!=='gakuran'||age==='teen');
  const top=era==='future'?'techsuit':pick(r,tops.length?tops:['shirt']);outfit.push({item:top,color:col()});
  if(top!=='dress'&&top!=='techsuit'){const bots=['pants','jeans','bellbottom','shorts','skirt','pleated','longskirt'].filter(ok).filter(t=>sex==='f'||!['skirt','pleated','longskirt'].includes(t));outfit.push({item:pick(r,bots.length?bots:['pants']),color:col()})}
  if(r()<.35){const outs=['jacket','vest','cardigan','coat','jumper'].filter(ok).filter(t=>t!==top);if(outs.length)outfit.push({item:pick(r,outs),color:col()})}
  const sh=['sneakers','loafers','boots','gomusin'].filter(ok);outfit.push({item:pick(r,sh.length?sh:['loafers']),color:pick(r,['#2a2420','#e9e6e0','#5a4436','#3a3a40'])})}
 const prof={id:req.id||('G'+seed),name:req.name||null,seed,sex,age,era,region:req.region||'동아시아',occupation:req.job?LB.JOBS[req.job]:(req.occupation||'시민'),
  face:{type:ft,asym:.2+r()*.4,cheek:C.clamp(.3+r()*.5,0,1),noseH:.2+r()*.5,jawW:(r()-.5)*.8,eyeSep:(r()-.5)*.8,eyeY:(r()-.5)*.6},
  eyes:{eyeType:pick(r,eyeTypes),iris:pick(r,tone==='deep'||tone==='ebony'||tone==='brown'?['darkbrown','black','brown']:['darkbrown','brown','black','hazel','amber']),eyeTilt:(r()-.5)*.15,irisSize:.92+r()*.14},
  brows:{browType:pick(r,Object.keys(G.FACE.BROW_TYPES)),browThick:.75+r()*.55},skin:{tone},skinFx:{blush:.2+r()*.4,freckles:r()<.12?.6:0},
  hair:{style:hs,color:age==='senior'?pick(r,['grey','white','ash']):pick(r,era==='1897'?['black','darkbrown']:['black','darkbrown','brown','chestnut','black','honey']),beard:(sex==='m'&&(age==='middle'||age==='senior')&&r()<.35)?pick(r,['mustache','goatee','stubble','full']):'none'},
  body:{build:[pick(r,kid?['std','slim','chubby']:['thin','slim','std','std','sturdy','chubby','heavy','muscle'])].concat(r()<.2?[pick(r,['short','tall'])]:[])},
  outfit,acc:[],hat:null,expression:[[pick(r,['neutral','relaxed','lightSmile','curious','focus','content','bored','listen']),.8+r()*.2]],
  personality:[pick(r,['밝고 활발함','차분함','친근함','호기심이 많음','신중함','사교적임','조용함','장난스러움','진지함','활동적임','느긋함'])],
  behavior:{walkSpeed:+(.8+r()*.5).toFixed(2),pauseSec:+(1+r()*5).toFixed(1),lookAround:+r().toFixed(2),reaction:+(.2+r()*.8).toFixed(2)}};
 if(era==='1897'&&sex==='m'&&(age!=='child'&&age!=='teen')&&!['sangtu'].includes(hs))prof.hair.style='sangtu';
 if(era==='1897'&&sex==='m'&&prof.hair.style==='sangtu')prof.hat={item:'gat',color:'#1a1a1c'};
 if(era==='1970'&&age==='teen'&&sex==='m'){prof.outfit=[{item:'shirt',color:'#f2f2ee'},{item:'gakuran',color:'#1f2026'},{item:'pants',color:'#1f2026'},{item:'loafers',color:'#1a1614'}];prof.hat={item:'schoolcap',color:'#1f2026'};prof.hair.style='short'}
 if(era==='2020'&&r()<.25)prof.acc.push({item:pick(r,['bag','backpack','glasses','watch','scarf'])});
 if(era==='2020'&&r()<.15)prof.hold={R:{item:'phone'}};
 const X=(req.job&&LB.JOB_EXTRA[req.job])||(req.situation&&LB.SIT_EXTRA[req.situation]);
 if(X){if(X.hat)prof.hat=Object.assign({},X.hat);if(X.acc)prof.acc=prof.acc.concat(X.acc.map(a=>Object.assign({},a)));if(X.hold)prof.hold=JSON.parse(JSON.stringify(X.hold));if(X.pose)prof.pose=X.pose;if(X.expression)prof.expression=X.expression}
 if(req.patch)Object.assign(prof,req.patch);
 prof.checks=LB.validate(prof);return prof};
LB.jobOutfit=function(job,sex,r,era){const f=sex==='f';switch(job){
 case'student':return[{item:'blouse',color:'#fbfbf8',ribbon:'#2a3a6a'},{item:'vest',color:'#2a3550'},{item:f?'pleated':'pants',color:'#3a4466',pat:f?2:0,color2:'#2a3550'},{item:'loafers',color:'#2a1d18'}];
 case'teacher':return[{item:'shirt',color:'#f4efe6'},{item:'cardigan',color:'#7a8f6a'},{item:f?'longskirt':'pants',color:'#4a4a52'},{item:'loafers',color:'#4a3a2e'}];
 case'office':return[{item:'shirt',color:'#eef1f5'},{item:'jacket',color:'#2f3a4a'},{item:f?'skirt':'pants',color:'#2f3a4a',flare:.12},{item:'loafers',color:'#1e1a18'}];
 case'police':return[{item:'shirt',color:'#2c3d5a'},{item:'pants',color:'#1f2a3d'},{item:'hivis',color:'#d7f23c'},{item:'boots',color:'#141414'}];
 case'doctor':return[{item:'shirt',color:'#cfe3f2'},{item:'pants',color:'#3a4250'},{item:'whitecoat',color:'#f7f8f8'},{item:'loafers',color:'#2a2a2e'}];
 case'nurse':return[{item:'tshirt',color:'#8fc8c3'},{item:'pants',color:'#8fc8c3'},{item:'sneakers',color:'#f2f2f2'}];
 case'engineer':return[{item:'longtee',color:'#3d5a80'},{item:'pants',color:'#3d5a80'},{item:'hivis',color:'#ff8a3d'},{item:'boots',color:'#5a4030'}];
 case'merchant':return[{item:'sweater',color:'#c8584d'},{item:'pants',color:'#3f3a44'},{item:'apron',color:'#e9d6a8'},{item:'sneakers',color:'#e0dcd5'}];
 case'artist':return[{item:'longtee',color:'#f2e9d8'},{item:'apron',color:'#6a7a8a'},{item:'jeans',color:'#3f5d86'},{item:'boots',color:'#6a4a30'}];
 case'safety':return[{item:'tshirt',color:'#e4572e'},{item:'shorts',color:'#1f2a3d'},{item:'sneakers',color:'#f2f2f2'}];
 case'chef':return[{item:'chefcoat',color:'#fafafa'},{item:'pants',color:'#2a2a2e',pat:2,color2:'#f4f4f4',patS:30},{item:'apron',color:'#2a2a2e',half:1},{item:'loafers',color:'#141414'}];
 case'delivery':return[{item:'longtee',color:'#2a2a2e'},{item:'jumper',color:'#1f8a70'},{item:'pants',color:'#2a2a2e'},{item:'sneakers',color:'#e9e6e0'}];
 case'porter':return[{item:'longtee',color:'#7a6a52'},{item:'pants',color:'#4a4238'},{item:'boots',color:'#3a3028'}];}
 return[{item:'tshirt',color:'#ccc'},{item:'pants',color:'#444'},{item:'sneakers',color:'#eee'}]};
LB.JOB_EXTRA={police:{hat:{item:'policecap',color:'#1f2a3d'},hold:{R:{item:'baton'}},pose:'patrol'},doctor:{acc:[{item:'stethoscope'}],pose:'listen'},nurse:{acc:[{item:'watch'}],pose:'talk'},
 engineer:{hat:{item:'helmet',color:'#f2c230'},hold:{R:{item:'wrench'}},pose:'point'},merchant:{pose:'sell'},artist:{hold:{L:{item:'palette'}},hat:{item:'beanie',color:'#7a3a4a'},pose:'think'},
 safety:{hat:{item:'cap',color:'#e4572e'},acc:[{item:'goggles'}],pose:'point'},chef:{hat:{item:'hachimaki',color:'#fafafa'},pose:'sell'},delivery:{hat:{item:'helmet',color:'#1f8a70'},pose:'carry'},
 teacher:{acc:[{item:'glasses'}],pose:'teach'},office:{acc:[{item:'tie',color:'#7a2f3a'}],pose:'talk'},student:{acc:[{item:'backpack',color:'#3a4466'}],pose:'stand'},porter:{acc:[{item:'jige'}],pose:'stand'}};
LB.situationOutfit=function(sit,sex,age,r){const f=sex==='f';switch(sit){
 case'pool':return[{item:'swimsuit',color:f?'#e86a8a':'#2f6fb0',pat:f?3:1,color2:'#ffffff',patS:f?30:14}];
 case'rain':return[{item:'longtee',color:'#e9e4d6'},{item:'coat',color:'#d9b25a',mat:'synthetic'},{item:'pants',color:'#3a3a44'},{item:'boots',color:'#2f4a3a'}];
 case'winter':return[{item:'sweater',color:'#c8584d'},{item:'coat',color:'#5a4a3a',long:1},{item:'pants',color:'#3a3a44'},{item:'boots',color:'#3a2a22'}];
 case'summer':return[{item:'tshirt',color:'#f2f2ee'},{item:'shorts',color:'#5a8dd6'},{item:'sneakers',color:'#ffffff'}];
 case'wedding':return f?[{item:'dress',color:'#f7d4d8',mat:'silk',flare:.6,len:-.2,sleeve:.15},{item:'loafers',color:'#e8c9b0'}]:[{item:'shirt',color:'#ffffff'},{item:'jacket',color:'#1f2430'},{item:'pants',color:'#1f2430'},{item:'loafers',color:'#141414'}];
 case'festival':return[{item:'tshirt',color:'#ff8a3d'},{item:'jeans',color:'#3f5d86'},{item:'sneakers',color:'#f2f2ee'}];}
 return[{item:'tshirt',color:'#ccc'},{item:'pants',color:'#444'},{item:'sneakers',color:'#eee'}]};
LB.SIT_EXTRA={pool:{hat:{item:'swimcap',color:'#f2f2f2'},acc:[{item:'goggles'},{item:'tube'}],hold:{R:{item:'towel'}},expression:[['beam',1]]},rain:{hold:{R:{item:'umbrella',color:'#3a6ea5'}},expression:[['relaxed',1]]},
 winter:{acc:[{item:'scarf',color:'#c8434f'}],hat:{item:'beanie',color:'#e9e4d6'},expression:[['cold',.8]]},summer:{hat:{item:'strawhat',color:'#e2c27a'},expression:[['hot',.9]]},
 wedding:{expression:[['happy',1]]},festival:{pose:'cheer',expression:[['laugh',1]]}};
// ---- constraint checks (16.3) ----
LB.validate=function(p){const out=[];const E=LB.ERAS[p.era||'2020'];
 for(const it of p.outfit||[]){if(E&&E.ban.includes(it.item))out.push(['시대-의상',`${it.item}은 ${E.label}에 맞지 않음`,'fail']);else if(E&&E.allow!=='*'&&!E.allow.includes(it.item))out.push(['시대-의상',`${it.item}: ${E.label} 근거 미확인`,'warn'])}
 for(const a of(p.acc||[]).concat(p.hold?Object.values(p.hold):[])){const k=a.item||a;if(E&&E.ban.includes(k))out.push(['시대-소품',`${k}은 ${E.label}에 없음`,'fail'])}
 if(['infant','toddler','child'].includes(p.age)&&(p.outfit||[]).some(o=>['jacket','coat','gakuran','hivis','techsuit'].includes(o.item)))out.push(['연령-의상','어린이에게 성인 의상','warn']);
 if(p.hat&&p.hat.item==='gat'&&p.era!=='1897'&&p.era!=='1950')out.push(['시대-모자','갓은 개항기 시안에만','warn']);
 const slots={};for(const o of p.outfit||[]){const c=G.WEAR&&G.WEAR.CAT[o.item];if(!c)continue;slots[c.slot]=(slots[c.slot]||0)+1}
 if(slots.top>1)out.push(['착용','상의가 두 벌','warn']);if(slots.bottom>1)out.push(['착용','하의가 두 벌','warn']);if(!slots.shoes&&!(p.outfit||[]).some(o=>o.item==='swimsuit'))out.push(['착용','신발 없음','warn']);
 // colour harmony: very low contrast between top and bottom, or clashing saturated hues
 const cs=(p.outfit||[]).filter(o=>o.color).map(o=>{const c=new THREE.Color(o.color);const h={};c.getHSL(h);return h});
 for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++){const a=cs[i],b=cs[j];const dh=Math.min(Math.abs(a.h-b.h),1-Math.abs(a.h-b.h));if(a.s>.6&&b.s>.6&&dh>.25&&dh<.45)out.push(['색 조화','채도 높은 보색 충돌','warn'])}
 if(!out.length)out.push(['검증','시대·연령·착용·색 조화 통과','pass']);return out};
// similarity between two profiles (0 = identical look, 1 = very different) for crowd checks
LB.distance=function(a,b){let d=0;const add=(x,w)=>{d+=x?w:0};add(a.sex!==b.sex,.12);add(a.age!==b.age,.12);add(a.face.type!==b.face.type,.1);add(a.eyes.eyeType!==b.eyes.eyeType,.1);add(a.hair.style!==b.hair.style,.14);add(a.hair.color!==b.hair.color,.06);
 add(a.skin.tone!==b.skin.tone,.08);add((a.outfit[0]||{}).item!==(b.outfit[0]||{}).item,.1);add((a.outfit[0]||{}).color!==(b.outfit[0]||{}).color,.08);add(a.body.build[0]!==b.body.build[0],.1);return d};
LB.crowd=function(n,req={}){const out=[];let seed=req.seed||1;let tries=0;while(out.length<n&&tries<n*20){tries++;const p=LB.generate(Object.assign({},req,{seed:seed++}));if(out.every(q=>LB.distance(p,q)>.3))out.push(p)}return out};
// ---- Korean keyword parser (rule based; the generator's 'natural language' mode) ----
LB.parse=function(text){const t=text||'';const req={};const notes=[];
 const m=t.match(/(\d{4})\s*년대?/);if(m){const y=+m[1];req.era=y<1910?'1897':y<1960?'1950':y<1970?'1960':y<1980?'1970':y<1990?'1980':y<2000?'1990':'2020';notes.push('시대 '+req.era)}
 if(/개항|조선/.test(t))req.era='1897';if(/근미래|미래/.test(t))req.era='future';
 const a=t.match(/(\d{1,2})0대/);if(a){const n=+a[1];req.age=n<=1?'teen':n<=2?'young':n<=3?'young':n<=4?'adult':n<=5?'middle':'senior';notes.push('나이 '+a[0])}
 if(/아기|영아/.test(t))req.age='toddler';if(/어린이|초등/.test(t))req.age='child';if(/청소년|고등|중학/.test(t))req.age='teen';if(/할머니|할아버지|노인/.test(t))req.age='senior';
 if(/여성|여자|여학생|할머니|소녀|엄마/.test(t))req.sex='f';if(/남성|남자|남학생|할아버지|소년|아빠/.test(t))req.sex='m';
 const hairMap={'단발':'bob','중단발':'medium','긴 생머리':'longStraight','생머리':'longStraight','포니테일':'ponytail','트윈테일':'twintail','양갈래':'twintail','땋은':'braid','올림머리':'updo','웨이브':'wavy','곱슬':'curly','파마':'permMid','가르마':'sidepart','스포츠':'sports','대머리':'bald','쪽머리':'jjok','상투':'sangtu','댕기':'daenggi'};
 for(const k in hairMap)if(t.includes(k)){req.hair=hairMap[k];notes.push('머리 '+k)}
 const faceMap={'둥근 얼굴':'round','동그란 얼굴':'round','계란형':'egg','타원형':'oval','사각':'square','역삼각':'invtri','하트형':'heart','긴 얼굴':'long','넓은 얼굴':'wide','각진':'angular','갸름':'slim','볼살':'chubby'};
 for(const k in faceMap)if(t.includes(k)){req.faceType=faceMap[k];notes.push('얼굴 '+k)}
 const sit={'수영장':'pool','해수욕':'pool','비 오는':'rain','우산':'rain','겨울':'winter','추운':'winter','여름':'summer','더운':'summer','결혼식':'wedding','축제':'festival'};for(const k in sit)if(t.includes(k)){req.situation=sit[k];notes.push('상황 '+k)}
 const jobs={'학생':'student','교사':'teacher','선생님':'teacher','회사원':'office','경찰':'police','의사':'doctor','간호사':'nurse','기술자':'engineer','상인':'merchant','화가':'artist','예술가':'artist','안전요원':'safety','요리사':'chef','배달':'delivery','짐꾼':'porter'};
 for(const k in jobs)if(t.includes(k)&&!(k==='학생'&&req.era==='1970')){req.job=jobs[k];notes.push('직업 '+k)}
 const ex={'밝은 표정':'beam','웃는':'beam','미소':'lightSmile','슬픈':'sad','화난':'anger','놀란':'surprise','졸린':'sleepy','부끄':'shy','진지':'focus'};let expr=null;for(const k in ex)if(t.includes(k)){expr=ex[k];notes.push('표정 '+k)}
 const hold={'수건':'towel','우산':'umbrella','책':'book','카메라':'camera','스마트폰':'phone','휴대폰':'phone','컵':'cup','상자':'box'};let h=null;for(const k in hold)if(t.includes(k)){h=hold[k];notes.push('소지품 '+k)}
 if(/안경/.test(t))notes.push('안경');
 const p=LB.generate(req);if(expr)p.expression=[[expr,1]];if(h)p.hold={R:{item:h}};if(/안경/.test(t))p.acc.push({item:'glasses'});
 if(req.situation&&LB.SIT_EXTRA[req.situation]){const x=LB.SIT_EXTRA[req.situation];if(x.hat)p.hat=x.hat;if(x.acc)p.acc=p.acc.concat(x.acc);if(!h&&x.hold)p.hold=x.hold;if(!expr&&x.expression)p.expression=x.expression}
 if(req.job&&LB.JOB_EXTRA[req.job]){const x=LB.JOB_EXTRA[req.job];if(x.hat)p.hat=x.hat;if(x.acc)p.acc=p.acc.concat(x.acc);if(x.hold&&!h)p.hold=x.hold;p.pose=x.pose}
 if(req.era==='1980'&&req.situation==='pool')p.outfit=[{item:'swimsuit',color:'#3a8fd6',pat:1,color2:'#ffffff',patS:10}];
 p.checks=LB.validate(p);p.parsed=notes;return p};
G.LIB=LB})(typeof window!=='undefined'?window:globalThis);
