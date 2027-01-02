/* ================= 151.1 Escape from Koko's lab: how the first World Map mission (m1) begins =================
   MerfShark wakes up unarmed inside a glass tank. Break the glass, beat the guards with bare hands, take the
   weapons they drop, smash the exit shutter, and the city mission starts. The lab is its own small carved level
   (one G with g.lab); m1 itself is unchanged and starts through startMission as before. launchMission151 is the
   only way in: the buttons call it, startMission(m1) still opens the city directly.
   Fists are a pseudo weapon (WPN.fists) that exists only while g.lab does. */
INTERIORS.kokolab={zone:[0,0,2600,1500],start:[420,750],
 rooms:[
  {id:'hall',n:'Specimen Hall',x0:120,y0:420,x1:820,y1:1080,c:290,metal:1},
  {id:'cor1',n:'Service Corridor',x0:800,y0:690,x1:1180,y1:810,c:180,metal:1,sealed:'lab1'},
  {id:'sec',n:'Guard Station',x0:1160,y0:470,x1:1660,y1:1030,c:240,metal:1},
  {id:'cor2',n:'Freight Corridor',x0:1640,y0:690,x1:1960,y1:810,c:180,metal:1,sealed:'lab2'},
  {id:'dock',n:'Loading Dock',x0:1940,y0:420,x1:2460,y1:1080,c:290,metal:1}],
 rocks:[[205,505,46],[205,995,46],[620,505,46],[620,995,46],[1300,600,44],[1300,900,44],[1570,545,40],[2090,560,46],[2090,940,46],[2280,650,40],[2280,860,40]]};
const LAB151={R:66,X:420,Y:750,glass:5,shut:6,shutX:2448,doors:[['lab1',826],['lab2',1666]],combo:[.26,.26,.52],reach:76,
 room:[[420,750],[420,750],[1210,750],[1990,750],[1990,750]],
 guards:{0:[['darts',690,640],['smg',690,860]],2:[['shotgun',1450,610],['smg',1450,890],['darts',1600,750]],3:[['smg',2200,560],['launcher',2380,750],['shotgun',2200,940]]}};
const LAB151_M={id:'m1lab',kind:'Lab',lab151:1,interior:'kokolab',w:2600,h:1500,seed:101,reward:0,paved:true,spawn:{},
 stages:[[{t:'lab',n:1,label:'Break the glass'}],[{t:'lab',n:2,label:'Beat the guards with your bare hands and take their weapons'}],[{t:'lab',n:3,label:'Clear the guard station'}],[{t:'lab',n:3,label:'Clear the loading dock'}],[{t:'lab',n:1,label:'Smash the exit shutter'}]],
 radio:{start:[['KOKO','Look at you, floating in my collection. Sleep well, little shark.'],['LENA','Fang, it is Lena. I drained your tank and cut the alarm. Hit the glass!']],
  s1:[['LENA','You have no weapon. They do. Get close, knock them down and take it.']],
  s2:[['LENA','The door is open. Three more in the guard station.']],
  s3:[['LENA','That corridor ends at the loading dock. The street is right behind it.']],
  s4:[['LENA','Only the shutter is left. Break it down!']],win:[]}};
WPN.fists={name:'FISTS',key:'F',mag:0,rl:0,rate:.36,dmg:0,spr:0,spd:760,life:.1,pel:1,sfx:'dash',fp:'blaster',icon:'M5 7q0-2 2-2h8q3 0 3 3v5q0 4-4 4H9q-4 0-4-4zM8 5v5M11 5v5M14 5v5'};
if(!WORDER.includes('fists'))WORDER.push('fists');WPN.fists.key='0';
addEventListener('keydown',e=>{if(e.code==='Digit0'&&mode==='play'&&labOn(G))selectWeapon('fists');if(e.code==='KeyF'&&!e.repeat&&mode==='play')labKick()});
addEventListener('mousedown',e=>{if(e.button===2&&mode==='play'&&!I.touch)labKick()});
const labOn=g=>!!(g&&g.lab),labFists=g=>labOn(g)&&g.P.weapon==='fists';

/* ---------- start, stages, checkpoint, way out ---------- */
function launchMission151(idx){const m=M[idx];if(!m||m.id!=='m1')return startMission(idx);
 const again=G&&G.labOut&&G.idx===idx&&(mode==='pause'||G.P.hp<=0);/* already out of the lab: retry the city part only */
 if(again){startMission(idx);G.labOut=true;return}startLab151(idx)}
function startLab151(idx){I.kick151=0;if(FP151&&FP151.fail)FP151=null;if(viewMode()!=='top')labFpLoad();const city=M[idx];M[idx]=Object.assign({},LAB151_M,{act:city.act,name:city.name,site:"Koko's lab",cont:city.cont,brief:city.brief});
 try{startMission(idx)}finally{M[idx]=city}hudCache={};refreshTouchButtons()}
function labInit(g){g.lab={have:new Set(),glass:LAB151.glass,shut:LAB151.shut,open:false,drops:[],door:{},t:0,shards:0,lives:2,out:0,combo:0,hitT:-9,said:0};g.L.portals=null;g.L.jellies=[];g.L.schools=[];g.L.motes=[];
 const P=g.P;P.weapon='fists';P.mags={};P.res={};P.x=LAB151.X;P.y=LAB151.Y;P.ang=0;g.yaw=0}
{const _ss=setupStage;setupStage=function(i){const g=G;if(g&&g.m&&g.m.lab151&&!g.lab)labInit(g);if(labOn(g)&&i&&g.radioQ)g.radioQ.length=0;_ss(i);if(labOn(g))labStage(g,i)}}
function labStage(g,i){
 for(const[k,x,y]of LAB151.guards[i]||[]){const f=FIELD152.find(q=>q.key===k),e=mkEnemy('trooper',x,y,{lab151:1,ang:Math.PI});
  e.kit152=Object.freeze({...f,p:0,c:0,h:0,number:0,trim:0});e.fit152=true;e.pref=62;e.mag=2;e.ai='patrol';e.aiT=1;e.home={x,y};e.sd=y<750?1:-1;e.burst=0;e.err=.3;g.en.push(e)}
 if(i>=2){const s=i===2?'lab1':i===3?'lab2':'';if(s){g.L.carve.open[s]=true;A.sfx('cage');g.pk.push({type:'hp',val:35,x:i===2?980:1800,y:750,vx:0,vy:0,t:-60})}}}
