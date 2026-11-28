/* ================= v57: Pharaoh's guards, the Great Sphinx, Christ the Redeemer over Copacabana, beach footvolley ================= */
ACT_KIT[20]='desert';
/* Pharaoh's guard: striped nemes headcloth, broad gold collar, linen kilt, bronze-tipped spear, round-topped hide shield */
const PHC={};
function nemesTex(){return PHC.n||(PHC.n=v3TexCanvas(64,128,(x,W,H)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#1f3f8a':'#d9a630';x.fillRect(0,i*H/16,W,H/16)}}))}
function v3PharaohGuard(g,r){const T=THREE,s2=r/17*.95;const h=v3Human2({suit:'#e8dfc4',pants:'#f1e9d2',armor:'#c9962a',glove:'#8a5a3a',boot:'#6a4a2a',pouch:'#b8862a',skin:'#8a5a3a',s:s2});const u=h.userData,ch=u.chest,hd=u.head;
 const nem=new T.MeshStandardMaterial({map:nemesTex(),roughness:.55,metalness:.25}),gold=v3S('#d9a630',{rough:.3,metal:.85}),lapis=v3S('#1f3f8a',{rough:.4}),bronze=v3S('#b07a3a',{rough:.35,metal:.8}),wood=v3S('#6a4a2a',{rough:.7}),hide=v3S('#e8dcc8',{rough:.9});
 v3M(hd,'sphs',v3S('#8a5a3a',{rough:.6}),4.6*s2,5.2*s2,4.4*s2,.4*s2,4.4*s2,0);
 const cap=new T.Mesh(v3Geo('sph'),nem);cap.scale.set(5.4*s2,4.6*s2,5.6*s2);cap.position.set(-.6*s2,7*s2,0);hd.add(cap);
 for(const z of[-1,1]){const lp=new T.Mesh(v3Geo('box'),nem);lp.scale.set(1.2*s2,9*s2,3.2*s2);lp.position.set(2.4*s2,1*s2,z*5.2*s2);lp.rotation.x=z*.12;hd.add(lp)}
 const tail=new T.Mesh(v3Geo('box'),nem);tail.scale.set(2*s2,7*s2,3.4*s2);tail.position.set(-5*s2,1*s2,0);hd.add(tail);
 v3M(hd,'box',gold,.6*s2,1.2*s2,9*s2,4.6*s2,7.4*s2,0);
 v3M(ch,'cyl',gold,7.4*s2,1.4*s2,7.4*s2,1.4*s2,10.4*s2,0);v3M(ch,'cyl',lapis,6.2*s2,1.6*s2,6.2*s2,1.4*s2,10.4*s2,0);v3M(ch,'cyl',gold,4.6*s2,1.8*s2,4.6*s2,1.4*s2,10.4*s2,0);
 v3M(ch,'box',gold,1.2*s2,2*s2,11*s2,.5*s2,-6.2*s2,0);
 const lo=u.arms[0][1];v3M(lo,'box',hide,1.2*s2,12*s2,8*s2,0,-5*s2,-3.4*s2);v3M(lo,'sphs',hide,1.2*s2,4*s2,4*s2,0,1*s2,-3.4*s2);for(let k=0;k<3;k++)v3M(lo,'sphs',v3S('#5a3a22'),.4*s2,1.4*s2,1.4*s2,.7*s2,(-8+k*4)*s2,-3.4*s2);
 const rf=new T.Group();rf.position.set(13*s2,5.5*s2,5*s2);ch.add(rf);v3M(rf,'cyl',wood,.7*s2,40*s2,.7*s2,10*s2,.6*s2,0,[0,0,Math.PI/2]);const tip=new T.Mesh(new T.ConeGeometry(1.4*s2,6*s2,4),bronze);tip.rotation.z=-Math.PI/2;tip.position.set(33*s2,.6*s2,0);rf.add(tip);
 u.gun=rf;v3Prep2(h,'rifle');g.add(h);g.userData.hum=h;g.userData.s=s2}
function pharaoh2D(c,e,t,fl){c.fillStyle='#3a2a1a';for(const s of[-1,1]){const st=Math.sin(t*8+e.seed+(s>0?0:Math.PI))*5;c.beginPath();c.ellipse(-1+st,s*7,6.5,3.6,0,0,TAU);c.fill()}
 c.fillStyle=fl?'#fff':'#efe6cc';c.beginPath();c.ellipse(-4,0,10,12,0,0,TAU);c.fill();c.fillStyle='#e8dcc8';c.beginPath();c.ellipse(-2,-12,4,7,0,0,TAU);c.fill();
 c.strokeStyle='#6a4a2a';c.lineWidth=2.2;c.beginPath();c.moveTo(2,6);c.lineTo(40,6);c.stroke();c.fillStyle='#b07a3a';c.beginPath();c.moveTo(40,3);c.lineTo(47,6);c.lineTo(40,9);c.closePath();c.fill();
 c.strokeStyle='#d9a630';c.lineWidth=3;c.beginPath();c.arc(4,0,9,-1.2,1.2);c.stroke();
 for(let i=0;i<5;i++){c.fillStyle=i%2?'#1f3f8a':'#d9a630';c.beginPath();c.arc(8,0,9-i*1.4,0,TAU);c.fill()}c.fillStyle=fl?'#fff':'#8a5a3a';c.beginPath();c.arc(11,0,4.4,0,TAU);c.fill()}

/* the Great Sphinx of Giza at true scale (~73 m long, ~20 m high, ~19 m wide), facing the player; Khafre's and Khufu's pyramids on the skyline */
function v3Sphinx(g,sc,B,X,Z){const T=THREE,lm=g.L.lm;const sm=new T.MeshStandardMaterial({color:v3c('#cfae7a'),roughness:.93,envMapIntensity:.4});
 v3Hold(phTex('tex','sandstone').then(t=>{try{phTriplanar(sm,t,1/180,phMean(t._img),true);V3.needCompile=true}catch(e){}}).catch(()=>{}));
 const nem=new T.MeshStandardMaterial({color:v3c('#d8d0c0'),roughness:.9,map:(()=>{const t=v3TexCanvas(64,256,(x,W,H)=>{for(let i=0;i<24;i++){x.fillStyle=i%2?'#c2a676':'#d2b688';x.fillRect(0,i*H/24,W,H/24)}const r=mulberry(3);for(let i=0;i<400;i++){x.fillStyle=`rgba(90,60,30,${r()*.25})`;x.fillRect(r()*W,r()*H,2,2)}});return t})()});
 const grp=new T.Group();grp.position.set(lm.x,0,lm.y);const add=(geo,mat,x,y,z,sx,sy,sz,rx,ry,rz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=m.receiveShadow=true;grp.add(m);return m};
 const SPH=new T.SphereGeometry(1,40,24),BOX=new T.BoxGeometry(1,1,1,4,4,4),CYL=new T.CylinderGeometry(1,1,1,28);
 add(BOX,sm,0,30,-150,1000,60,3500);
 add(SPH,sm,0,60,-1350,430,470,560);
 add(BOX,sm,0,260,-500,820,520,1900);add(SPH,sm,0,520,-500,410,130,950);
 for(let k=0;k<6;k++)add(BOX,sm,0,90+k*80,-500,836,10,1880);
 add(SPH,sm,0,300,450,440,560,420);add(CYL,sm,0,780,520,200,200,200);
 add(SPH,sm,0,930,640,160,190,140);add(BOX,sm,0,900,660,280,300,220);add(BOX,sm,0,770,700,200,70,150);for(const s of[-1,1])add(SPH,sm,s*86,880,720,62,70,60);add(BOX,sm,0,960,770,46,90,40);
 add(SPH,nem,-0,1080,590,240,150,240);for(const s of[-1,1])add(BOX,nem,s*215,900,560,80,470,270,0,0,s*.12);add(BOX,nem,0,960,470,380,330,80);
 const dark=v3S('#6a5236',{rough:1});for(const s of[-1,1]){add(SPH,dark,s*70,1000,772,34,13,6);add(BOX,sm,s*70,1022,770,80,12,14)}add(BOX,dark,0,912,792,44,40,8);add(BOX,dark,0,846,778,100,9,8);
 for(const s of[-1,1]){add(BOX,sm,s*280,105,1050,230,210,1100);add(SPH,sm,s*280,100,1600,130,100,120);for(let k=0;k<4;k++)add(BOX,v3S('#bba07a',{rough:.95}),s*280,215,620+k*270,236,6,250)}
 add(BOX,v3S('#a8786a',{rough:.6}),0,110,1450,170,220,34);add(SPH,v3S('#a8786a',{rough:.6}),0,220,1450,85,30,17);
 grp.scale.set(1,.75,.9);sc.add(grp);
 for(const[x0,x1,z0,z1]of[[-560,-140,1820,1880],[140,560,1820,1880],[-560,-500,1880,2180],[500,560,1880,2180]])B.box(x1-x0,90,z1-z0,X((x0+x1)/2),0,Z((z0+z1)/2),{col:'#c4a676'});
 for(let i=0;i<14;i++){const a=i/14*TAU;B.box(60,40+(i%3)*20,60,X(Math.cos(a)*1300),0,Z(-300+Math.sin(a)*2300),{col:'#b89a6a',ry:a})}
 const pm=new T.MeshStandardMaterial({color:v3c('#d8b884'),roughness:.95});const pyr=(x,z,side,h)=>{const m=new T.Mesh(new T.ConeGeometry(side/Math.SQRT2,h,4,1),pm);m.rotation.y=Math.PI/4;m.position.set(x,h/2,z);sc.add(m)};
 pyr(lm.x+2600,lm.y-9200,9675,6120);pyr(lm.x-4200,lm.y-11500,10350,6570);pyr(lm.x+6500,lm.y-8000,4700,2950)}

/* Christ the Redeemer at true size (30 m statue on an 8 m pedestal, 28 m arm span) on a forested Corcovado; Sugarloaf by the bay; the city and the wave-patterned promenade */
const RIOC={};
function rioWaveTex(){return RIOC.w||(RIOC.w=(()=>{const t=v3TexCanvas(512,256,(x,W,H)=>{x.fillStyle='#f2efe6';x.fillRect(0,0,W,H);x.fillStyle='#1c1c1e';for(let b=0;b<2;b++){x.beginPath();const y0=b*H/2;x.moveTo(0,y0+H/4);for(let i=0;i<=W;i+=4)x.lineTo(i,y0+H/4+Math.sin(i/W*TAU*2)*H/9);for(let i=W;i>=0;i-=4)x.lineTo(i,y0+H/4+H/8+Math.sin(i/W*TAU*2)*H/9);x.closePath();x.fill()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})())}
function rioWinTex(){return RIOC.b||(RIOC.b=(()=>{const t=v3TexCanvas(128,256,(x,W,H)=>{x.fillStyle='#d8d2c4';x.fillRect(0,0,W,H);const r=mulberry(4);for(let y=8;y<H-8;y+=16)for(let i=6;i<W-6;i+=20){x.fillStyle=r()<.2?'#f6e6b0':r()<.5?'#2e4a5e':'#4a6a80';x.fillRect(i,y,13,10)}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})())}
function v3Cristo(g,sc,B){const T=THREE,L=g.L,cx=L.w/2;const r=mulberry(91);
 const mx=cx+600,mz=-7200,MH=2000;
 const mg=new T.ConeGeometry(1900,MH,48,18);const p=mg.attributes.position,cl=[];for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=(y+MH/2)/MH;const n=1+.12*Math.sin(x*.004+z*.003)+.08*Math.sin(x*.011-z*.009);if(k<.995){x*=n;z*=n}y+=Math.sin(x*.002)*80*(1-k);p.setXYZ(i,x,y,z);const rock=(Math.sin(x*.006+y*.004)>.55&&k>.35)||k>.93;cl.push(...(rock?[.36,.34,.32]:k>.6?[.12,.22,.1]:[.1,.2,.09]))}mg.setAttribute('color',new T.Float32BufferAttribute(cl,3));mg.computeVertexNormals();
 const mmat=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,envMapIntensity:.3});v3Hold(phTex('tex','granite').then(t=>{try{phTriplanar(mmat,t,1/260,phMean(t._img),true);V3.needCompile=true}catch(e){}}).catch(()=>{}));const mm=new T.Mesh(mg,mmat);mm.position.set(mx,MH/2-40,mz);sc.add(mm);
 const st=new T.MeshStandardMaterial({color:v3c('#ecebe4'),roughness:.6,envMapIntensity:.8,emissive:v3c('#3a3a36')});const S0=MH-30;const st3=new T.Group();st3.position.set(mx,S0,mz);sc.add(st3);
 const add=(geo,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(geo,st);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;st3.add(m);return m};
 add(new T.BoxGeometry(1,1,1),0,180,0,380,360,380);add(new T.BoxGeometry(1,1,1),0,370,0,420,30,420);
 const prof=[[170,0],[190,60],[178,300],[156,600],[144,780],[160,900],[150,980],[90,1010],[0,1012]].map(([a,b])=>new T.Vector2(a,b));const robe=new T.Mesh(new T.LatheGeometry(prof,40),st);robe.position.y=385;robe.castShadow=true;st3.add(robe);
 const BX=new T.BoxGeometry(1,1,1);for(const s of[-1,1]){add(BX,s*400,385+960,0,520,72,74);add(BX,s*420,385+880,0,470,110,26);add(BX,s*680,385+955,0,60,64,40)}
 add(new T.CylinderGeometry(42,48,70,16),0,385+1040,0,1,1,1);add(new T.SphereGeometry(1,24,18),0,385+1120,8,62,74,64);add(new T.SphereGeometry(1,20,14),0,385+1130,-14,66,70,60);
 const sp=new T.Mesh(new T.SphereGeometry(1,40,24),new T.MeshStandardMaterial({color:v3c('#5a5a54'),roughness:.8}));sp.scale.set(760,1750,650);sp.position.set(L.w+2600,0,L.h+900);sc.add(sp);
 const sp2=new T.Mesh(new T.SphereGeometry(1,30,20),new T.MeshStandardMaterial({color:v3c('#3e5a2e'),roughness:.9}));sp2.scale.set(780,520,680);sp2.position.set(L.w+2600,1500,L.h+900);sc.add(sp2);
 const sp3=new T.Mesh(new T.SphereGeometry(1,30,20),new T.MeshStandardMaterial({color:v3c('#3a4e2c'),roughness:.9}));sp3.scale.set(900,900,800);sp3.position.set(L.w+1500,0,L.h+600);sc.add(sp3);
 const wm=new T.MeshStandardMaterial({map:rioWinTex(),roughness:.6,envMapIntensity:.7});for(let i=0;i<30;i++){const w=160+r()*200,d=140+r()*160,h=280+r()*520;const m=new T.Mesh(new T.BoxGeometry(w,h,d),wm);const geo=m.geometry,uv=geo.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*w/200,uv.getY(k)*h/330);m.position.set(-900+i*(L.w+1800)/30+r()*30,h/2,-260-r()*900);m.castShadow=true;sc.add(m)}
 const pr=new T.Mesh(new T.PlaneGeometry(L.w+1800,240),new T.MeshStandardMaterial({map:rioWaveTex(),roughness:.7}));pr.material.map.repeat.set((L.w+1800)/480,1);pr.rotation.x=-Math.PI/2;pr.position.set(L.w/2,1.5,300);pr.receiveShadow=true;sc.add(pr);
 // the footvolley court near the water
 const c=fvCourt(L);B.box(c.W+60,1.4,c.H+60,c.cx,0,c.cy,{col:'#e8d6a8'});for(const[x,z,w,d]of[[c.cx,c.cy-c.H/2,c.W,5],[c.cx,c.cy+c.H/2,c.W,5],[c.cx-c.W/2,c.cy,5,c.H],[c.cx+c.W/2,c.cy,5,c.H]])B.box(w,2.4,d,x,0,z,{col:'#2a4aa8'});
 for(const s of[-1,1])B.cyl(4,118,c.cx,0,c.cy+s*(c.H/2+30),{col:'#d8d8d8'});
 const nt=v3TexCanvas(128,64,(x,W,H)=>{x.clearRect(0,0,W,H);x.strokeStyle='rgba(20,20,20,.9)';x.lineWidth=2;for(let i=0;i<=W;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i,H);x.stroke()}for(let j=0;j<=H;j+=8){x.beginPath();x.moveTo(0,j);x.lineTo(W,j);x.stroke()}x.fillStyle='#f4f4f4';x.fillRect(0,0,W,6)});nt.wrapS=T.RepeatWrapping;nt.repeat.set(6,1);
 const net=new T.Mesh(new T.PlaneGeometry(c.H+60,46),new T.MeshStandardMaterial({map:nt,transparent:true,alphaTest:.3,side:T.DoubleSide,roughness:.8}));net.rotation.y=Math.PI/2;net.position.set(c.cx,96,c.cy);sc.add(net)}

/* ---------- beach footvolley: 2 v 2 (NerfShark + Tico) against two Brazilian players, first to 5, no hands ---------- */
function fvCourt(L){return{cx:L.w/2,cy:L.h-560,W:810,H:400}}
const FVG=900;
function fvSetup(g,o){const c=fvCourt(g.L);g.fv=Object.assign(c,{us:0,them:0,phase:'point',t:1.6,server:-1,last:0,done:false,o,ball:{x:c.cx-200,y:c.cy,z:60,vx:0,vy:0,vz:0},
  bots:[{id:'mate',side:-1,x:c.cx-250,y:c.cy+110,hx:c.cx-250,hy:c.cy+110,shirt:'#ff8a1f',shorts:'#1c2430',skin:'#b07850',sk:.88,rt:0,jt:0},{id:'o1',side:1,x:c.cx+170,y:c.cy-90,hx:c.cx+170,hy:c.cy-90,shirt:'#ffd400',shorts:'#1f5fbf',skin:'#8a5a3c',sk:.8,rt:0,jt:0},{id:'o2',side:1,x:c.cx+290,y:c.cy+110,hx:c.cx+290,hy:c.cy+110,shirt:'#ffd400',shorts:'#1f5fbf',skin:'#c89a70',sk:.8,rt:0,jt:0}]});
 const P=g.P;P.x=c.cx-300;P.y=c.cy-60;P.vx=P.vy=0;for(const e of g.en)if(!e.stat&&!e.boss)e.dead=true;g.banner='FOOTVOLLEY · FIRST TO 5';g.bannerT=2.6;queueRadio([["MIRA","Footvolley was born on these beaches in 1965: volleyball rules, but no hands. Get under the ball and it bounces off you. FIRE spikes it."]])}
function fvAim(g,side,spike,shank){const f=g.fv,b=f.ball,o=-side;let tx=f.cx+o*(spike?f.W/2-70:60+Math.random()*(f.W/2-120)),ty=f.cy+(Math.random()-.5)*(f.H-90);if(shank){tx+=o*(Math.random()*340);ty+=(Math.random()-.5)*560}
 let T0=spike?.78:1.05+Math.random()*.3;for(let k=0;k<8;k++){const vx=(tx-b.x)/T0,vz=(0-b.z+.5*FVG*T0*T0)/T0;const tc=(f.cx-b.x)/vx;const zc=tc>0&&tc<T0?b.z+vz*tc-.5*FVG*tc*tc:999;if(zc>132)break;T0+=.12}
 b.vx=(tx-b.x)/T0;b.vy=(ty-b.y)/T0;b.vz=(0-b.z+.5*FVG*T0*T0)/T0;f.last=side;f.phase='rally';A.sfx('ui')}
function fvLand(f){const b=f.ball;const tl=(b.vz+Math.sqrt(Math.max(0,b.vz*b.vz+2*FVG*b.z)))/FVG;return[b.x+b.vx*tl,b.y+b.vy*tl,tl]}
function fvPoint(g,win,why){const f=g.fv;if(win<0)f.us++;else f.them++;f.phase='point';f.t=1.7;f.server=win;A.sfx(win<0?'intel':'hurt');
 g.banner=(why?why+' · ':'')+'YOU '+f.us+' – '+f.them+' BRAZIL';g.bannerT=1.6;
 if(f.us>=5){f.done=true;g.banner='YOU WIN THE MATCH '+f.us+'–'+f.them+'!';g.bannerT=3;objEvent('footvolley');A.sfx('win')}
 else if(f.them>=5){f.us=0;f.them=0;g.banner='BRAZIL WINS · REMATCH! 0–0';g.bannerT=2.6;f.server=1}}
function fvTick(g,dt){const f=g.fv;if(!f||f.done)return;if(f.us>=5&&!f.done){fvPoint(g,-1);return}const b=f.ball,P=g.P;
 for(const q of f.bots){q.jt=Math.max(0,q.jt-dt)}
 if(f.phase==='point'){f.t-=dt;const sv=f.server<0?f.bots[0]:f.bots[1];b.x=sv.x+f.server*-14;b.y=sv.y;b.z=70;b.vx=b.vy=b.vz=0;for(const q of f.bots){q.x+=(q.hx-q.x)*Math.min(1,dt*2);q.y+=(q.hy-q.y)*Math.min(1,dt*2)}if(f.t<=0){sv.jt=.35;fvAim(g,f.server,false,false)}return}
 const px=b.x;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vz-=FVG*dt;
 if((px-f.cx)*(b.x-f.cx)<0&&b.z<100){b.vx*=-.25;b.x=f.cx-Math.sign(px-f.cx)*-2+(px<f.cx?-4:4);fvPoint(g,-f.last,'NET');return}
 if(b.z<=0){const inC=Math.abs(b.x-f.cx)<=f.W/2&&Math.abs(b.y-f.cy)<=f.H/2;const ls=b.x<f.cx?-1:1;fvPoint(g,inC?-ls:-f.last,inC?'':'OUT');return}
 const bs=b.x<f.cx?-1:1,coming=f.last!==bs;const[lx,ly]=fvLand(f);
 for(const side of[-1,1]){const team=f.bots.filter(q=>q.side===side);let resp=null;
  const lin=Math.abs(lx-f.cx)<=f.W/2+10&&Math.abs(ly-f.cy)<=f.H/2+10;if(lin&&(coming&&bs===side||(f.last===-side&&Math.sign(lx-f.cx)===side))){if(side<0){if(hyp(lx-P.x,ly-P.y)>170)resp=team[0]}else resp=team.reduce((a,q)=>hyp(lx-q.x,ly-q.y)<hyp(lx-a.x,ly-a.y)?q:a,team[0])}
  for(const q of team){const tx=q===resp?lx-side*16:q.hx,ty=q===resp?ly:q.hy;const d=hyp(tx-q.x,ty-q.y),sp=(q===resp?235:150)*(side>0?1+(S.set.diff||1)*.04:1);if(d>2){const k=Math.min(d,sp*dt)/d;q.x+=(tx-q.x)*k;q.y+=(ty-q.y)*k}q.ang=Math.atan2(b.y-q.y,b.x-q.x)}}
 if(coming&&b.z<96&&b.z>4&&b.vz<120){
  if(bs<0&&hyp(P.x-b.x,P.y-b.y)<66){const spike=!!(I.fire||I.mdown||I.keys.KeyJ);P.jumpQ=spike?.15:0;fvAim(g,-1,spike,false);return}
  for(const q of f.bots){if(q.side!==bs||q.whiff>g.t||hyp(q.x-b.x,q.y-b.y)>50)continue;const rr=Math.random();if(rr>q.sk&&rr<q.sk+(1-q.sk)/2){q.whiff=g.t+.6;continue}q.jt=.35;fvAim(g,bs,Math.random()<.18,rr>q.sk);return}}
 if(hyp(P.x-f.cx,P.y-f.cy)>900&&g.t-(f.ft||-9)>4){f.ft=g.t;g.banner='BACK TO THE COURT!';g.bannerT=1.4}}
function fvLabel(g){const f=g.fv;return f?`Footvolley · You ${f.us} – ${f.them} Brazil · first to 5`:''}
function fvDraw2D(g,t){const f=g.fv;if(!f)return;cx.save();cx.fillStyle='rgba(240,225,180,.5)';cx.fillRect(f.cx-f.W/2,f.cy-f.H/2,f.W,f.H);cx.strokeStyle='#2a4aa8';cx.lineWidth=5;cx.strokeRect(f.cx-f.W/2,f.cy-f.H/2,f.W,f.H);cx.strokeStyle='#222';cx.lineWidth=4;cx.beginPath();cx.moveTo(f.cx,f.cy-f.H/2-30);cx.lineTo(f.cx,f.cy+f.H/2+30);cx.stroke();
 for(const q of f.bots){cx.fillStyle=q.shirt;cx.beginPath();cx.arc(q.x,q.y,15,0,TAU);cx.fill();cx.fillStyle=q.skin;cx.beginPath();cx.arc(q.x,q.y,7,0,TAU);cx.fill()}
 const b=f.ball;cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(b.x,b.y,10,6,0,0,TAU);cx.fill();cx.fillStyle='#ffd400';cx.beginPath();cx.arc(b.x,b.y-b.z*.5,9,0,TAU);cx.fill();cx.strokeStyle='#1f5fbf';cx.lineWidth=2;cx.stroke();cx.restore()}
function fvBallTex(){return RIOC.ball||(RIOC.ball=v3TexCanvas(256,128,(x,W,H)=>{const c=['#ffd400','#1f9f4a','#1f5fbf'];for(let i=0;i<6;i++){x.fillStyle=c[i%3];x.fillRect(i*W/6,0,W/6,H)}x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(i*W/6,0);x.lineTo(i*W/6,H);x.stroke()}}))}
function v3FvFrame(g,get,DT,t){const f=g.fv;if(!f)return;const T=THREE,K=g.fvk||(g.fvk={ball:{},sh:{}});const b=f.ball;
 const bo=get(K.ball,()=>{const m=new T.Mesh(new T.SphereGeometry(10,24,16),new T.MeshStandardMaterial({map:fvBallTex(),roughness:.4}));m.castShadow=true;return m});bo.position.set(b.x,b.z+10,b.y);bo.rotation.x+=DT*6;bo.rotation.z+=DT*4;
 const so=get(K.sh,()=>{const m=new T.Mesh(new T.CircleGeometry(12,20),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.35,depthWrite:false}));m.rotation.x=-Math.PI/2;return m});so.position.set(b.x,1.8,b.y);const k=clamp(1-b.z/400,.35,1);so.scale.set(k,k,k);
 for(const q of f.bots){const o=get(q,()=>{const o=new T.Group();const h=v3Human2({suit:q.shirt,pants:q.shorts,armor:q.shirt,glove:q.skin,boot:q.skin,pouch:q.shorts,skin:q.skin,s:1});v3Prep2(h,'relax');o.add(h);o.userData.h=h;return o});
  o.position.set(q.x,q.jt>0?Math.sin(q.jt/.35*Math.PI)*28:0,q.y);const mo=v3Track(o,q.x,q.y,DT);v3Face(o,mo,q.ang||0,DT,8);try{v3AnimHuman2(o.userData.h,mo,DT,t,0,0,1,{})}catch(_){}}}
