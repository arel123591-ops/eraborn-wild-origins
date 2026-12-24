// Mission-owned decoration: load through the bounded queue. No collision or reward changes.
const PROP400=new Set(['column','gate','key','scarab','watch','carbine','crossbow','darts']);
function prop400(parent,name,size,position,rotation=0,onReady){
 if(!PROP400.has(name)||!parent||S.set.batt||S.set.photo===false||gfxLevel()<1||!THREE.GLTFLoader)return;
 const scene=V3.scene;
 assetLoad44('assets/era38/'+name+'.glb',gl=>{
  let root=parent;while(root.parent)root=root.parent;
  if(!scene||V3.scene!==scene||root!==scene||S.set.batt||S.set.photo===false){assetDiscard58(gl);return}
  const T=THREE,model=gl.scene;model.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(model),v=b.getSize(new T.Vector3()),c=b.getCenter(new T.Vector3());
  if(![v.x,v.y,v.z].every(x=>Number.isFinite(x)&&x>0)){assetDiscard58(gl);return}
  const fit=new T.Group();model.position.sub(c);fit.add(model);fit.scale.set(size[0]/v.x,size[1]/v.y,size[2]/v.z);fit.position.set(...position);fit.rotation.y=rotation;
  model.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=true}});fit.userData.prop400=true;parent.add(fit);if(onReady)onReady(fit)
 },undefined,()=>{})
}
// Register a stable anchor synchronously so temporal visibility follows the existing wave items.
function eraProp400(group,name,size,pos){
 const anchor=new THREE.Group();anchor.position.set(...pos);anchor.userData.at=[pos[0],pos[2]];
 group.add(anchor);prop400(anchor,name,size,[0,0,0]);return anchor
}
function freeProps400(root){
 const found=[];root.traverse(o=>{if(o.userData.prop400)found.push(o)});
 for(const o of found){assetDiscard58({scene:o});o.parent?.remove(o)}
}
function film400(m){
 const site=(m?.site||'')+' '+(m?.tf||'')+' '+(m?.name||'');
 return /rome|colosseum|roman/i.test(site)?'rome':/egypt|sphinx|pharaoh|giza/i.test(site)?'egypt':m?.tf?'archive':null
}
function briefFilm400(m){
 const f=film400(m),box=document.querySelector('#brief .actions');if(!f||!box)return;
 const button=document.createElement('button');button.type='button';button.className='btn ghost';button.textContent='Watch mission atmosphere';box.prepend(button);
 button.addEventListener('click',()=>{
  const d=document.getElementById('film400');if(d.open)return;
  const v=d.querySelector('video');v.src='assets/era38/'+f+'.mp4';d.showModal();v.play().catch(()=>{})
  d.onclose=()=>{v.pause();v.removeAttribute('src');v.load();button.focus()}
 })
}
document.getElementById('film400Close').addEventListener('click',()=>document.getElementById('film400').close());

document.addEventListener('visibilitychange',()=>{if(document.hidden){const d=document.getElementById('film400');if(d.open)d.querySelector('video').pause()}});
