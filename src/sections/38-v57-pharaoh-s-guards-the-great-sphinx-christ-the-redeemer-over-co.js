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
/* v58: the Great Sphinx as a sculpted mesh at true proportions (73 m x 20 m x 19 m), loaded from assets/sphinx_mesh.txt (base64)
   (made by koko/sphinx_mesh.py). Weathered layers, restoration casing on the base and paws, nemes stripes, missing nose,
   the Dream Stele between the paws and the bedrock enclosure it was carved out of. */
const SPHX={};
function sphinxGeo(){if(SPHX.p)return SPHX.p;
 SPHX.p=fetch('assets/sphinx_mesh.txt',{credentials:'same-origin'}).then(r=>{if(!r.ok)throw new Error('sphinx '+r.status);return r.text()}).then(b64=>{if(b64.length>4e6||!/^[A-Za-z0-9+/=\s]+$/.test(b64))throw new Error('sphinx: bad data');const bin=atob(b64.replace(/\s+/g,'')),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);const buf=u8.buffer;
  const T=THREE,dv=new DataView(buf);if(buf.byteLength<36||dv.getUint32(0,true)!==0x58485053)throw new Error('sphinx: bad header');
  const nv=dv.getUint32(4,true),ni=dv.getUint32(8,true);if(nv<3||nv>65535||ni<3||ni>900000||ni%3||36+nv*8+ni*2>buf.byteLength)throw new Error('sphinx: bad size');
  const mn=[0,1,2].map(i=>dv.getFloat32(12+i*4,true)),s=[0,1,2].map(i=>dv.getFloat32(24+i*4,true));if(!mn.concat(s).every(Number.isFinite))throw new Error('sphinx: bad bbox');
  const q=new Uint16Array(buf,36,nv*3),ao=new Uint8Array(buf,36+nv*6,nv),rg=new Uint8Array(buf,36+nv*7,nv),ix=new Uint16Array(buf,36+nv*8,ni);
  for(let i=0;i<ni;i++)if(ix[i]>=nv)throw new Error('sphinx: bad index');
  const TONE=[v3c('#b5966c'),v3c('#b19a76'),v3c('#bf9a70'),v3c('#bc9e74'),v3c('#ae9874')],LAYER=v3c('#a48c6a');
  const pos=new Float32Array(nv*3),col=new Float32Array(nv*3),reg=new Float32Array(nv);
  for(let i=0;i<nv;i++){const x=mn[0]+q[i*3]*s[0],y=mn[1]+q[i*3+1]*s[1],z=mn[2]+q[i*3+2]*s[2];pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;
   const r=Math.min(rg[i],4);reg[i]=r;const c=TONE[r].clone();
   if(r===0&&y>2.6&&y<10.8)c.lerp(LAYER,.55+.25*Math.sin(y*2.3+Math.sin(z*.2)));
   const a=Math.pow(ao[i]/255,1.6),n=.94+.06*Math.sin(x*1.7+z*.9)*Math.sin(y*2.1-z*.4);col[i*3]=c.r*a*n;col[i*3+1]=c.g*a*n;col[i*3+2]=c.b*a*n}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(col,3));geo.setAttribute('aReg',new T.BufferAttribute(reg,1));
  geo.setIndex(new T.BufferAttribute(new Uint16Array(ix),1));geo.computeVertexNormals();geo.computeBoundingSphere();return geo});
 SPHX.p.catch(()=>{SPHX.p=null});return SPHX.p}
