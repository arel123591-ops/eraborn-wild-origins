/* 153.0: planted steps and physical falls (MOTION_153.md).
   Visual only: collision bodies, hit tests, aim, AI and mission timing are never read back from here.
   Both parts extend the existing rigs: v3AnimHuman2 / soldPose still make every pose, this section corrects the
   scanned character's legs afterwards, and replaces the one scripted knock-out fall. */
const M153={t:null,hits:new WeakMap(),falls:0};
function tmp153(){if(M153.t)return M153.t;const T=THREE,v=()=>new T.Vector3(),q=()=>new T.Quaternion();
 return M153.t={a:v(),b:v(),c:v(),d:v(),e:v(),f:v(),g:v(),h:v(),k:v(),p:v(),x:v(),y:v(),z:v(),q0:q(),q1:q(),q2:q(),q3:q(),m:new T.Matrix4(),up:new T.Vector3(0,1,0),dn:new T.Vector3(0,-1,0),lz:new T.Vector3(0,0,1)}}
function sm153(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
/* One step of one foot. f = phase of the stride (0 = the foot lands). While it carries weight the foot moves back
   under the body exactly as fast as the body moves forward, so it stands still on the ground; then it swings.
   out = [along the travel direction, height, pitch (toe down +)], in units of the character's own size. */
function step153(f,stride,leg,run,out){
 const sweep=Math.min(1.06*leg,.56*stride),end=sweep/stride,A=.44*sweep,heel=(.11+.09*run)*leg;
 if(f<end){const k=f/end,r=sm153((k-.55)/.45);out[0]=A-stride*f;out[1]=heel*r;out[2]=.62*r-.26*(1-sm153(k/.2))}
 else{const g=(f-end)/(1-end),g2=g*g,g3=g2*g,t0=-stride*(1-end)*.3,t1=-stride*(1-end)*.42;
  out[0]=(2*g3-3*g2+1)*(A-sweep)+(g3-2*g2+g)*t0+(3*g2-2*g3)*A+(g3-g2)*t1;
  out[1]=heel*(1-g)*(1-g)+leg*(.1+.33*run)*Math.sin(Math.PI*Math.pow(g,.8))*(1-.25*g);
  out[2]=.62*(1-sm153(g/.6))-.26*sm153((g-.45)/.5)}
 out[3]=end;return out}
const STEP153=[0,0,0,0];
function plantOK153(h,S0,g){
 if(!g||!g.v3||reduceMotion||S.set.batt||PERF70.pressure||S0.fall153||g.demo||g.winT>0&&h===V3.hero||g.failT>0)return false;
 const B=S0.B;if(!B.lft||!B.rft||!B.lsn||!B.rsn||!S0.br.lft||!S0.br.rft||!(S0.ank153>-9))return false;
 if(h===V3.hero){const P=g.P;if(!P||g.snipe||P.hp<=0||P.climb||P.hook||P.dash>0||P.motion67?.air||DV.on||g.fv&&!g.fv.done)return false}
 return true}
function plant153(h,S0){
 const g=G,u=h.userData,bl=u.bl,hero=h===V3.hero;let st=S0.pl153;
 if(!plantOK153(h,S0,g)||!bl){if(st)st.on=0;return}
 const root=hero?h:h.parent,m=root&&root.userData.mo;if(!m)return;
 if(!_hik.a)return void hikInit153();
 const T=THREE,t=tmp153(),s=u.s||1,B=S0.B;
 if(!st){const leg=(ua,fa,ha,rest)=>({ua,fa,ha,rest,x:0,z:0,yaw:0,step:-1,sx:0,sz:0,syaw:0,tx:0,ty:0,tz:0,pit:0,L:1,hor:0,rear:0});
  st=S0.pl153={on:0,t:0,w:0,drop:0,legs:[leg(B.lth,B.lsn,B.lft,S0.br.lft),leg(B.rth,B.rsn,B.rft,S0.br.rft)]}}
 const e=h.matrixWorld.elements,re=root.matrixWorld.elements,gy=re[13],fl=Math.hypot(e[0],e[2])||1,fx=e[0]/fl,fz=e[2]/fl,yaw=Math.atan2(fz,fx);
 let dt=g.t-st.t;const fresh=!st.on||!(dt>=0&&dt<.25)||m.discontinuity67||Math.hypot(re[12]-(st.px??re[12]),re[14]-(st.pz??re[14]))>60;
 if(fresh)dt=0;dt=Math.min(dt,.1);st.t=g.t;st.px=re[12];st.pz=re[14];st.on=1;
 const spd=Math.max(0,Number.isFinite(m.spd)?m.spd:0),want=sm153((spd/s-9)/22);
 st.w=fresh?want:st.w+(want-st.w)*(1-Math.exp(-dt*(want>st.w?20:12)));const w=st.w;
 const k=(1-(bl.air67||0))*(1-(bl.dash67||0))*(1-(bl.climb67||0));if(k<.03){st.on=0;return}
 const dir=m.dir153||1,vl=Math.hypot(m.vx||0,m.vz||0);if(vl>4){st.ax=m.vx/vl*dir;st.az=m.vz/vl*dir}else if(st.ax===undefined){st.ax=fx;st.az=fz}
 const ax=st.ax,az=st.az,stride=Math.max(8,m.stride153||motion67Stride(spd,s,bl.bend||0)),run=clamp(bl.run||0,0,1);
 const hipYaw=yaw+(m.hip||0)*.8;let drop=0;
 for(const l of st.legs){
  const hp=t.a.setFromMatrixPosition(l.ua.matrixWorld),kn=t.b.setFromMatrixPosition(l.fa.matrixWorld),an=l.ha.getWorldPosition(t.c);
  l.L=hp.distanceTo(kn)+kn.distanceTo(an);l.hx=hp.x;l.hy=hp.y;l.hz=hp.z;l.ox=an.x;l.oy=an.y;l.oz=an.z;
  const left=l.ua===S0.dirs[0][0],off=(left?S0.legL:S0.legR)===u.legs[0]?0:.5,p=(m.ph||0)+off,f=p-Math.floor(p),q=step153(f,stride,l.L,run,STEP153);
  // sideways place of the foot comes from the animated leg, so stance width and pelvis turn stay as they were
  const px=an.x-hp.x,pz=an.z-hp.z,al=px*ax+pz*az,sx=(px-al*ax)*.85,sz=(pz-al*az)*.85;
  const mx=hp.x+sx+ax*q[0],mz=hp.z+sz+az*q[0],gd=typeof ground154==='function'&&gy<1&&gy>-1?ground154(mx,mz):0,my=gy+gd+S0.ank153+q[1];
  // standing: a foot stays where it is until the body has moved or turned away from it, then it takes one step
  const oth=st.legs[l===st.legs[0]?1:0];let dy=0;
  if(fresh||w>.55){l.step=-1}
  else{let dyaw=yaw-l.yaw;dyaw=Math.atan2(Math.sin(dyaw),Math.cos(dyaw));
   if(l.step<0&&oth.step<0&&w<.4&&(Math.hypot(an.x-l.x,an.z-l.z)>4.2*s||Math.abs(dyaw)>.42)){l.step=0;l.sx=l.x;l.sz=l.z;l.syaw=l.yaw}
   if(l.step>=0){l.step+=dt/.27;const c=sm153(l.step);l.x=l.sx+(an.x-l.sx)*c;l.z=l.sz+(an.z-l.sz)*c;let y2=yaw-l.syaw;y2=Math.atan2(Math.sin(y2),Math.cos(y2));l.yaw=l.syaw+y2*c;dy=Math.sin(Math.PI*Math.min(1,l.step))*2.7*s;if(l.step>=1)l.step=-1}}
  if(fresh){l.x=an.x;l.z=an.z;l.yaw=yaw}
  l.tx=l.x+(mx-l.x)*w;l.tz=l.z+(mz-l.z)*w;l.ty=(Math.max(gy+S0.ank153,an.y-(w>.02?0:.6*s))+gd+dy)*(1-w)+my*w;l.pit=q[2]*w+dy*.1/s*(1-w);
  l.fy=l.yaw+Math.atan2(Math.sin(hipYaw-l.yaw),Math.cos(hipYaw-l.yaw))*w;
  if(w>.55){l.x=l.tx;l.z=l.tz;l.yaw=l.fy}
  l.tx=an.x+(l.tx-an.x)*k;l.ty=an.y+(l.ty-an.y)*k;l.tz=an.z+(l.tz-an.z)*k;
  // the hips come down a little when a loaded leg is too short for its step
  const hor=Math.hypot(l.tx-hp.x,l.tz-hp.z),R=.988*l.L;if(q[1]<.6*s||w<.5)drop=Math.max(drop,hp.y-l.ty-Math.sqrt(Math.max(0,R*R-hor*hor)))}
 drop=clamp(drop,0,4.2*s)*k;st.drop=fresh?drop:st.drop+(drop-st.drop)*(1-Math.exp(-dt*22));
 if(st.drop>.01){S0.wrap.position.y-=st.drop/(h.getWorldScale(t.d).y||1);S0.wrap.updateMatrixWorld(true)}
 const pole=t.e.set(Math.cos(hipYaw),0,Math.sin(hipYaw));
 for(const l of st.legs){
  l.ha.getWorldQuaternion(t.q0);
  const hor=Math.hypot(l.tx-l.hx,l.tz-l.hz),R=.992*l.L,hy=l.hy-st.drop,lo=hy-Math.sqrt(Math.max(0,R*R-Math.min(hor,R)*Math.min(hor,R)));
  t.f.set(l.tx,Math.max(l.ty,lo),l.tz);hikArm(l,t.f,pole);
  // foot: flat while it carries, heel first on landing, toe last on leaving
  t.q1.setFromAxisAngle(t.up,-l.fy);t.q2.setFromAxisAngle(t.lz,-l.pit);t.q1.multiply(t.q2).multiply(l.rest);
  t.q0.slerp(t.q1,k);l.ha.quaternion.copy(l.ha.parent.getWorldQuaternion(t.q2).invert().multiply(t.q0));l.ha.updateMatrixWorld(true)}}
function hikInit153(){const T=THREE;_hik.a=1;for(const k of['s','e','h','d','m','E','T','c','w','x','y','z','u','pos67','scale67'])_hik[k]=new T.Vector3();for(const k of['q','q2','q3','q4','q5'])_hik[k]=new T.Quaternion()}

/* ---- physical falls: 15 points joined by fixed lengths (Verlet), started from the soldier's own pose and speed ---- */
const FALL153={P:0,C:1,H:2,SL:3,SR:4,EL:5,ER:6,HL:7,HR:8,PL:9,PR:10,KL:11,KR:12,AL:13,AR:14,
 r:[5,5.6,4.6,3.6,3.6,2.4,2.4,2,2,4.6,4.6,3,3,2.6,2.6],g:430,h:1/120};
/* remembers the shot or blast that finished an enemy (react240 ignores hits on defeated ones) */
function hit153(g,e,vx,vz,power,head,height){
 const l=Math.hypot(vx,vz);if(!e||!(l>.001)||!Number.isFinite(l+(power||0)))return;
 const blast=height==null&&!head&&l<260;M153.hits.set(e,{x:vx/l,z:vz/l,p:Math.max(.5,power||1),head:!!head,h:Number.isFinite(height)?height:null,blast,near:blast?1-l/260:0,t:g.t})}
function fallStart153(c,g){
 const o=c.o,hum=o.userData.hum,u=hum&&hum.userData;if(!u||!u.legs||!u.arms||!u.pelvis||!u.chest||!u.neck||u.legs.length!==2||u.arms.length!==2)return null;
 const S0=u.sold;if(S0&&(S0.hero||S0.vil||S0.fox65))return null;/* bosses keep their own ending */
 const T=THREE,F=FALL153,s=u.s||1,k=c.k,t=tmp153();o.updateMatrixWorld(true);
 const p=new Float64Array(45),q=new Float64Array(45),put=(i,ob,y)=>{ob.getWorldPosition(t.a);if(y)t.a.add(t.b.set(0,y,0).applyQuaternion(ob.getWorldQuaternion(t.q0)));p[i*3]=t.a.x;p[i*3+1]=t.a.y;p[i*3+2]=t.a.z};
 put(F.P,u.pelvis);put(F.C,u.neck);put(F.H,u.head||u.neck,5*s);
 for(let i=0;i<2;i++){put(F.SL+i,u.arms[i][0]);put(F.EL+i,u.arms[i][1]);put(F.HL+i,u.arms[i][2]);put(F.PL+i,u.legs[i][0]);put(F.KL+i,u.legs[i][1]);put(F.AL+i,u.legs[i][2])}
 for(let i=0;i<45;i++)if(!Number.isFinite(p[i]))return null;
 const D=(a,b)=>Math.hypot(p[a*3]-p[b*3],p[a*3+1]-p[b*3+1],p[a*3+2]-p[b*3+2]),links=[],core=[0,1,3,4,9,10];
 for(let a=0;a<core.length;a++)for(let b=a+1;b<core.length;b++)links.push([core[a],core[b],D(core[a],core[b]),1]);
 for(const[a,b]of[[1,2],[3,5],[5,7],[4,6],[6,8],[9,11],[11,13],[10,12],[12,14]])links.push([a,b,D(a,b),1]);
 for(const[a,b]of[[2,3],[2,4]])links.push([a,b,D(a,b),.35]);
 const m=o.userData.mo||{},H=M153.hits.get(k)||null,P=g.P,vx=clamp(m.vx||0,-260,260),vz=clamp(m.vz||0,-260,260);
 let dx=k.x-P.x,dz=k.y-P.y,dl=Math.hypot(dx,dz)||1;dx/=dl;dz/=dl;if(H){dx=H.x;dz=H.z}
 const pw=H?clamp(H.p,1,9):2,v=new Float64Array(45),add=(i,x,y,z)=>{v[i*3]+=x;v[i*3+1]+=y;v[i*3+2]+=z};
 for(let i=0;i<15;i++)add(i,vx*.9,0,vz*.9);
 const base=o.position.y;let zone='chest';
 if(H&&H.blast){const V=(66+84*H.near)*(.85+Math.random()*.3),up=(72+84*H.near);for(let i=0;i<15;i++){/* the feet are thrown out first, so the body turns over in the air */const lo=i>10?1.75:i===0||i>8?1.15:i===2?.25:.5;add(i,dx*V*lo+(Math.random()-.5)*24,up*(i>10?1.25:i===2?.75:.95),dz*V*lo+(Math.random()-.5)*24)}zone='blast'}
 else{const V=46+pw*13,rel=H&&H.h!=null?(H.h-base)/s:null;zone=H&&H.head?'head':rel!=null&&rel<22?'legs':rel!=null&&rel<33?'hips':'chest';
  // which shoulder or leg took it: the side facing away from the shot's line gets less
  const side=Math.random()<.5?0:1;
  if(zone==='head'){add(F.H,dx*V*2.1,18,dz*V*2.1);add(F.C,dx*V*1.1,0,dz*V*1.1);add(F.SL,dx*V*.7,0,dz*V*.7);add(F.SR,dx*V*.7,0,dz*V*.7)}
  else if(zone==='legs'){for(const i of[F.KL+side,F.AL+side])add(i,dx*V*1.7,14,dz*V*1.7);for(const i of[F.C,F.H,F.SL,F.SR])add(i,-dx*V*.45,0,-dz*V*.45)}
  else if(zone==='hips'){for(const i of[F.P,F.PL,F.PR])add(i,dx*V*1.35,0,dz*V*1.35);for(const i of[F.H,F.C])add(i,-dx*V*.2,-8,-dz*V*.2)}
  else{for(const i of[F.C,F.SL,F.SR,F.H])add(i,dx*V*1.15,0,dz*V*1.15);add(F.SL+side,dx*V*.9,6,dz*V*.9);add(F.P,dx*V*.5,0,dz*V*.5)}
  // knees give way first
  const fw=t.c.set(1,0,0).applyQuaternion(hum.getWorldQuaternion(t.q0));for(const i of[F.KL,F.KR])add(i,fw.x*42,0,fw.z*42)}
 for(let i=0;i<45;i++)q[i]=p[i]-v[i]*F.h;
 const L=g.L,decks=!!(L&&(L.ring||L.decks&&L.decks.length)),fall={p,q,links,s,base,L,decks,acc:0,age:0,still:0,done:false,zone,floor:new Float64Array(15).fill(base),rest:{hip:[D(9,13),D(10,14)],len:[D(9,11)+D(11,13),D(10,12)+D(12,14)],arm:[D(3,5)+D(5,7),D(4,6)+D(6,8)],nod:D(0,2)},gun:null};
 // the weapon leaves the hands and lands beside the soldier
 const gun=u.gun;if(gun&&gun.visible!==false&&gun.parent){try{o.attach(gun);fall.gun={o:gun,vx:vx*.6+dx*30+(Math.random()-.5)*50,vy:55+Math.random()*30,vz:vz*.6+dz*30+(Math.random()-.5)*50,w:(Math.random()-.5)*9,down:0}}catch(_){}}
 if(S0)S0.fall153=true;hum.traverse(n=>{n.frustumCulled=n.isSkinnedMesh?false:n.frustumCulled});
 M153.falls++;return fall}
function fallSolve153(f){
 const p=f.p,F=FALL153;
 for(let it=0;it<7;it++){
  for(const[a,b,d,k]of f.links){const i=a*3,j=b*3,x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2],l=Math.sqrt(x*x+y*y+z*z)||1e-6,c=(l-d)/l*.5*k;p[i]+=x*c;p[i+1]+=y*c;p[i+2]+=z*c;p[j]-=x*c;p[j+1]-=y*c;p[j+2]-=z*c}
  // body axes: up = pelvis to neck, right = hips; forward = up x right
  let ux=p[3]-p[0],uy=p[4]-p[1],uz=p[5]-p[2],rx=p[30]-p[27],ry=p[31]-p[28],rz=p[32]-p[29],fx=uy*rz-uz*ry,fy=uz*rx-ux*rz,fz=ux*ry-uy*rx;const fl=Math.sqrt(fx*fx+fy*fy+fz*fz)||1;fx/=fl;fy/=fl;fz/=fl;
  const push=(a,b,min,k)=>{const i=a*3,j=b*3,x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2],l=Math.sqrt(x*x+y*y+z*z)||1e-6;if(l>=min)return;const c=(l-min)/l*.5*k;p[i]+=x*c;p[i+1]+=y*c;p[i+2]+=z*c;p[j]-=x*c;p[j+1]-=y*c;p[j+2]-=z*c};
  // a middle joint may bend one way only (knees forward, elbows back)
  const bend=(a,m,b,sg,min)=>{const i=a*3,n=m*3,j=b*3,d=((p[n]-(p[i]+p[j])/2)*fx+(p[n+1]-(p[i+1]+p[j+1])/2)*fy+(p[n+2]-(p[i+2]+p[j+2])/2)*fz)*sg-min;if(d>=0)return;const c=-d*.5*sg;p[n]+=fx*c;p[n+1]+=fy*c;p[n+2]+=fz*c;for(const w of[i,j]){p[w]-=fx*c*.5;p[w+1]-=fy*c*.5;p[w+2]-=fz*c*.5}};
  const s=f.s;for(let i=0;i<2;i++){
   bend(F.PL+i,F.KL+i,F.AL+i,1,.4*s);bend(F.SL+i,F.EL+i,F.HL+i,-1,.3*s);
   push(F.PL+i,F.AL+i,f.rest.len[i]*.36,1);push(F.SL+i,F.HL+i,f.rest.arm[i]*.34,1);
   // thighs do not fold behind the back, nor through the chest
   const h=(F.PL+i)*3,n=(F.KL+i)*3,d=(p[n]-p[h])*fx+(p[n+1]-p[h+1])*fy+(p[n+2]-p[h+2])*fz,lim=-6.5*s;if(d<lim){const c=(lim-d)*.5;p[n]+=fx*c;p[n+1]+=fy*c;p[n+2]+=fz*c;p[h]-=fx*c*.5;p[h+1]-=fy*c*.5;p[h+2]-=fz*c*.5}
   push(F.KL+i,F.C,12*s,.8);push(F.EL+i,F.P,9*s,.6);push(F.HL+i,F.P,7*s,.6);push(F.HL+i,F.C,8*s,.6)}
  push(F.KL,F.KR,5.5*s,.7);push(F.AL,F.AR,5*s,.7);push(F.H,F.P,f.rest.nod*.86,1);
  for(let i=0;i<15;i++){const y=f.floor[i]+F.r[i]*s;if(p[i*3+1]<y)p[i*3+1]=y}}}
