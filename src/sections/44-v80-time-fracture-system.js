/* ===================== v80 TIME FRACTURE SYSTEM =====================
   MerfShark's time watch swaps the mission between two versions of the SAME place without leaving it: Ancient Rome (80 CE)
   and Rome 2380. Each era has its own solid geometry (a gate that only exists in one, a security grid that only exists in
   the other, gladiator barricades vs energy pylons in the arena), its own props, light and colour, and the switch keeps
   position, camera, health, weapons, ammo and objectives. The destination is validated before the swap: if the player would
   end up inside something solid, the nearest free spot is used, and if there is none the jump is refused and refunded.
   Data-driven: a mission opts in with tf:'<site>' and TF_SITES[site] lays out the shared and per-era solids; nothing else in
   the engine has to know about eras (era solids are swapped in and out of L.decks, which every collision test already uses).
   Resource: rechargeable temporal energy (TF_CFG), free inside puzzle zones, never able to block progress (it always
   recharges, and forced switches by Koko cost nothing). Reduced motion / low effects: no wave, no particles, a short fade.
   Koko's boss fight (eu2 stage 3) layers his own temporal device on top: he forces era switches with a 1.5 s warning,
   and switching the timeline back against him knocks him out of phase (stunned, double damage). */
const TF_CFG={max:100,cost:40,bossCost:20,regen:11,bossRegen:18,cd:1.1,dur:1.25,swapAt:.52,warn:1.5,desync:3.2,radius:18};
const TF_ERAS=[{id:'ancient',name:'ANCIENT ROME',yr:'80 CE',col:'#ffcf6a',filt:'sepia(.1) saturate(1.06)'},
 {id:'future',name:'ROME 2380',yr:'2380 CE',col:'#3ff0ff',filt:'saturate(.8) contrast(1.1) brightness(.97) hue-rotate(6deg)'}];
const TF_SITES={
 /* the Colosseum: the Arch of Titus precinct is the time-gate puzzle, the arena is Koko's boss floor */
 colosseum(g){const lm=g.L.lm,ax=lm.x+COL.ARCH[0],ay=lm.y+COL.ARCH[1],x0=ax-640,x1=ax+640,y0=ay-360,y1=ay+430,gw=230,T=34;
  const S=(x,y,w,d,o)=>mkDeck(x,y,w,d,0,0,Object.assign({solid:true,wall:true,tf:1},o||{}));
  const common=[S((x0+ax-gw/2)/2,y0,ax-gw/2-x0,T,{k:'wall'}),S((ax+gw/2+x1)/2,y0,x1-ax-gw/2,T,{k:'wall'}),S(ax,y1,x1-x0+T,T,{k:'wall'}),S(x0,(y0+y1)/2,T,y1-y0,{k:'wall'}),S(x1,(y0+y1)/2,T,y1-y0,{k:'wall'})];
  const cx=lm.x,cy=lm.y,era=[[S(ax,y0,gw,T,{k:'gate'})],[S(ax,ay-205,x1-x0-T,16,{k:'laser'})]];
  /* arena cover: wooden gladiator barricades in 80 CE, energy pylons in 2380 (different cover, different lanes) */
  for(const[dx,dy,a]of[[-520,-260,.3],[520,260,.3],[-520,300,-.4],[520,-300,-.4]])era[0].push(mkDeck(cx+dx,cy+dy,150,26,46,a,{tf:1,k:'barricade'}));
  for(let i=0;i<6;i++){const a=i/6*TAU+.26;era[1].push(S(cx+Math.cos(a)*640,cy+Math.sin(a)*380,46,46,{k:'pylon'}))}
  return{common,era,ax,ay,x0,x1,y0,y1,gw,arena:{x:cx,y:cy},
   free:[{x:ax,y:ay-150,r:780}],
   prompts:[{x:ax,y:y0-60,r:320,era:0,k:'gate'},{x:ax,y:ay-260,r:260,era:1,k:'laser',inside:[x0,y0+20,x1,y1]}]}}};
/* 5.3.1: optional regional temporal survey puzzles, mission-local state. */
const TF_REGIONS531={nazca:{years:['500 BCE – 500 CE','2380 CE'],names:['NAZCA DESERT','NAZCA 2380'],clue:'Nazca artists exposed pale ground beneath dark stones.'},sphinx:{years:['c. 1400 BCE','2380 CE'],names:['GIZA PLATEAU','GIZA 2380'],clue:'Compare the ancient monument with a fictional future survey.'},greatwall:{years:['1368–1644','2380 CE'],names:['MING FRONTIER','BADALING 2380'],clue:'Watchtowers once relayed warnings along the wall.'},
 canyon:{years:['1869','2380 CE'],names:['RED CANYON','CANYON 2380'],clue:'Compare two fictional expedition signals.'},
 stonehenge:{years:['c. 3000–2000 BCE','2380 CE'],names:['SALISBURY PLAIN','PLAIN 2380'],clue:'A fictional signal crosses the timeline.'},
 rapanui:{years:['c. 1250–1500','2380 CE'],names:['RAPA NUI','RAPA NUI 2380'],clue:'Record a fictional expedition signal away from the monuments.'},
 pole:{years:['1911–1912','2380 CE'],names:['POLAR EXPEDITION','POLAR STATION 2380'],clue:'Compare fictional expedition records.'}};
function tfEra531(g,e){const r=TF_REGIONS531[g.tf.site];return r?{...TF_ERAS[e],name:r.names[e],yr:r.years[e]}:TF_ERAS[e]}
function tfRegionalSite531(g){return {common:[],era:[[],[]],free:[],prompts:[],regional:true,expansion61:!!(g&&g.m&&['canyon','stonehenge','rapanui','pole'].includes(g.m.tf))}}
for(const k of Object.keys(TF_REGIONS531))TF_SITES[k]=tfRegionalSite531;
function tfSurvey531(g){const T=g.tf;if(!T.s.regional||T.s.expansion61)return;const P=g.P;if(!T.survey){T.survey={seen:[false,false],done:false,slow:0,used:false};tfMsg(g,'TEMPORAL SURVEY: visit both eras · '+TF_REGIONS531[T.site].clue,5)} }
function tfSurveyShift531(g){const T=g.tf;if(!T.s.regional||T.s.expansion61)return;tfSurvey531(g);const q=T.survey;q.seen[T.era]=true;if(q.seen.every(Boolean)&&!q.done){q.done=true;tfMsg(g,'SURVEY COMPLETE · time focus unlocked [Y]',4)}}
function tfFocus531(g){const T=g&&g.tf,q=T&&T.survey;if(mode!=='play'||!q||!q.done||q.used||T.t>=0||T.energy<25||g.P.hp<=0||g.winT>0||g.failT>0)return false;T.energy-=25;q.used=true;q.slow=3;tfMsg(g,'TIME FOCUS · 3 seconds',2);return true}
function tfEnemyScale531(g,dt){const q=g&&g.tf&&g.tf.survey;if(!q||q.slow<=0)return 1;q.slow=Math.max(0,q.slow-dt);return .5}
function tfInit(g){const st=TF_SITES[g.m.tf];if(!st)return;const s=st(g);g.tf={site:g.m.tf,s,era:0,energy:TF_CFG.max,cd:0,t:-1,dir:0,swapped:false,lock:0,forced:false,raise:0,
  wave:null,said:{},kera:0,warnT:0,desyncT:0,flipT:0,phase:0,hz:[],n:0,visits:[1,0],eraTime:[0,0],hazardsByEra:[[],[]],lastShift:null,successful:0};
 g.L.decks=(g.L.decks||[]).filter(d=>!d.tf).concat(s.common);tf61Init(g);tfApplyDecks(g);tfGrade(g,0);TF_DIRTY=1;tfSurvey531(g)}
