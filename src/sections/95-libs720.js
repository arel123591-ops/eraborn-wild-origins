/* 72.0 — four open libraries, each loaded only when it is needed, from the game's own files (MIT licences beside them):
   Recast Navigation (enemy routes), Jolt Physics (debris of broken cover), Effekseer (two city effects), FastNoise Lite (baked city noise).
   Every one is optional: if WebAssembly is blocked, or a file is missing, the behaviour of 71.0 stays. None of them touches saves, rewards or mission data. */
const LIB72={state:{},wait:{}};
function lib72(name,load){const s=LIB72.state[name];if(s!==undefined)return s||null;LIB72.state[name]=0;
 if(typeof WebAssembly!=='object'||location.protocol==='file:'){LIB72.state[name]=false;return null}
 Promise.resolve().then(load).then(v=>{LIB72.state[name]=v||false},e=>{LIB72.state[name]=false;console.warn('optional library not available: '+name,e&&e.message)});return null}
const url72=p=>new URL('assets/'+p,document.baseURI).href;

/* ---------- Recast: routes for enemy soldiers ----------
   The walkable map is sampled with solidHit, the same test that stops the soldiers, so a route never disagrees with a wall, a door or an era. */
const NAV72={CELL:12,R:13,MS:2.5};
function recast72(){return lib72('recast',async()=>{const[c,g,w]=await Promise.all(['recast-core.js','recast-generators.js','recast-wasm.js'].map(f=>import(url72('vendor/recast/'+f))));await c.init(w.default);return{c,g}})}
function navUse72(g){return!!(g&&g.L&&g.m&&!g.demo&&!g.snipe&&!g.mini&&!g.arena&&!g.fv)}
function navFree72(N){if(!N)return;for(const k of['q','mesh'])if(N[k]){try{N[k].destroy()}catch(_){}N[k]=null}}
function navScan72(g,N){/* one slice of the walkable map */
 const L=g.L,C=NAV72.CELL,end=performance.now()+NAV72.MS;do{const y=(N.row+.5)*C;let run=-1;
  for(let i=0;i<=N.nx;i++){const ok=i<N.nx&&!solidHit(L,(i+.5)*C,y,NAV72.R);if(ok){N.free++;if(run<0)run=i}else if(run>=0){const x0=run*C+1,x1=i*C-1,y0=N.row*C+1,y1=y0+C-2,k=N.pos.length/3;N.pos.push(x0,0,y0,x1,0,y0,x1,0,y1,x0,0,y1);N.idx.push(k,k+2,k+1,k,k+3,k+2);run=-1}}
  if(++N.row>=N.ny)return true}while(performance.now()<end);return false}
function navBuild72(lib,N){if(!N.idx.length)return false;const r=lib.g.generateSoloNavMesh(new Float32Array(N.pos),new Uint32Array(N.idx),{cs:NAV72.CELL,ch:1,walkableSlopeAngle:45,walkableHeight:4,walkableClimb:1,walkableRadius:0,maxEdgeLen:0,maxSimplificationError:.9,minRegionArea:6,mergeRegionArea:20,maxVertsPerPoly:6,detailSampleDist:72,detailSampleMaxError:1});
 N.pos=N.idx=null;if(!r.success)return false;N.mesh=r.navMesh;N.q=new lib.c.NavMeshQuery(r.navMesh);return true}
