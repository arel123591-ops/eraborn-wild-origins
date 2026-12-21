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
 performance:{now:()=>clock},Date,Math,URL,URLSearchParams,TextEncoder,TextDecoder,Uint8Array,Uint8ClampedArray,Float32Array,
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
const h=c.__LAB80,v=ns.V3,T=c.THREE=require('../assets/vendor/three/three.min.js');
const a=c.__TEST100;h.profile80(2);
const shot={shot:0,kick:1,seq:1,reloadPose:0,equipPose:0};
assert(a.weaponRoll93(shot,.03,true)>0);assert.equal(a.weaponRoll93(shot,.03,false),0);
assert.equal(a.weaponRoll93(shot,.4,true),0);
const foe={x:400,y:0},sample=(t,x)=>a.observe97({},foe,{seen:true,last:t,x,y:0});
for(let i=0;i<9;i++)sample(i*.25,0);
assert(foe.habit97.still>=1.5);for(let i=1;i<=3;i++)sample(2+i*.25,40*i);
assert(foe.habit97.rush>.5);assert.equal(foe.habit97.still,0);
a.observe97({},foe,{seen:false});assert.equal(foe.habit97,null);
const u={night:{value:0}};for(const k of ['top','hz','sun'])u[k]={value:new T.Color(1,1,1)};
const renderer={scene:{fog:new T.FogExp2(0xffffff,.001)},sky:{material:{uniforms:u}},sun:{intensity:1}};
const day={L:{},P:{},t:0};a.VIS64.strength.value=1;
for(const t of [0,60,120,240]){
 day.t=t;a.worldTick52(day,renderer,{base:0});
 assert(Math.abs(u.night.value-(t===120?1:t===60?.5:0))<1e-6);
 if(t===120)assert(renderer.sun.intensity<.5)
}
assert.equal(u.top.value.r,1);
const mkt=new T.Scene(),prop={x:12,y:80,c:1,s:0,kind65:0,hp65:5,max65:5};
const test={m:{site:'Test',act:0},physics65:{props:[prop],revision:1,broken:0,fragments:[]}};
v.physics65=null;a.phys65Frame3D(test,mkt);assert.equal(v.physics65.blocks.count,17);
assert(v.physics65.blocks.instanceMatrix.array.every(Number.isFinite));
prop.dead65=true;test.physics65.revision++;a.phys65Frame3D(test,mkt);assert.equal(v.physics65.blocks.count,0);v.physics65=null;
console.log('PASS 10.0 roll, visible movement memory, sky cycle and market destruction');
let checked=0;
for(const id of ['sa2','af5','as1','m3','eu1','oc2','an1']){
 const index=ns.M.findIndex(m=>m.id===id);assert.ok(index>=0,id);
 ns.start(index);tick(2);const g=ns.G;assert.equal(g.m.id,id);assert.ok(g.tf&&g.tf.revolution,id+' time system');assert.ok(g.living60,id+' living world');stepFrame();if(['m3','eu1','oc2','an1'].includes(id))assert.equal(g.tf.survey,undefined,'no new combat focus unlock');
 const relay=g.tf.revolution.relay;
 console.log(id+' relay: '+(relay?'placed':'no safe placement'));
 if(relay){
  // Test real level generation: the planned gate exists only in its own era.
  assert.ok(g.L.decks.includes(relay.stone));assert.ok(!g.L.decks.includes(relay.gate));
  g.en=[];g.P.inv=90;g.P.x=relay.A.x;g.P.y=relay.A.y;g.P.vx=g.P.vy=0;g.P.hp=g.P.max;tick(29);
  assert.equal(relay.phase,1,id+' ancient calibration');assert.ok(!g.tf.s.era[1].includes(relay.gate));
  assert.equal(c.__TFQ.act(false),true);tick(30);assert.equal(g.tf.era,1);
  g.P.x=relay.B.x;g.P.y=relay.B.y;g.P.vx=g.P.vy=0;tick(29);assert.equal(relay.phase,2);
  // Current energy regenerates normally; wait until a legal second shift.
  tick(55);assert.equal(c.__TFQ.act(false),true);tick(30);assert.equal(g.tf.era,0);
  g.P.x=relay.A.x;g.P.y=relay.A.y;g.P.vx=g.P.vy=0;tick(29);assert.equal(relay.phase,3);
  assert.ok(ns.S.seen['tf61:'+id]);assert.equal(JSON.parse(storage.get('nerfshark-deepstrike-v1')).seen['tf61:'+id],1);checked++;
  const cash=ns.S.cash;
  assert(a.echo96Text(g,relay).includes('Shift'));
  tick(65);assert(c.__TFQ.act(false));tick(30);
  const at=p=>{g.P.x=p.x;g.P.y=p.y;g.P.vx=g.P.vy=0};
  assert.equal(a.tf61MapPoint(g),relay.B);at(relay.B);tick(22);assert.equal(relay.step96,1);
  relay.until96=g.t;tick(1);assert.equal(relay.step96,0);
  tick(23);assert.equal(relay.step96,1);
  at(relay.A);tick(22);assert.equal(relay.step96,2);
  assert(a.tf61JournalHTML(g).includes('Optional echo'));
  tick(60);assert(c.__TFQ.act(false));tick(30);at(relay.A);tick(23);
  assert(relay.sealed96,id);assert.equal(a.tf61MapPoint(g),null);
  assert.equal(ns.S.cash,cash);assert.equal(JSON.parse(storage.get('nerfshark-deepstrike-v1')).seen['echo96:'+id],1);
  assert(a.tf61ArchiveHTML().includes('Echo trail sealed'))
 }
}
assert.equal(checked,7);assert.deepEqual(errors,[]);console.log('PASS 10.0 seven echo trails, timeout, retry, archive and cash invariance');
const live=ns.G,old=c.__WORLD90;
const travel={t:0,walk90:{list:[{x:2,y:4,coat:1,phase:1,duck:0,angle:1}]}};
const scene=new T.Scene();old.draw90(travel,scene);
const mesh=scene.children[0],mv=mesh.instanceMatrix.version,cv=mesh.instanceColor.version;
for(let i=0;i<120;i++)old.draw90(travel,scene);
assert.equal(mesh.instanceMatrix.version,mv);travel.t+=.05;old.draw90(travel,scene);
assert.equal(mesh.instanceMatrix.version,mv+1);assert.equal(mesh.instanceColor.version,cv);
travel.walk90.list[0].coat=2;travel.t+=.05;old.draw90(travel,scene);assert.equal(mesh.instanceColor.version,cv+1);
a.CINE62.world=live;a.CINE62.active={kind:'deploy'};a.CINE62.age=1.55;
assert(a.dolly98(live)>2.5);assert.equal(a.dolly98({}),0);
console.log('PASS 10.0 paused buffers, colour invalidation, scene-local dolly');
for(const snow of [false,true])for(const n of [0,1,4,5,6,239,600,1399,1400]){
 const xyz=new Float32Array(1400*3);xyz.fill(1);
 const pos=new T.BufferAttribute(xyz,3);
 const wx={userData:{snow},geometry:{attributes:{position:pos},drawRange:{count:n}}};
 c.__SHOW77.weather75(wx,.05,2,.95);
 for(let i=0;i<1400;i++){
  if(i>=n){assert.equal(pos.getX(i),1);assert.equal(pos.getY(i),1);assert.equal(pos.getZ(i),1)}
  else{assert(pos.getX(i)>1);assert(Math.abs(pos.getY(i)-(521-.05*(snow?72:540)*(.94+.03*(i%5))))<.0001)}
 }
}
console.log('PASS weather lanes, 18 snow/rain draw ranges including inactive suffixes');
