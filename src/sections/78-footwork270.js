// Reuse the two-link solver on the scanned player's legs. Positions are world-space,
// the knee pole follows the character, and only render transforms are modified.
function ground270(g,h,s,dt){
 const p=g.P,L=g.L,B=s.B,T=THREE;
 if(!g.v3||g.snipe||g.demo||p.climb||p.motion67?.air||p.dash>0||p.hook||!L||
    (!L.ring&&!L.decks?.length)||!B.lft||!B.rft||!B.lsn||!B.rsn){
  if(s.feet270)s.feet270.valid=false;
  return
 }
 let state=s.feet270;
 if(!state){
  const leg=(ua,fa,ha)=>({ua,fa,ha,point:new T.Vector3(),rot:new T.Quaternion(),lift:0,angle:0,target:0,pitch:0});
  state=s.feet270={valid:false,dir:new T.Vector3(),axis:new T.Vector3(),q:new T.Quaternion(),
   parent:new T.Quaternion(),legs:[leg(B.lth,B.lsn,B.lft),leg(B.rth,B.rsn,B.rft)]}
 }
 const f=state,era=g.tf?.era??-1,serial=p.motion67?.serial||0,z=p.z||0;
 const reset=!f.valid||era!==f.era||serial!==f.serial||g.t<f.time||g.t-f.time>.15||
  Math.abs(z-f.z)>DSTEP||Math.hypot(p.x-f.x,p.y-f.y)>45;
 const low=PERF70.pressure||S.set.batt||gfxLevel()<1;
 const dz=reset?0:z-f.z;
 const sample=reset||g.t>=f.next||Math.abs(dz)>1;
 // Compensate the physical step in both ankles before blending to their next supports.
 if(dz)for(const leg of f.legs)leg.lift=clamp(leg.lift-dz,-7,12);
 f.valid=true;f.time=g.t;f.era=era;f.serial=serial;f.z=z;f.x=p.x;f.y=p.y;
 if(sample)f.next=g.t+(low?1/20:1/40);
 if(!sample&&!f.active&&!dz)return;
 const dir=f.dir.set(1,0,0).applyQuaternion(h.quaternion);dir.y=0;dir.normalize();
 f.axis.set(-dir.z,0,dir.x);f.active=false;
 let lower=0;
 for(const l of f.legs){
  const pos=l.ha.getWorldPosition(l.point);
  if(sample){
   const y=deckFloor(L,pos.x,pos.z,z,0)-z;
   const front=low?y:deckFloor(L,pos.x+dir.x*9,pos.z+dir.z*9,z,0)-z;
   // Don't bend over cliff edges or mistake a tall step for a continuous incline.
   const incline=Math.abs(front-y)<=4&&Math.abs(front)<=DSTEP;
   l.target=Math.abs(y)<=DSTEP?clamp(y,-7,12):0;
   l.pitch=incline?Math.atan2(front-y,9):0
  }
  const k=reset?1:1-Math.exp(-dt*(l.target>l.lift?28:19));
  l.lift+=(l.target-l.lift)*k;l.angle+=(l.pitch-l.angle)*k;
  lower=Math.min(lower,l.lift);
  if(Math.abs(l.lift)>.025||Math.abs(l.angle)>.002)f.active=true
 }
 if(!f.active)return;
 if(lower<0){s.wrap.position.y+=lower;s.wrap.updateMatrixWorld(true)}
 for(const l of f.legs){
  l.ha.getWorldQuaternion(l.rot);
  if(l.lift-lower>.025){l.point.y+=l.lift;hikArm(l,l.point,dir)}
  f.q.setFromAxisAngle(f.axis,l.angle).multiply(l.rot);
  l.ha.quaternion.copy(l.ha.parent.getWorldQuaternion(f.parent).invert().multiply(f.q));
  l.ha.updateMatrixWorld(true)
 }
}
function carry270(g,s,m,dt){
 const p=g.P,speed=m?.spd||0;
 const alert=p.fireHeld59||g.t-(p.lastShotT??-10)<.46||V3.ads>.1||p.peekT>0;
 const available=!alert&&!(p.reloadT>0)&&!(g.tf?.raise>.01)&&!p.climb;
 const sprint=available?clamp((speed-155)/78,0,1):0;
 const cover=available&&p.crouchOn&&cover108(g)?1:0;
 const serial=p.motion67?.serial||0,era=g.tf?.era??-1;
 if(s.serial270!==serial||s.era270!==era){s.sp=s.cover270=0;s.lhF=null;s.serial270=serial;s.era270=era}
 // Clear sprint carry quickly on a shot while retaining a short shoulder lead.
 const rate=alert?(p.fireHeld59||g.t-(p.lastShotT??-10)<.12?36:24):9;
 s.sp+=(sprint*sprint*(3-2*sprint)-s.sp)*(1-Math.exp(-dt*rate));
 s.cover270+=(cover-s.cover270)*(1-Math.exp(-dt*rate))
}
if(window.__QA)window.__FOOT270={ground270,carry270};
