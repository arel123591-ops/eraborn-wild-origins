'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{AudioContextMock,AudioMock}=require('./audio69_mock');
const src=fs.readFileSync('src/sections/06-audio.js','utf8')+'\n'+fs.readFileSync('src/sections/62-audio-director.js','utf8')+'\nthis.a=A;this.helpers={audio69Spatial,audio69Scene,audio69State,audio69Stats,audio69TrackTick,audio69SyncWorld,audio69CanVoice};';
let ms=1000,intervals=0,probes=0;const listeners={};
const c=vm.createContext({window:{AudioContext:AudioContextMock,__QA:true},Audio:AudioMock,document:{hidden:false,addEventListener:(k,f)=>listeners[k]=f},performance:{now:()=>ms},mode:'play',G:{P:{x:0,y:0},m:{act:0},L:{rocks:[]},v3:true,yaw:0},S:{set:{music:true,sound:true,mvol:2,batt:false}},ACTS:[{base:0}],scene:null,FXLOW:false,rockHitB:()=>{probes++;return true},musicLevel:()=>0,setInterval:()=>++intervals,clearInterval:()=>{},console});
vm.runInContext(src,c);
const a=c.a,h=c.helpers;let checks=0;
const ok=(v,m)=>{assert.ok(v,m);checks++},eq=(x,y,m)=>{assert.equal(x,y,m);checks++};
async function flush(){await Promise.resolve();await Promise.resolve()}
function advance(dt){ms+=dt*1000;a.ctx.advance(dt);a.mixTick(true);a.trkTick(true)}
(async()=>{
 a.init();await flush();eq(intervals,1);eq(a.spatial.length,12);eq(a.trkCur,'explore');eq(a.trkLive,true);eq(a.trk.menu.el.playCount,0);eq(a.trk.boss.el.playCount,0);eq(a.trk.combat.el.playCount,0);
 const bed=a.amb.src.buffer,lc=bed.getChannelData(0),rc=bed.getChannelData(1);ok(lc[0]===0);ok(rc[rc.length-1]===0);ok(lc.some((v,i)=>v!==rc[i]));ok(lc.every(Number.isFinite)&&rc.every(Number.isFinite));
 const s=h.audio69State(a);eq(s.scene.kind,'forest');ok(s.scene.bed>0);eq(a.fxBus.gain.value,.8);
 // 3,240 numeric spatial cases and environment bounds, including orientation and occlusion.
 for(let yaw=0;yaw<360;yaw+=10)for(let ang=0;ang<360;ang+=12)for(const d of [0,420,2401]){
  const g={P:{x:0,y:0},v3:true,yaw:yaw*Math.PI/180},p=h.audio69Spatial(g,Math.cos(ang*Math.PI/180)*d,Math.sin(ang*Math.PI/180)*d);
  ok(p.pan>=-1&&p.pan<=1&&p.gain>=0&&p.gain<=1&&p.cutoff>=480);if(d===2401)eq(p.gain,0)
 }
 eq(h.audio69Spatial(c.G,0,420).pan,1);eq(h.audio69Spatial(c.G,0,-420).pan,-1);eq(h.audio69Spatial(c.G,420,0).gain,.5);ok(h.audio69Spatial(c.G,420,0,true).gain<.5);
 for(let base=0;base<4;base++)for(const era of [0,1])for(const inside of [false,true])for(const low of [false,true]){
  const g={P:{},m:{},tf:{era,t:-1}},q=h.audio69Scene(g,true,false,{base},inside,{cloud:.85,fog:1.16},low);ok(q.bed>0&&q.bed<.2&&q.air>=0&&q.wet>=0&&q.wet<=.13);if(low){eq(q.air,0);eq(q.wet,0)}
 }
 // All spatial slots occupy independently; saturation/range produces silence, not direct full volume.
 for(let i=0;i<12;i++)ok(a.spatialBus(300+i,0));eq(a.spatialBus(300,0),null);ok(probes<=12);eq(a.spatialBus(5000,0),null);advance(2);ok(a.spatialBus(300,0));
 // Bounded voices, reserved important cues, all completed sources disconnect.
 for(let i=0;i<100;i++)a.tone(420,.16,'sine',.04,260);eq(s.fx.size,28);ok(s.dropped>0);a.priority69=2;for(let i=0;i<30;i++)a.tone(500,.14,'triangle',.02,300);eq(s.fx.size,36);
 const nodes=[...s.fx].map(x=>x.source);advance(1);eq(s.fx.size,0);ok(nodes.every(x=>x.disconnected));a.priority69=0;
 c.S.set.batt=true;for(let i=0;i<50;i++)a.noise(.15,.05,1200);eq(s.fx.size,14);a.priority69=2;for(let i=0;i<30;i++)a.tone(500,.15,'sine',.03);eq(s.fx.size,18);advance(1);eq(s.fx.size,0);c.S.set.batt=false;a.priority69=0;
 // Synth music voice budget + disposal.
 for(let i=0;i<50;i++)a.mnote(440,a.ctx.currentTime,.12,'sine',.03,900);eq(s.score.size,18);advance(1);eq(s.score.size,0);
 // A not-ready replacement does not interrupt the working track.
 a.trk.combat.el.readyState=1;a.fightT=ms;advance(1);await flush();eq(a.trkCur,'explore');eq(a.trk.explore.el.paused,false);eq(a.trk.combat.el.paused,false);eq(a.trk.combat.g.gain.value,0);
 a.trk.combat.el.readyState=4;advance(.3);await flush();eq(a.trkCur,'combat');ok(a.trk.combat.g.gain.value>0);eq(a.trk.explore.g.gain.value,0);
 advance(2);eq(a.trk.explore.el.paused,true);ok(s.tracks<=2);
 // Repeated rapid switches must not accumulate media streams.
 for(let i=0;i<30;i++){c.mode=i%3===0?'menu':'play';a.fightT=i%2?ms:-1e9;advance(.25);await flush();ok(Object.values(a.trk).filter(t=>!t.el.paused).length<=2)}
 // Radio ducks music and FX; environment switches and role cue shares voice budgets.
 c.mode='play';c.G.radioCur=['KOKO','test'];advance(.3);ok(a.tmus.gain.value<.9*.8);eq(a.fxBus.gain.value,.66);
 c.G.tf={era:1,t:-1};advance(.3);ok(s.scene.kind.endsWith('-echo'));a.radioCue('KOKO');ok(s.fx.size>0);
 // User setting and a late play() completion cannot revive disabled music.
 c.mode='menu';a.trk.menu.el.mode='defer';a.trk.menu.el.pause();advance(.3);ok(a.trk.menu.el.resolvePlay);c.S.set.music=false;a.applySettings69();eq(a.trkCur,null);
 a.trk.menu.el.resolvePlay();await flush();eq(a.trk.menu.el.paused,true);eq(a.tmus.gain.value,0);eq(a.mus.gain.value,0);eq(a.fxBus.gain.value,.8);
 c.S.set.sound=false;a.applySettings69();eq(s.fx.size,0);eq(a.fxBus.gain.value,0);a.sfx('boom');eq(s.fx.size,0);
 // Context-native lifecycle: immediately muted, no automatic resume.
 c.S.set.sound=true;c.S.set.music=true;a.trk.menu.el.mode='ready';a.applySettings69();await flush();a.sfx('ui');ok(s.fx.size>0);a.suspend69('native');eq(a.ctx.state,'suspended');eq(a.master.gain.value,0);eq(s.fx.size,0);eq(s.score.size,0);eq(s.tracks,0);a.resume();eq(a.ctx.state,'suspended');
 a.nativeActive69();eq(a.ctx.state,'suspended');a.resume();await flush();eq(a.ctx.state,'running');eq(s.blocked,false);ok(a.master.gain.value>0);
 c.document.hidden=true;listeners.visibilitychange();eq(a.ctx.state,'suspended');c.document.hidden=false;eq(a.ctx.state,'suspended');a.resume();await flush();eq(a.ctx.state,'running');
 // Codec fallback and unavailable track -> fallback only; reject autoplay without a rejection storm.
 const aTrack=a.trk.menu;aTrack.el.events.error();ok(aTrack.el.src.endsWith('.mp4'));aTrack.el.events.error();eq(aTrack.ok,false);advance(.4);eq(a.trkCur,null);eq(a.trkLive,false);ok(a.mus.gain.value>0);
 c.mode='play';a.trk.explore.el.mode='reject';a.trk.explore.el.pause();a.trk.combat.el.pause();a.fightT=-1e9;a.trkTick(true);await flush();const pc=a.trk.explore.el.playCount;ms+=250;a.trkTick();await flush();eq(a.trk.explore.el.playCount,pc);
 // World and era changes stop old transient nodes and forget spatial leases.
 c.mode='play';a.trk.explore.el.mode='ready';a.sfx('timeCharge69');ok(s.fx.size>0);c.G={P:{x:0,y:0},m:{act:0},L:{rocks:[]},tf:{era:0,t:-1}};a.mixTick(true);eq(s.fx.size,0);eq(a.fightT,-1e9);
 const diag=h.audio69Stats(a);ok(diag.peakFX===36&&diag.peakScore===18);ok(diag.spatialDrops>=2);ok(diag.occlusionProbes>0);
 console.log('PASS 6.9 audio director: '+checks+' assertions — spatial math, scene profiles, occlusion budget, voice caps/cleanup, track readiness/crossfade, decode fallback, delayed promises, mute, native/background and world resets');
})().catch(e=>{console.error(e);process.exitCode=1});
