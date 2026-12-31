/* ================= v73 shootdodge dive: slow-motion sideways leap, auto-targets up to 4 enemies ================= */
const DV={on:false,t:0};
function diveOK(g){return !!(g&&g.m&&g.m.urban&&g.v3&&!g.snipe&&!g.mini&&!g.car170)}
function doDive(){const g=G;if(!diveOK(g)||mode!=='play')return;const P=g.P;if(P.hp<=0||DV.on||(P.diveCd||0)>0||P.climb)return;
 const aim=P.ang||g.yaw||0;let side=1;{const vx=P.vx||0,vy=P.vy||0,sp=hyp(vx,vy);if(sp>40){const rx=-Math.sin(aim),ry=Math.cos(aim);side=(vx*rx+vy*ry)<0?-1:1}else if(I.keys&&(I.keys.KeyA||I.keys.ArrowLeft))side=-1}
 const da=aim+side*Math.PI/2;Object.assign(DV,{on:true,g,t:0,gt:0,side,da,aim,kills:0,shots:0,next:.06,land:0,cam0:null,lock:null});P.diveCd=6;P.dive=1;P.vz=250;P.vx=Math.cos(da)*470;P.vy=Math.sin(da)*470;P.crouchOn=false;
 try{A.sfx('dash')}catch(_){}vib(20);document.body.classList.add('dive')}
function dvScale(){if(!DV.on)return 1;if(DV.g!==G){dvEnd();return 1}const t=DV.t;if(DV.land>0)return lerp(.3,1,clamp(DV.land/.35,0,1));return t<.1?lerp(1,.3,t/.1):.3}
function dvLOS(L,x0,y0,x1,y1){const n=Math.ceil(hyp(x1-x0,y1-y0)/24);for(let i=1;i<n;i++){const t=i/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;for(const q of L.decks)if(q.wall&&deckBlock(q,x,y,2,30))return false}return true}
/* game-time tick (inside update): keep the leap's momentum, fire at the next target, count the kills, land */
function diveTick(g,P,dt){if(!DV.on)return;DV.gt+=dt;
 if(!DV.land){P.vx=Math.cos(DV.da)*470;P.vy=Math.sin(DV.da)*470;
  DV.next-=dt;if(DV.next<=0&&DV.shots<6){const tg=g.en.filter(e=>!e.dead&&!e.friend&&!e.ally&&!e.stat&&!e.boss&&hyp(e.x-P.x,e.y-P.y)<980&&dvLOS(g.L,P.x,P.y,e.x,e.y)).sort((a,b)=>hyp(a.x-P.x,a.y-P.y)-hyp(b.x-P.x,b.y-P.y));
   const e=tg.find(q=>!q._dvHit)||tg[0];if(e){e._dvHit=1;const a=Math.atan2(e.y-P.y,e.x-P.x);P.ang=a;DV.lock=e;const dmg=Math.max(e.hp||0,1)*1.6+40;pShot(P.x+Math.cos(a)*10,P.y+Math.sin(a)*10,a,dmg,0,'#ffd27a',2600,.7);const b=g.bl[g.bl.length-1];b.dive=1;b.hv1=(e.z||0)+38;b.hd=hyp(e.x-P.x,e.y-P.y);
    try{A.sfx((WPN[P.weapon]||WPN.darts).sfx||'shot')}catch(_){}if(g.v3){V3.recoil=1;WS.kx=rnd(-1,1)}DV.shots++;DV.next=.1}else DV.next=.05}
  if(DV.gt>.12&&(P.z||0)<=pGround(g,P)+.5&&!(P.vz>0)){DV.land=1e-4;P.vx*=.35;P.vy*=.35;shake(2.5);burst(g,P.x,P.y,8,'#c9b48a',120,.4,2)}}
 else{P.vx*=Math.exp(-dt*9);P.vy*=Math.exp(-dt*9)}}
