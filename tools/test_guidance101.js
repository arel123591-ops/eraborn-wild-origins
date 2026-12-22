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
h.profile80(2);
const api=c.__GUIDE101;
const g={v3:true,yaw:0,t:1,P:{hp:100,x:0,y:0,weapon:'smg'}};
const p={x:330,y:0};
for(const [yaw,arrow] of [[0,'↑'],[Math.PI/2,'←'],[Math.PI,'↓'],[-Math.PI/2,'→'],[Math.PI*4,'↑']]){
 g.yaw=yaw;assert.equal(api.bearing101(g,p),arrow+' 10m')
}
g.v3=false;assert.equal(api.bearing101(g,p),'→ 10m');
g.v3=true;g.yaw=0;
const q={complete:true,step96:1,until96:11,A:p,B:{x:400,y:0}};
g.tf={revolution:{relay:q},t:-1,era:1,s:{regional:true,era:[[],[]]}};
const nodes=new Map(),put=(key,fn)=>{if(!nodes.has(key))nodes.set(key,fn());return nodes.get(key)};
api.tf61Render3D(g,put,1);
const dial=nodes.get(p).userData.dial190;assert(dial&&dial.visible);
assert.equal(dial.children.length,5);const turn=dial.rotation.y;
q.hold96=.6;api.tf61Render3D(g,put,1.5);assert.equal(dial.children[1].scale.x,19);
assert.notEqual(dial.rotation.y,turn);assert.equal(nodes.get(p).userData.dial190,dial);q.hold96=0;
const pad=nodes.get(p).children[1];assert.equal(pad.scale.x,api.TF61_R);
assert.equal(pad.geometry.type,'RingGeometry');assert(pad.visible);
ns.S.set.batt=true;api.tf61Render3D(g,put,2);assert(!pad.visible&&!dial.visible);ns.S.set.batt=false;
assert(api.timeGuide101(g,'Echo').startsWith('↑ 10m'));assert(get('time61').classList.contains('urgent101'));
g.P.x=p.x;assert.equal(api.bearing101(g,p),'Stand still');
g.P.fireHeld59=true;assert.equal(api.bearing101(g,p),'Release fire');
g.tf.t=.1;assert.equal(api.timeGuide101(g,'Shift'),'Shift');assert(!get('time61').classList.contains('urgent101'));
const s=g.P.handling68={key:'smg',era:1,hit:'blocked',hitUntil:1.3,loading:true,progress:.5};
api.combatGuide101(g);assert(get("ring101").hidden);g.tf.t=-1;
api.combatGuide101(g);assert(!get('ring101').hidden);assert.equal(get('impact101').textContent,'◆');
s.hit='defeated';api.combatGuide101(g);assert.equal(get('impact101').textContent,'✓');
g.t=1.5;api.combatGuide101(g);assert(get('impact101').hidden);
g.tf.era=0;api.combatGuide101(g);assert(get('ring101').hidden);
assert.deepEqual(errors,[]);console.log('PASS 10.1 bearing, units, 3D pad, battery, urgency, hint, shift reset, simultaneous reload and impacts, expiry');
