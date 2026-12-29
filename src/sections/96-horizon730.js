/* ================= 73.0 land, light and sky around the cities =================
   Hydraulic erosion (baked), land to the horizon, grass/rock/snow by slope and height, Rayleigh scattering, crepuscular rays through cloud gaps,
   shock diamonds, wave function collapse (outskirts and rooms), interior mapping, quaternion flight attitude. Pictures only: layout, collision,
   missions and saves are not touched, and nothing here runs outside fxCity690(g). Land and outskirts belong to the eight districts. */
const H73={ray:{value:0},room:{value:0},lit:{value:0},cloud:{value:0},tm:{value:0},atlas:{value:null},map:{value:null},data:null,ask:false,land:null,jets:null,fly:new WeakMap()};
/* amp: peak height, line: snow line (1.2 = never), g/r: ground and rock photo, tint: ground colour, house: [walls..., roof] */
const TERR73={
 c1:{tree:'oak',amp:2900,line:.25,g:'grass',r:'granite',turn:.4,tint:[.86,.95,.72],house:['#e8dcc4','#d9c3a0','#c9a88a','#9c4a34'],crop:1},
 c2:{tree:'pine',amp:2700,line:.24,g:'forest',r:'granite',turn:2.1,tint:[.9,1,.82],house:['#a98a6c','#8f7a66','#c2b096','#4a4f55']},
 c3:{tree:'bush',amp:620,line:1.2,g:'redsand',r:'sandstone',turn:3.3,tint:[1.05,.95,.88],house:['#e2b98c','#d9a273','#ecd0a6','#c98a62']},
 c4:{tree:'acacia',amp:1150,line:1.2,g:'redsand',r:'sandstone',turn:4.6,tint:[1.08,1,.9],house:['#cdb797','#b9a68c','#d8c7a8','#8b6f58']},
 c5:{tree:'pine',amp:820,line:.10,g:'snow',r:'granite',turn:5.4,tint:[.90,.96,1.04],house:['#8a9298','#7c6a5c','#a5a8a8','#e6edf2'],white:1},
 c6:{tree:'pine',amp:1500,line:.14,g:'snow',r:'granite',turn:1.2,tint:[1,1,1],house:['#8c8478','#6f6a68','#a39a8c','#e6edf2'],white:1},
 c7:{tree:'dead',amp:1700,line:1.2,g:'ash',r:'granite',turn:.9,tint:[.8,.82,.86],house:['#5f646c','#6f6a66','#4f565e','#33383e']},
 c8:{tree:'dead',amp:2200,line:1.2,g:'ash',r:'granite',turn:3.9,tint:[.8,.82,.86],house:['#4a4e56','#3f4248','#565a60','#26292e']}};
const LAND73={N:1024,W:27000,R:13400,FLAT:2300,FULL:8200};
function terr73(g){return g&&g.m&&urban700(g)?TERR73[g.m.id]||null:null}
/* the built-up part of a district, streets included */
function town73(L){const U=L.urb,cw=U.BW+U.ST,ch=U.BH+U.ST;return{x0:U.M0-2*cw-U.ST,x1:U.M0+(U.nc+2)*cw,z0:U.M0-2*ch-U.ST,z1:U.M0+(U.nr+2)*ch,cw,ch}}
function off73(b,x,z){return Math.hypot(Math.max(b.x0-x,x-b.x1,0),Math.max(b.z0-z,z-b.z1,0))}
const ramp73=d=>{const t=clamp((d-LAND73.FLAT)/(LAND73.FULL-LAND73.FLAT),0,1);return t*t*(3-2*t)};
function landLoad73(){if(H73.ask||!V3.r)return;H73.ask=true;const im=new Image();im.onload=()=>{try{const N=LAND73.N,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,N,N).data,h=new Float32Array(N*N),o=new Uint8Array(N*N*4);
  for(let i=0;i<h.length;i++)h[i]=(d[i*4]*256+d[i*4+1])/65535;const e=v=>Math.round(clamp(.5+.5*Math.sign(v)*Math.sqrt(Math.min(1,Math.abs(v)/6)),0,1)*255);
  for(let j=0,i=0;j<N;j++)for(let k=0;k<N;k++,i++){const a=h[j*N+Math.min(N-1,k+1)]-h[j*N+Math.max(0,k-1)],b=h[Math.min(N-1,j+1)*N+k]-h[Math.max(0,j-1)*N+k];o[i*4]=e(a*71);o[i*4+1]=e(b*71);o[i*4+2]=d[i*4+2];o[i*4+3]=Math.round(h[i]*255)}
  const T=THREE,t=new T.DataTexture(o,N,N,T.RGBAFormat);t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=v3Aniso(8);t.needsUpdate=true;H73.map.value=t;H73.data=h}catch(e){reportErr('land73',e)}};im.src=url72('terrain73.png')}
