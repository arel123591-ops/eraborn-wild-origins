/* 6.9: bounded, local Web Audio director. No gameplay state or save mutations.
   All synthesized cues are original game sounds. Spatial filtering is approximate, not HRTF. */
const AUDIO69_TARGETS=new WeakMap();
const audio69Clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(v)?v:a));
function audio69Param(p,v,t,tau=.12,immediate=false){
 if(!p||!Number.isFinite(v))return;
 if(AUDIO69_TARGETS.get(p)===v&&(!immediate||p.value===v))return;
 AUDIO69_TARGETS.set(p,v);
 try{p.cancelScheduledValues?.(t);if(!immediate&&p.setTargetAtTime)p.setTargetAtTime(v,t,Math.max(.01,tau));else if(p.setValueAtTime)p.setValueAtTime(v,t);else p.value=v}catch(_){try{p.value=v}catch(_){}}
}
function audio69State(a){
 return a.state69||(a.state69={world:null,era:null,blocked:false,nativeInactive:false,fx:new Set(),score:new Set(),peakFX:0,peakScore:0,dropped:0,spatialDrops:0,occlusionCount:0,probeWindow:-Infinity,probeUsed:0,nextMix:-Infinity,scene:null,mode:'idle',want:null,tracks:0,rng:0x69a77e21});
}
function audio69Random(a){const s=audio69State(a);let x=s.rng;x^=x<<13;x^=x>>>17;x^=x<<5;s.rng=x>>>0;return s.rng/4294967296}
function audio69Enabled(a,group='fx'){
 const s=audio69State(a);
 return !!(a.ctx&&a.ctx.state==='running'&&!s.blocked&&!s.nativeInactive&&!document.hidden&&(group==='score'?S.set.music:S.set.sound));
}
function audio69Low(){return !!S.set.batt||typeof FXLOW!=='undefined'&&FXLOW===true}
function audio69CanVoice(a,group='fx',priority=0){
 if(!audio69Enabled(a,group))return false;
 const s=audio69State(a),low=audio69Low(),limit=group==='score'?(low?10:18):(low?18:36),reserved=group==='fx'&&priority<2?(low?4:8):0;
 if(s[group].size>=limit-reserved){s.dropped++;return false}return true
}
function audio69TrackVoice(a,source,nodes,group='fx'){
 const s=audio69State(a),set=s[group],entry={source,done:false,cleanup:null};
 entry.cleanup=()=>{if(entry.done)return;entry.done=true;set.delete(entry);for(const n of nodes)try{n.disconnect()}catch(_){}};
 source.onended=entry.cleanup;set.add(entry);
 if(group==='fx')s.peakFX=Math.max(s.peakFX,set.size);else s.peakScore=Math.max(s.peakScore,set.size);
 return entry
}
function audio69Start(entry,t,stop){try{entry.source.start(t);if(Number.isFinite(stop))entry.source.stop(stop)}catch(_){entry.cleanup()}}
function audio69StopVoices(a,group){
 const set=audio69State(a)[group];
 for(const entry of set){try{entry.source.stop()}catch(_){}entry.cleanup()}
}
function audio69SyncWorld(a,g){
 const s=audio69State(a),era=g?.tf?.era??null,newWorld=s.world!==g;
 if(newWorld||s.era!==era){audio69StopVoices(a,'fx');for(const slot of a.spatial||[])slot.until=0;s.world=g;s.era=era;s.nextMix=-Infinity;s.probeWindow=-Infinity;
  if(newWorld){a.fightT=-1e9;a.last={}}}
}
function audio69Spatial(g,x,y,blocked=false){
 if(!g?.P||![x,y,g.P.x,g.P.y].every(Number.isFinite))return null;
 const dx=x-g.P.x,dy=y-g.P.y,d=Math.hypot(dx,dy),yaw=Number.isFinite(g.yaw)?g.yaw:0;
 const pan=audio69Clamp((g.v3?(-Math.sin(yaw)*dx+Math.cos(yaw)*dy):dx)/Math.max(120,d),-1,1);
 return {distance:d,pan,gain:d>2400?0:1/(1+Math.pow(d/420,1.5))*(blocked?.38:1),
  cutoff:Math.max(480,Math.min(15500,15000/(1+d/450)*(blocked?.22:1)))};
}
function audio69Occluded(a,g,x,y,dist){
 const s=audio69State(a),now=a.ctx.currentTime;
 if(!g?.L?.rocks||g.snipe||dist<160||dist>1250||typeof rockHitB!=='function'||audio69Low())return false;
 if(now-s.probeWindow>=.2){s.probeWindow=now;s.probeUsed=0}
 if(s.probeUsed+3>12)return false;
 const P=g.P;
 for(const f of [.28,.5,.72]){s.probeUsed++;s.occlusionCount++;try{if(rockHitB(g.L,P.x+(x-P.x)*f,P.y+(y-P.y)*f,2))return true}catch(_){return false}}
 return false
}
function audio69SpatialBus(a,x,y,duration=1.2){
 const g=typeof G!=='undefined'?G:null,c=a.ctx,base=a.fxBus||a.master;
 if(!g?.P||!Number.isFinite(x)||!Number.isFinite(y))return base;
 const plain=audio69Spatial(g,x,y);if(!plain)return base;
 const s=audio69State(a);if(plain.gain<=.015){s.spatialDrops++;return null}
 const slot=(a.spatial||[]).find(v=>v.until<=c.currentTime);
 if(!slot){s.spatialDrops++;return null}
 const blocked=audio69Occluded(a,g,x,y,plain.distance),v=blocked?audio69Spatial(g,x,y,true):plain;
 if(slot.p)audio69Param(slot.p.pan,v.pan,c.currentTime,.04,true);
 audio69Param(slot.g.gain,v.gain,c.currentTime,.04,true);
 if(slot.f)audio69Param(slot.f.frequency,v.cutoff,c.currentTime,.04,true);
 slot.until=c.currentTime+audio69Clamp(duration,.12,1.6);return slot.g
}
function audio69Scene(g,playing,flight,act,inside,weather,low){
 if(flight)return {kind:'flight',bed:.15,air:low?0:.025,low:330,high:620,wet:0};
 if(!playing||!g?.P||!g.m)return {kind:'idle',bed:0,air:0,low:480,high:1400,wet:0};
 const b=audio69Clamp(act?.base??0,0,3)|0,era=g.tf?.era===1?1:0,shift=g.tf&&g.tf.t>=0;
 const cloud=audio69Clamp(weather?.cloud??.7,.4,1),fog=audio69Clamp(weather?.fog??1,1,1.4);
 const names=['forest','dry','snow','storm'],freq=[620,460,850,380][b],bed=[.09,.095,.10,.125][b],air=[.025,.035,.04,.05][b];
 const damp=(inside?.48:1)*(shift?.38:1);
 return {kind:(inside?'interior':names[b])+(era?'-echo':''),bed:bed*damp*(.8+.25*cloud),air:low?0:air*damp*(.8+.6*(fog-1)),low:freq*(inside?.53:1)*(era?.76:1),high:(b===3?1550:1300)*(inside?.6:1)*(era?1.35:1),wet:low?0:inside?.13:.035}
}
function audio69ChooseTrack(tracks,want){
 const order=want==='boss'?['boss','combat','explore']:want==='combat'?['combat','explore']:want==='explore'?['explore','combat']:['menu'];
 return order.find(k=>tracks?.[k]?.ok)||null
}
function audio69MusicOn(a){const s=audio69State(a);return !!(S.set.music&&!document.hidden&&!s.blocked&&!s.nativeInactive)}
function audio69PauseTrack(t,now,immediate=true){
 if(!t)return;const used=t.wanted||t.stopAt||t.pending||!t.el.paused||t.g.gain.value!==0;t.wanted=false;t.stopAt=0;t.retryAt=0;t.pending=0;if(!used)return;
 audio69Param(t.g.gain,0,now,.2,immediate);
 try{t.el.pause()}catch(_){}
}
function audio69StopTracks(a){
 if(!a.trk)return;const now=a.ctx?.currentTime||0;
 audio69State(a).want=null;audio69State(a).tracks=0;
 for(const t of Object.values(a.trk))audio69PauseTrack(t,now);
 a.trkCur=null;a.trkLive=false;
}
function audio69PlayTrack(a,t,now,force){
 if(!t.ok||!t.wanted||!t.el.paused||t.pending||!force&&now<t.retryAt)return;
 const serial=(t.serial||0)+1;t.serial=serial;t.pending=serial;t.retryAt=now+3500;
 const finish=()=>{if(t.pending===serial)t.pending=0;if((!t.wanted&&a.trk[a.trkCur]!==t)||!audio69MusicOn(a))try{t.el.pause()}catch(_){}};
 try{const pr=t.el.play();if(pr&&typeof pr.then==='function')Promise.resolve(pr).then(finish,finish);else finish()}catch(_){finish()}
}
function audio69TrackTick(a,force=false){
 const c=a.ctx,s=audio69State(a);if(!c||!a.trk)return;
 const now=performance.now();if(!force&&now-a.trkT<200)return;a.trkT=now;
 const on=audio69MusicOn(a),duck=typeof cine62AudioFactor==='function'?cine62AudioFactor(mode==='play'&&G&&G.radioCur):(mode==='play'&&G&&G.radioCur?.65:1);
 audio69Param(a.tmus.gain,on?(mode==='pause'?.45:.9)*musVol()*duck:0,c.currentTime,.22,!on);
 if(!on){audio69StopTracks(a);audio69Param(a.mus?.gain,0,c.currentTime,.15,true);return}
 const want=audio69ChooseTrack(a.trk,a.trkWant()),prev=s.want;
 // A short adaptive dwell avoids oscillation; entering boss/menu and leaving menu remain immediate.
 if(want!==prev&&(force||!prev||want==='boss'||want==='menu'||prev==='menu'||now-(a.trkAt||0)>850)){s.want=want;a.trkAt=now}
 if(!a.trk[s.want]?.ok)s.want=want;
 const chosen=s.want&&a.trk[s.want];
 for(const [k,t] of Object.entries(a.trk)){t.wanted=k===s.want;if(t.wanted)t.stopAt=0}
 if(s.want!==a.trkCur)for(const [k,t] of Object.entries(a.trk))if(k!==s.want&&k!==a.trkCur)audio69PauseTrack(t,c.currentTime);
 if(chosen)audio69PlayTrack(a,chosen,now,force);
 const ready=!!(chosen?.ok&&!chosen.el.paused&&chosen.el.readyState>=3);
 if(ready&&a.trkCur!==s.want){
  const old=a.trkCur&&a.trk[a.trkCur];if(old){audio69Param(old.g.gain,0,c.currentTime,.33);old.stopAt=c.currentTime+1.65}
  a.trkCur=s.want;audio69Param(chosen.g.gain,chosen.vol,c.currentTime,s.want==='boss'?.20:.36);
 }
 // Keep a working predecessor until the requested stream is actually ready. Only two audible streams.
 for(const [k,t] of Object.entries(a.trk)){
  if(k===a.trkCur||k===s.want)continue;
  if(t.stopAt>0&&c.currentTime<t.stopAt)continue;
  audio69PauseTrack(t,c.currentTime)
 }
 if(!s.want&&a.trkCur){audio69PauseTrack(a.trk[a.trkCur],c.currentTime);a.trkCur=null}
 const cur=a.trkCur&&a.trk[a.trkCur];
 if(cur&&!cur.ok){audio69PauseTrack(cur,c.currentTime);a.trkCur=null}
 const live=!!(cur?.ok&&!cur.el.paused&&cur.el.readyState>=3);if(live!==a.trkLive){a.trkLive=live;a.setMusic()}
 s.tracks=Object.values(a.trk).filter(t=>!t.el.paused).length;
}
function audio69Stats(a){
 const s=a.state69;if(!s)return null;
 return {context:a.ctx?.state||'unavailable',blocked:s.blocked,scene:s.scene?.kind||'idle',track:a.trkCur||'synth',desired:s.want||'none',streams:s.tracks,voices:s.fx.size,scoreVoices:s.score.size,peakFX:s.peakFX,peakScore:s.peakScore,dropped:s.dropped,spatialDrops:s.spatialDrops,occlusionProbes:s.occlusionCount};
}
if(typeof window!=='undefined'&&window.__QA)window.__AUDIO69={state:audio69State,spatial:audio69Spatial,scene:audio69Scene,choose:audio69ChooseTrack,stats:audio69Stats};
