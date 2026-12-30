const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={fracture108,scars119};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
ns.start(ns.M.findIndex(m=>m.id==='m1'));tick(2);
const g=ns.G,sc=new T.Scene(),site=g.L.urb.gallery100;
g.v3=true;g.P.x=site.west;g.P.y=310;ns.S.set.batt=false;
f.fracture108(g,site.parts.find(d=>d.infill108),8);
const start=g.t;
function frame137(dt,low=false){g.t=start+dt;f.scars119(g,sc,low);return sc.userData.scars119.instanceMatrix.array[13]}
const peak=frame137(.88),end=frame137(1.01);
assert(peak>end+4);assert.equal(frame137(2),end);assert.equal(frame137(.88,true),end);
assert.equal(sc.userData.scars119.count,4);
console.log('PASS 137 debris bounce, low mode and final rest',peak-end)
`)(require,process)
