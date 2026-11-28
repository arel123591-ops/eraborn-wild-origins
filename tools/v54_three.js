/* ================= v54: regional uniforms, history pieces, realistic cages, mazes with chronology plates, relic weapons, climbing ================= */
/* uniforms: Koko hires locally kitted crews, so every theatre gets its own camouflage (never a real nation's insignia or anyone's ethnicity) */
const REGION_KIT={woodland:['#4c5a34','#2e3a20','#6e6a46','#1e2216'],jungle:['#3e5a2a','#24361a','#5e7038','#141c10'],desert:['#c8a878','#a0835a','#e2cc9e','#6e5638'],savanna:['#a89a62','#7a7040','#c8b880','#4e4628'],alpine:['#6c7062','#4a4e44','#8c907e','#2e322a'],winter:['#e6eaee','#b4bcc6','#ffffff','#7e8a96'],med:['#d2c4a6','#b2a284','#e6dcc4','#857659'],loess:['#b8a070','#8a7448','#d0bc8c','#5e4c2e'],redearth:['#b0663e','#874a2c','#c88c5e','#55341f'],volcanic:['#4c4c4a','#30302e','#6c6860','#1c1c1a'],night:['#3a3e48','#24272e','#55596a','#14161a']};
const ACT_KIT=['woodland','redearth','winter','night','jungle','desert','alpine','desert','savanna','desert','woodland','med','woodland','alpine','loess','redearth','volcanic','savanna','winter','winter'];
function regionKit(){const a=G&&G.m?G.m.act:0;return REGION_KIT[ACT_KIT[a]||'woodland']}
const KITTEX={};
function kitCamoTex(orig,kitName){const src=orig&&orig.image;if(!src)return null;const key=kitName+'|'+orig.uuid;if(KITTEX[key])return KITTEX[key];const kit=REGION_KIT[kitName];
 try{const w=Math.min(1024,src.width||1024),h=Math.min(1024,src.height||1024);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,w,h);const d=x.getImageData(0,0,w,h);
  const p=document.createElement('canvas');p.width=w;p.height=h;const px=p.getContext('2d');px.fillStyle=kit[0];px.fillRect(0,0,w,h);const r=mulberry(kitName.length*131+7);
  for(let l=1;l<4;l++)for(let i=0;i<70;i++){px.fillStyle=kit[l];px.beginPath();const cx0=r()*w,cy0=r()*h;for(let k=0;k<7;k++){const a=k/7*TAU,rr2=(.018+r()*.03)*w*(1-l*.15);px.lineTo(cx0+Math.cos(a)*rr2*(.6+r()*.8),cy0+Math.sin(a)*rr2*(.6+r()*.8))}px.closePath();px.fill()}
  const cd=px.getImageData(0,0,w,h).data,a=d.data;for(let i=0;i<a.length;i+=4){const lum=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255;const k=.28+1.05*lum;a[i]=Math.min(255,cd[i]*k);a[i+1]=Math.min(255,cd[i+1]*k);a[i+2]=Math.min(255,cd[i+2]*k)}
  x.putImageData(d,0,0);const t=new THREE.CanvasTexture(c);t.encoding=orig.encoding;t.flipY=orig.flipY;t.wrapS=orig.wrapS;t.wrapT=orig.wrapT;t.anisotropy=orig.anisotropy||4;return KITTEX[key]=t}catch(e){return KITTEX[key]=null}}