function fallTick153(f,dt,g){
 if(f.done)return;const F=FALL153,p=f.p,q=f.q,h=F.h,s=f.s;f.acc=Math.min(f.acc+dt,.07);let mv=0,n=0;
 if(f.decks&&f.L===g.L)for(let i=0;i<15;i++){const y=deckFloor(g.L,p[i*3],p[i*3+2],Math.max(f.base,p[i*3+1]-F.r[i]*s),0);f.floor[i]=Math.max(f.base>12?0:f.base,Number.isFinite(y)?y:f.base)}
 const ox=[],wall=[0,1,2,7,8,13,14];for(const i of wall)ox.push(p[i*3],p[i*3+2]);
 while(f.acc>=h){f.acc-=h;f.age+=h;n++;
  // muscles let go over the first half second: until then limbs follow the body more than they flail
  const tone=.10*Math.max(0,1-f.age/.5);let cx=0,cy=0,cz=0;for(const i of[0,1,9,10]){cx+=p[i*3]-q[i*3];cy+=p[i*3+1]-q[i*3+1];cz+=p[i*3+2]-q[i*3+2]}cx/=4;cy/=4;cz/=4;
  for(let i=0;i<15;i++){const a=i*3;let x=(p[a]-q[a])*.997,y=(p[a+1]-q[a+1])*.997,z=(p[a+2]-q[a+2])*.997;if(i>4&&i<9||i>10){x+=(cx-x)*tone;y+=(cy-y)*tone;z+=(cz-z)*tone}
   if(p[a+1]<=f.floor[i]+F.r[i]*s+.12){const k=i>12&&f.age<.25?.8:.86;x*=k;z*=k;if(y<0)y*=-.12}
   const mx=6.5;x=clamp(x,-mx,mx);y=clamp(y,-mx,mx);z=clamp(z,-mx,mx);q[a]=p[a];q[a+1]=p[a+1];q[a+2]=p[a+2];p[a]+=x;p[a+1]+=y-F.g*h*h;p[a+2]+=z}
  fallSolve153(f);
  mv=0;for(let i=0;i<45;i++)mv=Math.max(mv,Math.abs(p[i]-q[i]))}
 // a wall stops the body: the point goes back and the push is lost
 if(n&&g.L===f.L)for(let j=0;j<wall.length;j++){const a=wall[j]*3;if(pHit(g,p[a],p[a+2],1.5,p[a+1])&&!pHit(g,ox[j*2],ox[j*2+1],1.5,p[a+1])){p[a]=q[a]=ox[j*2];p[a+2]=q[a+2]=ox[j*2+1]}}
 for(let i=0;i<45;i++)if(!Number.isFinite(p[i])){f.bad=true;f.done=true;return}
 if(n){f.still=mv/h<9?f.still+n*h:0;if(f.age>.7&&f.still>.25||f.age>3)f.done=true}}
