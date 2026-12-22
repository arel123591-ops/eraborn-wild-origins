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
const a=c.__CROSS140;h.profile80(2);
const f=c.__FIELD152;
ns.start(ns.M.findIndex(m=>m.id==='m1'));tick(2);
const g=ns.G,P=g.P;
assert.equal(ns.mode,'play');
const fake=(extra={})=>({type:'trooper',x:P.x,y:P.y,z:P.z||0,r:16,...extra});
for(const extra of [{friend:true},{boss:true},{ally:true},{type:'drone'},{skin:'guardian'},{skin:'pharaoh'}]){
 const e=fake(extra);assert.equal(f.kit152(g,e),null);f.drop152(g,e)
}
assert(!g.gear152?.length);
const bag=new Set(),keys=new Set();
for(let j=0;j<96;j++){
 const enemy=fake(),k=f.kit152(g,enemy);
 assert.equal(k,f.kit152(g,enemy));keys.add(k.key);
 bag.add([k.key,k.p,k.c,k.h,k.trim].join('/'));
 if(j<4){
  const start=g.bl.length;
  f.fire152(enemy,k,0,{dmg:1});assert.equal(g.bl.length-start,k.key==='shotgun'?3:1);
  const obj=f.fieldMesh152(k);assert(obj.children.length>=2);
  const gun=new T.Group();f.carry152(g,enemy,{userData:{hum:{userData:{gun}}}});assert(gun.userData.field152)
 }
}
assert.equal(bag.size,96);assert.equal(keys.size,4);
console.log('PASS 15.2: four weapon families, 96 varied configurations, shots, fallback meshes, noncombatant exclusions');
ns.S.wm={};const dead=g.en.find(e=>e.type==='trooper')||fake();
Object.assign(dead,{x:P.x,y:P.y,z:P.z||0});
const kit=f.kit152(g,dead);assert(kit);
f.killEnemy(dead,'darts');f.killEnemy(dead,'darts');
assert.equal(g.gear152.length,1);assert.equal(g.gear152[0].k,kit);
const item=g.gear152[0];item.x+=120;f.lootTick152(g);assert(!g.near152);item.x=P.x;
item.era=500;f.lootTick152(g);assert(!g.near152);item.era=g.tf?.era;
f.lootTick152(g);assert.equal(g.near152,item);
const reserve=JSON.stringify(P.res),cash=ns.S.cash,scrap=ns.S.scrap;
const orig=c.localStorage.setItem;c.localStorage.setItem=()=>{throw Error('mock quota')};
assert(!f.take152(true));assert.equal(f.wmLevel(kit.key),0);assert(g.gear152.includes(item));c.localStorage.setItem=orig;
assert(f.take152(true));assert.equal(P.weapon,kit.key);assert(!f.take152(true));assert.equal(JSON.stringify(P.res),reserve);
assert.equal(f.wmLevel(kit.key),kit.p+kit.c+kit.h);
assert.equal(ns.S.scrap,scrap);assert.equal(ns.S.cash,cash);
const saved=f.normalizeSave58(JSON.parse(storage.get('nerfshark-deepstrike-v1')));
assert.deepEqual(saved.wm[kit.key],ns.S.wm[kit.key]);
console.log('PASS 15.2: kill event, stale range, era filter, save failure rollback, equip, duplicate prevention, ammo, cash, save restore');
const k2=fake(),k=f.kit152(g,k2);ns.S.wm[k.key]={p:3,c:0,h:0};
const part={...k,c:1,h:1,p:0};k2.kit152=part;
f.drop152(g,k2);f.lootTick152(g);assert(f.take152(false));assert.equal(P.weapon,kit.key);assert.equal(ns.S.wm[k.key].p,3);
assert.equal(ns.S.wm[k.key].c,1);assert.equal(ns.S.wm[k.key].h,1);assert(f.wmodW(k.key).mag>0);
f.drop152(g,fake({kit152:part}));assert.equal(g.gear152.length,0);
ns.S.heroSkin='rift152';ns.S.vmSkin='riftgun';assert.equal(f.hskinOf().id,'rift152');assert.equal(f.skinOf().id,'riftgun');
const html152=f.workshopHTML();assert(html152.includes('Tidal Circuit'));
for(let i=0;i<3;i++){const path='assets/hs_field'+i+'.webp';assert(html152.includes(path)&&fs.statSync(path).size>1000)}
ns.S.wm={};assert.equal(f.hskinOf().id,'classic');assert.equal(f.skinOf().id,'stock');
for(let i=0;i<25;i++)f.drop152(g,fake());
assert.equal(g.gear152.length,16);g.t+=46;f.lootTick152(g);assert.equal(g.gear152.length,0);
console.log('PASS 15.2: parts only, no downgrade, redundant gear suppressed, unlocks, three workshop portraits, 16 drop cap and expiry');
const first=fake({kit152:{...kit,key:'smg',p:1,c:1,h:1,number:201}});
const second=fake({kit152:{...kit,key:'darts',p:0,c:1,h:0,number:202}});
f.drop152(g,first);f.drop152(g,second);
f.lootTick152(g);f.lootHud152(g);
assert.equal(g.options153.length,2);
const last=g.near152;
assert(f.cycle153(g));assert.notEqual(g.near152,last);
const pinned=g.near152;
f.lootTick152(g);assert.equal(g.near152,pinned);
assert(!f.take152(true,last));assert.equal(g.gear152.length,2);
assert(f.preview153(first.kit152).includes('40 → 50'));
assert(f.preview153(first.kit152).includes('1.35 → 1.19s'));
assert(f.preview153(first.kit152).includes('SPREAD −15%'));
assert.equal(f.wmodW('smg').mag,40);
assert(f.take152(false,pinned));assert.equal(g.near152,last);
assert.equal(f.wmodW('smg').mag,50);
const model=new T.Group();
f.mods153(model,'smg');assert.equal(model.children.length,3);
for(let j=0;j<300;j++)f.mods153(model,'smg');
assert.equal(model.children.length,3);
const height=model.userData.mods153.mag.scale.y;
ns.S.wm.smg.c=2;f.mods153(model,'smg');assert(model.userData.mods153.mag.scale.y>height);
assert(!f.cycle153(g));g.t+=46;f.lootTick152(g);assert(!g.near152&&!g.pin153);
console.log('PASS 15.3 overlapping drops, pin, stale pointer, projected stats, actual stats, retarget, 300 mesh reuse frames, expiry');
const attachments153={};
for(const key of ['darts','smg','shotgun','launcher']){
 const obj=new T.Group();
 f.mods153(obj,key,{p:3,c:2,h:3});assert.equal(obj.children.length,3);
 attachments153[key]=obj.children.map(mesh=>{
  mesh.updateMatrix();assert(mesh.matrix.elements.every(Number.isFinite));
  const geo=mesh.geometry.clone().applyMatrix4(mesh.matrix);
  const points=Array.from(geo.attributes.position.array);
  assert(points.length>0&&points.every(Number.isFinite));
  return [points,geo.index?Array.from(geo.index.array):null,mesh.material.color.toArray()]
 })
}
if(process.env.MOUNTS153)fs.writeFileSync(process.env.MOUNTS153,JSON.stringify(attachments153));
console.log('PASS 15.3: 12 finite accessory transforms on four platforms');

