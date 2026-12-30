const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={roll149,camera76};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
assert.equal(f.roll149(0,false),0);assert.equal(f.roll149(1,true),0);
assert(f.roll149(.25,true)*f.roll149(.25,false)<0);
for(const hz of [30,60,120]){
 const g={P:{hp:10,motion67:{serial:2}},tf:{t:0},t:0};
 let peak=0;
 for(let i=0;i<hz;i++){g.t=g.tf.t=i/hz;peak=Math.max(peak,Math.abs(f.camera76(g,1/hz,0,false,true).roll))}
 assert(peak>.001&&peak<.02);assert.equal(f.camera76(g,1/hz,1,false,true).roll,0)
}
console.log('PASS 149 opposing temporal roll, 30/60/120 and ADS reset')
`)(require,process)
