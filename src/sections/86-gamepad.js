/* ================= v25.1 controller support (PS5 DualSense / PS4 DualShock 4 and other standard pads) =================
   Uses the browser Gamepad API only (Safari on iPadOS reads PlayStation pads through Apple's Game Controller framework),
   so it needs no new plugin, origin or permission. Everything here writes into the existing input paths
   (I.stick, I.fire, I.steady, G.yaw/G.pitch, the same action functions the keys and touch buttons call), so touch and
   keyboard keep working unchanged. Standard mapping: 0 Cross, 1 Circle, 2 Square, 3 Triangle, 4 L1, 5 R1, 6 L2, 7 R2,
   8 Create/Share, 9 Options, 10 L3, 11 R3, 12-15 D-pad up/down/left/right, 16 PS, 17 touchpad (not exposed everywhere). */
const PAD={on:false,raf:0,last:0,idx:-1,id:'',kind:'',prev:[],held:[],holdT:[],rep:0,repDir:'',lvx:0,lvy:0,acc:0,hp:null,shk:0,rc:0,lastW:null,ownStick:false,fireOwn:false,steadyOwn:false,seen:false};
const PAD_SENS=[.6,1,1.4,1.9],PAD_DZ=[.08,.14,.2],PAD_AS=[0,.55,1];
function padCfg(){const s=S.set||{},i=(v,n,d)=>Number.isInteger(v)&&v>=0&&v<n?v:d;return{sens:PAD_SENS[i(s.padSens,4,1)],dz:PAD_DZ[i(s.padDz,3,1)],assist:PAD_AS[i(s.padAssist,3,1)],inv:s.padInv===true,vib:s.padNoVib!==true,accel:s.padNoAccel!==true}}
function padKind(id){const t=String(id||'').toLowerCase();if(/dualsense|0ce6|0df2/.test(t))return'PS5';if(/dualshock|05c4|09cc|wireless controller/.test(t))return'PS4';if(/054c|playstation|sony/.test(t))return'PlayStation';if(/xbox|045e|xinput/.test(t))return'Xbox';return'Controller'}
/* radial dead zone, rescaled so the stick still reaches 1 at the rim */
function padStick(x,y,dz){x=+x||0;y=+y||0;const m=Math.hypot(x,y);if(m<=dz)return{x:0,y:0,m:0};const k=Math.min(1,(m-dz)/(1-dz));return{x:x/m*k,y:y/m*k,m:k}}
function padGet(){let list=[];try{list=navigator.getGamepads?Array.from(navigator.getGamepads()||[]):[]}catch(_){list=[]}
 const live=list.filter(p=>p&&p.connected!==false&&p.buttons&&p.buttons.length>=10);if(!live.length)return null;return live.find(p=>p.index===PAD.idx)||live.find(p=>p.mapping==='standard')||live[0]}
function padBtn(p,i){const b=p.buttons[i];if(!b)return 0;const v=typeof b==='object'?(+b.value||0):+b||0;return typeof b==='object'&&b.pressed&&v<.5?1:v}
function padToast(a,b){try{if(typeof toast==='function')toast(a,b)}catch(_){}}
function padConsole(on){on=!!on;if(document.body)document.body.classList.toggle('padOn',on)}
function padRumble(p,strong,weak,ms){if(!p||!padCfg().vib)return;const va=p.vibrationActuator||(p.hapticActuators&&p.hapticActuators[0]);if(!va)return;
 try{if(typeof va.playEffect==='function'){const r=va.playEffect('dual-rumble',{startDelay:0,duration:ms,strongMagnitude:strong,weakMagnitude:weak});if(r&&typeof r.catch==='function')r.catch(()=>{})}else if(typeof va.pulse==='function')va.pulse(Math.max(strong,weak),ms)}catch(_){}}
