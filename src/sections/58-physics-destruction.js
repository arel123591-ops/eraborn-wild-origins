/* 6.5 — bounded arcade physics and optional, mission-local breakable cover.
   Props use the same deck object for movement, line of sight, shot blocking and map display.
   No reward, enemy, objective, save or structural-landmark state is created or changed. */
const PHYS65_MAX=4,PHYS65_FRAG=24,PHYS65_KICKS=8,PHYS65_STEP=1/30;
const PHYS65_KINDS=[{w:46,d:38,h:48,hp:5,col:'#98704a',trim:'#57402d',bounce:.29},{w:56,d:42,h:64,hp:9,col:'#999184',trim:'#625b52',bounce:.22}];
function phys65Finite(...v){return v.every(Number.isFinite)}
function phys65Eligible(g){
 const m=g&&g.m,L=g&&g.L;
 return !!(m&&L&&m.kind==='Mission'&&!g.demo&&!g.snipe&&!g.mini&&!g.arena&&!g.fv&&!m.tf&&!m.nofire&&!m.omr&&!m.iceWall&&!m.koko&&(!L.urb||!!L.urb.st?.d7||m.city98)&&!L.carve&&!L.portals&&!L.sea&&!L.river&&!m.jungle);
}
function phys65Protected(g){
 const out=[g.P,...(g.en||[]),...(g.cages||[]),...(g.pods||[]),...(g.caches||[]),g.ext].filter(Boolean);
 for(const stages of g.m.stages||[])for(const o of stages)if(Array.isArray(o.at)){
  const a=Array.isArray(o.at[0])?o.at:[o.at];
  for(const p of a)if(phys65Finite(p[0],p[1]))out.push({x:p[0],y:p[1],r:100});
 }
 if(Array.isArray(g.m.bossAt))out.push({x:g.m.bossAt[0]*g.L.w,y:g.m.bossAt[1]*g.L.h,r:160});
 return out;
}
function phys65Plan(g){
 if(!phys65Eligible(g)||g.physics65)return;
 const L=g.L,P=g.P,state={props:[],fragments:[],kicks:new Map(),revision:0,broken:0,impacts:0,acc:0,serial:0,peak:0};
 const rng=mulberry((g.m.seed||1)^0x65b4),protectedPoints=phys65Protected(g);
 // Spread optional cover off the principal entry lane in already open terrain.
 // Strict clearance, bounded probes, no forced placement or orphaned objective.
 for(let i=0;i<52&&state.props.length<PHYS65_MAX;i++){
  const a=(i*2.399963229728653+rng()*.2),r=260+Math.floor(i/8)*85+rng()*30,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;
  if(x<110||y<110||(L.urb?.gallery100&&(y<325||y>L.h-335))||x>L.w-110||y>L.h-110||Math.abs(y-P.y)<110)continue;
  if(L.lm&&Math.abs(x-L.lm.x)<(L.lm.w||0)/2+160&&Math.abs(y-L.lm.y)<(L.lm.h||0)/2+160)continue;
  if(protectedPoints.some(o=>phys65Finite(o.x,o.y)&&Math.hypot(o.x-x,o.y-y)<(o.r||35)+125))continue;
  if(state.props.some(o=>Math.hypot(o.x-x,o.y-y)<195))continue;
  if(rockHit(L,x,y,92))continue;
  const k=state.props.length%2,mat=PHYS65_KINDS[k],rot=Math.round(rng()*3)*Math.PI/2;
  const d=mkDeck(x,y,mat.w,mat.d,mat.h,rot,{physics65:true,kind65:k,hp65:mat.hp,max65:mat.hp,dead65:false,id65:state.props.length});
  state.props.push(d);
 }
 if(!state.props.length)return;
 L.decks=(L.decks||[]).concat(state.props);g.physics65=state;
}
function phys65Stats(g){const s=g&&g.physics65;return s?{cover:s.props.length-s.broken,broken:s.broken,fragments:s.fragments.length,peak:s.peak,impacts:s.impacts}:null}
function phys65FragmentCap(){
 if(reduceMotion)return 0;
 if(FXLOW||S.set.batt||gfxLevel()===0)return 6;
 return (MOB||I.touch)?12:PHYS65_FRAG;
}
function phys65Spawn(g,d,sx,sy){
 const s=(g.physics65||g.rooms190),k=PHYS65_KINDS[d.kind65],cap=phys65FragmentCap();
 if(!cap)return;
 const count=Math.min(8,cap),r=mulberry(((g.m.seed||1)+(++s.serial)*913+d.id65*73)>>>0);
 const a=Math.atan2(d.y-sy,d.x-sx),dir=Number.isFinite(a)?a:0;
 while(s.fragments.length+count>cap)s.fragments.shift();
 for(let i=0;i<count;i++){
  const t=dir+(r()-.5)*Math.PI*1.4,spd=48+r()*118,size=5+r()*8;
  s.fragments.push({x:d.x+(r()-.5)*d.hw,y:d.y+(r()-.5)*d.hd,z:d.top*.48+r()*10,vx:Math.cos(t)*spd,vy:Math.sin(t)*spd,vz:75+r()*105,rot:r()*Math.PI,vr:(r()-.5)*12,size,kind:d.kind65,life:1.65+r()*.65,max:2.3,settled:false});
 }
 s.peak=Math.max(s.peak,s.fragments.length);
 if(typeof joltAdd72==='function')try{joltAdd72(g,s,d,sx,sy)}catch(e){reportErr('jolt72',e)}
}
function phys65Hit(g,d,damage,x,y,blast93=false){
 const s=g&&(g.physics65||g.rooms190);
 if(!s||!d||!d.physics65||d.dead65||!s.props.includes(d)||!phys65Finite(damage,x,y)||damage<=0||g.winT>0||g.failT>0)return false;
 if(d.room190)d.edge93=(d.hd>d.hw?y-d.y:x-d.x)<0?-1:1;
 d.hp65=Math.max(0,d.hp65-Math.min(damage,40));s.impacts++;s.revision++;
 if(d.hp65<=0){
  d.dead65=true;s.broken++;
  if(!blast93&&d.room190&&typeof record240==='function')record240(g,1,d.x,d.top*.65,d.y,d.x-x,d.y-y,1);
  if(d.room190&&s.near?.d===d){s.hold=0;s.near=null;s.line=""}
  // Replace the array, not just a flag: 6.3 vision caches invalidate on this topology change.
  g.L.decks=g.L.decks.filter(q=>q!==d);
  if(g.aimC)g.aimCT=0;
  phys65Spawn(g,d,x,y);
 }
 return true;
}
function phys65Blast(g,x,y,rad,dmg){
 if(g?.m?.city98&&phys65Finite(x,y,rad,dmg)&&rad>0&&dmg>0){glassBurst104(g,x,y,rad);blastCity108(g,x,y,rad,dmg)}
 const s=g&&(g.physics65||g.rooms190);if(!s||!phys65Finite(x,y,rad,dmg)||rad<=0||dmg<=0)return;
 const hits=[];
 for(const d of s.props){
  if(d.dead65)continue;
  const dist=Math.hypot(d.x-x,d.y-y),reach=rad+d.br;
  if(dist>=reach)continue;
  // Freeze visibility before breaking any prop. The struck prop itself doesn't occlude itself.
  const n=Math.max(1,Math.min(16,Math.ceil(dist/12)));let blocked=false;
  for(let j=1;j<n;j++){
   const f=j/n,o=shotBlock(g,x+(d.x-x)*f,y+(d.y-y)*f,1,40);
   if(o&&o!==d){blocked=true;break}
  }
  if(!blocked)hits.push([d,dmg*2.4*(1-.6*dist/reach)]);
 }
 if(typeof joltBlast72==='function')joltBlast72(g,x,y,rad);
 for(const [d,damage]of hits)phys65Hit(g,d,damage,x,y,true);
}
function phys65Ceiling(g,P,from,to){
 if(!g.v3||P.climb||!(to>from)||!phys65Finite(from,to))return to;
 let limit=to;const head=50,r=Math.max(1,(P.r||20)*.3);
 for(const d of g.L.decks||[]){
  if(d.solid||deckAt(d,P.x,P.y,r)<0)continue;
  const bot=deckBotL(d,deckLoc(d,P.x,P.y)[1]);
  if(bot>=from+head&&bot<limit+head)limit=bot-head;
 }
 if(limit<to)P.vz=0;
 return limit;
}
// Short, collision-checked reaction to real blast damage. No damage, stun, reward,
// targeting or dash energy is awarded by the impulse; heavy/objective/boss actors remain unchanged.
function phys65Impulse(g,o,x,y,speed){
 const s=g&&g.physics65;if(!s||!o||o.dead||o.hp<=0||!phys65Finite(x,y,speed,o.x,o.y)||speed<=0)return;
 const player=o===g.P;
 if(player?(o.dash>0||o.climb||(o.z||0)>2):o.type!=='trooper'||o.stat||o.boss||o.friend||o.ally)return;
 const dx=o.x-x,dy=o.y-y,d=Math.hypot(dx,dy);if(d<1)return;
 const map=s.kicks,old=map.get(o);if(!old&&map.size>=PHYS65_KICKS)return;
 const v=Math.min(player?95:125,speed),vx=(old?.x||0)+dx/d*v,vy=(old?.y||0)+dy/d*v,l=Math.hypot(vx,vy),scale=Math.min(1,(player?95:125)/Math.max(1,l));
 map.set(o,{x:vx*scale,y:vy*scale});
}
function phys65KickTick(g,dt){
 const s=g.physics65,P=g.P,L=g.L,drag=Math.exp(-8*dt),travel=(1-drag)/8;
 for(const [o,v]of s.kicks){
  const player=o===P;
  if(o.dead||o.hp<=0||(player&&(o.dash>0||o.climb||(o.z||0)>2))||(!player&&!g.en.includes(o))||g.winT>0||g.failT>0){s.kicks.delete(o);continue}
  const r=o.r||20,free=(x,y)=>x>=r&&y>=r&&x<=L.w-r&&y<=L.h-r&&(player?!pHit(g,x,y,r,o.z||0)&&!cageHit(x,y,r):!solidHit(L,x,y,r));
  const nx=o.x+v.x*travel,ny=o.y+v.y*travel;
  if(free(nx,ny)){o.x=nx;o.y=ny}
  else{if(free(nx,o.y))o.x=nx;else v.x=0;if(free(o.x,ny))o.y=ny;else v.y=0}
  v.x*=drag;v.y*=drag;if(Math.hypot(v.x,v.y)<5)s.kicks.delete(o);
 }
}
function phys65FragmentStep(g,p,dt){
 // Subdivide only fast lateral travel. Settled fragments still age once per tick.
 const span=Math.max(Math.abs(p.vx),Math.abs(p.vy))*dt;
 const steps=p.settled?1:Math.min(3,Math.max(1,Math.ceil(span/Math.max(4,p.size*.7))));
 for(let i=0;i<steps;i++)fragment148(g,p,dt/steps)
}
function fragment148(g,p,dt){
 p.life-=dt;if(p.life<=0||p.settled||p.j72)return;
 const L=g.L,k=PHYS65_KINDS[p.kind],r=p.size*.3,h=Math.max(p.z,1),ox=p.x,oy=p.y,nx=ox+p.vx*dt,ny=oy+p.vy*dt;
 // Horizontal collision against actual map geometry at the fragment's height.
 if(nx<r||nx>L.w-r||coverAt(L,nx,oy,r,h)){p.vx*=-k.bounce;p.vy*=.86;p.vr*=-.66}else p.x=nx;
 if(ny<r||ny>L.h-r||coverAt(L,p.x,ny,r,h)){p.vy*=-k.bounce;p.vx*=.86;p.vr*=-.66}else p.y=ny;
 const prev=p.vz;p.vz-=640*dt;const z=p.z+(prev+p.vz)*.5*dt;
 const floor=deckFloor(L,p.x,p.y,p.z-r-DSTEP,0)+r;
 if(z<=floor&&p.vz<=0){p.z=floor;
  if(!p.impacts126)p.impacts126=0;
  if(++p.impacts126>=5){p.vz=p.vx=p.vy=p.vr=0;p.settled=true;return}
  p.vz=-p.vz*k.bounce;const friction=(p.kind===0?.59:.69)*(1-.045*(p.impacts126-1));p.vx*=friction;p.vy*=friction;p.vr*=.6;if(p.vz<18&&Math.hypot(p.vx,p.vy)<20){p.vz=p.vx=p.vy=p.vr=0;p.settled=true}}
 else p.z=Math.max(r,z);
 p.rot+=p.vr*dt;const drag=Math.exp(-.5*dt);p.vx*=drag;p.vy*=drag;
}
function phys65Tick(g,dt){
 const s=g&&(g.physics65||g.rooms190);if(!s||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(.1,dt);
 if(g.physics65)phys65KickTick(g,dt);
 const cap=typeof PERF70!=="undefined"&&PERF70.pressure?Math.min(6,phys65FragmentCap()):phys65FragmentCap();while(s.fragments.length>cap)s.fragments.shift();
 // Fixed visual step with capped catch-up, independent of display refresh.
 s.acc=Math.min(PHYS65_STEP*3,s.acc+dt);
 while(s.acc+1e-9>=PHYS65_STEP){s.acc=Math.max(0,s.acc-PHYS65_STEP);for(let i=s.fragments.length-1;i>=0;i--){const p=s.fragments[i];phys65FragmentStep(g,p,PHYS65_STEP);if(p.life<=0||!phys65Finite(p.x,p.y,p.z,p.vx,p.vy,p.vz))s.fragments.splice(i,1)}}
 if(typeof joltTick72==='function')try{joltTick72(g,dt)}catch(e){LIB72.state.jolt=false;for(const p of s.fragments)p.j72=null;reportErr('jolt72',e)}
}
function phys65Draw2D(g,q,vis){
 const s=(g.physics65||g.rooms190);if(!s)return;
 q.save();
 if(g.rooms190)drawFiles190(g,q,vis);
 else for(const d of s.props){if(d.dead65||!vis(d.x,d.y,d.br+25))continue;const k=PHYS65_KINDS[d.kind65];q.save();q.translate(d.x,d.y);q.rotate(Math.atan2(d.s,d.c));q.fillStyle='rgba(0,0,0,.32)';q.fillRect(-d.hw+6,-d.hd+8,k.w,k.d);
  q.fillStyle=k.col;q.fillRect(-d.hw,-d.hd,k.w,k.d);q.strokeStyle=k.trim;q.lineWidth=3;q.strokeRect(-d.hw,-d.hd,k.w,k.d);
  for(const x of[-d.hw+7,d.hw-7]){q.fillStyle=k.trim;q.fillRect(x-2,-d.hd,4,k.d)}
  if(d.hp65<d.max65){q.strokeStyle='#352e29';q.lineWidth=2;q.beginPath();q.moveTo(-d.hw,-d.hd*.55);q.lineTo(-4,-2);q.lineTo(4,0);q.lineTo(d.hw,d.hd*.6);q.stroke()}
  q.restore();
 }
 for(const p of s.fragments){if(!vis(p.x,p.y,30))continue;const k=PHYS65_KINDS[p.kind],a=Math.min(1,p.life/.35);q.globalAlpha=a*.28;q.fillStyle='#171510';q.fillRect(p.x-p.size*.4,p.y-p.size*.3,p.size*.8,p.size*.6);
  q.save();q.translate(p.x,p.y-p.z*.32);q.rotate(p.rot);q.globalAlpha=a;q.fillStyle=k.col;q.fillRect(-p.size*.5,-p.size*.35,p.size,p.size*.7);q.restore();
 }
 q.restore();
}
function phys65Build3D(g,sc){
 const s=(g.physics65||g.rooms190);if(!s)return null;
 const T=THREE,geo=new T.BoxGeometry(1,1,1),mat=new T.MeshStandardMaterial({roughness:.87,metalness:0,envMapIntensity:.38});
 if(typeof visual64WrapMaterial==='function')visual64WrapMaterial(mat,.16,.65);if(typeof box181==='function'&&typeof SKU154!=='undefined')box181(mat);
 const blocks=new T.InstancedMesh(geo,mat,g.rooms190?s.props.length*40:PHYS65_MAX*18),debris=new T.InstancedMesh(geo,mat,PHYS65_FRAG+(g.rooms190?3:0));
 // Three r128 allocates instanceColor using the current draw count on first write.
 for(const mesh of [blocks,debris]){mesh.setColorAt(0,new T.Color(0xffffff));mesh.instanceColor.setUsage(T.DynamicDrawUsage)}
 blocks.count=debris.count=0;blocks.castShadow=blocks.receiveShadow=true;debris.castShadow=false;debris.receiveShadow=true;
 blocks.frustumCulled=debris.frustumCulled=false;blocks.instanceMatrix.setUsage(T.DynamicDrawUsage);debris.instanceMatrix.setUsage(T.DynamicDrawUsage);
 /* 6.7.1: both meshes share one material, so both need an instance colour buffer from the start (r128 compiles one program per material: a mesh without instanceColor then crashed the render) */
 for(const im of[blocks,debris]){if(!im.instanceColor){im.instanceColor=new T.InstancedBufferAttribute(new Float32Array(im.instanceMatrix.count*3).fill(1),3);im.instanceColor.setUsage(T.DynamicDrawUsage)}}
 sc.add(blocks,debris);return {blocks,debris,obj:new T.Object3D(),color:new T.Color(),revision:-1,broken:-1};
}
function phys65Frame3D(g,sc){
 const s=(g.physics65||g.rooms190);if(!s)return;let v=V3.physics65;if(!v){v=V3.physics65=phys65Build3D(g,sc);if(!v)return}
 if(g.rooms190)trace190(g,sc,v);const o=v.obj,c=v.color;
 const place=(mesh,i,x,y,z,w,h,d,rx,ry,rz,col,shade=1)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(w,h,d);o.updateMatrix();mesh.setMatrixAt(i,o.matrix);c.set(col).convertSRGBToLinear().multiplyScalar(shade);mesh.setColorAt(i,c)};
 const market=gfxLevel()>=2&&!S.set.batt&&(g.rooms190?S.set.hq!==false&&S.set.visual64!==false:typeof market94==='function'&&!!g.m?.site);
 if(v.revision!==s.revision||v.market!==market){
  v.market=market;
  let n=0;
  for(const d of s.props){if(d.room190){n=furniture190(s,d,n,v.blocks,place,market);continue}if(d.dead65)continue;const k=PHYS65_KINDS[d.kind65],angle=Math.atan2(d.s,d.c),shade=.68+.32*d.hp65/d.max65;
   place(v.blocks,n++,d.x,k.h/2,d.y,k.w,k.h,k.d,0,-angle,0,k.col,shade);
   for(const off of[-(k.w/2-6),k.w/2-6])place(v.blocks,n++,d.x+off*d.c,k.h+.7,d.y+off*d.s,5,1.4,k.d,0,-angle,0,k.trim);
   for(const off of[-(k.d/2-3),k.d/2-3])place(v.blocks,n++,d.x-off*d.s,k.h*.55,d.y+off*d.c,k.w,5,2,0,-angle,0,k.trim,shade);
   if(market&&d.kind65===0)n=market94(place,v.blocks,n,d,k,angle,shade,g.m.act);
  }
  v.blocks.count=n;v.blocks.instanceMatrix.needsUpdate=true;if(v.blocks.instanceColor)v.blocks.instanceColor.needsUpdate=true;v.revision=s.revision;if(v.broken!==s.broken){v.broken=s.broken;if(V3.r&&V3.r.shadowMap)V3.r.shadowMap.needsUpdate=true;}
 }
 // Avoid resubmitting identical matrices when no debris is visible.
 const scan=g.rooms190&&!reduceMotion&&!S.set.batt&&!FXLOW&&gfxLevel()>0?progress191(s):0;
 if(g.rooms190)papers147(s,v,scan);
 if(!scan&&!s.fragments.length&&!v.debris.count)return;
 let n=0;
 for(const p of s.fragments){const k=PHYS65_KINDS[p.kind],size=p.size*Math.min(1,p.life/.28);place(v.debris,n++,p.x,p.z,p.y,size,size*(p.kind===1?.33:.63),size*(p.kind===1?.84:.49),p.rot*.6,p.rot,p.rot*.3,k.col);if(p.j72){o.quaternion.copy(p.j72);o.updateMatrix();v.debris.setMatrixAt(n-1,o.matrix)}}
 if(scan)n=sheets191(s,v.debris,n,place,scan);
 v.debris.count=n;if(n){v.debris.instanceMatrix.needsUpdate=true;if(v.debris.instanceColor)v.debris.instanceColor.needsUpdate=true}
}
if(window.__QA)window.__PHYS65={plan:phys65Plan,stats:phys65Stats,hit:phys65Hit,blast:phys65Blast,tick:phys65Tick,ceiling:phys65Ceiling,impulse:phys65Impulse,shot:(g,x,y,r,h)=>shotBlock(g,x,y,r,h),move:(g,p,dt)=>movePlayerPhysics(g,p,dt),bullets:dt=>updBullets(dt),ground:(g,p)=>pGround(g,p),view:(g,sc)=>phys65Build3D(g,sc)};
