#!/usr/bin/env python3
"""v45: enterable landmarks. Engine: 'carved' interiors (a solid zone with walkable rooms), portals between layers,
sealed secret rooms opened by SONAR, a ceiling-aware third-person camera, interior darkness.
First landmark: the Great Pyramid of Khufu at true size (146 m, 230 m base, 45 game units per metre)."""
import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)

ENGINE=r"""
/* ================= v45 enterable landmarks: carved interiors ================= */
/* A zone of solid stone where only the listed rooms are walkable. 45 game units = 1 m. Rooms with `sealed` open when that seal breaks. */
const INTERIORS={
 khufu:{zone:[0,1800,3000,5600],start:[1500,700],
  rooms:[
   {id:'tunnel',n:"Al-Ma'mun's Tunnel",x0:1290,y0:1690,x1:1410,y1:2250,c:150,rough:1},
   {id:'junction',n:'Passage Junction',x0:1150,y0:2250,x1:1560,y1:2420,c:170},
   {id:'descend',n:'Descending Passage',x0:1460,y0:2420,x1:1560,y1:3620,c:140},
   {id:'ascend',n:'Ascending Passage',x0:1150,y0:2420,x1:1250,y1:2900,c:150},
   {id:'gallery',n:'Grand Gallery',x0:1100,y0:2900,x1:1300,y1:4900,c:387,corbel:1},
   {id:'qpass',n:"Queen's Passage",x0:1300,y0:3000,x1:1420,y1:3080,c:140},
   {id:'queen',n:"Queen's Chamber",x0:1420,y0:2920,x1:1679,y1:3155,c:280},
   {id:'ante',n:'Antechamber',x0:1150,y0:4900,x1:1250,y1:5030,c:170,granite:1},
   {id:'king',n:"King's Chamber",x0:980,y0:5030,x1:1452,y1:5264,c:261,granite:1},
   {id:'crawl',n:'Hidden Crawlway',x0:1300,y0:4280,x1:1620,y1:4360,c:130,sealed:'void',rough:1},
   {id:'void',n:'The Big Void',x0:1620,y0:3500,x1:1820,y1:4850,c:330,rough:1,sealed:'void'},
   {id:'sub',n:'Subterranean Chamber',x0:2200,y0:4300,x1:2830,y1:4675,c:240,rough:1,under:1},
   {id:'dead',n:'Dead-end Passage',x0:2450,y0:4675,x1:2520,y1:5420,c:130,rough:1,under:1}],
  portals:[{x:1510,y:3560,r:46,to:[2300,4500],label:'Down the Descending Passage'},{x:2232,y:4340,r:42,to:[1510,3460],label:'Climb back up'}],
  torches:[[1300,2120],[1395,2300],[1150,2600],[1255,2800],[1105,3300],[1295,3700],[1105,4100],[1295,4500],[1530,3120],[1000,5150],[1440,5150],[2210,4400],[2820,4600],[1640,3700],[1800,4400]],
  sarco:[1060,5147]}};
function carveSetup(L,m){const d=INTERIORS[m.interior];if(!d)return;const z=d.zone;
 L.carve={def:d,z:{x0:z[0],y0:z[1],x1:z[2],y1:z[3]},rooms:d.rooms.map(r=>Object.assign({},r)),open:{}};L.portals=(d.portals||[]).map(q=>Object.assign({cd:0},q));
 const inZ=(x,y,pad)=>x>z[0]-pad&&x<z[2]+pad&&y>z[1]-pad&&y<z[3]+pad;
 L.rocks=L.rocks.filter(k=>!inZ(k.x,k.y,(k.cr||k.r||40)+60));if(L.kelp)L.kelp=L.kelp.filter(k=>!inZ(k.x,k.y,30));if(L.jellies)L.jellies=L.jellies.filter(k=>!inZ(k.x,k.y,30));
 if(d.start){L.start={x:d.start[0],y:d.start[1]}}}
function carveRoomAt(L,x,y,r){const C=L.carve;if(!C)return null;r=r||0;for(const q of C.rooms){if(q.sealed&&!C.open[q.sealed])continue;if(x>=q.x0+r&&x<=q.x1-r&&y>=q.y0+r&&y<=q.y1-r)return q}return null}
function carveOK(L,x,y,r){const C=L.carve;if(!C)return true;const z=C.z;if(x<=z.x0-r||x>=z.x1+r||y<=z.y0-r||y>=z.y1+r)return true;return!!carveRoomAt(L,x,y,r)}
function carveFix(L,o,r){if(carveOK(L,o.x,o.y,r))return false;const C=L.carve,z=C.z;let bx=o.x,by=z.y0-r-.5,bd=by<r?1e9:Math.abs(o.y-by)+(bx<r||bx>L.w-r?1e9:0);
 for(const q of C.rooms){if(q.sealed&&!C.open[q.sealed])continue;if(q.x1-q.x0<2*r+2||q.y1-q.y0<2*r+2)continue;const cx=clamp(o.x,q.x0+r+.5,q.x1-r-.5),cy=clamp(o.y,q.y0+r+.5,q.y1-r-.5),d=Math.hypot(cx-o.x,cy-o.y);if(d<bd){bd=d;bx=cx;by=cy}}
 const nx=bx-o.x,ny=by-o.y,nl=Math.hypot(nx,ny)||1;o.x=bx;o.y=by;if(o.vx!==undefined){const vn=o.vx*(-nx/nl)+o.vy*(-ny/nl);if(vn>0){o.vx+=nx/nl*vn;o.vy+=ny/nl*vn}}return true}
const CARVE_HIT={x:0,y:0,r:0,cr:0,carve:true};
function portalTick(g,dt){const L=g.L,P=g.P;if(!L.portals||P.hp<=0)return;if(g.placeHintT>0)g.placeHintT-=dt;{const rm=carveRoomAt(L,P.x,P.y,0);const r2=rm&&P.y>L.carve.z.y0?rm:null;if(r2!==g.lastRoom){g.lastRoom=r2;if(r2){g.placeHint=r2.n.toUpperCase();g.placeHintT=2.6}}}for(const q of L.portals){q.cd=Math.max(0,q.cd-dt);const d=hyp(P.x-q.x,P.y-q.y);if(d<q.r+90){g.placeHint=q.label;g.placeHintT=Math.max(g.placeHintT||0,.3)}
  if(d<q.r&&q.cd<=0&&!(P.portalCd>0)){P.x=q.to[0];P.y=q.to[1];P.vx=P.vy=0;P.portalCd=1.2;for(const o of L.portals)o.cd=1.2;g.cam.x=P.x;g.cam.y=P.y;g.fadeT=.5;A.sfx('dash');if(V3.hero&&V3.hero.userData.mo)V3.hero.userData.mo.x=1e9;break}}
 if(P.portalCd>0)P.portalCd-=dt}
/* third-person camera inside: pull in so it never leaves the room or pokes through the ceiling */
function camClamp(L,P,yaw,back,sho,up){const q=carveRoomAt(L,P.x,P.y,0);let b=back,s=sho;for(let d=12;d<=back;d+=8){const x=P.x-Math.cos(yaw)*d-Math.sin(yaw)*s,y=P.y-Math.sin(yaw)*d+Math.cos(yaw)*s;if(!carveOK(L,x,y,10)){b=Math.max(30,d-14);break}}
 if(q){up=Math.min(up,q.c-30);if(q.x1-q.x0<160||q.y1-q.y0<160)s=Math.min(s,10)}return[b,up,s]}
"""
anchor="function rockHit(L,x,y,r){"
rep(anchor,ENGINE+anchor)
# collisions / bullets / spots honour the carved stone
rep("function rockHit(L,x,y,r){for(const k of L.rocks){if(hyp(k.x-x,k.y-y)<k.cr+r)return k}return null}",
    "function rockHit(L,x,y,r){for(const k of L.rocks){if(hyp(k.x-x,k.y-y)<k.cr+r)return k}if(L.carve&&!carveOK(L,x,y,r)){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}return null}")
