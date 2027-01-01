/* ================= 182.0: less work per picture =================
   Occlusion culling, part culling (level of detail), billboard impostors, baked sky light for phones, the trim sheet, record pooling and a calculated street echo.
   Nothing here changes the game itself: groups are hidden only while the picture is drawn and shown again right after it (speed182 ... free182), so aim, AI and hits never see a difference. */
const SP182={info:new WeakMap(),hid:[],parts:[],walls:[],wl:null,wn:-1,n:0,st:{seen:0,occ:0,imp:0,lod:0,cap:0},sun:null,bb:null,rt:null,cam:null,slots:[],lit:-99,sc:null};
/* ---------- occluders: the real wall pieces of the city blocks, so a doorway stays an opening ---------- */
function walls182(g){const Q=SP182,L=g.L;if(!L||!L.decks||!L.urb||!L.urb.bld){Q.wl=null;return Q.walls=[]}if(Q.wl===L&&Q.wn===L.decks.length)return Q.walls;Q.wl=L;Q.wn=L.decks.length;const W=Q.walls=[];
 for(const d of L.decks){if(!d.wall||!d.solid||!d.abs||d.tf||d.top<1e5||Math.abs(d.s)>.001)continue;let b=null;for(const q of L.urb.bld)if(d.x>=q.x0-2&&d.x<=q.x1+2&&d.y>=q.y0-2&&d.y<=q.y1+2){b=q;break}if(b)W.push([d.x-d.hw,d.y-d.hd,d.x+d.hw,d.y+d.hd,b.fl*U_FL])}return W}
/* the wall that stands between two points, or -1. `hint` is the wall that did it last time */
function wall182(W,ax,ay,az,bx,by,bz,hint){const dx=bx-ax,dy=by-ay,dz=bz-az,hit=w=>{let a=0,b=.985;
  for(let k=0;k<3;k++){const o=k===0?ax:k===1?ay:az,d=k===0?dx:k===1?dy:dz,lo=k===0?w[0]:k===1?-1:w[1],hi=k===0?w[2]:k===1?w[4]:w[3];if(d<1e-6&&d>-1e-6){if(o<lo||o>hi)return false;continue}let p=(lo-o)/d,q=(hi-o)/d;if(p>q){const s=p;p=q;q=s}if(p>a)a=p;if(q<b)b=q;if(a>b)return false}return true};
 if(hint>=0&&hint<W.length&&hit(W[hint]))return hint;for(let i=0;i<W.length;i++)if(hit(W[i]))return i;return-1}
/* size of a group, and what is in it. Measured again now and then, because models arrive later and limbs move */
function info182(o){const Q=SP182;let q=Q.info.get(o);if(q&&Q.n<q.next)return q;if(!q)Q.info.set(o,q={vis:true,h:new Int16Array(16).fill(-1),slot:null});q.next=Q.n+70+(Q.n*7)%40;q.ok=true;q.flat=true;q.m=[];let R=0,top=0,bot=0;o.updateMatrixWorld(true);const e=o.matrixWorld.elements,ox=e[12],oy=e[13],oz=e[14],c=info182.c||(info182.c=new THREE.Vector3());
 o.traverse(m=>{if(m.isLight)q.ok=false;else if(m.isSprite||m.isPoints||m.isLine||m.isInstancedMesh)q.flat=false;if(!m.isMesh||!m.geometry||!m.geometry.attributes||!m.geometry.attributes.position)return;for(const t of Array.isArray(m.material)?m.material:[m.material])if(!t||t.depthTest===false)q.ok=false;
  const g=m.geometry;if(!g.boundingSphere)g.computeBoundingSphere();if(!g.boundingSphere||!(g.boundingSphere.radius<1e5)){q.ok=false;return}c.copy(g.boundingSphere.center).applyMatrix4(m.matrixWorld);const r=g.boundingSphere.radius*m.matrixWorld.getMaxScaleOnAxis();R=Math.max(R,Math.hypot(c.x-ox,c.z-oz)+r);top=Math.max(top,c.y-oy+r);bot=Math.min(bot,c.y-oy-r);/* only a part without children may be left out alone; a skinned body is as big as its skeleton, not as its stored shape */q.m.push([m,m.isSkinnedMesh||m.children.length?0:g.boundingSphere.radius])});
 if(q.m.some(w=>w[0].isSkinnedMesh)){R=Math.max(R,30);top=Math.max(top,74)}q.sc=o.scale.x;q.R=R;q.top=top;q.bot=bot;if(!(R<110)||!(top<220)||!q.m.length)q.ok=false;return q}
