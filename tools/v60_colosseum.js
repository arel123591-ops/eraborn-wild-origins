/* v60: the Colosseum at true size (188 x 156 m, 48 m high, arena 83 x 48 m) as it stood when Titus opened it in 80 CE:
   80 bays, three arcades (Tuscan, Ionic, Corinthian) and the attic with its windows, shields and velarium masts,
   statues in the upper arches, the ground-floor ambulatory you can walk all the way round, 16 passages through the
   stands into the arena, stepped seating (marble below, wood at the top under a colonnade) and the emperor's box.
   Collision is analytic (no thousands of circles): COL.t() maps a point to its ring band. Plus the Arch of Titus
   at true size (15.4 m high, 13.5 m wide, 4.75 m deep). 45 units = 1 m. */
const COL={A0:1867,B0:1080,A1:4230,B1:3510,N:80,tW:.955,tP:.875,tI:.80,ARCH:[-2900,4450]};
function colAB(t){return[COL.A0+(COL.A1-COL.A0)*t,COL.B0+(COL.B1-COL.B0)*t]}
function colT(dx,dy){const e1=(dx/COL.A1)**2+(dy/COL.B1)**2;if(e1>1)return 2;const e0=(dx/COL.A0)**2+(dy/COL.B0)**2;if(e0<1)return -1;
 let lo=0,hi=1;for(let i=0;i<14;i++){const m=(lo+hi)/2,a=COL.A0+(COL.A1-COL.A0)*m,b=COL.B0+(COL.B1-COL.B0)*m;if((dx/a)**2+(dy/b)**2>1)lo=m;else hi=m}return(lo+hi)/2}
function colFree(R,x,y){const dx=x-R.cx,dy=y-R.cy,t=colT(dx,dy);if(t<0||t>1)return true;const[a,b]=colAB(t);let u=Math.atan2(dy/b,dx/a)/TAU*COL.N+.5;u=(u%COL.N+COL.N)%COL.N;const bay=Math.floor(u),f=u-bay;
 if(t>=COL.tW)return f>.22&&f<.78;if(t>=COL.tI)return Math.abs(t-COL.tP)<.013?(f>.2&&f<.8):true;return bay%5===0&&f>.12&&f<.88}
function ringOK(L,x,y,r){const R=L.ring;if(!R)return true;if(!colFree(R,x,y))return false;if(r<=0)return true;for(const[a,b]of CARVE_PROBE)if(!colFree(R,x+a*r,y+b*r))return false;return true}
function ringFix(L,o,r){for(let d=4;d<=200;d+=6)for(let k=0;k<16;k++){const a=k/16*TAU,x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;if(ringOK(L,x,y,r)&&(!L.carve||carveOKc(L,x,y,r))){const nx=x-o.x,ny=y-o.y,nl=hyp(nx,ny)||1;o.x=x;o.y=y;if(o.vx!==undefined){const vn=o.vx*(-nx/nl)+o.vy*(-ny/nl);if(vn>0){o.vx+=nx/nl*vn;o.vy+=ny/nl*vn}}return true}}return false}
/* cavea top height (units) by ring band t: podium 4 m, marble lower tiers, wooden top tier at 43.5 m */
function colCav(t){if(t<.03)return 180;if(t<.30)return 200+(t-.03)/.27*440;if(t<.62)return 760+(t-.30)/.32*530;if(t<.86)return 1420+(t-.62)/.24*300;return 1820+(t-.86)/.095*140}
function colPass(t){return Math.min(400,colCav(t)-25)}
/* procedural travertine (block courses, pores) and Roman brick */
function colTex(kind){const C=colTex.c||(colTex.c={});if(C[kind])return C[kind];const T=THREE;const t=v3TexCanvas(256,256,(x,W,H)=>{const r=mulberry(kind==='brick'?7:3);
 if(kind==='brick'){x.fillStyle='#9a5a3c';x.fillRect(0,0,W,H);for(let row=0;row<32;row++){const y=row*8,off=row%2?10:0;for(let c=-1;c<13;c++){const bx=c*20+off;x.fillStyle=`hsl(${14+r()*10},${40+r()*12}%,${30+r()*10}%)`;x.fillRect(bx+1,y+1,18,6)}}x.fillStyle='rgba(220,200,170,.18)';for(let i=0;i<500;i++)x.fillRect(r()*W,r()*H,1,1)}
 else{x.fillStyle='#e2d6be';x.fillRect(0,0,W,H);const ch=64;for(let row=0;row<4;row++){let cx0=-r()*60;while(cx0<W){const w=70+r()*90;const l=84+r()*8;x.fillStyle=`hsl(${38+r()*6},${24+r()*10}%,${l}%)`;x.fillRect(cx0+1,row*ch+1,w-2,ch-2);cx0+=w}}
  x.fillStyle='rgba(120,100,70,.55)';for(let row=0;row<=4;row++)x.fillRect(0,row*ch-1,W,2);for(let i=0;i<2600;i++){x.fillStyle=r()<.7?'rgba(110,90,60,.22)':'rgba(255,250,235,.25)';const s=r()<.9?1:2;x.fillRect(r()*W,r()*H,s*2,s)}
  for(let i=0;i<14;i++){x.fillStyle='rgba(90,75,55,.10)';x.fillRect(r()*W,r()*H,2+r()*4,20+r()*40)}}});
 t.wrapS=t.wrapT=T.RepeatWrapping;return C[kind]=t}
