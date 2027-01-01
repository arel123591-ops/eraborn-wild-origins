/* ================= 166.0 to 170.0: car cover, lighter far shadows, people who jump aside, and driving a city car =================
   City levels with the traffic of 155 and a 3D view only (solid156). Without cars every hook is a no-op, and nothing here runs in Sniper Ops or in the protected levels. */
/* ---------- 166 soldiers use wrecks and standing cars as cover ---------- */
function cover166(g,e,P,prior){const L=solid156(g);if(!L)return prior;let best=prior,score=prior?Math.hypot(e.x-prior.x,e.y-prior.y)+20:330;const r=(e.r||17)+7;
 for(const c of L){if(c.off||c.me||c.w&&c.w.t<1.5||!c.w&&!c.park&&!(c.v<12&&c.wait>.6)||Math.hypot(c.x-e.x,c.y-e.y)>330||Math.hypot(c.x-P.x,c.y-P.y)<170)continue;
  /* the side away from the player: step out of the box along that line */const s=Math.sin(c.a),o=Math.cos(c.a),ax=c.x-P.x,ay=c.y-P.y,al=Math.hypot(ax,ay)||1,lx=(ax*o+ay*s)/al,lz=(ay*o-ax*s)/al,b=box156(c)[0],k=Math.min((b[1]+r)/Math.max(.05,Math.abs(lx)),(b[2]+r)/Math.max(.05,Math.abs(lz))),x=c.x+ax/al*k,y=c.y+ay/al*k,d=Math.hypot(e.x-x,e.y-y);
  if(d>=score||x<40||y<40||x>g.L.w-40||y>g.L.h-40||solidHit(g.L,x,y,(e.r||17)*.9)||touch156(g,x,y,(e.r||17)*.8,0))continue;score=d;best={x,y,k:c,car166:c}}
 return best}
/* a car that drove off is no cover any more */
function gone166(e){const c=e.cov&&e.cov.car166;return!!(c&&(c.off||c.me||!c.w&&!c.park&&c.v>25))}
/* ---------- 167 soldiers, drones and mines far away cast no shadow: each one is ten to thirty separate parts in the shadow map, and from 850 units its shadow is a speck ---------- */
const SHADE167={n:0,off:0,parts:0};
function shade167(g){if(typeof fxCity690!=='function'||!fxCity690(g)||g.snipe||!V3.dyn)return;const Q=SHADE167;if(++Q.n%12)return;Q.off=Q.parts=0;
 for(const[e,o]of V3.dyn){if(!o||!o.traverse||!e||typeof e!=='object')continue;const p=o.position,L=o.userData.far167,d=Math.hypot(p.x-g.P.x,p.z-g.P.y),far=!e.boss&&d>(L?800:850);
  if(far){const l=L||(o.userData.far167=[]);o.traverse(m=>{if(m.isMesh&&m.castShadow){m.castShadow=false;l.push(m)}});Q.off++;Q.parts+=l.length}else if(L){for(const m of L)m.castShadow=true;o.userData.far167=null}}}
/* ---------- 169 people jump out of the way of a car that comes at them ---------- */
function dodge169(g){const W=g.walk90,L=solid156(g);if(!W||!L)return 0;let n=0;for(const c of L){const v=Math.abs(c.v||0);if(c.off||c.w||v<70)continue;const q=c.v<0?-1:1,s=Math.sin(c.a)*q,o=Math.cos(c.a)*q,reach=130+v*(c.me?.85:.4);
  for(const p of W.list){const dx=p.x-c.x,dy=p.y-c.y,l=dx*o+dy*s,z=dy*o-dx*s;if(l<-60||l>reach||Math.abs(z)>70)continue;const k=z<0?-1:1;p.angle=Math.atan2(o*k+s*.25,-s*k+o*.25);p.alert=g.t+1.1;p.mate155=null;n++;if(!c.me&&l<150&&!(c.honk>g.t)&&Math.hypot(c.x-g.P.x,c.y-g.P.y)<760){c.honk=g.t+5+Math.random()*6;try{A.sfx('horn159',c.x,c.y,(c.n%4)/3)}catch(_){}}}}return n}
