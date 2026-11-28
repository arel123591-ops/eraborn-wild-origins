#!/usr/bin/env python3
"""v48: jump, crouch/hide (stealth), height-aware cover (shots pass over low rocks and past tree trunks),
swept bullets, camera-ray aim with lead, real-spread crosshair."""
import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:100]);s=s.replace(a,b)

# ---------------------------------------------------------------- helpers (cover heights, player stance, sweeps)
HELP=r"""/* v48 cover with real heights (3D): trees block only at the trunk, boulders only up to their real dome height
   (shots pass over low rocks), landmark walls / carved stone / deep water block everything */
function rockMeta(L,k){if(k.mt)return k;k.mt=1;if(k.inv||k.water){k.top=1e9;return k}const act=ACTS[L.act]||{};
 if(act.tree!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100){k.tree=true;k.top=1e9;k.tr=Math.max(7,k.r*.12);return k}
 const r=mulberry(Math.floor(k.x*7+k.y*13)+3);r();k.top=k.r*.12+k.r*(.55+r()*.25)*1.04;return k}
function coverAt(L,x,y,r,h){for(const k of L.rocks){if(k.water)continue;if(!k.mt)rockMeta(L,k);const R=(k.tree?k.tr:k.cr)+r,dx=k.x-x,dy=k.y-y,d2=dx*dx+dy*dy;if(d2>=R*R)continue;if(k.top>=1e8)return k;if(k.top*Math.sqrt(Math.max(0,1-d2/(R*R)))>h)return k}
 if(L.carve&&!carveOK(L,x,y,Math.min(r,4))){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}return null}
/* what stops a projectile at (x,y): 3D uses real heights, the 2D board keeps the classic "rocks are walls" rule */
function shotBlock(g,x,y,r,h){return g.v3?coverAt(g.L,x,y,r,h??40):rockHitB(g.L,x,y,r)}
/* player stance: crouched behind cover = low and hard to see; firing pops you up for a moment (peek) */
function pStance(P){return!!P.crouchOn&&!(P.peekT>0)&&(P.z||0)<2}
function shotH(P){return(P.z||0)+(pStance(P)?26:42)}
function bodyH(P){return(P.z||0)+(pStance(P)?22:40)}
/* player vs rocks in 3D: tree trunks only; a boulder you are above (jumped onto, or low enough to step on) does not block */
function pRockSurf(k,d,r){const dn=Math.max(0,d-r*.6);return dn<k.cr?k.top*Math.sqrt(1-(dn/k.cr)**2):0}
function pHit(g,x,y,r,z){const L=g.L;if(!g.v3)return rockHit(L,x,y,r);z=z||0;for(const k of L.rocks){if(!k.mt)rockMeta(L,k);const R=k.tree?k.tr+r*.5:k.cr+r,d=hyp(x-k.x,y-k.y);if(d>=R)continue;if(k.top>=1e8)return k;if(pRockSurf(k,d,r)>z+12)return k}
 if(L.carve&&!carveOK(L,x,y,r)){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}return null}
function pPush(g,P,r){const L=g.L;if(!g.v3)return pushOut(L,P,r);let hit=false;if(L.carve&&carveFix(L,P,r))hit=true;const z=P.z||0;
 for(const k of L.rocks){if(!k.mt)rockMeta(L,k);const R=k.tree?k.tr+r*.5:k.cr+r,dx=P.x-k.x,dy=P.y-k.y,d=hyp(dx,dy)||1;if(d>=R)continue;if(k.top<1e8&&pRockSurf(k,d,r)<=z+12)continue;
  hit=true;const nx=dx/d,ny=dy/d;P.x=k.x+nx*R;P.y=k.y+ny*R;const vn=P.vx*nx+P.vy*ny;if(vn<0){P.vx-=vn*nx*1.2;P.vy-=vn*ny*1.2}}
 if(P.x<r){P.x=r;P.vx=Math.abs(P.vx)*.3;hit=true}if(P.y<r){P.y=r;P.vy=Math.abs(P.vy)*.3;hit=true}
 if(P.x>L.w-r){P.x=L.w-r;P.vx=-Math.abs(P.vx)*.3;hit=true}if(P.y>L.h-r){P.y=L.h-r;P.vy=-Math.abs(P.vy)*.3;hit=true}return hit}
/* height of the rock top under the player (0 = ground) */
function pGround(g,P){if(!g.v3)return 0;let gz=0;const z=P.z||0;for(const k of g.L.rocks){if(!k.mt)rockMeta(g.L,k);if(k.tree||!(k.top<1e8))continue;const d=hyp(P.x-k.x,P.y-k.y);if(d>=k.cr)continue;const sf=k.top*Math.sqrt(1-(d/k.cr)**2);if(sf<=z+12&&sf>gz)gz=sf}return gz}
/* first entry of segment (x0,y0)+t*(dx,dy), t in [0,1], into a circle; -1 = no hit */
function segT(x0,y0,dx,dy,cx,cy,R){const fx=x0-cx,fy=y0-cy,c=fx*fx+fy*fy-R*R;if(c<=0)return 0;const a=dx*dx+dy*dy;if(a<1e-9)return-1;const bq=2*(fx*dx+fy*dy),disc=bq*bq-4*a*c;if(disc<0)return-1;const t=(-bq-Math.sqrt(disc))/(2*a);return t>=0&&t<=1?t:-1}
/* is the line of fire from the player to (tx,ty) open at shot height? */
function lofClear(g,P,tx,ty,skip){const h=shotH(P),d=hyp(tx-P.x,ty-P.y),n=Math.ceil(d/14);for(let i=1;i<n;i++){const f=i/n;if(d*(1-f)<(skip||0))break;if(shotBlock(g,P.x+(tx-P.x)*f,P.y+(ty-P.y)*f,2,h))return false}return true}
/* lead: where to aim so a round at speed spd meets a moving target */
function leadPt(P,e,spd){const vx=e.vx||0,vy=e.vy||0;let t=hyp(e.x-P.x,e.y-P.y)/spd;for(let i=0;i<3;i++){t=Math.min(1.2,hyp(e.x+vx*t-P.x,e.y+vy*t-P.y)/spd)}return{x:e.x+vx*t,y:e.y+vy*t}}
/* real weapon spread: tighter aiming down sights, crouched and on the first shot; wider moving and in the air */
function sprMul(g,P){const mv=clamp(hyp(P.vx||0,P.vy||0)/260,0,1),ads=g.v3?(V3.ads||0):0;let m=(1+.6*mv)*(1-.35*(P.crouch||0))*(1-.65*ads)*((P.z||0)>2?1.6:1);if((g.t-(P.lastShotT??-9))>.4)m*=.35;return m}
/* can an enemy at (x0,y0) see the player? crouched behind anything taller than your head hides you */
function losSee(g,x0,y0,P){const L=g.L;if(!g.v3)return losClear(L,x0,y0,P.x,P.y);const th=(P.z||0)+(pStance(P)?30:66),d=hyp(P.x-x0,P.y-y0),n=Math.ceil(d/24);for(let i=1;i<n;i++){const f=i/n;if(coverAt(L,x0+(P.x-x0)*f,y0+(P.y-y0)*f,2,lerp(62,th,f)))return false}return true}
function doJump(){const g=G;if(!g||mode!=='play'||g.snipe||g.mini)return;const P=g.P;if(P.hp<=0)return;P.jumpQ=.15}
function toggleCrouch(){const g=G;if(!g||mode!=='play'||g.snipe||g.mini)return;const P=g.P;if(P.hp<=0)return;P.crouchOn=!P.crouchOn;A.sfx('ui');const b=document.getElementById('tHide');if(b)b.classList.toggle('on',P.crouchOn)}
"""
rep("function rockHit(L,x,y,r){",HELP+"function rockHit(L,x,y,r){")

