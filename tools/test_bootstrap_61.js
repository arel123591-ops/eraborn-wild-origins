/* Run the actual assembled game script in a DOM/canvas stub. Not a visual browser test. */
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const script=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
const noop=()=>{},raf=[],errors=[],storage=new Map();
let clock=1000;
const gradient={addColorStop:noop};
const context=new Proxy({canvas:null,measureText:t=>({width:String(t).length*8}),createLinearGradient:()=>gradient,createRadialGradient:()=>gradient,createConicGradient:()=>gradient,createPattern:()=>({setTransform:noop}),getImageData:(_x,_y,w=1,h=1)=>({data:new Uint8ClampedArray(Math.max(1,w*h*4)),width:w,height:h}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4),width:w,height:h})},{get:(t,k)=>k in t?t[k]:noop,set:(t,k,v)=>(t[k]=v,true)});
const elements=new Map();
function el(tag='div',id=''){
 const attributes=new Map(),classes=new Set(),listeners={};
 const node={id,tagName:tag.toUpperCase(),hidden:false,style:{setProperty:noop,removeProperty:noop},dataset:{},children:[],childNodes:[],textContent:'',innerHTML:'',value:'',width:1280,height:720,clientWidth:1280,clientHeight:720,offsetWidth:100,offsetHeight:40,
  classList:{add:(...n)=>n.forEach(x=>classes.add(x)),remove:(...n)=>n.forEach(x=>classes.delete(x)),contains:n=>classes.has(n),toggle:(n,v)=>{if(v===undefined)v=!classes.has(n);v?classes.add(n):classes.delete(n);return v}},
  appendChild(n){this.children.push(n);n.parentNode=this;n.parentElement=this;if(n.id)elements.set(n.id,n);return n},append(...ns){ns.forEach(n=>this.appendChild(n))},
  replaceChildren(...ns){this.children=[];this.append(...ns)},remove(){if(this.parentNode)this.parentNode.removeChild(this)},removeChild(n){const i=this.children.indexOf(n);if(i>=0)this.children.splice(i,1);return n},insertBefore(n){return this.appendChild(n)},
  querySelector:s=>get(id+' '+s),querySelectorAll:()=>[],closest:()=>null,contains:()=>false,
  setAttribute(k,v){attributes.set(k,String(v));if(k==='id'){this.id=v;elements.set(v,this)}},getAttribute:k=>attributes.get(k)||null,removeAttribute:k=>attributes.delete(k),hasAttribute:k=>attributes.has(k),
  addEventListener(k,f){(listeners[k]||(listeners[k]=[])).push(f)},removeEventListener:noop,
  click:noop,focus:noop,blur:noop,select:noop,setPointerCapture:noop,releasePointerCapture:noop,
  getBoundingClientRect:()=>({x:0,y:0,left:0,top:0,right:100,bottom:40,width:100,height:40}),
  getContext:()=>context,play:()=>Promise.resolve(),pause:noop,load:noop,canPlayType:()=>'',cloneNode:()=>el(tag),
  toDataURL:()=>'',get firstChild(){return this.children[0]},get firstElementChild(){return this.children[0]||el('i')},get lastChild(){return this.children.at(-1)}
 };return node
}
function get(id){if(!elements.has(id))elements.set(id,el('div',id));return elements.get(id)}
const doc={body:get('body'),head:get('head'),documentElement:get('html'),hidden:false,readyState:'complete',pointerLockElement:null,createElement:tag=>el(tag),createElementNS:(_ns,tag)=>el(tag),getElementById:get,querySelector:s=>get(s.startsWith('#')?s.slice(1):s),querySelectorAll:()=>[],addEventListener:noop,removeEventListener:noop,exitPointerLock:noop};
const mockConsole={log:noop,warn:noop,error:(...x)=>errors.push(x.map(String).join(' '))};
const c=vm.createContext({document:doc,console:mockConsole,location:{protocol:'file:',search:'',href:'file:///game/index.html',host:''},
 navigator:{userAgent:'VM desktop',maxTouchPoints:0,platform:'Linux',hardwareConcurrency:4,deviceMemory:4,vibrate:noop},screen:{width:1280,height:720,orientation:{type:'landscape-primary'}},innerWidth:1280,innerHeight:720,devicePixelRatio:1,
 localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)},
 performance:{now:()=>clock},Date,Math:Object.create(Math),URL,URLSearchParams,TextEncoder,TextDecoder,Uint8Array,Uint8ClampedArray,Float32Array,
 matchMedia:()=>({matches:false,addEventListener:noop,removeEventListener:noop,addListener:noop,removeListener:noop}),
 requestAnimationFrame:f=>(raf.push(f),raf.length),cancelAnimationFrame:noop,setTimeout:()=>1,clearTimeout:noop,setInterval:()=>1,clearInterval:noop,
 addEventListener:noop,removeEventListener:noop,getComputedStyle:()=>({getPropertyValue:()=> '0',display:'block'}),Image:class{constructor(){this.width=0;this.height=0;this.complete=false}},Audio:class{play(){return Promise.resolve()}pause(){}load(){}},Path2D:class{},DOMMatrix:class{},fetch:()=>Promise.reject(new Error('offline mock')),__QA:true});
