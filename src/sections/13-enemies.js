/* ================= enemies ================= */
/* v46 drones: fly like aircraft — the heading turns at a capped rate, speed eases, a slow wide weave instead of jitter; they fly over rocks */
function droneFly(e,dt,ux,uy,d,pAlive){if(e.hd==null){e.hd=Math.atan2(e.vy||uy,e.vx||ux);e.sp=Math.hypot(e.vx,e.vy)}
 let want,spd;if(e.aggro&&pAlive){want=Math.atan2(uy,ux)+Math.sin(e.t*.55+e.seed)*clamp((d-140)/500,0,1)*.35;spd=ET.drone.spd*(d<160?1.08:1)}else{want=Math.atan2(Math.sin(e.t*.18+e.seed),Math.cos(e.t*.13+e.seed));spd=55}
 if(e.recoil>0){e.recoil-=dt;spd=-80*Math.min(1,e.recoil/.5)}
 let da=((want-e.hd+Math.PI)%TAU+TAU)%TAU-Math.PI;const tr=(e.aggro?2.3:1.2)*dt;e.turn=clamp(da,-tr,tr)/Math.max(dt,1e-3);e.hd+=clamp(da,-tr,tr);
 e.sp+=clamp(spd-e.sp,-520*dt,520*dt);e.vx=Math.cos(e.hd)*e.sp;e.vy=Math.sin(e.hd)*e.sp;e.ang=e.hd}