function padReleaseAll(){const s=I.stick;if(PAD.ownStick&&s.id===-2){s.on=false;s.id=null;s.x=s.bx;s.y=s.by}PAD.ownStick=false;if(PAD.fireOwn)I.fire=false;if(PAD.steadyOwn)I.steady=false;PAD.fireOwn=PAD.steadyOwn=false;I.padA=null;PAD.held=[];PAD.prev=[];PAD.holdT=[];PAD.lvx=PAD.lvy=PAD.acc=0}
function padConnect(p){if(!p)return;const fresh=!PAD.on||PAD.idx!==p.index;PAD.on=true;PAD.idx=p.index;PAD.id=String(p.id||'');PAD.kind=padKind(PAD.id);if(fresh)padToast(PAD.kind+' controller connected',PAD.seen?'Back in control.':'Left stick moves, right stick aims. Options pauses. Touch the screen to bring the touch controls back.');PAD.seen=true;padConsole(true);if(!PAD.raf){PAD.last=0;PAD.raf=requestAnimationFrame(padLoop)}}
function padLost(){if(!PAD.on)return;PAD.on=false;PAD.idx=-1;padReleaseAll();padConsole(false);padToast('Controller disconnected',mode==='play'?'Game paused. Reconnect it or use the touch controls.':'Reconnect it or use the touch controls.');if(mode==='play')try{pauseGame()}catch(_){}}
addEventListener('gamepadconnected',e=>{if(e&&e.gamepad&&e.gamepad.buttons&&e.gamepad.buttons.length>=10)padConnect(e.gamepad)});
addEventListener('gamepaddisconnected',e=>{if(e&&e.gamepad&&e.gamepad.index===PAD.idx){const p=padGet();if(p&&p.index!==e.gamepad.index){PAD.idx=p.index;padConnect(p)}else padLost()}});
/* some browsers only report a pad after a button press and never fire the event for an already paired one */
setInterval(()=>{if(PAD.on||document.hidden)return;const p=padGet();if(p&&p.buttons.some(b=>b&&(b.pressed||b.value>.5)))padConnect(p)},1000);
/* touching the screen hands control back to the touch layout (the pad still works the moment it is used again) */
addEventListener('touchstart',()=>{if(document.body&&document.body.classList.contains('padOn'))padConsole(false)},{passive:true});
function padLoop(now){PAD.raf=0;if(!PAD.on)return;const dt=PAD.last?Math.min(.05,Math.max(0,(now-PAD.last)/1000)):1/60;PAD.last=now;
 try{if(!document.hidden&&!(typeof OW680!=='undefined'&&OW680.open)){const p=padGet();if(!p){padLost();return}if(p.index!==PAD.idx){PAD.idx=p.index;PAD.kind=padKind(p.id)}padTick(p,dt)}}catch(_){}
 PAD.raf=requestAnimationFrame(padLoop)}
/* one frame: read the pad, turn changes into presses, route them by game mode */
function padTick(p,dt){const n=Math.max(18,p.buttons.length),cur=[];for(let i=0;i<n;i++)cur[i]=padBtn(p,i);
 const thr=(i,v)=>(i===6||i===7)?(PAD.held[i]?v>.15:v>.3):v>.5;const down=[],up=[];
 for(let i=0;i<n;i++){const h=thr(i,cur[i]);if(h&&!PAD.held[i]){down[i]=true;PAD.holdT[i]=0}else if(!h&&PAD.held[i])up[i]=true;if(h)PAD.holdT[i]=(PAD.holdT[i]||0)+dt;PAD.held[i]=h}
 const ax=p.axes||[],c=padCfg(),L=padStick(ax[0],ax[1],c.dz),R=padStick(ax[2],ax[3],c.dz);
 const active=L.m>0||R.m>0||PAD.held.some(Boolean);if(active&&document.body&&!document.body.classList.contains('padOn'))padConsole(true);
 const st={down,up,cur,L,R,c,dt,p,hasPad17:p.buttons.length>17};
 if(mode==='play'&&G){if(G.snipe)padSnipe(st);else padPlay(st)}else{padReleasePlay();padMenu(st)}}
