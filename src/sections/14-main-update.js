/* ================= main update ================= */
function update(dt){const g=G;if(g.mini){updMini(dt);return}if(g.snipe){updSnipe(dt);return}g.t+=dt;if(g.comboT>0){g.comboT-=dt;if(g.comboT<=0)g.combo=0}if(g.arena&&g.failT<=0)updArena(dt);
 if(g.failT>0){g.failT-=dt;phys65Tick(g,dt);updParts(dt);updCam(dt);if(g.failT<=0){/* v74 checkpoint */if(!omrRevive(g))endMission(false)}return}
 if(g.winT>0){g.winT-=dt;phys65Tick(g,dt);updParts(dt);updCam(dt);updRadio(dt);
  const b=g.boss;if(b&&b.dying>0){b.dying-=dt;if(Math.random()<.35){const x=b.x+rnd(-b.r,b.r),y=b.y+rnd(-b.r,b.r);burst(g,x,y,12,'#ffd84a',260,.5,4);fxBoom(g,x,y,rnd(50,90),'#ffd27a');ring(g,x,y,rnd(30,70),'#ff8a1f',.3);A.sfx('kill');shake(6)}}
  updPlayerLite(dt);if(g.winT<=0)endMission(true);return}
 updPlayer(dt);lootTick152(g);
 const enemyDt531=dt*tfEnemyScale531(g,dt);ai63Begin(g,enemyDt531);
 guard('nav72',()=>navTick72(g));for(const e of g.en.slice())if(!e.dead){try{updEnemy(e,enemyDt531)}catch(err){e.errN=(e.errN||0)+1;reportErr('enemy:'+e.type,err);if(e.errN>30&&!e.boss)e.dead=true}}
 guard('sanity',()=>enemySanity(g,dt));
 for(const e of g.en){if(!e.stat&&!e.dead&&Math.random()<dt*2.5)bubbles(g,e.x-Math.cos(e.ang)*e.r,e.y-Math.sin(e.ang)*e.r,1,3)}
 if(g.P.hp>0&&g.P.swim>.4&&Math.random()<dt*7)bubbles(g,g.P.x-Math.cos(g.P.ang)*34,g.P.y-Math.sin(g.P.ang)*34-8,1,3);
 g.en=g.en.filter(e=>!e.dead);
 guard('bullets',()=>updBullets(dt));guard('physics65',()=>phys65Tick(g,dt));
 for(const c of g.cages){c.ph+=dt;if(c.rescued){c.rt+=dt;cageEscape(g,c,dt)}}
  g.cages=g.cages.filter(c=>!(c.rescued&&c.rt>4.6));
 // stage logic
 for(const o of g.objs){if(o.t==='survive'&&o.have<o.n){g.survT-=dt;o.have=Math.min(o.n,o.n-Math.max(0,g.survT));if(g.survT<=0)o.have=o.n}}
 const surviving=g.objs.some(o=>o.t==='survive'&&o.have<o.n);
 if(surviving){g.waveT-=dt;if(g.waveT<=0){g.waveT=2.3;const alive=g.en.filter(e=>!e.stat).length;if(alive<14){const types=['drone','drone','trooper','eel'];spawnAround(types[rint(0,3)],2,560)}}}
 const killObj=g.objs.find(o=>o.t==='kill'&&o.have<o.n);
 if(killObj){g.reinf-=dt;if(g.reinf<=0){g.reinf=2.5;const alive=g.en.filter(e=>KILLABLE[e.type]&&!e.stat&&!e.friend&&!e.ally).length;if(alive<Math.min(4,killObj.n-killObj.have))spawnAround(Math.random()<.75?'drone':'trooper',1,600)}}
 guard('stage',checkStage);guard('living60',()=>livingTick60(g,dt));guard('time61',()=>tf61Tick(g,dt));guard('story66',()=>story66Tick(g,dt));guard('herd60',()=>lw60HerdTick(g,dt));if(g.m.city98)guard('street103',()=>streetTick103(g,dt));guard('walkers90',()=>walk90(g,dt));if(typeof tick155==='function')guard('city155',()=>tick155(g,dt));if(typeof street1900==='function')guard('street1900',()=>street1900(g,dt));if(typeof tools2000==='function')guard('tools2000',()=>tools2000(g,dt));if(typeof field2100==='function')guard('field2100',()=>field2100(g,dt));if(typeof arsenal2200==='function')guard('arsenal2200',()=>arsenal2200(g,dt));if(typeof campFrame2300==='function')guard('camp2300',()=>campFrame2300(g));if(typeof front2400==='function')guard('front2400',()=>front2400(g,dt));if(typeof alliance2500==='function')guard('alliance2500',()=>alliance2500(g,dt));if(typeof frontier2600==='function')guard('frontier2600',()=>frontier2600(g,dt));guard('rivals2700',()=>rivals2700(g,dt));guard('road2800',()=>road2800(g,dt));if(typeof figLight240==='function')figLight240(g);if(g.L.urb)guard('district121',()=>district121(g,dt));if(g.rooms190)caseTick190(g,dt);
 guard('parts',()=>updParts(dt));guard('amb',()=>updAmbient(g,dt));guard('cam',()=>updCam(dt));guard('radio',()=>updRadio(dt));
 if(g.bannerT>0)g.bannerT-=dt;if(g.hintT>0)g.hintT-=dt;
 g.pingT-=dt;if(g.pingT<=0){g.pingT=g.boss&&!g.boss.dead?1.6:5.5;A.ping(g.boss&&!g.boss.dead)}
}
function updPlayerLite(dt){const P=G.P;P.vx*=1-dt*3;P.vy*=1-dt*3;P.x+=P.vx*dt;P.y+=P.vy*dt;P.swim=lerp(P.swim,0,dt*2);P.inv=0;
 for(let i=G.pk.length-1;i>=0;i--){const p=G.pk[i];const dx=P.x-p.x,dy=P.y-p.y,d=hyp(dx,dy)||1;p.x+=dx/d*600*dt;p.y+=dy/d*600*dt;if(d<24){if(p.type==='scrap')G.scrap+=Math.round(p.val*(ally('volt')?1.2:1));G.pk.splice(i,1);A.sfx('pick')}}}
