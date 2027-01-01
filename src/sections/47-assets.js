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
function assetLoad44(url,ok,progress,fail){loader182(THREE);return ASSET44.enqueue((a,b,c)=>new THREE.GLTFLoader().load(url,a,b,c),ok,progress,fail,assetDiscard58)}
function assetMap44(){ASSET44.map();/* raw Three cache is not used as an unbounded second copy */if(THREE.Cache&&THREE.Cache.enabled)THREE.Cache.clear()}
window.ERABORN_ASSETS={snapshot:()=>ASSET44.snapshot()};
/* ---------- 182 mesh quantization: the model files hold 16-bit numbers (tools/quantize182.py). Here they become the usual 32-bit ones again, as a binary glTF, before the loader reads them,
   so nothing behind the loader has to know. Files without extras.q182 pass through untouched ---------- */
function unpack182(json){const Q=json&&json.extras&&json.extras.q182;if(!Q)return null;const src=typeof atob==='function'?Uint8Array.from(atob(json.buffers[0].uri.split(',',2)[1]),c=>c.charCodeAt(0)):new Uint8Array(Buffer.from(json.buffers[0].uri.split(',',2)[1],'base64'));
 let n=0;const at=json.bufferViews.map((v,i)=>{const q=Q[i],l=q?q.c*q.n*4:v.byteLength,o=n;n+=l+3&~3;return[o,l]}),bin=new Uint8Array(n),views=json.bufferViews.map((v,i)=>{const q=Q[i],[o,l]=at[i],s=v.byteOffset||0;
  if(!q)bin.set(src.subarray(s,s+l),o);else{const f=new Float32Array(bin.buffer,o,q.c*q.n),a=q.b===16?new Uint16Array(src.buffer,src.byteOffset+s,f.length):q.b===8?src.subarray(s,s+f.length):null;for(let j=0;j<f.length;j++){const c=j%q.n;f[j]=q.lo[c]+(a?a[j]*q.k[c]:0)}}return Object.assign({},v,{byteOffset:o,byteLength:l})});
 const ex=Object.assign({},json.extras);delete ex.q182;return{json:Object.assign({},json,{extras:ex,bufferViews:views,buffers:[{byteLength:n}]}),bin}}
function glb182(u){const t=new TextEncoder().encode(JSON.stringify(u.json)),jl=t.length+3&~3,b=new ArrayBuffer(28+jl+u.bin.length),d=new DataView(b),a=new Uint8Array(b);d.setUint32(0,0x46546C67,true);d.setUint32(4,2,true);d.setUint32(8,b.byteLength,true);d.setUint32(12,jl,true);d.setUint32(16,0x4E4F534A,true);a.fill(32,20,20+jl);a.set(t,20);d.setUint32(20+jl,u.bin.length,true);d.setUint32(24+jl,0x004E4942,true);a.set(u.bin,28+jl);return b}
function loader182(T){const P=T&&T.GLTFLoader&&T.GLTFLoader.prototype;if(!P||P.q182)return;P.q182=true;const old=P.parse;P.parse=function(data,path,ok,bad){let d=data;try{const txt=typeof data==='string'?data:new Uint8Array(data,0,1)[0]===123?new TextDecoder().decode(data):'';if(txt&&txt.includes('"q182"')){const u=unpack182(JSON.parse(txt));if(u)d=glb182(u)}}catch(e){if(bad){bad(e);return}throw e}return old.call(this,d,path,ok,bad)}}
