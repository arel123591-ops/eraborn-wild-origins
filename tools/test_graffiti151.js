/* Run the actual assembled game script in a DOM/canvas stub. Not a visual browser test. */
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const script=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>')).replace('function v3City(g,sc)', 'window.plan151=streetArt151;window.city15=v3City;function v3City(g,sc)');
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
T.TextureLoader.prototype.load=function(url){let x=new T.Texture();x.name=url;return x};
assert(fs.statSync('assets/u_graffiti151.webp').size<600000);
const fingerprint=ps=>JSON.stringify(ps.map(({x,z,width,bottom,tile})=>[x,z,width,bottom,tile]));
for(const id of ['eu9','as9','af9','sa9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,U=g.L.urb,count=g.L.decks.length,ps=c.plan151(U,g.m.seed,36);
 assert(ps.length>=4&&ps.length<=36);assert.equal(new Set(ps.map(p=>p.tile)).size,4);
 assert.equal(fingerprint(ps),fingerprint(c.plan151(U,g.m.seed,36)));
 assert.equal(fingerprint(ps.slice(0,8)),fingerprint(c.plan151(U,g.m.seed,8)));
 for(const p of ps){
  const {w,lo,hi,x,z,width,bottom,nx,nz}=p,mid=w.v?z:x;
  assert(w.ext&&w.pieces.some(([a,b])=>a===lo&&b===hi));
  assert(mid-width/2>=lo+24.99&&mid+width/2<=hi-24.99);
  assert(bottom>=28&&bottom+width<=134);
  assert(Math.abs((w.v?x:z)-w.c-(nx+nz)*7.42)<1e-6);
  const n=Math.floor((hi-lo-40)/170);
  for(let k=0;k<n;k++)assert(Math.abs(mid-(lo+20+(k+.5)*(hi-lo-40)/n))>=width/2+40.99);
  const b=U.bld.find(b=>b.walls.includes(w));
  if(b.shop&&b.shop.w!==w)assert(hi-lo<=230)
 }
 for(const low of [false,true]){
  ns.S.set.batt=low;
  const sc=new T.Scene();c.city15(g,sc);
  const ms=sc.children.filter(o=>o.name==='Street Art 15.1');assert.equal(ms.length,1);
  const m=ms[0];assert.equal(m.material.map.name,'assets/u_graffiti151.webp');
  assert(!m.castShadow&&m.receiveShadow&&m.material.transparent&&!m.material.depthWrite);
  const geo=m.geometry;
  assert.equal(geo.index.count,6*(low?Math.min(8,ps.length):ps.length));
  assert(geo.attributes.uv.array.every(v=>v>0&&v<1));assert(geo.attributes.position.array.every(Number.isFinite));
  assert.equal(g.L.decks.length,count)
 }
 ns.S.set.batt=false;
 console.log('PASS 15.1',id,ps.length,'murals, four motifs, placement, shared draw and battery cap')
}
assert.equal(c.plan151({style:'snHavana'},123,36).length,0);
