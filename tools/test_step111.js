// Exercise the assembled Three.js joint hierarchy and pose state.
const fs=require('fs');
const prefix=fs.readFileSync('tools/test_rig26.js','utf8').split("if(process.argv[2]==='--rig'){")[0];
new Function('require','process',prefix+`
const peaks=[];
for(const hz of [30,60,120]){
 const hero=ns.v3Hero(),u=hero.userData,b=u.bl,dt=1/hz;
 const m={vx:0,vz:0,spd:0,simPhase:.13,simSerial:1,gr:0,d:0},st={aim:1};
 let time=0;
 function sample(speed,kick=0){
  m.vx=speed;m.spd=Math.abs(speed);m.d=m.spd*dt;time+=dt;
  c.rig26.v3AnimHuman2(hero,m,dt,time,0,kick,1,st);
  hero.updateMatrixWorld(true);
  for(const o of [u.torso,u.chest,u.head,u.pelvis,...u.legs.flat()])assert(o.matrixWorld.elements.every(Number.isFinite));
  return b.balance105
 }
 sample(0);
 const q=b.balance105;
 m.vz=240;
 for(let i=0;i<hz;i++)sample(0);
 m.vz=-240;
 let peak=0;
 for(let i=0;i<hz;i++){sample(0);peak=Math.max(peak,q.cut111)}
 assert(peak>.68&&Math.abs(q.shift111)<.01);peaks.push(peak);
 m.vz=240;sample(0);assert(q.cut111<0);
 st.script105=true;sample(0);assert.equal(q.shift111,0);
 console.log('PASS 111',hz,peak)
}
assert(Math.max(...peaks)-Math.min(...peaks)<.08)
`)(require,process)
