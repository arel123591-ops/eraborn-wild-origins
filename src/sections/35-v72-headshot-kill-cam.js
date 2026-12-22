/* ================= v72 headshot kill cam =================
   A round whose crosshair height lands on a soldier's head (3D head bone) is a headshot: double damage and a HEADSHOT tag.
   A lethal headshot (at most every 7 s, setting "Headshot kill cam") plays a slow-motion close-up: time nearly stops, the camera
   chases a rifled bullet with its air trail into the head, the scene drops into an x-ray look, the skull appears with fractures
   spreading from the entry point and bone chips flying out the far side, the camera swings round the head, then time ramps back. */
const KC={on:false};
function hsHeadPos(e,out){const o=V3.dyn&&V3.dyn.get(e);const h=o&&o.userData&&o.userData.hum;if(!h)return null;const S0=h.userData.sold;const hb=S0&&S0.B&&S0.B.head?S0.B.head:h.userData.head;if(!hb)return null;hb.getWorldPosition(out);return{o,h,s:h.userData.s||1}}
function hsIsHead(e,hy){if(!G||!G.v3||hy===undefined)return false;if(!KC.tx)try{kcTex()}catch(_){}const v=KC._v||(KC._v=new THREE.Vector3());const r=hsHeadPos(e,v);if(!r)return false;return hy>v.y-6.5*r.s&&hy<v.y+11*r.s}
function kcScale(){if(!KC.on)return 1;const t=KC.t;return t<.8?.02:t<2.45?.06:lerp(.06,1,clamp((t-2.45)/.45,0,1))}
/* textures made for the kill cam: x-ray skull (front and profile), fracture decals, bone-chip atlas (4x4) */
function kcTex(){if(KC.tx)return KC.tx;const T=THREE,L=new T.TextureLoader(),ld=(f,c)=>{const t=L.load('assets/'+f);if(c)t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
 KC.tx={front:ld('kc_skull_front.webp',1),side:ld('kc_skull_side.webp',1),crack:ld('kc_crack.webp'),crack2:ld('kc_crack2.webp'),chips:ld('kc_chips.webp',1)};return KC.tx}
function kcBuild(){if(KC.root)return;const T=THREE,R=new T.Group(),X=kcTex();KC.root=R;R.visible=false;
 const VS='varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 // dark x-ray wash over the whole frame
 const tq=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{uA:{value:0}},transparent:true,depthTest:false,depthWrite:false,fog:false,vertexShader:VS,fragmentShader:'uniform float uA;varying vec2 vU;void main(){float v=distance(vU,vec2(.5));gl_FragColor=vec4(.008,.03,.06,min(.93,uA*(.82+.75*v)));}'}));tq.frustumCulled=false;tq.renderOrder=900;KC.tint=tq;R.add(tq);
 // x-ray skull: camera-facing card that cross-fades front / profile by view angle; a slow scan line sweeps it
 const sk=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{tF:{value:X.front},tS:{value:X.side},uM:{value:0},uFl:{value:0},uFf:{value:0},uA:{value:0},uT:{value:0},uHot:{value:0},uE:{value:new T.Vector2(.5,.5)}},transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,fog:false,vertexShader:VS,
  fragmentShader:'uniform sampler2D tF,tS;uniform float uM,uFl,uFf,uA,uT,uHot;uniform vec2 uE;varying vec2 vU;void main(){vec2 uf=vec2(mix(vU.x,1.-vU.x,uFf),vU.y),us=vec2(mix(vU.x,1.-vU.x,uFl),vU.y);vec3 c=mix(texture2D(tF,uf).rgb,texture2D(tS,us).rgb,uM);float sc=smoothstep(.06,0.,abs(fract(uT*.55)-vU.y));c*=1.+sc*.45;float h=exp(-distance(vU,uE)*9.)*uHot;c+=vec3(1.,.82,.55)*h*dot(c,vec3(.33))*2.2;gl_FragColor=vec4(c*uA*.62,1.);}'}));
 sk.renderOrder=901;sk.frustumCulled=false;KC.skull=sk;R.add(sk);
 // fracture decals: revealed outward from the entry (and later the exit) point, hot white at the advancing tips
 const crk=(tex,ord)=>{const m=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({uniforms:{tC:{value:tex},uA:{value:0},uP:{value:0},uR:{value:0}},transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,fog:false,vertexShader:VS,
  fragmentShader:'uniform sampler2D tC;uniform float uA,uP,uR;varying vec2 vU;void main(){vec2 d=(vU-.5)*2.;float r=length(d);float a=atan(d.y,d.x);float w=uP*(1.+.18*sin(a*7.)+.1*sin(a*13.+1.3));float k=texture2D(tC,vU).r;float m=smoothstep(w,w-.08,r)*smoothstep(1.,.82,r);float tip=smoothstep(.16,0.,abs(r-w))*step(r,w+.02);vec3 c=mix(vec3(.85,.95,1.),vec3(1.,.86,.62),tip)*k*(m*1.9+tip*3.);float ring=smoothstep(.05,0.,abs(r-uR*1.15))*(1.-uR)*.9;c+=vec3(.85,.95,1.)*ring;gl_FragColor=vec4(c*uA,1.);}'}));m.renderOrder=ord;m.frustumCulled=false;R.add(m);return m};
 KC.crA=crk(X.crack,903);KC.crB=crk(X.crack2,903);
 // impact flash: a soft hot core
 const fc=document.createElement('canvas');fc.width=fc.height=128;const fx=fc.getContext('2d'),fg=fx.createRadialGradient(64,64,0,64,64,64);fg.addColorStop(0,'rgba(255,250,235,1)');fg.addColorStop(.18,'rgba(255,220,170,.75)');fg.addColorStop(.5,'rgba(140,200,255,.18)');fg.addColorStop(1,'rgba(0,0,0,0)');fx.fillStyle=fg;fx.fillRect(0,0,128,128);
 KC.flash=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(fc),transparent:true,blending:T.AdditiveBlending,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));KC.flash.renderOrder=906;R.add(KC.flash);
 // the round: copper jacket, rifling glint and an air-wake trail
 const B=new T.Group();const cu=new T.MeshStandardMaterial({color:v3c('#b8743f'),metalness:.95,roughness:.22,emissive:v3c('#3a1a08')});const body=new T.Mesh(new T.CylinderGeometry(.22,.22,.9,16),cu);body.rotation.z=-Math.PI/2;B.add(body);
 const tip=new T.Mesh(new T.ConeGeometry(.22,.55,16),cu);tip.rotation.z=-Math.PI/2;tip.position.x=.72;B.add(tip);for(const m of[body,tip])m.renderOrder=904;
 const tr=new T.Mesh(new T.CylinderGeometry(.05,.34,14,12,1,true),new T.MeshBasicMaterial({color:0xdfefff,transparent:true,opacity:.22,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));tr.rotation.z=-Math.PI/2;tr.position.x=-7.4;B.add(tr);KC.trail=tr;KC.bullet=B;R.add(B);
 // bone chips: instanced camera-facing cards from the 4x4 atlas, each spinning in screen space
 const N=48,g=new T.InstancedBufferGeometry();const q=new T.PlaneGeometry(1,1);g.index=q.index;g.setAttribute('position',q.attributes.position);g.setAttribute('uv',q.attributes.uv);
 KC.cP=new T.InstancedBufferAttribute(new Float32Array(N*3),3);KC.cS=new T.InstancedBufferAttribute(new Float32Array(N*4),4);KC.cP.setUsage(T.DynamicDrawUsage);KC.cS.setUsage(T.DynamicDrawUsage);g.setAttribute('aP',KC.cP);g.setAttribute('aS',KC.cS);g.instanceCount=0;
 const cm=new T.ShaderMaterial({uniforms:{tA:{value:X.chips},uA:{value:0}},transparent:true,depthTest:false,depthWrite:false,fog:false,
  vertexShader:'attribute vec3 aP;attribute vec4 aS;varying vec2 vU;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(aP,1.);float c=cos(aS.y),s=sin(aS.y);vec2 p=mat2(c,s,-s,c)*position.xy*aS.z;mv.xy+=p;float tx=mod(aS.x,4.),ty=floor(aS.x/4.);vU=(vec2(tx,3.-ty)+uv)/4.;vA=aS.w;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform sampler2D tA;uniform float uA;varying vec2 vU;varying float vA;void main(){vec4 c=texture2D(tA,vU);float a=c.a*vA*uA;if(a<.02)discard;gl_FragColor=vec4(c.rgb*vec3(.78,.9,1.)*.82,a);}'});
 KC.chips=new T.Mesh(g,cm);KC.chips.renderOrder=905;KC.chips.frustumCulled=false;R.add(KC.chips);
 KC.ov=document.createElement('div');KC.ov.id='kcov';KC.ov.innerHTML='<i></i><i></i><b>HEADSHOT</b>';document.body.appendChild(KC.ov)}
