const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={papers147};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const d={papers147:0,case190:0,dead65:false,top:34,hw:3,hd:1,x:10,y:80};
const s={near:{d},files:[{got:false}]},view={blocks:new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),2),revision:1};
const mat=view.blocks.instanceMatrix;const before=mat.version;
for(let i=0;i<60;i++)f.papers147(s,view,.4+i/110);
assert.equal(mat.version-before,1);view.revision++;f.papers147(s,view,.95);assert.equal(mat.version-before,2);
f.papers147(s,view,0);assert.equal(mat.array[13],46);
console.log('PASS 150 one upload flag for 60 fully lifted frames, revision and reset')
`)(require,process)
