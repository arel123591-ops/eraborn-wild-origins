/* ================= audio ================= */
/* music volume steps for the settings (Low, Medium, High, Max) */
const MVOL=[.35,.6,.8,1];const musVol=()=>MVOL[S.set.mvol]??.8;
const A={ctx:null,master:null,mus:null,last:{},
 init(){if(this.ctx)return;let c=null;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;c=new C();this.ctx=c;this.nb={};this.hatBuf=null;audio69State(this);
  this.master=c.createGain();this.master.gain.value=.45;const limit=c.createDynamicsCompressor();limit.threshold.value=-5;limit.knee.value=8;limit.ratio.value=10;limit.attack.value=.005;limit.release.value=.16;this.master.connect(limit);limit.connect(c.destination);
  this.mixInit();this.trkInit();this.startMusic();this.applySettings69();document.addEventListener('visibilitychange',()=>{if(document.hidden)this.suspend69('document')});if(document.hidden)this.suspend69('document')
 }catch(e){try{Promise.resolve(c?.close?.()).catch(()=>{})}catch(_){}this.ctx=null;this.trk=null;this.mus=null;if(this.seqTimer){clearInterval(this.seqTimer);this.seqTimer=null}this.seqOn=false;this.state69=null}},
 resume(){const c=this.ctx;if(!c||document.hidden||audio69State(this).nativeInactive)return;const s=audio69State(this);if(c.state==='running'&&!s.blocked){if(!this.trkLive)this.trkUnlock();return}s.blocked=false;audio69Param(this.master.gain,.45,c.currentTime,.12);this.seqT=c.currentTime+.08;
  try{if(c.state!=='running'){const pr=c.resume();Promise.resolve(pr).then(()=>{if(s.blocked||s.nativeInactive||document.hidden){try{Promise.resolve(c.suspend()).catch(()=>{})}catch(_){}}else this.applySettings69()}).catch(()=>{})}}catch(_){}
  this.trkUnlock();this.applySettings69()},
 suspend69(reason){const s=audio69State(this);if(reason==='native')s.nativeInactive=true;s.blocked=true;s.world=null;s.era=null;const c=this.ctx;if(!c)return;
  audio69Param(this.master?.gain,0,c.currentTime,.01,true);audio69StopTracks(this);audio69StopVoices(this,'fx');audio69StopVoices(this,'score');for(const slot of this.spatial||[])slot.until=0;
  try{if(c.state==='running')Promise.resolve(c.suspend()).catch(()=>{})}catch(_){}},
 nativeActive69(){audio69State(this).nativeInactive=false},
 applySettings69(){if(!this.ctx)return;try{this.mixTick(true);if(!S.set.sound)audio69StopVoices(this,'fx');if(!S.set.music)audio69StopVoices(this,'score');this.trkTick(true);this.setMusic()}catch(_){}},
 /* Existing locally bundled soundtrack, with readiness-aware crossfade and synth fallback. */
 trk:null,trkCur:null,trkAt:0,trkT:-Infinity,trkLive:false,fightT:-1e9,
 trkInit(){if(this.trk||!this.ctx)return;this.trk={};try{this.tmus=this.ctx.createGain();this.tmus.gain.value=0;this.tmus.connect(this.master)}catch(e){this.trk=null;return}
  let ext='.mp3';try{if(new Audio().canPlayType('audio/mp4; codecs="mp4a.40.2"')==='probably')ext='.mp4'}catch(e){}
  for(const n of ['menu','explore','combat','boss']){try{const el=new Audio();el.loop=true;el.preload=n==='menu'?'auto':'metadata';el.src='assets/mus_'+n+ext;
   const g=this.ctx.createGain();g.gain.value=0;this.ctx.createMediaElementSource(el).connect(g);g.connect(this.tmus);
   const t={el,g,ok:true,vol:{menu:.95,explore:.85,combat:.85,boss:.75}[n],wanted:false,pending:0,retryAt:0,stopAt:0,alternate:false};
   el.addEventListener('error',()=>{if(!t.alternate){t.alternate=true;t.pending=0;t.retryAt=0;el.src='assets/mus_'+n+(ext==='.mp3'?'.mp4':'.mp3');return}t.ok=false;audio69PauseTrack(t,this.ctx.currentTime);if(this.trkCur===n){this.trkCur=null;this.trkLive=false}this.trkT=-Infinity});this.trk[n]=t
  }catch(e){}}
 },
 trkUnlock(){if(!this.ctx||!this.trk||!audio69MusicOn(this))return;this.trkTick(true)},
 trkWant(){if((mode==='play'||mode==='pause')&&G){if(musicLevel()===2)return'boss';return performance.now()-this.fightT<7000?'combat':'explore'}return'menu'},
 trkTick(force=false){audio69TrackTick(this,force)},
 mixInit(){const c=this.ctx;this.fxBus=c.createGain();this.fxBus.gain.value=0;const comp=c.createDynamicsCompressor();comp.threshold.value=-19;comp.ratio.value=4;comp.attack.value=.006;comp.release.value=.16;this.fxBus.connect(comp);comp.connect(this.master);this.spatial=[];
  // A single feedback-free reflection bus shared by all positioned sounds.
  if(c.createDelay){try{const send=c.createGain(),delay=c.createDelay(.25),f=c.createBiquadFilter();send.gain.value=0;delay.delayTime.value=.092;f.type='lowpass';f.frequency.value=2050;send.connect(delay);delay.connect(f);f.connect(this.fxBus);this.reflect69=send}catch(_){}}
  for(let i=0;i<12;i++){const g=c.createGain(),f=c.createBiquadFilter(),p=c.createStereoPanner?c.createStereoPanner():null;f.type='lowpass';f.frequency.value=15000;g.connect(f);if(p){f.connect(p);p.connect(this.fxBus);if(this.reflect69)p.connect(this.reflect69)}else{f.connect(this.fxBus);if(this.reflect69)f.connect(this.reflect69)}this.spatial.push({g,f,p,until:0})}
  const b=c.createBuffer(2,c.sampleRate*2,c.sampleRate),left=b.getChannelData(0),right=b.getChannelData(1);let z=0,l=0,r=0;
  for(let i=0;i<left.length;i++){z=.93*z+.07*(audio69Random(this)*2-1);l=.82*l+.18*(audio69Random(this)*2-1);r=.82*r+.18*(audio69Random(this)*2-1);left[i]=.72*z+.28*l;right[i]=.72*z+.28*r}
  // Smooth loop ends to zero to prevent seam discontinuities; independent texture with centered low bed.
  const seam=Math.min(Math.floor(c.sampleRate*.03),Math.floor(left.length/3));for(let i=0;i<seam;i++){const a=i/seam;left[i]*=a;right[i]*=a;left[left.length-1-i]*=a;right[right.length-1-i]*=a}
  const mk=(type,frequency)=>{const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=b;src.loop=true;f.type=type;f.frequency.value=frequency;g.gain.value=0;src.connect(f);f.connect(g);g.connect(this.fxBus);src.start();return {src,f,g}};
  this.amb=mk('lowpass',500);this.air69=mk('bandpass',1200);this.air69.f.Q.value=.65
 },
 spatialBus(x,y,duration){return audio69SpatialBus(this,x,y,duration)},
 mixTick(force=false){const c=this.ctx;if(!c||!this.amb)return;const s=audio69State(this);
  const g=(mode==='play'||mode==='pause')&&typeof G!=='undefined'?G:null;audio69SyncWorld(this,g);
  const active=audio69Enabled(this),now=c.currentTime,low=audio69Low();
  if(force||now>=s.nextMix){s.nextMix=now+.25;let inside=false;try{if(g?.L&&typeof lw60Inside==='function')inside=lw60Inside(g)}catch(_){}
   const act=g?.m?ACTS[g.m.act]||ACTS[0]:ACTS[0],w=g?.living60&&g.living60.era===(g.tf?.era??0)?g.living60.weather:null;
   s.scene=audio69Scene(g,active&&mode==='play'&&!g?.mini,active&&mode==='flight'&&this.flight69,act,inside,w,low);
   const q=s.scene;audio69Param(this.amb.f.frequency,q.low,now,.45);audio69Param(this.amb.g.gain,q.bed,now,.45);audio69Param(this.air69.f.frequency,q.high,now,.45);audio69Param(this.air69.g.gain,q.air,now,.45);audio69Param(this.reflect69?.gain,q.wet,now,.3)
  }
  const talk=mode==='play'&&g?.radioCur;audio69Param(this.fxBus.gain,active?(talk?.66:.8):0,now,.08,!active);
  if(!this.trkLive)this.setMusic();if(typeof engines159==='function')engines159(this,g,active&&mode==='play');if(typeof room182==='function')room182(this,active&&mode==='play'?g:null)
 },
 radioCue(speaker){if(!audio69Enabled(this))return;audio69SyncWorld(this,typeof G!=='undefined'?G:null);const old=this.priority69;this.priority69=2;try{const f=speaker==='KOKO'?180:speaker==='MERFSHARK'?280:420;this.noise(.08,.035,2200);this.tone(f,.09,'triangle',.035,f*1.2);this.tone(f*1.5,.065,'sine',.016,f,.095)}catch(e){}finally{this.priority69=old}},
 tone(f,d,type,v,f2,delay){if(!audio69CanVoice(this,'fx',this.priority69||0))return;const c=this.ctx,t=c.currentTime+audio69Clamp(delay||0,0,2),dur=audio69Clamp(d,.02,2.5);let entry;try{const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(Math.max(20,f),t);if(f2)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+dur);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(audio69Clamp(v,.0002,.5),t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(this.eventBus||this.fxBus||this.master);entry=audio69TrackVoice(this,o,[o,g]);o.start(t);o.stop(t+dur+.02)}catch(e){entry?.cleanup()}},
 noise(d,v,ff,q){if(!audio69CanVoice(this,'fx',this.priority69||0))return;const c=this.ctx,t=c.currentTime,nk=Math.round(audio69Clamp(d,.02,1.2)*100);this.nb=this.nb||{};let b=this.nb[nk];if(!b){const n=Math.max(1,Math.floor(c.sampleRate*nk/100));b=c.createBuffer(1,n,c.sampleRate);const ch=b.getChannelData(0);for(let i=0;i<n;i++)ch[i]=(audio69Random(this)*2-1)*(1-i/n);if(Object.keys(this.nb).length>=20)delete this.nb[Object.keys(this.nb)[0]];this.nb[nk]=b}let entry;try{const s=c.createBufferSource();s.buffer=b;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=ff||1200;f.Q.value=q||1;const g=c.createGain();g.gain.value=audio69Clamp(v,0,.5);s.connect(f);f.connect(g);g.connect(this.eventBus||this.fxBus||this.master);entry=audio69TrackVoice(this,s,[s,f,g]);s.start(t)}catch(e){entry?.cleanup()}},
 sfx(n,x,y,weapon){if(!this.ctx)return;const g=(mode==='play'||mode==='pause')&&typeof G!=='undefined'?G:null;audio69SyncWorld(this,g);
  if(g?.P&&['shoot','eshoot','hit','hurt','kill','boom','snipe','snipeS'].includes(n)&&(!Number.isFinite(x)||!Number.isFinite(y)||Math.hypot(x-g.P.x,y-g.P.y)<1100))this.fightT=performance.now();
  if(!audio69Enabled(this))return;const now=performance.now(),gap={shoot:55,snipeS:80,hit:40,pick:40,eshoot:70,step67:150,boom:100,blocked69:90,wall69:100,metal159:70,horn159:700,skid159:350,splash159:260,reloadStart69:90,reloadDone69:90,equip69:90,timeCharge69:120,timeSwap69:120}[n]||0;
  if(gap&&now-(this.last[n]??-Infinity)<gap)return;
  const old=this.priority69;this.priority69=['hurt','shield','alarm','win','fail','reloadDone69','reloadStart69','equip69','timeCharge69','timeSwap69','timeWarn69','timeDeny69','ui','blocked69'].includes(n)?2:0;
  try{this.eventBus=this.spatialBus(x,y,['shoot','eshoot','hit','blocked69','wall69','step67','snipeS'].includes(n)?.32:1.2);if(!this.eventBus)return;this.last[n]=now;switch(n){
   case'shoot':{const cue={sunbow:[.11,.11,2600,510,230],qinbow:[.09,.1,1700,370,180],blowgun:[.075,.07,3200,780,380],pilum:[.13,.12,1150,260,115],smg:[.085,.15,3000,230,100],launcher:[.24,.22,850,95,45],darts:[.11,.17,1900,195,65]}[weapon]||[.11,.15,1900,195,65];this.noise(cue[0],cue[1],cue[2]);this.tone(cue[3],.12,'triangle',.07,cue[4]);break}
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
   case'metal159':this.noise(.07,.1,2900,1.4);this.tone(1250,.09,'triangle',.05,520);break;
   case'horn159':{const f=350+(Number(weapon)||0)*110;this.tone(f,.34,'sawtooth',.05);this.tone(f*1.26,.34,'sawtooth',.045);break}
   case'skid159':this.noise(.36,.09,1500,2.4);break;
   case'splash159':this.noise(.34,.09,1700,.6);break;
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
   case'snipeS':this.noise(weapon==='shotgun'?.19:.22,.25,weapon==='shotgun'?1750:2400);this.tone(weapon==='shotgun'?132:240,.19,'sine',.12,70);break;
   case'ric':this.tone(2600,.16,'triangle',.06,700);break;
   case'reloadStart69':this.noise(.06,.05,1450);this.tone(310,.07,'triangle',.03,205);break;
   case'reloadDone69':this.tone(420,.065,'triangle',.04,660);this.tone(720,.08,'sine',.025,530,.07);break;
   case'equip69':this.noise(.07,.035,900);this.tone(270,.08,'triangle',.027,390);break;
   case'blocked69':this.tone(1150,.11,'triangle',.045,420);break;
   case'wall69':this.noise(.08,.055,760);this.tone(180,.07,'sine',.018,95);break;
   case'timeCharge69':this.tone(220,.62,'sawtooth',.045,880);this.tone(330,.62,'sine',.06,1320,.02);for(let i=0;i<4;i++)this.tone(1500+i*145,.06,'triangle',.025,1350+i*145,i*.12);break;
   case'timeSwap69':this.noise(.24,.08,1400);this.tone(1400,.75,'sine',.15,90);this.tone(700,.6,'triangle',.09,60,.02);break;
   case'timeWarn69':for(let i=0;i<3;i++)this.tone(440,.22,'triangle',.065,415,i*.42);break;
   case'timeDeny69':this.tone(240,.16,'triangle',.055,180);break;
   case'buy':this.tone(660,.08,'square',.06);this.tone(1320,.12,'square',.05,null,.06);break;
  }}catch(e){}finally{this.eventBus=null;this.priority69=old}},
 seqStart(){if(this.seqOn||!this.ctx)return;this.seqOn=true;this.seqT=this.ctx.currentTime+.15;this.step=0;this.seqTimer=setInterval(()=>this.seqTick(),70)},
 seqTick(){const c=this.ctx;if(!c||c.state!=='running'||audio69State(this).blocked||document.hidden)return;try{this.mixTick();this.trkTick();const f=typeof cine62AudioFactor==='function'?cine62AudioFactor(mode==='play'&&G&&G.radioCur):1;if(f!==this.cine62Mix){this.cine62Mix=f;this.setMusic()}}catch(e){}if(this.trkLive||!audio69Enabled(this,'score'))return;const cue=this.trkWant(),lv=cue==='boss'?2:cue==='combat'?1:0,dur=60/(lv===2?124:lv===1?104:84)/4;if(this.seqT<c.currentTime)this.seqT=c.currentTime+.05;let n=0;while(this.seqT<c.currentTime+.25&&n++<8){if(S.set.music){try{this.playStep(this.step,this.seqT,lv)}catch(e){}}this.seqT+=dur;this.step=(this.step+1)%64}},
 playStep(s,t,lv){const act=(G&&G.m)?G.m.act:(scene&&scene.m?scene.m.act:0),base=[110,98,87.3,73.4][(ACTS[act]||ACTS[0]).base]||110,bar=Math.floor(s/16),st=s%16;
  const prog=[[0,0],[-4,1],[3,1],[-2,1]][bar],root=base*Math.pow(2,prog[0]/12),tri=prog[1]?[0,4,7,12]:[0,3,7,12];
  if(lv>=1&&(st===0||st===6||st===8||st===11||st===14))this.mnote(root/2,t,.24,'triangle',.3);
  const as=lv===2?1:2;if(st%as===0){const k=(st/as)%4;this.mnote(root*2*Math.pow(2,tri[k]/12),t,lv===2?.1:.16,lv===2?'sawtooth':'triangle',lv===0?.05:.07,lv===2?2400:1500)}
  if(lv===0&&st===0)this.mnote(root,t,2.2,'sine',.06);
  if(lv>=1&&st%4===2)this.mhat(t,.05);if(lv===2&&st%2===1)this.mhat(t,.025);
  if(lv===2&&st%4===0)this.mkick(t,1);else if(lv===1&&(st===0||st===8))this.mkick(t,.6)},
 mnote(f,t,d,type,v,lp){if(!audio69CanVoice(this,'score'))return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);let n=o;if(lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);n=fl}n.connect(g);g.connect(this.mus);audio69Start(audio69TrackVoice(this,o,n===o?[o,g]:[o,n,g],'score'),t,t+d+.05)},
 mkick(t,v){if(!audio69CanVoice(this,'score'))return;const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);g.gain.setValueAtTime(.6*v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);g.connect(this.mus);audio69Start(audio69TrackVoice(this,o,[o,g],'score'),t,t+.25)},
 mhat(t,v){if(!audio69CanVoice(this,'score'))return;const c=this.ctx;if(!this.hatBuf){const n=c.sampleRate*.05|0,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(audio69Random(this)*2-1)*(1-i/n);this.hatBuf=b}const s=c.createBufferSource();s.buffer=this.hatBuf;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=7000;const g=c.createGain();g.gain.value=v*3;s.connect(f);f.connect(g);g.connect(this.mus);audio69Start(audio69TrackVoice(this,s,[s,f,g],'score'),t)},
 startMusic(){const c=this.ctx;this.mus=c.createGain();this.mus.gain.value=0;this.mus.connect(this.master);
  const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;lp.connect(this.mus);
  [55,82.4,110.3].forEach((f,i)=>{const o=c.createOscillator();o.type=i===2?'triangle':'sine';o.frequency.value=f;const g=c.createGain();g.gain.value=i===2?.05:.14;const l=c.createOscillator();l.frequency.value=.07+i*.05;const lg=c.createGain();lg.gain.value=.06;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(lp);o.start();l.start()});
  this.setMusic();this.seqStart()},
 setMusic(){if(!this.mus)return;audio69Param(this.mus.gain,audio69MusicOn(this)&&!this.trkLive?.3*musVol()*(mode==='pause'?.45:1)*(this.cine62Mix??1):0,this.ctx.currentTime,this.trkLive?.6:.4,!audio69MusicOn(this))},
 ping(boss){if(!audio69Enabled(this)||!S.set.music)return;try{this.tone(boss?220:880,boss?.4:1.2,'sine',boss?.05:.025,boss?110:860)}catch(e){}}};
function vib(ms){if(!S.set.vib)return;try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}}

