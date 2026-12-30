const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={sidestep148};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const p={x:0,y:0,angle:0},q={x:14,y:0,angle:Math.PI},people=[p,q];
assert(f.sidestep148(p,people)>0&&p.pace148<.5);assert(f.sidestep148(q,people)>0);
q.y=8;assert(f.sidestep148(p,people)<0);
q.x=-1;assert.equal(f.sidestep148(p,people),0);assert.equal(p.pace148,1);
q.x=65;assert.equal(f.sidestep148(p,people),0);
console.log('PASS 148 opposite traffic, passing side, rear and distance guards')
`)(require,process)
