const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={profiles153,get geo(){return V3G}};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
f.profiles153();const sight=f.geo.optic153;
assert.equal(sight.parameters.shapes.holes.length,1);
for(const geom of [sight,f.geo.band153,f.geo.base153]){
 assert(geom.attributes.position.array.every(Number.isFinite));geom.computeBoundingBox();
 assert(geom.boundingBox.max.y<=.56)
}
f.profiles153();assert.equal(sight,f.geo.optic153);
console.log('PASS 146 shared sight opening, collar and finite geometry')
`)(require,process)