c.window=c;c.self=c;c.globalThis=c;
vm.runInContext(script,c,{filename:'assembled-game.js',timeout:12000});
assert.ok(c.__NS);assert.ok(raf.length>0);assert.equal(c.__NS.mode,'menu');
assert.equal(c.ERABORN_DIAGNOSTICS.snapshot().version,JSON.parse(fs.readFileSync('package.json','utf8')).version);
// Direct simulation using the real game's update and level generator, not isolated function stubs.
const ns=c.__NS;
const frameFn=raf.find(f=>f.name==='frame');assert.ok(frameFn);
function stepFrame(){clock+=50;frameFn(clock)}
function tick(n=1){for(let i=0;i<n;i++){clock+=50;ns.update(.05)}}
{
 const savedSettings={...ns.S.set},savedT=c.THREE;
 const T=c.THREE=require('../assets/vendor/three/three.min.js'),api=c.__LAND71;
 const m=ns.M.find(x=>x.id==='eu2');assert(m);
 ns.S.set.gq=4;ns.S.set.hq=true;ns.S.set.visual64=true;
 for(const low of [false,true]){
  ns.S.set.batt=low;
  const sc=new T.Scene();
  api.v3Colosseum({L:{lm:{x:0,y:0}},m},sc,api.v3Batch());
  for(const [name,count] of [['Archivolts71',240],['Standards71',20]]){
   const mesh=sc.getObjectByName(name);
   if(low)assert(!mesh);else{
    assert.equal(mesh.count,count);assert(mesh.instanceMatrix.array.every(Number.isFinite));
    assert(mesh.geometry.attributes.position.array.every(Number.isFinite));
   }
  }
 }
 let maps=0;
 for(const x of ns.M)if(x.w>0&&x.h>0){
  const ridge=api.ridge71(T,x,'med',x.seed,true),p=ridge.geometry.attributes.position;
  for(let j=0;j<p.count;j++)assert(p.getX(j)<0||p.getX(j)>x.w||p.getZ(j)<0||p.getZ(j)>x.h);
  maps++;ridge.geometry.dispose();ridge.material.dispose()
 }
 ns.S.set=savedSettings;c.THREE=savedT;
 assert(maps>0);console.log('PASS 7.1 assembled Colosseum detail and battery fallback, ridge bounds on mission dimensions',maps)
}
let checked=0;
for(const id of ['sa2','af5','as1','m3','eu1','oc2','an1']){
 const index=ns.M.findIndex(m=>m.id===id);assert.ok(index>=0,id);
 ns.start(index);tick(2);const g=ns.G;assert.equal(g.m.id,id);assert.ok(g.tf&&g.tf.revolution,id+' time system');assert.ok(g.living60,id+' living world');stepFrame();if(['m3','eu1','oc2','an1'].includes(id))assert.equal(g.tf.survey,undefined,'no new combat focus unlock');
 const relay=g.tf.revolution.relay;
 console.log(id+' relay: '+(relay?'placed':'no safe placement'));
 if(relay){
  // Test real level generation: the planned gate exists only in its own era.
  assert.ok(g.L.decks.includes(relay.stone));assert.ok(!g.L.decks.includes(relay.gate));
  g.en=[];g.P.x=relay.A.x;g.P.y=relay.A.y;g.P.vx=g.P.vy=0;g.P.hp=g.P.max;tick(29);
  assert.equal(relay.phase,1,id+' ancient calibration');assert.ok(!g.tf.s.era[1].includes(relay.gate));
  assert.equal(c.__TFQ.act(false),true);tick(30);assert.equal(g.tf.era,1);
  g.P.x=relay.B.x;g.P.y=relay.B.y;g.P.vx=g.P.vy=0;tick(29);assert.equal(relay.phase,2);
  // Current energy regenerates normally; wait until a legal second shift.
  tick(55);assert.equal(c.__TFQ.act(false),true);tick(30);assert.equal(g.tf.era,0);
  g.P.x=relay.A.x;g.P.y=relay.A.y;g.P.vx=g.P.vy=0;tick(29);assert.equal(relay.phase,3);
  assert.ok(ns.S.seen['tf61:'+id]);assert.equal(JSON.parse(storage.get('nerfshark-deepstrike-v1')).seen['tf61:'+id],1);checked++;
 }
}
assert.equal(checked,7,'all seven regional layouts should fit');
ns.start(ns.M.findIndex(m=>m.id==='m1'));tick(3);assert.equal(ns.G.tf,undefined);assert.ok(ns.G.living60);stepFrame();
assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
console.log('PASS 6.1 assembled runtime: private module scope, actual level generation, 7 regional relays through both eras, persistent archive, prior-world tick and non-temporal reset; no recorded game errors');

// 6.2 director in actual assembled game and frame loop, after the 6.1 relay runs.
const cine=c.__CINE62;assert.ok(cine);
ns.start(ns.M.findIndex(m=>m.id==='m1'));stepFrame();
assert.equal(cine.state().kind,'deploy');assert.equal(get('cine62Title').textContent,ns.G.m.name);
const replay=ns.G;for(let i=0;i<70;i++)stepFrame();assert.equal(cine.state().kind,null);
for(const o of replay.objs)o.have=o.n;stepFrame();
assert.equal(replay.stage,1);assert.equal(cine.state().kind,'stage');
assert.equal(get('cine62Title').textContent,'Extraction route open');
ns.pauseGame();stepFrame();assert.equal(cine.state().visible,false);ns.resume();stepFrame();assert.equal(cine.state().kind,null);
ns.start(ns.M.findIndex(m=>m.id==='sa2'));stepFrame();const temporal=ns.G;
assert.ok(temporal.tf&&temporal.tf.revolution);assert.equal(c.__TFQ.act(false),true);
for(let i=0;i<26;i++)stepFrame();assert.equal(temporal.tf.era,1);assert.equal(cine.state().kind,'shift');
assert.equal(temporal.tf.successful,1);assert.match(get('cine62Title').textContent,/\d{3,4}/);
assert.equal(typeof get('cine62Title').textContent,'string');assert.ok(get('cine62Title').textContent.length>0);
ns.S.set.cine62=false;stepFrame();assert.equal(cine.state().visible,false);
ns.S.set.cine62=true;ns.goHub('story');stepFrame();assert.equal(cine.state().kind,null);
assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
console.log('PASS 6.2 assembled runtime: deploy, actual stage advancement, pause/resume, real time-watch shift, setting and hub cleanup; no recorded runtime errors');

// Existing cutscene playback remains executable in procedural fallback, from actual story definitions.
ns.playCut(['pre0'],()=>{});assert.equal(ns.mode,'cut');
for(let i=0;i<8;i++)stepFrame();assert.ok(ns.CUT);assert.ok(ns.CUT.t>0);assert.equal(cine.state().kind,null);
assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
console.log('PASS 6.2 story playback: actual intro cutscene and procedural camera fallback across 8 frames');

