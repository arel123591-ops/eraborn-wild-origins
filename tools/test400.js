// Reuse the real assembled-game DOM test harness through initialisation.
// Test actual Three.js transforms and source curve selection, no WebGL renderer.
const fs=require('fs');let prefix=fs.readFileSync('tools/test_rig26.js','utf8').split("if(process.argv[2]==='--rig'){")[0];
prefix=prefix.replace("vm.runInContext(script.replace(","vm.runInContext(script.replace('goTitle();requestAnimationFrame(frame);','window.qa400={motion390,select390,sample390,MOT390,film400,prop400,freeProps400,setLoader:f=>{assetLoad44=f}};goTitle();requestAnimationFrame(frame);').replace(");
new Function('require','process',prefix+`
const api=c.qa400;
const M=api.MOT390;assert.equal(Object.keys(M).length,12);
for(const name of Object.keys(M)){let a=new Float32Array(6);for(let i=-10;i<100;i++){api.sample390(name,i/34,a,true);assert(a.every(Number.isFinite))}}
const seen=new Set(),hero=ns.v3Hero(),B=hero.userData.bl,mo={spd:100,vx:100,vz:0,ph:0,d:1,simSerial:1,simPhase:0,gr:0};
ns.S.set.batt=false;
for(const [speed,st,rk] of [[100,{aim:1},0],[230,{aim:1},0],[230,{aim:1},.8],[230,{aim:1,reload:1},0],[100,{aim:1,bend:.85},0],[230,{aim:1,dash:1},0],[100,{aim:1,air:1},0],[0,{aim:1,land:1},0]]){
 mo.spd=mo.vx=speed;
 for(let i=0;i<60;i++){mo.simPhase=i/60; c.rig26.v3AnimHuman2(hero,mo,1/60,i/60,0,rk,1,st);hero.updateMatrixWorld(true);hero.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)));assert.equal(mo.ph,mo.simPhase);if(B.clip390)seen.add(B.clip390.name)}
}
for(const n of ['walk','run','shoot','reload','crouch','roll','vault'])assert(seen.has(n),n);
assert(B.clip390.weight>=0&&B.clip390.weight<=.52);
ns.S.set.batt=true;c.rig26.v3AnimHuman2(hero,mo,.016,1,0,0,1,{});assert.equal(B.clip390.weight,0);
assert.equal(api.film400({site:'Rome'}),'rome');assert.equal(api.film400({site:'Giza'}),'egypt');assert.equal(api.film400({tf:'nazca'}),'archive');assert.equal(api.film400({site:'city'}),null);
ns.S.set.batt=false;ns.S.set.photo=true;h.profile80(2);
ns.V3.scene=new T.Scene();T.GLTFLoader=function(){};
let pending;api.setLoader((url,ok)=>{pending=ok;assert(url.endsWith('key.glb'))});
const parent=new T.Group();ns.V3.scene.add(parent);api.prop400(parent,'key',[3,4,5],[1,2,3]);
assert(pending);const make=()=>{let scene=new T.Group(),geo=new T.BoxGeometry(1,2,3),mat=new T.MeshStandardMaterial(),freed=0;geo.addEventListener('dispose',()=>freed++);scene.add(new T.Mesh(geo,mat));return {scene,freed:()=>freed}};
const a400=make();pending(a400);assert.equal(parent.children.length,1);const sz400=new T.Box3().setFromObject(parent).getSize(new T.Vector3());assert(sz400.distanceTo(new T.Vector3(3,4,5))<.00001);
api.freeProps400(parent);assert.equal(a400.freed(),1);assert.equal(parent.children.length,0);
api.prop400(parent,'key',[3,4,5],[0,0,0]);parent.parent.remove(parent);const b400=make();pending(b400);assert.equal(b400.freed(),1);assert.equal(parent.children.length,0);
console.log('PASS 40 source curves, real proxy transforms, action selection, authoritative phase, battery fallback and film routing');
for(const hz of [30,60,120]){
 const step=1/hz,state={key:'smg',shot:2,seq:1};
 const pose={aim:1,handling42:state};
 mo.spd=mo.vx=0;mo.simSerial++;
 const sample=(t)=>c.rig26.v3AnimHuman2(hero,mo,step,t,0,0,1,pose);
 for(let j=hz;j<=2*hz;j++)sample(j/hz);
 sample(2+1/30);
 const impulse=B.shot42;
 assert(impulse>.19&&impulse<.24,impulse);
 sample(2+1/30);assert.equal(B.shot42,impulse);
 state.loading=true;sample(2+.05);assert.equal(B.shot42,0);
 state.loading=false;state.key='shotgun';sample(2+.06);assert(B.shot42>impulse);
 mo.simSerial++;sample(2+.08);assert.equal(B.shot42,0);
 sample(2.4);assert.equal(B.shot42,0);
 const boss={userData:{hum:hero}},e={type:'koko'},game={tf:{warnT:0,phase:2}};
 const direct=c.__DIRECT26;
 direct.boss260(game,e,boss,0);game.tf.warnT=1;
 for(let j=1;j<=hz/10;j++){sample(3+j/hz);direct.boss260(game,e,boss,j/hz)}
 assert(Math.abs(B.threat300-(1-Math.exp(-1.8)))<1e-6);
 game.tf.warnT=0;
 for(let j=1;j<=hz;j++){sample(4+j/hz);direct.boss260(game,e,boss,.1+j/hz)}
 assert(B.threat300<.001);assert(Number.isFinite(hero.userData.chest.rotation.x));
}
console.log('PASS 42 assembled hero impulses, repeat sampling, cancellation, Koko windup and release at 30/60/120 Hz');
`)(require,process)
