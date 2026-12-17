/* ================= hunting grounds ================= */
const money=v=>'$'+Math.round(v).toLocaleString('en-US');
const HZ=[
 {id:'h1',name:'Green Meadow',act:0,w:2200,h:1300,seed:2101,time:120,ammo:10,permit:ECON.permit.h1,max:6,mix:{hare:30,fox:25,deer:20,boar:15,wolf:10},radio:'Green Meadow. Hares, foxes and deer graze here. Wolves pass through at dusk.'},
 {id:'h2',name:'Golden Savanna',act:1,w:2400,h:1400,seed:2202,time:120,ammo:10,permit:ECON.permit.h2,max:6,mix:{deer:10,boar:15,wolf:15,bison:20,lion:25,bear:10,goldstag:5},radio:'Golden Savanna. Bison herds, lions, and sometimes the Golden Stag.'},
 {id:'h3',name:'Frozen North',act:2,w:2600,h:1500,seed:2303,time:120,ammo:10,permit:ECON.permit.h3,max:5,mix:{boar:12,wolf:22,bison:18,bear:25,goldstag:15,mammoth:8},radio:'Frozen North. Bears, wolves, and the legend of the Woolly Mammoth.'}];
const GUN=[
 {id:'heavy',name:'Heavy Rounds',desc:'+0.5 damage per shot on hunts. +20% rifle damage in missions.',cost:ECON.gun.heavy},
 {id:'mag',name:'Extended Magazine',desc:'+3 rounds on every hunt and sniper mission.',cost:ECON.gun.mag},
 {id:'stab',name:'Stabilizer',desc:'Cuts scope sway by a quarter per level.',cost:ECON.gun.stab},
 {id:'bolt',name:'Rapid Bolt',desc:'Chambers the next round 15% faster per level.',cost:ECON.gun.bolt},
 {id:'zoom',name:'Power Scope',desc:'Stronger zoom and a wider lens per level.',cost:ECON.gun.zoom},
 {id:'time',name:'Field Timer',desc:'+20 seconds on every hunt.',cost:ECON.gun.time},
 {id:'spot',name:'Tracker Drone',desc:'Arrows point to every animal off screen.',cost:ECON.gun.spot}];
const gl=id=>S.gun[id]||0;
const boltTime=()=>1.15*(stats().rate/.2)*(1-.15*gl('bolt'));
function segInfo(p){const c=Math.cos(p.ang),s=Math.sin(p.ang),hl=p.def.hl;return{hx:p.x+c*hl,hy:p.y+s*hl,tx:p.x-c*hl,ty:p.y-s*hl,vx:p.x+c*hl*.72,vy:p.y+s*hl*.72}}
function segDist(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy||1;let t=((px-ax)*dx+(py-ay)*dy)/l;t=clamp(t,0,1);return hyp(px-(ax+dx*t),py-(ay+dy*t))}
/* ---- hunt flow ---- */
function startHunt(i){document.body.classList.remove('tacOn');const z=HZ[i];A.init();A.resume();ZOOM=2.7+.5*gl('zoom');
 const mm={id:z.id,act:z.act,name:z.name,w:z.w,h:z.h,seed:z.seed,kind:'Hunt',stages:[[{t:'hunt',n:1,label:'Bounty'}]],radio:{start:[['MIRA',z.radio]],win:[]},setup:'hunt'};
 G=newWorld(mm,false);G.idx=i;const g=G;g.snipe=true;g.hunt=true;
 Object.assign(g,{ammo:z.ammo+3*gl('mag'),shots:0,hits:0,civHits:0,reload:0,breath:1,breathing:false,kick:0,slowT:0,civs:[],prey:[],trophies:[],cash:0,huntT:z.time+20*gl('time'),spawnT:2,noAmmoT:0,failReason:'',endReason:'',scope:{x:W/2,y:H/2},sway:{x:0,y:0}});
 g.P.x=g.L.w/2;g.P.y=g.L.h+170;g.P.max=g.P.hp=stats().max;g.cam.x=g.L.w/2;g.cam.y=g.L.h/2;clampSnipeCam(g);g.aim={x:g.cam.x,y:g.cam.y};
 setupStage(0);for(let k=0;k<3;k++)spawnPrey(g,z,true);
 queueRadio(mm.radio.start);
 mode='play';showOnly(null);$('#hud').hidden=false;$('#hud').classList.remove('hasboss');$('#hud').classList.add('snipe');$('#touch').hidden=true;$('#snipeTouch').hidden=!I.touch;hudCache={};g.hintT=0}
