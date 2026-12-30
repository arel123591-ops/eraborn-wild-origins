const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={v3City};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const id of ['m1','m9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const g=ns.G,n=g.L.decks.length;
 for(const low of [false,true]){
  ns.S.set.batt=low;
  const sc=new T.Scene();f.v3City(g,sc);
  const info=sc.userData.street210;
  assert.equal(info.fascias138,low?0:Math.min(32,info.awnings));
  if(!low)assert(info.fascias138>0);
  assert.equal(g.L.decks.length,n);
  console.log('PASS 138 fascia count, collision isolation',id,low,info.fascias138)
 }
}
`)(require,process)
