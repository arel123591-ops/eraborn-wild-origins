const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={vault145};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const climb={climb67:1,air67:1},jump={air67:1};
assert.equal(f.vault145(climb,.25,310,false),.135);assert.equal(f.vault145(climb,.75,-310,false),-.135);
assert.equal(f.vault145(jump,0,0,false),0);assert(f.vault145(jump,0,-90,false)<0);
assert.equal(f.vault145(climb,.25,300,true),0);
assert(Math.abs(f.vault145(climb,.999999,0,false))<.00001);
console.log('PASS 145 climb cycle, ascent, apex, descent and suppression')
`)(require,process)
