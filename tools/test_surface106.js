const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0];
new Function('require','process',prefix+`
const f=c.fx22,p=f.AIR170.surface106.value;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.S.set.batt=false;
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,scene=new T.Scene(),view={scene,ads:0},L=g.L,n=L.decks.length;
 c.city15(g,scene);
 const art=scene.children.filter(o=>o.material?.map?.name==='assets/u_graffiti151.webp');
 assert.equal(art.length,1);const count=art[0].geometry.index.count/6;
 assert(count>0&&count<=12);assert.equal(n,L.decks.length);
 for(const o of scene.children.filter(o=>o.material?.wear101)){
  const sh={...T.ShaderLib.standard,uniforms:{}};o.material.onBeforeCompile(sh);
  assert.equal(sh.uniforms.surface106,f.AIR170.surface106);
  assert.equal(sh.fragmentShader.split('uniform vec4 surface106;').length,2)
 }
 const act={base:g.m.act};
 g.living60=g.living60||{};g.living60.weather={fog:1.23};g.t=10;
 function step(inside=false,reduced=false,compact=false){
  f.weatherFrame220(g,view,act,1,inside,reduced,false,compact);
  return scene.userData.weather220
 }
 const s=step();assert.equal(p.w,1);
 if(['m1','m8','m9'].includes(id)){
  assert(p.x>.8&&s.rain>.8);const initial=p.x;
  g.living60.weather={fog:1};g.t+=.1;step();assert(p.x<initial&&p.x>.79);
  const wet=p.x;step();assert.equal(p.x,wet);
  g.t+=.1;step(true);assert.equal(p.x,wet);assert(!p.w&&!p.z);
  for(let i=0;i<120;i++){g.t+=.2;step()}
  assert(p.x<.4);g.t=1;step();assert.equal(p.x,s.rain)
 }else assert(!s.rain&&!p.x);
 view.ads=1;step();assert.equal(p.w,0);view.ads=0;step(false,true);assert(!p.z);
 step(false,false,true);assert(!p.w&&p.y<.5);
 ns.S.set.batt=true;step();assert(Object.values(p).every(k=>!k));
 const low=new T.Scene();c.city15(g,low);
 assert(!low.children.some(o=>o.material?.map?.name==='assets/u_graffiti151.webp'));
 console.log('PASS 106',id,count,'decals, quality, weather and surface state');
}
assert(!errors.length,errors.join(' '));
`)(require,process)