function landUV73(L,p,x,z){const c=Math.cos(p.turn),s=Math.sin(p.turn),a=x-L.w/2,b=z-L.h/2;return[(a*c-b*s)/LAND73.W+.5,(a*s+b*c)/LAND73.W+.5]}
function landH73(L,p,x,z){const h=H73.data,N=LAND73.N,q=landUV73(L,p,x,z),u=clamp(q[0]*N-.5,0,N-1.001),v=clamp(q[1]*N-.5,0,N-1.001),i=u|0,j=v|0,f=u-i,k=v-j,o=j*N+i;return((h[o]*(1-f)+h[o+1]*f)*(1-k)+(h[o+N]*(1-f)+h[o+N+1]*f)*k)*p.amp}
/* cloud cover seen from the sun: the same field shades the land and opens the shafts of light in the streets */
const CLOUD73=`uniform float uCl73,uTm73;float cv73(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.,0.),vec2(127.1,311.7)),dot(i+vec2(0.,1.),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5453);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
float gap73(vec3 p,vec3 s,float k){vec2 q=(p.xz+s.xz/max(s.y,.18)*(1700.-p.y))*k+uTm73*vec2(.021,.013);return smoothstep(.40,.60,cv73(q)*.66+cv73(q*2.3+5.)*.34);}`;
function landMat73(L,p,b,T3){const T=THREE,m=new T.MeshStandardMaterial({roughness:.95,metalness:0,envMapIntensity:.55});m.name='land73';
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{uRay73:H73.ray,uCl73:H73.cloud,uTm73:H73.tm,tL73:H73.map,tG73:{value:T3[0]},tR73:{value:T3[1]},tS73:{value:T3[2]},uSun73:{value:V3.sunDir},uC73:{value:new T.Vector4(L.w/2,L.h/2,Math.cos(p.turn),Math.sin(p.turn))},uB73:{value:new T.Vector4(b.x0,b.z0,b.x1,b.z1)},uP73:{value:new T.Vector4(p.amp,p.line,p.white?1:0,1)},uT73:{value:new T.Vector3(...p.tint)}});
  sh.vertexShader='varying vec3 vP73;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP73=position;');
  sh.fragmentShader=`varying vec3 vP73;uniform float uRay73;uniform sampler2D tL73,tG73,tR73,tS73;uniform vec3 uSun73,uT73;uniform vec4 uC73,uB73,uP73;float rough73=.95;
${CLOUD73}
vec3 ln73(vec3 c){return pow(c,vec3(2.2));}
vec3 two73(sampler2D t,vec2 p,float s){return ln73(texture2D(t,p*s).rgb)*.5+ln73(texture2D(t,p*s*.173+.31).rgb)*.5;}
`+sh.fragmentShader.replace('#include <normal_fragment_maps>',`{
  vec2 a7=vP73.xz-uC73.xy,u7=vec2(a7.x*uC73.z-a7.y*uC73.w,a7.x*uC73.w+a7.y*uC73.z)/${LAND73.W.toFixed(1)}+.5;vec4 k7=texture2D(tL73,u7);
  float d7=length(max(max(uB73.xy-vP73.xz,vP73.xz-uB73.zw),0.)),r7=smoothstep(${LAND73.FLAT.toFixed(1)},${LAND73.FULL.toFixed(1)},d7);
  vec2 s7=k7.rg*2.-1.;s7=s7*abs(s7)*6.*uP73.x*r7*${(LAND73.N/LAND73.W/142).toFixed(8)};s7=vec2(s7.x*uC73.z+s7.y*uC73.w,-s7.x*uC73.w+s7.y*uC73.z);
  vec3 n7=normalize(vec3(-s7.x,1.,-s7.y));float v7=cv73(vP73.xz*.0043)*.6+cv73(vP73.xz*.017)*.4,h7=k7.a*r7;
  /* rock where it is steep, snow where it is high and can lie, grass on the rest, gravel where the water ran */
  float rock7=smoothstep(.86,.70,n7.y+(v7-.5)*.16),wash7=smoothstep(.52,.80,k7.b)*r7,snow7=smoothstep(uP73.y-.05,uP73.y+.09,h7+(v7-.5)*.16)*smoothstep(.50,.72,n7.y);snow7=max(snow7,uP73.z*smoothstep(.62,.80,n7.y)*.96);
  vec3 g7=two73(tG73,vP73.xz,.0036)*uT73;g7*=.72+.56*v7;float wood7=uP73.w*(1.-uP73.z)*smoothstep(.47,.63,cv73(vP73.xz*.0011+7.)*.7+v7*.3)*smoothstep(.55,.25,h7)*smoothstep(.72,.86,n7.y);g7=mix(g7,g7*vec3(.42,.50,.36),wood7);
  vec3 w7=pow(abs(n7),vec3(3.));w7/=w7.x+w7.y+w7.z;vec3 c7=two73(tR73,vP73.zy,.0031)*w7.x+two73(tR73,vP73.xz,.0031)*w7.y+two73(tR73,vP73.xy,.0031)*w7.z;float st7=cv73(vec2(vP73.y*.013+v7*.8+cv73(vP73.xz*.0009)*3.,3.7));c7*=mix(1.,.72+.56*st7,(1.-w7.y))*.60*(1.-.45*wash7);
  vec3 x7=mix(g7,c7,max(rock7,wash7*.55));vec3 y7=two73(tS73,vP73.xz,.004);x7=mix(x7,max(y7,vec3(.34))*uT73*vec3(.90,.97,1.09),snow7);
  diffuseColor.rgb=x7*(1.-.35*wash7*(1.-snow7));rough73=mix(.96,.62,snow7);normal=normalize((viewMatrix*vec4(n7,0.)).xyz);roughnessFactor=rough73;}`)
  .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 reflectedLight.directDiffuse*=mix(1.,.34+.92*gap73(vP73,uSun73,.00042),uCl73);`)
  .replace('#include <fog_fragment>',`{/* Rayleigh: thin air takes blue out of the light that arrives and puts it into the light that is added; haze (Mie) does it evenly */
  float d8=length(vViewPosition);vec3 b8=mix(vec3(.62),vec3(5.8,13.5,33.1)/22.,uRay73)*.000078+.000040;vec3 e8=exp(-b8*d8*exp(-max(vP73.y,0.)*.00022));
  float mu8=dot(normalize(vP73-cameraPosition),uSun73);vec3 a8=fogColor*mix(vec3(1.),vec3(.70,.88,1.22)*(.82+.24*mu8*mu8),uRay73*exp(-d8*.00009));a8+=fogColor*vec3(1.,.82,.58)*pow(max(mu8,0.),12.)*.55*uRay73;gl_FragColor.rgb=gl_FragColor.rgb*e8+a8*(1.-e8);}`)};
 m.customProgramCacheKey=()=>'land73';return m}
function landMesh73(L,p,b,phone){const na=phone?224:512,nr=phone?54:104,P=new Float32Array((na+1)*(nr+1)*3),I=[],cx=L.w/2,cz=L.h/2,e=60;let q=0;
 for(let j=0;j<=nr;j++)for(let i=0;i<=na;i++){const a=i/na*TAU,c=Math.cos(a),s=Math.sin(a),r0=Math.min(c>1e-6?(b.x1-e-cx)/c:c<-1e-6?(b.x0+e-cx)/c:1e9,s>1e-6?(b.z1-e-cz)/s:s<-1e-6?(b.z0+e-cz)/s:1e9),r=r0+(LAND73.R-r0)*Math.pow(j/nr,1.55),x=cx+c*r,z=cz+s*r,f=ramp73(off73(b,x,z));P[q++]=x;P[q++]=1.6+(f>0?landH73(L,p,x,z)*f:0);P[q++]=z;if(i<na&&j<nr){const k=j*(na+1)+i;I.push(k,k+1,k+na+1,k+1,k+na+2,k+na+1)}}
 const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(P,3));ge.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(P.length).map((_,i)=>i%3===1?1:0),3));ge.setIndex(new THREE.BufferAttribute(new Uint32Array(I),1));return ge}

/* ---------- wave function collapse: each cell starts as every tile at once; the cell with the least choice is fixed first, and its neighbours lose what no longer fits.
   tile: {e:[north,east,south,west] socket letters, w:weight}. fix(i,j) may return allowed tile numbers. Returns tile numbers, or null when no try worked ---------- */
function wfc73(W,H,tiles,rnd,fix,tries){const n=tiles.length,all=n>=31?-1>>>0:(1<<n)-1;if(n>30)throw Error('too many tiles');const ok=[0,1,2,3].map(d=>tiles.map(t=>{let m=0;tiles.forEach((u,k)=>{if(t.e[d]===u.e[(d+2)%4])m|=1<<k});return m})),DX=[0,1,0,-1],DY=[-1,0,1,0];
 for(let k=0;k<(tries||12);k++){const c=new Int32Array(W*H).fill(all),st=[];let bad=false;const cut=(i,m)=>{const v=c[i]&m;if(v===c[i])return;c[i]=v;if(!v)bad=true;st.push(i)};
  const flow=()=>{while(st.length&&!bad){const i=st.pop(),x=i%W,y=(i/W)|0;for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=W||Y>=H)continue;let m=0;for(let t=0;t<n;t++)if(c[i]>>t&1)m|=ok[d][t];cut(Y*W+X,m);if(bad)return}}};
  if(fix)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const f=fix(x,y);if(f){let m=0;for(const t of f)m|=1<<t;cut(y*W+x,m)}}flow();
  while(!bad){let best=-1,be=1e9;for(let i=0;i<c.length;i++){let v=c[i],q=0;if(!(v&(v-1)))continue;while(v){v&=v-1;q++}const e=q+rnd()*.6;if(e<be){be=e;best=i}}if(best<0)return Array.from(c,v=>31-Math.clz32(v));
   let s=0;for(let t=0;t<n;t++)if(c[best]>>t&1)s+=tiles[t].w;let r=rnd()*s,p=-1;for(let t=0;t<n;t++)if(c[best]>>t&1){p=t;r-=tiles[t].w;if(r<=0)break}cut(best,1<<p);flow()}}
 return null}
/* outskirts: g = open edge, r = road edge */
const OUT73=(()=>{const T=[{k:'field',e:'gggg',w:5},{k:'wood',e:'gggg',w:4},{k:'crop',e:'gggg',w:3},{k:'house',e:'gggg',w:7},{k:'yard',e:'gggg',w:2}];const rot=(s,n)=>s.slice(4-n)+s.slice(0,4-n);
 for(const[e,w,n]of[['rgrg',5,2],['rrgg',1.6,4],['rrrg',1.1,4],['rggg',.25,4],['rrrr',.5,1]])for(let i=0;i<n;i++)T.push({k:'road',e:rot(e,i),w:w/n});T.push({k:'town',e:'gggg',w:0},...[0,1,2,3].map(i=>({k:'gate',e:rot('rggg',i),w:0})));return T})();
function outskirts73(g,sc,L,p,b,phone,leaf){const T=THREE,U=L.urb,r=mulberry((g.m.seed*41+730)|0),cx=b.cw/4,cz=b.ch/4,ring=phone?5:8,x0=U.M0-2*b.cw-U.ST/2-cx/2,z0=U.M0-2*b.ch-U.ST/2-cz/2,nx=(U.nc+4)*4+1,nz=(U.nr+4)*4+1,W=nx+ring*2,H=nz+ring*2,at=(i,j)=>[x0+(i-ring+.5)*cx,z0+(j-ring+.5)*cz];
 const open=[],town=OUT73.findIndex(t=>t.k==='town'),gate=OUT73.findIndex(t=>t.k==='gate');OUT73.forEach((t,i)=>{if(t.w>0)open.push(i)});
 const fix=(i,j)=>{const a=i-ring,c=j-ring;if(a<0||c<0||a>=nx||c>=nz)return open;const N=c===0,S7=c===nz-1,E=a===nx-1,Q=a===0;/* city streets leave through the rim and the pattern has to pick them up; every second one, or the country would be all asphalt */
  if((N||S7)&&!(E||Q)&&a%8===4)return[gate+(N?0:2)];if((E||Q)&&!(N||S7)&&c%8===4)return[gate+(E?1:3)];return[town]};
 const M=wfc73(W,H,OUT73,r,fix,10);if(!M)return null;const road={p:[],u:[],i:[]},crop={p:[],c:[],i:[]},house=[],wood=[],y=2.6,quad=(o,A,ex)=>{const k=o.p.length/3;for(const v of A)o.p.push(...v);o.i.push(k,k+2,k+1,k,k+3,k+2);ex()};
 const rect=(o,ax,az,bx,bz,h,ex)=>quad(o,[[ax,h,az],[bx,h,az],[bx,h,bz],[ax,h,bz]],ex),w=30;let count=0;const near=(i,j)=>[[0,-1],[1,0],[0,1],[-1,0]].findIndex(([a,c])=>{const X=i+a,Y=j+c;return X>=0&&Y>=0&&X<W&&Y<H&&OUT73[M[Y*W+X]].k==='road'});
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const t=OUT73[M[j*W+i]],[X,Z]=at(i,j);if(t.k==='town'||t.k==='gate')continue;count++;
  if(t.k==='road'){const uv=(a,c,vert)=>()=>road.u.push(...(vert?[0,a,1,a,1,c,0,c]:[0,a,0,c,1,c,1,a]));rect(road,X-w,Z-w,X+w,Z+w,y,()=>road.u.push(.2,.02,.44,.02,.44,.06,.2,.06));if(t.e[0]==='r')rect(road,X-w,Z-cz/2,X+w,Z-w,y,uv(0,(cz/2-w)/120,1));if(t.e[2]==='r')rect(road,X-w,Z+w,X+w,Z+cz/2,y,uv(0,(cz/2-w)/120,1));if(t.e[1]==='r')rect(road,X+w,Z-w,X+cx/2,Z+w,y,uv(0,(cx/2-w)/120,0));if(t.e[3]==='r')rect(road,X-cx/2,Z-w,X-w,Z+w,y,uv(0,(cx/2-w)/120,0));continue}
  const n=near(i,j);if(t.k==='crop'&&p.crop){const hue=r();for(let s=0;s<9;s++){const a=X-cx*.46+s*cx*.92/9,k=s%2?.8:1,c=hue<.4?[.42*k,.36*k,.12*k]:hue<.7?[.16*k,.24*k,.07*k]:[.24*k,.17*k,.10*k];rect(crop,a,Z-cz*.46,a+cx*.92/9,Z+cz*.46,2.3,()=>{for(let q=0;q<4;q++)crop.c.push(...c)})}continue}
  if((t.k==='house'||t.k==='yard')&&n>=0){const m=t.k==='yard'?1:1+(r()<.45);for(let q=0;q<m;q++){const s=t.k==='yard'?1.7:.85+r()*.4;house.push([X+(q?(r()<.5?-1:1)*cx*.27:0)+(r()-.5)*16,Z+(q?(r()-.5)*cz*.4:0)+(r()-.5)*16,(n%2?Math.PI/2:0)+(r()-.5)*.16,s*(120+r()*50),s*(78+r()*26),t.k==='yard'?120:(r()<.4?250:140)+r()*30,p.house[(r()*3)|0]])}if(r()<.7)wood.push([X+cx*.36,Z-cz*.34,.8+r()*.4]);continue}
  const nT=t.k==='wood'||t.k==='house'?(phone?3:7):r()<.3?1:0;for(let q=0;q<nT;q++)wood.push([X+(r()-.5)*cx*.94,Z+(r()-.5)*cz*.94,.75+r()*.7])}
 const G=new T.Group();G.name='outskirts73';const mesh=(o,m,name)=>{if(!o.i.length)return;const ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(o.p,3));ge.setAttribute('normal',new T.Float32BufferAttribute(new Float32Array(o.p.length).map((_,i)=>i%3===1?1:0),3));if(o.u)ge.setAttribute('uv',new T.Float32BufferAttribute(o.u,2));if(o.c)ge.setAttribute('color',new T.Float32BufferAttribute(o.c,3));ge.setIndex(o.i);const q=new T.Mesh(ge,air73(m));q.name=name;G.add(q)};
 mesh(road,new T.MeshStandardMaterial({map:roadTex73(p),roughness:.93,envMapIntensity:.4}),'roads73');mesh(crop,new T.MeshStandardMaterial({vertexColors:true,roughness:1,envMapIntensity:.4}),'crops73');
 const inst=(ge,m,list,name,f)=>{if(!list.length)return;const im=new T.InstancedMesh(ge,air73(m),list.length),o=new T.Object3D(),c=new T.Color();list.forEach((q,i)=>{f(o,q,c,i);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c)});im.frustumCulled=false;im.name=name;G.add(im)};
 const [wallG,roofG]=houseGeo73(),wm=new T.MeshStandardMaterial({map:houseTex73(),roughness:.9,envMapIntensity:.5});if(ACTS[g.m.act].dark||URB_ST['d7'+g.m.id].night){wm.emissive=new T.Color(1,.62,.28);wm.emissiveMap=houseTex73(1);wm.emissiveIntensity=1.1}
 inst(wallG,wm,house,'houses73',(o,q,c)=>{o.position.set(q[0],0,q[1]);o.rotation.set(0,q[2],0);o.scale.set(q[3],q[5],q[4]);c.copy(v3c(q[6])).multiplyScalar(.60)});inst(roofG,new T.MeshStandardMaterial({roughness:.88,side:T.DoubleSide,envMapIntensity:.5}),house,'roofs73',(o,q,c,i)=>{const flat=p.r==='sandstone';o.position.set(q[0],q[5],q[1]);o.rotation.set(0,q[2],0);o.scale.set(q[3]*1.1,flat?7:q[4]*.42,q[4]*1.16);c.copy(v3c(p.house[3])).multiplyScalar(.6+(i%7)*.04)});
 const card=new T.BufferGeometry(),asp=leaf.image?leaf.image.width/leaf.image.height:1;{const P=[],N7=[],Q=[],I7=[];for(let k=0;k<2;k++){const a=k*Math.PI/2,x=Math.cos(a)*asp/2,z=Math.sin(a)*asp/2,o=k*4;P.push(-x,0,-z,x,0,z,x,1,z,-x,1,-z);for(let q=0;q<4;q++)N7.push(0,.86,0,);for(const v of[[0,0],[1,0],[1,1],[0,1]])Q.push(...v);I7.push(o,o+1,o+2,o,o+2,o+3)}card.setAttribute('position',new T.Float32BufferAttribute(P,3));card.setAttribute('normal',new T.Float32BufferAttribute(N7,3));card.setAttribute('uv',new T.Float32BufferAttribute(Q,2));card.setIndex(I7)}
 const lm=new T.MeshStandardMaterial({map:leaf,alphaTest:.42,side:T.DoubleSide,roughness:1,envMapIntensity:.4});/* both faces of a card take the light of the crown, not of the card */
 lm.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')};
 inst(card,lm,wood,'woods73',(o,q,c,i)=>{const h=q[2]*(p.tree==='bush'?85:p.tree==='pine'?215:180);o.position.set(q[0],-h*.02,q[1]);o.rotation.set(0,i*2.4,0);o.scale.set(h,h*(.9+(i%5)*.05),h);const v=.55+(i%11)*.03;p.white?c.setRGB(v*1.05,v*1.2,v*1.35):c.setRGB(v,v,v)});
 sc.add(G);return{G,cells:count,houses:house.length,trees:wood.length}}
/* the same air as the land, for everything that stands on it */
function air73(m){const old=m.onBeforeCompile;m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uRay73=H73.ray;sh.fragmentShader='uniform float uRay73;\n'+sh.fragmentShader.replace('#include <fog_fragment>',`{float d8=length(vViewPosition);vec3 e8=exp(-(mix(vec3(.62),vec3(5.8,13.5,33.1)/22.,uRay73)*.000078+.000040)*d8);gl_FragColor.rgb=gl_FragColor.rgb*e8+fogColor*mix(vec3(1.),vec3(.70,.88,1.22)*.9,uRay73*exp(-d8*.00009))*(1.-e8);}`)};m.customProgramCacheKey=()=>'air73';return m}
function canvas73(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=v3Aniso(4);return t}
function roadTex73(p){const t=canvas73(64,128,x=>{x.fillStyle=p.white?'#8d959b':p.r==='sandstone'?'#8a7461':'#5d5c5a';x.fillRect(0,0,64,128);const r=mulberry(9);for(let i=0;i<260;i++){x.fillStyle=`rgba(${r()<.5?'0,0,0':'255,255,255'},.07)`;x.fillRect(r()*64,r()*128,2+r()*3,2+r()*7)}x.fillStyle='rgba(235,228,205,.62)';x.fillRect(31,18,3,64);x.fillStyle='rgba(120,104,82,.55)';x.fillRect(0,0,4,128);x.fillRect(60,0,4,128)});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function houseTex73(lit){return canvas73(128,128,x=>{x.fillStyle=lit?'#000':'#fff';x.fillRect(0,0,128,128);for(let j=0;j<2;j++)for(let i=0;i<4;i++){const door=j===1&&i===1;x.fillStyle=lit?((i*3+j*5)%4===1&&!door?'#fff':'#000'):door?'#5a4636':'#39434b';x.fillRect(i*32+(door?10:8),j*64+(door?24:20),door?12:16,door?40:20);if(!lit&&!door){x.fillStyle='rgba(255,255,255,.75)';x.fillRect(i*32+15,j*64+20,2,20);x.fillRect(i*32+8,j*64+29,16,1.5);x.fillStyle='rgba(90,80,66,.5)';x.fillRect(i*32+6,j*64+40,20,3)}}if(!lit){const r=mulberry(31);for(let i=0;i<90;i++){x.fillStyle=`rgba(70,60,48,${.03+r()*.07})`;x.fillRect(r()*128,r()*128,3+r()*16,2+r()*20)}x.fillStyle='rgba(60,50,40,.34)';x.fillRect(0,114,128,14)}})}
function houseGeo73(){const T=THREE,w=new T.BoxGeometry(1,1,1);w.translate(0,.5,0);const r=new T.BufferGeometry(),A=[-.5,0,-.5],B=[.5,0,-.5],C=[.5,0,.5],D=[-.5,0,.5],E=[-.5,1,0],F=[.5,1,0];r.setAttribute('position',new T.Float32BufferAttribute([A,E,F,A,F,B,D,C,F,D,F,E,A,D,E,B,F,C].flat(),3));r.computeVertexNormals();return[w,r]}
function landBuild73(g,sc){const H7=H73.land,p=terr73(g);if(!p||!H73.data||H7&&H7.sc===sc)return;const L=g.L,b=town73(L),phone=MOB||I.touch,o=H73.land={sc,mesh:null,out:null,p};
 v3Hold(Promise.all([phTex('tex',p.g),phTex('tex',p.r),phTex('tex','snow'),phTex('tree',p.tree)]).then(t=>{if(V3.scene!==sc||V3.g!==g)return;const m=o.mesh=new THREE.Mesh(landMesh73(L,p,b,phone),landMat73(L,p,b,t));m.frustumCulled=false;m.name='land73';sc.add(m);try{o.out=outskirts73(g,sc,L,p,b,phone,t[3])}catch(e){reportErr('outskirts73',e)}V3.needCompile=true}).catch(e=>reportErr('land73',e)))}

/* ---------- interior mapping: a window looks into a box room that is computed in the pixel. What stands along the walls comes from the same collapse ---------- */
const ROOM73=(()=>{/* e: [up,right,down,left]; a = air, f = floor line, other letters join the parts of one piece */
 const t=(k,e,w)=>({k,e,w});return[t('wall','aaaa',4),t('foot','aafa',1.6),t('frame','aaaa',1.6),t('clock','aaaa',.35),t('shelf0','safa',1.1),t('shelf1','sasa',1.2),t('shelf2','aasa',.9),t('sofaL','acfa',1.3),t('sofaR','aafc',1.3),t('lamp0','lafa',.8),t('lamp1','aala',.8),t('door0','dafa',.7),t('door1','dada',.7),t('door2','aada',.7),t('cabL','tkfa',.7),t('cabR','aafk',.7),t('tv','aata',.7),t('plant','aafa',.9)]})();
function roomTile73(x,k,X,Y,q,r){const S=q,box=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(X+a*S,Y+b*S,w*S+.6,h*S+.6)};const wood=['#6b4a30','#7d5a3a','#54402f'][(r()*3)|0];
 if(k==='frame'){box('#3a2c20',.18,.2,.64,.56);box(['#7e93a0','#a3825a','#6f8a6a','#b07a62'][(r()*4)|0],.24,.26,.52,.44);box('rgba(255,255,255,.25)',.24,.26,.52,.16)}else if(k==='clock'){x.fillStyle='#ece4d2';x.beginPath();x.arc(X+S*.5,Y+S*.5,S*.2,0,7);x.fill();box('#222',.49,.36,.03,.16);box('#222',.49,.49,.12,.03)}
 else if(k.startsWith('shelf')){box(wood,.04,k==='shelf2'?.4:0,.92,k==='shelf2'?.6:1);const a=k==='shelf2'?.46:.04;box('rgba(0,0,0,.45)',.1,a,.8,.92-a+.02);for(let i=0;i<9;i++)if(r()<.85){const h=.25+r()*.2;box(['#8a3b34','#3f5f7a','#c2a35a','#4f6b4a','#d8cdb8','#5a4a6a'][(r()*6)|0],.12+i*.085,.94-h,.07,h)}}
 else if(k==='sofaL'||k==='sofaR'){const c='#7a4a44',s=k==='sofaR';box(c,s?0:.12,.34,.88,.5);box('#8f5a52',s?0:.24,.56,.76,.22);box('#643a36',s?.76:.06,.46,.2,.42);box('#2a1f1a',s?.8:.12,.9,.06,.1)}
 else if(k==='lamp0'){box('#4a4038',.48,0,.05,.94);box('#4a4038',.34,.92,.34,.08)}else if(k==='lamp1'){x.fillStyle='#ffe2a6';x.beginPath();x.moveTo(X+S*.34,Y+S*.42);x.lineTo(X+S*.68,Y+S*.42);x.lineTo(X+S*.8,Y+S*.84);x.lineTo(X+S*.22,Y+S*.84);x.fill();box('#4a4038',.48,.84,.05,.16)}
 else if(k.startsWith('door')){box('#e4dac6',.02,k==='door2'?.3:0,.96,k==='door2'?.7:1);box('#8a6a4c',.12,k==='door2'?.4:0,.76,k==='door2'?.6:1);if(k==='door1')box('#d8b45a',.72,.5,.08,.06)}
 else if(k==='cabL'||k==='cabR'){box(wood,k==='cabL'?.06:0,.36,.94,.58);box('rgba(0,0,0,.28)',.14,.46,.72,.4);box('#1c1613',k==='cabL'?.14:.78,.94,.08,.06)}else if(k==='tv'){box('#15181c',.04,.3,.92,.62);box('#33485a',.1,.36,.8,.48);box('#15181c',.42,.92,.16,.08)}
 else if(k==='plant'){box('#a5623e',.34,.66,.32,.34);x.fillStyle='#4a7040';for(let i=0;i<8;i++){const a=-Math.PI*(.1+.8*i/7);x.beginPath();x.ellipse(X+S*(.5+Math.cos(a)*.22),Y+S*(.62+Math.sin(a)*.3),S*.2,S*.06,a,0,7);x.fill()}}}
/* 16 rooms, 4x4, each 8x4 tiles of 32 px. Deterministic, made once */
function roomAtlas73(){if(H73.atlas.value)return;const r=mulberry(7316),q=32,floor=ROOM73.flatMap((t,i)=>t.e[2]==='f'?[i]:[]),up=ROOM73.flatMap((t,i)=>t.e[2]!=='f'?[i]:[]),top=up.filter(i=>ROOM73[i].e[0]==='a');
 H73.atlas.value=canvas73(1024,512,x=>{for(let n=0;n<16;n++){const X=(n%4)*256,Y=(n>>2)*128;x.fillStyle=['#cfc0a4','#b9c0b4','#c9a98f','#a9b4be','#d8cdb6','#b89f8c','#c2b8a0','#9fa89a'][n%8];x.fillRect(X,Y,256,128);if(n%3===1){x.fillStyle='rgba(90,60,40,.13)';for(let i=0;i<16;i++)x.fillRect(X+i*16,Y,7,128)}x.fillStyle='rgba(70,50,36,.55)';x.fillRect(X,Y+122,256,6);
  const M=wfc73(8,4,ROOM73,r,(i,j)=>j===3?floor:j===0?top:up,20);if(M)M.forEach((k,i)=>roomTile73(x,ROOM73[k].k,X+(i%8)*q,Y+((i/8)|0)*q,q,r))}});H73.atlas.value.wrapS=H73.atlas.value.wrapT=THREE.ClampToEdgeWrapping}
const ROOM73_GLSL=`uniform sampler2D tRm73;uniform float uRm73,uLit73;varying vec3 vRw73,vRn73,vRc73;varying vec2 vRu73;float rh73(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
/* rgb = light from the room, a = brightness of its lamp */
vec4 room73(float lamp){vec3 n=normalize(vRn73);if(dot(n,cameraPosition-vRw73)<0.)n=-n;vec3 t=normalize(vec3(-n.z,0.,n.x)),c=vRc73;/* odd numbers: window centres sit on round values, and a cell edge there would flicker */float fl=floor(c.y/150.+.0137);vec3 id=floor(vec3(c.x,fl*41.,c.z)/14.317+.4137);float h=rh73(id),h2=rh73(id+19.7);
 vec3 d=normalize(vRw73-cameraPosition);vec3 q=vec3(dot(vRw73-c,t)+(h2-.5)*46.,vRw73.y-(fl*150.+4.),0.),r=vec3(dot(d,t),d.y,-dot(d,n));const vec3 B=vec3(112.,138.,170.);
 vec3 k=vec3(((r.x>0.?B.x:-B.x)-q.x)/(abs(r.x)<1e-4?1e-4:r.x),((r.y>0.?B.y:0.)-q.y)/(abs(r.y)<1e-4?1e-4:r.y),B.z/max(r.z,1e-3));float s=min(k.x,min(k.y,k.z));vec3 p=q+r*s;
 float pick=floor(h*16.);vec2 cell=vec2(mod(pick,4.),floor(pick/4.));vec3 col;vec2 w;float ao;
 if(s==k.z){w=vec2(p.x/B.x*.5+.5,p.y/B.y);col=texture2DLodEXT73(tRm73,(cell+clamp(vec2(w.x,1.-w.y),.004,.996))/vec2(4.,4.)).rgb;ao=.92;}
 else if(s==k.x){w=vec2(p.z/B.z,p.y/B.y);col=texture2DLodEXT73(tRm73,(vec2(mod(pick+5.,4.),floor(mod(pick+5.,16.)/4.))+clamp(vec2(w.x*.9+.05,1.-w.y),.004,.996))/vec2(4.,4.)).rgb;ao=.70;}
 else if(r.y<0.){float bo=step(.06,fract(p.x/13.));col=mix(vec3(.10,.065,.04),vec3(.27,.17,.10)*(.8+.4*rh73(vec3(floor(p.x/13.),floor(p.z/60.),h*9.))),bo);vec2 e=abs(vec2(p.x,p.z-92.))/vec2(66.,44.);if(max(e.x,e.y)<1.)col=mix(vec3(.30,.10,.08),vec3(.12,.17,.26),step(.5,h2))*(max(e.x,e.y)>.86?1.6:1.);ao=.8;}
 else{col=vec3(.62,.59,.53);ao=.62;}
 vec3 z=vec3(1.-abs(p.x)/B.x,min(p.y,B.y-p.y)/B.y*2.,1.-p.z/B.z);ao*=.55+.45*smoothstep(0.,.18,min(z.x+step(z.x,.001),z.y+step(z.y,.001)));
 float day=exp(-p.z/88.)*(.35+.65*smoothstep(B.y,20.,p.y)),bulb=1.6/(1.+dot(p-vec3(0.,118.,90.),p-vec3(0.,118.,90.))*.00016);return vec4(col*ao*(day*uDay73+lamp*bulb*vec3(1.,.72,.42)),h2);}
`;
function roomMat73(m,mode){roomAtlas73();const old=m.onBeforeCompile,prior=m.customProgramCacheKey(),night=mode==='lit';
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.tRm73=H73.atlas;sh.uniforms.uRm73=H73.room;sh.uniforms.uLit73=H73.lit;sh.uniforms.uDay73=H73.day;
  sh.vertexShader=(mode==='tex'?'attribute vec3 mid73;':'')+'varying vec3 vRw73,vRn73,vRc73;varying vec2 vRu73;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
{vec4 w73=vec4(transformed,1.);vec3 n73=vec3(${mode==='tex'?'normal':'0.,0.,1.'});
#ifdef USE_INSTANCING
w73=instanceMatrix*w73;n73=mat3(instanceMatrix)*n73;
#endif
vRw73=(modelMatrix*w73).xyz;vRn73=mat3(modelMatrix)*n73;vRu73=uv;
${mode==='tex'?'vRc73=mid73;':'#ifdef USE_INSTANCING\nvRc73=(modelMatrix*vec4(instanceMatrix[3].xyz,1.)).xyz;\n#endif'}
}`);
  const mask=mode==='tex'?`vec2 e73=fract(vUv*2.);vec3 g73=mapTexelToLinear(texture2D(map,vUv)).rgb;float m73=step(.5,vUv.x)*step(.205,e73.x)*step(e73.x,.80)*step(.20,e73.y)*step(e73.y,.89)*smoothstep(.075,.018,dot(g73,vec3(.3333)));`:mode==='pane'?'float m73=1.-smoothstep(.17,.24,dot(diffuseColor.rgb,vec3(.3333)));':'float m73=1.;';
  const code=`if(uRm73>.01){${mask}if(m73>.01){float w73=uRm73*m73*(1.-smoothstep(1500.,2300.,length(vRw73-cameraPosition)));${night?'vec4 c73=room73(1.);diffuseColor.rgb=mix(diffuseColor.rgb,c73.rgb*(.5+1.2*diffuseColor.rgb)*1.35,w73);':'vec4 c73=room73(0.);float l73=step(1.-uLit73,c73.a);if(l73>.5)c73=room73(1.);diffuseColor.rgb*=1.-w73*.85;totalEmissiveRadiance=mix(totalEmissiveRadiance,totalEmissiveRadiance*.35+c73.rgb*.62,w73);'}}}`;
  sh.fragmentShader=`uniform float uDay73;\n#if __VERSION__ >= 300\n#define texture2DLodEXT73(s,u) textureLod(s,vec2((u).x,1.-(u).y),0.)\n#else\n#define texture2DLodEXT73(s,u) texture2D(s,vec2((u).x,1.-(u).y))\n#endif\n`+ROOM73_GLSL+sh.fragmentShader.replace(night?'#include <aomap_fragment>':'#include <lights_physical_fragment>',(night?'':code+'\n')+(night?'#include <aomap_fragment>':'#include <lights_physical_fragment>')).replace(night?'#include <alphatest_fragment>':'\u0000',code+'\n#include <alphatest_fragment>')};
 m.customProgramCacheKey=()=>prior+'|room73'+mode;return m}