# ---------------------------------------------------------------- bullets carry a flight height
rep("function eShot(e,ang,spd,dmg,o){const g=G;o=o||{};e.fk=1;e.mfl=performance.now();g.bl.push({x:e.x+Math.cos(ang)*(e.r*.8),y:e.y+Math.sin(ang)*(e.r*.8),",
    "function eShot(e,ang,spd,dmg,o){const g=G;o=o||{};e.fk=1;e.mfl=performance.now();g.bl.push({h:bodyH(g.P),x:e.x+Math.cos(ang)*(e.r*.8),y:e.y+Math.sin(ang)*(e.r*.8),")
rep("function pShot(x,y,ang,dmg,pierce,col,spd,life){const g=G;spd=spd||760;g.bl.push({x,y,",
    "function pShot(x,y,ang,dmg,pierce,col,spd,life){const g=G;spd=spd||760;g.bl.push({h:shotH(g.P),l0:life||.85,x,y,")

# swept movement: rocks marched every 9 units, enemies / cages / player by exact segment-circle entry
OLD_UB="""function updBullets(dt){const g=G,P=g.P;
 for(let i=g.bl.length-1;i>=0;i--){const b=g.bl[i];b.life-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;
  let dead=b.life<=0;
  if(!dead&&b.nest&&b.y>g.L.h+10){hurtPlayer(b.dmg);dead=true}
  if(!dead&&(b.x<-20||b.y<-20||b.x>g.L.w+20||b.y>g.L.h+20))dead=true;
  if(!dead&&rockHitB(g.L,b.x,b.y,b.r*.5)){dead=true;burst(g,b.x,b.y,3,b.f?'#ffb25c':'#ff7b98',90,.25,2)}
  if(!dead){if(b.f){
    for(const e of g.en){if(e.dead||(b.hitSet&&b.hitSet.has(e)))continue;if(hyp(e.x-b.x,e.y-b.y)<e.r+b.r){curRifle=!!b.rifle;hitEnemy(e,b.dmg);curRifle=false;burst(g,b.x,b.y,3,'#ffb25c',100,.25,2);g.parts.push({x:b.x,y:b.y,vx:0,vy:0,life:.08,max:.08,size:22,col:'#ffcf8a',k:'flash'});if(b.pierce>0){b.pierce--;b.hitSet.add(e)}else dead=true;break}}
    if(!dead)for(const c of g.cages){if(!c.open&&hyp(c.x-b.x,c.y-b.y)<34){c.hp-=b.dmg;dead=true;burst(g,b.x,b.y,3,'#b9c8db',100,.25,2);if(c.hp<=0){c.open=true;A.sfx('cage');burst(g,c.x,c.y,18,'#b9c8db',220,.6,3);bubbles(g,c.x,c.y,10,26)}break}}
   }else if(P.hp>0&&hyp(P.x-b.x,P.y-b.y)<P.r*.7+b.r){hurtPlayer(b.dmg);dead=true}}"""