/* ---------- 170 drive a city car ---------- */
const DRIVE170={r:44,top:560,back:190,near:62,hp:110,btn:null,yaw:0,look:0,cam:null,said:0};
function free170(g){return!!(g&&mode==='play'&&g.v3&&!g.snipe&&!g.mini&&!g.lab&&!g.demo&&!g.m.nofire&&!(g.fv&&!g.fv.done)&&!(g.winT>0)&&!(g.failT>0)&&g.P.hp>0&&!g.P.climb&&!DV.on&&!KC.on)}
/* the car within reach, or null */
function near170(g){const L=solid156(g),P=g.P;if(!L||!free170(g)||g.car170||(P.z||0)>70)return null;let b=null,bd=DRIVE170.near;for(const c of L){if(c.off||c.w||c.v>(c.hunt?70:330))continue;const s=Math.sin(c.a),o=Math.cos(c.a),dx=P.x-c.x,dy=P.y-c.y,q=box156(c)[0],d=Math.hypot(Math.max(0,Math.abs(dx*o+dy*s-q[0])-q[1]),Math.max(0,Math.abs(dy*o-dx*s)-q[2]));if(d<bd){bd=d;b=c}}return b}
function release170(c){const N=CITY155.net;if(N)for(const k in N.busy)if(N.busy[k]===c)delete N.busy[k]}
function enter170(g){const c=near170(g);if(!c)return false;const P=g.P;release170(c);Object.assign(c,{me:true,park:0,cross:null,next:null,panic:0,wait:0,v:c.v*.4,brake:false});if(!(c.hp170>0))c.hp170=DRIVE170.hp-Math.min(60,c.hits*4);
 g.car170=c;g.car170v={x:Math.cos(c.a)*c.v,y:Math.sin(c.a)*c.v,r:P.r};P.r=DRIVE170.r;P.crouchOn=false;P.dash=0;P.reloadT=0;P.x=c.x;P.y=c.y;P.z=P.vz=P.vx=P.vy=0;P.fz0=0;P.on156=null;DRIVE170.yaw=g.yaw;DRIVE170.look=0;DRIVE170.cam=null;document.body.classList.add('drive170');try{A.sfx('metal159',c.x,c.y)}catch(_){}
 if(!DRIVE170.said){DRIVE170.said=1;g.banner=I.touch?'FIRE: GAS · JUMP: HANDBRAKE · SHOOT':PAD.on?'R2 GAS · L2 BRAKE · CROSS HANDBRAKE · L1 SHOOT':'W GAS · SPACE HANDBRAKE · MOUSE SHOOT · F GET OUT';g.bannerT=3}return true}
/* out on the free side; thrown: the car is a wreck */
function exit170(g,thrown){const c=g.car170;if(!c)return;const P=g.P,V=g.car170v;g.car170=null;g.car170v=null;P.r=V.r;c.me=false;document.body.classList.remove('drive170');c.v=0;c.steer=0;if(!c.w&&!c.off)c.park=g.t||.01;
 const s=Math.sin(c.a),o=Math.cos(c.a);let put=null;for(const[l,z]of[[0,-64],[0,64],[-126,0],[126,0],[-90,-70],[90,70],[90,-70],[-90,70],[0,-96],[0,96]]){const x=c.x+l*o-z*s,y=c.y+l*s+z*o;if(x>30&&y>30&&x<g.L.w-30&&y<g.L.h-30&&!solidHit(g.L,x,y,P.r)&&!touch156(g,x,y,P.r*.8,0)){put=[x,y];break}}
 if(put){P.x=put[0];P.y=put[1]}else{/* boxed in: stand on the roof */P.z=box156(c)[1][4]+1}P.vx=P.vy=P.vz=0;P.fz0=P.z||0;P.ang=g.yaw=DRIVE170.cam?DRIVE170.cam.yaw:c.a;P.inv=Math.max(P.inv||0,thrown?.9:.25);P.fireHeld59=false;if(thrown){P.hp=Math.max(1,P.hp-12);P.hurtFlash=.3;shake(9);vib(60)}}
