// ---- v10.2xx PH23 (user 2026-12-24: "is that a smartphone in the hand of this 1897 woman?") ----
// It was: a young person's idle moods include 'selfie' (arm raised, phone in hand). The old-era guard swapped 'phone' and 'film' for
// 'look' but missed 'selfie', and other callers (reactions, onlookers) had no guard at all. Now no pose that shows a phone or a camera
// screen is played outside the present era, whoever asks for it; the phone box is put away. (Smartphones: 2007 on; the game's past
// eras are 1897, 1950 and 1970.)
const PH23={st:{swap:0}};window.PH23=PH23;
{const _p=pose,SW={phone:'look',film:'point',selfie:'wave'};pose=function(P,k,ph){if(era!=='now'&&SW[k]){k=SW[k];PH23.st.swap++;try{if(P&&P.ph8&&P.ph8.visible)phoneOf(P,false)}catch(e){}}return _p(P,k,ph)}}
// anything else that left a phone or a selfie prop showing in a past era (a camera box held by a tourist, a phone from a reaction)
PH23.t=0;{const _r=renderer.render.bind(renderer);renderer.render=function(s,c){if(s===scene&&era!=='now'){const now=performance.now();if(now-PH23.t>500){PH23.t=now;try{for(const L of[idlers,npcs,EWALK,plazaWalkers])for(const P of L){if(!P||!P.g||!P.g.visible)continue;if(P.ph8&&P.ph8.visible){phoneOf(P,false);PH23.st.hide=(PH23.st.hide||0)+1}}}catch(e){}}}return _r(s,c)}}
PH23.sum=()=>({...PH23.st});