function fallPose153(c,f){
 const hum=c.o.userData.hum,u=hum.userData,p=f.p,F=FALL153,t=tmp153(),g=(i,v)=>v.set(p[i*3],p[i*3+1],p[i*3+2]);
 const frame=(a,b,out)=>{g(F.C,t.y).sub(g(F.P,t.k)).normalize();g(b,t.z).sub(g(a,t.k));t.z.addScaledVector(t.y,-t.z.dot(t.y)).normalize();t.x.crossVectors(t.y,t.z);return out.setFromRotationMatrix(t.m.makeBasis(t.x,t.y,t.z))};
 const qp=frame(F.PL,F.PR,t.q1),qc=frame(F.SL,F.SR,t.q3);
 u.pelvis.rotation.set(0,0,0);u.pelvis.position.set(0,u.hy,0);u.torso.position.set(0,u.ty,0);u.torso.rotation.set(0,0,0);if(u.chest.scale)u.chest.scale.set(1,1,1);
 // the whole figure hangs on the pelvis point
 const pq=hum.parent.getWorldQuaternion(t.q0).invert();hum.quaternion.copy(pq).multiply(qp);
 t.a.set(0,u.hy,0).applyQuaternion(qp).multiplyScalar(-hum.getWorldScale(t.b).y).add(g(F.P,t.c));hum.position.copy(hum.parent.worldToLocal(t.a));
 u.chest.quaternion.copy(qp).invert().multiply(qc);hum.updateMatrixWorld(true);
 const aim=(ob,a,b,ax)=>{const w=ob.parent.getWorldQuaternion(t.q0).invert();g(b,t.a).sub(g(a,t.b)).normalize().applyQuaternion(w);ob.quaternion.setFromUnitVectors(ax,t.a);ob.updateMatrixWorld(true)};
 aim(u.neck,F.C,F.H,t.up);if(u.head)u.head.rotation.set(0,0,0);
 for(let i=0;i<2;i++){aim(u.arms[i][0],F.SL+i,F.EL+i,t.dn);aim(u.arms[i][1],F.EL+i,F.HL+i,t.dn);aim(u.legs[i][0],F.PL+i,F.KL+i,t.dn);aim(u.legs[i][1],F.KL+i,F.AL+i,t.dn);u.legs[i][2].rotation.set(0,0,-.55*Math.min(1,f.age/.6))}}