function tfApplyDecks(g){const T=g.tf,L=g.L;L.decks=L.decks.filter(d=>!d.tfE).concat(T.s.era[T.era].map(d=>(d.tfE=1,d)));
 /* anything standing where solid ground just appeared is pushed clear (enemies, pickups stay where they are) */
 for(const e of g.en)if(!e.dead&&!e.fly)try{deckFix(L,e,e.r||14,0)}catch(_){}}
/* is (x,y) free of solids in era e? */
function tfFree(g,e,x,y,r){const T=g.tf,z=g.v3?Math.max(0,Number.isFinite(g.P.z)?g.P.z:0):0;if(!T.s.era[e]||!tfCommonFree61(g,x,y,r))return false;
 for(const d of T.s.era[e])if(deckBlock(d,x,y,r,z))return false;return true}
 /* Bounded outward search, never tunnel across geometry shared by both eras. */
function tfSafe(g,e,x,y){const r=tf61Radius(g);if(!tfCommonFree61(g,x,y,r))return null;if(tfFree(g,e,x,y,r))return{x,y,moved:false};
 for(let d=16;d<=256;d+=16){const n=Math.min(48,Math.max(8,Math.round(d/6)));for(let i=0;i<n;i++){const a=i/n*TAU,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;
  if(tfFree(g,e,px,py,r)&&tfCommonPath61(g,x,y,px,py,r))return{x:px,y:py,moved:true}}}return null}
function tfInFree(g){const P=g.P;return g.tf.s.free.some(z=>hyp(z.x-P.x,z.y-P.y)<z.r)}
function tfCost(g){const T=g.tf;if(tfInFree(g))return 0;return g.boss&&!g.boss.dead&&g.boss.type==='koko'?TF_CFG.bossCost:TF_CFG.cost}
function tfMsg(g,s,t){g.banner=s;g.bannerT=t||1.6}
/* the player presses the watch (button / T). Forced = Koko's device (no cost, no checks the player has to pass) */
function tfActivate(g,forced){const T=g&&g.tf;if(!T||mode!=='play'||g.winT>0||g.failT>0||g.P.hp<=0)return false;if(T.t>=0||!Number.isFinite(g.P.x)||!Number.isFinite(g.P.y))return false;T.energy=tfEnergy53(T.energy,0);
 if(!forced){if(T.lock>0){tfMsg(g,'KOKO IS HOLDING THE TIMELINE · WAIT');tfSnd('deny');return false}if(T.cd>0){tfSnd('deny');return false}
  const c=tfCost(g);if(T.energy<c){tfMsg(g,'WATCH RECHARGING · '+Math.floor(T.energy/c*100)+'%');tfSnd('deny');return false}T.energy-=c;T.paid=c}else T.paid=0;
 if(typeof tf61BeforeShift==='function')tf61BeforeShift(g);T.t=0;T.forced=!!forced;T.swapped=false;T.to=1-T.era;T.n++;T.ox=g.P.x;T.oy=g.P.y;tfSnd('charge');if(!forced)vib([12,30,12]);return true}
function tfSwap(g){const T=g.tf,P=g.P,to=T.to;const sp=tfSafe(g,to,P.x,P.y);
 if(!sp){/* nowhere safe to stand in that era: refuse gracefully, refund */T.energy=Math.min(TF_CFG.max,T.energy+(T.paid||0));T.t=-1;T.paid=0;T.cd=.4;tf61Denied(g);tfMsg(g,'NO SAFE GROUND IN '+tfEra531(g,to).yr+' · JUMP CANCELLED',2);tfSnd('deny');return false}
 if(sp.moved){P.x=sp.x;P.y=sp.y;P.vx*=.3;P.vy*=.3}
 const from=T.era;tfCommit53(T,to);tf61AfterShift(g,from,sp);T.swapped=true;T.paid=0;if(T.forced)T.kera=to;tfApplyDecks(g);tfGrade(g,1);T.wave={x:P.x,y:P.y,t:0};T.cd=TF_CFG.cd;
 const E=tfEra531(g,to);tfMsg(g,E.name+' · '+E.yr,1.8);tfSnd('swap');if(!reduceMotion&&!FXLOW)shake(4);vib([30,20,60]);
 if(g.boss&&g.boss.type==='koko'&&!g.boss.dead)tfDesync(g);if(!T.forced)try{objEvent('timeshift')}catch(_){}tfSurveyShift531(g);return true}
function tfTick(g,dt){if(!g.tf){if(g.m.tf)tfInit(g);if(!g.tf)return}const T=g.tf,P=g.P;
 const boss=g.boss&&!g.boss.dead&&g.boss.type==='koko'&&g.boss.intro<=0;
 if(!Number.isFinite(dt)||dt<=0)return;dt=Math.min(dt,.1);T.eraTime[T.era]+=dt;T.energy=tfEnergy53(T.energy,T.t<0?(boss?TF_CFG.bossRegen:TF_CFG.regen)*dt:0);T.cd=Math.max(0,T.cd-dt);T.lock=Math.max(0,T.lock-dt);
 if(T.t>=0){T.t+=dt;if(!T.swapped&&T.t>=TF_CFG.dur*TF_CFG.swapAt)tfSwap(g);if(T.t>=TF_CFG.dur)T.t=-1}
 if(T.wave){T.wave.t+=dt;if(T.wave.t>1.6)T.wave=null}
 T.raise=lerp(T.raise,T.t>=0&&!T.forced?1:0,1-Math.exp(-dt*(T.t>=0?14:6)));
 /* contextual hints: the watch notices another timeline */
 for(const q of T.s.prompts){if(T.era!==q.era||T.said[q.k+T.era])continue;if(q.inside&&!(P.x>q.inside[0]&&P.y>q.inside[1]&&P.x<q.inside[2]&&P.y<q.inside[3]))continue;if(hyp(q.x-P.x,q.y-P.y)<q.r&&(q.k!=='gate'||g.objs.some(o=>o.t==='extract'))){T.said[q.k+T.era]=1;T.pulse=4;
  if(q.k==='gate'){tfMsg(g,'SEALED IN 80 CE · THE WATCH SENSES ANOTHER TIMELINE  [T]',3);queueRadio([["LENA","That gate has been barred since Koko's men chained it. But this square is still here in 2380. Twist the watch, Fang."]])}
  else{tfMsg(g,'A 2380 SECURITY GRID · IN 80 CE IT DOES NOT EXIST YET  [T]',3);queueRadio([["LENA","A laser grid. Nobody will build that for two thousand years. You're past the gate now, so go back to Rome."]])}}}
 if(boss)tfBoss(g,dt);else if(T.kera!==T.era&&!(g.boss&&g.boss.type==='koko'))T.kera=T.era;
 T.pulse=Math.max(0,(T.pulse||0)-dt);tfHazards(g,dt);tfHud(g)}