NEW_UB="""function updBullets(dt){const g=G,P=g.P;
 for(let i=g.bl.length-1;i>=0;i--){const b=g.bl[i];b.life-=dt;const ox=b.x,oy=b.y,sx=b.vx*dt,sy=b.vy*dt;b.x+=sx;b.y+=sy;
  let dead=b.life<=0;if(dead&&b.gnd&&!b.gren)burst(g,b.x,b.y,4,'#c9b48a',80,.3,2);
  if(!dead&&b.nest&&b.y>g.L.h+10){hurtPlayer(b.dmg);dead=true}
  if(!dead&&(b.x<-20||b.y<-20||b.x>g.L.w+20||b.y>g.L.h+20))dead=true;
  /* v48: sweep the whole step so fast rounds never skip through a target or a wall */
  let tb=2;if(!dead){const n=Math.max(1,Math.ceil(hyp(sx,sy)/9));for(let j=1;j<=n;j++){const f=j/n;if(shotBlock(g,ox+sx*f,oy+sy*f,b.r*.5,b.h)){tb=f;break}}}
  if(!dead){if(b.f){
    let he=null,ht=2;for(const e of g.en){if(e.dead||(b.hitSet&&b.hitSet.has(e)))continue;const t=segT(ox,oy,sx,sy,e.x,e.y,e.r+b.r);if(t>=0&&t<ht){ht=t;he=e}}
    let hc=null;for(const c of g.cages){if(c.open)continue;const t=segT(ox,oy,sx,sy,c.x,c.y,34);if(t>=0&&t<ht&&t<tb){ht=t;hc=c;he=null}}
    if(he&&ht<=tb){const e=he;b.x=ox+sx*ht;b.y=oy+sy*ht;curRifle=!!b.rifle;hitEnemy(e,b.dmg);curRifle=false;burst(g,b.x,b.y,3,'#ffb25c',100,.25,2);g.parts.push({x:b.x,y:b.y,vx:0,vy:0,life:.08,max:.08,size:22,col:'#ffcf8a',k:'flash'});if(b.pierce>0){b.pierce--;b.hitSet.add(e)}else dead=true}
    else if(hc){const c=hc;b.x=ox+sx*ht;b.y=oy+sy*ht;c.hp-=b.dmg;dead=true;burst(g,b.x,b.y,3,'#b9c8db',100,.25,2);if(c.hp<=0){c.open=true;A.sfx('cage');burst(g,c.x,c.y,18,'#b9c8db',220,.6,3);bubbles(g,c.x,c.y,10,26)}}
   }else if(P.hp>0){const t=segT(ox,oy,sx,sy,P.x,P.y,P.r*.7+b.r);const top=(P.z||0)+(pStance(P)?52:84);if(t>=0&&t<=tb&&!(g.v3&&((b.h??40)>top||(P.z||0)>(b.h??40)+6))){b.x=ox+sx*t;b.y=oy+sy*t;hurtPlayer(b.dmg);dead=true}}}
  if(!dead&&tb<=1){dead=true;b.x=ox+sx*tb;b.y=oy+sy*tb;burst(g,b.x,b.y,3,b.f?'#ffb25c':'#ff7b98',90,.25,2)}"""
rep(OLD_UB,NEW_UB)

# ---------------------------------------------------------------- firing: from the shark's centre, real spread, peek, aim height
rep("""P.fireCd=(P.st.rate*w.rate/(fr?(sn?1.6:2.4):1))/(P.pw&&P.pw.over?1.3:1);
 const a=aim.a,mx=P.x+Math.cos(P.ang)*30+Math.cos(P.ang+Math.PI/2)*8,my=P.y+Math.sin(P.ang)*30+Math.sin(P.ang+Math.PI/2)*8;const base=P.st.dmg*w.dmg;""",
"""P.fireCd=(P.st.rate*w.rate/(fr?(sn?1.6:2.4):1))/(P.pw&&P.pw.over?1.3:1);
 const sm=sprMul(g,P);if(P.crouchOn)P.peekT=.45;P.lastShotT=g.t;const nb0=g.bl.length;
 const a=aim.a,mx=P.x+Math.cos(P.ang)*30+Math.cos(P.ang+Math.PI/2)*8,my=P.y+Math.sin(P.ang)*30+Math.sin(P.ang+Math.PI/2)*8,sx0=g.v3||rockHitB(g.L,mx,my,3)?P.x+Math.cos(a)*6:mx,sy0=g.v3||rockHitB(g.L,mx,my,3)?P.y+Math.sin(a)*6:my;const base=P.st.dmg*w.dmg;""")
rep("if(sn){pShot(mx,my,a,base*(1+.2*gl('heavy')),fr?5:3,'#3ff0ff',w.spd,w.life);",
    "if(sn){pShot(sx0,sy0,a,base*(1+.2*gl('heavy')),fr?5:3,'#3ff0ff',w.spd,w.life);")
rep("else if(w.pel>1){for(let i=0;i<w.pel;i++){const o=(i/(w.pel-1)-.5)*w.spr+rnd(-.03,.03);pS",
    "else if(w.pel>1){const pm=Math.sqrt(Math.max(sm,.35));for(let i=0;i<w.pel;i++){const o=((i/(w.pel-1)-.5)*w.spr+rnd(-.03,.03))*pm;pS")
