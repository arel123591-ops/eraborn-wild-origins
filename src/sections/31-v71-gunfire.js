/* ================= v71 gunfire =================
   Rounds are hot tracer streaks with a soft glow (no more foam darts or dots), grenades are real 40 mm shells trailing smoke,
   hit sparks fly as short glowing streaks with gravity, bullet impacts kick up sparks and a puff of dust, and the muzzle flash is a
   star-shaped burst with a flash of light (first and third person). All instanced: four draw calls whatever the rate of fire. */
const GF={sc:null};
function gfFlashTex(){if(GF.ft)return GF.ft;const N=128,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),h=N/2;x.translate(h,h);x.globalCompositeOperation='lighter';
 const r=mulberry(71);for(let i=0;i<7;i++){const a=i/7*TAU+r()*.4,L=h*(.55+r()*.42),w=h*(.09+r()*.06);const g=x.createLinearGradient(0,0,Math.cos(a)*L,Math.sin(a)*L);g.addColorStop(0,'rgba(255,240,190,.95)');g.addColorStop(.45,'rgba(255,170,60,.75)');g.addColorStop(1,'rgba(255,90,10,0)');
  x.fillStyle=g;x.beginPath();x.moveTo(Math.cos(a+1.57)*w,Math.sin(a+1.57)*w);x.lineTo(Math.cos(a)*L,Math.sin(a)*L);x.lineTo(Math.cos(a-1.57)*w,Math.sin(a-1.57)*w);x.fill()}
 const g=x.createRadialGradient(0,0,0,0,0,h*.5);g.addColorStop(0,'rgba(255,255,245,1)');g.addColorStop(.35,'rgba(255,220,140,.9)');g.addColorStop(1,'rgba(255,120,20,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,h*.5,0,TAU);x.fill();
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return GF.ft=t}
function gfInit(sc){const T=THREE;if(GF.sc===sc)return GF;GF.sc=sc;
 const ic=n=>new T.InstancedBufferAttribute(new Float32Array(n*3),3);
 const gg=new T.CylinderGeometry(1,.35,1,7,1,true);gg.rotateZ(-Math.PI/2);gg.translate(-.5,0,0);
 GF.gl=new T.InstancedMesh(gg,new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,side:T.DoubleSide}),320);GF.gl.instanceColor=ic(320);
 const sg=new T.BoxGeometry(1,.22,.22);sg.translate(-.5,0,0);GF.sp=new T.InstancedMesh(sg,new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),420);GF.sp.instanceColor=ic(420);
 const ng=new T.CylinderGeometry(2.1,2.1,6.6,12);ng.rotateZ(-Math.PI/2);GF.gr=new T.InstancedMesh(ng,new T.MeshStandardMaterial({color:v3c('#4b5434'),roughness:.55,metalness:.35}),24);GF.gr.castShadow=true;
 const bg=new T.CylinderGeometry(.42,.42,1.9,7);bg.rotateZ(Math.PI/2);GF.br=new T.InstancedMesh(bg,new T.MeshStandardMaterial({color:v3c('#c9a24a'),roughness:.28,metalness:.92,envMapIntensity:1.1}),48);GF.sh=[];GF.lr=0;GF.eu=new T.Euler();
 for(const m of[GF.gl,GF.sp,GF.gr,GF.br]){m.frustumCulled=false;m.count=0}GF.gl.renderOrder=4;GF.sp.renderOrder=5;
 GF.mf=new T.Sprite(new T.SpriteMaterial({map:gfFlashTex(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false}));GF.mf.visible=false;GF.mf.renderOrder=6;
 sc.add(GF.gl,GF.sp,GF.gr,GF.br,GF.mf);GF.list=[];GF.pp=[];GF.prev=new Map();GF.next77=new Map();GF.big77=[];GF.m=new T.Matrix4();GF.q=new T.Quaternion();GF.p=new T.Vector3();GF.s=new T.Vector3();GF.d=new T.Vector3();GF.x=new T.Vector3(1,0,0);GF.c=new T.Color();GF.ng=0;GF.nl=0;return GF}