function steer(e,tx,ty,spd,dt,k){k=k||3;if(spd>0&&AVOID[e.type]&&G&&G.L&&!G.snipe){const v=avoidDir(G.L,e,tx,ty,e.r||16);if(v){tx=v[0];ty=v[1]}}e.vx+=(tx*spd-e.vx)*Math.min(1,dt*k);e.vy+=(ty*spd-e.vy)*Math.min(1,dt*k)}
const FR=()=>DIFF[S.set.diff].fire;
function updEnemy(e,dt){if(!combatTarget59(e))return;const g=G,P=g.P;e.t+=dt;e.flash=Math.max(0,e.flash-dt);
 const dx=P.x-e.x,dy=P.y-e.y,d=hyp(dx,dy)||1,ux=dx/d,uy=dy/d;
 if(e.intro>0){e.intro-=dt;e.ang=Math.atan2(dy,dx);return}
 if(e.stun>0){e.stun-=dt;e.sees=false;if(e.sight63){e.sight63.seen=false;e.sight63.next=e.t}if(e.brain63){e.brain63.ready=false;e.brain63.hold=0}if(e.type==='drone'&&e.hd!=null){e.sp*=Math.pow(.25,dt);e.vx=Math.cos(e.hd)*e.sp;e.vy=Math.sin(e.hd)*e.sp;e.turn=0;e.x+=e.vx*dt;e.y+=e.vy*dt;flyBounds(g.L,e,e.r);return}e.vx*=Math.pow(.9,dt*60);e.vy*=Math.pow(.9,dt*60);if(!e.stat){e.x+=e.vx*dt;e.y+=e.vy*dt;pushOut(g.L,e,e.r)}if(e.type!=='node')return}
 const sense=ai63Robot(g,e,dt,d),target=sense?ai63Vector(e,sense,dx,dy,d):null,ready=!!sense?.ready;
 if(!sense&&!e.aggro&&d<640&&e.type!=='trooper'){let hid=false;if(pStance(P)&&d>=340){if(!(e.hidT>g.t)){e.hidT=g.t+.3;e.hidV=!losSee(g,e.x,e.y,P)}hid=e.hidV}if(!hid)e.aggro=true}
 const pAlive=P.hp>0;
 switch(e.type){
  case'drone':droneFly(e,dt,target.ux,target.uy,target.d,pAlive);break;
  case'trooper':trooperAI(e,dt,d,ux,uy,dx,dy,pAlive);break;
  case'eel':{if((!e.aggro&&e.st==='idle')||!pAlive){steer(e,Math.cos(e.t*.4+e.seed),Math.sin(e.t*.6+e.seed),40,dt);break}
   e.cd-=dt;
   if(e.st==='idle'){steer(e,target.ux*.8-target.uy*.6,target.uy*.8+target.ux*.6,ET.eel.spd,dt);e.ang=Math.atan2(e.vy,e.vx);if(ready&&target.d<360&&e.cd<=0){e.st='wind';e.stT=.6;e.lock=Math.atan2(target.dy,target.dx)}}
   else if(e.st==='wind'){e.stT-=dt;e.vx*=Math.pow(.85,dt*60);e.vy*=Math.pow(.85,dt*60);e.ang=e.lock;if(e.stT<=0){e.st='dash';e.stT=.5;e.vx=Math.cos(e.lock)*540;e.vy=Math.sin(e.lock)*540}}
   else if(e.st==='dash'){e.stT-=dt;if(e.stT<=0){e.st='idle';e.cd=2.2*FR()}}
   break}
  case'turret':if(sense.known)e.ang+=angDiff(e.ang,Math.atan2(target.dy,target.dx))*Math.min(1,dt*3);e.cd=Math.max(0,e.cd-dt);if(e.cd<=0&&ready&&d<480&&pAlive){for(let i=-1;i<=1;i++)eShot(e,e.ang+i*.2,210,ET.turret.dmg,{col:'#ff3d6e'});e.cd=2.3*FR()}break;
  case'sentinel':if(sense.known)e.ang+=angDiff(e.ang,Math.atan2(target.dy,target.dx))*Math.min(1,dt*1.2);e.cd=Math.max(0,e.cd-dt);if(e.cd<=0&&ready&&d<620&&pAlive){for(let i=-1;i<=1;i++)eShot(e,e.ang+i*.22,190,ET.sentinel.dmg,{r:9,col:'#5cf2d0'});e.cd=2.8*FR()}break;
  case'mine':if(e.st==='idle'&&d<80&&pAlive){e.st='arm';e.stT=.7}if(e.st==='arm'){e.stT-=dt;if(e.stT<=0)killEnemy(e)}break;
  case'pylon':case'relay':e.ang+=dt;e.cd-=dt;if(e.cd<=0&&d<620&&pAlive){const cnt=g.en.filter(o=>!o.dead&&o.type==='drone').length;if(cnt<10){const a=rnd(0,TAU);g.en.push(mkEnemy('drone',e.x+Math.cos(a)*(e.r+20),e.y+Math.sin(a)*(e.r+20),{aggro:true}));ring(g,e.x,e.y,e.r*1.8,'#ff3dd2',.5)}e.cd=(e.type==='relay'?5.5:7)}
   if(e.type==='relay'&&d<500&&pAlive){e.c2=(e.c2??2)-dt;if(e.c2<=0){for(let i=0;i<8;i++)eShot(e,e.ang+i*TAU/8,150,8,{col:'#ff3dd2'});e.c2=3.2*FR()}}break;
  case'node':e.cd=Math.max(0,e.cd-dt);if(e.cd<=0&&ready&&pAlive&&d<700){eShot(e,Math.atan2(target.dy,target.dx),200,ET.node.dmg,{col:'#ff3dd2'});e.cd=2.4*FR()}return;
  case'torpedo':{const a=Math.atan2(e.vy,e.vx)||e.ang;const na=a+clamp(angDiff(a,Math.atan2(dy,dx)),-2*dt,2*dt);e.vx=Math.cos(na)*ET.torpedo.spd;e.vy=Math.sin(na)*ET.torpedo.spd;e.ang=na;e.life=(e.life??5)-dt;if(Math.random()<1-Math.pow(.6,dt*60))bubbles(g,e.x,e.y,1,3);if(e.life<=0){killEnemy(e);return}break}
  case'hammer':updHammer(e,dt,dx,dy,d);break;
  case'crab':updCrab(e,dt,dx,dy,d);break;
  case'vex':updVex(e,dt,dx,dy,d);break;case'koko':updKoko(e,dt,dx,dy,d);break;
  case'crown':updCrown(e,dt,dx,dy,d);return;
 }
 if(!e.stat){
  // separation
  const fly=e.type==='drone';for(const o of g.en){if(o===e||o.dead||o.stat||o.boss)continue;const sx=e.x-o.x,sy=e.y-o.y,sd=hyp(sx,sy);if(sd>0&&sd<e.r+o.r+6){const k=fly?(o.type==='drone'?1.2:0):10;e.x+=sx/sd*60*dt*k*.5;e.y+=sy/sd*60*dt*k*.5;if(!fly){e.vx+=sx/sd*60*dt*10;e.vy+=sy/sd*60*dt*10}}}
  if(!Number.isFinite(e.vx)||!Number.isFinite(e.vy)){e.vx=0;e.vy=0}e.x+=e.vx*dt;e.y+=e.vy*dt;const beforeHit=e.type==='hammer'&&e.st==='charge'?hyp(e.vx,e.vy):0,hit=fly?flyBounds(g.L,e,e.r):pushOut(g.L,e,e.r);
  if(hit&&e.type==='hammer'&&e.st==='charge'&&e.stT<.75&&beforeHit>260){e.st='dazed';e.stT=1.6;e.vx*=-.2;e.vy*=-.2;shake(12);A.sfx('boom');burst(g,e.x,e.y,20,'#b9c8db',260,.6,4);bubbles(g,e.x,e.y,14,40)}
  if(hit&&e.type==='torpedo'){killEnemy(e);return}
 }
 // contact damage
 const contactDx=P.x-e.x,contactDy=P.y-e.y,contactD2=contactDx*contactDx+contactDy*contactDy,contactR=e.r+P.r*.7;
 if(pAlive&&combatTarget59(e)&&contactD2<contactR*contactR&&!(g.v3&&g.L?.urb?.gallery100&&P.z>=90+(e.z||0))){const contactD=Math.sqrt(contactD2),cnx=contactD>1e-6?contactDx/contactD:ux,cny=contactD>1e-6?contactDy/contactD:uy;
  if(e.type==='drone'){if(!(e.recoil>0)){hurtPlayer(ET.drone.dmg*DIFF[S.set.diff].dmg,e);e.recoil=1.1}}
  else if(e.type==='eel'){hurtPlayer(ET.eel.dmg*DIFF[S.set.diff].dmg*(e.st==='dash'?1:.5),e);e.vx=-cnx*200;e.vy=-cny*200;e.st='idle';e.cd=1.5}
  else if(e.type==='torpedo'){killEnemy(e)}
  else if(e.boss){hurtPlayer(ET[e.type].dmg*DIFF[S.set.diff].dmg*(e.dmgMul||1)*(e.st==='charge'?1.4:1),e);const need=e.r+P.r*.7+2;P.x=e.x+cnx*need;P.y=e.y+cny*need;pushOut(g.L,P,P.r);if(!(G.t-(P.kbAt??-9)<.35)){P.kbAt=G.t;let nx=cnx,ny=cny;if(e.st==='charge'){const la=e.lock??e.ang,cx=Math.cos(la),cy=Math.sin(la),sd=(cnx*-cy+cny*cx)>=0?1:-1;nx=-cy*sd*.85+cnx*.15;ny=cx*sd*.85+cny*.15;const l=hyp(nx,ny)||1;nx/=l;ny/=l}P.vx=nx*480;P.vy=ny*480}}
 }}