function fallGun153(f,dt){const n=f.gun;if(!n||n.down>.35)return;const o=n.o;dt=Math.min(dt,.05);
 if(!n.down){n.vy-=FALL153.g*dt;o.position.addScaledVector(tmp153().a.set(n.vx,n.vy,n.vz).applyQuaternion(tmp153().q0.copy(o.parent.quaternion).invert()),dt);o.rotation.y+=n.w*dt;o.rotation.z+=(n.w*.4)*dt;if(o.position.y<=2.2){o.position.y=2.2;if(n.vy<-90){n.vy*=-.22;n.vx*=.5;n.vz*=.5}else n.down=.001}}
 else{n.down+=dt;const k=1-Math.exp(-dt*16);o.rotation.x+=(Math.PI/2-o.rotation.x)*k;o.rotation.z+=(Math.round(o.rotation.z/Math.PI)*Math.PI-o.rotation.z)*k}}
/* returns null when this corpse has no physical fall (the caller then plays the older scripted one) */
function fall153(c,dt){
 const g=G;if(!g||c.no153)return null;
 if(!c.f153){if(c.t>0||S.set.batt||g.L!==(c.k?g.L:null)){c.no153=1;return null}try{c.f153=fallStart153(c,g)}catch(e){reportErr('fall153',e)}if(!c.f153){c.no153=1;return null}
  // only a few bodies at once: the oldest leaves early
  const L=V3.corpses.filter(q=>q.f153&&!q.out);if(L.length>FALLMAX153()){const old=L.sort((a,b)=>b.t-a.t)[0];if(old!==c)old.out=old.t}}
 const f=c.f153;c.t+=dt;fallTick153(f,dt,g);if(f.bad){c.no153=1;return false}
 if(!f.posed||!f.done){fallPose153(c,f);f.posed=f.done}fallGun153(f,dt);
 const t0=Math.min(MOB||I.touch||gfxLevel()<2?2.3:4.2,c.out??99);corpseFade(c.o,dt,c.t,t0);return c.t<t0+.9}
