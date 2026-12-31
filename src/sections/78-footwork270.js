// Reuse the two-link solver on the scanned player's legs. Positions are world-space,
// the knee pole follows the character, and only render transforms are modified.
// Remember a foot in world space only during the loaded part of a step.
function plant41(l,phase,speed,reset,dir=1){
 const f=phase-Math.floor(phase),a=l.point;
 const end=.39-.12*clamp((speed-95)/115,0,1);
 // Reverse traversal enters the same contact interval from its far edge.
 const travel=dir<0?end-f:f;
 if(reset||speed<12||f>=end){l.fixed41=false;return false}
 if(!l.fixed41||dir!==l.dir43||travel<l.phase41){l.fx41=a.x;l.fz41=a.z;l.fixed41=true}
 l.dir43=dir;l.phase41=travel;
 const dx=l.fx41-a.x,dz=l.fz41-a.z;
 const fade=motion67Smooth(travel/.052)*motion67Smooth((end-travel)/.105)*motion67Smooth((speed-12)/19);
 const k=fade*Math.min(1,3.6/Math.max(.01,Math.hypot(dx,dz)));
 a.x+=dx*k;a.z+=dz*k;
 return k>.001
}
function ground270(g,h,s,dt){
 const p=g.P,L=g.L,B=s.B,T=THREE;
 if(!g.v3||g.snipe||g.demo||p.climb||p.motion67?.air||p.dash>0||p.hook||!L||
    (!L.ring&&!L.decks?.length&&!p.motion67)||!B.lft||!B.rft||!B.lsn||!B.rsn){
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
 const reset=!f.valid||f.deckCount41!==L.decks?.length||f.level41!==L||era!==f.era||serial!==f.serial||g.t<f.time||g.t-f.time>.15||
  Math.abs(z-f.z)>DSTEP||Math.hypot(p.x-f.x,p.y-f.y)>45;
 const low=PERF70.pressure||S.set.batt||gfxLevel()<1;
 const dz=reset?0:z-f.z;
 const sample=reset||g.t>=f.next||Math.abs(dz)>1;
 // Compensate the physical step in both ankles before blending to their next supports.
 if(reset)for(const l of f.legs){l.target=l.pitch=l.lift=l.angle=0;l.fixed41=false}
 if(dz)for(const leg of f.legs)leg.lift=clamp(leg.lift-dz,-7,12);
 f.deckCount41=L.decks?.length;f.level41=L;f.valid=true;f.time=g.t;f.era=era;f.serial=serial;f.z=z;f.x=p.x;f.y=p.y;
 if(sample)f.next=g.t+(low?1/20:1/40);
 const gait=p.motion67,lock=!s.pl153?.on&&!low&&!reduceMotion&&gait&&Math.abs(gait.dir)===1&&gait.spd>12&&gait.land<.1&&!p.crouchOn;
 if(!sample&&!f.active&&!dz&&!lock)return;
 const dir=f.dir.set(1,0,0).applyQuaternion(h.quaternion);dir.y=0;dir.normalize();
 f.axis.set(-dir.z,0,dir.x);f.active=false;
 let lower=0;
 for(const l of f.legs){
  const pos=l.ha.getWorldPosition(l.point);
  const offset=l.ua===s.dirs?.[0]?.[0]?(s.legL===h.userData.legs?.[0]?0:.5):(s.legR===h.userData.legs?.[0]?0:.5);
  l.hold41=plant41(l,(gait?.ph||0)+offset,gait?.spd||0,reset||!lock,gait?.dir);
  if(l.hold41)f.active=true;
  if(sample&&(L.ring||L.decks?.length)){
   const y=deckFloor(L,pos.x,pos.z,z,0)-z;
   const front=low?y:deckFloor(L,pos.x+dir.x*9,pos.z+dir.z*9,z,0)-z;
   // Don't bend over cliff edges or mistake a tall step for a continuous incline.
   const incline=Math.abs(front-y)<=4&&Math.abs(front)<=DSTEP;
   l.target=Math.abs(y)<=DSTEP?clamp(y,-7,12):0;
   l.pitch=incline?Math.atan2(front-y,9):0
  }else if(sample){l.target=l.pitch=0}
  const k=reset?1:1-Math.exp(-dt*(l.target>l.lift?28:19));
  l.lift+=(l.target-l.lift)*k;l.angle+=(l.pitch-l.angle)*k;
  lower=Math.min(lower,l.lift);
  if(Math.abs(l.lift)>.025||Math.abs(l.angle)>.002)f.active=true
 }
 if(!f.active)return;
 if(lower<0){s.wrap.position.y+=lower;s.wrap.updateMatrixWorld(true)}
 for(const l of f.legs){
  l.ha.getWorldQuaternion(l.rot);
  if(l.hold41||l.lift-lower>.025){l.point.y+=l.lift;hikArm(l,l.point,dir)}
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

// One scene-owned transparent batch. The two rings use the post-IK ankle positions.
// No render target, depth copy, new shadow map or allocations on subsequent frames.
function footShade48(g,v){
 const sc=v.scene,h=v.hero,s=h?.userData?.sold,p=g.P;
 if(!sc)return;
 let mesh=sc.userData.feet48;
 if(mesh)mesh.visible=false;
 if(!s?.B?.lft||!s.B.rft||!h.visible||!p||!g.v3||!g.L||p.hp<=0||p.climb||p.dash>0||
    p.motion67?.air||p.hook||g.demo||g.snipe||g.fv&&!g.fv.done||S.set.batt||PERF70.pressure||VIS64.strength.value<=0)return;
 const T=THREE;
 if(!mesh){
  const geo=new T.BufferGeometry(),idx=[],pos=new T.BufferAttribute(new Float32Array(66),3);
  pos.setUsage(T.DynamicDrawUsage);
  const col=new T.BufferAttribute(new Float32Array(66).fill(1),3);
  for(let b=0;b<=11;b+=11)for(let j=0;j<10;j++)idx.push(b,b+1+j,b+1+(j+1)%10);
  geo.setIndex(idx);geo.setAttribute('position',pos);geo.setAttribute('color',col);
  mesh=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,blending:T.MultiplyBlending,transparent:true,
   side:T.DoubleSide,depthWrite:false,fog:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1}));
  mesh.name='Ankle contact 48';mesh.frustumCulled=false;mesh.renderOrder=1;
  mesh.userData.point=new T.Vector3();mesh.userData.forward=new T.Vector3();
  sc.userData.feet48=mesh;sc.add(mesh)
 }
 const a=mesh.geometry.attributes,dir=mesh.userData.forward.set(1,0,0).applyQuaternion(h.quaternion);
 const z=p.z||0,weight=VIS64.strength.value*(v.ao ? .42 : 1);
 for(let i=0;i<2;i++){
  const pt=(i?s.B.rft:s.B.lft).getWorldPosition(mesh.userData.point);
  const level=g.L.ring||g.L.decks?.length?deckFloor(g.L,pt.x,pt.z,z,0):z;
  const leg=s.feet270?.valid?s.feet270.legs[i]:null;
  const lift=Math.max(0,pt.y-level-7.5);
  const gain=Math.abs(level-z)>12?0:.48*weight*(1-motion67Smooth(lift/12));
  const b=i*11,x=pt.x+dir.x*2,y=level+1.45,w=pt.z+dir.z*2;
  a.color.setXYZ(b,1-gain,1-gain,1-gain*.93);a.position.setXYZ(b,x,y,w);
  const slope=Math.tan(leg?.angle||0);
  for(let j=0;j<10;j++){
   const theta=j*Math.PI*.2,along=Math.cos(theta)*12,across=Math.sin(theta)*6.6;
   a.position.setXYZ(b+1+j,x+dir.x*along-dir.z*across,y+slope*along,w+dir.z*along+dir.x*across)
  }
  if(gain>.001)mesh.visible=true
 }
 a.position.needsUpdate=true;a.color.needsUpdate=true
}
if(window.__QA){window.footShade48=footShade48;window.__VIS48=VIS64.strength}
