/* 4.4: bounded model decode concurrency; preserve independent GLTF instances. */
const ASSET44=(()=>{
 const queue=[];let active=0,done=0,failed=0,peak=0,maps=0;
 function pump(){while(active<2&&queue.length){const job=queue.shift();active++;peak=Math.max(peak,active);let settled=false,timer=0;
 const finish=(ok,value)=>{if(settled)return;settled=true;if(timer)clearTimeout(timer);active--;if(ok)done++;else failed++;try{const cb=ok?job.ok:job.fail;if(cb)cb(value)}finally{pump()}};
 if(typeof setTimeout==='function')timer=setTimeout(()=>finish(false,new Error("Asset load timeout")),60000);
 try{job.start(v=>finish(true,v),job.progress,e=>finish(false,e))}catch(e){if(settled)throw e;finish(false,e)}}}
 return {enqueue(start,ok,progress,fail){if(queue.length>=64){failed++;if(fail)fail(new Error("Asset queue full"));return false}queue.push({start,ok,progress,fail});pump()},map(){maps++},snapshot(){return {active,queued:queue.length,done,failed,peak,maps}}};
})();
function assetLoad44(url,ok,progress,fail){ASSET44.enqueue((a,b,c)=>new THREE.GLTFLoader().load(url,a,b,c),ok,progress,fail)}
function assetMap44(){ASSET44.map();/* raw Three cache is not used as an unbounded second copy */if(THREE.Cache&&THREE.Cache.enabled)THREE.Cache.clear()}
window.ERABORN_ASSETS={snapshot:()=>ASSET44.snapshot()};