/* 5.9: clip each flight segment once, use the original traveled distance for height,
   and finish all allowed pierces in the same frame. Map boundaries and walls win ties. */
function updBullets(dt){const g=G,P=g.P;if(!Number.isFinite(dt)||dt<=0)return;
 for(let i=g.bl.length-1;i>=0;i--){const b=g.bl[i];
  if(!b||!Number.isFinite(b.life)||b.life<=0||!Number.isFinite(b.x)||!Number.isFinite(b.y)||!Number.isFinite(b.vx)||!Number.isFinite(b.vy)||!Number.isFinite(b.dmg)||!Number.isFinite(b.r)||b.r<0){g.bl.splice(i,1);continue}
  const step=Math.min(dt,b.life),ox=b.x,oy=b.y,sx=b.vx*step,sy=b.vy*step,dist=hyp(sx,sy),start=Number.isFinite(b.td)?b.td:0;
  if(!Number.isFinite(dist)){g.bl.splice(i,1);continue}b.life=Math.max(0,b.life-dt);
  const h3=!!(b.f&&g.v3&&Number.isFinite(b.hv1)&&Number.isFinite(b.hd)&&b.hd>0&&!b.gren),bh=f=>h3?combatHeight59(b,start,dist,f):b.slope100?b.h+b.slope100*dist*f:b.h;
  const exit=combatExit59(g.L,ox,oy,sx,sy),limit=Math.min(1,exit);
  let wall=Infinity,wallObj=null,stop=limit,dead=exit<=1,impact=false;
  // Existing 9-unit sampling, now clipped to the valid segment.
  const n=Math.max(1,Math.min(512,Math.ceil(Math.max(dist,g.L.urb?.gallery100?Math.abs(bh(1)-bh(0))||0:0)*limit/9)));
  for(let j=1;j<=n;j++){const f=limit*j/n;const obstacle=shotBlock(g,ox+sx*f,oy+sy*f,b.r*.5,bh(f),!!g.m?.city98);if(obstacle){wall=f;wallObj=obstacle;break}}
  const blocker=Math.min(exit,wall);
  if(wall<=limit){stop=wall;dead=true;impact=true;/* 156: a car moves, so it takes the hit itself and no mark stays in the air */if(wallObj?.dent&&typeof shot156==='function'){impact=false;b.car156=wallObj;b.ch156=bh(wall)??40}}
  if(b.nest&&oy+sy>g.L.h+10&&wall===Infinity){
   hurtPlayer(b.dmg,b.source);dead=true;stop=limit;
  }else if(b.f){
   // Each projectile has at most the original, finite pierce budget (rifle frenzy: five).
   b.pierce=Number.isFinite(b.pierce)?Math.max(0,Math.min(8,Math.floor(b.pierce))):0;let budget=1+b.pierce;
   if(b.pierce>0&&!b.hitSet)b.hitSet=new Set();
   while(budget-->0){
    let he=null,hc=null,ht=Infinity;
    for(const e of g.en){if(!combatTarget59(e)||(b.hitSet&&b.hitSet.has(e)))continue;
     const t=segT(ox,oy,sx,sy,e.x,e.y,e.r+b.r);
     if(t<0||t>=ht||t>=blocker||t>limit)continue;
     if(h3){const R=eVert(e),hz=bh(t);if(R&&(hz>R[1]||hz<R[0]))continue}
     ht=t;he=e;
    }
    for(const c of g.cages){if(c.open)continue;const t=segT(ox,oy,sx,sy,c.x,c.y,34);if(g.v3&&g.L.urb?.gallery100&&t>=0&&bh(t)>76)continue;if(t>=0&&t<ht&&t<blocker&&t<=limit){ht=t;hc=c;he=null}}
    if(!he&&!hc)break;
    const x=ox+sx*ht,y=oy+sy*ht;
    if(he){const e=he;let hd=false,damaged=false;
     const vilH=!!(e.boss&&V3.dyn&&V3.dyn.get(e)&&V3.dyn.get(e).userData.vil);
     try{hd=!!(g.v3&&(!e.boss||vilH)&&!b.gren&&hsIsHead(e,h3?bh(ht):b.hv1))}catch(_){}
     const prev=curRifle;try{curRifle=!!b.rifle;damaged=hitEnemy(e,b.dmg*(hd?(e.boss?1.5:2):1),b.weapon)===true;if(hd&&e.dead)g.hs204=(g.hs204||0)+1}finally{curRifle=prev}
     if(g.v3&&typeof react240==='function'){
      if(damaged)react240(g,e,b.vx,b.vy,b.dmg,hd,b.gren?null:(h3?bh(ht):b.hv1));
      else if(!b.gren)record240(g,2,x,bh(ht)??40,y,b.vx,b.vy,1)
     }
     if(!damaged)A.sfx('blocked69',x,y);
     if(b.weapon&&typeof handling68Impact==='function')handling68Impact(g,damaged?(e.dead?'defeated':'hit'):'blocked');
     if(damaged&&b.stun&&!e.dead&&!e.boss&&!e.stat)e.stun=Math.max(e.stun||0,b.stun);
     if(hd&&damaged){g.parts.push({x:e.x,y:e.y-e.r-26,vx:0,vy:-40,life:.8,max:.8,k:'txt',txt:'HEADSHOT',col:'#ff5a4a',fs:13});if(e.dead&&!e.boss)kcStart(e)}
     burst(g,x,y,3,'#ffb25c',100,.25,2);g.parts.push({x,y,vx:0,vy:0,life:.08,max:.08,size:22,col:'#ffcf8a',k:'flash'});
     if(b.pierce>0&&b.hitSet){b.pierce--;b.hitSet.add(e);continue}
    }else{hc.hp-=b.dmg;burst(g,x,y,3,'#b9c8db',100,.25,2);if(hc.hp<=0){hc.open=true;A.sfx('cage');burst(g,hc.x,hc.y,18,'#b9c8db',220,.6,3);bubbles(g,hc.x,hc.y,10,26)}}
    dead=true;impact=false;stop=ht;break;
   }
  }else if(P.hp>0){
   const t=segT(ox,oy,sx,sy,P.x,P.y,P.r*.7+b.r),top=(P.z||0)+(pStance(P)?52:84);
   if(t>=0&&t<blocker&&t<=limit&&!(g.v3&&((bh(t)??40)>top||(P.z||0)>(bh(t)??40)+6))){
    hurtPlayer(b.dmg,b.source||{x:ox,y:oy});dead=true;impact=false;stop=t;
   }
  }
  b.x=ox+sx*stop;b.y=oy+sy*stop;b.td=start+dist*stop;
  if(impact&&g.v3&&!b.gren&&typeof record240==='function'){
   record240(g,material240(wallObj),b.x,bh(stop)??40,b.y,b.vx,b.vy,1)
  }
  if(impact&&g.m?.city98&&!b.gren)strike104(g,wallObj,b.x,bh(stop)??40,b.y,b.f);
  if(impact&&wallObj?.panel107&&!b.gren&&b.f)cut107(g,wallObj,b.y,bh(stop)??40);
  if(impact&&g.v3&&!b.gren&&(wallObj?.infill108||wallObj?.car108))fracture108(g,wallObj,b.dmg*(b.f?1:.5));
  if(impact&&wallObj?.glass100)shatter100(g,wallObj);
  if(b.car156){if(!b.gren&&stop===wall)shot156(g,b.car156,b,b.ch156);b.car156=null}
  if(b.slope100)b.h=bh(stop);
  if(impact){if(!b.gren)A.sfx('wall69',b.x,b.y);if(wallObj&&wallObj.physics65&&!b.gren)phys65Hit(g,wallObj,b.dmg*(b.f?1:.55),ox,oy);burst(g,b.x,b.y,3,b.f?'#ffb25c':'#ff7b98',90,.25,2);}
  if(b.life<=0&&!dead){dead=true;if(b.gnd&&!b.gren)burst(g,b.x,b.y,4,'#c9b48a',80,.3,2)}
  if(dead){b.resolved240=true;if(b.gren&&b.f)pBlast(g,b.x,b.y,b.gren,b.dmg,b.weapon);
   if(b.split&&b.life<=0){for(let k=0;k<b.split;k++){const a=k*TAU/b.split;g.bl.push({x:b.x,y:b.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,dmg:b.dmg*.6,f:false,life:2.5,r:5,col:'#ffb25c',source:{x:b.x,y:b.y}})}ring(g,b.x,b.y,40,'#ffb25c',.3)}
   g.bl.splice(i,1)
  }
 }}
