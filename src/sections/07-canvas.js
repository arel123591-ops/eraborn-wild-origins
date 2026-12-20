/* ================= canvas ================= */
const cv=$('#cv'),cx=cv.getContext('2d');
let W=0,H=0,DPR=1,VS=1,FXLOW=false,RSMAX=4;
/* v67: weak Android phones start in the light graphics mode instead of stuttering for 3 s until the frame-time check
   switches it on. iOS gives no reliable memory/GPU hints, so iPhones keep relying on that check. */
try{if(/Android/i.test(navigator.userAgent)&&!window.__noAutoFx){const m=navigator.deviceMemory,c=navigator.hardwareConcurrency;let weak=(m&&m<=3)||(c&&c<=4);
 if(!weak){const gl=document.createElement('canvas').getContext('webgl'),ex=gl&&gl.getExtension('WEBGL_debug_renderer_info'),r=ex?String(gl.getParameter(ex.UNMASKED_RENDERER_WEBGL)):'';
  weak=/Mali-(T\d|G5[0-2]|G7[0-2])\b|Adreno \(TM\) [1-5]\d\d\b|PowerVR/i.test(r);const lc=gl&&gl.getExtension('WEBGL_lose_context');lc&&lc.loseContext()}
 if(weak)FXLOW=true}}catch(e){}
let RES_Q=0;
/* v84 graphics manager: one source of truth for quality. Five presets set the existing knobs (hq, post, ao, grain, res)
   plus a shadow-map size and a render-scale ceiling; 'Auto' picks a preset from the device, and the live frame-time
   controller (V3.drs, then bloom, grass, shadow refresh) keeps working underneath and now also restores quality with hysteresis.
   FPS limit and battery saver cap the frame loop; the performance monitor extends the existing FPS counter. */
const GFX_P=[{n:'Low',hq:false,post:false,ao:false,grain:false,res:0,ceil:.75,shadow:1024,rsmax:1.25,d:'Smoothest play: lighter effects and a lower 3D resolution.'},
 {n:'Medium',hq:true,post:true,ao:false,grain:false,res:0,ceil:.9,shadow:1536,rsmax:2,d:'Balanced: full lighting and glow, slightly reduced 3D resolution.'},
 {n:'High',hq:true,post:true,ao:true,grain:false,res:0,ceil:1,shadow:2048,rsmax:3,d:'Detailed world, sharper shadows and contact shadows on computers.'},
 {n:'Ultra',hq:true,post:true,ao:true,grain:false,res:1,ceil:1,shadow:4096,rsmax:4,d:'Native resolution and the sharpest shadows. Needs a strong device.'},
 {n:'Cinematic',hq:true,post:true,ao:true,grain:true,res:2,ceil:1,shadow:4096,rsmax:4,d:'Supersampled edges and film grain, for screenshots and fast computers.'},
 /* 6.8 AAAAA: experimental, never picked by Auto. Same pipeline as Cinematic plus denser grass (gd) and world detail (wd), 16x texture filtering and a wider dynamic-resolution range */
 {n:'AAAAA',hq:true,post:true,ao:true,grain:true,res:2,ceil:1,shadow:4096,rsmax:4,gd:1.45,wd:1.6,x:true,d:'Experimental maximum fidelity: supersampling, about 45% more grass and 60% more world detail. For very strong computers; phones keep their safety limits.'}];
/* 6.8 accessibility: 'Reduce flashing' dims muzzle flashes and explosion light */
function flashK(){return S.set.flashLo===true?.4:1}
let GFX_REC=null,REFRESH=60,FCAP_T=0,FCOUNT=0;
function gfxRecommend(){if(GFX_REC!==null)return GFX_REC;let r=2;try{const m=navigator.deviceMemory,c=navigator.hardwareConcurrency||4,mob=typeof MOB!=='undefined'&&MOB;
 if(FXLOW)r=0;else if(mob)r=(m&&m<=3)||c<=4?0:1;else r=c>=8&&(!m||m>=8)?3:2}catch(e){}return GFX_REC=r}
