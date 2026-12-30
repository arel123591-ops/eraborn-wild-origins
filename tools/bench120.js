const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.bench={contacts116,scars119,fracture108,get VIS64(){return VIS64}};window.cap88=');
new Function('require','process',prefix+`
const f=c.bench;
ns.start(ns.M.findIndex(m=>m.id==='m1'));tick(2);
const g=ns.G,sc=new T.Scene(),site=g.L.urb.gallery100;
g.v3=true;g.P.x=site.west;g.P.y=310;ns.S.set.batt=false;
const U={};for(const k of ['step145','other116','trail116'])U[k]={value:new T.Vector3(0,0,1)};
g.en=Array.from({length:40},(_,i)=>({type:'trooper',x:580+i*10,y:320}));
for(const d of site.parts)if(d.infill108)f.fracture108(g,d,8);
g.t+=1;f.scars119(g,sc,false);
const m=sc.userData.scars119,ver=m.instanceMatrix.version;
const times=[];
for(let j=0;j<8;j++){
 const start=performance.now();
 for(let i=0;i<10000;i++){
  g.t+=1/60;g.P.x=680+110*Math.sin(g.t);
  f.contacts116(U,g,false);f.scars119(g,sc,false)
 }
 if(j)times.push((performance.now()-start)/10)
}
assert.equal(ver,m.instanceMatrix.version);assert.equal(m.count,48);
console.log('40 soldiers + 48 fragments, microseconds per CPU update',times.sort((a,b)=>a-b),'median',times[3])
`)(require,process)
