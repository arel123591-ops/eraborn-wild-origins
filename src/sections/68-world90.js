/* Ambient travellers exist only in the active world. No actors, targets or loot
   are inserted in the simulation's combat and progression collections. */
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
function walk90(g,dt){
 const live=lw60Active(g),n=budget90(S.set.batt,MOB||I.touch,PERF70.pressure);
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
   a.push({x,y,ox:x,oy:y,angle:t+1.57,phase:i,alert:0,turn:g.t+3,duck:0,coat:i%3})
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
  const panic=p.alert>g.t;
  if(!panic&&!storm&&d>120&&Math.sin(g.t*.52+p.ox*.013)>.89){
   p.angle+=Math.sin(g.t)*dt*.36;p.duck*=Math.exp(-dt*7);continue
  }
  if(!panic&&g.t>=p.turn){
   p.angle=Math.atan2(p.oy-p.y,p.ox-p.x)+.18*Math.sin(p.phase);p.turn=g.t+3.4
  }
  const speed=panic?99:storm?51:28+p.coat*4,step=Math.min(.08,dt)*speed;
  const x=p.x+Math.cos(p.angle)*step,y=p.y+Math.sin(p.angle)*step;
  const blocked=!open90(g,x,y);
  if(blocked)p.angle+=1.67;
  else{p.x=x;p.y=y;p.phase+=step*.115}
  p.duck+=((blocked&&panic?.72:panic?.32:storm?.17:0)-p.duck)*(1-Math.exp(-dt*8))
 }
}
const coats90=[0x527978,0xa66847,0x65607e];
function drawMap90(g,ctx,vis){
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
