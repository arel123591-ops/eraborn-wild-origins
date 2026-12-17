/* ================= main update ================= */
function update(dt){const g=G;if(g.mini){updMini(dt);return}if(g.snipe){updSnipe(dt);return}g.t+=dt;if(g.comboT>0){g.comboT-=dt;if(g.comboT<=0)g.combo=0}if(g.arena&&g.failT<=0)updArena(dt);
 if(g.failT>0){g.failT-=dt;updParts(dt);updCam(dt);if(g.failT<=0){/* v74 checkpoint */if(!omrRevive(g))endMission(false)}return}
 if(g.winT>0){g.winT-=dt;updParts(dt);updCam(dt);updRadio(dt);
  const b=g.boss;if(b&&b.dying>0){b.dying-=dt;if(Math.random()<.35){const x=b.x+rnd(-b.r,b.r),y=b.y+rnd(-b.r,b.r);burst(g,x,y,12,'#ffd84a',260,.5,4);fxBoom(g,x,y,rnd(50,90),'#ffd27a');ring(g,x,y,rnd(30,70),'#ff8a1f',.3);A.sfx('kill');shake(6)}}
  updPlayerLite(dt);if(g.winT<=0)endMission(true);return}
 updPlayer(dt);
 const enemyDt531=dt*tfEnemyScale531(g,dt);
 for(const e of g.en.slice())if(!e.dead){try{updEnemy(e,enemyDt531)}catch(err){e.errN=(e.errN||0)+1;reportErr('enemy:'+e.type,err);if(e.errN>30&&!e.boss)e.dead=true}}
 guard('sanity',()=>enemySanity(g,dt));
 for(const e of g.en){if(!e.stat&&!e.dead&&Math.random()<dt*2.5)bubbles(g,e.x-Math.cos(e.ang)*e.r,e.y-Math.sin(e.ang)*e.r,1,3)}
 if(g.P.hp>0&&g.P.swim>.4&&Math.random()<dt*7)bubbles(g,g.P.x-Math.cos(g.P.ang)*34,g.P.y-Math.sin(g.P.ang)*34-8,1,3);
 g.en=g.en.filter(e=>!e.dead);
 guard('bullets',()=>updBullets(dt));
 for(const c of g.cages){c.ph+=dt;if(c.rescued){c.rt+=dt;cageEscape(g,c,dt)}}
  g.cages=g.cages.filter(c=>!(c.rescued&&c.rt>4.6));
 // stage logic
 for(const o of g.objs){if(o.t==='survive'&&o.have<o.n){g.survT-=dt;o.have=Math.min(o.n,o.n-Math.max(0,g.survT));if(g.survT<=0)o.have=o.n}}
 const surviving=g.objs.some(o=>o.t==='survive'&&o.have<o.n);
 if(surviving){g.waveT-=dt;if(g.waveT<=0){g.waveT=2.3;const alive=g.en.filter(e=>!e.stat).length;if(alive<14){const types=['drone','drone','trooper','eel'];spawnAround(types[rint(0,3)],2,560)}}}
 const killObj=g.objs.find(o=>o.t==='kill'&&o.have<o.n);
 if(killObj){g.reinf-=dt;if(g.reinf<=0){g.reinf=2.5;const alive=g.en.filter(e=>KILLABLE[e.type]&&!e.stat).length;if(alive<Math.min(4,killObj.n-killObj.have))spawnAround(Math.random()<.75?'drone':'trooper',1,600)}}
 guard('stage',checkStage);
 guard('parts',()=>updParts(dt));guard('amb',()=>updAmbient(g,dt));guard('cam',()=>updCam(dt));guard('radio',()=>updRadio(dt));
 if(g.bannerT>0)g.bannerT-=dt;if(g.hintT>0)g.hintT-=dt;
 g.pingT-=dt;if(g.pingT<=0){g.pingT=g.boss&&!g.boss.dead?1.6:5.5;A.ping(g.boss&&!g.boss.dead)}
}
function updPlayerLite(dt){const P=G.P;P.vx*=1-dt*3;P.vy*=1-dt*3;P.x+=P.vx*dt;P.y+=P.vy*dt;P.swim=lerp(P.swim,0,dt*2);P.inv=0;
 for(let i=G.pk.length-1;i>=0;i--){const p=G.pk[i];const dx=P.x-p.x,dy=P.y-p.y,d=hyp(dx,dy)||1;p.x+=dx/d*600*dt;p.y+=dy/d*600*dt;if(d<24){if(p.type==='scrap')G.scrap+=Math.round(p.val*(ally('volt')?1.2:1));G.pk.splice(i,1);A.sfx('pick')}}}
