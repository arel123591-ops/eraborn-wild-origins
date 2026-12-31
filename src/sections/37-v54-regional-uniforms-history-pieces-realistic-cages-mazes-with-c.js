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
  x.save();x.translate(68,78);x.scale(2.5,2.5);archive70Icon(x);x.restore();
  x.fillStyle='#ffd84a';x.font='800 58px "Oxanium",system-ui,sans-serif';x.textBaseline='middle';x.fillText('HISTORY',132,82)}
 else{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#efd9a6');g.addColorStop(1,'#d9bd84');x.fillStyle=g;x.fillRect(0,0,W,H);const r=mulberry(5);for(let i=0;i<900;i++){x.fillStyle=`rgba(120,80,30,${r()*.12})`;x.fillRect(r()*W,r()*H,2+r()*4,1+r()*3)}
  x.strokeStyle='rgba(70,45,20,.8)';x.lineWidth=3;for(let l=0;l<7;l++){const y=34+l*30;x.beginPath();let px=40;x.moveTo(px,y);while(px<W-40){const s=8+r()*16;x.moveTo(px,y+(r()-.5)*4);x.lineTo(px+s,y+(r()-.5)*6);px+=s+6+r()*8}x.stroke()}
  x.strokeStyle='rgba(150,40,30,.85)';x.lineWidth=4;x.beginPath();x.arc(W-70,H-60,26,0,TAU);x.stroke();x.beginPath();x.moveTo(W-90,H-60);x.lineTo(W-50,H-60);x.moveTo(W-70,H-80);x.lineTo(W-70,H-40);x.stroke()}});
 t.anisotropy=v3Aniso(8,8);return HPC[kind]=t}
function v3HistoryPieceOld(secret){const T=THREE,o=new T.Group();const gold=secret?'#b48aff':'#ffd84a';
 const st=new T.Mesh(new T.CylinderGeometry(15,18,22,10),v3S('#8c8474',{rough:.9}));st.position.y=11;st.castShadow=st.receiveShadow=true;o.add(st);
 const sp=new T.Group();sp.position.y=30;sp.rotation.x=-.5;o.add(sp);o.userData.spin=sp;
 const sheet=new T.Mesh(new T.CylinderGeometry(16,16,26,20,1,true,-1.1,2.2),new T.MeshStandardMaterial({map:hpTex('sheet'),roughness:.85,side:T.DoubleSide,emissive:v3c(secret?'#2a1a40':'#3a2a10'),emissiveMap:hpTex('sheet')}));sheet.rotation.z=Math.PI/2;sp.add(sheet);
 for(const s of[-1,1]){const rl=new T.Mesh(new T.CylinderGeometry(3.6,3.6,30,12),v3S('#e8d4a0',{rough:.8}));rl.rotation.z=Math.PI/2;rl.position.set(0,Math.cos(1.1)*16,s*Math.sin(1.1)*16);sp.add(rl);for(const e of[-1,1]){const kn=new T.Mesh(v3Geo('sph'),v3S('#6a4422',{rough:.5}));kn.scale.set(3,3,3);kn.position.set(e*16,rl.position.y,rl.position.z);sp.add(kn)}}
 const lab=new T.Sprite(new T.SpriteMaterial({map:hpTex('label'),transparent:true,depthWrite:false,toneMapped:false}));lab.scale.set(64,20,1);lab.position.y=76;o.add(lab);o.userData.lab=lab;
 const gl=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:new T.Color(gold),transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));gl.scale.set(110,110,1);gl.position.y=34;o.add(gl);
 v3P(o,'cyl',gold,5,420,5,0,210,0,{basic:true,op:.16,add:true});return o}

/* realistic cage: welded steel frame, round bars, mesh roof, straw floor, a hinged door with a padlock */
/* Boss-arena supply cache (v3): a wooden ammo crate instead of a flat box - plank body with dark seams, corner battens,
   two steel straps and rope handles under the dark lid rim. Same footprint (36x22x26) and the same yellow 'ready' strip
   (userData.lid, hidden while the cache refills), so gameplay and the refill cue are unchanged. */