function toggle170(){const g=G;if(!g||mode!=='play')return false;if(g.car170){exit170(g,false);return true}return enter170(g)}
/* damage meant for the driver: the body takes it, a third comes through */
function armor170(g,d){const c=g.car170;if(!c)return d;c.hp170-=d;c.hits++;burst155('spark',4,c.x+rn155(50),34,c.y+rn155(30),110,90,0xffc070);if(c.dent[3]<14)c.dent=[rn155(70),34,rn155(34),Math.min(14,c.dent[3]+1.6)];return d*.34}
/* three discs along the car against walls, rocks, stairs and the edge of the level, pushed out the way the hero is. Returns [push x, push y, turn, point x, point y] or null */
function wall170(g,c){const s=Math.sin(c.a),o=Math.cos(c.a);let mx=0,my=0,turn=0,px=0,py=0,best=0;g.raw170=true;try{for(const l of[62,0,-62]){const q={x:c.x+l*o,y:c.y+l*s,z:0,vx:0,vy:0},x=q.x,y=q.y;pPush(g,q,33);const dx=q.x-x,dy=q.y-y,d=Math.hypot(dx,dy);if(d<.01)continue;turn+=clamp((o*dy-s*dx)*l/5200,-.05,.05);if(d>best){best=d;mx=dx;my=dy;px=x-dx/d*33;py=y-dy/d*33}}}finally{g.raw170=false}return best?[mx,my,turn,px,py]:null}
/* one step; f gas -1..1, t steering -1..1, hb handbrake */
function roll170(g,c,f,t,hb,dt){const V=g.car170v,o=Math.cos(c.a),s=Math.sin(c.a);let u=V.x*o+V.y*s,w=V.y*o-V.x*s;const D=DRIVE170;
 if(f>0)u+=(u<0?760:330*(1-Math.max(0,u)/D.top)+20)*f*dt;else if(f<0)u+=(u>8?-720:u>-D.back?-250:0)*-f*dt;else u*=Math.exp(-dt*.55);if(hb)u*=Math.exp(-dt*1.6);u=clamp(u,-D.back,D.top);
 const k=clamp(Math.abs(u)/130,0,1)*(1-.42*Math.abs(u)/D.top),da=t*k*(hb?3:2.35)*(u<0?-1:1)*dt;c.steer=lerp(c.steer||0,t*.5,Math.min(1,dt*9));w*=Math.exp(-dt*(hb?1.5:VIS64.wet.value>.35?4.2:7));
 const x0=c.x,y0=c.y,a0=c.a;c.a+=da;V.x=u*o-w*s;V.y=u*s+w*o;const v=Math.hypot(V.x,V.y),n=Math.max(1,Math.ceil(v*dt/14));let hit=null,bump=0;
 for(let i=0;i<n;i++){c.x+=V.x*dt/n;c.y+=V.y*dt/n;for(let z=0;z<3;z++){const q=wall170(g,c);if(!q)break;const l=Math.hypot(q[0],q[1]),nx=q[0]/l,ny=q[1]/l,b=-(V.x*nx+V.y*ny);c.x+=q[0]*1.02;c.y+=q[1]*1.02;c.a+=q[2];if(b>0){V.x+=nx*b*1.12;V.y+=ny*b*1.12}if(b>bump){bump=b;hit=q}}}
 /* nowhere to go: back to where the car stood */if(solidHit(g.L,c.x,c.y,20)){c.x=x0;c.y=y0;c.a=a0;V.x*=-.2;V.y*=-.2}
 const old=c.v;c.v=V.x*Math.cos(c.a)+V.y*Math.sin(c.a);c.roll+=c.v*dt;const acc=(c.v-old)/Math.max(dt,.004),q=1-Math.exp(-dt*7);c.rz=lerp(c.rz,clamp(acc*.00009,-.05,.035),q);c.rx=lerp(c.rx,clamp(da/Math.max(dt,.004)*c.v*.00012,-.07,.07),q);c.brake=f<0&&u>8||hb;
 if((hb||Math.abs(w)>90)&&v>130&&Math.random()<dt*26){emit155('smoke',c.x-o*55+rn155(24),5,c.y-s*55+rn155(24),V.x*.1,12,V.y*.1,0xb9b2a8,.45);if(!(c.skid>g.t)){c.skid=g.t+.55;try{A.sfx('skid159',c.x,c.y)}catch(_){}}}
 if(hit&&bump>120){c.hp170-=(bump-100)*.05;const dx=hit[3]-c.x,dy=hit[4]-c.y;c.dent=[clamp(dx*o+dy*s,-88,88),30,clamp(dy*o-dx*s,-36,36),Math.max(c.dent[3],Math.min(20,bump*.035))];burst155('spark',10,hit[3],26,hit[4],170,110,0xffbf6a);if(bump>330)burst155('glass',8,hit[3],44,hit[4],120,110,0xcfe4ea);shake(Math.min(9,bump*.016));try{A.sfx('metal159',c.x,c.y)}catch(_){}}
 return v}
