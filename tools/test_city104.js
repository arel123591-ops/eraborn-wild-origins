const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.f104={phys65Blast,pressure104,strike104,shotBlock};window.cap88=');
new Function('require','process',prefix+`
const f=c.f104,fx104=c.__ACTION250;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.S.set.batt=false;ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,L=g.L,P=g.P,sc=new T.Scene();
 g.v3=true;g.en=[];g.bl=[];
 const [d,far]=L.urb.gallery100.panes;
 f.phys65Blast(g,d.x,d.y-12,100,3);assert(!d.broken100);
 f.phys65Blast(g,d.x,d.y+51,100,3);assert(d.broken100&&!far.broken100);
 f.phys65Blast(g,d.x,d.y+51,100,3);assert.equal(fx104.events(g).items.filter(q=>q.kind===4).length,1);
 fx104.frame250(g,sc,false);const mesh=sc.userData.impact250;
 assert.equal(mesh.geometry.drawRange.count,22*6);
 fx104.frame250(g,sc,true);assert.equal(mesh.geometry.drawRange.count,9*6);
 const w=L.decks.find(b=>b.wall&&b.hd>10),x=w.x+w.hw,z=w.y;
 const obj=f.shotBlock(g,x,z,0,45,true);assert(obj.wall);
 P.x=x;P.y=z;
 f.strike104(g,w,x,45,z+w.hd-1,true);assert(!g.marks104?.length);
 for(let j=0;j<55;j++)f.strike104(g,w,x,45,z,true);
 assert.equal(g.marks104.length,32);
 const e={x,y:z};assert(f.pressure104(g,e));assert(!f.pressure104(g,e));assert(!f.pressure104(g,{x:x+170,y:z}));
 fx104.frame250(g,sc,false);const m=sc.userData.marks104;
 assert.equal(m.count,160);assert(m.material.normalMap&&m.material.roughnessMap&&m.material.map);
 assert(m.instanceMatrix.array.every(Number.isFinite));
 const rev=m.instanceMatrix.version;fx104.frame250(g,sc,false);
 assert.equal(m.instanceMatrix.version,rev);
 fx104.frame250(g,sc,true);assert.equal(m.count,24);
 g.t+=19;fx104.frame250(g,sc,true);assert(!m.visible&&!mesh.visible);
 ns.S.set.batt=true;f.strike104(g,w,x,45,z,true);assert(f.pressure104(g,e));assert(!g.marks104.length);
 console.log('PASS 104',id,'blast, glass, cover pressure, PBR, capacity and expiry')
}
assert(!errors.length,errors.join(' '));
`)(require,process)