/* fall twice and Lena brings you back at the last door; the third time the mission is lost */
{const _or=omrRevive;omrRevive=function(g){if(!labOn(g))return _or(g);const L=g.lab,P=g.P;if(L.lives<=0)return false;L.lives--;
 const q=LAB151.room[g.stage]||LAB151.room[0];P.hp=P.max*.75;P.inv=2.4;P.vx=P.vy=0;P.x=q[0];P.y=q[1];g.failT=0;g.bl=g.bl.filter(b=>b.f);for(const e of g.en)if(!e.dead)e.stun=Math.max(e.stun||0,1.8);
 g.banner='BACK ON YOUR FEET · '+(L.lives?L.lives+' LEFT':'LAST TRY');g.bannerT=2.2;A.sfx('shield');return true}}
function labFlash(k){let el=document.getElementById('labFlash');if(!el){if(k<=0)return;el=document.createElement('div');el.id='labFlash';el.setAttribute('aria-hidden','true');Object.assign(el.style,{position:'fixed',inset:'0',background:reduceMotion||S.set.flashLo?'#0c1216':'#eaf4f8',pointerEvents:'none',zIndex:'40',opacity:'0'});document.body.appendChild(el)}
 if(k<=0)el.remove();else el.style.opacity=String(Math.min(1,k))}
function labBreakout(old){const L=old.lab,w=[...L.have].includes(old.P.weapon)?old.P.weapon:'darts',idx=old.idx;startMission(idx);const g=G;g.labOut=true;g.scrap+=old.scrap;g.kills+=old.kills;g.dmgTaken+=old.dmgTaken;g.P.weapon=w;
 g.radioQ.unshift(['LENA','You are out! Your own gear was in their truck. Take all of it.']);g.banner='YOU ARE OUT · '+String(g.m.site||'').toUpperCase();g.bannerT=2.2;
 let k=1;const fade=()=>{if(G!==g){labFlash(0);return}if(!v3Busy(g))k-=.035;labFlash(k);if(k>0)requestAnimationFrame(fade)};requestAnimationFrame(fade)}

/* ---------- per-step rules ---------- */
{const _u=update;update=function(dt){_u(dt);const g=G;if(!labOn(g)||mode!=='play')return;guard('lab151',()=>labTick(g,dt));if(g.lab.out>=1)labBreakout(g)}}
function labGuards(g){let n=0;for(const e of g.en)if(e.lab151&&!e.dead)n++;return n}
function labTick(g,dt){const L=g.lab,P=g.P;L.t+=dt;if(g.failT>0||P.hp<=0)return;
 if(!L.open){const dx=P.x-LAB151.X,dy=P.y-LAB151.Y,d=hyp(dx,dy),m=LAB151.R-P.r-4;if(d>m){P.x=LAB151.X+dx/d*m;P.y=LAB151.Y+dy/d*m;const vn=(P.vx*dx+P.vy*dy)/d;if(vn>0){P.vx-=dx/d*vn;P.vy-=dy/d*vn}}P.dash=0;
  for(const e of g.en)if(e.lab151){e.intro=.5;e.ang=Math.atan2(P.y-e.y,P.x-e.x)}}
 const o=g.objs[0];if(o&&g.stage>0&&g.stage<4)o.have=Math.max(0,o.n-labGuards(g));
 for(const[s,]of LAB151.doors){const q=g.L.carve.open[s]?1:0;L.door[s]=(L.door[s]||0)+(q-(L.door[s]||0))*Math.min(1,dt*4)}
 const F=P.fist;if(F&&!F.hit&&g.t-F.t0>=(F.kick?.15:.09)){F.hit=true;labStrike(g,F)}
 for(let i=L.drops.length-1;i>=0;i--){const q=L.drops[i];q.t+=dt;if(q.t>.35&&hyp(q.x-P.x,q.y-P.y)<50){L.drops.splice(i,1);labTake(g,q.k)}}
 if(P.weapon!=='fists'&&ammoTot(P,P.weapon)<=0){const n=WORDER.find(k=>L.have.has(k)&&ammoTot(P,k)>0);selectWeapon(n||'fists')}
 g.placeHint=labHint(g);g.placeHintT=.4;
 if(L.out>0){L.out+=dt*1.6;labFlash(L.out)}}
function labHint(g){const s=g.stage,press=I.touch?'Tap FIRE':PAD151()?'Press R2':'Click';
 return s===0?press+' to hit the glass':s===1&&!g.lab.have.size?'Get close · '+press+' to punch · '+(I.touch?'KICK':PAD151()?'Square':'F')+' to kick':g.objs[0]&&g.objs[0].have<g.objs[0].n?g.objs[0].label:''}
const PAD151=()=>document.body.classList.contains('padOn');
function labTake(g,k){const L=g.lab,P=g.P,w=wmodW(k),first=!L.have.has(k);L.have.add(k);if(first){P.mags[k]=w.mag;P.res[k]=w.mag}else P.res[k]=Math.min(resMax(k),wpnRes(P,k)+w.mag);
 A.sfx('pick');vib(20);const cur=P.weapon;if(cur==='fists')selectWeapon(k);g.banner=first?'YOU TOOK THE '+w.name:w.name+' AMMO +'+w.mag;g.bannerT=1.8;hudCache.wbar=null}

/* ---------- bare hands ---------- */
{const _f=fireWeapon;fireWeapon=function(g,P,aim,fr){return labFists(g)?labPunch(g,P,aim):_f(g,P,aim,fr)}}
function labNear(g,P,a,reach){let best=null,bd=1e9;for(const e of g.en){if(e.dead||e.intro>0||!combatTarget59(e))continue;const dx=e.x-P.x,dy=e.y-P.y,d=hyp(dx,dy);if(d>reach+e.r||d>30&&Math.cos(Math.atan2(dy,dx)-a)<.3)continue;if(!carveOK(g.L,(e.x+P.x)/2,(e.y+P.y)/2,4))continue;if(d<bd){bd=d;best=e}}return best}
function labPunch(g,P,aim){if(!aim||!Number.isFinite(aim.a)||P.hp<=0||g.failT>0)return false;const L=g.lab,manual=I.fire||I.mdown||I.keys.KeyJ||L.kick>g.t,t=labNear(g,P,aim.a,150);
 if(!manual&&(!t||hyp(t.x-P.x,t.y-P.y)>100))return false;/* auto-fire only swings at someone in reach */
 const wantKick=L.kick>g.t;L.kick=0;I.kick151=0;L.combo=wantKick?2:g.t-L.hitT<1.1?(L.combo+1)%3:0;L.hitT=g.t;const fin=L.combo===2;P.fist={t0:g.t,side:L.combo%2,fin,kick:fin,dur:fin?.5:.32,a:t?Math.atan2(t.y-P.y,t.x-P.x):aim.a,hit:false};
 if(t&&L.open){const d=hyp(t.x-P.x,t.y-P.y);if(d>58){P.vx+=(t.x-P.x)/d*210;P.vy+=(t.y-P.y)/d*210}}
 P.fireCd=fin?.6:.34;P.crouchOn=false;A.sfx('dash');return true}
