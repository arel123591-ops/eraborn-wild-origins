/* ================= power-ups, combo, medals, arena ================= */
const PW={triple:{name:'TRIPLE SHOT',col:'#ff8a1f',ch:'3',t:9},over:{name:'OVERDRIVE',col:'#3ff0ff',ch:'»',t:9},bubble:{name:'BUBBLE SHIELD',col:'#5cf2a0',ch:'◎',t:6},magnet:{name:'MAGNET',col:'#ffd84a',ch:'U',t:12}};
function dropPw(x,y){const ks=Object.keys(PW);G.pk.push({type:'pw',pw:ks[rint(0,ks.length-1)],x,y,vx:rnd(-60,60),vy:rnd(-60,60),t:0,val:0})}
function applyPw(k){const g=G,P=g.P;P.pw=P.pw||{};P.pw[k]=PW[k].t;S.stats.pw=(S.stats.pw||0)+1;txt(g,P.x,P.y-50,PW[k].name+'!',PW[k].col);ring(g,P.x,P.y,60,PW[k].col,.5);A.sfx('power');checkMedals()}
const comboMult=g=>1+Math.min(2,Math.floor((g.combo||0)/5)*.5);
function addCombo(g){g.combo=(g.combo||0)+1;g.comboT=2.6;g.bestCombo=Math.max(g.bestCombo||0,g.combo);if(g.combo>(S.stats.combo||0))S.stats.combo=g.combo;if(g.combo%5===0){txt(g,g.P.x,g.P.y-64,'STREAK ×'+g.combo,'#ff8a1f');A.sfx('combo')}}
const MEDALS=[
 {id:'first',name:'First Blood',desc:'Defeat your first enemy.',r:20,ok:()=>S.stats.kills>=1},
 {id:'k500',name:'Exterminator',desc:'Defeat 500 enemies.',r:300,ok:()=>S.stats.kills>=500},
 {id:'c10',name:'Chain Reaction',desc:'Reach a ×10 combo.',r:60,ok:()=>S.stats.combo>=10},
 {id:'c25',name:'Unstoppable',desc:'Reach a ×25 combo.',r:200,ok:()=>S.stats.combo>=25},
 {id:'ham',name:'Tank Buster',desc:'Defeat the Ram Tank.',r:50,ok:()=>!!(S.cleared.m2||S.cleared.c2)},
 {id:'hero',name:'Storm Breaker',desc:'Finish the campaign.',r:400,ok:()=>!!(S.cleared.m9||S.cleared.c8)},
 {id:'flaw',name:'Untouchable',desc:'Finish a campaign mission without taking damage.',r:150,ok:()=>!!S.stats.flawless},
 {id:'mark',name:'Marksman',desc:'Earn 3 stars on a sniper mission.',r:80,ok:()=>Object.values(S.sstars).some(v=>v>=3)},
 {id:'whale',name:'Big Game',desc:'Bag a bear or a lion on a hunt.',r:150,ok:()=>(S.trophies.bear||0)+(S.trophies.lion||0)>0},
 {id:'mega',name:'Mammoth Hunter',desc:'Bag the Woolly Mammoth.',r:500,ok:()=>(S.trophies.mammoth||0)>0},
 {id:'w10',name:'Survivor',desc:'Reach wave 10 in the Arena.',r:200,ok:()=>(S.arenaBest||0)>=10},
 {id:'w20',name:'Arena Legend',desc:'Reach wave 20 in the Arena.',r:500,ok:()=>(S.arenaBest||0)>=20},
 {id:'intel',name:'Archivist',desc:'Recover every intel file.',r:300,ok:()=>S.intel.length>=Object.keys(INTEL).length},
 {id:'squad',name:'Full Squad',desc:'Rescue all four allies.',r:150,ok:()=>S.allies.length>=4},
 {id:'mil',name:'Millionaire',desc:'Earn $1,000,000 from hunting.',r:300,ok:()=>(S.stats.cash||0)>=1e6},
 {id:'pw',name:'Power Surge',desc:'Collect 25 power-ups.',r:80,ok:()=>(S.stats.pw||0)>=25}];