/* history pieces: an ancient scroll on a stone plinth with a floating HISTORY label */
const HPC={};
function hpTex(kind){if(HPC[kind])return HPC[kind];const t=v3TexCanvas(kind==='label'?512:512,kind==='label'?160:256,(x,W,H)=>{
 if(kind==='label'){x.fillStyle='rgba(20,14,6,.82)';x.beginPath();x.moveTo(30,10);x.lineTo(W-30,10);x.quadraticCurveTo(W-6,10,W-6,40);x.lineTo(W-6,H-40);x.quadraticCurveTo(W-6,H-10,W-30,H-10);x.lineTo(30,H-10);x.quadraticCurveTo(6,H-10,6,H-40);x.lineTo(6,40);x.quadraticCurveTo(6,10,30,10);x.fill();x.strokeStyle='#ffd84a';x.lineWidth=6;x.stroke();
  x.fillStyle='#f1dfb0';x.fillRect(34,46,70,70);x.fillStyle='#8a6a3a';x.fillRect(28,40,10,82);x.fillRect(100,40,10,82);x.strokeStyle='#7a5a30';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(46,60+i*14);x.lineTo(92,60+i*14);x.stroke()}
  x.fillStyle='#ffd84a';x.font='800 58px "Oxanium",system-ui,sans-serif';x.textBaseline='middle';x.fillText('HISTORY',132,82)}
 else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#efd9a6');g.addColorStop(1,'#d9bd84');x.fillStyle=g;x.fillRect(0,0,W,H);const r=mulberry(5);for(let i=0;i<900;i++){x.fillStyle=`rgba(120,80,30,${r()*.12})`;x.fillRect(r()*W,r()*H,2+r()*4,1+r()*3)}
  x.strokeStyle='rgba(70,45,20,.8)';x.lineWidth=3;for(let l=0;l<7;l++){const y=34+l*30;x.beginPath();let px=40;x.moveTo(px,y);while(px<W-40){const s=8+r()*16;x.moveTo(px,y+(r()-.5)*4);x.lineTo(px+s,y+(r()-.5)*6);px+=s+6+r()*8}x.stroke()}
  x.strokeStyle='rgba(150,40,30,.85)';x.lineWidth=4;x.beginPath();x.arc(W-70,H-60,26,0,TAU);x.stroke();x.beginPath();x.moveTo(W-90,H-60);x.lineTo(W-50,H-60);x.moveTo(W-70,H-80);x.lineTo(W-70,H-40);x.stroke()}});
 t.anisotropy=8;return HPC[kind]=t}
function v3HistoryPiece(secret){const T=THREE,o=new T.Group();const gold=secret?'#b48aff':'#ffd84a';
 const st=new T.Mesh(new T.CylinderGeometry(15,18,22,10),v3S('#8c8474',{rough:.9}));st.position.y=11;st.castShadow=st.receiveShadow=true;o.add(st);
 const sp=new T.Group();sp.position.y=30;sp.rotation.x=-.5;o.add(sp);o.userData.spin=sp;
 const sheet=new T.Mesh(new T.CylinderGeometry(16,16,26,20,1,true,-1.1,2.2),new T.MeshStandardMaterial({map:hpTex('sheet'),roughness:.85,side:T.DoubleSide,emissive:v3c(secret?'#2a1a40':'#3a2a10'),emissiveMap:hpTex('sheet')}));sheet.rotation.z=Math.PI/2;sp.add(sheet);
 for(const s of[-1,1]){const rl=new T.Mesh(new T.CylinderGeometry(3.6,3.6,30,12),v3S('#e8d4a0',{rough:.8}));rl.rotation.z=Math.PI/2;rl.position.set(0,Math.cos(1.1)*16,s*Math.sin(1.1)*16);sp.add(rl);for(const e of[-1,1]){const kn=new T.Mesh(v3Geo('sph'),v3S('#6a4422',{rough:.5}));kn.scale.set(3,3,3);kn.position.set(e*16,rl.position.y,rl.position.z);sp.add(kn)}}
 const lab=new T.Sprite(new T.SpriteMaterial({map:hpTex('label'),transparent:true,depthWrite:false,toneMapped:false}));lab.scale.set(64,20,1);lab.position.y=76;o.add(lab);o.userData.lab=lab;
 const gl=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:new T.Color(gold),transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));gl.scale.set(110,110,1);gl.position.y=34;o.add(gl);
 v3P(o,'cyl',gold,5,420,5,0,210,0,{basic:true,op:.16,add:true});return o}