function labStrike(g,F){const L=g.lab,P=g.P;
 if(!L.open){L.glass-=F.kick?2:1;A.sfx('ric');A.sfx('hit');shake(5);vib(25);L.shards++;burst(g,P.x+Math.cos(F.a)*50,P.y+Math.sin(F.a)*50,8,'#c8f4ff',150,.4,3);if(L.glass<=0)labShatter(g);return}
 const e=labNear(g,P,F.a,LAB151.reach+(F.kick?14:0));
 if(e){const dmg=e.max*LAB151.combo[F.fin?2:F.side],dx=e.x-P.x,dy=e.y-P.y,d=hyp(dx,dy)||1;if(hitEnemy(e,dmg,'fists')){e.stun=Math.max(e.stun||0,F.fin?1:.6);e.vx+=dx/d*(F.fin?420:120);e.vy+=dy/d*(F.fin?420:120);e.aggro=true;
   burst(g,e.x,e.y,F.fin?12:6,'#ffe2b0',F.fin?230:150,.3,3);shake(F.fin?6:3);vib(F.fin?35:18);A.sfx(F.fin?'boom':'hit')}return}
 if(g.stage===4&&P.x>LAB151.shutX-LAB151.reach&&Math.abs(P.y-750)<120&&Math.cos(F.a)>.2)labShut(g,F.kick?2:1)}
/* kick on demand: F / right mouse / the KICK button / controller triangle-side button */
function labKick(){const g=G;if(!labFists(g)||mode!=='play'||g.P.hp<=0)return false;g.lab.kick=g.t+.45;I.kick151=g.t+.45;return true}
function labShatter(g){const L=g.lab,P=g.P;L.open=true;L.openT=g.t;A.sfx('boom');A.sfx('cage');shake(11);vib(60);ring(g,LAB151.X,LAB151.Y,150,'#9be8ff',.6);burst(g,LAB151.X,LAB151.Y,46,'#d8f8ff',380,.9,5);burst(g,LAB151.X,LAB151.Y,20,'#49c8e8',240,.8,6);
 P.inv=1.2;for(const e of g.en)if(e.lab151){e.intro=0;e.stun=1.5;e.aggro=true;e.ai='react';e.aiT=.5}if(g.objs[0])g.objs[0].have=1}
function labShut(g,n){const L=g.lab;if(L.shut<=0||g.stage!==4)return;L.shut-=n;L.shutHit=g.t;A.sfx('ric');shake(4);burst(g,LAB151.shutX-10,g.P.y,7,'#ffcf8a',190,.35,3);if(L.shut<=0){L.shut=0;L.out=.02;A.sfx('boom');A.sfx('win');shake(14);vib(80);burst(g,LAB151.shutX,750,40,'#ffffff',420,.9,5)}}
/* shots can break the shutter too: test each player bullet's step against the shutter plane before it moves */
{const _ub=updBullets;updBullets=function(dt){const g=G;if(labOn(g)&&g.stage===4)for(let i=g.bl.length-1;i>=0;i--){const b=g.bl[i];if(!b.f||!(b.vx>0))continue;const x1=b.x+b.vx*dt,X=LAB151.shutX-8;if(x1<X)continue;const y=b.y+b.vy*Math.max(0,(X-b.x)/b.vx);if(Math.abs(y-750)<112){g.bl.splice(i,1);labShut(g,b.gren?4:Math.min(1,b.dmg*.4))}}_ub(dt)}}

/* ---------- the rest of the game asks these ---------- */
{const _w=wpnHave;wpnHave=function(k){if(labOn(G))return k==='fists'||G.lab.have.has(k);return k==='fists'?false:_w(k)};
 const _at=ammoTot;ammoTot=function(P,k){return k==='fists'?1:_at(P,k)};
 const _cl=carveLight;carveLight=function(g,dt){_cl(g,dt);if(labOn(g)&&V3.hemi){V3.hemi.intensity=V3.hemiI0*.8;if(V3.sun)V3.sun.intensity=V3.sunI0*.12}};
 const _dw=drawFPWeapon;drawFPWeapon=function(g){if(!labFists(g))_dw(g)};
 const _dr=doReload;doReload=function(){if(labFists(G))labKick();else _dr()};
 const _a=allEmpty;allEmpty=function(P){return labOn(G)?false:_a(P)};
 const _d=drop152;drop152=function(g,e){if(!labOn(g))return _d(g,e);if(e.dropped152)return;e.dropped152=true;if(e.kit152)g.lab.drops.push({k:e.kit152.key,x:e.x,y:e.y,t:0})};
 const _da=dropAmmo;dropAmmo=function(x,y,m,k){if(!labOn(G))_da(x,y,m,k)};
 const _h=hurtPlayer;hurtPlayer=function(d,s){const g=G;if(!labOn(g))return _h(d,s);if(!g.lab.open||g.lab.out>0)return;_h(d*(labFists(g)?.75:1),s)};
 const _rt=refreshTouchButtons;refreshTouchButtons=function(){_rt();const on=labFists(G);let b=document.getElementById('tKick');if(on&&!b){b=document.createElement('button');b.className='tb';b.id='tKick';b.setAttribute('aria-label','Kick');b.innerHTML='<span>KICK</span>';const s=$('#tSnipe');s.parentNode.insertBefore(b,s);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();labKick()})}if(b)b.hidden=!on;if(labOn(G))$('#tSnipe').hidden=true};
 const _sw=selectWeapon;selectWeapon=function(k){_sw(k);if(G&&(G.lab||G.labOut))refreshTouchButtons()};
 const _ot=objTarget;objTarget=function(g){if(!labOn(g))return _ot(g);const t=labTarget(g);return t&&{x:t[0],y:t[1],k:'ext'}};
 const _ots=objTargets;objTargets=function(g){const out=_ots(g);if(labOn(g)){const t=labTarget(g);if(t)out.push({x:t[0],y:t[1],col:'#3ff0ff'})}return out}}
/* waypoint: a dropped weapon while unarmed, else the nearest guard, else the shutter */
function labTarget(g){const L=g.lab,P=g.P;if(!L.open)return null;const near=l=>{let b=null,d=1e9;for(const q of l){const k=hyp(q.x-P.x,q.y-P.y);if(k<d){d=k;b=q}}return b&&[b.x,b.y]};
 return P.weapon==='fists'&&L.drops.length&&near(L.drops)||near(g.en.filter(e=>e.lab151&&!e.dead))||(g.stage===4?[LAB151.shutX,750]:null)}

