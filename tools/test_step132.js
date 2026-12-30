const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={burst132,recoil230};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const key of ['darts','smg','shotgun','launcher','sniper']){
 const w={key,shot:1,prev56:-1};
 for(const d of [0,.045]){
  const old=f.burst132(w,1.08,d);
  const current={key,shot:1.08,prev56:1};
  assert.equal(f.burst132(current,1.08,d),old);
  assert(Math.abs(old)>.02);
  assert.equal(f.burst132(current,1.5,d),0);
  for(const flag of ['loading','equipPose'])assert.equal(f.burst132({...current,[flag]:1},1.11,d),0);
  assert.equal(f.burst132(w,1.07,d),f.recoil230(w,1.07-d))
 }
}
console.log('PASS 132 burst continuity, delayed shoulder, equip/reload isolation for five weapons')
`)(require,process)
