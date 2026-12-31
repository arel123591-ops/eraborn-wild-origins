/* ================= 68.0 Open World preview =================
   The prototype lives in assets/openworld/ and runs in its own same-origin frame, so it cannot touch a mission. The one thing it hands back is the best time of its race (S.stats.race160, 1/100 s).
   While it is open the game's own loop, controller input and sound are parked; closing removes the frame and frees its GPU memory. */
var OW680={open:false};
/* accept only a believable time, and only a better one */
function ow160Best(q){const m=typeof q==='string'&&/^eraborn-world-best:(\d{4,6})$/.exec(q);if(!m)return false;const t=+m[1],old=S.stats.race160||0;if(t<2500||old&&t>=old)return false;S.stats.race160=t;persist();return true}
function ow680Show(){const d=document.getElementById('world680');if(!d||d.open)return;
 const f=document.createElement('iframe');f.title='ERABORN Open World preview';f.allow='gamepad; autoplay; fullscreen';f.src='assets/openworld/index.html#world,s'+(S.set.sound?1:0)+',m'+(S.set.music?1:0)+',v'+(S.set.mvol??2)+',q'+gfxLevel()+',b'+Math.min(9999999,Math.floor(S.stats.race160||0));f.onload=()=>{try{f.contentWindow.focus()}catch(_){}};
 const msg=e=>{if(e.source===f.contentWindow&&e.data==='eraborn-world-exit')d.close();else if(e.source===f.contentWindow)ow160Best(e.data)};addEventListener('message',msg);
 d.appendChild(f);d.onclose=()=>{removeEventListener('message',msg);f.remove();OW680.open=false;resetInput();try{A.resume()}catch(_){}document.getElementById('owBtn').focus()};
 OW680.open=true;try{A.suspend69('world')}catch(_){}d.showModal()}
document.getElementById('owBtn').addEventListener('click',ow680Show);
document.getElementById('world680Close').addEventListener('click',()=>document.getElementById('world680').close());
