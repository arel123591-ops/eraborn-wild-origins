const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={env140,lightMaterial102,refocus135};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
assert(Math.abs(f.refocus135({aim:1,ads140:0},.3,false,false))>.9);
assert.equal(Math.abs(f.refocus135({aim:1,ads140:1},.3,false,false)),0);
let writes=0;const watch={set envMapIntensity(v){this.val=v;writes++}};
const field={map:{value:null},materials:[[watch,2]]};
for(let j=0;j<120;j++)f.env140(field,1);
assert.equal(writes,1);f.env140(field,.4);assert.equal(watch.val,.8);
const added={};field.materials.push([added,3]);f.env140(field,.4);assert(Math.abs(added.envMapIntensity-1.2)<1e-6);
const mat=new T.MeshStandardMaterial(),sh={...T.ShaderLib.standard,uniforms:{}};
f.lightMaterial102(mat,'road',field);mat.onBeforeCompile(sh);
for(const token of ['if(gain102>0.)','if(night102>0.)','if(rain102>0.)'])assert(sh.fragmentShader.includes(token));
console.log('PASS 140 one write in 120 static updates, material insertion and light gates')
`)(require,process)