function navTick72(g){if(!navUse72(g))return;const S7=NAV72.s;
 if(!S7||S7.g!==g){if(S7){navFree72(S7.cur);navFree72(S7.next)}NAV72.s={g,cur:null,next:null,decks:null,era:-1,n:0,id:0,fail:false};return navTick72(g)}
 S7.n=0;if(S7.fail||!g.en.some(e=>e.type==='trooper'&&!e.dead))return;const lib=recast72();if(!lib)return;
 const era=(g.tf&&g.tf.successful)||0;/* cover that breaks only opens space, so the map is rebuilt when something new stands, not on every crate */
 const D=g.L.decks||[],old=S7.old;if(S7.decks!==g.L.decks&&S7.era===era&&old&&!D.some(d=>!old.has(d)))S7.decks=g.L.decks;
 if(S7.decks!==g.L.decks||S7.era!==era){S7.old=new Set(D);if(S7.era!==era){navFree72(S7.cur);S7.cur=null}S7.decks=g.L.decks;S7.era=era;
  S7.next={id:++S7.id,row:0,nx:Math.floor(g.L.w/NAV72.CELL),ny:Math.floor(g.L.h/NAV72.CELL),pos:[],idx:[],free:0}}
 const N=S7.next;if(N&&N.pos&&navScan72(g,N)){S7.next=null;try{if(navBuild72(lib,N)){navFree72(S7.cur);S7.cur=N}else S7.fail=!S7.cur}catch(e){S7.fail=true;reportErr('recast72',e)}}}
/* next corner on the way to (x,y); null when the straight line is right or no route is known */
function route72(g,e,x,y){const S7=NAV72.s,N=S7&&S7.g===g&&S7.cur;if(!N||!N.q||e.boss||!Number.isFinite(x+y))return null;let p=e.nav72;
 if(!p||p.id!==N.id||g.t>=p.next||Math.hypot(x-p.x,y-p.y)>70){if(S7.n<3){S7.n++;const h={x:40,y:20,z:40},r=N.q.computePath({x:e.x,y:0,z:e.y},{x,y:0,z:y},{halfExtents:h});p=e.nav72={id:N.id,x,y,next:g.t+1.3+(Math.abs(e.seed||0)%1)*.6,path:r.success?r.path:[],i:1}}else if(!p||p.id!==N.id)return null}
 const a=p.path;if(a.length<3)return null;while(p.i<a.length-1&&Math.hypot(a[p.i].x-e.x,a[p.i].z-e.y)<20)p.i++;return a[p.i]}
function routeLen72(e){const p=e.nav72;if(!p||p.path.length<3)return 0;let s=0,x=e.x,y=e.y;for(let i=p.i;i<p.path.length;i++){s+=Math.hypot(p.path[i].x-x,p.path[i].z-y);x=p.path[i].x;y=p.path[i].z}return s}
const W72=[0,0];/* unit heading towards (x,y); (ux,uy) is the straight heading and stays the answer without a route */
function walk72(g,e,x,y,ux,uy){const c=route72(g,e,x,y);W72[0]=ux;W72[1]=uy;if(c){const dx=c.x-e.x,dy=c.z-e.y,l=Math.hypot(dx,dy);if(l>1){W72[0]=dx/l;W72[1]=dy/l}}return W72}

/* ---------- Jolt: rigid-body debris of broken cover ----------
   Pictures only: the pieces never block a shot, a soldier or the player, and the old piece count per device stays. 45 game units = 1 m. */
const J72={U:45,w:null,g:null};
function joltUse72(g){return!!(g&&g.physics65&&g.L&&!g.L.carve&&!reduceMotion&&!FXLOW&&!S.set.batt&&!(MOB||I.touch)&&gfxLevel()>=2)}
function jolt72(){return lib72('jolt',async()=>{const J=await(await import(url72('vendor/jolt/jolt-physics.js'))).default(),s=new J.JoltSettings();s.mMaxBodies=512;s.mMaxBodyPairs=2048;s.mMaxContactConstraints=1024;s.mMaxWorkerThreads=0;
 const pair=new J.ObjectLayerPairFilterTable(2);pair.EnableCollision(0,1);pair.EnableCollision(1,1);const BP=[new J.BroadPhaseLayer(0),new J.BroadPhaseLayer(1)],bp=new J.BroadPhaseLayerInterfaceTable(2,2);bp.MapObjectToBroadPhaseLayer(0,BP[0]);bp.MapObjectToBroadPhaseLayer(1,BP[1]);
 s.mObjectLayerPairFilter=pair;s.mBroadPhaseLayerInterface=bp;s.mObjectVsBroadPhaseLayerFilter=new J.ObjectVsBroadPhaseLayerFilterTable(bp,2,pair,2);
 const jolt=new J.JoltInterface(s);J.destroy(s);BP.forEach(b=>J.destroy(b));const W={J,jolt,bi:jolt.GetPhysicsSystem().GetBodyInterface(),still:new Map(),live:new Map(),acc:0,hero:null,v:new J.Vec3(0,0,0),r:new J.RVec3(0,0,0),q:new J.Quat(0,0,0,1)};return W})}
