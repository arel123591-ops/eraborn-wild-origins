/* ---------- v53: Jade Warden (an invented order of temple guardians): carved wooden mask, jade eyes, leaf cape, shield, blowgun ---------- */
function v3Guardian(g,r){const T=THREE,s2=r/17*.95;const h=v3Human2({suit:'#4c5a36',pants:'#3f4a2c',armor:'#8a6238',glove:'#2e3a26',boot:'#3a2c1e',pouch:'#6a5232',skin:'#7a5238',s:s2});const u=h.userData,ch=u.chest,hd=u.head;
 const wood=v3S('#a8773f',{rough:.7}),dark=v3S('#4a3420',{rough:.8}),jade=v3Mat('#4fe0b0',{basic:true}),teal=v3S('#1f7a66',{rough:.6}),ochre=v3S('#c98a3a',{rough:.65}),leaf=v3S('#3f6a2e',{rough:.9});
 v3M(hd,'sphs',v3S('#6b4a33',{rough:.6}),4.8*s2,5.4*s2,4.6*s2,.2*s2,4.4*s2,0);
 v3M(hd,'box',wood,2.2*s2,9.6*s2,8.6*s2,5.4*s2,4.6*s2,0);v3M(hd,'box',teal,.4*s2,1.2*s2,8.8*s2,6.6*s2,6.6*s2,0);v3M(hd,'box',ochre,.4*s2,2.4*s2,1.4*s2,6.6*s2,2.4*s2,0);
 for(const z of[-1,1])v3M(hd,'box',jade,.5*s2,1.1*s2,2.2*s2,6.7*s2,5.5*s2,z*2.1*s2);
 v3M(hd,'cyl',ochre,7*s2,1.1*s2,7*s2,-.5*s2,9.5*s2,0,[Math.PI/2,0,0]);v3M(hd,'cyl',teal,5.2*s2,1.3*s2,5.2*s2,-.5*s2,9.5*s2,0,[Math.PI/2,0,0]);
 v3M(ch,'box',leaf,1.8*s2,17*s2,15*s2,-9.4*s2,2.5*s2,0);v3M(ch,'box',v3S('#6e4c2a',{rough:.75}),1.2*s2,4.2*s2,8*s2,8.9*s2,5.2*s2,0);for(let k=0;k<7;k++){const a2=(k-3)*.32;v3M(ch,'sphs',k%2?jade:ochre,1*s2,1*s2,1*s2,8.6*s2+Math.cos(a2)*.6*s2,11.6*s2-Math.abs(k-3)*.55*s2,Math.sin(a2)*5.4*s2)}
 const lo=u.arms[0][1];v3M(lo,'cyl',wood,7.5*s2,1.3*s2,7.5*s2,0,-5*s2,-3.2*s2,[Math.PI/2,0,0]);v3M(lo,'cyl',teal,4.6*s2,1.5*s2,4.6*s2,0,-5*s2,-3.4*s2,[Math.PI/2,0,0]);v3M(lo,'sphs',ochre,1.4*s2,1.4*s2,1.4*s2,0,-5*s2,-4.3*s2);
 const rf=new T.Group();rf.position.set(13*s2,5.5*s2,5*s2);ch.add(rf);v3M(rf,'cyl',dark,.75*s2,32*s2,.75*s2,12*s2,.6*s2,0,[0,0,Math.PI/2]);v3M(rf,'cyl',ochre,1.1*s2,2*s2,1.1*s2,-3*s2,.6*s2,0,[0,0,Math.PI/2]);v3M(rf,'box',v3Mat('#9be36a',{basic:true}),.6*s2,.6*s2,.6*s2,28*s2,.6*s2,0);
 u.gun=rf;v3Prep2(h,'rifle');g.add(h);g.userData.hum=h;g.userData.s=s2}

