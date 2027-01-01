/* 4.3: bounded, local-only diagnostics. No telemetry or persistent identifiers. */
const DIAG43=(()=>{
 const samples=new Float32Array(240),events=[],loads=[];let n=0,i=0,stamp=0,slow=0,fast=0,gateStart=null,gate=false,latest=null;
 function event(kind){events.push({kind,ms:Math.round(performance.now())});if(events.length>64)events.shift()}
 function reset(){n=i=slow=fast=0;stamp=0;gateStart=null;gate=false;latest=null}
 function tick(now,iv,js,holding,active,budget,auto){
  if(holding&&!gate){gateStart=now;event('load-start')}
  if(!holding&&gate&&gateStart!==null){loads.push(Math.round(now-gateStart));if(loads.length>32)loads.shift();event('load-end');gateStart=null}gate=holding;
  if(!active||holding){n=i=slow=fast=0;stamp=0;latest=null;return 0}
  if(!Number.isFinite(iv)||iv<=0||iv>1000){slow=fast=0;return 0}
  samples[i]=iv;i=(i+1)%samples.length;n=Math.min(n+1,samples.length);
  if(iv>100)event('long-frame');
  if(now-stamp<1000||n<10)return 0;stamp=now;
  const a=Array.from(samples.subarray(0,n)).sort((x,y)=>x-y),mean=a.reduce((x,y)=>x+y,0)/n,p95=a[Math.ceil(n*.95)-1];
  latest={fps:Math.round(1000/mean),p95Ms:Math.round(p95),worstMs:Math.round(a[n-1]),jsMs:Math.round(js),heapMB:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null};
  if(!auto){slow=fast=0;return 0}slow=p95>budget*1.65?slow+1:0;fast=p95<budget*1.15?fast+1:0;
  if(slow>=3){slow=fast=0;return -1}if(fast>=12){slow=fast=0;return 1}return 0;
 }
 return {tick,event,reset,snapshot:()=>({version:'221.0.0',atmosphere:typeof report170==='function'?report170():null,performance70:typeof perf70Stats==='function'?perf70Stats():null,frame:latest&&{...latest},events:events.map(e=>({...e})),loadMs:loads.slice(),scriptInitMs:Math.round(boot43),ai:typeof G!=='undefined'&&typeof ai63Stats==='function'?ai63Stats(G):null,audio:typeof A!=='undefined'&&typeof audio69Stats==='function'?audio69Stats(A):null,weapon:typeof G!=='undefined'&&typeof handling68Stats==='function'?handling68Stats(G):null,motion:typeof G!=='undefined'&&typeof motion67Stats==='function'?motion67Stats(G):null,story:typeof G!=='undefined'&&typeof story66Stats==='function'?story66Stats(G):null,physics:typeof G!=='undefined'&&typeof phys65Stats==='function'?phys65Stats(G):null})};
})();
const boot43=performance.now();
let diagPanel43=null,diagDraw43=0;
function diagToggle43(){if(!diagPanel43){const p=document.createElement('pre');p.setAttribute('role','status');p.style.cssText='position:fixed;top:env(safe-area-inset-top,0px);right:env(safe-area-inset-right,0px);z-index:9999;background:#101820e8;color:#e8f5ff;padding:8px;font:12px monospace;pointer-events:none;max-width:90vw;white-space:pre-wrap';document.body.appendChild(p);diagPanel43=p}else diagPanel43.hidden=!diagPanel43.hidden}
function diagFrame43(now,iv,js){const active=mode==='play'&&!!G&&!G.mini&&!document.hidden,holding=!!(active&&gateEl&&!gateEl.hidden),auto=active&&G.v3&&gfxAuto()&&resMode()===0&&!window.__noAutoFx;const budget=1000/Math.min(60,REFRESH,gfxCap()||REFRESH);const action=DIAG43.tick(now,iv,js,holding,active,budget,auto);
 // Existing controller owns recovery; tail latency only adds a conservative reduction.
 if(action<0&&auto)DIAG43.event('quality-pressure'); // main frame controller is the sole resolution writer
 if(diagPanel43&&!diagPanel43.hidden&&now-diagDraw43>=1000){diagDraw43=now;const s=DIAG43.snapshot(),m=V3.r&&V3.r.info.memory;diagPanel43.textContent=`ERABORN 221.0 | ${mode}\n${s.frame?`${s.frame.fps} FPS | p95 ${s.frame.p95Ms} ms\nHeap ${s.frame.heapMB??'n/a'} MB`:'Waiting for gameplay'}\nResolution ${Math.round((V3.drs||1)*100)}% | GPU objects ${m?m.geometries+'/'+m.textures:'n/a'}${s.atmosphere&&G?.v3?'\nHaze '+s.atmosphere.haze.toFixed(2)+' | Lamps '+s.atmosphere.light.toFixed(2)+' | EV gain '+s.atmosphere.adapt.toFixed(2):''}\nLoads ${s.loadMs.length} | Events ${s.events.length}${s.ai?'\nAI sight '+s.ai.used+'/'+s.ai.limit+' | peak '+s.ai.peak+' | deferred '+s.ai.deferred:''}${s.audio?'\nAudio '+s.audio.track+' | '+s.audio.scene+' | voices '+s.audio.voices+' | dropped '+s.audio.dropped:''}${s.weapon?'\nWeapon '+s.weapon.weapon+' | shots '+s.weapon.shots+' | reload '+s.weapon.progress+'%':''}${s.motion?'\nMotion '+s.motion.state+' | speed '+s.motion.speed+' | steps '+s.motion.steps:''}${s.physics?'\nCover '+s.physics.cover+' | broken '+s.physics.broken+' | fragments '+s.physics.fragments+'/'+s.physics.peak:''}`}
}
window.addEventListener('keydown',e=>{if(e.code==='F8'&&!e.repeat){e.preventDefault();diagToggle43()}});
document.addEventListener('visibilitychange',()=>{DIAG43.reset();DIAG43.event(document.hidden?'background':'foreground')});
$('#v3').addEventListener('webglcontextlost',()=>DIAG43.event('webgl-lost'));
$('#v3').addEventListener('webglcontextrestored',()=>DIAG43.event('webgl-restored'));
window.ERABORN_DIAGNOSTICS=Object.freeze({snapshot:()=>DIAG43.snapshot(),toggle:diagToggle43});