function joltBody72(W,shape,x,y,z,yaw,type,layer,set){const J=W.J;W.r.Set(x,y,z);W.q.Set(0,Math.sin(yaw/2),0,Math.cos(yaw/2));const c=new J.BodyCreationSettings(shape,W.r,W.q,type,layer);if(set)set(c);const b=W.bi.CreateBody(c);J.destroy(c);W.bi.AddBody(b.GetID(),J.EActivation_Activate);return b}
function joltDrop72(W,b){W.bi.RemoveBody(b.GetID());W.bi.DestroyBody(b.GetID())}
function joltBox72(W,x,y,z){W.v.Set(x,y,z);return new W.J.BoxShape(W.v,Math.min(.01,x*.3,y*.3,z*.3))}
function joltReset72(W,g){for(const b of W.still.values())joltDrop72(W,b);for(const b of W.live.values())joltDrop72(W,b);if(W.hero)joltDrop72(W,W.hero);W.still.clear();W.live.clear();W.hero=null;W.acc=0;J72.g=g;const U=J72.U,J=W.J;
 W.still.set('ground',joltBody72(W,joltBox72(W,g.L.w/U/2+20,1,g.L.h/U/2+20),g.L.w/U/2,-1,g.L.h/U/2,0,J.EMotionType_Static,0,c=>{c.mFriction=.8}));
 W.hero=joltBody72(W,new J.CapsuleShape(.45,.36),g.P.x/U,(g.P.z||0)/U+.85,g.P.y/U,0,J.EMotionType_Kinematic,1)}
function joltNear72(W,g,x,y){const U=J72.U,J=W.J,T=J.EMotionType_Static;/* solid things around the break, added once each */
 for(const[k,b]of W.still)if(k!=='ground'&&k.br!==undefined&&!g.L.decks.includes(k)){joltDrop72(W,b);W.still.delete(k)}
 for(const d of g.L.decks||[]){if(W.still.size>220)return;if(W.still.has(d)||d.t1!==undefined||Math.hypot(d.x-x,d.y-y)>d.br+320)continue;const lo=d.bot||0,h=(Math.min(d.top,600)-lo)/2;if(!(h>.5)||d.hw<.5||d.hd<.5)continue;W.still.set(d,joltBody72(W,joltBox72(W,d.hw/U,h/U,d.hd/U),d.x/U,(lo+h)/U,d.y/U,-Math.atan2(d.s,d.c),T,0,c=>{c.mFriction=.7}))}
 for(const k of g.L.rocks||[]){if(W.still.size>220)return;if(W.still.has(k)||k.water||Math.hypot(k.x-x,k.y-y)>k.cr+320)continue;if(!k.mt)rockMeta(g.L,k);const h=Math.min(k.top,220)/2,r=k.tree?k.tr:k.cr;if(h>1&&r>1)W.still.set(k,joltBody72(W,new J.CylinderShape(h/U,r/U,.01),k.x/U,h/U,k.y/U,0,T,0))}}
