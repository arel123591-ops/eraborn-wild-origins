/* Run the actual assembled game script in a DOM/canvas stub. Not a visual browser test. */
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const script=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>')).replace('function v3City(g,sc)', 'window.view103={updBullets,phys65Blast,streetView103,streetTick103};window.cap88=capture88;window.fx22={atmosphere170,fronts220,weatherFrame220,build220,get AIR170(){return AIR170},get SHOW77(){return SHOW77},v3InstallSunFog,lw60Weather};window.ridge110=ridge71;window.sky21=photoSky142;window.trees21=cityTrees;window.free21=v3FreeScene;window.plan151=streetArt151;window.city15=v3City;function v3City(g,sc)');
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
function inspect88(sc,street){
 const m=sc.userData.mirror88,cam=new T.PerspectiveCamera(2*Math.atan(1/1.67)*180/Math.PI,16/9,1,5000);
 cam.position.set(1086,56,1932);cam.lookAt(1265,106,1390);
 if(street){cam.position.fromArray(street.eye);cam.lookAt(...street.focus)}
 let target=null,count=0;
 const r={shadowMap:{autoUpdate:true,needsUpdate:true},getRenderTarget:()=>target,setRenderTarget:t=>target=t,clear(){},render(scene,eye){
  assert(!m.road.visible&&target.width===320&&eye.position.y<0);count++
 }};
 const run=(t,on)=>c.cap88(T,r,sc,cam,t,on,false);
 run(0,false);assert(!m.rt);run(1,true);run(20,true);assert.equal(count,1);
 run(100,true);assert.equal(count,2);assert(m.road.visible&&r.shadowMap.autoUpdate&&r.shadowMap.needsUpdate&&!target);
 const [x,y,z]=street?.focus||[1110,0,1550],a=new T.Vector3(x,1,z).project(m.cam),b=new T.Vector3(x,-1,z).project(m.cam);
 assert(a.z>=-1&&b.z< -1);assert(m.vp.value.elements.every(Number.isFinite));
 run(110,false);assert.equal(m.mix.value,0);
 console.log('PASS 88 mirror clipping, throttle, renderer restoration and fallback');
 return {eye:m.cam.position.toArray(),view:m.cam.matrixWorldInverse.toArray(),projection:m.cam.projectionMatrix.toArray(),vp:m.vp.value.toArray()}
}
if(process.argv[2]==='--city'){
 const id=process.env.CITY98||'eu9';ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,U=g.L.urb;ns.S.set.batt=false;
 const sc=new T.Scene();
 if(process.env.DEMO108)process.env.GLASS104='1';
 if(process.env.GLASS104){
  g.v3=true;g.t=1;
  if(process.env.DEMO108){g.P.x=U.gallery100.west;g.P.y=330}
  const pane=U.gallery100.panes[0];
  c.view103.phys65Blast(g,pane.x,pane.y+44,process.env.DEMO108?145:100,process.env.DEMO108?11:5);
  c.__ACTION250.record240(g,3,pane.x,4,pane.y+44,0,0,100);
  g.t+=Number(process.env.DEMO108)||.32;
 }
 c.city15(g,sc);
 if(process.env.BREAK107){
  v.scene=sc;v.g=g;g.v3=true;g.en=[];
  const d=U.gallery100.parts.find(q=>q.panel107);
  g.bl=[{x:d.x,y:246,h:44,vx:0,vy:-850,r:3,dmg:2,f:true,life:1}];
  c.view103.updBullets(.05);assert(d.off107)
 }
 if(process.env.GLASS104)c.__ACTION250.frame250(g,sc,false);
 if(process.env.DEMO108&&sc.userData.scars119?.visible){
  const m=sc.userData.scars119;
  for(let i=0;i<m.count;i++){
   const mat=m.material.clone();mat.color.fromArray(m.instanceColor.array,3*i);
   const o=new T.Mesh(m.geometry,mat);m.getMatrixAt(i,o.matrix);o.matrixAutoUpdate=false;o.name=m.name;sc.add(o)
  }
 }
 if(process.env.TRAFFIC103){
  const s=g.street103;
  g.P.x=s.x-460;g.P.y=g.L.h-36;g.en=[];g.walk90=null;
  for(let i=0;i<70;i++){g.t=8-g.m.seed%3+i*.05;c.view103.streetTick103(g,.05)}
  c.fx22.AIR170.street.value.x=.82;
  c.view103.streetView103(g,sc);
  // Static Mesa exporter accepts individual mesh matrices only.
  for(const m of sc.userData.street103.meshes){
   if(!m.isInstancedMesh||!m.visible)continue;
   for(let i=0;i<m.count;i++){
    const mat=m.material.clone();mat.color.fromArray(m.instanceColor.array,3*i);
    const o=new T.Mesh(m.geometry,mat);m.getMatrixAt(i,o.matrix);o.matrixAutoUpdate=false;o.name=m.name;sc.add(o)
   }
  }
 }
 sc.updateMatrixWorld(true);
 const alpine110=process.env.RIDGE110==='1';
 const skyMat=new T.MeshBasicMaterial({map:new T.TextureLoader().load(alpine110?'assets/sky_alpine.jpg':'assets/sky_storm.jpg'),fog:false});
 c.sky21(skyMat,new T.Vector3(-.55,.72,-.42));
 const sky53={uniforms:{},vertexShader:T.ShaderLib.basic.vertexShader,fragmentShader:T.ShaderLib.basic.fragmentShader};
 skyMat.onBeforeCompile(sky53);assert.equal(sky53.uniforms.weather53,c.fx22.AIR170.front220);
 assert(sky53.fragmentShader.includes('storm53'));console.log('PASS 53 panorama shares weather and lightning state');
 const skyMesh=new T.Mesh(new T.SphereGeometry(3900,48,28),skyMat);
 skyMesh.scale.x=-1;skyMesh.name='Dusk sky';skyMesh.updateMatrixWorld(true);
 sc.add(skyMesh);
 const storm=process.argv[4]==='storm';
 if(process.env.WAVE113)c.fx22.v3InstallSunFog(T);
 if(storm){
  const f=c.fx22;f.v3InstallSunFog(T);f.SHOW77.wind.value=.7;
  // Controlled storm and azimuth for the fixed street camera.
  g.t=1033.46;g.living60.weather={fog:1.23,cloud:1};
  f.weatherFrame220(g,{scene:sc},{base:0},1,false,false,true,false)
 }
 const out={cases:[],encodings:T.ShaderChunk.encodings_pars_fragment,tone:T.ShaderChunk.tonemapping_pars_fragment};
 if(storm){
  const s=sc.userData.weather220,un=s.mesh.material.uniforms;
  out.effects={front:un.front220.value.toArray(),clock:un.clock220.value.toArray(),fog:Object.values(c.fx22.AIR170.front220.value)};
  if(id==='m1'){
   assert(s.rain>.8);
   out.surface106=Object.values(c.fx22.AIR170.surface106.value);
  }else assert(s.bolt>.98&&s.rain>.98);
  if(process.argv[5]==='clip'){
   out.frames=[];
   const f=c.fx22;
   for(let i=0;i<96;i++){
    g.t=1031.96+i/24;f.SHOW77.wind.value=.64+.06*Math.sin((g.t-1031.96)*1.05);
    f.weatherFrame220(g,{scene:sc},{base:0},1,false,false,true,false);
    out.frames.push({front:un.front220.value.toArray(),clock:un.clock220.value.toArray(),fog:Object.values(f.AIR170.front220.value)})
   }
  }
 }
 if(process.argv[4]==='combat'){
  // Bake the real event geometry once. The shader rejects future and expired events.
  const a=c.__ACTION250,m=a.build250();g.v3=true;
  ns.S.set.visual64=true;ns.S.set.shake=true;
  for(const [t,k,x,y,z,r] of [
   [0,0,1344,64,1530,1],[.22,0,1344,72,1560,1],[.43,2,1292,49,1665,1],
   [.6,2,1292,63,1665,1],[.83,2,1292,54,1665,1],[1.1,3,1160,4,1510,102],
   [2.06,0,1344,60,1580,1],[2.24,2,1292,54,1665,1],[2.48,2,1292,59,1665,1],
   [2.68,3,1190,4,1630,78],[3.64,0,1344,90,1590,1]
  ]){g.t=t;a.record240(g,k,x,y,z,1,0,r)}
  const s=a.events(g);a.batch250(s,m,false);m.visible=true;sc.add(m);
  out.action=true;out.frames=[];
  for(let i=0;i<96;i++){
   const t=i/24,L={x:0,y:0,z:0,w:0};
   for(const e of s.items)a.illuminate250(L,e,t-e.t);
   out.frames.push({t,light:[L.x,L.y,L.z,L.w],front:[0,0,0,0],fog:[0,0,0,0],clock:[0,0,0,0]})
  }
  out.effects=out.frames[31]
 }
 const expand=s=>s.replace(/#include <(\w+)>/g,(_,k)=>expand(T.ShaderChunk[k]));
 const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
 const road=sc.children.find(o=>o.material?.blockMap210);
 if(g.m.city98){
  const x=U.M0+U.BW+U.ST/2-U.ST*.32,z=g.L.h-166;
  const s=g.street103;
  if(process.env.WAVE113){
   const state={scene:sc,sun:new T.DirectionalLight(),sunDir:new T.Vector3(-.55,.72,-.42),r:{toneMappingExposure:1}};
   g.tf={era:0};g.P.x=x;g.P.y=z-95;
   const frame=()=>c.fx22.atmosphere170(g,state,{},.9/96,1,false,false);
   frame();g.tf.era=1;
   out.frames=Array.from({length:96},()=>{frame();return {wave113:Object.values(c.fx22.AIR170.wave113.value)}});
   out.wave113=out.frames[Number(process.env.WAVE113)].wave113
  }
  if(process.env.TRAFFIC103)out.beams103=[s.cars[0].x,s.cars[1].x,g.L.h,1];
  if(process.env.GLASS104){
   out.action=true;out.effects={t:g.t,light:[680,25,265,2.5],front:[0,0,0,0],fog:[0,0,0,0],clock:[0,0,0,0]}
  }
  if(process.env.DEMO108)out.frames=Array.from({length:96},(_,i)=>({...out.effects,t:1+i/60,light:[680,25,265,20*Math.max(0,1-i/23)**2]}));
  out.street98=process.env.GLASS104?{id,eye:['m2','m7','m9'].includes(id)?[897,95,249]:[810,84,493],focus:[680,127,221]}:process.env.TRAFFIC103?{id,eye:[s.x+116,116,g.L.h+218],focus:[s.x,66,g.L.h-133]}:process.env.GALLERY100==='plaza'?{id,eye:[x+90,96,590],focus:[680,125,165]}:process.env.GALLERY100?{id,eye:[118,95,280],focus:[780,136,101]}:{id,eye:[x,65,z],focus:[x+162,125,z-490]};
 }
 if(sc.userData.light102){
  const field=sc.userData.light102;
  out.district=bytes(field.map.value.image.data);out.scale102=field.scale.value.toArray()
 }
 if(process.env.ART106){
  const p=c.plan151(U,g.m.seed,12)[Number(process.env.ART106)-1];
  assert(p);
  out.street98={id,eye:[p.x+131*p.nx-39*p.nz,65,p.z+131*p.nz+39*p.nx],focus:[p.x,74,p.z]}
 }
 if(alpine110){
  const ridge=c.ridge110(T,{w:3200,h:3400},'alpine',5202,false);
  sc.add(ridge);out.ridge110=true;
  out.street98={id:'Alpine',eye:[1600,420,1350],focus:[2100,652,-800]}
 }else out.mirror=inspect88(sc,out.street98);
 const map=road.material.blockMap210.image;
 out.panes=bytes(road.material.paneMap210.image.data);
 out.grid=[U.BW,U.BH,U.ST,U.M0];out.size=[U.nc,U.nr];out.blocks=bytes(map.data);
 for(const obj of sc.children){
  const ring45=obj.material?.map?.name==="assets/u_skyline.webp"&&obj.material.alphaMap;
  if(!obj.isMesh||obj.isInstancedMesh||(obj.material.isShaderMaterial&&obj.name!=='Weather 22'&&obj.name!=='Impact 25'&&!obj.name.startsWith('Street lights'))||(obj.material.side===T.BackSide&&!ring45))continue;
  const m=obj.material,geo=obj.geometry;
  if(!geo.index||!geo.attributes.position||(m.alphaMap&&!ring45))continue;
  if(alpine110&&obj!==skyMesh&&obj.name!=='Horizon71')continue;
  const basic=m.isMeshBasicMaterial;
  if(!basic&&!m.isMeshStandardMaterial&&!m.isShaderMaterial&&!m.isMeshLambertMaterial)continue;
  const lib=T.ShaderLib[basic?'basic':m.isMeshLambertMaterial?'lambert':'standard'];
  const sh={vertexShader:lib.vertexShader,fragmentShader:lib.fragmentShader,uniforms:{}};
  if(m.isShaderMaterial){sh.vertexShader=m.vertexShader;sh.fragmentShader=m.fragmentShader}
  else m.onBeforeCompile(sh);
  // The simulated DOM cannot rasterize the 4x256 canvas mask. Use its
  // original linear stops at 0.42 and 0.62 in image coordinates.
  if(ring45)sh.fragmentShader=sh.fragmentShader.replace('#include <alphamap_fragment>','diffuseColor.a*=clamp((.58-vUv.y)*5.,0.,1.);');
  const defines=[],attributes={};
  if(m.map)defines.push('USE_MAP','USE_UV');
  if(m.roughnessMap)defines.push('USE_ROUGHNESSMAP');
  if(m.normalMap)defines.push('USE_NORMALMAP');
  if(m.vertexColors)defines.push('USE_COLOR');
  if(m.fog)defines.push('USE_FOG','FOG_EXP2');
  if(m.side===T.DoubleSide)defines.push('DOUBLE_SIDED');
  for(const [key,att] of Object.entries(geo.attributes))attributes[key]=[att.itemSize,bytes(att.array)];
  out.cases.push({name:m.userData.street156||obj.name||m.map?.name||'plain',defines,attributes,vertex:expand(sh.vertexShader),fragment:expand(sh.fragmentShader),
   indices:bytes(new Uint32Array(geo.index.array.subarray(0,geo.drawRange.count))),color:m.color?.toArray()||[1,1,1],map:m.map?.name,normal:m.normalMap?.name,wearMap:sh.uniforms.wear101?.value.name,roughMap:m.roughnessMap?.name,repeat:m.map?.repeat.toArray(),opacity:m.opacity,rough:m.roughness,metal:m.metalness,world:obj.matrixWorld.toArray(),multiply:m.blending===T.MultiplyBlending,transparent:m.transparent})
 }
 out.cases.sort((a,b)=>Number(a.transparent)-Number(b.transparent)||Number(b.map==='assets/u_skyline.webp')-Number(a.map==='assets/u_skyline.webp'));
 if(alpine110)assert.equal(out.cases.length,2);else assert(out.cases.some(q=>q.map==='assets/u_skyline.webp'));
 fs.writeFileSync(process.argv[3],JSON.stringify(out));process.exit(0)
}
// Exercise the assembled shader batch and settings gates in a separate scene.
{
 const f=c.fx22;const scene=new T.Scene(),sun=new T.DirectionalLight();
 const g={m:{seed:5909},t:1033.46,living60:{weather:{fog:1.23}},L:{urb:{style:'pripyat',st:{},props:Array.from({length:12},(_,i)=>({k:'ucar',x:i*100,y:10,a:i}))}}};
 const wx=new T.Points(new T.BufferGeometry(),new T.PointsMaterial());
 wx.geometry.setDrawRange(0,100);const v={scene,wx,sun};
 const step=(quality=1,inside=false,reduced=false,lightning=true,compact=false)=>{
  sun.color.setRGB(1,1,1);f.weatherFrame220(g,v,{base:0},quality,inside,reduced,lightning,compact);
  return scene.userData.weather220
 };
 const s=step(),m=s.mesh,b=m.userData.batch220,original=m.geometry.attributes.position.array;
 assert(m.visible&&!wx.visible&&s.bolt>.99&&sun.color.b>1.2);
 assert.equal(b.smoke,3);assert.equal(b.drops,1120);assert.equal(m.geometry.drawRange.count,m.geometry.index.count);
 assert.equal(step(1,false,false,false).bolt,0);assert.equal(sun.color.b,1);assert(m.visible);
 step(1,false,false,true,true);assert.equal(m.geometry.drawRange.count,b.prefix+440*6);
 step(1,true);assert(!m.visible&&!wx.visible);assert.equal(f.AIR170.front220.value.x,0);
 step(1,false,true);assert(!m.visible&&!wx.visible&&!s.bolt);assert.equal(f.AIR170.front220.value.w,0);
 step(0);assert(!m.visible&&wx.visible&&!s.bolt);
 for(const key of ['snipe','demo','mini']){g[key]=true;step();assert(!m.visible&&!s.bolt);g[key]=false}
 const snow=f.fronts220(g,{base:2},{},1,false,false,true);assert(!snow.rain&&!snow.bolt&&!snow.dust);
 const desert={...g,L:{urb:{style:'kolman'}}};
 const d=f.fronts220(desert,{base:1},{},1,false,false,true);assert(d.dust>.98&&!d.bolt&&!d.rain);
 const dry=f.build220(desert,1,true);assert.equal(dry.userData.batch220.drops,0);assert.equal(dry.geometry.index.count,14*6);
 const second=f.build220(g,0,false);assert.deepEqual(second.geometry.attributes.position.array,original);
 let peak=0,min=1,prev=0,last=-99,pulses=0;
 for(let i=0;i<7200;i++){
  g.t=i/30;g.living60.weather=f.lw60Weather(0,g.m.seed,g.t,0);
  step();assert(s.rain>=0&&s.rain<=1&&s.bolt>=0&&s.bolt<=1);
  assert(m.geometry.drawRange.count<=m.geometry.index.count);
  assert.equal(m.geometry.attributes.position.array,original);
  if(s.bolt>.1&&prev<=.1){assert(g.t-last>16);last=g.t;pulses++}
  prev=s.bolt;peak=Math.max(s.rain,peak);min=Math.min(s.rain,min)
 }
 assert(peak>.98&&min===0&&pulses>0);
 assert.equal(scene.children.length,1);
 let freed=0;for(const obj of [m.material,m.geometry])obj.addEventListener('dispose',()=>freed++);
 c.free21(scene);assert.equal(freed,2);
 assert.equal(c.__FIELD152.normalizeSave58({set:{lightning220:false}}).set.lightning220,false);
 assert.equal(c.__FIELD152.normalizeSave58({set:{}}).set.lightning220,true);
 console.log('PASS 22.0 weather 7200 steps',pulses,'storm pulses, 1120/440 drops, dust, 3 smoke sources, reuse, dispose, settings and safety gates')
}
{
 const a=c.__ACTION250,g={v3:true,t:1,tf:{era:0}},sc=new T.Scene(),saved={...ns.S.set};
 Object.assign(ns.S.set,{visual64:true,batt:false,shake:true});
 const gun=new T.Mesh(new T.BoxGeometry(10,4,2));gun.geometry.computeBoundingBox();
 gun.rotation.y=Math.PI/2;gun.position.set(12,4,8);gun.scale.setScalar(2);gun.updateMatrixWorld(true);
 const v=new T.Vector3(),u=v.clone();
 assert(a.anchor230(gun,'smg',v));assert(v.distanceTo(new T.Vector3(14,6.24,9.4))<1e-6);
 assert(!a.anchor230(gun,'darts',v,true));assert(a.anchor230(gun,'shotgun',v,true));
 const st={key:'shotgun',shot:1};
 gun.position.x+=3;
 assert(a.anchor230(gun,'shotgun',u,true,a.pump230(st,1.255)));
 assert(Math.abs((u.x-v.x)-3)<1e-6&&Math.abs((u.z-v.z)-2.1)<1e-6);
 assert(a.recoil230(st,1.04)>a.recoil230({...st,key:'smg'},1.04));
 assert.equal(a.recoil230(st,1.34),0);assert.equal(a.recoil230({...st,loading:true},1.04),0);
 function shell(rate){
  const b={x:0,y:44,z:5,vx:11,vy:76,vz:-51,rx:0,ry:1,wx:2,wy:3,b:0,gy:.5,rem:0};
  for(let j=0;j<rate*2;j++)a.casing230(b,1/rate);
  assert.equal(b.b,2);assert.equal(b.y,b.gy);delete b.rem;return b
 }
 assert.deepEqual(shell(30),shell(60));assert.deepEqual(shell(60),shell(120));
 console.log('PASS 23.0 transformed receiver, pump, recovery, reload and 30/60/120 Hz casing agreement');
 function tilt(dir,boss=false,delay=.07){
  const e={boss},hum={userData:{chest:new T.Group(),head:new T.Group()}};
  a.react240(g,e,0,dir,5,true);g.t+=delay;a.lean240(g,e,0,hum);
  return hum.userData.head.rotation.x
 }
 function follow51(sign,hz){
  const e={},hum={userData:{torso:new T.Group(),head:new T.Group()}};
  const start=g.t;a.react240(g,e,0,sign,5,true);
  for(let i=1;i<=hz/5;i++){
   hum.userData.torso.rotation.set(0,0,0);g.t=start+i/hz;a.lean240(g,e,0,hum)
  }
  return hum.userData.torso.rotation.x
 }
 assert(follow51(1,30)<0&&follow51(-1,60)>0);
 assert(Math.abs(follow51(1,30)-follow51(1,120))<1e-6);
 console.log('PASS 51 delayed torso counterbalance and left/right response at 30, 60 and 120 Hz');
 assert(tilt(1)>0&&tilt(-1)<0);assert(tilt(1,true)<tilt(1));assert.equal(tilt(1,false,.4),0);
 assert.equal(a.material240({prop:'ucar'}),2);assert.equal(a.material240({room190:true}),1);
 assert.equal(a.material240({surface240:0}),0);
 console.log('PASS 24.0 material routing, direction, boss attenuation, pose expiry');
 a.frame250(g,sc,false);assert.equal(sc.children.length,0);
 for(let i=0;i<1200;i++)a.record240(g,i%4,1,12,30,4,5,105);
 assert.equal(a.events(g).items.length,32);a.frame250(g,sc,false);
 const m=sc.userData.impact250,geo=m.geometry,buf=geo.attributes.event250;
 assert(m.visible&&geo.drawRange.count>88*6&&geo.drawRange.count<=256*6);
 for(const attr of Object.values(geo.attributes))assert(attr.array.every(Number.isFinite));
 const rev=buf.version;g.t+=.1;a.frame250(g,sc,false);assert.equal(buf.version,rev);
 assert(a.light.value.w>0);a.frame250(g,sc,true);assert(geo.drawRange.count<=88*6);
 g.tf.era++;a.frame250(g,sc,true);assert(!m.visible);assert.equal(a.light.value.w,0);
 a.record240(g,1,1,2,3,4,5,1);a.frame250(g,sc,false);assert(m.visible);
 g.t+=.6;a.frame250(g,sc,false);assert(!m.visible);
 assert.equal(sc.children.length,1);assert.equal(a.events(g).spare.length,32);
 ns.S.set.batt=true;a.record240(g,3,1,2,3,4,5,90);a.frame250(g,sc,false);assert(!m.visible);
 let freed=0;for(const obj of [m.material,geo])obj.addEventListener('dispose',()=>freed++);
 c.free21(sc);assert.equal(freed,2);
 Object.assign(ns.S.set,saved);
 console.log('PASS 25.0 1200 contacts, 32 slots, 256/88 caps, unchanged buffers, expiry, era reset, battery and disposal')
}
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
  const stats91=sc.userData.facades91;
  if(low)assert(Object.values(stats91).every(n=>n===0));
  else if(sc.children.some(o=>/^c69_/.test(o.name||''))){
   // 151.0.1: real cities draw windows and balconies with the 69.0 kits, so the procedural 91 ones stay off
   assert(stats91.rooms>0);assert.equal(stats91.rails+stats91.units,0)
  }
  else if(U.st.paved)assert(stats91.rails>0&&stats91.units>0&&stats91.rooms>0);
  assert(stats91.rails<=96&&stats91.units<=64&&stats91.rooms<=48&&stats91.wires<=32);
  console.log('PASS 91/92',id,low,JSON.stringify(stats91));
  const stage=sc.userData.street210,road=sc.children.find(o=>o.material?.blockMap210),shadow=sc.children.find(o=>o.name==='Contact shade 21');
  assert.equal(!!road,!!U.st.paved&&!low);
  assert.equal(!!shadow,!!U.st.paved&&!low);
  if(!low)assert(stage.awnings>0);else assert(!stage.awnings&&!stage.ivy&&!stage.shade);
  const lane81=sc.children.find(o=>o.name==='Lane markings 81');
  assert.equal(!!lane81,!!U.st.paved);
  if(lane81){
   const m81=new T.Matrix4(),seen81=new Set();
   for(let i=0;i<lane81.count;i++){
    lane81.getMatrixAt(i,m81);
    const a=m81.elements,x=a[12],z=a[14],vertical=Math.abs(a[2])>.9;
    const axis=vertical?x:z,extent=vertical?g.L.w:g.L.h;
    if(!low)assert(axis<U.M0||axis>extent-U.M0);
    const v=vertical?z:x,offset=(v-U.M0)%((vertical?U.BH:U.BW)+U.ST);
    assert(offset>=18&&offset<=(vertical?U.BH:U.BW)-18);
    const id81=x+','+z;assert(!seen81.has(id81));seen81.add(id81)
   }
   assert(seen81.size>0);console.log('PASS 81 distinct lane markers clear of junctions',id,low,seen81.size)
  }
  if(road){
   const map=road.material.blockMap210,bytes=map.image.data;
   assert.equal(bytes.length,U.nc*U.nr*4);assert.equal(map.minFilter,T.NearestFilter);
   const panes=road.material.paneMap210.image.data;
   assert.equal(panes.length,1024*U.nc*U.nr);assert(panes.some(x=>x>0));
   assert(stage.ivy>0&&stage.ivy<=42);
   assert.equal(shadow.geometry.index.count,stage.shade*36);
   assert(!shadow.castShadow&&!shadow.material.depthWrite);
   for(const b of U.bld){
    const x=Math.floor((b.x0-U.M0)/(U.BW+U.ST)),z=Math.floor((b.y0-U.M0)/(U.BH+U.ST));
    const off=4*(x+U.nc*z),local=b.x0-U.M0-x*(U.BW+U.ST);
    assert.equal(bytes[off+(local>63?1:0)],b.fl);
    if(bytes[off+1])assert(bytes[off+2]<bytes[off+3])
   }
   const mat=road.material,sh={uniforms:{},vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader};
   mat.onBeforeCompile(sh);assert.equal(sh.uniforms.blockMap210.value,map);
   for(const k of ['paint82','tint83','shade85'])assert(sh.fragmentShader.includes(k));
   assert(sh.fragmentShader.includes('wall210')&&sh.fragmentShader.includes('dash210'));
  }
  console.log('PASS 21.0',id,low?'battery':'detail',JSON.stringify(stage));
  const lights=sc.children.filter(o=>o.name==='Street lights 17.0');
  assert.equal(lights.length,U.st.paved&&!low&&U.lamps.length?1:0);
  const bands=sc.children.find(o=>o.name==='Pole bands 86');
  assert.equal(!!bands,!!lights.length);
  if(bands){
   assert.equal(bands.count,3*Math.min(U.lamps.length,96));
   assert(bands.instanceMatrix.array.every(Number.isFinite)&&bands.instanceColor.array.every(Number.isFinite))
  }
  if(road){
   assert.equal(road.material.roughnessMap.encoding,T.LinearEncoding);
   inspect88(sc);
  }else assert(!sc.userData.mirror88);
  if(lights.length){
   const lm=lights[0];assert.equal(lm.geometry.index.count,18*U.lamps.length);
   const uv47=lm.geometry.getAttribute('uv');
   let count47=0;
   for(let index=0;index<uv47.count;index++)if(uv47.getX(index)>3.5)count47++;
   assert.equal(count47,4*U.lamps.length);assert(lm.material.fragmentShader.includes('shaft47'));assert(lm.material.fragmentShader.includes('depth84'));
   console.log('PASS 47 one shaft quad per lamp in shared light batch',U.lamps.length);
   assert(!lm.visible&&!lm.castShadow&&!lm.material.depthWrite);
   assert(lm.geometry.attributes.position.array.every(Number.isFinite))
  }
  const windows=sc.children.find(o=>o.geometry?.attributes.room170);
  assert(windows);const ids170=windows.geometry.attributes.room170.array;
  assert(ids170.some(k=>k<1)&&ids170.some(k=>k>=1));
  for(let i=0;i<ids170.length;i+=4)assert(ids170.slice(i,i+4).every(k=>k===ids170[i]));
  console.log('PASS 17.0',id,low?'battery':'detail',lights.length?U.lamps.length:0,'lamps',ids170.length/4,'windows');
  const drains=sc.children.filter(o=>o.name==='gutter156'),details=sc.children.filter(o=>o.name==='detail156');
  assert.equal(drains.length,U.st.paved?1:0);
  if(drains.length)assert.equal(drains[0].geometry.index.count,U.blocks.length*24);
  assert.equal(details.length,U.st.paved&&!low?1:0);
  if(low||!U.st.skyline||U.st.lm)assert(!sc.userData.horizon45);
  else {assert(sc.userData.horizon45>0&&sc.userData.horizon45<=960);console.log('PASS 45 skyline triangles in existing concrete batch',sc.userData.horizon45)}
  const kinds=new Set(sc.children.map(o=>o.material?.userData?.street156).filter(Boolean));
  assert.equal(kinds.size,low?0:U.st.paved?3:1);
  if(details.length){
   const obj=details[0],q=obj.geometry;
   assert(!obj.castShadow&&obj.receiveShadow);
   assert(q.attributes.position.array.every(Number.isFinite));
   assert(q.attributes.position.count<=4*U.blocks.length*4*34);
   const sc2=new T.Scene();c.city15(g,sc2);
   assert.deepEqual(q.attributes.position.array,sc2.children.find(o=>o.name==='detail156').geometry.attributes.position.array);
   console.log('PASS 15.6',id,U.blocks.length*4,'gutters batched into one mesh plus one verge mesh',q.attributes.position.count,'vertices, repeatable')
  }
  const ms=sc.children.filter(o=>o.name==='Street Art 15.1');assert.equal(ms.length,1);
  const m=ms[0];assert.equal(m.material.map.name,'assets/u_graffiti151.webp');
  assert(!m.castShadow&&m.receiveShadow&&m.material.transparent&&!m.material.depthWrite);
  const geo=m.geometry;
  assert.equal(geo.index.count,6*(low?Math.min(8,ps.length):ps.length));
  assert(geo.attributes.uv.array.every(v=>v>0&&v<1));assert(geo.attributes.position.array.every(Number.isFinite));
  if(road){
   let freed=0;
   for(const tex of [road.material.blockMap210,road.material.paneMap210])tex.addEventListener('dispose',()=>freed++);
   let released=0;sc.userData.mirror88.rt.addEventListener('dispose',()=>released++);
   c.free21(sc);assert.equal(freed,2);assert.equal(released,1)
  }
  if(id==='eu9'){
   for(const trees of ['palm','plane']){
    const leafScene=new T.Scene();leafScene.userData.street210=stage;
    c.trees21(g,leafScene,{trees});
    const leaves=leafScene.children[1];assert(leaves?.count>0);
    assert(leaves.instanceMatrix.array.every(Number.isFinite));
    if(trees==='plane')assert.equal(!!leaves.geometry.attributes.color,!low);
    else assert.equal(!!leaves.instanceColor,!low)
   }
  }
  assert.equal(g.L.decks.length,count)
 }
 ns.S.set.batt=false;
 console.log('PASS 15.1',id,ps.length,'murals, four motifs, placement, shared draw and battery cap')
}
assert.equal(c.plan151({style:'snHavana'},123,36).length,0);