function v3SupplyCache(){const T=THREE,o=new T.Group();const wood={rough:.86},seam='#2c2214',post='#4a3b22',steel={rough:.42,metal:.75};
 v3P(o,'box','#6a5634',36,22,26,0,11,0,wood);
 for(const y of[7.4,14.6]){for(const z of[-13.15,13.15])v3P(o,'box',seam,35.2,.7,.4,0,y,z,wood);for(const x of[-18.15,18.15])v3P(o,'box',seam,.4,.7,25.2,x,y,0,wood)}
 for(const x of[-16.9,16.9])for(const z of[-11.9,11.9])v3P(o,'box',post,3.4,22.4,3.4,x,11.2,z,wood);
 for(const x of[-8.5,8.5])v3P(o,'box','#3c4044',2.2,22.5,26.7,x,11.2,0,steel);
 for(const x of[-18.5,18.5])v3P(o,'box','#2b2a26',.9,1.8,8,x,15.5,0,{rough:.95});
 v3P(o,'box','#3a3220',38,3,28,0,22,0,wood);
 const lid=new T.Group();v3P(lid,'box','#ffcf3a',30,3,6,0,0,0,{basic:true});lid.position.y=25;o.add(lid);o.userData.lid=lid;return o}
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
const RELIC_KEYS=['sunbow','qinbow','blowgun','pilum'];
function relicModel(k){const T=THREE,o=new T.Group();
 if(k==='sunbow'){const wood=v3S('#5a3418',{rough:.55}),horn=v3S('#2a1a10',{rough:.4}),gold=v3S('#e2b43a',{rough:.3,metal:.9});const lim=new T.Mesh(new T.TorusGeometry(26,1.6,8,36,Math.PI*.9),wood);lim.rotation.z=Math.PI*.55;o.add(lim);for(const s of[-1,1]){const tip=new T.Mesh(new T.TorusGeometry(5,1.3,6,10,Math.PI*.7),horn);tip.position.set(Math.cos(Math.PI*.55+(s>0?0:Math.PI*.9))*26,Math.sin(Math.PI*.55+(s>0?0:Math.PI*.9))*26,0);o.add(tip)}
  const sun=new T.Mesh(new T.CylinderGeometry(4,4,1.4,20),gold);sun.rotation.x=Math.PI/2;sun.position.set(-25.5,1,0);o.add(sun);const str=new T.Mesh(new T.CylinderGeometry(.35,.35,48,4),v3S('#e8dcc0'));str.position.set(-12,0,0);o.add(str);const ar=new T.Mesh(new T.CylinderGeometry(.6,.6,46,6),wood);ar.rotation.z=Math.PI/2;ar.position.set(-14,0,0);o.add(ar);const hd=new T.Mesh(new T.ConeGeometry(1.6,5,4),gold);hd.rotation.z=-Math.PI/2;hd.position.set(11,0,0);o.add(hd)}
 else if(k==='qinbow'){const wood=v3S('#4a2c16',{rough:.6}),bronze=v3S('#b07a3a',{rough:.35,metal:.85});v3M(o,'box',wood,40,3.6,3,0,0,0);v3M(o,'box',bronze,8,4.4,3.6,-8,-1.6,0);v3M(o,'box',bronze,2,6,1.6,-8,-5,0);const arm=new T.Mesh(new T.TorusGeometry(22,1.3,6,24,Math.PI*.5),wood);arm.rotation.set(Math.PI/2,0,Math.PI*.75);arm.position.set(16,0,0);o.add(arm);v3M(o,'cyl',v3S('#ddd0b0'),.3,40,.3,10,0,0,[Math.PI/2,0,0]);v3M(o,'cyl',bronze,.7,24,.7,4,2.4,0,[0,0,Math.PI/2])}
 else if(k==='pilum'){const wood=v3S('#6a4a2a',{rough:.6}),iron=v3S('#8a9298',{rough:.35,metal:.9}),lead=v3S('#4a4e52',{rough:.5,metal:.6});v3M(o,'cyl',wood,1.2,34,1.2,6,0,0,[0,0,Math.PI/2]);v3M(o,'cyl',iron,.55,26,.55,-24,0,0,[0,0,Math.PI/2]);v3M(o,'sph',lead,2.4,2.4,2.4,-11,0,0);v3M(o,'cyl',iron,1.5,2,1.5,-9,0,0,[0,0,Math.PI/2]);v3M(o,'cone',iron,1.4,5,1.4,-39.5,0,0,[0,0,Math.PI/2])}
 else{const cane=v3S('#5e4a2a',{rough:.6}),band=v3S('#1f7a66',{rough:.5}),jade=v3S('#3fd8a0',{rough:.2,metal:.2});v3M(o,'cyl',cane,1.3,60,1.3,0,0,0,[0,0,Math.PI/2]);for(let i=0;i<5;i++)v3M(o,'cyl',band,1.6,2,1.6,-24+i*12,0,0,[0,0,Math.PI/2]);v3M(o,'cyl',jade,2.2,5,2.2,-30,0,0,[0,0,Math.PI/2])}
 o.traverse(m=>{if(m.isMesh)m.castShadow=true});return o}