H73.day={value:.6};

/* ---------- shock diamonds: exhaust faster than sound is squeezed and widens again and again; every squeeze glows. Vex's jet wing and homing rockets ---------- */
function jets73(sc,cam,list,t){let J=H73.jets;const T=THREE;if(!J||J.sc!==sc){if(!list.length)return;const ge=new T.PlaneGeometry(1,1);ge.translate(.5,0,0);const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{t:{value:0}},vertexShader:`attribute vec4 a73;varying vec2 q;varying vec4 k;void main(){q=vec2(position.x,uv.y*2.-1.);k=a73;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float t;varying vec2 q;varying vec4 k;void main(){float x=q.x,y=abs(q.y),fl=1.+.07*sin(t*71.+k.x*9.)+.05*sin(t*113.+x*17.),n=k.y,s=x*n,f=fract(s),fade=exp(-x*2.6);
    float cell=.30*(1.-.35*x)*(.55+.45*abs(1.-2.*f)),core=smoothstep(cell,cell*.35,y),dia=smoothstep(1.,.0,y/(.30*(1.-abs(2.*fract(s+.5)-1.))+.02))*exp(-pow((fract(s+.5)-.5)*5.,2.));
    float wide=smoothstep(.34+.55*x,0.,y),tail=smoothstep(1.,.45,x);vec3 c=mix(vec3(.30,.55,1.),vec3(1.,.42,.14),smoothstep(.05,.75,x));
    vec3 o=c*wide*fade*.55+mix(vec3(.55,.75,1.),vec3(1.,.62,.30),x)*core*fade*.9+vec3(1.,.90,.74)*dia*exp(-x*2.)*3.4+vec3(.8,.9,1.)*smoothstep(.10,0.,x)*smoothstep(.4,0.,y)*1.6;gl_FragColor=vec4(o*fl*tail*k.z,1.);}`});
   const im=new T.InstancedMesh(ge,m,24),a=new T.InstancedBufferAttribute(new Float32Array(96),4);a.setUsage(T.DynamicDrawUsage);ge.setAttribute('a73',a);im.frustumCulled=false;im.name='jets73';im.renderOrder=6;sc.add(im);J=H73.jets={sc,im,a,x:new T.Vector3(),y:new T.Vector3(),z:new T.Vector3(),m:new T.Matrix4()}}
 const n=Math.min(24,list.length);J.im.count=n;J.im.visible=n>0;J.im.material.uniforms.t.value=reduceMotion?0:t%1000;for(let i=0;i<n;i++){const[px,py,pz,dx,dy,dz,len,wid,cells,gain]=list[i];/* a flat picture that turns around its own axis towards the eye */
  J.x.set(dx,dy,dz).normalize();J.z.set(cam.position.x-px,cam.position.y-py,cam.position.z-pz);J.y.crossVectors(J.z,J.x);if(J.y.lengthSq()<1e-6)J.y.set(0,1,0);J.y.normalize();J.z.crossVectors(J.x,J.y);J.m.makeBasis(J.x.multiplyScalar(len),J.y.multiplyScalar(wid),J.z);J.m.setPosition(px,py,pz);J.im.setMatrixAt(i,J.m);J.a.setXYZW(i,i,cells,gain,0)}J.im.instanceMatrix.needsUpdate=true;J.a.needsUpdate=true}