/* ---------------- Koko's temporal device ---------------- */
function tfBoss(g,dt){const T=g.tf,b=g.boss,fr=b.hp/b.max;
 if(T.phase===0){T.phase=1;T.kera=T.era;queueRadio([["KOKO","A watch? Cute. I built a better one, shark. Let me show you what this arena looks like after you lose."]])}
 const want=fr>.7?1:fr>.35?2:3;if(want>T.phase){T.phase=want;if(g.v3)impact129(g,b,want);if(want===2){T.flipT=.6;queueRadio([["LENA","He's dragging the arena into 2380! When he switches, switch it back on him. Out of his own timeline he can't defend himself."]])}
  if(want===3){T.flipT=.4;tfMsg(g,'TEMPORAL COLLAPSE · THE ARENA IS COMING APART',2.6);queueRadio([["KOKO","Both centuries at once! Which one are you standing in, shark?"]])}}
 T.desyncT=Math.max(0,T.desyncT-dt);
 if(T.phase>=2&&T.t<0&&T.warnT<=0){T.flipT-=dt;if(T.flipT<=0){T.warnT=TF_CFG.warn;T.lock=TF_CFG.warn+.3;tfMsg(g,'KOKO IS BENDING TIME',TF_CFG.warn);tfSnd('warn');ring(g,b.x,b.y,140,'#c77dff',.9)}}
 if(T.warnT>0){T.warnT-=dt;const drag=Math.pow(.9,dt*60);b.vx*=drag;b.vy*=drag;if(T.warnT<=0){T.warnT=0;const started=tfActivate(g,true);T.flipT=started?(T.phase>=3?6.2:9.5):.5;T.lock=started?.9:0}}
 /* final phase: time rifts open (telegraphed rings) */
 if(T.phase>=3){T.rT=(T.rT??2)-dt;if(T.rT<=0){T.rT=3.1;const P=g.P;for(let i=0;i<3;i++){const a=g.t*1.7+i*TAU/3,d=i?140+Math.random()*120:0;if(T.hz.length<6)T.hz.push({x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,r:74,t:0,warn:1.3,dmg:8})}}}}
/* the player turned the timeline back against Koko: he is out of phase */
function tfDesync(g){const T=g.tf,b=g.boss;if(T.phase<2||T.forced)return;if(T.era!==T.kera){T.desyncT=TF_CFG.desync;b.stun=Math.max(b.stun||0,1.6);b.vx=b.vy=0;tfMsg(g,'TEMPORAL DESYNC · KOKO IS EXPOSED',1.8);ring(g,b.x,b.y,160,'#3ff0ff',.8);A.sfx('medal');T.kera=T.era}}
function tfHazards(g,dt){const T=g.tf,P=g.P;if(!T.hz.length)return;for(const h of T.hz){h.t+=dt;if(!h.hit&&h.t>=h.warn){h.hit=true;ring(g,h.x,h.y,h.r,'#c77dff',.5);if(hyp(P.x-h.x,P.y-h.y)<h.r+10)hurtPlayer(h.dmg)}}T.hz=T.hz.filter(h=>h.t<h.warn+.4)}
/* Koko's damage depends on phase: shielded by his own era from phase 2, doubled while out of phase */
{const _he=hitEnemy;hitEnemy=function(e,dmg,...a){const g=G;if(g&&g.tf&&e&&e===g.boss&&e.type==='koko'&&g.tf.phase>=2)dmg*=g.tf.desyncT>0?2:.5;return _he(e,dmg,...a)}}
/* ---------------- colour grade, sound, HUD ---------------- */
function tfGrade(g,pulse){const T=g.tf;if(!T)return;const f=TF_ERAS[T.era].filt;for(const id of['cv','v3']){const el=document.getElementById(id);if(!el)continue;
 if(pulse&&!reduceMotion&&!FXLOW){el.style.transition='none';el.style.filter=f+' brightness(1.12) saturate(1.2)';requestAnimationFrame(()=>{if(G!==g||g.tf!==T||TF_ERAS[T.era].filt!==f||!TF_DIRTY)return;el.style.transition='filter .55s ease-out';el.style.filter=f})}else{el.style.transition='';el.style.filter=f}}}