/* ---------- v53: Dome of the Rock surfaces, all painted on canvases (no downloads) ---------- */
const DOMEC={};
function domeMarble(x,X0,Y0,w,h,r){x.fillStyle='#e9e4d8';x.fillRect(X0,Y0,w,h);const g=x.createLinearGradient(X0,Y0,X0+w,Y0+h);g.addColorStop(0,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(150,140,120,.18)');x.fillStyle=g;x.fillRect(X0,Y0,w,h);
 for(let i=0;i<16;i++){x.strokeStyle=`rgba(110,104,92,${.12+r()*.28})`;x.lineWidth=.6+r()*1.8;x.beginPath();let px=X0+r()*w,py=Y0+r()*h;x.moveTo(px,py);for(let k=0;k<5;k++){const qx=px+(r()-.5)*60,qy=py+(r()-.5)*60;px+=(r()-.5)*w*.45;py+=(r()-.5)*h*.45;x.quadraticCurveTo(qx,qy,px,py)}x.stroke()}}
function domeWallTex(){if(DOMEC.wall)return DOMEC.wall;const t=v3TexCanvas(512,1024,(x,W,H)=>{const r=mulberry(91);const mz=H*.6;
 x.fillStyle='#b8902f';x.fillRect(0,0,W,mz);for(let i=0;i<6000;i++){x.fillStyle=r()<.5?'rgba(255,226,140,.35)':'rgba(110,70,15,.25)';x.fillRect(r()*W,r()*mz,3,3)}
 x.lineCap='round';for(let k=0;k<4;k++){const cy=mz*(.2+k*.21);for(let j=0;j<3;j++){const cx=W*(j+.5)/3+(k%2?W/6:0);x.strokeStyle='#1f6b4a';x.lineWidth=9;x.beginPath();x.arc(cx,cy,48,0,TAU*.8);x.stroke();x.strokeStyle='#3fb3a0';x.lineWidth=4;x.beginPath();x.arc(cx,cy,30,.5,TAU*.9);x.stroke();
  for(let l=0;l<6;l++){const a=l*TAU/6;x.fillStyle=l%2?'#2a8a5a':'#9a2a3a';x.beginPath();x.ellipse(cx+Math.cos(a)*48,cy+Math.sin(a)*48,10,5,a,0,TAU);x.fill()}x.fillStyle='#f3e6b8';x.beginPath();x.arc(cx,cy,8,0,TAU);x.fill()}}
 x.fillStyle='#163a6a';x.fillRect(0,0,W,H*.05);x.strokeStyle='#f2efe4';x.lineWidth=3;for(let i=0;i<8;i++){x.beginPath();x.ellipse((i+.5)*W/8,H*.025,W/18,H*.014,0,0,TAU);x.stroke()}
 x.fillStyle='#d8b24c';x.fillRect(0,mz,W,H*.03);x.fillStyle='#5a3a10';x.fillRect(0,mz,W,3);x.fillRect(0,mz+H*.03-3,W,3);
 const y0=mz+H*.03;x.save();x.beginPath();x.rect(0,y0,W,H-y0);x.clip();domeMarble(x,0,y0,W,H-y0,r);x.restore();x.strokeStyle='rgba(90,80,60,.55)';x.lineWidth=4;for(let j=0;j<2;j++)x.strokeRect(j*W/2+14,y0+20,W/2-28,H-y0-40)});
 t.wrapS=THREE.RepeatWrapping;t.anisotropy=8;return DOMEC.wall=t}
function domeWallMat(){return DOMEC.wm||(DOMEC.wm=new THREE.MeshStandardMaterial({map:domeWallTex(),emissiveMap:domeWallTex(),emissive:v3c('#3a2e18'),roughness:.5,metalness:.1,envMapIntensity:.6}))}
function domeWallGeo(len,hh,y0,c){const g=new THREE.BoxGeometry(len,hh,12);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*len/300,(y0+uv.getY(i)*hh)/Math.max(1,c));return g}
function domeSeg(sc,hz,a,b,y0,hh,off,c){const m=new THREE.Mesh(domeWallGeo(b-a,hh,y0,c),domeWallMat());if(hz)m.position.set((a+b)/2,y0+hh/2,off);else{m.position.set(off,y0+hh/2,(a+b)/2);m.rotation.y=Math.PI/2}m.receiveShadow=true;sc.add(m)}
function domeFaceTex(){if(DOMEC.face)return DOMEC.face;const t=v3TexCanvas(1024,640,(x,W,H)=>{const r=mulberry(57);const yT=H*.03,yI=H*.11,yW=H*.7;
 x.save();x.beginPath();x.rect(0,yW,W,H-yW);x.clip();domeMarble(x,0,yW,W,H-yW,r);x.restore();x.strokeStyle='rgba(110,100,80,.5)';x.lineWidth=3;for(let j=0;j<7;j++)x.strokeRect(j*W/7+8,yW+14,W/7-16,H-yW-24);
 x.fillStyle='#1e5a9a';x.fillRect(0,yI,W,yW-yI);const tl=W/64;for(let i=0;i<64;i++)for(let j=0;j<Math.ceil((yW-yI)/tl);j++){const px=i*tl,py=yI+j*tl;x.fillStyle=(i+j)%2?'#235fa4':'#1b528f';x.fillRect(px+1,py+1,tl-2,tl-2);x.fillStyle=(i*7+j*3)%5===0?'#f2e9c8':'#3aa0c8';x.beginPath();x.arc(px+tl/2,py+tl/2,tl*.18,0,TAU);x.fill()}
 const aw=W/7;for(let k=0;k<7;k++){const cx=(k+.5)*aw,w2=aw*.36,top=yI+(yW-yI)*.18,bot=yW-6;x.beginPath();x.moveTo(cx-w2,bot);x.lineTo(cx-w2,top+w2*.9);x.quadraticCurveTo(cx-w2,top,cx,top-w2*.35);x.quadraticCurveTo(cx+w2,top,cx+w2,top+w2*.9);x.lineTo(cx+w2,bot);x.closePath();
  const win=k>0&&k<6;x.fillStyle=win?'#0d1f38':'#16477f';x.fill();x.strokeStyle='#f3efe2';x.lineWidth=6;x.stroke();x.strokeStyle='#e2c35a';x.lineWidth=2;x.stroke();
  if(win){x.save();x.clip();x.strokeStyle='rgba(160,200,230,.55)';x.lineWidth=2;for(let gx=cx-w2;gx<cx+w2;gx+=10){x.beginPath();x.moveTo(gx,top-w2);x.lineTo(gx,bot);x.stroke()}for(let gy=top-w2;gy<bot;gy+=10){x.beginPath();x.moveTo(cx-w2,gy);x.lineTo(cx+w2,gy);x.stroke()}x.restore()}}
 x.fillStyle='#0f2c55';x.fillRect(0,yT,W,yI-yT);x.strokeStyle='#f4f1e6';x.lineWidth=3;for(let i=0;i<40;i++){const cx=(i+.5)*W/40;x.beginPath();x.moveTo(cx-10,yI-8);x.bezierCurveTo(cx-6,yT+4,cx+6,yT+4,cx+10,yI-8);x.stroke()}
 x.fillStyle='#3fb0c8';x.fillRect(0,0,W,yT);x.fillStyle='#e8d9a8';x.fillRect(0,yI-3,W,3);x.fillRect(0,yW-3,W,3)});t.anisotropy=8;return DOMEC.face=t}