function joltAdd72(g,s,d,sx,sy){if(!joltUse72(g)||s!==g.physics65)return;const W=jolt72();if(!W)return;if(J72.g!==g)joltReset72(W,g);joltNear72(W,g,d.x,d.y);const U=J72.U,J=W.J;
 for(const p of s.fragments){if(p.j72||p.settled||p.life<p.max*.5)continue;const b=p.kind===1,hx=p.size*.5/U,hy=p.size*(b?.33:.63)*.5/U,hz=p.size*(b?.84:.49)*.5/U;p.j72={x:0,y:0,z:0,w:1};p.life=p.max=9+(p.size%1)*4;
  const o=joltBody72(W,joltBox72(W,hx,hy,hz),p.x/U,Math.max(p.z,p.size*.5)/U,p.y/U,p.rot,J.EMotionType_Dynamic,1,c=>{c.mFriction=b?.75:.6;c.mRestitution=b?.12:.22;c.mAngularDamping=.25});
  W.v.Set(p.vx/U,p.vz/U*.8,p.vy/U);W.bi.SetLinearVelocity(o.GetID(),W.v);W.v.Set(p.vr*.7,p.vr*.4,-p.vr*.6);W.bi.SetAngularVelocity(o.GetID(),W.v);W.live.set(p,o)}}
function joltTick72(g,dt){if(joltUse72(g))jolt72();const W=LIB72.state.jolt;if(!W||J72.g!==g)return;const s=g.physics65,U=J72.U;
 for(const[p,b]of W.live)if(p.life<=0||!s.fragments.includes(p)){joltDrop72(W,b);W.live.delete(p)}
 if(!W.live.size)return;W.acc=Math.min(.05,W.acc+dt);const P=g.P;let n=0;while(W.acc>=1/60){W.acc-=1/60;n++}if(!n)return;
 W.r.Set(P.x/U,(P.z||0)/U+.85,P.y/U);W.q.Set(0,0,0,1);W.bi.MoveKinematic(W.hero.GetID(),W.r,W.q,n/60);W.jolt.Step(n/60,n);
 for(const[p,b]of W.live){const a=b.GetPosition(),q=b.GetRotation();p.x=a.GetX()*U;p.z=a.GetY()*U;p.y=a.GetZ()*U;const o=p.j72;o.x=q.GetX();o.y=q.GetY();o.z=q.GetZ();o.w=q.GetW();p.rot=2*Math.atan2(o.y,o.w)}}
function joltBlast72(g,x,y,rad){const W=LIB72.state.jolt;if(!W||J72.g!==g)return;for(const[p,b]of W.live){const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy);if(d>rad*1.3)continue;const k=5*(1-d/(rad*1.3))+1;W.v.Set(dx/(d||1)*k,k*.8,dy/(d||1)*k);W.bi.ActivateBody(b.GetID());W.bi.AddLinearVelocity(b.GetID(),W.v)}}

/* ---------- FastNoise Lite: baked 3D noise for the city materials (tools/bake_noise.mjs) ---------- */
function noiseTex72(){if(FX70.nt.ask||!V3.r||!V3.r.capabilities.isWebGL2)return;FX70.nt.ask=true;const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=2048;c.height=1024;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,2048,1024).data,N=128,o=new Uint8Array(N*N*N);
  for(let z=0,i=0;z<N;z++){const ox=(z%16)*N,oy=(z>>4)*N;for(let y=0;y<N;y++){let k=((oy+y)*2048+ox)*4;for(let a=0;a<N;a++,i++,k+=4)o[i]=d[k]}}
  const T=THREE,t=new T.DataTexture3D(o,N,N,N);t.format=T.RedFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;FX70.nt.value=t;FX70.nk.value=1}catch(e){reportErr('noise72',e)}};im.src=url72('noise3d.png')}