function tfClear(){for(const id of['cv','v3']){const el=document.getElementById(id);if(el&&/hue-rotate\(6deg\)|sepia\(\.1\)/.test(el.style.filter)){el.style.transition='';el.style.filter=''}}const w=document.getElementById('tfw');if(w)w.hidden=true}
function tfSnd(k){const cue={charge:'timeCharge69',swap:'timeSwap69',warn:'timeWarn69',deny:'timeDeny69'}[k];if(cue&&typeof A!=='undefined'&&typeof A.sfx==='function')A.sfx(cue)}
function tfHudMake(){let w=document.getElementById('tfw');if(w)return w;w=document.createElement('button');w.id='tfw';w.type='button';w.setAttribute('aria-label','Time watch: switch timeline (T)');
 const R=[..."XII I II III IV V VI VII VIII IX X XI".split(' ')].map((n,i)=>{const a=i/12*TAU-Math.PI/2;return`<text x="${(50+Math.cos(a)*33).toFixed(1)}" y="${(52.5+Math.sin(a)*33).toFixed(1)}">${n}</text>`}).join('');
 w.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="bz" cx="50" cy="50" r="47"/><circle class="en" cx="50" cy="50" r="47" pathLength="100"/><circle class="fc" cx="50" cy="50" r="40"/><g class="nm">${R}</g><g class="hd"><line x1="50" y1="50" x2="50" y2="22"/><line class="m" x1="50" y1="50" x2="68" y2="50"/></g><circle class="pv" cx="50" cy="50" r="3.2"/></svg><span class="lb"></span><kbd>T</kbd>`;
 w.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(G)tfActivate(G,false)});w.addEventListener('click',e=>{if(e.detail===0&&G)tfActivate(G,false)});(document.body).appendChild(w);return w}
function tfHud(g){const T=g.tf,w=tfHudMake();const hidden=mode!=='play'||g.winT>0||g.failT>0||g.P.hp<=0;if(w.hidden!==hidden)w.hidden=hidden;const c=tfCost(g),ok=T.energy>=c&&T.cd<=0&&T.lock<=0&&T.t<0;
 const k=T.t>=0?'go':ok?'rdy':'chg';if(w.dataset.k!==k)w.dataset.k=k;w.dataset.era=TF_ERAS[T.era].id;const pct=Math.round(T.energy/TF_CFG.max*100);if(w.dataset.p!==String(pct)){w.dataset.p=pct;w.style.setProperty('--en',pct)}
 const lb=tfEra531(g,T.era).yr+' → '+tfEra531(g,1-T.era).yr+' · '+(T.t>=0?'SHIFTING':T.lock>0?'LOCKED':T.cd>0?'WAIT':c===0?'FREE':T.energy<c?'CHARGING':c+' ENERGY');if(w.dataset.lb!==lb){w.dataset.lb=lb;w.querySelector('.lb').textContent=lb;w.setAttribute('aria-label','Time watch: '+lb+' (T)')}
 const pu=(T.pulse||0)>0;w.classList.toggle('pulse',pu);w.classList.toggle('warn',T.warnT>0);
 const hd=w.querySelector('.hd');const ang=T.t>=0&&!reduceMotion?Math.round(T.t/TF_CFG.dur*720):0;if(w.dataset.ang!==String(ang)){w.dataset.ang=ang;hd.style.transform=`rotate(${ang}deg)`}}
/* ---------------- 2D board ---------------- */
function tfDraw2D(g){const T=g.tf;if(!T)return;cx.save();const dr=(d,fill,stroke)=>{cx.save();cx.translate(d.x,d.y);cx.rotate(Math.atan2(d.s,d.c));cx.fillStyle=fill;cx.fillRect(-d.hw,-d.hd,d.hw*2,d.hd*2);if(stroke){cx.strokeStyle=stroke;cx.lineWidth=2;cx.strokeRect(-d.hw,-d.hd,d.hw*2,d.hd*2)}cx.restore()};
 for(const d of T.s.common)dr(d,'#b9a98a','#6a5c48');for(const d of T.s.era[T.era])dr(d,d.k==='laser'?'rgba(255,60,90,.85)':d.k==='pylon'?'#3ff0ff':d.k==='gate'?'#5a4a3a':d.k==='relay61'?'#62e6ff':d.k==='stone61'?'#b5a18a':'#8a6a44',d.k==='gate'?'#2a1e14':null);
 for(const h of T.hz){cx.strokeStyle='#c77dff';cx.globalAlpha=.4+.4*Math.min(1,h.t/h.warn);cx.lineWidth=3;cx.beginPath();cx.arc(h.x,h.y,h.r*Math.min(1,h.t/h.warn),0,TAU);cx.stroke()}cx.restore();tf61Draw2D(g)}
/* ---------------- 3D ---------------- */
function tfTex(k){const C=tfTex.c||(tfTex.c={});if(C[k])return C[k];const c=document.createElement('canvas');c.width=c.height=k==='ring'||k==='glow'?256:128;const x=c.getContext('2d'),W=c.width;
 if(k==='ring'){const gr=x.createRadialGradient(W/2,W/2,W*.3,W/2,W/2,W/2);gr.addColorStop(0,'rgba(63,240,255,0)');gr.addColorStop(.7,'rgba(63,240,255,.55)');gr.addColorStop(.86,'rgba(255,215,120,1)');gr.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=gr;x.fillRect(0,0,W,W)}
 else if(k==='glow'){const gr=x.createRadialGradient(W/2,W/2,0,W/2,W/2,W/2);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,W,W)}
 else if(k==='wall'){const gr=x.createLinearGradient(0,0,0,W);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.6,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,.9)');x.fillStyle=gr;x.fillRect(0,0,W,W)}
 else if(k==='holo'){x.fillStyle='rgba(63,240,255,.12)';x.fillRect(0,0,W,W);x.strokeStyle='rgba(63,240,255,.9)';x.lineWidth=3;x.strokeRect(4,4,W-8,W-8);x.globalAlpha=.35;for(let y=0;y<W;y+=6){x.fillStyle='#3ff0ff';x.fillRect(0,y,W,1)}x.globalAlpha=1;x.fillStyle='#bff8ff';x.font='bold 22px sans-serif';x.textAlign='center';x.fillText('SPQR',W/2,W/2-6);x.font='bold 14px sans-serif';x.fillText('MMCCCLXXX',W/2,W/2+16)}
 else{/* roman numeral sprite */x.fillStyle='rgba(0,0,0,0)';x.fillRect(0,0,W,W);x.shadowColor='#ffcf6a';x.shadowBlur=14;x.fillStyle='#ffe7a8';x.font='bold 54px "Cinzel",serif';x.textAlign='center';x.textBaseline='middle';x.fillText(k,W/2,W/2)}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return C[k]=t}
function tfBanner(T3,w,h,col){
 const quality=w<=44&&!S.set.batt&&gfxLevel()>0;
 const geo=new T3.PlaneGeometry(w,h,quality?28:10,quality?56:20);
 geo.translate(0,-h/2,0);
 const pos=geo.attributes.position,c=new T3.Color(),gilt=new T3.Color(0xf2c172).convertSRGBToLinear(),colors=new Float32Array(pos.count*3);
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i)*2/w,y=-pos.getY(i)/h,ax=Math.abs(x),v=Math.abs(y-.45);
  const crest=Math.max((1-motion67Smooth((Math.abs(ax-v*3.4)-.028)/.092))*(1-motion67Smooth((v-.13)/.017)),
   (1-motion67Smooth((Math.abs(v-.137)-.006)/.015))*(1-motion67Smooth((ax-.46)/.1)));
  const gold=(ax>.83&&ax<.96)||Math.abs(y-.85)<.013||y<.024;
  c.set(gold?'#f2c172':col).convertSRGBToLinear();if(crest>0)c.lerp(gilt,crest);
  const pleat=Math.sin(x*10+.62*y);
  c.multiplyScalar(.82+.15*pleat+.03*Math.sin(y*93+x*37));c.toArray(colors,3*i);
  pos.setY(i,-h*y+(1-ax)*Math.max(0,y-.81)*h*.57);
  pos.setZ(i,2.3*pleat*(.25+y));
 }
 geo.setAttribute('color',new T3.BufferAttribute(colors,3));geo.computeVertexNormals();
 const m=new T3.Mesh(geo,new T3.MeshStandardMaterial({vertexColors:true,roughness:.84,side:T3.DoubleSide}));
 m.castShadow=true;m.userData.flag={base:pos.array.slice(),h,next:-1};return m
}
function tfFlag(m,t,ph){
 const f=m.userData.flag;if(t>=f.last&&t<f.next)return;
 const low=S.set.batt||PERF70.pressure;
 f.last=t;f.next=t+(low?1/15:1/30);
 const p=m.geometry.attributes.position,gust=.62+.26*Math.sin(t*1.19+ph)+.12*Math.sin(t*3.7);
 for(let i=0;i<f.base.length;i+=3){
  const x=f.base[i],y=-f.base[i+1]/f.h,a=2.7*t+ph-y*4.3+x*.049;
  p.array[i]=x+y*y*gust*2.3*Math.cos(a);
  p.array[i+2]=f.base[i+2]+y*gust*(Math.sin(a)*6+Math.sin(5.2*t+ph-y*8+x*.12)*1.8);
 }
 p.needsUpdate=true;m.geometry.computeVertexNormals()
}
function tfBuild(g){const T3=THREE,s=g.tf.s,K={anc:new T3.Group(),fut:new T3.Group(),com:new T3.Group(),flags:[],holo:[],beams:[],items:[]},M=colMats();
 const iron=v3S('#3a3632',{rough:.55,metal:.7}),bronze=v3S('#8a6a3a',{rough:.45,metal:.8}),metal=v3S('#5d6670',{rough:.32,metal:.85}),wood=v3S('#6a4a2c',{rough:.9});
 const neon=c=>new T3.MeshBasicMaterial({color:v3c(c),toneMapped:false}),glass=new T3.MeshStandardMaterial({color:v3c('#9fe8ff'),roughness:.08,metalness:.2,transparent:true,opacity:.28,emissive:v3c('#0a3a48'),depthWrite:false});
 const stC=tfTex.stC||(tfTex.stC=[]),stoneTx=tfTex.st||(tfTex.st=(()=>{const t=new T3.TextureLoader().load('assets/tex_stonewall.jpg',()=>{/* clones made before the image arrived must be re-uploaded */for(const c of stC){c.image=t.image;c.needsUpdate=true}stC.length=0},undefined,()=>{stC.length=0;tfTex.stFail=true});t.wrapS=t.wrapT=T3.RepeatWrapping;t.encoding=T3.sRGBEncoding;t.anisotropy=v3Aniso(8);return t})());
 const stoneM=(w,h)=>{if(tfTex.stFail)return new T3.MeshStandardMaterial({color:v3c('#efe2c8'),roughness:.91,envMapIntensity:.28});const t=stoneTx.clone();if(stoneTx.image&&stoneTx.image.complete&&stoneTx.image.naturalWidth)t.needsUpdate=true;else stC.push(t);t.repeat.set(Math.max(1,w/260),Math.max(1,h/260));return new T3.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.65,color:v3c('#efe2c8'),roughness:.91,envMapIntensity:.28})};
 const box=(grp,mat,w,h,d,x,y,z,ry)=>{const m=new T3.Mesh(v3Geo('box'),mat);m.scale.set(w,h,d);m.position.set(x,y+h/2,z);if(ry)m.rotation.y=ry;m.castShadow=h>20;m.receiveShadow=true;grp.add(m);return m};
 /* many small parts of one material become ONE instanced draw (a few calls per era instead of a hundred) */
 const inst=(grp,mat,L,shadow)=>{if(!L.length)return null;const im=new T3.InstancedMesh(v3Geo('box'),mat,L.length),o=new T3.Object3D();let cx=0,cz=0;L.forEach((q,i)=>{const[w,h,d,x,y,z,ry]=q;o.position.set(x,y+h/2,z);o.rotation.set(0,ry||0,0);o.scale.set(w,h,d);o.updateMatrix();im.setMatrixAt(i,o.matrix);cx+=x;cz+=z});
  im.instanceMatrix.needsUpdate=true;im.castShadow=!!shadow;im.receiveShadow=true;im.frustumCulled=false;im.userData.at=[cx/L.length,cz/L.length];grp.add(im);return im};
 const ax=s.ax,gy=s.y0,gw=s.gw,lm=g.L.lm;
 /* precinct walls (both eras): textured travertine with a cornice; 2380 adds metal cladding and neon strips on the same stones */
 const corn=[],clad=[],cyan=[],gold=[];
 for(const d of s.common){const ry=-Math.atan2(d.s,d.c),L2=Math.max(d.hw,d.hd)*2;box(K.com,stoneM(L2,118),d.hw*2,118,d.hd*2,d.x,0,d.y,ry);corn.push([d.hw*2+8,10,d.hd*2+10,d.x,118,d.y,ry]);
  clad.push([d.hw*2+2,22,d.hd*2+4,d.x,52,d.y,ry]);cyan.push([d.hw*2+3,2.2,d.hd*2+6,d.x,74,d.y,ry]);gold.push([d.hw*2+3,1.6,d.hd*2+6,d.x,128,d.y,ry])}
 for(const sx of[-1,1]){box(K.com,stoneM(52,190),40,190,52,ax+sx*(gw/2+14),0,gy);for(const [y,w,h] of [[0,52,9],[9,46,7],[172,45,5],[180,48,10],[190,52,12]])corn.push([w,h,w+8,ax+sx*(gw/2+14),y,gy,0])}
 inst(K.com,stoneM(400,40),corn,true);
 /* 80 CE: barred iron gate, bronze lock plate, burgundy banners on the piers */
 const bars=[];for(let i=0;i<=10;i++)bars.push([6,170,6,ax-gw/2+6+i*(gw-12)/10,0,gy,0]);for(const y of[30,90,150])bars.push([gw,7,8,ax,y,gy,0]);for(const side of [-1,1]){
  const x=ax+side*(gw/2+14);
  bars.push([52,3,3,x,186,gy-32,0]);
  for(const y of [32,87,142])bars.push([5,11,13,ax+side*(gw/2-8),y,gy,0]);
 }
 inst(K.anc,iron,bars,true);
 const studs41=[];
 for(let i=0;i<=10;i++)for(const y of [32,92,152])
  studs41.push([3.5,3.5,3,ax-gw/2+6+i*(gw-12)/10,y,gy-5,0]);
 for(const side of [-1,1]){
  const x=ax+side*(gw/2+14);
  studs41.push([6,7,6,x+side*26,184,gy-32,0],[6,7,6,x-side*26,184,gy-32,0]);
 }
 inst(K.anc,bronze,studs41,false);
 box(K.anc,bronze,40,26,12,ax,84,gy-8);if(typeof eraProp400==='function'){eraProp400(K.anc,'key',[15,28,4],[ax,97,gy-17]);for(const sx of [-1,1])eraProp400(K.com,'column',[47,194,12],[ax+sx*(gw/2+14),97,gy-28])}for(const sx of[-1,1]){const f=tfBanner(T3,44,120,'#6e1424');f.position.set(ax+sx*(gw/2+14),186,gy-30);K.anc.add(f);K.flags.push(f)}
 /* 2380: the gate is gone, a holographic arch frames the opening; the security grid and its emitters stand inside */
 inst(K.fut,metal,clad,false);inst(K.fut,neon('#3ff0ff'),cyan.concat([[4,170,4,ax-gw/2-4,0,gy-2,0],[4,170,4,ax+gw/2+4,0,gy-2,0]]),false);inst(K.fut,neon('#ffcf6a'),gold,false);
 {const arch=new T3.Mesh(new T3.TorusGeometry(gw/2+4,3.2,8,40,Math.PI),neon('#3ff0ff'));arch.position.set(ax,170,gy);K.fut.add(arch);if(typeof eraProp400==='function')eraProp400(K.fut,'gate',[gw+14,32,12],[ax,208,gy-3]);
  const hp=new T3.Mesh(new T3.PlaneGeometry(gw-10,150),new T3.MeshBasicMaterial({map:tfTex('holo'),transparent:true,opacity:.35,depthWrite:false,side:T3.DoubleSide,toneMapped:false,blending:T3.AdditiveBlending}));hp.position.set(ax,85,gy);hp.rotation.y=Math.PI;K.fut.add(hp);K.holo.push(hp)}
 const posts=[],beams=[],pyl=[],pglass=[],pcore=[],pband=[];
 for(const d of s.era[1]){if(d.k==='laser'){const w=d.hw*2;for(const sx of[-1,1])posts.push([22,120,22,d.x+sx*(w/2-4),0,d.y,0]);for(const y of[18,40,62,84,106])beams.push([w-20,2.4,2.4,d.x,y,d.y,0]);
   const sh=new T3.Mesh(new T3.PlaneGeometry(w-20,110),new T3.MeshBasicMaterial({color:0xff3c5a,transparent:true,opacity:.08,depthWrite:false,side:T3.DoubleSide,toneMapped:false,blending:T3.AdditiveBlending}));sh.position.set(d.x,60,d.y);K.fut.add(sh)}
  if(d.k==='pylon'){pyl.push([40,120,40,d.x,0,d.y,0]);pglass.push([30,40,30,d.x,120,d.y,0]);pcore.push([12,30,12,d.x,125,d.y,0]);pband.push([42,3,42,d.x,60,d.y,0])}}
 inst(K.fut,metal,posts,true);const bm=inst(K.fut,neon('#ff3c5a'),beams,false);if(bm)K.beams.push(bm);inst(K.fut,metal,pyl,true);inst(K.fut,glass,pglass,false);inst(K.fut,neon('#3ff0ff'),pcore.concat(pband),false);
 const bar=[],bpost=[];for(const d of s.era[0])if(d.k==='barricade'){const ry=-Math.atan2(d.s,d.c);bar.push([d.hw*2,d.top,d.hd*2,d.x,0,d.y,ry]);for(const sx of[-1,1])bpost.push([10,d.top+24,10,d.x+Math.cos(-ry)*sx*(d.hw-8),0,d.y+Math.sin(-ry)*sx*(d.hw-8),0])}
 inst(K.anc,wood,bar.concat(bpost),true);
 /* 2380 over the Colosseum itself: the same arches, light bands on every storey, a light-membrane velarium, light pillars, SPQR holograms */
 {const ring=new T3.Mesh(new T3.TorusGeometry(1,.0035,6,160),neon('#3ff0ff'));ring.rotation.x=Math.PI/2;ring.scale.set(COL.A1+20,COL.B1+20,COL.A1);ring.position.set(lm.x,2180,lm.y);K.fut.add(ring);
  for(const[y,c]of[[1540,'#ffcf6a'],[1007,'#3ff0ff'],[472,'#ffcf6a'],[14,'#3ff0ff']]){const r2=ring.clone();r2.material=neon(c);r2.position.y=y;K.fut.add(r2)}
  {const vc=document.createElement('canvas');vc.width=vc.height=256;const x=vc.getContext('2d');x.strokeStyle='rgba(127,246,255,.9)';x.lineWidth=2;for(let i=0;i<=256;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(256,i);x.stroke()}
   const vt=new T3.CanvasTexture(vc);vt.wrapS=vt.wrapT=T3.RepeatWrapping;vt.repeat.set(26,26);const vel=new T3.Mesh(new T3.RingGeometry(COL.A0/COL.A1*.92,1,96,3),new T3.MeshBasicMaterial({map:vt,color:0x7ff6ff,transparent:true,opacity:.22,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending,toneMapped:false}));
   vel.rotation.x=-Math.PI/2;vel.scale.set(COL.A1,COL.B1,1);vel.position.set(lm.x,2230,lm.y);K.fut.add(vel)}
  {const pg=new T3.CylinderGeometry(10,16,2600,8,1,true),pm=new T3.MeshBasicMaterial({map:tfTex('wall'),color:0x3ff0ff,transparent:true,opacity:.22,depthWrite:false,side:T3.DoubleSide,toneMapped:false,blending:T3.AdditiveBlending}),im=new T3.InstancedMesh(pg,pm,10),o=new T3.Object3D();
   for(let i=0;i<10;i++){const a=i/10*TAU;o.position.set(lm.x+Math.cos(a)*(COL.A1+260),1300,lm.y+Math.sin(a)*(COL.B1+260));o.updateMatrix();im.setMatrixAt(i,o.matrix)}im.frustumCulled=false;im.userData.at=[lm.x,lm.y];K.fut.add(im)}
  {const hm=new T3.MeshBasicMaterial({map:tfTex('holo'),transparent:true,opacity:.5,depthWrite:false,side:T3.DoubleSide,toneMapped:false,blending:T3.AdditiveBlending}),pl=[];
   for(let i=0;i<4;i++){const a=i/4*TAU+.78;pl.push([900,620,lm.x+Math.cos(a)*COL.A1*1.04,1260,lm.y+Math.sin(a)*COL.B1*1.04,lm.x+Math.cos(a)*COL.A1*3,lm.y+Math.sin(a)*COL.B1*3])}
   for(let i=0;i<6;i++){const a=i/6*TAU+.5;pl.push([360,260,lm.x+Math.cos(a)*(COL.A0-260),620,lm.y+Math.sin(a)*(COL.B0-180),lm.x,lm.y])}
   const im=new T3.InstancedMesh(new T3.PlaneGeometry(1,1),hm,pl.length),o=new T3.Object3D();pl.forEach((q,i)=>{o.position.set(q[2],q[3],q[4]);o.scale.set(q[0],q[1],1);o.lookAt(q[5],q[3],q[6]);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;im.userData.at=[lm.x,lm.y];K.fut.add(im);K.holo.push(im)}
  /* 80 CE: burgundy banners hang from the arena podium */
  for(let i=0;i<12;i++){const a=i/12*TAU,f=tfBanner(T3,70,190,i%2?'#6e1424':'#7a1a1a');f.position.set(lm.x+Math.cos(a)*(COL.A0+30),330,lm.y+Math.sin(a)*(COL.B0+30));f.lookAt(lm.x,330,lm.y);K.anc.add(f);K.flags.push(f)}}
 /* transition: ground wave + time wall, charge particles and orbiting numerals around the hero */
 K.wave=new T3.Mesh(new T3.RingGeometry(.86,1,96),new T3.MeshBasicMaterial({map:tfTex('ring'),transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false,side:T3.DoubleSide}));K.wave.rotation.x=-Math.PI/2;K.wave.visible=false;
 K.wall=new T3.Mesh(new T3.CylinderGeometry(1,1,1,72,1,true),new T3.MeshBasicMaterial({map:tfTex('wall'),color:0x7ff6ff,transparent:true,opacity:.5,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false,side:T3.DoubleSide}));K.wall.visible=false;
 const NP=FXLOW||MOB?60:140,pg=new T3.BufferGeometry(),pp=new Float32Array(NP*3),pc=new Float32Array(NP*3);for(let i=0;i<NP;i++){const c=i%2?[1,.82,.42]:[.25,.94,1];pc.set(c,i*3)}pg.setAttribute('position',new T3.BufferAttribute(pp,3));pg.setAttribute('color',new T3.BufferAttribute(pc,3));
 K.pts=new T3.Points(pg,new T3.PointsMaterial({size:5,map:tfTex('glow'),vertexColors:true,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false}));K.pts.frustumCulled=false;K.pts.visible=false;K.np=NP;K.seed=Array.from({length:NP},(_,i)=>[Math.random(),Math.random(),Math.random()]);
 K.num=[];for(const n of"XII I II III IV V VI VII VIII IX X XI".split(' ')){const sp=new T3.Sprite(new T3.SpriteMaterial({map:tfTex(n),transparent:true,depthWrite:false,toneMapped:false,blending:T3.AdditiveBlending}));sp.scale.set(16,16,1);sp.visible=false;K.num.push(sp);K.com.add(sp)}
 K.kring=new T3.Mesh(new T3.RingGeometry(.8,1,64),new T3.MeshBasicMaterial({color:0xc77dff,transparent:true,opacity:.6,depthWrite:false,blending:T3.AdditiveBlending,toneMapped:false,side:T3.DoubleSide}));K.kring.rotation.x=-Math.PI/2;K.kring.visible=false;
 K.hz=[];
 /* dust in the sunlight near the hero (80 CE: warm dust, 2380: cold data motes) */
 {const n=FXLOW||MOB?120:320,dg=new T3.BufferGeometry(),dp=new Float32Array(n*3);dg.setAttribute('position',new T3.BufferAttribute(dp,3));K.dust=new T3.Points(dg,new T3.PointsMaterial({size:2.4,map:tfTex('glow'),color:0xffe2b0,transparent:true,opacity:.55,depthWrite:false,blending:T3.AdditiveBlending}));K.dust.frustumCulled=false;K.dn=n;K.ds=Array.from({length:n},()=>[Math.random(),Math.random(),Math.random()])}
 for(const o of[K.wave,K.wall,K.pts,K.kring,K.dust])K.com.add(o);
 /* every era prop remembers where it stands, so the wave can reveal the new era as it sweeps past */
 for(const[grp,e]of[[K.anc,0],[K.fut,1]])for(const c of grp.children){let x,z;if(c.userData.at){[x,z]=c.userData.at}else{c.updateMatrixWorld(true);const p=new T3.Vector3();c.getWorldPosition(p);x=p.x;z=p.z}K.items.push({o:c,e,x,z})}
 const root=new T3.Group();root.add(K.com,K.anc,K.fut);root.userData.K=K;return root}
// Only the era-specific instanced boxes are batched across distant positions.
// Preserve the exact rest matrix. Stagger each local reveal by distance to the watch.
function reveal76(it,w,radius,era,enabled){
 const o=it.o;
 if(!o.isInstancedMesh)return false;
 const attr=o.instanceMatrix,a=attr.array;
 if(!enabled||!w){
  if(it.active76){a.set(it.rest76);attr.needsUpdate=true;it.active76=false;it.wave76=null}
  return false
 }
 if(!it.rest76){
  it.rest76=a.slice();
  it.range76=new Float32Array(o.count);
  it.last76=new Float32Array(o.count)
 }
 const rest=it.rest76;
 if(!it.active76||it.wave76!==w){
  it.active76=true;it.wave76=w;
  for(let i=0;i<o.count;i++){
   const j=i*16;
   it.range76[i]=Math.hypot(rest[j+12]-w.x,rest[j+14]-w.y);
   it.last76[i]=-1
  }
 }
 let visible=false,dirty=false;
 for(let i=0;i<o.count;i++){
  const j=i*16;
  let k=Math.max(0,Math.min(1,(radius-it.range76[i]+42)/128));
  k=k*k*(3-2*k);
  const f=Math.fround(it.e===era?k:1-k);
  if(f>0)visible=true;
  if(it.last76[i]===f)continue;
  dirty=true;it.last76[i]=f;
  // Scale about the bottom face. Avoid a singular normal transform at zero.
  a[j+5]=rest[j+5]*Math.max(.001,f);
  a[j+13]=f===0?-10000:rest[j+13]-.5*rest[j+5]*(1-f)
 }
 if(dirty)attr.needsUpdate=true;
 o.visible=visible;
 return true
}
function v3TfFrame(g,get,DT,t){const T=g.tf;if(!T)return;
 ruinFrame260(g,get,t,reduceMotion||FXLOW);if(T.s.regional){tf61Render3D(g,get,t);tfWatch(g,t);return}const root=get(T,()=>tfBuild(g)),K=root.userData.K,P=g.P,low=reduceMotion||FXLOW||S.set.batt;
 /* era props: the wave reveals the new era as it passes (instant with reduced motion) */
 const W=T.wave,wr=W&&!low?wave260(W.t)+Math.max(0,W.t-1.1)*30000:1e9;const prev=1-T.era,collapse=T.phase>=3;
 for(const it of K.items){
  if(reveal76(it,W,wr,T.era,!low&&!PERF70.pressure))continue;
  let vis;if(it.e===T.era)vis=!W||hyp(it.x-W.x,it.z-W.y)<wr;else vis=!!(W&&hyp(it.x-W.x,it.z-W.y)>=wr);
  if(collapse&&!low&&it.e!==T.era)vis=vis||((Math.sin(t*3.1+it.x*.01)+Math.sin(t*1.7+it.z*.013))>1.2);if(it.o.visible!==vis)it.o.visible=vis}
 K.anc.visible=K.fut.visible=true;
 if(T.era===0||W)for(let i=0;i<K.flags.length;i++)if(K.flags[i].visible&&(i<2||hyp(K.flags[i].position.x-P.x,K.flags[i].position.z-P.y)<2600))tfFlag(K.flags[i],t,i*1.3);
 for(const b of K.beams)b.material.color.setRGB(1,.24+.1*Math.sin(t*20),.35);for(const h of K.holo)if(h.material.opacity!==undefined&&h.material.map)h.material.opacity=.3+.12*Math.sin(t*2.3+h.position.x);
 /* ground wave and the "time wall" that sweeps the world into the new era */
 if(W&&!low){const k=Math.min(1,W.t/1.1),r=Math.max(10,wave260(W.t));K.wave.visible=K.wall.visible=true;K.wave.position.set(W.x,2,W.y);K.wave.scale.set(r,r,r);K.wave.material.opacity=(1.-k)*(1.-k);K.wave.material.color.setHex(T.era?0x80ecff:0xffbc72);
  K.wall.position.set(W.x,170,W.y);K.wall.scale.set(r,340,r);K.wall.material.opacity=.44*(1-k)*(1-k);K.wall.material.color.setHSL(T.era?.52:.11,.9,.6)}else{K.wave.visible=K.wall.visible=false}
 /* charge: particles spiral up round the hero, the twelve numerals orbit and light one by one */
 const ch=T.t>=0?T.t/TF_CFG.dur:-1;
 if(ch>=0&&!low){K.pts.visible=true;const a=K.pts.geometry.attributes.position.array;for(let i=0;i<K.np;i++){const s=K.seed[i],ph=s[0]*TAU+t*(2+s[1]*3),rr=(ch<.52?34-ch*30:18+(ch-.52)*420)*(.6+s[2]*.6),y=12+((s[1]+ch*1.8)%1)*90;a[i*3]=P.x+Math.cos(ph)*rr;a[i*3+1]=(P.z||0)+y;a[i*3+2]=P.y+Math.sin(ph)*rr}K.pts.geometry.attributes.position.needsUpdate=true;K.pts.material.opacity=ch<.52?Math.min(1,ch*4):Math.max(0,1-(ch-.52)*2.2)}else K.pts.visible=false;
 K.num.forEach((sp,i)=>{if(ch<0||low){sp.visible=false;return}const lit=ch*12*1.9>i,a=i/12*TAU-t*1.4,r=ch<.52?44:44+(ch-.52)*520;sp.visible=lit;sp.position.set(P.x+Math.cos(a)*r,(P.z||0)+58+Math.sin(t*3+i)*4,P.y+Math.sin(a)*r);sp.material.opacity=ch<.52?1:Math.max(0,1-(ch-.52)*2.3)});
 /* Koko's warning: a violet ring tightens round him before he bends time */
 const b=g.boss;if(b&&!b.dead&&T.warnT>0){K.kring.visible=true;const k=1-T.warnT/TF_CFG.warn,r=220-k*150;K.kring.position.set(b.x,3,b.y);K.kring.scale.set(r,r,r);K.kring.material.opacity=.35+.5*Math.abs(Math.sin(t*12))}else K.kring.visible=false;
 /* rift telegraphs */
 while(K.hz.length<T.hz.length){const m=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),new THREE.MeshBasicMaterial({color:0xc77dff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;K.com.add(m);K.hz.push(m)}
 K.hz.forEach((m,i)=>{const h=T.hz[i];if(!h){m.visible=false;return}m.visible=true;const k=Math.min(1,h.t/h.warn),r=h.r*(.25+.75*k);m.position.set(h.x,2.5,h.y);m.scale.set(r,r,r);m.material.opacity=h.t<h.warn?.3+.5*k:Math.max(0,1-(h.t-h.warn)*3)});
 /* dust motes drifting in the light near the hero */
 K.dust.visible=!low;if(!low){const a=K.dust.geometry.attributes.position.array;for(let i=0;i<K.dn;i++){const s=K.ds[i];a[i*3]=P.x+((s[0]*900+t*(6+s[2]*10))%900)-450;a[i*3+1]=20+((s[1]*260+t*(3+s[2]*5))%260);a[i*3+2]=P.y+((s[2]*900+t*(4+s[0]*8))%900)-450}K.dust.geometry.attributes.position.needsUpdate=true;K.dust.material.color.setHex(T.era?0x9ff6ff:0xffe2b0)}
 /* the watch on MerfShark's wrist */
 tfWatch(g,t)}
// Existing dial material, one charge arc and a hand driven by the real shift clock.
function dial66(m){
 const state={value:new THREE.Vector4()};
 m.onBeforeCompile=sh=>{
  sh.uniforms.dial66=state;
  sh.fragmentShader='uniform vec4 dial66;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  #ifdef USE_UV
   vec2 p66=2.*vUv-1.;
   float r66=length(p66);
   float f66=fract(atan(p66.x,p66.y+.00001)*.15915494+1.);
   float charge66=smoothstep(.70,.76,r66)*(1.-smoothstep(.91,.96,r66));
   float hand66=abs(fract(f66-dial66.y+.5)-.5);
   float needle66=(1.-smoothstep(.007,.024,hand66))*smoothstep(.04,.12,r66)*(1.-smoothstep(.58,.70,r66));
   vec3 tint66=mix(vec3(1.,.48,.085),vec3(.055,.81,1.),dial66.z);
   vec3 ring66=mix(vec3(.046,.025,.012),tint66,step(f66,dial66.x));
   diffuseColor.rgb=mix(diffuseColor.rgb,ring66,charge66)+needle66*tint66*(.63+dial66.w);
   diffuseColor.a=max(diffuseColor.a,max(charge66,needle66));
  #endif`)
 };
 m.customProgramCacheKey=()=>'watch66';
 return state
}
function dialPose66(out,T,still){
 const progress=T.t<0?0:Math.min(1,T.t/TF_CFG.dur);
 const x=Math.min(1,Math.max(0,T.energy/TF_CFG.max));
 const phase=progress*progress*(3-2*progress);
 out.set(x,still?0:phase,T.era,still?0:4*phase*(1-phase));
}
function tfWatch(g,t){const h=V3.hero,S0=h&&h.userData.sold;if(!S0||!S0.armL||!S0.armL.ha)return;const T=g.tf;let w=S0.tfWatch;
 if(!w){const T3=THREE;w=new T3.Group();const case_=new T3.Mesh(new T3.CylinderGeometry(2.6,2.6,1.4,24),v3S('#9a7a3a',{rough:.35,metal:.9}));case_.rotation.z=Math.PI/2;w.add(case_);
  const face=new T3.Mesh(new T3.CircleGeometry(2.2,24),new T3.MeshBasicMaterial({map:tfTex('XII'),color:0x7ff6ff,toneMapped:false,transparent:true}));face.rotation.y=Math.PI/2;face.position.x=.75;w.add(face);const bezel=new T3.Mesh(new T3.TorusGeometry(2.33,.16,6,28),case_.material);bezel.rotation.y=Math.PI/2;bezel.position.x=.74;w.add(bezel);w.userData.bezel=bezel;
  const strap=new T3.Mesh(new T3.TorusGeometry(2.3,.7,6,18),v3S('#2a221c',{rough:.8}));strap.rotation.y=Math.PI/2;w.add(strap);w.userData.face=face;w.userData.dial66=dial66(face.material);
  S0.armL.ha.add(w);w.scale.setScalar(1/(S0.armL.ha.getWorldScale(new T3.Vector3()).x||1));S0.tfWatch=w;if(typeof prop400==='function')prop400(w,'watch',[5.4,6.5,1.4],[-.18,0,0],Math.PI/2,()=>{case_.visible=false;strap.visible=false})}
 w.visible=!!T;if(!T)return;const k=T.t>=0?1:(T.energy>=tfCost(g)?.45:.15);w.userData.face.material.color.setRGB(.5+.5*k,.85+.15*k,1);const still66=reduceMotion||S.set.batt||FXLOW;
 dialPose66(w.userData.dial66.value,T,still66);
 w.userData.bezel.scale.setScalar(still66?1:1+.045*k*(.5+.5*Math.sin(t*7)))}

