/* ================= 68.0 Open World preview =================
   The prototype lives in assets/openworld/ and runs in its own same-origin frame, so it cannot touch a mission. The only things it hands back are its records (S.stats.race160, race160_1 to _3 in 1/100 s, jobs163 and stunt176), the coins, the garage and the time capsules.
   While it is open the game's own loop, controller input and sound are parked; closing removes the frame and frees its GPU memory. */
var OW680={open:false};
/* accept only a believable record, and only a better one: three race times (1/100 s) and the longest courier shift */
/* 189, 190: coins go up and down; the garage and the capsules are bit fields */
const OW189={coin:['coin189',99999],gar:['gar189',16777215],caps:['caps190',4095],fish:['fish217',4095],foto:['foto218',1023]};
function ow189Save(q){const m=typeof q==='string'&&/^eraborn-world-(coin|gar|caps|fish|foto):(\d{1,8})$/.exec(q);if(!m)return false;const[k,max]=OW189[m[1]],n=+m[2];if(n>max)return false;S.stats[k]=/^(caps|fish|foto)$/.test(m[1])?n|(S.stats[k]||0):n;persist();return true}
function ow160Best(q){const m=typeof q==='string'&&/^eraborn-world-(best[123]?|jobs|stunt|sky|dig|taxi|tour|camel|devil):(\d{1,6})$/.exec(q);if(!m)return false;const n=+m[2],job=/^(jobs|stunt|dig|taxi|devil)$/.test(m[1]),k=m[1]==='sky'?'sky199':{dig:'dig207',taxi:'taxi208',tour:'tour210',camel:'camel219',devil:'devil216'}[m[1]]||(m[1]==='stunt'?'stunt176':job?'jobs163':'race160'+(m[1][4]?'_'+m[1][4]:'')),old=S.stats[k]||0;if(job?n<1||n>({jobs:500,dig:9999,devil:9999}[m[1]]||60000)||n<=old:n<2500||n>99999||old&&n>=old)return false;S.stats[k]=n;persist();return true}
function ow680Show(){const d=document.getElementById('world680');if(!d||d.open)return;
 const f=document.createElement('iframe');f.title='ERABORN Open World preview';f.allow='gamepad; autoplay; fullscreen';f.src='assets/openworld/index.html#world,s'+(S.set.sound?1:0)+',m'+(S.set.music?1:0)+',v'+(S.set.mvol??2)+',q'+gfxLevel()+[['b','race160'],['c','race160_1'],['d','race160_2'],['e','race160_3'],['j','jobs163'],['k','stunt176'],['i','sky199'],['x','dig207'],['y','taxi208'],['z','tour210'],['l','camel219'],['n','devil216']].map(k=>','+k[0]+clamp(Math.floor(+S.stats[k[1]]||0),0,99999)).join('')+[['o','coin189',99999],['g','gar189',16777215],['t','caps190',4095],['a','fish217',4095],['h','foto218',1023]].map(k=>','+k[0]+clamp(Math.floor(+S.stats[k[1]]||0),0,k[2])).join('')+(S.set.flashLo===true?',f1':'');f.onload=()=>{try{f.contentWindow.focus()}catch(_){}};
 const msg=e=>{if(e.source===f.contentWindow&&e.data==='eraborn-world-exit')d.close();else if(e.source===f.contentWindow)ow160Best(e.data)||ow189Save(e.data)};addEventListener('message',msg);
 d.appendChild(f);d.onclose=()=>{removeEventListener('message',msg);f.remove();OW680.open=false;resetInput();try{A.resume()}catch(_){}document.getElementById('owBtn').focus()};
 OW680.open=true;try{A.suspend69('world')}catch(_){}d.showModal()}
document.getElementById('owBtn').addEventListener('click',ow680Show);
document.getElementById('world680Close').addEventListener('click',()=>document.getElementById('world680').close());