/* every sampled line to the group, and to the end of its shadow, must be stopped by a wall */
function hidden182(W,q,cx,cy,cz,x,y,z,sun,cast){const dx=x-cx,dz=z-cz,l=Math.hypot(dx,dz)||1,sx=-dz/l*q.R*1.15,sz=dx/l*q.R*1.15,t=y+q.top,b=Math.max(3,y+q.bot);let n=0;
 const see=(px,py,pz)=>{const k=wall182(W,cx,cy,cz,px,py,pz,q.h[n]);q.h[n++]=k;return k<0};
 for(let i=-2;i<=2;i++){if(see(x+sx*i/2,t,z+sz*i/2)||see(x+sx*i/2,b,z+sz*i/2))return false}
 if(cast&&sun){const k=Math.min(280,(t)/Math.max(.2,sun.y)),ex=x-sun.x*k,ez=z-sun.z*k;if(see(ex,2,ez)||see(ex+sx,2,ez+sz)||see(ex-sx,2,ez-sz)||see((x+ex)/2,2,(z+ez)/2))return false}return true}
/* ---------- the pass before the picture ---------- */
function speed182(g,sc,cam){const Q=SP182,S0=Q.st,V=V3;free182();Q.n++;S0.seen=S0.occ=S0.imp=S0.lod=0;if(!g||!V.dyn||S.set.speed182===false||V.warmN>0||g.snipe||KC.on||DV.on)return;
 const W=walls182(g),p=cam.position,H=V.r.domElement.height||720,k=H/(2*Math.tan(cam.fov*Math.PI/360)),lv=gfxLevel(),lim=lv<2?26:lv<3?21:16;if(Q.sc!==sc){Q.sc=sc;Q.sun=null;Q.lit=-99;for(const s of Q.slots)s.o=null;sc.traverse(o=>{if(o.isDirectionalLight&&o.castShadow&&!Q.sun)Q.sun=o})}
 let sun=null;if(Q.sun){sun=(speed182.v||(speed182.v=new THREE.Vector3())).copy(Q.sun.position).sub(Q.sun.target.position).normalize();if(!(sun.y>.05))sun=null}const shade=V.r.shadowMap.enabled&&!!Q.sun&&Q.sun.castShadow;
 const want=[];const dir=speed182.d||(speed182.d=new THREE.Vector3());cam.getWorldDirection(dir);
 /* a camera that touches a wall sees past it: that wall hides nothing */const near=W.length?W.filter(w=>!(p.x>w[0]-9&&p.x<w[2]+9&&p.z>w[1]-9&&p.z<w[3]+9)):W,free=near.length===W.length?W:near;
 const one=(e,o)=>{if(!o||!o.visible||!o.traverse||o.parent!==sc||e&&e.boss)return;const q=info182(o);if(!q.ok||o.scale.x<.95*q.sc)return;S0.seen++;const x=o.position.x,y=o.position.y,z=o.position.z,dx=x-p.x,dy=y+q.top*.5-p.y,dz=z-p.z,D=Math.hypot(dx,dy,dz);if(D<230)return;const cast=shade&&!o.userData.far167&&D<1500;
  if(W.length){/* a group that is hidden is checked in every picture, one in sight now and then */if(!q.vis||(Q.n+(o.id||0))%4===0)q.vis=!hidden182(free,q,p.x,p.y,p.z,x,y,z,sun,cast);if(!q.vis){o.visible=false;Q.hid.push(o);S0.occ+=q.m.length;return}}
  const px=q.R/D*k;if(dx*dir.x+dy*dir.y+dz*dir.z<-q.R-40)return;
  if(px<lim&&D>520&&q.flat&&q.m.length>3&&!cast)want.push([o,q,D]);
  else for(const[m,r]of q.m)if(r&&m.visible&&r*m.matrixWorld.getMaxScaleOnAxis()/D*k<.8){m.visible=false;Q.parts.push(m);S0.lod++}};
 for(const[e,o]of V.dyn)one(e&&typeof e==='object'?e:null,o);if(V.herd)for(const o of V.herd)one(null,o);
 if(want.length||Q.bb)try{impost182(sc,cam,want,lv)}catch(e){Q.fail=1;if(Q.bb)Q.bb.visible=false;reportErr('impost182',e)}}