rep("function rockHitB(L,x,y,r){for(const k of L.rocks){if(!k.water&&hyp(k.x-x,k.y-y)<k.cr+r)return k}return null}",
    "function rockHitB(L,x,y,r){for(const k of L.rocks){if(!k.water&&hyp(k.x-x,k.y-y)<k.cr+r)return k}if(L.carve&&!carveOK(L,x,y,Math.min(r,4))){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}return null}")
rep("function pushOut(L,o,r){let hit=false;","function pushOut(L,o,r){let hit=false;if(L.carve&&carveFix(L,o,r))hit=true;")
rep("if(L.rocks.some(k=>hyp(k.x-x,k.y-y)<k.cr+clr))continue;","if(L.rocks.some(k=>hyp(k.x-x,k.y-y)<k.cr+clr))continue;if(L.carve&&!carveOK(L,x,y,Math.min(clr,60)))continue;")
# level generation hook
rep("if(m.lm)placeLandmark(L,m,rng);","if(m.lm)placeLandmark(L,m,rng);if(m.interior)carveSetup(L,m);")
# portals each frame (player update, right after movement + collision)
rep("P.x+=P.vx*dt;P.y+=P.vy*dt;pushOut(g.L,P,P.r);if(g.m.iceWall)",
    "P.x+=P.vx*dt;P.y+=P.vy*dt;pushOut(g.L,P,P.r);if(g.L.portals)portalTick(g,dt);if(g.m.iceWall)")