/* ---------- Effekseer: a light column on an open extraction point, a flash ring on a destroyed machine; cities only ---------- */
const EFK72={fx:{},live:0,q:[]};
function efkUse72(g){return!!(g&&fxCity690(g)&&!g.snipe&&!reduceMotion&&!S.set.flashLo&&!FXLOW&&!S.set.batt&&!(MOB||I.touch)&&gfxLevel()>=2)}
function efk72(){return lib72('effekseer',()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=url72('vendor/effekseer/effekseer.js');s.onerror=()=>no(Error('script'));s.onload=()=>{const E=window.effekseer;if(!E)return no(Error('runtime'));E.initRuntime(url72('vendor/effekseer/effekseer.wasm'),()=>{try{const r=V3.r,rt=r.getRenderTarget(),c=E.createContext();if(!c||!c.init(r.getContext(),{instanceMaxCount:1200,squareMaxCount:2400}))if(!c)return no(Error('context'));c.setRestorationOfStatesFlag(false);
  let left=2;const done=()=>{r.resetState();r.setRenderTarget(rt);if(!--left)ok(c)};for(const k of['Light','ToonHit'])EFK72.fx[k]=c.loadEffect(url72('fx72/'+k+'.efkefc'),1,done,(m,p)=>no(Error(m+' '+p)))}catch(e){no(e)}},no)};document.head.appendChild(s)}))}
function efkPlay72(name,x,y,z,size,tint){if(EFK72.q.length<4)EFK72.q.push([name,x,y,z,size,tint])}
function efkMesh72(sc){let m=EFK72.mesh;if(m&&m.parent===sc)return m;const T=THREE,geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));m=EFK72.mesh=new T.Mesh(geo,new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:0}));m.frustumCulled=false;m.renderOrder=900;m.name='efk72';
 /* drawn inside the main scene pass, so depth, exposure and bloom treat it like everything else */
 m.onAfterRender=(r,scene,cam)=>{const c=LIB72.state.effekseer;if(!c||cam!==V3.cam||scene.overrideMaterial||EFK72.drawn)return;EFK72.drawn=true;const rt=r.getRenderTarget();c.setProjectionMatrix(cam.projectionMatrix.elements);c.setCameraMatrix(cam.matrixWorldInverse.elements);c.draw();r.resetState();r.setRenderTarget(rt)};sc.add(m);return m}
function efkFrame72(g,sc,dt){if(!efkUse72(g)){EFK72.q.length=0;if(EFK72.live>0){EFK72.live=0;const c=LIB72.state.effekseer;if(c)c.stopAll()}if(EFK72.mesh)EFK72.mesh.visible=false;return}
 const c=efk72();if(!c)return;const e=g.ext;if(e&&e.open!==false&&g.P&&!(g.efk72>g.t)&&Math.hypot(e.x-g.P.x,e.y-g.P.y)<1100){g.efk72=g.t+4.5;efkPlay72('Light',e.x,1,e.y,15,[255,226,170,150])}
 for(const[k,x,y,z,s,t]of EFK72.q){const h=c.play(EFK72.fx[k],x,y,z);if(h){h.setScale(s,s,s);if(t&&h.setAllColor)h.setAllColor(...t);EFK72.live=4}}EFK72.q.length=0;const m=efkMesh72(sc);m.visible=EFK72.live>0;EFK72.drawn=false;if(EFK72.live>0){EFK72.live-=dt;c.update(Math.min(3,dt*60))}}
function efkKill72(g,e){if(!efkUse72(g)||e.type==='trooper'||e.friend||e.ally||e.type==='mine'||e.type==='torpedo')return;efkPlay72('ToonHit',e.x,e.type==='drone'?70:Math.max(24,(e.r||20)*1.1),e.y,e.boss?26:11,[255,190,130,230])}
function libs72Frame(g,sc,t){if(!V3.efkT)V3.efkT=t;const dt=clamp(t-V3.efkT,0,.1);V3.efkT=t;if(fxCity690(g))noiseTex72();efkFrame72(g,sc,dt)}
if(window.__QA)window.__LIB72={LIB:LIB72,NAV:NAV72,J:J72,E:EFK72,route:route72,fn:{solidHit,losSee,mkEnemy},use:{nav:navUse72,jolt:joltUse72,efk:efkUse72},play:efkPlay72};