function domeDrumTex(inner){const k=inner?'drumI':'drum';if(DOMEC[k])return DOMEC[k];const t=v3TexCanvas(512,360,(x,W,H)=>{const r=mulberry(inner?13:31);
 x.fillStyle=inner?'#b8902f':'#1e5a9a';x.fillRect(0,0,W,H);
 if(inner){for(let i=0;i<2600;i++){x.fillStyle=r()<.5?'rgba(255,230,150,.35)':'rgba(30,110,80,.35)';x.fillRect(r()*W,r()*H,3,3)}}else{const tl=W/16;for(let i=0;i<16;i++)for(let j=0;j<12;j++){x.fillStyle=(i+j)%2?'#235fa4':'#1b528f';x.fillRect(i*tl+1,j*tl+1,tl-2,tl-2);x.fillStyle='#3aa0c8';x.beginPath();x.arc(i*tl+tl/2,j*tl+tl/2,tl*.16,0,TAU);x.fill()}}
 for(let k2=0;k2<2;k2++){const cx=(k2+.5)*W/2,w2=W*.12,top=H*.24,bot=H*.84;x.beginPath();x.moveTo(cx-w2,bot);x.lineTo(cx-w2,top+w2);x.quadraticCurveTo(cx-w2,top,cx,top-w2*.4);x.quadraticCurveTo(cx+w2,top,cx+w2,top+w2);x.lineTo(cx+w2,bot);x.closePath();x.fillStyle=inner?'#ffe7a8':'#0d1f38';x.fill();x.strokeStyle=inner?'#7a1f2a':'#f3efe2';x.lineWidth=7;x.stroke();
  if(inner){x.save();x.clip();for(let i=0;i<30;i++){x.fillStyle=['#e04a3a','#3a8adf','#3fbf7f','#ffd35a'][i%4];x.globalAlpha=.55;x.beginPath();x.arc(cx+(r()-.5)*w2*2,top+r()*(bot-top),6+r()*8,0,TAU);x.fill()}x.globalAlpha=1;x.restore()}}
 x.fillStyle=inner?'#7a1f2a':'#0f2c55';x.fillRect(0,0,W,H*.08);x.fillRect(0,H*.92,W,H*.08);x.fillStyle='#e2c35a';x.fillRect(0,H*.08,W,4);x.fillRect(0,H*.92-4,W,4)});
 t.wrapS=THREE.RepeatWrapping;t.repeat.set(8,1);t.anisotropy=8;return DOMEC[k]=t}
