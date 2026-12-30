const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={bearing112,react240,lean240,get HIT240(){return HIT240}};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const g={v3:true,P:{x:1,y:0},tf:{era:0},t:1},e={x:0,y:0};
const torso=new T.Group(),hum={userData:{torso}};
f.react240(g,e,0,1,3);
assert(Math.abs(f.bearing112(g,e,0)+Math.PI/2)<1e-5);
g.t+=.05;f.react240(g,e,1,0,3);f.lean240(g,e,0,hum);
assert(torso.rotation.x>0&&torso.rotation.x<.12);
g.tf.era=1;assert.equal(f.bearing112(g,e,0),0);
f.react240(g,e,1,0,3);assert.equal(f.HIT240.get(e).prevX112,0);
g.t+=.4;f.lean240(g,e,0,hum);assert(!f.HIT240.has(e));
console.log('PASS 112 shot bearing, residual, era switch, expiry')
`)(require,process)
