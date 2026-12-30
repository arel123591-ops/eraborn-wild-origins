const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={updBullets,coverAt,phys65Blast,pressure104,braceBlast108,fracture108,get UGLBM(){return UGLBM}};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108,fx=c.__ACTION250;
f.UGLBM.ucar={geometry:new T.BoxGeometry(1,1,1),material:new T.MeshStandardMaterial()};
let cars=0;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.S.set.batt=false;ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,L=g.L,S=L.urb.gallery100,sc=new T.Scene();
 g.v3=true;g.en=[];g.bl=[];v.scene=sc;v.g=g;c.city15(g,sc);
 const walls=S.parts.filter(d=>d.infill108),d=walls[0];
 assert.equal(walls.length,4);
 const pack=sc.userData.panels108.get(d),geo=pack.geo;
 const before=geo.index.array.slice();
 const hit=()=>{g.bl=[{x:d.x,y:246,h:167,vx:0,vy:-850,r:3,dmg:4,f:true,life:1}];f.updBullets(.05)};
 assert(f.coverAt(L,d.x,d.y,1,167));
 hit();assert.equal(d.hp108,4);assert(geo.attributes.color.getX(pack.start)<.8);
 hit();assert(d.broken100);assert(!f.coverAt(L,d.x,d.y,1,167));assert(f.coverAt(L,d.x,d.y,1,120));
 assert(!S.panes.some(p=>p.broken100));
 assert(pack.last>pack.first);
 before.fill(pack.start,pack.first,pack.last);assert.deepEqual(geo.index.array,before);
 f.fracture108(g,d,88);assert.equal(fx.events(g).items.filter(a=>a.kind===5).length,1);
 const pane=S.panes[1],e={type:'trooper',x:pane.x,y:pane.y+65};
 g.en=[e];f.phys65Blast(g,pane.x,pane.y+44,145,11);
 assert(pane.broken100&&walls[2].broken100&&walls[3].broken100&&!walls[1].broken100);
 g.t+=.16;assert(f.braceBlast108(g,e)>0);assert(f.pressure104(g,e));assert(!f.pressure104(g,e));
 const car=S.cars108[0];
 if(car){
  cars++;
  f.phys65Blast(g,car.x,car.y,85,11);
  assert(car.car108.soot108>.5);assert(sc.userData.cars108.mesh.instanceColor.getX(0)<.7);
  f.fracture108(g,car,18);assert.equal(fx.events(g).items.filter(a=>a.kind===6&&a.x===car.x&&a.z===car.y).length,1)
 }
 fx.frame250(g,sc,true);const m=sc.userData.impact250;
 assert(m.geometry.drawRange.count<=88*6&&m.visible);
 g.t+=2;fx.frame250(g,sc,true);assert(!m.visible);assert(!f.braceBlast108(g,e));
 ns.S.set.batt=true;const low=new T.Scene();v.scene=low;c.city15(g,low);
 assert.equal(low.userData.panels108.size,1);
 if(car)assert(low.userData.cars108.mesh.instanceColor.getX(0)<.3);
 console.log('PASS 108',id,'breach, cover, blast, cooldown, rebuild, parked cars',S.cars108.length)
}
assert(cars>0);assert(!errors.length,errors.join(' '));
`)(require,process)
