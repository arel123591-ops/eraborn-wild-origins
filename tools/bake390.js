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
 const count=Math.max(96,Math.ceil(clip.duration*90));
 for(let i=0;i<count;i++){
  m.setTime(clip.duration*i/count);gl.scene.updateMatrixWorld(true);
  const hip=pos('Hips'),head=pos('neck'),axis=pos('RightUpLeg').sub(pos('LeftUpLeg')).normalize();axis.y=0;axis.normalize();
  const fw=new T.Vector3().crossVectors(axis,new T.Vector3(0,1,0)).normalize().multiplyScalar(sign),sp=head.sub(hip).normalize();
  const knees=['Left','Right'].map(s=>{let h=pos(s+'UpLeg'),k=pos(s+'Leg'),f=pos(s+'Foot');return k.clone().sub(h).angleTo(f.sub(k))});
  const thighs=['Left','Right'].map(s=>{let d=pos(s+'Leg').sub(pos(s+'UpLeg')).normalize();return Math.atan2(d.dot(fw),-d.y)});
  const shoulders=pos('RightShoulder').sub(pos('LeftShoulder')).normalize();
  rows.push([...thighs,...knees,Math.atan2(sp.dot(fw),Math.max(.1,sp.y)),Math.asin(T.MathUtils.clamp(shoulders.y,-1,1))].map(x=>Math.round(x*10000)/10000))
 }
 if(rows.flat().some(x=>!Number.isFinite(x)))throw Error(name);
 // Isolate one stride, using heel separation rather than matching arbitrary poses.
 const loop=['walk','run','shoot','stride','crouch'].includes(name);
 let samples=[];
 if(loop){
  const sep=rows.map(r=>r[0]-r[1]-.46*(r[2]-r[3]));
  const peaks=[];
  for(let i=1;i<count-1;i++)if(sep[i]>0&&sep[i]>=sep[i-1]&&sep[i]>sep[i+1]){
   if(peaks.length&&(i-peaks.at(-1))*clip.duration/count<.36){
    if(sep[i]>sep[peaks.at(-1)])peaks[peaks.length-1]=i
   }else peaks.push(i)
  }
  let start=sep.indexOf(Math.max(...sep)),period=count,best=-Infinity;
  for(let i=1;i<peaks.length;i++){
   const a=peaks[i-1],b=peaks[i],val=Math.min(sep[a],sep[b])-Math.min(...sep.slice(a,b));
   if(val>best){start=a;period=b-a;best=val}
  }
  // Pair the opposite leg with a half-stride offset. Cancel scan asymmetry.
  const at=i=>rows[(start+Math.round(((i+48)%48)*period/48))%count];
  for(let i=0;i<48;i++){
   const a=at(i),b=at(i+24);
   samples.push(a.map((v,j)=>+((v+(j<4?b[j^1]:j===4?b[j]:-b[j]))*.5).toFixed(4)))
  }
  console.log('cycle seconds',name,period*clip.duration/count)
 }else samples=Array.from({length:64},(_,i)=>rows[Math.round(i*(count-1)/63)]);
 out[name]={duration:Math.round(clip.duration*1000)/1000,rows:samples};
 console.log(name,clip.duration,samples.length)
}
fs.writeFileSync('src/sections/81-motion390-data.js','// Baked joint measurements from the 12 original GLB clips.\nconst MOT390='+JSON.stringify(out)+';\n')
})().catch(e=>{console.error(e);process.exitCode=1})