function padReleasePlay(){const s=I.stick;if(PAD.ownStick&&s.id===-2){s.on=false;s.id=null;s.x=s.bx;s.y=s.by}PAD.ownStick=false;if(PAD.fireOwn){I.fire=false;PAD.fireOwn=false}if(PAD.steadyOwn){I.steady=false;PAD.steadyOwn=false}I.padA=null;PAD.lvx=PAD.lvy=0}
/* left stick drives the same virtual stick the touch joystick fills (inputVec / v3Input read it): 6 px dead band, 52 px rim */
function padMoveStick(L){const s=I.stick;if(L.m>0){if(s.on&&s.id!==-2)return;const r=6+46*L.m;s.id=-2;s.on=true;s.bx=0;s.by=0;s.x=L.x/L.m*r;s.y=L.y/L.m*r;PAD.ownStick=true}else if(PAD.ownStick&&s.id===-2){s.on=false;s.id=null;s.x=s.bx;s.y=s.by;PAD.ownStick=false}}
function padHold(i,on){/* analog trigger -> held flag, written only on change so a touch button held at the same time is not fought */
 if(i===7){if(on&&!PAD.fireOwn){I.fire=true;PAD.fireOwn=true}else if(!on&&PAD.fireOwn){I.fire=false;PAD.fireOwn=false}}
 else if(i===6){if(on&&!PAD.steadyOwn){I.steady=true;PAD.steadyOwn=true}else if(!on&&PAD.steadyOwn){I.steady=false;PAD.steadyOwn=false}}}
function padCall(fn){try{fn()}catch(_){}}
function padPlay(st){const g=G,P=g.P,{down,up,L,R,c,dt}=st;padMoveStick(L);padHold(7,!!PAD.held[7]);padHold(6,!!PAD.held[6]);
 /* right stick: camera in Eyes / 3rd person, aim direction in top-down */
 if(g.v3){let tx=0,ty=0;if(R.m>0){const curve=Math.pow(R.m,1.7)/R.m;tx=R.x*curve;ty=R.y*curve}
  if(c.accel&&R.m>.92)PAD.acc=Math.min(1,PAD.acc+dt/.45);else PAD.acc=Math.max(0,PAD.acc-dt*4);
  const k=1-Math.exp(-dt*20);PAD.lvx+=(tx-PAD.lvx)*k;PAD.lvy+=(ty-PAD.lvy)*k;
  const zs=c.sens*(typeof lookSens==='function'?lookSens():1)/(1+3.5*(V3.ads||0))*(1+.7*PAD.acc);let fr=1,pull=0,ta=0;
  if(c.assist>0&&(R.m>0||L.m>0)){const t=padAssistTarget(g,P);if(t){fr=1-.45*c.assist*t.w;pull=.55*c.assist*t.w;ta=t.d}}
  g.yaw=(g.yaw||0)+PAD.lvx*3.4*zs*fr*dt+(pull?clamp(ta,-1,1)*Math.min(Math.abs(ta),pull*dt):0);
  g.pitch=clamp((g.pitch||0)-PAD.lvy*2.1*zs*fr*dt*(c.inv?-1:1),-.45,.35);I.padA=null}
 else{I.padA=R.m>.35?Math.atan2(R.y,R.x):null}
 if(down[5]&&typeof padOrder251==='function')padCall(()=>padOrder251(down));
 if(down[4]&&typeof padArsenal2200==='function')padCall(()=>padArsenal2200(down));
 if(typeof padField2100==='function'&&(down[3]||down[10]||down[11]))padCall(()=>padField2100(down));
 if(down[0])padCall(doJump);                                              /* Cross: jump */
 if(down[1])padCall(()=>{if(typeof diveOK!=='function'||diveOK(g))doDive();else doDash()}); /* Circle: dodge roll (shootdodge, or a dash where a dive is not possible) */
 if(down[2])padCall(()=>{const f=document.getElementById('field152');if(f&&!f.hidden&&f.target153&&typeof take152==='function')take152(true);else if(!(typeof kick184==='function'&&free184(g)&&(near184(g,aim184(g),KICK184.reach)||typeof live250==='function'&&live250(g,ALLY2500.GREN.KICK)||typeof near273==='function'&&near273(g))&&kick184()))doReload()}); /* Square: pick up / reload */
 if(down[3])padCall(()=>{const w=PAD.lastW;if(w&&w!==P.weapon&&wpnHave(w)){const was=P.weapon;selectWeapon(w);if(P.weapon===w)PAD.lastW=was}else{const was=P.weapon;cycleWeapon(1);if(P.weapon!==was)PAD.lastW=was}}); /* Triangle: swap to the last weapon */
 if(down[4]&&!g.car170)padCall(()=>{if(g.tf)tfActivate(g,false);else doHook()});   /* L1: time watch, or the grapple where the mission has no time watch */
 if(down[5])padCall(()=>{if(P.weapon==='launcher'){const b=PAD.lastW&&PAD.lastW!=='launcher'&&wpnHave(PAD.lastW)?PAD.lastW:'darts';selectWeapon(b)}else if(wpnHave('launcher')){PAD.lastW=P.weapon;selectWeapon('launcher')}}); /* R1: grenade launcher in / out */
 if(down[10])padCall(doDash);                                             /* L3: sprint burst */
 if(down[11])padCall(()=>{if(g.car170)horn170(g);else doFrenzy()});                                           /* R3: frenzy (close-range bite attack) */
 if(typeof padTools2000==='function'&&(down[12]||down[14]||down[15])){let u=false;padCall(()=>{u=padTools2000(down)});if(u)down[12]=down[14]=down[15]=false}
 if(down[12])padCall(doSonar);                                            /* D-pad up: shock pulse */
 if(down[13])padCall(toggleCrouch);                                       /* D-pad down: crouch / hide */
 if(down[14])padCall(()=>{if(typeof toggle170==='function'&&(g.car170||near170(g)))toggle170();else cycleWeapon(-1)});if(down[15])padCall(()=>cycleWeapon(1)); /* D-pad left/right: cycle weapons */
 if(down[8])padCall(cycleView);                                          /* Create: camera view */
 if(down[17])padCall(openTac);                                            /* touchpad: map / tactical screen */
 /* Options: tap pauses; held for half a second it opens the map instead, for pads whose touchpad click is not reported */
 if(PAD.held[9]&&PAD.holdT[9]>.45&&!PAD.mapFired){PAD.mapFired=true;padCall(openTac)}
 if(up[9]){if(!PAD.mapFired)padCall(()=>pauseGame());PAD.mapFired=false}
 padFeel(st,g,P)}
