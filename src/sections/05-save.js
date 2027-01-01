/* ================= save ================= */
const KEY='nerfshark-deepstrike-v1';
const SAVE_BACKUP=KEY+'-backup', SAVE_LIMIT=400000;
/* One gate for every raw save string (local primary/backup and the native app copy): size cap, JSON object, known version. */
function parseSaveRaw(raw){if(typeof raw!=='string'||raw.length>SAVE_LIMIT)return null;try{const d=JSON.parse(raw);return d&&typeof d==='object'&&!Array.isArray(d)&&(d.v===undefined||Number.isInteger(d.v)&&d.v>=1&&d.v<=3)?d:null}catch(_){return null}}
function readSaveRecord(key){try{const raw=localStorage.getItem(key);const d=parseSaveRaw(raw);return d?{raw,d}:null}catch(_){return null}}
/* 5.8: commit primary first. A quota/storage failure must not rotate the backup. */
function saveLocalRecord(state=S){try{const raw=JSON.stringify(state);if(raw.length>SAVE_LIMIT)return false;const old=readSaveRecord(KEY);if(old&&old.raw===raw)return true;localStorage.setItem(KEY,raw);if(old){try{localStorage.setItem(SAVE_BACKUP,old.raw)}catch(e){console.warn("Save backup refresh failed",e)}}return true}catch(_){return false}}
const DEF={v:3,ts:0,retention:{},relics:{},scrap:0,cleared:{},scleared:{},sstars:{},cash:0,gun:{},permits:{},trophies:{},hbest:{},seen:{},medals:{},stats:{kills:0,combo:0,cash:0,pw:0,flawless:0},arenaBest:0,best:{},up:{},intel:[],allies:[],equip:null,wm:{},vmSkin:'stock',sanc:{},sancClaim:[],skinSeen:[],heroSkin:'classic',hskinSeen:[],set:{diff:1,auto:false,sound:true,music:true,mvol:2,vib:true,shake:!reduceMotion,hq:true,res:1,post:true,sens:1,lefty:false,killcam:true,voice135:true,cine62:true,stable79:true,visual64:true,air170:true,lightning220:true,grain:true,ao:true,clut68:true,pbr69:true,mir700:true,vol700:true,grade700:true,city690:true,noise70:true,nrm70:true,rgh70:true,hdri70:true,soft70:true,motes70:true,sss70:true,mblur70:!reduceMotion,land73:true,ray73:true,crep73:true,path152:true,disp154:true,hair154:true,speed182:true,echo182:true,gi154:true,traf155:true,crash155:true,part155:true,pud155:true,kit155:true,gold155:true,slow155:true,room73:true,jet73:true}};
/* Save hardening: a tampered or corrupted localStorage save must never inject markup or crash the hub.
   Nested maps keep only safe own keys with finite-number / boolean values; id lists keep only short strings or integers. */
const SAVE_BAD_KEY=k=>k==='__proto__'||k==='constructor'||k==='prototype'||k.length>64;
function cleanFlagMap(o,lo,hi){const r={};if(!o||typeof o!=='object'||Array.isArray(o))return r;for(const k of Object.keys(o).slice(0,4096)){if(SAVE_BAD_KEY(k))continue;const v=o[k];
 if(typeof v==='boolean')r[k]=v;else if(typeof v==='number'&&Number.isFinite(v))r[k]=Math.max(lo,Math.min(hi,v))}return r}
function cleanIdList(a){return Array.isArray(a)?[...new Set(a.filter(v=>(typeof v==='string'&&v.length<=64)||Number.isSafeInteger(v)))].slice(0,2000):[]}
/* Clamp an untrusted stored number into 0..hi; anything that is not a finite number becomes 0. */
const saveInt=(v,hi)=>Math.max(0,Math.min(hi,Math.floor(Number.isFinite(v)?v:0)));
const saveNum=(v,hi)=>Math.max(0,Math.min(hi,Number.isFinite(v)?v:0));
const SAVE_FLAG_MAPS=['relics','cleared','scleared','gun','permits','trophies','hbest','seen','medals','stats','best','up','sanc'];
const SAVE_ID_LISTS=['intel','allies','sancClaim','skinSeen'];
/* Upgrade / gun levels: keep only ids the economy table knows, each capped at that table's number of levels. */
function saveCleanLevels(levels,table){const clean={};for(const k of Object.keys(table))if(Object.prototype.hasOwnProperty.call(levels,k))clean[k]=Math.min(table[k].length,Math.floor(+levels[k]||0));return clean}
/* Sniper stars feed String.repeat(), so every value must be a whole number 0..3. */
function saveCleanStars(o){const ss=cleanFlagMap(o,0,3);for(const k in ss)ss[k]=Math.round(+ss[k]);return ss}
/* World-map progress: up to 64 regions, each a flag map with values 0..99. */
function saveCleanWorldMap(o){const wm={};if(o&&typeof o==='object'&&!Array.isArray(o))for(const k of Object.keys(o).slice(0,64)){if(!SAVE_BAD_KEY(k))wm[k]=cleanFlagMap(o[k],0,99)}return wm}
/* Settings: every known setting keeps the type of its default; optional settings keep only their allowed values. */
function saveCleanSettings(set){
 if(typeof set.view==='string'&&!['top','fp','tp'].includes(set.view))delete set.view;
 for(const k in DEF.set)if(typeof set[k]!==typeof DEF.set[k]|| (typeof set[k]==='number'&&!Number.isFinite(set[k])))set[k]=DEF.set[k];
 for(const k of ['batt','fps','pmon','photo','flight'])if(set[k]!==undefined&&typeof set[k]!=='boolean')delete set[k];
 if(![0,1,2].includes(set.res))set.res=DEF.set.res;
 if(set.fcap!==undefined&&![0,30,60,90,120].includes(set.fcap))set.fcap=0;
 if(set.gq!==undefined&&![ -1,0,1,2,3,4,5,9].includes(set.gq))delete set.gq}