function domeInnerTex(){if(DOMEC.idome)return DOMEC.idome;const t=v3TexCanvas(1024,512,(x,W,H)=>{const g=x.createLinearGradient(0,H,0,0);g.addColorStop(0,'#8a1f22');g.addColorStop(.55,'#a8322a');g.addColorStop(1,'#d8a84a');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<32;i++){const cx=(i+.5)*W/32;x.strokeStyle='rgba(240,200,110,.85)';x.lineWidth=3;x.beginPath();x.moveTo(cx,H);for(let y=H;y>0;y-=16)x.lineTo(cx+Math.sin(y*.05+i)*12,y);x.stroke();
  for(let y=H-30;y>40;y-=58){const px=cx+Math.sin(y*.05+i)*12;x.fillStyle='rgba(255,215,120,.9)';x.beginPath();x.ellipse(px,y,9,14,0,0,TAU);x.fill();x.fillStyle='#1f5a7a';x.beginPath();x.arc(px,y,4,0,TAU);x.fill()}}
 x.fillStyle='#e8c46a';x.fillRect(0,0,W,H*.06)});t.wrapS=THREE.RepeatWrapping;t.anisotropy=8;return DOMEC.idome=t}

/* the Dome of the Rock at true scale (45 u = 1 m): upper platform, octagon of tiled faces with the north porch, lead roof,
   tiled drum, gold dome and finial; inside: painted drum and dome, inner colonnade, the Foundation Stone and its rail, lamps;
   on the plaza: the Dome of the Chain */