function checkMedals(){if(!S.stats)return;for(const m of MEDALS){if(S.medals[m.id])continue;let ok=false;try{ok=m.ok()}catch(e){}if(ok){S.medals[m.id]=true;S.scrap+=m.r;toast('Medal earned · '+m.name,'+'+m.r+' scrap');A.sfx('medal')}}}
const toastQ=[];let toastBusy=false;
function toast(a,b){toastQ.push([a,b]);if(!toastBusy)nextToast()}
function nextToast(){const t=toastQ.shift(),el=$('#toast');if(!t){toastBusy=false;return}if(mode==='play'&&G&&!$('#hud').hidden){railToast(t);return nextToast()}toastBusy=true;el.innerHTML=`<i></i><b>${esc(t[0])}</b><span>${esc(t[1])}</span>`;el.hidden=false;el.classList.remove('out');setTimeout(()=>{el.classList.add('out');setTimeout(()=>{el.hidden=true;nextToast()},320)},2600)}
function medalsTab(){const n=MEDALS.filter(m=>S.medals[m.id]).length;return`<p style="margin:0;color:var(--muted)">${n} of ${MEDALS.length} medals earned. Each one pays scrap the moment you earn it.</p>
 <div class="medals">${MEDALS.map(m=>{const on=!!S.medals[m.id];return`<div class="card medal ${on?'on':''}"><div class="mi" aria-hidden="true"></div><div class="info"><h4>${esc(m.name)}</h4><p>${esc(m.desc)}</p><span class="mono" style="font-size:.78rem;color:${on?'var(--ok)':'var(--gold)'}">${on?'Earned':'+'+m.r+' scrap'}</span></div></div>`}).join('')}</div>`}
const ARENA={id:'arena',act:0,name:'Survival Arena',w:1900,h:1400,seed:4040,kind:'Arena',stages:[[{t:'wave',n:1,label:'Wave'}]],radio:{start:[['MIRA','Arena simulator online. The waves never stop. Show me how long you last.']],p2:null,win:[]},spawn:{}};
function startArena(){A.init();A.resume();G=newWorld(Object.assign({},ARENA),false);const g=G;g.idx=0;g.arena=true;Object.assign(g,{wave:0,waveBreak:2.5,toSpawn:[],spawnT:0,prevBest:S.arenaBest||0,arenaLeft:0,wavesCleared:0});
 setupStage(0);queueRadio(ARENA.radio.start);mode='play';showOnly(null);$('#hud').hidden=false;$('#hud').classList.remove('hasboss','snipe');$('#touch').hidden=!I.touch;$('#snipeTouch').hidden=true;hudCache={};refreshTouchButtons();g.hintT=0}
function arenaEnemyCount(w){return 3+Math.floor(Math.min(w,20)*1.6+Math.max(0,Math.min(w-20,40))*.4)}
function arenaHealthScale(w){return 1+Math.min(w,20)*.08+Math.max(0,Math.min(w-20,40))*.025}
function beginWave(){const g=G;g.wave++;const w=g.wave;g.banner='WAVE '+w;g.bannerT=1.6;A.sfx('alarm');
 const act=Math.floor((w-1)/5)%4;if(act!==g.m.act){g.m.act=act;for(const k of g.L.rocks)k.spr=null}
 if(w%5===0){const types=['hammer','crab','vex'];spawnArenaBoss(types[(w/5-1)%3],w)}
 const n=arenaEnemyCount(w),pool=['drone','drone','trooper'];if(w>=3)pool.push('eel');if(w>=4)pool.push('turret');if(w>=7)pool.push('trooper','eel','drone');
 g.toSpawn=[];for(let i=0;i<n;i++)g.toSpawn.push(pool[rint(0,pool.length-1)]);if(w>=2)for(let i=0;i<Math.min(5,Math.floor(w/2));i++)g.toSpawn.splice(rint(0,g.toSpawn.length),0,'mine');
 if((S.arenaBest||0)<w){S.arenaBest=w;checkMedals()}}
function spawnArenaEnemy(type){const g=G,w=g.wave;let s=null;
 if(type==='turret'||type==='mine'){if(type==='mine'&&g.en.filter(e=>e.type==='mine').length>=8)return;s=findSpot(g,type==='mine'?260:380,40)}
 else{for(let k=0;k<30;k++){const a=rnd(0,TAU),x=clamp(g.P.x+Math.cos(a)*rnd(480,650),60,g.L.w-60),y=clamp(g.P.y+Math.sin(a)*rnd(480,650),60,g.L.h-60);if(!rockHit(g.L,x,y,30)){s={x,y};break}}if(!s)s=findSpot(g,300,40)}
 const e=mkEnemy(type,s.x,s.y,{aggro:true});const m=arenaHealthScale(w);e.hp*=m;e.max*=m;g.en.push(e);bubbles(g,s.x,s.y,8,12);ring(g,s.x,s.y,30,'#ff3d6e',.4)}