# fixed placements for objectives + interior guards
rep("if(o.t==='intel'){for(const id of o.ids){const s=findSpot(g,450,32);",
    "if(o.t==='intel'){for(const[ii,id]of o.ids.entries()){const s=o.at&&o.at[ii]?{x:o.at[ii][0],y:o.at[ii][1]}:findSpot(g,450,32);")
rep("if(o.t==='destroy'){if(o.kind==='icewall'&&m.iceWall)",
    "if(o.t==='destroy'){if(o.at){for(const a of o.at)g.en.push(mkEnemy(o.kind,a[0],a[1],{seal:a[2]}))}else if(o.kind==='icewall'&&m.iceWall)")
rep("if(o.t==='extract'){const s=m.kokoAt?","if(o.t==='extract'){const s=o.at?{x:o.at[0],y:o.at[1]}:m.kokoAt?")
# sealed stone: an objective block that opens its secret room; SONAR cracks it instantly
rep("ET.icewall={r:78,hp:46,spd:0,dmg:0,scrap:[4,6],stat:true,obj:true};",
    "ET.icewall={r:78,hp:46,spd:0,dmg:0,scrap:[4,6],stat:true,obj:true};ET.seal={r:34,hp:14,spd:0,dmg:0,scrap:[3,5],stat:true,obj:true};")
rep("if(e.obj){objEvent('destroy');A.sfx('boom')}}",
    "if(e.obj){objEvent('destroy');A.sfx('boom')}if(e.type==='seal'&&g.L.carve){g.L.carve.open[e.seal||'void']=true;g.banner='HIDDEN PASSAGE OPEN';g.bannerT=2}}")
rep("for(const e of g.en){if(e.dead)continue;if(hyp(e.x-P.x,e.y-P.y)<R+e.r){e.stun=e.boss?.7:2.2;",
    "for(const e of g.en){if(e.dead)continue;if(e.type==='seal'&&hyp(e.x-P.x,e.y-P.y)<R+e.r+120){hitEnemy(e,999);continue}if(hyp(e.x-P.x,e.y-P.y)<R+e.r){e.stun=e.boss?.7:2.2;")
# 2D seal sprite
rep("  case'icewall':{const hh=e.half||80;",
    "  case'seal':{c.fillStyle=hitF?'#fff':'#b39a6e';rr(c,-30,-34,60,68,4);c.fill();c.strokeStyle='rgba(60,40,20,.7)';c.lineWidth=2;c.beginPath();c.moveTo(-18,-30);c.lineTo(-4,-6);c.lineTo(-14,10);c.lineTo(2,30);c.moveTo(-4,-6);c.lineTo(16,-14);c.stroke();c.strokeStyle='rgba(63,240,255,'+(.35+.3*Math.sin(t*4))+')';c.lineWidth=3;c.strokeRect(-32,-36,64,72);break}\n  case'icewall':{const hh=e.half||80;")
