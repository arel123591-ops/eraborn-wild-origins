const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.env102={atmosphere170,lw60Inside,v3FreeScene};window.cap88=');
new Function('require','process',prefix+`
const f=c.env102;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,L=g.L,P=g.P,site=L.urb.gallery100;
 g.v3=true;
 Object.assign(P,{x:site.west,y:115,z:108});assert(f.lw60Inside(g));
 P.z=216;assert(!f.lw60Inside(g));
 for(const low of [false,true]){
  ns.S.set.batt=low;
  const scene=new T.Scene();c.city15(g,scene);
  const field=scene.userData.light102;
  if(low){assert(!field);continue}
  const tex=field.map.value,b=tex.image.data;
  assert.equal(b.length,262144);assert(b.some((x,i)=>i%4===3&&x>0));assert(b.some((x,i)=>i%4===0&&x>100));
  const state={scene,sun:new T.DirectionalLight(),sunDir:new T.Vector3(0,1,0),r:{toneMappingExposure:1},solar142:{scene,n:0,dusk:.7}};
  const frame=(dt,enabled,inside)=>{state.r.toneMappingExposure=1;f.atmosphere170(g,state,{},dt,enabled,inside,false);return state.r.toneMappingExposure};
  const start=frame(1/60,1,false);assert(field.light.value.y>0);
  const enter=frame(1/60,1,true);assert(enter>start&&enter<1.16);assert.equal(field.light.value.y,0);
  for(let j=0;j<120;j++)frame(1/60,1,true);
  assert(state.r.toneMappingExposure>1.15);
  state.solar142.n=1;state.solar142.dusk=0;
  frame(1/60,1,false);assert.equal(field.light.value.x,1);
  for(const [m,base] of field.materials)assert(m.envMapIntensity<base);
  assert.equal(frame(1/60,0,false),1);
  for(const [m,base] of field.materials)assert.equal(m.envMapIntensity,base);
  let released=0;tex.addEventListener('dispose',()=>released++);f.v3FreeScene(scene);assert.equal(released,1);
 }
 ns.S.set.batt=false;console.log('PASS 102',id,'indoor, roof, exposure, HDR intensity, battery and disposal')
}
assert(!errors.length,errors.join(' '));
`)(require,process)