function colMats(){const T=THREE;if(colMats.m)return colMats.m;const tr=colTex('trav'),tb=colTex('brick');
 const travU=tr.clone();travU.needsUpdate=true;travU.repeat.set(1/240,1/240);const brickU=tb.clone();brickU.needsUpdate=true;brickU.repeat.set(1/240,1/240);
 const M={trav:new T.MeshStandardMaterial({map:travU,color:v3c('#dccaa8'),roughness:.88,envMapIntensity:.22}),travBox:new T.MeshStandardMaterial({map:tr,color:v3c('#dccaa8'),roughness:.88,envMapIntensity:.22}),
  brick:new T.MeshStandardMaterial({map:brickU,roughness:.92,side:T.DoubleSide,envMapIntensity:.3}),seats:new T.MeshStandardMaterial({vertexColors:true,roughness:.85,envMapIntensity:.2}),
  marble:new T.MeshStandardMaterial({color:v3c('#ddd6c8'),roughness:.45,envMapIntensity:.35}),bronze:new T.MeshStandardMaterial({color:v3c('#b08a4a'),roughness:.35,metalness:.85,envMapIntensity:1}),
  wood:new T.MeshStandardMaterial({color:v3c('#6a4a2c'),roughness:.8}),dark:new T.MeshBasicMaterial({color:v3c('#141008')}),
  floor:new T.MeshStandardMaterial({map:travU,color:v3c('#b8ab92'),roughness:.92,envMapIntensity:.2})};return colMats.m=M}
/* landmark hook: analytic collision ring, keep the arch site clear, arch piers as solids */
function colInit(L,lm){L.ring={cx:lm.x,cy:lm.y};const ax=lm.x+COL.ARCH[0],ay=lm.y+COL.ARCH[1];
 L.rocks=L.rocks.filter(k=>k.inv||Math.abs(k.x-ax)>760+k.r||Math.abs(k.y-ay)>420+k.r);if(L.kelp)L.kelp=L.kelp.filter(k=>Math.abs(k.x-ax)>700||Math.abs(k.y-ay)>380);
 L.rocks=L.rocks.filter(k=>k.inv||colT(k.x-lm.x,k.y-lm.y)>1.2||((k.x-lm.x)/(COL.A1+500))**2+((k.y-lm.y)/(COL.B1+500))**2>1);
 for(const sx of[-1,1])for(const dz of[-60,60])L.rocks.push({x:ax+sx*212,y:ay+dz,r:95,cr:95,inv:true})}
