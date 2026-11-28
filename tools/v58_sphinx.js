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
