// Test movement through the physical decks in the assembled runtime.
const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.g100={coverAt,pGround,movePlayerPhysics,eShot,updBullets,losSee};window.cap88=');
new Function('require','process',prefix+`
const f=c.g100;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,L=g.L,P=g.P,site=L.urb.gallery100;
 g.v3=true;g.en=[];g.bl=[];const sc=new T.Scene();c.city15(g,sc);
 v.scene=sc;v.g=g;
 assert.equal(sc.userData.glass100.size,2);
 const {west,east}=site;
 function walk(x,y,z,hz){
  const D=Math.hypot(x-P.x,y-P.y),n=Math.ceil(D*hz/228);
  P.vx=(x-P.x)*hz/n;P.vy=(y-P.y)*hz/n;
  for(let i=0;i<n;i++){
   f.movePlayerPhysics(g,P,1/hz);
   const floor=f.pGround(g,P);assert(Math.abs(floor-P.z)<=4.1,id+' cliff '+[floor,P.x,P.y,P.z]);P.z=floor
  }
  assert(Math.hypot(P.x-x,P.y-y)<.01&&Math.abs(P.z-z)<.01,id+' got '+[P.x,P.y,P.z]+' expected '+[x,y,z])
 }
 for(const hz of [30,60]){
  Object.assign(P,{x:100,y:100,z:0,vz:0,crouchOn:false});
  walk(west,100,108,hz);walk(east,100,108,hz);
  walk(east-600,100,108,hz);walk(east-600,180,108,hz);
  walk(east,180,216,hz);walk(east,80,216,hz);walk(west,80,216,hz);
  walk(east,80,216,hz);walk(east,180,216,hz);walk(east-600,180,108,hz);
  walk(east-600,100,108,hz);walk(L.w-100,100,0,hz)
 }
 const pane=site.panes[0];assert.equal(f.coverAt(L,west,221,1,156),pane);
 g.bl.push({x:west,y:137,h:156,vx:0,vy:1000,r:3,dmg:2,f:true,life:1});
 f.updBullets(.1);assert(pane.broken100&&!sc.userData.glass100.get(pane).visible);
 assert(!f.coverAt(L,west,221,1,156));assert(!site.panes[1].broken100);
 Object.assign(P,{x:west,y:130,z:108});assert(!f.losSee(g,west,130,P));
 const e={x:west,y:290,r:20,type:'trooper'};g.bl=[];
 f.eShot(e,-Math.PI/2,400,1,{});assert(g.bl[0].slope100>0);
 f.updBullets(.05);assert(g.bl[0].h>42);
 console.log('PASS',id,'30/60 stairs, two floors, roof crossing, return, glass, LOS, elevation')
}
assert(!errors.length,errors.join(' '));
`)(require,process);