# 3D seal: cracked limestone block with a faint sonar shimmer
rep("case'icewall':{const hh=e.half||80,ice=",
    "case'seal':{v3P(g,'box','#b8a27a',40,130,80,0,65,0,{rough:.9});v3P(g,'box','#9a845e',42,8,70,0,58,0,{rough:.9,rot:[0,0,.4]});v3P(g,'box','#3ff0ff',44,124,2,0,64,41,{basic:true,op:.25});v3P(g,'box','#3ff0ff',44,124,2,0,64,-41,{basic:true,op:.25});break}\n   case'icewall':{const hh=e.half||80,ice=")
# third-person camera clamp
rep("const back=V3.tpBack||124,up=V3.tpUp||74,sho=V3.tpSide??22;",
    "let back=V3.tpBack||124,up=V3.tpUp||74,sho=V3.tpSide??22;if(G&&G.L&&G.L.carve){const cc=camClamp(G.L,P,yaw,back,sho,up);back=cc[0];up=cc[1];sho=cc[2]}")
# 3D: build the interior instead of the old small landmark
rep("function v3Landmark(g,sc,B){const T=THREE,L=g.L,lm=L.lm,X=v=>lm.x+v,Z=v=>lm.y+v,ty=lm.type;",
    "function v3Landmark(g,sc,B){if(g.L.carve){v3Carve(g,sc,B);return}const T=THREE,L=g.L,lm=L.lm,X=v=>lm.x+v,Z=v=>lm.y+v,ty=lm.type;")