/* one tracer: hot core in the projectile mesh (P.tr) plus an orange glow sheath here */
function gfNear(pos){const c=V3.cam;return c?clamp(pos.distanceTo(c.position)/150,.3,1):1}
/* 6.7.2: exact=true keeps the glow inside the tracer: the 8% overshoot ran past the tail, so with the tail at the barrel it poked out behind the gun (near the camera that read as a shot from the back of the weapon) */
function gfGlow(pos,q,len,rad,r,g,b,exact){if(GF.nl>=320)return;rad*=gfNear(pos);GF.s.set(exact?len:len*1.08,rad,rad);GF.m.compose(pos,q,GF.s);GF.gl.setMatrixAt(GF.nl,GF.m);GF.c.setRGB(r,g,b);GF.gl.setColorAt(GF.nl,GF.c);GF.nl++}
function gfGrenade(b,pos,spd){if(GF.ng>=24)return;const T=THREE;GF.d.set(b.vx,0,b.vy).normalize();GF.q.setFromUnitVectors(GF.x,GF.d);GF.s.set(1,1,1);GF.m.compose(pos,GF.q,GF.s);GF.gr.setMatrixAt(GF.ng++,GF.m);
 const now=performance.now();if(!b._smk||now-b._smk>45){b._smk=now;try{bfxEmit('smoke',pos.x-GF.d.x*5,pos.y,pos.z-GF.d.z*5,{vx:0,vy:rnd(3,8),vz:0,life:rnd(.7,1.1),s:rnd(4,6),s1:rnd(16,24),a:.5})}catch(e){}}}
/* impact: sparks fly off with gravity, plus a puff of dust */
function gfImpact(x,y,z,n,warm){for(let i=0;i<n;i++){const a=rnd(0,TAU),u=rnd(.25,1),sp=rnd(90,260);GF.list.push({x,y,z,vx:Math.cos(a)*sp*u,vy:rnd(40,200),vz:Math.sin(a)*sp*u,l:rnd(.18,.42),m:.42,w:warm})}
 if(GF.list.length>360)GF.list.splice(0,GF.list.length-360);try{bfxEmit('smoke',x,Math.max(2,y-2),z,{vx:rnd(-6,6),vy:rnd(6,14),vz:rnd(-6,6),life:rnd(.6,1),s:rnd(5,8),s1:rnd(18,28),a:.38})}catch(e){}}