function sanitizeSave(d){d.retention=retClean(d.retention);
 for(const k of SAVE_FLAG_MAPS)d[k]=cleanFlagMap(d[k],0,1e9);
 d.up=saveCleanLevels(d.up,ECON.upg);d.gun=saveCleanLevels(d.gun,ECON.gun);
 d.scrap=saveInt(d.scrap,1e7);d.cash=saveNum(d.cash,1e9);d.arenaBest=saveInt(d.arenaBest,1e6);
 d.sstars=saveCleanStars(d.sstars);d.wm=saveCleanWorldMap(d.wm);
 for(const k of SAVE_ID_LISTS)d[k]=cleanIdList(d[k]);
 if(typeof d.vmSkin!=='string'||d.vmSkin.length>64)d.vmSkin=DEF.vmSkin;
 saveCleanSettings(d.set);
 return d}
function normalizeSave58(s){
 const d=JSON.parse(JSON.stringify(DEF));
 if(s&&typeof s==='object'&&!Array.isArray(s)){for(const k in d){if(k==='set'||s[k]===undefined)continue;const a=d[k],b=s[k];if(a!==null&&(b===null||typeof b!==typeof a||Array.isArray(a)!==Array.isArray(b)))continue;if(typeof b==='number'&&!Number.isFinite(b))continue;d[k]=b}
  const st=s.set&&typeof s.set==='object'?s.set:{};d.set=Object.assign({},DEF.set);for(const k in st){if(Object.prototype.hasOwnProperty.call(st,k)&&k!=='__proto__'&&k!=='constructor'&&k!=='prototype'&&['number','boolean','string'].includes(typeof st[k]))d.set[k]=st[k]}}
 sanitizeSave(d);   // also clamps scrap / cash (the copy of that clamp that used to sit here was redundant)
d.heroSkin=typeof d.heroSkin==='string'?d.heroSkin.slice(0,24):'classic';d.hskinSeen=Array.isArray(d.hskinSeen)?d.hskinSeen.filter(x=>typeof x==='string').slice(0,16):[];/* v75 */
 if(!Number.isInteger(d.set.diff)||!DIFF[d.set.diff])d.set.diff=DEF.set.diff;if(!Number.isInteger(d.set.sens)||d.set.sens<0||d.set.sens>3)d.set.sens=1;if(!Number.isInteger(d.set.mvol)||d.set.mvol<0||d.set.mvol>3)d.set.mvol=2;d.set.lefty=d.set.lefty===true;d.set.flashLo=d.set.flashLo===true;d.set.cap185=d.set.cap185===true;if(!Number.isInteger(d.set.cb185)||d.set.cb185<0||d.set.cb185>3)d.set.cb185=0;d.set.clut68=d.set.clut68!==false;d.set.pbr69=d.set.pbr69!==false;for(const k of['mir700','vol700','grade700','city690','noise70','nrm70','rgh70','hdri70','soft70','motes70','sss70','land73','ray73','crep73','path152','disp154','hair154','speed182','echo182','sig187','gi154','traf155','crash155','part155','pud155','kit155','gold155','slow155','room73','jet73'])d.set[k]=d.set[k]!==false;if(typeof d.set.mblur70!=='boolean')d.set.mblur70=!reduceMotion;d.set.fps=d.set.fps===true;if(d.set.view!==undefined&&!['top','fp','tp'].includes(d.set.view))delete d.set.view;
 if(d.equip!==null&&!ALLIES.some(a=>a.id===d.equip))d.equip=null;
 if(!Number.isSafeInteger(d.ts)||d.ts<0)d.ts=0;
 return d}