function FALLMAX153(){return MOB||I.touch||PERF70.pressure?3:gfxLevel()<2?4:7}
if(window.__QA)window.__MOVE153={M153,FALL153,step153,plant153,fall153,fallStart153,fallTick153,fallPose153,hit153};

/* ---- street people: shaped figures drawn in instanced parts, walking on the same planted steps ---- */
const CROWD153={map:new WeakMap(),geo:null,
 coat:[0x527978,0xa66847,0x65607e,0x2f3b4c,0x7c2f32,0x8a8468,0x3d5a3c,0xb9a37e],leg:[0x23262d,0x3a4a63,0x4d4438,0x6b6558,0x1c2330],skin:[0xf0c8a4,0xd9a57c,0xb07a52,0x8a5a3a,0x5d3b27],skin154:[0xf0d2c0,0xd9b29a,0xb08870,0x87664f,0x5a4338],hair:[0x1a1412,0x3b2417,0x6a4426,0xa9803f,0x8d8a86]};
function crowdGeo153(){if(CROWD153.geo)return CROWD153.geo;const T=THREE,N=MOB?10:18,up=Math.PI/2,W={top:v3c('#fff'),mid:v3c('#fff'),belly:v3c('#fff'),tip:v3c('#fff')};
 // rows: [height, front, back, half width, forward shift]; tan points up
 const L=(rows,seg)=>v3Loft(rows.map(([y,f,b,z,x])=>({x:x||0,y,a:up,ry:b,ryb:f,rz:z})),seg||N,W);
 const D=(len,rows)=>L(rows.slice().reverse().map(([t,f,b,z,x])=>[-t*len,f,b,z,x]),Math.max(8,N-4));
 const join=(...g)=>{const P=[],Q=[],U=[],C=[],I=[];let o=0;for(const e of g){const n=e.attributes.position.count;P.push(...e.attributes.position.array);Q.push(...e.attributes.normal.array);U.push(...e.attributes.uv.array);for(let i=0;i<n;i++)C.push(1,1,1);const ix=e.index?Array.from(e.index.array):[...Array(n).keys()];for(const i of ix)I.push(i+o);o+=n}
  const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(P,3));r.setAttribute('normal',new T.Float32BufferAttribute(Q,3));r.setAttribute('uv',new T.Float32BufferAttribute(U,2));r.setIndex(I);return r};
 const S=(r,x,y,z,sx,sy,sz,rz)=>{const g=new T.SphereGeometry(r,N>12?16:10,N>12?12:8);g.scale(sx,sy,sz);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g};
 const B=(w,h,d,x,y,z,rz)=>{const g=new T.BoxGeometry(w,h,d);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g};
 const bent=(g,f)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++)f(p,i);g.computeVertexNormals();return g};
 return CROWD153.geo={
  // jacket: origin at the hips, 21 high, with collar, open front edge, pockets
  coat:join(L([[-4.2,5.7,5.5,6.9,.2],[-3.9,5.8,5.6,7,.2],[-.8,5,5.2,6.5,.1],[3,4.15,4.2,5.35],[7.5,4.5,4.5,5.9],[12,4.9,4.75,6.8],[15.6,4.5,4.6,7.1],[17.8,3.5,3.7,5.6],[19.2,2.4,2.7,3.2,-.2],[20,2.5,2.9,3,-.3],[20.1,2.1,2.5,2.6,-.3]]),
   B(.45,17.5,.55,4.7,6.4,-.2,.03),B(.5,3.6,1.3,3.75,16,-1.35,.42),B(.5,3.6,1.3,3.75,16,1.35,.42)),
  arm:D(11.4,[[-.05,1.9,1.9,1.9],[.04,2.6,2.5,2.45],[.2,2.55,2.5,2.35],[.6,2.15,2.1,2],[.9,2,1.95,1.9],[1,1.85,1.8,1.75],[1.07,1.1,1.1,1.1]]),
  fore:D(10,[[-.1,1,1.2,1.1],[-.03,1.7,1.85,1.75],[.08,1.95,2,1.88],[.4,1.95,1.9,1.8],[.8,1.7,1.65,1.6],[.92,1.75,1.7,1.65],[.93,1.2,1.2,1.2]]),
  hand:join(L([[-4.3,.35,.4,.7,.7],[-3.6,.6,.65,1.15,.5],[-2,.75,.8,1.35,.15],[-.6,.8,.85,1.2],[.6,.75,.75,.9]],10),S(.55,1,-1.7,0,.8,2,.8,.5)),
  thigh:D(13.4,[[-.12,3.2,3.4,3],[0,3.55,3.8,3.3],[.25,3.35,3.5,3.15],[.7,2.65,2.6,2.5],[.92,2.4,2.3,2.3],[1.02,2.1,2.05,2.05],[1.09,1.2,1.2,1.2]]),
  shin:D(13.2,[[-.1,1.2,1.3,1.3],[-.02,2,2.1,2.05],[.08,2.25,2.3,2.2],[.3,2.1,2.7,2.25],[.7,1.85,2.05,1.95],[.97,2.15,2.2,2.1],[1,1.5,1.5,1.5]]),
  shoe:bent(join(L([[-2.9,3.1,2.5,1.75,1.1],[-2.2,3.6,2.6,1.9,1.2],[-1.2,2.6,2.4,1.75,.7],[.2,1.6,1.8,1.6]],14)),(p,i)=>{const x=p.getX(i),y=p.getY(i);if(x>2.6&&y>-1.6)p.setY(i,y-(x-2.6)*.35)}),
  head:join(L([[-3.6,1.7,1.9,1.9,-.3],[-1.2,1.65,1.75,1.7,-.2],[-.6,1.6,1.8,1.7],[0,2.6,1.9,2,.3],[1.1,3.05,2.5,2.55,.25],[2.8,3.1,3.05,2.95],[4.6,3.05,3.4,3.1],[6.2,2.6,3.2,2.8],[7.5,1.6,2.2,1.9],[7.95,.4,.6,.5]]),
   S(.62,3.25,2.35,0,1.05,1.5,.75,.25),S(.7,-.1,2.7,-2.95,.9,1.35,.45),S(.7,-.1,2.7,2.95,.9,1.35,.45),S(.5,2.75,3.7,-1.15,.9,.35,1.3),S(.5,2.75,3.7,1.15,.9,.35,1.3)),
  eyes:join(S(.42,2.78,3.15,-1.12,.7,.75,1.1),S(.42,2.78,3.15,1.12,.7,.75,1.1)),
  hair:L([[2,-1.2,3.05,2.95,-.45],[3.2,-.6,3.55,3.2,-.35],[4.9,3.05,3.75,3.3,-.05],[6.3,3.05,3.55,3.1],[7.6,2.1,2.7,2.3,-.1],[8.35,.5,.7,.6,-.2]]),
  hair2:join(L([[-3.2,-1.4,2.6,2.7,-.8],[-.6,-1.3,3.1,3.1,-.6],[2.4,-.9,3.6,3.35,-.4],[4.9,3.1,3.8,3.4,-.05],[6.4,3.05,3.55,3.15],[7.7,2.1,2.7,2.3,-.1],[8.4,.5,.7,.6,-.2]]))}}
