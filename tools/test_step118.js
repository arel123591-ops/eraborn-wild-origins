const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={districtLight102};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const id of ['m1','m2','m3','m4','m6','m7','m8','m9']){
 ns.start(ns.M.findIndex(m=>m.id===id));tick(2);
 const L=ns.G.L,U=L.urb,field=f.districtLight102(T,L,U,id),data=field.map.value.image.data;
 for(const x of [U.gallery100.west,U.gallery100.east]){
  const i=4*(Math.floor(130/L.h*256)*256+Math.floor(x/L.w*256));
  assert(data[i+3]>=43);
 }
 assert(data.some((x,i)=>i%4===3&&x===0));
 field.map.value.dispose()
}
console.log('PASS 118 gallery roof height and clear sky texels, eight districts')
`)(require,process)