/* ---------------- 3D ---------------- */
function v3Colosseum(g,sc,B){const T=THREE,lm=g.L.lm,cx=lm.x,cz=lm.y,M=colMats(),N=COL.N,Q=x=>(x-.5)/N*TAU;
 const E=(t,ph)=>{const[a,b]=colAB(t);return[cx+a*Math.cos(ph),cz+b*Math.sin(ph)]};
 const basis=(t,ph)=>{const[a,b]=colAB(t),s=Math.sin(ph),c=Math.cos(ph);let xx=a*s,xz=-b*c;const l1=Math.hypot(xx,xz);xx/=l1;xz/=l1;let nx=b*c,nz=a*s;const l2=Math.hypot(nx,nz);nx/=l2;nz/=l2;return{X:new T.Vector3(xx,0,xz),Y:new T.Vector3(0,1,0),Z:new T.Vector3(nx,0,nz),nx,nz}};
 const chord=(t,i)=>{const p=E(t,Q(i)),q=E(t,Q(i+1));return Math.hypot(q[0]-p[0],q[1]-p[1])};
 const inst=(geo,mat,n,shadow)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.castShadow=!!shadow;m.receiveShadow=true;sc.add(m);return m};
 const mtx=new T.Matrix4(),sv=new T.Vector3(),qv=new T.Quaternion(),pv=new T.Vector3();
 const setM=(im,k,bs,x,y,z,sx,sy,sz)=>{mtx.makeBasis(bs.X,bs.Y,bs.Z);qv.setFromRotationMatrix(mtx);sv.set(sx,sy,sz);pv.set(x,y,z);mtx.compose(pv,qv,sv);im.setMatrixAt(k,mtx)};
 const arched=(W,hh,ow,top,D)=>{const s=new T.Shape(),r=ow/2,spr=top-r;s.moveTo(-W/2,0);s.lineTo(-r,0);s.lineTo(-r,spr);s.absarc(0,spr,r,Math.PI,0,true);s.lineTo(r,0);s.lineTo(W/2,0);s.lineTo(W/2,hh);s.lineTo(-W/2,hh);s.lineTo(-W/2,0);const geo=new T.ExtrudeGeometry(s,{depth:D,bevelEnabled:false,curveSegments:14});geo.translate(0,0,-D);return geo};
 // ---- outer facade: 3 arcades + attic ----
 const W0=304.6,TB=[0,472,1007,1529],TH=[472,535,522,631],D=105;
 for(let k=0;k<3;k++){const ow=W0*.56,top=k===0?315:375;const im=inst(arched(W0,TH[k],ow,top,D),M.trav,N,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph);setM(im,i,bs,p[0],TB[k],p[1],chord(1,i)/W0,1,1)}im.instanceMatrix.needsUpdate=true}
 {const win=new T.Shape();win.moveTo(-W0/2,0);win.lineTo(W0/2,0);win.lineTo(W0/2,TH[3]);win.lineTo(-W0/2,TH[3]);win.lineTo(-W0/2,0);const hole=new T.Path();hole.moveTo(-34,250);hole.lineTo(34,250);hole.lineTo(34,370);hole.lineTo(-34,370);hole.lineTo(-34,250);win.holes.push(hole);
  const gw=new T.ExtrudeGeometry(win,{depth:D,bevelEnabled:false});gw.translate(0,0,-D);const s2=new T.Shape();s2.moveTo(-W0/2,0);s2.lineTo(W0/2,0);s2.lineTo(W0/2,TH[3]);s2.lineTo(-W0/2,TH[3]);s2.lineTo(-W0/2,0);const gs=new T.ExtrudeGeometry(s2,{depth:D,bevelEnabled:false});gs.translate(0,0,-D);
  const a1=inst(gw,M.trav,N/2,true),a2=inst(gs,M.trav,N/2,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph);setM(i%2?a2:a1,i>>1,bs,p[0],TB[3],p[1],chord(1,i)/W0,1,1)}a1.instanceMatrix.needsUpdate=a2.instanceMatrix.needsUpdate=true}
 // engaged half-columns with capitals and bases, entablatures, attic pilasters, cornice, masts, shields
 {const col=inst(new T.CylinderGeometry(1,1,1,14),M.travBox,N*3,true),cap=inst(v3Geo('box'),M.travBox,N*6,false),ent=inst(v3Geo('box'),M.travBox,N*6,true),pil=inst(v3Geo('box'),M.travBox,N,false),mast=inst(new T.CylinderGeometry(1,1,1,6),M.wood,N,false),sh=inst(new T.CylinderGeometry(1,1,1,20),M.bronze,N/2,false);
  let c=0,cp=0,en=0;for(let i=0;i<N;i++){const ph=Q(i),bs=basis(1,ph),p=E(1,ph),phm=Q(i+.5),bm=basis(1,phm),pm=E(1,phm),cw=chord(1,i);
   for(let k=0;k<3;k++){const h=TH[k]-60-(k?50:0),y0=TB[k]+(k?50:0);setM(col,c++,bs,p[0],y0+h/2,p[1],22,h,22);setM(cap,cp++,bs,p[0]+bs.nx*8,y0+h-14,p[1]+bs.nz*8,62,28,40);setM(cap,cp++,bs,p[0]+bs.nx*8,y0+8,p[1]+bs.nz*8,56,16,40);
    setM(ent,en++,bm,pm[0]+bm.nx*14,TB[k]+TH[k]-60+30,pm[1]+bm.nz*14,cw+4,60,30);if(k)setM(ent,en++,bm,pm[0]+bm.nx*14,TB[k]+25,pm[1]+bm.nz*14,cw+2,50,24)}
   setM(pil,i,bs,p[0]+bs.nx*6,TB[3]+290,p[1]+bs.nz*6,44,520,14);setM(mast,i,bs,p[0]+bs.nx*16,2040,p[1]+bs.nz*16,7,330,7);
   if(i%2)setM(sh,i>>1,{X:bm.X,Y:bm.Z.clone().negate(),Z:bm.Y},pm[0]+bm.nx*6,TB[3]+430,pm[1]+bm.nz*6,52,8,52)}
  // top cornice
  for(let i=0;i<N;i++){const phm=Q(i+.5),bm=basis(1,phm),pm=E(1,phm);setM(ent,en++,bm,pm[0]+bm.nx*10,2135,pm[1]+bm.nz*10,chord(1,i)+6,42,48)}
  for(const m of[col,cap,ent,pil,mast,sh]){m.count=m===ent?en:m.count;m.instanceMatrix.needsUpdate=true}}
 // statues in the arches of the 2nd and 3rd arcades (on a sill), with balustrades
 {const n=N*2,ped=inst(v3Geo('box'),M.marble,n,false),bod=inst(new T.CylinderGeometry(.75,1,1,10),M.marble,n,true),hd=inst(v3Geo('sph'),M.marble,n,false),bal=inst(v3Geo('box'),M.travBox,n,false);let k2=0;
  for(let k=1;k<3;k++)for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph),x=p[0]-bs.nx*40,z=p[1]-bs.nz*40,y=TB[k]+50;setM(bal,k2,bs,p[0]-bs.nx*10,TB[k],p[1]-bs.nz*10,W0*.56,50,24);setM(ped,k2,bs,x,y+12,z,52,24,40);setM(bod,k2,bs,x,y+24+78,z,22,156,22);setM(hd,k2,bs,x,y+24+170,z,13,15,13);k2++}
  for(const m of[ped,bod,hd,bal])m.instanceMatrix.needsUpdate=true}
 // ---- ring strips: ceilings, floors, inner walls, passages, cavea ----
 const NS=N*2,pos=[],uv=[],bpos=[],buv=[],cpos=[],ccol=[];
 const quad=(P,U,a,b,c2,d,ua,ub,uc,ud)=>{P.push(...a,...b,...c2,...a,...c2,...d);U.push(...ua,...ub,...uc,...ua,...uc,...ud)};
 const P3=(t,ph,y)=>{const p=E(t,ph);return[p[0],y,p[1]]};
 const hband=(P,U,t0,t1,y,ph0,ph1,segs)=>{for(let j=0;j<segs;j++){const a=ph0+(ph1-ph0)*j/segs,b=ph0+(ph1-ph0)*(j+1)/segs;const[A0]=colAB(t0),[A1]=colAB(t1);quad(P,U,P3(t0,a,y),P3(t0,b,y),P3(t1,b,y),P3(t1,a,y),[a*A0,t0*2400],[b*A0,t0*2400],[b*A1,t1*2400],[a*A1,t1*2400])}};
 const vwall=(P,U,t,ph0,ph1,y0,y1,segs)=>{const[a]=colAB(t);for(let j=0;j<segs;j++){const p=ph0+(ph1-ph0)*j/segs,q=ph0+(ph1-ph0)*(j+1)/segs;quad(P,U,P3(t,p,y0),P3(t,q,y0),P3(t,q,y1),P3(t,p,y1),[p*a,y0],[q*a,y0],[q*a,y1],[p*a,y1])}};
 // ambulatory ceiling + upper corridor floors, floors, and the upper back wall
 hband(bpos,buv,COL.tI,COL.tW,420,0,TAU,NS);hband(bpos,buv,.87,COL.tW,1007,0,TAU,NS);hband(bpos,buv,.87,COL.tW,1529,0,TAU,NS);vwall(bpos,buv,.87,0,TAU,420,1830,NS);
 hband(pos,uv,COL.tI,1,1.5,0,TAU,NS);
 // pier ring between the two ground ambulatories (t .875)
 {const Wp=281,im=inst(arched(Wp,420,Wp*.6,330,80),M.trav,N,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(COL.tP,ph),p=E(COL.tP,ph);setM(im,i,bs,p[0]+bs.nx*40,0,p[1]+bs.nz*40,chord(COL.tP,i)/Wp,1,1)}im.instanceMatrix.needsUpdate=true}
 // inner substructure wall (t .80) and podium wall (t 0) with the 16 passages; passage walls, ceilings and floors
 for(let i=0;i<N;i++){const p0=Q(i),p1=Q(i+1),pa=Q(i+.12),pb=Q(i+.88);
  if(i%5){vwall(bpos,buv,COL.tI,p0,p1,0,420,2);vwall(pos,uv,0,p0,p1,0,180,2);continue}
  vwall(bpos,buv,COL.tI,p0,pa,0,420,1);vwall(bpos,buv,COL.tI,pb,p1,0,420,1);vwall(bpos,buv,COL.tI,pa,pb,colPass(COL.tI),420,2);
  vwall(pos,uv,0,p0,pa,0,180,1);vwall(pos,uv,0,pb,p1,0,180,1);vwall(pos,uv,0,pa,pb,colPass(0),180,2);
  const S=10;for(let j=0;j<S;j++){const t0=COL.tI*j/S,t1=COL.tI*(j+1)/S,h0=colPass(t0),h1=colPass(t1);
   for(const ph of[pa,pb]){const a=P3(t0,ph,0),b=P3(t1,ph,0),c2=P3(t1,ph,h1),d=P3(t0,ph,h0);quad(bpos,buv,a,b,c2,d,[t0*2400,0],[t1*2400,0],[t1*2400,h1],[t0*2400,h0])}
   quad(bpos,buv,P3(t0,pa,h0),P3(t1,pa,h1),P3(t1,pb,h1),P3(t0,pb,h0),[t0*2400,0],[t1*2400,0],[t1*2400,300],[t0*2400,300]);
   quad(pos,uv,P3(t0,pa,1.5),P3(t0,pb,1.5),P3(t1,pb,1.5),P3(t1,pa,1.5),[t0*2400,0],[t0*2400,300],[t1*2400,300],[t1*2400,0])}}
 // cavea: stepped seating rows (tread + riser), marble / travertine / wood, with dark vomitoria
 {const cA=new T.Color(),seg=NS;const sec=[[0,.03,'#d8d0c0'],[.03,.30,'#d2c9b6'],[.30,.62,'#c9bda4'],[.62,.86,'#bcae92'],[.86,.955,'#6a4c30']];
  const band=(t0,t1,y0,y1,hex,shade)=>{cA.set(hex).multiplyScalar(shade);for(let j=0;j<seg;j++){const a=j/seg*TAU,b=(j+1)/seg*TAU;const v=[P3(t0,a,y0),P3(t0,b,y0),P3(t1,b,y1),P3(t1,a,y1)];cpos.push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3]);for(let q=0;q<6;q++)ccol.push(cA.r,cA.g,cA.b)}};
  const step=.0165;let t=0;while(t<COL.tW-1e-4){const t1=Math.min(COL.tW,t+step),h0=colCav(t),h1=colCav(t1+1e-5);const sc2=sec.find(s=>t>=s[0]&&t<s[1])||sec[4];const alt=(Math.round(t/step)%2)?.93:1;
   band(t,t1,h0,h0,sc2[2],alt);band(t1,t1,h0,h1,sc2[2],.62);t=t1}
  // radial stairways and vomitoria as darker strips laid on the treads
  for(let i=0;i<N;i++){if(i%5!==2)continue;for(const[t0,t1]of[[.12,.15],[.42,.45],[.70,.73]]){const a=Q(i+.35),b=Q(i+.65),y=Math.max(colCav(t0),colCav(t1))+3;cpos.push(...P3(t0,a,y),...P3(t0,b,y),...P3(t1,b,y),...P3(t0,a,y),...P3(t1,b,y),...P3(t1,a,y));for(let q=0;q<6;q++)ccol.push(.06,.05,.04)}}
  // balteus walls between the tiers
  for(const tb of[.30,.62,.86]){const y0=colCav(tb-1e-4),y1=colCav(tb+1e-4)+40;band(tb,tb,y0,y1,'#d9cdb4',.92)}}
 const mk=(P,U,mat,dbl)=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));if(U)geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));geo.computeVertexNormals();const m=new T.Mesh(geo,mat);m.receiveShadow=true;m.castShadow=true;m.frustumCulled=false;if(dbl)m.material.side=T.DoubleSide;sc.add(m);return m};
 {const fm=mk(pos,uv,M.floor,false);fm.material.side=T.DoubleSide;fm.receiveShadow=false}mk(bpos,buv,M.brick,true).castShadow=false;
 {const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(cpos,3));geo.setAttribute('color',new T.Float32BufferAttribute(ccol,3));geo.computeVertexNormals();M.seats.side=T.DoubleSide;const m=new T.Mesh(geo,M.seats);m.receiveShadow=m.castShadow=true;m.frustumCulled=false;sc.add(m)}
 // colonnade crowning the cavea (porticus in summa cavea) with its roof
 {const im=inst(new T.CylinderGeometry(1,1.1,1,10),M.marble,N,true);for(let i=0;i<N;i++){const ph=Q(i),bs=basis(.945,ph),p=E(.945,ph);setM(im,i,bs,p[0],1960+100,p[1],14,200,14)}im.instanceMatrix.needsUpdate=true;const rp=[],ru=[];hband(rp,ru,.93,COL.tW,2160,0,TAU,NS);mk(rp,ru,M.wood,true)}
 // arena: sand floor, wooden trapdoors over the hypogeum lifts
 {const sand=new T.MeshStandardMaterial({color:v3c('#bda57a'),roughness:1});v3Hold(phTex('tex','sand').then(tx=>{const t2=tx.clone();t2.needsUpdate=true;t2.wrapS=t2.wrapT=T.RepeatWrapping;t2.repeat.set(14,8);sand.map=t2;sand.color.set(v3c('#a78e66'));sand.needsUpdate=true}).catch(()=>{}));
  const ar=new T.Mesh(new T.CircleGeometry(1,96),sand);ar.scale.set(COL.A0,COL.B0,1);ar.rotation.x=-Math.PI/2;ar.position.set(cx,1.2,cz);ar.receiveShadow=true;sc.add(ar);
  const r=mulberry(80);for(let i=0;i<14;i++){const a=r()*TAU,d=.25+r()*.55,x=cx+Math.cos(a)*COL.A0*d,z=cz+Math.sin(a)*COL.B0*d;if(Math.hypot(x-cx,z-cz)<140)continue;B.box(70,2,70,x,1.2,z,{col:'#5a3e26'})}}
 // the emperor's box (pulvinar) on the south side of the podium
 {const ph=Math.PI/2,bs=basis(.02,ph),p=E(.02,ph);const g2=new T.Group();g2.position.set(p[0],180,p[1]);g2.rotation.y=Math.atan2(-bs.nx,-bs.nz);sc.add(g2);
  const add=(geo,mat,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;g2.add(m)};
  add(v3Geo('box'),M.marble,0,20,60,420,40,180);for(const x of[-180,-60,60,180])add(new T.CylinderGeometry(1,1,1,12),M.marble,x,40+110,-10,12,220,12);add(v3Geo('box'),new T.MeshStandardMaterial({color:v3c('#5a1a4a'),roughness:.7,side:T.DoubleSide}),0,260,40,440,10,200);add(v3Geo('box'),M.bronze,0,40+4,-20,400,8,6)}
 // paved apron (17.5 m) with travertine bollards (cippi)
 {const ap=[],au=[];const ext=790;for(let j=0;j<NS;j++){const a=j/NS*TAU,b=(j+1)/NS*TAU;const o=(ph,dd)=>{const[x,z]=E(1,ph),bs=basis(1,ph);return[x+bs.nx*dd,1,z+bs.nz*dd]};quad(ap,au,o(a,0),o(b,0),o(b,ext),o(a,ext),[a*4230,0],[b*4230,0],[b*4230,ext],[a*4230,ext])}mk(ap,au,M.floor,false);
  const im=inst(v3Geo('box'),M.travBox,N,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph);setM(im,i,bs,p[0]+bs.nx*760,70,p[1]+bs.nz*760,40,140,40)}im.instanceMatrix.needsUpdate=true}
 v3ArchTitus(sc,B,cx+COL.ARCH[0],cz+COL.ARCH[1])}
