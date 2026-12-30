const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={contacts116,get VIS64(){return VIS64}};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
f.VIS64.strength.value=1;
for(const hz of [30,60,120]){
 const g={P:{x:0,y:0},tf:{era:0},t:0,en:[{type:'trooper',x:150,y:5},{type:'trooper',x:90,y:5,dead:true}]};
 const U={};for(const k of ['step145','other116','trail116'])U[k]={value:new T.Vector3(0,0,1)};
 for(let i=0;i<hz;i++){g.t=i/hz;g.P.x=g.t*180;f.contacts116(U,g,false)}
 const a=U.trail116.value,b=U.other116.value;
 assert(a.z>.5&&a.x<g.P.x&&b.x===150&&b.z>.6);
 g.en=[];for(let i=0;i<hz*2;i++){g.t+=1/hz;f.contacts116(U,g,false)}
 assert(a.z<.005&&b.z<.005);
 g.tf.era++;g.P.x=900;f.contacts116(U,g,false);assert(a.x===900&&!a.z);
 f.contacts116(U,g,true);assert(!b.z);
 console.log('PASS 116 grass',hz,'Hz trail, trooper, recovery, shift')
}
`)(require,process)