function crash170(g,c){const V=g.car170v;for(const o of CITY155.cars){if(o===c||o.off)continue;const dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy);if(d>200)continue;const s=Math.sin(c.a),q=Math.cos(c.a);let t=null;for(const l of[70,0,-70]){const px=c.x+l*q,py=c.y+l*s;t=touch156(g,px,py,34,0);if(t&&t[0]===o)break;t=null}if(!t)continue;
  const nx=t[1],ny=t[2],rel=-(V.x*nx+V.y*ny);if(!block170x(g,c,c.x+nx*t[3],c.y+ny*t[3])){c.x+=nx*t[3];c.y+=ny*t[3]}if(rel>0){V.x+=nx*rel*1.15;V.y+=ny*rel*1.15}
  if(rel>150&&!(o.ram170>g.t)){o.ram170=g.t+.6;o.park=0;c.hp170-=rel*.045;c.dent=[clamp(-(nx*q+ny*s)*88,-88,88),30,clamp(-(ny*q-nx*s)*34,-34,34),Math.max(c.dent[3],Math.min(22,rel*.045))];smash155(g,o,(o.x+c.x)/2,(o.y+c.y)/2,-nx*rel*.75,-ny*rel*.75,rel*.8,true);shake(Math.min(10,rel*.02));vib(30)}}}
function block170x(g,c,x,y){const s=Math.sin(c.a),o=Math.cos(c.a);return[-60,0,60].some(l=>solidHit(g.L,x+l*o,y+l*s,31))}
/* soldiers in front of the hood are run over; street people never are, they jump aside (169) */
function ram170(g,c,v){if(v<130)return;const s=Math.sin(c.a),o=Math.cos(c.a);for(const e of g.en){if(e.dead||e.friend||e.ally||e.ram170>g.t||(e.z||e.zH||0)>60)continue;const dx=e.x-c.x,dy=e.y-c.y,r=(e.r||18)+6;if(Math.abs(dx*o+dy*s)>100+r||Math.abs(dy*o-dx*s)>38+r)continue;e.ram170=g.t+.7;const big=e.boss||e.type==='tank'||(e.r||0)>40;if(big){c.hp170-=v*.06;g.car170v.x*=.25;g.car170v.y*=.25}if(hitEnemy(e,big?Math.min(5,v/90):v/42,'ram')&&typeof react240==='function')react240(g,e,c.v*o,c.v*s,6);shake(4);vib(25)}}
/* called by updPlayer in place of walking. true: the car did the moving */
function car170(g,P,v,dt){const c=g.car170;if(!c)return false;if(!free170(g)&&P.hp>0&&!(g.winT>0)||!solid156(g)||c.off||!CITY155.cars.includes(c)){exit170(g,false);return false}if(c.w){exit170(g,true);return false}if(P.hp<=0){exit170(g,false);return false}
 const y=g.yaw||0,k=I.keys;let f=v.x*Math.cos(y)+v.y*Math.sin(y),t=v.y*Math.cos(y)-v.x*Math.sin(y);if(k.ArrowLeft||k.ArrowRight){t=(k.ArrowRight?1:0)-(k.ArrowLeft?1:0);g.yaw=DRIVE170.yaw}if(I.fire)f=1;if(I.steady||I.rmouse)f=-1;if(g.winT>0)f=t=0;if(Math.abs(f)<.12)f=0;if(I.stick.on&&!I.fire&&!I.steady&&f&&Math.abs(t)>.75)f*=.6;
 /* the camera follows the car unless the player looks round */let look=(g.yaw||0)-DRIVE170.yaw;look=Math.atan2(Math.sin(look),Math.cos(look));if(Math.abs(look)>.003)DRIVE170.look=g.t+1.3;const sp=roll170(g,c,clamp(f,-1,1),clamp(t,-1,1),!!(k.Space||DRIVE170.hb||PAD.held&&PAD.on&&PAD.held[0]),dt);if(DRIVE170.look<g.t||Math.abs(c.v)>420)g.yaw+=angDiff(g.yaw,c.v<-40?c.a:c.a)*Math.min(1,dt*2.6*clamp(Math.abs(c.v)/140,0,1));DRIVE170.yaw=g.yaw;
 if(typeof gun180==='function')guard('gun180',()=>gun180(g,P));ram170(g,c,sp);crash170(g,c);P.x=c.x;P.y=c.y;P.z=P.vz=P.fz0=0;P.vx=P.vy=0;P.jumpQ=0;P.crouch=0;P.dash=0;
 if(c.hp170<38&&Math.random()<dt*(c.hp170<18?24:10))emit155('smoke',c.x+Math.cos(c.a)*62,40,c.y+Math.sin(c.a)*62,rn155(10),46,rn155(10),c.hp170<18?0x2a2622:0x8a857e,.8);if(c.hp170<=0){smash155(g,c,c.x+Math.cos(c.a)*60,c.y+Math.sin(c.a)*60,rn155(60),rn155(60),340,true);if(!c.w)c.off=true;exit170(g,true)}return true}