/* realistic cage: welded steel frame, round bars, mesh roof, straw floor, a hinged door with a padlock */
function v3Cage(){const T=THREE,o=new T.Group(),W=74,H=62,D=74;const steel=v3S('#6f767c',{rough:.42,metal:.85}),dark=v3S('#3a3d40',{rough:.6,metal:.7}),rust=v3S('#7a5236',{rough:.8,metal:.4});
 v3M(o,'box',dark,W+6,5,D+6,0,2.5,0);for(let i=0;i<7;i++)v3M(o,'box',v3S(i%2?'#c8a85a':'#b8984a',{rough:1}),10+i%3*6,1.5,4,(i*13%W)-W/2+8,5.6,((i*29)%D)-D/2+6,[0,i*.7,0]);
 for(const[x,z]of[[-1,-1],[1,-1],[1,1],[-1,1]])v3M(o,'box',steel,4,H,4,x*W/2,H/2+5,z*D/2);
 for(const z of[-1,1])v3M(o,'box',steel,W,4,4,0,H+5,z*D/2);for(const x of[-1,1])v3M(o,'box',steel,4,4,D,x*W/2,H+5,0);for(const x of[-1,1])v3M(o,'box',steel,4,4,D,x*W/2,9,0);v3M(o,'box',steel,W,4,4,0,9,-D/2);
 const bar=(p,x,z)=>v3M(p,'cyl',(Math.abs(x*7+z*3)%5<1)?rust:steel,1.1,H-6,1.1,x,H/2+6,z);
 for(let i=1;i<9;i++){const u=-W/2+i*W/9;bar(o,u,-D/2);}for(let i=1;i<9;i++){const u=-D/2+i*D/9;bar(o,-W/2,u);bar(o,W/2,u)}
 for(let i=1;i<6;i++){v3M(o,'box',steel,W,1.2,1.2,0,H+5,-D/2+i*D/6);v3M(o,'box',steel,1.2,1.2,D,-W/2+i*W/6,H+5,0)}
 const door=new T.Group();door.position.set(-W/2,0,D/2);o.add(door);o.userData.door=door;v3M(door,'box',steel,W,4,3,W/2,9,0);v3M(door,'box',steel,W,4,3,W/2,H+1,0);v3M(door,'box',steel,4,H,3,W,H/2+5,0);
 for(let i=1;i<9;i++)bar(door,i*W/9,0);v3M(door,'box',v3S('#b8902c',{rough:.35,metal:.9}),7,9,4,W-3,H*.55,3.5);const sh=new T.Mesh(new T.TorusGeometry(3,.8,6,12,Math.PI),v3S('#c0c4c8',{rough:.3,metal:.95}));sh.position.set(W-3,H*.55+4.5,3.5);door.add(sh);
 o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});return o}

/* procedural relic weapons (3D display + third-person) and first-person paintings */
const RELIC_KEYS=['sunbow','qinbow','blowgun'];
function relicModel(k){const T=THREE,o=new T.Group();
 if(k==='sunbow'){const wood=v3S('#5a3418',{rough:.55}),horn=v3S('#2a1a10',{rough:.4}),gold=v3S('#e2b43a',{rough:.3,metal:.9});const lim=new T.Mesh(new T.TorusGeometry(26,1.6,8,36,Math.PI*.9),wood);lim.rotation.z=Math.PI*.55;o.add(lim);for(const s of[-1,1]){const tip=new T.Mesh(new T.TorusGeometry(5,1.3,6,10,Math.PI*.7),horn);tip.position.set(Math.cos(Math.PI*.55+(s>0?0:Math.PI*.9))*26,Math.sin(Math.PI*.55+(s>0?0:Math.PI*.9))*26,0);o.add(tip)}
  const sun=new T.Mesh(new T.CylinderGeometry(4,4,1.4,20),gold);sun.rotation.x=Math.PI/2;sun.position.set(-25.5,1,0);o.add(sun);const str=new T.Mesh(new T.CylinderGeometry(.35,.35,48,4),v3S('#e8dcc0'));str.position.set(-12,0,0);o.add(str);const ar=new T.Mesh(new T.CylinderGeometry(.6,.6,46,6),wood);ar.rotation.z=Math.PI/2;ar.position.set(-14,0,0);o.add(ar);const hd=new T.Mesh(new T.ConeGeometry(1.6,5,4),gold);hd.rotation.z=-Math.PI/2;hd.position.set(11,0,0);o.add(hd)}
 else if(k==='qinbow'){const wood=v3S('#4a2c16',{rough:.6}),bronze=v3S('#b07a3a',{rough:.35,metal:.85});v3M(o,'box',wood,40,3.6,3,0,0,0);v3M(o,'box',bronze,8,4.4,3.6,-8,-1.6,0);v3M(o,'box',bronze,2,6,1.6,-8,-5,0);const arm=new T.Mesh(new T.TorusGeometry(22,1.3,6,24,Math.PI*.5),wood);arm.rotation.set(Math.PI/2,0,Math.PI*.75);arm.position.set(16,0,0);o.add(arm);v3M(o,'cyl',v3S('#ddd0b0'),.3,40,.3,10,0,0,[Math.PI/2,0,0]);v3M(o,'cyl',bronze,.7,24,.7,4,2.4,0,[0,0,Math.PI/2])}
 else{const cane=v3S('#5e4a2a',{rough:.6}),band=v3S('#1f7a66',{rough:.5}),jade=v3S('#3fd8a0',{rough:.2,metal:.2});v3M(o,'cyl',cane,1.3,60,1.3,0,0,0,[0,0,Math.PI/2]);for(let i=0;i<5;i++)v3M(o,'cyl',band,1.6,2,1.6,-24+i*12,0,0,[0,0,Math.PI/2]);v3M(o,'cyl',jade,2.2,5,2.2,-30,0,0,[0,0,Math.PI/2])}
 o.traverse(m=>{if(m.isMesh)m.castShadow=true});return o}