function phase2(e){const g=G;if(e.phase63||e.hp>e.max*.5)return false;e.phase63=true;g.bossPhase2=true;if(g.v3&&e.type!=="koko")impact129(g,e,2);dropPw(e.x,e.y);queueRadio(g.m.radio.p2);A.sfx('alarm');return true}
function spawnAround(type,n,dist,support=false){const g=G,P=g.P;if(support)n=ai63SupportAllowance(g,n);for(let i=0;i<n;i++){let s=null;for(let k=0;k<30;k++){const a=rnd(0,TAU),x=clamp(P.x+Math.cos(a)*dist,60,g.L.w-60),y=clamp(P.y+Math.sin(a)*dist,60,g.L.h-60);if(support?(!solidHit(g.L,x,y,Math.max(30,ET[type].r||0))&&hyp(x-P.x,y-P.y)>=dist*.7&&!g.en.some(o=>!o.dead&&hyp(o.x-x,o.y-y)<o.r+(ET[type].r||16)+12)):!rockHit(g.L,x,y,30)){s={x,y};break}}if(s){g.en.push(mkEnemy(type,s.x,s.y,{aggro:true,...(support?{support63:true}:{})}));bubbles(g,s.x,s.y,6,10)}}}
function updHammer(e,dt,dx,dy,d){const g=G,ux=dx/d,uy=dy/d,p2=G.bossPhase2;
 if(phase2(e))spawnAround('drone',3,380,true);
 if(p2){e.spawnT=(e.spawnT??10)-dt;if(e.spawnT<=0){e.spawnT=11;spawnAround('drone',2,420,true)}}
 e.stT-=dt;const sp=p2?1.25:1;
 switch(e.st){
  case'idle':e.st='swim';e.stT=2.4;e.seq=0;break;
  case'swim':{const tang=Math.atan2(-dy,-dx)+.9*dt;const tx=G.P.x+Math.cos(tang)*290-e.x,ty=G.P.y+Math.sin(tang)*290-e.y,l=hyp(tx,ty)||1;steer(e,tx/l,ty/l,170*sp,dt,2);e.ang=Math.atan2(dy,dx);
   e.cd-=dt;if(e.cd<=0){for(let i=-1;i<=1;i++)eShot(e,e.ang+i*.16,230,9,{col:'#ff3d6e'});e.cd=.95*FR()/sp}
   if(e.stT<=0){e.seq++;if(ai63Pattern(e,d)==='wind'){e.st='wind';e.stT=ai63Wind(.85/sp,p2);e.lock=Math.atan2(dy,dx);e.locked63=false}else{e.st='burst';e.stT=.65}}break}
  case'wind':e.vx*=Math.pow(.88,dt*60);e.vy*=Math.pow(.88,dt*60);if(e.stT>.3)e.lock+=angDiff(e.lock,Math.atan2(dy,dx))*Math.min(1,dt*2);else if(!e.locked63){e.locked63=true;const lane=hammerLane(g,e);if(lane!==null)e.lock=lane}e.ang=e.lock;if(e.stT<=0){const la=ai63ClearStart(g,e,e.lock,260)?e.lock:null;if(la===null){e.st='swim';e.stT=.7;e.seq--;break}e.lock=e.ang=la;e.st='charge';e.stT=.85;e.vx=Math.cos(e.lock)*200*sp;e.vy=Math.sin(e.lock)*200*sp;A.sfx('dash')}break;
  case'charge':{const v0=hyp(e.vx,e.vy),vt=720*sp;if(v0<vt){const ns=Math.min(vt,v0+vt*dt*6);e.vx=Math.cos(e.lock)*ns;e.vy=Math.sin(e.lock)*ns}}if(Math.random()<1-Math.pow(.5,dt*60))bubbles(g,e.x,e.y,1,20);if(e.stT<=0){e.st='swim';e.stT=2.2}break;
  case'dazed':e.vx*=Math.pow(.92,dt*60);e.vy*=Math.pow(.92,dt*60);if(e.stT<=0){e.st='swim';e.stT=2}break;
  case'burst':e.vx*=Math.pow(.9,dt*60);e.vy*=Math.pow(.9,dt*60);if(e.stT<=0){const n=p2?16:13;for(let r=0;r<(p2?2:1);r++)for(let i=0;i<n;i++)eShot(e,i*TAU/n+r*.2+e.t,170+r*45,9,{col:'#ff3d6e'});ring(g,e.x,e.y,90,'#ff3d6e',.4);e.st='swim';e.stT=2.4}break;
 }}
