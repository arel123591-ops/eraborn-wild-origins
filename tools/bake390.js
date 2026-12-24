// Extract motion from the original clips using the bundled engine, without textures or root motion.
const fs=require('fs'),T=global.THREE=require('../assets/vendor/three/three.min.js');
global.self=global;global.navigator??={userAgent:'node'};global.window=global;
T.TextureLoader.prototype.load=function(url,ok){let t=new T.Texture();queueMicrotask(()=>ok(t));return t};
require('../assets/vendor/three/loaders/GLTFLoader.js');
const names=['walk','run','stop','shoot','reload','roll','vault','counter','stride','hit','crouch','stumble'];
(async()=>{const out={};
for(const name of names){
 const b=fs.readFileSync('assets/era38/'+name+'.glb');
 const gl=await new Promise((ok,bad)=>new T.GLTFLoader().parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'',ok,bad));
 const pos=n=>gl.scene.getObjectByName(n).getWorldPosition(new T.Vector3()),rows=[];
 gl.scene.updateMatrixWorld(true);
 const side=pos('RightUpLeg').sub(pos('LeftUpLeg')).normalize(),facing=new T.Vector3().crossVectors(side,new T.Vector3(0,1,0)),toe=pos('LeftToeBase').sub(pos('LeftFoot'));
 const sign=facing.dot(toe)<0?-1:1;
 const m=new T.AnimationMixer(gl.scene),clip=gl.animations[0],a=m.clipAction(clip);a.setLoop(T.LoopOnce,1);a.clampWhenFinished=true;a.play();
 for(let i=0;i<48;i++){
  m.setTime(clip.duration*i/48);gl.scene.updateMatrixWorld(true);
  const hip=pos('Hips'),head=pos('neck'),axis=pos('RightUpLeg').sub(pos('LeftUpLeg')).normalize();axis.y=0;axis.normalize();
  const fw=new T.Vector3().crossVectors(axis,new T.Vector3(0,1,0)).normalize().multiplyScalar(sign),sp=head.sub(hip).normalize();
  const knees=['Left','Right'].map(s=>{let h=pos(s+'UpLeg'),k=pos(s+'Leg'),f=pos(s+'Foot');return k.clone().sub(h).angleTo(f.sub(k))});
  const thighs=['Left','Right'].map(s=>{let d=pos(s+'Leg').sub(pos(s+'UpLeg')).normalize();return Math.atan2(d.dot(fw),-d.y)});
  const shoulders=pos('RightShoulder').sub(pos('LeftShoulder')).normalize();
  rows.push([...thighs,...knees,Math.atan2(sp.dot(fw),Math.max(.1,sp.y)),Math.asin(T.MathUtils.clamp(shoulders.y,-1,1))].map(x=>Math.round(x*10000)/10000))
 }
 if(rows.flat().some(x=>!Number.isFinite(x)))throw Error(name);
 // Phase alignment for locomotion. Find a repeated leg pose, avoiding an abrupt loop at export boundary.
 let start=0,end=rows.length;
 if(['walk','run','shoot','reload','stride','crouch'].includes(name)){
  start=rows.slice(0,12).reduce((k,r,i)=>r[0]>rows[k][0]?i:k,0);
  let score=Infinity;for(let i=start+12;i<rows.length;i++){let d=rows[i].slice(0,4).reduce((s,x,j)=>s+(x-rows[start][j])**2,0);if(d<score){score=d;end=i}}
 }
 const samples=rows.slice(start,end);out[name]={duration:Math.round(clip.duration*1000)/1000,rows:samples};
 console.log(name,clip.duration,samples.length)
}
fs.writeFileSync('src/sections/81-motion390-data.js','// Baked joint measurements from the 12 original GLB clips.\nconst MOT390='+JSON.stringify(out)+';\n')
})().catch(e=>{console.error(e);process.exitCode=1})
