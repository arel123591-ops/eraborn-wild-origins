/* ================= save ================= */
const KEY='nerfshark-deepstrike-v1';
const SAVE_BACKUP=KEY+'-backup', SAVE_LIMIT=400000;
function readSaveRecord(key){try{const raw=localStorage.getItem(key);if(typeof raw!=='string'||raw.length>SAVE_LIMIT)return null;const d=JSON.parse(raw);return d&&typeof d==='object'&&!Array.isArray(d)&&(d.v===undefined||Number.isInteger(d.v)&&d.v>=1&&d.v<=3)?{raw,d}:null}catch(_){return null}}
function saveLocalRecord(){try{const raw=JSON.stringify(S);if(raw.length>SAVE_LIMIT)return false;const old=readSaveRecord(KEY);if(old&&old.raw!==raw){try{localStorage.setItem(SAVE_BACKUP,old.raw)}catch(_){}}localStorage.setItem(KEY,raw);return true}catch(_){return false}}
const DEF={v:3,ts:0,retention:{},relics:{},scrap:0,cleared:{},scleared:{},sstars:{},cash:0,gun:{},permits:{},trophies:{},hbest:{},seen:{},medals:{},stats:{kills:0,combo:0,cash:0,pw:0,flawless:0},arenaBest:0,best:{},up:{},intel:[],allies:[],equip:null,wm:{},vmSkin:'stock',sanc:{},sancClaim:[],skinSeen:[],heroSkin:'classic',hskinSeen:[],set:{diff:1,auto:false,sound:true,music:true,mvol:2,vib:true,shake:!reduceMotion,hq:true,res:1,post:true,sens:1,lefty:false,killcam:true,grain:true,ao:true}};
/* Save hardening: a tampered or corrupted localStorage save must never inject markup or crash the hub.
   Nested maps keep only safe own keys with finite-number / boolean values; id lists keep only short strings or integers. */
const SAVE_BAD_KEY=k=>k==='__proto__'||k==='constructor'||k==='prototype'||k.length>64;
function cleanFlagMap(o,lo,hi){const r={};if(!o||typeof o!=='object'||Array.isArray(o))return r;for(const k of Object.keys(o).slice(0,4096)){if(SAVE_BAD_KEY(k))continue;const v=o[k];
 if(typeof v==='boolean')r[k]=v;else if(typeof v==='number'&&Number.isFinite(v))r[k]=Math.max(lo,Math.min(hi,v))}return r}
function cleanIdList(a){return Array.isArray(a)?[...new Set(a.filter(v=>(typeof v==='string'&&v.length<=64)||Number.isSafeInteger(v)))].slice(0,2000):[]}
function sanitizeSave(d){d.retention=retClean(d.retention);const MAPS=['relics','cleared','scleared','gun','permits','trophies','hbest','seen','medals','stats','best','up','sanc'];
 for(const k of MAPS)d[k]=cleanFlagMap(d[k],0,1e9);
 for(const [field,table] of [['up',ECON.upg],['gun',ECON.gun]]){const clean={};for(const k of Object.keys(table))if(Object.prototype.hasOwnProperty.call(d[field],k))clean[k]=Math.min(table[k].length,Math.floor(+d[field][k]||0));d[field]=clean;}
 d.scrap=Math.max(0,Math.min(1e7,Math.floor(Number.isFinite(d.scrap)?d.scrap:0)));d.cash=Math.max(0,Math.min(1e9,Number.isFinite(d.cash)?d.cash:0));
 const ss=cleanFlagMap(d.sstars,0,3);for(const k in ss)ss[k]=Math.round(+ss[k]);d.sstars=ss;   // stars feed String.repeat(): must stay 0..3
 const wm={};if(d.wm&&typeof d.wm==='object'&&!Array.isArray(d.wm))for(const k of Object.keys(d.wm).slice(0,64)){if(!SAVE_BAD_KEY(k))wm[k]=cleanFlagMap(d.wm[k],0,99)}d.wm=wm;
 for(const k of['intel','allies','sancClaim','skinSeen'])d[k]=cleanIdList(d[k]);
 d.arenaBest=Math.max(0,Math.min(1e6,Math.floor(Number.isFinite(d.arenaBest)?d.arenaBest:0)));if(typeof d.vmSkin!=='string'||d.vmSkin.length>64)d.vmSkin=DEF.vmSkin;
 if(typeof d.set.view==='string'&&!['top','fp','tp'].includes(d.set.view))delete d.set.view;
 for(const k in DEF.set)if(typeof d.set[k]!==typeof DEF.set[k]|| (typeof d.set[k]==='number'&&!Number.isFinite(d.set[k])))d.set[k]=DEF.set[k];
 for(const k of ['batt','fps','pmon','photo','flight'])if(d.set[k]!==undefined&&typeof d.set[k]!=='boolean')delete d.set[k];
 if(![0,1,2].includes(d.set.res))d.set.res=DEF.set.res;
 if(d.set.fcap!==undefined&&![0,30,60,90,120].includes(d.set.fcap))d.set.fcap=0;
 if(d.set.gq!==undefined&&![ -1,0,1,2,3,4,9].includes(d.set.gq))delete d.set.gq;
 return d}