// 6.3 tests exercise the real assembled implementation and original level generator.
// Scripted health/objective changes are test instrumentation, not gameplay cheats.
const ai=c.__AI63;assert.ok(ai);
ns.start(ns.M.findIndex(m=>m.id==='m1'));const ag=ns.G;
ag.en=[];ag.L.rocks=[];ag.L.decks=[];ag.L.carve=null;ag.P.x=520;ag.P.y=500;ag.P.inv=100;
const robot=ai.make('turret',300,500,{cd:0});ag.en.push(robot);
ag.L.rocks.push({x:410,y:500,r:42,cr:42});tick(20);
assert.equal(ai.brain(robot).state,'idle');assert.equal(ag.bl.filter(x=>!x.f).length,0);
ag.L.rocks=[];ag.L.decks=[];tick(25);assert.equal(ai.brain(robot).state,'active');assert.ok(ag.bl.some(x=>!x.f));
ag.L.decks=[];ag.L.rocks.push({x:410,y:500,r:42,cr:42});ag.bl=[];robot.cd=0;tick(15);
assert.equal(ai.brain(robot).ready,false);assert.equal(ag.bl.filter(x=>!x.f).length,0);
assert.ok(ai.stats(ag).peak<=10);
// A trooper alerted by another actor must not receive a hidden player's exact position.
const trooper=ai.make('trooper',300,500,{aggro:true});ag.en=[trooper];tick(25);assert.equal(trooper.sees,false);
assert.equal(trooper.lsx,undefined);assert.equal(trooper.ai,'search');
console.log('PASS 6.3 actual assembled perception: real rock LOS, activation, re-occlusion, bounded rays and no hidden player coordinate');
for(const type of ['hammer','crab','vex','koko','crown']){
 const ix=ns.M.findIndex(m=>m.stages?.some(st=>st.some(o=>o.t==='boss'&&o.boss===type)));assert.ok(ix>=0,type);
 ns.start(ix);const bg=ns.G;for(let i=0;i<6&&!bg.boss;i++){for(const o of bg.objs)o.have=o.n;tick(2)}
 const b=bg.boss;assert.ok(b&&b.type===type,type);
 if(type==='koko'){
  // The scripted objective completion leaves the player at the mission entrance.
  // Put the test player on a free point near the actual generated boss arena.
  let point=null;for(const r of [240,300,360,420]){for(let j=0;j<24;j++){const a=j*Math.PI/12,x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r;if(!ns.pHit(x,y,bg.P.r,0)&&x>bg.P.r&&y>bg.P.r&&x<bg.L.w-bg.P.r&&y<bg.L.h-bg.P.r){point={x,y};break}}if(point)break}
  assert.ok(point,'Koko arena has a legal player position');bg.en=bg.en.filter(e=>e===b||e.stat);bg.P.x=point.x;bg.P.y=point.y;bg.P.vx=bg.P.vy=0;
 }

 const states=new Set();let phaseSeen=false,peakSupport=0,coreOpened=false;
 for(let i=0;i<580;i++){
  bg.P.hp=bg.P.max;bg.P.inv=100;
  if(i===80)b.hp=b.max*.45;
  if(type==='crown'&&i===65)for(const n of bg.en)if(n.type==='node'&&n.owner===b)n.dead=true;
  tick(1);states.add(b.st);phaseSeen=phaseSeen||!!b.phase63;
  peakSupport=Math.max(peakSupport,bg.en.filter(e=>!e.dead&&e.support63).length);
  coreOpened=coreOpened||b.st==='open';
  assert.ok(Number.isFinite(b.x)&&Number.isFinite(b.y)&&Number.isFinite(b.stT),type+' finite');
  assert.ok(ai.stats(bg).peak<=10);
 }
 assert.ok(phaseSeen,type+' phase 2');assert.ok(peakSupport>0,type+' legal support spawn');assert.ok(peakSupport<=[5,6,7][ns.S.set.diff],type+' support cap');
 assert.ok(states.size>=2,type+' state transitions');if(type==='crown')assert.ok(coreOpened,'core exposure');
 if(type==='koko'){assert.ok(bg.tf,'actual Koko temporal scenario');assert.ok(bg.tf.phase>=2,'Koko phase preserved')}
 console.log('PASS 6.3 boss '+type+': '+states.size+' states; peak support '+peakSupport+'; phase 2; finite simulation');
}
assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
console.log('PASS 6.3 assembled runtime: five boss types, original phase/temporal behavior, support bounds, perception and no recorded game errors');

