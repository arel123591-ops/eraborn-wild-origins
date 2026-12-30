/* Track presentation time on the wall clock, independent of slow motion. */
const PERF70={world:null,budget:0,mean:0,elapsed:0,miss:0,pressure:false,windows:0,ratio:0};
function perf70Sample(g,sec,budget,hold){
 const p=PERF70;
 if(p.world!==g||p.budget!==budget||hold||!(sec>0&&sec<.25)){
  p.world=g;p.budget=budget;p.mean=budget;p.elapsed=p.miss=p.ratio=p.windows=0;p.pressure=false;p.clear120=0;return budget
 }
 const dt=Math.min(sec,.10);
 p.mean+=(Math.min(sec,budget*3)-p.mean)*(1-Math.exp(-dt*3.2));
 p.elapsed+=dt;if(sec>budget*1.35)p.miss+=dt;
 // Shed secondary effects promptly. Restore them after two healthy windows,
 // so borderline frame times cannot toggle shadows and debris every 750 ms.
 if(p.elapsed>=.75){
  p.ratio=p.miss/p.elapsed;
  if(p.ratio>.32){p.pressure=true;p.clear120=0}
  else if(p.pressure){
   p.clear120=p.ratio<.18?(p.clear120||0)+1:0;
   if(p.clear120>=2){p.pressure=false;p.clear120=0}
  }
  p.windows++;p.elapsed=p.miss=0
 }
 return p.pressure?Math.max(p.mean,budget*1.19):p.mean
}
function perf70Reset(){PERF70.world=null;PERF70.pressure=false;PERF70.clear120=0;PERF70.windows=0}
function perf70Stats(){return {missPct:Math.round(PERF70.ratio*100),windows:PERF70.windows,meanMs:Math.round(PERF70.mean*10000)/10}}
function engine70Preload(){
 if(typeof document==='undefined'||!document.head||typeof V3Candidate==='undefined'||V3Candidate||navigator.connection?.saveData||S.set.batt)return;
 if(engine70Preload.done)return;engine70Preload.done=true;
 for(const f of ['shaders/CopyShader.js','shaders/LuminosityHighPassShader.js','shaders/GammaCorrectionShader.js','shaders/FXAAShader.js','postprocessing/EffectComposer.js','postprocessing/RenderPass.js','postprocessing/ShaderPass.js','postprocessing/UnrealBloomPass.js','loaders/GLTFLoader.js','utils/SkeletonUtils.js']){
  const url=V3URL+f,src=v3Local(url);if(!src||!SRI[url])continue;
  const link=document.createElement('link');link.rel='preload';link.as='script';link.href=src;if(!window.__ERB){link.crossOrigin='anonymous';link.integrity=SRI[url]}document.head.appendChild(link)
 }
}