function pickSpecies(z){let tot=0;for(const k in z.mix)tot+=z.mix[k];let r=Math.random()*tot;for(const k in z.mix){r-=z.mix[k];if(r<=0)return k}return Object.keys(z.mix)[0]}
function spawnPrey(g,z,inside){const k=pickSpecies(z),d=PREY[k],left=Math.random()<.5,y=rnd(170,g.L.h-170);const x=inside?rnd(350,g.L.w-350):(left?-d.hl-40:g.L.w+d.hl+40);const ang=(left?0:Math.PI)+rnd(-.2,.2);
 g.prey.push({k,def:d,x,y,ang,base:left?0:Math.PI,hp:d.hp*Math.sqrt(DIFF[S.set.diff].hp),spd:d.spd*rnd(.85,1.15),ph:rnd(0,TAU),flee:false,shots:0,flash:0,dead:false,deadT:0,burst:0,vx:0,vy:0,entered:inside,bubT:0});
 if(d.value>=150000&&!inside){g.banner=d.name.toUpperCase()+' SPOTTED';g.bannerT=1.8;A.sfx('alarm')}}
function updHunt(dt){const g=G,z=HZ[g.idx];g.huntT-=dt;
 if(g.huntT<=0&&g.winT<=0){g.huntT=0;g.winT=.8;g.endReason="Time's up.";A.sfx('win');return}
 g.spawnT-=dt;if(g.spawnT<=0&&g.prey.filter(p=>!p.dead).length<z.max){spawnPrey(g,z,false);g.spawnT=rnd(2.2,4.5)}
 for(const p of g.prey)updPrey(p,dt);
 g.prey=g.prey.filter(p=>!(p.gone||(p.dead&&p.deadT>2.2)))}
function updPrey(p,dt){const g=G,d=p.def,L=g.L;p.ph+=dt;p.flash=Math.max(0,p.flash-dt);
 if(p.dead){p.deadT+=dt;p.y+=22*dt;if(Math.random()<.3)bubbles(g,p.x,p.y,1,d.rr*.6);return}
 let sp=p.spd,wa=.35,wf=.8;
 if(d.beh==='dart'){p.burst-=dt;if(p.burst<=0)p.burst=rnd(.8,2);sp*=p.burst>1.4?2.3:.45;wa=.6;wf=1.6}else if(d.beh==='pass')wa=.08;else if(d.beh==='glide'){wa=.3;wf=.5}else if(d.beh==='whale'){wa=.12;wf=.3}
 if(p.flee){sp*=d.beh==='whale'?1.5:1.9;p.base=p.x<L.w/2?Math.PI:0}
 let want=p.base+Math.sin(p.ph*wf)*wa;const ty=p.y<130?1:p.y>L.h-130?-1:0;if(ty)want=Math.atan2(Math.sin(want)+ty*.9,Math.cos(want));
 p.ang+=clamp(angDiff(p.ang,want+(p.avO||0)),-(p.avO?3:2)*dt,(p.avO?3:2)*dt);p.vx=Math.cos(p.ang)*sp;p.vy=Math.sin(p.ang)*sp;p.x+=p.vx*dt;p.y+=p.vy*dt;
 if(d.beh!=='whale'){const pr=d.hl<70?d.rr*.8:Math.max(d.rr*.8,d.hl*.45);if((p.avT=(p.avT||0)-dt)<=0){p.avT=.15;const lk=pr+d.hl*.6+30;if(rockHit(L,p.x+Math.cos(p.ang)*lk,p.y+Math.sin(p.ang)*lk,pr)){p.avS=p.avS||(Math.random()<.5?1:-1);p.avO=clamp((p.avO||0)+p.avS*.7,-1.8,1.8)}else p.avO=(p.avO||0)*.6}
  for(const k of L.rocks){const dx=p.x-k.x,dy=p.y-k.y,dd=hyp(dx,dy)||1,mn=k.cr+pr;if(dd<mn){p.x=k.x+dx/dd*mn;p.y=k.y+dy/dd*mn}}}
 p.bubT-=dt;if(p.bubT<=0){p.bubT=d.beh==='whale'?.25:.5;const c=Math.cos(p.ang),s=Math.sin(p.ang);bubbles(g,p.x-c*d.hl,p.y-s*d.hl,1,4)}
 if(!p.entered&&p.x>0&&p.x<L.w)p.entered=true;
 if(p.entered&&(p.x<-d.hl-60||p.x>L.w+d.hl+60)){p.gone=true;if(p.shots>0)txt(g,clamp(p.x,80,L.w-80),p.y,d.name+' escaped','#8eb1c7')}}