function free182(){const Q=SP182;for(const o of Q.hid)o.visible=true;for(const m of Q.parts)m.visible=true;Q.hid.length=Q.parts.length=0;if(Q.bb)Q.bb.visible=false}
/* ---------- impostors: a small distant group is photographed from the player's own eye point and then drawn as one flat picture in a shared call.
   Same eye point means same light, same fog and same angle; the photo is taken again every few pictures ---------- */
const IMP182={n:8,px:64};
function impost182(sc,cam,want,lv){const Q=SP182,T=THREE,r=V3.r,N=IMP182.n*IMP182.n;if(Q.fail||!r.capabilities.isWebGL2)return;
 const ref=V3.comp&&V3.comp.renderTarget1&&V3.comp.renderTarget1.texture,type=ref?ref.type:T.UnsignedByteType,enc=ref?ref.encoding:r.outputEncoding;
 if(!Q.rt||Q.rt.texture.type!==type||Q.rt.texture.encoding!==enc){if(Q.rt)Q.rt.dispose();const s=IMP182.n*IMP182.px;Q.rt=new T.WebGLRenderTarget(s,s,{type,encoding:enc,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false});Q.slots=Array.from({length:N},(_,i)=>({i,o:null,at:-99}));Q.cam=new T.PerspectiveCamera(10,1,1,16000);Q.cam.layers.set(5);if(Q.mat)Q.mat.uniforms.t.value=Q.rt.texture}
 if(!Q.mat)Q.mat=new T.ShaderMaterial({uniforms:{t:{value:Q.rt.texture}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D t;varying vec2 q;void main(){vec4 c=texture2D(t,q);if(c.a<.45)discard;gl_FragColor=vec4(c.rgb/c.a,1.);}',side:T.DoubleSide,toneMapped:false,fog:false});
 if(!Q.bb||Q.bb.parent!==sc){const g=new T.BufferGeometry(),ix=[];for(let i=0;i<N;i++)ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*12),3).setUsage(T.DynamicDrawUsage));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(N*8),2).setUsage(T.DynamicDrawUsage));g.setIndex(ix);Q.bb=new T.Mesh(g,Q.mat);Q.bb.name='impostors182';Q.bb.frustumCulled=false;Q.bb.visible=false;sc.add(Q.bb)}
 const P=Q.bb.geometry.attributes.position,U=Q.bb.geometry.attributes.uv,A=impost182.a||(impost182.a={c:new T.Vector3(),f:new T.Vector3(),u:new T.Vector3(),s:new T.Vector3()}),todo=[];let n=0;
 const live=new Set(want.map(w=>w[0]));for(const s of Q.slots)if(s.o&&!live.has(s.o)){const q=Q.info.get(s.o);if(q)q.slot=null;s.o=null;s.at=-99}
 for(const w of want){const[o,q]=w;let s=q.slot;if(!s||s.o!==o){s=Q.slots.find(s=>!s.o);if(!s)continue;s.o=o;s.at=-99;q.slot=s}const age=Q.n-s.at;if(age>9)todo.push([age,w,s])}
 todo.sort((a,b)=>b[0]-a[0]);const cap=lv<2?1:2;if(todo.length)shoot182(sc,cam,todo.slice(0,cap),A);
 for(const[o,q]of want){const s=q.slot;if(!s||s.at<0||s.o!==o)continue;/* hide the parts, draw the photo */const c=A.c.set(o.position.x,o.position.y+(q.top+q.bot)/2,o.position.z),R=Math.max(q.R,(q.top-q.bot)/2);A.f.copy(c).sub(cam.position);const D=A.f.length();A.f.multiplyScalar(1/D);A.s.set(-A.f.z,0,A.f.x).normalize();A.u.crossVectors(A.s,A.f);
  /* a little in front of the middle, so that the ground does not cut it */const d=D-R*.5,h=d*Math.tan(Math.asin(Math.min(.9,R*1.04/D)));c.copy(cam.position).addScaledVector(A.f,d);
  for(let i=0;i<4;i++){const a=i===0||i===3?-1:1,b=i<2?-1:1;P.setXYZ(n*4+i,c.x+(A.s.x*a+A.u.x*b)*h,c.y+(A.s.y*a+A.u.y*b)*h,c.z+(A.s.z*a+A.u.z*b)*h);U.setXY(n*4+i,(s.i%IMP182.n+(a+1)/2)/IMP182.n,(Math.floor(s.i/IMP182.n)+(b+1)/2)/IMP182.n)}
  o.visible=false;Q.hid.push(o);n++;Q.st.imp+=q.m.length}
 Q.bb.geometry.setDrawRange(0,n*6);P.needsUpdate=U.needsUpdate=n>0;Q.drawn=n}
