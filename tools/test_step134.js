const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={breath134};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const hz of [30,60,120]){
 const b={};let peak=0;
 for(let i=0;i<hz*2;i++)peak=Math.max(peak,Math.abs(f.breath134(b,1/hz,1,false)));
 assert(peak>.8&&peak<1.18);
 for(let i=0;i<hz;i++)f.breath134(b,1/hz,0,false);
 assert(Math.abs(b.effort134-.426)<.002);
 assert.equal(f.breath134(b,1/hz,1,true),0);assert.equal(b.effort134,0)
}
console.log('PASS 134 breathing recovery and reset 30/60/120')
`)(require,process)