function huntShot(p,a,bs){const g=G,si=segInfo(p);g.hits++;p.shots++;const crit=hyp(a.x-si.vx,a.y-si.vy)<p.def.rr*.75;const dmg=(1+.5*gl('heavy'))*(crit?2:1);
 p.hp-=dmg;p.flash=.12;burst(g,a.x,a.y,8,'#ffe0a0',180,.35,2.5);bubbles(g,a.x,a.y,8,8);
 if(p.hp<=0){p.dead=true;const clean=p.shots===1;const val=Math.round(p.def.value*(clean?1.5:1)/100)*100;g.cash+=val;g.trophies.push({k:p.k,val,clean});
  txt(g,p.x,p.y-p.def.rr-30,'+'+money(val),'#5cf2a0');if(clean)txt(g,p.x,p.y-p.def.rr-10,'CLEAN SHOT +50%','#ffd84a');
  ring(g,p.x,p.y,p.def.rr*2.2,'#5cf2a0',.5);for(let i=0;i<14;i++){const an=rnd(0,TAU),s=rnd(60,200);g.parts.push({x:p.x,y:p.y,vx:Math.cos(an)*s,vy:Math.sin(an)*s-60,life:rnd(.6,1.1),max:1.1,size:rnd(3,5),col:'#ffd84a',k:'coin'})}
  A.sfx('cash');if(p.def.value>=90000)g.slowT=.7;else if(crit)g.slowT=.3}
 else{p.flee=true;txt(g,p.x,p.y-p.def.rr-14,crit?'CRITICAL · STILL GOING':'WOUNDED','#ff8aa0');A.sfx('hit')}}