const PARTS153=[['coat',1,'coat'],['arm',2,'coat'],['fore',2,'coat'],['hand',2,'skin'],['thigh',2,'leg'],['shin',2,'leg'],['shoe',2,'shoe'],['head',1,'skin'],['eyes',1,'eye'],['hair',1,'hair'],['hair2',1,'hair']];/* 154.0 adds strands154_* to these when hair curves are available */
/* 154.0: new skin, tones and strands only in the city levels */
const city154=()=>typeof fxCity690==='function'&&typeof G!=='undefined'&&!!fxCity690(G);
function crowdMat153(k){const m=k==='coat'||k==='leg'?(typeof fabMat==='function'?fabMat('#ffffff',k==='leg'?'plain':'plain',[2,2]).clone():v3S('#ffffff',{rough:.86}).clone()):new THREE.MeshStandardMaterial({color:0xffffff,roughness:k==='skin'?.56:k==='hair'?.62:k==='shoe'?.42:k==='eye'?.2:.8,metalness:0,envMapIntensity:k==='skin'?.5:.75});m.vertexColors=false;m.name='crowd153_'+k;if(k!=='eye'&&city154()&&typeof sss70==='function')sss70(m,k==='skin'?'skin':'cloth');return m}
function crowdMake153(sc){const T=THREE,cap=city154()?16:6,G0=crowdGeo153(),mats={},b={cap,mesh:{},who:new Map(),o:new T.Object3D(),col:new T.Color(),n:0,t:0};
 for(const[k,c,m]of PARTS153){const me=new T.InstancedMesh(G0[k],mats[m]||(mats[m]=crowdMat153(m)),cap*c);me.instanceMatrix.setUsage(T.DynamicDrawUsage);me.setColorAt(0,b.col);me.frustumCulled=false;me.castShadow=k!=='eyes';me.receiveShadow=true;me.name='crowd153_'+k;me.count=0;b.mesh[k]=me;sc.add(me)}
 if(typeof brollyMesh186==='function'&&city154()&&typeof document!=='undefined'){try{b.mesh.brolly=brollyMesh186(sc,cap)}catch(e){reportErr('brolly186',e)}}
 if(typeof crowdHair154==='function'&&city154()&&typeof document!=='undefined'){try{const m=strandMat154({width:.07,wind:.03,rise:.45,root:.8});for(const k of['hair','hair2']){const G=crowdHair154(k);if(!G)continue;const me=new T.InstancedMesh(G,m,cap);me.instanceMatrix.setUsage(T.DynamicDrawUsage);me.setColorAt(0,b.col);me.frustumCulled=false;me.receiveShadow=true;me.name='strands154_'+k;me.count=0;me.userData.on=b.mesh[k];b.mesh['s_'+k]=me;sc.add(me);HAIR154.all.push(me)}}catch(e){reportErr('crowdHair154',e)}}CROWD153.map.set(sc,b);return b}
