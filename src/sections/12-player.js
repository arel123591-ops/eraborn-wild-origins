/* ================= player ================= */
function inputVec(){let x=0,y=0;const k=I.keys;
 if(k.KeyA||k.ArrowLeft)x-=1;if(k.KeyD||k.ArrowRight)x+=1;if(k.KeyW||k.ArrowUp)y-=1;if(k.KeyS||k.ArrowDown)y+=1;
 const s=I.stick;if(s.on){const dx=s.x-s.bx,dy=s.y-s.by,l=hyp(dx,dy);if(l>6){const m=motion67Stick(l);x+=dx/l*m;y+=dy/l*m}}
 const l=hyp(x,y);if(l>1){x/=l;y/=l}return{x,y}}
function doDash(){const g=G;if(!g||mode!=='play'||g.car170)return;const P=g.P;if(P.dashCd>0||P.dash>0||P.hp<=0)return;
 const v=g.v3?v3Input(g,0):inputVec();let a=(hyp(v.x,v.y)>.2)?Math.atan2(v.y,v.x):P.ang;P.crouchOn=false;{const hb=document.getElementById('tHide');if(hb)hb.classList.remove('on')}P.vx=Math.cos(a)*780;P.vy=Math.sin(a)*780;P.contact108=false;P.dash=.24;P.dashCd=P.st.dashCd;A.sfx('dash');bubbles(g,P.x,P.y,10,14)}
function doSonar(){const g=G;if(!g||mode!=='play'||!hasSonar())return;const P=g.P;if(P.sonarCd>0||P.hp<=0)return;P.sonarCd=P.st.sonarCd;const R=P.st.sonarR;
 A.sfx('sonar');ring(g,P.x,P.y,R,'#3ff0ff',.7);ring(g,P.x,P.y,R*.6,'#3ff0ff',.5);
 g.bl=g.bl.filter(b=>b.f||hyp(b.x-P.x,b.y-P.y)>R);
 for(const e of g.en){if(!combatTarget59(e))continue;if(e.type==='seal'&&hyp(e.x-P.x,e.y-P.y)<R+e.r+120){hitEnemy(e,999);continue}if(hyp(e.x-P.x,e.y-P.y)<R+e.r){e.stun=e.boss?.7:2.2;if(e.type!=='mine')hitEnemy(e,2.5*P.st.dmg)}}}
function doFrenzy(){const g=G;if(!g||mode!=='play'||!hasFrenzy())return;const P=g.P;if(P.meter<100||P.frenzy>0)return;P.frenzy=6;P.meter=0;A.sfx('frenzy');ring(g,P.x,P.y,80,'#ff8a1f',.5);shake(5)}
function aimAngle(){const g=G,P=g.P;
 if(I.padA!=null&&Number.isFinite(I.padA))return{a:I.padA,locked:true};
 if(I.mouseAim&&!I.touch){const wx=(I.mx-W/2)/VS+g.cam.x,wy=(I.my-H/2)/VS+g.cam.y;return{a:Math.atan2(wy-P.y,wx-P.x),locked:true}}
 /* v48: pick the nearest target you can actually hit (open line of fire), re-checked 10x a second, and lead it fully */
 const C=g.aimC;if(C&&!combatAimTarget59(C))g.aimCT=0;
 if(!(g.t<g.aimCT)){g.aimCT=g.t+.1;const rng=P.weapon==='sniper'?950:560,list=[];for(const e of g.en){if(!combatAimTarget59(e))continue;const d=hyp(e.x-P.x,e.y-P.y)-e.r;if(d<rng)list.push([d,e])}
  for(const c of g.cages){if(c.open)continue;const d=hyp(c.x-P.x,c.y-P.y);if(d<420)list.push([d-80,c])}list.sort((p,q)=>p[0]-q[0]);
  let pick=null,blk=false;for(let i=0;i<list.length&&i<5;i++){const o=list[i][1];if(lofClear(g,P,o.x,o.y,o.r||30)){pick=o;break}}if(!pick&&list.length){pick=list[0][1];blk=true}g.aimC=pick;g.aimB=blk}
 const t=g.aimC;if(t){const q=leadPt(P,t,curW(P).spd||760);return{a:Math.atan2(q.y-P.y,q.x-P.x),locked:true,t,blk:g.aimB}}
 return{a:P.ang,locked:false}}