/* also used by the kick of 184. v: the scratch vectors of heroIK, inv: world to hero */
function kickLeg151(h,S0,r,v,inv){const d=S0.dirs,ch=r>0&&d&&d[3]&&{ua:d[2][0],fa:d[3][0],ha:d[3][1]};if(ch&&ch.ha){const s=v.s.setFromMatrixPosition(ch.ua.matrixWorld).applyMatrix4(inv),f=v.h.setFromMatrixPosition(ch.ha.matrixWorld).applyMatrix4(inv),B=s.distanceTo(f),k=r*r*(3-2*r);
  const x=lerp(f.x,s.x+B*.9,k),y=lerp(f.y,s.y+B*.05,k)+Math.sin(k*Math.PI)*B*.12,z=lerp(f.z,s.z*.4,k);hikArm(ch,v.x.set(x,y,z).applyMatrix4(h.matrixWorld),v.y.set(.6,1,.1).applyQuaternion(h.getWorldQuaternion(v.q5)).normalize())}}

/* ---------- hands in 3D ---------- */
/* v 0..1..0 over a blow: fast out, slower back; a kick is held out a little longer */
function labReach(g){const F=g.P.fist;if(!F)return 0;const p=(g.t-F.t0)/F.dur;return p<0||p>=1?0:F.kick&&p>=.3&&p<.48?1:p<.32?Math.sin(p/.32*Math.PI/2):Math.cos((p-.32)/.68*Math.PI/2)}
{const _ik=heroIK;heroIK=function(h,S0){_ik(h,S0);const g=G;if(h!==V3.hero)return;const on=labFists(g),gun=S0.gun;if(gun&&(on||S0.lab151)){gun.visible=!on;S0.lab151=on}if(!on||!S0.armL||!S0.armR||!S0.armR.ha||!S0.armL.ha||!_hik.a)return;
 const v=_hik,inv=(S0.labInv||(S0.labInv=new THREE.Matrix4())).copy(h.matrixWorld).invert(),hq=h.getWorldQuaternion(v.q5),r=labReach(g),F=g.P.fist,br=reduceMotion?0:Math.sin(g.t*2.1)*.5;
 const len=ch=>v.s.setFromMatrixPosition(ch.ua.matrixWorld).distanceTo(v.e.setFromMatrixPosition(ch.fa.matrixWorld))+v.e.distanceTo(v.h.setFromMatrixPosition(ch.ha.matrixWorld)),A=len(S0.armR)/(h.getWorldScale(v.u).y||1);
 for(const[ch,sd,k]of[[S0.armR,1,0],[S0.armL,-1,1]]){const s=v.s.setFromMatrixPosition(ch.ua.matrixWorld).applyMatrix4(inv),q=F&&!F.kick&&F.side===k?r:0,up=.06;
  const x=s.x+A*(.44+.5*q),y=s.y+A*(-.06+up*q)+br,z=s.z-sd*A*(.16+.12*q);
  hikArm(ch,v.x.set(x,y,z).applyMatrix4(h.matrixWorld),v.y.set(-.25,-1,sd*(.55+.5*q)).applyQuaternion(hq).normalize())}
 /* front kick: the right leg swings through a bent knee to hip height */
 if(F&&F.kick)kickLeg151(h,S0,r,v,inv)}}
{const _fr=fpwReady;fpwReady=function(P){return labFists(G)||_fr(P)};
 const _pf=pvmFrame;pvmFrame=function(g,dt,ads){const on=labFists(g)&&viewMode()==='fp'&&g.P.hp>0&&V3.cam;if(!on){if(V3.fists151)V3.fists151.visible=false;return _pf(g,dt,ads)}
  PVM.on=false;V3.fpMuzzle=null;if(PVM.g)PVM.g.visible=false;if(V3.mlight)V3.mlight.intensity=0;labFpHands(g,dt)}}
/* the fist and the boot are sculpted meshes (tools/sculpt_fists151.py -> assets/fp151.json): the usual black tactical glove,
   a muscular forearm, a combat boot. Leather, armour, weave and skin get their fine relief in the shader. */
let FP151=null;
function labFpLoad(){if(FP151){if(FP151.make&&window.THREE){const f=FP151.make;FP151.make=null;f()}return FP151}FP151={geo:null};fetch('assets/fp151.json').then(r=>{if(!r.ok)throw new Error('fp151 '+r.status);return r.json()}).then(D=>{if(!D||!fp151PartOk(D.fist)||!fp151PartOk(D.boot))throw new Error('fp151: bad data');FP151.make=()=>{try{const T=THREE,u8=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const mk=(d,z0,ext)=>{const g=new T.BufferGeometry(),q=new Uint16Array(u8(d.p).buffer),c=u8(d.c),nrm=new Int8Array(u8(d.nn).buffer),idx=new Uint16Array(u8(d.i).buffer),P=new Float32Array(d.n*3),C=new Float32Array(d.n*3),A=new Float32Array(d.n);
   /* the decoded buffers must match the vertex count, or the mesh would get NaN positions / out-of-range indices */
   if(q.length<d.n*3||c.length<d.n*4||nrm.length<d.n*3||!idx.length||idx.length%3)throw new Error('fp151: buffer size');for(let i=0;i<idx.length;i++)if(idx[i]>=d.n)throw new Error('fp151: index range');for(let i=0;i<d.n;i++){for(let k=0;k<3;k++){P[i*3+k]=d.lo[k]+q[i*3+k]/65535*(d.hi[k]-d.lo[k]);C[i*3+k]=(c[i*4+k]/255)**2}A[i]=c[i*4+3];if(P[i*3+2]>z0)P[i*3+2]+=(P[i*3+2]-z0)*ext/* the sleeve runs on behind the camera */}
   g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(nrm,3,true));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('aM',new T.BufferAttribute(A,1));g.setIndex(new T.BufferAttribute(idx,1));return g};
  FP151.geo={fist:mk(D.fist,.23,3.4),boot:mk(D.boot,.24,4)}}
  /* a corrupt file must not throw out of the frame loop: keep the plain fallback and let the next lab start fetch it again */
  catch(e){FP151.geo=null;FP151.fail=1;reportErr('fp151',e)}}}).catch(e=>{FP151.fail=1;reportErr('fp151',e)});return FP151}
/* fp151.json part: vertex count, bounds and base64 buffers (checked before any decoding) */
function fp151PartOk(d){const b64=v=>typeof v==='string'&&v.length>0&&v.length<4e6&&/^[A-Za-z0-9+/]+=*$/.test(v),v3=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);
 return !!d&&typeof d==='object'&&Number.isInteger(d.n)&&d.n>=3&&d.n<=65535&&v3(d.lo)&&v3(d.hi)&&b64(d.p)&&b64(d.c)&&b64(d.nn)&&b64(d.i)}
function labFpMat(){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,metalness:0,envMapIntensity:.85,fog:false});m.extensions={derivatives:true};m.userData.keep=true;
 m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aM;varying float vM;varying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=aM;vO=position*1000.;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