const sample154=()=>new Uint8ClampedArray([12,12,12,255,155,155,155,255,255,30,15,255]);
const pack154=f.finishPixels154(sample154(),3,1);
assert.deepEqual(pack154,f.finishPixels154(sample154(),3,1));
assert(pack154[5]<pack154[1]&&pack154[6]>pack154[2]&&pack154[10]<pack154[6]);
const mat154=new T.MeshStandardMaterial({map:new T.Texture({width:2,height:2})});
mat154.map.flipY=false;
ns.S.set.gq=3;ns.S.set.batt=true;
assert.equal(f.finish154(mat154),null);
ns.S.set.batt=false;
const tex154=f.finish154(mat154);
assert(tex154&&tex154===mat154.roughnessMap&&tex154===mat154.metalnessMap);
assert.equal(tex154.flipY,false);assert.equal(f.finish154(mat154),null);
assert.equal(f.seat154(.78),1);assert.equal(f.seat154(0),0);assert.equal(f.seat154(1),0);
const preview154=[];
for(const key of ['darts','smg','shotgun','launcher']){
 const obj=new T.Group();
 f.mods153(obj,key,{p:2,c:2,h:2});
 const base=obj.userData.mods153.mag,pos=base.position.clone();
 f.reload154(obj,key,.42,false);assert.equal(obj.children.length,3);
 for(let i=0;i<5;i++){
  for(let j=0;j<=100;j++){
   f.reload154(obj,key,j/100,true);
   assert(Number.isFinite(base.position.y));
   if(j===42)assert(base.position.y<pos.y-.2);
  }
  assert(base.position.equals(pos));assert.equal(obj.children.length,4);
 }
 if(key==='smg'&&process.env.RENDER154){
  for(const t of [0,.4,.57,.78]){
   f.reload154(obj,key,t,true);obj.updateMatrixWorld(true);
   const meshes=[];obj.traverseVisible(m=>{
    if(!m.isMesh)return;
    const geo=m.geometry.clone().applyMatrix4(m.matrixWorld);
    meshes.push([Array.from(geo.attributes.position.array),geo.index?Array.from(geo.index.array):null,m.material.color.toArray()])
   });preview154.push(meshes)
  }
 }
 f.reload154(obj,key,.45,true);f.reload154(obj,key,.45,false);
 assert(base.position.equals(pos)&&!obj.userData.insert154.node.visible);
}
if(process.env.RENDER154)fs.writeFileSync(process.env.RENDER154,JSON.stringify(preview154));
console.log('PASS 15.4 PBR channels, map reuse, battery, seat timing, four weapon reloads, 2020 pose samples, cancellation and reset');
