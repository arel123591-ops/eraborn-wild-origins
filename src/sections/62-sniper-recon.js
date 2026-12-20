/* ===== 7.0 Sniper Ops: enemy sniper team + CAMO SCAN (thermal) =====
   Every Sniper Ops city now hides an Iron Fang counter-sniper team on the rooftops. They wear ghillie camouflage and
   carry no rank tags, so they are hard to see in the daylight scope. Each one waits, then aims at the shark's perch:
   a scope glint flashes on his rooftop for a few seconds (the warning) and then he fires. Find him and drop him first.
   CAMO SCAN (key C, or the SCAN button on touch) switches the scope to thermal: the city turns cold blue and every
   enemy shows as a heat signature, even behind walls. Camouflage cannot hide body heat, so snipers seen in thermal
   (or given away by their glint or muzzle flash) get a permanent ENEMY SNIPER tag. The scan has a battery: about
   6 s of use, then it recharges. */
const SNP_N={s1:1,s2:1,s3:2,s4:2,s5:2,s6:3,s7:3,s8:4},SNP_CASH=12000,SNP_DMG=24;
for(const m of SM){const n=SNP_N[m.id]||0;m.snp=n;if(!n)continue;const ko=m.obj.find(o=>o.t==='kill');if(ko)ko.n+=n;
 m.obj.push({t:'snpr',n,label:n>1?'Find and eliminate the '+n+' enemy snipers':'Find and eliminate the enemy sniper'})}
/* rooftop posts on the side of the block that faces the perch */
function snpSetup(g,m){const n=m.snp||0;g.snpT={on:false,e:1,lock:false,css:false};g.snpIntro=false;if(!n)return;const dm=DIFF[S.set.diff].hp,U=g.L.urb;
 const bl=U.bld.filter(b=>b.x1-b.x0>140&&b.fl>=1).sort(()=>Math.random()-.5),used=[];
 for(const b of bl){if(used.length>=n)break;const x=rnd(b.x0+50,b.x1-50),y=b.y1-24;if(used.some(p=>hyp(p.x-x,p.y-y)<520))continue;used.push({x,y,b})}
 used.forEach((p,i)=>{const e=mkEnemy('trooper',p.x,p.y,{snp:true,zH:p.b.fl*U_FL,st:'hide',cd:rnd(7,10)+i*4,aimT:0,glint:0,flashT:0,spotted:false});
  e.hp=e.max=8*dm;e.ang=Math.atan2(g.L.h+400-p.y,g.L.w/2-p.x);g.en.push(e)})}
function snpLeft(g){return g.en.filter(e=>e.snp&&!e.dead).length}
/* behaviour: wait, glint (warning), fire at the perch */
function snpTick(e,dt){const g=G;e.t+=dt;e.flash=Math.max(0,e.flash-dt);e.flashT=Math.max(0,e.flashT-dt);if(g.introT>0)return;
 const P=g.P;e.ang=Math.atan2(P.y-e.y,P.x-e.x);
 if(e.st==='hide'){e.glint=0;e.cd-=dt*(e.alert?1.4:1);if(e.cd<=0){e.st='aim';e.aimT=clamp(3.1/Math.sqrt(DIFF[S.set.diff].dmg||1),2.2,3.6);
   if(!g.snpWarned){g.snpWarned=true;queueRadio([['MIRA','Glint on a rooftop! Enemy sniper aiming at you. Find him before he fires.']])}
   g.banner='SNIPER GLINT · FIND HIM';g.bannerT=1.4;A.sfx('alarm')}}
 else if(e.st==='aim'){e.aimT-=dt;e.glint=1;if(e.aimT<=0){e.st='hide';e.cd=rnd(7,11);e.glint=0;e.flashT=.18;e.spotted=true;A.sfx('snipe');shake(6);
   const d=SNP_DMG*(DIFF[S.set.diff].dmg||1);if(P.hp-d<=0&&!(P.shield>0))g.failReason='An enemy sniper found you first.';hurtPlayer(SNP_DMG,{x:e.x,y:e.y});txt(g,e.x,e.y-40,'SNIPER SHOT','#ff5a7a')}}}
function snpKill(g,e){g.cashE+=SNP_CASH;objEvent('snpr');txt(g,e.x,e.y-e.r-30,'+'+money(SNP_CASH)+' · ENEMY SNIPER','#ffb25c');A.sfx('medal');
 const left=snpLeft(g);g.banner=left?'ENEMY SNIPER DOWN · '+left+' LEFT':'SNIPER TEAM ELIMINATED';g.bannerT=1.6}