function fpRelicCanvas(k){const c=document.createElement('canvas');c.width=1100;c.height=1100;const x=c.getContext('2d');if(k==='qinbow'){x.translate(-200,0)}else{x.translate(k==='sunbow'?-420:-380,k==='sunbow'?40:-20);x.scale(1.22,1.22)}const glove=(gx,gy,s)=>{const g=x.createLinearGradient(gx-80*s,gy,gx+80*s,gy+200*s);g.addColorStop(0,'#2a2c30');g.addColorStop(1,'#0e0f12');x.fillStyle=g;x.beginPath();x.ellipse(gx,gy,70*s,90*s,-.5,0,TAU);x.fill();x.fillStyle='#16181c';x.fillRect(gx-40*s,gy+40*s,140*s,400*s);x.strokeStyle='rgba(255,255,255,.08)';x.lineWidth=4;for(let i=0;i<4;i++){x.beginPath();x.moveTo(gx-50*s+i*25*s,gy-60*s);x.lineTo(gx-40*s+i*25*s,gy+20*s);x.stroke()}};
 if(k==='sunbow'){x.lineCap='round';const g=x.createLinearGradient(300,0,900,1000);g.addColorStop(0,'#7a4a22');g.addColorStop(.5,'#4a2a12');g.addColorStop(1,'#2a160a');x.strokeStyle=g;x.lineWidth=34;x.beginPath();x.moveTo(520,40);x.bezierCurveTo(820,220,860,560,760,980);x.stroke();x.strokeStyle='#e2b43a';x.lineWidth=10;x.beginPath();x.moveTo(530,46);x.bezierCurveTo(826,226,866,566,766,986);x.stroke();
  x.strokeStyle='#e8dcc0';x.lineWidth=4;x.beginPath();x.moveTo(520,40);x.lineTo(980,620);x.lineTo(760,980);x.stroke();x.strokeStyle='#5a3418';x.lineWidth=10;x.beginPath();x.moveTo(980,620);x.lineTo(470,330);x.stroke();x.fillStyle='#e2b43a';x.beginPath();x.moveTo(440,312);x.lineTo(490,326);x.lineTo(476,350);x.closePath();x.fill();
  x.fillStyle='#e2b43a';x.beginPath();x.arc(800,520,40,0,TAU);x.fill();x.fillStyle='#b8862a';x.beginPath();x.arc(800,520,24,0,TAU);x.fill();glove(810,560,1.1);glove(1000,640,1)}
 else if(k==='qinbow'){const g=x.createLinearGradient(400,400,1100,900);g.addColorStop(0,'#6a3e1e');g.addColorStop(1,'#2a160a');x.fillStyle=g;x.beginPath();x.moveTo(520,430);x.lineTo(600,400);x.lineTo(1180,880);x.lineTo(1080,990);x.closePath();x.fill();
  x.strokeStyle='#5a3418';x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(250,300);x.quadraticCurveTo(560,440,880,330);x.stroke();x.strokeStyle='#ddd0b0';x.lineWidth=4;x.beginPath();x.moveTo(250,300);x.lineTo(700,560);x.lineTo(880,330);x.stroke();
  const b=x.createLinearGradient(700,500,900,700);b.addColorStop(0,'#d8a24a');b.addColorStop(1,'#7a4a1a');x.fillStyle=b;x.fillRect(700,520,150,90);x.fillRect(760,600,30,90);x.fillStyle='#e6c27a';x.fillRect(560,410,150,14);glove(980,820,1.1);glove(700,690,.9)}
 else if(k==='pilum'){x.lineCap='round';const w=x.createLinearGradient(640,560,1180,1050);w.addColorStop(0,'#8a6038');w.addColorStop(1,'#3a2410');x.strokeStyle=w;x.lineWidth=30;x.beginPath();x.moveTo(650,570);x.lineTo(1180,1050);x.stroke();
  const ir=x.createLinearGradient(380,320,650,570);ir.addColorStop(0,'#dfe6ea');ir.addColorStop(1,'#6a7278');x.strokeStyle=ir;x.lineWidth=12;x.beginPath();x.moveTo(392,332);x.lineTo(650,570);x.stroke();x.fillStyle='#c8d0d6';x.beginPath();x.moveTo(350,292);x.lineTo(408,326);x.lineTo(386,350);x.closePath();x.fill();
  x.fillStyle='#4a4e52';x.beginPath();x.arc(650,570,24,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.arc(643,562,8,0,TAU);x.fill();x.strokeStyle='#2a1a0c';x.lineWidth=34;for(const t of[.08,.12])x.beginPath(),x.moveTo(650+530*t,570+480*t),x.lineTo(650+530*(t+.015),570+480*(t+.015)),x.stroke();glove(930,830,1);glove(1100,990,.9)}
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
/* v66 falls: a drop of more than ~4 m (180 u) hurts, mildly, capped (8 m wall walkway -> 20) */
function fallLand(g,P,drop){P.fz0=P.z;if(!(drop>180)||g.winT>0||P.hp<=0)return;const dmg=Math.min(45,(drop-180)*.12);const inv=P.inv;P.inv=0;hurtPlayer(dmg);if(P.inv<inv)P.inv=inv;txt(g,P.x,P.y-40,'HARD LANDING','#ff9a5a')}
/* crouched on a roof or wall you stop at the edge instead of stepping off */
function edgeStop(g,P,ox,oy){if(!P.crouchOn||(P.vz||0)>0)return;const z=P.z||0;if(z<DSTEP)return;const m=(P.r||16)*.3;if(deckFloor(g.L,ox,oy,z,m)<z-2)return;if(deckFloor(g.L,P.x,P.y,z,-m)<z-DSTEP){P.x=ox;P.y=oy;P.vx*=.2;P.vy*=.2}}
function ladderTry(g,P){const AC=g.L.access;if(!g.v3||!AC||!AC.length)return false;const z=P.z||0;for(const q of AC){const T=.7+q.top/190;
  if(z<DSTEP+2&&hyp(P.x-q.bx,P.y-q.by)<52){P.climb={x0:P.x,y0:P.y,t:0,T,x1:q.lx,y1:q.ly,mx:q.ex,my:q.ey,H:q.top+(q.over||22),z0:z,zEnd:q.top,mf:1};P.vx=P.vy=0;g.banner='CLIMBING';g.bannerT=.8;A.sfx('ui');return true}
  if(Math.abs(z-q.top)<DSTEP+2&&hyp(P.x-q.lx,P.y-q.ly)<58){P.climb={x0:P.x,y0:P.y,t:0,T,x1:q.bx,y1:q.by,mx:q.ex,my:q.ey,H:q.top+(q.over||22),z0:z,zEnd:0,mf:1};P.vx=P.vy=0;g.banner='CLIMBING DOWN';g.bannerT=.8;A.sfx('ui');return true}}return false}
/* grapple: the best anchor ahead (within ~15 m, above you, clear line); pulls you up and over onto the top */
function hookPick(g,P){const A=g.L.anchors;if(!A||!A.length||P.climb||!g.v3)return null;const z=P.z||0,yaw=g.yaw||0;let best=null,bs=1e9;
 for(const a of A){if(a.z<z+30)continue;const dx=a.x-P.x,dy=a.y-P.y,d=hyp(dx,dy);if(d>700||d<24)continue;const da=Math.abs(angDiff(Math.atan2(dy,dx),yaw));if(da>.75)continue;
  let ok=true;const n=Math.ceil(d/24);for(let i=1;i<n;i++){const f=i/n;if(d*(1-f)<48)break;const h=z+42+(a.z-z-42)*f;if(shotBlock(g,P.x+dx*f,P.y+dy*f,2,h)){ok=false;break}}if(!ok)continue;
  const sc=d*(1+da*2);if(sc<bs){bs=sc;best=a}}return best}
function doHook(){const g=G;if(!g||mode!=='play'||g.snipe||g.mini||g.car170)return;const P=g.P;if(P.hp<=0||P.climb)return;const a=hookPick(g,P);
 if(!a){g.banner=g.L.anchors&&g.L.anchors.length?'NO ANCHOR IN REACH':'NOTHING TO HOOK HERE';g.bannerT=.8;A.sfx('ui');return}
 const d=hyp(a.x-P.x,a.y-P.y);P.climb={x0:P.x,y0:P.y,t:0,T:.5+d/700+(a.z-(P.z||0))/650,x1:a.lx,y1:a.ly,mx:a.x,my:a.y,H:a.z+(a.over||22),z0:P.z||0,zEnd:a.z,mf:1,rope:a};P.vx=P.vy=0;P.crouchOn=false;A.sfx('dash');g.banner='GRAPPLE';g.bannerT=.6}
function climbTry(g,P){if(!P.climb&&P.hp>0&&ladderTry(g,P))return true;const m=g.m;if(!m.climb||P.climb||P.hp<=0)return false;let best=null;
 if(m.lm==='greatwall'&&g.L.wall&&g.v3){/* 3D: use the ladders, the gate stairs or the grapple */}
 else if(m.lm==='greatwall'&&g.L.wall){let bd=1e9,bp=null;for(const p of g.L.wall.pts){const d=hyp(p[0]-P.x,p[1]-P.y);if(d<bd){bd=d;bp=p}}if(bp&&bd<GW_HALF+P.r+60){const ux=(P.x-bp[0])/(bd||1),uy=(P.y-bp[1])/(bd||1),off=GW_HALF+P.r+26;best={x1:bp[0]-ux*off,y1:bp[1]-uy*off,mx:bp[0],my:bp[1],H:GW_H}}}
 if(m.iceWall){for(const e of g.en){if(e.type!=='icewall'||e.dead)continue;const t=ICE_T+P.r;if(Math.abs(P.y-e.y)<e.half&&Math.abs(P.x-e.x)<t+70){const sd=P.x<e.x?1:-1;best={x1:e.x+sd*(t+26),y1:P.y,mx:e.x,my:P.y,H:ICE_H};break}}}
 if(!best||(!best.zEnd&&rockHit(g.L,best.x1,best.y1,P.r)))return false;
 P.climb=Object.assign({x0:P.x,y0:P.y,t:0,T:1.2+best.H/260,z0:P.z||0},best);P.vx=P.vy=0;g.banner='CLIMBING';g.bannerT=1;A.sfx('ui');return true}
function climbTick(g,P,dt){const c=P.climb;c.t+=dt;const f=clamp(c.t/c.T,0,1);const up=.55,over=.7,z0=c.z0||0,ze=c.zEnd||0,w=c.mf?0:.25;let z,x,y;
 if(f<up){const k=f/up;x=lerp(c.x0,c.mx+(c.x0-c.mx)*w,k);y=lerp(c.y0,c.my+(c.y0-c.my)*w,k);z=z0+(c.H-z0)*(k*k*(3-2*k))}
 else if(f<over){const k=(f-up)/(over-up);x=lerp(c.mx+(c.x0-c.mx)*w,c.mx+(c.x1-c.mx)*w,k);y=lerp(c.my+(c.y0-c.my)*w,c.my+(c.y1-c.my)*w,k);z=c.H+18*Math.sin(k*Math.PI)}
 else{const k=(f-over)/(1-over);x=lerp(c.mx+(c.x1-c.mx)*w,c.x1,k);y=lerp(c.my+(c.y1-c.my)*w,c.y1,k);z=c.H+(ze-c.H)*(k*k)}
 P.x=x;P.y=y;P.z=z;P.vz=0;P.vx=P.vy=0;if(f>=1){P.climb=null;P.z=ze;P.fz0=ze}}
function climbHint(g,P){if(P.climb||g.t-(g.chT||-9)<4)return;if(g.v3&&g.L.access&&g.L.access.length){const z=P.z||0;for(const q of g.L.access){const up=z<DSTEP+2&&hyp(P.x-q.bx,P.y-q.by)<70,dn=Math.abs(z-q.top)<DSTEP+2&&hyp(P.x-q.lx,P.y-q.ly)<70;if(up||dn){g.chT=g.t;g.banner=(I.touch?'TAP JUMP':'PRESS SPACE')+(up?' TO CLIMB THE LADDER':' TO CLIMB DOWN');g.bannerT=1.6;return}}}
 if(!g.m.climb)return;let near=false;
 if(g.m.lm==='greatwall'&&g.L.wall&&!g.v3){for(const p of g.L.wall.pts){if(hyp(p[0]-P.x,p[1]-P.y)<GW_HALF+P.r+50){near=true;break}}}
 if(!near&&g.m.iceWall)for(const e of g.en){if(e.type==='icewall'&&!e.dead&&Math.abs(P.y-e.y)<e.half&&Math.abs(P.x-e.x)<ICE_T+P.r+60){near=true;break}}
 if(near){g.chT=g.t;g.banner=I.touch?'TAP JUMP TO CLIMB':'PRESS SPACE TO CLIMB';g.bannerT=1.6}}
const GW_HALF=130,GW_H=350,ICE_T=110,ICE_H=900,GW_GAP=38;
/* v66 Great Wall access: a stone stair out from the wall beside each gate tower, three wooden ladders, grapple anchors.
   Deterministic from the wall itself, cached on L.wall. */
function gwLayout(W,L){if(W.lay)return W.lay;const pts=W.pts,inMap=(x,y)=>x>80&&y>80&&x<L.w-80&&y<L.h-80,
  dirAt=i=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];return Math.atan2(b[1]-a[1],b[0]-a[0])},
  TW=W.towers.map(p=>{const i=W.raw.indexOf(p),a=W.raw[Math.max(0,i-1)],b=W.raw[Math.min(W.raw.length-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]);return{x:p[0],y:p[1],c:Math.cos(an),s:Math.sin(an)}}),
  inTower=(x,y,pad)=>TW.some(t=>{const dx=x-t.x,dy=y-t.y;return Math.abs(dx*t.c+dy*t.s)<150+pad&&Math.abs(-dx*t.s+dy*t.c)<150+pad}),
  gap=(x,y,list,d)=>list.every(q=>hyp((q.tx??q.ex??q.x)-x,(q.ty??q.ey??q.y)-y)>d);
 const lay={stairs:[],ladders:[],anchors:[]};
 /* wall points clear of the towers on both sides: the midpoints between towers */
 const free=[];for(let j=4;j<pts.length-4;j++){const c=pts[j],an=dirAt(j),cu=Math.cos(an),su=Math.sin(an);if(!inTower(c[0],c[1],16))free.push(j)}
 const clearStair=(T,nx,ny,w)=>{for(let l=10;l<=520;l+=20)for(const o of[-w/2,0,w/2]){const x=T[0]+nx*l-ny*o,y=T[1]+ny*l+nx*o;if(!inMap(x,y)||inTower(x,y,4))return false;if(l>30&&pts.some(q=>hyp(q[0]-x,q[1]-y)<GW_HALF+12))return false}return true};
 /* up to three stone stairs, spread along the wall, each straight out from the wall face */
 for(const j of free){if(lay.stairs.length>=3)break;const c=pts[j];if(!gap(c[0],c[1],lay.stairs,700))continue;const an=dirAt(j),nx=-Math.sin(an),ny=Math.cos(an);
  for(const sd of[1,-1]){const T=[c[0]+nx*sd*GW_HALF,c[1]+ny*sd*GW_HALF];if(!clearStair(T,nx*sd,ny*sd,50))continue;lay.stairs.push({x:T[0]+nx*sd*260,y:T[1]+ny*sd*260,w:50,len:520,a:sd>0?an:an+Math.PI,t0:GW_H,t1:0,col:'#857d6c',tx:T[0],ty:T[1],sd,abs:1});break}}
 /* wooden ladders at other free points, alternating sides */
 let side=1;for(const j of free){if(lay.ladders.length>=3)break;const c=pts[j];if(!gap(c[0],c[1],lay.stairs,360)||!gap(c[0],c[1],lay.ladders,600))continue;const an=dirAt(j),nx=-Math.sin(an),ny=Math.cos(an);
  let sd=side;if(!inMap(c[0]+nx*sd*220,c[1]+ny*sd*220))sd=-sd;if(!inMap(c[0]+nx*sd*220,c[1]+ny*sd*220))continue;side=-side;
  lay.ladders.push({bx:c[0]+nx*sd*(GW_HALF+30),by:c[1]+ny*sd*(GW_HALF+30),ex:c[0]+nx*sd*(GW_HALF-2),ey:c[1]+ny*sd*(GW_HALF-2),lx:c[0]+nx*sd*55,ly:c[1]+ny*sd*55,top:GW_H,over:56,col:'#6a4a2a',sd,abs:1})}
 /* grapple anchors on the walkway edge, both sides, every free stretch not used by a stair or ladder */
 for(const j of free){const c=pts[j];if(!gap(c[0],c[1],lay.anchors,330)||!gap(c[0],c[1],lay.stairs,200)||!gap(c[0],c[1],lay.ladders,200))continue;const an=dirAt(j),nx=-Math.sin(an),ny=Math.cos(an);
  for(const sd of[1,-1])lay.anchors.push({x:c[0]+nx*sd*(GW_HALF-4),y:c[1]+ny*sd*(GW_HALF-4),z:GW_H,lx:c[0]+nx*sd*50,ly:c[1]+ny*sd*50,over:56,sd,abs:1})}
 return W.lay=lay}
