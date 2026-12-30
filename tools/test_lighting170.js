'use strict';
const fs=require('fs'),vm=require('vm'),T=require('../assets/vendor/three/three.min.js'),a=require('node:assert/strict');
const read=k=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(f=>f.startsWith(k+'-')),'utf8');
const c=vm.createContext({window:{},THREE:T,VIS64:{strength:{value:1},wet:{value:0},moist156:{value:.45}},SUNFOG:{dir:{},col:{x:.25,y:.21,z:.17}},reduceMotion:false,FXLOW:false,clamp:(n,a,b)=>Math.min(b,Math.max(a,n)),unit77:n=>Number.isFinite(n)?Math.min(1,Math.max(n,0)):0,char541Finite:n=>Number.isFinite(n)?n:0});
vm.runInContext(read('65')+'\n'+read('69')+'\n'+read('77'),c);
const g={L:{},tf:{era:0},t:0},act={},v={sun:new T.DirectionalLight(),hemi:new T.HemisphereLight(),sky:{material:new T.MeshBasicMaterial()},sunDir:new T.Vector3(-.55,.72,-.42).normalize(),scene:new T.Scene(),r:{}};
v.scene.fog=new T.FogExp2(0x8899cc,.0002);v.scene.userData.lamps170={};c.photoSky142(v.sky.material,v.sunDir);
function frame(t,q=1,inside=false,reduce=false,dt=1/60){
 g.t=t;c.VIS64.strength.value=q;c.solar142(g,v,act);
 v.r.toneMappingExposure=1;v.sun.color.set(0xffffff);v.sun.intensity=2;v.scene.fog.density=.0002;
 c.sky95(g,v,{},act);c.bounce142(v);c.atmosphere170(g,v,act,dt,q,inside,reduce);
 const r=c.report170();a(Object.values(r).every(Number.isFinite));return r
}
g.tf.era=1;a(frame(0).light>0);g.tf.era=0;const day=frame(0);a.equal(day.light,0);a(day.rays>0);
const dusk=frame(60);a(dusk.light>0&&dusk.rays>day.rays);
const night=frame(120);a(night.light>dusk.light&&night.rays===0);a(v.scene.userData.lamps170.visible);
a.equal(frame(120,1,true).haze,0);a.equal(frame(120,0).light,0);a.equal(v.sky.material.userData.grade170.value,0);a(!v.scene.userData.lamps170.visible);
g.tf.era=1;a(frame(40).shift>0);a.equal(frame(40,1,false,true).shift,0);
g.tf.era=0;for(let i=0;i<61;i++)frame(45);a.equal(c.report170().shift,0);
g.snipe=true;a.equal(frame(60).light,0);g.snipe=false;
for(const hz of [30,60,120]){
 frame(0,0);for(let j=0;j<hz;j++)frame(120,1,false,false,1/hz);
 a(Math.abs(c.report170().adapt-(1+.055*(1-Math.exp(-3.4))))<1e-6)
}
frame(0);const hemi=v.hemi.color.clone(),radius=v.sun.shadow.radius;
for(let i=0;i<2400;i++)frame(i*.1);frame(0);
a(v.hemi.color.equals(hemi));a.equal(v.sun.shadow.radius,radius);
a(read('38').includes('atmosphere170(g,V3'));a(read('29').includes("tg('air170'"));a(read('05').includes('air170:true'));
console.log('PASS 17.0 day, twilight, night, indoor isolation, battery, scope, era reset, reduced motion, 30/60/120 Hz adaptation, 2400 cycle steps');
v.scene.userData.mirror88={};
v.bloom={threshold:.99,strength:.30,enabled:false};
v.sharp={uniforms:{city90:{value:0}}};
frame(120);
a(v.bloom.threshold<.99&&v.bloom.strength>.30&&!v.bloom.enabled);
a(v.sharp.uniforms.city90.value>0);
delete v.scene.userData.mirror88;
frame(120);a.equal(v.sharp.uniforms.city90.value,0);
a.equal(v.bloom.threshold,.99);a.equal(v.bloom.strength,.30);
console.log('PASS 89/90 city bloom, disabled pass and grade restoration');