function updCrab(e,dt,dx,dy,d){const g=G,p2=g.bossPhase2;
 if(phase2(e))spawnAround('trooper',2,380,true);
 if(p2){e.spawnT=(e.spawnT??12)-dt;if(e.spawnT<=0){e.spawnT=13;spawnAround(Math.random()<.5?'trooper':'drone',2,420,true)}}
 e.stT-=dt;e.ang+=angDiff(e.ang,Math.atan2(dy,dx))*Math.min(1,dt*1.5);
 const ux=dx/d,uy=dy/d;
 switch(e.st){
  case'idle':e.st='walk';e.stT=1.6;e.seq=0;break;
  case'walk':{const range97=e.pattern63?.last==='claw'?285:e.pattern63?.last==='mortar'?205:240;
   steer(e,d>range97?ux:-ux,d>range97?uy:-uy,60,dt,1.5);}if(e.stT<=0){e.seq++;e.st=ai63Pattern(e,d);const s=e.st==='claw'?1:e.st==='skitter'?2:0;e.stT=s===2?.8:0;e.vol=0;e.cd=s===2?0:.7;if(s!==2){e.tgx=G.P.x;e.tgy=G.P.y;ring(g,e.x,e.y,110,s===1?'#ff6a3d':'#ffb25c',.55)}if(e.st==='skitter'){const sd=Math.random()<.5?1:-1;e.vx=-uy*sd*280;e.vy=ux*sd*280}}break;
  case'claw':e.vx*=Math.pow(.9,dt*60);e.vy*=Math.pow(.9,dt*60);e.cd-=dt;if(e.cd<=0){const n=p2?9:7,sp=p2?1.1:.9;const aim90=e.vol===0&&Number.isFinite(e.tgx)&&Number.isFinite(e.tgy)?Math.atan2(e.tgy-e.y,e.tgx-e.x):Math.atan2(dy,dx);for(let i=0;i<n;i++)eShot(e,aim90-sp/2+sp*i/(n-1),200,9,{col:'#ff6a3d'});e.vol++;e.cd=.5*FR();if(e.vol>=(p2?4:3)){e.st='walk';e.stT=1.8}}break;
  case'skitter':if(e.stT<=0){e.st='walk';e.stT=1}break;
  case'mortar':e.vx*=Math.pow(.9,dt*60);e.vy*=Math.pow(.9,dt*60);e.cd-=dt;if(e.cd<=0){const a=Math.atan2(dy,dx)+rnd(-.5,.5);eShot(e,a,Math.min(260,d*.75)+rnd(-20,20),14,{r:14,col:'#ffb25c',life:1.3,split:p2?10:8});e.vol++;e.cd=.35;if(e.vol>=4){e.st='walk';e.stT=1.8}}break;
 }}
