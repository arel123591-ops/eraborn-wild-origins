const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={ridge71};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const low of [true,false]){
 const a=f.ridge71(T,{w:2800,h:1800},'alpine',733,low).geometry;
 const b=f.ridge71(T,{w:2800,h:1800},'alpine',733,low).geometry;
 assert.equal(a.index.array.BYTES_PER_ELEMENT,2);
 assert.equal(a.index.count,low?8640:34560);
 assert.equal(a.attributes.position.count,low?1728:6400);
 for(const name of ['position','normal','color']){
  const v=a.attributes[name].array;
  assert(v.every(Number.isFinite));assert.deepEqual(v,b.attributes[name].array);
  assert.notEqual(v.buffer,b.attributes[name].array.buffer)
 }
 assert(a.index.array.every(x=>x<a.attributes.position.count));
 console.log('PASS 115 bounded buffers, deterministic isolated geometry',low,a.index.count)
}
`)(require,process)