rep("hot(mx,my,a+o,base,fr?1:0,'#ffb25c',w.spd*rnd(.9,1.1),w.life*rnd(.85,1.1))}shake(4)}",
    "hot(sx0,sy0,a+o,base,fr?1:0,'#ffb25c',w.spd*rnd(.9,1.1),w.life*rnd(.85,1.1))}shake(4)}")
rep("else{pShot(mx,my,a+rnd(-w.spr,w.spr),base,fr?2:0,w.gren?'#ffd84a':undefined,w.spd,w.life);const b=g.bl[g.bl.length-1];if(w.gren){b.gren=w.gren;b.r=8}if(P.pw&&P.pw.triple&&!w.gren){pShot(mx,my,a-.17,base*.8,fr?2:0);pShot(mx,my,a+.17,base*.8,fr?2:0)}}",
    "else{pShot(sx0,sy0,a+rnd(-w.spr,w.spr)*sm,base,fr?2:0,w.gren?'#ffd84a':undefined,w.spd,w.life);const b=g.bl[g.bl.length-1];if(w.gren){b.gren=w.gren;b.r=8}if(P.pw&&P.pw.triple&&!w.gren){pShot(sx0,sy0,a-.17,base*.8,fr?2:0);pShot(sx0,sy0,a+.17,base*.8,fr?2:0)}}\n /* v48: rounds leave the barrel visually (they converge on the true line) and rise/fall to the crosshair point */ for(let q=nb0;q<g.bl.length;q++){const b=g.bl[q];b.ox=Math.cos(P.ang+Math.PI/2)*8;b.oy=Math.sin(P.ang+Math.PI/2)*8;if(g.v3&&aim.hy!==undefined){b.hv1=aim.hy;b.hd=Math.max(40,aim.hd||300)}if(aim.gd&&!w.gren){const sp=hyp(b.vx,b.vy)||1;const tl=aim.gd/sp;if(tl<b.life){b.life=tl;b.gnd=1}}}")

# ---------------------------------------------------------------- aim: 2D auto-aim with line of fire + full lead
rep("""function aimAngle(){const g=G,P=g.P;
 if(I.mouseAim&&!I.touch){const wx=(I.mx-W/2)/VS+g.cam.x,wy=(I.my-H/2)/VS+g.cam.y;return{a:Math.atan2(wy-P.y,wx-P.x),locked:true}}
 let t=nearestEnemy(P.x,P.y,P.weapon==='sniper'?950:560);const td=t?hyp(t.x-P.x,t.y-P.y)-t.r:1e9;
 for(const c of g.cages){if(c.open)continue;const d=hyp(c.x-P.x,c.y-P.y);if(d<420&&d+80<td){t=c}}
 if(t){const lead=hyp(t.x-P.x,t.y-P.y)/760;return{a:Math.atan2(t.y+(t.vy||0)*lead*.5-P.y,t.x+(t.vx||0)*lead*.5-P.x),locked:true,t}}
 return{a:P.ang,locked:false}}""",
"""function aimAngle(){const g=G,P=g.P;
 if(I.mouseAim&&!I.touch){const wx=(I.mx-W/2)/VS+g.cam.x,wy=(I.my-H/2)/VS+g.cam.y;return{a:Math.atan2(wy-P.y,wx-P.x),locked:true}}
 /* v48: pick the nearest target you can actually hit (open line of fire), re-checked 10x a second, and lead it fully */
 const C=g.aimC;if(C&&(C.dead||C.open||C.cloak))g.aimCT=0;
 if(!(g.t<g.aimCT)){g.aimCT=g.t+.1;const rng=P.weapon==='sniper'?950:560,list=[];for(const e of g.en){if(e.dead||e.type==='mine'||e.cloak)continue;const d=hyp(e.x-P.x,e.y-P.y)-e.r;if(d<rng)list.push([d,e])}
  for(const c of g.cages){if(c.open)continue;const d=hyp(c.x-P.x,c.y-P.y);if(d<420)list.push([d-80,c])}list.sort((p,q)=>p[0]-q[0]);
  let pick=null,blk=false;for(let i=0;i<list.length&&i<5;i++){const o=list[i][1];if(lofClear(g,P,o.x,o.y,o.r||30)){pick=o;break}}if(!pick&&list.length){pick=list[0][1];blk=true}g.aimC=pick;g.aimB=blk}
 const t=g.aimC;if(t){const q=leadPt(P,t,curW(P).spd||760);return{a:Math.atan2(q.y-P.y,q.x-P.x),locked:true,t,blk:g.aimB}}
 return{a:P.ang,locked:false}}""")
rep("const wantFire=I.fire||I.mdown||I.keys.KeyJ||(S.set.auto&&aim.locked&&aim.t);",
    "const wantFire=I.fire||I.mdown||I.keys.KeyJ||(S.set.auto&&aim.locked&&aim.t&&!aim.blk);")

