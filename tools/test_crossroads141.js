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
for(const id of ['eu9','as9','af9','sa9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,rs=g.L.urb.routes121||[];
 assert.equal(rs.length,4,id);const cash=ns.S.cash;
 const sc=new T.Scene();a.routeFrames121(g,sc);assert(sc.children[0].count>=12);
 assert.equal(sc.children.length,1);assert.equal(sc.children[0].count,82);
 ns.S.set.batt=true;const low15=new T.Scene();a.routeFrames121(g,low15);
 assert.equal(low15.children[0].count,12);ns.S.set.batt=false;
 for(let j=0;j<82;j++){
  const b=new T.Matrix4();sc.children[0].getMatrixAt(j,b);assert(b.elements.every(Number.isFinite));
 }
 for(const p of rs){
  for(let k=-50;k<=50;k+=5)assert(!ns.pHit(p.x+k*p.nx,p.y+k*p.ny,20,0),id+' approach '+k);
  Object.assign(g.P,{x:p.x,y:p.y,vx:0,vy:0,fireHeld59:true});
  for(let j=0;j<22;j++)a.district121(g,.05);
  assert.equal(g.district121.hold,0);g.P.fireHeld59=false;
  for(let j=0;j<22;j++)a.district121(g,.05);
 }
 assert.equal(g.district121.i,4);assert.equal(ns.S.cash,cash);
 assert.equal(JSON.parse(storage.get('nerfshark-deepstrike-v1')).seen['district:'+id],1);
}
console.log('PASS 14.1 four cities, 16 frames, 336 clear approach samples, firing interrupts, archive and cash checks');
const player={dashCd:2,st:{dashCd:2}},e={};a.counter131({t:2},player,e);
assert.equal(player.dashCd,1.64);assert.equal(e.recover131,2.85);
ns.start(ns.M.findIndex(m=>m.id==='m3'));const g=ns.G;tick(2);
const q=g.tf.revolution.relay;assert(g.L.decks.includes(q.stone));
assert(!a.open134(g,q));ns.S.seen['echo96:m3']=1;
assert(a.open134(g,q));assert(!g.L.decks.includes(q.stone));assert(!a.open134(g,q));
ns.start(ns.M.findIndex(m=>m.id==='m3'));tick(2);assert(ns.G.tf.revolution.relay.unsealed134);
const boss={x:200,y:200,r:30,ang:.1};const n=ns.G.bl.length;a.pulse133(boss);assert.equal(ns.G.bl.length-n,14);
assert.equal(boss.recover63,.65);assert(Math.abs(boss.axis133-.1-Math.PI/2)<1e-6);
console.log('PASS 13.1–13.4 dash, Koko recovery, 14 projectile pulse, reopened past after replay');
c.atob=atob;ns.S.set.sound=true;
const ctx={state:'running',currentTime:0,createBuffer:(n,l)=>({getChannelData:()=>new Float32Array(l)}),
createBufferSource:()=>({connect:noop,disconnect:noop,start:noop,stop:noop}),createGain:()=>({gain:{},connect:noop,disconnect:noop})};
a.A.ctx=ctx;a.A.master={};
for(const key of ['relay','echo','boss']){
 a.play135(key);assert.equal(a.A.state69.fx.size,1);
 const v=a.radio135.active;assert(v.clip.level.length>40&&v.clip.level.length<140);
 let peak=0,fox=0;for(let j=0;j<v.clip.level.length;j++){ctx.currentTime=v.start+j/40;peak=Math.max(peak,a.jaw135());fox=Math.max(fox,a.jaw135(true))}
 assert(key==='boss'?fox>.2:fox===0)
 assert(key==='boss'?peak===0:peak>.2)
}
a.stop135();assert.equal(a.jaw135(true),0);assert.equal(a.jaw135(),0);
console.log('PASS 20.0 isolated Shark and Koko speech, stop');
assert.equal(a.A.state69.fx.size,0);ns.S.set.sound=false;a.play135('echo');assert(!a.radio135.active);
assert.deepEqual(errors,[]);console.log('PASS 13.5 three PCM clips, nonzero Shark speech envelope, stop, overlap and mute with mock Web Audio');
ns.S.set.sound=true;ns.S.set.voice135=false;a.play135('echo');assert(!a.radio135.active);
for(const side of [1,-1]){
 const unit={x:0,y:0,habit97:{still:2}};
 a.pressure132({t:5,en:[unit,{type:'trooper',x:0,y:side*25,aggro:true}]},unit,{seen:true,x:100,y:0});
 assert.equal(unit.sd,-side)
}
console.log('PASS radio opt-out and both flanking directions')
