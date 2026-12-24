// Real r128 GLTFLoader and mixer. Node texture stub (images verified separately).
const fs=require('fs'),assert=require('assert'),T=global.THREE=require('../assets/vendor/three/three.min.js');
global.self=global;global.navigator??={userAgent:'node'};global.window=global;
T.TextureLoader.prototype.load=function(url,ok){let t=new T.Texture();queueMicrotask(()=>ok(t));return t};
require('../assets/vendor/three/loaders/GLTFLoader.js');
(async()=>{
 let animated=0,models=0,skins=0;
 for(const f of fs.readdirSync('assets/era38').filter(f=>/\.(glb|json)$/.test(f))){
 const bytes=fs.readFileSync('assets/era38/'+f);
 const gl=await new Promise((ok,bad)=>new T.GLTFLoader().parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'',ok,bad));
 const bounds=new T.Box3().setFromObject(gl.scene);assert(Number.isFinite(bounds.min.x)&&!bounds.isEmpty());
 let sk;gl.scene.traverse(o=>{if(o.isSkinnedMesh)sk=o});
 if(f.endsWith('.json')){assert(sk);skins++}else models++;
 if(gl.animations.length){
 assert(sk);const m=new T.AnimationMixer(gl.scene),clip=gl.animations[0];m.clipAction(clip).play();
 const pose=()=>{gl.scene.updateMatrixWorld(true);return sk.skeleton.bones.flatMap(b=>b.matrixWorld.elements)};
 m.update(.001);let a=pose();m.update(clip.duration*.37);let b=pose();assert(b.every(Number.isFinite)&&a.some((x,i)=>Math.abs(x-b[i])>.00001));animated++;
 }
 console.log('PASS',f,gl.animations.length);
 }
 assert.deepStrictEqual([models,skins,animated],[29,4,12]);console.log('PASS',models,skins,animated)
})().catch(e=>{console.error(e);process.exitCode=1})
