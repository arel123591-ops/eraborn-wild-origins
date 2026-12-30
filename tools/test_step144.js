const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={v3Grass};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const grass=f.v3Grass(new T.Scene(),{L:{}},{bg:['#776655','#779966']},.08);
const sh={...T.ShaderLib.standard,uniforms:{}};
grass.children[0].material.onBeforeCompile(sh);
assert(sh.vertexShader.includes('wakeSq144>1.'));assert(sh.vertexShader.includes('relax144'));
assert(sh.uniforms.step145&&sh.uniforms.trail116);
console.log('PASS 144 wind and wake on existing grass tiles')
`)(require,process)