// Integration with the assembled city, combat, saves and instanced renderer.
const api=c.__ROOM190;
for(const id of ['eu9','as9','af9','sa9']){
 const idx=ns.M.findIndex(m=>m.id===id);ns.start(idx);
 const g=ns.G,r=g.rooms190,L=g.L,p=g.P,walls=L.decks.filter(d=>d.wall),start=L.decks.length;
 assert.equal(r.files.length,3);assert(!g.physics65);
 const cash=ns.S.cash,kills=ns.S.stats.kills,obj=JSON.stringify(g.objs);
 const scene=new T.Scene();v.physics65=null;g.v3=true;g.en=[];g.cages=[];
 const render=()=>{api.phys65Frame3D(g,scene);const b=v.physics65.blocks;
  assert(b.count<=b.instanceMatrix.count);assert(b.instanceMatrix.array.every(Number.isFinite));for(const mesh of [b,v.physics65.debris]){
   assert.equal(mesh.instanceColor?.count,mesh.instanceMatrix.count,'Instance colours must cover the full capacity');
   const rgb=mesh.instanceColor.array.subarray(0,3*mesh.count);
   assert(rgb.every(Number.isFinite));if(mesh.count)assert(rgb.some(x=>x>0));
  }
  assert(new Set(b.instanceColor.array.subarray(0,b.count*3)).size>=6);
  return b.count};
 assert.equal(api.radarItems(g).filter(o=>o.k==='case190').length,3);
 const oldMap=api.radarMap(g).c;
 const original=render();assert(original>0);
 const hold=n=>{for(let j=0;j<n;j++)api.caseTick190(g,.05)};
 for(const f of r.files){
  const d=f.d;Object.assign(p,{x:f.x,y:f.y,vx:0,vy:0,z:0,hp:100,dash:0,reloadT:0,fireHeld59:false});
  assert.equal(api.shotBlock(g,d.x,d.y,1,18),d);
  const barrier={x:(d.x+p.x)/2,y:(d.y+p.y)/2,c:1,s:0,top:1e6,bot:0,hw:6,hd:6,br:9,wall:1};
  L.decks.unshift(barrier);hold(34);assert(!f.got&&!r.near);L.decks.shift();
  hold(5);assert(r.near===f&&r.hold>0);render();p.fireHeld59=true;hold(1);assert.equal(r.hold,0);assert(r.line.includes('Release fire'));p.fireHeld59=false;
  p.reloadT=1;hold(3);assert(r.line.includes('Reloading')&&!r.hold);p.reloadT=0;
  p.vx=40;hold(2);assert(r.line.includes('Stand still')&&!r.hold);p.vx=0;
  hold(8);assert(api.progress191(r)>0&&api.progress191(r)<1);
  const pages=[];assert.equal(api.sheets191(r,null,24,(_,i,...args)=>pages.push(args),.5),27);
  assert(pages.every(a=>a.slice(0,9).every(Number.isFinite)));render();
  p.vx=40;hold(1);p.vx=0;
  if(f.index===0){
   const fire=damage=>{g.bl=[{x:p.x,y:p.y,vx:(d.x-p.x)*10,vy:(d.y-p.y)*10,h:18,r:2,life:1,dmg:damage,f:true}];api.updBullets(.1)};
   fire(1);assert.equal(d.hp65,d.max65-1);
   const contact=c.__ACTION250.events(g)?.items.at(-1);assert(contact?.kind===1&&contact.y===18);
   const before93=render();
   fire(Math.floor(d.max65/2));assert(!d.dead65&&d.hp65<=d.max65*.5&&Math.abs(d.edge93)===1);
   const after93=render();if(v.physics65.market)assert.equal(after93,before93+3);
   console.log('PASS 93 partial fracture',id,before93,after93);
   hold(6);assert(r.hold>0);fire(25);assert.equal(r.hold,0);assert(d.dead65&&!L.decks.includes(d));
   assert(!api.phys65Hit(g,d,100,p.x,p.y));assert.equal(r.broken,1);
   assert.notEqual(api.radarMap(g).c,oldMap);assert(api.radarItems(g).some(o=>o.k==='trace190'));
   assert.equal(api.shotBlock(g,d.x,d.y,1,18),null);
   hold(18);assert(!f.got);render();
   const save=c.localStorage.setItem;c.localStorage.setItem=()=>{throw Error('full')};
   hold(10);assert(!f.got&&!ns.S.seen[f.key]);c.localStorage.setItem=save
  }
  if(f.index===1){
   c.__ACTION250.pBlast(g,d.x,d.y,15,30,'launcher');assert(d.dead65);
   const fx=c.__ACTION250.events(g).items.at(-1);
   assert(fx.kind===3&&fx.x===d.x&&fx.z===d.y)
  }
  hold(35);assert(f.got&&ns.S.seen[f.key]);render();
  const rev=r.revision;hold(30);assert.equal(r.revision,rev)
 }
 assert(!api.radarItems(g).some(o=>o.k==='trace190'||o.k==='case190'));assert(api.archive190().includes('3/3'));assert.equal(ns.S.cash,cash);assert.equal(ns.S.stats.kills,kills);assert.equal(JSON.stringify(g.objs),obj);
 assert(walls.every(d=>L.decks.includes(d)));assert.equal(L.decks.length,start-r.broken);
 assert(r.fragments.length<=24);for(let k=0;k<80;k++)api.phys65Tick(g,.05);assert.equal(r.fragments.length,0);
 const restored=c.__FIELD152.normalizeSave58(JSON.parse(storage.get('nerfshark-deepstrike-v1')));
 assert(r.files.every(f=>restored.seen[f.key]));
 ns.start(idx);assert.equal(ns.G.rooms190.broken,0);assert(ns.G.rooms190.files.every(f=>f.got));
 console.log('PASS 19.0',id,r.props.length,'destructibles, 3 cases, obstruction, shots, blast, rollback, replay, no cash/kill/objective change')
}

assert(api.completed190());assert(api.archive190().includes('12/12'));
ns.start(ns.M.findIndex(m=>m.id==='m1'));assert(!ns.G.rooms190);
assert.equal((api.archive190().match(/<details>/g)||[]).length,12);
console.log('PASS 19.1 prompts, sheets, archive excerpts');
console.log('PASS 19.0 archive 12/12, radar refresh, scene isolation');