// 6.5 real game integration: test authored mission safety, actual projectile
// sweep / deck geometry, rewards and destruction, replay and previous timelines.
const ph=c.__PHYS65;assert.ok(ph);
// Replay the same procedural layout selected by the cover sweep. VM only.
function startCover43(i){
 let seed=43000+i;
 c.Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 try{ns.start(i)}finally{delete c.Math.random}
}
let coverMaps=0,coverCount=0,excluded=0,example=null;
for(let i=0;i<ns.M.length;i++){
 const m=ns.M[i];if(m.kind!=='Mission')continue;
 startCover43(i);const g=ns.G,s=g.physics65;
 if(m.tf||m.nofire||m.omr||(g.L.urb&&!g.L.urb.st?.d7&&!m.city98)||g.L.carve||g.L.sea||g.L.river){assert.equal(s,undefined,m.id+' protected');excluded++}
 if(!s)continue;coverMaps++;coverCount+=s.props.length;{
  // the walk test needs free ground in front of the first cover, not the map edge
  const d=s.props[0],x=d&&d.x-d.c*(d.hw+130),y=d&&d.y-d.s*(d.hw+130);
  if(example===null&&s.props.length===4&&x>40&&y>40&&x<g.L.w-40&&y<g.L.h-40)example=i;
 }
 assert.ok(s.props.length<=4&&s.props.length>0);
 for(const d of s.props){
  assert.ok(g.L.decks.includes(d),m.id);
  assert.ok(Math.hypot(d.x-g.P.x,d.y-g.P.y)>200);
  assert.equal(ph.shot(g,d.x,d.y,2,40),d);
  assert.equal(ns.coverAt(g.L,d.x,d.y,2,40),d);
  assert.equal(ns.pHit(d.x,d.y,20,0),true);
  assert.equal(ns.coverAt(g.L,d.x,d.y,2,d.top+1),null);
  for(const p of [...g.en,...g.pods,...g.cages])assert.ok(Math.hypot(d.x-p.x,d.y-p.y)>(p.r||35)+125,m.id+' spawn clearance');
 }
}
assert.ok(coverMaps>=8,coverMaps+' missions');assert.ok(excluded>=7);
console.log('PASS 6.5 actual generated missions: '+coverCount+' cover props across '+coverMaps+' levels; '+excluded+' protected special/temporal levels unchanged');
assert.notEqual(example,null,"need a four-cover mission");startCover43(example);assert.ok(ns.G.physics65.props.length>=2,"need two independent targets");const pg=ns.G;pg.v3=false;pg.en=[];const cover=pg.physics65.props[0],deckArray=pg.L.decks;
const protectedFoe=ai.make('trooper',cover.x+cover.c*(cover.hw+18),cover.y+cover.s*(cover.hw+18),{r:8,hp:100,max:100});pg.en=[protectedFoe];
const hp=cover.hp65,oldScrap=pg.scrap,oldCash=ns.S.cash,kills=ns.S.stats.kills,oldObj=JSON.stringify(pg.objs),oldS=JSON.stringify(ns.S);
function coverShot(d,damage=1,gren=0){
 pg.bl=[{x:d.x-d.c*(d.hw+28),y:d.y-d.s*(d.hw+28),vx:d.c*750,vy:d.s*750,r:4,life:1,dmg:damage,f:true,h:40,weapon:'darts',gren,pierce:0}];
 ph.bullets(.13);assert.equal(pg.bl.length,0);
}
for(let i=0;i<hp-1;i++){coverShot(cover);assert.equal(cover.hp65,hp-i-1);assert.equal(ph.shot(pg,cover.x,cover.y,2,40),cover)}
coverShot(cover);assert.equal(protectedFoe.hp,100,'destruction shot does not penetrate cover');assert.equal(cover.dead65,true);assert.equal(ph.stats(pg).broken,1);assert.ok(!pg.L.decks.includes(cover));assert.notEqual(pg.L.decks,deckArray);assert.equal(ph.shot(pg,cover.x,cover.y,2,40),null);assert.equal(ns.pHit(cover.x,cover.y,20,0),false);
assert.equal(ph.hit(pg,cover,999,cover.x,cover.y),false);
assert.equal(pg.scrap,oldScrap);assert.equal(ns.S.cash,oldCash);assert.equal(ns.S.stats.kills,kills);assert.equal(JSON.stringify(pg.objs),oldObj);assert.equal(JSON.stringify(ns.S),oldS);
assert.ok(ph.stats(pg).fragments<=24);c.__WEAPON68.tick(pg);coverShot(cover);assert.ok(protectedFoe.hp<100,'next shot reaches exposed enemy');assert.equal(c.__WEAPON68.view(pg).hit,'hit');pg.t+=.4;c.__WEAPON68.tick(pg);protectedFoe.shieldUp=true;const shieldHp=protectedFoe.hp;coverShot(cover);assert.equal(protectedFoe.hp,shieldHp);assert.equal(c.__WEAPON68.view(pg).hit,'blocked');pg.en=[];
for(let i=0;i<100;i++)ph.tick(pg,.05);assert.equal(ph.stats(pg).fragments,0);
const intact=pg.physics65.props.find(d=>!d.dead65);assert.ok(intact);coverShot(intact,20,95);assert.equal(intact.dead65,true);
assert.equal(ph.stats(pg).broken,2);assert.equal(pg.scrap,oldScrap);
const snapshot=c.ERABORN_DIAGNOSTICS.snapshot();assert.equal(snapshot.physics.broken,2);
stepFrame();assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
startCover43(example);assert.ok(ns.G.physics65.props.every(p=>!p.dead65));assert.equal(ph.stats(ns.G).broken,0);
console.log('PASS 6.5 actual assembled bullets: partial damage, solid cover, destruction/LOS invalidation, grenade, no rewards or objective mutation, fragment expiration, replay and 2D frame');