# ---------------------------------------------------------------- aim: 3D from the real camera ray (no shoulder parallax)
OLD_V3AIM_START="function v3Aim(g){const P=g.P,ads=V3.ads||0,yaw=(g.yaw||0)+(ads>.5?V3.swx||0:0);let best=null,bd=ads>.5?.012:.16;"
i=s.find(OLD_V3AIM_START);assert i>0
j=s.find("function v3Input(g,dt)",i);assert j>i
NEW_V3AIM=r"""/* v48 aim: the shot goes where the crosshair (screen centre) points. The camera ray is cast through the scene,
   the first enemy or wall it meets is the aim point, and the round is fired from the shark toward it (no shoulder
   parallax in third person). Aim assist only locks targets you have a clear line of fire to, and leads them. */
function v3Aim(g){const P=g.P,ads=V3.ads||0,w=curW(P),spd=w.spd||760,cam=V3.cam;
 let ox=P.x,oy=P.y,oh=46,dx=Math.cos(g.yaw||0),dy=Math.sin(g.yaw||0),dv=0,l3=1;
 if(cam&&cam.getWorldDirection){const v=cam.getWorldDirection(V3._aD||(V3._aD=new THREE.Vector3())),cp=cam.getWorldPosition(V3._aP||(V3._aP=new THREE.Vector3()));const l=Math.hypot(v.x,v.z);if(l>.05&&Number.isFinite(cp.x)){dx=v.x/l;dy=v.z/l;dv=v.y/l;ox=cp.x;oy=cp.z;oh=cp.y}}
 const rng=P.weapon==='sniper'?1100:640,tP=(P.x-ox)*dx+(P.y-oy)*dy;
 // aim assist: closest target to the crosshair inside a small cone, with an open line of fire
 const cand=[];for(const e of g.en)if(!e.dead&&e.type!=='mine'&&!e.cloak)cand.push(e);for(const c of g.cages)if(!c.open)cand.push(c);
 const base=ads>.5?.012:(I.touch?.13:.07),hits=[];const ra=Math.atan2(dy,dx);
 for(const e of cand){const ex=e.x-ox,ey=e.y-oy,d=hyp(ex,ey),dp=hyp(e.x-P.x,e.y-P.y);if(dp>rng||ex*dx+ey*dy<tP)continue;const df=Math.abs(angDiff(ra,Math.atan2(ey,ex)));const lim=base+(ads>.5?Math.min(.02,6/Math.max(d,1)):Math.min(.18,(e.r||20)/Math.max(d,1)));if(df<lim)hits.push([df,e])}
 hits.sort((p,q)=>p[0]-q[0]);let best=null;for(let i=0;i<hits.length&&i<4;i++){const e=hits[i][1];if(lofClear(g,P,e.x,e.y,e.r||30)){best=e;break}}
 g.v3lockT=best;
 if(best){const q=leadPt(P,best,spd),o=V3.dyn&&V3.dyn.get(best),u=o&&o.userData;const hy=u&&u.fly?(u.h||44):30;return{a:Math.atan2(q.y-P.y,q.x-P.x),locked:true,t:best,hy,hd:hyp(q.x-P.x,q.y-P.y)}}
 // no lock: march the camera ray to the first thing it meets (enemy body, wall, rock, the ground)
 let tg=1e9;if(dv<-.001)tg=Math.max(0,(oh-2)/(-dv));const tEnd=Math.min(tP+rng,tg);let th=tEnd,gnd=tg<=tP+rng;
 for(const e of cand){const t=segT(ox,oy,dx*(tEnd),dy*(tEnd),e.x,e.y,e.r||20);if(t>=0){const tt=t*tEnd;if(tt>tP+8&&tt<th){th=tt;gnd=false}}}
 for(let t=Math.max(tP+10,0);t<th;t+=12){const h=oh+dv*t;if(shotBlock(g,ox+dx*t,oy+dy*t,2,h)){th=t;gnd=false;break}}
 const qx=ox+dx*th,qy=oy+dy*th,dq=hyp(qx-P.x,qy-P.y);const a=dq>30?Math.atan2(qy-P.y,qx-P.x):ra;
 return{a,locked:true,t:null,hy:clamp(oh+dv*th,2,400),hd:dq,gd:gnd?dq:0}}
"""
s=s[:i]+NEW_V3AIM+s[j:]

# ---------------------------------------------------------------- player movement: jump, crouch, height-aware collision
rep("const v=g.v3?v3Input(g,dt):inputVec();const spd=P.st.spd*(P.frenzy>0?1.2:1)*(P.weapon==='sniper'?.82:1)*(P.pw&&P.pw.over?1.35:1);",
    "const v=g.v3?v3Input(g,dt):inputVec();const spd=P.st.spd*(P.frenzy>0?1.2:1)*(P.weapon==='sniper'?.82:1)*(P.pw&&P.pw.over?1.35:1)*(1-.48*(P.crouch||0));")
rep("P.x+=P.vx*dt;P.y+=P.vy*dt;pushOut(g.L,P,P.r);if(g.L.portals)portalTick(g,dt);",
    "P.x+=P.vx*dt;P.y+=P.vy*dt;pPush(g,P,P.r);if(g.L.portals)portalTick(g,dt);")
