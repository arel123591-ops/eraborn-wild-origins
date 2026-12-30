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
 for(let i=0;i<hz;i++)sample(240);
 const q=b.balance105;assert(q.lean>.97);
 let peak=0;for(let i=0;i<hz/2;i++){sample(0);peak=Math.max(peak,q.load)}
 peaks.push(peak);assert(peak>.48&&q.load<.05);
 sample(0,1);assert(q.stock>.98&&q.delay>0);sample(0);assert(q.stock<1);
 st.hit=true;st.from105=-Math.PI/2;sample(0);assert(q.roll<-.99);
 sample(0);assert(q.roll>-.99);st.hit=false;sample(0);
 st.hit=true;st.from105=Math.PI/2;sample(0);assert(q.roll>.99);st.hit=false;
 st.land=1;sample(0);assert.equal(q.recover,1);sample(0);assert(q.recover<1);st.land=0;
 st.trooper98=true;st.cover105=-1;st.bend=.78;
 for(let i=0;i<hz;i++)sample(0);assert(q.cover<-.75);
 st.cover105=1;for(let i=0;i<hz;i++)sample(0);assert(q.cover>.75);
 st.script105=true;sample(0);assert(!q.cover&&!q.roll&&!q.lean&&!q.recover);
 st.script105=false;st.bend=0;sample(0,1);m.simSerial++;sample(0);
 assert(!q.stock&&!q.delay&&!q.load);assert(hero.position.length()===0);
 console.log('PASS 105',hz,'Hz, braking peak',peak.toFixed(4),'landing, stock, hit sides, cover, reset')
}
assert(Math.max(...peaks)-Math.min(...peaks)<.01);
`)(require,process)
