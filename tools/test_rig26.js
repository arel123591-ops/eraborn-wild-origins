/* Run the actual assembled game script in a DOM/canvas stub. Not a visual browser test. */
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const script=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>')).replace('function v3City(g,sc)', 'window.rig26={camera76,reveal76,cant69,boss260,attachFox65,watchArc63,KOKO,v3Enemy,react240,lean240,recoil230,get HAND68(){return HAND68},get HIT240(){return HIT240},v3AnimHuman2,soldPose,heroAttach,HERO,tfBuild,hwLoad};window.fx22={fronts220,weatherFrame220,build220,get AIR170(){return AIR170},get SHOW77(){return SHOW77},v3InstallSunFog,lw60Weather};window.sky21=photoSky142;window.trees21=cityTrees;window.free21=v3FreeScene;window.plan151=streetArt151;window.city15=v3City;function v3City(g,sc)');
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
vm.runInContext(script.replace('HW.loading++;assetLoad44(`assets/${c.f}.json`,gl=>','HW.loading++;window.loadGun26(c.f,gl=>'),c,{filename:'assembled-game.js',timeout:12000});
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
if(process.argv[2]==='--rig'){
 (async()=>{
 global.THREE=T;global.window=global;global.self=global;global.document=c.document;
 require('../assets/vendor/three/loaders/GLTFLoader.js');require('./unpack182.js')(global.THREE||T);require('../assets/vendor/three/utils/SkeletonUtils.js');
 const key=process.env.RIG26||'m_hero';const j=JSON.parse(fs.readFileSync('assets/'+key+'.json'));j.materials=[{name:'hero'}];
 const gl=await new Promise((ok,no)=>new T.GLTFLoader().parse(JSON.stringify(j),'',ok,no));
 ns.start(ns.M.findIndex(m=>m.id==='eu2'));tick(2);
 const g=ns.G;g.v3=true;v.scene=new T.Scene();v.hero=ns.v3Hero();v.scene.add(v.hero);
 const R=c.rig26,H=v.hero,U=H.userData;R.HERO.src=gl.scene;R.HERO.f=key;R.heroAttach();
 assert(U.sold);let sk;H.traverse(o=>{if(o.isSkinnedMesh)sk=o});assert(sk?.material.skinning);
 const baked=sk.geometry.getAttribute('color');assert(baked&&baked.normalized&&sk.material.vertexColors);
 assert.equal(baked.count,sk.geometry.getAttribute('position').count);
 console.log('PASS 50 loaded normalized vertex occlusion on the skinned character',key,baked.count);
 console.log("bind",U.characterRole,U.sold.wrap.scale.y,U.sold.wy0, U.sold.B.lft.getWorldPosition(new T.Vector3()).y,new T.Box3().setFromObject(sk).min.y);
 assert(Math.abs(U.sold.wy0)<2);
 const m={vx:0,vz:0,hip:0,gr:.2,ph:0,yaw:0,simSerial:1},st={aim:1},dt=1/60;
 function frame(i,skin){
  let f=i%240;g.t=i*dt;v.dt=dt;const moving=f>12&&f<91;
  m.spd=m.vx=moving?240:0;m.d=m.spd*dt;st.air=+(f>=124&&f<154);st.land=f>=154?Math.exp(-(f-154)*.2):0;
  const kick=f>=184&&f<217?Math.exp(-(f-184)%10*.45):0;
  R.v3AnimHuman2(H,m,dt,g.t,0,kick,1,st);
  if(skin){H.updateMatrixWorld(true);R.soldPose(H);H.updateMatrixWorld(true);sk.skeleton.update()}
 }
 if(process.env.FOX65){
  const e={type:'koko',r:28,hp:700,max:700,flash:0};
  R.KOKO.loading=true;
  const o=R.v3Enemy(e),fox=o.userData.hum;
  assert(!fox.userData.sold);assert(!R.attachFox65(fox,e));
  const doc=JSON.parse(fs.readFileSync('assets/m_koko.json'));doc.materials=[{}];
  R.KOKO.src=(await new Promise((ok,no)=>new T.GLTFLoader().parse(JSON.stringify(doc),'',ok,no))).scene;
  R.KOKO.loading=false;ns.S.set.photo=true;
  assert(R.attachFox65(fox,e));assert(!R.attachFox65(fox,e));
  const rig=fox.userData.sold;assert(rig.fox65&&!rig.keepArms);
  const initial=rig.armL.fa.quaternion.clone();
  for(let i=0;i<90;i++){
   R.v3AnimHuman2(fox,m,dt,i*dt,0,0,1.3,{aim:1});
   R.boss260({tf:{phase:i<45?1:2,warnT:i<45?.6:0}},e,o,i*dt);
   R.soldPose(fox);o.updateMatrixWorld(true);
   fox.traverse(n=>assert(n.matrixWorld.elements.every(Number.isFinite)));
   assert(!rig.ikErr&&!rig.local63)
  }
  assert(initial.angleTo(rig.armL.fa.quaternion)>.01);
  for(let i=0;i<=100;i++){
   const f=i/100;assert.equal(R.watchArc63(f,true),f);
   assert(R.watchArc63(f,false)>=R.watchArc63(f-.01,false))
  }
  console.log('PASS 65 late Koko attach once, 90 finite poses across warning and phase, isolated arms, 101 watch samples');
  return
 }
 const times=[];
 for(let n=0;n<7;n++){
  let begin=performance.now();for(let i=0;i<480;i++)frame(i,true);
  times.push((performance.now()-begin)/480)
 }
 assert(!U.sold.ikErr);assert(sk.skeleton.boneMatrices.every(Number.isFinite));
 console.log('rig',sk.skeleton.bones.length,'bones',times,'median ms/frame',times.sort((a,b)=>a-b)[3]);
 if(process.argv[3]){
  const w=JSON.parse(fs.readFileSync('assets/m_wsmg.json'));w.materials=[{}];
  const gun=await new Promise((ok,no)=>new T.GLTFLoader().parse(JSON.stringify(w),'',ok,no));
  c.loadGun26=(key,ready)=>{if(key==='m_wsmg')ready(gun)};
  ns.S.set.photo=true;ns.HW.ask=false;R.hwLoad();assert(ns.HW.m.smg);g.P.weapon='smg';frame(0,true);
 }
 const d=c.__DIRECT26;assert.equal(g.tf.site,'colosseum');
 for(const rate of [30,60,120]){
  const x={run:1,turn:0,air67:0,climb67:0,land67:0},v={vx:240,vz:0};
  let q;for(let i=0;i<rate;i++)q=d.weight260(x,v,1/rate,0,1,0,false,false);
  assert(q.pitch<-.08);v.vx=0;
  for(let i=0;i<Math.round(.1*rate);i++)d.weight260(x,v,1/rate,0,1,0,false,false);
  assert(q.pitch<-.1&&q.sink>.06);
  for(let i=0;i<rate;i++)d.weight260(x,v,1/rate,0,1,0,false,false);
  assert(Math.abs(q.pitch)<.003);x.land67=1;d.weight260(x,v,1/rate,0,1,1,false,false);
  assert(q.sink>.03&&q.shoulder>.9);
  d.weight260(x,v,1/rate,0,1,1,false,true);assert(!q.sink&&!q.shoulder)
  const brake=(sign)=>{
   const b={run:1,land67:0,air67:0,climb67:0,turn:0},v={vx:240*sign,vz:0};
   const advance=()=>d.weight260(b,v,1/rate,0,1,0,false,false);
   advance();v.vx=0;
   for(let i=0;i<rate/10;i++)advance();
   assert(b.mass260.brake43>.3);const pitch=b.mass260.pitch;
   v.vx=240;b.turn=6;
   for(let i=0;i<rate/2;i++)advance();
   assert(b.mass260.bank43>.7);
   const q=d.weight260(b,v,1/rate,0,1,0,false,true);
   assert(!q.bank43&&!q.brake43&&!q.rebound43);
   return pitch
  };
  assert(Math.abs(brake(-1)+brake(1))<1e-7);
  console.log('PASS 43 signed stop, turn weight and reduced reset at',rate);
 }
 assert.equal(d.interval260(3000,true,true,true),1);assert.equal(d.interval260(3000,false,true,false),5);
 assert.equal(d.interval260(1000,false,false,false),2);
 assert.equal(d.interval260(700,false,true,false),2);
 console.log('PASS 26 mass, inertia, landing, recoil, comfort, 30/60/120 simulation and animation LOD');
 {
  const state={};
  const samples=[880,910,941,965,926,893].map(x=>d.cadence300(state,x,false,false,false));
  assert.deepEqual(samples,[1,1,1,2,2,1]);
  assert.equal(d.cadence300(state,3000,true,true,true),1);
  const C=c.__SHOW77,rig={mats:[]};
  for(const hz of [30,60,120]){
   C.drive73(rig,{},0,0,0);
   for(let i=1;i<=hz/2;i++)C.drive73(rig,{},i/hz,0,1);
   assert(rig.watch300>.99);
   for(let i=1;i<=hz/2;i++)C.drive73(rig,{},.5+i/hz,0,0);
   assert(rig.watch300<.005)
  }
  console.log('PASS 30 hysteresis, protected pose and watch gaze at 30/60/120 Hz')
 }
 const map=new Map(),take=(k,f)=>{if(!map.has(k))map.set(k,f());return map.get(k)};
 const s=g.tf.s,{ax,y0}=s;
 const bytes=arr=>Buffer.from(arr.buffer,arr.byteOffset,arr.byteLength).toString('base64');
 const data=mesh=>{
  const q=mesh.geometry;
  const attributes={};for(const [key,val] of Object.entries(q.attributes))if(['uv','position','normal','skinIndex','skinWeight','part26','anchor26','tone26','color'].includes(key)){
   if(val.isInterleavedBufferAttribute&&key==='color'){
    const rgb=new Float32Array(val.count*3);
    for(let i=0;i<val.count;i++)for(let k=0;k<3;k++)rgb[3*i+k]=val.data.array[i*val.data.stride+val.offset+k]/255;
    attributes[key]=[3,bytes(rgb)]
   }else attributes[key]=[val.itemSize,bytes(new Float32Array(val.array))]
  }
  return {attributes,indices:bytes(q.index?new Uint32Array(q.index.array):Uint32Array.from({length:q.attributes.position.count},(_,i)=>i))}
 };
 ns.S.set.batt=false;ns.S.set.shake=true;
 {
  const {react240,lean240,recoil230,HAND68,HIT240}=c.rig26;
  const responses=Object.keys(HAND68).map(key=>recoil230({shot:1,key},1.05));
  assert.equal(new Set(responses).size,9);
  const e={},old=v.dyn;v.dyn=new Map([[e,{userData:{hum:H}}]]);
  const y=U.sold.B.head.getWorldPosition(new T.Vector3()).y;
  for(const [zone,offset] of [['head',0],['chest',11],['abdomen',22],['legs',36]]){
   react240(g,e,0,1,2,!offset,y-offset*(U.s||1));assert.equal(HIT240.get(e)?.zone,zone);
   const target=zone==='head'?U.head:zone==='chest'?U.arms[1][0]:zone==='legs'?U.legs[1][1]:U.torso;
   const before=target.quaternion.clone();g.t+=.09;lean240(g,e,0,H);
   assert(before.angleTo(target.quaternion)>.001);
   g.t+=.4;lean240(g,e,0,H);assert(!HIT240.has(e))
  }
  v.dyn=old;
  for(const sign of [-1,1]){
   R.v3AnimHuman2(H,{spd:300,vx:0,vz:sign*300,ph:0,gr:0,hip:0,simSerial:10+sign},.05,0,0,0,1,{dash:1});
   assert(U.torso.rotation.x*sign>.04)
  }
  frame(0,true);
  console.log('PASS 28 four impact zones, recovery, nine distinct kick profiles and both dodge directions')
 }
 d.ruinFrame260(g,take,0,false);
 const mm=map.get(s),un=mm.material.uniforms;
 const normal46=mm.geometry.getAttribute('normal');
 for(let j=0;j<normal46.count;j++)assert(Math.abs(new T.Vector3().fromBufferAttribute(normal46,j).length()-1)<1e-5);
 assert(mm.material.vertexShader.includes('arrival46')&&mm.material.fragmentShader.includes('fracture46'));
 console.log('PASS 46 gate unit normals and wave shader on the active mesh',normal46.count);
 for(const hz of [30,60,120]){
  const b={air67:0,climb67:0,land67:0,run:0,turn:0},v={vx:120,vz:0,ph:.13};
  const step=()=>d.weight260(b,v,1/hz,0,1,0,false,false).transfer55;
  for(let j=0;j<hz;j++)step();assert(step()>.99);v.ph=.63;
  for(let j=0;j<hz;j++)step();assert(step()<-.99);
  assert.equal(d.weight260(b,v,1/hz,0,1,0,false,true).transfer55,0)
 }console.log("PASS 55 opposite support, reduced motion at 30/60/120 Hz");
 const max=mm.geometry.index.count;
 const parts60=mm.geometry.attributes.part26;
 let stones60=0,ribs60=0;
 for(let j=0;j<parts60.count;j++){if(parts60.getX(j)===-1)stones60++;if(parts60.getX(j)===7)ribs60++}
 assert.equal(stones60,25*24);assert.equal(ribs60,25*24);
 assert(mm.userData.primary<mm.userData.resting);
 console.log("PASS 60 arch and future ribs, primary/resting/full indices",mm.userData.primary,mm.userData.resting,max)
 assert(max>mm.userData.primary&&max<12000);
 assert.equal(mm.geometry.drawRange.count,mm.userData.resting);
 assert.equal(max-mm.userData.resting,96*8*3);
 const savedWave=g.tf.wave;g.tf.wave={x:ax,y:y0,t:.4};
 d.ruinFrame260(g,take,.4,false);assert.equal(mm.geometry.drawRange.count,max);
 ns.S.set.batt=true;d.ruinFrame260(g,take,.41,false);assert.equal(mm.geometry.drawRange.count,mm.userData.primary);
 assert.equal(un.wave26.value.w,0);assert.equal(un.wave26.value.z,1e6);
 ns.S.set.batt=false;g.tf.wave=savedWave;
 console.log('PASS 29 triangles resting/pulse/battery',mm.userData.resting/3,max/3,mm.userData.primary/3);
 d.ruinFrame260(g,take,0,true);assert.equal(mm.geometry.drawRange.count,mm.userData.primary);
 const out={sky:data(new T.Mesh(new T.SphereGeometry(3200,48,32))),origin:[ax,y0],frames:[],gate:data(mm),hero:data(sk),vertex:mm.material.vertexShader,fragment:mm.material.fragmentShader,static:[],hand:[]};
 console.log('PASS 26 timeline geometry',max/3,mm.userData.primary/3,'triangles full/low');
 const root=R.tfBuild(g),K=root.userData.K;root.updateMatrixWorld(true);
 const objects76=[];
 const item76=K.items.find(it=>it.o.isInstancedMesh&&it.o.count>8);
 const original76=item76.o.instanceMatrix.array.slice();
 const testWave76={x:original76[12],y:original76[14]};
 assert(R.reveal76(item76,testWave76,12,item76.e,true));
 assert(new Set(item76.last76).size>1);
 const revision76=item76.o.instanceMatrix.version;
 R.reveal76(item76,testWave76,12,item76.e,true);
 assert.equal(item76.o.instanceMatrix.version,revision76);
 R.reveal76(item76,testWave76,12,item76.e,false);
 assert.deepEqual(item76.o.instanceMatrix.array,original76);
 R.reveal76(item76,testWave76,12,1-item76.e,true);
 R.reveal76(item76,null,0,1-item76.e,true);
 assert.deepEqual(item76.o.instanceMatrix.array,original76);
 console.log('PASS 76 split reveal, unchanged frame skips upload, low mode and reverse restored matrices');
 for(const [group,era] of [[K.com,-1],[K.anc,0],[K.fut,1]])for(const o of group.children){
  if(!o.isMesh||o.material.transparent||o===K.kring||o===K.wave||o===K.wall)continue;
  for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
   const matrix=new T.Matrix4();if(o.isInstancedMesh)o.getMatrixAt(i,matrix);
   matrix.premultiply(o.matrixWorld);
   const e=matrix.elements;e[12]-=ax;e[14]-=y0;
   if(Math.abs(e[12])>820||Math.abs(e[14])>900)continue;
   const id76=era!==-1&&o.isInstancedMesh?objects76.push([o,i])-1:-1;
   out.static.push({id76,...data(o),color:o.material.color.toArray(),matrix:matrix.toArray(),era,tex:o.scale.y>=100&&o.material.isMeshStandardMaterial?1:0})
  }
 }
 const hands=[];const gun=U.sold.gun;
 if(gun)gun.traverseVisible(o=>{if(o.isMesh){hands.push(o);out.hand.push({...data(o),scan:o===gun.userData.hw?.smg,color:o.material.color.toArray()})}});
 const offset=new T.Matrix4().makeTranslation(-ax,0,-y0);
 Object.assign(g.P,{x:ax-170,y:y0-205,z:0});const hp=g.P.hp;
 const steps=process.env.STEPS270==='1';
 if(steps){
  const geometry=new T.BoxGeometry(1,1,1);
  for(let j=0;j<7;j++){
   const x=(j-3)*34,top=6*Math.min(j+1,7-j);
   g.L.decks.push({x:ax+x,y:y0-205,hw:17,hd:59,c:1,s:0,br:62,top,bot:0});
   const matrix=new T.Matrix4().makeScale(34,top,118).setPosition(x,top/2,-205);
   out.static.push({...data({geometry}),matrix:matrix.toArray(),color:[.61,.54,.46],era:-1,tex:1})
  }
 }
 let first=null,last=null;
 for(let i=0;i<240;i++){
  g.t=i*dt;
  let speed=i<12?0:i<26?(i-12)*13:i<101?182:i<128?182*(128-i)/27:0;
  let facing43=0;
  if(process.env.REVIEW43){
   // Stop, take a few steps backwards and accelerate into a turn.
   const r=Math.max(0,Math.min(1,(i-168)/46));
   facing43=.94*r*r*(3-2*r);
   if(i>=132)speed=i<168?-103*Math.sin(Math.PI*(i-132)/36):190*Math.min(1,(i-168)/18,(240-i)/15);
   g.P.y+=Math.sin(facing43)*speed*dt
  }
  g.P.x+=Math.cos(facing43)*speed*dt;
  if(i===43){assert(d.tfActivate(g,false));first=g.P.x}
  d.tfTick(g,dt);if(i===115)last=g.P.x;
  d.ruinFrame260(g,take,g.t,false);
  if(steps)g.P.z=ns.deckFloor(g.L,g.P.x,g.P.y,g.P.z,0);
  H.position.set(g.P.x,g.P.z,g.P.y);H.rotation.y=steps?.12:.48;H.userData.mo=m;m.vx=m.spd=speed;m.d=speed*dt;
  if(process.env.REVIEW43){
   const gait=g.P.motion67||(g.P.motion67={});
   H.rotation.y=-facing43;
   m.vx=speed*Math.cos(facing43);m.vz=speed*Math.sin(facing43);m.spd=gait.spd=Math.abs(speed);
   gait.dir=speed<0?-1:1;gait.land=0;gait.air=false;
   gait.ph=m.simPhase=((m.simPhase||0)+speed*dt/86+1)%1
  }
  st.air=0;st.land=0;
  let reviewKick=0;
  if(process.env.REVIEW42){
   const h=g.P.handling68=st.handling42={key:'smg',era:g.tf.era,shot:i<132?-1:Math.min(158,132+13*Math.floor((i-132)/13))*dt,loading:i>=168&&i<234};
   h.kick=reviewKick=h.shot<0?0:.46*Math.exp(-16*(g.t-h.shot));
   st.progress41=h.progress=h.loading?(i-168)/66:0;
   st.reload=h.loading;st.reloadPose=h.reloadPose=Math.sin(Math.PI*h.progress)
  }
  R.v3AnimHuman2(H,m,dt,g.t,facing43,reviewKick,1,st);H.updateMatrixWorld(true);
  R.soldPose(H);H.updateMatrixWorld(true);sk.skeleton.update();
  const bones=[];
  for(let j=0;j<sk.skeleton.bones.length;j++){
   const b=new T.Matrix4().fromArray(sk.skeleton.boneMatrices,j*16);
   b.multiply(sk.bindMatrix).premultiply(sk.bindMatrixInverse).premultiply(sk.matrixWorld).premultiply(offset);
   bones.push(...b.elements)
  }
  assert(bones.every(Number.isFinite));
  let state76;
  if(process.env.REVIEW80){
   for(const it of K.items)R.reveal76(it,g.tf.wave,un.wave26.value.z,g.tf.era,true);
   if(g.tf.wave)state76=objects76.map(([o,j])=>[o.instanceMatrix.array[j*16+5],o.instanceMatrix.array[j*16+13]])
  }
  const zoom125=process.env.LENS125?R.camera76(g,dt,0,false,true).zoom:0;
  out.frames.push({zoom125,state76,x:g.P.x-ax,z:g.P.y-y0,bones,clock:un.clock26.value.toArray(),wave:un.wave26.value.toArray(),era:g.tf.era,hands:hands.map(o=>new T.Matrix4().multiplyMatrices(offset,o.matrixWorld).toArray())});
 }
 assert.equal(g.tf.era,1);assert(last-first>140);assert.equal(g.P.hp,hp);assert.equal(map.size,1);
 assert.equal(un.clock26.value.z,1);assert(!U.sold.ikErr);assert.equal(g.tf.successful,1);
 console.log('PASS 26 live watch swap in motion, movement',last-first,'units, no HP delta, static batches',out.static.length,'weapon meshes',hands.length);
 if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify(out));
 assert(d.tfActivate(g,false));for(let i=0;i<116;i++){g.t+=dt;d.tfTick(g,dt);d.ruinFrame260(g,take,g.t,false)}
 assert.equal(g.tf.era,0);assert.equal(g.tf.successful,2);assert.equal(un.clock26.value.z,0);
 for(const phase of [2,3]){g.tf.phase=phase;d.ruinFrame260(g,take,10*phase,false);d.ruinFrame260(g,take,10*phase+1,false);assert.equal(un.boss26.value.toArray()[phase-2],1)}
 const org={x:30,y:40,hp:100,max:100,intro:0};
 for(const type of Object.keys(d.SHOTS260)){
  const e={...org,type},o=new T.Group();
  if(type==='koko')o.userData.hum=H;
  d.boss260(g,e,o,0);e.hp=22;d.boss260(g,e,o,.5);d.boss260(g,e,o,.7);
  assert(o.rotation.toArray().slice(0,3).every(Number.isFinite));assert.equal(e.x,org.x);assert.equal(o.userData.stage260,3)
 }
 d.hud260(g,true);g.t+=6;d.hud260(g,true);assert(get('hud').classList.contains('quiet260'));
 g.P.hp-=1;d.hud260(g,true);assert(!get('hud').classList.contains('quiet260'));
 assert(get('bearing260').textContent.endsWith('°'));
 // With both feet at rest, raise only the ground under one ankle.
 const oldL=g.L,oldP=g.P,previous=g.physics65;
 g.L={decks:[]};g.P={...oldP,x:0,y:0,z:0,dash:0,hook:null,climb:null,motion67:{serial:1,air:false},lastShotT:-10,fireHeld59:false};
 H.position.set(0,0,0);H.rotation.y=0;g.tf.raise=0;
 const rest=()=>{g.t+=dt;H.updateMatrixWorld(true);R.soldPose(H);H.updateMatrixWorld(true);assert(!U.sold.ikErr)};
 rest();
 const ankle=b=>b.getWorldPosition(new T.Vector3()),B=U.sold.B;
 const left=ankle(B.lft),right=ankle(B.rft);
 {
  const strength=c.__VIS48.value;c.__VIS48.value=1;
  const visible=H.visible;H.visible=true;
  c.footShade48(g,v);const shadow=v.scene.userData.feet48;
  assert(shadow?.visible);assert.equal(shadow.geometry.index.count,60);
  const coords=shadow.geometry.attributes.position.array;
  assert(coords.every(Number.isFinite));assert(Math.abs(coords[0]-left.x-2)<.01);
  g.P.motion67.air=true;c.footShade48(g,v);assert(!shadow.visible);
  g.P.motion67.air=false;ns.S.set.batt=true;c.footShade48(g,v);assert(!shadow.visible);
  ns.S.set.batt=false;c.footShade48(g,v);assert.equal(shadow,v.scene.userData.feet48);
  assert.strictEqual(coords,shadow.geometry.attributes.position.array);
  c.__VIS48.value=strength;H.visible=visible;
  console.log('PASS 48 real skinned ankle contact positions, 20 triangles, air and battery suppression, buffer reuse')
 }
 assert(Math.abs(left.z-right.z)>4);
 const block={x:left.x,y:left.z,hw:30,hd:3,top:9,c:1,s:0,bot:0,br:32};
 g.L.decks=[block];rest();
 const diff=ankle(B.lft).y-left.y,other=ankle(B.rft).y-right.y;
 console.log('ankle deltas',diff,other);assert(Math.abs(diff-9)<.1&&Math.abs(other)<.1);
 const f=U.sold.feet270;
 g.L.decks=[];rest();assert.equal(f.legs[0].target,0);assert(Math.abs(ankle(B.lft).y-left.y)<.1);console.log("PASS 43 step to flat contact reset");
 g.L.decks=[{...block,c:0,s:-1,hw:32,hd:20,br:40,t0:0,t1:10}];
 g.P.motion67.serial++;rest();assert(Math.abs(f.legs[0].angle-Math.atan(.25))<.001);
 ns.S.set.batt=true;g.P.motion67.serial++;rest();assert.equal(f.legs[0].angle,0);ns.S.set.batt=false;
 g.P.motion67.air=true;rest();assert(!f.valid);
  /* 153.0: `left` is the planted pose, sole exactly on the ground; airborne is the plain pose, .23 lower */assert(Math.abs(ankle(B.lft).y-left.y)<.35);
 g.P.motion67.air=false;g.L.decks=[{...block,top:90}];rest();assert(!f.active);
 g.P.crouchOn=true;g.physics65={props:[{...block,hp65:5}]};
 const posture={},run={spd:250},carry=c.__FOOT270.carry270;
 v.ads=0;g.P.reloadT=0;g.P.peekT=0;
 for(let i=0;i<50;i++)carry(g,posture,{spd:0},dt);
 assert(posture.cover270>.99);g.P.crouchOn=false;
 for(let i=0;i<50;i++)carry(g,posture,run,dt);
 assert(posture.sp>.99&&posture.cover270<.01);
 g.P.fireHeld59=true;carry(g,posture,run,dt);assert(posture.sp>.3&&posture.sp<.9);
 for(let i=0;i<14;i++)carry(g,posture,run,dt);
 assert(posture.sp<.01);
 assert.equal(g.P.z,0);assert.equal(H.position.y,0);
 g.L=oldL;g.P=oldP;g.physics65=previous;
 console.log('PASS 27',key,'step, incline, air, reduced sampling, tall wall rejection, sprint to aim, cover exit');
 let disposed=0;for(const o of [mm.geometry,mm.material])o.addEventListener('dispose',()=>disposed++);
 v.scene.add(mm);c.free21(v.scene);assert.equal(disposed,2);
 console.log('PASS 26 return, two collapse thresholds, five boss profiles, contextual HUD, resource disposal');
 const regions=new Set();
 for(const [idx,mission] of ns.M.entries()){
  if(!mission.tf||mission.tf==='colosseum'||regions.has(mission.tf))continue;
  ns.start(idx);tick(2);const r=ns.G;if(!r.tf?.revolution?.relay)continue;
  r.v3=true;map.clear();d.ruinFrame260(r,take,0,false);
  assert.equal(map.size,2);assert(d.tfActivate(r,false));const saved=r.P.hp;
  for(let j=0;j<54;j++){r.t+=dt;d.tfTick(r,dt);d.ruinFrame260(r,take,r.t,false)}
  const wave=map.get(r.tf.revolution);
  assert.equal(r.tf.era,1);assert.equal(r.P.hp,saved);assert(wave.visible&&wave.scale.x>2);
  d.ruinFrame260(r,take,r.t,true);assert(!wave.visible);
  regions.add(mission.tf)
 }
 assert.equal(regions.size,7);console.log('PASS 26 regional wave, single batch reuse and reduced mode',Array.from(regions).join(' '));
 })().catch(e=>{console.error(e);process.exitCode=1});
}else{
}
