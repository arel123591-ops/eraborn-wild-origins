'use strict';
const fs=require('fs'),vm=require('vm'),T=require('../assets/vendor/three/three.min.js'),a=require('node:assert/strict');
const src=fs.readFileSync('src/sections/69-integration100.js','utf8');
const c=vm.createContext({THREE:T,window:{},SUNFOG:{dir:{},col:{x:.27,y:.26,z:.23}},VIS64:{strength:{value:1}},reduceMotion:false,unit77:x=>Math.max(0,Math.min(1,x))});
vm.runInContext(src,c);
const m=new T.MeshBasicMaterial(),v={sky:{material:m},sunDir:new T.Vector3(-.45,.62,.64).normalize(),sun:new T.DirectionalLight(),hemi:new T.HemisphereLight(),scene:new T.Scene()};
v.scene.fog=new T.FogExp2(0x8899cc,.0002);
const orig=v.sunDir.clone();c.photoSky142(m,v.sunDir);
const sh={...T.ShaderLib.basic,uniforms:{}};m.onBeforeCompile(sh);
a(sh.vertexShader.includes('ray142=mat3'));a(sh.fragmentShader.includes('diffuseColor.rgb=sky142'));a.equal(sh.uniforms.dir142.value,v.sunDir);
const frames=[];
function frame(t){
 const g={t,L:{}};c.solar142(g,v,{});v.sun.intensity=2;v.sun.color.set(0xffffff);v.scene.fog.density=.0002;c.sky95(g,v,{},{});c.bounce142(v);
 a(Math.abs(v.sunDir.length()-1)<1e-6);a.equal(v.sunDir.y,c.SUNFOG.dir.y);
 return {phase:m.userData.phase142.toArray(),dir:v.sunDir.toArray(),power:v.sun.intensity,color:v.sun.color.toArray(),fog:v.scene.fog.color.toArray()}
}
c.VIS64.strength.value=0;frames.push(frame(60));a.equal(frames[0].phase[3],0);
c.VIS64.strength.value=1;for(const t of [0,60,120,240])frames.push(frame(t));
a(frames[2].dir[1]<orig.y);a(frames[3].power<1);a.deepEqual(frames[1].color,frames[4].color);a.deepEqual(frames[1].fog,frames[4].fog);
c.reduceMotion=true;a.equal(frame(78).phase[2],0);
for(let i=0;i<5000;i++){const p=frame(i/20);a(p.power>0&&p.fog.every(Number.isFinite))}
a.deepEqual(frame(0).color,frames[1].color);
const yaw=c.skyYaw142('med',orig);a(Math.abs(yaw+Math.atan2(orig.z,orig.x)-181*Math.PI/128)<1e-6);a.equal(c.skyYaw142('storm',orig),0);
if(process.argv.includes('--json'))console.log(JSON.stringify({frames,yaw,code:vm.runInContext('skyCode142',c)}));
else console.log('PASS 14.2 sky hooks, dusk angle, night power, fog, reduced motion, 5000-frame drift check');
