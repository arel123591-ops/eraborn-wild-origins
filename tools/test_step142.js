const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={photoSky142};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const m=new T.MeshBasicMaterial(),sh={...T.ShaderLib.basic,uniforms:{}};
f.photoSky142(m,new T.Vector3());m.onBeforeCompile(sh);
assert(sh.fragmentShader.includes('highDeck142'));assert(sh.fragmentShader.includes('phase142.w>.54'));
assert.equal(sh.uniforms.phase142.value,m.userData.phase142);
console.log('PASS 142 dynamic high cloud and quality guard')
`)(require,process)