function kcStart(e){try{if(!G||!G.v3||!V3.scene||DV.on||S.set.killcam===false||reduceMotion||(window.__QA&&!window.__KC))return;const g=G;if(KC.on||g.t-(KC.last||-99)<7||g.winT>0)return;
 const T=THREE,head=new T.Vector3(),r=hsHeadPos(e,head);if(!r)return;kcBuild();if(KC.root.parent!==V3.scene)V3.scene.add(KC.root);
 const S0=V3.hero&&V3.hero.userData.sold,fp=viewMode()==='fp';const from=new T.Vector3();if(!fp&&S0&&S0.muz)from.copy(S0.muz);else{from.copy(V3.cam.position);from.y-=4}
 const dir=new T.Vector3().subVectors(head,from);const dist=dir.length();if(dist<20)return;dir.multiplyScalar(1/dist);const run=Math.min(dist,190);from.copy(head).addScaledVector(dir,-run);
 const s=r.s,hs=4.3*s,face=r.o.rotation.y||0;KC.root.visible=true;
 const side=new T.Vector3(-dir.z,0,dir.x).normalize();
 const chipL=Array.from({length:48},(_,i)=>{const out=i<34;const v=new T.Vector3().copy(dir).multiplyScalar(out?rnd(16,60):-rnd(6,22)).add(new T.Vector3(rnd(-16,16),rnd(-6,22),rnd(-16,16)));return{v,o:out?1:-1,s:rnd(.5,1.5)*(i<6?1.6:1),tile:i%16,r0:rnd(0,6.28),w:rnd(-9,9),d:rnd(0,.12)}});
 Object.assign(KC,{on:true,t:0,e,head,from,dir,dist:run,side,hs,face,fwd:new T.Vector3(Math.cos(face),0,-Math.sin(face)),last:g.t,cam0:V3.cam.position.clone(),q0:V3.cam.quaternion.clone(),fov0:V3.cam.fov,chipL});
 KC.ov.className='on';document.body.classList.add('kcon');if(PVM&&PVM.g)PVM.g.visible=false;try{A.sfx('snipe')}catch(_){}vib(35)}catch(err){KC.on=false;console.warn('killcam',err)}}
