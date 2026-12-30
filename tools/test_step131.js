const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={pivot131};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const hz of [30,60,120]){
 for(const sign of [-1,1]){
  const q={},dt=1/hz;
  f.pivot131(q,3,dt,1,true);
  for(let i=1;i<=hz;i++)f.pivot131(q,(3+sign*3*i*dt+Math.PI*3)%(Math.PI*2)-Math.PI,dt,1);
  assert(Math.abs(q.bank131-sign*2/3)<.001);
  for(let i=0;i<hz;i++)f.pivot131(q,q.yaw131,dt,0);
  assert(Math.abs(q.trail131)<.001);
  assert.equal(f.pivot131(q,q.yaw131+2,dt,1),0)
 }
}
console.log('PASS 131 mirrored turn, wrap, decay, camera cut at 30/60/120')
`)(require,process)
