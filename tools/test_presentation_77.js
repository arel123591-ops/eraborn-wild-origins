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
{
 const T=c.THREE=require('../assets/vendor/three/three.min.js'),h=c.__SHOW77,v=ns.V3;
 assert(h);ns.start(ns.M.findIndex(m=>m.id==="m1"));const g=ns.G,p=g.P,sc=new T.Scene();
 const w=c.__WEAPON68;ns.S.set.view='tp';ns.S.set.batt=false;ns.S.set.hq=true;ns.S.set.gq=4;ns.S.set.visual64=true;
 p.weapon='smg';p.hp=100;g.snipe=false;g.t=4;v.scene=sc;v.sun=new T.DirectionalLight(0xffd6bb,2);v.r={};v.drs=1;v.cam=new T.PerspectiveCamera();v.hero=new T.Group();v.mlight=new T.PointLight();
 v.hero.userData.sold={muz:new T.Vector3(5,21,6),muzD:new T.Vector3(1,0,0)};
 v.sunDir=new T.Vector3(-5,7,-4);
 h.gfInit(sc);h.visual64Frame(g,.016);h.lighting72(g,.016);
 const vec=h.SHOW77.key200.value;assert(Math.abs(Math.hypot(...vec.slice(0,3))-1)<1e-5&&vec[3]>0);
 for(const fps of [30,60,120]){
  const pose={};let peak=0,low=0;
  for(let i=0;i<fps;i++){const x=h.brace200(pose,i<fps*.1?1:0,1/fps,false);peak=Math.max(peak,x);low=Math.min(x,low)}
  assert(peak>.2&&low<-.05&&pose.settle200<.001);
  assert.equal(h.brace200(pose,1,.02,true),0);assert.equal(pose.brace200,0);
  assert.equal(h.brace200({reload:1},1,.02,false),0);
 }
 console.log('PASS 20.0 key direction, shoulder impulse and recovery at 30/60/120 time steps per second');
 w.shot(g,p);h.gfFrame(g,.016);
 assert(h.GF.mf.visible);assert.equal(h.GF.mf.position.x,7);
 assert(h.GF.mf.scale.x>h.GF.mf.scale.y);
 const fleck={x:4,y:.05,z:3,vx:10,vy:-80,vz:12,w:true,l:.33,m:.42};
 h.GF.list.push(fleck);h.gfFrame(g,.01);assert(fleck.skip147&&fleck.vy>0&&fleck.y===0);
 fleck.vy=-80;h.gfFrame(g,.01);assert(!h.GF.list.includes(fleck));assert.equal(h.GF.sh.length,1);
 h.lighting72(g,.016);assert(h.SHOW77.heat.value>0);
 h.gfFrame(g,.016);assert.equal(h.GF.sh.length,1);
 g.t+=.10;h.gfFrame(g,.016);assert(!h.GF.mf.visible);w.shot(g,p);h.gfFrame(g,.016);assert.equal(h.GF.sh.length,2);
 p.weapon='sunbow';w.shot(g,p);h.gfFrame(g,.016);assert(!h.GF.mf.visible);assert.equal(h.GF.sh.length,2);
 const box=h.buffers77(sc);g.bl=[{x:50,y:40,vx:700,vy:0,f:true,life:1,r:5}];
 h.prjFrame(g,sc,box.lb,box.col);const orig=h.GF.prev.get(g.bl[0]);assert(orig);
 g.bl[0].x+=6;h.prjFrame(g,sc,box.lb,box.col);assert.equal(h.GF.prev.get(g.bl[0]),orig);g.bl=[];h.prjFrame(g,sc,box.lb,box.col);assert(h.GF.list.length>0);
 const hero=ns.v3Hero(),u=hero.userData;h.expression73(u,{aim:0,run:0,hit:0},1,0,0);
 const open=u.eyes[0].scale.y;h.expression73(u,{aim:1,run:.6,hit:1},1,.5,0);assert(u.eyes[0].scale.y<open&&u.mouth73.scale.y>1&&u.brows73[0].position.y<4.3);
 const look=new T.Vector3();
 for(let i=0;i<600;i++){
  const time=i/60,b={turn:Math.cos(time*2)*8,aim:i%2,hit:i%5===0?1:0,reload:i%3===0?1:0};
  h.attention155(look,b,time,1,false,false);
  assert(look.toArray().every(n=>Number.isFinite(n)&&Math.abs(n)<=1));
  assert(look.equals(h.attention155(new T.Vector3(),b,2*i/120,1,false,false)));
 }
 assert.equal(h.attention155(look,{reload:1},2,0,false,false).y,-.9);
 assert.equal(h.attention155(look,{turn:5},1,2,true,true).length(),0);
 const root155=new T.Group(),gun155=new T.Group(),needle=new T.Vector3();
 root155.position.set(42,-1,10);root155.rotation.y=.71;root155.add(gun155);gun155.position.set(2,4,6);
 for(const key of ['darts','smg','launcher','shotgun']){
  const model=new T.Group();model.scale.setScalar(20);gun155.add(model);gun155.userData.hw={[key]:model};
  c.__FIELD152.reload154(model,key,.42,true);
  const target=[0,0,0];assert(h.grip155(root155,gun155,key,target,.42,needle));
  const expected=model.userData.insert154.node.position.clone().multiplyScalar(20).add(gun155.position);expected.z-=1.2;
  assert(expected.distanceTo(new T.Vector3(...target))<1e-6);
  c.__FIELD152.reload154(model,key,0,false);
  assert(!h.grip155(root155,gun155,key,target,.42,needle))
 }
 console.log('PASS 15.5 gaze bounds and timing, reduced motion, four local magazine targets and cancellation');
 const wx=new T.Points(new T.BufferGeometry(),new T.PointsMaterial()),pos=new T.BufferAttribute(new Float32Array([699,2,699,0,2,0]),3);wx.geometry.setAttribute('position',pos);wx.geometry.setDrawRange(0,1);
 for(let i=0;i<600;i++){h.weather75(wx,.05,i*.05,.95);assert(Math.abs(pos.getX(0))<=700&&Math.abs(pos.getZ(0))<=700&&pos.getY(0)>=0&&pos.getY(0)<=520)}
 assert.equal(pos.getY(1),2);assert.equal(pos.updateRange.count,3);
 wx.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(6),3));h.fill77(wx,[[1,2,3,box.col('#ffaa00')]]);assert.equal(wx.geometry.drawRange.count,1);h.fill77(wx,[]);assert.equal(wx.geometry.drawRange.count,0);
 box.lb.push(1);assert.equal(h.buffers77(sc).lb.length,0);
 for(let i=0;i<200;i++)assert(Number.isFinite(box.col(i).r));
 assert.equal(h.climate75(12,null,3,true,1).rain,0);assert.equal(h.climate75(12,null,3,false,0).wind,0);
 ns.S.set.batt=true;h.visual64Frame(g,.016);h.lighting72(g,.016);assert.equal(h.SHOW77.heat.value,0);assert.equal(vec[3],0);assert(v.sun.color.equals(v.show77.base));
 const bank=[];
 const land15=(force,hz)=>{
  const m={serial:1,air:true,land:force},o={P:{hp:1,motion67:m}};
  h.camera76(o,.01,0,false,true);m.air=false;
  for(let i=0;i<hz/10;i++)h.camera76(o,1/hz,0,false,true);
  const x=o.cam76.drop;
  for(let i=0;i<hz;i++)h.camera76(o,1/hz,0,false,true);
  assert.equal(o.cam76.drop,0);return x
 };
 assert(land15(1,60)>land15(.3,60));assert(Math.abs(land15(1,30)-land15(1,120))<1e-6);
 console.log('PASS 15.0 muzzle width, one spark rebound, touchdown intensity, camera reset and 30/120 Hz agreement');
 for(const hz of [30,60,120]){
  const x={P:{hp:1,motion67:{serial:2,vx:0,vz:260,spd:280,air:true}},yaw:0};
  for(let j=0;j<hz;j++)h.camera76(x,1/hz,0,false,true);
  bank.push(x.cam76.roll);assert(x.cam76.zoom>1);
  const view={P:{hp:1,motion67:{spd:240,serial:3}},yaw:0};
  h.camera76(view,1/hz,0,false,true);view.P.motion67.spd=0;
  for(let i=0;i<hz/10;i++)h.camera76(view,1/hz,0,false,true);
  assert(Math.abs(view.cam76.brake43-Math.exp(-.8))<1e-6);
  assert.equal(h.camera76(view,1/hz,1,false,true).brake43,0);
  console.log('PASS 43 third person deceleration and ADS reset',hz);
  x.P.motion67.air=false;assert(h.camera76(x,.02,0,false,true).drop>0);
  for(const flags of [[1,false,true],[0,true,true],[0,false,false]]){const st=h.camera76(x,.02,...flags);assert.equal(st.drop+st.zoom+st.roll,0)}
 }
 assert(Math.max(...bank)-Math.min(...bank)<1e-7);assert.equal(h.ease76(0),0);assert.equal(h.ease76(1),1);
 console.log('PASS 7.2–7.7 assembled presentation, battery reset, expressions, shot/flash and casing events, relic exclusion, projectile recycling, impact, 600 weather steps, buffer bounds, camera gating and 30/60/120 Hz parity')
 ns.S.set.batt=false;h.visual64Frame(g,.016);
 const pool=new T.Points(new T.BufferGeometry(),new T.PointsMaterial());
 pool.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(4200),3));pool.geometry.setAttribute('color',new T.BufferAttribute(new Float32Array(4200),3));
 const motes=new T.Points(new T.BufferGeometry(),new T.PointsMaterial());motes.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(210),3));
 const list=Array.from({length:160},(_,i)=>[i,i+1,i+2,box.col('#fecb71'),.6]);
 const bullets=Array.from({length:80},(_,i)=>({x:i,y:i+1,vx:715,vy:0,f:true,life:1,r:5}));
 const maps=[h.GF.prev,h.GF.next77];const before=process.hrtime.bigint();let peak=0;
 p.weapon='smg';
 for(let j=0;j<10000;j++){
  g.t+=1/60;v.cam.position.x=j===400?9000:j;
  if(j%7===0)w.shot(g,p);h.lighting72(g,1/60);
  h.weather75(pool,1/60,g.t,.79);h.motes75(motes,v.cam,g,g.t,1/60);
  h.fill77(wx,list);assert.equal(wx.geometry.drawRange.count,2);
  const fx=h.buffers77(sc);g.bl=j%90===89?[]:bullets;
  h.prjFrame(g,sc,fx.lb,fx.col);h.gfFrame(g,1/60);
  peak=Math.max(peak,h.GF.list.length);assert(h.GF.sh.length<=48&&h.GF.list.length<=360&&maps.includes(h.GF.prev)&&maps.includes(h.GF.next77));
  assert(h.GF.prev.size<=80&&h.GF.next77.size<=80);assert.strictEqual(fx,box)
 }
 assert(pool.geometry.attributes.position.array.every(Number.isFinite));assert(motes.geometry.attributes.position.array.every(v=>Number.isFinite(v)&&Math.abs(v)<=260));
 const elapsed=Number(process.hrtime.bigint()-before)/1e6;
 console.log('PASS 7.7 CPU simulation stress 10000 steps, 1400 weather points, 70 motes, 80 projectiles, spark peak',peak,'elapsed ms',Math.round(elapsed),'no renderer')
}