/* v46 Koko the Fox, on foot: circles you firing golden 3-round bursts, crouches (light flashes) and dashes in a straight line,
   and in phase 2 calls his guards and fires a crown shockwave ring */
function updKoko(e,dt,dx,dy,d){const g=G,P=g.P,p2=g.bossPhase2;
 if(phase2(e)){spawnAround('trooper',2,340,true);e.ringT=2}
 e.recover63=Math.max(0,(e.recover63||0)-dt);
 if((g.tf?.warnT>0||g.tf?.t>=0)&&(e.st==='strafe'||e.st==='wind')){e.st='strafe';e.stT=Math.max(e.stT,.7);steer(e,0,0,0,dt,5);return}
 e.stT-=dt;e.ang=Math.atan2(dy,dx);
 switch(e.st){
  case'idle':e.st='strafe';e.stT=3.2;e.cd=1;e.burst=0;break;
  case'strafe':{const dir=e.side||(e.side=Math.random()<.5?1:-1);const tang=Math.atan2(-dy,-dx)+dir*.75*dt*(p2?1.3:1);const want=p2?250:290;const tx=P.x+Math.cos(tang)*want-e.x,ty=P.y+Math.sin(tang)*want-e.y,l=hyp(tx,ty)||1;steer(e,tx/l,ty/l,p2?200:160,dt,3);
   e.cd-=dt;if(e.cd<=0&&e.recover63<=0){eShot(e,e.ang+rnd(-.05,.05),340,9,{col:'#ffd84a',r:6});e.burst++;if(e.burst>=3){e.burst=0;e.cd=(p2?.75:1.05)*FR()}else e.cd=.12}
   if(p2){e.ringT=(Number.isFinite(e.ringT)?e.ringT:2)-dt;if(e.ringT<=0&&e.recover63<=0){e.ringT=7;pulse133(e);ring(g,e.x,e.y,90,'#ffd84a',.5)}}
   if(e.stT<=0){e.st='wind';e.stT=ai63Wind(.7,p2);e.lock=e.ang;e.vx*= .2;e.vy*= .2;if(Math.random()<.3)e.side=-e.side}break}
  case'wind':steer(e,0,0,0,dt,8);if(e.stT>.3)e.lock=e.ang;if(e.stT<=0){if(!ai63ClearStart(g,e,e.lock,100)){e.st='strafe';e.stT=1.2;e.recover63=.7;e.cd=Math.max(e.cd,.7);break}e.st='charge';e.stT=.42;A.sfx('dash')}break;
  case'charge':e.vx=Math.cos(e.lock)*640;e.vy=Math.sin(e.lock)*640;if(e.stT<=0){e.st='strafe';e.stT=p2?2.6:3.4;e.recover63=.65;e.cd=Math.max(e.cd,.65);e.vx*= .25;e.vy*= .25}break}}
