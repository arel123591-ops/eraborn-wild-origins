// Local A/B viewer. The mission stays paused. No change to saved quality settings.
let lab78=null;
function labAllowed78(){
 return mode==='pause'&&G&&G.v3&&!G.snipe&&!G.mini&&!G.demo&&!KC.on&&!DV.on&&V3.ready&&V3.cam&&!V3.lost&&V3.scene&&V3.g===G
}
function labOpen78(){
 if(!labAllowed78()||lab78)return;
 const root=$('#pause'),sheet=root.querySelector('.sheet');
 if(!sheet)return;
 const panel=document.createElement('div');
 panel.className='lab78';panel.innerHTML='<div class="labhead78"><b id="compareTitle78">Lighting & materials</b><button class="btn sm ghost" data-lab="back">Back</button></div><div class="labrow78"><button data-lab="0">A · Base</button><button data-lab="1">B · Enhanced</button></div><div id="meter78" aria-live="polite"></div>';
 const act=ACTS[G.m.act]||{};
 if(!act.dark&&act.base!==3&&!G.L?.carve){
  const clock=document.createElement('button');
  clock.className='btn sm ghost clock170';clock.dataset.lab='clock';
  clock.textContent='Lighting · Mission';clock.setAttribute('aria-label','Preview lighting. Currently mission time');
  panel.appendChild(clock)
 }
 sheet.hidden=true;root.appendChild(panel);root.classList.add('preview78');root.setAttribute('aria-labelledby','compareTitle78');
 lab78={position:V3.cam.position.clone(),orientation:V3.cam.quaternion.clone(),fov:V3.cam.fov,world:G,clock170:0,panel,sheet,root,choice:1,results:[null,null],samples:[],skip:30,dims:''};
 labSelect78(1)
}
function refresh170(){
 if(V3.world52)V3.world52.next=-1;
 if(V3.r?.shadowMap)V3.r.shadowMap.needsUpdate=true
}
function cycle170(){
 const s=lab78;if(!s||s.world!==G||mode!=='pause')return;
 const btn=s.panel.querySelector('[data-lab="clock"]');if(!btn)return;
 s.clock170=(s.clock170+1)%4;
 const label=['Mission','Day','Dusk','Night'][s.clock170];
 btn.textContent='Lighting · '+label;
 btn.setAttribute('aria-label','Preview lighting. Currently '+label);
 s.results=[null,null];labSelect78(1);btn.focus({preventScroll:true});refresh170()
}
function labCamera78(cam){
 const s=lab78;if(!s||mode!=='pause'||s.world!==G)return;
 cam.position.copy(s.position);cam.quaternion.copy(s.orientation);cam.fov=s.fov;cam.updateProjectionMatrix()
}
function labClose78(){
 const s=lab78;if(!s)return;
 lab78=null;refresh170();s.panel.remove();s.sheet.hidden=false;s.root.classList.remove('preview78');s.root.setAttribute('aria-labelledby','pauseTtl');
 if(mode==='pause')s.sheet.querySelector('[data-lab="open"]')?.focus({preventScroll:true})
}
function labSelect78(i){
 const s=lab78;if(!s||(i!==0&&i!==1))return;
 s.choice=i;refresh170();s.samples.length=0;s.results[i]=null;s.skip=30;
 for(let j=0;j<2;j++)s.panel.querySelector('[data-lab="'+j+'"]').setAttribute('aria-pressed',String(j===i));
 s.panel.querySelector('[data-lab="'+i+'"]').focus({preventScroll:true});labWrite78(s)
}
function labWrite78(s){
 s.panel.querySelector('#meter78').textContent=s.results.map((r,i)=>{
  const text=r?r.fps+' FPS · P95 '+r.p95+' ms':i!==s.choice?'Select to measure':s.skip?'Settling…':s.samples.length+' / 90 frames';
  return (i?'B   ':'A   ')+text
 }).join('\n')
}
function labStats78(a){
 const v=a.slice().sort((x,y)=>x-y);
 return {fps:Math.round(1000*a.length/a.reduce((x,y)=>x+y,0)),p95:Math.round(v[Math.ceil(v.length*.95)-1]*10)/10}
}
function labTick78(iv){
 const s=lab78;if(!s)return;
 if(!labAllowed78()||G!==s.world){labClose78();return}
 const dims=W+'x'+H+'@'+(V3.drs||1);
 if(s.dims!==dims){s.dims=dims;s.results=[null,null];s.samples.length=0;s.skip=30;labWrite78(s)}
 if(s.results[s.choice]||document.hidden)return;
 if(!(iv>0&&iv<1000)){s.samples.length=0;s.skip=30;labWrite78(s);return}
 if(s.skip){s.skip--;return}
 s.samples.push(iv);
 if(s.samples.length===90)s.results[s.choice]=labStats78(s.samples);
 if(s.samples.length%15===0)labWrite78(s)
}
document.addEventListener('visibilitychange',()=>{if(lab78&&document.hidden)labClose78()});
// Rotation-aware edge control. No temporal accumulation or extra framebuffer.
function motion79(s,yaw,pitch,dt,serial){
 if(s.serial!==serial||!Number.isFinite(s.yaw)||!(dt>0&&dt<.2)){
  s.serial=serial;s.amount=0
 }else{
  const angle=yaw-s.yaw,rate=Math.hypot(Math.atan2(Math.sin(angle),Math.cos(angle)),pitch-s.pitch)/dt;
  const target=unit77((rate-.18)/1.8);
  s.amount+=(target-s.amount)*(1-Math.exp(-dt*(target>s.amount?15:5)))
 }
 s.yaw=yaw;s.pitch=pitch;return s.amount
}
function stabilize79(g,dt){
 const pass=V3.sharp;if(!pass||!pass.uniforms.motion79)return;
 const u=pass.uniforms,s=g.motion79||(g.motion79={});
 const dy98=(g.yaw||0)-s.yaw,dx98=Math.atan2(Math.sin(dy98),Math.cos(dy98)),dp98=(g.pitch||0)-s.pitch;
 const k=motion79(s,g.yaw||0,g.pitch||0,dt,g.P.motion67?.serial);
 const a=mode==='play'&&S.set.stable79!==false&&!g.snipe?Math.max(k,unit77((g.P.motion67?.spd||0)/380)*.60):0;
 if(u.blur98){
  const b=u.blur98.value;b.set(0,0);
  if(g.m?.city98&&a>.12&&k>.05&&dt>0&&dt<.08&&Math.hypot(dx98,dp98)<.18&&
     !g.P.aim&&!g.aim&&!(V3.ads>.05)&&!reduceMotion&&!PERF70.pressure&&visual64Strength()>.58){
   b.set(dx98,-dp98).multiplyScalar(.72*k/dt).clampLength(0,2.4)
  }
 }
 u.motion79.value=a;u.grn.value=S.set.grain===false?0:.026*(1-.78*a)
}
const PROFILES80=[
 ['Endurance',0,30,true,'Low detail · 30 FPS cap'],
 ['Balanced',1,60,false,'Medium detail · 60 FPS cap'],
 ['Detail',2,60,false,'High detail · 60 FPS cap']
];
function profile80(i){
 if(!Number.isInteger(i)||!PROFILES80[i])return;
 const [,q,f,b]=PROFILES80[i];
 S.set.batt=b;S.set.fcap=f;S.set.stable79=true;S.set.visual64=true;FCAP_T=0;
 gfxApply(q)
}
function profileCards80(){
 return '<h4>Quick profiles</h4><div class="profiles80">'+PROFILES80.map(([title,q,f,b,label],i)=>
 '<button data-profile80="'+i+'" aria-pressed="'+(S.set.gq===q&&S.set.fcap===f&&!!S.set.batt===b&&S.set.stable79!==false&&S.set.visual64!==false&&S.set.res===0)+'"><b>'+title+'</b><small>'+label+'</small></button>').join('')+'</div>'
}
if(window.__QA)window.__LAB80={cycle170,lightTime170,labCamera78,labOpen78,labClose78,labSelect78,labTick78,labStats78,motion79,profile80,profileCards80,get active(){return lab78},strength:visual64Strength}
