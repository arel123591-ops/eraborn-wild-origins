/* Functional temporal collision, phase state, refund and render ownership tests (VM + mocks). */
'use strict';
const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict');let checks=0;
const ok=(v,msg)=>{a.ok(v,msg);checks++},eq=(x,y,msg)=>{a.deepEqual(x,y,msg);checks++};
let cage=false,saves=0,toasts=0,blocked=false,buttonCount=0,probe=0;const S={set:{batt:false},seen:{},scrap:12,cash:5,intel:[],retention:{}};
const deck=(x,y,w,d,top=0,angle=0,o={})=>({x,y,hw:w/2,hd:d/2,c:Math.cos(angle),s:Math.sin(angle),br:Math.hypot(w,d)/2,top,bot:0,...o});
function deckBlock(d,x,y,r,z){probe++;const dx=x-d.x,dy=y-d.y,lx=dx*d.c+dy*d.s,ly=-dx*d.s+dy*d.c;return (Math.max(0,Math.abs(lx)-d.hw)**2+Math.max(0,Math.abs(ly)-d.hd)**2<r*r&&(d.solid||d.top>z+30))?true:null}
const c=vm.createContext({window:{},S,M:[],mode:'play',TAU:Math.PI*2,Math,hitEnemy:()=>{},pauseGame:()=>{},goHub:()=>{},goTitle:()=>{},
  mkDeck:deck,deckBlock,deckFix:()=>{},hyp:Math.hypot,carveOK:()=>!blocked,ringUp:()=>false,cageHit:()=>cage,
  rockMeta:()=>{},pRockSurf:k=>k.top,reduceMotion:true,FXLOW:false,tfSnd:()=>{},shake:()=>{},vib:()=>{},objEvent:()=>{},
  persist:()=>{saves++;return true},toast:()=>toasts++,esc:s=>String(s).replaceAll('<','&lt;'),A:{ctx:null},
  THREE:require('../assets/vendor/three/three.min.js'),v3Geo:()=>new c.THREE.BoxGeometry(),v3Mat:()=>new c.THREE.MeshBasicMaterial()});
