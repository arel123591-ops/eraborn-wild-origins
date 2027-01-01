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
const api=c.__WORLD90;
h.profile80(2);
ns.start(ns.M.findIndex(m=>m.id==='m3'));const g=ns.G;
tick(10);assert(g.walk90.list.length>0);
const scene=new T.Scene(),en=g.en.length,pods=g.pods.length;
for(const [low,touch,stress,n] of [[true,true,true,0],[false,false,true,2],[false,true,false,4],[false,false,false,6]])assert.equal(api.budget90(low,touch,stress),n);
api.draw90(g,scene);const parts=scene.children.filter(m=>/^(crowd153|strands154)_/.test(m.name));/* 153.0: shaped people, one instanced mesh per body part */
assert(parts.filter(m=>/^crowd153_/.test(m.name)).length===12&&parts.length<=14&&/* 186: the umbrella, drawn only in rain *//* 154.0: two strand meshes on top */scene.getObjectByName('crowd153_thigh').count===2*g.walk90.list.length);
const p=g.walk90.list[0];g.P.handling68={shot:g.t};p.x=g.P.x+30;p.y=g.P.y;
api.walk90(g,.016);assert(p.alert>g.t);
for(let i=0;i<600;i++){
 g.t+=1/60;api.walk90(g,1/60);api.draw90(g,scene);
 assert(scene.children.length===parts.length&&parts.every(m=>m.count<=m.instanceMatrix.count));
 assert(parts.every(m=>m.instanceMatrix.array.every(Number.isFinite)));
 for(const a of g.walk90.list)assert(api.open90(g,a.x,a.y))
}
assert.equal(en,g.en.length);assert.equal(pods,g.pods.length);
g.tf={t:.5};api.walk90(g,.02);api.draw90(g,scene);assert(parts.every(m=>!m.visible));
const a={t:3};assert(api.burst90(a,{burst:0}));assert(!api.burst90(a,{burst:0}));assert(api.burst90(a,{burst:1}));a.t+=.22;assert(api.burst90(a,{burst:0}));
const cam={P:{hp:1,motion67:{spd:0}},tf:{t:api.TF_CFG.dur/2}};
assert(api.camera76(cam,.05,0,false,true).zoom>0);
assert.equal(api.camera76(cam,.05,0,false,false).zoom,0);
assert.equal(api.camera76(cam,.05,1,false,true).zoom,0);
assert(!JSON.parse(api.betaReport47('Visuals','',false)).metrics);
assert(JSON.parse(api.betaReport47('Visuals','',true)).metrics.display);
assert.deepEqual(errors,[]);console.log('9.0 PASS | 600 crowd ticks, pooled matrices, collisions, alert, shift, caps, volley, camera and opt-in report');
const pyramid=api.v3PyrShell(0,0,800,600,28,[-30,30,18],'#bfa470');
const attr=pyramid.geometry.attributes;
assert.equal(attr.color.count,attr.position.count);assert(attr.color.array.every(Number.isFinite));
assert(new Set(attr.color.array).size>25);
const hero=api.v3Human2({suit:'#424344',armor:'#374840',role:'boss',s:1});
for(let i=0;i<100;i++){
 api.v3AnimHuman2(hero,{spd:200,ph:i/20,gr:0},.016,i/60,0,0,1,{aim:0,land:i===40?1:0});
 hero.updateMatrixWorld(true);
 hero.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
}
const B=new Proxy({},{get:()=>noop});
const rome=new T.Scene();api.v3Colosseum({L:{lm:{x:0,y:0}}},rome,B);
assert(rome.getObjectByName('AtticBronze90'));
console.log('PASS geometry');
v.glowTex=new T.Texture();const boxes=[],dc=new T.Scene();
api.omrBuild3D({m:{omr:1},L:{omrHall:{x0:1000,x1:2200,y0:100,y1:900,bk:{x0:1000,x1:2200,y0:910,y1:1200}}}},dc,{box:(...args)=>boxes.push(args),sph:noop,cyl:noop});
assert.equal(boxes.filter(([w,h,z])=>w===8&&h===9&&z===9).length,29);
let released=0;for(const m of parts)m.addEventListener('dispose',()=>released++);
api.v3FreeScene(scene);assert.equal(released,parts.length);
console.log('PASS Washington portico and scene instance cleanup');
