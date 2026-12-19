/* 6.7: authoritative displacement-driven locomotion. Mission-local state only.
   No new assets, collision shape, input controls, ammo, save or reward data. */
function motion67Finite(v,f=0){return Number.isFinite(v)?v:f}
function motion67Clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function motion67Mix(a,b,k){return a+(b-a)*k}
function motion67Rate(dt,r){return 1-Math.exp(-Math.max(0,Math.min(.1,motion67Finite(dt)))*r)}
function motion67Wrap(p){return ((motion67Finite(p)%2)+2)%2}
function motion67Stride(speed,scale=1,bend=0){
 scale=Math.max(.1,motion67Finite(scale,1));const v=Math.max(0,motion67Finite(speed))/scale;
 return motion67Clamp(40+v*.28,40,120)*scale*(1-.32*motion67Clamp(motion67Finite(bend),0,1))
}
function motion67Stick(distance){return motion67Clamp((motion67Finite(distance)-6)/46,0,1)}
function motion67Steer(P,v,speed,dt){
 if(!Number.isFinite(dt)||dt<=0)return;
 let x=motion67Finite(v?.x),y=motion67Finite(v?.y),l=Math.hypot(x,y);
 if(l>1){x/=l;y/=l;l=1}
 speed=Math.max(0,motion67Finite(speed));const tx=x*speed,ty=y*speed;
 const vx=motion67Finite(P.vx),vy=motion67Finite(P.vy);
 // Preserve top speed and all ability modifiers; ease response and brake slightly faster.
 const rate=l<.015?14.5:(vx*tx+vy*ty<0?13:10.9),k=motion67Rate(dt,rate);
 P.vx=motion67Mix(vx,tx,k);P.vy=motion67Mix(vy,ty,k);
 if(l<.015&&Math.hypot(P.vx,P.vy)<.6)P.vx=P.vy=0;
}
function motion67Start(g,P){
 let s=P.motion67;
 if(!s)s=P.motion67={x:P.x,y:P.y,ph:0,spd:0,vx:0,vz:0,raw:0,dir:1,land:0,air:false,climbPh:0,state:'idle',steps:0,stepCarry:0,serial:0,travel:0,cam:{ph:0,spd:0,vx:0,vz:0}};
 const external=Math.hypot(P.x-s.x,P.y-s.y);
 if(!Number.isFinite(external)||external>40){motion67Reset(s)}
 s.x=P.x;s.y=P.y;s.y0=P.z||0;s.vy0=P.vz||0;s.era=g.tf?.era??-1;s.portal=P.portalCd||0;s.face=motion67Finite(P.ang);s.intent=0;
 return s
}
function motion67Reset(s){
 s.serial++;s.spd=s.vx=s.vz=s.raw=0;s.air=false;s.land=0;s.climbPh=0;s.state='idle';s.dir=1;s.ph=0;s.stepCarry=0;
 s.cam.ph=s.cam.spd=s.cam.vx=s.cam.vz=0;
}
function motion67Finish(g,P,dt,ground){
 const s=P.motion67;if(!s||!Number.isFinite(dt)||dt<=0)return;
 const dx=P.x-s.x,dy=P.y-s.y,d=Math.hypot(dx,dy);
 const jumpEra=s.era!==(g.tf?.era??-1),jumpPortal=(P.portalCd||0)>s.portal+.1;
 const discontinuity=jumpEra||jumpPortal||!Number.isFinite(d)||d>Math.max(40,Math.min(dt,.1)*1000+10);
 const scripted=!!(g.fv&&!g.fv.done||typeof DV!=='undefined'&&DV.on||P.climb);
 const airborne=!scripted&&(Math.abs(P.vz||0)>.5||((P.z||0)>motion67Finite(ground)+.6));
 const dash=P.dash>0||s.dashing;const prevAir=s.air;
 s.x=P.x;s.y=P.y;
 if(discontinuity){motion67Reset(s);return}
 const raw=motion67Clamp(d/Math.max(.001,dt),0,1200),k=motion67Rate(dt,raw<3?20:12);
 s.raw=raw;s.vx=motion67Mix(s.vx,dx/Math.max(.001,dt),k);s.vz=motion67Mix(s.vz,dy/Math.max(.001,dt),k);s.spd=motion67Mix(s.spd,raw,k);
 s.air=airborne;s.land*=Math.exp(-Math.min(dt,.1)*12);
 if(prevAir&&!airborne&&!scripted)s.land=motion67Clamp(Math.max(.28,-s.vy0/420),0,1);
 if(scripted||dash)s.land=0;
 if(P.climb)s.climbPh=motion67Wrap(s.climbPh+(Math.abs((P.z||0)-s.y0)+d*.2)/38);
 const bend=motion67Clamp(P.crouch||0,0,1);
 const walk=!scripted&&!dash&&!airborne;
 if(walk&&d>.025){
  const dot=(dx*Math.cos(P.ang||0)+dy*Math.sin(P.ang||0))/d;
  if(dot<-.28)s.dir=-1;else if(dot>.16)s.dir=1;
  // Accumulate actual ground distance only. One phase drives both camera modes and 2D.
  const advance=d/motion67Stride(raw,1,bend);
  const before=s.ph;const after=before+s.dir*advance;
  s.stepCarry+=advance*2;const count=Math.floor(s.stepCarry);s.steps+=count;s.stepCarry-=count;s.ph=motion67Wrap(after);s.travel+=d;if(count>0)motion67Footstep(g,P,ground,bend);
 }else if(walk&&raw<3&&s.intent<.02){
  const yaw=Math.atan2(Math.sin((P.ang||0)-s.face),Math.cos((P.ang||0)-s.face));
  if(Math.abs(yaw)>.005)s.ph=motion67Wrap(s.ph+Math.abs(yaw)*.15);
 }
 s.state=scripted?(P.climb?'climb':'scripted'):dash?'dash':airborne?'air':s.land>.18?'land':bend>.35?'crouch':s.spd<8?'idle':s.spd>165?'run':'walk';
 const c=s.cam;c.ph=s.ph;c.spd=walk?s.spd:0;c.vx=walk?s.vx:0;c.vz=walk?s.vz:0;
}
function motion67Footstep(g,P,ground,bend){
 if(g.demo||g.snipe||g.L?.sea||typeof A==='undefined'||typeof ACTS==='undefined')return;
 const base=ACTS[g.m?.act]?.base||0,surface=ground>8||g.L?.urb||g.L?.carve?'stone':base===2?'snow':base===1?'sand':base===3?'wet':'earth';
 A.sfx('step67',undefined,undefined,(bend>.4?'soft-':'')+surface);
}
function motion67Camera(g,fallback){
 const s=g?.P?.motion67;
 return s&&!g.demo&&!g.snipe&&!g.winT&&!g.failT&&!(g.fv&&!g.fv.done)?s.cam:fallback;
}
function motion67Bind(g,m){
 const s=g.P.motion67;if(!s||g.demo||g.snipe||g.winT>0||g.failT>0||g.fv&&!g.fv.done){m.simPhase=undefined;m.simSerial=undefined;return m}
 // Never offset the physical hero root: visible character and weapon origin stay aligned.
 m.ox=m.oz=0;m.vx=s.vx;m.vz=s.vz;m.spd=s.spd;m.simPhase=s.ph;m.simSerial=s.serial;return m
}
function motion67Pose(g){
 const s=g.P.motion67;if(!s||g.snipe||g.winT>0||g.failT>0||g.fv&&!g.fv.done)return 0;
 return s.air?1:0
}
function motion67DrawPhase(g,t){return g.P.motion67&&!g.demo&&!g.winT&&!g.failT?g.P.motion67.ph*TAU:t*13}
function motion67DrawWalk(g){const s=g.P.motion67;return s&&!g.demo&&!g.winT&&!g.failT?motion67Clamp(s.cam.spd/Math.max(1,g.P.st.spd),0,1):g.P.swim}
function motion67DrawSide(g){const s=g.P.motion67;if(!s||g.demo||g.winT>0||g.failT>0)return 0;const d=Math.hypot(s.vx,s.vz);return d>5?motion67Clamp((-Math.sin(g.P.ang)*s.vx+Math.cos(g.P.ang)*s.vz)/d,-1,1):0}
function motion67ViewBob(g){return S.set.shake===false||reduceMotion?0:motion67DrawWalk(g)}
function motion67Stats(g){const s=g?.P?.motion67;return s?{state:s.state,speed:Math.round(s.raw),steps:s.steps,distance:Math.round(s.travel),resets:s.serial}:null}
// Continuous quadruped gait weights. Blend the poses rather than jumping phase offsets.
const MOT67_OFF=[[.25,.75,0,.5],[0,.5,.5,0],[.58,.68,.08,0]];
function motion67Smooth(x){x=motion67Clamp(x,0,1);return x*x*(3-2*x)}
function motion67Animal(m,L,leg,dt){
 const a=m.animal67||(m.animal67={w:0,r:0,walk:1,trot:0,gallop:0,mov:0,phase:0});
 L=Math.max(1,motion67Finite(L,40));leg=Math.max(1,motion67Finite(leg,30));
 const sp=Math.max(0,motion67Finite(m.spd)),sn=sp/L,k=motion67Rate(dt,9);
 a.w=motion67Mix(a.w,motion67Smooth((sn-1.05)/.7),k);
 a.r=motion67Mix(a.r,motion67Smooth((sn-2.8)/.8),k);
 a.mov=motion67Mix(a.mov,motion67Clamp(sp/(L*.3),0,1),k);
 a.walk=1-a.w;a.trot=a.w*(1-a.r);a.gallop=a.w*a.r;
 const stride=leg*(a.walk*1.7+a.trot*2.4+a.gallop*3.4);
 m.ph=motion67Wrap(motion67Finite(m.ph)+(Number.isFinite(dt)&&dt>0?Math.max(0,Math.min(90,motion67Finite(m.d))):0)/stride);a.phase=m.ph*TAU;return a
}
function motion67AnimalLeg(a,i,walk,trot,gallop,knee){
 const p=a.phase;return a.mov*((a.walk>.0005?a.walk*walk*motion67Wave(p+MOT67_OFF[0][i]*TAU,knee):0)+(a.trot>.0005?a.trot*trot*motion67Wave(p+MOT67_OFF[1][i]*TAU,knee):0)+(a.gallop>.0005?a.gallop*gallop*motion67Wave(p+MOT67_OFF[2][i]*TAU,knee):0))
}
function motion67Wave(x,knee){return knee?Math.max(0,Math.cos(x)):Math.sin(x)}
if(window.__QA)window.__MOTION67={start:motion67Start,finish:motion67Finish,steer:motion67Steer,stick:motion67Stick,stride:motion67Stride,animal:motion67Animal,leg:motion67AnimalLeg,bind:motion67Bind,cam:motion67Camera,stats:motion67Stats,track:v3Track,human:v3AnimHuman2,creature:v3AnimCreature,glb:glbAnim};