{
// 6.6 actual campaign route generation, tactical choices and persistent outcomes.
const ops=c.__STORY66;assert.ok(ops);
let offered=0,eligible=0,protected66=0,ordinary=null,temporal=null;
for(let i=0;i<ns.M.length;i++){
 if(ns.M[i].kind!=='Mission')continue;
 ns.start(i);const g=ns.G;
 if(!ops.eligible(g)){protected66++;ops.tick(g,.05);assert.equal(g.story66.state,'skipped');continue}
 eligible++;g.en=g.en.filter(e=>e.stat||e.obj);g.t=12;g.P.hp=g.P.max;
 // Populate actual living-world and temporal state through real updates.
 for(let j=0;j<70&&!['offered','skipped'].includes(g.story66?.state);j++)tick();
 if(g.story66?.state!=='offered'){console.log('6.6 no safe route: '+g.m.id+' '+g.story66?.state);continue}
 offered++;console.log('6.6 operation '+g.m.id+(g.tf?' (temporal)':''));
 assert.ok(g.story66.probe<=40);
 for(const p of g.story66.points)assert.ok(ops.open(g,p.x,p.y,52),g.m.id);
 assert.ok(ops.path(g,g.story66.points[0],g.story66.points[1],24));
 assert.ok(ops.path(g,g.story66.points[1],g.story66.points[2],24));
 if(!g.tf&&ordinary===null)ordinary=i;if(g.tf&&temporal===null)temporal=i;
}
assert.ok(eligible>=5&&offered>=4,JSON.stringify({eligible,offered}));assert.ok(protected66>=10);assert.notEqual(ordinary,null);assert.notEqual(temporal,null);
console.log('PASS 6.6 generated campaign: '+offered+'/'+eligible+' eligible maps placed; '+protected66+' protected missions skipped; bounded probes and clear routes');

function prepare66(i){
 for(let attempt=0;attempt<4;attempt++){
  ns.start(i);const g=ns.G;g.en=g.en.filter(e=>e.stat||e.obj);g.t=12;g.P.hp=g.P.max;g.P.inv=100;
  for(let j=0;j<70&&!['offered','skipped'].includes(g.story66?.state);j++)tick();
  if(g.story66?.state==='offered'){g.en=[];return g}
  console.log('6.6 replay safely skipped '+g.m.id+'; retry '+(attempt+1));
 }assert.fail('No safe route in four generated replays: '+ns.M[i].id)
}
function place66(g,p){g.P.x=p.x;g.P.y=p.y;g.P.vx=g.P.vy=g.P.z=g.P.dash=0;g.P.fireHeld59=false}
let sg=prepare66(ordinary),ss=sg.story66;
assert.equal(ops.choose(sg,'escort'),false,'must use paused tactical menu');
c.THREE=require('../assets/vendor/three/three.min.js');const meshes=new Map();const getMesh=(key,mk)=>{if(!meshes.has(key))meshes.set(key,mk());return meshes.get(key)};
ops.frame3D(sg,getMesh,1);assert.equal(meshes.size,1);const marker=[...meshes.values()][0];assert.ok(marker.isGroup&&marker.children.every(m=>m.isMesh));
ops.openTac();assert.ok(get('tac').innerHTML.includes('Operations'));assert.ok(get('tac').innerHTML.includes('Escort courier'));
assert.equal(ops.choose(sg,'__proto__'),false);assert.equal(ops.choose(sg,'escort'),true);assert.equal(ops.choose(sg,'evidence'),false);ops.closeTac();
ops.frame3D(sg,getMesh,2);assert.ok(meshes.has(ss.courier));const courier=meshes.get(ss.courier);assert.ok(courier.userData.legs.length===2);ops.frame3D(sg,getMesh,3);assert.equal(meshes.get(ss.courier),courier);delete c.THREE;
const initialObjectives=JSON.stringify(sg.objs),initialGold=sg.scrap,initialSave=JSON.stringify(ns.S);
sg.P.hp=sg.P.max-25;place66(sg,ss.courier);tick(1);assert.ok(ss.courier.started);
const hostile=ai.make('trooper',ss.courier.x+32,ss.courier.y,{hp:100,max:100});sg.en=[hostile];ss.nextThreat=0;
const cx0=ss.courier.x,cy0=ss.courier.y;ops.tick(sg,.05);assert.equal(ss.courier.x,cx0);assert.equal(ss.courier.y,cy0);assert.ok(ss.courier.threat);
sg.en=[];ss.nextThreat=0;
for(let j=0;j<140&&ss.state==='active';j++){place66(sg,ss.courier);tick()}
assert.equal(ss.state,'complete');assert.equal(ss.benefit,10);assert.equal(sg.P.hp,sg.P.max-15);assert.equal(sg.scrap,initialGold);
assert.equal(JSON.stringify(sg.objs),initialObjectives);assert.equal(JSON.stringify(ns.S),initialSave);
assert.equal(ops.commit(sg,false),false);assert.equal(ns.S.seen['story66:'+sg.m.id+':escort'],undefined);
assert.equal(ops.commit(sg,true),true);assert.equal(ops.commit(sg,true),false);
assert.ok(ops.archive().includes('Courier reached refuge'));
ns.endMission(true);assert.equal(JSON.parse(storage.get('nerfshark-deepstrike-v1')).seen['story66:'+sg.m.id+':escort'],1);assert.ok(get('debrief').innerHTML.includes('archived with mission result'));
const later=ns.M.findIndex((m,i)=>i>ordinary&&m.kind==='Mission'&&(m.cont||'main')===(sg.m.cont||'main'));if(later>=0){ns.start(later);assert.match(ops.context(ns.G),/earlier courier|both/)}
console.log('PASS 6.6 escort: actual tactical gate, route traversal, threat stop/resume, capped heal, unchanged objectives/economy, victory-only idempotent archive');

sg=prepare66(ordinary);ss=sg.story66;ops.openTac();assert.equal(ops.choose(sg,'evidence'),true);ops.closeTac();
place66(sg,ss.points[0]);tick(8);assert.ok(ss.hold>0);place66(sg,ss.points[1]);tick(1);assert.equal(ss.hold,0);
place66(sg,ss.points[0]);tick(22);assert.equal(ss.phase,1);
place66(sg,ss.points[1]);tick(22);assert.equal(ss.phase,2);
place66(sg,ss.points[2]);const testEnemies=[ai.make('trooper',sg.P.x+15,sg.P.y,{hp:100,max:100}),ai.make('drone',sg.P.x+35,sg.P.y,{hp:100,max:100}),ai.make('trooper',sg.P.x+55,sg.P.y,{hp:100,max:100})];sg.en=testEnemies;
for(let j=0;j<45&&ss.state==='active';j++)ops.tick(sg,.05);
assert.equal(ss.state,'complete');assert.equal(ss.benefit,2);assert.equal(testEnemies[0].stun,.75);assert.equal(testEnemies[1].stun,.75);assert.equal(testEnemies[2].stun,0);assert.ok(testEnemies.every(e=>e.hp===100));
assert.equal(ops.commit(sg,true),true);assert.ok(ops.archive().includes('Records transmitted'));
ns.endMission(true);assert.equal(JSON.parse(storage.get('nerfshark-deepstrike-v1')).seen['story66:'+sg.m.id+':evidence'],1);
stepFrame();console.log('PASS 6.6 evidence: ordered hold interactions, leaving resets progress, transmission, at most two nonboss disruptions without damage, second outcome on replay');

sg=prepare66(temporal);ss=sg.story66;ops.openTac();assert.equal(ops.choose(sg,'evidence'),true);ops.closeTac();place66(sg,ss.points[0]);tick(5);assert.ok(ss.hold>0);
assert.ok(c.__TFQ.act(false));tick(30);assert.notEqual(sg.tf.era,ss.era);assert.equal(ss.hold,0);assert.equal(ops.markers(sg).length,0);
tick(55);assert.ok(c.__TFQ.act(false));tick(30);assert.equal(sg.tf.era,ss.era);
place66(sg,ss.points[0]);tick(22);assert.equal(ss.phase,1);assert.equal(ops.markers(sg).length,1);
ops.openTac();assert.equal(ops.choose(sg,'abort'),true);ops.closeTac();assert.equal(ss.state,'aborted');assert.equal(ops.markers(sg).length,0);assert.equal(ops.commit(sg,true),false);
console.log('PASS 6.6 actual time travel: active operation pauses across eras, hold resets, route returns, abandonment prevents archive');
// Weather-conditioned transmission, firing reset, and genuine failure save/debrief.
sg=prepare66(temporal);ss=sg.story66;assert.ok(ss.transmit===1.2||ss.transmit===1.7);
ops.openTac();assert.equal(ops.choose(sg,'evidence'),true);ops.closeTac();
for(let i=0;i<3;i++){
 place66(sg,ss.points[i]);if(i===0){ops.tick(sg,.05);assert.ok(ss.hold>0);sg.P.fireHeld59=true;ops.tick(sg,.05);assert.equal(ss.hold,0);sg.P.fireHeld59=false}
 const n=Math.ceil((i===2?ss.transmit:.9)/.05);for(let j=0;j<n;j++)ops.tick(sg,.05);
}
assert.equal(ss.state,'complete');const failKey='story66:'+sg.m.id+':evidence';assert.equal(ns.S.seen[failKey],undefined);
ns.endMission(false);assert.equal(JSON.parse(storage.get('nerfshark-deepstrike-v1')).seen[failKey],undefined);assert.ok(get('debrief').innerHTML.includes('not archived (mission failed)'));
// Force a collision-only test arena too small for any path. It must skip within 40 probes.
ns.start(ordinary);sg=ns.G;sg.L.w=60;sg.L.h=60;sg.t=12;for(let j=0;j<60;j++){sg.t+=.15;ops.tick(sg,.05)}
assert.equal(sg.story66.state,'skipped');assert.equal(sg.story66.probe,40);assert.equal(ops.markers(sg).length,0);
console.log('PASS 6.6 failure path: firing resets hold, actual mission failure does not persist an outcome, impossible layout skips at 40 probes');


startCover43(example);const rg=ns.G;const rm=ops.radar(rg).c;const rd=rg.physics65.props[0];ph.hit(rg,rd,999,rd.x,rd.y);assert.notEqual(ops.radar(rg).c,rm,'destroyed cover invalidates static radar cache');
assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));assert.ok(c.ERABORN_DIAGNOSTICS.snapshot().story===null||c.ERABORN_DIAGNOSTICS.snapshot().story.state);
console.log('PASS 6.6 static radar cache invalidation after real cover destruction and no game errors');
}