function load(){for(const key of [KEY,SAVE_BACKUP]){const record=readSaveRecord(key);if(!record)continue;try{return normalizeSave58(record.d)}catch(e){console.warn("Save validation failed",e)}}return normalizeSave58(null)}
const SAVE_HAD=(()=>{try{return localStorage.getItem(KEY)!==null}catch(e){return true}})();   // v64: was there a save before this start? (app shell restore)
let S=load();if(!S.v||S.v<3){S.v=3;S.cleared={};S.best={};S.intel=[];S.allies=[];S.equip=null;S.seen={};try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function persist(){try{checkMedals()}catch(e){}try{sanitizeSave(S)}catch(e){console.warn("Save validation failed",e);return false}
 try{const stored=readSaveRecord(KEY);if(stored&&stored.raw===JSON.stringify(S))return true}catch(e){console.warn("Save serialization failed",e);return false}
 const previous=S.ts;S.ts=Math.max(Date.now(),Number.isSafeInteger(previous)&&previous<Number.MAX_SAFE_INTEGER?previous+1:0);
 if(!saveLocalRecord()){S.ts=previous;console.warn("Local save failed");if(typeof toast==='function')toast("Save failed","Progress could not be saved locally.");return false}try{csQueue()}catch(e){}return true}
/* v81 save safety. Progress is written on every result, and again whenever the page is hidden or closed.
   Inside Claude (the artifact page) the save is also mirrored to the player's private db document, so progress survives
   cleared browser storage and follows the player to another device. Elsewhere (the app, a plain browser) claude.use is
   absent and nothing changes. The remote copy goes through normalizeSave58() before it can be committed. */
const CS={ref:null,busy:false,dirty:false,timer:0,ready:false,retries:0,pending:null};
function csQueue(){if(!CS.ref)return;CS.dirty=true;clearTimeout(CS.timer);CS.timer=setTimeout(csPush,Math.min(60000,1500*2**CS.retries))}
async function csPush(){if(!CS.ref||CS.busy||!CS.dirty||CS.pending)return;CS.busy=true;CS.dirty=false;
 try{const record=readSaveRecord(KEY);if(!record)throw Error("No committed save");const json=record.raw;await CS.ref.set({ts:record.d.ts||Date.now(),v:record.d.v,json});CS.retries=0}catch(e){CS.dirty=true;console.warn('cloud save',e);CS.retries=Math.min(6,CS.retries+1)}
 CS.busy=false;if(CS.dirty)csQueue()}
async function csInit(tries){tries=tries||0;try{const C=window.claude;if(!C||typeof C.use!=='function')return;
 const db=await C.use('db'),user=await C.use('user');if(!db||!user)return;const id=await user.id();if(!id||typeof id!=='string')return;
 const ref=db.doc('data/users/'+id+'/save');const snap=await ref.get();
 if(!snap.exists){if(snap.metadata&&snap.metadata.fromCache&&tries<3){setTimeout(()=>csInit(tries+1),5000);return}CS.ref=ref;if(SAVE_HAD||S.ts){CS.dirty=true;csPush()}return}
 const d=snap.data()||{};CS.ref=ref;
 const incoming=cloudCandidate58(d);
 if(incoming&&incoming.ts>S.ts){CS.pending=incoming;if(csMaybeAdopt58()){if(!$('#hub').hidden)renderHub();else if(!$('#title').hidden)goTitle()}}
 else if(incoming&&S.ts>incoming.ts){CS.dirty=true;csPush()}}catch(e){console.warn('cloud load',e)}}
function cloudCandidate58(d){try{if(!d||typeof d.json!=='string'||d.json.length>SAVE_LIMIT||!Number.isSafeInteger(d.ts)||d.ts<=0)return null;
 const raw=JSON.parse(d.json);if(!raw||raw.v!==3||!Number.isFinite(raw.cash)||!Number.isFinite(raw.scrap))return null;
 const clean=normalizeSave58(raw);clean.ts=d.ts;return clean}catch(e){console.warn("Cloud save validation failed",e);return null}}
/* 5.8: defer adoption until the next safe menu instead of polling for ten minutes.
   Never overwrite the remote candidate during play. Commit validated bytes before adopting. */
function csMaybeAdopt58(){if(!CS.pending||mode!=='menu')return false;
 const incoming=CS.pending;CS.pending=null;
 if(incoming.ts<=S.ts){CS.dirty=true;csQueue();return false}
 if(!saveLocalRecord(incoming)){CS.pending=incoming;console.warn("Cloud restore could not be saved");toast("Restore pending","Not enough local storage or storage access unavailable.");return false}
 S=incoming;CS.dirty=false;clearTimeout(CS.timer);toast('Progress restored','Loaded your saved progress.');return true}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(persist()&&CS.ref)csPush()}});
addEventListener('pagehide',()=>{persist()});
setTimeout(()=>csInit(0),1200);

const hasSonar=()=>!!(S.cleared.m2||S.cleared.c2), hasFrenzy=()=>!!(S.cleared.m4||S.cleared.m5||S.cleared.c4);
const ally=id=>S.equip===id&&!(id==='echo'&&typeof G!=='undefined'&&G&&G.lab);/* 151.1: nobody shoots for you in Koko's lab */
function stats(){const u=S.up;return{dmg:1+.2*(u.dmg||0),rate:.2/(1+.12*(u.rate||0)),max:100+20*(u.armor||0),spd:235*(1+.08*(u.speed||0)),dashCd:3-.4*(u.dash||0),sonarCd:12-1.5*(u.sonar||0),sonarR:300+60*(u.sonar||0)}}
const upCost=(u,l)=>{const c=ECON.upg[u.id];return c&&l<c.length?c[l]:Infinity};