/* stone shader: sandstone triplanar + strata lines, restoration blocks on the casing and paws, stripes on the nemes (object space, metres) */
function sphinxMat(){const T=THREE,U={tMap:{value:SPHX.white||(SPHX.white=(()=>{const t=new T.DataTexture(new Uint8Array([200,200,200,255]),1,1,T.RGBAFormat);t.needsUpdate=true;return t})())},tMean:{value:new T.Vector3(.78,.78,.78)}};
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,envMapIntensity:.35});m.userData.U=U;
 m.onBeforeCompile=sh=>{sh.uniforms.tMap=U.tMap;sh.uniforms.tMean=U.tMean;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aReg;varying float vReg;varying vec3 vSP;varying vec3 vSN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSP=position;vSN=normal;vReg=aReg;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>',`#include <common>
uniform sampler2D tMap;uniform vec3 tMean;varying float vReg;varying vec3 vSP;varying vec3 vSN;
float sh1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`).replace('#include <color_fragment>',`#include <color_fragment>
{vec3 n=normalize(vSN);vec3 bw=pow(abs(n),vec3(4.));bw/=(bw.x+bw.y+bw.z+1e-5);vec3 P=vSP*.26;
 vec3 tx=pow(texture2D(tMap,P.zy).rgb,vec3(2.2))*bw.x+pow(texture2D(tMap,P.xz).rgb,vec3(2.2))*bw.y+pow(texture2D(tMap,P.xy).rgb,vec3(2.2))*bw.z;
 vec3 tr=clamp(tx/max(pow(tMean,vec3(2.2)),vec3(.02)),.5,1.6);float tl=dot(tr,vec3(.299,.587,.114));diffuseColor.rgb*=mix(vec3(1.),mix(vec3(tl),tr,.35),.6);
 float y=vSP.y;
 if(vReg<.5){float st=sin(y*9.7+sin(vSP.z*.35)*1.3)*.5+.5;diffuseColor.rgb*=.93+.07*st;float ln=abs(fract(y*1.31+.15*sin(vSP.z*.27))-.5);diffuseColor.rgb*=mix(.86,1.,smoothstep(.0,.06,ln));}
 else if(vReg<1.5||vReg>3.5){float rh=.62;float row=floor(y/rh);float al=abs(n.x)>abs(n.z)?vSP.z:vSP.x;if(n.y>.75){row=floor(vSP.z/rh);al=vSP.x;y=vSP.z;}
  float off=mod(row,2.)*.57;float bl=1.15;float f1=fract(y/rh),f2=fract((al+off)/bl);float d=min(min(f1,1.-f1)*rh,min(f2,1.-f2)*bl);
  float h=sh1(vec2(row,floor((al+off)/bl)));diffuseColor.rgb*=(.9+.16*h)*mix(.6,1.,smoothstep(.015,.05,d));}
 else if(vReg>2.5){float s=sin(y*17.4+(abs(vSP.x)>2.3?vSP.z*1.2:0.));diffuseColor.rgb*=.92+.08*smoothstep(-.3,.3,s);}
}`)};m.customProgramCacheKey=()=>'sphinx-stone-1';
 v3Hold(phTex('tex','sandstone').then(t=>{U.tMap.value=t;const mv=phMean(t._img);if(mv)U.tMean.value.copy(mv)}).catch(()=>{}));return m}
/* the Dream Stele (red granite, 3.6 m) with its carved lunette: winged sun, Thutmose IV offering to two sphinxes, text below */
function steleTex(){return SPHX.st||(SPHX.st=v3TexCanvas(256,384,(x,W,H)=>{x.fillStyle='#8a5a50';x.fillRect(0,0,W,H);const r=mulberry(14);for(let i=0;i<1600;i++){x.fillStyle=r()<.5?'rgba(40,20,20,.35)':'rgba(220,190,180,.25)';x.fillRect(r()*W,r()*H,2,2)}
 x.strokeStyle='rgba(40,22,20,.85)';x.fillStyle='rgba(40,22,20,.8)';x.lineWidth=3;x.beginPath();x.ellipse(W/2,40,16,12,0,0,TAU);x.fill();for(const s of[-1,1]){x.beginPath();x.moveTo(W/2+s*16,40);x.quadraticCurveTo(W/2+s*70,22,W/2+s*112,44);x.lineTo(W/2+s*20,48);x.fill()}
 for(const s of[-1,1]){const cx=W/2+s*62;x.fillRect(cx-34,118,68,16);x.beginPath();x.moveTo(cx+s*30,118);x.lineTo(cx+s*30,92);x.lineTo(cx+s*20,86);x.lineTo(cx+s*12,100);x.lineTo(cx-s*30,104);x.lineTo(cx-s*34,118);x.fill();x.fillRect(cx-s*48,92,10,36);x.beginPath();x.arc(cx-s*43,86,6,0,TAU);x.fill()}
 x.fillRect(W/2-6,120,12,16);x.beginPath();x.moveTo(20,150);x.lineTo(W-20,150);x.stroke();
 for(let row=0;row<14;row++)for(let c=0;c<11;c++){const k=r();x.globalAlpha=.75;const px=22+c*20,py=170+row*15;if(k<.3)x.fillRect(px,py,12,4);else if(k<.55){x.beginPath();x.arc(px+6,py+4,4,0,TAU);x.stroke()}else if(k<.75){x.beginPath();x.moveTo(px,py+8);x.lineTo(px+6,py);x.lineTo(px+12,py+8);x.stroke()}else x.fillRect(px+4,py,4,10)}
 x.globalAlpha=1}))}
function v3Sphinx(g,sc,B,X,Z){const T=THREE,lm=g.L.lm,SC=45;
 const grp=new T.Group();grp.position.set(lm.x,0,lm.y);sc.add(grp);const mat=sphinxMat();
 v3Hold(sphinxGeo().then(geo=>{if(V3.g!==g)return;const m=new T.Mesh(geo,mat);m.scale.setScalar(SC);m.castShadow=m.receiveShadow=true;grp.add(m);V3.needCompile=true})
  .catch(e=>{console.warn(String(e));if(V3.g===g)v3SphinxBlocks(g,sc,B,X,Z,true)}));
 // Dream Stele against the chest, between the paws
 const sm=new T.MeshStandardMaterial({map:steleTex(),roughness:.55,envMapIntensity:.6}),sg=v3S('#7a4c44',{rough:.6});const shp=new T.Shape();shp.moveTo(-1.2,0);shp.lineTo(1.2,0);shp.lineTo(1.2,2.4);shp.absarc(0,2.4,1.2,0,Math.PI,false);shp.lineTo(-1.2,0);
 const sgeo=new T.ExtrudeGeometry(shp,{depth:.7,bevelEnabled:false,curveSegments:20});const uv=sgeo.attributes.uv,sp=sgeo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(sp.getX(i)+1.2)/2.4,sp.getY(i)/3.6);
 const st=new T.Mesh(sgeo,[sm,sg]);st.scale.setScalar(SC);st.position.set(0,0,14.95*SC);st.castShadow=true;grp.add(st);
 // the bedrock enclosure the Sphinx was cut from: layered rock walls on three sides, open toward the temple
 const rm=new T.MeshStandardMaterial({vertexColors:true,color:v3c('#b49870'),roughness:.97,envMapIntensity:.25});v3Hold(phTex('tex','sandstone').then(t=>{try{phTriplanar(rm,t,1/170,phMean(t._img),true);V3.needCompile=true}catch(e){}}).catch(()=>{}));
 const wall=(x0,x1,z0,z1,h,seed)=>{const w=x1-x0,d=z1-z0,geo=new T.BoxGeometry(w,h,d,Math.max(2,Math.round(w/40)),12,Math.max(2,Math.round(d/40)));const p=geo.attributes.position,c=[];const r=mulberry(seed);const lay=[];for(let i=0;i<12;i++)lay.push(r());
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=(y+h/2)/h;const band=lay[Math.min(11,Math.floor(k*12))];if(Math.abs(x)<w/2-1&&Math.abs(z)<d/2-1&&y>h/2-1){y+=Math.sin(x*.013+z*.017)*14}else{const j=(band-.5)*26+Math.sin(x*.05+z*.04+k*9)*6;if(w<d)x+=Math.sign(x)*j*(k<.98?1:.3);else z+=Math.sign(z)*j*(k<.98?1:.3)}p.setXYZ(i,x,y,z);const tn=.62+band*.3;c.push(.9*tn,.78*tn,.6*tn)}
  geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.computeVertexNormals();const m=new T.Mesh(geo,rm);m.position.set(lm.x+(x0+x1)/2,h/2-2,lm.y+(z0+z1)/2);m.castShadow=m.receiveShadow=true;sc.add(m)};
 wall(-760,-640,-1980,560,250,11);wall(640,760,-1980,560,250,12);wall(-760,760,-2100,-1980,290,13);
 for(const s of[-1,1])wall(s>0?640:-760,s>0?760:-640,560,700,150,14+s);
 // the Sphinx Temple in front (built from the stone cut out around the Sphinx), the causeway posts and the pyramids behind
 for(const[x0,x1,z0,z1]of[[-560,-140,1820,1880],[140,560,1820,1880],[-560,-500,1880,2180],[500,560,1880,2180]])B.box(x1-x0,90,z1-z0,X((x0+x1)/2),0,Z((z0+z1)/2),{col:'#c4a676'});
 const pm=new T.MeshStandardMaterial({color:v3c('#d8b884'),roughness:.95});const pyr=(x,z,side,h,cap)=>{const geo=new T.ConeGeometry(side/Math.SQRT2,h,4,8);if(cap){const p=geo.attributes.position,c=[];for(let i=0;i<p.count;i++){const k=(p.getY(i)+h/2)/h;const v=k>.86?[1,.96,.88]:[.86,.78,.62];c.push(...v)}geo.setAttribute('color',new T.Float32BufferAttribute(c,3))}const m=new T.Mesh(geo,cap?new T.MeshStandardMaterial({vertexColors:true,color:v3c('#e8cc9a'),roughness:.95}):pm);m.rotation.y=Math.PI/4;m.position.set(x,h/2,z);sc.add(m)};
 pyr(lm.x+2600,lm.y-9200,9675,6120,true);pyr(lm.x-4200,lm.y-11500,10350,6570);pyr(lm.x+6500,lm.y-8000,4700,2950)}

/* fallback if assets/sphinx.bin cannot load: the older block-built Sphinx */
function v3SphinxBlocks(g,sc,B,X,Z,only){const T=THREE,lm=g.L.lm;const sm=new T.MeshStandardMaterial({color:v3c('#cfae7a'),roughness:.93,envMapIntensity:.4});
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
 grp.scale.set(1,.75,.9);sc.add(grp);if(only)return;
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

/* ---------- beach footvolley: 2 v 2 (MerfShark + Tico) against two Brazilian players, first to 5, no hands ---------- */
function fvCourt(L){return{cx:L.w/2,cy:L.h-560,W:810,H:400}}
const FVG=900;
/* ---------- v78 beach footvolley: realistic scanned players, human motion, MerfShark's football skills ----------
   Real footvolley flow (up to 3 touches a side, no hands): receive -> set -> attack. Every touch is a move with a wind-up, a contact
   moment and a follow-through: foot juggle, thigh control, chest control, header (jumping), volley kick and the bicycle kick (mספרת).
   The player is placed by the move so the body part meets the ball exactly where its flight puts it at the contact moment (the ball's
   flight is never bent); in 3D the drawn ball is snapped onto the real bone at contact. MerfShark: no button = control the ball
   (chest / thigh / foot juggle), FIRE = header or volley kick over the net, JUMP when the ball is high = bicycle kick. On our serve
   MerfShark juggles the ball (foot, foot, thigh) until FIRE or the timer, then tosses and kicks it over. */
const FVM={kick:{tc:.2,T:.62,reach:62},jug:{tc:.13,T:.36,reach:52},thigh:{tc:.16,T:.42,reach:54},chest:{tc:.18,T:.5,reach:54},head:{tc:.3,T:.72,reach:58},bike:{tc:.42,T:1.35,reach:60}};
/* where the ball (its lowest point) meets each body part, measured on the posed scans: f = ahead of the body, pz = height, h = heights the move can take */
const FVC={bot:{kick:{f:33,pz:6,h:[1,20]},jug:{f:12,pz:8,h:[0,16]},thigh:{f:11,pz:25,h:[17,34]},chest:{f:9,pz:34,h:[28,46]},head:{f:8,pz:53,h:[44,74]},bike:{f:-15,pz:48,h:[44,90]}},
 hero:{kick:{f:30,pz:10,h:[2,24]},jug:{f:16,pz:8,h:[0,18]},thigh:{f:15,pz:36,h:[25,45]},chest:{f:7,pz:50,h:[42,61]},head:{f:10,pz:72,h:[60,96]},bike:{f:-33,pz:52,h:[46,96]}}};
const fvM=(A,k)=>Object.assign({},FVM[k],FVC[A&&A.side===-1&&!A.id?'hero':'bot'][k]);
const FVP={src:{},ask:false,fail:{}};
function fvpLoad(){if(FVP.ask||!window.THREE||!THREE.GLTFLoader||!THREE.SkeletonUtils||S.set.photo===false)return;FVP.ask=true;
 for(const k of['br','tico'])assetLoad44(`assets/m_fv_${k}.json`,gl=>{let sk=null;gl.scene.traverse(o=>{if(o.isSkinnedMesh&&!sk)sk=o});if(!sk){FVP.fail[k]=1;return}
  gl.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;const m=o.material;if(m){m.roughness=.62;m.metalness=0;m.envMapIntensity=.5;m.side=THREE.FrontSide;if(m.map){m.map.encoding=THREE.sRGBEncoding;m.map.anisotropy=v3Aniso(8)}m.userData.keep=true}}});
  FVP.src[k]=gl.scene},undefined,e=>{FVP.fail[k]=1;console.warn('fvp',k,e&&e.message||e)})}
function fvSkin(tone){return root=>{const mats=[];root.traverse(o=>{if(o.isMesh&&o.material){const m=o.material.clone();if(o.isSkinnedMesh)m.skinning=true;m.userData.keep=true;m.emissive=new THREE.Color(0,0,0);if(tone&&m.color)m.color.setRGB(tone[0],tone[1],tone[2]);o.material=m;mats.push(m)}});return mats}}
/* smooth keyframe curve: [[time,value],...] eased with smoothstep between keys */
function fvK(k,x){if(x<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++){const a=k[i-1],b=k[i];if(x<=b[0]){const f=(x-a[0])/Math.max(1e-4,b[0]-a[0]),s=f*f*(3-2*f);return a[1]+(b[1]-a[1])*s}}return k[k.length-1][1]}
const fvSS=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
function fvSetup(g,o){const c=fvCourt(g.L);g.fv=Object.assign(c,{us:0,them:0,phase:'point',t:1.8,server:-1,last:0,done:false,o,ts:null,tc:0,fbuf:-9,jbuf:-9,pw:0,pt:-9,
  ball:{x:c.cx-200,y:c.cy,z:60,vx:0,vy:0,vz:0,sx:0,sz:0},
  bots:[{id:'mate',side:-1,x:c.cx-250,y:c.cy+110,hx:c.cx-250,hy:c.cy+110,shirt:'#ff8a1f',shorts:'#1c2430',skin:'#b07850',sk:.88,model:'tico',vx:0,vy:0,cd:0,react:0},
   {id:'o1',side:1,x:c.cx+170,y:c.cy-90,hx:c.cx+170,hy:c.cy-90,shirt:'#ffd400',shorts:'#1f5fbf',skin:'#8a5a3c',sk:.8,model:'br',tone:[.84,.8,.78],vx:0,vy:0,cd:0,react:0},
   {id:'o2',side:1,x:c.cx+290,y:c.cy+110,hx:c.cx+290,hy:c.cy+110,shirt:'#ffd400',shorts:'#1f5fbf',skin:'#c89a70',sk:.8,model:'br',tone:[1.06,1.03,1],vx:0,vy:0,cd:0,react:0}]});
 const P=g.P;P.x=c.cx-300;P.y=c.cy-60;P.vx=P.vy=0;P.mv=null;P.cd=0;P.side=-1;P.juggle=null;for(const e of g.en)if(!e.boss&&(!e.stat||e.type==='drone'||e.type==='turret'))e.dead=true;g.banner='FOOTVOLLEY · FIRST TO 5';g.bannerT=2.6;
 queueRadio([["MIRA","Footvolley was born on these beaches in 1965: volleyball rules, no hands, three touches a side."],["MIRA","Stand under the ball and you control it. FIRE heads or volleys it over the net. JUMP when it's high for a bicycle kick."]])}
function fvAim(g,side,spike,shank,lvl){const f=g.fv,b=f.ball,o=-side;lvl=lvl??(spike?1:0);let tx=f.cx+o*(lvl>0?f.W/2-70:60+Math.random()*(f.W/2-120)),ty=f.cy+(Math.random()-.5)*(f.H-90);if(shank){tx+=o*(Math.random()*340);ty+=(Math.random()-.5)*560}
 let T0=lvl>=2?.62:lvl>=1?.78:1.05+Math.random()*.3;for(let k=0;k<10;k++){const vx=(tx-b.x)/T0,vz=(0-b.z+.5*FVG*T0*T0)/T0;const tc=(f.cx-b.x)/vx;const zc=tc>0&&tc<T0?b.z+vz*tc-.5*FVG*tc*tc:999;if(zc>132)break;T0+=.1}
 b.vx=(tx-b.x)/T0;b.vy=(ty-b.y)/T0;b.vz=(0-b.z+.5*FVG*T0*T0)/T0;f.last=side;f.phase='rally';A.sfx('ui')}
/* a touch that keeps the ball on our side: rise to apex H, come down to height zt at (tx,ty) */
function fvPass(g,side,tx,ty,H,zt,err){const f=g.fv,b=f.ball;if(err){tx+=(Math.random()-.5)*err;ty+=(Math.random()-.5)*err}const lim=f.cx+side*14;tx=side<0?Math.min(tx,lim):Math.max(tx,lim);
 const vz=Math.sqrt(2*FVG*Math.max(12,H-b.z)),T=(vz+Math.sqrt(Math.max(0,vz*vz+2*FVG*(b.z-zt))))/FVG;b.vx=(tx-b.x)/T;b.vy=(ty-b.y)/T;b.vz=vz;f.last=side;f.phase='rally';A.sfx('ui')}
function fvLand(f){const b=f.ball;const tl=(b.vz+Math.sqrt(Math.max(0,b.vz*b.vz+2*FVG*b.z)))/FVG;return[b.x+b.vx*tl,b.y+b.vy*tl,tl]}
/* where the ball is when it falls to height h (or now, if it's already below) */
function fvAt(f,h){const b=f.ball;if(b.z<=h&&b.vz<=0)return[b.x,b.y,0];const d=b.vz*b.vz+2*FVG*(b.z-h);if(d<0)return fvLand(f);const tl=(b.vz+Math.sqrt(d))/FVG;return[b.x+b.vx*tl,b.y+b.vy*tl,tl]}
function fvPoint(g,win,why){const f=g.fv;f.rallyN=(f.rallyN||0)+1;f.passTo=null;if(win<0)f.us++;else f.them++;f.phase='point';f.t=1.9;f.server=win;f.pw=win;f.pt=g.t;f.ts=null;f.tc=0;A.sfx(win<0?'intel':'hurt');
 for(const q of[g.P,...f.bots]){q.mv=null;q.cd=0;q.juggle=null}g.banner=(why?why+' · ':'')+'YOU '+f.us+' – '+f.them+' BRAZIL';g.bannerT=1.6;
 if(f.us>=5){f.done=true;g.banner='YOU WIN THE MATCH '+f.us+'–'+f.them+'!';g.bannerT=3;objEvent('footvolley');A.sfx('win')}
 else if(f.them>=5){f.us=0;f.them=0;g.banner='BRAZIL WINS · REMATCH! 0–0';g.bannerT=2.6;f.server=1}}
function fvMoveKeys(){const k=I.keys;return!!(k.KeyW||k.KeyA||k.KeyS||k.KeyD||k.ArrowUp||k.ArrowDown||(I.stick&&I.stick.on))}
/* can actor A start move k now? (ball flight predicted to the contact moment) */
function fvFits(g,A,k,face){const f=g.fv,b=f.ball,M=fvM(A,k),w=M.tc;const bz=b.z+b.vz*w-.5*FVG*w*w;if(bz<M.h[0]||bz>M.h[1])return null;
 const bx=b.x+b.vx*w,by=b.y+b.vy*w,tx=bx-Math.cos(face)*M.f,ty=by-Math.sin(face)*M.f;if(hyp(tx-A.x,ty-A.y)>M.reach)return null;
 const side=A.side;if(Math.sign(tx-f.cx)!==side&&Math.abs(tx-f.cx)>4)return null;return{bx,by,bz,tx,ty}}
function fvStart(g,A,k,plan,fit){const M=fvM(A,k);A.mv={k,t:0,tc:M.tc,T:M.T,leg:plan.leg??(Math.random()<.5?0:1),face:plan.face,lift:k==='head'||k==='bike'?Math.max(k==='bike'?14:2,fit.bz-M.pz):0,
  x0:A.x,y0:A.y,tx:fit.tx,ty:fit.ty,bx:fit.bx,by:fit.by,bz:fit.bz,plan,hit:false,whiff:!!plan.whiff};if(k==='bike')A.mv.T+=0}
/* the contact moment: the ball is exactly where its flight put it; send it on */
function fvContact(g,A){const f=g.fv,b=f.ball,mv=A.mv,pl=mv.plan,side=A.side;mv.hit=true;A.cd=.28;if(mv.whiff)return;
 b.x=mv.bx;b.y=mv.by;b.z=Math.max(1,mv.bz);
 if(f.ts!==side){f.ts=side;f.tc=0}f.tc++;f.lastA=A;if(f.tc>3){fvPoint(g,-side,'4 TOUCHES');return}
 if(pl.out==='over')fvAim(g,side,pl.lvl>0,!!pl.shank,pl.lvl);else fvPass(g,side,pl.tx,pl.ty,pl.H,pl.zt||44,pl.err||0);
 b.sx=(mv.k==='bike'?3:mv.k==='kick'?2:1)*(Math.random()<.5?-1:1);f.vc={t:g.t,A,k:mv.k,leg:mv.leg,bx:b.x,by:b.y,bz:b.z};mv.showC=1;
 if(mv.k==='bike'){g.banner=side<0?'BICYCLE KICK!':'BRAZIL BICYCLE KICK!';g.bannerT=1.2;try{A.sfx('snipe')}catch(_){}}
 if(side<0&&A===g.P&&(mv.k==='head'||mv.k==='kick')&&pl.out==='over'&&pl.lvl>0){g.banner=mv.k==='head'?'HEADER!':'VOLLEY!';g.bannerT=.9}}
function fvMoveTick(g,A,dt){const mv=A.mv;if(!mv)return;mv.t+=dt;const isP=A===g.P;
 if(!mv.hit){const s=fvSS(mv.t/mv.tc);A.x=lerp(mv.x0,mv.tx,s);A.y=lerp(mv.y0,mv.ty,s);if(mv.t>=mv.tc)fvContact(g,A)}else{A.x=mv.tx;A.y=mv.ty}
 if(isP){A.vx=A.vy=0;A.ang=mv.face}else A.vx=A.vy=0;
 if(mv.t>=mv.T)A.mv=null}
/* player intent -> candidate moves */
function fvPlayer(g,dt){const f=g.fv,P=g.P,b=f.ball;if(P.mv||P.cd>0||f.phase!=='rally')return;const bs=b.x<f.cx?-1:1;if(bs!==-1)return;
 const n=f.ts===-1?f.tc:0,fire=g.t-f.fbuf<.32,jump=g.t-f.jbuf<.4,net=0,away=Math.PI,yA=clamp((f.cy-P.y)/400,-.35,.35),tico=f.bots[0];const tries=[];
 const ticoOk=tico&&tico.x<f.cx-40&&hyp(tico.x-P.x,tico.y-P.y)>90&&f.lastA!==tico;
 if(jump)tries.push(['bike',{out:'over',lvl:2,face:away+yA}]);
 if(fire||n>=2){tries.push(['head',{out:'over',lvl:fire?1:0,face:net-yA}],['kick',{out:'over',lvl:fire&&b.z>14?1:0,face:net-yA}],['thigh',{out:'over',lvl:0,face:net}],['chest',{out:'over',lvl:0,face:net}],['jug',{out:'over',lvl:0,face:net}])}
 else if(n===1&&ticoOk&&f.lastA===P){/* second touch, no button: set it up for Tico to attack */const tx=Math.min(tico.x+10,f.cx-60),ty=tico.y,fa=Math.atan2(ty-P.y,tx-P.x);const pl={out:'pass',tx,ty,H:150,zt:56,face:fa,to:tico};for(const k of['head','chest','thigh','jug'])tries.push([k,pl])}
 else{/* no button: control it (chest, thigh or a foot juggle) and keep it up for the next touch */if(f.pkeyP!==f.rallyN+':'+n){f.pkeyP=f.rallyN+':'+n;const r=Math.random();P.pref=r<.4?'chest':r<.75?'thigh':'jug'}
  const tx=P.x+40,ty=P.y,pl={out:'pass',tx,ty,H:Math.max(b.z+30,124),zt:50,face:net};const late=b.z<fvM(P,P.pref).h[0]+2;tries.push([P.pref,pl]);
  const[hx,hy]=fvAt(f,fvM(P,'chest').pz);if(late||hyp(hx-P.x,hy-P.y)>70)for(const k of['chest','thigh','jug','head'])if(k!==P.pref)tries.push([k,pl])}
 for(const[k,pl]of tries){const fit=fvFits(g,P,k,pl.face);if(fit){fvStart(g,P,k,pl,fit);if(pl.to)f.passTo=pl.to;if(k==='bike')f.jbuf=-9;if(pl.lvl>0)f.fbuf=-9;return}}
 /* assist: no movement input and the ball is dropping near -> drift under it */
 if(!fvMoveKeys()){const pz=fvM(P,fire||jump?'head':P.pref||'chest').pz;const[lx,ly]=fvAt(f,pz);const fw=fvM(P,P.pref||'chest').f;if(hyp(lx-P.x,ly-P.y)<170&&lx<f.cx){const gx=lx-fw,d=hyp(gx-P.x,ly-P.y);if(d>3){const sp=Math.min(d,170*dt)/d;P.x+=(gx-P.x)*sp;P.y+=(ly-P.y)*sp}}}}
/* one bot: where to stand, when to react, which touch to play (receive -> set -> attack, like a real pair) */
function fvPick(q,role,s){/* the body part this touch will be played with: decided once, so the player gets under the ball for it */
 const key=role+':'+(q.side)+':'+(G.fv.rallyN||0)+':'+(G.fv.tc||0);if(q.pkey===key)return q.pref;q.pkey=key;const r=Math.random();
 q.pref=role==='recv'?(r<.45?'chest':r<.8?'thigh':'head'):role==='set'?(r<.65?'head':r<.85?'thigh':'chest'):(r<.14&&!q.noBike?'bike':r<.72?'head':'kick');return q.pref}
function fvBot(g,q,dt){const f=g.fv,b=f.ball,P=g.P,s=q.side,mate=s<0?null:f.bots.find(o=>o!==q&&o.side===s);q.cd=Math.max(0,q.cd-dt);q.react=Math.max(0,q.react-dt);
 const toNet=s<0?0:Math.PI;let tx=q.hx,ty=q.hy,sp=150;q.ready=0;
 if(f.phase==='rally'&&!q.mv){const bs=b.x<f.cx?-1:1,mine=bs===s||(f.last===-s&&Math.sign(fvLand(f)[0]-f.cx)===s);const n=f.ts===s?f.tc:0;
  if(mine){q.ready=1;let me=false,role='recv';const[lx,ly]=fvAt(f,44);
   if(s<0){const pin=P.x<f.cx&&hyp(P.x-f.cx,P.y-f.cy)<560;me=f.lastA!==q&&(!pin||hyp(lx-P.x,ly-P.y)>150&&hyp(lx-q.x,ly-q.y)<hyp(lx-P.x,ly-P.y)-30||f.lastA===P&&f.passTo===q);role=n===0&&pin?'set':'att';if(n>=2)role='att'}
   else{me=n===0?hyp(lx-q.x,ly-q.y)<=hyp(lx-mate.x,ly-mate.y):f.lastA!==q;role=n===0?'recv':n===1&&!(f.lastA&&f.lastA.wantAtt)?'set':'att'}
   if(me){const k0=fvPick(q,role,s),M0=fvM(q,k0);const[cx0,cy0]=fvAt(f,M0.pz+(k0==='head'?6:0));const fc=role==='att'?(k0==='bike'?toNet+Math.PI:toNet):toNet;tx=cx0-Math.cos(fc)*M0.f;ty=cy0-Math.sin(fc)*M0.f;sp=275*(s>0?1+(S.set.diff||1)*.04:1);
    if(q.cd<=0&&bs===s){const yA=(Math.random()-.5)*.5;let pl;
     if(role==='recv'){const st=f.cx+s*120,sy=clamp(mate.y,f.cy-150,f.cy+150);pl={out:'pass',tx:st,ty:sy,H:122,zt:52,err:(1-q.sk)*110};f.passTo=mate}
     else if(role==='set'){const tgt=s<0?P:mate,ax=s<0?Math.min(P.x+20,f.cx-60):f.cx+s*95,ay=clamp(tgt.y,f.cy-150,f.cy+150);pl={out:'pass',tx:ax,ty:ay,H:150,zt:60,err:(1-q.sk)*90};f.passTo=tgt;q.wantAtt=0}
     else pl={out:'over',lvl:k0==='bike'?2:k0==='head'&&b.z>40?1:b.z>14?1:0};
     const face=pl.out==='pass'?Math.atan2(pl.ty-q.y,pl.tx-q.x):k0==='bike'?toNet+Math.PI+yA:toNet+yA;
     /* the chosen part first; any other only once the ball has dropped past it */
     const order=[k0,...(b.z<fvM(q,k0).h[0]+2?['chest','thigh','jug','kick','head'].filter(k=>k!==k0&&k!=='bike'):[])];
     for(const k of order){const pl2=Object.assign({},pl);if(pl2.out==='over'&&k!=='bike'&&pl2.lvl===2)pl2.lvl=1;const fc2=k===k0?face:(pl.out==='pass'?face:toNet+yA);const fit=fvFits(g,q,k,fc2);if(!fit)continue;
      pl2.face=fc2;const rr=Math.random();if(rr>q.sk){if(rr<q.sk+(1-q.sk)*.45)pl2.whiff=true;else if(pl2.out==='over')pl2.shank=true;else pl2.err=(pl2.err||0)+160}
      fvStart(g,q,k,pl2,fit);q.noBike=k!=='bike'?q.noBike:true;break}}}
   else if(s>0){/* the partner reads the play: moves to set near the net, or backs off to attack */if(n===0&&f.passTo!==q){tx=f.cx+s*125;ty=clamp(q.hy*.5+f.cy*.5,f.cy-140,f.cy+140);sp=260}else if(n>=1){tx=f.cx+s*(f.lastA===q?240:115);ty=clamp(b.y,f.cy-150,f.cy+150);sp=230}}
   else{tx=clamp(P.x+(P.y<f.cy?0:0),f.cx-330,f.cx-90);ty=P.y<f.cy?f.cy+110:f.cy-110;sp=220}}
  else{/* the ball is on the other side: cover the court */tx=f.cx+s*(s<0?230:(q.id==='o1'?200:280));ty=s<0?(P.y<f.cy?f.cy+100:f.cy-100):f.cy+(q.id==='o1'?-90:110)}}
 if(q.mv){fvMoveTick(g,q,dt);return}
 if(f.phase!=='rally'){tx=q.hx;ty=q.hy}
 /* human locomotion: reaction delay, acceleration, arrive */
 if(q.react>0){tx=q.x;ty=q.y}const dx=tx-q.x,dy=ty-q.y,d=hyp(dx,dy);const want=d>2?Math.min(sp,d*4.2):0,wx=d>2?dx/d*want:0,wy=d>2?dy/d*want:0,acc=1000*dt;
 const ex=wx-q.vx,ey=wy-q.vy,el=hyp(ex,ey);if(el>acc){q.vx+=ex/el*acc;q.vy+=ey/el*acc}else{q.vx=wx;q.vy=wy}q.x+=q.vx*dt;q.y+=q.vy*dt;
 q.ang=Math.atan2(b.y-q.y,b.x-q.x)}
/* serve: the server juggles the ball (foot, foot, thigh...), then tosses and kicks it over */
function fvServe(g,dt){const f=g.fv,b=f.ball,P=g.P;const useP=f.server<0&&P.x<f.cx-20&&hyp(P.x-f.cx,P.y-f.cy)<620;const sv=f.server<0?(useP?P:f.bots[0]):f.bots[1];f.sv=sv;
 if(f.phase==='point'){f.t-=dt;const since=1.9-f.t;if(since<1.1){b.vx=b.vy=b.vz=0;b.z=Math.max(0,b.z-dt*60);return}
  const per=.5,u=(since-1.1)/per,i=Math.floor(u),p=u-i,face=sv.side<0?0:Math.PI;sv.ang=face;if(sv===P)P.fvFace=face;sv.juggle={p,i};
  const fx=sv.x+Math.cos(face)*9,fy=sv.y+Math.sin(face)*9,top=(i%3===2)?34:26;b.x=fx;b.y=fy;b.z=6+4*top*p*(1-p);b.vx=b.vy=b.vz=0;
  const go=f.t<=0||(sv===P&&since>1.6&&(I.fire||I.mdown||I.keys.KeyJ));if(go&&p<.2){sv.juggle=null;f.phase='toss';b.vz=330;b.z=Math.max(b.z,8);f.ts=null;f.tc=0}return}
 if(f.phase==='toss'){b.z+=b.vz*dt;b.vz-=FVG*dt;const face=sv.side<0?0:Math.PI;sv.ang=face;
  if(!sv.mv&&b.vz<0){const fit=fvFits(g,sv,'kick',face);if(fit){fvStart(g,sv,'kick',{out:'over',lvl:0,face},fit);sv.mv.serve=true}}
  if(sv.mv){if(sv===P)fvMoveTick(g,P,dt);if(sv.mv&&sv.mv.hit){f.ts=null;f.tc=0}}
  if(b.z<=0&&f.phase==='toss'){b.z=0;f.phase='point';f.t=.6}}}
function fvTick(g,dt){const f=g.fv;if(!f||f.done)return;if(window.__QA&&window.__fvHold!=null){if(g.P.mv)g.P.fvFace=g.P.mv.face;return}for(const e of g.en)if(!e.dead&&!e.boss&&!e.friend&&!e.ally)e.dead=true;if(f.us>=5&&!f.done){fvPoint(g,-1);return}const b=f.ball,P=g.P;P.cd=Math.max(0,(P.cd||0)-dt);
 if(I.fire||I.mdown||I.keys.KeyJ)f.fbuf=g.t;
 if(f.phase==='point'||f.phase==='toss'){const early=f.phase==='point'&&1.9-f.t<1.1;fvServe(g,dt);for(const q of f.bots)if(q!==f.sv||early)fvBot(g,q,dt);else if(q.mv)fvMoveTick(g,q,dt);return}
 /* rally: ball flight, net, lines */
 const px=b.x;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;b.vz-=FVG*dt;
 if((px-f.cx)*(b.x-f.cx)<0){if(b.z<100){b.vx*=-.25;b.x=px<f.cx?f.cx-4:f.cx+4;fvPoint(g,-f.last,'NET');return}f.ts=null;f.tc=0;f.lastA=null;for(const q of f.bots)if(q.side!==f.last)q.react=.16+Math.random()*.14}
 if(b.z<=0){const inC=Math.abs(b.x-f.cx)<=f.W/2&&Math.abs(b.y-f.cy)<=f.H/2;const ls=b.x<f.cx?-1:1;fvPoint(g,inC?-ls:-f.last,inC?'':'OUT');return}
 if(P.mv)fvMoveTick(g,P,dt);else fvPlayer(g,dt);P.fvFace=P.mv?P.mv.face:Math.atan2(b.y-P.y,b.x-P.x);if(f.phase!=='rally')return;
 for(const q of f.bots){fvBot(g,q,dt);if(f.phase!=='rally')return}
 if(hyp(P.x-f.cx,P.y-f.cy)>900&&g.t-(f.ft||-9)>4){f.ft=g.t;g.banner='BACK TO THE COURT!';g.bannerT=1.4}}
function fvLabel(g){const f=g.fv;return f?`Footvolley · You ${f.us} – ${f.them} Brazil · first to 5 · FIRE header/volley · JUMP bicycle kick`:''}
function fvDraw2D(g,t){const f=g.fv;if(!f)return;cx.save();cx.fillStyle='rgba(240,225,180,.5)';cx.fillRect(f.cx-f.W/2,f.cy-f.H/2,f.W,f.H);cx.strokeStyle='#2a4aa8';cx.lineWidth=5;cx.strokeRect(f.cx-f.W/2,f.cy-f.H/2,f.W,f.H);cx.strokeStyle='#222';cx.lineWidth=4;cx.beginPath();cx.moveTo(f.cx,f.cy-f.H/2-30);cx.lineTo(f.cx,f.cy+f.H/2+30);cx.stroke();
 for(const q of f.bots){cx.fillStyle=q.shirt;cx.beginPath();cx.arc(q.x,q.y,15,0,TAU);cx.fill();cx.fillStyle=q.skin;cx.beginPath();cx.arc(q.x,q.y,7,0,TAU);cx.fill()}
 const b=f.ball;cx.fillStyle='rgba(0,0,0,.3)';cx.beginPath();cx.ellipse(b.x,b.y,10,6,0,0,TAU);cx.fill();cx.fillStyle='#ffd400';cx.beginPath();cx.arc(b.x,b.y-b.z*.5,9,0,TAU);cx.fill();cx.strokeStyle='#1f5fbf';cx.lineWidth=2;cx.stroke();cx.restore()}
/* ---- 3D: pose overlay for a move / emotion on a v3Human2 rig (the scanned body follows it) ---- */
function fvPoseOf(A,g){const f=g.fv,mv=A.mv;if(mv){/* the frame that shows the touch is drawn at the exact contact pose */let tau=mv.t-mv.tc;if(mv.showC===1){tau=0;mv.showC=2}return{k:mv.k,tau,leg:mv.leg,lift:mv.lift,w:fvSS(mv.t/.07)*fvSS((mv.T-mv.t)/.12)}}
 if(A.juggle){const p=A.juggle.p,i=A.juggle.i,k=i%3===2?'thigh':'jug';const tau=p<.55?p*.5:(p-1)*.5;return{k:tau<0&&(i+1)%3===2?'thigh':k,tau,leg:tau<0?(i+1)%2:i%2,lift:0,w:1}}
 return null}
function fvApply(hu,A,g,dt,t,root,face){const u=hu.userData;if(!u||!u.legs)return{lift:0,tilt:0};const f=g.fv,ps=fvPoseOf(A,g);let lift=0,tilt=0;
 const arm=(i,ab,fw,el)=>{const a=u.arms[i];if(!a)return;a[0].rotation.x=ab*(i===0?1:-1);a[0].rotation.y=0;a[0].rotation.z=fw;a[1].rotation.z=el};
 const leg=(i,h,k,foot)=>{const L=u.legs[i];if(!L)return;L[0].rotation.z=h;L[1].rotation.z=k;L[2].rotation.z=(foot??0)-h-k};
 const mix=(o,w)=>{/* blend from the gait pose already on the rig to the move pose */const sv=[];for(const L of u.legs)sv.push(L[0].rotation.z,L[1].rotation.z,L[2].rotation.z);const av=[];for(const a of u.arms)av.push(a[0].rotation.x,a[0].rotation.y,a[0].rotation.z,a[1].rotation.z);const tz=u.torso.rotation.z,hz=u.head?u.head.rotation.z:0;
  o();if(w>=.999)return;let n=0;for(const L of u.legs){for(let j=0;j<3;j++){L[j].rotation.z=lerp(sv[n],L[j].rotation.z,w);n++}}n=0;for(const a of u.arms){a[0].rotation.x=lerp(av[n],a[0].rotation.x,w);a[0].rotation.y=lerp(av[n+1],a[0].rotation.y,w);a[0].rotation.z=lerp(av[n+2],a[0].rotation.z,w);a[1].rotation.z=lerp(av[n+3],a[1].rotation.z,w);n+=4}u.torso.rotation.z=lerp(tz,u.torso.rotation.z,w);if(u.head)u.head.rotation.z=lerp(hz,u.head.rotation.z,w)};
 if(ps){const x=ps.tau,K=fvK,Lg=ps.leg,Sg=1-Lg;
  mix(()=>{switch(ps.k){
   case'kick':{const hk=K([[-.2,0],[-.08,-.6],[0,1.2],[.1,1.45],[.3,.3],[.42,0]],x),kk=K([[-.2,-.15],[-.08,-1.45],[-.02,-.5],[0,-.1],[.12,-.2],[.3,-.4],[.42,-.1]],x),pt=K([[-.2,0],[-.05,.8],[.15,.8],[.42,0]],x);
    leg(Lg,hk,kk,lerp(0,hk+kk-1.45,pt));leg(Sg,.14,-.32,0);u.torso.rotation.z=K([[-.2,0],[-.06,.1],[0,.22],[.15,.12],[.42,0]],x);const ab=K([[-.2,.25],[-.05,.95],[.15,.8],[.42,.25]],x);arm(Lg,ab,-.2,.4);arm(Sg,ab*.8,K([[-.2,0],[0,.6],[.42,0]],x),.6);if(u.head)u.head.rotation.z=-.3;break}
   case'jug':{const hk=K([[-.13,0],[-.05,.6],[0,1.1],[.08,.8],[.23,0]],x),kk=K([[-.13,-.1],[0,-1.0],[.23,-.1]],x);leg(Lg,hk,kk,K([[-.13,0],[0,.16],[.23,0]],x));leg(Sg,.08,-.26,0);u.torso.rotation.z=.04;arm(0,.5,.1,.5);arm(1,.5,.1,.5);if(u.head)u.head.rotation.z=-.35;break}
   case'thigh':{const hk=K([[-.16,0],[-.05,1.0],[0,1.45],[.08,1.35],[.26,0]],x),kk=K([[-.16,-.2],[0,-1.75],[.26,-.1]],x);leg(Lg,hk,kk,0);leg(Sg,.1,-.3,0);u.torso.rotation.z=.08;arm(0,.55,.15,.6);arm(1,.55,.15,.6);if(u.head)u.head.rotation.z=-.35;break}
   case'chest':{const hb=K([[-.18,.05],[0,.38],[.32,.05]],x),kb=K([[-.18,-.2],[0,-.72],[.32,-.15]],x);leg(0,hb,kb,0);leg(1,hb,kb,0);u.torso.rotation.z=K([[-.18,0],[-.04,.32],[0,.46],[.12,.25],[.32,0]],x);const ab=K([[-.18,.3],[0,1.0],[.32,.3]],x);arm(0,ab,-.45,.5);arm(1,ab,-.45,.5);if(u.head)u.head.rotation.z=-.15;break}
   case'head':{const hb=K([[-.3,0],[-.16,.55],[-.08,.2],[0,.35],[.2,.45],[.32,.55],[.42,0]],x),kb=K([[-.3,-.1],[-.16,-1.2],[-.08,-.2],[0,-.7],[.25,-.9],[.32,-1.05],[.42,-.15]],x);leg(0,hb,kb,0);leg(1,hb+.08,kb,0);
    const L=Math.max(3,ps.lift);lift=K([[-.3,0],[-.16,-4],[-.06,L*.85],[0,L],[.15,L*.6],[.32,0]],x);u.torso.rotation.z=K([[-.3,0],[-.12,.15],[-.03,.38],[0,-.36],[.15,-.25],[.42,0]],x);if(u.head)u.head.rotation.z=K([[-.3,0],[-.04,.35],[0,-.42],[.15,-.25],[.42,0]],x);const ab=K([[-.3,.3],[-.08,1.05],[.2,.9],[.42,.3]],x);arm(0,ab,.2,.7);arm(1,ab,.2,.7);break}
   case'bike':{const L=Math.max(16,ps.lift);lift=K([[-.42,0],[-.3,-4],[-.16,L*.6],[0,L],[.22,L*.45],[.46,4],[.62,3],[.93,0]],x);tilt=K([[-.42,0],[-.28,.15],[-.12,.9],[0,1.75],[.22,2.05],[.46,1.62],[.62,1.35],[.8,.7],[.93,0]],x);
    leg(Lg,K([[-.42,0],[-.25,-.2],[-.1,.6],[0,2.3],[.14,1.9],[.46,.9],[.62,1.3],[.8,.6],[.93,0]],x),K([[-.42,-.1],[-.25,-.6],[-.08,-.9],[0,-.08],[.2,-.2],[.46,-.4],[.62,-1.2],[.8,-.8],[.93,-.1]],x),K([[-.2,0],[0,-.6],[.3,0]],x));
    leg(Sg,K([[-.42,0],[-.3,.3],[-.14,1.7],[0,.4],[.2,.2],[.46,.6],[.62,1.4],[.8,.5],[.93,0]],x),K([[-.42,-.1],[-.3,-1.1],[-.14,-.3],[0,-.8],[.46,-.5],[.62,-1.6],[.8,-.6],[.93,-.1]],x),0);
    u.torso.rotation.z=K([[-.42,0],[0,-.15],[.46,.1],[.62,-.5],[.93,0]],x);if(u.head)u.head.rotation.z=K([[-.42,0],[-.1,-.4],[0,-.55],[.46,-.3],[.93,0]],x);
    const ab=K([[-.42,.3],[-.12,1.3],[.3,1.2],[.46,.6],[.62,.4],[.93,.15]],x),fw=K([[-.42,0],[.3,-.3],[.46,-1.1],[.62,-.8],[.93,0]],x);arm(0,ab,fw,.3);arm(1,ab,fw,.3);break}}},ps.w)}
 else if(f){const won=f.phase==='point'&&g.t-f.pt<1.5,side=A.side||-1;if(won&&f.pw===side&&(A!==g.P||!fvMoveKeys())){const k=fvSS((g.t-f.pt)/.25)*fvSS((1.5-(g.t-f.pt))/.3);arm(0,lerp(.1,.35,k),lerp(.1,2.75,k),lerp(.2,.3,k));arm(1,lerp(.1,.35,k),lerp(.1,2.75,k),lerp(.2,.3,k));lift=Math.abs(Math.sin((g.t-f.pt)*7))*6*k}
  else if(won&&f.pw!==side&&A!==g.P){const k=fvSS((g.t-f.pt)/.35)*fvSS((1.5-(g.t-f.pt))/.3);arm(0,lerp(.1,.75,k),lerp(.1,-.35,k),lerp(.2,1.9,k));arm(1,lerp(.1,.75,k),lerp(.1,-.35,k),lerp(.2,1.9,k));if(u.head)u.head.rotation.z=lerp(u.head.rotation.z,-.4,k)}
  else if(A.ready){A.rw=(A.rw||0)+(1-(A.rw||0))*(1-Math.exp(-dt*6));arm(0,lerp(u.arms[0][0].rotation.x,.45,A.rw),u.arms[0][0].rotation.z,.55);arm(1,lerp(-u.arms[1][0].rotation.x,.45,A.rw),u.arms[1][0].rotation.z,.55)}else A.rw=0}
 /* root: jump lift and the bicycle kick's tilt, pivoting round the pelvis */
 const hp=(u.pelvis?u.pelvis.position.y:30)*(root.scale?root.scale.y:1);root.rotation.z=tilt;const lx=hp*Math.sin(tilt),ly=hp-hp*Math.cos(tilt)+lift;return{lift:ly,lx,face}}
/* world position of a body part (scanned bone when attached, proxy otherwise) -> game coords {x,y(ground),z(height)} */
function fvPart(hu,k,leg,out){const u=hu.userData,S0=u.sold,v=_fvV||(_fvV=new THREE.Vector3()),w=_fvW||(_fvW=new THREE.Vector3());
 if(k==='head'){const hb=S0&&S0.B&&S0.B.head||u.head;if(!hb)return null;hb.getWorldPosition(v);if(S0){const he=hb.children&&hb.children.find(c=>/head_end|headfront/i.test(c.name));if(he){he.getWorldPosition(w);v.lerp(w,.6)}}else v.y+=5}
 else if(k==='chest'){const sp=S0&&S0.spine&&S0.spine.length?S0.spine[S0.spine.length-1]:u.chest;if(!sp)return null;sp.getWorldPosition(v)}
 else{const L=u.legs&&u.legs[leg];if(!L)return null;const pf=L[k==='thigh'?1:2];pf.getWorldPosition(v);if(S0&&S0.B){const cand=k==='thigh'?[S0.B.lsn,S0.B.rsn]:[S0.B.lft,S0.B.rft];let best=null,bd=1e9;for(const c of cand){if(!c)continue;c.getWorldPosition(w);const d=w.distanceToSquared(v);if(d<bd){bd=d;best=c}}
  if(best){best.getWorldPosition(v);if(k!=='thigh'){const toe=best.children&&best.children.find(c=>c.isBone);if(toe){toe.getWorldPosition(w);v.lerp(w,.55)}}else{const th=best.parent;if(th&&th.isBone){th.getWorldPosition(w);v.lerp(w,.25)}}}}}
 out.x=v.x;out.y=v.z;out.z=v.y;return out}
let _fvV=null,_fvW=null;
function v3FvFrame(g,get,DT,t){const f=g.fv;if(!f)return;fvpLoad();const T=THREE,K=g.fvk||(g.fvk={ball:{},sh:{}});const b=f.ball;
 if(f.vc&&f.vc.t!==f.vcT){f.vcT=f.vc.t;f.vcPend=1}
 let ox=0,oy=0,oz=0;if(f.vco){const k=1-fvSS((g.t-f.vco.t)/.16);if(k<=0)f.vco=null;else{ox=f.vco.x*k;oy=f.vco.y*k;oz=f.vco.z*k}}
 const bo=get(K.ball,()=>{const m=new T.Mesh(new T.SphereGeometry(10,28,18),new T.MeshStandardMaterial({map:fvBallTex(),roughness:.4}));m.castShadow=true;return m});bo.position.set(b.x+ox,b.z+10+oz,b.y+oy);K.bo=bo;
 const sv=hyp(b.vx,b.vy);if(sv>1){const ax=(_fvAx||(_fvAx=new T.Vector3())).set(-b.vy/sv,0,b.vx/sv);bo.rotateOnWorldAxis(ax,DT*sv/10*(1+Math.abs(b.sx||0)*.4))}else bo.rotation.y+=DT*2;
 const so=get(K.sh,()=>{const m=new T.Mesh(new T.CircleGeometry(12,20),new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.35,depthWrite:false}));m.rotation.x=-Math.PI/2;return m});so.position.set(b.x+ox,1.8,b.y+oy);const k=clamp(1-b.z/400,.35,1);so.scale.set(k,k,k);
 for(const q of f.bots){const o=get(q,()=>{const o=new T.Group();const h=v3Human2({suit:q.shirt,pants:q.shorts,armor:q.shirt,glove:q.skin,boot:q.skin,pouch:q.shorts,skin:q.skin,s:1});v3Prep2(h,'relax');o.add(h);o.userData.h=h;return o});K[q.id]=o;const h=o.userData.h;
  if(FVP.src[q.model]&&!h.userData.sold&&!q.scanFail){try{if(soldAttach(h,null,{src:FVP.src[q.model],skin:fvSkin(q.tone),fail:()=>{q.scanFail=true},hScale:1.0}))h.userData.sold.e={flash:0}}catch(e){q.scanFail=true;console.warn('fvAttach',e)}}
  o.position.set(q.x,0,q.y);const mo=v3Track(o,q.x,q.y,DT);const fa=q.mv?q.mv.face:(q.ang||0);v3Face(o,mo,fa,DT,q.mv?18:7);
  try{v3AnimHuman2(h,mo,DT,t,mo.yaw,0,1,{aim:0,bend:q.ready&&!q.mv?.2:0})}catch(_){}const r=fvApply(h,q,g,DT,t,h,fa);h.position.set(r.lx||0,r.lift||0,0)}}
/* exact contact: after the bodies are posed, put the drawn ball on the real body part that touched it, then ease the offset away */
function fvSnap(g){const f=g.fv,K=g.fvk;if(!f||!f.vcPend||!K)return;f.vcPend=0;const v=f.vc,A=v.A,hu=A===g.P?V3.hero:(K[A.id]&&K[A.id].userData.h);if(!hu)return;
 const p=fvPart(hu,v.k==='bike'||v.k==='kick'||v.k==='jug'?'foot':v.k,v.leg,{});if(!p||!Number.isFinite(p.x))return;const up=v.k==='head'||v.k==='thigh'||v.k==='jug'?9:6;
 const b=f.ball;if(window.__QA)window.__fvErr=[v.k,Math.round(hyp(p.x-v.bx,p.y-v.by)),Math.round(p.z+up-(v.bz+10))];f.vco={x:p.x-b.x,y:p.y-b.y,z:p.z+up-(b.z+10),t:g.t};if(K.bo)K.bo.position.set(b.x+f.vco.x,b.z+10+f.vco.z,b.y+f.vco.y)}
/* hero overlay during the match (called after the hero's own gait) */
function fvHero(g,H3,DT,t){const f=g.fv;if(!f||f.done){if(H3.rotation.z){H3.rotation.z=0}return}const P=g.P;const r=fvApply(H3,P,g,DT,t,H3,P.ang);const yaw=H3.userData.mo&&H3.userData.mo.yaw!=null?H3.userData.mo.yaw:P.ang;
 H3.position.x+=Math.cos(yaw)*(r.lx||0);H3.position.z+=Math.sin(yaw)*(r.lx||0);H3.position.y+=r.lift||0}
let _fvAx=null;

if(window.__QA)window.__FVQ={setup:o=>fvSetup(G,o||{t:'footvolley',n:1}),f:()=>G&&G.fv,fits:(A,k,face)=>fvFits(G,A,k,face),start:(A,k,pl,fit)=>fvStart(G,A,k,pl,fit),part:(hu,k,leg)=>fvPart(hu,k,leg,{}),K:FVM,M:fvM};

function fvBallTex(){return RIOC.ball||(RIOC.ball=v3TexCanvas(256,128,(x,W,H)=>{const c=['#ffd400','#1f9f4a','#1f5fbf'];for(let i=0;i<6;i++){x.fillStyle=c[i%3];x.fillRect(i*W/6,0,W/6,H)}x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=3;for(let i=0;i<6;i++){x.beginPath();x.moveTo(i*W/6,0);x.lineTo(i*W/6,H);x.stroke()}}))}

/* darker inside: hemisphere + sun fade while the player stands in a room (no shader change) */
function carveLight(g,dt){if(!g.L.carve||!V3.hemi)return;if(V3.hemiI0==null){V3.hemiI0=V3.hemi.intensity;V3.sunI0=V3.sun?V3.sun.intensity:0}const cz=g.L.carve.z,inr=!!carveRoomAt(g.L,g.P.x,g.P.y,0)&&g.P.y>cz.y0+40&&g.P.y<cz.y1-40;V3.inDark=lerp(V3.inDark||0,inr?1:0,Math.min(1,dt*3));V3.hemi.intensity=V3.hemiI0*(1-.5*V3.inDark);if(V3.sun)V3.sun.intensity=V3.sunI0*(1-.75*V3.inDark)}
function v3Landmark(g,sc,B){if(g.L.carve){v3Carve(g,sc,B);if(!g.m.lmToo)return}const T=THREE,L=g.L,lm=L.lm,X=v=>lm.x+v,Z=v=>lm.y+v,ty=lm.type;
 if(L.sea){const top=L.sea.side==='top',h=L.sea.h;v3Water(sc,-3000,top?-3000:L.h-h,L.w+6000,top?3000+h:h+3000,'#2a7d9c',{shore:top?'bottom':'top'})}
 if(L.river){const R=L.river;guard('river',()=>v3River(g,sc,B));const[bx,bz]=R.bridge,ba=R.bang+Math.PI/2;const ca=Math.cos(ba),sa=Math.sin(ba),BL=2*R.hw+180,nP=Math.ceil(BL/96);B.box(BL,8,92,bx,10,bz,{ry:-ba,col:'#8a5e38'});
  for(const o of[-44,44]){B.box(BL,5,5,bx-sa*o,44,bz+ca*o,{ry:-ba,col:'#7a5a34'});B.box(BL,16,5,bx-sa*o,18,bz+ca*o,{ry:-ba,col:'#5a3a22'});for(let i=-nP;i<=nP;i++)B.cyl(4,i%2?46:70,bx+ca*i*48-sa*o,i%2?0:-24,bz+sa*i*48+ca*o,{col:'#4a3020'})}
  if(ty==='amazon')return}
if(ty==='greatwall'){const Wl=L.wall,gates=Wl.gates,gap=p=>gates.some(q=>hyp(q[0]-p[0],q[1]-p[1])<70),H=GW_H,Wd=GW_HALF*2,TH=H+170;
  for(let i=0;i<Wl.pts.length-1;i++){const p=Wl.pts[i],q=Wl.pts[i+1];if(gap(p)||gap(q))continue;const an=Math.atan2(q[1]-p[1],q[0]-p[0]),mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2,ln=hyp(q[0]-p[0],q[1]-p[1])+3,nx=-Math.sin(an),nz=Math.cos(an);
   B.box(ln,H,Wd,mx,0,mz,{ry:-an,col:'#8e8676'});B.box(ln,3,Wd-40,mx,H,mz,{ry:-an,col:'#a39b88'});
   for(const o of[-1,1]){const px=mx+nx*o*(Wd/2-10),pz=mz+nz*o*(Wd/2-10);if(gwGaps(Wl).some(q=>q.sd===o&&hyp(q.x-px,q.y-pz)<GW_GAP+8))continue;B.box(ln,o<0?28:42,20,px,H,pz,{ry:-an,col:'#7e7666'})}
   if(i%2===0)B.box(11,32,20,mx+nx*(Wd/2-10),H+42,mz+nz*(Wd/2-10),{ry:-an,col:'#6e665a'})}
  for(const p of Wl.towers){const i=Wl.raw.indexOf(p),a=Wl.raw[Math.max(0,i-1)],b=Wl.raw[Math.min(Wl.raw.length-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]),cu=Math.cos(an),su=Math.sin(an);const at=(u,v)=>[p[0]+cu*u-su*v,p[1]+su*u+cu*v];
   const tc='#7e7666',bx=(u,v,w,h,d,y,c)=>{const[x,z]=at(u,v);B.box(w,h,d,x,y,z,{ry:-an,col:c||tc})};
   if(gates.includes(p)){for(const u of[-105,105])bx(u,0,90,H,300,0);bx(0,0,122,H-230,300,230);for(const v of[-152,152]){const[a2,b2]=at(0,v);B.box(70,16,6,a2,250,b2,{ry:-an,col:'#c8442a'})}}
   else bx(0,0,300,H,300,0);
   /* guard room at walkway level with a doorway at each end */for(const v of[-135,135])bx(0,v,300,TH-H,30,H);for(const u of[-135,135]){for(const v of[-92.5,92.5])bx(u,v,30,TH-H,115,H);bx(u,0,30,TH-H-130,70,H+130)}bx(0,0,300,30,300,TH-30);bx(0,0,240,2,240,H+.5,'#6f685c');
   for(let k=-6;k<=6;k++)for(const v of[-146,146]){if(k%2)continue;const[x,z]=at(k*24,v);B.box(14,26,10,x,TH,z,{ry:-an,col:'#6a6254'})}for(let k=-6;k<=6;k+=2)for(const u of[-146,146]){const[x,z]=at(u,k*24);B.box(10,26,14,x,TH,z,{ry:-an,col:'#6a6254'})}
   for(const u of[-80,0,80])for(const v of[-151,151]){if(gates.includes(p)&&u===0)continue;const[x,z]=at(u,v);B.box(26,46,4,x,TH-150,z,{ry:-an,col:'#1a1612'})}}return}
 if(LM[ty]&&LM[ty].draw&&ty!=='uluru')v3Decal(sc,lm);
 const stone='#c9a874';
 switch(ty){
  case'giza':for(const[x,z,s,h]of[[330,-300,400,252],[-80,40,370,235],[-460,380,180,114],[560,-60,60,38],[600,-150,60,38],[600,40,60,38]]){B.cone4(s/Math.SQRT2,h,X(x),0,Z(z),{ry:Math.PI/4,col:stone})}
   B.cone4(28,30,X(-80),205,Z(40),{ry:Math.PI/4,col:'#f2e6cc'});
   for(let i=0;i<14;i++)B.box(26,14,18,X(520+(i%5)*44-47),0,Z(-560+Math.floor(i/5)*44+29),{col:'#c8a878'});
   B.box(150,36,40,X(250),0,Z(170),{col:'#d4b47e'});B.box(52,10,34,X(350),0,Z(170),{col:'#ccaa74'});B.box(32,34,32,X(318),30,Z(170),{col:'#d8bc88'});B.box(20,30,44,X(304),30,Z(170),{col:'#c8a46e'});break;
  case'colosseum':{v3Colosseum(g,sc,B);break}
  case'stonehenge':{const S2='#bdb8aa',fallen=[2,5,9,13,18,21,24,27];for(let i=0;i<30;i++){const a=i/30*TAU;if(fallen.includes(i)){if(i%2)B.box(24,10,13,X(Math.cos(a)*126),0,Z(Math.sin(a)*126),{ry:-(a+.6),col:S2});continue}B.box(11,72,19,X(Math.cos(a)*110),0,Z(Math.sin(a)*110),{ry:-a,col:S2})}
   for(const i of[0,1,6,7,8,14,15,16,28,29]){const a=(i+.5)/30*TAU;B.box(10,10,25,X(Math.cos(a)*110),72,Z(Math.sin(a)*110),{ry:-a,col:'#b0ab9c'})}
   [[-2.4,62],[-1.6,70],[-.8,72],[.1,70],[.9,62]].forEach(([a,d],k)=>{a+=Math.PI*1.2;const cx0=Math.cos(a)*d,cz=Math.sin(a)*d,ta=a+Math.PI/2,ux=Math.cos(ta),uz=Math.sin(ta);const hh=k===2?118:100;for(const o of[-9,9])B.box(12,hh,14,X(cx0+ux*o),0,Z(cz+uz*o),{ry:-ta,col:S2});if(k!==2)B.box(36,12,14,X(cx0),hh,Z(cz),{ry:-ta,col:'#b0ab9c'})});
   for(let i=0;i<20;i++){if(i%4===1)continue;const a=i/20*TAU+.1;B.box(8,30,8,X(Math.cos(a)*88),0,Z(Math.sin(a)*88),{ry:-a,col:'#6a7880'})}
   B.box(24,6,8,X(-10),0,Z(8),{ry:-.4,col:'#5a5a62'});B.box(18,64,16,X(240),0,Z(-160),{rz:.12,col:S2});break}
  case'sphinx':{v3Sphinx(g,sc,B,X,Z);break}
  case'cristo':{v3Cristo(g,sc,B);break}
  case'jtemple':{const r=mulberry(44),C=['#66705a','#5d684e','#6f7860','#646d55','#77806a'];
   for(let k=0;k<5;k++){const w=900-k*150,d=760-k*130;B.box(w,110,d,X(0),k*110,Z(0),{col:C[k]});
    B.box(w-14,7,d-14,X(0),k*110+110,Z(0),{col:'#4d6638'});for(let i=0;i<12;i++){const sd=r()*4|0,t=r()-.5;const px=sd<2?t*w*.9:(sd===2?-1:1)*(w/2-30),pz=sd<2?(sd?1:-1)*(d/2-30):t*d*.9;if(Math.abs(px)<130&&pz>0)continue;B.sph(22+r()*20,20+r()*16,22+r()*20,X(px),k*110+120,Z(pz),{col:r()<.5?'#2f5a26':'#3e6a2e'})}
    for(let i=0;i<10;i++){const px=(r()-.5)*w*.92,hh=40+r()*70;if(Math.abs(px)<130)continue;B.cyl(2.2,hh,X(px),k*110+110-hh,Z(d/2+3),{col:'#3d5a26'})}}
   const top=550,zF=470,zB=110,N=22;for(let i=0;i<N;i++){const zi=zF-i*(zF-zB)/N,yb=i*top/N,dd=zi-zB+30;if(yb<120){for(const sd of[-1,1])B.box(45,top/N,dd,X(sd*77.5),yb,Z((zi+zB-30)/2),{col:'#8b8a72'})}else B.box(200,top/N,dd,X(0),yb,Z((zi+zB-30)/2),{col:'#8b8a72'});for(const sd of[-1,1])B.box(28,top/N+26,dd,X(sd*114),yb,Z((zi+zB-30)/2),{col:'#707058'})}
   // shrine on the top platform; the treasure glows inside
   B.box(260,150,24,X(0),top,Z(-100),{col:'#7a7a62'});for(const sd of[-1,1]){B.box(24,150,200,X(sd*118),top,Z(0),{col:'#7a7a62'});B.box(80,150,24,X(sd*90),top,Z(100),{col:'#7a7a62'})}B.box(260,40,30,X(0),top+110,Z(100),{col:'#6e6e56'});
   B.box(290,30,240,X(0),top+150,Z(0),{col:'#727258'});B.box(220,30,180,X(0),top+180,Z(0),{col:'#7a7a60'});B.box(150,40,120,X(0),top+210,Z(0),{col:'#828268'});B.box(40,80,140,X(0),top+250,Z(0),{col:'#6a6a52'});
   for(const sd of[-1,1]){B.box(70,64,72,X(sd*170),0,Z(440),{col:'#7c7a62'});B.box(56,36,40,X(sd*170),64,Z(474),{col:'#86846a'});B.box(76,18,80,X(sd*170),100,Z(445),{col:'#6c6a52'})}
   const jade=v3Mat('#4fe0b0',{basic:true});for(const sd of[-1,1])for(const ex of[-14,14]){const m=new T.Mesh(v3Geo('sph'),jade);m.scale.set(6,5,3);m.position.set(X(sd*170+ex),88,Z(477));sc.add(m)}
   const gem=new T.Mesh(new T.IcosahedronGeometry(24,1),new T.MeshStandardMaterial({color:v3c('#3fd8a0'),emissive:v3c('#1fa878'),roughness:.15,metalness:.2,envMapIntensity:1.4}));gem.position.set(X(0),top+46,Z(20));sc.add(gem);
   const gm=new T.SpriteMaterial({map:V3.glowTex,color:0x60ffc0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});const gs=new T.Sprite(gm);gs.scale.set(170,170,1);gs.position.copy(gem.position);sc.add(gs);
   const fm=new T.SpriteMaterial({map:V3.glowTex,color:0xffa040,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
   const fire=(x,y,z)=>{B.cyl(13,30,x,y,z,{col:'#4a3a2a'});const fl=new T.Mesh(v3Geo('cone'),v3Mat('#ffb040',{basic:true}));fl.scale.set(9,22,9);fl.position.set(x,y+42,z);sc.add(fl);const sp=new T.Sprite(fm);sp.scale.set(160,160,1);sp.position.set(x,y+44,z);sc.add(sp)};
   fire(X(-150),0,Z(505));fire(X(150),0,Z(505));fire(X(-110),top,Z(150));fire(X(110),top,Z(150));
   // the Sun Gate in front of the stairs
   for(const sd of[-1,1])B.box(50,240,50,X(sd*150),0,Z(560),{col:'#7a7660'});B.box(380,50,70,X(0),240,Z(560),{col:'#6e6a54'});
   const sun=new T.Mesh(new T.CylinderGeometry(42,42,8,40),new T.MeshStandardMaterial({color:v3c('#e8b44a'),metalness:1,roughness:.25,envMapIntensity:1.5}));sun.rotation.x=Math.PI/2;sun.position.set(X(0),336,Z(560));sc.add(sun);
   // strangler figs growing out of the ruin
   for(const[px,pz]of[[-330,-250],[320,-230],[-280,250]]){B.cyl(15,300,X(px),110,Z(pz),{col:'#5a4a36'});for(let k=0;k<4;k++)B.cyl(5,180,X(px+Math.cos(k*1.6)*20),0,Z(pz+Math.sin(k*1.6)*20),{col:'#5a4a36',rz:Math.cos(k*1.6)*.25,rx:Math.sin(k*1.6)*.25});B.sph(170,80,150,X(px),430,Z(pz),{col:'#2f5e26'});B.sph(110,60,110,X(px+60),480,Z(pz-40),{col:'#3a6a2c'})}
   break}
  case'terracotta':{const W2=430,H2=190;for(const[x,z,w,d]of[[0,-H2-15,W2*2+60,30],[0,H2+15,W2*2+60,30],[-W2-15,0,30,H2*2],[W2+15,0,30,H2*2]])B.box(w,22,d,X(x),0,Z(z),{col:'#b89a6a'});
   const rh=H2*2/9;for(let k=0;k<=9;k++)B.box(W2*2-90,14,10,X(10),0,Z(-H2+k*rh),{col:'#9a7a52'});const r=mulberry(7);
   for(let k=0;k<9;k++){const zc=-H2+k*rh+rh/2;for(let i=0;i<34;i+=1){if(r()<.08)continue;const x=-W2+90+i*23+(k%2)*6;B.cyl(5,16,X(x),0,Z(zc),{col:['#9a8470','#8a7462','#a08a74'][i%3]});B.sph(3.4,3.8,3.4,X(x),20,Z(zc),{col:'#7a6656'})}}break}
  case'angkor':{const M2=560;v3Water(sc,lm.x-M2,lm.y-M2,M2*2,M2*2,'#2f6f7a',{shore:'all'});B.box((M2-70)*2,4,(M2-70)*2,lm.x,0,lm.y,{col:'#6a8a44'});B.box(110,6,52,X(-M2+15),0,Z(0),{col:'#8a8070'});
   for(const[x,z,w,d]of[[0,-(M2-80),(M2-80)*2,14],[0,M2-80,(M2-80)*2,14],[M2-80,0,14,(M2-80)*2],[-(M2-80),-(M2-80)/2-30,14,M2-80-60],[-(M2-80),(M2-80)/2+30,14,M2-80-60]])B.box(w,26,d,X(x),4,Z(z),{col:'#8a8070'});
   B.box(460,40,460,lm.x,4,lm.y,{col:'#a29a86'});B.box(330,44,330,lm.x,44,lm.y,{col:'#b2aa96'});B.box(210,50,210,lm.x,88,lm.y,{col:'#c0b8a2'});
   const bud=(x,z,r0,h)=>{const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new T.Vector2(r0*(1-Math.pow(t,1.6))*(i%2?.9:1),t*h))}const m=new T.Mesh(new T.LatheGeometry(pts,12),v3Mat('#b4ab94'));m.position.set(X(x),138,Z(z));m.castShadow=m.receiveShadow=true;sc.add(m)};for(const[x,z]of[[-80,-80],[80,-80],[-80,80],[80,80]])bud(x,z,30,120);bud(0,0,46,175);break}
  case'uluru':{const s=lmSprite('uluru');const geo=new T.SphereGeometry(1,72,28);const p=geo.attributes.position,uv=geo.attributes.uv;const r=mulberry(3);for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=1+.04*Math.sin(x*9+z*5)+.03*Math.sin(z*14);x*=600*n;z*=250*n;y=Math.max(y,-.05)*190;p.setXYZ(i,x,y,z);uv.setXY(i,(x+s.w/2)/s.w,1-(z+s.h/2)/s.h)}geo.computeVertexNormals();const uc=document.createElement('canvas');uc.width=s.c.width;uc.height=s.c.height;const ux=uc.getContext('2d');ux.fillStyle='#b4542a';ux.fillRect(0,0,uc.width,uc.height);ux.drawImage(s.c,0,0);const tx=new T.CanvasTexture(uc);tx.encoding=T.sRGBEncoding;tx.anisotropy=v3Aniso();const m=new T.Mesh(geo,new T.MeshLambertMaterial({map:tx}));m.position.set(lm.x,-6,lm.y);m.castShadow=m.receiveShadow=true;sc.add(m);break}
  case'rapanui':{B.box(1020,20,86,X(0),0,Z(-17),{col:'#4e4844'});const H=[96,104,88,110,100,92,120,108,98,90,104,94,112,86,100];for(let i=0;i<15;i++){const px=-420+i*60,hh=H[i],w=hh*.36;B.box(w,hh*.42,hh*.24,X(px),20,Z(-12),{col:'#6e665e'});B.box(w*.92,hh*.6,hh*.27,X(px),20+hh*.4,Z(-12),{col:'#7a7268'});B.box(w*.9,hh*.07,hh*.08,X(px),20+hh*.72,Z(-12+hh*.15),{col:'#5e5850'});B.box(w*.24,hh*.22,hh*.07,X(px),20+hh*.5,Z(-12+hh*.16),{col:'#665e56'});if(i%3===1)B.cyl(w*.42,11,X(px),20+hh,Z(-12),{col:'#a8432e'})}break}
  case'ballarat':{for(let i=0;i<170;i++){const t=i/170,per=2*(840+380),d=t*per;let x,z;if(d<840){x=-420+d;z=-190}else if(d<1220){x=420;z=-190+(d-840)}else if(d<2060){x=420-(d-1220);z=190}else{x=-420;z=190-(d-2060)}B.cyl(3.5,40+(i%3)*4,X(x),0,Z(z),{col:'#6a4a2c'})}
   for(let i=0;i<9;i++){const x=-340+i*84,z=i%2?-100:110;B.box(60,24,36,X(x),0,Z(z),{col:'#ece2cc'});B.box(62,4,38,X(x),24,Z(z),{col:'#cfc2a6',rx:0})}
   for(const[x,z]of[[-300,-60],[260,-40],[-40,70]]){for(const o of[-22,22])B.box(5,36,5,X(x+o),0,Z(z),{col:'#5a3e22'});B.cyl(3,48,X(x),34,Z(z),{rz:Math.PI/2,col:'#3a2a18',center:true})}
   B.cyl(2.5,90,X(60),0,Z(-20),{col:'#3a2a18'});const ft=v3TexCanvas(116,72,(x,w,h)=>{x.fillStyle='#1e3a7a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.fillRect(w/2-4,0,8,h);x.fillRect(0,h/2-4,w,8);for(const[sx,sy]of[[.5,.5],[.25,.24],[.75,.24],[.25,.76],[.75,.76]]){x.beginPath();x.arc(sx*w,sy*h,5,0,TAU);x.fill()}});const fl=new T.Mesh(new T.PlaneGeometry(58,36),new T.MeshLambertMaterial({map:ft,side:T.DoubleSide}));fl.position.set(X(60)+29,72,Z(-20));sc.add(fl);break}
  case'pole':{const s=lmSprite('pole');const k=s.c.width/s.w;for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2,px=Math.cos(a)*120,pz=Math.sin(a)*120;B.cyl(1.6,52,X(px),0,Z(pz),{col:'#666'});const fx=px+2+s.w/2,fy=pz-19-4+s.h/2;const tex=v3TexCanvas(60,38,(x,w,h)=>x.drawImage(s.c,fx*k,fy*k,30*k,19*k,0,0,w,h));const f=new T.Mesh(new T.PlaneGeometry(30,19),new T.MeshLambertMaterial({map:tex,side:T.DoubleSide}));f.position.set(X(px)+15,42,Z(pz));f.rotation.y=-a+Math.PI/2*0;sc.add(f)}
   const st=v3TexCanvas(16,128,(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#c8102e':'#fff';x.fillRect(0,i*16,w,16)}});const pole=new T.Mesh(new T.CylinderGeometry(3.2,3.2,62,12),new T.MeshLambertMaterial({map:st}));pole.position.set(lm.x,31,lm.y);pole.castShadow=true;sc.add(pole);const ball=new T.Mesh(v3Geo('sphs'),new T.MeshPhongMaterial({color:0xdfe8f0,shininess:120,specular:0xffffff}));ball.scale.setScalar(13);ball.position.set(lm.x,74,lm.y);ball.castShadow=true;sc.add(ball);
   B.box(192,64,84,X(300),26,Z(-158),{col:'#8a96a4'});B.box(194,6,86,X(300),90,Z(-158),{col:'#a8b4c2'});for(let i=0;i<6;i++)B.cyl(3,26,X(220+i*32),0,Z(-130),{col:'#4a5a6a'});B.cone4(44,72,X(-320),0,Z(160),{ry:Math.PI/4,col:'#3a2a1e'});break}
  case'endurance':{const sh=new T.Shape();sh.moveTo(-160,-30);sh.lineTo(110,-34);sh.quadraticCurveTo(175,-20,180,0);sh.quadraticCurveTo(175,20,110,34);sh.lineTo(-160,30);sh.quadraticCurveTo(-176,0,-160,-30);const geo=new T.ExtrudeGeometry(sh,{depth:38,bevelEnabled:false});const hull=new T.Mesh(geo,v3Mat('#2e2014'));hull.rotation.x=Math.PI/2;const grp=new T.Group();hull.position.y=38;grp.add(hull);const deck=new T.Mesh(new T.ShapeGeometry(sh),v3Mat('#8a6a48',{ds:true}));deck.rotation.x=Math.PI/2;deck.position.y=38.5;grp.add(deck);
   for(const[mx,h]of[[100,26],[-100,64]]){const m=new T.Mesh(v3Geo('cyl'),v3Mat('#3a2818'));m.scale.set(4,h,4);m.position.set(mx,38+h/2,0);grp.add(m)}const fm=new T.Mesh(v3Geo('cyl'),v3Mat('#3a2818'));fm.scale.set(3.5,170,3.5);fm.position.set(60,30,60);fm.rotation.set(0,0,Math.PI/2.2);grp.add(fm);
   grp.position.set(lm.x,0,lm.y);grp.rotation.set(0,.25,.1);grp.traverse(o=>{o.castShadow=o.receiveShadow=true});sc.add(grp);
   for(const[x,z,a]of[[-300,-180,.2],[-230,-210,.1],[-160,-190,-.1]])B.sph(34,9,10,X(x),2,Z(z),{ry:-a,col:'#e8e0cc'});for(let i=0;i<5;i++)B.cone4(18,30,X(260+i*34),0,Z(-170+(i%2)*26),{ry:Math.PI/4,col:'#d8ccb4'});
   const r=mulberry(5);for(let i=0;i<70;i++){const a=r()*TAU,d=180+r()*220;B.box(18+r()*16,6+r()*14,12+r()*12,X(Math.cos(a)*d*1.2),0,Z(Math.sin(a)*d*.7),{ry:r()*6,rx:(r()-.5)*.5,col:['#f4f8fc','#dceaf6','#c4d8ea'][i%3]})}break}
  case'vostok':{B.box(190,60,120,X(-300),0,Z(0),{col:'#8a2a2a'});B.box(192,6,122,X(-300),60,Z(0),{col:'#eef2f6'});B.box(140,48,100,X(-150),0,Z(10),{col:'#4a5a6a'});B.box(142,6,102,X(-150),48,Z(10),{col:'#eef2f6'});
   for(const[dx,dz]of[[-36,-36],[36,-36],[-36,36],[36,36]])B.cyl(3,150,X(110+dx*.5),0,Z(-10+dz*.5),{rx:dz*.004,rz:-dx*.004,col:'#c8ccd2'});B.box(30,20,30,X(110),130,Z(-10),{col:'#2a3a4a'});
   for(let i=0;i<3;i++)B.sph(24,24,24,X(300+i*50),24,Z(0),{col:'#d8dee6'});B.cyl(2.5,150,X(-60),0,Z(-40),{col:'#5a5a5a'});
   const tx=v3TexCanvas(360,120,(x,w,h)=>{x.fillStyle='#2a3440';x.fillRect(0,0,w,h);x.strokeStyle='#5cf2d0';x.lineWidth=5;x.strokeRect(6,6,w-12,h-12);x.fillStyle='#5cf2d0';x.font='700 62px "Oxanium",monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('−89.2 °C',w/2,h/2+2)});const sg=new T.Mesh(new T.PlaneGeometry(180,60),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));sg.position.set(X(-30),62,Z(110));sc.add(sg);for(const o of[-80,80])B.cyl(3,34,X(-30+o),0,Z(110),{col:'#3a3a3a'});break}
  case'machu':{for(const[bx,bz,w,h]of MACHU_B){const t=9,hh=38,c='#b8b2a2';B.box(w,hh,t,X(bx),0,Z(bz-h/2+t/2),{col:c});B.box(w,hh,t,X(bx),0,Z(bz+h/2-t/2),{col:c});B.box(t,hh+16,h,X(bx-w/2+t/2),0,Z(bz),{col:c});B.box(t,hh+16,h,X(bx+w/2-t/2),0,Z(bz),{col:c})}
   const ts=new T.Mesh(new T.CylinderGeometry(60,60,46,24,1,true,.5,5.3),v3Mat('#b4b0a2',{ds:true}));ts.position.set(X(-330),23,Z(-200));ts.castShadow=true;sc.add(ts);B.cyl(58,14,X(250),0,Z(-300),{col:'#8a8478'});B.cyl(40,14,X(250),14,Z(-300),{col:'#9a9688'});B.box(28,22,20,X(250),28,Z(-300),{col:'#c8c4b6'});
   B.cone(210,430,X(560),0,Z(-240),{col:'#3e5a2e'});
   for(let k=0;k<11;k++){const y0=200+k*26;for(let i=0;i<30;i++){const x0=-760+i*1520/30,x1=x0+1520/30;const ya=y0+Math.sin(i*.4+k*.2)*14-Math.abs(x0)*.05,yb=y0+Math.sin((i+1)*.4+k*.2)*14-Math.abs(x1)*.05;B.box(hyp(x1-x0,yb-ya)+1,10,6,X((x0+x1)/2),0,Z((ya+yb)/2),{ry:-Math.atan2(yb-ya,x1-x0),col:'#8a8478'})}}break}
  case'timbuktu':{B.box(780,52,300,X(-10),0,Z(-30),{col:'#c4955f'});B.box(200,14,150,X(-20),52,Z(-45),{col:'#d8b07a'});for(let i=0;i<26;i++){B.cyl(2,16,X(-380+i*30),40,Z(-180),{rx:Math.PI/2,col:'#5a3a1e',center:true});B.cyl(2,16,X(-380+i*30),40,Z(120),{rx:Math.PI/2,col:'#5a3a1e',center:true})}
   const mn=new T.Mesh(new T.CylinderGeometry(9,34,180,4),v3Mat('#c09060'));mn.rotation.y=Math.PI/4;mn.position.set(X(300),90,Z(-110));mn.castShadow=true;sc.add(mn);for(let k=0;k<7;k++)for(let j=0;j<4;j++){const a=j*Math.PI/2,rr=30-k*3.4;B.cyl(1.8,16,X(300+Math.cos(a)*rr),24+k*22,Z(-110+Math.sin(a)*rr),{rx:Math.PI/2,ry:-a+Math.PI/2,col:'#5a3a1e',center:true})}
   const m2=new T.Mesh(new T.CylinderGeometry(12,26,90,4),v3Mat('#a87848'));m2.rotation.y=Math.PI/4;m2.position.set(X(-260),45,Z(-30));m2.castShadow=true;sc.add(m2);
   for(let i=0;i<7;i++){const x=-300+i*100,z=217+(i%2)*20;for(const o of[-26,26])B.cyl(2,30,X(x+o),0,Z(z),{col:'#5a3a1e'});B.box(62,3,36,X(x),30,Z(z),{col:['#2a5a9a','#c8442a','#e0a030','#3a8a5a'][i%4]})}break}
  case'normandy':{for(const[hx,hy]of NORM_H){const r=mulberry(Math.floor(hx*3+hy));for(let k=0;k<3;k++)B.box(38,5,5,X(hx),14,Z(hy),{ry:k*1.05+r(),rz:(k-1)*.7,col:'#4a3e36',center:true})}
   B.box(124,52,84,X(-520),0,Z(-120),{col:'#8a8a84'});B.box(80,10,6,X(-520),24,Z(-120+43),{col:'#141414'});
   for(let i=0;i<3;i++)B.box(14,112,3,X(300+(i-1)*28),0,Z(-80),{rz:(i-1)*.35,ry:i*.6,col:'#c8d2dc'});break}
  case'serengeti':for(const[x,z,R]of[[-60,-30,110],[90,40,86],[-20,110,64],[150,-90,54],[-170,60,40],[40,-140,36],[200,120,30]])B.rock(R,R*.75,R*.9,X(x),R*.2,Z(z),{ry:x,col:'#a89a8e'});break;
 }}
/* v66 ladders, stairs, scaffolds and grapple anchors (batched with the landmark, no extra draw calls) */
function v3Access(g,B){const L=g.L;
 for(const q of L.access||[]){const dx=q.ex-q.bx,dy=q.ey-q.by,dl=hyp(dx,dy)||1,ux=dx/dl,uy=dy/dl,sx=-uy,sy=ux,ry=-Math.atan2(sy,sx),cx=q.ex-ux*5,cy=q.ey-uy*5,h=q.top+(q.over?q.over-8:10);
  for(const o of[-13,13])B.box(4,h,4,cx+sx*o,0,cy+sy*o,{ry,col:q.col});for(let y=12;y<h-4;y+=13)B.box(30,2.4,3,cx,y,cy,{ry,col:q.col})}
 for(const q of L.stairs||[]){const hm=Math.max(q.t0,q.t1),N=Math.max(3,Math.ceil(hm/13)),sl=q.len/N,c=Math.cos(q.a),sn=Math.sin(q.a),lowAtPos=q.t1<q.t0,base=Math.min(q.t0,q.t1);
  for(let i=0;i<N;i++){const ly=lowAtPos?q.len/2-sl*(i+.5):-q.len/2+sl*(i+.5),top=base+(hm-base)*(i+1)/N;B.box(q.w,top,sl+.5,q.x-ly*sn,0,q.y+ly*c,{ry:-q.a,col:q.col})}}
 for(const q of L.props||[])B.box(q.w,q.h,q.d,q.x,q.z||0,q.y,{ry:q.ry||0,col:q.col});
 for(const a of L.anchors||[]){B.box(7,9,7,a.x,a.z,a.y,{col:'#2a2a2a'});B.box(12,3,12,a.x,a.z+9,a.y,{col:'#ffcf3a'})}}
/* ---------- models ---------- */
function v3Part(geo,col,o){const m=new THREE.Mesh(v3Geo(geo),v3Mat(col,o));m.castShadow=true;return m}
/* draw-call saver: bake a model's static parts into one mesh per material (moving sub-groups such as propellers are left alone) */
function v3MergeStatic(g){const T=THREE,byM=new Map();g.updateMatrix();for(const m of [...g.children]){if(!m.isMesh||m.children.length)continue;m.updateMatrix();const k=m.material;if(!byM.has(k))byM.set(k,[]);byM.get(k).push(m)}
 for(const[mat,list]of byM){if(list.length<2)continue;let n=0;const parts=list.map(m=>{let ge=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();ge.applyMatrix4(m.matrix);n+=ge.attributes.position.count;return ge});
  const pos=new Float32Array(n*3),nor=new Float32Array(n*3);let o=0;for(const ge of parts){pos.set(ge.attributes.position.array,o*3);if(ge.attributes.normal)nor.set(ge.attributes.normal.array,o*3);o+=ge.attributes.position.count;ge.dispose()}
  const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(pos,3));mg.setAttribute('normal',new T.BufferAttribute(nor,3));mg.computeBoundingSphere();const mm=new T.Mesh(mg,mat);mm.castShadow=true;for(const m of list)g.remove(m);g.add(mm)}}
function v3P(par,geo,col,sx,sy,sz,x,y,z,o){const m=v3Part(geo,col,o);m.scale.set(sx,sy,sz);m.position.set(x,y,z);if(o&&o.rot)m.rotation.set(...o.rot);par.add(m);return m}
function v3Enemy(e){const T=THREE,g=new T.Group(),r=e.r,ty=e.type;g.userData.h=0;
 switch(ty){
  case'drone':{/* military FPV strike drone: carbon X-frame, strapped battery, gimbal camera, slung shaped-charge warhead with fins */
 const cf={rough:.45,metal:.35},od={rough:.7,metal:.1};
 v3P(g,'box','#1a1c1f',r*1.05,r*.14,r*.5,0,0,0,cf);v3P(g,'box','#24272b',r*.62,r*.1,r*.36,0,r*.12,0,cf);
 v3P(g,'box','#4b5334',r*.62,r*.26,r*.34,-r*.05,r*.3,0,od);v3P(g,'box','#0d0e10',r*.08,r*.3,r*.38,-r*.05,r*.3,0,{rough:.9});v3P(g,'box','#0d0e10',r*.08,r*.3,r*.38,r*.18,r*.3,0,{rough:.9});
 for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const ang=Math.atan2(sz,sx);v3P(g,'box','#131518',r*1.5,r*.07,r*.11,sx*r*.5,r*.02,sz*r*.5,{rot:[0,-ang,0],...cf});
  const mx=sx*r*1.02,mz=sz*r*1.02;v3P(g,'cyl','#2a2d32',r*.11,r*.13,r*.11,mx,r*.1,mz,{rough:.35,metal:.8});v3P(g,'cyl','#b8bec6',r*.035,r*.08,r*.035,mx,r*.2,mz,{rough:.3,metal:.9});
  const pr=new THREE.Group();pr.position.set(mx,r*.22,mz);g.add(pr);v3P(pr,'box','#16181a',r*.78,r*.02,r*.07,0,0,0,{rough:.6});v3P(pr,'cyl','#99a5ad',r*.4,r*.01,r*.4,0,0,0,{basic:true,op:.15});(g.userData.rot=g.userData.rot||[]).push(pr)}
 v3P(g,'box','#111214',r*.16,r*.16,r*.18,r*.56,r*.05,0,cf);v3P(g,'sphs','#05070a',r*.08,r*.08,r*.08,r*.65,r*.05,0,{rough:.05,metal:.6});v3P(g,'sphs','#ff8150',r*.065,r*.045,r*.085,r*.6,r*.17,r*.07,{basic:true});
 v3P(g,'cyl','#59613f',r*.15,r*.95,r*.15,r*.05,-r*.24,0,{rot:[0,0,Math.PI/2],...od});v3P(g,'cone','#4d5536',r*.15,r*.32,r*.15,r*.68,-r*.24,0,{rot:[0,0,-Math.PI/2],...od});v3P(g,'cyl','#c9a24a',r*.03,r*.1,r*.03,r*.85,-r*.24,0,{rot:[0,0,Math.PI/2],rough:.3,metal:.9});
 v3P(g,'cyl','#16181a',r*.155,r*.06,r*.155,-r*.1,-r*.24,0,{rot:[0,0,Math.PI/2],rough:.9});v3P(g,'cyl','#16181a',r*.155,r*.06,r*.155,r*.3,-r*.24,0,{rot:[0,0,Math.PI/2],rough:.9});
 for(let i=0;i<4;i++){const fa=i*Math.PI/2;v3P(g,'box','#3e452c',r*.18,r*.02,r*.12,-r*.48,-r*.24+Math.sin(fa)*r*.12,Math.cos(fa)*r*.12,{rot:[fa,0,0],...od})}
 for(const z of[-1,1])v3P(g,'cyl','#0b0b0c',r*.02,r*.5,r*.02,-r*.42,r*.32,z*r*.14,{rot:[z*.35,0,.55],rough:.8});
 v3MergeStatic(g);g.userData.h=44;g.userData.bob=2.2;g.userData.fly=1;g.rotation.order='YXZ';break}
  case'trooper':{if(e.skin==='guardian'){v3Guardian(g,r);break}if(e.skin==='pharaoh'){v3PharaohGuard(g,r);break}const s2=r/17*.95,K=regionKit(),h=v3Human2({suit:K[0],camo:true,armor:K[3],helmet:K[2],eye:'#ff3d6e',pouch:K[1],glove:'#1c1e1a',boot:'#1e1c18',pack:K[1],skin:'#2a2c26',s:s2});const ch=h.userData.chest;const rf=new THREE.Group();rf.position.set(13*s2,5.5*s2,5*s2);ch.add(rf);const gm=v3S('#16191c',{rough:.4,metal:.6}),gm2=v3S('#2a2e24',{rough:.7});v3M(rf,'box',gm,14*s2,3.6*s2,2.8*s2,1*s2,0,0);v3M(rf,'cyl',gm,1.1*s2,12*s2,1.1*s2,13*s2,.6*s2,0,[0,0,Math.PI/2]);v3M(rf,'box',gm2,8*s2,2.8*s2,2.6*s2,10*s2,-.2*s2,0);v3M(rf,'box',gm2,7*s2,3.2*s2,2.2*s2,-8*s2,-.8*s2,0,[0,0,-.12]);v3M(rf,'box',gm,2.6*s2,5.6*s2,2*s2,3*s2,-4*s2,0,[0,0,.18]);v3M(rf,'box',gm,1.8*s2,4*s2,1.8*s2,-2*s2,-3.2*s2,0,[0,0,-.3]);v3M(rf,'cyl',gm,1.3*s2,6*s2,1.3*s2,1.5*s2,3*s2,0,[0,0,Math.PI/2]);v3M(rf,'box',v3Mat('#ff3d6e',{basic:true}),.6*s2,.6*s2,.6*s2,4.6*s2,3*s2,0);h.userData.gun=rf;v3Prep2(h,'rifle');g.add(h);g.userData.hum=h;try{soldLoad();if(!mercAttach(h,e))soldAttach(h,e)}catch(e){console.warn('sold',e)}g.userData.s=s2;break}
  case'seal':{v3P(g,'box','#b8a27a',40,130,80,0,65,0,{rough:.9});v3P(g,'box','#9a845e',42,8,70,0,58,0,{rough:.9,rot:[0,0,.4]});v3P(g,'box','#76eff3',5,108,2,0,64,41,{basic:true,op:.65});v3P(g,'box','#76eff3',5,108,2,0,64,-41,{basic:true,op:.65});break}
case'koko':{
 const h=v3Human2({suit:'#2b2828',pants:'#242121',armor:'#2b2828',glove:'#b8582a',boot:'#0d0e10',pack:'#2b2828',strip:'#2b2828',pouch:'#2b2828',skin:'#c8642e',role:'koko',s:1.3});
 v3Prep2(h,'rifle');g.add(h);g.userData.hum=h;g.userData.s=1.3;g.userData.koko=1;
 try{
  kokoLoad();
  attachFox65(h,e);
 }catch(err){KOKO.fail=true;console.warn('kokoAttach',err)}
if(!h.userData.sold){
 const head=h.userData.head;
 v3P(head,'cyl','#ffd84a',13,2.5,13,0,9,0,{rough:.48,metal:.32});
 for(let i=0;i<5;i++){
  const a=i*TAU/5;
  v3P(head,'cone','#ffd84a',3.8,5.5,3.8,Math.cos(a)*4.7,12,Math.sin(a)*4.7,{rough:.48,metal:.32});
 }
}
break
}
   case'icewall':{const hh=e.half||80;g.add(v3IceWall(hh,Math.round(e.x*.37+e.y*.71)));break}
   case'eel':{/* v43: tracked assault bot (replaces the white robo-hound animal): front = +x */
 const b=new T.Group();g.add(b);const mt={rough:.4,metal:.7},od={rough:.7,metal:.1},rb={rough:.9};
 for(const sz of[1,-1]){v3P(b,'box','#1b1d20',r*2.3,r*.62,r*.42,0,r*.31,sz*r*.62,rb);v3P(b,'box','#2a2d32',r*2.0,r*.08,r*.46,0,r*.64,sz*r*.62,mt)}
 v3P(b,'box','#3a4048',r*1.9,r*.5,r*1.0,-r*.05,r*.78,0,mt);v3P(b,'box','#4b5334',r*1.35,r*.1,r*.86,-r*.25,r*1.08,0,od);v3P(b,'box','#4b5334',r*.5,r*.34,r*.6,-r*.8,r*1.15,0,od);
 v3P(b,'box','#2a2d32',r*.42,r*.62,r*1.36,r*1.05,r*.58,0,{rot:[0,0,-.45],...mt});for(const z of[-.42,0,.42])v3P(b,'cone','#b8bec6',r*.13,r*.36,r*.13,r*1.36,r*.6,z*r,{rot:[0,0,-Math.PI/2],rough:.3,metal:.9});
 v3P(b,'box','#1a1c1f',r*.6,r*.34,r*.62,r*.5,r*1.24,0,mt);v3P(b,'cyl','#16181a',r*.05,r*.8,r*.05,-r*.62,r*1.55,r*.32,rb);
 const wl=[];for(const sz of[1,-1])for(const wx of[-.8,-.27,.27,.8]){const w=new T.Group();w.position.set(wx*r,r*.31,sz*r*.86);w.rotation.x=Math.PI/2;b.add(w);v3P(w,'cyl','#2a2d32',r*.5,r*.1,r*.5,0,0,0,mt);v3P(w,'box','#8a9098',r*.42,r*.11,r*.08,0,0,0,{rough:.3,metal:.9});wl.push(w)}
 const ey=new T.Group(),eh=new T.Group();b.add(ey);b.add(eh);v3P(ey,'box','#ff2a2a',r*.06,r*.09,r*.46,r*.81,r*1.26,0,{basic:true});v3P(eh,'box','#ffd84a',r*.06,r*.12,r*.52,r*.81,r*1.26,0,{basic:true});v3P(ey,'sphs','#ff2a2a',r*.12,r*.12,r*.12,r*.5,r*1.46,0,{basic:true});v3P(eh,'sphs','#ffd84a',r*.17,r*.17,r*.17,r*.5,r*1.48,0,{basic:true});eh.visible=false;
 const bl=new T.Group();b.add(bl);v3P(bl,'sphs','#ff2a2a',r*.07,r*.07,r*.07,-r*.62,r*1.97,r*.32,{basic:true});
 g.userData.bot={wl,ey,eh};g.userData.blink=bl;v3MergeStatic(b);b.scale.setScalar(1.35);break}
  case'turret':v3P(g,'cyl','#2a323e',r*1.1,r*.8,r*1.1,0,r*.4,0);{const hd=new T.Group();hd.position.y=r*1.05;v3P(hd,'box','#3a4656',r*1.3,r*.7,r*1.1,0,0,0);v3P(hd,'cyl','#14181c',r*.16,r*1.6,r*.16,r*1.1,0,0,{rot:[0,0,Math.PI/2]});v3P(hd,'sphs','#ff3d6e',r*.2,r*.2,r*.2,r*.62,r*.15,0,{basic:true});g.add(hd)}break;
  case'mine':v3P(g,'sph','#3a3a3a',r,r*.45,r);for(let i=0;i<6;i++){const a=i/6*TAU;v3P(g,'cone','#5a5a5a',r*.18,r*.5,r*.18,Math.cos(a)*r*.85,r*.15,Math.sin(a)*r*.85,{rot:[Math.sin(a)*1.3,0,-Math.cos(a)*1.3]})}g.userData.blink=v3P(g,'sphs','#ff3d6e',r*.25,r*.25,r*.25,0,r*.45,0,{basic:true});break;
  case'pylon':case'relay':v3P(g,'cyl6','#2a3040',r*.55,r*.6,r*.55,0,r*.3,0);v3P(g,'cyl6','#3a4456',r*.22,r*4,r*.22,0,r*2.4,0);for(const y of[2,3.2])v3P(g,'box','#4a5468',r*1.4,r*.12,r*.12,0,r*y,0);v3P(g,'sphs','#ff3dd2',r*.5,r*.5,r*.5,0,r*4.6,0,{basic:true});v3P(g,'cyl','#ff3dd2',r*.35,520,r*.35,0,260,0,{basic:true,op:.16,add:true});break;
  case'node':v3P(g,'sphs','#ff3dd2',r*.8,r*.8,r*.8,0,0,0,{basic:true});v3P(g,'sph','#3a2a48',r,r,r,0,0,0,{op:.5});g.userData.h=70;g.userData.bob=8;break;
  case'torpedo':v3P(g,'cyl','#c8ccd2',r*.42,r*2.2,r*.42,0,0,0,{rot:[0,0,Math.PI/2]});v3P(g,'cone','#ff3d6e',r*.42,r*.8,r*.42,r*1.5,0,0,{rot:[0,0,-Math.PI/2]});v3P(g,'sphs','#ffb25c',r*.5,r*.5,r*.5,-r*1.3,0,0,{basic:true,op:.8,add:true});g.userData.h=34;break;
  case'sentinel':v3P(g,'cyl6','#7a7a70',r*1.15,r*1.1,r*1.15,0,r*.55,0);v3P(g,'cyl','#9a988c',r*.9,r*.25,r*.9,0,r*1.2,0);{const hd=new T.Group();hd.position.y=r*.8;v3P(hd,'box','#16181c',r*.4,r*.25,r*.9,r*1.0,0,0);v3P(hd,'cyl','#2a2e34',r*.1,r*1.2,r*.1,r*1.4,0,0,{rot:[0,0,Math.PI/2]});g.add(hd)}v3P(g,'cyl','#5cf2d0',r*1.6,2,r*1.6,0,2,0,{basic:true,op:.3,add:true});break;
  case'hammer':{if(e.villain){vilBuild(g,e);break}const tk=v3Tank(r*1.05);g.add(tk);g.userData.tankG=tk;break}
  case'crab':{if(e.villain){vilBuild(g,e);break}const R=r;v3P(g,'sph','#5a6474',R*.9,R*.42,R*.75,0,R*.75,0);v3P(g,'sph','#9aa6b6',R*.5,R*.25,R*.45,R*.25,R*1.0,0);for(let i=0;i<3;i++)v3P(g,'sphs','#ffb25c',R*.07,R*.07,R*.07,R*.78,R*.85,(i-1)*R*.18,{basic:true});const legs=[];for(const s of[-1,1])for(let i=0;i<3;i++){const lg=new T.Group();lg.position.set((i-1)*R*.45,R*.75,s*R*.6);v3P(lg,'box','#3a4250',R*.12,R*.12,R*.8,0,R*.12,s*R*.38,{rot:[s*-.5,0,0]});v3P(lg,'box','#4a5262',R*.1,R*.85,R*.1,0,-R*.3,s*R*.78);g.add(lg);legs.push(lg)}for(const s of[-1,1])v3P(g,'box','#6a7486',R*.7,R*.22,R*.26,R*1.0,R*.7,s*R*.5);g.userData.legs=legs;g.userData.crab=true;break}
  case'vex':{if(e.villain){vilBuild(g,e);break}const R=r;v3P(g,'sph','#2e3542',R*.95,R*.38,R*.38,R*.15,0,0);v3P(g,'cyl','#262c36',R*.08,R*1.3,R*.08,-R*.85,0,0,{rot:[0,0,Math.PI/2]});v3P(g,'box','#1a1f28',R*.12,R*.4,R*.05,-R*1.5,R*.15,0);v3P(g,'sph','#7ad0ff',R*.3,R*.22,R*.26,R*.72,R*.05,0,{shiny:90});for(const s of[-1,1]){v3P(g,'box','#2e3542',R*.3,R*.05,R*.6,-R*.15,-R*.05,s*R*.45);v3P(g,'cyl','#4a5262',R*.07,R*.6,R*.07,-R*.15,-R*.12,s*R*.7,{rot:[0,0,Math.PI/2]})}v3P(g,'box','#ff3d6e',R*.9,R*.05,R*.05,-R*.1,0,R*.39,{basic:true});const rot=new T.Group();rot.position.set(R*.1,R*.4,0);v3P(rot,'cyl','#c8d0d8',R*1.25,1,R*1.25,0,0,0,{basic:true,op:.14});for(let i=0;i<4;i++){const b=v3P(rot,'box','#1e222a',R*1.25,R*.04,R*.1,R*.62,0,0);const piv=new T.Group();piv.rotation.y=i*Math.PI/2;piv.add(b);rot.add(piv)}g.add(rot);g.userData.rotor=rot;g.userData.h=150;g.userData.bob=10;break}
  case'crown':{const R=r;v3P(g,'sphs','#7ad8ff',R*.55,R*.55,R*.55,0,0,0,{basic:true});v3P(g,'sph','#3a4660',R*.8,R*.8,R*.8,0,0,0,{op:.55});const rings=[];for(let i=0;i<3;i++){const t=new T.Mesh(new T.TorusGeometry(R*(1+i*.18),R*.05,8,40),v3Mat('#9ab8d8',{shiny:60}));t.rotation.x=i*.9;g.add(t);rings.push(t)}g.userData.rings=rings;g.userData.h=120;g.userData.bob=6;for(let i=0;i<6;i++){const a=i/6*TAU;v3P(g,'cyl','#28303e',R*.06,140,R*.06,Math.cos(a)*R*.6,-70,Math.sin(a)*R*.6)}break}
  default:v3P(g,'sph','#ff3d6e',r,r,r)}
 g.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&!o.material.transparent&&!o.material.userData.keep)o.material=v3Mat('#'+o.material.color.clone().convertLinearToSRGB().getHexString(),{metal:.35,rough:.42,flat:false})});g.traverse(o=>{if(o.isMesh)o.userData.m0=o.material});return g}
/* ---------- hi-detail characters ---------- */
function v3S(col,o){return v3Mat(col,Object.assign({flat:false},o||{}))}
function v3M(par,geo,mat,sx,sy,sz,x,y,z,rot){const m=new THREE.Mesh(typeof geo==='string'?v3Geo(geo):geo,mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);if(rot)m.rotation.set(rot[0],rot[1],rot[2]);m.castShadow=true;par.add(m);return m}
const V3LG={};function v3SharkHead(){const key='sharkhead';if(V3LG[key])return V3LG[key];const g=new THREE.LatheGeometry([[0,0],[4.6,.3],[7.2,3.5],[8.6,8.5],[8.3,14.5],[6.8,19.5],[4.4,23.5],[1.8,26],[0,26.6]].map(([r,y])=>new THREE.Vector2(r,y)),28);const p=g.attributes.position,cols=[];const top=v3c('#48515b'),bel=v3c('#cfcac0');for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=Math.max(.001,Math.hypot(x,p.getZ(i)));const b=clamp((x/r-.05)*2.2,0,1);const c=top.clone().lerp(bel,b);cols.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));return V3LG[key]=g}
function v3Hero(){const T=THREE;const accent152=typeof hskinOf==='function'?hskinOf().accent:null;const g=v3Human2({suit:'#17181b',pants:'#141518',armor:accent152||'#141416',glove:'#0e0f11',boot:'#0d0e10',pack:'#151619',strip:'#232427',pouch:'#18191c',skin:'#7d8691',role:'hero'});const u=g.userData,ch=u.chest;
 const tail=new T.Group();tail.position.set(-7,0,0);u.tail=tail;u.pelvis.add(tail);v3M(tail,new T.ConeGeometry(4.4,26,14),v3S('#6c7581'),1,1,.8,-12,-4,0,[0,0,Math.PI/2+.35]);v3M(tail,new T.ConeGeometry(3,14,4),v3S('#5a636e'),1,1,.25,-25,2,0,[0,0,.5]);v3M(tail,new T.ConeGeometry(2.6,11,4),v3S('#5a636e'),1,1,.25,-25,-8,0,[0,0,Math.PI-.6]);
 const hs=new T.Group();hs.position.set(-1.6,6.4,0);u.head.add(hs);const hm=new T.Mesh(v3SharkHead(),new T.MeshStandardMaterial({vertexColors:true,roughness:.74,metalness:0,envMapIntensity:.49}));surface73(hm.material,'shark');hm.material.userData.keep=true;hm.rotation.z=-Math.PI/2;hm.position.x=-8;hm.castShadow=true;hs.add(hm);
 v3M(ch,new T.ConeGeometry(6,17,4),v3S('#6c7581'),1,1,.28,-9,16,0,[0,0,.55]);for(const z of[-1,1]){const eye=v3M(hs,'sphs',v3S('#4386a1',{rough:.24,metal:0}),1.5,1.25,1.35,10,2.6,z*6.4);if(gfxLevel()>=2){
   v3M(eye,'sphs',v3S('#071720',{rough:.15}),.62,.75,.34,.27,.02,z*.78);
   v3M(eye,'sphs',v3Mat('#deffff',{basic:true}),.17,.17,.11,.5,.32,z*1.06)
  }
  eye.userData.openY=eye.scale.y;(u.eyes||(u.eyes=[])).push(eye);(u.brows73||(u.brows73=[])).push(v3M(hs,'box',v3S('#59626c'),5,1.1,2.6,10.4,4.3,z*5.6,[z*.18,0,-.22]));for(let i=0;i<3;i++)v3M(hs,'box',v3S('#4e5761'),.5,4,.4,0-i*2.2,-.5,z*7.7)}
 u.mouth73=v3M(hs,'box',v3S('#1a0d10'),8,.7,9,13,-2.6,0);for(let i=0;i<5;i++)for(const z of[-1,1])v3M(hs,'cone',v3S('#ffffff'),.5,1.4,.5,9+i*1.6,-2.2,z*(3.6-i*.5),[Math.PI,0,0]);
 const bl=new T.Group();bl.position.set(14,7,6);ch.add(bl);v3M(bl,'box',v3S('#ff8a1f',{rough:.35}),22,6,6,4,0,0);v3M(bl,'box',v3S('#e8761a',{rough:.35}),14,2.4,4.4,2,3.6,0);v3M(bl,'cyl',v3S('#2f6dff',{rough:.3}),2.4,9,2.4,18,.6,0,[0,0,Math.PI/2]);v3M(bl,'cyl',v3S('#ffd23f',{rough:.3}),3.2,5,3.2,-1,-2.6,0);v3M(bl,'box',v3Mat('#3ff0ff',{basic:true}),12,.6,.6,3,1.4,3.1);
 if(gfxLevel()>=2){
  const steel=surface73(v3S('#343d4b',{metal:.72,rough:.29}),'gun');
  v3M(bl,'cyl',steel,2.74,2,2.74,20,.6,0,[0,0,Math.PI/2]);
  u.mag114=v3M(bl,'box',steel,4.2,6.2,3.7,6,-5.1,0,[0,0,-.12]);
  const slots=new T.InstancedMesh(v3Geo('box'),steel,8),slot=new T.Object3D();
  slot.scale.set(.62,2,.26);slot.rotation.z=-.19;
  for(let i=0;i<8;i++){slot.position.set(10+(i%4)*1.2,-.2,i<4?-3.04:3.04);slot.updateMatrix();slots.setMatrixAt(i,slot.matrix)}
  slots.frustumCulled=false;slots.name='Vents103';bl.add(slots)
 }
 v3Detective(g,hs);u.gun=bl;return v3Prep2(g,'pistol')}
/* noir detective outfit: fedora, black leather trench coat (tails ride the thighs so they swing with each stride), lapels, popped collar, badge on a chain */
function v3Detective(g,hs){const T=THREE,u=g.userData,ch=u.chest,felt=v3S('#1a1b1e',{rough:.85}),band=v3S('#0a0a0b',{rough:.5}),coat=v3S('#121315',{rough:.32,metal:.22}),coat2=v3S('#0d0e10',{rough:.3,metal:.25}),steel=v3S('#c8ccd3',{rough:.22,metal:.95}),gold=v3S('#c9a24a',{rough:.3,metal:.9});
 const hat=new T.Group();hat.position.set(1.5,8.2,0);hat.rotation.z=-.1;hs.add(hat);
 const brim=new T.CylinderGeometry(12.2,12.8,.8,32);{const bp=brim.attributes.position;for(let i=0;i<bp.count;i++){const x=bp.getX(i),z=bp.getZ(i),r=Math.hypot(x,z);if(r>8.5)bp.setY(i,bp.getY(i)+(Math.abs(z)/12.5)*1.6*((r-8.5)/4)-(x>0?(x/12.5)*.9:0))}brim.computeVertexNormals()}v3M(hat,brim,felt,1,1,1,0,0,0);
 const crown=new T.CylinderGeometry(6.4,7.7,5.6,28,3);{const cp=crown.attributes.position;for(let i=0;i<cp.count;i++){const y=cp.getY(i),z=cp.getZ(i);if(y>2.7)cp.setY(i,y-Math.max(0,1.7-Math.abs(z)*.32))}crown.computeVertexNormals()}v3M(hat,crown,felt,1,1,1,-.4,3.2,0);v3M(hat,new T.CylinderGeometry(7.75,7.75,1.5,28),band,1,1,1,-.4,1.1,0);
 for(const z of[-1,1]){const lp=v3M(ch,'box',coat2,.9,11,3.6,8.9,6.5,z*3.4,[z*.42,0,.04]);const cl=v3M(ch,'box',coat,4.2,4.8,1.1,-.5,15.2,z*7.6,[z*-.25,0,0])}
 v3M(ch,'box',coat,5.2,5.2,13,-5.2,14.6,0,[0,0,.18]);
 for(const z of[-1,1])v3M(ch,'box',steel,.25,.25,9,8.6,11.6-4.5,z*1.9,[z*.55,0,0]);v3M(ch,new T.CylinderGeometry(1.9,1.9,.5,6),gold,1,1,1,9.3,5.3,0,[0,0,Math.PI/2]);v3M(ch,new T.CylinderGeometry(.9,.9,.6,12),steel,1,1,1,9.6,5.3,0,[0,0,Math.PI/2]);
 for(const z of[-1,1])v3M(u.pelvis,'box',coat,4.5,3.2,1,0,1.2,z*8.6);
 for(const[i,lg]of(u.legs||[]).entries()){const th=lg[0],z=i?1:-1;v3M(th,'box',coat,1,20,7.6,5.6,-7.5,z*-.3,[z*-.06,0,.05]);v3M(th,'box',coat,1,21,7.8,-5.8,-8,z*-.3,[z*-.06,0,-.05]);v3M(th,'box',coat2,7.4,20.5,1,0,-7.7,z*4.9,[z*.07,0,0])}}
function v3ViewModel(){const T=THREE,g=new T.Group();const bl=new T.Group(),S2=(c,r)=>v3S(c,{rough:r??.35,metal:.05});
 v3M(bl,'box',S2('#ff8a1f'),3.2,3.4,13,0,0,0);v3M(bl,'box',S2('#e8761a'),2.4,1.4,9,0,2.2,1);v3M(bl,'cyl',S2('#2f6dff'),1.25,5,1.25,0,.3,-8.6,[Math.PI/2,0,0]);v3M(bl,'cyl',S2('#1a3a8a'),1.5,.8,1.5,0,.3,-11.2,[Math.PI/2,0,0]);v3M(bl,'cyl',S2('#ffd23f'),2.3,2.6,2.3,0,-1.4,1.8,[0,0,Math.PI/2]);
 v3M(bl,'box',S2('#2a3038',.6),2,5,2.6,0,-3.6,3.6,[.3,0,0]);v3M(bl,'box',v3Mat('#3ff0ff',{basic:true}),.5,.5,6,1.65,.6,-1);v3M(bl,'box',S2('#2a3038',.5),.8,1.6,3,0,3.4,-2);
 const hand=v3S('#7c93a8',{rough:.5});v3M(bl,'sphs',hand,2.4,2.1,3,-.4,-3.3,4.4);for(let i=0;i<3;i++)v3M(bl,'cyl',hand,.6,2.6,.6,-1.2,-2.4+i*.9,2.6,[0,0,Math.PI/2]);v3M(bl,'cyl',v3S('#22303c',{rough:.7}),2.6,9,2.8,-.6,-4.8,9,[1.25,0,0]);v3M(bl,'box',v3Mat('#3ff0ff',{basic:true}),.4,.4,5,-1.4,-4.1,8,[1.25,0,0]);
 const rf=new T.Group();v3M(rf,'box',S2('#2a3038',.4),2.4,2.8,22,0,0,-2);v3M(rf,'cyl',S2('#1a1e24',.3),.7,10,.7,0,.4,-17,[Math.PI/2,0,0]);v3M(rf,'cyl',S2('#3ff0ff',.2),1.2,7,1.2,0,2.6,-2,[Math.PI/2,0,0]);v3M(rf,'box',S2('#3a2a1e',.6),2,5,2.6,0,-3.4,5,[.3,0,0]);v3M(rf,'sphs',hand,2.4,2.1,3,-.6,-3.2,5.6);rf.visible=false;
 const fl=v3M(g,'sphs',v3Mat('#ffd27a',{basic:true,op:.9,add:true}),2.2,2.2,2.2,0,.3,-12);fl.visible=false;
 g.add(bl);g.add(rf);g.userData={bl,rf,fl};g.scale.setScalar(.5);g.position.set(4.6,-4.8,-12);g.traverse(o=>{if(o.isMesh){o.renderOrder=10;o.material=o.material.clone();o.material.depthTest=false;o.material.fog=false}});return g}
const V3TX={};function v3Pat(kind,draw){if(V3TX[kind])return V3TX[kind];const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');draw(x,256);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;/* shared tiling patterns (tank/soldier camo, fur masks, rock/bark/leaf/plaster detail) are seen at grazing angles: keep them sharp */try{t.anisotropy=v3Aniso()}catch(_){}return V3TX[kind]=t}
/* ---------- v15: anatomy + motion system ---------- */
function angLerp(a,b,k){let d=b-a;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;return a+d*k}
function v3Track(o,x,z,dt){const u=o.userData;let m=u.mo;if(!m)m=u.mo={x,z,spd:0,vx:0,vz:0,ph:Math.random(),yaw:null,hip:0,rk:0,gr:Math.random()*20};
 const dx=x-m.x,dz=z-m.z;m.x=x;m.z=z;const d=Math.hypot(dx,dz);if(!Number.isFinite(d)||d>90||!Number.isFinite(dt)||dt<=0||dt>.15){m.vx=m.vz=m.spd=0;m.d=0;m.ox=m.oz=0;m.discontinuity67=true;return m}m.discontinuity67=false;
 {const dec=Math.exp(-dt*14);m.ox=(m.ox||0)*dec;m.oz=(m.oz||0)*dec;const ex=dx-m.vx*dt,ez=dz-m.vz*dt,el=Math.hypot(ex,ez);if(el>5&&el<40&&m.spd>4){m.ox=clamp(m.ox-ex*.7,-30,30);m.oz=clamp(m.oz-ez*.7,-30,30)}}
 const k=1-Math.exp(-dt*12);m.vx+=(clamp(dx/Math.max(dt,.001),-1200,1200)-m.vx)*k;m.vz+=(clamp(dz/Math.max(dt,.001),-1200,1200)-m.vz)*k;m.spd=Math.hypot(m.vx,m.vz);m.d=d;return m}
function v3Face(o,m,target,dt,rate){rate=rate||12;if(m.yaw==null){m.yaw=target;m.yv=0}else if(rate>=16)m.yaw=angLerp(m.yaw,target,1-Math.exp(-dt*rate));else{let d=target-m.yaw;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;const w=rate*.85,h=Math.min(dt,.1),v=m.yv||0,j=v-w*d,dec=Math.exp(-w*h);m.yaw+=d+(-d+j*h)*dec;m.yv=(v-w*j*h)*dec;m.yaw=((m.yaw+Math.PI)%TAU+TAU)%TAU-Math.PI}o.rotation.y=-m.yaw;if(m.ox||m.oz){o.position.x+=m.ox;o.position.z+=m.oz}}
/* humanoid gait: walk/run cycles driven by distance travelled, hips follow movement, torso follows aim */
/* ---------- creatures: lofted bodies, fur mask shader, 3-joint legs ---------- */
const Q3X={
 horse:{L:56,W:21,col:'#7a4a2a',col2:'#4a2a16',belly:'#8a5a38',hl:17,hw:10,ears:5,mane:'#1e140e',tail:20,tailW:5,tailCol:'#1e140e',snout:'#3a2416',leg:'#3a2214',sh:'equine',gait:10},
 zebra:{L:52,W:20,leg:'#d8d4cc',col:'#f2efe8',col2:'#1a1a1a',belly:'#f6f4ee',hl:16,hw:10,ears:5,mane:'#1a1a1a',tail:16,tailW:3,tailCol:'#1a1a1a',tuft:3,tuftCol:'#111',snout:'#2a2a2a',stripes:'#151515',sh:'equine',gait:10},
 wildebeest:{L:54,W:22,col:'#5a5a60',col2:'#2a2a2e',belly:'#6a6a70',hl:16,hw:13,horns:'#2a2622',mane:'#1a1a1e',tail:16,tailW:3,tailCol:'#1a1a1e',tuft:4,tuftCol:'#111',snout:'#2a2a2e',sh:'bovine',gait:9},
 camel:{L:60,W:22,col:'#c8a06a',col2:'#9a7444',belly:'#d8b888',hump:'#b88e58',hl:15,hw:9,ears:3,tail:12,tailW:2,tuft:3,tuftCol:'#7a5a34',snout:'#b08a5a',sh:'camel',gait:7},
 sheep:{L:30,W:17,col:'#ece6da',col2:'#2a2422',belly:'#e0d8ca',hl:10,hw:8,ears:3,earCol:'#2a2422',head:'#2a2422',snout:'#3a3230',leg:'#2a2422',tail:4,wool:true,sh:'ovine',gait:12},
 cat:{L:22,W:8,col:'#c88a4a',col2:'#8a5a2a',belly:'#f0dcc0',hl:8,hw:7,ears:3,tail:16,tailW:2,stripes:'rgba(120,70,30,.6)',sh:'feline',gait:16},
 jaguar:{L:46,W:16,col:'#d8a24a',col2:'#a8742a',belly:'#f2e2c2',hl:13,hw:12,ears:3,tail:24,tailW:3,rosettes:'#2a1a0e',snout:'#e8d0a0',sh:'feline',gait:11},
 kangaroo:{L:30,W:16,col:'#b07a4a',col2:'#7a5030',belly:'#d8b08a',hl:11,hw:8,longEars:6,tail:30,tailW:6,sh:'roo',gait:8},
 penguin:{L:16,W:14,col:'#1c1e24',col2:'#f2f2ee',sh:'penguin'},
 fish:{L:20,W:8,col:'#ff8a3a',col2:'#ffe0a0',sh:'fish'}};
const SHP={
 cervid:{leg:.62,depth:.95,width:.9,neckA:.95,neckL:.5,headA:-.55,muz:.5,hind:1.05},
 equine:{leg:.55,depth:1.08,width:.95,neckA:.85,neckL:.55,headA:-.75,muz:.62,hind:1.1},
 bovine:{leg:.42,depth:1.15,width:1.05,neckA:.25,neckL:.3,headA:-.9,muz:.62,front:1.2,hind:1},
 camel:{leg:.66,depth:.95,width:.85,neckA:-.2,neckL:.55,headA:-.1,muz:.55,camel:1,hind:1},
 canine:{leg:.46,depth:1,width:.85,neckA:.7,neckL:.32,headA:-.25,muz:.5,hind:1,paw:1},
 feline:{leg:.4,depth:.9,width:.9,neckA:.45,neckL:.26,headA:-.15,muz:.68,hind:1.05,paw:1},
 ursine:{leg:.36,depth:1.15,width:1.15,neckA:.2,neckL:.26,headA:-.3,muz:.6,front:1.1,hind:1.1,paw:1,thick:1.4},
 suid:{leg:.3,depth:1.1,width:1,neckA:.05,neckL:.2,headA:-.35,muz:.75,front:1.15,hind:1},
 leporid:{leg:.36,depth:1.05,width:1,neckA:.6,neckL:.18,headA:-.2,muz:.7,hind:1.3,hop:1,paw:1},
 elephant:{leg:.5,depth:1.1,width:1.05,neckA:.15,neckL:.18,headA:-.5,muz:.95,hind:1,thick:1.9,pillar:1},
 ovine:{leg:.36,depth:1.1,width:1.1,neckA:.6,neckL:.25,headA:-.6,muz:.55,hind:1}};
const SH_OF={deer:'cervid',fawn:'cervid',goldstag:'cervid',boar:'suid',wolf:'canine',fox:'canine',hound:'canine',houndHot:'canine',bison:'bovine',bear:'ursine',lion:'feline',panther:'feline',mammoth:'elephant',hare:'leporid'};
function v3Spec(k){const q=QF[k]||Q3X[k]||QF.fawn;return Object.assign({sh:SH_OF[k]||'cervid'},q)}
function v3Loft(secs,seg,cols){seg=seg||20;const P=[],U=[],C=[],I=[],n=secs.length;const top=cols.top,mid=cols.mid,bel=cols.belly,tip=cols.tip;const tc=new THREE.Color();
 for(let i=0;i<n;i++){const s=secs[i],ca=Math.cos(s.a||0),sa=Math.sin(s.a||0);for(let j=0;j<=seg;j++){const ph=j/seg*TAU,cp=Math.cos(ph),sp=Math.sin(ph);const ry=cp>=0?s.ry:(s.ryb!==undefined?s.ryb:s.ry);const up=cp*ry,side=sp*s.rz*(cp<0?(s.rzb||1):1);
  P.push(s.x-sa*up,s.y+ca*up,side);U.push(s.u!==undefined?s.u:i/(n-1),j/seg);
  const b=clamp((-cp+.2)*1.15,0,1),tp=clamp(cp*1.4-.2,0,1);tc.copy(mid).lerp(bel,b).lerp(top,tp*.7);if(s.tip&&tip)tc.lerp(tip,s.tip);C.push(tc.r,tc.g,tc.b)}}
 for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;I.push(a,a+1,b,b,a+1,b+1)}
 for(const end of[0,n-1]){const s=secs[end],c=P.length/3;P.push(s.x,s.y,0);U.push(end?1:0,.5);const o=end*(seg+1);C.push(C[o*3],C[o*3+1],C[o*3+2]);for(let j=0;j<seg;j++){const a=o+j;if(end)I.push(a,a+1,c);else I.push(a,c,a+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
function v3FurMask(key,q){return v3Pat('fur3_'+key,(x,n)=>{const r=mulberry(key.length*31+7);x.fillStyle='rgb(0,200,0)';x.fillRect(0,0,n,n);
  for(let i=0;i<5200;i++){const g=150+Math.floor(r()*105);x.strokeStyle=`rgb(0,${g},0)`;x.lineWidth=.6+r()*.9;const px=r()*n,py=r()*n,l=2+r()*5;x.beginPath();x.moveTo(px,py);x.lineTo(px+l,py+(r()-.5)*1.4);x.stroke()}
  x.globalCompositeOperation='lighter';
  if(q.stripes){x.fillStyle='rgb(255,0,0)';const N=q.L>40?26:18;for(let i=0;i<N;i++){const px=i*n/N+r()*3,w=n/N*(.32+r()*.18);x.beginPath();x.moveTo(px,0);x.bezierCurveTo(px+8,n*.25,px-8,n*.5,px+5,n*.5);x.lineTo(px+5+w,n*.5);x.bezierCurveTo(px-8+w,n*.5,px+8+w,n*.25,px+w,0);x.fill();x.beginPath();x.moveTo(px,n);x.bezierCurveTo(px+8,n*.75,px-8,n*.5,px+5,n*.5);x.lineTo(px+5+w,n*.5);x.bezierCurveTo(px-8+w,n*.5,px+8+w,n*.75,px+w,n);x.fill()}}
  if(q.spots){x.fillStyle='rgb(255,0,0)';for(let i=0;i<90;i++){const v=r();const py=(v<.5?.08+v*.6:.62+(v-.5)*.6)*n;x.beginPath();x.ellipse(r()*n,py,2+r()*3,1.6+r()*2,r()*3,0,TAU);x.fill()}}
  if(q.rosettes){x.strokeStyle='rgb(255,0,0)';x.fillStyle='rgb(255,0,0)';for(let i=0;i<150;i++){const px=r()*n,py=r()*n,rr=3+r()*4;if(r()<.35){x.beginPath();x.arc(px,py,rr*.5,0,TAU);x.fill()}else{x.lineWidth=1.6+r();x.beginPath();x.arc(px,py,rr,r()*2,r()*2+4.6);x.stroke()}}}
  if(q.wool){for(let i=0;i<1400;i++){const g=120+Math.floor(r()*135);x.fillStyle=`rgb(0,${g},0)`;x.globalCompositeOperation='source-over';x.beginPath();x.arc(r()*n,r()*n,2+r()*3,0,TAU);x.fill()}}
  x.globalCompositeOperation='source-over'})}
function v3FurMat(key,q,markHex){const T=THREE,tx=v3FurMask(key,q);tx.encoding=T.LinearEncoding;const m=new T.MeshStandardMaterial({vertexColors:true,map:tx,roughness:q.wool?1:.82,metalness:0,envMapIntensity:.55});const mc=v3c(markHex||'#111111');const FU=furU(key,v3c(q.col));
 m.onBeforeCompile=sh=>{sh.uniforms.markCol={value:mc};Object.assign(sh.uniforms,FU);sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 markCol;'+FUR_GLSL).replace('#include <map_fragment>','vec4 mk=texture2D(map,vUv);').replace('#include <color_fragment>','vec3 bc=mix(vColor,markCol,mk.r)*(.55+.5*mk.g);if(fOn>.5){bc=furPh(vUv*fRep)*clamp(vColor/max(fBase,vec3(.02)),.3,2.2);}diffuseColor.rgb=bc;')};m.customProgramCacheKey=()=>'fur4';return surface73(m,'fur')}
const V3CR={};
function v3Creature(k){glbLoad(k);if(GLBM[k])return glbCreature(k);if(!V3CR[k])V3CR[k]=v3BuildCreature(k);const g=V3CR[k].clone();return v3BindCreature(g)}
function v3BindCreature(g){const u=g.userData,f=n=>g.getObjectByName(n);u.legs3=[0,1,2,3].map(i=>[f('l'+i+'a'),f('l'+i+'b'),f('l'+i+'c')]).filter(l=>l[0]);u.body=f('body');u.neck=f('neck');u.headG=f('head');u.tail=f('tail');u.tail2=f('tail2');u.trunkS=[];for(let i=0;i<6;i++){const s=f('tr'+i);if(s)u.trunkS.push(s)}u.flip=[f('flipL'),f('flipR')].filter(Boolean);u.quad=true;u.legs=u.legs3.map(l=>l[0]);return g}
function v3BuildCreature(k){const q=v3Spec(k);if(q.sh==='penguin')return v3Penguin(q);if(q.sh==='fish')return v3Fish(q);if(q.sh==='roo')return v3Roo(k,q);
 const T=THREE,S=SHP[q.sh]||SHP.cervid,d=PREY[k],sc=(d?d.sc:1.2)*1.45,g=new T.Group(),root=new T.Group();root.name='body';g.add(root);
 const L=q.L*sc,Wd=q.W*sc,hl=q.hl*sc,hw=q.hw*sc;const legLen=Math.max(L*S.leg,Wd*.9),by=legLen+Wd*.12;
 const cMid=v3c(q.col),cTop=v3c(q.col2).lerp(cMid,.55),cBel=v3c(q.belly||'#'+new T.Color(q.col).lerp(new T.Color('#f4ece0'),.45).getHexString()),cTip=v3c(q.snout||q.col2);
 const cols={top:cTop,mid:cMid,belly:cBel,tip:cTip},furM=v3FurMat(k,q,q.stripes&&!q.stripes.startsWith('rgba')?q.stripes:q.rosettes||(q.spots?q.spots:q.stripes?'#6a3e1a':'#111'));
 // torso loft
 const kf=[[0,.34],[.1,.8*(S.hind||1)],[.24,.92*(S.hind||1)],[.48,.8],[.7,1*(S.front||1)],[.86,.96*(S.front||1)],[1,.58]];const prof=t=>{for(let i=1;i<kf.length;i++)if(t<=kf[i][0]){const a=kf[i-1],b=kf[i],f=(t-a[0])/(b[0]-a[0]);const e=f*f*(3-2*f);return a[1]+(b[1]-a[1])*e}return .5};
 const secs=[];for(let i=0;i<=14;i++){const t=i/14,p=prof(t);let hump=0;if(q.hump)hump=Math.exp(-Math.pow((t-(S.camel?.55:.72))/.12,2))*Wd*(S.camel?.75:.45);const ry=Wd*.6*p*(S.depth||1);secs.push({x:-L*.5+t*L,y:by+Wd*.1+hump*.5,a:Math.PI/2,ry:ry+hump*.5,ryb:ry*(.92-.1*Math.sin(t*Math.PI)),rz:Wd*.5*p*(S.width||1)})}
 const bodyM=new T.Mesh(v3LoftX(secs,22,cols),furM);bodyM.castShadow=true;bodyM.receiveShadow=true;root.add(bodyM);
 const woolM=q.wool?v3S(q.col,{rough:1}):null;if(q.wool){for(let i=0;i<26;i++){const r=mulberry(i*7+3);const t=.12+r()*.76,a=r()*Math.PI*1.1-.05;const s=secs[Math.round(t*14)];const m=new T.Mesh(v3Geo('sphs'),woolM);const rr=Wd*(.16+r()*.08);m.scale.set(rr*1.2,rr,rr);m.position.set(s.x,s.y+Math.cos(a)*s.ry*.82,Math.sin(a)*s.rz*.82*(r()<.5?-1:1));root.add(m)}}
 // neck + head
 const nb=secs[12],nx=nb.x-Wd*.05,ny=nb.y+nb.ry*.25;const neck=new T.Group();neck.name='neck';neck.position.set(nx,ny,0);root.add(neck);
 const nl=L*S.neckL+hw*.2,ns=[];for(let i=0;i<=6;i++){const t=i/6;let a=S.neckA;if(S.camel)a=-.55+1.9*t;const r0=Wd*.42*(S.thick?1.15:1),r1=hw*.34;const r=r0+(r1-r0)*Math.pow(t,.8);ns.push({t,a,r})}
 let px=0,py=0;const nsec=[];for(let i=0;i<ns.length;i++){const s=ns[i];if(i){const st=nl/6;px+=Math.cos(s.a)*st;py+=Math.sin(s.a)*st}nsec.push({x:px,y:py,a:s.a,ry:s.r*1.05,ryb:s.r,rz:s.r*.8,tan:s.a})}
 const nm=new T.Mesh(v3LoftT(nsec,16,cols),furM);nm.castShadow=true;neck.add(nm);
 if(q.mane&&q.sh!=='feline'){for(let i=1;i<nsec.length;i++){const s=nsec[i],m=new T.Mesh(v3Geo('box'),v3S(q.mane,{rough:1}));m.scale.set(nl/6*1.15,s.ry*.55,Wd*.07);m.position.set(s.x-Math.sin(s.a)*s.ry*.9,s.y+Math.cos(s.a)*s.ry*.9,0);m.rotation.z=s.a;m.castShadow=true;neck.add(m)}}
 const head=new T.Group();head.name='head';const ne=nsec[nsec.length-1];head.position.set(ne.x,ne.y,0);head.rotation.z=S.headA-(S.camel?0:S.neckA)*.0;neck.add(head);
 const HL=hl*1.25*(S.muz+.5),hs=[[0,.62],[.18,.95],[.38,1],[.58,.78],[.8,.6*(.4+S.muz)],[1,.5*(.45+S.muz)]];const hsec=hs.map(([t,r],i)=>({x:t*HL-HL*.12,y:-t*hw*.08,ry:hw*.44*r,ryb:hw*.4*r*(t>.5?.8:1),rz:hw*.4*r*(t<.45?1.05:.85),tip:t>.62?clamp((t-.62)*2.6,0,1):0}));
 const hm=new T.Mesh(v3LoftX(hsec,18,{top:q.head?v3c(q.head):cTop,mid:q.head?v3c(q.head):cMid,belly:q.head?v3c(q.head):cBel,tip:cTip}),furM);hm.castShadow=true;head.add(hm);
 const hAt=t=>hsec[Math.min(hsec.length-1,Math.round(t*(hsec.length-1)))];
 {const e=hAt(.45);for(const z of[-1,1]){const ey=v3M(head,'sphs',v3S('#0a0806',{rough:.08}),hw*.075,hw*.075,hw*.075,e.x-HL*.02,e.y+e.ry*.32,z*e.rz*.86);if(q.eyeGlow){ey.material=v3Mat(q.eyeGlow,{basic:true});ey.scale.multiplyScalar(1.2)}}
  const nz=hsec[hsec.length-1];v3M(head,'sphs',v3S('#141010',{rough:.25}),hw*.09,hw*.08,hw*.12,nz.x+hw*.03,nz.y+nz.ry*.3,0)}
 if(q.ears||q.longEars){const el=(q.longEars||q.ears)*sc,e=hAt(.2),ec=v3S(q.earCol||q.col2,{rough:.8});for(const z of[-1,1]){const ear=v3M(head,new T.ConeGeometry(el*.36,el*(q.longEars?1.7:1.05),10),ec,1,1,.42,e.x,e.y+e.ry*.85+el*.35,z*e.rz*.6,[z*.35,0,S.paw?.05:.45]);ear.name=z<0?'earL':'earR'}}
 if(q.horns){const e=hAt(.22),hm2=v3S(q.horns,{rough:.35});for(const z of[-1,1]){const hg=new T.Group();hg.position.set(e.x,e.y+e.ry*.8,z*e.rz*.6);head.add(hg);v3M(hg,new T.CylinderGeometry(hw*.04,hw*.11,hw*.55,10),hm2,1,1,1,0,0,z*hw*.22,[z*-1.25,0,0]);v3M(hg,new T.ConeGeometry(hw*.05,hw*.4,10),hm2,1,1,1,-hw*.02,hw*.2,z*hw*.46,[z*-.2,0,.3])}}
 if(q.antlers){const am=v3S(q.antlers,{rough:.5}),e=hAt(.18);for(const z of[-1,1]){const a=new T.Group();a.position.set(e.x,e.y+e.ry*.85,z*e.rz*.45);a.rotation.set(z*-.5,0,-.35);head.add(a);v3M(a,new T.CylinderGeometry(hw*.035,hw*.06,hw*1.6,8),am,1,1,1,0,hw*.8,0);for(let i=1;i<4;i++)v3M(a,new T.CylinderGeometry(hw*.025,hw*.045,hw*.62,7),am,1,1,1,hw*.17,hw*(.42*i+.12),0,[0,0,-.85])}}
 if(q.mane&&q.sh==='feline'){const mm=v3S(q.mane,{rough:1});v3M(neck,'sphs',mm,nl*.5,hw*.66,hw*.6,nsec[3].x,nsec[3].y,0);v3M(head,'sphs',mm,hw*.3,hw*.55,hw*.58,-HL*.1,0,0)}
 if(q.trunk){let p=head,len=hl*.36;const nz=hsec[hsec.length-1];for(let i=0;i<6;i++){const s2=new T.Group();s2.name='tr'+i;s2.position.set(i?len:nz.x,i?0:nz.y-nz.ry*.2,0);s2.rotation.z=i?-.28:-1.1;p.add(s2);const r0=q.trunk*sc*.34*(1-i*.11);v3M(s2,new T.CylinderGeometry(r0*.88,r0,len*1.08,12),v3S(q.col,{rough:.9}),1,1,1,len/2,0,0,[0,0,Math.PI/2]);p=s2}}
 if(q.tusks){const nz=hAt(.85);for(const z of[-1,1]){const tg=new T.Group();tg.position.set(nz.x-hw*.1,nz.y-nz.ry*.5,z*nz.rz*.55);head.add(tg);let p=tg;for(let i=0;i<4;i++){const s2=new T.Group();s2.position.set(i?hl*.26:0,0,0);s2.rotation.set(0,z*.12,i?.42:-1.0);p.add(s2);v3M(s2,new T.CylinderGeometry(hw*.05*(1-i*.18),hw*.065*(1-i*.15),hl*.28,9),v3S(q.tusks,{rough:.3}),1,1,1,hl*.13,0,0,[0,0,Math.PI/2]);p=s2}}}
 // tail
 if(q.tail){const tl=new T.Group();tl.name='tail';const rs=secs[1];tl.position.set(rs.x,rs.y+rs.ry*.55,0);root.add(tl);const tc=v3S(q.tailCol||q.col,{rough:.9}),tw=(q.tailW||3)*sc*.32,tlen=q.tail*sc;const t2=new T.Group();t2.name='tail2';t2.position.set(-tlen*.5,0,0);tl.add(t2);tl.rotation.z=S.paw?.35:(q.sh==='equine'||q.sh==='bovine'?1.25:.85);
  v3M(tl,new T.CylinderGeometry(tw*.75,tw,tlen*.52,10),tc,1,1,1,-tlen*.25,0,0,[0,0,Math.PI/2]);v3M(t2,new T.CylinderGeometry(tw*.45,tw*.75,tlen*.52,10),tc,1,1,1,-tlen*.25,0,0,[0,0,Math.PI/2]);t2.rotation.z=S.paw?-.25:.15;
  if(q.tuft)v3M(t2,'sphs',v3S(q.tuftCol||q.col2,{rough:1}),q.tuft*sc*.75,q.tuft*sc*.45,q.tuft*sc*.45,-tlen*.52,0,0);if(q.sh==='equine'){v3M(t2,new T.ConeGeometry(tw*1.8,tlen*.7,10),tc,1,1,.6,-tlen*.4,0,0,[0,0,Math.PI/2])}}
 // legs: 3 joints with anatomical rest angles
 const lm=FUR_OF[k]?furLegMat(k,q.leg||q.col,cMid):q.leg?v3S(q.leg,{rough:.85}):v3S(q.col,{rough:.85}),hoof=v3S(S.paw?q.col2:'#1a1410',{rough:.5}),th=S.thick||1;
 const LP=[[.33,1,0],[.33,-1,0],[-.34,1,1],[-.34,-1,1]];LP.forEach(([fx,z,hd],i)=>{const isH=!!hd;const rest=S.pillar?[0,0,0]:isH?[.32,-.78,.46]:[-.06,.08,-.02];const fr=isH?[.42,.34,.24]:[.4,.36,.24];let reach=0,ac=0;for(let j=0;j<3;j++){ac+=rest[j];reach+=Math.cos(ac)*fr[j]}const hy=by-Wd*.08,Lt=hy/reach;
  const r0=Wd*(isH?.22:.18)*th*(S.hind&&isH?S.hind:1),rr=[[r0,r0*.52],[r0*.5,r0*.36],[r0*.36,r0*.3]];let par=root,y0=hy,x0=fx*L;const segs=[];
  for(let j=0;j<3;j++){const piv=new T.Group();piv.name='l'+i+'abc'[j];piv.position.set(j?0:x0,j?-fr[j-1]*Lt:y0,j?0:z*Wd*.3);piv.rotation.z=rest[j];par.add(piv);const len=fr[j]*Lt;const mm=new T.Mesh(new T.CylinderGeometry(rr[j][1],rr[j][0],len,10),lm);mm.position.y=-len/2;mm.castShadow=true;piv.add(mm);const jt=new T.Mesh(v3Geo('sphs'),lm);jt.scale.setScalar(rr[j][0]*.98);if(j===0){jt.scale.set(rr[j][0]*1.25,rr[j][0]*1.55,rr[j][0]*.98);jt.position.y=rr[j][0]*.35}piv.add(jt);par=piv;segs.push(piv)}
  const ft=segs[2],fl=fr[2]*Lt;if(S.paw)v3M(ft,'sphs',hoof,rr[2][1]*1.7,rr[2][1]*1.1,rr[2][1]*1.5,rr[2][1]*.7,-fl,0);else if(S.pillar)v3M(ft,'cyl',hoof,rr[2][1]*1.25,rr[2][1]*.6,rr[2][1]*1.25,0,-fl,0);else v3M(ft,new T.CylinderGeometry(rr[2][1]*1.0,rr[2][1]*1.18,rr[2][1]*1.5,10),hoof,1,1,1,rr[2][1]*.15,-fl-rr[2][1]*.3,0)});
 if(q.eyeGlow&&q.back){v3M(root,'box',v3Mat(q.back,{basic:true}),L*.62,Wd*.06,Wd*.1,0,secs[7].y+secs[7].ry*1.0,0)}
 g.userData.meta={L,Wd,by,legLen,gait:q.gait||12,hop:!!S.hop,pillar:!!S.pillar,sh:q.sh};return g}
function v3LoftX(secs,seg,cols){return v3Loft(secs.map(s=>Object.assign({},s,{a:0})),seg,cols)}
function v3LoftT(secs,seg,cols){return v3Loft(secs.map(s=>Object.assign({},s,{a:s.tan})),seg,cols)}
function v3Penguin(q){const T=THREE,g=new T.Group(),root=new T.Group();root.name='body';g.add(root);const s=2.2;const pts=[[0,0],[5,.5],[7.6,4],[8.2,9],[7.4,14],[5.6,18],[4.6,21],[4.4,24],[3.4,27],[0,28.4]];const geo=new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r*s,y*s)),26);const p=geo.attributes.position,C=[];const bk=v3c('#16181e'),wt=v3c('#f4f2ec'),yl=v3c('#f2c040');for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i)/s,z=p.getZ(i);const fr=x/Math.max(.01,Math.hypot(x,z));let c=fr>.25&&y<23?wt:bk;if(y>20&&y<23.5&&Math.abs(z/Math.max(.01,Math.hypot(x,z)))>.6)c=yl;C.push(c.r,c.g,c.b)}geo.setAttribute('color',new T.Float32BufferAttribute(C,3));geo.computeVertexNormals();const bm=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.55,envMapIntensity:.6}));bm.castShadow=true;root.add(bm);
 v3M(root,new T.ConeGeometry(1.3*s,4.6*s,10),v3S('#2a2a2a'),1,1,.6,5.6*s,24*s,0,[0,0,-Math.PI/2]);for(const z of[-1,1]){v3M(root,'sphs',v3S('#060606',{rough:.1}),.7*s,.7*s,.7*s,3.5*s,25.5*s,z*2.6*s);const f=new T.Group();f.name=z<0?'flipL':'flipR';f.position.set(0,19*s,z*7.2*s);root.add(f);v3M(f,'sphs',v3S('#16181e',{rough:.5}),1.6*s,7*s,.6*s,0,-6*s,z*.6*s);v3M(root,'box',v3S('#e8902a',{rough:.6}),4.5*s,.9*s,2.6*s,2*s,.4*s,z*3*s)}
 g.userData.meta={L:16*s,Wd:16*s,by:0,legLen:6,gait:14,peng:true};return g}
function v3Fish(q){const T=THREE,g=new T.Group(),root=new T.Group();root.name='body';g.add(root);const s=2;const secs=[[0,.1],[.12,.6],[.35,1],[.65,.8],[.88,.3],[1,.12]].map(([t,r])=>({x:-10*s+t*20*s,y:22,ry:6*s*r,ryb:5*s*r,rz:2.6*s*r}));const fm=new T.Mesh(v3LoftX(secs,16,{top:v3c('#d0501a'),mid:v3c(q.col),belly:v3c(q.col2),tip:v3c(q.col)}),new T.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.1}));root.add(fm);const tl=new T.Group();tl.name='tail';tl.position.set(-10*s,22,0);root.add(tl);v3M(tl,new T.ConeGeometry(5*s,7*s,4),v3S('#ff7a2a',{rough:.4}),1,1,.15,-3*s,0,0,[0,0,-Math.PI/2]);for(const z of[-1,1])v3M(root,'sphs',v3S('#050505',{rough:.05}),.9*s,.9*s,.9*s,6*s,23.5,z*1.8*s);
 v3M(g,'sphs',new T.MeshStandardMaterial({color:0x9fd8ff,transparent:true,opacity:.22,roughness:.05,depthWrite:false}),30,26,30,0,22,0);v3M(g,'cyl',v3S('#2a3440'),20,4,20,0,2,0);g.userData.meta={L:40,Wd:12,by:22,legLen:0,gait:6,fish:true};return g}
function v3Roo(k,q){const T=THREE,g=new T.Group(),root=new T.Group();root.name='body';g.add(root);const sc=1.6,cM=v3c(q.col),cols={top:v3c(q.col2).lerp(cM,.5),mid:cM,belly:v3c(q.belly),tip:v3c('#3a2416')};const furM=v3FurMat(k,q,'#111');
 const bs=[[0,.55],[.2,1],[.5,.92],[.78,.66],[1,.45]].map(([t,r])=>({x:t*30*sc,y:0,ry:11*sc*r,ryb:10*sc*r,rz:9*sc*r}));const trunk=new T.Group();trunk.position.set(0,26*sc,0);trunk.rotation.z=1.3;root.add(trunk);const tm=new T.Mesh(v3LoftX(bs,18,cols),furM);tm.castShadow=true;trunk.add(tm);
 const head=new T.Group();head.name='head';head.position.set(31*sc,0,0);head.rotation.z=-1.35;trunk.add(head);const hs=[[0,.7],[.3,1],[.65,.7],[1,.45]].map(([t,r])=>({x:t*14*sc,y:0,ry:5*sc*r,rz:4.4*sc*r,tip:t>.7?.8:0}));const hm=new T.Mesh(v3LoftX(hs,14,cols),furM);head.add(hm);for(const z of[-1,1]){v3M(head,new T.ConeGeometry(2*sc,8*sc,8),v3S(q.col2),1,1,.45,2*sc,7*sc,z*2.4*sc,[z*.25,0,.2]);v3M(head,'sphs',v3S('#060606',{rough:.1}),.75*sc,.75*sc,.75*sc,6*sc,1.6*sc,z*3.4*sc)}
 const lm=furLegMat(k,q.col,v3c(q.col));const legs=[];for(const z of[-1,1]){const a=new T.Group();a.name='l'+(z<0?2:3)+'a';a.position.set(-2*sc,24*sc,z*7*sc);a.rotation.z=.9;root.add(a);v3M(a,'sphs',lm,7*sc,10*sc,5*sc,0,-7*sc,0);const b=new T.Group();b.name='l'+(z<0?2:3)+'b';b.position.set(0,-15*sc,0);b.rotation.z=-1.6;a.add(b);v3M(b,new T.CylinderGeometry(1.5*sc,2.2*sc,17*sc,8),lm,1,1,1,0,-8.5*sc,0);const c=new T.Group();c.name='l'+(z<0?2:3)+'c';c.position.set(0,-17*sc,0);c.rotation.z=2.27;b.add(c);v3M(c,'box',v3S(q.col2),2.2*sc,14*sc,2.6*sc,0,-6*sc,0);
  const ar=new T.Group();ar.name='l'+(z<0?0:1)+'a';ar.position.set(20*sc,0,z*6*sc);trunk.add(ar);ar.rotation.z=-1.8;v3M(ar,new T.CylinderGeometry(1*sc,1.4*sc,9*sc,8),lm,1,1,1,0,-4.5*sc,0);const ab=new T.Group();ab.name='l'+(z<0?0:1)+'b';ab.position.set(0,-9*sc,0);ab.rotation.z=.8;ar.add(ab);v3M(ab,new T.CylinderGeometry(.8*sc,1*sc,7*sc,8),lm,1,1,1,0,-3.5*sc,0);const ac=new T.Group();ac.name='l'+(z<0?0:1)+'c';ac.position.set(0,-7*sc,0);ab.add(ac)}
 const tl=new T.Group();tl.name='tail';tl.position.set(-6*sc,16*sc,0);tl.rotation.z=-1.15;root.add(tl);v3M(tl,new T.CylinderGeometry(1.5*sc,4.2*sc,30*sc,10),lm,1,1,1,0,-15*sc,0,[0,0,0]);tl.children[0].rotation.z=0;
 g.userData.meta={L:30*sc,Wd:16*sc,by:26*sc,legLen:26*sc,gait:7,hop:true,roo:true};return g}
/* creature animation: gait chosen by speed (walk / trot / gallop / hop), idle grazing */
function v3AnimCreature(o,m,dt,t){if(o.userData.glb){glbAnim(o,m,dt,t);return}const u=o.userData,me=u.meta||{};const L=me.L||40,spd=m.spd;const root=u.body;if(!root)return;
 if(me.fish){root.position.y=Math.sin(t*2+m.gr)*3;root.rotation.y=Math.sin(t*.8+m.gr)*.9;if(u.tail)u.tail.rotation.y=Math.sin(t*9)*.5;return}
 if(me.peng){const w=clamp(spd/30,0,1);m.ph=motion67Wrap(m.ph+m.d/22);root.rotation.x=Math.sin(m.ph*TAU)*.14*w+Math.sin(t*1.6+m.gr)*.03;root.position.y=Math.abs(Math.sin(m.ph*TAU))*2*w;u.flip.forEach((f,i)=>f.rotation.x=(i?-1:1)*(.15+.35*w*Math.abs(Math.sin(m.ph*TAU*2))));return}
 const sn=spd/Math.max(L,1),mov=clamp(spd/(L*.3),0,1);const mode=me.hop?'hop':me.pillar?'walk':sn>3.2?'gallop':sn>1.4?'trot':'walk';
 const ag=!me.hop&&!me.pillar?motion67Animal(m,L,me.legLen||30,dt):null;const stride=(me.legLen||30)*(mode==='gallop'?3.4:mode==='trot'?2.4:mode==='hop'?3:1.7);if(!ag)m.ph=motion67Wrap(m.ph+m.d/stride);const P=m.ph*TAU;
 const off=mode==='walk'?[.25,.75,0,.5]:mode==='trot'?[0,.5,.5,0]:mode==='gallop'?[.58,.68,.08,.0]:[0,0,0,0];const A=(mode==='gallop'?.62:mode==='trot'?.46:mode==='hop'?.7:.34)*mov*(me.pillar?.55:1),K=(mode==='gallop'?1.05:mode==='trot'?.85:mode==='hop'?.9:.55)*mov*(me.pillar?.3:1);
 u.legs3.forEach((l,i)=>{const r=l[0].userData.r0||(l[0].userData.r0=[l[0].rotation.z,l[1].rotation.z,l[2].rotation.z]);const p=P+off[i]*TAU,s=Math.sin(p),c=Math.max(0,Math.cos(p));const hind=i>=2;
  if(me.roo&&!hind){l[0].rotation.z=r[0]+Math.sin(t*1.5)*.05;return}
  const fa=ag?motion67AnimalLeg(ag,i,.34,.46,.62,false):s*A,ka=ag?motion67AnimalLeg(ag,i,.55,.85,1.05,true):c*K;l[0].rotation.z=r[0]+fa;if(hind){l[1].rotation.z=r[1]-ka*.7;l[2].rotation.z=r[2]+ka*.8}else{l[1].rotation.z=r[1]+ka*.25;l[2].rotation.z=r[2]-ka*1.25}});
 let bob=0,pitch=0;if(mode==='hop'){const h=Math.max(0,Math.sin(P));bob=h*L*.22*mov;pitch=Math.cos(P)*.18*mov}else if(mode==='gallop'){bob=Math.abs(Math.sin(P))*L*.05*mov;pitch=Math.sin(P)*.08*mov}else{bob=(Math.abs(Math.cos(P*2))-.5)*L*.012*mov}
 if(ag){bob=(ag.gallop*Math.abs(Math.sin(P))*L*.05+(1-ag.gallop)*(Math.abs(Math.cos(P*2))-.5)*L*.012)*ag.mov;pitch=ag.gallop*Math.sin(P)*.08*ag.mov}root.position.y=bob;root.rotation.z=pitch;
 if(u.neck){let nz=ag?-(ag.walk*Math.sin(P*2)+(1-ag.walk)*Math.sin(P))*.06*ag.mov:-Math.sin(P*(mode==='walk'?2:1))*.06*mov;if(mov<.15&&!me.roo){m.gr+=dt;const gz=Math.max(0,Math.sin(m.gr*.35))*Math.max(0,Math.sin(m.gr*.35));nz-=gz*(me.sh==='feline'||me.sh==='canine'?.5:1.05)}u.neck.rotation.z=angLerp(u.neck.rotation.z,nz,1-Math.exp(-dt*6))}
 if(u.headG&&!me.roo)u.headG.rotation.y=Math.sin(t*.5+m.gr)*.25*(1-mov);
 if(u.tail){u.tail.rotation.y=Math.sin(t*(2.5+4*mov)+m.gr)*(.18+.2*mov);if(u.tail2)u.tail2.rotation.y=Math.sin(t*(2.5+4*mov)+m.gr-.8)*(.25+.2*mov)}
 if(u.trunkS&&u.trunkS.length){u.trunkS.forEach((s2,i)=>{s2.rotation.y=Math.sin(t*1.3+i*.5+m.gr)*.12})}}

/* sniper camera: the scope view from the perch; city missions open over MerfShark's shoulder and push into the scope */
function v3SnipeCam(g,cam){const L=g.L,pe=g.perch||{x:L.w/2+(g.aim.x-L.w/2)*.3,z:L.h+420},py=g.perchY||240;V3.perch=pe;
 const fs=clamp(64/(ZOOM||3),8,28),k=snIntroK(g);
 if(k>=1){cam.position.set(pe.x,py,pe.z);cam.fov=fs;cam.updateProjectionMatrix();cam.lookAt(g.aim.x,16,g.aim.y);return}
 const fx=g.aim.x-pe.x,fz=g.aim.y-pe.z,fl=Math.hypot(fx,fz)||1,dx=fx/fl,dz=fz/fl,rx=-dz,rz=dx,feet=py-80;
 const e=clamp((k-.3)/.7,0,1),ee=e*e*(3-2*e),orb=(1-ee)*.35*Math.sin(k*1.4);
 const sx=pe.x-dx*62+rx*(26+orb*40),sy=feet+96,sz=pe.z-dz*62+rz*(26+orb*40);
 cam.position.set(lerp(sx,pe.x,ee),lerp(sy,py,ee),lerp(sz,pe.z,ee));
 const lx=lerp(pe.x+dx*900,g.aim.x,ee),ly=lerp(feet+20,16,ee),lz=lerp(pe.z+dz*900,g.aim.y,ee);
 cam.fov=lerp(52,fs,ee*ee);cam.updateProjectionMatrix();cam.lookAt(lx,ly,lz)}
function v3ScopeOverlay(g){const ik=snIntroK(g);if(ik<1){cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);const a=clamp((ik-.78)/.22,0,1);if(a<=0){snTags(g,0);return}cx.save();cx.globalAlpha=a;v3ScopeMask(g);cx.restore();return}v3ScopeMask(g);guard('snTherm',()=>snThermal(g));snTags(g,1)}
/* rank tags inside the 3D scope: only for targets the perch can actually see */
function snTags(g,on){if(!on||g.m.setup!=='city'||!V3.cam)return;const cam=V3.cam,R=Math.min(W,H)*.46,cx0=W/2,cy0=H/2,v=snTags.v||(snTags.v=new THREE.Vector3()),v2=snTags.v2||(snTags.v2=new THREE.Vector3());
 cx.save();cx.textAlign='center';cx.lineJoin='round';
 for(const e of g.en){if(e.dead||e.rank===undefined)continue;v.set(e.x,86,e.y).project(cam);if(v.z>1)continue;v2.set(e.x,0,e.y).project(cam);
  const sx=(v.x+1)/2*W,sy=(1-v.y)/2*H,fy=(1-v2.y)/2*H,hh=Math.max(14,fy-sy);if(hyp(sx-cx0,(sy+fy)/2-cy0)>R-24)continue;if(snBlocked(g,e.x,e.y,44))continue;
  const col=e.alert?'#ff3d6e':rankCol(e.rank),bw=hh*.42,s2=bw*.45;cx.strokeStyle=col;cx.lineWidth=1.6;cx.beginPath();
  for(const[ax,ay]of[[-1,0],[1,0]]){const x=sx+ax*bw;cx.moveTo(x,sy+s2);cx.lineTo(x,sy);cx.lineTo(x-ax*s2,sy);cx.moveTo(x,fy-s2);cx.lineTo(x,fy);cx.lineTo(x-ax*s2,fy)}cx.stroke();
  const lab=(e.hvt?'★ ':'')+RANKS[e.rank].n.toUpperCase();cx.font='700 12px "Oxanium",monospace';cx.lineWidth=3;cx.strokeStyle='rgba(2,6,10,.85)';cx.strokeText(lab,sx,sy-8);cx.fillStyle=col;cx.fillText(lab,sx,sy-8);
  cx.font='600 10px "Oxanium",monospace';const sub=e.hvt?'COMMANDER · '+money(RANKS[e.rank].cash):money(RANKS[e.rank].cash);cx.strokeText(sub,sx,sy-21);cx.fillStyle='rgba(230,245,255,.85)';cx.fillText(sub,sx,sy-21);
  if(e.rank>=4&&hyp(sx-cx0,(sy+fy)/2-cy0)<R*.22){cx.fillStyle='rgba(255,216,74,.85)';cx.fillText('ARMOUR · HEADSHOT KILLS',sx,fy+13)}}
 cx.font='700 12px "Oxanium",monospace';cx.fillStyle='#5cf2a0';cx.textAlign='left';cx.fillText('BOUNTY '+money(g.cashE||0)+(g.chain>1?'  ·  CHAIN ×'+(1+.25*Math.min(4,g.chain-1)).toFixed(2):''),cx0-R*.62,cy0+R*.78);
 cx.restore()}
function v3ScopeMask(g){const R=Math.min(W,H)*.46,cx0=W/2,cy0=H/2;cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);cx.fillStyle='rgba(2,6,10,.96)';cx.beginPath();cx.rect(0,0,W,H);cx.arc(cx0,cy0,R,0,TAU,true);cx.fill();
 const vg=cx.createRadialGradient(cx0,cy0,R*.75,cx0,cy0,R);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.75)');cx.fillStyle=vg;cx.beginPath();cx.arc(cx0,cy0,R,0,TAU);cx.fill();
 cx.strokeStyle='rgba(10,14,16,.9)';cx.lineWidth=2;cx.beginPath();cx.moveTo(cx0-R,cy0);cx.lineTo(cx0-14,cy0);cx.moveTo(cx0+14,cy0);cx.lineTo(cx0+R,cy0);cx.moveTo(cx0,cy0-R);cx.lineTo(cx0,cy0-14);cx.moveTo(cx0,cy0+14);cx.lineTo(cx0,cy0+R);cx.stroke();
 cx.lineWidth=4;cx.beginPath();cx.moveTo(cx0-R,cy0);cx.lineTo(cx0-R*.55,cy0);cx.moveTo(cx0+R*.55,cy0);cx.lineTo(cx0+R,cy0);cx.moveTo(cx0,cy0+R*.55);cx.lineTo(cx0,cy0+R);cx.stroke();
 cx.fillStyle='rgba(10,14,16,.9)';for(let i=1;i<6;i++){for(const s of[-1,1]){cx.beginPath();cx.arc(cx0+s*i*R*.08,cy0,2.2,0,TAU);cx.fill();cx.beginPath();cx.arc(cx0,cy0+s*i*R*.08,2.2,0,TAU);cx.fill()}}
 cx.fillStyle='#ff3d6e';cx.beginPath();cx.arc(cx0,cy0,2.4,0,TAU);cx.fill();cx.strokeStyle='rgba(63,240,255,.35)';cx.lineWidth=1.5;cx.beginPath();cx.arc(cx0,cy0,R-3,0,TAU);cx.stroke();
 cx.font='600 12px "Oxanium",monospace';cx.fillStyle='rgba(63,240,255,.8)';cx.textAlign='center';const P0=V3.perch||{x:0,z:0};cx.fillText(Math.round(hyp(g.aim.x-P0.x,g.aim.y-P0.z)/10)+' m',cx0+R*.32,cy0-R*.06)}

function v3Tortoise(){const g=new THREE.Group();v3M(g,'sphs',new THREE.MeshStandardMaterial({roughness:.7,map:v3Pat('shell',(x,n)=>{x.fillStyle='#6a5232';x.fillRect(0,0,n,n);x.strokeStyle='#c8a868';x.lineWidth=3;for(let j=0;j<6;j++)for(let i=0;i<6;i++){const cx0=i*n/6+(j%2)*n/12,cy=j*n/6;x.beginPath();for(let k=0;k<6;k++){const a=k/6*TAU;x.lineTo(cx0+Math.cos(a)*18,cy+Math.sin(a)*18)}x.closePath();x.stroke()}})}),20,12,16,0,8,0);const sk=v3S('#9a8a62');v3M(g,'sphs',sk,6,4.5,5,20,7,0);for(const[x,z]of[[10,10],[10,-10],[-10,10],[-10,-10]])v3M(g,'cyl',sk,3,8,3,x,3,z);g.userData.legs=null;return g}
function v3TexFor(type){const T=THREE;if(type==='sph'||type==='cone')return v3Pat('leaf',(x,n)=>{x.fillStyle='#d8d8d8';x.fillRect(0,0,n,n);const r=mulberry(3);for(let i=0;i<1600;i++){const v=150+Math.floor(r()*105);x.fillStyle=`rgb(${v},${v},${v})`;x.save();x.translate(r()*n,r()*n);x.rotate(r()*TAU);x.beginPath();x.ellipse(0,0,3+r()*4,1.4+r()*1.6,0,0,TAU);x.fill();x.restore()}});
 if(type==='rock')return v3Pat('stone',(x,n)=>{x.fillStyle='#e0e0e0';x.fillRect(0,0,n,n);const r=mulberry(5);for(let i=0;i<60;i++){const g=x.createRadialGradient(r()*n,r()*n,0,r()*n,r()*n,20+r()*50);const v=170+Math.floor(r()*80);g.addColorStop(0,`rgba(${v},${v},${v},.6)`);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,n,n)}for(let i=0;i<3000;i++){const v=140+Math.floor(r()*115);x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(r()*n,r()*n,1.5,1.5)}x.strokeStyle='rgba(90,90,90,.5)';x.lineWidth=1;for(let i=0;i<12;i++){let px=r()*n,py=r()*n;x.beginPath();x.moveTo(px,py);for(let k=0;k<6;k++){px+=(r()-.5)*40;py+=(r()-.5)*40;x.lineTo(px,py)}x.stroke()}});
 if(type==='cyl'||type==='cyl6')return v3Pat('bark',(x,n)=>{x.fillStyle='#d0d0d0';x.fillRect(0,0,n,n);const r=mulberry(8);for(let i=0;i<260;i++){const v=130+Math.floor(r()*110);x.strokeStyle=`rgb(${v},${v},${v})`;x.lineWidth=1+r()*3;const px=r()*n;x.beginPath();x.moveTo(px,r()*n);x.lineTo(px+(r()-.5)*6,r()*n);x.stroke()}});
 return v3Pat('plaster',(x,n)=>{x.fillStyle='#e8e8e8';x.fillRect(0,0,n,n);const r=mulberry(12);for(let i=0;i<4000;i++){const v=185+Math.floor(r()*70);x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(r()*n,r()*n,2,2)}x.strokeStyle='rgba(120,120,120,.35)';for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,i*32+.5);x.lineTo(n,i*32+.5);x.stroke()}})}

/* First-person side sway (camera units): the head shifts toward the planted foot once per stride, at half the
   vertical bob rate, so together they trace a gentle figure-eight instead of a pure up-down pump. Eased so it
   fades in and out with walking speed; faded while scoped; off with screen shake off or reduced motion. */
const FP_SWAY={amp:.85,ease:10};
function fpSideSway(hmo,ads,dt){if(S.set.shake===false||reduceMotion||!hmo){V3.fpSw=0;return 0}
 const mv=clamp(hmo.spd/220,0,1),tgt=Math.sin(hmo.ph*TAU)*mv*FP_SWAY.amp;
 V3.fpSw=lerp(V3.fpSw||0,Number.isFinite(tgt)?tgt:0,dt>0?1-Math.exp(-dt*FP_SWAY.ease):1);
 return V3.fpSw*(1-ads)}
/* First-person camera roll (radians): smoothed lean from the yaw rate plus a small per-step sway. */
function fpRoll(yaw,hmo,ads,dt){if(S.set.shake===false||reduceMotion||!(dt>0)){V3.fpRoll=0;V3.fpYaw=yaw;return 0}
 const yr=V3.fpYaw===undefined?0:angDiff(V3.fpYaw,yaw)/dt;V3.fpYaw=yaw;
 const mv=hmo?clamp(hmo.spd/220,0,1):0,step=hmo?Math.sin(hmo.ph*TAU)*mv*.0055:0;
 const tgt=clamp(-yr*.012,-.032,.032)+step;V3.fpRoll=lerp(V3.fpRoll||0,Number.isFinite(tgt)?tgt:0,1-Math.exp(-dt*9));
 return V3.fpRoll*(1-ads)}
/* Camera shake for explosions and impacts (first and third person). Layered sine waves at unrelated rates give a
   smooth, continuous rumble with the same speed and strength at any frame rate (it was a new random offset every
   frame: a harsh buzz at 60 fps, random jumps at 30 fps). `power` is the game's decaying shake value.
   Returns camera-unit offsets x (sideways), y (up) and r (roll); all zero when still or with reduced motion. */
const CAM_SHAKE={t:0,x:0,y:0,r:0};
function camShake(power,dt){const c=CAM_SHAKE;
 if(!(power>0)||reduceMotion||S.set.shake===false){c.x=c.y=c.r=0;return c}
 c.t+=dt>0?dt:0;if(c.t>1000)c.t=0;
 const a=Math.min(power,20)*.6,t=c.t;
 c.x=a*(Math.sin(t*53)*.6+Math.sin(t*73+1.3)*.4);
 c.y=a*(Math.sin(t*61+.7)*.6+Math.sin(t*83+2.1)*.4);
 c.r=a*(Math.sin(t*47+2.4)*.65+Math.sin(t*71+.2)*.35);
 return c}
/* Directional hit flinch (first person): a damped spring on camera pitch + roll.
   A hit from the front snaps the head back, from behind nudges it forward, from a side rolls away from it.
   Purely visual; off with the screen-shake setting and with reduced motion. */
function fpFlinchState(){return V3.fk||(V3.fk={p:0,vp:0,r:0,vr:0})}
function fpFlinchKick(rel,dmg){if(S.set.shake===false||reduceMotion)return;const f=fpFlinchState(),k=clamp((dmg||10)/20,.5,1.2);
 const c=rel==null||!Number.isFinite(rel)?1:Math.cos(rel),sn=rel==null||!Number.isFinite(rel)?0:Math.sin(rel);
 f.vp=clamp(f.vp+.9*k*c,-2,2);f.vr=clamp(f.vr+1.3*k*sn,-2.5,2.5)}
function fpFlinch(dt){const f=fpFlinchState();if(S.set.shake===false||reduceMotion){f.p=f.vp=f.r=f.vr=0;return f}
 // stiffness 220, damping 20: ~3 deg peak, one soft overshoot, settled in ~0.35 s; fixed 1/60 substeps keep it stable at low fps
 let left=Math.min(Math.max(dt,0),.1);while(left>1e-6){const h=Math.min(left,1/60);left-=h;f.vp+=(-f.p*220-f.vp*20)*h;f.p+=f.vp*h;f.vr+=(-f.r*220-f.vr*20)*h;f.r+=f.vr*h}
 if(!Number.isFinite(f.p+f.vp+f.r+f.vr))f.p=f.vp=f.r=f.vr=0;return f}
/* First-person landing dip: when the hero touches down after a jump or drop the camera sinks a few units
   and springs back (knees absorbing the impact); the held weapon lags slightly lower. Visual only;
   off with the screen-shake setting and with reduced motion. */
function fpLandState(){return V3.fl||(V3.fl={y:0,vy:0})}
function fpLand(dt,P){const f=fpLandState();if(S.set.shake===false||reduceMotion){f.y=f.vy=0;if(P)P.landV=0;return f}
 if(P&&P.landV>0){const k=clamp(P.landV/285,0,2);P.landV=0;if(k>.15)f.vy=Math.max(-140,f.vy-58*k)}
 // stiffness 160, damping 17: ~3 u dip for a normal jump, settles in ~0.4 s; 1/60 substeps for stability at low fps
 let left=Math.min(Math.max(dt,0),.1);while(left>1e-6){const h=Math.min(left,1/60);left-=h;f.vy+=(-f.y*160-f.vy*17)*h;f.y+=f.vy*h}
 if(!Number.isFinite(f.y+f.vy))f.y=f.vy=0;return f}
/* ---------- per-frame sync ---------- */
function v3Frame(g){const T=THREE,r=V3.r;{const nw=performance.now();const raw=V3.lt?clamp((nw-V3.lt)/1000,0,.05):1/60;V3.dts=V3.dts&&Math.abs(raw-V3.dts)<.02?V3.dts+(raw-V3.dts)*.3:raw;V3.dt=V3.dts*kcScale()*dvScale();V3.lt=nw}const DT=V3.dt;try{rimTick()}catch(_){}if(V3.g!==g)v3Build(g);if(V3.needCompile){V3.needCompile=false;try{v3Compile(V3.scene,V3.cam)}catch(e){}}
 const q=v3Quality();if(V3.sun&&V3.sun.shadow.mapSize.x!==q.shadow){const sh=V3.sun.shadow;if(sh.map){sh.map.dispose();sh.map=null}sh.mapSize.set(q.shadow,q.shadow);sh.needsUpdate=true;r.shadowMap.needsUpdate=true}if(V3.w!==W||V3.h!==H||V3.pr!==q.pr||V3.postOn!==q.post){if(r.getPixelRatio()!==q.pr)r.setPixelRatio(q.pr);if(V3.w!==W||V3.h!==H)r.setSize(W,H,false);const same=!!V3.comp&&q.post&&V3.postOn===q.post;V3.w=W;V3.h=H;V3.pr=q.pr;V3.postOn=q.post;if(same)v3ResizePost(q);else{v3DisposePost();v3SetupPost(q)}}
 const P=g.P,t=g.t,cam=V3.cam,fp=viewMode()==='fp',asp=W/H;cam.aspect=asp;const baseF=asp<1?88:72;const ads=V3.ads=lerp(V3.ads||0,(P.weapon==='sniper'&&!g.snipe&&P.hp>0&&mode==='play')?1:0,1-Math.exp(-DT*9));const spk=V3.hero&&V3.hero.userData.mo?clamp((V3.hero.userData.mo.spd-150)/120,0,1)*3.5:0;const cv76=camera76(g,DT,ads,fp,!reduceMotion&&S.set.shake!==false&&cine62Enabled()&&!KC.on&&!DV.on);
 cam.fov=lerp(cam.fov,(baseF+cv76.zoom+(P.dash>0&&ads<.1?8:0)+spk*(1-ads))/(1+3.5*ads),1-Math.exp(-DT*16));cam.updateProjectionMatrix();
 const yaw=g.yaw||0,pitch=g.pitch||0,hmo=motion67Camera(g,V3.hero&&V3.hero.userData.mo),bob=hmo&&S.set.shake!==false&&!reduceMotion?Math.sin(hmo.ph*TAU*2)*clamp(hmo.spd/220,0,1)*1.4*(1-ads):0;const sh=camShake(g.shake,DT);
 if(g.snipe){v3SnipeCam(g,cam)}else{const sw=ads>.01?adsSway(g):{x:0,y:0};V3.swx=sw.x*ads;const ea=ads*ads*(3-2*ads),yw=yaw+sw.x*ads,pt=pitch+sw.y*ads;const pz=(P.z||0)-(P.crouch||0)*18;if(fp||ea>.97){const fk=fpFlinch(DT),fa=1-ads*.7,ld=fpLand(DT,P).y*(1-ads*.6);V3.ck=(V3.ck||0)*Math.exp(-DT*11);const sw2=fpSideSway(hmo,ads,DT);cam.position.set(P.x-Math.sin(yaw)*sw2,46+bob+pz+ld,P.y+Math.cos(yaw)*sw2);cam.rotation.set(pt+V3.ck*(1-ads*.5)+ld*.004+(asp<1?-.13:0)*(1-ads)+sh.y*.004*(1-ads)+fk.p*fa,-yw-Math.PI/2+sh.x*.0025*(1-ads),fpRoll(yaw,hmo,ads,DT)+sh.r*.003*(1-ads)+fk.r*fa)}else{let back=V3.tpBack||104,up=(V3.tpUp||64)+pz*.8+bob*.55,sho=V3.tpSide??42;if(G&&G.L&&G.L.carve){const cc=camClamp(G.L,P,yaw,back,sho,up);back=cc[0];up=cc[1];sho=cc[2]}else if(G&&G.L&&G.L.urb){const cc=urbCam(G.L,P,yaw,back,sho,up);back=cc[0];up=cc[1];sho=cc[2]}const cx0=P.x-Math.cos(yaw)*back-Math.sin(yaw)*sho,cz0=P.y-Math.sin(yaw)*back+Math.cos(yaw)*sho;const hh0=S.set.shake!==false&&!reduceMotion?1:0,hdx=hh0*(Math.sin(t*.71)*1.3+Math.sin(t*1.93+1.7)*.55),hdy=hh0*(Math.sin(t*.53+.4)*.9+Math.sin(t*2.31)*.35);const tx=P.x+Math.cos(yaw)*140-Math.sin(yaw)*(sho*.9+hdx),ty=40+hdy+pitch*-120+pz*.8,tz=P.y+Math.sin(yaw)*140+Math.cos(yaw)*(sho*.9+hdx);const ex=P.x,ey=46+pz,ez=P.y,fx2=ex+Math.cos(yw)*Math.cos(pt)*200,fy2=ey+Math.sin(pt)*200,fz2=ez+Math.sin(yw)*Math.cos(pt)*200;const shx=sh.x*.8;cam.position.set(lerp(cx0-Math.sin(yaw)*shx,ex,ea),lerp(up+sh.y-cv76.drop*2.4,ey,ea),lerp(cz0+Math.cos(yaw)*shx,ez,ea));cam.lookAt(lerp(tx,fx2,ea),lerp(ty,fy2,ea),lerp(tz,fz2,ea));cam.rotateZ((sh.r*.0025+cv76.roll)*(1-ea))}}
 if(window.__QA&&window.__camOv){const c=window.__camOv(P);cam.position.set(c[0],c[1],c[2]);cam.lookAt(c[3],c[4],c[5])}
 if(lab78)labCamera78(cam);
 // hero / viewmodel
 if((V3.soldDirty||0)!==(V3.soldSeen||0)){V3.soldSeen=V3.soldDirty;for(const[k,o]of V3.dyn)if(o.userData.hum&&k&&k.type==='trooper'&&!o.userData.hum.userData.sold){V3.scene.remove(o);V3.dyn.delete(k)}}if(V3.glbDirty!==V3.glbSeen){V3.glbSeen=V3.glbDirty;for(const[k,o]of V3.dyn)if(o.userData.an||(o.userData.quad&&!o.userData.glb)){V3.scene.remove(o);V3.dyn.delete(k)}}lifeFrame(g,DT,t);try{bossFx(g,DT,t,cam)}catch(e){console.warn('bossFx',e)}pvmFrame(g,DT,ads);const wh68=handling68View(g),H3=V3.hero;H3.visible=P.hp>0&&(g.snipe?snIntroK(g)<.6:(!fp&&ads<.5));H3.position.set(P.x,P.z||0,P.y);if(V3.clight){const cl=V3.clight;if(H3.visible){cl.intensity=1.1;cl.position.set(cam.position.x*.55+P.x*.45,75,cam.position.z*.55+P.y*.45)}else cl.intensity=0}{const c=P.climb,r=c&&c.rope&&c.t/c.T<.62?c.rope:null;if(r||V3.rope){if(!V3.rope){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));V3.rope=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x3a2c1c}));V3.rope.frustumCulled=false;V3.scene.add(V3.rope)}V3.rope.visible=!!r;if(r){const q=V3.rope.geometry.attributes.position;q.setXYZ(0,P.x,(P.z||0)+46,P.y);q.setXYZ(1,r.x,r.z+6,r.y);q.needsUpdate=true}}}{const mo=motion67Bind(g,v3Track(H3,P.x,P.y,DT));v3Face(H3,mo,g.fv&&!g.fv.done&&P.fvFace!=null?P.fvFace:P.ang,DT,18);const hf=P.hurtFlash>0&&!H3.userData.hf0;H3.userData.hf0=P.hurtFlash>0;const cv=P.crouch||0,air=motion67Pose(g),land=P.motion67?.land||0,bd=Math.max(cv,air*.55,land*.18,P.climb?.5:0);const fvOn=!!(g.fv&&!g.fv.done);v3AnimHuman2(H3,mo,DT,t,mo.yaw,fvOn?0:(wh68?.kick??V3.recoil??0),1,{script105:fvOn,from105:g.lastHitRel,peek94:!!(g.L.urb&&P.crouchOn&&P.peekT>0&&!fvOn&&!air&&!P.climb),handling42:fvOn?null:wh68,aim:fvOn?0:1,reload:P.reloadT>0,reloadPose:wh68?.reloadPose,progress41:wh68?.progress,equipPose:wh68?.equipPose,hit:hf,lookP:fvOn?0:-(g.pitch||0),bend:cv,air:fvOn?0:air,land:fvOn?0:land,dash:fvOn?0:(P.dash>0?1:0),climb:fvOn?0:(P.climb?1:0),climbPh:P.motion67?.climbPh||0,vz:P.vz||0});heroCrouchFit(H3,air||P.climb?0:cv,bd);if(g.fv)try{fvHero(g,H3,DT,t)}catch(e){reportErr('fvHero',e)}else if(H3.rotation.z)H3.rotation.z=0}try{kokoFrame(g,DT,t)}catch(e){reportErr('koko',e)}try{carveLight(g,DT)}catch(e){reportErr('carveLight',e)}
 const vm=V3.vm;vm.visible=fp&&P.hp>0&&!g.snipe&&!fpwReady(P)&&ads<.3;const vd=vm.userData;vd.bl.visible=P.weapon!=='sniper';vd.rf.visible=P.weapon==='sniper';if(!wh68)V3.recoil=Math.max(0,(V3.recoil||0)-DT*6);else V3.recoil=wh68.kick;const pt=asp<1;vm.scale.setScalar(pt?.36:.5);vm.position.set((pt?2.3:4.6)+Math.sin(motion67DrawPhase(g,t))*motion67ViewBob(g)*.25,(pt?-5.6:-4.8)+Math.abs(Math.cos(motion67DrawPhase(g,t)))*motion67ViewBob(g)*.22-V3.recoil*.3-(wh68?.reloadPose||0)*1.6-(wh68?.equipPose||0)*1.2,-12+V3.recoil*1.4);vm.rotation.x=V3.recoil*.12+(wh68?.reloadPose||0)*.23;vm.rotation.z=weaponRoll93(wh68,t,!reduceMotion&&S.set.shake!==false&&ads<.05);
 vd.fl.visible=wh68?wh68.flash:V3.recoil>.65;vd.fl.position.z=P.weapon==='sniper'?-22:-12;
 // sun follows
 solar142(g,V3,ACTS[g.m.act]);
 {let fx=g.snipe?g.aim.x:P.x+Math.cos(yaw)*360,fz=g.snipe?g.aim.y:P.y+Math.sin(yaw)*360,fy=0;const sd=V3.sunDir;{const ss=V3.sun.shadow,cm=ss.camera,ts=(cm.right-cm.left)/Math.max(1,ss.mapSize.x),dl=Math.hypot(sd.x,sd.y,sd.z)||1,dx=sd.x/dl,dy=sd.y/dl,dz=sd.z/dl;let rx=dz,rz=-dx;const rl=Math.hypot(rx,rz);if(rl>1e-4&&ts>0){rx/=rl;rz/=rl;const ux=dy*rz,uy=dz*rx-dx*rz,uz=-dy*rx,a=fx*rx+fz*rz,b=fx*ux+fz*uz,w=fx*dx+fz*dz,a2=Math.round(a/ts)*ts,b2=Math.round(b/ts)*ts;fx=rx*a2+ux*b2+dx*w;fy=uy*b2+dy*w;fz=rz*a2+uz*b2+dz*w}}V3.sun.position.set(fx+sd.x*2400,fy+sd.y*2400,fz+sd.z*2400);V3.sun.target.position.set(fx,fy,fz)}V3.sky.position.copy(cam.position);if(V3.clouds){V3.clouds.material.map.offset.x=t*.0016;V3.clouds.material.map.offset.y=t*.0007}for(const w of V3.waters){w.offset.x=t*.012;w.offset.y=t*.006}if(V3.grass){const U=V3.grass.userData.U;U.step145.value.set(P.x,P.y,g.snipe||reduceMotion||P.motion67?.air||P.z>15?0:VIS64.strength.value);contacts116(U,g,reduceMotion||g.snipe||S.set.batt||!VIS64.strength.value||PERF70.pressure);if(g.snipe)U.uCam.value.set(g.aim.x,0,g.aim.y);else U.uCam.value.copy(cam.position);U.uT.value=reduceMotion?0:t;v3GrassCull(V3.grass,cam)}

 guard('world52',()=>worldTick52(g,V3,ACTS[g.m.act]));guard('world521',()=>worldDetailTick521(g,V3,gfxLevel()));
 // dynamic entities
 const seen=V3.seen70||(V3.seen70=new Set()),sc=V3.scene;seen.clear();phys65Frame3D(g,sc);draw90(g,sc);if(g.m.city98)streetView103(g,sc);const get=(key,mk)=>{let o=V3.dyn.get(key);if(!o){o=mk();V3.dyn.set(key,o);sc.add(o)}seen.add(key);return o};story66Frame3D(g,get,t);
 for(const drop of g.gear152||[]){
  if(drop.era!==g.tf?.era||Math.hypot(drop.x-P.x,drop.y-P.y)>980)continue;
  const item=get(drop,()=>fieldMesh152(drop.k));
  item.userData.strip153.scale.x=g.near152===drop?48:32;item.userData.strip153.scale.y=g.near152===drop?3.8:1.4;
  item.position.set(drop.x,drop.z+25+(reduceMotion?0:1.7*Math.sin(t*3)),drop.y);item.rotation.y=reduceMotion?0:t*.85
 }
 for(const e of g.en){if(e.dead)continue;const o=get(e,()=>v3Enemy(e));if(e.type==="trooper")carry152(g,e,o);const u=o.userData;if(u.fly){const mo=v3Track(o,e.x,e.y,DT);o.position.set(e.x,(u.h||0)+Math.sin(t*1.6+e.seed*7)*u.bob,e.y);v3Face(o,mo,e.ang||0,DT,7);u.bank=lerp(u.bank||0,clamp(-(e.turn||0)*.22,-.45,.45),1-Math.exp(-DT*5));u.pitch=lerp(u.pitch||0,clamp((e.sp||0)/ET.drone.spd,-.4,1)*-.18,1-Math.exp(-DT*4));o.rotation.x=u.bank;o.rotation.z=u.pitch}else{o.position.set(e.x,(u.h||0)+(u.bob?Math.sin(t*3+e.x)*u.bob:0),e.y);o.rotation.y=-(e.ang||0);if(e.snp)guard('snp3',()=>snpFrame(o,e,t))}
  if(u.crab)u.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*8+i)*.25);else if(u.hum){if(u.koko&&!u.hum.userData.sold)attachFox65(u.hum,e);if(u.vil&&!u.hum.userData.sold&&(u.vil.scan||SOLD.src&&!SOLD.fail)&&!u.vil.fail){try{vilAttach(u.hum,e)}catch(err){u.vil.fail=true}}if(u.koko&&KOKO.src&&!KOKO.fail&&!u.hum.userData.sold){try{if(soldAttach(u.hum,null,{src:KOKO.src,skin:root=>heroSkin(root,'fur','m_koko'),fail:()=>{KOKO.fail=true},hScale:1.0}))u.hum.userData.sold.e=e}catch(err){KOKO.fail=true}}const mo=v3Track(o,e.x,e.y,DT);const pat=!u.koko&&!u.vil&&(e.ai==='patrol'||!e.ai);v3Face(o,mo,pat&&mo.spd>10?Math.atan2(mo.vz,mo.vx):(e.ang||0),DT,pat?5:10);u.rk=Math.max(0,(u.rk||0)-DT*5);if(e.fk){u.rk=1;e.fk=0}const hf=e.flash>0&&!u.lf;u.lf=e.flash>0;let la=Math.atan2(P.y-e.y,P.x-e.x)-(mo.yaw||0);la=((la+Math.PI)%TAU+TAU)%TAU-Math.PI;v3AnimHuman2(u.hum,mo,DT,t,mo.yaw,u.rk,u.s,{trooper98:e.type==='trooper',from105:hf?bearing112(g,e,mo.yaw):0,cover105:e.ai==='cover'?(e.sd<0?-1:1):0,bend:Math.max(braceBlast108(g,e)*.69,e.ai==='cover'&&e.cov?clamp((76-Math.hypot(e.x-e.cov.x,e.y-e.cov.y))/62,0,1)*.78:0),reloadPose:e.type==='trooper'&&e.mag===0&&e.rlT>0?Math.sin(Math.PI*clamp(e.rlT/(e.reloadSpan98||2),0,1)):undefined,aim:pat?0:1,low:pat||!!(u.vil&&e.st==='dazed'),reload:e.mag===0&&e.rlT>0,hit:hf,look:pat?0:clamp(la/1.2,-1,1)});lean240(g,e,mo.yaw||0,u.hum)}else if(u.tankG){const mo=v3Track(o,e.x,e.y,DT);v3Face(o,mo,mo.spd>25?Math.atan2(mo.vz,mo.vx):(mo.yaw??e.ang??0),DT,2.4);v3AnimTank(u.tankG,e,mo,DT,t)}else if(u.bot){const mo=v3Track(o,e.x,e.y,DT);v3Face(o,mo,e.ang||0,DT,10);const b=u.bot,sp=(mo.spd||0)*DT*.09;for(const w of b.wl)w.rotation.y-=sp;const hot=e.st==='wind'||e.st==='dash';if(b.eh.visible!==hot){b.eh.visible=hot;b.ey.visible=!hot}}else if(u.cre){const mo=v3Track(o,e.x,e.y,DT);v3Face(o,mo,e.ang||0,DT,10);v3AnimCreature(u.cre,mo,DT,t)}if(u.rot)u.rot.forEach(m=>m.rotation.y=t*40);if(u.rotor)u.rotor.rotation.y=t*22;if(u.rings)u.rings.forEach((m,i)=>{m.rotation.y=t*(1+i*.4);m.rotation.z=t*.6*i});if(u.blink)u.blink.visible=Math.sin(t*8)>0;
  if(e===g.boss)boss260(g,e,o,t);
  const fl=e.flash>0;if(fl!==!!u.fl){u.fl=fl;const wm=v3Mat('#ffffff',{basic:true});o.traverse(m=>{if(!m.isMesh)return;if(fl){if(m.material!==wm){if(m.material&&m.material.transparent)return;m.userData.m0=m.material;m.material=wm}}else if(m.material===wm&&m.userData.m0)m.material=m.userData.m0})}
  if(e.type==='vex'){throttle110(u,e,t,S.set.batt||S.set.visual64===false);const a=e.cloak?.18:1;if(u.alpha!==a){u.alpha=a;o.traverse(m=>{if(m.isMesh&&!fl){const base=m.userData.m0||(m.userData.m0=m.material);if(!base)return;if(a<1){const mc=m.userData.mc||(m.userData.mc=base.clone());mc.transparent=true;mc.opacity=a;m.material=mc}else m.material=base}})}}}
 for(const p of lw60Points(g)){if(p.done||p.blocked||Math.hypot(p.x-P.x,p.y-P.y)>900)continue;const o=get(p,()=>gem181('#83f4ce',13));o.position.set(p.x,45,p.y);o.rotation.y=t*.5;}
 if(g.fv)guard('fv3',()=>v3FvFrame(g,get,DT,t));if(g.tf)guard('tf3',()=>v3TfFrame(g,get,DT,t));if(g.snipe&&g.perchY)guard('sn3',()=>v3SnipeFrame(g,get));
 {const C=g.L.carve,Z=C&&C.def.puzzle;if(Z){const K=g.pzk||(g.pzk={pl:[],door:{},relic:{}});Z.plates.forEach((p,i)=>{const key=K.pl[i]||(K.pl[i]={});const o=get(key,()=>v3Plate({label:Z.labels[i],sym:'ABCD'[i]}));o.position.set(p[0],0,p[1]);const lit=!!(g.puz&&(g.puz.lit.includes(i)||g.puz.done));if(o.userData.lit!==lit){o.userData.lit=lit;o.userData.top.material.emissive.set(lit?'#c89a2a':'#000000');o.userData.top.position.y=lit?5:8}});
  const dob=get(K.door,()=>{const o=new T.Group();const m=new T.Mesh(v3Geo('box'),v3S('#7a6a52',{rough:.9}));m.scale.set(Z.door[2],Z.door[3],18);m.position.y=Z.door[3]/2;m.castShadow=true;o.add(m);if(Z.door[4])o.rotation.y=Math.PI/2;return o});const op=!!C.open[Z.vault];if(op&&!K.ot)K.ot=g.t;dob.position.set(Z.door[0],op?-(Z.door[3]+6)*Math.min(1,(g.t-K.ot)/1.6):0,Z.door[1]);
  if(Z.relic&&!g.relicGot){const ro=get(K.relic,()=>{const o=new T.Group();const al=new T.Mesh(v3Geo('box'),v3S('#6e6452',{rough:.9}));al.scale.set(70,40,40);al.position.y=20;o.add(al);const md=relicModel(Z.relic.k);md.position.y=64;o.add(md);o.userData.md=md;const gl=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:0xffd27a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));gl.scale.set(150,150,1);gl.position.y=64;o.add(gl);return o});ro.position.set(Z.relic.x,0,Z.relic.y);ro.userData.md.rotation.y=t*.8}}}
 for(const p of g.pods){if(p.got)continue;const o=get(p,()=>v3HistoryPiece(p.secret));o.position.set(p.x,reduceMotion?0:Math.sin(t*2+p.ph)*1.4,p.y);o.userData.spin.rotation.y=Math.atan2(cam.position.x-p.x,cam.position.z-p.y)+(reduceMotion?0:.17*Math.sin(t+p.ph));hpFx(o,reduceMotion?0:t)}
 for(const c of g.cages){const o=get(c,()=>v3Cage());o.position.set(c.x,0,c.y);o.rotation.y=Math.PI/2-(c.dir??Math.PI/2);const dr=o.userData.door;dr.rotation.y+=((c.open?-1.95:0)-dr.rotation.y)*(1-Math.exp(-DT*4));
  const ak=c.ak||(c.ak={});const an=get(ak,()=>{const cr=new T.Group();const a0=c.sp==='turtle'?v3Tortoise():v3Creature(c.sp||'fawn');cr.add(a0);cr.userData.a=a0;cr.scale.setScalar(.78);return cr});
  const ax=c.rescued&&c.ax!==undefined?c.ax:c.x,ay=c.rescued&&c.ay!==undefined?c.ay:c.y;an.position.set(ax,0,ay);const a0=an.userData.a;const mo=v3Track(an,ax,ay,DT);
  if(c.rescued)v3Face(an,mo,mo.spd>10?Math.atan2(mo.vz,mo.vx):(mo.yaw||0),DT,8);else an.rotation.y=Math.sin(t*.6+c.ph)*.6;
  if(a0&&(a0.userData.body||a0.userData.glb))v3AnimCreature(a0,mo,DT,t);if(c.rescued&&c.rt>3.6)an.scale.setScalar(.78*Math.max(.01,1-(c.rt-3.6)/.9))}
 if(g.omr)guard('omr3d',()=>omr3D(g,get,t,DT));/* v74 */if(g.lab)guard('lab3d',()=>lab3D(g,get,t,DT));/* 151.1 */
 if(g.ext){const o=get(g.ext,()=>{const o=new T.Group();const tr=new T.Mesh(new T.TorusGeometry(g.ext.r||70,3,8,48),v3Mat('#3ff0ff',{basic:true}));tr.rotation.x=Math.PI/2;tr.position.y=3;o.add(tr);v3P(o,'cyl','#3ff0ff',g.ext.r||70,90,g.ext.r||70,0,45,0,{basic:true,op:.08,add:true,ds:true});return o});o.position.set(g.ext.x,0,g.ext.y)}
 for(const p of g.pk){const o=get(p,()=>{const o=new T.Group();if(pkModel(o,p))return o;if(p.type==='scrap')v3P(o,'sph','#ffd84a',5,5,5,0,0,0,{shiny:80,em:'#5a4000'});else if(p.type==='ammo')v3P(o,'box','#6f7a3c',14,8,9,0,0,0,{em:'#2a3010'});else if(p.type==='pw')v3P(o,'box','#9a7dff',9,9,9,0,0,0,{basic:true});else{v3P(o,'box','#5cf2a0',12,4,4,0,0,0,{basic:true});v3P(o,'box','#5cf2a0',4,12,4,0,0,0,{basic:true})}return o});pkFrame(o,p,t)}
 for(const c of g.caches||[]){const o=get(c,()=>v3SupplyCache());o.position.set(c.x,0,c.y);o.userData.lid.visible=!(c.cd>0)}
 if(ally('echo')&&g.echo){const o=get(g.echo,()=>{const e={type:'drone',r:12};const m=v3Enemy(e);m.traverse(q=>{if(q.isMesh&&q.material.color&&q.material.color.getHex()===0xff3d6e)q.material=v3Mat('#7fc8ff',{basic:true})});return m});o.position.set(g.echo.x,70+Math.sin(t*3)*5,g.echo.y);o.rotation.y=-g.echo.ang}
 if(g.prey)for(const p of g.prey){if(p.dead&&p.deadT>2.2)continue;const o=get(p,()=>v3Creature(p.k));o.position.set(p.x,0,p.y);{const mo=v3Track(o,p.x,p.y,DT);if(p.dead)o.rotation.set(Math.min(p.deadT*2.2,1)*Math.PI/2,-(mo.yaw??p.ang??0),0,'YXZ');else{v3Face(o,mo,mo.spd>12?Math.atan2(mo.vz,mo.vx):(p.ang||mo.yaw||0),DT,8);v3AnimCreature(o,mo,DT,t)}}const fl=p.flash>0;if(fl!==!!o.userData.fl){o.userData.fl=fl;o.traverse(m=>{if(m.isMesh){if(!m.userData.m0)m.userData.m0=m.material;m.material=fl?v3Mat('#ffffff',{basic:true}):m.userData.m0}})}}
 if(g.civs)for(const c of g.civs){if(c.dead)continue;const o=get(c,()=>c.sp==='turtle'?v3Tortoise():v3Creature(c.sp||'fawn'));o.position.set(c.x,0,c.y);{const mo=v3Track(o,c.x,c.y,DT);v3Face(o,mo,mo.spd>10?Math.atan2(mo.vz,mo.vx):(c.ang||mo.yaw||0),DT,8);v3AnimCreature(o,mo,DT,t)}}
 for(const[k,o]of V3.dyn)if(!seen.has(k)){V3.dyn.delete(k);if(o.userData.archive70)archive70Release(o);if(typeof freeProps400==="function")freeProps400(o);if(k&&k.dead&&o.userData.hum&&!reduceMotion){V3.corpses.push({o,t:0,k})}else if(k&&k.dead&&k.type==='drone'&&o.userData.fly&&!reduceMotion){V3.corpses.push({o,t:0,wreck:1})}else sc.remove(o)}
 V3.corpses=V3.corpses.filter(c=>{const keep=c.wreck?v3Wreck(c,DT):v3Corpse(c,DT);if(!keep){sc.remove(c.o);corpseFree(c.o)}return keep});
 if(V3.herd&&g.L.herd){const L=g.L;L.herd.forEach((h,i)=>{const o=V3.herd[i];if(!o)return;const {x,y}=lw60HerdPos(L,h,t);o.position.set(x,0,y);const mo=v3Track(o,x,y,DT);v3Face(o,mo,mo.spd>5?Math.atan2(mo.vz,mo.vx):0,DT,6);v3AnimCreature(o,mo,DT,t)})}
 // points: bullets, sparks, explosions, smoke
 const {lb,ls,ll,ld,col}=buffers77(sc);
 try{prjFrame(g,sc,lb,col)}catch(e){lb.length=0;for(const b of g.bl){const c=col(b.f?(b.rifle?'#3ff0ff':(b.col||'#ffb25c')):(b.col||'#ff3d6e'));lb.push(rec182(b.x,b.f?40:34,b.y,c))}}
 for(const p of g.parts){const a=clamp(p.life/(p.max||1),0,1);if(p.k==='bub'||p.k==='smoke'||p.k==='ink'){const c=col(p.k==='ink'?'#2a2a30':ACTS[g.m.act].dust||'#c9b48a');ld.push(rec182(p.x,8+(1-a)*20,p.y,c,a));continue}if(p.k==='txt'||p.k==='flash')continue;const c=col(p.col||'#ffb25c');if((p.k==='spark'||p.k==='debris')&&GF.sc&&(p.size||0)<=15){gfPart(p,a,c);continue}if((p.size||0)>15)ll.push(rec182(p.x,30,p.y,c,a));else ls.push(rec182(p.x,26+(1-a)*14,p.y,c,a))}
 fill77(V3.pB,lb);fill77(V3.pS,ls);fill77(V3.pL,ll);fill77(V3.pD,ld);

 if(V3.heroDirty&&V3.hero&&!V3.hero.userData.sold&&!HERO.fail){V3.heroDirty=0;heroAttach()}try{soldFrame()}catch(e){}try{footShade48(g,V3)}catch(e){reportErr("feet48",e)}try{gfFrame(g,DT)}catch(e){reportErr('gunfire',e)}if(G&&G.fv)try{fvSnap(G)}catch(_){}if(V3.sharp){const pr=r.getPixelRatio(),su=V3.sharp.uniforms;su.px.value.set(1/(W*pr),1/(H*pr));if(su.tm){su.tm.value=reduceMotion?0:t%97;su.grn.value=S.set.grain===false?0:.026}}try{tfxUpdate(G,t)}catch(_){}if(typeof pbr69Frame==="function")pbr69Frame();if(typeof furn700==="function"&&G)try{furn700(G)}catch(e){reportErr("furn700",e)}if(typeof cl68Frame==="function")try{cl68Frame(G,t)}catch(e){reportErr("clutter68",e)}
 if(V3.shEvery){V3.shN=(V3.shN||0)+1;if(V3.shN%V3.shEvery===0||V3.warmN>0)r.shadowMap.needsUpdate=true}if(V3.lost)return;if(DV.on)guard('dive',()=>dvFrame(V3.dts));if(typeof cam170==='function'){if(g.car170)guard('cam170',()=>cam170(g,V3.dts));guard('shade167',()=>shade167(g))}if(typeof eye180==='function')guard('eye180',()=>eye180(g,V3.dts));if(typeof droneCam192==='function'&&DRONE192.on)guard('drone192',()=>droneCam192(g));if(typeof photoCam183==='function'&&PH183.on)guard('photo183',()=>photoCam183(g));if(KC.on){KC.camN=cam.position.clone();KC.qN=cam.quaternion.clone();if(kcFrame(V3.dts)){if(PVM&&PVM.g)PVM.g.visible=false;if(V3.vm)V3.vm.visible=false}}stabilize79(g,V3.dts);visual64Frame(g,V3.dts);lighting72(g,V3.dts);bounce142(V3);atmosphere170(g,V3,ACTS[g.m.act],V3.dts,S.set.air170===false?0:VIS64.strength.value,V3.show77?.inside||V3.inDark>.5,reduceMotion);
 const in220=lw60Inside(g)||V3.inDark>.5;
 weatherFrame220(g,V3,ACTS[g.m.act],S.set.air170===false?0:VIS64.strength.value,in220,reduceMotion,S.set.lightning220!==false,MOB||I.touch||gfxLevel()<2||PERF70.pressure);
 if(V3.wx&&V3.wx.visible&&!in220){weather75(V3.wx,DT,t,SHOW77.wind.value);V3.wx.position.set(cam.position.x,0,cam.position.z)}
 frame250(g,sc,MOB||I.touch||gfxLevel()<2||PERF70.pressure);
 if(V3.ao)V3.ao.comp.enabled=S.set.ao!==false;
 /* 151.0.1: one mirror per frame. Districts and real cities already draw the 68.0 mirror (MIR7) on computers */
 if(sc.userData?.mirror88)capture88(T,r,sc,cam,performance.now(),
  !(typeof MIR7!=='undefined'&&MIR7.on.value>.01)&&!in220&&!S.set.batt&&!PERF70.pressure&&!V3.lost&&!(V3.warmN>0)&&VIS64.strength.value>.65&&
  Math.max(VIS64.wet.value,VIS64.moist156.value)>.24,MOB||I.touch);
 const wl=V3.warmN>0?v3WarmBegin(sc):null;try{if(typeof speed182==='function')guard('speed182',()=>speed182(g,sc,cam));if(V3.comp){V3.rp.scene=sc;V3.rp.camera=cam;if(V3.ao){V3.ao.live=false;V3.ao.comp.enabled=S.set.ao!==false;guard('ao',()=>v3AOPre(sc,cam))}if(typeof fx70Frame==='function')guard('fx70',()=>fx70Frame(g,sc,cam,t));if(typeof libs72Frame==='function')guard('libs72',()=>libs72Frame(g,sc,t));if(typeof horizon73Frame==='function')guard('horizon73',()=>horizon73Frame(g,sc,cam,t));if(typeof fx700Frame==='function')guard('fx700',()=>fx700Frame(g,sc,cam,q));if(typeof fx154Frame==='function')guard('fx154',()=>fx154Frame(g,sc,cam));if(typeof lean158Frame==='function')guard('lean158',()=>lean158Frame(g,sc,cam));if(typeof fx155Frame==='function')guard('fx155',()=>fx155Frame(g,sc,cam));if(typeof path152Frame==='function')guard('path152',()=>path152Frame(g,sc,dt152(t)));if(typeof cars152Frame==='function')guard('cars152',()=>cars152Frame(g,sc));if(V3.msRT&&V3.comp.readBuffer!==V3.msRT)V3.comp.swapBuffers();if(typeof show182==='function')show182();V3.comp.render()}else{if(typeof show182==='function')show182();r.render(sc,cam)}}finally{if(typeof free182==='function')free182();if(wl){v3WarmEnd(wl);V3.warmN--}}}
/* v48 aim: the shot goes where the crosshair (screen centre) points. The camera ray is cast through the scene,
   the first enemy or wall it meets is the aim point, and the round is fired from the shark toward it (no shoulder
   parallax in third person). Aim assist only locks targets you have a clear line of fire to, and leads them. */
function v3Aim(g){const P=g.P,ads=V3.ads||0,w=curW(P),spd=(w.spd||760)*(w.gren?1:V3SPD),cam=V3.cam;
 let ox=P.x,oy=P.y,oh=46,dx=Math.cos(g.yaw||0),dy=Math.sin(g.yaw||0),dv=0,l3=1;
 if(cam&&cam.getWorldDirection){const v=cam.getWorldDirection(V3._aD||(V3._aD=new THREE.Vector3())),cp=cam.getWorldPosition(V3._aP||(V3._aP=new THREE.Vector3()));const l=Math.hypot(v.x,v.z);if(l>.05&&Number.isFinite(cp.x)){dx=v.x/l;dy=v.z/l;dv=v.y/l;ox=cp.x;oy=cp.z;oh=cp.y}}
 const rng=P.weapon==='sniper'?1100:640,tP=(P.x-ox)*dx+(P.y-oy)*dy;
 // aim assist: closest target to the crosshair inside a small cone, with an open line of fire
 const cand=[];for(const e of g.en)if(combatAimTarget59(e))cand.push(e);for(const c of g.cages)if(!c.open)cand.push(c);
 const base=ads>.5?.012:(I.touch?.13:.07),hits=[];const ra=Math.atan2(dy,dx);
 for(const e of cand){const ex=e.x-ox,ey=e.y-oy,d=hyp(ex,ey),dp=hyp(e.x-P.x,e.y-P.y);if(dp>rng||ex*dx+ey*dy<tP)continue;const df=Math.abs(angDiff(ra,Math.atan2(ey,ex)));const lim=base+(ads>.5?Math.min(.02,6/Math.max(d,1)):Math.min(.18,(e.r||20)/Math.max(d,1)));if(df>=lim)continue;
  /* vertical check too: the crosshair must actually be on (or just off) the body, not above its head or at its feet */const R=e.type?eVert(e):null;if(R){const tt=ex*dx+ey*dy,rh=oh+dv*tt,tol=Math.max(6,d*base*.6);if(rh>R[1]+tol||rh<R[0]-tol)continue}hits.push([df,e])}
 hits.sort((p,q)=>p[0]-q[0]);let best=null;for(let i=0;i<hits.length&&i<4;i++){const e=hits[i][1];if(lofClear(g,P,e.x,e.y,e.r||30)){best=e;break}}
 g.v3lockT=best;
 if(best){const q=leadPt(P,best,spd),o=V3.dyn&&V3.dyn.get(best),u=o&&o.userData;const ex=best.x-ox,ey=best.y-oy,tt=ex*dx+ey*dy,pd=Math.abs(ex*dy-ey*dx),R=eVert(best);
  let hy=u&&u.fly?(u.h||44):30;if(R){const lo=R[0]+10,hi=R[1]-4;hy=clamp(oh+dv*tt,lo,Math.max(lo,hi))}
  /* the crosshair is on the body: shoot exactly where it points (plus the target's travel), not at the centre */if(pd<(best.r||20)*.85){q.x+=ox+dx*tt-best.x;q.y+=oy+dy*tt-best.y}
  return{a:Math.atan2(q.y-P.y,q.x-P.x),locked:true,t:best,hy,hd:hyp(q.x-P.x,q.y-P.y)}}
 // no lock: march the camera ray to the first thing it meets (enemy body, wall, rock, the ground)
 let tg=1e9;if(dv<-.001)tg=Math.max(0,(oh-2)/(-dv));const tEnd=Math.min(tP+rng,tg);let th=tEnd,gnd=tg<=tP+rng;
 for(const e of cand){const t=segT(ox,oy,dx*(tEnd),dy*(tEnd),e.x,e.y,e.r||20);if(t>=0){const tt=t*tEnd;const R=e.type?eVert(e):null,hh=oh+dv*(tt+(e.r||20));if(R&&(hh>R[1]&&oh+dv*tt>R[1]||hh<R[0]&&oh+dv*tt<R[0]))continue;if(tt>tP+8&&tt<th){th=tt;gnd=false}}}
 for(let t=Math.max(tP+10,0);t<th;t+=12){const h=oh+dv*t;if(shotBlock(g,ox+dx*t,oy+dy*t,2,h)){th=t;gnd=false;break}}
 const qx=ox+dx*th,qy=oy+dy*th,dq=hyp(qx-P.x,qy-P.y);const a=dq>30?Math.atan2(qy-P.y,qx-P.x):ra;
 return{a,locked:true,t:null,hy:clamp(oh+dv*th,2,400),hd:dq,gd:gnd?dq:0}}
function v3Input(g,dt){const k=I.keys;if(k.ArrowLeft)g.yaw-=dt*2.3;if(k.ArrowRight)g.yaw+=dt*2.3;let f=0,s=0;if(k.KeyW||k.ArrowUp)f+=1;if(k.KeyS||k.ArrowDown)f-=1;if(k.KeyD)s+=1;if(k.KeyA)s-=1;
 const st=I.stick;if(st.on){const dx=st.x-st.bx,dy=st.y-st.by,l=hyp(dx,dy);if(l>6){const m=motion67Stick(l);s+=dx/l*m;f+=-dy/l*m}}
 const y=g.yaw||0,x=Math.cos(y)*f-Math.sin(y)*s,z=Math.sin(y)*f+Math.cos(y)*s,l=hyp(x,z);return l>1?{x:x/l,y:z/l}:{x,y:z}}
function setView(v){S.set.view=v;persist();$('#viewBtn').textContent={top:'2D',fp:'EYES',tp:'3RD'}[v];if(v!=='top')v3Load();if(G&&v!=='top'&&G.yaw===undefined)G.yaw=G.P.ang;if(v==='top'&&document.pointerLockElement)document.exitPointerLock();
 if(v!=='top'&&!S.seen.v3tip){S.seen.v3tip=1;persist();toast(v==='fp'?'First-person view':'Third-person view',I.touch?'Left thumb moves, drag the right side to look around.':'Click the game to look with the mouse. WASD to move, arrows to turn.')}}

function cycleView(){const o=['top','fp','tp'];setView(o[(o.indexOf(viewMode())+1)%3]);A.sfx('ui')}
let v3Vis=null,v3Lbl=null;
function v3State(){const vm=viewMode();if(vm!==v3Lbl){v3Lbl=vm;$('#viewBtn').textContent={top:'2D',fp:'EYES',tp:'3RD'}[vm]}const vis=!!(G&&G.v3&&mode!=='menu'&&mode!=='cut'&&mode!=='flight');if(vis!==v3Vis){v3Vis=vis;$('#v3').hidden=!vis}const sn=!!(G&&G.snipe);$('#lookZone').hidden=!vis||sn;const fp=vis&&viewMode()==='fp'&&mode==='play'&&!sn;$('#xhair').hidden=!(vis&&mode==='play')||sn||(V3.ads||0)>.4;$('#visor').hidden=!fp||(V3.ads||0)>.4;if(vis)$('#xhair').classList.toggle('lock',!!G.v3lock)}
{const z=$('#lookZone');let id=null,lx0=0,ly0=0;INPUT_RESET.push(()=>{id=null});z.addEventListener('pointerdown',e=>{if(mode!=='play'||!G||!G.v3)return;e.preventDefault();A.resume();id=e.pointerId;lx0=e.clientX;ly0=e.clientY;try{z.setPointerCapture(id)}catch(_){}});
 z.addEventListener('pointermove',e=>{if(e.pointerId!==id||!G)return;{const zs=lookSens()/(1+3.5*(V3.ads||0));G.yaw=(G.yaw||0)+(e.clientX-lx0)*.0068*zs;G.pitch=clamp((G.pitch||0)-(e.clientY-ly0)*.004*zs,-.45,.35)}lx0=e.clientX;ly0=e.clientY});const up=e=>{if(e.pointerId===id)id=null};z.addEventListener('pointerup',up);z.addEventListener('pointercancel',up);z.addEventListener('lostpointercapture',up);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)}
/* v64 app shell (Capacitor): durable save + Android back button. On the web nothing here runs.
   Save: iOS may purge a WebView's localStorage when storage is low, so every save is mirrored to native Preferences
   (UserDefaults / SharedPreferences). At start, if localStorage lost the save but Preferences still has it, the save is
   restored and the page reloads once. Back button: same as Escape (pause / resume / skip), then back to the hub, then
   to the title screen; on the title screen the app goes to the background. */
const NATIVE=(()=>{const C=window.Capacitor;if(!C||typeof C.isNativePlatform!=='function'||!C.isNativePlatform())return null;
 // The game ships without a JS bundler, so @capacitor/core's plugin proxies are not loaded; the native bridge that
 // Capacitor injects into the WebView still offers nativePromise / addListener, which is all these two plugins need.
 const P=C.Plugins||{},np=typeof C.nativePromise==='function',nl=typeof C.addListener==='function';
 const call=(pl,m,o)=>np?C.nativePromise(pl,m,o||{}):Promise.reject(new Error('no bridge'));
 const prefs=P.Preferences||(np?{get:o=>call('Preferences','get',o),set:o=>call('Preferences','set',o)}:null);
 const app=P.App||(nl?{addListener:(ev,cb)=>C.addListener('App',ev,cb),minimizeApp:()=>call('App','minimizeApp'),exitApp:()=>call('App','exitApp')}:null);
 return {prefs,app,platform:typeof C.getPlatform==='function'?C.getPlatform():''}})();
if(NATIVE&&NATIVE.prefs){
 let pend=null,tm=0,ready=false;   // ready: never overwrite the native copy before the restore check has run
 const flush=()=>{tm=0;if(pend===null||!ready)return;const v=pend;pend=null;try{NATIVE.prefs.set({key:KEY,value:v}).catch(()=>{})}catch(e){}};
 const mirror=()=>{try{pend=localStorage.getItem(KEY)}catch(e){pend=null}if(pend===null)return;if(!tm)tm=setTimeout(flush,400)};
 const _persist=persist;persist=function(){const ok=_persist.apply(this,arguments);if(ok)mirror();return ok};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){mirror();if(tm){clearTimeout(tm);flush()}}});
 addEventListener('pagehide',()=>{mirror();if(tm){clearTimeout(tm);flush()}});
 const go=()=>{ready=true;mirror()};
 try{NATIVE.prefs.get({key:KEY}).then(r=>{const nv=r&&typeof r.value==='string'?r.value:null;
  if(SAVE_HAD||!parseSaveRaw(nv)){go();return}   // same rules as load(): never write an unloadable copy over localStorage and reload for nothing
  let done=false;try{done=sessionStorage.getItem('ebRestored')==='1'}catch(e){}if(done){go();return}
  try{localStorage.setItem(KEY,nv);sessionStorage.setItem('ebRestored','1')}catch(e){go();return}
  location.reload()}).catch(go)}catch(e){go()}
}
if(NATIVE&&NATIVE.app){
 const vis=id=>{const e=$(id);return !!e&&!e.hidden};
 const back=()=>{try{
  if(mode==='cut'){skipCut();return}
  if(mode==='flight'){endFlight();return}
  if(mode==='play'){pauseGame();return}
  if(mode==='pause'){resume();return}
  if(mode==='over'){goHub();return}
  if(vis('#brief')||vis('#debrief')){goHub();return}
  if(vis('#hub')){goTitle();return}
  persist();NATIVE.app.minimizeApp?NATIVE.app.minimizeApp().catch(()=>NATIVE.app.exitApp()):NATIVE.app.exitApp()}catch(e){}};
 try{NATIVE.app.addListener('backButton',back)}catch(e){}
 try{NATIVE.app.addListener('pause',()=>{try{if(mode==='play')pauseGame();persist()}catch(e){}})}catch(e){}
 if(window.__QA)window.__NATIVE_BACK=back;
}
/* v67 app shell: real haptics (iOS WebViews ignore navigator.vibrate) and the store's own rating prompt after a win.
   Both go through the native bridge only; on the web nothing changes. */
if(NATIVE){const C=window.Capacitor,np=typeof C.nativePromise==='function';
 if(np){const _vib=vib;let last=0;vib=function(ms){if(!S.set.vib)return;const now=performance.now();if(now-last<45)return;last=now;const d=Array.isArray(ms)?ms.reduce((a,b)=>a+b,0):(+ms||20);
  try{C.nativePromise('Haptics','impact',{style:d<30?'LIGHT':d<80?'MEDIUM':'HEAVY'}).catch(()=>{try{_vib(ms)}catch(e){}})}catch(e){try{_vib(ms)}catch(_){}}}}
 // rating prompt: only after a first-time win, at 4, 12 and 30 missions cleared, never mid-mission. Apple and Google
 // decide whether the sheet really appears and cap how often, so asking costs nothing when it is skipped.
 window.__askReview=()=>{try{if(!np)return;const n=clearedN(),steps=[4,12,30],done=S.revAsk||0;const k=steps.filter(x=>n>=x).length;if(k<=done)return;S.revAsk=k;persist();
  setTimeout(()=>{try{if(mode==='play')return;C.nativePromise('InAppReview','requestReview',{}).catch(()=>{})}catch(e){}},2200)}catch(e){}}}
if(window.__QA){window.__NATIVE=NATIVE;window.__NATIVE_T={persist:()=>persist(),goHub:()=>goHub(),goTitle:()=>goTitle()}}