/* ---------- flight attitude in quaternions: the nose follows the course and the body leans into the turn by the shortest arc, so nothing flips or snaps ---------- */
function flight73(g,sc,cam,dt,t,on){const list=[],T=THREE,q=H73.q||(H73.q={a:new T.Quaternion(),b:new T.Quaternion(),e:new T.Euler(),v:new T.Vector3()});
 for(const e of g.en){if(e.dead||e.type!=='torpedo'&&e.type!=='vex')continue;const o=V3.dyn.get(e);if(!o||!o.visible)continue;let f=H73.fly.get(e);if(!f){f={q:o.quaternion.clone(),vx:e.vx||0,vy:e.vy||0,ax:0,ay:0,up:Math.max(0,(e.seed||0)%1)};H73.fly.set(e,f)}
  const step=Math.max(dt,1/240),k=1-Math.exp(-step*5);f.ax+=(clamp(((e.vx||0)-f.vx)/step,-900,900)-f.ax)*k;f.ay+=(clamp(((e.vy||0)-f.vy)/step,-900,900)-f.ay)*k;f.vx=e.vx||0;f.vy=e.vy||0;const rocket=e.type==='torpedo',c=Math.cos(e.ang||0),s=Math.sin(e.ang||0),side=-f.ax*s+f.ay*c,fwd=(e.vx||0)*c+(e.vy||0)*s;
  if(rocket||!e.st||e.st!=='dazed'){const yaw=rocket?-(e.ang||0):o.rotation.y;q.a.setFromAxisAngle(q.v.set(0,1,0),yaw);q.e.set(clamp(side*(rocket?.0011:.0006),-.55,.55),0,rocket?0:clamp(-fwd*.0009,-.2,.2));q.b.setFromEuler(q.e);q.a.multiply(q.b);if(f.q.dot(q.a)<-1||!f.set){f.q.copy(q.a);f.set=1}f.q.slerp(q.a,1-Math.exp(-dt*(rocket?11:8)));o.quaternion.copy(f.q)}
  if(!on||e.cloak)continue;const r=e.r||16,put=(x,y,z,dx,dy,dz,...r2)=>{q.v.set(x,y,z).applyQuaternion(f.q);const px=o.position.x+q.v.x,py=o.position.y+q.v.y,pz=o.position.z+q.v.z;q.v.set(dx,dy,dz).applyQuaternion(f.q);list.push([px,py,pz,q.v.x,q.v.y,q.v.z,...r2])};
  if(rocket)put(-r*1.1,0,0,-1,0,0,r*6.4,r*1.9,6,1);else if(!o.userData.hum){for(const z of[-1,1])put(-r*.46,-r*.12,z*r*.7,-1,-.06,0,r*2.1,r*.34,6,1)}}
 jets73(sc,cam,list,t)}

