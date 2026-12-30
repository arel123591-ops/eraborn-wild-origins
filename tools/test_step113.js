const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={atmosphere170};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const g={P:{x:47,y:102},tf:{era:0},L:{},t:0},state={scene:new T.Scene(),sun:new T.DirectionalLight(),r:{toneMappingExposure:1}};
const w=c.fx22.AIR170.wave113.value;
const step=(reduce=false)=>f.atmosphere170(g,state,{},1/60,1,false,reduce);
step();assert(!w.w);g.tf.era=1;step();g.P.x+=240;step();
assert.equal(w.x,47);assert(w.w>0);let radius=w.z;
for(let i=0;i<40;i++){step();assert(w.z>radius);radius=w.z}
g.tf.era=0;step();step();assert(w.w<0&&w.x===287);
step(true);step();assert(!w.w);g.tf.era=1;for(let i=0;i<60;i++)step();
assert(!w.w);assert.equal(g.P.x,287);
console.log('PASS 113 anchored origin, direction, expiry, motion setting')
`)(require,process)