rep("""unstick(g,P,dt);
 const moving=hyp(P.vx,P.vy);P.swim=lerp(P.swim,clamp(moving/spd,0,1),dt*4);""",
"""unstick(g,P,dt);
 /* v48 jump (onto / over low rocks in 3D) and crouch (hide behind cover, firing peeks up) */
 {const gz=pGround(g,P);if(P.jumpQ>0){P.jumpQ-=dt;if((P.z||0)<=gz+.5&&!(P.vz>0)){P.vz=285;P.jumpQ=0;P.crouchOn=false;const hb=document.getElementById('tHide');if(hb)hb.classList.remove('on');A.sfx('dash')}}
  if((P.z||0)>gz+.5||P.vz>0){P.vz=(P.vz||0)-950*dt;P.z=(P.z||0)+P.vz*dt;if(P.z<=gz){if(P.vz<-300){shake(1.5);burst(g,P.x,P.y,5,'#c9b48a',90,.3,2)}P.z=gz;P.vz=0}}else{P.z=gz;P.vz=0}
  if(P.peekT>0)P.peekT-=dt;const ct=P.crouchOn&&(P.z||0)<=gz+2?(P.peekT>0?.3:1):0;P.crouch=(P.crouch||0)+(ct-(P.crouch||0))*Math.min(1,dt*10);
  let seen=false;if(P.crouchOn)for(const e of g.en){if(!e.dead&&e.type==='trooper'&&e.sees&&e.aggro){seen=true;break}}P.seen=seen}
 const moving=hyp(P.vx,P.vy);P.swim=lerp(P.swim,clamp(moving/spd,0,1),dt*4);""")
rep("if(rockHit(g.L,P.x,P.y,P.r*.55)){P.wedge=(P.wedge||0)+dt;if(P.wedge>.25){for(let rr=P.r;rr<420;rr+=12){let ok=null;for(let a=0;a<TAU;a+=TAU/16){const x=clamp(P.x+Math.cos(a)*rr,P.r,g.L.w-P.r),y=clamp(P.y+Math.sin(a)*rr,P.r,g.L.h-P.r);if(!rockHit(g.L,x,y,P.r)){ok={x,y};break}}",
    "if(pHit(g,P.x,P.y,P.r*.55,P.z)){P.wedge=(P.wedge||0)+dt;if(P.wedge>.25){for(let rr=P.r;rr<420;rr+=12){let ok=null;for(let a=0;a<TAU;a+=TAU/16){const x=clamp(P.x+Math.cos(a)*rr,P.r,g.L.w-P.r),y=clamp(P.y+Math.sin(a)*rr,P.r,g.L.h-P.r);if(!pHit(g,x,y,P.r,0)){ok={x,y};break}}")
rep("if(ok){P.x=ok.x;P.y=ok.y;P.vx=P.vy=0;break}}P.wedge=0}}","if(ok){P.x=ok.x;P.y=ok.y;P.vx=P.vy=0;P.z=0;P.vz=0;break}}P.wedge=0}}")
rep("let a=(hyp(v.x,v.y)>.2)?Math.atan2(v.y,v.x):P.ang;P.vx=Math.cos(a)*780;",
    "let a=(hyp(v.x,v.y)>.2)?Math.atan2(v.y,v.x):P.ang;P.crouchOn=false;{const hb=document.getElementById('tHide');if(hb)hb.classList.remove('on')}P.vx=Math.cos(a)*780;")

# ---------------------------------------------------------------- stealth: troopers need to see you; crouched behind cover they lose you
rep("if((e.seeT=(e.seeT||0)-dt)<=0){e.seeT=.2;e.sees=d<680&&losClear(L,e.x,e.y,P.x,P.y)}const sees=e.sees;",
    "if((e.seeT=(e.seeT||0)-dt)<=0){e.seeT=.2;e.sees=d<(pStance(P)?420:680)&&losSee(g,e.x,e.y,P)}const sees=e.sees;\n if(sees){e.lsx=P.x;e.lsy=P.y;e.lost=0}else if(e.aggro&&e.ai!=='patrol'&&pAlive){e.lost=(e.lost||0)+dt;if(e.lost>3.5&&pStance(P)&&e.lsx!==undefined){e.ai='patrol';e.aggro=false;e.home={x:e.lsx,y:e.lsy};e.pt=null;e.aiT=0;e.lost=0;txt(g,e.x,e.y-e.r-20,'LOST YOU','#6fe08a')}}")
rep("if(e.ai==='patrol'){if(pAlive&&((sees&&d<560)||e.flash>0||e.aggro)){",
    "if(e.ai==='patrol'){if(pAlive&&((sees&&d<(pStance(P)?300:560))||e.flash>0||e.aggro)){")
rep("if(!e.aggro&&d<640&&e.type!=='trooper')e.aggro=true;",
    "if(!e.aggro&&d<(pStance(P)?340:640)&&e.type!=='trooper')e.aggro=true;")

# ---------------------------------------------------------------- keys + touch buttons + help text
rep("if(e.code==='Space'||e.code==='ShiftLeft'||e.code==='ShiftRight')doDash();",
    "if(e.code==='Space')doJump();if(e.code==='ShiftLeft'||e.code==='ShiftRight')doDash();if(e.code==='KeyC')toggleCrouch();")
rep("'WASD to move · Mouse to aim · Hold click to shoot · Space to dash'",
    "'WASD to move · Mouse to aim · Hold click to shoot · Space jump · C hide · Shift dash'")
rep("<kbd>Space</kbd> or <kbd>Shift</kbd>: dash",
    "<kbd>Space</kbd>: jump · <kbd>C</kbd>: crouch / hide · <kbd>Shift</kbd>: dash")
rep("r>DASH: quick burst, dodges all damage<br>",
    "r>DASH: quick burst, dodges all damage<br>JUMP: hop onto and over low rocks<br>HIDE: crouch behind cover; enemies lose track of you, firing peeks up<br>")
