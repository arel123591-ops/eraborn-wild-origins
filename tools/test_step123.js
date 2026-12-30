const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={ruins260,ruinFrame260};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const s={gw:220,ax:500,y0:620,era:[[],[]]},g={tf:{s,site:'rome',t:-1,era:0},m:{seed:7}};
const mesh=f.ruins260(g),parts123=mesh.geometry.attributes.part26;
let braces=0,leaves=0;for(let i=0;i<parts123.count;i++){if(parts123.getX(i)===8)braces++;if(parts123.getX(i)===1)leaves++}
assert.equal(braces,144);assert(leaves>0);
const take123=()=>mesh;
ns.S.set.batt=false;f.ruinFrame260(g,take123,0,false);assert.equal(mesh.geometry.drawRange.count,mesh.userData.resting);
g.tf.era=1;f.ruinFrame260(g,take123,1,false);assert.equal(mesh.material.uniforms.clock26.value.y,1);
f.ruinFrame260(g,take123,2,true);assert.equal(mesh.geometry.drawRange.count,mesh.userData.primary);
console.log('PASS 123 six supports, growth, era and low-detail ranges')
`)(require,process)