function kcFrame(dtReal){if(!KC.on)return false;const T=THREE,cam=V3.cam;KC.t+=Math.min(dtReal,.05);const t=KC.t,H0=KC.head,D=KC.dir,sd=KC.side,hs=KC.hs;
 if(!V3.scene||KC.root.parent!==V3.scene||!G||mode!=='play'){kcEnd();return false}
 const fly=clamp(t/.8,0,1),fe=1-Math.pow(1-fly,1.6),bp=new T.Vector3().copy(KC.from).addScaledVector(D,KC.dist*fe);
 if(t>.8)bp.copy(H0).addScaledVector(D,-hs*.5+clamp((t-.8)/1.5,0,1)*hs*1.9);
 KC.bullet.position.copy(bp);KC.bullet.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),D);KC.bullet.children[0].rotation.x=t*40;KC.bullet.visible=t<2.3;KC.trail.material.opacity=t<.8?.22:Math.max(0,.22-(t-.8)*.6);
 const xr=t<.7?0:t<.84?(t-.7)/.14:t<2.35?1:Math.max(0,1-(t-2.35)/.35);KC.tint.material.uniforms.uA.value=xr*.95;
 // camera: chase the round, punch in at impact, swing round the head, then glide back to the player
 const want=new T.Vector3(),look=new T.Vector3();
 if(t<.8){want.copy(bp).addScaledVector(D,-13).addScaledVector(sd,4.5);want.y+=2.2;look.copy(bp).addScaledVector(D,12)}
 else{const a=clamp((t-.8)/1.6,0,1),ang=lerp(-.3,1.25,ease76(a)),R=lerp(17,30,ease76(a));want.copy(H0).addScaledVector(D,-Math.cos(ang)*R).addScaledVector(sd,Math.sin(ang)*R);want.y+=lerp(1.2,5,a);look.copy(H0)}
 if(t>.8&&t<1.05&&!reduceMotion&&S.set.shake!==false){const k=(1.05-t)/.25;want.x+=Math.sin((t-.8)*54)*.45*k;want.y+=Math.sin((t-.8)*41)*.4*k}
 cam.position.copy(want);cam.lookAt(look);
 const pin=t<.78?0:t<.9?(t-.78)/.12:t<2.2?1:Math.max(0,1-(t-2.2)/.5);cam.fov=KC.fov0*(1-.26*pin*pin*(3-2*pin));cam.updateProjectionMatrix();
 if(t>2.45){const b=clamp((t-2.45)/.45,0,1),e=ease76(b);cam.position.lerpVectors(want,KC.camN||KC.cam0,e);const q=cam.quaternion.clone();cam.quaternion.copy(q).slerp(KC.qN||KC.q0,e)}
 const cq=cam.quaternion,fw=new T.Vector3(0,0,-1).applyQuaternion(cq),rt=new T.Vector3(1,0,0).applyQuaternion(cq);
 {const tq=KC.tint;tq.position.copy(cam.position).addScaledVector(fw,2);tq.quaternion.copy(cq);tq.scale.set(12,12,1)}
 // skull card: profile when the head is side-on to the camera, front when facing it or away (x-ray reads through)
 const toC=new T.Vector3().subVectors(cam.position,H0);toC.y=0;toC.normalize();const fr=KC.fwd.dot(rt),ff=Math.abs(KC.fwd.dot(toC));const sk=KC.skull,U=sk.material.uniforms;
 sk.position.copy(H0);sk.position.y-=hs*.12;sk.quaternion.copy(cq);sk.scale.setScalar(hs*2.55);U.uM.value=1-THREE.MathUtils.smoothstep(ff,.45,.85);U.uFl.value=fr>0?1:0;U.uFf.value=fr>0?0:1;U.uA.value=xr;U.uT.value=t;
 // entry point on the card (screen-space offset of the wound from the head centre)
 const ent=new T.Vector3().copy(H0).addScaledVector(D,-hs*.62),ex=new T.Vector3().copy(H0).addScaledVector(D,hs*.62);const dv=new T.Vector3().subVectors(ent,sk.position);U.uE.value.set(.5+dv.dot(rt)/(hs*2.55),.5+dv.dot(new T.Vector3(0,1,0).applyQuaternion(cq))/(hs*2.55));U.uHot.value=t<.8?0:Math.max(0,1-(t-.8)/.9);
 const pA=clamp((t-.8)/.55,0,1),pB=clamp((t-.95)/.6,0,1);
 for(const[m,p,pt,sz,pr]of[[KC.crA,ent,pA,hs*1.9,clamp((t-.8)/.35,0,1)],[KC.crB,ex,pB,hs*1.5,clamp((t-.95)/.35,0,1)]]){m.position.copy(p).addScaledVector(fw,-hs*.3);m.quaternion.copy(cq);m.scale.setScalar(sz);const u=m.material.uniforms;u.uA.value=xr*(p===ent?1:.8);u.uP.value=1-Math.pow(1-pt,2.2);u.uR.value=pr}
 KC.flash.position.copy(ent).addScaledVector(fw,-hs*.4);const fl=t<.8?0:Math.max(0,1-(t-.8)/.32);KC.flash.material.opacity=fl;KC.flash.scale.setScalar(hs*(1.2+3.2*(1-fl)));
 // bone chips burst out of the exit wound (a few spit back from the entry), tumbling under gravity in slow time
 let n=0;const P=KC.cP.array,Sa=KC.cS.array;if(t>.82&&t<2.6){for(const c of KC.chipL){const k=Math.max(0,t-.84-c.d)*.6;if(k<=0)continue;const o=c.o>0?ex:ent;const x=o.x+c.v.x*k,y=o.y+c.v.y*k-k*k*14,z=o.z+c.v.z*k;P[n*3]=x;P[n*3+1]=y;P[n*3+2]=z;Sa[n*4]=c.tile;Sa[n*4+1]=c.r0+c.w*k;Sa[n*4+2]=c.s*hs*.42;Sa[n*4+3]=1-clamp((t-2.1)/.5,0,1);n++}}
 KC.chips.geometry.instanceCount=n;KC.cP.needsUpdate=true;KC.cS.needsUpdate=true;KC.chips.material.uniforms.uA.value=Math.min(1,xr*1.3);
 if(t>=2.9){kcEnd();return false}return true}