/* ---- CAMO SCAN (thermal) ---- */
function thermToggle(){const g=G;if(!g||!g.snipe||!g.snpT||g.m.setup!=='city'||mode!=='play')return;const T=g.snpT;
 if(T.on){T.on=false;A.sfx('ui');return}if(T.lock){A.sfx('ui');g.banner='SCAN RECHARGING';g.bannerT=.8;return}T.on=true;A.sfx('sonar')}
function thermTick(g,dt){const T=g.snpT;if(!T)return;
 if(!g.snpIntro&&!(g.introT>0)&&g.m.snp){g.snpIntro=true;queueRadio([['ARI','Iron Fang brought a sniper team today. Ghillie suits, no tags.'],['MIRA','Camouflage cannot hide body heat. Press C for CAMO SCAN.']])}
 if(T.on){T.e=Math.max(0,T.e-dt/6);if(T.e<=0){T.on=false;T.lock=true}}else{T.e=Math.min(1,T.e+dt/12);if(T.e>=.3)T.lock=false}}
function thermCss(g){const el=document.getElementById('v3');if(!el||!g.snpT)return;const on=!!g.snpT.on&&!(g.introT>0);
 if(on&&!g.snpT.css){el.style.transition='filter .18s';el.style.filter='grayscale(1) brightness(.5) contrast(1.35) sepia(.5) hue-rotate(178deg) saturate(1.8)';g.snpT.css=true}
 else if(!on&&g.snpT.css){el.style.filter='';g.snpT.css=false}}
function thermClear(){const el=document.getElementById('v3');if(el&&/hue-rotate\(178deg\)/.test(el.style.filter))el.style.filter=''}
/* 2D overlay inside the 3D scope: heat signatures, sniper tags, glints, battery */
function snThermal(g){if(g.m.setup!=='city'||!V3.cam||!g.snpT)return;thermCss(g);const cam=V3.cam,R=Math.min(W,H)*.46,cx0=W/2,cy0=H/2,T=g.snpT,on=T.on&&!(g.introT>0);
 const v=snThermal.v||(snThermal.v=new THREE.Vector3()),v2=snThermal.v2||(snThermal.v2=new THREE.Vector3());
 cx.save();cx.beginPath();cx.arc(cx0,cy0,R,0,TAU);cx.clip();cx.textAlign='center';cx.lineJoin='round';
 if(on){cx.fillStyle='rgba(30,80,140,.10)';cx.fillRect(0,0,W,H)}
 for(const e of g.en){if(e.dead)continue;const z0=e.zH||0;v.set(e.x,z0+80,e.y).project(cam);if(v.z>1)continue;v2.set(e.x,z0,e.y).project(cam);
  const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H,fy=(1-v2.y)/2*H,hh=Math.max(10,fy-sy);if(hyp(sx-cx0,(sy+fy)/2-cy0)>R+hh)continue;
  const blocked=snBlocked(g,e.x,e.y,z0+44);
  if(on){const my=(sy+fy)/2,rw=hh*.34,gr=cx.createRadialGradient(sx,my,0,sx,my,hh*.62);
   gr.addColorStop(0,blocked?'rgba(255,230,180,.45)':'rgba(255,255,235,.95)');gr.addColorStop(.35,blocked?'rgba(255,150,40,.35)':'rgba(255,170,40,.85)');gr.addColorStop(.7,blocked?'rgba(220,40,40,.18)':'rgba(230,50,40,.45)');gr.addColorStop(1,'rgba(120,0,60,0)');
   cx.fillStyle=gr;cx.beginPath();cx.ellipse(sx,my,rw,hh*.58,0,0,TAU);cx.fill();
   if(blocked){cx.setLineDash([4,4]);cx.strokeStyle='rgba(255,170,60,.7)';cx.lineWidth=1.2;cx.beginPath();cx.ellipse(sx,my,rw+4,hh*.6+4,0,0,TAU);cx.stroke();cx.setLineDash([])}
   if(e.snp&&!blocked)e.spotted=true}
  if(e.snp&&(e.spotted||e.glint)&&!blocked){const col=e.glint?'#ff3d6e':'#ffb25c',bw=Math.max(10,hh*.42);cx.strokeStyle=col;cx.lineWidth=1.6;cx.beginPath();
   for(const[ax]of[[-1],[1]]){const x=sx+ax*bw;cx.moveTo(x,sy+bw*.45);cx.lineTo(x,sy);cx.lineTo(x-ax*bw*.45,sy);cx.moveTo(x,fy-bw*.45);cx.lineTo(x,fy);cx.lineTo(x-ax*bw*.45,fy)}cx.stroke();
   const lab=e.glint?'ENEMY SNIPER · AIMING':'ENEMY SNIPER';cx.font='700 12px "Oxanium",monospace';cx.lineWidth=3;cx.strokeStyle='rgba(2,6,10,.85)';cx.strokeText(lab,sx,sy-8);cx.fillStyle=col;cx.fillText(lab,sx,sy-8);
   cx.font='600 10px "Oxanium",monospace';const sub=money(SNP_CASH);cx.strokeText(sub,sx,sy-21);cx.fillStyle='rgba(230,245,255,.85)';cx.fillText(sub,sx,sy-21)}}
 cx.restore();
 /* off-scope warning arrows for snipers that are aiming */
 for(const e of g.en){if(e.dead||!e.snp||!e.glint)continue;v.set(e.x,(e.zH||0)+60,e.y).project(cam);let dx=v.x*W/2,dy=-v.y*H/2;if(v.z>1){dx=-dx;dy=-dy}const d=hyp(dx,dy);if(d<R*.95)continue;
  const a=Math.atan2(dy,dx),px=cx0+Math.cos(a)*(R+22),py=cy0+Math.sin(a)*(R+22),pul=.6+.4*Math.sin(g.t*14);cx.save();cx.translate(px,py);cx.rotate(a);cx.fillStyle=`rgba(255,61,110,${pul})`;cx.beginPath();cx.moveTo(14,0);cx.lineTo(-8,-10);cx.lineTo(-8,10);cx.fill();cx.restore()}
 /* battery */
 if(g.m.snp){const bx=cx0+R*.7,by=cy0+R*.74,w=96;cx.save();cx.font='700 11px "Oxanium",monospace';cx.textAlign='left';cx.fillStyle=on?'#7ff6ff':T.lock?'#ff8a5c':'rgba(230,245,255,.85)';
  cx.fillText((I.touch?'SCAN':'CAMO SCAN [C]')+(on?' · ON':T.lock?' · CHARGING':''),bx-w/2,by-8);cx.fillStyle='rgba(2,6,10,.7)';cx.fillRect(bx-w/2,by,w,6);cx.fillStyle=on?'#7ff6ff':T.lock?'#ff8a5c':'#5cf2a0';cx.fillRect(bx-w/2,by,w*T.e,6);
  const left=snpLeft(g);cx.fillStyle='rgba(230,245,255,.85)';cx.fillText('ENEMY SNIPERS · '+left,bx-w/2,by+20);cx.restore()}}
