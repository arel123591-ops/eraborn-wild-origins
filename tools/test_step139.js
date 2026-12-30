const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={tell139,boss260};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const st of ['wind','mortar','claw']){
 const sample=t=>f.tell139({st,cd:t,stT:t});
 assert.equal(sample(.4),0);assert.equal(sample(.19),.5);assert.equal(sample(0),1)
}
assert.equal(f.tell139({st:'charge',stT:0}),0);
for(const type of ['hammer','crab']){
 const obj=new T.Group(),e={type,hp:100,max:100,st:type==='hammer'?'wind':'mortar',stT:.01,cd:.01};
 f.boss260({},e,obj,0);assert(obj.userData.wind139>.99);
 e.st='walk';for(let i=1;i<=60;i++)f.boss260({},e,obj,i/60);
 assert(obj.userData.wind139<.001)
}
console.log('PASS 139 windup timing and boss recovery')
`)(require,process)