function shoot182(sc,cam,list,A){const Q=SP182,r=V3.r,C=Q.cam,T=THREE;if(Q.n-Q.lit>40){Q.lit=Q.n;sc.traverse(o=>{if(o.isLight)o.layers.enable(5)})}
 const old={rt:r.getRenderTarget(),bg:sc.background,ac:r.autoClear,au:sc.autoUpdate,sa:r.shadowMap.autoUpdate,sn:r.shadowMap.needsUpdate,a:r.getClearAlpha(),c:r.getClearColor(shoot182.c||(shoot182.c=new T.Color())).getHex(),ov:sc.overrideMaterial};
 try{sc.background=null;sc.overrideMaterial=null;sc.autoUpdate=false;r.autoClear=true;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=false;r.setClearColor(0,0);Q.rt.scissorTest=true;
  for(const[,w,s]of list){const[o,q]=w,c=A.c.set(o.position.x,o.position.y+(q.top+q.bot)/2,o.position.z),R=Math.max(q.R,(q.top-q.bot)/2),D=c.distanceTo(cam.position),x=s.i%IMP182.n*IMP182.px,y=Math.floor(s.i/IMP182.n)*IMP182.px;C.position.copy(cam.position);C.up.set(0,1,0);C.lookAt(c);C.fov=2*Math.asin(Math.min(.9,R*1.04/D))*180/Math.PI;C.near=Math.max(1,D-R*1.6);C.far=D+R*1.6;C.updateProjectionMatrix();C.updateMatrixWorld(true);
   o.updateMatrixWorld(true);for(const[m]of q.m)m.layers.enable(5);Q.rt.viewport.set(x,y,IMP182.px,IMP182.px);Q.rt.scissor.set(x,y,IMP182.px,IMP182.px);r.setRenderTarget(Q.rt);try{r.render(sc,C)}finally{for(const[m]of q.m)m.layers.disable(5)}s.at=Q.n;Q.st.cap++}
 }finally{sc.background=old.bg;sc.overrideMaterial=old.ov;sc.autoUpdate=old.au;r.autoClear=old.ac;r.shadowMap.autoUpdate=old.sa;r.shadowMap.needsUpdate=old.sn;r.setClearColor(old.c,old.a);r.setRenderTarget(old.rt)}}
/* the photos belong to the final picture only, not to the depth and mirror passes before it */
function show182(){const Q=SP182;if(Q.bb&&Q.drawn&&Q.st.imp)Q.bb.visible=true}

/* ---------- baked sky light: how much open sky a point of the street sees, worked out once while the level is built and stored in the vertex colours.
   For the levels without the traced light of 152 (phones, low): it costs nothing per picture ---------- */
const SKY182=/^(fac_|walk$|trim$|sheet182$|roof$|tile$)/;/* walls and ground only: signs and lamps keep their light */
function bake182(U,lv,city){if(!city||lv>=2||!U||!U.bld)return null;const B=U.bld.map(b=>[b.x0,b.y0,b.x1,b.y1,b.fl*U_FL]),memo=new Map(),dirs=[...Array(8)].map((_,i)=>[Math.cos(i*Math.PI/4+.2),Math.sin(i*Math.PI/4+.2)]);
 return(v,n)=>{const x=v[0]+n[0]*6,y=v[1],z=v[2]+n[2]*6,key=(x/12|0)+','+(y/24|0)+','+(z/12|0)+','+n[0]+','+n[2];let s=memo.get(key);if(s!==undefined)return s;if(B.some(b=>x>b[0]&&x<b[2]&&z>b[1]&&z<b[3]&&y<b[4]-2)){memo.set(key,1);return 1}
  let sum=0,w=0;for(const[dx,dz]of dirs){const f=n[1]>.5?1:dx*n[0]+dz*n[2];if(f<=.05)continue;w+=f;let tan=0;for(const b of B){if(b[4]<=y)continue;let a=0,e=1100;for(let k=0;k<2;k++){const o=k?z:x,d=k?dz:dx;let p=(b[k]-o)/d,q=(b[k+2]-o)/d;if(p>q){const t=p;p=q;q=t}a=Math.max(a,p);e=Math.min(e,q)}if(a<=e&&a>0)tan=Math.max(tan,(b[4]-y)/a)}sum+=f*(1-tan/Math.sqrt(1+tan*tan))}
  s=w?.66+.36*Math.sqrt(sum/w):1;memo.set(key,s);return s}}