/* 3D dress: ghillie drape, long rifle, scope glint and muzzle flash */
function snpFrame(o,e,t){const u=o.userData;if(!u.snpDec){const T=THREE,grp=new T.Group(),cols=['#4b5232','#5d5a3a','#3e4a2a','#6b6040','#55603a'],r=e.r/17;
  for(let i=0;i<22;i++){const a=i/22*TAU*2.3,y=(18+(i%6)*8)*r,m=new T.Mesh(new T.ConeGeometry(4.2*r,(24+(i%4)*5)*r,5),new T.MeshStandardMaterial({color:cols[i%cols.length],roughness:1}));
   m.position.set(Math.cos(a)*9*r,y,Math.sin(a)*9*r);m.rotation.set(Math.PI+Math.sin(a)*.35,0,Math.cos(a)*.35);m.castShadow=true;grp.add(m)}
  const hood=new T.Mesh(new T.SphereGeometry(9*r,8,6,0,TAU,0,Math.PI*.6),new T.MeshStandardMaterial({color:'#4f5634',roughness:1}));hood.position.y=66*r;grp.add(hood);
  const rifle=new T.Mesh(new T.CylinderGeometry(1.1*r,1.3*r,64*r,6),new T.MeshStandardMaterial({color:'#2a2d26',roughness:.6,metalness:.4}));rifle.rotation.z=Math.PI/2;rifle.position.set(30*r,52*r,4*r);grp.add(rifle);
  const gl=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:0xffffff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));gl.position.set(14*r,58*r,4*r);gl.visible=false;grp.add(gl);
  o.add(grp);u.snpDec={grp,gl}}
 const D=u.snpDec,gl=D.gl;o.position.y+=e.zH||0;
 if(e.flashT>0){gl.visible=true;gl.material.color.setRGB(1,.75,.4);gl.scale.setScalar(150)}
 else if(e.glint){gl.visible=true;const p=.55+.45*Math.abs(Math.sin(t*9+e.seed));gl.material.color.setRGB(1,1,1);gl.scale.setScalar(40+60*p)}
 else gl.visible=false}