function updVex(e,dt,dx,dy,d){const g=G,p2=g.bossPhase2,P=g.P;
 if(phase2(e))spawnAround('eel',3,380,true);
 e.stT-=dt;
 switch(e.st){
  case'idle':e.st='strafe';e.stT=3;e.seq=0;e.spin=0;break;
  case'strafe':{const tang=Math.atan2(-dy,-dx)+.6*dt;const tx=P.x+Math.cos(tang)*330-e.x,ty=P.y+Math.sin(tang)*330-e.y,l=hyp(tx,ty)||1;steer(e,tx/l,ty/l,180,dt,2);e.ang+=angDiff(e.ang,Math.atan2(e.vy,e.vx))*Math.min(1,dt*3);
   e.cd-=dt;if(e.cd<=0){const arms=p2?4:3;for(let i=0;i<arms;i++)eShot(e,e.spin+i*TAU/arms,175,9,{col:'#ff3d6e'});e.spin+=.32;e.cd=.28*FR()}
   if(e.stT<=0){e.seq++;e.st=ai63Pattern(e,d);e.stT=e.st==='torp'?1.7:1.6;e.vol=0;e.cd=e.st==='torp'?.5:0;if(e.st==='cloak'){e.cloak=true;ring(g,e.x,e.y,90,'#7e8fa8',.5);e.dest=null;for(let k=0;k<30;k++){const a=rnd(0,TAU),x=clamp(P.x+Math.cos(a)*320,90,g.L.w-90),y=clamp(P.y+Math.sin(a)*320,90,g.L.h-90);if(ai63Landing(g,e,x,y)){e.dest={x,y};break}}}}break}
  case'torp':e.vx*=Math.pow(.92,dt*60);e.vy*=Math.pow(.92,dt*60);e.ang+=angDiff(e.ang,Math.atan2(dy,dx))*Math.min(1,dt*3);e.cd-=dt;if(e.cd<=0&&e.vol<(p2?4:3)){const a=e.ang+rnd(-.8,.8);g.en.push(mkEnemy('torpedo',e.x+Math.cos(a)*50,e.y+Math.sin(a)*50,{vx:Math.cos(a)*160,vy:Math.sin(a)*160,aggro:true,life:5,hp:2*DIFF[S.set.diff].hp}));e.vol++;e.cd=.32;A.sfx('eshoot')}if(e.stT<=0){e.st='strafe';e.stT=3}break;
  case'cloak':e.vx*=Math.pow(.95,dt*60);e.vy*=Math.pow(.95,dt*60);if(e.dest&&Math.random()<dt*8)ring(g,e.dest.x,e.dest.y,70,'#ff3d6e',.35);if(e.stT<=0){const s=e.dest;if(s&&ai63Landing(g,e,s.x,s.y)){e.x=s.x;e.y=s.y}e.dest=null;e.cloak=false;const n=p2?18:14;for(let i=0;i<n;i++)eShot(e,i*TAU/n,160,9,{col:'#ff3d6e'});ring(g,e.x,e.y,100,'#ff3d6e',.5);e.st='strafe';e.stT=3}break;
 }}
function updCrown(e,dt,dx,dy,d){const g=G;
 e.ang+=dt*.5;e.spin=(e.spin||0);
 if(!e.init){e.init=true;e.st='shielded';e.cycle=0;spawnNodes(e,4)}
 if(phase2(e))spawnAround('eel',2,420,true);
 const nodes=g.en.filter(n=>n.type==='node'&&!n.dead&&n.owner===e);
 nodes.forEach((n,i)=>{const a=e.ang+i*TAU/nodes.length;n.x=e.x+Math.cos(a)*190;n.y=e.y+Math.sin(a)*190});
 if(e.st==='shielded'&&nodes.length===0){e.st='open';e.stT=9.5;e.cd=Math.max(e.cd,.65);A.sfx('alarm');g.banner='CORE EXPOSED';g.bannerT=1.4;ring(g,e.x,e.y,160,'#ffd84a',.6)}
 if(e.st==='open'){e.stT-=dt;if(e.stT<=0){e.cycle++;e.st='shielded';spawnNodes(e,Math.max(2,4-e.cycle));ring(g,e.x,e.y,200,'#b9c8db',.6)}}
 e.cd-=dt;const open=e.st==='open';
 if(e.cd<=0&&g.P.hp>0){const arms=open?6:4;for(let i=0;i<arms;i++)eShot(e,e.spin+i*TAU/arms,open?175:145,9,{col:'#ff3dd2'});e.spin+=open?.27:.21;e.cd=(open?.24:.36)*FR()}
 e.eelT=(e.eelT??9)-dt;if(e.eelT<=0){e.eelT=12;if(g.en.filter(o=>!o.dead&&o.type==='eel').length<5)spawnAround('eel',2,460,true)}
 if(g.P.hp>0&&d<e.r+g.P.r*.7){hurtPlayer(20*DIFF[S.set.diff].dmg,e);g.P.vx=dx/d*460;g.P.vy=dy/d*460}}
function spawnNodes(e,n){for(let i=0;i<n;i++)G.en.push(mkEnemy('node',e.x,e.y,{owner:e,cd:rnd(1,2.5)}))}