/* the Arch of Titus (c. 81 CE, on the Via Sacra): 15.4 m high, 13.5 m wide, 4.75 m deep, one passage 5.36 x 8.3 m,
   composite half-columns, Victories in the spandrels, the dedication in the attic and, inside the passage, the two famous
   reliefs: the spoils of the Temple of Jerusalem with the menorah, and Titus in his triumphal chariot */
function v3ArchTitus(sc,B,ax,az){const T=THREE,M=colMats(),Dp=214,hw=304,pw=120.5,pt=374;const s=new T.Shape();
 s.moveTo(-hw,0);s.lineTo(-pw,0);s.lineTo(-pw,pt-pw);s.absarc(0,pt-pw,pw,Math.PI,0,true);s.lineTo(pw,0);s.lineTo(hw,0);s.lineTo(hw,470);s.lineTo(-hw,470);s.lineTo(-hw,0);
 const geo=new T.ExtrudeGeometry(s,{depth:Dp,bevelEnabled:false,curveSegments:20});geo.translate(0,0,-Dp/2);const body=new T.Mesh(geo,M.trav);body.position.set(ax,0,az);body.castShadow=body.receiveShadow=true;sc.add(body);
 B.box(640,30,Dp+36,ax,470,az,{col:'#dcd2bc'});B.box(600,180,Dp,ax,500,az,{col:'#e2d8c2'});B.box(624,14,Dp+20,ax,680,az,{col:'#d6ccb4'});
 for(const sd of[-1,1]){const fz=az+sd*(Dp/2+12);
  for(const px of[-280,-165,165,280]){B.box(54,100,30,ax+px,0,fz,{col:'#d8ceb6'});const c=new T.Mesh(new T.CylinderGeometry(17,19,330,14),M.marble);c.position.set(ax+px,100+165,fz);c.castShadow=true;sc.add(c);B.box(48,30,34,ax+px,430,fz,{col:'#e6dcc4'})}
  B.box(40,60,10,ax,pt-50,az+sd*(Dp/2+4),{col:'#e8dfcc'});
  for(const sx of[-1,1]){const v=new T.Mesh(new T.PlaneGeometry(120,70),new T.MeshStandardMaterial({map:titusTex('victory'),transparent:true,roughness:.8}));v.position.set(ax+sx*135,pt+5,az+sd*(Dp/2+1));v.scale.x=sx*(sd>0?1:-1);if(sd<0)v.rotation.y=Math.PI;sc.add(v)}
  const it=new T.Mesh(new T.PlaneGeometry(420,150),new T.MeshStandardMaterial({map:titusTex('insc'),roughness:.8}));it.position.set(ax,590,az+sd*(Dp/2+2));if(sd<0)it.rotation.y=Math.PI;sc.add(it)}
 for(const sd of[-1,1]){const m=new T.Mesh(new T.PlaneGeometry(200,90),new T.MeshStandardMaterial({map:titusTex(sd<0?'menorah':'triumph'),roughness:.85}));m.position.set(ax+sd*(pw-1),185,az);m.rotation.y=sd<0?Math.PI/2:-Math.PI/2;sc.add(m)}}
