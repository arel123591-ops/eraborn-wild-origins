const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={lens125,camera76,atmosphere170};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
assert(f.lens125(.26,false)<0);assert(f.lens125(.67,true)>f.lens125(.67,false));
assert(Math.abs(f.lens125(1,true))<1e-6);
const peaks=[];
for(const hz of [30,60,120]){
 const g={P:{hp:1,x:20,y:40,motion67:{serial:2,spd:0}},tf:{era:0,t:0},L:{},t:0};
 const state={sun:new T.DirectionalLight(),r:{toneMappingExposure:1},scene:new T.Scene()};
 let peak=0,dim=1;
 for(let i=0;i<hz*3;i++){
  g.t=i/hz;g.tf.t=g.t<1.25?g.t:-1;g.tf.era=g.t<.65?0:1;
  const cam=f.camera76(g,1/hz,0,false,true);
  peak=Math.max(peak,cam.zoom);
  state.sun.color.set(0xffffff);state.r.toneMappingExposure=1;
  f.atmosphere170(g,state,{},1/hz,1,false,false);
  dim=Math.min(dim,state.r.toneMappingExposure)
 }
 assert(dim<.99&&dim>.91);assert(state.r.toneMappingExposure>.998);
 assert(peak>1&&peak<4&&g.cam76.zoom<.01);peaks.push(peak);
 assert.equal(f.camera76(g,.01,1,false,true).zoom,0);
 assert.equal(f.camera76(g,.01,0,false,false).zoom,0);
 console.log('PASS 125',hz,'Hz peak zoom',peak,'min exposure',dim)
}
assert(Math.max(...peaks)-Math.min(...peaks)<.1)
`)(require,process)