/* rumble from what already happens in play: taking damage, firing, big explosions */
function padFeel(st,g,P){const hp=P.hp;if(PAD.hp!=null&&hp<PAD.hp-.5)padRumble(st.p,.75,.45,170);PAD.hp=hp;
 const rc=V3.recoil||0;if(rc>PAD.rc+.02)padRumble(st.p,.08,.3,45);PAD.rc=rc;const sh=g.shake||0;if(sh>PAD.shk+3)padRumble(st.p,Math.min(1,sh/12),.4,140);PAD.shk=sh}
/* subtle aim assist: the closest live enemy inside a narrow cone slows the turn (friction) and adds a gentle pull */
function padAssistTarget(g,P){let best=null;const yaw=g.yaw||0;for(const e of g.en||[]){if(!e||e.dead)continue;if(typeof combatTarget59==='function'&&!combatTarget59(e))continue;
 const dx=e.x-P.x,dy=e.y-P.y,dd=Math.hypot(dx,dy);if(dd<40||dd>1500)continue;const d=angDiff(yaw,Math.atan2(dy,dx)),cone=.16+Math.min(.12,(e.r||20)/dd);if(Math.abs(d)>cone)continue;
 const w=(1-Math.abs(d)/cone)*(dd<900?1:1-(dd-900)/600);if(!best||w>best.w)best={d,w}}return best}