/* where the parapet is cut: stair tops and ladder tops */
function gwGaps(W){const l=W.lay;if(!l)return[];if(!W.gaps)W.gaps=l.stairs.map(q=>({x:q.tx,y:q.ty,sd:q.sd})).concat(l.ladders.map(q=>({x:q.ex,y:q.ey,sd:q.sd})));return W.gaps}
/* v66 ways up per landmark (local coordinates unless abs): ladders {bx,by base, ex,ey wall edge, lx,ly landing, top},
   stairs {x,y,w,len,a,t0,t1} (walkable ramp + stepped model), anchors {x,y,z edge, lx,ly landing} for the grapple, props (scaffold boxes) */
const LMACCESS={
 greatwall(L){const l=gwLayout(L.wall,L);return{ladders:l.ladders,stairs:l.stairs,anchors:l.anchors}},
 timbuktu(){return{ladders:[{bx:150,by:148,ex:150,ey:121,lx:150,ly:92,top:52,col:'#6a4a2a'}],anchors:[{x:-300,y:119,z:52,lx:-300,ly:90},{x:250,y:-179,z:52,lx:250,ly:-150},{x:-20,y:29,z:66,lx:-20,ly:0}]}},
 vostok(){return{ladders:[{bx:-250,by:88,ex:-250,ey:61,lx:-250,ly:30,top:66,col:'#9aa4ae'}],anchors:[{x:-350,y:59,z:66,lx:-350,ly:30}]}},
 pole(){return{stairs:[{x:240,y:-35,w:50,len:160,a:0,t0:96,t1:0,col:'#6a7480'}],anchors:[{x:360,y:-116,z:96,lx:360,ly:-140}]}},
 normandy(){return{stairs:[{x:-520,y:-212,w:60,len:100,a:0,t0:0,t1:52,col:'#6b5e48'}],anchors:[{x:-470,y:-79,z:52,lx:-470,ly:-100}]}},
 angkor(){const st=[];const T=[[230,44,0,60],[165,88,44,64],[105,138,88,58]];for(const[e,h,f,L2]of T)for(let k=0;k<4;k++){const th=k*Math.PI/2,dx=Math.cos(th),dy=Math.sin(th);st.push({x:dx*(e+L2/2),y:dy*(e+L2/2),w:40,len:L2,a:th-Math.PI/2,t0:h,t1:f,col:'#b2aa96'})}return{stairs:st}},
 endurance(){const a=-.25,ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,bx=2+ux*-60+nx*34,by=uy*-60+ny*34;return{stairs:[{x:bx+nx*60,y:by+ny*60,w:22,len:120,a,t0:38.3-60*Math.sin(.1),t1:0,col:'#7a5a38'}],anchors:[{x:2+ux*80+nx*33,y:uy*80+ny*33,z:38.3+80*Math.sin(.1),lx:2+ux*80+nx*10,ly:uy*80+ny*10}]}},
 colosseum(){const lad=[],props=[],anc=[];for(const sd of[1,-1]){const x0=sd*COL.A0;lad.push({bx:x0-sd*38,by:0,ex:x0-sd*2,ey:0,lx:x0+sd*42,ly:0,top:180,col:'#6a4a2a'});
   for(const dy of[-34,34])for(const dx of[-30,0])props.push({w:6,h:196,d:6,x:x0-sd*(8-dx),y:dy,z:0,col:'#7a5a36'});props.push({w:46,h:5,d:76,x:x0-sd*23,y:0,z:178,col:'#8a6a42'},{w:46,h:4,d:76,x:x0-sd*23,y:0,z:90,col:'#8a6a42'})}
   for(const t of[.30,.62,.86])for(let k=0;k<4;k++){const th=k*Math.PI/2+Math.PI/4,[a,b]=colAB(t),[a2,b2]=colAB(t+.025);anc.push({x:a*Math.cos(th),y:b*Math.sin(th),z:colCav(t+.002),lx:a2*Math.cos(th),ly:b2*Math.sin(th)})}
   return{ladders:lad,props,anchors:anc}}
};
/* v66 walkable blocks per landmark, in the same local coordinates and heights as v3Landmark builds them */
const LMDECKS={
 greatwall(L){const W=L.wall;gwLayout(W,L);const out=[],H=GW_H,Wd=GW_HALF*2,TH=H+170,gates=W.gates,gap=p=>gates.some(q=>hyp(q[0]-p[0],q[1]-p[1])<70),
   push=(a,b)=>{const an=Math.atan2(b[1]-a[1],b[0]-a[0]),ln=hyp(b[0]-a[0],b[1]-a[1])+3,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,nx=-Math.sin(an),ny=Math.cos(an),cu=Math.cos(an),su=Math.sin(an);
    out.push(mkDeck(mx,my,ln,Wd,H,an,{abs:1}));
    for(const o of[-1,1]){/* parapet, with a gap where a stair or ladder comes over it */let u0=-ln/2;const cuts=[];for(const q of gwGaps(W))if(q.sd===o){const t=(q.x-mx)*cu+(q.y-my)*su,v=(q.x-mx)*nx+(q.y-my)*ny;if(Math.abs(t)<ln/2+40&&Math.abs(v-o*GW_HALF)<60)cuts.push(t)}cuts.sort((p,q)=>p-q);
     const seg=(t0,t1)=>{if(t1-t0<4)return;const c=(t0+t1)/2;out.push(mkDeck(mx+cu*c+nx*o*(Wd/2-10),my+su*c+ny*o*(Wd/2-10),t1-t0,20,H+(o<0?28:42),an,{abs:1}))};
     for(const t of cuts){seg(u0,t-GW_GAP);u0=t+GW_GAP}seg(u0,ln/2)}};
   /* merge the wall's 22-unit pieces into straight runs between gates (same footprint as the drawn pieces) */
   let run=null;for(let i=0;i<W.pts.length-1;i++){const p=W.pts[i],q=W.pts[i+1];if(gap(p)||gap(q)){if(run){push(run[0],run[1]);run=null}continue}
    if(run){const a0=Math.atan2(run[1][1]-run[0][1],run[1][0]-run[0][0]),a1=Math.atan2(q[1]-p[1],q[0]-p[0]);if(Math.abs(angDiff(a0,a1))<.02&&hyp(run[1][0]-run[0][0],run[1][1]-run[0][1])<400){run[1]=q;continue}push(run[0],run[1])}run=[p,q]}
   if(run)push(run[0],run[1]);
   for(const p of W.towers){const i=W.raw.indexOf(p),a=W.raw[Math.max(0,i-1)],b=W.raw[Math.min(W.raw.length-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]),cu=Math.cos(an),su=Math.sin(an);
    const at=(u,v)=>[p[0]+cu*u-su*v,p[1]+su*u+cu*v],D=(u,v,w,d,top,o)=>{const[x,y]=at(u,v);out.push(mkDeck(x,y,w,d,top,an,Object.assign({abs:1},o||{})))};
    if(gates.includes(p)){for(const u of[-105,105])D(u,0,90,300,H);D(0,0,122,300,H,{bot:230})}else D(0,0,300,300,H);
    /* walkway-level guard room: side walls, end walls with a doorway on the wall axis, roof */
    for(const v of[-135,135])D(0,v,300,30,TH,{bot:H});for(const u of[-135,135]){for(const v of[-92.5,92.5])D(u,v,30,115,TH,{bot:H});D(u,0,30,70,TH,{bot:H+130})}D(0,0,300,300,TH,{bot:TH-30});
    }
   return out},
 timbuktu(){return[mkDeck(-10,-30,780,300,52),mkDeck(-20,-45,200,150,66),mkDeck(300,-110,48,48,180,0,{spire:1}),mkDeck(-260,-30,37,37,90,0,{spire:1})]},
 vostok(){return[mkDeck(-300,0,190,120,66),mkDeck(-150,10,140,100,54)]},
 pole(){return[mkDeck(300,-158,194,86,96)]},
 normandy(){return[mkDeck(-520,-120,124,84,52)]},
 angkor(){const o=[mkDeck(0,-480,960,14,30),mkDeck(0,480,960,14,30),mkDeck(480,0,14,960,30),mkDeck(-480,-270,14,420,30),mkDeck(-480,270,14,420,30),mkDeck(0,0,460,460,44),mkDeck(0,0,330,330,88),mkDeck(0,0,210,210,138)];for(const[x,z]of[[-80,-80],[80,-80],[-80,80],[80,80]])o.push(mkDeck(x,z,50,50,258,0,{spire:1}));o.push(mkDeck(0,0,78,78,313,0,{spire:1}));return o},
 jtemple(){const o=[];for(let k=0;k<5;k++)o.push(mkDeck(0,0,900-k*150,760-k*130,110*(k+1)));
   /* front staircase: 22 steps of 25 u from z 470 back to z 110; the lowest five are two side flights over the tunnel mouth */
   const zF=470,zB=110,st=(zF-zB)/22,z0=zF+st,hAt=z=>clamp((z0-z)/st*25,0,550);
   const ramp=(x,w,za,zb,o2)=>o.push(mkDeck(x,(za+zb)/2,w,za-zb,0,0,Object.assign({t0:hAt(zb),t1:hAt(za)},o2||{})));
   for(const sd of[-1,1])ramp(sd*77.5,45,z0,zB);ramp(0,110,zF-5*st,zB,{bot:125});
   for(const sd of[-1,1]){o.push(mkDeck(sd*114,(z0+zB)/2,28,z0-zB,0,0,{t0:hAt(zB)+26,t1:hAt(z0)+26}))}
   o.push(mkDeck(0,-100,260,24,700),mkDeck(-118,0,24,200,700),mkDeck(118,0,24,200,700),mkDeck(-90,100,80,24,700),mkDeck(90,100,80,24,700),mkDeck(0,100,260,30,700,0,{bot:660}));
   for(const sd of[-1,1])o.push(mkDeck(sd*170,450,76,84,118),mkDeck(sd*150,560,50,50,240));o.push(mkDeck(0,560,380,70,290,0,{bot:240}));return o},
 machu(){return MACHU_B.map(([bx,by,w,h])=>mkDeck(bx,by,w,h,54,0,{solid:1}))},
 rapanui(){return[mkDeck(0,-17,1020,86,20,0,{solid:1})]},
 giza(){return[mkDeck(250,170,150,40,36),mkDeck(350,170,52,34,10),mkDeck(311,170,34,44,64)]},
 endurance(){const a=-.25+Math.PI/2;return[mkDeck(2,0,68,356,0,a,{t0:38.3+180*Math.sin(.1),t1:38.3-176*Math.sin(.1)})]}
};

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