function fpRelicCanvas(k){const c=document.createElement('canvas');c.width=1100;c.height=1100;const x=c.getContext('2d');if(k==='qinbow'){x.translate(-200,0)}else{x.translate(k==='sunbow'?-420:-380,k==='sunbow'?40:-20);x.scale(1.22,1.22)}const glove=(gx,gy,s)=>{const g=x.createLinearGradient(gx-80*s,gy,gx+80*s,gy+200*s);g.addColorStop(0,'#2a2c30');g.addColorStop(1,'#0e0f12');x.fillStyle=g;x.beginPath();x.ellipse(gx,gy,70*s,90*s,-.5,0,TAU);x.fill();x.fillStyle='#16181c';x.fillRect(gx-40*s,gy+40*s,140*s,400*s);x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=4;for(let i=0;i<4;i++){x.beginPath();x.moveTo(gx-50*s+i*25*s,gy-60*s);x.lineTo(gx-40*s+i*25*s,gy+20*s);x.stroke()}};
 if(k==='sunbow'){x.lineCap='round';const g=x.createLinearGradient(300,0,900,1000);g.addColorStop(0,'#7a4a22');g.addColorStop(.5,'#4a2a12');g.addColorStop(1,'#2a160a');x.strokeStyle=g;x.lineWidth=34;x.beginPath();x.moveTo(520,40);x.bezierCurveTo(820,220,860,560,760,980);x.stroke();x.strokeStyle='#e2b43a';x.lineWidth=10;x.beginPath();x.moveTo(530,46);x.bezierCurveTo(826,226,866,566,766,986);x.stroke();
  x.strokeStyle='#e8dcc0';x.lineWidth=4;x.beginPath();x.moveTo(520,40);x.lineTo(980,620);x.lineTo(760,980);x.stroke();x.strokeStyle='#5a3418';x.lineWidth=10;x.beginPath();x.moveTo(980,620);x.lineTo(470,330);x.stroke();x.fillStyle='#e2b43a';x.beginPath();x.moveTo(440,312);x.lineTo(490,326);x.lineTo(476,350);x.closePath();x.fill();
  x.fillStyle='#e2b43a';x.beginPath();x.arc(800,520,40,0,TAU);x.fill();x.fillStyle='#b8862a';x.beginPath();x.arc(800,520,24,0,TAU);x.fill();glove(810,560,1.1);glove(1000,640,1)}
 else if(k==='qinbow'){const g=x.createLinearGradient(400,400,1100,900);g.addColorStop(0,'#6a3e1e');g.addColorStop(1,'#2a160a');x.fillStyle=g;x.beginPath();x.moveTo(520,430);x.lineTo(600,400);x.lineTo(1180,880);x.lineTo(1080,990);x.closePath();x.fill();
  x.strokeStyle='#5a3418';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(250,300);x.quadraticCurveTo(560,440,880,330);x.stroke();x.strokeStyle='#ddd0b0';x.lineWidth=4;x.beginPath();x.moveTo(250,300);x.lineTo(700,560);x.lineTo(880,330);x.stroke();
  const b=x.createLinearGradient(700,500,900,700);b.addColorStop(0,'#d8a24a');b.addColorStop(1,'#7a4a1a');x.fillStyle=b;x.fillRect(700,520,150,90);x.fillRect(760,600,30,90);x.fillStyle='#e6c27a';x.fillRect(560,410,150,14);glove(980,820,1.1);glove(700,690,.9)}
 else{const g=x.createLinearGradient(300,200,1100,1000);g.addColorStop(0,'#7a6038');g.addColorStop(1,'#3a2a14');x.strokeStyle=g;x.lineWidth=44;x.lineCap='round';x.beginPath();x.moveTo(420,330);x.lineTo(1160,1000);x.stroke();x.strokeStyle='#1f7a66';x.lineWidth=50;for(let i=0;i<5;i++){const t=.15+i*.16;x.beginPath();x.moveTo(420+740*t,330+670*t);x.lineTo(420+740*(t+.02),330+670*(t+.02));x.stroke()}x.fillStyle='#3fd8a0';x.beginPath();x.arc(420,330,26,0,TAU);x.fill();glove(900,770,1);glove(1080,930,.9)}
 c.naturalWidth=c.width;c.naturalHeight=c.height;return c}