/* Sniper Ops: R2 takes the shot, L2 holds breath, either stick moves the scope, Square toggles CAMO SCAN */
function padSnipe(st){const g=G,{down,up,L,R,c,dt}=st;padReleaseStickOnly();padHold(6,!!PAD.held[6]);if(PAD.fireOwn){I.fire=false;PAD.fireOwn=false}
 if(!(g.introT>0)&&g.scope){const v=R.m>0?R:L;if(v.m>0){const sp=Math.pow(v.m,1.6)/v.m*620*c.sens*(PAD.held[6]?.55:1);g.scope.x+=v.x*sp*dt;g.scope.y+=v.y*sp*dt*(c.inv&&v===R?-1:1);I.mouseAim=false}}
 if(down[7])padCall(snipeFire);if(down[2])padCall(thermToggle);if(up[9]||down[17])padCall(()=>pauseGame());
 if(!g.snipeFeel){g.snipeFeel=1;PAD.hp=null}const hp=g.P&&g.P.hp;if(PAD.hp!=null&&hp<PAD.hp-.5)padRumble(st.p,.75,.45,170);PAD.hp=hp;if(down[7])padRumble(st.p,.35,.6,90)}
function padReleaseStickOnly(){const s=I.stick;if(PAD.ownStick&&s.id===-2){s.on=false;s.id=null;s.x=s.bx;s.y=s.by}PAD.ownStick=false;I.padA=null}
/* menus, pause, briefing, debrief, tactical screen and story cards: D-pad / left stick move focus, Cross confirms, Circle goes back */
function padMenu(st){const {down,up,L}=st;if(typeof PH183!=='undefined'&&PH183.on){photoPad183(down,up);return}if(up[9]&&PAD.mapFired){PAD.mapFired=false;return}
 if(mode==='cut'){if(down[0]||down[2])padCall(cutAdvance);if(up[9]||down[1])padCall(skipCut);return}
 if(mode==='pause'&&(up[9]||down[1]||down[17])){padCall(resume);return}
 let dir='';if(PAD.held[12]||L.y<-.6)dir='u';else if(PAD.held[13]||L.y>.6)dir='d';else if(PAD.held[14]||L.x<-.6)dir='l';else if(PAD.held[15]||L.x>.6)dir='r';
 if(dir){if(dir!==PAD.repDir){PAD.repDir=dir;PAD.rep=.38;padNav(dir)}else{PAD.rep-=st.dt;if(PAD.rep<=0){PAD.rep=.12;padNav(dir)}}}else PAD.repDir='';
 if(down[0]){const el=padFocusEl();if(el){el.classList.remove('padFocus');padCall(()=>el.click())}else padNav('d')}
 if(down[1])padBack();
 if(up[9]&&mode==='menu'&&!padDialog()&&typeof goHub==='function')padCall(()=>goHub('settings'))}
/* 40.0: native <dialog>s (film archive, mission film, beta notes) sit above every screen */
function padDialog(){const d=[...document.querySelectorAll('dialog[open]')];return d[d.length-1]||null}
function padScreen(){const dlg=padDialog();if(dlg)return dlg;const vis=[...document.querySelectorAll('.screen')].filter(s=>!s.hidden&&s.offsetParent!==null);return vis.find(s=>s.classList.contains('modal'))||vis.find(s=>s.id==='tac')||vis[vis.length-1]||null}
function padItems(){const sc=padScreen();if(!sc)return[];return[...sc.querySelectorAll('button,a[href],summary,[tabindex]:not([tabindex="-1"])')].filter(el=>{if(el.disabled||el.closest('[hidden]'))return false;const r=el.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth})}
function padFocusEl(){const a=document.activeElement;return a&&a!==document.body&&padItems().includes(a)?a:null}
function padSetFocus(el){for(const o of document.querySelectorAll('.padFocus'))o.classList.remove('padFocus');if(!el)return;el.classList.add('padFocus');try{el.focus({preventScroll:true})}catch(_){}try{el.scrollIntoView({block:'nearest',inline:'nearest'})}catch(_){}try{A.sfx('ui')}catch(_){}}
function padNav(dir){const items=padItems();if(!items.length)return;const cur=padFocusEl();if(!cur){padSetFocus(items.find(e=>e.getAttribute('aria-pressed')==='true'&&e.classList.contains('primary'))||items.find(e=>e.classList.contains('primary'))||items[0]);return}
 const a=cur.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs=1e9;
 for(const el of items){if(el===cur)continue;const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,dx=x-ax,dy=y-ay;
  const along=dir==='u'?-dy:dir==='d'?dy:dir==='l'?-dx:dx,across=dir==='u'||dir==='d'?Math.abs(dx):Math.abs(dy);if(along<=2)continue;const s=along+across*2.2;if(s<bs){bs=s;best=el}}
 if(best)padSetFocus(best)}