function crowdPose153(w,p,dt,g){
 // smooth speed, heading and crouch from the walker's own travel; the feet use the distance really covered
 const dx=p.x-w.px,dz=p.y-w.pz,d=Math.hypot(dx,dz);w.px=p.x;w.pz=p.y;const jump=d>40;
 const sp=jump||!(dt>0)?0:d/dt,k=1-Math.exp(-dt*7);w.v+=(sp-w.v)*k;const aim=p.look153??p.angle;w.yaw+=Math.atan2(Math.sin(aim-w.yaw),Math.cos(aim-w.yaw))*(1-Math.exp(-dt*6));
 w.duck+=((p.duck||0)-w.duck)*k;w.run+=(clamp((w.v-55)/45,0,1)-w.run)*k;w.stride=(29+w.v*.31)*w.s;if(!jump)w.ph=(w.ph+d/w.stride)%1;w.mov+=(clamp(w.v/16,0,1)-w.mov)*k}
function crowd153(g,sc){
 let b=CROWD153.map.get(sc);const list=g.walk90&&g.walk90.list;
 if(!list||!list.length){if(b)for(const k in b.mesh)b.mesh[k].visible=false;return true}
 if(!b){try{b=crowdMake153(sc)}catch(e){reportErr('crowd153',e);CROWD153.off=1}}if(CROWD153.off)return false;
 if(b.t===g.t&&b.n===list.length&&b.list===list)return true;const dt=clamp(g.t-b.t,0,.1);b.t=g.t;b.list=list;b.n=list.length;
 const T=THREE,t=tmp153(),M=b.mesh,O=b.o,C=b.col,pr=b.pr||(b.pr={base:new T.Matrix4(),chest:new T.Matrix4(),head:new T.Matrix4(),a:new T.Matrix4(),t:new T.Matrix4(),e:new T.Euler(),q:new T.Quaternion(),s:new T.Vector3(1,1,1),v:new T.Vector3()}),n={};for(const k in M)n[k]=0;
 const put=(k,m,c)=>{const i=n[k]++;M[k].setMatrixAt(i,m);if(M[k].userData['c'+i]!==c){M[k].userData['c'+i]=c;M[k].setColorAt(i,C.setHex(c).convertSRGBToLinear());M[k].instanceColor.needsUpdate=true}};
 const loc=(out,par,x,y,z,rx,ry,rz)=>{if(out===par)par=pr.t.copy(par);pr.q.setFromEuler(pr.e.set(rx||0,ry||0,rz||0,'YXZ'));out.compose(pr.v.set(x,y,z),pr.q,pr.s.set(1,1,1)).premultiply(par);return out};
 let w;const R=x=>{x=Math.sin(x*127.1+3.7)*43758.5453;return x-Math.floor(x)};const st=[0,0,0,0],wet=M.brolly?rain186(g,sc):0;
 for(const p of list.slice(0,b.cap)){
  w=b.who.get(p);if(!w){const r=((p.phase||0)%97)+(p.ox||0)*.01;w={px:p.x,pz:p.y,v:0,yaw:p.angle,duck:0,run:0,mov:0,ph:R(r),s:.95+R(r+1)*.1,c:0,ci:Math.floor(R(r+2)*8),l:CROWD153.leg[Math.floor(R(r+3)*5)],k:(city154()?CROWD153.skin154:CROWD153.skin)[Math.floor(R(r+4)*5)],h:CROWD153.hair[Math.floor(R(r+5)*5)],long:R(r+6)<.45,wide:.93+R(r+7)*.16,r,stride:30};b.who.set(p,w)}
  crowdPose153(w,p,dt,g);w.c=CROWD153.coat[(w.ci+(p.coat||0)*3)%8];
  const s=w.s,a=w.ph*TAU,mv=w.mov,run=w.run,dk=w.duck,th=13.4,sn=13.2,LL=th+sn,hop=run*Math.abs(Math.sin(a+.6))*1.6,hip=30.6-dk*10-mv*(.75+.55*Math.cos(a*2))-run*1.5+hop,br=Math.sin(g.t*1.7+w.r)*(1-mv);
  pr.q.setFromAxisAngle(t.up,-w.yaw);pr.base.compose(pr.v.set(p.x,0,p.y),pr.q,pr.s.set(s,s,s));
  const tw=Math.sin(a)*.1*mv,lean=.03*mv+.2*run+dk*.75,sway=Math.sin(a)*.045*mv;
  loc(pr.chest,pr.base,0,hip,Math.sin(a)*.7*mv,sway,tw,-lean);pr.a.copy(pr.chest);O.matrix.makeScale(1+.012*br,1,w.wide);pr.a.multiply(O.matrix);put('coat',pr.a,w.c);
  // head keeps level and looks about when standing
  const look=(1-mv)*Math.sin(g.t*.43+w.r*3)*.5+(p.alert>g.t?Math.sin(g.t*5+w.r)*.25:0);loc(pr.head,pr.chest,.25+dk*1.2,22.6,0,-sway*.7,look-tw,lean*.72);put('head',pr.head,w.k);put('eyes',pr.head,0x15100d);put(w.long?'hair2':'hair',pr.head,w.h);/* 158: single hairs only where they can be seen */if(M.s_hair&&hyp(p.x-g.P.x,p.y-g.P.y)<(MOB?300:560))put(w.long?'s_hair2':'s_hair',pr.head,w.h);
  /* 186: seven of ten people own an umbrella; nobody runs with one */w.um=clamp((w.um||0)+((wet&&R(w.r+9)<.72&&run<.35&&dk<.3?1:0)-(w.um||0))*Math.min(1,dt*5),0,1);if(M.brolly&&w.um>.02){loc(pr.a,pr.chest,8.7,12.9,6.1*w.wide,-.1,0,lean-.06);O.matrix.makeScale(lerp(.16,1,w.um),1,lerp(.16,1,w.um));pr.a.multiply(O.matrix);put('brolly',pr.a,HUE186[Math.floor(R(w.r+10)*8)])}
  for(let i=0;i<2;i++){const sd=i?1:-1,ph=a+i*Math.PI,f=((w.ph+i*.5)%1+1)%1;
   // arms swing against the legs; elbows close when running or frightened
   const sw=Math.sin(ph+Math.PI*.5)*(-.5-.35*run)*mv,el=.14+.1*mv+1.2*run+dk*1.5+Math.max(0,-sw)*.3;
   const u=sd===1?w.um:0;loc(pr.a,pr.chest,-.1,15.6,sd*6.6*w.wide,sd*(-.1-.05*br*.3)*(1-u),0,lerp(sw+.04+dk*.9+run*.12,.28,u));put('arm',pr.a,w.c);loc(pr.a,pr.a,0,-11,0,sd*.06,0,lerp(el,2.2,u));put('fore',pr.a,w.c);loc(pr.a,pr.a,0,-9.6,0,0,sd*.25,.12);put('hand',pr.a,w.k);
   // legs: two-bone reach to the planted step
   step153(f,Math.max(12,w.stride/s),LL,run,st);const wob=(1-mv)*(i?-1.1:1.1),X=st[0]*mv+wob,Y=2.9+st[1]*mv,pit=st[2]*mv,hz=sd*3.1,Hy=hip-1.6;let dy=Hy-Y,D=Math.hypot(X,dy);const mx=LL*.995;let D2=Math.min(D,mx);
   const ux=X/D,uy=-dy/D,ca=clamp((th*th+D2*D2-sn*sn)/(2*th*D2),-1,1),A1=Math.acos(ca),dirA=Math.atan2(ux,-uy),ka=Math.acos(clamp((th*th+sn*sn-D2*D2)/(2*th*sn),-1,1));
   const T1=dirA+A1,K=-(Math.PI-ka);loc(pr.a,pr.base,0,Hy,hz,0,0,T1);put('thigh',pr.a,w.l);loc(pr.a,pr.a,0,-th,0,0,0,K);put('shin',pr.a,w.l);loc(pr.a,pr.a,0,-sn,0,0,sd*-.12,-(T1+K)-pit);put('shoe',pr.a,0x2a201a+(Math.floor(R(w.r+8)*3)*0x0a0806))}}
 for(const k in M){M[k].count=n[k];M[k].visible=n[k]>0;M[k].instanceMatrix.needsUpdate=true}
 if(b.who.size>b.cap+8)for(const p of b.who.keys())if(!list.includes(p))b.who.delete(p);
 return true}