// 6.7 assembled integration: actual player simulation, collision, time shift and real Three.js rigs.
{
 const mc=c.__MOTION67;assert.ok(mc);
 startCover43(example);const g=ns.G;g.v3=false;g.en=[];g.P.inv=100;g.P.hp=g.P.max;
 const P=g.P,d=g.physics65.props[0];assert.ok(d);
 P.x=d.x-d.c*(d.hw+P.r+8);P.y=d.y-d.s*(d.hw+P.r+8);P.vx=P.vy=0;
 const key=Math.abs(d.c)>.5?(d.c>0?'KeyD':'KeyA'):(d.s>0?'KeyS':'KeyW');
 ns.input.keys[key]=true;tick(40);const s=P.motion67;assert.ok(s);assert.ok(s.raw<2,'collision stops actual gait, not merely requested movement');
 const steps=s.steps,phase=s.ph;tick(20);assert.equal(s.steps,steps);assert.equal(s.ph,phase);
 ns.resetInput();tick(15);assert.equal(s.state,'idle');
 // Move away from cover. Real displacement, not the render loop, advances phase.
 const opposite={KeyD:'KeyA',KeyA:'KeyD',KeyW:'KeyS',KeyS:'KeyW'}[key];
 ns.input.keys[opposite]=true;tick(8);assert.ok(s.steps>steps||s.travel>0);assert.ok(s.raw>8);
 ns.resetInput();tick(30);
 // True player jump through existing vertical physics, landing and ability logic.
 ns.doJump();tick(2);assert.equal(s.state,'air');const airbornePhase=s.ph;assert.equal(s.cam.spd,0);
 for(let j=0;j<6;j++){tick();if(s.air)assert.equal(s.ph,airbornePhase)}
 for(let j=0;j<40&&s.air;j++)tick();assert.equal(s.air,false);assert.ok(s.land>0||s.state==='idle');
 stepFrame();assert.equal(c.ERABORN_DIAGNOSTICS.snapshot().motion.state,s.state);
 console.log('PASS 6.7 actual movement: held input against real prop, step freeze, release/reversal, existing jump and landing, 2D frame and diagnostics');
 // Exercise the height-aware 3D movement path even without a WebGL renderer.
 c.THREE=require('../assets/vendor/three/three.min.js');g.v3=true;g.yaw=Math.atan2(d.s,d.c);P.x=d.x-d.c*(d.hw+P.r+8);P.y=d.y-d.s*(d.hw+P.r+8);P.z=P.vz=P.vx=P.vy=0;
 ns.input.keys.KeyW=true;tick(40);assert.ok(s.raw<2);const groundSteps=s.steps;tick(15);assert.equal(s.steps,groundSteps);
 ns.resetInput();tick(10);ns.doJump();tick(2);assert.equal(s.state,'air');assert.equal(s.cam.spd,0);
 for(let j=0;j<40&&s.air;j++)tick();assert.equal(s.air,false);
 g.v3=false;delete c.THREE;console.log('PASS 6.7 real height-aware 3D physics path: forward-to-wall, grounded stop, jump and landing (no renderer)');


 const ix=ns.M.findIndex(m=>m.id==='sa2');ns.start(ix);tick(2);const tg=ns.G;tg.en=[];tg.P.inv=100;
 const before=tg.P.motion67.serial,oldSteps=tg.P.motion67.steps;assert.ok(c.__TFQ.act(false));tick(30);
 assert.equal(tg.tf.era,1);assert.ok(tg.P.motion67.serial>before);assert.equal(tg.P.motion67.steps,oldSteps);
 console.log('PASS 6.7 real temporal transition: discontinuity clears movement and avoids fake steps');

 // Actual game-created procedural hero geometry, joints and creature rig with bundled Three r128.
 const T=c.THREE=require('../assets/vendor/three/three.min.js');
 const hero=ns.v3Hero();assert.ok(hero.isGroup&&hero.userData.legs.length===2);
 const mo=mc.track(hero,500,500,.05);mo.simPhase=.42;mo.simSerial=0;mo.spd=230;mo.vx=230;mo.vz=0;mo.d=11.5;
 const finitePose=(rig)=>{rig.updateMatrixWorld(true);rig.traverse(o=>{assert.ok(o.matrixWorld.elements.every(Number.isFinite));assert.ok([o.rotation.x,o.rotation.y,o.rotation.z].every(Number.isFinite))})};
 for(let i=0;i<40;i++){mc.human(hero,mo,.05,i*.05,0,0,1,{aim:1});finitePose(hero);assert.equal(mo.ph,.42,'renderer does not advance authoritative phase')}
 const k0=hero.userData.legs[0][1].rotation.z;
 for(let i=0;i<20;i++)mc.human(hero,mo,.05,3+i*.05,0,0,1,{aim:1,air:1});
 assert.ok(Math.abs(hero.userData.legs[0][1].rotation.z+.95)<.04);assert.ok(Math.abs(hero.userData.legs[1][1].rotation.z+.62)<.04);assert.ok(hero.userData.bl.air67>.95);finitePose(hero);
 // A measured apex should tuck the knee. Omitted velocity above preserves the original airborne pose.
 const prior145=hero.userData.legs[0][1].rotation.z;
 mc.human(hero,mo,.05,4.1,0,0,1,{aim:1,air:1,vz:0});
 assert.ok(hero.userData.legs[0][1].rotation.z<prior145-.13);finitePose(hero);
 console.log('PASS 150 explicit apex versus absent vertical sample');
 // Landing/crouch/climb blend through the actual leg and pelvis hierarchy.
 for(let i=0;i<20;i++){mc.human(hero,mo,.05,5+i*.05,0,0,1,{aim:1,bend:.8,land:.5,climb:1,climbPh:i/12});finitePose(hero)}
 assert.ok(hero.userData.bl.climb67>.95);assert.ok(hero.userData.bl.bend>.7);
 const oldPhase=mo.ph;mc.track(hero,10000,500,.01);assert.equal(mo.d,0);assert.equal(mo.spd,0);assert.equal(mo.ph,oldPhase);
 const horse=ns.v3Creature('horse'),hm=mc.track(horse,0,0,1/60);assert.ok(horse.userData.legs3.length===4);
 for(let i=0;i<180;i++){hm.spd=i<90?i*2:(180-i)*2;hm.d=hm.spd/60;mc.creature(horse,hm,1/60,i/60);finitePose(horse)}
 // Real shader-uniform types, using the actual scanned-creature animation handler.
 const uniform={uL:{value:new T.Vector4()},uK:{value:new T.Vector4()},uNeck:{value:0},uTail:{value:0},uNeckY:{value:0}};
 const scan={userData:{glb:uniform,meta:{L:42,legLen:24},body:new T.Group()}},sm={ph:0,spd:0,d:0,gr:0};
 for(let i=0;i<180;i++){sm.spd=i<90?i*2:(180-i)*2;sm.d=sm.spd/60;mc.glb(scan,sm,1/60,i/60);assert.ok(uniform.uL.value.toArray().every(Number.isFinite));assert.ok(uniform.uK.value.toArray().every(Number.isFinite))}
 delete c.THREE;assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
 console.log('PASS 6.7 actual Three.js rigs: generated hero hierarchy, fixed simulation phase, jump/landing/crouch/climb poses, teleport reset, actual generated horse and scanned shader gait uniform path');
}

