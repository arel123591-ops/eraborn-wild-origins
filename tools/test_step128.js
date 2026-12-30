const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={follow128,cant69};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const hz of [30,60,120]){
 assert.equal(f.follow128(1/hz,0,.52),1);
 assert(Math.abs((1-f.follow128(1/hz,0,0))**(hz/10)-Math.exp(-3.6))<1e-6);
 for(const key of ['darts','shotgun','smg','launcher']){
  const roll=p=>f.cant69(key,{key,loading:true,progress:p},0);
  assert.equal(roll(0),0);assert.equal(roll(1),0);assert(roll(.78)>roll(.6))
 }
}
console.log('PASS 128 insert tracking, grip release and seating at 30/60/120 Hz')
`)(require,process)