function updParts(dt){const g=G||scene;for(let i=g.parts.length-1;i>=0;i--){const p=g.parts[i];p.life-=dt;if(p.life<=0){g.parts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='spark'){p.vx*=1-dt*3;p.vy*=1-dt*3}if(p.k==='bub'){p.vx+=Math.sin(p.life*8)*10*dt}else if(p.k==='coin'){p.vx*=1-dt*2;p.vy+=90*dt}else if(p.k==='debris'){p.vx*=1-dt*2;p.vy=p.vy*(1-dt*2)+50*dt;p.rot+=p.vr*dt}else if(p.k==='smoke'){p.vx*=1-dt;p.vy*=1-dt}else if(p.k==='txt'){p.vy*=1-dt*2}}
 if(g.parts.length>600)g.parts.splice(0,g.parts.length-600)}
function updCam(dt){const g=G;const P=g.P;const tx=P.x+P.vx*.18,ty=P.y+P.vy*.18;g.cam.x=lerp(g.cam.x,tx,Math.min(1,dt*5));g.cam.y=lerp(g.cam.y,ty,Math.min(1,dt*5));clampCam(g);g.shake=Math.max(0,g.shake-dt*30)}
function clampCam(g){const vw=W/VS/2,vh=H/VS/2,L=g.L,m=g.demo?0:60;g.cam.x=L.w<vw*2?L.w/2:clamp(g.cam.x,vw-m,L.w-vw+m);g.cam.y=L.h<vh*2?L.h/2:clamp(g.cam.y,vh-m,L.h-vh+m)}
function updRadio(dt){const g=G;if(g.radioCur){g.radioT-=dt;if(g.radioT<=0)g.radioCur=null}
 if(!g.radioCur&&g.radioQ.length){g.radioCur=g.radioQ.shift();A.radioCue(g.radioCur[0]);g.radioT=clamp(1.4+g.radioCur[1].length*.04,2.4,5)}}