function load(){const record=readSaveRecord(KEY)||readSaveRecord(SAVE_BACKUP);let s=record?record.d:null;
 const d=JSON.parse(JSON.stringify(DEF));
 if(s&&typeof s==='object'&&!Array.isArray(s)){for(const k in d){if(k==='set'||s[k]===undefined)continue;const a=d[k],b=s[k];if(a!==null&&(b===null||typeof b!==typeof a||Array.isArray(a)!==Array.isArray(b)))continue;if(typeof b==='number'&&!Number.isFinite(b))continue;d[k]=b}
  const st=s.set&&typeof s.set==='object'?s.set:{};d.set=Object.assign({},DEF.set);for(const k in st){if(Object.prototype.hasOwnProperty.call(st,k)&&k!=='__proto__'&&k!=='constructor'&&k!=='prototype'&&['number','boolean','string'].includes(typeof st[k]))d.set[k]=st[k]}
  d.scrap=Math.max(0,Math.min(1e7,Math.floor(+d.scrap||0)));d.cash=Math.max(0,Math.min(1e9,+d.cash||0))}
 try{sanitizeSave(d)}catch(e){console.warn("Save validation failed",e);return JSON.parse(JSON.stringify(DEF))}d.heroSkin=typeof d.heroSkin==='string'?d.heroSkin.slice(0,24):'classic';d.hskinSeen=Array.isArray(d.hskinSeen)?d.hskinSeen.filter(x=>typeof x==='string').slice(0,16):[];/* v75 */
 if(!Number.isInteger(d.set.diff)||!DIFF[d.set.diff])d.set.diff=DEF.set.diff;if(!Number.isInteger(d.set.sens)||d.set.sens<0||d.set.sens>3)d.set.sens=1;if(!Number.isInteger(d.set.mvol)||d.set.mvol<0||d.set.mvol>3)d.set.mvol=2;d.set.lefty=d.set.lefty===true;d.set.fps=d.set.fps===true;if(d.set.view!==undefined&&!['top','fp','tp'].includes(d.set.view))delete d.set.view;
 if(d.equip!==null&&!ALLIES.some(a=>a.id===d.equip))d.equip=null;
 return d}