function gfxAuto(){return !(Number.isInteger(S.set.gq)&&S.set.gq>=0&&S.set.gq<GFX_P.length)}
function gfxLevel(){const l=gfxAuto()?gfxRecommend():S.set.gq;return S.set.batt?Math.min(l,1):l}
function gfxP(){return GFX_P[gfxLevel()]}
function gfxCap(){const c=+S.set.fcap||0;return S.set.batt?(c?Math.min(c,30):30):c}
function gfxApply(i){S.set.gq=i;const lv=gfxLevel(),p=GFX_P[lv];S.set.hq=p.hq;S.set.post=p.post;S.set.ao=p.ao;S.set.grain=p.grain;S.set.res=p.res;
 RSMAX=p.rsmax;FXLOW=lv===0;perfHi=perfLo=perfT=0;if(typeof V3!=='undefined'){V3.drs=1;V3.pT=V3.fT=0;if(V3.bloom)V3.bloom.enabled=true;if(V3.grass)V3.grass.visible=true;if(V3.shEvery&&V3.r){V3.shEvery=0;V3.r.shadowMap.autoUpdate=true}}resize();persist()}
/* display refresh rate: medians of 30-frame windows; only ever raised (from 60), so a slow loading phase cannot make it look low */
const RFW=[];function refreshSample(iv){if(!(iv>2&&iv<60))return;RFW.push(iv);if(RFW.length<30)return;RFW.sort((x,y)=>x-y);const hz=1000/RFW[15];RFW.length=0;const std=[60,75,90,100,120,144,165,240].filter(v=>hz>=v*.93);if(std.length)REFRESH=Math.max(REFRESH,std[std.length-1])}
/* performance monitor state (only filled while it is on) */
const PMON={ft:new Float32Array(240),i:0,n:0,calls:0,tris:0,callsF:0,trisF:0,wrapped:false};
function pmonWrap(){if(PMON.wrapped||!V3.r)return;const r=V3.r,orig=r.render.bind(r);r.render=(s,c)=>{orig(s,c);if(S.set.pmon){PMON.callsF+=r.info.render.calls;PMON.trisF+=r.info.render.triangles}};PMON.wrapped=true}
function resMode(){if(typeof S!=='undefined'&&S.set&&S.set.resV28==null){S.set.resV28=S.set.resV27=S.set.resV21=1;S.set.res=0}return (typeof S!=='undefined'&&S.set&&S.set.res!==undefined)?S.set.res:0}
function resize(){W=window.innerWidth;H=window.innerHeight;const dp=window.devicePixelRatio||1,rm=resMode();let d=rm===2?Math.max(dp*1.5,2):dp;d=Math.min(d,4);if(rm===0)d=Math.min(d,FXLOW?1.25:RSMAX);d=Math.min(d,Math.sqrt((rm===2?26e6:20e6)/Math.max(1,W*H)));DPR=Math.max(1,d);
 cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);VS=clamp(Math.min(W,H)/640,.6,1.2);if(Math.max(W,H)<700)VS=Math.min(VS,.62);cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';resCheck()}
function resCheck(){const q=Math.min(4,Math.ceil(DPR*VS*4)/4);if(q<=RES_Q)return;const first=!RES_Q;RES_Q=q;if(first)return;if(typeof landPats!=='undefined')for(const k in landPats)delete landPats[k];if(typeof lmSprCache!=='undefined')for(const k in lmSprCache)delete lmSprCache[k];for(const g of[typeof G!=='undefined'?G:null,typeof scene!=='undefined'?scene:null])if(g&&g.L)for(const k of g.L.rocks)k.spr=null}
const SRS=()=>clamp(RES_Q*1.35,1,3.2),GTS=()=>clamp(Math.round(RES_Q*1.2*2)/2,1,3);
function hdCanvas(c,fix){const k=Math.min(window.devicePixelRatio||1,4)*(resMode()===2?1.25:1);if(!c.dataset.w){c.dataset.w=c.width;c.dataset.h=c.height;if(fix){c.style.width=c.width+'px';c.style.height=c.height+'px'}}c.width=Math.round(c.dataset.w*k);c.height=Math.round(c.dataset.h*k);const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.imageSmoothingQuality='high';return x}
window.addEventListener('resize',resize);resize();

