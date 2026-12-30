const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={papers147,furniture190};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const vertical of [true,false])for(const broken of [true,false]){
 const d={case190:0,dead65:broken,top:38,x:150,y:170,hw:vertical?20:55,hd:vertical?55:20,hp65:4,max65:5,id65:1,furn:'table'};
 const s={near:{d},files:[{got:false}]},view={blocks:new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),50)};
 f.furniture190(s,d,0,view.blocks,(m,i,x,y,z)=>m.setMatrixAt(i,new T.Matrix4().makeTranslation(x,y,z)),true);
 const buf=view.blocks.instanceMatrix.array,base=buf.slice(),off=d.papers147*16+13;
 f.papers147(s,view,.6);assert(Math.abs(buf[off]-base[off]-4)<.001);
 f.papers147(s,view,0);assert.deepEqual(buf,base)
}
console.log('PASS 147 table, counter orientation, broken cover and cancel restoration')
`)(require,process)