function padBack(){if(mode==='play')return;const dlg=padDialog();if(dlg){padCall(()=>dlg.close());return}const tac=document.getElementById('tac');if(tac&&!tac.hidden&&mode==='pause'){padCall(resume);return}
 const sc=padScreen();if(!sc)return;const cand=[...sc.querySelectorAll('button,a[href]')].find(b=>!b.closest('[hidden]')&&(b.matches('[data-act="back"],[data-back],.back,[aria-label="Back"],[aria-label="Close"]')||/^\s*(‹|←|✕|×)?\s*(back|close|done|continue)\b/i.test(b.textContent||'')));if(cand)padCall(()=>cand.click())}
/* the controller card in Settings (rendered by the hub settings page) */
function padSettingsHTML(){const s=S.set||{},seg=(k,names,def)=>`<div class="seg">${names.map((n,i)=>`<button aria-pressed="${(Number.isInteger(s[k])?s[k]:def)===i}" data-padset="${k}:${i}">${n}</button>`).join('')}</div>`,
 sw=(k,t,d,inv)=>`<button class="toggle" role="switch" aria-checked="${inv?!s[k]:!!s[k]}" data-set="${k}"><span><b>${t}</b><small>${d}</small></span><span class="sw"></span></button>`;
 const now=PAD.on?`<b>${esc(PAD.kind)} controller connected.</b> `:'No controller connected. Pair a PS5 or PS4 controller in the iPad Bluetooth settings, then press any button. ';
 return`<div class="card padcard"><h4>Controller</h4><p>${now}Touch the screen at any time to bring back the touch controls.</p>
  <h4 style="margin-top:10px">Stick sensitivity</h4>${seg('padSens',['Low','Normal','High','Max'],1)}
  <h4 style="margin-top:10px">Dead zone</h4>${seg('padDz',['Small','Normal','Large'],1)}<p>Raise it if the camera drifts when you are not touching the stick.</p>
  <h4 style="margin-top:10px">Aim assist</h4>${seg('padAssist',['Off','Light','Standard'],1)}<p>Slows the camera slightly over an enemy and adds a gentle pull. Never locks on.</p>
  <div class="ctrlhelp">${padHelp()}</div></div>
  ${sw('padInv','Invert camera Y','Push the right stick up to look down.')}${sw('padNoAccel','Aim acceleration','The camera speeds up when you hold the right stick all the way.',true)}${sw('padNoVib','Controller vibration','Rumble when you fire, take hits and near explosions (where the browser supports it).',true)}`}
function padHelp(){return'<b>Play:</b> L stick move · R stick camera / aim · R2 fire · L2 steady aim · ✕ jump · ○ dodge roll · □ kick a near enemy / pick up / reload · △ last weapon · L1 time watch (grapple when there is none) · R1 grenade launcher · L3 sprint burst · R3 frenzy bite · D-pad ↑ shock pulse · ↓ crouch · ←/→ cycle weapons · crouched: ↑ whistle, ← torch, → scout drone, △ smoke, L3 supply drop, R3 trip mine, L1 decoy, R1 order for your partner · Create camera view · touchpad or hold Options map · Options pause<br><b>Sniper Ops:</b> sticks move the scope · R2 shoot · L2 hold breath · □ CAMO SCAN<br><b>Menus:</b> D-pad or L stick move · ✕ select · ○ back'}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-padset]');if(!b)return;const [k,v]=String(b.dataset.padset).split(':');if(!['padSens','padDz','padAssist'].includes(k))return;const n=Math.round(+v);if(!Number.isFinite(n))return;S.set[k]=clamp(n,0,k==='padSens'?3:2);persist();try{A.sfx('ui')}catch(_){}try{renderHub()}catch(_){}});
if(window.__QA)window.__PAD={tick:padTick,cfg:padCfg,stick:padStick,kind:padKind,state:PAD,connect:padConnect,lost:padLost,html:padSettingsHTML};
