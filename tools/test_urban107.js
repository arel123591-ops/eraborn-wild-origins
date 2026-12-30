const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u107={pGround,movePlayerPhysics,updBullets,coverAt};window.cap88=');
new Function('require','process',prefix+`
const f=c.u107;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.S.set.batt=false;
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,P=g.P,L=g.L,S=L.urb.gallery100;
 g.v3=true;g.en=[];g.bl=[];
 const sc=new T.Scene();c.city15(g,sc);v.scene=sc;v.g=g;
 const pair=S.parts.filter(d=>d.panel107),bank=sc.userData.circuits107;
 assert.equal(pair.length,2);assert.equal(bank.slots.size,2);
 for(const hz of [30,60])for(const dir of [1,-1]){
  const x=dir===1?S.west:S.east;
  Object.assign(P,{x,y:183,z:108,vx:-dir*240,vy:0,vz:0});
  for(let i=0;i<hz;i++){f.movePlayerPhysics(g,P,1/hz);P.z=f.pGround(g,P);assert.equal(P.z,108)}
  assert(Math.abs(P.x-(x-dir*240))<.1);
  assert(f.coverAt(L,P.x,225,1,122));assert(!f.coverAt(L,P.x,225,1,148));
  P.vx*=-1;
  for(let i=0;i<hz;i++){f.movePlayerPhysics(g,P,1/hz);P.z=f.pGround(g,P);assert.equal(P.z,108)}
  assert(Math.abs(P.x-x)<.1)
 }
 const hit=(d,height)=>{g.bl=[{x:d.x,y:246,h:height,vx:0,vy:-850,r:3,dmg:2,f:true,life:1}];f.updBullets(.05)};
 const brightness=(b,i)=>b.color.getX(b.slots.get(pair[i].panel107));
 hit(pair[0],81);assert(!pair[0].off107);
 hit(pair[0],44);assert(pair[0].off107);assert(brightness(bank,0)<.1&&brightness(bank,1)===1);
 const ver=bank.color.version;hit(pair[0],44);assert.equal(ver,bank.color.version);
 ns.S.set.batt=true;const low=new T.Scene();c.city15(g,low);
 assert(brightness(low.userData.circuits107,0)<.1&&brightness(low.userData.circuits107,1)===1);
 assert(!S.panes.some(d=>d.broken100));
 console.log('PASS 107',id,'both balconies 30/60, rails, circuit isolation, repeat, rebuild')
}
assert(!errors.length,errors.join(' '));
`)(require,process)
