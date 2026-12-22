/* 6.2 Cinematic Experience — presentation only. No simulation, damage, input, save
   rewards, time energy, movement or aim changes. Single bounded event/card channel. */
const CINE62={world:null,prev:null,active:null,age:0,ui:null,visualKey:null,visible:false,fx:false};
const CINE62_LEN={echo:3.3,deploy:3.1,stage:2.4,boss:2.3,shift:2.5,relay:2.95,complete:2.2};
const CINE62_PRIO={echo:4,deploy:1,stage:2,boss:3,shift:4,relay:4,complete:5};
function cine62Enabled(){return S.set.cine62!==false}
function cine62Subject(g){return g.m.site||(ACTS[g.m.act]||{}).name||g.m.name}
function cine62Snapshot(g){
 return {stage:g.stage||0,boss:g.boss||null,bossReady:!!(g.boss&&!g.boss.dead&&g.boss.intro<=0),
  echo:!!g.tf?.revolution?.relay?.sealed96,bossDead:!!g.boss?.dead,shift:g.tf?.successful||0,era:g.tf?.era||0,relay:!!g.tf?.revolution?.relay?.complete,won:g.winT>0};
}
function cine62Event(g,p,n){
 if(!p)return {kind:'deploy',title:g.m.name,sub:[cine62Subject(g),CONT[g.m.cont||'na']?.name].filter((s,i,a)=>s&&s!==g.m.name&&a.indexOf(s)===i).join(' · ')};
 if(n.won&&!p.won)return {kind:'complete',title:'Mission complete',sub:g.m.name};
 if(n.bossDead&&(!p.bossDead||p.boss!==n.boss))return {kind:'complete',title:'Boss defeated',sub:g.boss.bname||ET[g.boss.type]?.boss||g.m.name};
 if(n.echo&&!p.echo)return {kind:'echo',title:'Echo sealed',sub:'Shark · Two eras. One trail. Koko left a trace.'};
 if(n.shift>p.shift&&g.tf){const e=tfEra531(g,n.era);return {kind:'shift',title:e.yr,sub:e.name+(g.tf.forced?' · Koko’s shift':g.tf.revolution?.relay?.step96===2?' · Shark · The trail leads back here.':' · Timeline synchronized')}}
 if(n.relay&&!p.relay)return {kind:'relay',title:'Resonance restored',sub:'Shark · The gate is stable. Follow the echo.' };
 if(n.bossReady&&(!p.bossReady||p.boss!==n.boss))return {kind:'boss',title:g.boss.bname||ET[g.boss.type]?.boss||'Boss encounter',sub:g.boss.type==='koko'?'Koko · You’re already too late.':'Encounter begins'};
 if(n.stage>p.stage){const ex=g.objs?.find(o=>o.t==='extract');return {kind:'stage',title:ex?'Extraction route open':'Next objective',sub:ex?.label||g.objs?.[0]?.label||g.m.name};}
 return null;
}
function cine62Ui(){
 if(!CINE62.ui){CINE62.ui={card:$('#cine62Card'),title:$('#cine62Title'),sub:$('#cine62Sub'),fx:$('#cine62FX')}}
 return CINE62.ui;
}
function cine62Clear(){
 if(typeof stop135==="function")stop135();const c=CINE62;c.active=null;c.age=0;
 if(c.visible||c.fx){const ui=cine62Ui();ui.card.hidden=true;ui.fx.hidden=true;ui.card.dataset.motion='off';c.visible=c.fx=false}
 c.visualKey=null;
}
function cine62Reset(g){
 cine62Clear();CINE62.world=g||null;CINE62.prev=null;
}
function cine62Offer(ev){
 const c=CINE62;if(!ev||!CINE62_LEN[ev.kind])return false;
 if(c.active&&CINE62_PRIO[c.active.kind]>CINE62_PRIO[ev.kind])return false;
 c.active=ev;c.age=0;c.visualKey=null;
 if(typeof play135==='function')try{play135(ev.kind==='boss'&&!ev.sub?.startsWith('Koko')?'':ev.kind)}catch(_){stop135()}
 cine62Cue(ev);return true;
}
function cine62Cue(ev){
 // Existing boss/start, shift and stage effects keep their own cues. Deployment, relay and completion
 // receives a small original two-note motif, and only after the audio context is unlocked.
 if(!['deploy','relay','echo','complete'].includes(ev.kind)||typeof A==='undefined'||!S.set.sound||!S.set.music||document.hidden||A.ctx?.state!=='running')return;
 try{
  if(ev.kind==='echo'){A.tone(330,.24,'sine',.025,294);A.tone(494,.28,'triangle',.018,440,.16);A.tone(659,.48,'sine',.021,587,.33);return}
  if(ev.kind==='relay'){A.tone(659,.28,'sine',.024,523);A.tone(494,.33,'sine',.021,392,.16);return}
  if(ev.kind==='complete'){A.tone(392,.18,'triangle',.02,330);A.tone(587,.33,'sine',.024,494,.13);return}
  A.tone(293.66,.24,'sine',.032,220);A.tone(440,.35,'triangle',.024,392,.11)}catch(_){}
}
function cine62Present(allowFX){
 const c=CINE62,a=c.active;if(!a)return;
 const ui=cine62Ui();
 if(a!==c.visualKey){
  c.visualKey=a;ui.card.dataset.kind=a.kind;ui.fx.dataset.kind=a.kind;
  ui.title.textContent=a.title;ui.sub.textContent=a.sub||'';ui.sub.hidden=!a.sub;
 }
 if(!c.visible){ui.card.hidden=false;c.visible=true}
 if(c.fx!==allowFX){ui.fx.hidden=!allowFX;ui.card.dataset.motion=allowFX?'on':'off';c.fx=allowFX}
}
function cine62Tick(g,dt,hold){
 const c=CINE62;
 if(c.world!==g)cine62Reset(g);
 if(!g||g.mini||g.snipe||g.arena||g.hunt||g.demo){cine62Reset(null);return}
 // Keep observation across pause/options/view changes, but don't play stale cards on resume.
 if(mode!=='play'||document.hidden||!cine62Enabled()||g.P.hp<=0||g.failT>0){
  c.prev=cine62Snapshot(g);cine62Clear();return;
 }
 if(hold){cine62Clear();return}
 const n=cine62Snapshot(g),p=c.prev;c.prev=n;
 const ev=cine62Event(g,p,n);
 const exclusive=KC.on||DV.on||!!(g.boss&&!g.boss.dead&&g.boss.intro>0)||document.body.classList.contains('cine');
 if(exclusive){cine62Clear();return}
 if(ev)cine62Offer(ev);
 if(!c.active)return;
 c.age+=Number.isFinite(dt)?Math.max(0,Math.min(dt,.1)):0;
 if(c.age>=CINE62_LEN[c.active.kind]){cine62Clear();return}
 // Static edge treatment only; no full-screen filter/blur, new scene or render target.
 cine62Present(!reduceMotion&&!FXLOW&&!S.set.batt&&S.set.post!==false);
}
function cine62MusicMix(){
 if(mode!=='play'||document.hidden||!cine62Enabled()||!CINE62.active)return 1;
 return CINE62.active.kind==='echo'?.72:CINE62.active.kind==='shift'?.76:CINE62.active.kind==='complete'?.84:.9;
}
function cine62AudioFactor(radio){return Math.min(radio?.65:1,cine62MusicMix())}
// Story plates: restrained shot-specific dolly and easing. Coordinates are clamped by cutPlate.
function cine62Plate(o,t){
 t=Number.isFinite(t)?Math.max(0,t):0;const still=reduceMotion,active=mode==='cut'&&cine62Enabled();
 if(still)return {zoom:1.06,travel:0};
 if(!active){const k=Math.min(Math.max(0,t),24);return {zoom:1.06+k*.0045+(o.close?Math.min(k*.012,.16):0)+(o.alarm?Math.sin(t*14)*.002:0),travel:k}}
 const k=clamp(t/(o.close?9:14),0,1),ease=k*k*(3-2*k);
 return {zoom:1.06+(o.close?.19:o.alarm?.12:.085)*ease,travel:24*ease};
}
// Stable 2D camera response, sampled from world time rather than per-frame random offsets.
// Same bounded amplitude as legacy shake, never changes the physics camera or input.
function cine62Shake(g){
 const a=reduceMotion||S.set.shake===false?0:Math.max(0,Number.isFinite(g.shake)?g.shake:0);
 if(!a)return {x:0,y:0};
 if(!cine62Enabled())return {x:rnd(-a,a),y:rnd(-a,a)};
 const t=Number.isFinite(g.t)?g.t:0,p=Math.min(a,20);
 return {x:p*(.6*Math.sin(t*37)+.4*Math.sin(t*59+1.3)),y:p*(.63*Math.sin(t*41+.7)+.37*Math.sin(t*67+2.1))};
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)cine62Clear()});
if(window.__QA)window.__CINE62={state:()=>({kind:CINE62.active?.kind||null,age:CINE62.age,visible:CINE62.visible,fx:CINE62.fx}),tick:cine62Tick,plate:cine62Plate,shake:cine62Shake,mix:cine62MusicMix,offer:cine62Offer,clear:cine62Clear};
