const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={capture88};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(60,1,1,1500);
cam.position.set(1,30,10);cam.lookAt(1,0,0);
const mirror=sc.userData.mirror88={road:{visible:true},tex:{},vp:{value:new T.Matrix4()},mix:{}};
let calls=0;
const r={getRenderTarget:()=>null,setRenderTarget(){},clear(){},render(){calls++},shadowMap:{autoUpdate:true}};
const run=t=>f.capture88(T,r,sc,cam,t,true,true);
for(let i=0;i<=1000;i+=100)run(i);
assert.equal(calls,6);cam.position.x++;run(1100);assert.equal(calls,7);
cam.zoom=2;cam.updateProjectionMatrix();run(1200);assert.equal(calls,8);
assert.equal(mirror.rt.width,192);assert(mirror.road.visible);
console.log('PASS 130 mobile reflection 6 of 11 stationary captures, translation and zoom refresh')
`)(require,process)