function kcEnd(){KC.on=false;if(KC.root)KC.root.visible=false;if(KC.tint)KC.tint.material.uniforms.uA.value=0;if(KC.ov)KC.ov.className='';document.body.classList.remove('kcon');if(KC.fov0&&V3.cam){V3.cam.fov=KC.fov0;V3.cam.updateProjectionMatrix()}}
if(window.__QA)window.__KCT={start:e=>kcStart(e),kill:e=>killEnemy(e),KC};if(window.__QA)window.__HSQ={clear:(x0,y0,x1,y1,h)=>{const g=G,n=Math.ceil(hyp(x1-x0,y1-y0)/8);for(let i=1;i<n;i++){const f=i/n;if(shotBlock(g,x0+(x1-x0)*f,y0+(y1-y0)*f,3,h))return false}return lofClear(g,g.P,x1,y1,20)},aim:()=>v3Aim(G),isHead:(e,h)=>hsIsHead(e,h)};
if(window.__QA)window.__DVT={dive:()=>doDive(),DV,banner:n=>killBanner(n),ev:e=>eVert(e)};
if(window.__QA)window.__CUTQ={play:(k)=>playCut(k,()=>{}),get:()=>CUT};
if(window.__QA)window.__FLQ={start:startFlight,get:()=>FLT,render:renderFlight};
/* tracers (enemy rounds, rifle rounds) and foam darts (player) as real projectiles */
function prjInit(sc){const T=THREE;if(V3.prj&&V3.prj.tr.parent===sc)return V3.prj;
 const tg=new T.CylinderGeometry(.45,.12,1,6,1,true);tg.rotateZ(-Math.PI/2);tg.translate(-.5,0,0);
 const tm=new T.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});const tr=new T.InstancedMesh(tg,tm,320);tr.instanceColor=new T.InstancedBufferAttribute(new Float32Array(320*3),3);tr.frustumCulled=false;tr.count=0;tr.renderOrder=4;
 const dg=new T.CylinderGeometry(1,1,8,8,3);dg.rotateZ(-Math.PI/2);const cols=[],p=dg.attributes.position;for(let i=0;i<p.count;i++){const tip=p.getX(i)>2.6;cols.push(tip?.08:1,tip?.35:.48,tip?.95:.08)}dg.setAttribute('color',new T.Float32BufferAttribute(cols,3));
 const dm=new T.MeshStandardMaterial({vertexColors:true,roughness:.75,metalness:0});const dr=new T.InstancedMesh(dg,dm,240);dr.frustumCulled=false;dr.count=0;dr.castShadow=false;
 sc.add(tr,dr);V3.prj={tr,dr,m:new T.Matrix4(),q:new T.Quaternion(),p:new T.Vector3(),s:new T.Vector3(),y:new T.Vector3(0,1,0),c:new T.Color()};return V3.prj}