function updBullets(dt){const g=G,P=g.P;
 for(let i=g.bl.length-1;i>=0;i--){const b=g.bl[i];const step=Math.min(dt,Math.max(0,b.life));b.life-=dt;const ox=b.x,oy=b.y,sx=b.vx*step,sy=b.vy*step;b.x+=sx;b.y+=sy;
  const st0=hyp(sx,sy),h3=!!(b.f&&g.v3&&b.hv1!==undefined&&b.hd&&!b.gren),bh=f=>h3?lerp(b.h??42,b.hv1,clamp(((b.td||0)+st0*f)/b.hd,0,1.4)):b.h;b.td=(b.td||0)+st0;
  let dead=false;const expired=b.life<=0;
  if(!dead&&b.nest&&b.y>g.L.h+10){hurtPlayer(b.dmg);dead=true}
  if(!dead&&(b.x<-20||b.y<-20||b.x>g.L.w+20||b.y>g.L.h+20))dead=true;
  /* v48: sweep the whole step so fast rounds never skip through a target or a wall */
  let tb=2;if(!dead){const n=Math.max(1,Math.ceil(hyp(sx,sy)/9));for(let j=1;j<=n;j++){const f=j/n;if(shotBlock(g,ox+sx*f,oy+sy*f,b.r*.5,bh(f))){tb=f;break}}}
  if(!dead){if(b.f){
    let he=null,ht=2;for(const e of g.en){if(e.dead||(b.hitSet&&b.hitSet.has(e)))continue;const t=segT(ox,oy,sx,sy,e.x,e.y,e.r+b.r);if(t>=0&&t<ht){if(h3){const R=eVert(e),hz=bh(t);if(R&&(hz>R[1]||hz<R[0]))continue}ht=t;he=e}}
    let hc=null;for(const c of g.cages){if(c.open)continue;const t=segT(ox,oy,sx,sy,c.x,c.y,34);if(t>=0&&t<ht&&t<tb){ht=t;hc=c;he=null}}
    if(he&&ht<=tb){const e=he;b.x=ox+sx*ht;b.y=oy+sy*ht;curRifle=!!b.rifle;if(b.stun&&!e.boss&&!e.stat)e.stun=Math.max(e.stun||0,b.stun);let hd=false;const vilH=!!(e.boss&&V3.dyn&&V3.dyn.get(e)&&V3.dyn.get(e).userData.vil);try{hd=!!(b.f&&g.v3&&(!e.boss||vilH)&&!b.gren&&hsIsHead(e,h3?bh(ht):b.hv1))}catch(_){}hitEnemy(e,b.dmg*(hd?(e.boss?1.5:2):1));curRifle=false;if(hd){g.parts.push({x:e.x,y:e.y-e.r-26,vx:0,vy:-40,life:.8,max:.8,k:'txt',txt:'HEADSHOT',col:'#ff5a4a',fs:13});if(e.dead&&!e.boss)kcStart(e)}burst(g,b.x,b.y,3,'#ffb25c',100,.25,2);g.parts.push({x:b.x,y:b.y,vx:0,vy:0,life:.08,max:.08,size:22,col:'#ffcf8a',k:'flash'});if(b.pierce>0){b.pierce--;b.hitSet.add(e)}else dead=true}
    else if(hc){const c=hc;b.x=ox+sx*ht;b.y=oy+sy*ht;c.hp-=b.dmg;dead=true;burst(g,b.x,b.y,3,'#b9c8db',100,.25,2);if(c.hp<=0){c.open=true;A.sfx('cage');burst(g,c.x,c.y,18,'#b9c8db',220,.6,3);bubbles(g,c.x,c.y,10,26)}}
   }else if(P.hp>0){const t=segT(ox,oy,sx,sy,P.x,P.y,P.r*.7+b.r);const top=(P.z||0)+(pStance(P)?52:84);if(t>=0&&t<=tb&&!(g.v3&&((b.h??40)>top||(P.z||0)>(b.h??40)+6))){b.x=ox+sx*t;b.y=oy+sy*t;hurtPlayer(b.dmg);dead=true}}}
  if(!dead&&tb<=1){dead=true;b.x=ox+sx*tb;b.y=oy+sy*tb;burst(g,b.x,b.y,3,b.f?'#ffb25c':'#ff7b98',90,.25,2)}
  if(!dead&&expired){dead=true;if(b.gnd&&!b.gren)burst(g,b.x,b.y,4,'#c9b48a',80,.3,2)}if(dead){if(b.gren&&b.f)pBlast(g,b.x,b.y,b.gren,b.dmg);if(b.split&&b.life<=0){for(let k=0;k<b.split;k++){const a=k*TAU/b.split;g.bl.push({x:b.x,y:b.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,dmg:b.dmg*.6,f:false,life:2.5,r:5,col:'#ffb25c'})}ring(g,b.x,b.y,40,'#ffb25c',.3)}g.bl.splice(i,1)}}}
function updParts(dt){const g=G||scene;for(let i=g.parts.length-1;i>=0;i--){const p=g.parts[i];p.life-=dt;if(p.life<=0){g.parts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='spark'){p.vx*=1-dt*3;p.vy*=1-dt*3}if(p.k==='bub'){p.vx+=Math.sin(p.life*8)*10*dt}else if(p.k==='coin'){p.vx*=1-dt*2;p.vy+=90*dt}else if(p.k==='debris'){p.vx*=1-dt*2;p.vy=p.vy*(1-dt*2)+50*dt;p.rot+=p.vr*dt}else if(p.k==='smoke'){p.vx*=1-dt;p.vy*=1-dt}else if(p.k==='txt'){p.vy*=1-dt*2}}
 if(g.parts.length>600)g.parts.splice(0,g.parts.length-600)}
function updCam(dt){const g=G;const P=g.P;const tx=P.x+P.vx*.18,ty=P.y+P.vy*.18;g.cam.x=lerp(g.cam.x,tx,Math.min(1,dt*5));g.cam.y=lerp(g.cam.y,ty,Math.min(1,dt*5));clampCam(g);g.shake=Math.max(0,g.shake-dt*30)}
function clampCam(g){const vw=W/VS/2,vh=H/VS/2,L=g.L,m=g.demo?0:60;g.cam.x=L.w<vw*2?L.w/2:clamp(g.cam.x,vw-m,L.w-vw+m);g.cam.y=L.h<vh*2?L.h/2:clamp(g.cam.y,vh-m,L.h-vh+m)}
function updRadio(dt){const g=G;if(g.radioCur){g.radioT-=dt;if(g.radioT<=0)g.radioCur=null}
 if(!g.radioCur&&g.radioQ.length){g.radioCur=g.radioQ.shift();A.radioCue(g.radioCur[0]);g.radioT=clamp(1.4+g.radioCur[1].length*.04,2.4,5)}}

