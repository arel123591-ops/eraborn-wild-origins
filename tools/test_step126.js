const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={weatherSurface101};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const kind of ['walk','road','metal','paint']){
 const m=new T.MeshStandardMaterial();f.weatherSurface101(m,kind);
 const sh={...T.ShaderLib.standard,uniforms:{}};m.onBeforeCompile(sh);
 assert.equal(sh.fragmentShader.includes('groove126'),kind==='walk'||kind==='road')
}
console.log('PASS 126 concrete/asphalt and material isolation')
`)(require,process)