const SAVE_HAD=(()=>{try{return localStorage.getItem(KEY)!==null}catch(e){return true}})();   // v64: was there a save before this start? (app shell restore)
let S=load();if(!S.v||S.v<3){S.v=3;S.cleared={};S.best={};S.intel=[];S.allies=[];S.equip=null;S.seen={};try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function persist(){try{checkMedals()}catch(e){}S.ts=Date.now();try{sanitizeSave(S)}catch(e){console.warn("Save validation failed",e);return false}if(!saveLocalRecord()){console.warn("Local save failed");if(typeof toast==='function')toast("Save failed","Progress could not be saved locally.");return false}try{csQueue()}catch(e){}}
/* v81 save safety. Progress is written on every result, and again whenever the page is hidden or closed.
   Inside Claude (the artifact page) the save is also mirrored to the player's private db document, so progress survives
   cleared browser storage and follows the player to another device. Elsewhere (the app, a plain browser) claude.use is
   absent and nothing changes. The remote copy goes through load(), so it gets the same sanitizing as a local save. */
const CS={ref:null,busy:false,dirty:false,timer:0,ready:false,retries:0};
function csQueue(){if(!CS.ref)return;CS.dirty=true;clearTimeout(CS.timer);CS.timer=setTimeout(csPush,Math.min(60000,1500*2**CS.retries))}
async function csPush(){if(!CS.ref||CS.busy||!CS.dirty)return;CS.busy=true;CS.dirty=false;
 try{const json=JSON.stringify(S);if(json.length>=400000)throw Error("Cloud save too large");await CS.ref.set({ts:S.ts||Date.now(),v:S.v,json});CS.retries=0}catch(e){CS.dirty=true;console.warn('cloud save',e);CS.retries=Math.min(6,CS.retries+1)}
 CS.busy=false;if(CS.dirty)csQueue()}
async function csInit(tries){tries=tries||0;try{const C=window.claude;if(!C||typeof C.use!=='function')return;
 const db=await C.use('db'),user=await C.use('user');if(!db||!user)return;const id=await user.id();if(!id||typeof id!=='string')return;
 const ref=db.doc('data/users/'+id+'/save');const snap=await ref.get();
 if(!snap.exists){if(snap.metadata&&snap.metadata.fromCache&&tries<3){setTimeout(()=>csInit(tries+1),5000);return}CS.ref=ref;if(SAVE_HAD||S.ts){CS.dirty=true;csPush()}return}
 const d=snap.data()||{};CS.ref=ref;
 if(typeof d.json==='string'&&d.json.length<400000&&+d.ts>(+S.ts||0)){const adopt=()=>{if(!Number.isFinite(+d.ts)||+d.ts<=(+S.ts||0))return;let incoming;try{incoming=JSON.parse(d.json);if(!incoming||incoming.v!==3||!Number.isFinite(incoming.cash)||!Number.isFinite(incoming.scrap))return;const old=readSaveRecord(KEY);if(old)localStorage.setItem(SAVE_BACKUP,old.raw);localStorage.setItem(KEY,d.json)}catch(_){return}S=load();S.ts=+d.ts;try{persistLocal()}catch(_){}if(mode==='menu'&&!$('#hub').hidden)renderHub();toast('Progress restored','Loaded your saved progress.')};
  if(mode==='play'||mode==='pause'||mode==='cut'){let attempts=0;const w=setInterval(()=>{if(++attempts>300){clearInterval(w);return}if(mode!=='play'&&mode!=='pause'&&mode!=='cut'){clearInterval(w);adopt()}},2000)}else adopt()}
 else if((+S.ts||0)>(+d.ts||0)){CS.dirty=true;csPush()}}catch(e){console.warn('cloud load',e)}}
function persistLocal(){return saveLocalRecord()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){persist();if(CS.ref){CS.dirty=true;csPush()}}});
addEventListener('pagehide',()=>{persist()});
setTimeout(()=>csInit(0),1200);

const hasSonar=()=>!!(S.cleared.m2||S.cleared.c2), hasFrenzy=()=>!!(S.cleared.m4||S.cleared.m5||S.cleared.c4);
const ally=id=>S.equip===id;
function stats(){const u=S.up;return{dmg:1+.2*(u.dmg||0),rate:.2/(1+.12*(u.rate||0)),max:100+20*(u.armor||0),spd:235*(1+.08*(u.speed||0)),dashCd:3-.4*(u.dash||0),sonarCd:12-1.5*(u.sonar||0),sonarR:300+60*(u.sonar||0)}}
const upCost=(u,l)=>{const c=ECON.upg[u.id];return c&&l<c.length?c[l]:Infinity};