function v3DomeShell(g,sc,B){const T=THREE,cx=1700,cz=1900,A=1050,TH=200,WH=700,L8=2*A*Math.tan(Math.PI/8),stone='#dcd3bf',trim='#e8e2d2';
 {const sh=new T.Shape();sh.moveTo(-1100,-1100);sh.lineTo(1100,-1100);sh.lineTo(1100,1100);sh.lineTo(-1100,1100);sh.closePath();const R8=A/Math.cos(Math.PI/8),hp=new T.Path();
  for(let k=0;k<8;k++){const ph=k*Math.PI/4+Math.PI/8;if(k===0){hp.moveTo(R8*Math.sin(-Math.PI/8),R8*Math.cos(-Math.PI/8))}if(k===0){hp.lineTo(-75,A);hp.lineTo(-75,1098);hp.lineTo(75,1098);hp.lineTo(75,A)}hp.lineTo(R8*Math.sin(ph),R8*Math.cos(ph))}hp.closePath();sh.holes.push(hp);
  const tm=new T.MeshStandardMaterial({color:v3c('#d9d0bc'),roughness:.85,envMapIntensity:.5});const te=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:TH,bevelEnabled:false,curveSegments:1}),tm);te.rotation.x=-Math.PI/2;te.position.set(cx,0,cz);te.castShadow=te.receiveShadow=true;sc.add(te);
  v3Hold(phTex('tex','stonewall').then(t=>{try{phTriplanar(tm,t,1/150,phMean(t._img),true);V3.needCompile=true}catch(e){}}).catch(()=>{}))}
 for(const[x0,x1]of[[600,1625],[1775,2800]])B.box(x1-x0,34,14,(x0+x1)/2,TH,807,{col:trim});B.box(14,34,2200,607,TH,1900,{col:trim});B.box(14,34,2200,2793,TH,1900,{col:trim});B.box(2200,34,14,1700,TH,2993,{col:trim});
 B.box(g.L.w+600,2,g.L.h+600,g.L.w/2,0,g.L.h/2,{col:'#b3aa96'});
 const marble=new T.MeshStandardMaterial({color:v3c('#ece6da'),roughness:.32,metalness:0,envMapIntensity:.9});const gcap=v3Mat('#d8b04a',{rough:.3,metal:.8,flat:false});const colG=new T.CylinderGeometry(15,17,1,18);
 const col=(x,z,h,y0)=>{y0=y0||0;const m=new T.Mesh(colG,marble);m.scale.y=h;m.position.set(x,y0+h/2,z);m.castShadow=m.receiveShadow=true;sc.add(m);B.box(42,18,42,x,y0,z,{col:'#d6cfbf'});const cp=new T.Mesh(v3Geo('box'),gcap);cp.scale.set(44,24,44);cp.position.set(x,y0+h+12,z);sc.add(cp)};
 // octagon faces (the north face keeps a door into the porch)
 const fmat=new T.MeshStandardMaterial({map:domeFaceTex(),roughness:.38,metalness:.05,envMapIntensity:.8});
 const part=(grp,u0,u1,v0,v1)=>{const geo=new T.PlaneGeometry((u1-u0)*L8,(v1-v0)*(WH-TH));const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,u0+(u1-u0)*uv.getX(i),v0+(v1-v0)*uv.getY(i));const m=new T.Mesh(geo,fmat);m.position.set((u0+u1)/2*L8-L8/2,TH+(v0+v1)/2*(WH-TH),0);m.castShadow=m.receiveShadow=true;grp.add(m)};
 for(let i=0;i<8;i++){const th=i*Math.PI/4,nx=Math.sin(th),nz=-Math.cos(th);const grp=new T.Group();grp.position.set(cx+nx*A,0,cz+nz*A);grp.rotation.y=Math.atan2(nx,nz);
  if(i===0){const dw=88/L8;part(grp,0,.5-dw,0,1);part(grp,.5+dw,1,0,1);part(grp,.5-dw,.5+dw,(300-TH)/(WH-TH),1)}else part(grp,0,1,0,1);sc.add(grp);
  B.box(L8+6,34,22,cx+nx*(A-8),WH,cz+nz*(A-8),{ry:-th,col:trim})}
 const R8=A/Math.cos(Math.PI/8),sh=new T.Shape();for(let k=0;k<8;k++){const ph=k*Math.PI/4+Math.PI/8,px=R8*Math.sin(ph),py=R8*Math.cos(ph);k?sh.lineTo(px,py):sh.moveTo(px,py)}sh.closePath();const hole=new T.Path();hole.absarc(0,0,440,0,TAU,true);sh.holes.push(hole);
 const roof=new T.Mesh(new T.ShapeGeometry(sh,48),v3Mat('#8d9297',{rough:.6,metal:.3,flat:false}));roof.rotation.x=-Math.PI/2;roof.position.set(cx,WH+1,cz);roof.receiveShadow=true;sc.add(roof);
 const drum=new T.Mesh(new T.CylinderGeometry(440,440,384,64,1,true),new T.MeshStandardMaterial({map:domeDrumTex(false),roughness:.4,envMapIntensity:.8}));drum.position.set(cx,WH+192,cz);drum.castShadow=drum.receiveShadow=true;sc.add(drum);
 const gold=new T.MeshStandardMaterial({color:v3c('#f3c457'),metalness:1,roughness:.2,envMapIntensity:1.7});
 const band=new T.Mesh(new T.CylinderGeometry(448,448,24,64,1,true),gold);band.position.set(cx,WH+384+12,cz);sc.add(band);
 const prof=[];for(let i=0;i<=28;i++){const t=i/28*Math.PI/2;prof.push(new T.Vector2(Math.max(.5,447*Math.cos(t)),470*Math.sin(t)+34*Math.pow(t/(Math.PI/2),7)))}
 const DY=WH+396,dome=new T.Mesh(new T.LatheGeometry(prof,72),gold);dome.position.set(cx,DY,cz);dome.castShadow=true;sc.add(dome);
 const topY=DY+503;const fin=new T.Mesh(new T.CylinderGeometry(4,6,90,10),gold);fin.position.set(cx,topY+45,cz);sc.add(fin);for(const[yy,rr]of[[16,13],[42,10],[64,8]]){const b=new T.Mesh(new T.SphereGeometry(rr,14,10),gold);b.position.set(cx,topY+yy,cz);sc.add(b)}
 const cres=new T.Mesh(new T.TorusGeometry(16,3,8,24,Math.PI*1.35),gold);cres.position.set(cx,topY+104,cz);cres.rotation.z=-1.175*Math.PI;sc.add(cres);
 // inside the drum and the dome
 const iDrum=new T.Mesh(new T.CylinderGeometry(425,425,396,64,1,true),new T.MeshStandardMaterial({map:domeDrumTex(true),emissiveMap:domeDrumTex(true),emissive:v3c('#7a6a50'),roughness:.45,metalness:.25,side:T.BackSide}));iDrum.position.set(cx,WH+198,cz);sc.add(iDrum);
 const iDome=new T.Mesh(new T.LatheGeometry(prof.map(q=>new T.Vector2(q.x*.95,q.y*.95)),72),new T.MeshStandardMaterial({map:domeInnerTex(),emissiveMap:domeInnerTex(),emissive:v3c('#5a4030'),roughness:.5,metalness:.3,side:T.BackSide}));iDome.position.set(cx,DY,cz);sc.add(iDome);
 const sq=new T.Shape(),h0=412;sq.moveTo(-h0,-h0);sq.lineTo(h0,-h0);sq.lineTo(h0,h0);sq.lineTo(-h0,h0);sq.closePath();const ho=new T.Path();ho.absarc(0,0,425,0,TAU,true);sq.holes.push(ho);
 const slab=new T.Mesh(new T.ShapeGeometry(sq,48),v3Mat('#b08a3e',{rough:.5,metal:.35,ds:true,flat:false}));slab.rotation.x=-Math.PI/2;slab.position.set(cx,WH,cz);sc.add(slab);
 // inner colonnade with its arcade band
 for(const[x,z]of domeCols())col(x,z,300);
 const arc=new T.Mesh(new T.CylinderGeometry(352,352,70,64,1,true),new T.MeshStandardMaterial({map:domeDrumTex(true),emissiveMap:domeDrumTex(true),emissive:v3c('#5a4a30'),roughness:.45,metalness:.25,side:T.DoubleSide}));arc.position.set(cx,359,cz);sc.add(arc);
 // the Foundation Stone and its wooden rail
 const rg=new T.IcosahedronGeometry(1,4),pp=rg.attributes.position;for(let i=0;i<pp.count;i++){let x=pp.getX(i),y=pp.getY(i),z=pp.getZ(i);const n=1+.13*Math.sin(x*3.1+1.3)*Math.cos(z*2.7+.4)+.08*Math.sin(x*7+z*5+2)+.05*Math.sin(x*15-z*11)+.03*Math.sin(x*31+z*23)+.02*Math.cos(x*47-z*41);x*=235*n;z*=180*n;y=Math.max(y,-.15)*(64+18*Math.sin(x*.02+z*.015))*n;pp.setXYZ(i,x,y,z)}rg.computeVertexNormals();
 {const cl=[],c1=v3c('#b9a782'),c2=v3c('#7d6c52'),c3=new T.Color();for(let i=0;i<pp.count;i++){const x=pp.getX(i),z=pp.getZ(i),y=pp.getY(i);const k=clamp(.5+.28*Math.sin(x*.045+z*.03)+.18*Math.sin(x*.13-z*.11)+.1*Math.sin(x*.41+z*.37)-y*.002,0,1);c3.copy(c2).lerp(c1,k);cl.push(c3.r,c3.g,c3.b)}rg.setAttribute('color',new T.Float32BufferAttribute(cl,3))}
 const rm=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,envMapIntensity:.35});const rock=new T.Mesh(rg,rm);rock.position.set(cx,-6,cz);rock.castShadow=rock.receiveShadow=true;sc.add(rock);
 for(let i=0;i<34;i++){const a=i/34*TAU;B.cyl(3,62,cx+Math.cos(a)*292,0,cz+Math.sin(a)*222,{col:'#6e4a2a'})}const rail=new T.Mesh(new T.TorusGeometry(1,.011,6,96),v3Mat('#6e4a2a',{rough:.7,flat:false}));rail.rotation.x=Math.PI/2;rail.scale.set(292,222,240);rail.position.set(cx,60,cz);sc.add(rail);
 // hanging lamps
 const gm=new T.SpriteMaterial({map:V3.glowTex,color:0xffc870,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}),lm=v3Mat('#ffe0a0',{basic:true});
 const lamp=(x,z,y,c)=>{const m=new T.Mesh(v3Geo('sph'),lm);m.scale.set(7,8,7);m.position.set(x,y,z);sc.add(m);B.box(2,c-y,2,x,y,z,{col:'#8a6a2a'});const sp=new T.Sprite(gm);sp.scale.set(120,120,1);sp.position.set(x,y,z);sc.add(sp)};
 for(let x=1100;x<=2300;x+=300){lamp(x,1270,300,420);lamp(x,2530,300,420)}for(let z=1600;z<=2200;z+=300){lamp(1070,z,300,420);lamp(2330,z,300,420)}for(let i=0;i<8;i++){const a=i/8*TAU+.2;lamp(cx+Math.cos(a)*300,cz+Math.sin(a)*300,430,WH)}lamp(2640,2840,120,180);lamp(1700,760,220,300);
 // north porch: columns and the arch of the Gate of Paradise; arcades (qanatir) along the platform edge
 col(1606,652,290);col(1794,652,290);const ar=new T.Mesh(new T.TorusGeometry(94,11,8,28,Math.PI),marble);ar.position.set(1700,205,646);sc.add(ar);
 for(const[a,b]of[[1190,1580],[1820,2210]]){const n=5,sp=(b-a)/n;for(let k=0;k<=n;k++)col(a+sp*k,840,170,TH);for(let k=0;k<n;k++){const am=new T.Mesh(new T.TorusGeometry(sp/2,9,8,20,Math.PI),marble);am.position.set(a+sp*(k+.5),TH+194,840);sc.add(am)}B.box(b-a+40,26,40,(a+b)/2,TH+194+sp/2,840,{col:trim})}
 // the Dome of the Chain on the plaza, east of the Dome
 const dc=[cx+1380,cz];B.box(280,10,280,dc[0],0,dc[1],{col:'#d8cfbb'});for(let k=0;k<11;k++){const a=k/11*TAU;col(dc[0]+Math.cos(a)*108,dc[1]+Math.sin(a)*108,180,10)}
 const drf=new T.Mesh(new T.CylinderGeometry(132,132,22,11),marble);drf.position.set(dc[0],225,dc[1]);sc.add(drf);const ddm=new T.Mesh(new T.SphereGeometry(82,28,14,0,TAU,0,Math.PI/2),v3Mat('#8d9297',{rough:.5,metal:.35,flat:false}));ddm.position.set(dc[0],236,dc[1]);ddm.castShadow=true;sc.add(ddm)}