{const _pg=pauseGame;pauseGame=function(){const r=_pg.apply(this,arguments);const w=document.getElementById('tfw');if(w)w.hidden=true;return r}}
{const _gh=goHub;goHub=function(){tfClear();return _gh.apply(this,arguments)}}
{const _gt=goTitle;goTitle=function(){tfClear();return _gt.apply(this,arguments)}}
if(window.__QA)window.__SN={gfx:{apply:i=>gfxApply(i),level:()=>gfxLevel(),rec:()=>gfxRecommend(),get n(){return FCOUNT},get refresh(){return REFRESH},PMON},tac:t=>openTac(t),get mode(){return mode},brief:i=>showSnipeBrief(i),clamp:()=>clampSnipeCam(G),vs:()=>snipeVS(G),start:i=>{S.set.diff=1;startSnipe(i)},get G(){return G},get S(){return S},fire:()=>snipeFire(),vis:e=>!snBlocked(G,e.x,e.y,44),get V3(){return V3},dims:()=>[W,H],RANKS,SM};
if(window.__QA)window.__TFQ={stage:i=>{G.objs=[];setupStage(i)},get:()=>G&&G.tf,act:f=>tfActivate(G,!!f),safe:(e,x,y)=>tfSafe(G,e,x,y),CFG:TF_CFG};

