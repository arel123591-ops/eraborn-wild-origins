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
const a=c.__EXP110;h.profile80(2);
const sc=new T.Scene(),b=a.v3Batch();a.v3ArchTitus(sc,b,0,0);b.build(sc);
assert(sc.children.some(o=>o.isInstancedMesh&&o.count>100));
// Optional geometry-only export for an offline art review.
if(process.env.ARCH_REVIEW){
 const objects=[];sc.updateMatrixWorld(true);
 sc.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.geometry.type==='PlaneGeometry')return;
  const geo=o.geometry,xyz=geo.attributes.position;
  for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
   const m=o.matrixWorld.clone(),color=new T.Color(.71,.59,.41);
   if(o.isInstancedMesh){const loc=new T.Matrix4();o.getMatrixAt(i,loc);m.multiply(loc);if(o.instanceColor)o.getColorAt(i,color)}
   const vertices=[],indices=geo.index?Array.from(geo.index.array):Array.from({length:xyz.count},(_,j)=>j);
   for(let j=0;j<xyz.count;j++){
    const p=new T.Vector3().fromBufferAttribute(xyz,j).applyMatrix4(m);vertices.push([p.x/100,-p.z/100,p.y/100])
   }
   objects.push({vertices,indices,color:color.toArray()})
  }
 });fs.writeFileSync(process.env.ARCH_REVIEW,JSON.stringify(objects))
}
const troops=()=>({type:'trooper',x:146,y:100,hp:20,r:16});
const g={v3:true,L:{w:1000,h:1000,decks:[],rocks:[]},P:{x:125,y:100,hp:90,r:18},m:{},parts:[],t:2,en:[]};
for(const flag of ['boss','friend','ally','stat','obj','shieldUp','dead','hull']){
 const e=troops();e[flag]=true;g.en=[e];a.dash108(g,100,100);assert(!e.stun,flag)
}
const far=troops(),near=troops();near.x=130;g.en=[far,near];
g.L.rocks.push({x:128,y:100,cr:5,mt:true,top:100,tree:false});
a.dash108(g,100,100);assert(!near.stun&&!far.stun);g.L.rocks=[];
a.dash108(g,100,100);assert.equal(near.stun,.48);assert.equal(near.hp,20);assert(!far.stun);
a.dash108(g,100,100);assert(!far.stun);
const d={x:400,y:100,hw:28,hd:21,s:0,c:1,hp65:7,top:64};
g.physics65={props:[d]};far.x=495;
assert.equal(a.choose108(g,far,g.P,null).prop108,d);near.cov={prop108:d};near.ai='cover';
assert.equal(a.choose108(g,far,g.P,null),null);
g.P.x=351;g.P.crouchOn=true;assert.equal(a.cover108(g),'At cover');d.hp65=2;
assert.equal(a.cover108(g),'Cover damaged');d.dead65=true;assert.equal(a.cover108(g),'');
assert.equal(a.choose108(g,far,g.P,null),null);
const p={x:3,y:30,z:40,size:6,life:1,kind:0,vx:-100,vy:10,vz:1,rot:0,vr:4};
a.phys65FragmentStep(g,p,1/30);assert(p.vx>0&&p.vr<0&&p.vy<9&&p.x===3);
const chip15={x:4,y:30,z:40,size:5,life:1,kind:0,vx:-390,vy:0,vz:1,rot:0,vr:3};
a.phys65FragmentStep(g,chip15,1/30);assert(chip15.vx>0&&chip15.x>4&&Math.abs(chip15.life-29/30)<1e-6);
console.log('PASS 14.8 fast chip rebounds within step, lifetime conserved');
const echo={tf:{revolution:{relay:{complete:true}}}},before=a.cine62Snapshot(echo);
echo.tf.revolution.relay.sealed96=true;const after=a.cine62Snapshot(echo);
assert.equal(a.cine62Event(echo,before,after).kind,'echo');assert.equal(a.cine62Event(echo,after,after),null);
let boxes=0;a.lintel104({box:(w,h,l,x,y,z)=>{assert([w,h,l,x,y,z].every(Number.isFinite));boxes++}},1350,100);
assert.equal(boxes,15);
ns.start(ns.M.findIndex(m=>m.id==='m3'));tick(10);
const world=ns.G,walker=world.walk90.list[0];walker.scan106=0;
world.bl=[{x:walker.x-45,y:walker.y,life:1,f:false}];a.walk90(world,.016);
assert(walker.alert>world.t);assert.deepEqual(errors,[]);
console.log('PASS 11.0 arch, lintel, dash contact and exclusions, cover selection/expiry, wall response, echo deduplication, civilian danger response');
const hero=ns.v3Hero(),slots=hero.getObjectByName('Vents103');
assert(slots&&slots.count===8&&slots.instanceMatrix.array.every(Number.isFinite));
ns.S.set.batt=true;assert(!ns.v3Hero().getObjectByName('Vents103'));
console.log('PASS detailed hero vents and battery fallback');
