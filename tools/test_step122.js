const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={react240,lean240};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const g={v3:true,tf:{era:0},t:0};
const limb=()=>[new T.Group(),new T.Group()];
function pose(dir,t,boss=false){
 const e={boss},u={arms:[limb(),limb()],pelvis:new T.Group()};
 g.t=0;f.react240(g,e,0,dir,5,true);g.t=t;f.lean240(g,e,0,{userData:u});
 return u
}
const first=pose(1,.04),late=pose(1,.17),reverse=pose(-1,.17);
assert(first.arms[1][1].rotation.z>0&&!first.arms[0][0].rotation.z);
assert(late.arms[0][0].rotation.z<0&&late.pelvis.rotation.y>0);
assert.equal(late.arms[0][0].rotation.z,reverse.arms[1][0].rotation.z);
assert(pose(1,.17,true).pelvis.rotation.y<late.pelvis.rotation.y);
assert.equal(pose(1,.4).pelvis.rotation.y,0);
console.log('PASS 122 impact, delayed support, left/right symmetry, boss scaling, expiry')
`)(require,process)