/* ---------- switches and per frame ---------- */
const FX73_LIST=[['land73','Eroded land to the horizon','Hills shaped by water, with grass, rock and snow, around the districts'],['ray73','Rayleigh scattering','Blue air: distant land and clear sky take their colour from it'],
 ['crep73','Crepuscular rays','Sun shafts and moving shade through gaps in the clouds'],['room73','Interior mapping','Rooms with depth behind the windows'],['jet73','Shock diamonds','Bright cells in rocket and jet exhaust']];
function horizon73Frame(g,sc,cam,t){const D=fxCity690(g),lv=gfxLevel(),hq=S.set.hq!==false&&lv>=1;if(!V3.t73)V3.t73=t;const dt=clamp(t-V3.t73,0,.1);V3.t73=t;const act=ACTS[g.m.act],clear=!act.dark&&act.base!==3&&!URB_ST['d7'+g.m.id]?.night&&!(city690(g.L&&g.L.urb&&g.L.urb.st)||{}).night,p=terr73(g);
 H73.ray.value=D&&hq&&on70('ray73')?(clear?1:.25):0;H73.sky.value=D&&hq&&clear&&on70('ray73')?1:0;H73.cloud.value=D&&hq&&clear&&on70('crep73')?1:0;H73.tm.value=reduceMotion?0:g.t%3000;H73.room.value=D&&hq&&on70('room73')?1:0;if(!D)return;
 const st=AIR170.street&&AIR170.street.value?AIR170.street.value.x:0;H73.lit.value=clear?.05+.5*st:.42;H73.day.value=clear?1.5:.2;
 const want=!!(p&&hq&&S.set.photo!==false&&on70('land73'));if(want){landLoad73();landBuild73(g,sc)}const l=H73.land;if(l&&l.sc===sc){if(l.mesh)l.mesh.visible=want;if(l.out)l.out.G.visible=want}
 if(V3.dyn)flight73(g,sc,cam,dt,t,hq&&on70('jet73'))}
H73.sky={value:0};
/* sky photo: where the photo shows clear air, its colour moves to that of single Rayleigh scattering for the real sun height */
const SKY73=`if(uSky73>.01){vec3 d73=normalize(ray142),b73=vec3(.046,.108,.265),c73=diffuseColor.rgb;float l73=dot(c73,vec3(.2126,.7152,.0722)),y73=max(d73.y,0.),m73=1./(y73+.09),u73=dot(d73,dir142);
 vec3 s73=(1.-exp(-b73*m73))*exp(-b73*.55/(max(dir142.y,0.)+.09))*(1.+u73*u73);s73*=l73/max(dot(s73,vec3(.2126,.7152,.0722)),1e-4);float w73=smoothstep(.03,.20,c73.b-c73.r)*uSky73;diffuseColor.rgb=mix(c73,s73*(1.06-.20*y73),w73*.55);}`;
if(window.__QA)window.__H73={H:H73,TERR:TERR73,wfc:wfc73,OUT:OUT73,ROOM:ROOM73,height:landH73,list:FX73_LIST};