const read=n=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(f=>f.startsWith(n+'-')),'utf8');
vm.runInContext(read('44')+read('54'),c);
c.tfGrade=()=>{};const make=(site='nazca')=>({m:{id:'m-'+site,kind:'Mission',seed:420,tf:site},P:{x:300,y:450,r:25,hp:100,vx:0,vy:0,z:0},L:{w:1500,h:1300,start:{x:300,y:450},rocks:[],decks:[]},en:[],pods:[],cages:[],objs:[],t:0,tf:{site,s:{regional:true,common:[],era:[[],[]],free:[],prompts:[]},era:0,t:-1,energy:100,cd:0,lock:0,hz:[],hazardsByEra:[[],[]],visits:[1,0],eraTime:[0,0],successful:0}});
const tick=(g,n=1)=>{for(let i=0;i<n;i++){g.t+=.05;c.tf61Tick(g,.05)}};
const sites=['nazca','sphinx','greatwall','canyon','stonehenge','rapanui','pole'];
for(const site of sites){
 const g=make(site);c.tf61Init(g);c.tfApplyDecks(g);const q=g.tf.revolution.relay;ok(q,site);eq(g.tf.s.era[0].length,1);eq(g.tf.s.era[1].length,1);ok(g.L.decks.includes(q.stone));ok(!g.L.decks.includes(q.gate));
 ok(!c.tfFree(g,1,q.gate.x,q.gate.y,g.P.r));ok(!c.tfFree(g,0,q.stone.x,q.stone.y,g.P.r));ok(c.tfFree(g,0,q.A.x,q.A.y,g.P.r));
 eq(c.tf61Target(g).era,0);eq(c.tf61MapPoint(g),q.A);
 g.P.x=q.A.x;g.P.y=q.A.y;tick(g,10);ok(q.hold>.4);g.P.fireHeld59=true;tick(g,30);eq(q.hold,0);eq(q.phase,0);g.P.fireHeld59=false;
 g.P.z=20;tick(g,28);eq(q.phase,0);g.P.z=0;g.P.vx=60;tick(g,28);eq(q.phase,0);g.P.vx=0;
 g.tf.t=.2;tick(g,28);eq(q.phase,0);eq(c.tf61Target(g),null);g.tf.t=-1;
 cage=true;tick(g,28);eq(q.phase,0);cage=false;tick(g,28);eq(q.phase,1);eq(g.tf.s.era[1].length,0);ok(c.tfFree(g,1,q.gate.x,q.gate.y,g.P.r));eq(c.tf61MapPoint(g),null);
 // test actual time activation/swap, no debug shortcuts
 ok(c.tfActivate(g,false));eq(g.tf.energy,60);ok(c.tfSwap(g));eq(g.tf.era,1);ok(!g.L.decks.includes(q.stone));ok(!g.L.decks.includes(q.gate));g.tf.t=-1;
 eq(c.tf61MapPoint(g),q.B);g.P.x=q.B.x;g.P.y=q.B.y;tick(g,27);eq(q.phase,2);eq(c.tf61MapPoint(g),null);
 g.tf.cd=0;ok(c.tfActivate(g,false));ok(c.tfSwap(g));g.tf.t=-1;eq(g.tf.era,0);g.P.x=q.A.x;g.P.y=q.A.y;tick(g,27);eq(q.phase,3);ok(q.complete);ok(S.seen['tf61:'+g.m.id]);eq(c.tf61Target(g),null);
 tick(g,50);eq(S.scrap,12);eq(S.cash,5);ok(c.tf61JournalHTML(g).includes('Restored'));
 const snap=c.tfSnapshot53(g);eq(snap.revolution.phase,3);snap.revolution.phase=0;eq(q.phase,3);
 const replay=make(site);c.tf61Init(replay);ok(!replay.tf.revolution.relay.complete);c.tf61Advance(replay,replay.tf.revolution.relay);c.tf61Advance(replay,replay.tf.revolution.relay);c.tf61Advance(replay,replay.tf.revolution.relay);
 eq(saves,sites.indexOf(site)+1);
}
const g=make();c.tf61Init(g);
const T=g.tf;T.s.era[1]=[deck(750,650,1500,1300,0,0,{solid:true,tf:1})];const before=g.P.x,prior=T.energy;ok(c.tfActivate(g,false));eq(c.tfSwap(g),false);eq(T.energy,prior);eq(T.era,0);eq(T.successful,0);eq(g.P.x,before);eq(T.revolution.denied,1);eq(T.t,-1);
g.failT=1;eq(c.tfActivate(g,false),false);g.failT=0;
T.s.era[1]=[];T.cd=0;g.L.decks=[deck(400,450,16,600,0,0,{solid:true})];ok(!c.tfCommonPath61(g,300,450,500,450,25));ok(c.tfCommonPath61(g,300,450,320,450,25));
 // destination checks respect actual player radius, shared boundaries, rocks and cages
 eq(c.tfSafe(g,1,10,450),null);g.L.rocks=[{x:300,y:450,cr:12,water:true}];eq(c.tfSafe(g,1,300,450),null);g.L.rocks=[];cage=true;eq(c.tfSafe(g,1,300,450),null);cage=false;
 // nearest relocation on era-only obstacle, but never across an unchanged common wall
 T.s.era[1]=[deck(300,450,40,40,0,0,{solid:true,tf:1})];const sp=c.tfSafe(g,1,300,450);ok(sp&&sp.moved);ok(c.tfFree(g,1,sp.x,sp.y,25));ok(c.tfCommonPath61(g,300,450,sp.x,sp.y,25));
 // Optional puzzle absent for ineligible modes or wholly obstructed maps.
 for(const site of ['colosseum','unknown']){const r=make(site);c.tf61Init(r);eq(r.tf.revolution.relay,null)}
 const no=make();no.L.rocks=[{x:750,y:650,cr:5000}];c.tf61Init(no);eq(no.tf.revolution.relay,null);
 // 3D uses active-era keys and shared runtime geometry. The scene's get() manages culling and removal.
 const v=make();c.tf61Init(v);const q=v.tf.revolution.relay;let keys=[];c.tf61Render3D(v,(k,make)=>{keys.push(k);return make()},0);ok(keys.includes(q.stone));ok(keys.includes(q.A));eq(keys.length,2);
 c.tf61Advance(v,q);v.tf.era=1;keys=[];c.tf61Render3D(v,(k,make)=>{keys.push(k);return make()},0);ok(!keys.includes(q.gate));ok(keys.includes(q.B));eq(keys.length,1);
 // Saved archive and UI are distinct from the reward system.
 c.M.push({id:'m-nazca',tf:'nazca',site:'Nazca'});ok(c.tf61ArchiveHTML().includes('Temporal chronicle'));
 ok(read('18').includes('tf61MapWalls(g,q,ox,oy,s)'));ok(read('24').includes('tf61HudText(g)'));ok(read('14').includes('tf61Tick(g,dt)'));
 ok(read('44').includes('A.sfx(cue)')&&read('06').includes('audio69TrackVoice(this,o,[o,g])')&&read('62').includes('source.onended=entry.cleanup'));ok(fs.readFileSync('src/game.js','utf8').trimEnd().endsWith('})();'));
 console.log('PASS 6.1: '+checks+' assertions (7 causal sequences, cancellation, energy/refund, collision/path safety, archive, replay, 3D ownership, UI integration)');
