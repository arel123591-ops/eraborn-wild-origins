/* ================= audio ================= */
/* music volume steps for the settings (Low, Medium, High, Max) */
const MVOL=[.35,.6,.8,1];const musVol=()=>MVOL[S.set.mvol]??.8;
const A={ctx:null,master:null,mus:null,last:{},
 init(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.ctx=new C();this.master=this.ctx.createGain();this.master.gain.value=.45;this.master.connect(this.ctx.destination);this.mixInit();this.startMusic();this.trkInit()}catch(e){this.ctx=null}},
 resume(){try{this.ctx&&this.ctx.state==='suspended'&&this.ctx.resume()}catch(e){}this.trkUnlock()},
 /* licensed orchestral soundtrack: exploration and combat are two layers of one score, plus a boss theme (ElevenLabs Music via Higgsfield, see dev/music_license.txt); synth score is the fallback */
 trk:null,trkCur:null,trkAt:0,trkT:0,trkLive:false,trkUnl:false,fightT:-1e9,
 trkInit(){if(this.trk||!this.ctx)return;this.trk={};try{this.tmus=this.ctx.createGain();this.tmus.gain.value=0;this.tmus.connect(this.master)}catch(e){this.trk=null;return}
  let ext='.mp3';try{if(new Audio().canPlayType('audio/mp4; codecs="mp4a.40.2"')==='probably')ext='.mp4'}catch(e){}
  for(const n of ['menu','explore','combat','boss']){try{const el=new Audio();el.loop=true;el.preload=n==='menu'?'auto':'metadata';el.src='assets/mus_'+n+ext;
   const g=this.ctx.createGain();g.gain.value=0;this.ctx.createMediaElementSource(el).connect(g);g.connect(this.tmus);
   const t={el,g,ok:true,vol:{menu:.95,explore:.85,combat:.85,boss:.75}[n],off:0};el.addEventListener('error',()=>{/* the AAC copy can fail on some devices that still report support: retry once with the MP3 copy before falling back to the synth score */if(ext==='.mp4'&&!t.retried){t.retried=true;try{el.src='assets/mus_'+n+'.mp3';el.load()}catch(e){}if(this.trkCur===n)this.trkCur=null;this.trkT=0;return}t.ok=false;try{t.g.gain.value=0;el.pause()}catch(e){}if(this.trkCur===n)this.trkCur=null;this.trkT=0});this.trk[n]=t}catch(e){}}
  document.addEventListener('visibilitychange',()=>{const t=this.trkCur&&this.trk[this.trkCur];if(!t)return;if(document.hidden){for(const k in this.trk)try{this.trk[k].el.pause()}catch(e){}}else if(S.set.music){t.el.play().catch(()=>{})}});
  this.trkUnlock()},
 trkUnlock(){if(this.trkUnl||!this.trk)return;this.trkUnl=true;for(const n in this.trk){const t=this.trk[n];try{const pr=t.el.play();pr&&pr.then(()=>{if(this.trkCur!==n)t.el.pause()}).catch(()=>{this.trkUnl=false})}catch(e){this.trkUnl=false}}},
 trkWant(){if((mode==='play'||mode==='pause')&&G){if(musicLevel()===2)return'boss';return performance.now()-this.fightT<7000?'combat':'explore'}return'menu'},
 trkTick(){const c=this.ctx;if(!this.trk||!c)return;const now=performance.now();if(now-this.trkT<240)return;this.trkT=now;
  const on=S.set.music&&!document.hidden;try{this.tmus.gain.setTargetAtTime(on?(mode==='pause'?.45:.9)*musVol()*(typeof cine62AudioFactor==='function'?cine62AudioFactor(mode==='play'&&G&&G.radioCur):(mode==='play'&&G&&G.radioCur?.65:1)):0,c.currentTime,.25)}catch(e){}
  if(!on){if(this.trkCur){for(const n in this.trk)try{this.trk[n].el.pause()}catch(e){}this.trkCur=null}this.trkLive=false;this.setMusic();return}
  let w=this.trkWant();if(!this.trk[w]||!this.trk[w].ok){w=w==='boss'?'combat':w==='combat'?'explore':w;if(!this.trk[w]||!this.trk[w].ok)w=null}
  const lay=(w==='explore'&&this.trkCur==='combat')||(w==='combat'&&this.trkCur==='explore');
  if(w!==this.trkCur&&(w==='boss'||!this.trkCur||now-this.trkAt>(lay?(w==='explore'?6000:800):3500)||this.trkCur==='menu'||w==='menu')){const old=this.trkCur&&this.trk[this.trkCur];
   if(!lay)for(const n2 of['explore','combat']){const o=this.trk[n2];if(o&&n2!==w&&n2!==this.trkCur&&!o.el.paused){try{o.g.gain.setTargetAtTime(0,c.currentTime,.45);clearTimeout(o.off);o.off=setTimeout(()=>{if(this.trkCur!==n2)try{o.el.pause()}catch(e){}},2200)}catch(e){}}}
   if(old){try{old.g.gain.setTargetAtTime(0,c.currentTime,lay?1:.45);clearTimeout(old.off);if(!lay){const oe=old.el,on2=this.trkCur;old.off=setTimeout(()=>{if(this.trkCur!==on2)try{oe.pause()}catch(e){}},2200)}}catch(e){}}
   this.trkCur=w;this.trkAt=now;if(w){const t=this.trk[w];clearTimeout(t.off);try{t.g.gain.setTargetAtTime(t.vol,c.currentTime,w==='boss'?.2:lay?1:.4);const pr=t.el.play();pr&&pr.catch(()=>{})}catch(e){}}}
  const t=this.trkCur&&this.trk[this.trkCur];const live=!!(t&&t.ok&&!t.el.paused&&t.el.readyState>=3);if(live!==this.trkLive){this.trkLive=live;this.setMusic()}},
 mixInit(){const c=this.ctx;this.fxBus=c.createGain();this.fxBus.gain.value=.8;const comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;this.fxBus.connect(comp);comp.connect(this.master);this.spatial=[];
  if(c.createStereoPanner)for(let i=0;i<12;i++){const g=c.createGain(),p=c.createStereoPanner();g.connect(p);p.connect(this.fxBus);this.spatial.push({g,p,until:0})}
  const b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);let z=0;for(let i=0;i<d.length;i++){z=.96*z+.04*(Math.random()*2-1);d[i]=z}const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=b;src.loop=true;f.type='lowpass';f.frequency.value=500;g.gain.value=0;src.connect(f);f.connect(g);g.connect(this.fxBus);src.start();this.amb={src,f,g};
 },
 spatialBus(x,y){const c=this.ctx,g=typeof G!=='undefined'?G:null;if(!g||!g.P||!Number.isFinite(x)||!Number.isFinite(y))return this.fxBus||this.master;const dx=x-g.P.x,dy=y-g.P.y,dist=Math.hypot(dx,dy),gain=1/(1+Math.pow(dist/420,1.5));const slot=(this.spatial||[]).find(v=>v.until<=c.currentTime);if(!slot)return this.fxBus||this.master;const yaw=g.v3?(g.yaw||0):Math.PI/2;slot.p.pan.value=Math.max(-1,Math.min(1,(g.v3?(-Math.sin(yaw)*dx+Math.cos(yaw)*dy):dx)/Math.max(120,dist)));slot.g.gain.value=gain;slot.until=c.currentTime+1.2;return slot.g},
 mixTick(){const c=this.ctx;if(!this.amb)return;const active=mode==='play'&&G&&S.set.sound&&!document.hidden;const base=active?(ACTS[G.m&&G.m.act]||ACTS[0]).base:0;this.amb.f.frequency.setTargetAtTime([420,650,950,350][base]||500,c.currentTime,.5);this.amb.g.gain.setTargetAtTime(active?.12:0,c.currentTime,.4);this.fxBus.gain.setTargetAtTime(S.set.sound&&!document.hidden?.8:0,c.currentTime,.08);if(!this.trkLive&&this.mus)this.mus.gain.setTargetAtTime(S.set.music&&!document.hidden?.3*musVol()*(active&&G.radioCur?.65:1):0,c.currentTime,.3)},
 radioCue(speaker){if(!this.ctx||!S.set.sound||document.hidden||this.ctx.state!=='running')return;try{const f=speaker==='KOKO'?180:speaker==='MERFSHARK'?280:420;this.noise(.08,.035,2200);this.tone(f,.09,'triangle',.035,f*1.2)}catch(e){}},
 tone(f,d,type,v,f2,delay){const c=this.ctx,t=c.currentTime+(delay||0);const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(this.eventBus||this.fxBus||this.master);o.onended=()=>{o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.02)},
 noise(d,v,ff,q){const c=this.ctx,t=c.currentTime;const nk=Math.round(d*100);this.nb=this.nb||{};let b=this.nb[nk];if(!b){const n=Math.max(1,Math.floor(c.sampleRate*nk/100));b=c.createBuffer(1,n,c.sampleRate);const ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(Math.random()*2-1)*(1-i/n);this.nb[nk]=b}const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=ff||1200;f.Q.value=q||1;const g=c.createGain();g.gain.value=v;s.connect(f);f.connect(g);g.connect(this.eventBus||this.fxBus||this.master);s.onended=()=>{s.disconnect();f.disconnect();g.disconnect()};s.start(t)},
 sfx(n,x,y,weapon){if(n==='shoot'||n==='eshoot'||n==='hit'||n==='hurt'||n==='kill'||n==='boom'||n==='snipe')this.fightT=performance.now();if(!this.ctx||!S.set.sound||document.hidden||this.ctx.state!=='running')return;const now=performance.now();const gap={shoot:55,hit:40,pick:40,eshoot:70,step67:150}[n]||0;if(gap&&now-(this.last[n]||0)<gap)return;this.last[n]=now;
  try{this.eventBus=this.spatialBus(x,y);switch(n){
   case'shoot':if(['sunbow','qinbow','blowgun','pilum'].includes(weapon)){this.noise(.12,.12,1800);this.tone(420,.09,'triangle',.045,150)}else{this.noise(weapon==='launcher'?.24:.10,.19,weapon==='smg'?3000:1900);this.tone(weapon==='launcher'?95:190,.12,'triangle',.10,55)}break;
   case'eshoot':this.noise(.10,.13,1800);this.tone(180,.09,'triangle',.055,70);break;
   case'hit':this.tone(180,.06,'triangle',.07,90);break;
   case'kill':this.noise(.25,.25,900);this.tone(140,.25,'sine',.15,50);break;
   case'boom':this.noise(.7,.5,500);this.tone(90,.6,'sine',.3,30);break;
   case'hurt':this.tone(220,.18,'sawtooth',.12,80);this.noise(.15,.15,600);break;
   case'shield':this.tone(880,.2,'sine',.12,440);break;
   case'pick':this.tone(880,.08,'sine',.07,1320);break;
   case'ammo':this.tone(330,.05,'square',.05);this.tone(520,.07,'square',.05,null,.06);break;
   case'heal':this.tone(520,.18,'sine',.1,1040);break;
   case'intel':this.tone(660,.1,'square',.06);this.tone(990,.16,'square',.06,null,.1);break;
   case'rescue':[523,659,784].forEach((f,i)=>this.tone(f,.18,'triangle',.1,null,i*.08));break;
   case'dash':this.noise(.22,.2,2400,.6);break;
   case'step67':{const k=String(weapon||'earth'),soft=k.startsWith('soft-'),surface=k.replace('soft-',''),f={stone:900,snow:1500,sand:620,wet:440,earth:740}[surface]||740;this.noise(.07,soft?.018:.035,f,.65);break}
   case'sonar':this.tone(1400,.6,'sine',.18,300);this.tone(700,.9,'sine',.08,200,.05);break;
   case'frenzy':[330,440,660].forEach((f,i)=>this.tone(f,.2,'sawtooth',.07,null,i*.06));break;
   case'cage':this.tone(400,.1,'square',.08,800);break;
   case'alarm':[0,.3,.6].forEach(d=>this.tone(440,.22,'square',.06,330,d));break;
   case'win':[523,659,784,1046].forEach((f,i)=>this.tone(f,.3,'triangle',.12,null,i*.12));break;
   case'fail':[392,330,262].forEach((f,i)=>this.tone(f,.35,'triangle',.1,null,i*.15));break;
   case'ui':this.tone(700,.05,'sine',.05);break;
   case'power':[523,784,1046,1568].forEach((f,i)=>this.tone(f,.12,'triangle',.08,null,i*.05));break;
   case'combo':this.tone(660,.1,'square',.05,990);break;
   case'medal':[784,988,1175,1568].forEach((f,i)=>this.tone(f,.22,'triangle',.1,null,i*.09));break;
   case'cash':[988,1319,1568,1976].forEach((f,i)=>this.tone(f,.14,'square',.05,null,i*.06));break;
   case'snipe':this.noise(.4,.55,2600,.7);this.tone(170,.35,'sine',.3,45);this.tone(900,.03,'square',.05,null,.55);this.tone(620,.04,'square',.05,null,.75);break;
   case'snipeS':this.noise(.22,.3,2200);this.tone(240,.2,'sine',.15,70);break;
   case'ric':this.tone(2600,.16,'triangle',.06,700);break;
   case'buy':this.tone(660,.08,'square',.06);this.tone(1320,.12,'square',.05,null,.06);break;
  }}catch(e){}finally{this.eventBus=null}},
 seqStart(){if(this.seqOn||!this.ctx)return;this.seqOn=true;this.seqT=this.ctx.currentTime+.15;this.step=0;setInterval(()=>this.seqTick(),70)},
 seqTick(){const c=this.ctx;if(!c||c.state!=='running')return;try{this.trkTick();this.mixTick();const f=typeof cine62AudioFactor==='function'?cine62AudioFactor(mode==='play'&&G&&G.radioCur):1;if(f!==this.cine62Mix){this.cine62Mix=f;this.setMusic()}}catch(e){}if(this.trkLive||document.hidden)return;const lv=musicLevel(),dur=60/(lv===2?124:lv===1?104:84)/4;if(this.seqT<c.currentTime)this.seqT=c.currentTime+.05;let n=0;while(this.seqT<c.currentTime+.25&&n++<8){if(S.set.music){try{this.playStep(this.step,this.seqT,lv)}catch(e){}}this.seqT+=dur;this.step=(this.step+1)%64}},
 playStep(s,t,lv){const act=(G&&G.m)?G.m.act:(scene&&scene.m?scene.m.act:0),base=[110,98,87.3,73.4][(ACTS[act]||ACTS[0]).base]||110,bar=Math.floor(s/16),st=s%16;
  const prog=[[0,0],[-4,1],[3,1],[-2,1]][bar],root=base*Math.pow(2,prog[0]/12),tri=prog[1]?[0,4,7,12]:[0,3,7,12];
  if(lv>=1&&(st===0||st===6||st===8||st===11||st===14))this.mnote(root/2,t,.24,'triangle',.3);
  const as=lv===2?1:2;if(st%as===0){const k=(st/as)%4;this.mnote(root*2*Math.pow(2,tri[k]/12),t,lv===2?.1:.16,lv===2?'sawtooth':'triangle',lv===0?.05:.07,lv===2?2400:1500)}
  if(lv===0&&st===0)this.mnote(root,t,2.2,'sine',.06);
  if(lv>=1&&st%4===2)this.mhat(t,.05);if(lv===2&&st%2===1)this.mhat(t,.025);
  if(lv===2&&st%4===0)this.mkick(t,1);else if(lv===1&&(st===0||st===8))this.mkick(t,.6)},
 mnote(f,t,d,type,v,lp){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=o;if(lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);n=fl}n.connect(g);g.connect(this.mus);o.start(t);o.stop(t+d+.05)},
 mkick(t,v){const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);g.gain.setValueAtTime(.6*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);g.connect(this.mus);o.start(t);o.stop(t+.25)},
 mhat(t,v){const c=this.ctx;if(!this.hatBuf){const n=c.sampleRate*.05|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);this.hatBuf=b}const s=c.createBufferSource();s.buffer=this.hatBuf;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=7000;const g=c.createGain();g.gain.value=v*3;s.connect(f);f.connect(g);g.connect(this.mus);s.start(t)},
 startMusic(){const c=this.ctx;this.mus=c.createGain();this.mus.gain.value=0;this.mus.connect(this.master);
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;lp.connect(this.mus);
  [55,82.4,110.3].forEach((f,i)=>{const o=c.createOscillator();o.type=i===2?'triangle':'sine';o.frequency.value=f;const g=c.createGain();g.gain.value=i===2?.05:.14;const l=c.createOscillator();l.frequency.value=.07+i*.05;const lg=c.createGain();lg.gain.value=.06;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(lp);o.start();l.start()});
  this.setMusic();this.seqStart()},
 setMusic(){if(!this.mus)return;this.mus.gain.setTargetAtTime(S.set.music&&!this.trkLive&&!document.hidden?.3*musVol()*(this.cine62Mix??1):0,this.ctx.currentTime,this.trkLive?.6:.4);if(this.trk){this.trkT=0}},
 ping(boss){if(!this.ctx||!S.set.music)return;try{this.tone(boss?220:880,boss?.4:1.2,'sine',boss?.05:.025,boss?110:860)}catch(e){}}};
function vib(ms){if(!S.set.vib)return;try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}