V3C=r"""
/* 3D for carved interiors: true-size stepped pyramid shell (hollow courses, real tunnel opening) + every room as floor, walls with
   doorways where rooms meet, lintels, ceilings, corbelled Grand Gallery, granite King's Chamber, torches */
function v3Carve(g,sc,B){const L=g.L,C=L.carve,d=C.def,z=C.z;
 if(g.m.interior==='khufu'){const S=10350,H=6570,N=41,cx=1500,cz=z.y0+S/2,step=S/2/N,th=H/N,col='#c9b083';
  const ring=(cx0,cz0,side,y,h,dep,cut,cl)=>{const a=side/2;
   // north strip (towards the plaza) may carry the tunnel cut
   if(cut){const w1=cut[0]-(cx0-a),w2=(cx0+a)-cut[1];B.box(w1,h,dep,cx0-a+w1/2,y,cz0-a+dep/2,{col:cl});B.box(w2,h,dep,cx0+a-w2/2,y,cz0-a+dep/2,{col:cl});B.box(cut[1]-cut[0],h-cut[2],dep,(cut[0]+cut[1])/2,y+cut[2],cz0-a+dep/2,{col:cl})}
   else B.box(side,h,dep,cx0,y,cz0-a+dep/2,{col:cl});
   B.box(side,h,dep,cx0,y,cz0+a-dep/2,{col:cl});B.box(dep,h,side-2*dep,cx0-a+dep/2,y,cz0,{col:cl});B.box(dep,h,side-2*dep,cx0+a-dep/2,y,cz0,{col:cl})};
  for(let k=0;k<N-1;k++){const side=S-2*k*step;const tint=k%2?'#c4aa7c':col;ring(cx,cz,side,k*th,th,step+2,k===0?[1290,1410,150]:null,tint)}
  B.box(2*step+20,th,2*step+20,cx,(N-1)*th,cz,{col:'#d2bb8e'});
  // Khafre on the skyline (215 m base, 136 m tall), south-west of Khufu
  {const S2=9675,H2=6120,N2=24,c2x=-9200,c2z=z.y0+S/2+9800;for(let k=0;k<N2;k++){const sd=S2*(1-k/N2);B.box(sd,H2/N2,sd,c2x,k*H2/N2,c2z,{col:k>N2-4?'#e2d3b0':'#c2a878'})}}}
 const open=(q,ax,ay,bx,by,horiz)=>{ // intervals along a wall edge that other rooms cross
  const out=[];for(const o of C.rooms){if(o===q)continue;if(horiz){if(o.y0<ay&&o.y1>ay){const a=Math.max(ax,o.x0),b=Math.min(bx,o.x1);if(b>a)out.push([a,b,o])}}else{if(o.x0<ax&&o.x1>ax){const a=Math.max(ay,o.y0),b=Math.min(by,o.y1);if(b>a)out.push([a,b,o])}}}return out.sort((u,v)=>u[0]-v[0])};
 const T=12;
 for(const q of C.rooms){const w=q.x1-q.x0,h=q.y1-q.y0,cxr=(q.x0+q.x1)/2,czr=(q.y0+q.y1)/2,wall=q.granite?'#8a5a4c':q.rough?'#a99068':'#cdb48a',flo=q.granite?'#6e4a40':q.under?'#8a7656':'#bfa67a';
  if(q.y0<z.y0){/* tunnel mouth that reaches outside: no ceiling/floor beyond the face */}
  B.box(w,3,h,cxr,0,czr,{col:flo});B.box(w+2*T,T,h+2*T,cxr,q.c,czr,{col:wall});
  for(const[ax,ay,bx,by,hz]of[[q.x0,q.y0,q.x1,q.y0,1],[q.x0,q.y1,q.x1,q.y1,1],[q.x0,q.y0,q.x0,q.y1,0],[q.x1,q.y0,q.x1,q.y1,0]]){
   if(hz&&ay===q.y0&&q.y0<z.y0)continue; // the open tunnel mouth
   const ops=open(q,ax,ay,bx,by,hz);let cur=hz?ax:ay;const end=hz?bx:by;
   const seg=(a,b,y0,hh)=>{if(b-a<2||hh<2)return;if(hz)B.box(b-a,hh,T,(a+b)/2,y0,ay+(ay===q.y0?-T/2:T/2),{col:wall});else B.box(T,hh,b-a,ax+(ax===q.x0?-T/2:T/2),y0,(a+b)/2,{col:wall})};
   for(const[a,b,o]of ops){seg(cur,a,0,q.c);const lo=Math.min(q.c,o.c);if(q.c>lo)seg(a,b,lo,q.c-lo);cur=Math.max(cur,b)}seg(cur,end,0,q.c)}
  if(q.corbel){for(let k=0;k<7;k++){const y=150+k*34,inset=6+k*6;B.box(inset,34,h,q.x0+inset/2,y,czr,{col:'#d6be92'});B.box(inset,34,h,q.x1-inset/2,y,czr,{col:'#d6be92'})}B.box(26,22,h,q.x0+13,0,czr,{col:'#bba275'});B.box(26,22,h,q.x1-13,0,czr,{col:'#bba275'})}
  if(q.id==='sub'){B.box(160,4,160,2560,1,4490,{col:'#3a2e22'});for(let i=0;i<9;i++)B.box(60+(i*37)%90,30+(i*53)%60,60+(i*29)%80,2300+(i*71)%480,0,4340+(i*47)%300,{col:'#8f7a58'})}}
 if(d.sarco){B.box(103,47,47,d.sarco[0],0,d.sarco[1],{col:'#5a3a32'})}
 // torches: a bracket, a flame and a soft glow (no extra lights, so no shader rebuilds)
 const T3=THREE;const gm=new T3.SpriteMaterial({map:V3.glowTex,color:0xffa040,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false});
 for(const[x,y]of d.torches||[]){B.box(6,26,6,x,70,y,{col:'#3a2a1a'});const fl=new T3.Mesh(v3Geo('cone'),v3Mat('#ffb040',{basic:true}));fl.scale.set(5,14,5);fl.position.set(x,104,y);sc.add(fl);const sp=new T3.Sprite(gm);sp.scale.set(120,120,1);sp.position.set(x,104,y);sc.add(sp)}
 // portals: a glowing stair mouth
 for(const q of L.portals||[]){const r=new T3.Mesh(new T3.RingGeometry(q.r*.7,q.r,32),v3Mat('#3ff0ff',{basic:true,op:.5,ds:true}));r.rotation.x=-Math.PI/2;r.position.set(q.x,4,q.y);sc.add(r);B.box(q.r*1.4,2,q.r*1.4,q.x,1,q.y,{col:'#1a140e'})}}
/* darker inside: hemisphere + sun fade while the player stands in a room (no shader change) */
function carveLight(g,dt){if(!g.L.carve||!V3.hemi)return;if(V3.hemiI0==null){V3.hemiI0=V3.hemi.intensity;V3.sunI0=V3.sun?V3.sun.intensity:0}const inr=!!carveRoomAt(g.L,g.P.x,g.P.y,0)&&g.P.y>g.L.carve.z.y0+40;V3.inDark=lerp(V3.inDark||0,inr?1:0,Math.min(1,dt*3));V3.hemi.intensity=V3.hemiI0*(1-.5*V3.inDark);if(V3.sun)V3.sun.intensity=V3.sunI0*(1-.75*V3.inDark)}
"""
anchor2="/* darker inside"  # placeholder not present; append before v3Landmark definition
rep("function v3Landmark(g,sc,B){if(g.L.carve)",V3C+"function v3Landmark(g,sc,B){if(g.L.carve)")
# light update each frame next to the koko update
rep("try{kokoFrame(g,DT,t)}catch(e){reportErr('koko',e)}","try{kokoFrame(g,DT,t)}catch(e){reportErr('koko',e)}try{carveLight(g,DT)}catch(e){reportErr('carveLight',e)}")
rep("const hn=g.hintT>0&&g.m.tut?","const hn=g.placeHintT>0&&g.placeHint?g.placeHint:g.hintT>0&&g.m.tut?")
# 2D plan view of the interior
D2=r"""function drawCarve(g,t){const L=g.L,C=L.carve,z=C.z;cx.save();cx.fillStyle='#b99a68';cx.fillRect(z.x0-600,z.y0,z.x1-z.x0+1200,z.y1-z.y0+600);
 cx.strokeStyle='rgba(90,66,36,.35)';cx.lineWidth=3;for(let k=0;k<14;k++){const y=z.y0+k*126;cx.beginPath();cx.moveTo(z.x0-600,y);cx.lineTo(z.x1+600,y);cx.stroke()}
 for(const q of C.rooms){const sealed=q.sealed&&!C.open[q.sealed];cx.fillStyle=sealed?'rgba(150,120,80,.55)':q.granite?'#5a3c34':q.under?'#4a3c2c':'#6e5a40';cx.fillRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0);if(!sealed){cx.strokeStyle='rgba(255,220,160,.35)';cx.lineWidth=2;cx.strokeRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0)}}
 for(const q of L.portals||[]){cx.strokeStyle=`rgba(63,240,255,${.5+.3*Math.sin(t*3)})`;cx.lineWidth=4;cx.beginPath();cx.arc(q.x,q.y,q.r,0,TAU);cx.stroke()}
 for(const[x,y]of C.def.torches||[]){cx.fillStyle=`rgba(255,170,60,${.6+.3*Math.sin(t*9+x)})`;cx.beginPath();cx.arc(x,y,6,0,TAU);cx.fill()}cx.restore()}
"""
rep("function drawLandmarkGround(g,t){const L=g.L,lm=L.lm;if(!lm)return;",D2+"function drawLandmarkGround(g,t){const L=g.L,lm=L.lm;if(L.carve){drawCarve(g,t);return}if(!lm)return;")
# the Giza mission: outside, then in through the tunnel, the chambers, the Big Void, and out under the bedrock
old_start=s.find("{id:'af1'");old_end=s.find("{id:'af2'")
blk=s[old_start:old_end]
new=("{id:'af1',cont:'af',act:7,lm:'giza',pin:'giza',site:'Giza, Egypt',era:'c. 2560 BCE',name:'The Great Pyramid',kind:'Mission',w:3000,h:5600,seed:4101,reward:340,sp:'camel',interior:'khufu',\n"
 "  brief:\"Koko's diggers are tunneling into the Great Pyramid, sure the pharaohs left a treasure nobody found. Free the caravan camels and collapse the drills outside, then go in through Al-Ma'mun's tunnel, the same way visitors enter today. Recover the history files from the chambers, find the hidden Big Void, and escape under the bedrock.\",\n"
 "  hist:[\"The Great Pyramid was built for the pharaoh Khufu around 2560 BCE. At about 146 m, it was the tallest structure built by humans for more than 3,800 years.\",\"Visitors still enter through a tunnel dug around 820 CE on the orders of the caliph al-Ma'mun, below and beside the original entrance.\",\"In 2017 the ScanPyramids team used cosmic-ray particles called muons to find a huge hidden space above the Grand Gallery, the 'Big Void'. Nobody has been inside it yet.\"],\n"
 "  stages:[[{t:'rescue',n:2,label:\"Free the caravan camels\"},{t:'destroy',n:2,kind:'relay',label:\"Collapse the drills\"}],[{t:'extract',at:[1350,2080],label:\"Enter through Al-Ma'mun's tunnel\"}],[{t:'intel',n:3,ids:['waf1a','waf1b','waf1c'],at:[[1200,3950],[1600,3040],[1330,5150]],label:\"Recover the files from the chambers\"}],[{t:'destroy',n:1,kind:'seal',at:[[1330,4320,'void']],label:\"Break into the Big Void (SONAR)\"},{t:'intel',n:1,ids:['waf1d'],at:[[1720,4300]],label:\"Scan the Big Void\"}],[{t:'extract',at:[2485,5340],label:\"Escape under the bedrock\"}]],\n"
 "  spawn:{trooper:5,eel:3,turret:2,mine:4,drone:4},inSpawn:[['trooper',1200,3500],['trooper',1200,4600],['trooper',1300,2330],['trooper',1210,5140],['trooper',2600,4500],['trooper',2480,4900],['eel',1720,3900]],\n"
 "  radio:{start:[[\"LENA\",\"Four and a half thousand years old, Fang. Please don't scratch it.\"],[\"ARI\",\"I'll be gentle.\"]],"
 "s1:[[\"MIRA\",\"Drills down. Koko's diggers went inside. Take the tunnel the caliph's workers cut around 820 CE.\"]],"
 "s2:[[\"LENA\",\"You're in. The Grand Gallery is 47 m long and almost 9 m high, and nobody is sure how they hauled the granite up it. The files are in the gallery and both chambers.\"]],"
 "s3:[[\"LENA\",\"In 2017 scientists found a hidden void above the gallery with cosmic rays. Koko's men drilled toward it. Ping the walls with SONAR.\"]],"
 "s4:[[\"MIRA\",\"Their escape tunnel starts in the Subterranean Chamber, 30 m under the bedrock. Take the Descending Passage down.\"]],"
 "win:[[\"LENA\",\"Khufu's pyramid has stood for 4,500 years. It will outlast Koko too.\"]]}},\n ")
s=s[:old_start]+new+s[old_end:]
rep(' waf1b:["History File · The Builders",',' waf1c:["History File · The King\'s Chamber","The King\'s Chamber is lined with red granite brought about 800 km down the Nile from Aswan. Above it, five stacked chambers spread the weight of the stone overhead."],\n waf1d:["History File · The Big Void","The Big Void is at least 30 m long. It was found in 2017 by measuring muons, tiny particles from space that pass through stone. Its purpose is still a mystery."],\n waf1b:["History File · The Builders",')
# interior guards, placed after the regular spawn
rep("if(i>0&&m.radio['s'+i])queueRadio(m.radio['s'+i]);","if(i===0&&m.inSpawn)for(const[k,x,y]of m.inSpawn)g.en.push(mkEnemy(k,x,y));if(i>0&&m.radio['s'+i])queueRadio(m.radio['s'+i]);")
open(p,'w',encoding='utf-8').write(s);print('pyramid ok')