varying float vM;varying vec3 vO;
float h151(vec3 p){p=fract(p*.3183+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n151(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h151(i),h151(i+vec3(1,0,0)),f.x),mix(h151(i+vec3(0,1,0)),h151(i+vec3(1,1,0)),f.x),f.y),mix(mix(h151(i+vec3(0,0,1)),h151(i+vec3(1,0,1)),f.x),mix(h151(i+vec3(0,1,1)),h151(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ht151(vec3 p){if(vM<.5){float a=n151(p*.95),b=n151(p*.42+7.);return .34*(1.-abs(a*2.-1.))+.30*b;}
 if(vM<1.5)return .10*n151(p*vec3(2.2,2.2,.5))+.05*n151(p*3.);
 if(vM<2.5){return .20*sin(p.x*2.3+p.y*1.1)*sin(p.z*2.3)+.30*n151(p*.5);}
 if(vM<3.5)return .13*n151(p*1.5)+.10*(1.-abs(n151(p*vec3(.9,.9,.45))*2.-1.));
 return .3*n151(p*.8);}`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness;{float g=n151(vO*.23);roughnessFactor=vM<.5?.44+.26*g:vM<1.5?.34+.2*g:vM<2.5?.9:vM<3.5?.46+.16*g:.82;}')
  .replace('#include <normal_fragment_maps>',`{vec3 dx=dFdx(vO),dy=dFdy(vO);float h0=ht151(vO),px=max(length(dx),length(dy)),fd=clamp(1.5-px*.9,0.,1.);vec2 dH=vec2(ht151(vO+dx)-h0,ht151(vO+dy)-h0)*fd;
 vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float k=length(sx)/max(length(dx),1e-5);vec3 ra=cross(sy,normal),rb=cross(normal,sx);float det=dot(sx,ra);vec3 gr=sign(det)*(dH.x*ra+dH.y*rb)*k;normal=normalize(abs(det)*normal-gr);}`)
  .replace('#include <color_fragment>','#include <color_fragment>\n{float g=n151(vO*.55);if(vM<.5)diffuseColor.rgb*=vec3(.66,.63,.60)*(.8+.6*g*n151(vO*.13));else if(vM<1.5)diffuseColor.rgb*=.62;else if(vM<2.5&&vM>1.5)diffuseColor.rgb*=.8+.4*g;else if(vM>2.5&&vM<3.5)diffuseColor.rgb*=vec3(.74,.65,.60)*(.92+.16*g);}')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vM>2.5&&vM<3.5){float f=pow(1.-saturate(dot(normalize(vNormal),normalize(vViewPosition))),2.5);totalEmissiveRadiance+=diffuseColor.rgb*vec3(.30,.10,.06)*f;}')};
 m.customProgramCacheKey=()=>'fp151';return m}
/* camera space, 1 unit of the model = 1 metre. Guard pose: fists up, elbows out of frame. Punch: straight line to the crosshair. Kick: the boot sole meets the target. */
function labFpHands(g,dt){const T=THREE,L=labFpLoad();if(!L.geo)return;let H=V3.fists151;if(!H||H.parent!==V3.cam){H=V3.fists151=new T.Group();const m=labFpMat();
  H.userData={R:new T.Mesh(L.geo.fist,m),L:new T.Mesh(L.geo.fist,m),B:new T.Mesh(L.geo.boot,m)};for(const k of['R','L','B']){const o=H.userData[k];o.rotation.order='YXZ';o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false;o.renderOrder=10;H.add(o)}V3.cam.add(H)}/* no light of its own: one more light would rebuild every shader when the first weapon is taken */
 H.visible=true;const U=H.userData,r=labReach(g),F=g.P.fist,mo=clamp(hyp(g.P.vx,g.P.vy)/220,0,1),pt=clamp(W/H_151(),.45,1.8),wide=clamp((pt-.5)/1.1,0,1),calm=reduceMotion||S.set.shake===false;
 const t=g.t,bx=calm?0:Math.sin(t*8.5)*mo*.35,by=calm?0:Math.abs(Math.cos(t*8.5))*mo*.45+Math.sin(t*1.8)*.12,wx=(WS.x||0)*.012,wy=(WS.y||0)*.012,kick=F&&F.kick,K=kick?r:0,u=46;
 for(const[o,sd]of[[U.R,1],[U.L,-1]]){const own=F&&!kick&&(F.side===0?1:-1)===sd,q=own?r:0,off=F&&!kick&&!own?r:0;o.scale.set(sd*u,u,u);
  o.position.set(sd*lerp(lerp(3.6,7.6,wide),2.1,q)+wx+bx*(1-q)+sd*off*.7,-4.9+q*1.5-off*.7+wy-by*(1-q)-K*2.2,-14.5-q*6.2+off*1.6+K*2);
  o.rotation.set(.52-.06*q+K*.1,sd*(.30+.16*q),sd*(-.22-.42*q))}
 U.B.visible=!!(kick&&K>.01);if(U.B.visible){U.B.scale.setScalar(u*1.08);U.B.position.set(lerp(1.6,.9,K),lerp(-30,-3.2,K),lerp(-8,-29,K));U.B.rotation.set(lerp(-.7,.46,K),lerp(.3,.10,K),lerp(.25,.06,K))}}
const H_151=()=>H;

/* ---------- 3D set: tank, specimen tubes, consoles, doors, shutter, dropped weapons ---------- */
function labCrackTex(n){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d'),r=mulberry(151);x.clearRect(0,0,1024,512);x.lineCap='round';
 for(let k=0;k<n;k++){const cx0=(512+(k%2?1:-1)*(30+k*38)+1024)%1024,cy0=230+(r()-.5)*110,arms=9+k;for(let a=0;a<arms;a++){let an=a/arms*TAU+r()*.4,px=cx0,py=cy0,l=60+r()*110+k*18;x.strokeStyle='rgba(240,252,255,.75)';for(let s=0;s<4;s++){x.lineWidth=2.4-s*.5;x.beginPath();x.moveTo(px,py);an+=(r()-.5)*.38;px+=Math.cos(an)*l/4;py+=Math.sin(an)*l/4;x.lineTo(px,py);x.stroke()}}
  x.strokeStyle='rgba(240,252,255,.55)';x.lineWidth=1.2;for(const rr of[13,27,46]){x.beginPath();for(let a=0;a<=12;a++){const an=a/12*TAU,q=rr*(.8+r()*.4);a?x.lineTo(cx0+Math.cos(an)*q,cy0+Math.sin(an)*q):x.moveTo(cx0+Math.cos(an)*q,cy0+Math.sin(an)*q)}x.stroke()}}
 return c}
/* clean painted metal instead of the stone texture of the shared batch: a small instanced batch with one material per shape */
function labBatch(){const it={},add=(k,a)=>(it[k]=it[k]||[]).push(a);return{box:(w,h,d,x,y,z,o)=>add('box',[w,h,d,x,y+h/2,z,o]),cyl:(r,h,x,y,z,o)=>add('cyl',[r,h,r,x,y+h/2,z,o]),cone:(r,h,x,y,z,o)=>add('cone',[r,h,r,x,y+h/2,z,o]),sph:(a,b,c,x,y,z,o)=>add('sphs',[a,b,c,x,y,z,o]),flat:(w,h,d,x,y,z,o)=>add('flat',[w,h,d,x,y,z,o]),
 build(p){for(const k in it){const im=new THREE.InstancedMesh(v3Geo(k==='flat'?'box':k),k==='flat'?new THREE.MeshBasicMaterial({color:0xffffff}):new THREE.MeshStandardMaterial({color:0xffffff,roughness:.5,metalness:.22,envMapIntensity:.7}),it[k].length),o=new THREE.Object3D();it[k].forEach(([w,h,d,x,y,z,q],i)=>{o.position.set(x,y,z);o.rotation.set(0,q&&q.ry||0,0);o.scale.set(w,h,d);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,v3c(q&&q.col||'#888'))});im.frustumCulled=false;im.castShadow=im.receiveShadow=k!=='flat';p.add(im)}}}}
/* wall panels and floor plates, one light seam between them; gaps where a corridor opens */
function labClad(g,B){const C=g.L.carve.rooms;for(const q of C){const big=q.y1-q.y0>200,stepX=big?100:95;
  for(const[z,s]of[[q.y0,1],[q.y1,-1]])for(let x=q.x0;x<q.x1-4;x+=stepX){const w=Math.min(stepX,q.x1-x)-2;B.box(w,67,3,x+w/2+1,3,z+s*1.5,{col:'#7d8e99'});B.box(w,q.c-74,3,x+w/2+1,72,z+s*1.5,{col:'#c3ced5'})}
  if(big)for(const[x,s]of[[q.x0,1],[q.x1,-1]]){const o=C.find(o=>o!==q&&!(o.y1-o.y0>200)&&o.x0<x+30&&o.x1>x-30)||(x>2400?{y0:640,y1:860,c:216}:null);
   for(let z=q.y0;z<q.y1-4;z+=q.y1-q.y0>600?110:112){const d=Math.min(112,q.y1-z)-2,a=z+1,b=z+1+d;const cut=o&&b>o.y0&&a<o.y1;const put=(a,b,y,h,col)=>{if(b-a>3&&h>3)B.box(3,h,b-a,x+s*1.5,y,(a+b)/2,{col})};
    if(!cut){put(a,b,3,67,'#7d8e99');put(a,b,72,q.c-74,'#c3ced5')}else{for(const[u,v]of[[a,Math.min(b,o.y0)],[Math.max(a,o.y1),b]]){put(u,v,3,67,'#7d8e99');put(u,v,72,q.c-74,'#c3ced5')}put(Math.max(a,o.y0),Math.min(b,o.y1),o.c+2,q.c-o.c-4,'#c3ced5')}}}
  for(let x=q.x0;x<q.x1-4;x+=100)for(let z=q.y0;z<q.y1-4;z+=big?110:120){const w=Math.min(100,q.x1-x)-1.5,d=Math.min(big?110:120,q.y1-z)-1.5;B.box(w,.6,d,x+w/2,3,z+d/2,{col:((x/100|0)+(z/110|0))%2?'#59666f':'#626f78'});B.flat(w,2,d,x+w/2,q.c-3,z+d/2,{col:'#59656d'})}}}
function labBuild3D(g,sc){const B=labBatch(),T=THREE,L3=V3.lab151={g,shards:[],cr:-1,grp:new T.Group()},X=LAB151.X,Z=LAB151.Y,R=LAB151.R;sc.add(L3.grp);labClad(g,B);
 const own=(o)=>{const m=new T.MeshStandardMaterial(o);return m},glass=own({color:v3c('#8fe6ff'),roughness:.06,metalness:0,transparent:true,opacity:.075,side:T.DoubleSide,depthWrite:false,envMapIntensity:.45});
 const add=(geo,mat,x,y,z,p)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);(p||L3.grp).add(m);return m};
 const glow=(col,sz,x,y,z)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:v3c(col),transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.55}));sp.scale.set(sz,sz,1);sp.position.set(x,y,z);sc.add(sp);return sp};
 const strip=(col,w,h,d,x,y,z)=>{const m=add(v3Geo('box'),v3Mat(col,{basic:true}),x,y,z);m.scale.set(w,h,d);return m};
 // MerfShark's tank
 B.cyl(R+15,5,X,0,Z,{col:'#28323a'});B.cyl(R+17,20,X,196,Z,{col:'#2b353d'});B.cyl(R+6,10,X,216,Z,{col:'#3c4a54'});for(const s of[-26,0,26])B.cyl(6,66,X+s,224,Z,{col:s?'#54636e':'#8a4a2c'});
 const ringM=v3Mat('#5fe9ff',{basic:true});for(const y of[6,195]){const m=add(new T.TorusGeometry(R+3,1.8,8,48),ringM,X,y,Z);m.rotation.x=Math.PI/2}
 L3.glass=add(new T.CylinderGeometry(R,R,190,48,1,true),glass,X,101,Z);L3.glass.renderOrder=4;
 L3.ct=new T.CanvasTexture(labCrackTex(0));L3.crack=add(new T.CylinderGeometry(R-1,R-1,190,48,1,true),new T.MeshBasicMaterial({map:L3.ct,transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,opacity:.85}),X,101,Z);L3.crack.renderOrder=5;L3.crack.rotation.y=-Math.PI/2;
 {const jag=new T.BufferGeometry(),p=[],r=mulberry(8);for(let i=0;i<44;i++){const a=i/44*TAU,b=(i+1)/44*TAU,h=6+r()*26,m=(a+b)/2;p.push(Math.cos(a)*R,0,Math.sin(a)*R,Math.cos(b)*R,0,Math.sin(b)*R,Math.cos(m)*R,h,Math.sin(m)*R)}jag.setAttribute('position',new T.Float32BufferAttribute(p,3));jag.computeVertexNormals();const jm=glass.clone();jm.opacity=.3;L3.jag=add(jag,jm,X,5,Z);L3.jag.visible=false}
 {const pd=add(new T.CircleGeometry(1,40),own({color:v3c('#1f4a58'),roughness:.05,metalness:.1,transparent:true,opacity:.6,depthWrite:false}),X,3.4,Z);pd.rotation.x=-Math.PI/2;pd.scale.setScalar(.01);L3.puddle=pd}
 // other specimens: dark shapes hang in lit tubes
 const liquid=own({color:v3c('#2fbf9a'),roughness:.15,transparent:true,opacity:.3,depthWrite:false,emissive:v3c('#0f6a55'),emissiveIntensity:.55,side:T.DoubleSide});
 for(const[x,z]of[[205,505],[205,995],[620,505],[620,995]]){B.cyl(46,18,x,0,z,{col:'#28323a'});B.cyl(46,22,x,176,z,{col:'#28323a'});add(new T.CylinderGeometry(40,40,158,32,1,true),liquid,x,97,z).renderOrder=3;B.sph(11,17,10,x,116,z,{col:'#16302c'});B.sph(15,26,12,x,80,z,{col:'#16302c'});B.cone(7,34,x,38,z,{col:'#16302c'});B.cyl(5,92,x,198,z,{col:'#54636e'});glow('#43e0b4',170,x,95,z)}
 // guard station: consoles with live screens; dock: crates and drums
 const scr=v3Mat('#4fd0ff',{basic:true}),amb=v3Mat('#ffb347',{basic:true});
 for(const[x,z]of[[1300,600],[1300,900],[1570,545]]){B.box(74,44,60,x,0,z,{col:'#333e47'});B.box(80,4,66,x,44,z,{col:'#55636d'});for(const s of[-19,19]){B.box(6,16,3,x+s,48,z,{col:'#1c2329'});B.box(33,23,3,x+s,60,z,{col:'#12171b'});const m=add(v3Geo('box'),s>0?amb:scr,x+s,71.5,z-2);m.scale.set(29,19,1)}}
 for(const[x,z,k]of[[2090,560,0],[2090,940,1],[2280,650,2],[2280,860,3]]){const s=k<2?72:62;B.box(s,58,s,x,0,z,{col:k%2?'#6d5636':'#5c6b4a'});B.box(s+3,5,s+3,x,26,z,{col:'#2f3a30'});if(k<2){B.box(50,42,50,x+4,58,z-3,{col:'#7a6240',ry:.3})}else B.cyl(16,42,x-6,58,z+4,{col:'#9a3f2a'})}
 // walls: panel seams, pipes, ceiling lights, floor stripe to the exit
 for(const q of g.L.carve.rooms){const cx0=(q.x0+q.x1)/2,cz=(q.y0+q.y1)/2,w=q.x1-q.x0,h=q.y1-q.y0,big=h>200,n=big?3:1;
  for(let i=0;i<n;i++)strip('#d9f4ff',w*.62,3,7,cx0,q.c-5,big?q.y0+h*(i+.5)/n:cz);
  if(big)for(const z of[q.y0+3,q.y1-3]){for(let x=q.x0+50;x<q.x1-20;x+=100)B.box(4,q.c,5,x,0,z,{col:'#2c353c'});B.box(w,7,6,cx0,96,z,{col:'#8b6a22'});B.box(w,10,6,cx0,0,z,{col:'#23292e'})}
  B.box(w,.8,5,cx0,3.4,750,{col:'#e0b02e'})}
 for(const[x,c]of[[820,'#ff4a3a'],[1160,'#5cf2a0'],[1660,'#ff4a3a'],[1940,'#5cf2a0']]){const d=x===820||x===1660?-1:1;for(const s of[-66,66])B.box(9,180,9,x+d*4,0,750+s,{col:'#b08a24'});strip(c,3,5,40,x+d*9,188,750)}
 // sliding doors and the roll-up shutter
 L3.doors=LAB151.doors.map(([s,x])=>{const o=new T.Group();v3P(o,'box','#65737e',9,176,122,0,88,0,{metal:.55});v3P(o,'box','#e0b02e',10,16,122,0,60,0,{});v3P(o,'box','#2a3238',10,3,122,0,120,0,{});o.position.set(x,0,750);L3.grp.add(o);return[s,o]});
 {const o=L3.shut=new T.Group();for(let i=0;i<15;i++)v3P(o,'box',i%2?'#7d8a93':'#69767f',6,13.6,220,0,7+i*13.7,0,{metal:.6});v3P(o,'box','#e0b02e',7,10,220,-.6,36,0,{});o.position.set(LAB151.shutX+6,0,750);L3.grp.add(o);
  for(const s of[-118,118])B.box(16,222,14,LAB151.shutX+4,0,750+s,{col:'#c09a2a'});B.box(20,26,252,LAB151.shutX+3,208,750,{col:'#3a444c'});L3.slit=strip('#fff6d8',2,4,216,LAB151.shutX+1,2,750);L3.day=glow('#fff0c0',360,LAB151.shutX-14,90,750);L3.day.material.opacity=.2}
 for(const[c,i,d,x,y,z]of[['#d4f2ff',2.1,800,X-60,235,Z],['#eef6ff',1.9,760,1410,205,750],['#ffeccb',2,820,2200,235,750]]){const l=new T.PointLight(v3c(c),i,d,1.4);l.position.set(x,y,z);sc.add(l)}
 B.build(L3.grp);
 // glass pieces, hidden until the tank breaks
 {const n=MOB?40:90,ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute([-6,-5,0,7,-3,0,1,8,0],3));ge.computeVertexNormals();const sm=glass.clone();sm.opacity=.42;const im=L3.im=new T.InstancedMesh(ge,sm,n);im.frustumCulled=false;im.count=0;L3.grp.add(im);const r=mulberry(31);
  for(let i=0;i<n;i++){const a=r()*TAU;L3.shards.push({x:X+Math.cos(a)*R,y:14+r()*176,z:Z+Math.sin(a)*R,vx:Math.cos(a)*(50+r()*210),vy:40+r()*130,vz:Math.sin(a)*(50+r()*210),rx:r()*6,ry:r()*6,s:.6+r()*1.3,w:(r()-.5)*14})}L3.o=new T.Object3D()}
}
function lab3D(g,get,t,DT){const L3=V3.lab151,L=g.lab;if(!L3||L3.g!==g)return;const n=LAB151.glass-L.glass;
 if(L3.cr!==n&&!L.open){L3.cr=n;L3.ct.image=labCrackTex(n);L3.ct.needsUpdate=true}
 L3.glass.visible=L3.crack.visible=!L.open;L3.jag.visible=L.open;L3.puddle.scale.setScalar(L.open?8+150*(1-Math.exp(-(g.t-L.openT)*1.6)):.01);
 if(L.open&&!L3.rest){const im=L3.im,o=L3.o;im.count=L3.shards.length;let live=0;L3.shards.forEach((q,i)=>{if(q.y>4||q.vy>0){live++;q.vy-=760*DT;q.x+=q.vx*DT;q.y+=q.vy*DT;q.z+=q.vz*DT;q.rx+=q.w*DT;q.ry+=q.w*.7*DT;if(q.y<=4){q.y=3.8;q.vy=0;q.rx=Math.PI/2}}o.position.set(q.x,q.y,q.z);o.rotation.set(q.rx,q.ry,0);o.scale.setScalar(q.s);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.instanceMatrix.needsUpdate=true;L3.rest=!live}
 for(const[s,o]of L3.doors){const k=L.door[s]||0;o.position.z=750-124*k;o.visible=k<.97}
 const hit=g.t-(L.shutHit??-9),dm=1-L.shut/LAB151.shut;L3.shut.position.x=LAB151.shutX+6+(hit<.15&&!reduceMotion?Math.sin(hit*90)*2:0)+dm*5;L3.shut.rotation.z=-dm*.05;L3.day.material.opacity=.2+dm*.6;L3.slit.scale.y=4+dm*16;if(L.out>0)L3.shut.position.x+=L.out*70;
 for(const q of L.drops){const o=get(q,()=>fieldMesh152(FIELD152.find(f=>f.key===q.k)));o.position.set(q.x,26+(reduceMotion?0:Math.sin(t*3)*2),q.y);o.rotation.y=reduceMotion?0:t*.9}}

/* ---------- top view ---------- */
function labDraw2D(g,t){const L=g.lab,c=cx,X=LAB151.X,Y=LAB151.Y;c.save();c.fillStyle='#0d1216';c.fillRect(-600,-600,g.L.w+1200,g.L.h+1200);
 for(const q of g.L.carve.rooms){if(q.sealed&&!g.L.carve.open[q.sealed])continue;c.fillStyle='#39454e';c.fillRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0);c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=2;c.beginPath();for(let x=q.x0+50;x<q.x1;x+=50){c.moveTo(x,q.y0);c.lineTo(x,q.y1)}for(let y=q.y0+50;y<q.y1;y+=50){c.moveTo(q.x0,y);c.lineTo(q.x1,y)}c.stroke();c.fillStyle='rgba(224,176,46,.5)';c.fillRect(q.x0,747,q.x1-q.x0,6);c.strokeStyle='#8fa3b0';c.lineWidth=4;if(q.y1-q.y0>200)c.strokeRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0)}
 for(const[x,y,r]of g.L.carve.def.rocks){const tube=x<700;c.fillStyle=tube?'rgba(67,224,180,.45)':x<1700?'#55636d':'#7a6240';if(tube){c.beginPath();c.arc(x,y,r-4,0,TAU);c.fill();c.strokeStyle='#8fe6d0';c.lineWidth=4;c.stroke()}else c.fillRect(x-r*.85,y-r*.85,r*1.7,r*1.7)}
 for(const[s,x]of LAB151.doors){const k=L.door[s]||0;c.fillStyle=k>.5?'#5cf2a0':'#ff5a4a';c.fillRect(x-7,690,14,120*(1-k)+4)}
 const d=1-L.shut/LAB151.shut;c.fillStyle='#9aa7b0';c.fillRect(LAB151.shutX+d*8,640,14,220);c.fillStyle='rgba(255,240,190,'+(.25+d*.6)+')';c.fillRect(LAB151.shutX+14,640,8+d*30,220);
 if(L.open){c.fillStyle='rgba(70,160,190,.28)';c.beginPath();c.arc(X,Y,8+150*(1-Math.exp(-(g.t-L.openT)*1.6)),0,TAU);c.fill();c.strokeStyle='rgba(160,235,255,.5)';c.setLineDash([9,14])}else{c.fillStyle='rgba(120,220,255,.14)';c.beginPath();c.arc(X,Y,LAB151.R,0,TAU);c.fill();c.strokeStyle='#a8f0ff'}
 c.lineWidth=5;c.beginPath();c.arc(X,Y,LAB151.R,0,TAU);c.stroke();c.setLineDash([]);
 if(!L.open){c.strokeStyle='#fff';c.lineWidth=2;for(let i=0;i<(LAB151.glass-L.glass)*3;i++){const a=i*2.1;c.beginPath();c.moveTo(X+Math.cos(a)*LAB151.R,Y+Math.sin(a)*LAB151.R);c.lineTo(X+Math.cos(a+.18)*44,Y+Math.sin(a+.18)*44);c.stroke()}}
 for(const q of L.drops){const f=FIELD152.find(k=>k.key===q.k);c.save();c.translate(q.x,q.y+Math.sin(t*3)*3);c.fillStyle='rgba(10,16,20,.75)';c.beginPath();c.arc(0,0,24,0,TAU);c.fill();c.strokeStyle=f.color;c.lineWidth=3;c.stroke();c.scale(1.5,1.5);c.translate(-11,-11);c.fillStyle=f.color;c.fill(new Path2D(WPN[q.k].icon));c.restore()}
 const r=labReach(g),P=g.P;if(P.weapon==='fists'&&P.hp>0){const F=P.fist;if(F&&F.kick&&r>0){c.save();c.translate(P.x,P.y);c.rotate(F.a);c.fillStyle='#22282e';c.strokeStyle='#0b0f12';c.lineWidth=2;c.beginPath();c.ellipse(20+r*30,4,12,7,0,0,TAU);c.fill();c.stroke();c.fillStyle='#39424a';c.fillRect(6,-1,12+r*22,10);c.restore()}for(const sd of[1,-1]){const q=F&&!F.kick&&(F.side===0?1:-1)===sd?r:0,a=F&&q?F.a:P.ang,f=26+q*30,s=sd*(13-8*q);c.fillStyle='#2b3036';c.strokeStyle='#7b8790';c.lineWidth=2;c.beginPath();c.arc(P.x+Math.cos(a)*f-Math.sin(a)*s,P.y+Math.sin(a)*f+Math.cos(a)*s,7,0,TAU);c.fill();c.stroke()}}
 c.restore()}
if(window.__QA)window.__LAB={start:()=>launchMission151(M.findIndex(m=>m.id==='m1')),launch:i=>launchMission151(i),cfg:LAB151,select:k=>selectWeapon(k),kick:labKick,hurt:d=>hurtPlayer(d),
 /* the mission bot plays it with real punches: stand next to the target, look at it, hold fire */
 bot(g){const P=g.P,L=g.lab;I.fire=false;if(!L||L.out>0)return;let t=null;if(!L.open)t=[P.x+60,P.y];else if(L.drops.length){P.x=L.drops[0].x;P.y=L.drops[0].y;return}else{const e=g.en.find(e=>e.lab151&&!e.dead);if(e){t=[e.x,e.y];if(hyp(e.x-P.x,e.y-P.y)>60){P.x=e.x-45;P.y=e.y;if(!carveOK(g.L,P.x,P.y,P.r))P.x=e.x+45}}else if(g.stage===4){P.x=LAB151.shutX-50;P.y=750;t=[LAB151.shutX+50,750]}}
  if(t){P.ang=g.yaw=Math.atan2(t[1]-P.y,t[0]-P.x);g.aimC=null;I.padA=g.v3?null:P.ang;I.fire=true}},botEnd(){I.fire=false;I.padA=null}};
