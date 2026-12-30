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
 const a=b.balance105.carry109;
 for(let i=0;i<hz;i++)sample(240);
 sample(0,1);assert(a.recoil>0&&a.rot.angleTo(new T.Quaternion())>.0001);
 for(let i=0;i<hz;i++)sample(0);
 assert(a.recoil<.002);
 st.trooper98=true;st.cover105=-1;st.bend=.78;
 for(let i=0;i<hz;i++)sample(0);assert(a.shelter<-.7);
 st.cover105=1;sample(0);assert(a.shelter<0);
 for(let i=0;i<hz;i++)sample(0);assert(a.shelter>.7);
 st.land=1;sample(0);assert(a.compression>0);st.land=0;
 st.hit=true;st.from105=.9;sample(0);assert(a.rot.x<0);
 assert(Math.abs(a.rot.length()-1)<1e-6);
 st.script105=true;sample(0);assert.equal(a.rot.w,1);assert.equal(a.shelter,0);
 assert.equal(hero.position.length(),0);
 console.log('PASS 109',hz,'Hz recoil, compression, cover crossover, hit, reset')
}
`)(require,process)
