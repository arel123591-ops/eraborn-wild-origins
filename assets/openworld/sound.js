/* ERABORN open world 159: sound. Everything is synthesised here, so there is nothing to download and no licence to keep.
   The buggy (engine with gears, tyres, wind, springs), the traffic of three eras, the city, and short events. */
const SND={GEAR:[0,6.5,12,18.5,26,42],
 /* speed in m/s -> [gear, how far the engine has turned up in it] */
 rev(v){v=Math.abs(v);let g=1;while(g<5&&v>SND.GEAR[g])g++;return[g,Math.min(1,(v-SND.GEAR[g-1])/(SND.GEAR[g]-SND.GEAR[g-1]))]},
 near(d,r){return d>=r?0:Math.pow(1-d/r,2)}};
function makeSound(X){const{P,RD,U,car,cam,cityMask,opts}=X,M={on:false,n:0};let c=null,out,noise,RN,BO,E,W,K,C,tv=[],lp,prevHit=0,cool={};const eraAt=(x,z)=>Math.hypot(x-U.uO.value.x,z-U.uO.value.y)<U.uW.value?U.uB.value:U.uA.value;
 const to=(p,v,t=.08)=>p.setTargetAtTime(v,c.currentTime,t),pan=(x,z)=>{const dx=x-cam.position.x,dz=z-cam.position.z,d=Math.hypot(dx,dz)||1;return Math.max(-.85,Math.min(.85,(dx*Math.cos(P.cy)-dz*Math.sin(P.cy))/d))};
 const loop=(type,f,q=.7)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);b.connect(g);g.connect(lp);s.start(0,Math.random()*1.5);return{s,b,g}},osc=(type,dst)=>{const o=c.createOscillator();o.type=type;o.connect(dst);o.start();return o};
 M.start=()=>{if(c||!opts.sound)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{c=new A();out=c.createGain();out.gain.value=.55;const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=6;lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=18000;lp.connect(out);out.connect(k);k.connect(c.destination);
   noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=noise.getChannelData(0),n=d.length,sm=2000;for(let i=0;i<n;i++)d[i]=Math.random()*2-1;for(let i=0;i<sm;i++){const q=i/sm;d[i]=d[i]*q+d[n-sm+i]*(1-q)}
   const f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.Q.value=1.4;g.gain.value=0;f.connect(g);g.connect(lp);const sub=c.createGain();sub.gain.value=.7;sub.connect(f);E={f,g,a:osc('sawtooth',f),b:osc('square',sub),d:osc('sawtooth',f),gr:0,r:0};
   W=loop('bandpass',500,.5);RN=loop('highpass',2300,.4);BO=loop('bandpass',900,.9);K=loop('bandpass',1500,2.6);C=loop('bandpass',430,.6);
   for(let i=0;i<(X.TOUCH?2:3);i++){const f=c.createBiquadFilter(),g=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;f.type='lowpass';g.gain.value=0;f.connect(g);if(p){g.connect(p);p.connect(lp)}else g.connect(lp);const t=c.createBufferSource(),tb=c.createBiquadFilter(),tg=c.createGain();t.buffer=noise;t.loop=true;tb.type='bandpass';tb.frequency.value=700;tb.Q.value=.5;tg.gain.value=.5;t.connect(tb);tb.connect(tg);tg.connect(f);t.start(0,Math.random());tv.push({f,g,p,o:osc('sawtooth',f),o2:osc('triangle',f),tg,car:null})}
   M.on=true;M.ctx=c}catch(_){c=null;M.on=false}};
 M.hush=v=>{M.quiet=v;if(c)v?c.suspend():c.resume()};
 M.stop=()=>{if(c){try{c.close()}catch(_){}c=null;M.on=false}};
 addEventListener('visibilitychange',()=>{if(c)document.hidden||M.quiet?c.suspend():c.resume()});
 const env=(g,v,d,t0)=>{g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+.006);g.gain.exponentialRampToValueAtTime(.0001,t0+d)},shot=(x,z,v)=>{const g=c.createGain();if(c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan(x,z);g.connect(p);p.connect(lp)}else g.connect(lp);g.gain.value=v;return g};
 const hiss=(o,f,d,v,type='bandpass',q=.8,w=0)=>{const t=c.currentTime+w,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;env(g,v,d,t);s.connect(b);b.connect(g);g.connect(o);s.start(t,Math.random()*1.4,d+.05)},tone=(o,f,d,v,type='sine',f2,w=0)=>{const t=c.currentTime+w,s=c.createOscillator(),g=c.createGain();s.type=type;s.frequency.setValueAtTime(f,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+d);env(g,v,d,t);s.connect(g);g.connect(o);s.start(t);s.stop(t+d+.05)};
 /* short events; k is how strong */
 M.hear=(n,x,z,k=1)=>{if(!M.on||document.hidden)return;const now=c.currentTime,gap={crash:.07,splash:.12,thump:.16,horn:.5}[n]||0;if(gap&&now<(cool[n]||0))return;cool[n]=now+gap;const d=Math.hypot(x-P.x,z-P.z),v=n==='beep'||n==='gate'||n==='win'||n==='drumL'||n==='drumR'||n==='drumB'||n==='arrow'||n==='thock'||n==='thunder'?1:SND.near(d,n==='horn'?95:80);if(v<.01)return;M.n++;const o=shot(x,z,v),e=eraAt(x,z);k=Math.min(1,k);
  if(n==='crash'){hiss(o,520,.34,.5*k,'lowpass');tone(o,96,.3,.42*k,'sine',38);if(e){hiss(o,3400,.5,.2*k,'highpass',.7,.03);for(let i=0;i<4;i++)tone(o,900+Math.random()*2400,.18,.05*k,'triangle',500,.02+i*.05*Math.random()*2)}else{tone(o,210,.12,.2*k,'square',90);hiss(o,1200,.2,.2*k)}}
  else if(n==='thunder'){/* a crack, then a long roll */if(k>.8)hiss(o,2100,.35,.16*k,'bandpass',.4);for(const[f,d,v,w]of[[170,1.6,.5,0],[95,2.9,.6,.25],[130,2.2,.3,1.1],[70,3.2,.34,1.7]])hiss(o,f*(.85+Math.random()*.3),d,v*k,'lowpass',.5,w)}
  else if(n==='splash'){hiss(o,1700,.42,.24*k,'bandpass',.5);hiss(o,600,.3,.16*k,'lowpass')}
  else if(n==='thump'){tone(o,70,.2,.4*k,'sine',34);hiss(o,260,.14,.22*k,'lowpass')}
  else if(n==='horn'){if(e===0){tone(o,330,.18,.1,'triangle',260);tone(o,300,.24,.09,'triangle',210,.2)}else if(e===2){tone(o,880,.3,.09,'sine',1180);tone(o,1320,.3,.05,'sine',1760)}else{const f=350+(k*97%1)*110;for(const q of[1,1.26])tone(o,f*q,.38,.085,'sawtooth')}}
  else if(n==='drumL'){tone(o,138,.34,.42*k,'sine',62);hiss(o,300,.06,.16*k,'lowpass')}
  else if(n==='drumR'){tone(o,330,.15,.24*k,'sine',190);hiss(o,1900,.07,.2*k)}
  else if(n==='drumB'){tone(o,92,.24,.3*k,'sine',52);hiss(o,200,.05,.1*k,'lowpass')}
  else if(n==='arrow'){tone(o,210,.16,.16,'triangle',120);hiss(o,2600,.26,.08,'bandpass',.6,.02)}
  else if(n==='thock'){tone(o,240,.08,.24*k,'triangle',120);hiss(o,900,.06,.2*k)}
  else if(n==='yip'){tone(o,980,.09,.1,'triangle',1500);tone(o,1100,.1,.1,'triangle',1650,.14)}
  else if(n==='beep')tone(o,k>=1&&X.go?.()?988:660,.22,.16,'triangle');
  else if(n==='burn'){hiss(o,900,.5,.16*k,'lowpass',.5);hiss(o,240,.5,.14*k,'lowpass')}
  else if(n==='boom'){tone(o,74,.5,.34*k,'sine',34);hiss(o,420,.7,.2*k,'lowpass');hiss(o,3600,.9,.035*k,'highpass',.7,.3)}
  else if(n==='cry'){/* a falcon: a few short, falling calls */for(let i=0;i<4;i++){tone(o,2950-i*90,.16,.07*k,'sawtooth',2300-i*70,i*.19);tone(o,2960-i*90,.15,.06*k,'triangle',2320-i*70,i*.19)}}
  else if(n==='gate'){tone(o,784,.14,.14,'triangle');tone(o,1175,.24,.14,'triangle',null,.08)}
  else if(n==='win')[523,659,784,1047].forEach((f,i)=>tone(o,f,.34,.15,'triangle',null,i*.12))};
 M.step=(dt,gas)=>{if(!M.on)return;const slow=RD.SL.k,sl=.55+.45*slow,cityK=cityMask(P.x,P.z);to(lp.frequency,slow>.9?18000:900+slow*2600,.12);
  /* engine: pitch follows the turns in the gear, a changed gear lets the turns drop first */const v=Math.abs(P.csp),[g,r]=SND.rev(v),lift=RD.SP.air>.1&&gas>0?.35:0;E.r+=((P.ride?.16+r*.84+lift:0)-E.r)*Math.min(1,dt*(g!==E.gr?16:7));E.gr=g;const f=(30+E.r*92)*sl*(1+.012*Math.sin(c.currentTime*31));for(const[o,m]of[[E.a,1],[E.b,.5],[E.d,1.508]])to(o.frequency,f*m,.03);to(E.f.frequency,170+E.r*900*(.45+.55*Math.abs(gas)),.06);to(E.g.gain,P.ride?.055+.07*Math.abs(gas)+.035*E.r:0,.09);
  const road=RD.SP.on.reduce((a,b)=>a+b,0)/4;to(W.g.gain,Math.min(.16,v*v*.00016)*(P.ride?1:0)+(1-cityK)*.02*(1+.5*Math.sin(c.currentTime*.7))+X.weather().sand*.13*(1+.35*Math.sin(c.currentTime*1.1)),.2);to(RN.g.gain,X.weather().rain*.075,.4);to(BO.g.gain,X.boost()*.16,.06);to(W.b.frequency,(330+v*22)*sl,.2);
  const sk=P.ride?Math.min(1,RD.SP.slip*.12)*road:0;to(K.g.gain,sk*(cityK>.5?.2:.1),.05);to(K.b.frequency,(cityK>.5?1500:520)*sl+v*8,.06);to(C.g.gain,cityK*.03*(U.uB.value===0?1.25:1),.5);
  const h=RD.SP.hit;if(h>prevHit+.18&&!(RD.SP.air>.1))M.hear('thump',P.x,P.z,Math.min(1,h));prevHit=h;
  /* the nearest moving cars */const L=RD.TR.filter(q=>q.on&&!q.w&&Math.hypot(q.x-P.x,q.z-P.z)<70).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,tv.length);for(const t of tv)if(t.car&&!L.includes(t.car))t.car=null;for(const q of L)if(!tv.some(t=>t.car===q)){const t=tv.find(t=>!t.car);if(t){t.car=q;t.g.gain.cancelScheduledValues(c.currentTime);t.g.gain.setTargetAtTime(0,c.currentTime,.02)}}
  for(const t of tv){const q=t.car;if(!q){to(t.g.gain,0,.15);continue}const d=Math.hypot(q.x-P.x,q.z-P.z),e=eraAt(q.x,q.z),n=SND.near(d,70),dop=1-Math.max(-.12,Math.min(.12,((q.x-P.x)*Math.sin(q.yaw)+(q.z-P.z)*Math.cos(q.yaw))/(d||1)*q.v*.006));
   if(e===2){to(t.o.frequency,(180+q.v*9)*dop*sl);to(t.o2.frequency,(271+q.v*13.5)*dop*sl);to(t.f.frequency,900);to(t.tg.gain,.25)}else{to(t.o.frequency,(e?34+q.v*4.4+q.seed*9:20)*dop*sl);to(t.o2.frequency,(e?68+q.v*8.8:26)*dop*sl);to(t.f.frequency,(e?260+q.v*42:420)*dop);to(t.tg.gain,.35+q.v*.05)}
   /* carts have no engine: hoofs and wheels */to(t.g.gain,n*(e===0?Math.min(.12,q.v*.05)*(.35+.65*Math.max(0,Math.sin(q.wh*2.2))):e===2?.05:.09+q.v*.004),.05);if(t.p)to(t.p.pan,pan(q.x,q.z),.08)}};
 return M}
if(typeof module!=='undefined')module.exports={SND};