/* Keeps the player free: restores the last good position after NaN, keeps them inside the level, and if they end up
   wedged inside a rock (e.g. rammed by the tank between two rocks) moves them to the nearest open spot. */
function unstick(g,P,dt){if(!Number.isFinite(P.x)||!Number.isFinite(P.y)){P.x=P.lgx??g.L.w/2;P.y=P.lgy??g.L.h/2;P.vx=P.vy=0;return}
 P.x=clamp(P.x,P.r,g.L.w-P.r);P.y=clamp(P.y,P.r,g.L.h-P.r);
 if(pHit(g,P.x,P.y,P.r*.55,P.z)){P.wedge=(P.wedge||0)+dt;if(P.wedge>.25){for(let rr=P.r;rr<420;rr+=12){let ok=null;for(let a=0;a<TAU;a+=TAU/16){const x=clamp(P.x+Math.cos(a)*rr,P.r,g.L.w-P.r),y=clamp(P.y+Math.sin(a)*rr,P.r,g.L.h-P.r);if(!pHit(g,x,y,P.r,0)){ok={x,y};break}}if(ok){P.x=ok.x;P.y=ok.y;P.vx=P.vy=0;P.z=0;P.vz=0;break}}P.wedge=0}}
 else{P.wedge=0;P.lgx=P.x;P.lgy=P.y}}
/* watchdog: an enemy (boss included) that ends up NaN, off the map or wedged between rocks is put back where it can be reached */
/* Ram Tank: only charge down a lane that is open for the first stretch; nudge the angle if needed, otherwise keep circling (no crash-daze loops against a rock it is parked on) */
function hammerLane(g,e){const L=g.L;for(const off of[0,.28,-.28,.55,-.55]){const a=e.lock+off;let ok=true;for(let d=e.r*.6;d<=260;d+=24){const x=e.x+Math.cos(a)*d,y=e.y+Math.sin(a)*d;if(x<e.r||y<e.r||x>L.w-e.r||y>L.h-e.r||rockHit(L,x,y,e.r*.75)){ok=false;break}}if(ok)return a}return null}
function enemySanity(g,dt){g.sanT=(g.sanT||0)-dt;if(g.sanT>0)return;g.sanT=.5;const L=g.L;for(const e of g.en){if(e.dead||e.stat)continue;const r=e.r||12;
 if(!Number.isFinite(e.x)||!Number.isFinite(e.y)){e.x=e.lx??L.w/2;e.y=e.ly??L.h/2;e.vx=e.vy=0;continue}e.x=clamp(e.x,r,L.w-r);e.y=clamp(e.y,r,L.h-r);
 if(e.type==='drone'){if(L.carve&&!carveOK(L,e.x,e.y,r*.5))carveFix(L,e,r);e.lx=e.x;e.ly=e.y;continue}if(rockHit(L,e.x,e.y,r*.5)){e.wg=(e.wg||0)+.5;if(e.wg>=1.5){e.wg=0;for(let rr=r;rr<640;rr+=16){let ok=null;for(let a=0;a<TAU;a+=TAU/16){const x=clamp(e.x+Math.cos(a)*rr,r,L.w-r),y=clamp(e.y+Math.sin(a)*rr,r,L.h-r);if(!rockHit(L,x,y,r)){ok={x,y};break}}if(ok){e.x=ok.x;e.y=ok.y;e.vx=e.vy=0;break}}}}else{e.wg=0;e.lx=e.x;e.ly=e.y}}}