/* 24-bit depth for the effect buffers. Three.js r128 asks for 16 bits there, which is too coarse for this game's
   16 000-unit view: thin layers (street markings, ground sheets) fought each other and flickered. */
function depth153(r){try{const gl=r.getContext();if(typeof WebGL2RenderingContext==='undefined'||!(gl instanceof WebGL2RenderingContext)||gl.d153)return;gl.d153=1;const a=gl.renderbufferStorage,b=gl.renderbufferStorageMultisample,f=x=>x===gl.DEPTH_COMPONENT16?gl.DEPTH_COMPONENT24:x;gl.renderbufferStorage=function(t,i,w,h){return a.call(gl,t,f(i),w,h)};gl.renderbufferStorageMultisample=function(t,s,i,w,h){return b.call(gl,t,s,f(i),w,h)}}catch(e){}}
/* In paved cities the road sheet lies .4 above the level's own ground sheet and hides all of it; the two flickered
   against each other. The hidden one goes a little lower. */
function sheet153(g,sc){const U=g&&g.L&&g.L.urb;if(!U||!U.st||!U.st.paved)return 0;let n=0;for(const o of sc.children)if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.position.y===0&&Math.abs(o.rotation.x+Math.PI/2)<.01&&o.material&&!o.material.transparent&&(o.geometry.parameters.width||0)>=g.L.w){o.position.y=city154()?-5:-1.6;o.updateMatrixWorld();n++}return n}
if(window.__QA)window.__CROWD153={CROWD153,crowd153,crowdGeo153,depth153,sheet153};
