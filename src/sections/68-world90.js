/* Ambient travellers exist only in the active world. No actors, targets or loot
   are inserted in the simulation's combat and progression collections. */
// Ambient boulevard. Movement uses the mission clock and never registers a combat body.
function streetTick103(g,dt){
 const L=g.L;
 if(!g.m.city98||!L.urb||g.demo||g.snipe||g.mini||g.P.hp<=0||g.failT>0||g.winT>0||
    S.set.batt||S.set.visual64===false||reduceMotion||g.tf&&g.tf.t>=0){g.street103=null;return}
 const U=L.urb,era=lw60Era(g),x=U.M0+U.BW+U.ST/2;
 let s=g.street103;
 if(!s||s.era!==era){
  s=g.street103={era,x,alert:0,serial:0,ox:0,oy:0,scan:0,phase:0,signal:0,
   cars:[{x:x-430,y:L.h-85,dir:1,v:118,coat:0},{x:x+510,y:L.h-173,dir:-1,v:138,coat:1}]}
 }
 // Spawn a second pair only on the full profile. Keep lane order stable thereafter.
 if(s.cars.length===2&&!MOB&&!I.touch&&gfxLevel()>=2&&!PERF70.pressure){
  const span=L.w+440;
  for(let i=0;i<2;i++){
   const lead=s.cars[i];
   s.cars.push({x:(lead.x+220+span*.5)%span-220,y:lead.y,dir:lead.dir,
    v:lead.v*.85,coat:i+2,wagon124:true})
  }
 }
 const time=g.t,step=Math.min(.08,Math.max(0,dt));
 if(g.P.handling68?.shot>=0&&time-g.P.handling68.shot<.19&&s.shot!==g.P.handling68.shot){
  s.shot=g.P.handling68.shot;alert103(g,g.P.x,g.P.y)
 }
 s.phase=(time+g.m.seed%3)%12;
 s.signal=s.phase<6.6?0:s.phase<7.9?1:2;
 for(const a of s.cars){
  const ahead=(s.x-a.x)*a.dir,limit=a.dir===1?151:173;
  let gap=Infinity;
  if(s.signal&&ahead>=134)gap=ahead-134;
  for(const lead of s.cars){
   if(a===lead||lead.dir!==a.dir)continue;
   const span=L.w+440,d=((lead.x-a.x)*a.dir+span)%span;
   gap=Math.min(gap,d-207)
  }
  const ped=(p,r)=>{
   if(!p||p.dead||(p.z||0)>80||Math.abs(p.y-a.y)>r+39)return;
   const d=(p.x-a.x)*a.dir;
   if(d>=0)gap=Math.min(gap,d-r-99)
  };
  ped(g.P,28);
  if(g.walk90)for(const p of g.walk90.list)ped(p,15);
  for(const e of g.en)ped(e,e.r||20);
  const alarm=s.alert>time&&Math.hypot(a.x-s.ox,a.y-s.oy)<435;
  const desired=Math.min(alarm?0:limit,Math.sqrt(370*Math.max(0,gap)));
  a.v+=clamp(desired-a.v,-240*step,90*step);
  const dx=Math.min(a.v*step,Math.max(0,gap));
  if(dx<a.v*step)a.v=0;
  a.brake=a.v<limit*.64||desired<a.v;a.x+=a.dir*dx;
  if(alarm)a.warning124=s.alert;
  else if(!(a.warning124>time))a.warning124=0;
  if(a.dir>0?a.x>L.w+220:a.x< -220){
   a.x+=a.dir>0?-(L.w+440):L.w+440;a.warning124=0;a.coat=(a.coat+2)%6
  }
 }
}
function alert103(g,x,y){
 const s=g.street103;
 if(!s||!Number.isFinite(x+y)||s.scan>g.t)return;
 s.scan=g.t+.13;s.alert=g.t+1.65;s.ox=x;s.oy=y;s.serial++
}
function pedestrian103(g,p){
 const s=g.street103;if(!s)return;
 if(s.alert>g.t&&p.serial103!==s.serial){
  p.serial103=s.serial;
  if(Math.hypot(p.x-s.ox,p.y-s.oy)<450){
   p.alert=g.t+1.9;p.angle=Math.atan2(p.y-s.oy,p.x-s.ox)
  }
 }
 if(p.y<g.L.h-270)return;
 for(const car of s.cars){
  if(Math.abs(car.y-p.y)>64||Math.abs(car.x-p.x)>206)continue;
  p.angle=p.y>g.L.h-129?Math.PI/2:-Math.PI/2;
  p.alert=Math.max(p.alert,g.t+.42);return
 }
 if(p.alert>g.t||p.y>g.L.h-206&&p.y<g.L.h-50)return;
 // Wait on the kerb for a red vehicle signal, then cross at the intersection.
 if(Math.abs(p.x-s.x)<68){
  if(s.signal===2&&s.phase<9.6){p.angle=p.y>g.L.h-129?-Math.PI/2:Math.PI/2;p.turn=g.t+6}
  else p.angle=p.x<s.x?Math.PI:0
 }
}
const paint103=[0xe49925,0x396e86,0x973f36,0xd9ded6,0x38665d,0x564875];
function streetView103(g,sc){
 const s=g.street103;
 let b=sc.userData.street103;
 if(!s){if(b)for(const m of b.meshes)m.visible=false;return}
 const cheap=PERF70.pressure||MOB||I.touch||gfxLevel()<2;
 const near=g.L.h-g.P.y<(cheap?810:1310);
 if(!near){if(b)for(const m of b.meshes)m.visible=false;return}
 if(b&&b.source===s&&g.t>=b.last&&g.t-b.last<(cheap?1/25:1/65)&&b.meshes[0].visible)return;
 const T=THREE;
 if(!b){
  const make=(geo,mat,n,name)=>{
   const mesh=new T.InstancedMesh(geo,mat,n);
   mesh.setColorAt(0,new T.Color());mesh.name=name;mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(mesh);return mesh
  };
  const boxes=make(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.48,metalness:.33}),MOB||I.touch?88:168,'Traffic body');
  const wheels=make(new T.CylinderGeometry(1,1,1,12).rotateX(Math.PI/2),new T.MeshStandardMaterial({roughness:.85}),MOB||I.touch?16:32,'Traffic wheels');
  const lights=make(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({toneMapped:false}),MOB||I.touch?28:44,'Traffic lights');
  const ad=new T.Mesh(new T.PlaneGeometry(194,49),new T.MeshBasicMaterial({map:urbTex('sign99_'+g.m.id),side:T.DoubleSide}));
  ad.name='Boulevard display';sc.add(ad);
  b=sc.userData.street103={meshes:[boxes,wheels,lights,ad],tmp:new T.Object3D(),rgb:new T.Color(),last:-1}
 }
 b.source=s;b.last=g.t;
 const [body,tyre,lit,ad]=b.meshes,{tmp,rgb}=b;
 for(const m of b.meshes)m.visible=true;
 body.count=tyre.count=lit.count=0;
 function part(m,x,y,z,w,h,d,col,roll=0){
  tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(0,0,roll);tmp.updateMatrix();
  const i=m.count++;m.setMatrixAt(i,tmp.matrix);m.setColorAt(i,rgb.setHex(col).convertSRGBToLinear())
 }
 const night=AIR170.street.value.x;
 if(!(typeof traffic152==='function'&&traffic152(g,sc,s,cheap,b,part)))for(const a of s.cars){
  if(Math.abs(a.x-g.P.x)>(cheap?800:1380)||a.x< -90||a.x>g.L.w+90)continue;
  const X=a.x,Z=a.y,r=a.dir,paint=paint103[a.coat],dark=0x17202a;
  part(body,X,22,Z,172,23,70,paint);
  part(body,X,12,Z,175,6,66,dark);
  const wagon=a.wagon124;
  part(body,X-(wagon?18:9)*r,wagon?46:44,Z,wagon?114:91,wagon?26:22,63,0x284150);
  part(body,X-(wagon?76:59)*r,44,Z,4,wagon?30:26,62,0x385463,(wagon?-.12:-.51)*r);
  part(body,X+44*r,44,Z,4,28,62,0x40637b,.63*r);
  part(body,X-87*r,16,Z,4,6,68,dark);
  part(body,X-88*r,22,Z,2,8,21,0xd5d9ce);
  part(body,X-90*r,22,Z,2,3,14,0x2b333b);
  part(body,X-87*r,31,Z,3,2,67,0x899693);
  part(body,X+90*r,25,Z,3,2,26,0x919ca4);
  part(lit,X-60*r,40,Z,4,2,19,a.brake?0xff361a:0x772313);
  part(body,X-(wagon?19:9)*r,wagon?60:56,Z,wagon?118:96,4,65,paint);
  part(body,X-12*r,44,Z,5,23,65,paint);
  part(body,X+87*r,24,Z,3,9,32,dark);
  part(body,X+87*r,16,Z,4,4,68,0x94a0a6);
  for(const side of [-1,1]){
   const edge=Z+side*34;
   part(body,X+r*31,44,edge,7,23,3,paint);
   part(body,X-r*53,44,edge,8,24,3,paint,-.4*r);
   part(body,X-r*9,43,edge,5,23,3,dark);
   part(body,X,33,edge,167,2,5,0x87909a);
   part(body,X,17,edge,95,3,5,dark);
   part(body,X-r*12,28,edge,9,2,5,0x414148);
   part(body,X+r*34,39,Z+side*38,10,5,8,dark);
   for(const offset of [-55,55]){
    part(tyre,X+offset,13,edge,13,10,13,0x171920,-a.x/13);
    if(!cheap){
     part(tyre,X+offset,13,Z+side*39.3,7,1,7,0xa1adb1);
     part(body,X+offset,13,Z+side*40,11,2,1,0x41464e,-a.x/13)
    }
   }
   const hazard124=a.warning124>g.t&&Math.floor(g.t*3)%2===0;
   part(lit,X+r*87,27,Z+side*24,3,6,14,hazard124?0xff8d17:night>.17?0xfff3bf:0xc1d4df);
   part(lit,X-r*87,26,Z+side*24,3,7,16,hazard124?0xff8d17:a.brake?0xff3016:0x8b1710)
  }
 }
 const h=g.L.h;
 for(const dir of [-1,1]){
  const x=s.x-dir*46,z=h-129+dir*108;
  part(body,x,90,z,5,180,5,0x404950);
  part(body,x,176,z-dir*30,5,5,66,0x495660);
  part(body,x,151,z-dir*60,14,54,19,0x202428);
  for(let i=0;i<3;i++)part(lit,x-dir*8,135+i*16,z-dir*60,3,10,11,i===s.signal?[0x4af590,0xffbc29,0xff3721][i]:0x26272b)
 }
 // Low painted stripes share the body draw call.
 for(let j=0;j<9;j++)part(body,s.x,.85,h-225+j*24,66,.55,11,0xd6cdb4);
 const bx=s.x-237,bz=h-221;
 for(const o of [-78,78])part(body,bx+o,82,bz,6,165,7,0x50555c);
 part(body,bx,153,bz,204,60,9,0x192532);
 ad.position.set(bx,153,bz+5.5);
 const phase=(g.t*.18+g.m.seed%4)%4;
 const row=s.alert>g.t?1:Math.floor(phase)+smooth103(phase%1);
 const uv=ad.geometry.attributes.uv;
 for(let i=0;i<4;i++)uv.setY(i,1-(row+(i<2?.01:.99))*.25);
 uv.needsUpdate=true;
 for(const m of [body,tyre,lit]){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
}
function smooth103(t){const s=clamp((t-.88)/.12,0,1);return s*s*(3-2*s)}