function xpPop(txt,big){const box=$('#xpop');if(!box)return;const b=document.createElement('b');if(big)b.className='big';b.textContent=txt;box.appendChild(b);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>b.remove(),950)}
/* v66 streak: only live enemy fighters count (soldiers incl. villain skins, every boss); objects, drones, turrets, mines, bots and rescues never feed or extend it */
const isLiveFoe=e=>!!e&&!e.friend&&!e.ally&&(!!e.boss||e.type==='trooper');
const MK=['','','DOUBLE KILL','TRIPLE KILL','MULTI KILL','RAMPAGE','UNSTOPPABLE'];
function multiKill(g,e){const now=g.t||0;g.mkN=(now-(g.mkT??-9)<3.2)?(g.mkN||0)+1:1;g.mkT=now;g.streak=(g.streak||0)+1;const pts=e.boss?1000:100;g.score=(g.score||0)+pts*(g.mkN>1?g.mkN:1);
 if(g.v3||I.touch!==undefined)xpPop('+'+pts*(g.mkN>1?g.mkN:1),e.boss);let title=null,sub='';if(e.boss){title='BOSS DOWN';sub='+1000'}else if(g.mkN>=2){guard('kbanner',()=>killBanner(g.mkN))}else if(g.streak%5===0){title='KILLSTREAK '+g.streak;sub='KEEP IT UP'}
 if(title){const el=$('#medal');el.innerHTML=`<div class="mdw"><b>${esc(title)}</b><span>${esc(sub)}</span></div>`;el.hidden=false;clearTimeout(g.mdT);g.mdT=setTimeout(()=>{el.hidden=true},1150);try{A.sfx(e.boss?'win':'intel')}catch(_){}}}
function killFeed(g,e,weapon){const ul=$('#kfeed');if(!ul)return;const w=weapon==='ram'?'CAR':(WPN[weapon]||WPN[g.P.weapon]||WPN.darts).name;const nm=e.boss?(e.bname||(ET[e.type]&&ET[e.type].boss)||'BOSS'):String(e.type==='eel'?'assault bot':(e.type||'target')).toUpperCase();
 const li=document.createElement('li');if(e.boss)li.className='boss';li.innerHTML=`${esc(w)} ▸ <em>${esc(String(nm).toUpperCase())}</em>`;ul.appendChild(li);while(ul.children.length>4)ul.firstChild.remove();setTimeout(()=>li.remove(),3300)}
function dmgDir(g,P,source){g.lastHitRel=null;let best=source&&Number.isFinite(source.x)&&Number.isFinite(source.y)?source:null,bd=1e9;if(!best)for(const e of g.en){if(!combatTarget59(e))continue;const d=hyp(e.x-P.x,e.y-P.y);if(d<bd&&d<1100){bd=d;best=e}}if(!best)return;
 const a=Math.atan2(best.y-P.y,best.x-P.x),rel=g.v3&&!g.snipe?a-(g.yaw||0):a+Math.PI/2;g.lastHitRel=a-(g.yaw||0);const box=$('#dmgdir');if(!box)return;const i=document.createElement('i');i.style.transform=`rotate(${rel}rad)`;box.appendChild(i);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>i.remove(),950)}
function objTarget(g){const P=g.P;let t=null,bd=1e9;const c=(o,k)=>{const d=hyp(o.x-P.x,o.y-P.y);if(d<bd){bd=d;t={x:o.x,y:o.y,k}}};for(const p of g.pods||[])if(!p.got&&!p.secret)c(p,'pod');for(const k of g.cages||[])if(!k.rescued)c(k,'cage');if(!t&&g.boss&&!g.boss.dead)c(g.boss,'boss');if(!t&&g.ext&&(g.ext.open!==false))c(g.ext,'ext');return t}
function waypoint(g){const el=$('#wpt');const on=!!g.v3&&!g.snipe&&!g.mini&&mode==='play'&&g.winT<=0&&V3.cam;let t=on?objTarget(g):null;if(!t){if(!el.hidden)el.hidden=true;return}
 const v=SOLD.wv||(SOLD.wv=new THREE.Vector3());v.set(t.x,t.k==='boss'?90:46,t.y).project(V3.cam);const W=innerWidth,H=innerHeight;let x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*H;const behind=v.z>1;let edge=behind||x<24||x>W-24||y<60||y>H-40;
 if(behind){x=W-x;y=H-40}x=clamp(x,24,W-24);y=clamp(y,60,H-40);const d=hyp(t.x-g.P.x,t.y-g.P.y)/33;if(d<2.2&&!edge){if(!el.hidden)el.hidden=true;return}if(el.hidden)el.hidden=false;
 el.classList.toggle('edge',edge);el.style.transform=`translate(${Math.round(x-12)}px,${Math.round(y-14)}px)`;const txt=Math.round(d)+'m';const b=el.lastChild;if(b.textContent!==txt)b.textContent=txt}
