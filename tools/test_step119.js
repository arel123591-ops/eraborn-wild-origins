const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={scars119,fracture108,shatter100};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,sc=new T.Scene(),site=g.L.urb.gallery100;
 g.v3=true;g.P.x=site.west;g.P.y=310;ns.S.set.batt=false;
 const walls=site.parts.filter(d=>d.infill108);
 const frame=(low=false)=>f.scars119(g,sc,low);
 frame();assert(!sc.userData.scars119);
 f.fracture108(g,walls[0],2);frame();
 const m=sc.userData.scars119;assert.equal(m.count,6);
 f.fracture108(g,walls[0],2);frame();assert.equal(m.count,9);
 for(const d of walls)f.fracture108(g,d,8);
 for(const p of site.panes)f.shatter100(g,p);
 frame();assert(!m.visible);g.t+=1;frame();assert.equal(m.count,72);assert.equal(m.instanceColor.count,72);
 assert(m.instanceColor.array.every(x=>Number.isFinite(x)&&x>0));
 const version=m.instanceMatrix.version;frame();assert.equal(m.instanceMatrix.version,version);
 frame(true);assert.equal(m.count,24);assert(m.instanceMatrix.array.every(Number.isFinite));
 ns.S.set.batt=true;frame(true);assert(!m.visible);ns.S.set.batt=false;
 const rebuilt=new T.Scene();f.scars119(g,rebuilt,false);assert.equal(rebuilt.userData.scars119.count,72);
 console.log('PASS 119',id,'fractures, delayed landing, cache, LOD, rebuild')
}
`)(require,process)
