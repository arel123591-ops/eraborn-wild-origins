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
assert(h);
for(const [i,cap,low] of [[0,30,true],[1,60,false],[2,60,false]]){
 h.profile80(i);assert.equal(ns.S.set.fcap,cap);assert.equal(ns.S.set.batt,low);assert.equal(ns.S.set.gq,i);
 assert.equal(ns.S.set.res,0);assert.equal((h.profileCards80().match(/aria-pressed="true"/g)||[]).length,1)
}
h.profile80(-1);assert.equal(ns.S.set.gq,2);
ns.start(ns.M.findIndex(m=>m.id==='m1'));const g=ns.G;
g.v3=true;v.ready=true;v.scene=new T.Scene();v.g=g;v.cam=new T.PerspectiveCamera(65,1,1,500);v.cam.position.x=45;v.drs=1;
ns.pauseGame();assert.equal(ns.mode,'pause');assert(get('pause').innerHTML.includes('Compare graphics'));
const prev=JSON.stringify(ns.S.set);h.labOpen78();assert(h.active);
const missionTime=g.t;const sim170=JSON.stringify([g.P.hp,g.P.weapon,g.tf?.era]);
for(const stamp of [0,60,120,missionTime]){
 h.cycle170();assert.equal(h.lightTime170(g),stamp);
 assert.equal(g.t,missionTime);assert(h.active.results.every(x=>!x));
 assert.equal(JSON.stringify([g.P.hp,g.P.weapon,g.tf?.era]),sim170);
}
console.log('PASS 17.0 pause lighting clock, timing reset, no mission time or gameplay mutation');
v.cam.position.x=68;v.cam.fov=80;h.labCamera78(v.cam);assert.equal(v.cam.position.x,45);assert.equal(v.cam.fov,65);
for(let j=0;j<120;j++)h.labTick78(1000/60);
assert.equal(h.active.results[1].fps,60);assert.equal(h.active.results[1].p95,16.7);
h.labSelect78(0);assert.equal(h.strength(),0);
for(let j=0;j<120;j++)h.labTick78(1000/30);
assert.equal(h.active.results[0].fps,30);assert.equal(h.active.results[1].fps,60);
v.drs=.8;h.labTick78(20);assert(h.active.results.every(r=>!r));
h.labSelect78(1);assert(h.strength()>0);h.labTick78(1200);assert.equal(h.active.samples.length,0);
h.labClose78();assert.equal(h.active,null);assert.equal(prev,JSON.stringify(ns.S.set));
h.labOpen78();h.labSelect78(0);ns.resume();assert.equal(h.active,null);assert(h.strength()>0);
const a={};h.motion79(a,Math.PI-.0001,0,.016,1);assert.equal(h.motion79(a,-Math.PI+.0001,0,.016,1),0);
const levels=[];
for(const hz of [30,60,120]){
 const m={};for(let j=0;j<=hz;j++)h.motion79(m,1.3*j/hz,0,1/hz,0);
 levels.push(m.amount);assert(m.amount>.5&&m.amount<=1);
 for(let j=0;j<hz;j++)h.motion79(m,1.3,0,1/hz,0);assert(m.amount<.01);assert.equal(h.motion79(m,3,1,.016,1),0)
}
assert(Math.max(...levels)-Math.min(...levels)<.0001);
console.log('PASS 7.8–8.0 pause camera lock, paired 90-frame measurements, invalidation, no settings mutation, resume, angle wrap, reset, recovery, 30/60/120 Hz agreement, three profile presets')