function endHunt(){const g=G;if(!g||g.payoutPosted)return;g.payoutPosted=true;mode='over';const z=HZ[g.idx];const tot=rewardAmount(g.cash,DIFF[S.set.diff].scrap);S.cash=(S.cash||0)+tot;S.stats.cash=(S.stats.cash||0)+tot;
 for(const t of g.trophies)S.trophies[t.k]=(S.trophies[t.k]||0)+1;const rec=tot>(S.hbest[z.id]||0);if(rec)S.hbest[z.id]=tot;persist();
 $('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;showOnly('#debrief');
 const grp={};for(const t of g.trophies){const o=grp[t.k]||(grp[t.k]={n:0,v:0});o.n++;o.v+=t.val}
 const acc=g.shots?Math.round(g.hits/g.shots*100):0,clean=g.trophies.filter(t=>t.clean).length;
 const rows=Object.keys(grp).sort((a,b)=>grp[b].v-grp[a].v).map(k=>`<span>${esc(PREY[k].name)} ×${grp[k].n}</span><span class="v">+${money(grp[k].v)}</span>`).join('');
 $('#debrief').innerHTML=`<div class="sheet"><div class="eyebrow">Hunt · ${esc(z.name)} · ${esc(g.endReason||'')}</div><h2 class="${tot>0?'good':''}">${tot>0?money(tot)+' earned':'No catch this time'}</h2>
 ${rec&&tot>0?'<div class="unlock">New record for '+esc(z.name)+'</div>':''}
 <div class="ledger">${rows||'<span>Nothing caught</span><span class="v">$0</span>'}${DIFF[S.set.diff].scrap!==1?`<span>Apex bonus</span><span class="v">×${DIFF[S.set.diff].scrap}</span>`:''}<span class="tot">Total</span><span class="v tot">${money(tot)}</span><span>Clean shots</span><span class="v">${clean}</span><span>Accuracy</span><span class="v">${acc}% (${g.hits}/${g.shots})</span><span>Cash balance</span><span class="v">${money(S.cash)}</span></div>
 <div class="actions"><button class="btn" data-act="hub-hunt">Gun shop</button><button class="btn primary" data-hstart="${g.idx}">Hunt again</button></div></div>`;
 setTimeout(()=>{const b=$('#debrief .btn.primary');b&&b.focus({preventScroll:true})},50)}
function showHuntBrief(i){const z=HZ[i];showOnly('#brief');const sp=Object.keys(z.mix).sort((a,b)=>PREY[b].value-PREY[a].value);
 $('#brief').innerHTML=`<div class="sheet"><div class="eyebrow">Hunting Grounds · ${esc(ACTS[z.act].name)}</div><h2>${esc(z.name)}</h2><p>${esc(z.radio)} One clean shot pays 50% extra. Wounded animals flee, and misses scare anything nearby.</p>
 <div class="ledger">${sp.map(k=>`<span>${esc(PREY[k].name)}${z.mix[k]<=5?' · rare':''}</span><span class="v">${money(PREY[k].value)}</span>`).join('')}</div>
 <div class="ctrlhelp">${snipeCtrlHelp()}</div>
 <div class="row mono" style="font-size:.8rem;color:var(--muted)"><span>Time: ${fmtT(z.time+20*gl('time'))}</span><span>Rounds: ${z.ammo+3*gl('mag')}</span><span>Best: ${money(S.hbest[z.id]||0)}</span></div>
 <div class="actions"><button class="btn ghost" data-act="hub-hunt">Back</button><button class="btn primary" data-hstart="${i}">Start hunt</button></div></div>`;
 setTimeout(()=>{const b=$('#brief [data-hstart]');b&&b.focus({preventScroll:true})},50)}
function huntTab(){if(!hasRifle())return`<div class="card"><h4>Hunting Grounds are locked</h4><p>Reach open water first: clear campaign Mission 4 or sniper mission S1 to get the rifle and a hunting license.</p><div class="row"><button class="btn sm primary" data-act="hub-sniper">Go to Sniper Ops</button></div></div>`;
 const cash=S.cash||0;
 return`<div class="cashbar"><span class="cash">${money(cash)}</span><span>Hunting cash. Spend it on rifle gear and new hunting grounds.</span></div>
 <h3 class="sect">Hunting grounds</h3><div class="grid2">${HZ.map((z,i)=>{const own=!z.permit||S.permits[z.id];const top=Object.keys(z.mix).sort((a,b)=>PREY[b].value-PREY[a].value).slice(0,3);
  return`<div class="card"><div class="row"><h4>${esc(z.name)}</h4><span class="tagpill ${own?'on':'lock'}">${own?'Open':'Permit '+money(z.permit)}</span></div><p>Top prey: ${top.map(k=>esc(PREY[k].name)+' '+money(PREY[k].value)).join(' · ')}</p><div class="row"><span class="mono" style="font-size:.8rem;color:var(--muted)">Best ${money(S.hbest[z.id]||0)}</span>${own?`<button class="btn sm primary" data-hz="${i}">Hunt</button>`:`<button class="btn sm ${cash>=z.permit?'primary':''}" data-permit="${i}" ${cash>=z.permit?'':'disabled'}>Buy permit</button>`}</div></div>`}).join('')}</div>
 <h3 class="sect">Gun shop</h3><div class="grid2">${GUN.map(u=>{const l=gl(u.id),max=l>=u.cost.length,c=max?0:u.cost[l];return`<div class="card"><div class="row"><h4>${esc(u.name)}</h4><div class="pips">${u.cost.map((_,k)=>`<i class="${k<l?'on':''}"></i>`).join('')}</div></div><p>${esc(u.desc)}</p><div class="row"><span class="cash sm">${max?'MAX':money(c)}</span><button class="btn sm ${!max&&cash>=c?'primary':''}" data-gun="${u.id}" ${max||cash<c?'disabled':''}>${max?'Maxed':'Buy'}</button></div></div>`}).join('')}
 <div class="card"><div class="row"><h4>Cash exchange</h4></div><p>Trade ${money(ECON.exchange.cash)} for ${ECON.exchange.scrap} scrap to spend in the Armory.</p><div class="row"><span class="cash sm">${money(ECON.exchange.cash)}</span><button class="btn sm ${cash>=ECON.exchange.cash?'primary':''}" data-exch="1" ${cash>=ECON.exchange.cash?'':'disabled'}>Trade</button></div></div></div>
 <h3 class="sect">Trophy room</h3><div class="trophies">${Object.keys(PREY).map(k=>{const n=S.trophies[k]||0;return`<div class="card trophy ${n?'':'none'}"><canvas data-prey="${k}" width="320" height="170"></canvas><div class="row"><b>${n?esc(PREY[k].name):'???'}</b><span class="mono">×${n}</span></div><span class="cash sm">${money(PREY[k].value)}</span></div>`}).join('')}</div>`}
function drawTrophies(el){el.querySelectorAll('canvas[data-prey]').forEach(c=>{const x=hdCanvas(c),k=c.dataset.prey,d=PREY[k],n=S.trophies[k]||0;x.save();x.translate(160,90);x.scale(d.fit*2.3,d.fit*2.3);if(!n)x.filter='brightness(0) opacity(.45)';drawPrey(x,{k,def:d,x:0,y:0,ang:0,flash:0,dead:false,flee:false},1.3);x.restore()})}

