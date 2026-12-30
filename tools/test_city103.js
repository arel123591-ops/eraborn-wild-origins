const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.flow103={findSpot,cornerSpot,streetTick103,streetView103,record240,pedestrian103};window.cap88=');
new Function('require','process',prefix+`
const f=c.flow103;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.S.set.batt=false;
 ns.start(ns.M.findIndex(m=>m.id===id));tick(3);
 const g=ns.G,L=g.L,P=g.P;
 assert(g.street103,id+' tick');
 for(let j=0;j<40;j++){assert(f.findSpot(g,120,20).y<=L.h-258);assert(f.cornerSpot(g,20).y<=L.h-258)}
 g.v3=true;g.en=[];g.walk90=null;
 const s=g.street103,a=s.cars[0],sc=new T.Scene();
 P.x=s.x-460;P.y=L.h-42;
 a.x=s.x-137;a.v=120;g.t=8;
 for(let i=0;i<12;i++)f.streetTick103(g,.05);
 assert.equal(s.signal,2);assert.equal(a.x,s.x-134);assert(a.brake);
 f.streetView103(g,sc);
 const meshes=sc.userData.street103.meshes;
 for(const m of meshes.slice(0,3))assert(m.count>0&&m.count<=m.instanceMatrix.count);
 for(const m of meshes.slice(0,3))assert(m.instanceColor.count===m.instanceMatrix.count&&m.instanceColor.array.every(Number.isFinite));
 g.t=12;f.streetTick103(g,.05);assert(a.x>s.x-134);
 P.x=a.x+128;P.y=a.y;
 for(let i=0;i<12;i++)f.streetTick103(g,.05);
 assert(P.x-a.x>=126.99);
 f.record240(g,'wall',a.x,30,a.y,1,0,5);
 assert(s.alert>g.t);
 const p={x:a.x+50,y:a.y-200,alert:0};f.pedestrian103(g,p);assert(p.alert>g.t);
 P.y=L.h-415;
 for(let i=0;i<600;i++){
  g.t+=.05;f.streetTick103(g,.05);
  for(const car of s.cars)assert(car.x>=-220&&car.x<=L.w+220&&car.v>=0);
 }
 f.streetView103(g,sc);assert.equal(sc.children.length,4);
 P.y=100;f.streetView103(g,sc);assert(meshes.every(m=>!m.visible));
 ns.S.set.batt=true;f.streetTick103(g,.05);assert(!g.street103);
 console.log('PASS 103',id,'signal, player clearance, alert, 600 steps, reuse and culling');
}
assert(!errors.length,errors.join(' '));
`)(require,process)