/* chronology plates and the vault: labels painted once per text */
const PLC={};
function plateLabel(txt,n){const k=n+'|'+txt;if(PLC[k])return PLC[k];const t=v3TexCanvas(512,192,(x,W,H)=>{x.fillStyle='rgba(18,12,6,.85)';x.fillRect(4,4,W-8,H-8);x.strokeStyle='#e8c46a';x.lineWidth=5;x.strokeRect(6,6,W-12,H-12);x.fillStyle='#e8c46a';x.font='800 44px "Oxanium",system-ui,sans-serif';x.textAlign='center';x.fillText(n,W/2,52);x.fillStyle='#f4ead2';x.font='600 30px system-ui,sans-serif';
 const words=txt.split(' ');let line='',y=104;for(const w of words){const tl=line?line+' '+w:w;if(x.measureText(tl).width>W-40){x.fillText(line,W/2,y);y+=36;line=w}else line=tl}x.fillText(line,W/2,y)});return PLC[k]=t}
function v3Plate(p){const T=THREE,o=new T.Group();const base=new T.Mesh(v3Geo('box'),v3S('#6a5e4c',{rough:.8}));base.scale.set(64,6,64);base.position.y=3;base.receiveShadow=true;o.add(base);
 const top=new T.Mesh(v3Geo('box'),new T.MeshStandardMaterial({color:v3c('#b8a882'),roughness:.6,emissive:v3c('#000000')}));top.scale.set(52,4,52);top.position.y=8;o.add(top);o.userData.top=top;
 const sp=new T.Sprite(new T.SpriteMaterial({map:plateLabel(p.label,p.sym),transparent:true,depthWrite:false,toneMapped:false}));sp.scale.set(52,19.5,1);sp.position.y=58;o.add(sp);return o}

/* the climbing pose rides on the jump: the shark rises up the face, crosses the top and drops down the far side */
function climbTry(g,P){const m=g.m;if(!m.climb||P.climb||P.hp<=0)return false;let best=null;
 if(m.lm==='greatwall'&&g.L.wall){let bd=1e9,bp=null;for(const p of g.L.wall.pts){const d=hyp(p[0]-P.x,p[1]-P.y);if(d<bd){bd=d;bp=p}}if(bp&&bd<GW_HALF+P.r+60){const ux=(P.x-bp[0])/(bd||1),uy=(P.y-bp[1])/(bd||1),off=GW_HALF+P.r+26;best={x1:bp[0]-ux*off,y1:bp[1]-uy*off,mx:bp[0],my:bp[1],H:GW_H}}}
 if(m.iceWall){for(const e of g.en){if(e.type!=='icewall'||e.dead)continue;const t=ICE_T+P.r;if(Math.abs(P.y-e.y)<e.half&&Math.abs(P.x-e.x)<t+70){const sd=P.x<e.x?1:-1;best={x1:e.x+sd*(t+26),y1:P.y,mx:e.x,my:P.y,H:ICE_H};break}}}
 if(!best||rockHit(g.L,best.x1,best.y1,P.r))return false;
 P.climb=Object.assign({x0:P.x,y0:P.y,t:0,T:1.2+best.H/260},best);P.vx=P.vy=0;g.banner='CLIMBING';g.bannerT=1;A.sfx('ui');return true}
function climbTick(g,P,dt){const c=P.climb;c.t+=dt;const f=clamp(c.t/c.T,0,1);const up=.55,over=.7;let z,x,y;
 if(f<up){const k=f/up;x=lerp(c.x0,c.mx+(c.x0-c.mx)*.25,k);y=lerp(c.y0,c.my+(c.y0-c.my)*.25,k);z=c.H*(k*k*(3-2*k))}
 else if(f<over){const k=(f-up)/(over-up);x=lerp(c.mx+(c.x0-c.mx)*.25,c.mx+(c.x1-c.mx)*.25,k);y=lerp(c.my+(c.y0-c.my)*.25,c.my+(c.y1-c.my)*.25,k);z=c.H+18*Math.sin(k*Math.PI)}
 else{const k=(f-over)/(1-over);x=lerp(c.mx+(c.x1-c.mx)*.25,c.x1,k);y=lerp(c.my+(c.y1-c.my)*.25,c.y1,k);z=c.H*(1-k*k)}
 P.x=x;P.y=y;P.z=z;P.vz=0;P.vx=P.vy=0;if(f>=1){P.climb=null;P.z=0}}
