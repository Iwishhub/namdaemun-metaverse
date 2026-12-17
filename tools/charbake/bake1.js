// Game NPC variants. Colors of top/bottom/shoes are replaced in game; skin and hair are recoloured there too.
const R=id=>JSON.parse(JSON.stringify(LIB.REPS.find(r=>r.id===id)));
const P=(base,patch)=>{const p=typeof base==='string'?R(base):base;delete p.hat;delete p.acc;delete p.hold;return Object.assign(p,patch)};
const mk=(sex,age,o)=>Object.assign({sex,age,face:{type:o.ft||'oval'},eyes:{eyeType:o.eye||'almond',iris:'darkbrown'},brows:{browType:o.brow||'straight'},skin:{tone:o.skin||'light'},skinFx:{blush:o.blush||.25},hair:{style:o.hair,color:o.hc||'darkbrown'},outfit:o.outfit,expression:[[o.ex||'relaxed',1]],seed:o.seed||1},o.body?{body:o.body}:{});
window.VARS=[
 // women
 {id:'f1',prof:Object.assign(P('C01',{expression:[['lightSmile',1]],outfit:[{item:'blouse',color:'#f4efe6'},{item:'pleated',color:'#4a5a78'},{item:'loafers',color:'#3b2a22'}]}),{body:{build:['slim']}})},
 {id:'f2',prof:Object.assign(P('C12',{skin:{tone:'light'},hair:{style:'longStraight',color:'black'},outfit:[{item:'tshirt',color:'#f0b429'},{item:'jeans',color:'#2f4a6d'},{item:'sneakers',color:'#f2f2ee'}],expression:[['relaxed',1]]}),{body:{build:['slim']}}),armOut:10},
 // v10.7: more of the well-liked long-haired look (same face family as f2, different hair and clothes)
 {id:'f10',prof:Object.assign(P('C12',{skin:{tone:'light'},hair:{style:'longStraight',color:'darkbrown'},outfit:[{item:'sweater',color:'#d9cbb8'},{item:'pleated',color:'#3a3f52'},{item:'loafers',color:'#2a1d18'}],expression:[['lightSmile',1]]}),{body:{build:['slim']}}),armOut:10},
 {id:'f11',prof:Object.assign(P('C12',{skin:{tone:'light'},hair:{style:'wavy',color:'black'},outfit:[{item:'blouse',color:'#f3efe8'},{item:'pants',color:'#2c2f36'},{item:'sneakers',color:'#ecebe6'}],expression:[['relaxed',1]]}),{body:{build:['slim']}}),armOut:10},
 {id:'f3',prof:Object.assign(mk('f','young',{hair:'bob',hc:'black',eye:'round',ft:'egg',blush:.4,outfit:[{item:'sweater',color:'#a8b6c4'},{item:'skirt',color:'#3a3a3e'},{item:'boots',color:'#2a2220'}],ex:'lightSmile',seed:31}),{body:{build:['slim']}})},
 {id:'f4',prof:Object.assign(mk('f','adult',{hair:'ponytail',hc:'darkbrown',eye:'almond',ft:'oval',outfit:[{item:'longtee',color:'#7a2f2a'},{item:'pants',color:'#2a2c30'},{item:'sneakers',color:'#e8e4dc'}],ex:'relaxed',seed:41}),{body:{build:['slim'],headsK:1.03}})},
 {id:'f5',prof:Object.assign(mk('f','adult',{hair:'updo',hc:'brown',eye:'upturned',ft:'heart',brow:'arch',outfit:[{item:'shirt',color:'#eef1f5'},{item:'longskirt',color:'#55504a'},{item:'loafers',color:'#1e1a18'}],ex:'lightSmile',seed:51}),{body:{build:['std']}})},
 {id:'f6',prof:Object.assign(P('C07',{outfit:[{item:'sweater',color:'#b5525a'},{item:'pants',color:'#3f3a44'},{item:'sneakers',color:'#e0dcd5'}],expression:[['lightSmile',1]]}),{body:{build:['std']}})},
 {id:'f7',prof:Object.assign(P('C09',{outfit:[{item:'blouse',color:'#e9e4f2'},{item:'longskirt',color:'#5a4e60'},{item:'loafers',color:'#4a3a34'}],expression:[['relaxed',1]]}),{body:{build:['std']}})},
 {id:'f8',prof:Object.assign(P('C05',{age:'young',outfit:[{item:'blouse',color:'#fbfbf8'},{item:'pleated',color:'#3a4466'},{item:'loafers',color:'#2a1d18'}],expression:[['lightSmile',1]]}),{body:{build:['slim'],headsK:1.035}})},
 {id:'f9',prof:Object.assign(mk('f','middle',{hair:'medium',hc:'black',eye:'calm',ft:'round',outfit:[{item:'blouse',color:'#efe9dc'},{item:'cardigan',color:'#6a7a5a'},{item:'pants',color:'#3d3d42'},{item:'loafers',color:'#2a2220'}],ex:'relaxed',seed:91}),{body:{build:['std']}})},
 // men
 {id:'m1',prof:Object.assign(P('C02',{hair:{style:'twoBlock',color:'black'},outfit:[{item:'shirt',color:'#e9eef2'},{item:'pants',color:'#4b463e'},{item:'sneakers',color:'#dad6cf'}]}),{body:{build:['slim']}})},
 {id:'m2',prof:Object.assign(P('C06',{age:'young',hair:{style:'twoBlock',color:'black'},seed:77,expression:[['relaxed',1]]}),{body:{build:['slim'],headsK:1.035}})},
 {id:'m3',prof:Object.assign(mk('m','young',{hair:'sports',hc:'black',eye:'narrow',ft:'square',outfit:[{item:'tshirt',color:'#3e5a7a'},{item:'jeans',color:'#2f4a6d'},{item:'sneakers',color:'#f2f2ee'}],ex:'relaxed',seed:13,skin:'warm'}),{body:{build:['std']}})},
 {id:'m4',prof:Object.assign(P('C08',{hair:{style:'softLayer',color:'black'},outfit:[{item:'shirt',color:'#eef1f5'},{item:'jacket',color:'#35404f'},{item:'pants',color:'#35404f'},{item:'loafers',color:'#1e1a18'}],expression:[['relaxed',1]]}),{body:{build:['slim','broad'],headsK:1.04}})},
 {id:'m5',prof:Object.assign(mk('m','adult',{hair:'classic',hc:'darkbrown',eye:'calm',ft:'oval',outfit:[{item:'jumper',color:'#3a4a3a'},{item:'pants',color:'#2c2c30'},{item:'sneakers',color:'#3a3a3e'}],ex:'neutral',seed:23}),{body:{build:['std','broad']}})},
 {id:'m6',prof:Object.assign(mk('m','middle',{hair:'elderShort',hc:'black',eye:'mature',ft:'square',outfit:[{item:'shirt',color:'#d8d4ca'},{item:'pants',color:'#3a3a3e'},{item:'loafers',color:'#1e1a18'}],ex:'relaxed',seed:33}),{body:{build:['std']}})},
 {id:'m7',prof:Object.assign(P('C10',{outfit:[{item:'shirt',color:'#e6e1d4'},{item:'jacket',color:'#7a6a52'},{item:'pants',color:'#5a5448'},{item:'loafers',color:'#2a2420'}],expression:[['content',1]]}),{body:{build:['std']}})},
 {id:'m8',prof:Object.assign(mk('m','young',{hair:'softLayer',hc:'black',eye:'almond',ft:'egg',outfit:[{item:'hoodie',color:'#2a2a2e'},{item:'pants',color:'#26292e'},{item:'sneakers',color:'#e8e4dc'}],ex:'lightSmile',seed:43}),{body:{build:['slim']}})},
 // v10.9 more variety: two elders who do not look like twins, more garment shapes, muted colours
 {id:'f12',prof:Object.assign(mk('f','senior',{hair:'permMid',hc:'grey',eye:'calm',ft:'egg',brow:'arch',outfit:[{item:'blouse',color:'#e6dfd2',ribbon:'#7a5a6a'},{item:'cardigan',color:'#8a6f78'},{item:'longskirt',color:'#4a4a52'},{item:'loafers',color:'#2a2220'}],ex:'lightSmile',seed:121}),{body:{build:['std']}})},
 {id:'f13',prof:Object.assign(mk('f','young',{hair:'medium',hc:'brown',eye:'round',ft:'oval',blush:.35,outfit:[{item:'longtee',color:'#c9b9a3'},{item:'skirt',color:'#5b6470'},{item:'sneakers',color:'#ecebe6'}],ex:'lightSmile',seed:131}),{body:{build:['slim']}})},
 {id:'m9',prof:Object.assign(mk('m','senior',{hair:'elderShort',hc:'white',eye:'mature',ft:'oval',outfit:[{item:'shirt',color:'#d9d4c8'},{item:'jumper',color:'#5a5248'},{item:'pants',color:'#3a3a3e'},{item:'loafers',color:'#1e1a18'}],ex:'content',seed:191}),{body:{build:['std']}})},
 {id:'m10',prof:Object.assign(mk('m','young',{hair:'twoBlock',hc:'darkbrown',eye:'almond',ft:'egg',outfit:[{item:'sweater',color:'#7d8a96'},{item:'jeans',color:'#34465e'},{item:'sneakers',color:'#e8e4dc'}],ex:'relaxed',seed:101}),{body:{build:['slim']}})},
 // the male players in a plain white shirt (user's request), same faces and builds as m2 and m4; not in the crowd pool
 {id:'pm2',prof:Object.assign(P('C06',{age:'young',hair:{style:'twoBlock',color:'black'},seed:77,outfit:[{item:'shirt',color:'#f4f4f0'},{item:'pants',color:'#2c3440'},{item:'sneakers',color:'#f2f2ee'}],expression:[['relaxed',1]]}),{body:{build:['slim'],headsK:1.035}})},
 {id:'pm4',prof:Object.assign(P('C08',{hair:{style:'softLayer',color:'black'},outfit:[{item:'shirt',color:'#f4f4f0'},{item:'pants',color:'#30353d'},{item:'loafers',color:'#1e1a18'}],expression:[['relaxed',1]]}),{body:{build:['slim','broad'],headsK:1.04}})},
 // kids
 {id:'gk',prof:Object.assign(P('C03',{outfit:[{item:'hoodie',color:'#f6c453'},{item:'skirt',color:'#e86a5e'},{item:'sneakers',color:'#ff8fa3'}]}),{body:{build:['std']}})},
 {id:'bk',prof:Object.assign(P('C04',{hair:{style:'short',color:'black'},outfit:[{item:'tshirt',color:'#3e8fd6'},{item:'shorts',color:'#c9a46b'},{item:'sneakers',color:'#2c3a52'}]}),{body:{build:['std']}})},
 // hanbok robes (scholars, ceremonies)
 {id:'r1',prof:Object.assign(mk('m','adult',{hair:'sangtu',hc:'black',eye:'calm',ft:'oval',outfit:[{item:'durumagi',color:'#f1ede4'},{item:'baji',color:'#e8e2d4'},{item:'gomusin',color:'#f0f0ec'}],ex:'neutral',seed:61}),{body:{build:['std']}})},
 {id:'r2',prof:Object.assign(mk('m','middle',{hair:'sangtu',hc:'black',eye:'mature',ft:'square',outfit:[{item:'durumagi',color:'#c9cdd0'},{item:'baji',color:'#e8e2d4'},{item:'gomusin',color:'#f0f0ec'}],ex:'relaxed',seed:71}),{body:{build:['std']}})}
].map(v=>Object.assign({armOut:8,lod:2,face:256},v));