/* ---------- the trim sheet: window frames, sills, lintels and ledges of the cities share one picture with four strips (painted wood, stone moulding, plain render, painted iron) ---------- */
const TRIM182={rows:{frame:[.755,.995],trim:[.505,.745]},tint:{frame:[.847,.831,.776],trim:[.812,.792,.753]}};
/* one box of a facade: the strip runs along the longer side, its profile across the shorter one */
function strip182(quad,k,x0,y0,z0,x1,y1,z1){const[v0,v1]=TRIM182.rows[k],X=x1-x0,Y=y1-y0,Z=z1-z0,up=Y>Math.max(X,Z),U=128;
 const face=(a,b,c,d,n,len,hgt,at,tall)=>{/* a..b runs along the wall, b..c goes up */if(tall){const s=y0/U,e=y1/U;quad('sheet182',a,b,c,d,n,[s,v0],[s,v1],[e,v1],[e,v0])}else{const s=at/U,e=(at+len)/U;quad('sheet182',a,b,c,d,n,[s,v0],[e,v0],[e,v1],[s,v1])}};
 face([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1],X,Y,x0,up);face([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1],X,Y,x0,up);face([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],Z,Y,z0,up);face([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],Z,Y,z0,up);
 const along=X>=Z;quad('sheet182',[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0],...(along?[[x0/U,v0],[x1/U,v0],[x1/U,v1],[x0/U,v1]]:[[z1/U,v0],[z1/U,v1],[z0/U,v1],[z0/U,v0]]))}

/* ---------- pooling: the points of bullets, sparks and smoke use the same records in every picture instead of thousands of new ones ---------- */
const PT182={a:[],n:0};
function rec182(x,y,z,c,k){const P=PT182;let r=P.a[P.n];if(!r)r=P.a[P.n]=[0,0,0,null,1];P.n++;r[0]=x;r[1]=y;r[2]=z;r[3]=c;r[4]=k===undefined?1:k;return r}

/* ---------- audio synthesis: the echo of a street, calculated instead of recorded: six early reflections from the walls and a short, darkening tail ---------- */
function echo182(rate,rnd){const n=Math.floor(rate*.95),out=[new Float32Array(n),new Float32Array(n)];[[.021,.5,0],[.034,.42,1],[.052,.33,0],[.071,.27,1],[.098,.2,0],[.131,.15,1]].forEach(([t,a,c])=>{const i=Math.floor(t*rate);for(let j=0;j<40&&i+j<n;j++){const q=a*(1-j/40)*(rnd()*2-1);out[c][i+j]+=q;out[1-c][i+j]+=q*.35}});
 for(const d of out){let lp=0;for(let i=Math.floor(rate*.03);i<n;i++){const t=i/rate,k=.55-.42*Math.min(1,t/.7);lp+=(rnd()*2-1-lp)*k;d[i]+=lp*.16*Math.exp(-t*6.4)*(1-i/n)}}return out}
/* wet share: only in city streets, a little more indoors; never on phones */
function wet182(g,inside){return!g||MOB||S.set.echo182===false||typeof fxCity690!=='function'||!fxCity690(g)?0:inside?.34:.2}
function room182(a,g){const c=a&&a.ctx;if(!c||!a.fxBus||!c.createConvolver)return;const w=wet182(g,typeof V3!=='undefined'&&V3.inDark>.5);if(a.echoOf182!==a.fxBus){if(!w)return;const ir=echo182(c.sampleRate,Math.random),b=c.createBuffer(2,ir[0].length,c.sampleRate);b.getChannelData(0).set(ir[0]);b.getChannelData(1).set(ir[1]);const v=c.createConvolver(),q=c.createGain();v.buffer=b;q.gain.value=0;a.fxBus.connect(v);v.connect(q);q.connect(a.master);a.echoOf182=a.fxBus;a.echo182=q}
 if(a.echoW182!==w){a.echoW182=w;a.echo182.gain.setTargetAtTime(w,c.currentTime,.35)}}
if(window.__QA)window.__SP182={SP182,walls182,wall182,hidden182,info182,bake182,echo182,wet182,rec182,PT182,IMP182};
