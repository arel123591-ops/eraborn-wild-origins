const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u110={bays110,runoff110,ridge71,radiance98,exhaust110,throttle110,mulberry};window.cap88=');
new Function('require','process',prefix+`
const f=c.u110;
let suites=0;
for(let seed=1;seed<=80;seed++){
 const w=4+seed%17,h=3+seed%6,b=f.bays110(w,h,f.mulberry(seed));
 assert.deepEqual(b,f.bays110(w,h,f.mulberry(seed)));
 for(let i=0;i<b.length;i++){
  assert([1,2,4].includes(b[i]));
  if(b[i]===4)suites++;
  if(i%w)assert(!((b[i]|b[i-1])===5||b[i]===2&&b[i-1]===2));
  if(i>=w)assert((b[i]|b[i-w])!==5)
 }
}
assert(suites>100);
const p=[];for(let x=0;x<24;x++)for(let j=0;j<=5;j++)p.push(x,100*j+x%4,j);
const sum=()=>p.reduce((a,b)=>a+b,0),before=sum();
assert(f.runoff110(p,0,24,5,4)>0);assert(Math.abs(sum()-before)<.01);
for(const compact of [false,true]){
 const start=performance.now();
 for(let i=0;i<10;i++){
  const m=f.ridge71(T,{w:7200,h:4300},'alpine',i,compact);
  assert(m.geometry.attributes.color.array.every(Number.isFinite));
  m.geometry.dispose();m.material.dispose()
 }
 console.log('Ridge mean ms',compact,(performance.now()-start)/10)
}
const boss=new T.Group();f.exhaust110(boss,1.9);const jet=boss.userData.jet110;
assert(jet.geometry.attributes.position.array.every(Number.isFinite));
f.throttle110(boss.userData,{st:'strafe'},0,false);assert(jet.scale.y>jet.scale.x);
f.throttle110(boss.userData,{cloak:true},0,false);assert(!jet.visible);
f.throttle110(boss.userData,{},0,true);assert(!jet.visible);
const rgba=new Uint8Array(8*4*4);rgba[4*(8*3+4)]=255;
const tex=f.radiance98(T,rgba,8,4,new T.Vector3(1,0,0),0,0,0);
assert.equal(tex.image.data[0],T.DataUtils.toHalfFloat(1));tex.dispose();
console.log('PASS 110 facade constraints, conservation, ridge, exhaust gates, panorama rotation');
`)(require,process)