function crimeHud(g){const now=g.t||0,hd=Math.max(0,Math.min(.25,now-(g.hdt??now)));g.hdt=now;if(g.heat>0&&now-(g.heatT||0)>7)g.heat=Math.max(0,g.heat-hd*.35);
 const st=Math.ceil((g.heat||0)-.001),w=$('#wanted');if(hudCache.heat!==st){hudCache.heat=st;w.querySelectorAll('i').forEach((el,i)=>el.classList.toggle('on',i<st))}const hot=now-(g.heatT||-9)<2.5&&st>0;if(hudCache.hot!==hot){hudCache.hot=hot;w.classList.toggle('hot',hot)}
 const win=g.winT>0,dn=g.failT>0;if(hudCache.win!==win){hudCache.win=win;const el=$('#passed');if(win&&!g.mini){$('#passedSub').textContent=g.m&&g.m.name?String(g.m.name).toUpperCase():'';el.hidden=false;setTimeout(()=>{el.hidden=true},2700)}}
 if(hudCache.dn!==dn){hudCache.dn=dn;$('#downed').hidden=!dn;document.body.classList.toggle('downed',dn)}
 const low=g.P.hp>0&&g.P.hp<g.P.max*.3&&!dn;if(hudCache.low!==low){hudCache.low=low;const lv=$('#lowhp');lv.style.opacity=low?1:0;lv.classList.toggle('on',low)}
 waypoint(g);
 {const P=g.P,xh=$('#xhair'),mv=Math.min(1,hyp(P.vx||0,P.vy||0)/260),fr=Math.max(0,(P.fireCd||0))*6;const w0=curW(P),sa=(w0.pel>1?w0.spr*.5:w0.spr)*sprMul(g,P),fc=(V3.cam&&V3.cam.fov&&g.v3)?(H/2)/Math.tan(V3.cam.fov*Math.PI/360):H/2;g.spr=lerp(g.spr||0,sa*fc+fr*2,.3);const px=Math.round(clamp(3+g.spr,3,46));if(hudCache.sp!==px){hudCache.sp=px;xh.style.setProperty('--sp',px+'px')}
  let rl='';const w=(typeof curW==='function')?curW(P):null;if(w&&w.mag&&!(P.frenzy>0)){const m=P.mags&&P.mags[P.weapon],rs=wpnRes(P,P.weapon);if(P.reloadT>0)rl=(typeof handling68Label==='function'&&handling68Label(g))||'RELOADING';else if(m!==undefined&&m<=0&&rs<=0)rl=allEmpty(P)?'RECHARGING':'NO AMMO';else if(m!==undefined&&m<=Math.max(1,w.mag*.2))rl=rs>0?'LOW AMMO':'LAST ROUNDS'}
  if(!rl&&typeof handling68Label==='function')rl=handling68Label(g);const reloadVisible=!!rl&&(g.v3||P.reloadT>0||rl==='BLOCKED'||rl==='HIT'||rl==='TARGET DOWN');if(hudCache.rl!==rl||hudCache.rl68!==reloadVisible){hudCache.rl=rl;hudCache.rl68=reloadVisible;const r=$('#reload');r.textContent=rl;r.hidden=!reloadVisible;r.classList.toggle('empty',rl==='NO AMMO');r.classList.toggle('blocked68',rl==='BLOCKED');r.classList.toggle('hit68',rl==='HIT'||rl==='TARGET DOWN')}}
 }