function spawnArenaBoss(type,w){const g=G;let s=null;for(let k=0;k<40;k++){const a=rnd(0,TAU),x=clamp(g.P.x+Math.cos(a)*420,150,g.L.w-150),y=clamp(g.P.y+Math.sin(a)*420,150,g.L.h-150);if(!rockHit(g.L,x,y,70)){s={x,y};break}}s=s||{x:g.L.w/2,y:g.L.h/2};
 const b=mkEnemy(type,s.x,s.y,{intro:1.4});const m=.55*(1+Math.min(w-5,25)/12+Math.max(0,Math.min(w-30,30))/36);b.hp*=m;b.max*=m;g.en.push(b);g.boss=b;g.bossPhase2=false;g.banner=ET[type].boss;g.bannerT=2.2}
function waveClear(){const g=G,w=g.wave;if(g.wavesCleared>=w)return;const bonus=10+Math.min(w,60)*6;g.scrap+=bonus;g.wavesCleared=w;g.P.hp=Math.min(g.P.max,g.P.hp+g.P.max*.2);g.banner='WAVE '+w+' CLEAR · +'+bonus+' SCRAP';g.bannerT=2;A.sfx('win');g.waveBreak=3.2;if(w%3===0)dropPw(g.P.x+rnd(-80,80),g.P.y+rnd(-80,80))}
function updArena(dt){const g=G;
 if(g.boss&&g.boss.dead&&g.boss.dying>0){const b=g.boss;b.dying-=dt;if(Math.random()<.35){const x=b.x+rnd(-b.r,b.r),y=b.y+rnd(-b.r,b.r);burst(g,x,y,12,'#ffd84a',260,.5,4);fxBoom(g,x,y,rnd(50,90),'#ffd27a');A.sfx('kill');shake(6)}if(b.dying<=0)g.boss=null}
 if(g.waveBreak>0){g.waveBreak-=dt;if(g.waveBreak<=0)beginWave();return}
 if(g.toSpawn.length){g.spawnT-=dt;if(g.spawnT<=0){g.spawnT=.45;spawnArenaEnemy(g.toSpawn.shift())}}
 const alive=g.en.filter(e=>!e.dead&&e.type!=='mine'&&e.type!=='torpedo').length;g.arenaLeft=alive+g.toSpawn.filter(t=>t!=='mine').length;
 if(!g.toSpawn.length&&alive===0&&!(g.boss&&!g.boss.dead))waveClear()}
function endArena(){const g=G;if(!g||g.payoutPosted)return;g.payoutPosted=true;mode='over';const rec=g.wave>g.prevBest;const sc=rewardAmount(g.scrap,DIFF[S.set.diff].scrap);S.scrap+=sc;retResult(g,false,false);persist();
 $('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;showOnly('#debrief');
 $('#debrief').innerHTML=`<div class="sheet"><div class="eyebrow">Survival Arena · ${fmtT(g.t)}</div><h2 class="${g.wavesCleared?'good':'bad'}">Reached wave ${g.wave}</h2>
 ${rec?'<div class="unlock">New arena record</div>':`<p>Your best is wave ${S.arenaBest||g.wave}. Upgrades, power-ups and long combos help you go further.</p>`}
 <div class="ledger"><span>Waves cleared</span><span class="v">${g.wavesCleared}</span><span>Hostiles neutralized</span><span class="v">${g.kills}</span><span>Best combo</span><span class="v">×${g.bestCombo||0}</span><span class="tot">Scrap earned</span><span class="v tot">+${sc}</span></div>
 <div class="actions"><button class="btn" data-act="hub-arena">Base</button><button class="btn primary" data-arena="1">Try again</button></div></div>`;
 setTimeout(()=>{const b=$('#debrief .btn.primary');b&&b.focus({preventScroll:true})},50)}
function arenaTab(){return`<div class="card arena-card"><div class="row"><h4>Survival Arena</h4><span class="tagpill on">Best wave ${S.arenaBest||0}</span></div>
 <p>Endless waves of Black Tide forces. Every fifth wave brings a boss. Clearing a wave repairs 20% armor and pays bonus scrap. The water changes as you go deeper.</p>
 <div class="row"><span class="mono" style="font-size:.8rem;color:var(--muted)">Your upgrades and ally come with you.</span><button class="btn primary" data-arena="1">Enter arena</button></div></div>
 <div class="grid2"><div class="card"><h4>Power-ups</h4><p>${Object.values(PW).map(p=>`<b style="color:${p.col}">${p.name}</b>`).join(' · ')}. Enemies drop them, and long combos make them drop more often.</p></div>
 <div class="card"><h4>Streaks</h4><p>Take down soldiers and bosses within 2.6 seconds of each other to build a streak (drones, turrets, mines and objects don't count). Every 5 hits raises the scrap multiplier, up to ×3.</p></div></div>`}
function musicLevel(){if((mode!=='play'&&mode!=='pause')||!G)return 0;if(G.boss&&!G.boss.dead&&G.boss.intro<=0)return 2;if(G.snipe)return 0;return 1}