/* a car that was left behind stands there; when nobody looks any more it joins the traffic again */
function park170(g,c){c.v=0;c.brake=false;c.wait=9;const d=Math.hypot(c.x-g.P.x,c.y-g.P.y);if(d>760||g.t-c.park>25&&d>430){c.park=0;c.hp170=0;spawn155(g,c,520)}}
/* chase camera, also in the first-person view; pulled in where a house is in the way */
function cam170(g,dt){const c=g.car170,cam=V3.cam;if(!c||!cam||KC.on)return;const D=DRIVE170;if(V3.hero)V3.hero.visible=false;if(V3.vm)V3.vm.visible=false;if(PVM&&PVM.g)PVM.g.visible=false;
 if(!D.cam)D.cam={yaw:g.yaw,x:c.x,y:c.y,r:120,v:0};const q=D.cam;q.yaw+=angDiff(q.yaw,g.yaw)*(1-Math.exp(-dt*10));q.v+=(Math.abs(c.v)-q.v)*(1-Math.exp(-dt*3));const R=218+q.v*.075,pit=g.pitch||0,h=108-pit*150,ca=Math.cos(q.yaw),sa=Math.sin(q.yaw);let m=R;for(let r=70;r<=R;r+=12)if(solidHit(g.L,c.x-ca*r,c.y-sa*r,13)){m=r-14;break}q.r=m<q.r?m:q.r+(m-q.r)*(1-Math.exp(-dt*3));
 const k=Math.max(56,q.r);cam.position.set(c.x-ca*k,h+(R-k)*.38,c.y-sa*k);cam.up.set(0,1,0);cam.lookAt(c.x+ca*110,44+pit*190,c.y+sa*110);const fv=68+q.v*.018;if(Math.abs(cam.fov-fv)>.05){cam.fov=fv;cam.updateProjectionMatrix()}cam.updateMatrixWorld()}
/* one button for mouse and touch; the key is F, on the controller the left D-pad button while a car is near */
function hud170(g){let b=DRIVE170.btn;const c=g&&(g.car170||near170(g));if(!b){if(!c)return;b=DRIVE170.btn=document.createElement('button');b.id='car170';b.type='button';b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();toggle170()});b.addEventListener('keydown',e=>{if(e.code==='Enter'){e.preventDefault();toggle170()}});($('#hud')||document.body).appendChild(b)}
 const s=c?(I.touch?'':PAD.on?'D-pad left · ':'F · ')+(g.car170?'Get out':'Drive')+(g.car170?'   '+Math.round(Math.abs(c.v)*.24)+' km/h   car '+Math.max(1,Math.round(c.hp170/DRIVE170.hp*100))+'%':''):'';if(b.hidden!==!c)b.hidden=!c;if(c&&b.textContent!==s)b.textContent=s}
addEventListener('keydown',e=>{if(mode!=='play'||e.repeat||!G)return;if(e.code==='KeyF')toggle170();if(e.code==='KeyH'&&G.car170)horn170(G)});
function horn170(g){const c=g.car170;if(!c||c.honk>g.t)return;c.honk=g.t+.6;try{A.sfx('horn159',c.x,c.y,(c.n%4)/3)}catch(_){}for(const p of g.walk90?g.walk90.list:[]){const d=Math.hypot(p.x-c.x,p.y-c.y);if(d<330){p.alert=g.t+1.6;p.angle=Math.atan2(p.y-c.y,p.x-c.x)}}for(const o of CITY155.cars)if(o!==c&&!o.off&&!o.w&&Math.hypot(o.x-c.x,o.y-c.y)<300)o.panic=g.t+1.6}
{const j=document.getElementById('tJump');if(j){j.addEventListener('pointerdown',()=>{if(G&&G.car170)DRIVE170.hb=true});for(const n of['pointerup','pointercancel','pointerleave'])j.addEventListener(n,()=>{DRIVE170.hb=false})}}
if(window.__QA)window.__DRIVE170={DRIVE170,SHADE167,cover166,gone166,shade167,dodge169,near170,enter170,exit170,roll170,car170,armor170,park170,cam170,toggle170,horn170};