/* v55 rainforest understory: decoration only (no collision, never blocks shots) */
function v3Jungle(g,sc,B,BT){const L=g.L,m=g.m,r=mulberry(m.seed*7+11),R=L.river,lm=L.lm,C=L.carve;
 const free=(x,y)=>{if(R&&R.res){for(let i=0;i<R.res.length;i+=2){const p=R.res[i];if(Math.abs(p[0]-x)<R.hw+60&&hyp(p[0]-x,p[1]-y)<R.hw+30)return false}}
  if(C){const z=C.z;if(x>z.x0-30&&x<z.x1+30&&y>z.y0-30&&y<z.y1+30)return false}if(lm&&lm.w&&Math.abs(x-lm.x)<lm.w/2+20&&Math.abs(y-lm.y)<(lm.h||lm.w)/2+20)return false;
  if(hyp(x-L.start.x,y-L.start.y)<90)return false;if(L.ext&&hyp(x-L.ext.x,y-L.ext.y)<60)return false;return true};
 const U={bush:[],palm:[],jungle:[]};const area=m.w*m.h,N=Math.round(area/(m.jungle.under||3800)*(S.set.hq===false?.45:MOB?.6:1));let placed=0;
 for(let i=0;i<N*2&&placed<N;i++){const x=r()*m.w,y=r()*m.h;if(!free(x,y))continue;placed++;const t=r();
  if(t<.56)U.bush.push({x,y,r:30+r()*34});else if(t<.8)U.palm.push({x,y,r:18+r()*14});else U.jungle.push({x,y,r:22+r()*16})}
 const O={bush:[],palm:[],jungle:[]};V3.outer=O;
 {const BW=1800,ends=R&&R.pts?[R.pts[0],R.pts[R.pts.length-1]]:[];const lane=(x,y)=>ends.some(p=>(p[0]<m.w/2?x<0:x>m.w)&&Math.abs(y-p[1])<R.hw+50);
  const outN=Math.round(((m.w+2*BW)*(m.h+2*BW)-m.w*m.h)/(S.set.hq===false?22000:MOB?16500:11000));let n=0;
  for(let i=0;i<outN*3&&n<outN;i++){const x=-BW+r()*(m.w+2*BW),y=-BW+r()*(m.h+2*BW);if(x>-10&&x<m.w+10&&y>-10&&y<m.h+10)continue;const d=Math.max(-x,x-m.w,-y,y-m.h);if(r()>1.15-d/BW)continue;if(lane(x,y))continue;n++;const t=r();
   if(t<.5)O.jungle.push({x,y,r:60+r()*80});else if(t<.72)O.palm.push({x,y,r:40+r()*35});else O.bush.push({x,y,r:45+r()*45})}
  for(const p of ends){const left=p[0]<m.w/2,x0=left?-BW-200:m.w-20,ww=BW+220;const wm=v3Water(sc,x0,p[1]-R.hw*1.04,ww,R.hw*2.08,'#3a3420',{shore:'z',flow:[1,0]});wm.position.y=2}}
 V3.under=U;
 // lianas hanging from the canopy trees (bark-textured)
 for(const k of L.rocks){if(!k.jt||r()>.5)continue;const R2=k.r,n=1+Math.floor(r()*3);for(let i=0;i<n;i++){const a=r()*TAU,d=R2*(.3+r()*.5),h=R2*(1.4+r()*1.2);B.cyl(1.4,h,k.x+Math.cos(a)*d,0,k.y+Math.sin(a)*d,{col:'#5a5a34',rx:(r()-.5)*.1,rz:(r()-.5)*.1})}}}
