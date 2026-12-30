const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={glass71};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const m=new T.MeshStandardMaterial();f.glass71(m);
const sh={...T.ShaderLib.standard,uniforms:{}};m.onBeforeCompile(sh);
for(const key of ['plane127<dist110','shade127','leg127','uGlass71>.72','wall110'])assert(sh.fragmentShader.includes(key));
console.log('PASS 127 interior parallax, quality and wall guards')
`)(require,process)