function titusTex(k){const C=titusTex.c||(titusTex.c={});if(C[k])return C[k];const stone='#ddd2bc',ink='rgba(70,58,44,.85)';
 const t=k==='insc'?v3TexCanvas(1024,360,(x,W,H)=>{x.fillStyle='#e9e1cd';x.fillRect(0,0,W,H);x.strokeStyle='#a89878';x.lineWidth=8;x.strokeRect(12,12,W-24,H-24);x.fillStyle='#3a3026';x.textAlign='center';x.font='700 64px Georgia,serif';x.fillText('SENATVS',W/2,96);x.fillText('POPVLVSQVE · ROMANVS',W/2,180);x.font='700 52px Georgia,serif';x.fillText('DIVO · TITO · DIVI · VESPASIANI · F',W/2,256);x.fillText('VESPASIANO · AVGVSTO',W/2,322)})
 :k==='victory'?v3TexCanvas(256,160,(x,W,H)=>{x.clearRect(0,0,W,H);x.fillStyle='rgba(225,216,196,.98)';x.strokeStyle=ink;x.lineWidth=3;x.beginPath();x.ellipse(110,90,22,40,-.6,0,TAU);x.fill();x.stroke();x.beginPath();x.arc(140,48,12,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(110,70);x.quadraticCurveTo(60,10,20,30);x.quadraticCurveTo(60,60,95,90);x.fill();x.stroke();x.beginPath();x.moveTo(150,70);x.lineTo(230,40);x.stroke();x.beginPath();x.arc(232,38,8,0,TAU);x.stroke()})
 :v3TexCanvas(512,230,(x,W,H)=>{x.fillStyle=stone;x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.18)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.22)');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle=ink;x.fillStyle='rgba(120,104,82,.55)';x.lineWidth=4;
  const fig=(fx,fy,s)=>{x.beginPath();x.arc(fx,fy-60*s,9*s,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(fx,fy-50*s);x.lineTo(fx-4*s,fy-10*s);x.lineTo(fx-14*s,fy+30*s);x.moveTo(fx-4*s,fy-10*s);x.lineTo(fx+10*s,fy+30*s);x.moveTo(fx,fy-40*s);x.lineTo(fx+14*s,fy-56*s);x.stroke()};
  if(k==='menorah'){for(let i=0;i<9;i++)fig(40+i*56,170,1);x.lineWidth=7;const mx=250,my=150;x.beginPath();x.moveTo(mx,my);x.lineTo(mx,my-110);x.stroke();for(const r of[30,52,74]){x.beginPath();x.arc(mx,my-110,r,0,Math.PI);x.stroke()}x.fillRect(mx-34,my,68,20);x.strokeRect(mx-34,my,68,20);x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(mx-60+i*40,my+24);x.lineTo(mx-60+i*40,my+46);x.stroke()}
   x.strokeRect(390,70,60,36);x.beginPath();x.moveTo(390,110);x.lineTo(450,110);x.stroke()}
  else{x.lineWidth=4;x.beginPath();x.ellipse(230,175,60,30,0,0,TAU);x.stroke();for(let h=0;h<4;h++){x.beginPath();x.ellipse(330+h*26,130,30,16,-.3,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(320+h*26,140);x.lineTo(312+h*26,190);x.moveTo(340+h*26,140);x.lineTo(348+h*26,190);x.stroke()}fig(230,140,1.25);fig(200,150,1.1);x.beginPath();x.moveTo(205,95);x.quadraticCurveTo(170,40,150,70);x.stroke();for(let i=0;i<4;i++)fig(40+i*40,175,1)}});
 return C[k]=t}