if(window.__QA)window.__V75={bot:g=>{try{return omrIs(g)?omrBot(g):null}catch(e){return null}},idx:id=>M.findIndex(m=>m.id===id),list:()=>M.map((m,i)=>[i,m.id,m.cont,!!m.omr,m.name]),asia:()=>WM.filter(m=>m.cont==='as').map(m=>m.id),get S(){return S},HSKINS,hskinsNew,hskinOf,wmClick,renderHub,tab:t=>{hubTab=t},goHub:t=>goHub(t),KEY,SCANV,get SOLD(){return SOLD}};

/* 5.3: bounded temporal resource and mission-local era state. */
function tfEnergy53(value,delta){return Math.max(0,Math.min(TF_CFG.max,(Number.isFinite(value)?value:0)+(Number.isFinite(delta)?delta:0)))}
function tfCommit53(T,to){const from=T.era;T.hazardsByEra[from]=T.hz;T.hz=T.hazardsByEra[to];T.era=to;T.visits[to]++;T.successful++;T.lastShift={from,to,forced:T.forced};}
function tfSnapshot53(g){const T=g&&g.tf;if(!T)return null;return {site:T.site,era:T.era,energy:T.energy,visits:T.visits.slice(),eraTime:T.eraTime.slice(),successful:T.successful,lastShift:T.lastShift?{...T.lastShift}:null,revolution:T.revolution?{phase:T.revolution.relay?.phase??null,complete:!!T.revolution.relay?.complete,preview:T.revolution.preview,denied:T.revolution.denied}:null,survey:T.survey?{...T.survey,seen:T.survey.seen.slice()}:null};}
window.ERABORN_TIME={snapshot:()=>tfSnapshot53(G)};

if(typeof document!=='undefined'){
 document.addEventListener('keydown',e=>{if(e.code==='KeyY'&&!e.repeat&&tfFocus531(G))e.preventDefault()});
 const oldHud531=tfHud;tfHud=function(g){oldHud531(g);const q=g.tf.survey,w=document.getElementById('tfw');if(!w)return;let b=document.getElementById('tfFocus531');if(!q){if(b)b.hidden=true;return}if(!b){b=document.createElement('button');b.id='tfFocus531';b.type='button';b.textContent='TIME FOCUS';b.addEventListener('click',()=>tfFocus531(G));document.body.appendChild(b)}b.hidden=mode!=='play'||g.winT>0||g.failT>0||g.P.hp<=0||!q.done||q.used;b.disabled=g.tf.energy<25||g.tf.t>=0};
 const oldClear531=tfClear;tfClear=function(){oldClear531();const b=document.getElementById('tfFocus531');if(b)b.hidden=true};
 const oldPause531=pauseGame;pauseGame=function(){const r=oldPause531.apply(this,arguments);const b=document.getElementById('tfFocus531');if(b)b.hidden=true;return r};
}
/* Bootstrap is owned by game.js, after every module is initialized. */