function prjPos(v,b,spd,trAt){const trN=Number.isFinite(b.td)?b.td:Math.max(0,((b.l0||b.life)-b.life)*spd),tr=trAt!=null?trAt:trN,bk=(tr-trN)/(spd||1),k=clamp(1-tr/(b.cd||110),0,1);let y=b.h??40;if(b.hv1!==undefined&&b.hd)y=lerp(y,b.hv1,clamp(tr/b.hd,0,1.4));if(Number.isFinite(b.visualH))y+=(b.visualH-(b.h??40))*k;v.set(b.x+b.vx*bk+(b.ox||0)*k,Math.max(3,y),b.y+b.vy*bk+(b.oy||0)*k)}
function prjFrame(g,sc,lb,col){const P=prjInit(sc);gfInit(sc);let nt=0,nd=0;const big=GF.big77,cur=GF.next77;big.length=0;cur.clear();
 for(const b of g.bl){const spd=Math.hypot(b.vx,b.vy),ang=Math.atan2(b.vy,b.vx);
  if(!b.f&&(b.r||6)<=8&&!b.split&&spd>40){if(nt>=320){big.push(b);continue}P.p.set(b.x,b.h??34,b.y);P.q.setFromAxisAngle(P.y,-ang);P.s.set(Math.min(46,spd*.05+10),1.1,1.1);P.m.compose(P.p,P.q,P.s);P.tr.setMatrixAt(nt,P.m);P.c.set(b.col&&b.col!=='#ff3d6e'?b.col:'#ffcf7a').convertSRGBToLinear();P.tr.setColorAt(nt,P.c);nt++;gfGlow(P.p,P.q,Math.min(46,spd*.05+10),1.1,.34,.1,.04);continue}
  if(b.f&&b.rifle){if(nt>=320){big.push(b);continue}const ln=tracerSeg573(P,b,spd,ang,Math.min(90,spd*.06+22)),nk=gfNear(P.p)*.65;P.s.set(ln,nk,nk);P.m.compose(P.p,P.q,P.s);P.tr.setMatrixAt(nt,P.m);P.c.setRGB(1.5,1.4,1.2);P.tr.setColorAt(nt,P.c);nt++;gfGlow(P.p,P.q,ln,1.3,.3,.15,.05,!!b.visualStart);track74(cur,b,P.p);continue}
  if(b.f&&!b.gren&&(b.r||6)<=9){if(nt>=320){big.push(b);continue}const pel=(b.r||6)<6,ln=tracerSeg573(P,b,spd,ang,Math.min(pel?40:70,spd*(pel?.04:.06)+(pel?10:18))),rd=(pel?.4:.55)*gfNear(P.p);P.s.set(ln,rd,rd);P.m.compose(P.p,P.q,P.s);P.tr.setMatrixAt(nt,P.m);P.c.setRGB(1.5,1.3,1);P.tr.setColorAt(nt,P.c);nt++;gfGlow(P.p,P.q,ln,pel?.8:1.1,.3,.12,.03,!!b.visualStart);track74(cur,b,P.p);continue}
   if(b.f&&b.gren){prjPos(P.p,b,spd);gfGrenade(b,P.p,spd);continue}
  big.push(b)}
 for(const[b,v]of GF.prev)if(!b.resolved240&&!cur.has(b)&&!(v[3]<.03&&!v[4]))gfImpact(v[0],v[1],v[2],b.rifle?9:5,1);GF.next77=GF.prev;GF.prev=cur;
 P.tr.count=nt;P.dr.count=nd;P.tr.instanceMatrix.needsUpdate=true;if(P.tr.instanceColor)P.tr.instanceColor.needsUpdate=true;P.dr.instanceMatrix.needsUpdate=true;
 for(const b of big){const c=col(b.f?(b.rifle?'#3ff0ff':(b.col||'#ffb25c')):(b.col||'#ff3d6e'));lb.push([b.x,b.f?40:34,b.y,c])}}
/* ---------- landmark 3D ---------- */
function v3Decal(sc,lm){const s=lmSprite(lm.type);if(!s)return;const T=THREE;const tx=new T.CanvasTexture(s.c);tx.encoding=T.sRGBEncoding;tx.anisotropy=v3Aniso();const m=new T.Mesh(new T.PlaneGeometry(s.w,s.h),new T.MeshLambertMaterial({map:tx,transparent:true,alphaTest:.03,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.x=-Math.PI/2;m.position.set(lm.x,.8,lm.y);m.receiveShadow=true;m.renderOrder=1;sc.add(m)}