/* 2D board: the amphitheatre seen from above */
function colDraw2D(x,r){const A1=COL.A1,B1=COL.B1,A0=COL.A0,B0=COL.B0;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(80,90,A1+40,B1+40,0,0,TAU);x.fill();
 x.fillStyle='#d6cbb2';x.beginPath();x.ellipse(0,0,A1+790,B1+790,0,0,TAU);x.fill();x.fillStyle='#e8dcc2';x.beginPath();x.ellipse(0,0,A1,B1,0,0,TAU);x.fill();
 for(let k=0;k<40;k++){const t=k/40,[a,b]=colAB(t*.955);x.strokeStyle=k%2?'rgba(120,100,70,.35)':'rgba(255,250,235,.35)';x.lineWidth=18;x.beginPath();x.ellipse(0,0,a,b,0,0,TAU);x.stroke()}
 x.strokeStyle='rgba(90,70,45,.45)';x.lineWidth=10;for(const t of[.30,.62,.86]){const[a,b]=colAB(t);x.beginPath();x.ellipse(0,0,a,b,0,0,TAU);x.stroke()}
 x.fillStyle='rgba(60,45,30,.85)';for(let i=0;i<COL.N;i+=5){x.beginPath();for(let j=0;j<=8;j++){const t=j/8*COL.tI,[a,b]=colAB(t),ph=(i-.38)/COL.N*TAU;const px=a*Math.cos(ph),py=b*Math.sin(ph);j?x.lineTo(px,py):x.moveTo(px,py)}for(let j=8;j>=0;j--){const t=j/8*COL.tI,[a,b]=colAB(t),ph=(i+.38)/COL.N*TAU;x.lineTo(a*Math.cos(ph),b*Math.sin(ph))}x.fill()}
 const[ai,bi]=colAB(COL.tI);x.fillStyle='rgba(80,60,40,.75)';x.beginPath();x.ellipse(0,0,A1*.985,B1*.985,0,0,TAU);x.ellipse(0,0,ai,bi,0,0,TAU,true);x.fill('evenodd');
 x.fillStyle='#ead6a6';x.beginPath();x.ellipse(0,0,A0,B0,0,0,TAU);x.fill();x.strokeStyle='#f2ebe0';x.lineWidth=24;x.stroke();
 x.fillStyle='rgba(90,60,30,.6)';for(let i=0;i<14;i++){const a=r()*TAU,d=.25+r()*.55;x.fillRect(Math.cos(a)*A0*d-35,Math.sin(a)*B0*d-35,70,70)}}