/* 2D hit sparks become streaks along their velocity */
function gfPart(p,a,c){GF.pp.push(p.x,26+(1-a)*14,p.y,p.vx||0,p.vy||0,a,c.r,c.g,c.b)}
function gfFrame(g,dt){const T=THREE;if(!GF.sc)return;let n=0;const M=GF.m,q=GF.q,pos=GF.p,sc=GF.s,d=GF.d,C=GF.c;
 const put=(x,y,z,dx,dy,dz,len,r,gg,b)=>{if(n>=420)return;d.set(dx,dy,dz);const L=d.length();if(L<1e-4)return;d.multiplyScalar(1/L);q.setFromUnitVectors(GF.x,d);pos.set(x,y,z);sc.set(len,1,1);M.compose(pos,q,sc);GF.sp.setMatrixAt(n,M);C.setRGB(r,gg,b);GF.sp.setColorAt(n,C);n++};
 const pp=GF.pp;for(let i=0;i<pp.length;i+=9){const vx=pp[i+3],vz=pp[i+4],a=pp[i+5],sp=Math.hypot(vx,vz);put(pp[i],pp[i+1],pp[i+2],vx,-sp*.25,vz,clamp(sp*.045,2.5,13)*(.4+.6*a),pp[i+6]*a*1.6,pp[i+7]*a*1.6,pp[i+8]*a*1.6)}pp.length=0;
 const L=GF.list;for(let i=L.length-1;i>=0;i--){const s=L[i];s.l-=dt;if(s.l<=0||s.y<0){L[i]=L[L.length-1];L.pop();continue}s.vy-=520*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;
 if(s.y<0){
  if(s.skip147||!s.w||s.vy>-36||reduceMotion||!VIS64.strength.value){L[i]=L[L.length-1];L.pop();continue}
  s.skip147=true;s.y=0;s.vy*=-.26;s.vx*=.58;s.vz*=.58;s.l=Math.min(s.l,.095)
 }
 const k=s.l/s.m;s.vx+=SHOW77.wind.value*dt*42;const glow74=k*k;put(s.x,s.y,s.z,s.vx,s.vy,s.vz,clamp(Math.hypot(s.vx,s.vy,s.vz)*.03,2,9),(s.w?1.6:1.2)*k,(s.w?.54+.72*glow74:1.15)*k,(s.w?.14+.77*glow74:1.3)*k)}
 GF.sp.count=n;GF.sp.instanceMatrix.needsUpdate=true;if(GF.sp.instanceColor)GF.sp.instanceColor.needsUpdate=true;
 GF.gl.count=GF.nl;GF.gl.instanceMatrix.needsUpdate=true;if(GF.gl.instanceColor)GF.gl.instanceColor.needsUpdate=true;GF.gr.count=GF.ng;GF.gr.instanceMatrix.needsUpdate=true;GF.nl=0;GF.ng=0;
 // third-person muzzle flash + light on the hero's weapon
 const H3=V3.hero,S0=H3&&H3.userData.sold,rec=V3.recoil||0,tp=viewMode()!=='fp';const shot74=g.P.handling68,age74=shot74?g.t-shot74.shot:1;
 const profile74=handling68Profile(g.P.weapon);
 const flash74=profile74.fx&&(shot74?shot74.shot>=0&&age74>=0&&age74<profile74.flash&&shot74.key===g.P.weapon&&shot74.era===(g.tf?.era??null):rec>.8);
 const on=tp&&H3&&H3.visible&&S0&&S0.muz&&flash74&&g.P.weapon!=='sniper'&&!reduceMotion;GF.mf.visible=!!on;
 if(on){const big=g.P.weapon==='shotgun'||g.P.weapon==='launcher';GF.mf.position.copy(S0.muz).addScaledVector(S0.muzD,2);const fs=(big?17:11)*(shot74?1-.58*unit77(age74/profile74.flash):1);
  const burst147=shot74?VIS64.strength.value*(1.-unit77(age74/profile74.flash)):0;
  GF.mf.scale.set(fs*(1+.31*burst147)*((typeof flashK==='function'?flashK():1)<1?.6:1),fs*(1-.15*burst147)*((typeof flashK==='function'?flashK():1)<1?.6:1),1);GF.mf.material.rotation=(shot74?.seq||0)*2.4;
  if(V3.mlight){V3.mlight.intensity=(shot74?(big?3.1:2.2)*(1-unit77(age74/profile74.flash)):2.2)*(typeof flashK==='function'?flashK():1);V3.mlight.position.copy(S0.muz)}}else if(tp&&V3.mlight)V3.mlight.intensity=Math.max(0,V3.mlight.intensity-dt*40);
 /* v72: brass casings kick out of the ejection port, tumble and bounce */
 const wp=g.P&&g.P.weapon;
 const eject74=shot74?profile74.fx&&shot74.shot>=0&&age74>=0&&age74<.16&&shot74.key===wp&&(GF.last74!==shot74||GF.seq74!==shot74.seq):rec>GF.lr+.25;
 GF.last74=shot74;GF.seq74=shot74?.seq;
 if(tp&&H3&&H3.visible&&S0&&S0.muz&&eject74&&wp!=='launcher'&&wp!=='sniper'&&GF.sh.length<48){const d0=S0.muzD,ex=-d0.z,ez=d0.x,sp=rnd(55,85);GF.sh.push({x:S0.muz.x-d0.x*7,y:S0.muz.y+1,z:S0.muz.z-d0.z*7,vx:ex*sp-d0.x*rnd(5,20),vy:rnd(60,95),vz:ez*sp-d0.z*rnd(5,20),rx:rnd(0,6),ry:rnd(0,6),wx:rnd(-24,24),wy:rnd(-18,18),l:2.4,b:0,gy:(g.P.z||0)+.5,big:wp==='shotgun'})}GF.lr=rec;
 let nb=0;const SH=GF.sh;for(let i=SH.length-1;i>=0;i--){const c=SH[i];c.l-=dt;if(c.l<=0){SH.splice(i,1);continue}c.vy-=520*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.rx+=c.wx*dt;c.ry+=c.wy*dt;const gy=c.gy;if(c.y<gy){c.y=gy;if(c.vy<-25&&c.b<3){c.b++;c.vy*=-.34;c.vx*=.55;c.vz*=.55;c.wx*=.5;c.wy*=.5}else{c.vy=0;c.vx*=Math.exp(-dt*9);c.vz*=Math.exp(-dt*9);c.wx*=Math.exp(-dt*8);c.wy*=Math.exp(-dt*8);c.rx=lerp(c.rx,Math.round(c.rx/Math.PI)*Math.PI,1-Math.exp(-dt*10))}}
  if(nb<48){pos.set(c.x,c.y,c.z);GF.q.setFromEuler(GF.eu.set(c.rx,c.ry,0));const k2=Math.min(1,c.l/.4);sc.set(c.big?1.5:1,c.big?1.9:1,c.big?1.9:1).multiplyScalar(k2);M.compose(pos,GF.q,sc);GF.br.setMatrixAt(nb++,M)}}
 GF.br.count=nb;GF.br.instanceMatrix.needsUpdate=true}
