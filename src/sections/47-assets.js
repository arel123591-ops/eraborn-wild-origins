/* 5.8: bounded decode queue and abandoned work. GLTFLoader r128 cannot be aborted
   reliably; allow at most 2 active and 4 total outstanding requests (including late ones). */
const ASSET44=(()=>{
 const queue=[];let active=0,detached=0,done=0,failed=0,peak=0,maps=0,timeouts=0,queueTimeouts=0;
 const call=(cb,value)=>{if(cb)try{cb(value)}catch(e){console.warn('Asset callback failed',e)}};
 const stop=id=>{if(id&&typeof clearTimeout==='function')clearTimeout(id)};
 function pump(){while(active<2&&active+detached<4&&queue.length){
  const job=queue.shift();stop(job.waitTimer);active++;peak=Math.max(peak,active);
  job.state='active';let timer=0;
  const finish=(ok,value)=>{
   if(job.state==='timedout'){job.state='finished';detached--;if(ok)call(job.discard,value);pump();return}
   if(job.state!=='active')return;
   job.state='finished';stop(timer);active--;if(ok)done++;else failed++;
   call(ok?job.ok:job.fail,value);pump();
  };
  if(typeof setTimeout==='function')timer=setTimeout(()=>{
   if(job.state!=='active')return;
   job.state='timedout';active--;detached++;timeouts++;failed++;
   call(job.fail,new Error("Asset load timeout"));pump();
  },60000);
  try{job.start(v=>finish(true,v),v=>{if(job.state==='active')call(job.progress,v)},e=>finish(false,e))}catch(e){finish(false,e)}
 }}
 return {enqueue(start,ok,progress,fail,discard){
  if(queue.length>=64){failed++;call(fail,new Error("Asset queue full"));return false}
  const job={start,ok,progress,fail,discard,state:'queued',waitTimer:0};queue.push(job);pump();
  if(job.state==='queued'&&typeof setTimeout==='function')job.waitTimer=setTimeout(()=>{
   if(job.state!=='queued')return;const i=queue.indexOf(job);if(i<0)return;
   queue.splice(i,1);job.state='finished';queueTimeouts++;failed++;call(job.fail,new Error("Asset queue timeout"));pump()
  },180000);
  return true
 },map(){maps++},snapshot(){return {active,queued:queue.length,done,failed,peak,maps,detached,timeouts,queueTimeouts}}};
})();
/* Release independent resources from a GLTF result that arrived after its deadline.
   Do not close ImageBitmaps: loaders may share CPU image data. */
function assetDiscard58(gl){
 const resources=new Set(),textures=new Set();
 const visit=o=>{if(o.geometry)resources.add(o.geometry);if(o.skeleton)resources.add(o.skeleton);
  for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m){resources.add(m);for(const k of Object.keys(m)){const v=m[k];if(v&&v.isTexture)textures.add(v)}}
 };
 for(const sc of new Set([gl?.scene,...(gl?.scenes||[])]))if(sc?.traverse)sc.traverse(visit);
 for(const r of [...resources,...textures])try{r.dispose?.()}catch(e){console.warn('Late asset disposal failed',e)}
}
function assetLoad44(url,ok,progress,fail){return ASSET44.enqueue((a,b,c)=>new THREE.GLTFLoader().load(url,a,b,c),ok,progress,fail,assetDiscard58)}
function assetMap44(){ASSET44.map();/* raw Three cache is not used as an unbounded second copy */if(THREE.Cache&&THREE.Cache.enabled)THREE.Cache.clear()}
window.ERABORN_ASSETS={snapshot:()=>ASSET44.snapshot()};