rep('<button class="tb" id="tDash" aria-label="Dash"><span>DASH</span></button>',
    '<button class="tb" id="tDash" aria-label="Dash"><span>DASH</span></button>\n    <button class="tb" id="tJump" aria-label="Jump"><span>JUMP</span></button>\n    <button class="tb" id="tHide" aria-label="Crouch and hide" aria-pressed="false"><span>HIDE</span></button>')
rep("holdBtn('#tDash',doDash);","holdBtn('#tDash',doDash);holdBtn('#tJump',doJump);holdBtn('#tHide',toggleCrouch);")
rep("#tFrenzy.ready{box-shadow:0 0 18px var(--nerf);border-color:var(--nerf)}",
    "#tFrenzy.ready{box-shadow:0 0 18px var(--nerf);border-color:var(--nerf)} #tJump{width:58px;height:58px;right:calc(202px + var(--sar));bottom:calc(22px + var(--sab));color:var(--visor);font-size:.7rem} #tHide{width:58px;height:58px;right:calc(186px + var(--sar));bottom:calc(98px + var(--sab));color:var(--visor);font-size:.7rem} #touch #tHide.on{background:rgba(111,224,138,.38)!important;border-color:#6fe08a!important;color:#eafff0!important;box-shadow:0 0 14px rgba(111,224,138,.55)}")
rep("body.lefty #tSnipe{right:auto;left:calc(32px + var(--sal))}",
    "body.lefty #tSnipe{right:auto;left:calc(32px + var(--sal))}body.lefty #tJump{right:auto;left:calc(202px + var(--sal))}body.lefty #tHide{right:auto;left:calc(186px + var(--sal))}")

# ---------------------------------------------------------------- HUD: crosshair gap = the weapon's real spread; stance tag
rep("g.spr=lerp(g.spr||0,clamp(mv*.6+fr*.5,0,1),.25);const px=Math.round(5+g.spr*12);",
    "const w0=curW(P),sa=(w0.pel>1?w0.spr*.5:w0.spr)*sprMul(g,P),fc=(V3.cam&&V3.cam.fov&&g.v3)?(H/2)/Math.tan(V3.cam.fov*Math.PI/360):H/2;g.spr=lerp(g.spr||0,sa*fc+fr*2,.3);const px=Math.round(clamp(3+g.spr,3,46));")
rep('<div id="hitm"></div>','<div id="hitm"></div><div id="stance" hidden></div>')
rep("#xhair.lock .xa,#xhair.lock i{background:#ff4040!important}",
    "#xhair.lock .xa,#xhair.lock i{background:#ff4040!important} #stance{position:absolute;left:50%;top:calc(50% + 40px);transform:translateX(-50%);font-family:var(--f-display);font-weight:700;font-size:.7rem;letter-spacing:.16em;padding:2px 8px;border-radius:4px;background:rgba(0,0,0,.45);color:#e6f5ff;pointer-events:none} #stance.hid{color:#6fe08a} #stance.spot{color:#ff5a6a}")
rep(" if(I.touch){setCd('#tDash',P.dashCd/P.st.dashCd);",
    " {const sv=P.crouchOn&&P.hp>0&&!g.snipe?(P.seen?'SPOTTED':P.peekT>0?'PEEKING':'HIDDEN'):'';if(hudCache.stn!==sv){hudCache.stn=sv;const el=$('#stance');el.hidden=!sv;el.textContent=sv;el.className=sv==='HIDDEN'?'hid':sv==='SPOTTED'?'spot':''}}\n if(I.touch){setCd('#tDash',P.dashCd/P.st.dashCd);")

# ---------------------------------------------------------------- 3D: hero height + crouch/jump pose, camera height, projectile heights
rep("H3.position.set(P.x,0,P.y);","H3.position.set(P.x,P.z||0,P.y);")
rep("v3AnimHuman2(H3,mo,DT,t,mo.yaw,V3.recoil||0,1,{aim:1,reload:P.reloadT>0,hit:hf,lookP:-(g.pitch||0)})}",
    "const cv=P.crouch||0,air=(P.z||0)>2&&!(pGround(g,P)>=(P.z||0)-2)?clamp((P.vz>0?.35:.2)+(P.z||0)/90,0,.6):0,bd=Math.max(cv,air);v3AnimHuman2(H3,mo,DT,t,mo.yaw,V3.recoil||0,1,{aim:1,reload:P.reloadT>0,hit:hf,lookP:-(g.pitch||0),bend:bd});heroCrouchFit(H3,cv,bd)}")
