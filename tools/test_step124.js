const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={streetTick103,streetView103,alert103};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);ns.S.set.batt=false;
 const g=ns.G,sc=new T.Scene(),s=g.street103,span=g.L.w+440;
 g.en=[];g.walk90=null;g.P.y=g.L.h-420;g.P.x=s.x;
 f.streetTick103(g,.05);assert.equal(s.cars.length,4);
 s.cars[2].x=s.cars[0].x-211;g.t=8;
 f.alert103(g,s.cars[0].x,s.cars[0].y);
 for(let j=0;j<1800;j++){
  g.t+=.05;f.streetTick103(g,.05);
  if(!j)assert(s.cars[0].warning124>g.t);
  for(let i=0;i<2;i++){
   const d=Math.abs(s.cars[i].x-s.cars[i+2].x);
   assert(Math.min(d,span-d)>=206.99)
  }
  if(j%40===0){
   f.streetView103(g,sc);
   for(const m of sc.userData.street103.meshes.slice(0,3))assert(m.count<=m.instanceMatrix.count)
  }
 }
 console.log('PASS 124',id,'lane gaps, wrap, alarm and instance capacity')
}
`)(require,process)
