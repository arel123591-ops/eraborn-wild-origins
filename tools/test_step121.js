const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={roll121};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const run of [0,.5,1]){
 assert(f.roll121(.055,run)>0);assert(f.roll121(.386-.064*run,run)<0);
 assert(Math.abs(f.roll121(-.00001,run)-f.roll121(.00001,run))<.0001);
 for(const hz of [30,60,120]){
  let peak=0;
  for(let i=0;i<hz;i++){
   const q=f.roll121(i/hz,run);
   assert(Math.abs(q-f.roll121(i/hz+2,run))<1e-6);peak=Math.max(peak,-q)
  }
  assert(peak>.14&&peak<.28)
 }
}
console.log('PASS 121 continuous heel contact and toe-off, walk, jog, sprint')
`)(require,process)