/* Physics 3.6: bounded movement substeps, only when displacement warrants it. */
function movePlayerPhysics(g,P,dt){if(!Number.isFinite(dt)||dt<=0)return;if(!Number.isFinite(P.vx)||!Number.isFinite(P.vy)){P.vx=P.vy=0;return}const speed=hyp(P.vx,P.vy),stride=Math.max(3,Math.min(10,(P.r||20)*.4)),horizon=Math.min(dt,.1,speed>0?stride*16/speed:.1),n=Math.max(1,Math.min(16,Math.ceil(speed*horizon/stride))),h=horizon/n;for(let i=0;i<n;i++){const x=P.x,y=P.y;P.x+=P.vx*h;P.y+=P.vy*h;pPush(g,P,P.r); if(g.v3&&g.L?.urb?.gallery100&&P.y<260&&!P.climb&&!P.vz){  const z=P.z||0,next=deckFloor(g.L,P.x,P.y,z,6);  if(Math.abs(next-z)<=4)P.z=next; } if(g.v3&&!P.climb)edgeStop(g,P,x,y);if(g.m.iceWall&&!P.climb)for(const e of g.en){if(e.type!=='icewall'||e.dead)continue;const t=ICE_T+P.r;if(Math.abs(P.y-e.y)<e.half&&Math.abs(P.x-e.x)<t){P.x=e.x+(x<e.x?-t:t);P.vx=0}}}}
function updPlayer(dt){const g=G,P=g.P;if(!P.weapon)P.weapon='darts';if(P.hp<=0)return;
 const motion=motion67Start(g,P);motion.dashing=P.dash>0;let ground67=0;
 const v=g.v3?v3Input(g,dt):inputVec();motion.intent=hyp(v.x,v.y);const spd=P.st.spd*(P.frenzy>0?1.2:1)*(P.weapon==='sniper'?.82:1)*(P.pw&&P.pw.over?1.35:1)*(1-.48*(P.crouch||0));
 if(P.diveCd>0)P.diveCd-=dt;
 if(DV.on)diveTick(g,P,dt);else if(P.dash>0){P.dash-=dt;if(Math.random()<.6)bubbles(g,P.x,P.y,1,8);if(P.dash<=0&&ally('ink')){g.parts.push({x:P.x,y:P.y,vx:0,vy:0,life:1.6,max:1.6,size:130,k:'ink'});for(const e of g.en){if(!e.dead&&hyp(e.x-P.x,e.y-P.y)<140+e.r)e.stun=Math.max(e.stun,e.boss?.5:1.6)}}}
 else if(g.fv||g.m.nofire){const k=Math.min(1,dt*10);P.vx+=(v.x*spd-P.vx)*k;P.vy+=(v.y*spd-P.vy)*k}else motion67Steer(P,v,spd,dt);
 const x108=P.x,y108=P.y;if(typeof car170==='function'&&car170(g,P,v,dt));else{
 movePlayerPhysics(g,P,dt);if(motion.dashing&&!DV.on)dash108(g,x108,y108);if(g.L.portals)portalTick(g,dt);unstick(g,P,dt)}
 /* v48 jump (onto / over low rocks in 3D) and crouch (hide behind cover, firing peeks up) */
 {const gz=pGround(g,P);ground67=gz;if(P.jumpQ>0){P.jumpQ-=dt;if((P.z||0)<=gz+.5&&!(P.vz>0)){P.vz=285;P.jumpQ=0;P.crouchOn=false;const hb=document.getElementById('tHide');if(hb)hb.classList.remove('on');A.sfx('dash')}}
  if((P.z||0)>gz+.5||P.vz>0){P.fz0=Math.max(P.fz0??(P.z||0),P.z||0);const vz0=P.vz||0;P.vz=vz0-950*dt;const z0=P.z||0;P.z=phys65Ceiling(g,P,z0,z0+(vz0+P.vz)*.5*dt);P.fz0=Math.max(P.fz0,P.z);if(vz0>0&&P.vz<0)P.fz0=Math.max(P.fz0,P.z+P.vz*P.vz/1900);if(P.z<=gz){P.landV=-P.vz;if(P.vz<-300){shake(1.5);burst(g,P.x,P.y,5,'#c9b48a',90,.3,2)}P.z=gz;P.vz=0;fallLand(g,P,(P.fz0??gz)-gz)}}else{P.z=gz;P.vz=0;if((P.fz0??gz)>gz+DSTEP)fallLand(g,P,P.fz0-gz);P.fz0=gz}
  if(P.peekT>0)P.peekT-=dt;const ct=P.crouchOn&&(P.z||0)<=gz+2?(P.peekT>0?.3:1):0;P.crouch=(P.crouch||0)+(ct-(P.crouch||0))*Math.min(1,dt*10);
  let seen=false;if(P.crouchOn)for(const e of g.en){if(!e.dead&&e.type==='trooper'&&e.sees&&e.aggro){seen=true;break}}P.seen=seen}
 if(P.climb)climbTick(g,P,dt);else climbHint(g,P);
 const moving=hyp(P.vx,P.vy);P.swim=lerp(P.swim,clamp(moving/spd,0,1),dt*4);
 const aim=g.v3?v3Aim(g):aimAngle();g.v3lock=!!(g.v3&&aim.t);
 if(g.fv)guard('fv',()=>fvTick(g,dt));if(g.m.tf)guard('tf',()=>tfTick(g,dt));else if(TF_DIRTY){TF_DIRTY=0;tfClear()}if(g.L.carve&&g.L.carve.def.puzzle)guard('puzzle',()=>puzzleTick(g,dt));if(g.m.nofire)guard('stealth',()=>domeStealth(g,dt));if(g.caches)cacheTick(g,dt);const wantFire=!g.inStealth&&!g.fv&&!g.car170&&(I.fire||I.mdown||I.keys.KeyJ||I.kick151>g.t||(S.set.auto&&aim.locked&&aim.t&&!aim.blk));
 let face=aim.locked&&(wantFire||aim.t)?aim.a:(moving>30?Math.atan2(P.vy,P.vx):P.ang);
 P.ang+=angDiff(P.ang,face)*Math.min(1,dt*12);if(g.v3)P.ang=g.yaw;
 const priorCd59=Number.isFinite(P.fireCd)?Math.max(0,P.fireCd):0;P.fireCd=Math.max(0,priorCd59-dt);if(P.reloadT>0){P.reloadT-=dt;if(P.reloadT<=0){P.reloadT=0;doReloadFill(P);A.sfx('reloadDone69')}}
  /* safety net: completely out of ammo -> the blaster slowly refills (1 round / 0.6 s) */if(!g.snipe&&allEmpty(P)){if(P.weapon!=='darts')selectWeapon('darts');P.regenT=(P.regenT||0)+dt;if(P.regenT>=.45){P.regenT=0;const w0=wmodW('darts');if(magOf(P,'darts')<w0.mag){P.mags.darts++;if(!P.regenSaid){P.regenSaid=1;g.banner='OUT OF AMMO · BLASTER RECHARGING';g.bannerT=2}}}}else{P.regenT=0;P.regenSaid=0}if(P.ammoFlash>0)P.ammoFlash-=dt;const sn=P.weapon==='sniper';P.aimA=aim.a;
 if(wantFire&&P.fireCd<=0&&g.winT<=0&&!(P.reloadT>0)){if(fireWeapon(g,P,aim,P.frenzy>0))P.fireCd=combatCarry59(P.fireHeld59,priorCd59,dt,P.fireCd)}P.fireHeld59=!!wantFire;
 if(P.pw)for(const k in P.pw){P.pw[k]-=dt;if(P.pw[k]<=0)delete P.pw[k]}
 P.dashCd=Math.max(0,P.dashCd-dt);P.sonarCd=Math.max(0,P.sonarCd-dt);P.inv=Math.max(0,P.inv-dt);P.hurtFlash=Math.max(0,P.hurtFlash-dt);
 if(P.frenzy>0){P.frenzy-=dt;if(Math.random()<.3)burst(g,P.x,P.y,1,'#ff8a1f',80,.4,3)}
 if(ally('kip')){if(P.shield<=0){P.shieldT-=dt;if(P.shieldT<=0){P.shield=1;A.sfx('shield')}}}
 // echo
 if(ally('echo')){const E=g.echo;const tx=P.x+Math.cos(g.t*1.6)*70,ty=P.y+Math.sin(g.t*1.6)*50-30;E.x=lerp(E.x,tx,dt*4);E.y=lerp(E.y,ty,dt*4);E.cd-=dt;const t=nearestEnemy(E.x,E.y,440);E.ang=t?Math.atan2(t.y-E.y,t.x-E.x):Math.atan2(ty-E.y,tx-E.x+.01);if(t&&E.cd<=0){E.cd=.7;pShot(E.x,E.y,E.ang,P.st.dmg*.7,0,'#7fc8ff')}}
 // pickups
 const mag=(P.pw&&P.pw.magnet)?650:ally('volt')?270:90;
 for(let i=g.pk.length-1;i>=0;i--){const p=g.pk[i];p.t+=dt;const dx=P.x-p.x,dy=P.y-p.y,d=hyp(dx,dy)||1;
  if(d<mag&&p.t>.35){p.vx+=dx/d*1400*dt;p.vy+=dy/d*1400*dt}
  const drag=Math.exp(-2.5*dt);p.vx*=drag;p.vy*=drag;p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(hyp(P.x-p.x,P.y-p.y)<P.r+10&&p.t>.25){if(p.type==='scrap'){const v=Math.round(p.val*(ally('volt')?1.2:1));g.scrap+=v;A.sfx('pick');if(g.txtP&&g.txtP.life>.45){g.txtP.n+=v;g.txtP.txt='+'+g.txtP.n;g.txtP.life=g.txtP.max;g.txtP.x=P.x;g.txtP.y=P.y-34}else{g.txtP={x:P.x,y:P.y-34,vx:0,vy:-40,life:.8,max:.8,k:'txt',n:v,txt:'+'+v,col:'#ffd84a'};g.parts.push(g.txtP)}}else if(p.type==='pw'){applyPw(p.pw)}else if(p.type==='ammo'){if(!pickAmmo(g,P,p))continue}else{if(P.hp>=P.max)continue;P.hp=Math.min(P.max,P.hp+p.val);A.sfx('heal');ring(g,P.x,P.y,40,'#5cf2a0',.4)}g.pk.splice(i,1)}
  else if(p.t>(p.type==='ammo'?60:25))g.pk.splice(i,1)}
 // cages
 for(const c of g.cages){if(c.open&&!c.rescued&&(!g.v3||!g.L.urb?.gallery100||P.z<64)&&hyp(c.x-P.x,c.y-P.y)<62){c.rescued=true;c.rt=0;A.sfx('rescue');try{sancAdd(c.sp)}catch(_){}ring(g,c.x,c.y,60,'#5cf2a0',.6);bubbles(g,c.x,c.y,12,20);objEvent('rescue')}}
 for(const p of g.pods){if(!p.got&&(!g.v3||!g.L.urb?.gallery100||P.z<64)&&hyp(p.x-P.x,p.y-P.y)<44){p.got=true;A.sfx('intel');ring(g,p.x,p.y,50,p.secret?'#c77dff':'#ffd84a',.5);
  if(!S.intel.includes(p.id)){S.intel.push(p.id);persist()}g.intelFound.push(p.id);
  g.radioQ.unshift([p.secret?'SECRET HISTORY PIECE':'HISTORY PIECE FOUND',INTEL[p.id].t]);g.radioT=0;
  if(!p.secret)objEvent('intel')}}
 if(g.ext){for(const o of g.objs)if(o.t==='extract'&&(!g.v3||!g.L.urb?.gallery100||P.z<64)&&hyp(g.ext.x-P.x,g.ext.y-P.y)<g.ext.r&&(!o.escort||omrEscortOK(g)))o.have=1}
 motion67Finish(g,P,dt,ground67);if(typeof handling68Tick==='function')handling68Tick(g);
}