// 6.8: real fire/reload, conservation and switch behavior in the assembled game.
{
 const h=c.__WEAPON68;assert.ok(h);
 startCover43(example);const g=ns.G,P=g.P;g.v3=false;g.en=[];P.inv=100;P.frenzy=0;ns.resetInput();ns.S.set.auto=false;tick(1);
 const darts=ns.ammo().find(a=>a[0]==='darts');h.select('darts');P.mags.darts=2;P.res.darts=20;
 const startTotal=P.mags.darts+P.res.darts,bl=g.bl.length;
 assert.equal(h.fire(g,P,{a:0},false),true);assert.equal(P.mags.darts,1);assert.equal(g.bl.length,bl+1);assert.equal(g.bl.at(-1).weapon,'darts');assert.equal(h.view(g).flash,true);
 assert.equal(h.consume(h.view(g),g.t),true);assert.equal(h.consume(h.view(g),g.t),false);
 h.reload();assert.ok(P.reloadT>0);assert.equal(h.label(g),'RELOADING 0%');
 tick(6);assert.ok(h.view(g).reloadPose>.1);const ammoBefore=P.mags.darts+P.res.darts;
 for(let i=0;i<100&&P.reloadT>0;i++)tick(1);
 assert.equal(P.reloadT,0);assert.equal(P.mags.darts+P.res.darts,ammoBefore);assert.equal(ammoBefore,startTotal-1);assert.equal(P.mags.darts,Math.min(darts[1],ammoBefore));assert.equal(h.view(g).loading,false);
 P.mags.darts=1;P.res.darts=8;h.reload();assert.ok(P.reloadT>0);tick(2);
 h.select('smg');assert.equal(P.weapon,'smg');assert.equal(P.reloadT,0);assert.equal(P.mags.darts,1);assert.equal(P.res.darts,8);assert.equal(h.view(g).flash,false);assert.equal(h.view(g).equipPose,1);
 P.mags.smg=0;P.res.smg=0;const oldBullets=g.bl.length;assert.equal(h.fire(g,P,{a:0},false),false);assert.equal(g.bl.length,oldBullets);
 assert.equal(P.weapon,'darts');assert.equal(h.view(g).seq,0);
 P.mags.darts=1;P.res.darts=5;assert.equal(h.fire(g,P,{a:0},false),true);assert.ok(P.reloadT>0);tick(1);assert.ok(h.view(g).loading);
 assert.equal(c.ERABORN_DIAGNOSTICS.snapshot().weapon.weapon,'darts');
 startCover43(example);assert.equal(h.view(ns.G),null);tick(1);assert.equal(h.view(ns.G).seq,0);
 console.log('PASS 6.8 assembled arsenal: successful and failed shots, automatic/manual reload, ammo conservation, switch cancels reload, no stale feedback, mission resets and diagnostics');
 // Actual Three r128 photo weapon hierarchy and muzzle transform (no GPU).
 const q=ns.G,p=q.P,T=c.THREE=require('../assets/vendor/three/three.min.js');
 const previousView=ns.S.set.view,previousPhoto=ns.S.set.photo,previousShake=ns.S.set.shake;
 ns.S.set.view='fp';ns.S.set.photo=true;ns.S.set.shake=true;
 ns.V3.cam=new T.PerspectiveCamera(65,16/9,.1,1000);
 ns.V3.cam.position.set(15,50,20);ns.V3.mlight=new T.PointLight(0xffeedd,0);
 h.select('darts');const img=doc.createElement('canvas');img.width=32;img.height=48;h.photoAsset('blaster',img);
 h.tick(q);h.shot(q,p);h.photo(q,.016,0);
 let v=h.photoState();assert.ok(v.on&&v.flash);assert.equal(v.shells,1);assert.equal(v.smoke,1);assert.ok(v.muzzle.toArray().every(Number.isFinite));
 for(let i=0;i<5;i++){h.photo(q,.016,0);assert.equal(h.photoState().shells,1,'one shot cannot spawn additional effects')}
 q.v3=true;const cached=v.muzzle;assert.equal(h.muzzle(q,p),h.photoState().muzzle);
 const oldEra=q.tf;q.tf={era:1};assert.equal(h.muzzle(q,p),null,'cached photo anchor must not survive era change');q.tf=oldEra;
 assert.equal(h.fire(q,p,{a:0},false),true);const shot=q.bl.at(-1);assert.ok(shot.visualStart);assert.ok(Math.abs(shot.x+shot.ox-v.muzzle.x)<1e-7);assert.ok(Math.abs(shot.y+shot.oy-v.muzzle.z)<1e-7);
 h.photo(q,.016,0);assert.equal(h.photoState().shells,2);q.v3=false;
 const mc=c.__MOTION67,hero=ns.v3Hero(),mo=mc.track(hero,0,0,.05);
 for(let i=0;i<40;i++){const t=i/40;mc.human(hero,mo,.05,t,0,.4,1,{aim:1,reloadPose:h.pose(t),equipPose:Math.max(0,1-t*4)});hero.updateMatrixWorld(true);hero.traverse(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)))}
 assert.ok(hero.userData.bl.reload<.25);

 q.t+=.2;h.tick(q);h.photo(q,.016,0);assert.equal(h.photoState().flash,false);
 ns.S.set.view='top';h.photo(q,.016,0);assert.equal(h.photoState().shells,0);assert.equal(h.photoState().smoke,0);assert.equal(ns.V3.mlight.intensity,0);
 ns.S.set.view='fp';ns.S.set.shake=false;h.shot(q,p);h.photo(q,.016,0);assert.equal(h.photoState().shells,0);assert.equal(ns.V3.mlight.intensity,0);
 // Also exercise the original 2D photo overlay fallback, previously referencing an undefined comfort variable.
 ns.V3.cam=null;h.photo(q,.016,0);h.overlay(q);
 ns.S.set.view=previousView;ns.S.set.photo=previousPhoto;ns.S.set.shake=previousShake;delete c.THREE;
 assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
 console.log('PASS 6.8 actual Three.js photo view: finite muzzle transform, exact-once cosmetic emission, expiry, view-exit cleanup, comfort setting and canvas overlay fallback');
}
// Exercise the existing dispatch path for all weapons, even locked relics (QA-only state setup).
{
 const h=c.__WEAPON68;startCover43(example);const g=ns.G,p=g.P;g.v3=false;g.en=[];p.inv=100;p.frenzy=0;p.pw={};ns.ammo();
 for(const key of ['darts','smg','shotgun','launcher','sniper','sunbow','qinbow','blowgun','pilum']){
  g.bl.length=0;p.weapon=key;p.mags[key]=2;p.res[key]=9;p.reloadT=0;h.sw(g,p);assert.equal(h.fire(g,p,{a:.1},false),true,key);
  assert.equal(p.mags[key],1);assert.equal(p.res[key],9);assert.equal(h.view(g).key,key);assert.equal(h.view(g).seq,1);
  assert.equal(g.bl.length,key==='shotgun'?7:1);assert.ok(g.bl.every(b=>b.weapon===key&&[b.x,b.y,b.vx,b.vy,b.dmg,b.life].every(Number.isFinite)));
 }
 assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
 console.log('PASS 6.8 actual all-weapon dispatch: nine existing game weapons including locked relic test fixtures, expected shot counts, finite simulation and unchanged ammo consumption');
}

