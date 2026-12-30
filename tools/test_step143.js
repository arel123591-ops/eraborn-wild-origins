const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={street156};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const k of ['road','walk']){
 const m=new T.MeshStandardMaterial(),sh={...T.ShaderLib.standard,uniforms:{}};
 f.street156(m,k,false);m.onBeforeCompile(sh);
 assert.equal(sh.fragmentShader.includes('crest143'),k==='road');
 assert.equal(sh.fragmentShader.includes('meniscus143'),k==='road')
}
console.log('PASS 143 rain ring and wet edge material routing')
`)(require,process)
