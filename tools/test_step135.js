const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={refocus135,expression73};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const fox of [false,true]){
 const frame=.3/(fox?1.24:.91);
 assert(f.refocus135({},frame,fox,false)<-.95);
 for(const key of ['aim','hit','reload'])assert.equal(Math.abs(f.refocus135({[key]:1},frame,fox,false)),0);
 assert.equal(f.refocus135({},frame,fox,true),0)
}
const eye=new T.Group();eye.userData.openY=1;eye.add(new T.Group(),new T.Group());
f.expression73({eyes:[eye]},{threat300:1,land67:1,aim:1,hit:1},1,1,.3);
assert(eye.scale.y>=.12&&eye.scale.y<=1);
console.log('PASS 135 bounded eyelids and gaze suppression')
`)(require,process)