// 6.9: actual assembled game events routed through the real audio director with deterministic Web Audio doubles.
{
 const {AudioContextMock,AudioMock}=require('./audio69_mock');
 c.AudioContext=AudioContextMock;c.Audio=AudioMock;
 ns.S.set.sound=true;ns.S.set.music=true;ns.S.set.auto=false;ns.S.set.batt=false;
 startCover43(example);const g=ns.G,p=g.P,A=ns.A,h=c.__WEAPON68;g.v3=false;g.en=[];p.inv=100;p.frenzy=0;ns.ammo();A.mixTick(true);
 assert.ok(A.ctx&&A.spatial.length===12);p.weapon='darts';p.mags.darts=2;p.res.darts=12;p.reloadT=0;
 const advance=(n)=>{for(let i=0;i<n;i++){A.ctx.advance(.05);tick(1);if(i%4===0)A.seqTick()}};
 assert.equal(h.fire(g,p,{a:0},false),true);assert.ok(Number.isFinite(A.last.shoot));assert.ok(A.state69.fx.size>0);
 h.reload();assert.ok(Number.isFinite(A.last.reloadStart69));advance(50);assert.ok(Number.isFinite(A.last.reloadDone69));assert.equal(p.reloadT,0);
 h.select('smg');assert.ok(Number.isFinite(A.last.equip69));
 const diag=c.ERABORN_DIAGNOSTICS.snapshot().audio;assert.ok(diag&&diag.peakFX>0&&diag.context==='running');
 ns.start(ns.M.findIndex(m=>m.id==='sa2'));const temporal=ns.G;temporal.en=[];temporal.P.inv=100;advance(2);A.mixTick(true);
 assert.ok(c.__TFQ.act(false));assert.ok(Number.isFinite(A.last.timeCharge69));advance(32);assert.equal(temporal.tf.era,1);
 assert.ok(Number.isFinite(A.last.timeSwap69));A.mixTick(true);assert.ok(A.state69.scene.kind.endsWith('-echo'));assert.equal(A.state69.era,1);
 ns.S.set.sound=false;A.applySettings69();assert.equal(A.fxBus.gain.value,0);assert.equal(A.state69.fx.size,0);
 ns.S.set.sound=true;A.applySettings69();A.suspend69('native');assert.equal(A.ctx.state,'suspended');A.nativeActive69();assert.equal(A.ctx.state,'suspended');A.resume();assert.equal(A.ctx.state,'running');
 assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
 console.log('PASS 6.9 assembled runtime audio: actual game fire/reload/equip and time-watch charge/commit events, era-aware scene, diagnostics, independent sound mute, native suspend and explicit resume (audio graph doubles)');
}
{
 ns.start(ns.M.findIndex(m=>m.stages?.[0]?.some(o=>o.t==="intel")));const g=ns.G;g.v3=false;g.en=[];g.P.inv=100;ns.resetInput();
 const items=g.pods.filter(p=>!p.got);assert(items.length);
 const normal=items[0];normal.secret=false;
 const secret={...normal,secret:true,got:false};
 for(const p of [normal,secret]){
  g.pods=[p];p.x=g.P.x;p.y=g.P.y;
  const prior=g.objs.find(o=>o.t==="intel").have;
  const count=g.intelFound.length;tick(3);assert(p.got);assert.equal(g.intelFound.length,count+1);
  assert.equal(g.objs.find(o=>o.t==="intel").have,prior+(p.secret?0:1));
  assert.equal(ns.S.intel.filter(id=>id===p.id).length,1)
 }
 assert.deepEqual(Array.from(ns.ERRS),[],errors.join('\n'));
 console.log('PASS 7.0 assembled history pickup, normal and secret branches, duplicate save ID guard')
}