/* the City of David, c. 701 BCE: a terraced limestone hill (the spring cave opens at its foot), the walled city on top with
   flat-roofed houses, the large stone structure at the north end, olive trees on the terraces */
function v3HillShell(g,sc,B){const z0=1400,z1=3300,x0=600,x1=2400,lime=['#c2b18c','#b2a07c','#cdbd98','#b8a682','#d6c8a6'];const r=mulberry(19);
 B.box(1300-x0,170,z1-z0,(x0+1300)/2,0,(z0+z1)/2,{col:lime[1]});B.box(x1-1460,170,z1-z0,(1460+x1)/2,0,(z0+z1)/2,{col:lime[1]});B.box(160,170,z1-1720,1380,0,(1720+z1)/2,{col:lime[1]});
 B.box(x1-x0-140,160,z1-z0-140,(x0+x1)/2,170,(z0+z1)/2,{col:lime[0]});B.box(x1-x0-600,150,z1-z0-600,(x0+x1)/2,330,(z0+z1)/2,{col:lime[2]});
 // a stone spring-house frame around the cave mouth
 B.box(40,190,40,1290,0,1250,{col:lime[3]});B.box(40,190,40,1470,0,1250,{col:lime[3]});B.box(240,40,50,1380,170,1250,{col:lime[3]});
 const wy=480,X0=900,X1=2100,Z0=1700,Z1=3000;
 const wall=(ax,az,bx,bz)=>{const len=Math.hypot(bx-ax,bz-az),ry=-Math.atan2(bz-az,bx-ax);B.box(len,70,28,(ax+bx)/2,wy,(az+bz)/2,{ry,col:lime[3]});const n=Math.floor(len/40);for(let k=0;k<n;k+=2){const t=(k+.5)/n;B.box(20,18,30,ax+(bx-ax)*t,wy+70,az+(bz-az)*t,{ry,col:lime[3]})}};
 wall(X0,Z0,X1,Z0);wall(X1,Z0,X1,Z1);wall(X1,Z1,X0,Z1);wall(X0,Z1,X0,Z0);
 for(const[tx,tz]of[[X0,Z0],[X1,Z0],[X1,Z1],[X0,Z1],[1500,Z0],[1500,Z1],[X0,2350],[X1,2350],[X0,2020],[X1,2680]]){B.box(110,150,110,tx,wy,tz,{col:lime[1]});for(const[dx,dz]of[[-40,-40],[40,-40],[40,40],[-40,40]])B.box(24,20,24,tx+dx,wy+150,tz+dz,{col:lime[1]})}
 B.box(320,150,220,1500,wy,1820,{col:lime[4]});B.box(330,8,230,1500,wy+150,1820,{col:'#b9a98a'});
 for(let gx=980;gx<2020;gx+=125)for(let gz=1980;gz<2930;gz+=125){if(r()<.2)continue;const w=78+r()*40,d=78+r()*40,hh=56+r()*34,col=lime[Math.floor(r()*5)],hx=gx+r()*14,hz=gz+r()*14;
  B.box(w,hh,d,hx,wy,hz,{col});B.box(w+6,6,d+6,hx,wy+hh,hz,{col:'#b4a486'});B.box(24,40,4,hx,wy,hz+d/2+1,{col:'#3a2e22'});
  for(let k=0;k<3;k++)B.cyl(2.6,w+10,hx,wy+hh-8,hz-d/3+k*d/3,{col:'#6a4e30',rz:Math.PI/2,center:true});
  if(r()<.3){const w2=w*.55,d2=d*.55;B.box(w2,40,d2,hx-w*.18,wy+hh+6,hz-d*.18,{col});B.box(w2+4,5,d2+4,hx-w*.18,wy+hh+46,hz-d*.18,{col:'#b4a486'})}}
 const tree=(x,y,z)=>{B.cyl(6,44,x,y,z,{col:'#5a4632'});B.sph(34+r()*12,32,34+r()*12,x,y+62,z,{col:r()<.5?'#6f7d50':'#606e46'})};
 for(let i=0;i<46;i++){const sd=i%4,t=r();let x,z;if(sd===0){x=670+t*1660;z=1470+40+r()*150}else if(sd===1){x=670+t*1660;z=3230-40-r()*150}else if(sd===2){x=670+40+r()*150;z=1470+t*1760}else{x=2330-40-r()*150;z=1470+t*1760}if(x>X0-10&&x<X1+10&&z>Z0-10&&z<Z1+10)continue;tree(x,330,z)}
 for(let i=0;i<120;i++){const sd=i%3,t=r();let x,z,y;if(sd===0){y=170;const e=r()*4|0;x=e<2?600+35+t*1730:(e===2?635:2365);z=e<2?(e?3265:1435):1435+t*1830}else{y=330;x=920+t*1160;z=r()<.5?1715:2985}if(Math.abs(x-1380)<120&&z<1600)continue;B.sph(14+r()*16,10+r()*8,14+r()*16,x,y+4,z,{col:r()<.5?'#5e6b3e':'#4f5c34'})}}