const walkers90=new WeakMap();
function display90(){
 return {profile:S.set.gq,battery:!!S.set.batt,cap:S.set.fcap,pressure:PERF70.pressure}
}
function budget90(low,touch,pressure){return low?0:pressure?2:touch?4:6}
function burst90(g,e){
 // Only reserve the start of a volley. Finish a burst at its original cadence.
 if(e.burst>0)return true;
 if(g.t<g.nextVolley90)return false;
 g.nextVolley90=g.t+.21;return true
}
function open90(g,x,y){
 return lw60Open(g,x,y,17)&&!(g.L.carve&&carveRoomAt(g.L,x,y,0))&&
  !(g.L.urb&&urbIn(g.L,x,y))&&!g.pods?.some(p=>!p.got&&Math.hypot(x-p.x,y-p.y)<58)
}
// Bounded local avoidance. Do not override escape headings or the traffic controller.
function sidestep148(p,list){
 let along=1,side=0;
 const x=Math.cos(p.angle),y=Math.sin(p.angle);
 for(const q of list){
  if(q===p)continue;
  const dx=q.x-p.x,dy=q.y-p.y;
  const r=dx*dx+dy*dy;
  if(r>=64*64)continue;
  const ahead=dx*x+dy*y,lateral=dy*x-dx*y;
  if(ahead<0||Math.abs(lateral)>=28)continue;
  const weight=(1-r/4096)*(1-Math.abs(lateral)/28);
  along=Math.min(along,1-.8*weight);
  side+=(lateral>1?-1:1)*weight
 }
 p.pace148=along;
 return clamp(side,-1,1)*.89
}
function walk90(g,dt){
 const live=lw60Active(g),b90=budget90(S.set.batt,MOB||I.touch,PERF70.pressure),n=typeof crowd155==='function'&&!PERF70.pressure?crowd155(g,b90):b90;
 if(!live||!n||live.inside||g.P.hp<=0||g.winT>0||g.failT>0){g.walk90=null;return}
 let s=g.walk90;
 if(!s||s.era!==live.era)s=g.walk90={era:live.era,list:[],next:0,seed:lw60Hash(g.m.id+'-'+live.era)%63};
 const a=s.list,P=g.P;
 if(a.length>n)a.length=n;
 if(g.t>=s.next){
  s.next=g.t+.32;
  for(let j=a.length-1;j>=0;j--){
   const p=a[j];
   if(Math.hypot(p.x-P.x,p.y-P.y)>1150||!open90(g,p.x,p.y))a.splice(j,1)
  }
  for(let j=0;j<8&&a.length<n;j++){
   const i=++s.seed,t=i*2.399963,r=345+i%4*91,x=P.x+Math.cos(t)*r,y=P.y+Math.sin(t)*r;
   if(!open90(g,x,y)||a.some(p=>Math.hypot(p.x-x,p.y-y)<126))continue;
   a.push({x,y,ox:x,oy:y,angle:t+1.57,phase:i,alert:0,turn:g.t+3,duck:0,coat:i%3});if(typeof mate155==='function')mate155(g,a)
  }
 }
 const firing=P.handling68?.shot>=0&&g.t-P.handling68.shot<.32;
 const storm=(live.weather?.fog||1)>1.18;
 for(const p of a){
  const dx=p.x-P.x,dy=p.y-P.y,d=Math.hypot(dx,dy);
  if(d<56||firing&&d<460&&p.alert<=g.t){p.alert=g.t+1.65;p.angle=Math.atan2(dy,dx)}
  // React to nearby live hostile rounds without scanning the full pool every tick.
  if(!p.scan106||p.scan106<=g.t){
   p.scan106=g.t+.14;
   const rounds=g.bl||[];
   for(let j=rounds.length-1;j>=Math.max(0,rounds.length-48);j--){
    const b=rounds[j];if(b.f||b.life<=0)continue;
    if((b.x-p.x)**2+(b.y-p.y)**2<140*140){
     p.alert=g.t+1.35;p.angle=Math.atan2(p.y-b.y,p.x-b.x);break
    }
   }
  }
  if(g.street103)pedestrian103(g,p);
  const panic=p.alert>g.t;if(typeof walk155==='function')walk155(g,p,a);
  if(!panic&&!p.mate155&&(!g.street103||p.y<g.L.h-230)&&!storm&&d>120&&Math.sin(g.t*.52+p.ox*.013)>.89){
   p.angle+=Math.sin(g.t)*dt*.36;p.duck*=Math.exp(-dt*7);continue
  }
  if(!panic&&g.t>=p.turn){
   p.angle=Math.atan2(p.oy-p.y,p.ox-p.x)+.18*Math.sin(p.phase);p.turn=g.t+3.4
  }
  const speed=panic?99:storm?51:28+p.coat*4,step=Math.min(.08,dt)*speed;
  const avoid148=a.length>1&&!PERF70.pressure&&!panic&&(!g.street103||p.y<g.L.h-270);
  const heading148=p.angle+(avoid148?sidestep148(p,a):0);
  const travel148=step*(avoid148?p.pace148:1)*(p.pace155||1);
  const x=p.x+Math.cos(heading148)*travel148,y=p.y+Math.sin(heading148)*travel148;
  const blocked=!open90(g,x,y);
  if(blocked)p.angle+=1.67;
  else{p.x=x;p.y=y;p.phase+=travel148*.115}
  p.duck+=((blocked&&panic?.72:panic?.32:storm?.17:0)-p.duck)*(1-Math.exp(-dt*8))
 }
}
const coats90=[0x527978,0xa66847,0x65607e];
function drawMap90(g,ctx,vis){
 if(g.street103){
  ctx.save();
  for(const a of g.street103.cars)if(vis(a.x,a.y,100)){
   ctx.fillStyle='#'+paint103[a.coat].toString(16).padStart(6,'0');ctx.fillRect(a.x-86,a.y-35,172,70);
   ctx.fillStyle='#233847';ctx.fillRect(a.x-46,a.y-30,92,60);
   ctx.fillStyle=a.brake?'#ff381b':'#8b1710';ctx.fillRect(a.x-a.dir*84,a.y-28,4,56)
  }
  ctx.fillStyle=['#4af590','#ffbc29','#ff3721'][g.street103.signal];ctx.fillRect(g.street103.x-7,g.L.h-235,14,14);ctx.restore()
 }
 if(!g.walk90)return;
 ctx.save();
 for(const p of g.walk90.list){
  if(!vis(p.x,p.y,20))continue;
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.angle);
  ctx.fillStyle=['#527978','#a66847','#65607e'][p.coat];ctx.fillRect(-7,-10,14,20);
  ctx.fillStyle='#402f27';ctx.beginPath();ctx.arc(2,0,6,0,TAU);ctx.fill();ctx.restore()
 }
 ctx.restore()
}
function draw90(g,sc){
 if(typeof crowd153==='function'&&crowd153(g,sc))return;
 let b=walkers90.get(sc);
 if(!g.walk90?.list.length){if(b){b.mesh.visible=false;b.list=null}return}
 if(b&&b.list===g.walk90.list&&b.time===g.t&&b.length===g.walk90.list.length)return;
 if(!b){
  const T=THREE,mesh=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({roughness:.88}),6*10);
  mesh.frustumCulled=false;mesh.name='Travellers90';mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  sc.add(mesh);b={mesh,palette:[],tmp:new T.Object3D(),color:new T.Color()};walkers90.set(sc,b)
 }
 b.list=g.walk90.list;b.time=g.t;b.length=b.list.length;const {mesh,tmp,color}=b;let count=0;
 for(const p of g.walk90.list){
  const c=Math.cos(p.angle),s=Math.sin(p.angle),w=Math.sin(p.phase),h=32-10*p.duck+Math.abs(w),coat=coats90[p.coat];
  function part(x,y,z,rx,ry,rz,tilt,col){
   tmp.position.set(p.x+c*x-s*z,y,p.y+s*x+c*z);tmp.rotation.set(0,-p.angle,tilt,'YXZ');
   tmp.scale.set(rx,ry,rz);tmp.updateMatrix();mesh.setMatrixAt(count,tmp.matrix);if(b.palette[count]!==col){mesh.setColorAt(count,color.setHex(col).convertSRGBToLinear());b.palette[count]=col;b.dirty=true}count++
  }
  part(0,h,0,7,13,10,-p.duck,coat);
  part(-6,h,0,5,10,8,-p.duck,0x513e31);
  part(13*p.duck,h+15,0,6,7,5,0,0xb87f58);
  part(13*p.duck-1,h+19,0,6,4,5.6,0,0x342820);
  for(const k of [-1,1]){
   part(-w*k*4,h-1,10*k,3,11,3,-w*k*.42,coat);
   part(w*k*4,(h-10)/2,4*k,4,(h-9)/2,4,w*k*.38,0x393638);
   part(2+w*k*8,2,4*k,5,2.6,3,0,0x332820)
  }
 }
 mesh.visible=true;mesh.count=count;mesh.instanceMatrix.needsUpdate=true;if(b.dirty){mesh.instanceColor.needsUpdate=true;b.dirty=false}
}
if(window.__QA)window.__WORLD90={walk90,draw90,open90,budget90,burst90,camera76,betaReport47,v3Human2,v3AnimHuman2,v3PyrShell,v3Colosseum,omrBuild3D,v3FreeScene,TF_CFG};
