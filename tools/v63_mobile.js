/* v63 phones: fewer draw calls. Enemy models, cages and procedural animals are built from dozens of small meshes; every
   mesh is a separate draw call (twice with shadows). v3MergeParts bakes the parts that never move relative to the
   model into one mesh per material. Anything the game animates or toggles keeps its own node: objects referenced from
   the model's userData or from the game entity (parts under such a moving node are merged into one mesh that moves with it), meshes with their own userData, skinned or
   instanced meshes, sprites, and anything hidden at build time. (v3MergeStatic, an older helper, only handles direct
   children of a few models.) */
/* parts that differ only in colour share one material with the colour baked per vertex (same shading otherwise) */
const VCM=new Map();
function vcOK(m,gm){return m.isMeshStandardMaterial&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&!m.map&&!m.emissiveMap&&!m.normalMap&&!m.alphaMap&&!m.roughnessMap&&!m.metalnessMap&&!m.aoMap&&!m.transparent&&!m.vertexColors&&!m.userData.keep&&!gm.attributes.color&&m.side===THREE.FrontSide}
function vcKey(m){const P0=THREE.Material.prototype;const ck=m.customProgramCacheKey!==P0.customProgramCacheKey?m.customProgramCacheKey.call(m):'';return [m.type,m.roughness,m.metalness,m.flatShading,m.envMapIntensity,m.emissive.getHexString(),m.emissiveIntensity,m.opacity,m.wireframe,m.depthWrite,ck,m.onBeforeCompile!==P0.onBeforeCompile?String(m.onBeforeCompile).length:0].join('|')}
function vcMat(m){const k=vcKey(m);let c=VCM.get(k);if(c)return c;c=m.clone();c.color.setRGB(1,1,1);c.vertexColors=true;const P0=THREE.Material.prototype;if(m.onBeforeCompile!==P0.onBeforeCompile)c.onBeforeCompile=m.onBeforeCompile;const pk=m.customProgramCacheKey!==P0.customProgramCacheKey?m.customProgramCacheKey.call(m):'';c.customProgramCacheKey=()=>pk+'|vc';c.userData={...m.userData,vc:true};c.needsUpdate=true;VCM.set(k,c);return c}
function v3MergeParts(root,refs){const T=THREE;if(!root||!root.isObject3D)return root;try{
 const keep=new Set(),seen=new Set();
 const mark=(v,d)=>{if(!v||d>4||typeof v!=='object'||seen.has(v))return;seen.add(v);if(v.isObject3D){keep.add(v);return}
  if(v.isMaterial||v.isTexture||v.isBufferGeometry||v.isColor||v.isVector3||v.isVector2||v.isQuaternion||v.isEuler||v.isMatrix4||ArrayBuffer.isView(v))return;
  if(Array.isArray(v)){for(const x of v)mark(x,d+1);return}if(Object.getPrototypeOf(v)!==Object.prototype)return;for(const k in v)mark(v[k],d+1)};
 const own=o=>o.userData?Object.keys(o.userData).filter(k=>k!=='m0').length:0;
 root.traverse(o=>{if(o!==root&&own(o))keep.add(o);if(o.userData)for(const k in o.userData)mark(o.userData[k],0)});
 for(const r of refs||[])if(r&&typeof r==='object')for(const k in r){const v=r[k];if(v&&typeof v==='object'&&k!=='L'&&k!=='g')mark(v,1)}
 root.updateMatrixWorld(true);
 const groups=new Map();
 root.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!o.visible||Array.isArray(o.material))return;const m=o.material;if(!m||!/^Mesh(Standard|Physical|Lambert|Phong|Basic)Material$/.test(m.type))return;
  const gm=o.geometry;if(!gm||!gm.isBufferGeometry||!gm.attributes.position||Object.keys(gm.morphAttributes||{}).length)return;
  if(keep.has(o)||o.onBeforeRender!==T.Object3D.prototype.onBeforeRender)return;let an=root;for(let p=o.parent;p&&p!==root;p=p.parent){if(!p.visible||p.isBone)return;if(keep.has(p)){an=p;break}}
  const vc=vcOK(m,gm);const sig=['normal','uv','color'].map(a=>gm.attributes[a]?a+gm.attributes[a].itemSize:'-').join(',');const key=an.uuid+'|'+(vc?'vc:'+vcKey(m):m.uuid)+'|'+o.castShadow+o.receiveShadow+'|'+o.renderOrder+'|'+sig;
  let G=groups.get(key);if(!G){groups.set(key,G=[]);G.an=an;G.vc=vc}G.push(o)});
 const v=new T.Vector3(),nm=new T.Matrix3();let merged=0;
 for(const[key,list]of groups){if(list.length<2||Math.abs(list.an.matrixWorld.determinant())<1e-9||list.some(o=>Math.abs(o.matrixWorld.determinant())<1e-12))continue;let nv=0,ni=0;for(const o of list){const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
  const hasN=!!list[0].geometry.attributes.normal,hasU=!!list[0].geometry.attributes.uv,cA=list[0].geometry.attributes.color||(list.vc?{itemSize:3}:null),cs=cA?cA.itemSize:0;
  const P=new Float32Array(nv*3),N=hasN?new Float32Array(nv*3):null,U=hasU?new Float32Array(nv*2):null,C=cA?new Float32Array(nv*cs):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);
  const inv=new T.Matrix4().copy(list.an.matrixWorld).invert();let vo=0,io=0;for(const o of list){const g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,ca=g.attributes.color;const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(M);const flip=M.determinant()<0;
   for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(M);P[(vo+i)*3]=v.x;P[(vo+i)*3+1]=v.y;P[(vo+i)*3+2]=v.z;
    if(N){v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N[(vo+i)*3]=v.x;N[(vo+i)*3+1]=v.y;N[(vo+i)*3+2]=v.z}if(U){U[(vo+i)*2]=ua.getX(i);U[(vo+i)*2+1]=ua.getY(i)}if(C){if(list.vc){const c=o.material.color;C[(vo+i)*3]=c.r;C[(vo+i)*3+1]=c.g;C[(vo+i)*3+2]=c.b}else for(let k=0;k<cs;k++)C[(vo+i)*cs+k]=ca.getComponent?ca.getComponent(i,k):ca.array[i*cs+k]}}
   const n=g.index?g.index.count:pa.count;for(let t=0;t<n;t+=3){const a=g.index?g.index.getX(t):t,b=g.index?g.index.getX(t+1):t+1,c=g.index?g.index.getX(t+2):t+2;I[io++]=vo+a;I[io++]=vo+(flip?c:b);I[io++]=vo+(flip?b:c)}vo+=pa.count}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));if(N)geo.setAttribute('normal',new T.BufferAttribute(N,3));if(U)geo.setAttribute('uv',new T.BufferAttribute(U,2));if(C)geo.setAttribute('color',new T.BufferAttribute(C,cs));geo.setIndex(new T.BufferAttribute(I,1));if(!P.every(Number.isFinite))continue;geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,list.vc?vcMat(list[0].material):list[0].material);mesh.castShadow=list[0].castShadow;mesh.receiveShadow=list[0].receiveShadow;mesh.renderOrder=list[0].renderOrder;mesh.name='merged';if(list.some(o=>o.userData&&o.userData.m0))mesh.userData.m0=mesh.material;list.an.add(mesh);
  for(const o of list)o.parent.remove(o);merged+=list.length-1}
 root.userData.mergedDraws=merged}catch(e){if(window.__QA)console.warn('merge',e)}return root}
{const _en=v3Enemy;v3Enemy=function(e){return v3MergeParts(_en(e),[e])};const _cg=v3Cage;v3Cage=function(){return v3MergeParts(_cg.apply(this,arguments))};const _cr=v3Creature;v3Creature=function(k){return v3MergeParts(_cr(k))}}