/* real-time tick (render loop): slow-mo clock, cinematic camera, hero lies along the leap */
function dvFrame(dtR){if(!DV.on)return;const g=G;if(!g||mode!=='play'||!g.v3){dvEnd();return}DV.t+=Math.min(dtR,.05);if(DV.land>0){DV.land+=Math.min(dtR,.05);if(DV.land>.62){dvEnd();return}}
 const T=THREE,P=g.P,cam=V3.cam,H3=V3.hero;if(!cam||!H3)return;
 const air=DV.land>0?Math.max(0,1-DV.land/.3):clamp(DV.t/.14,0,1),ae=air*air*(3-2*air);
 H3.visible=P.hp>0;if(V3.vm)V3.vm.visible=false;if(PVM&&PVM.g)PVM.g.visible=false;H3.rotation.order='YXZ';
 const rel=((DV.da-(P.ang||0))%TAU+TAU)%TAU;const sideNow=rel<Math.PI?1:-1;H3.rotation.x=sideNow*1.25*ae;H3.position.y+=24*ae;
 // camera: low, close, slightly behind and across the leap; slow drift while airborne; punch-in on each kill
 const hx=P.x,hz=P.y,hy=(P.z||0)+30,ax=Math.cos(DV.aim),az=Math.sin(DV.aim),sx=Math.cos(DV.da),sz=Math.sin(DV.da);if(!DV.cam0){DV.cam0=cam.position.clone();DV.q0=cam.quaternion.clone();DV.fov0=cam.fov}
 const k=clamp(DV.t/1.8,0,1),orb=DV.side*lerp(-.5,.22,k),R=136-8*Math.min(DV.kills,3),ca=DV.aim+Math.PI+orb;
 const want=new T.Vector3(hx+Math.cos(ca)*R,hy+24-8*k,hz+Math.sin(ca)*R);
 const look=new T.Vector3(hx+ax*170,hy+2,hz+az*170);if(DV.lock&&!DV.lock.dead){look.lerp(new T.Vector3(DV.lock.x,34,DV.lock.y),.3)}
 const be0=DV.land>0?1-clamp((DV.land-.22)/.38,0,1):clamp(DV.t/.12,0,1),be=be0*be0*(3-2*be0);
 const p0=cam.position.clone(),q0=cam.quaternion.clone();cam.position.copy(want);cam.lookAt(look);const q1=cam.quaternion.clone();
 cam.position.lerpVectors(p0,want,be);cam.quaternion.copy(q0).slerp(q1,be);cam.fov=lerp(DV.fov0||cam.fov,(DV.fov0||70)*(.8-.05*Math.min(DV.kills,3)),be);cam.updateProjectionMatrix()}
function dvEnd(){DV.on=false;const g=G;if(g&&g.P){g.P.dive=0}if(V3.hero){V3.hero.rotation.x=0}if(DV.fov0&&V3.cam){V3.cam.fov=DV.fov0;V3.cam.updateProjectionMatrix()}DV.fov0=0;document.body.classList.remove('dive')}
/* kill banners: DOUBLE / TRIPLE / MULTI KILL artwork (Higgsfield) slammed onto the screen */
let kbT=null;function killBanner(n){const el=$('#kbanner');if(!el)return;const k=n>=4?'multi':n===3?'triple':'double';el.innerHTML=`<img src="assets/kill_${k}.webp" alt="${k.toUpperCase()} KILL"><b>${n>=4?'×'+n:''}</b>`;el.className='';void el.offsetWidth;el.className='on k'+k;el.hidden=false;clearTimeout(kbT);kbT=setTimeout(()=>{el.className='out';kbT=setTimeout(()=>{el.hidden=true},380)},DV.on?2100:1600);try{A.sfx(n>=3?'win':'intel')}catch(_){}vib(n>=3?[30,40,60]:30);if(DV.on)DV.kills=Math.max(DV.kills,n)}