HCF=r"""/* v48: keep the feet planted while the knees bend (the scanned hero follows the proxy legs, so the whole body drops) */
function heroCrouchFit(H3,cv,bd){const u=H3.userData;if(u.sold)u.sold.cr=bd;if(!u.legs)return;const v=V3._fv||(V3._fv=new THREE.Vector3());H3.updateMatrixWorld(true);let mn=1e9;for(const L of u.legs){L[2].getWorldPosition(v);mn=Math.min(mn,v.y)}const loc=mn-H3.position.y;if(!Number.isFinite(loc))return;
 if(bd<.02){u.ft0=u.ft0===undefined?loc:lerp(u.ft0,loc,.1);return}if(u.ft0===undefined)return;if(cv>.01)H3.position.y-=(loc-u.ft0)*(cv/bd)}
"""
rep("function v3AnimHuman2(o,m,dt,t,face,rk,s,st){",HCF+"function v3AnimHuman2(o,m,dt,t,face,rk,s,st){")
# leg bend + forward lean for crouch / tuck
rep("""  const stance=Math.max(0,-cs);ft.rotation.z=-(a+kk)*(.85)+.35*stepAmt*Math.max(0,-sn)*stance-.25*stepAmt*Math.max(0,cs)*Math.max(0,sn)});""",
    """  const stance=Math.max(0,-cs);ft.rotation.z=-(a+kk)*(.85)+.35*stepAmt*Math.max(0,-sn)*stance-.25*stepAmt*Math.max(0,cs)*Math.max(0,sn);
  const bn=st.bend||0;if(bn>0){up.rotation.z+=1.25*bn;kn.rotation.z-=2.2*bn;ft.rotation.z+=.95*bn}});""")
rep("tor.rotation.z=-(.03+.2*run)*mov*Math.cos(rel)+rk*.14-B.hit*.18;",
    "tor.rotation.z=-(.03+.2*run)*mov*Math.cos(rel)+rk*.14-B.hit*.18-(st.bend||0)*.32;")
rep("if(S0.hero&&di<4){const k=di%2?.42:.6;","if(S0.hero&&di<4){const k=lerp(di%2?.42:.6,1,clamp(S0.cr||0,0,1));")
# cameras follow the jump and duck with the crouch
rep("if(fp||ea>.97){const fk=fpFlinch(DT),fa=1-ads*.7;cam.position.set(P.x,46+bob,P.y);",
    "const pz=(P.z||0)-(P.crouch||0)*18;if(fp||ea>.97){const fk=fpFlinch(DT),fa=1-ads*.7;cam.position.set(P.x,46+bob+pz,P.y);")
rep("const tx=P.x+Math.cos(yaw)*140-Math.sin(yaw)*sho*.6,ty=36+pitch*-120,tz=P.y+Math.sin(yaw)*140+Math.cos(yaw)*sho*.6;const ex=P.x,ey=46,ez=P.y,",
    "const tx=P.x+Math.cos(yaw)*140-Math.sin(yaw)*sho*.6,ty=36+pitch*-120+pz*.8,tz=P.y+Math.sin(yaw)*140+Math.cos(yaw)*sho*.6;up+=pz*.8;const ex=P.x,ey=46+pz,ez=P.y,")
# projectiles drawn at their flight height; player rounds start at the barrel and rise/fall to the aim point
rep("if(!b.f&&(b.r||6)<=8&&!b.split&&spd>40){if(nt>=320){big.push(b);continue}P.p.set(b.x,34,b.y);",
    "if(!b.f&&(b.r||6)<=8&&!b.split&&spd>40){if(nt>=320){big.push(b);continue}P.p.set(b.x,b.h??34,b.y);")
rep("if(b.f&&b.rifle){if(nt>=320){big.push(b);continue}P.p.set(b.x,40,b.y);",
    "if(b.f&&b.rifle){if(nt>=320){big.push(b);continue}prjPos(P.p,b,spd);")
rep("if(b.f&&!b.gren&&(b.r||6)<=9&&nd<240){P.p.set(b.x,40,b.y);",
    "if(b.f&&!b.gren&&(b.r||6)<=9&&nd<240){prjPos(P.p,b,spd);")
rep("function prjFrame(g,sc,lb,col){",
    "function prjPos(v,b,spd){const tr=Math.max(0,((b.l0||b.life)-b.life)*spd),k=clamp(1-tr/110,0,1);let y=b.h??40;if(b.hv1!==undefined&&b.hd)y=lerp(y,b.hv1,clamp(tr/b.hd,0,1.4));v.set(b.x+(b.ox||0)*k,Math.max(3,y),b.y+(b.oy||0)*k)}\nfunction prjFrame(g,sc,lb,col){")
# 2D: the shark hops (lifted + bigger) and ducks
rep("drawHero(cx,{x:P.x,y:P.y,ang:P.ang,s:.95,walk:P.swim,wph:t*13,rifle:P.weapon==='sniper',flash:P.hurtFlash>0})}}",
    "if((P.z||0)>1){cx.fillStyle='rgba(0,0,0,.22)';cx.beginPath();cx.ellipse(P.x,P.y,20,12,0,0,TAU);cx.fill()}drawHero(cx,{x:P.x,y:P.y-(P.z||0)*.5,ang:P.ang,s:.95*(1+(P.z||0)*.004)*(1-.1*(P.crouch||0)),walk:P.swim,wph:t*13,rifle:P.weapon==='sniper',flash:P.hurtFlash>0})}}")

rep("if(b)b.classList.toggle('on',P.crouchOn)}","if(b){b.classList.toggle('on',P.crouchOn);b.setAttribute('aria-pressed',P.crouchOn?'true':'false')}}")
rep("update:dt=>update(dt),endMission};","update:dt=>update(dt),endMission,ACTS,rockMeta:(L,k)=>rockMeta(L,k),doJump:()=>doJump(),toggleCrouch:()=>toggleCrouch(),coverAt:(L,x,y,r,h)=>coverAt(L,x,y,r,h)};")
open(p,'w',encoding='utf-8').write(s);print('v48 ok')
