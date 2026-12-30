const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={face73Material};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const id of ['m_hero','m_koko']){
 const mat=new T.MeshStandardMaterial(),sh={...T.ShaderLib.standard,uniforms:{}};
 f.face73Material(mat,id);mat.onBeforeCompile(sh);
 assert.equal(sh.fragmentShader.includes('comb141'),id==='m_koko');
 assert.equal(sh.fragmentShader.includes('ridge141'),id==='m_hero');
 assert(sh.fragmentShader.includes('footprint62'))
}
console.log('PASS 141 shark hide and fox fibre isolation')
`)(require,process)