function climbHint(g,P){if(!g.m.climb||P.climb||g.t-(g.chT||-9)<4)return;let near=false;
 if(g.m.lm==='greatwall'&&g.L.wall){for(const p of g.L.wall.pts){if(hyp(p[0]-P.x,p[1]-P.y)<GW_HALF+P.r+50){near=true;break}}}
 if(!near&&g.m.iceWall)for(const e of g.en){if(e.type==='icewall'&&!e.dead&&Math.abs(P.y-e.y)<e.half&&Math.abs(P.x-e.x)<ICE_T+P.r+60){near=true;break}}
 if(near){g.chT=g.t;g.banner=I.touch?'TAP JUMP TO CLIMB':'PRESS SPACE TO CLIMB';g.bannerT=1.6}}
const GW_HALF=130,GW_H=350,ICE_T=110,ICE_H=900;

/* maze: a recursive-backtracker labyrinth of rock-cut corridors (deterministic per site) */
function mazeRooms(o){const r=mulberry(o.seed),C=o.cols,R=o.rows,vis=new Array(C*R).fill(false),edges=[];const st=[o.entry];vis[o.entry[1]*C+o.entry[0]]=true;
 while(st.length){const[cx,cy]=st[st.length-1];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>[cx+dx,cy+dy]).filter(([x,y])=>x>=0&&y>=0&&x<C&&y<R&&!vis[y*C+x]);if(!nb.length){st.pop();continue}const nx=nb[Math.floor(r()*nb.length)];vis[nx[1]*C+nx[0]]=true;edges.push([[cx,cy],nx]);st.push(nx)}
 const ctr=(x,y)=>[o.x0+(x+.5)*o.cell,o.y0+(y+.5)*o.cell],h=o.w/2,out=[];
 for(const[a,b]of edges){const[ax,ay]=ctr(a[0],a[1]),[bx,by]=ctr(b[0],b[1]);out.push(Object.assign({id:o.id+out.length,n:o.n,x0:Math.min(ax,bx)-h,y0:Math.min(ay,by)-h,x1:Math.max(ax,bx)+h,y1:Math.max(ay,by)+h,c:o.c,maze:1},o.style||{}))}return out}

function puzzleTick(g,dt){const L=g.L,C=L.carve;if(!C||!C.def.puzzle)return;const Z=C.def.puzzle,P=g.P;const pz=g.puz||(g.puz={next:0,lit:[],on:-1,done:!!C.open[Z.vault]});
 const room=carveRoomAt(L,P.x,P.y,0);if(room&&room.id===Z.room&&!g.puzHint){g.puzHint=1;queueRadio([["LENA",Z.hint]])}
 if(pz.done){const R=Z.relic;if(R&&!g.relicGot&&hyp(R.x-P.x,R.y-P.y)<46){g.relicGot=true;relicGrant(g,R.k)}return}
 let on=-1;Z.plates.forEach((p,i)=>{if(hyp(p[0]-P.x,p[1]-P.y)<34)on=i});
 if(on>=0&&on!==pz.on&&!pz.lit.includes(on)){const ord=Z.order[on];if(ord===pz.next){pz.lit.push(on);pz.next++;A.sfx('intel');txt(g,P.x,P.y-50,'✔','#ffd84a');
   if(pz.next>=Z.plates.length){pz.done=true;C.open[Z.vault]=true;g.banner='SECRET ROOM OPEN';g.bannerT=2.6;A.sfx('win');queueRadio([["MIRA","Right order! The stone door is sliding open."]])}}
  else{pz.lit=[];pz.next=0;g.banner='WRONG ORDER · THE PLATES RESET';g.bannerT=2;A.sfx('hurt');shake(4)}}
 pz.on=on}
function relicGrant(g,k){const w=WPN[k];if(!w)return;S.relics=S.relics||{};const fresh=!S.relics[k];S.relics[k]=true;persist();try{selectWeapon(k)}catch(_){}g.banner='NEW WEAPON · '+w.name;g.bannerT=2.8;A.sfx('medal');if(fresh)toast('New weapon · '+w.name,w.desc);queueRadio([["LENA",w.desc]])}
