/* ================= 159.0 street sound: engines, horns, brakes and spray of the city traffic of 155 =================
   Two or three engine voices follow the nearest cars. They run through the game's own effects bus, so the sound switch, the radio ducking and the pause already apply.
   The voices are made on the first car that is heard and stay silent (gain 0) everywhere else. */
const ENG159={a:null,v:[]};
/* loudness, side and pitch of one car for the player: pure numbers, so the test can check them */
function mix159(g,c){const P=g.P,dx=c.x-P.x,dy=c.y-P.y,d=Math.hypot(dx,dy),yaw=g.yaw||0,near=d>=1000?0:Math.pow(1-d/1000,2),app=d>1?-(dx*Math.cos(c.a)+dy*Math.sin(c.a))/d*c.v:0;return{gain:near*(.045+Math.min(.05,c.v*.00022)),pan:d>1?clamp((dy*Math.cos(yaw)-dx*Math.sin(yaw))/d,-.85,.85):0,hz:(30+c.v*.24+(c.n%4)*4)*(1+clamp(app*.00035,-.1,.1)),d}}
function engines159(a,g,on){const c=a.ctx,E=ENG159;if(!c||!a.fxBus)return;const cars=on&&g&&typeof CITY155!=='undefined'&&CITY155.live&&CITY155.g===g?CITY155.cars:null;
 if(E.a!==a.fxBus){if(!cars)return;/* a new audio context: new voices */E.a=a.fxBus;E.v=[];for(let i=0;i<(MOB?2:3);i++){const o=c.createOscillator(),o2=c.createOscillator(),f=c.createBiquadFilter(),q=c.createGain(),p=c.createStereoPanner?c.createStereoPanner():null;o.type='sawtooth';o2.type='triangle';f.type='lowpass';f.frequency.value=300;q.gain.value=0;o.connect(f);o2.connect(f);f.connect(q);if(p){q.connect(p);p.connect(a.fxBus)}else q.connect(a.fxBus);o.start();o2.start();E.v.push({o,o2,f,q,p,car:null})}}
 const t=c.currentTime,L=cars?cars.filter(k=>!k.off&&!k.w).map(k=>[k,mix159(g,k)]).filter(k=>k[1].gain>.0015).sort((x,y)=>x[1].d-y[1].d).slice(0,E.v.length):[];
 for(const v of E.v)if(v.car&&!L.some(k=>k[0]===v.car)){v.car=null}for(const k of L)if(!E.v.some(v=>v.car===k[0])){const v=E.v.find(v=>!v.car);if(v)v.car=k[0]}
 for(const v of E.v){const k=v.car&&L.find(k=>k[0]===v.car);if(!k){v.q.gain.setTargetAtTime(0,t,.1);continue}const m=k[1];v.o.frequency.setTargetAtTime(m.hz,t,.08);v.o2.frequency.setTargetAtTime(m.hz*2.01,t,.08);v.f.frequency.setTargetAtTime(220+k[0].v*3.2,t,.1);v.q.gain.setTargetAtTime(m.gain,t,.12);if(v.p)v.p.pan.setTargetAtTime(m.pan,t,.1)}}
/* a driver who waits behind something loses patience; a hard stop squeals */
function voice159(g,c,acc){const d=Math.hypot(c.x-g.P.x,c.y-g.P.y);if(d>760)return;try{if(acc<-330&&c.v>70)A.sfx('skid159',c.x,c.y);if(c.wait>2.6&&!(c.honk>g.t)){c.honk=g.t+6+Math.random()*10;if(Math.random()<.55)A.sfx('horn159',c.x,c.y,(c.n%4)/3)}}catch(_){}}
if(window.__QA)window.__ENG159={ENG159,mix159,engines159,voice159};
