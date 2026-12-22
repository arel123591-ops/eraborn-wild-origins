/* ================= input ================= */
window.addEventListener('keydown',e=>{if(mode==='cut'){if(['Space','Enter','ArrowRight','KeyF'].includes(e.code)){e.preventDefault();if(!e.repeat)cutAdvance()}if(e.code==='Escape')skipCut();return}if(mode==='play'&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.repeat){I.keys[e.code]=true;return}I.keys[e.code]=true;
 if(mode==='play'&&G&&G.snipe){if(e.code==='KeyF'||e.code==='KeyJ'||e.code==='Enter')snipeFire();if(e.code==='KeyC')thermToggle();if(e.code==='Escape'||e.code==='KeyP')pauseGame();if(e.code==='Space')e.preventDefault()}
 else if(mode==='play'&&G&&G.mini){if(e.code==='Escape'||e.code==='KeyP')pauseGame()}
 else if(mode==='play'){if(e.code==='KeyZ')cycle153(G);if(e.code==='KeyB'||e.code==='KeyN')take152(e.code==='KeyB');if(e.code==='KeyV')cycleView();if(e.code==='KeyR')toggleRifle();{const dm=/^Digit([1-9])$/.exec(e.code);if(dm)selectWeapon(WORDER[+dm[1]-1])}if(e.code==='Space')doJump();if(e.code==='ShiftLeft'||e.code==='ShiftRight')doDash();if(e.code==='KeyC')toggleCrouch();if(e.code==='KeyE')doSonar();if(e.code==='KeyQ')doFrenzy();if(e.code==='KeyG')doHook();if(e.code==='KeyX')doDive();if(e.code==='KeyT'&&G&&G.tf)tfActivate(G,false);if(e.code==='KeyM'||e.code==='Tab'){e.preventDefault();openTac()}if(e.code==='Escape'||e.code==='KeyP')pauseGame()}
 else if(mode==='pause'&&(e.code==='Escape'||e.code==='KeyP'||((e.code==='KeyM'||e.code==='Tab')&&!$('#tac').hidden))){e.preventDefault();resume()}});
window.addEventListener('keyup',e=>{I.keys[e.code]=false});
window.addEventListener('blur',()=>{resetInput();if(mode==='play')pauseGame()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){resetInput();if(mode==='play')pauseGame()}});
cv.addEventListener('mousemove',e=>{if(G&&G.v3&&document.pointerLockElement===cv){{const zs=lookSens()/(1+3.5*(V3.ads||0));G.yaw=(G.yaw||0)+e.movementX*.0024*zs;G.pitch=clamp((G.pitch||0)-e.movementY*.0018*zs,-.45,.35)}return}I.mx=e.clientX;I.my=e.clientY;if(!I.touch)I.mouseAim=true});
cv.addEventListener('mousedown',e=>{if(mode==='play'&&G&&G.v3&&!G.snipe&&!I.touch&&document.pointerLockElement!==cv){try{const req=cv.requestPointerLock();if(req&&typeof req.catch==='function')req.catch(()=>{})}catch(_){}return}if(mode==='play'&&G&&G.snipe&&!I.touch){I.mx=e.clientX;I.my=e.clientY;I.mouseAim=true;if(e.button===0)snipeFire();if(e.button===2)I.rmouse=true;return}if(e.button===0&&mode==='play'&&!I.touch){I.mdown=true;I.mouseAim=true;I.mx=e.clientX;I.my=e.clientY}});
window.addEventListener('mouseup',e=>{I.mdown=false;if(e.button===2)I.rmouse=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
function enterTouch(){if(!I.touch){I.touch=true;I.mouseAim=false;if(mode==='play'){if(G&&G.snipe)$('#snipeTouch').hidden=false;else{$('#touch').hidden=false;refreshTouchButtons()}}}}
window.addEventListener('touchstart',enterTouch,{passive:true});
const zone=$('#stickZone'),stickEl=$('#stick'),knob=stickEl.firstElementChild;
function placeStick(x,y){stickEl.style.left=x+'px';stickEl.style.top=y+'px'}
function stickHome(){placeStick(Math.max(90,W*.16),H-Math.max(120,H*.16));knob.style.transform='';stickEl.classList.add('idle')}
stickHome();window.addEventListener('resize',()=>{if(!I.stick.on)stickHome()});
zone.addEventListener('pointerdown',e=>{if(mode!=='play')return;e.preventDefault();A.resume();const s=I.stick;s.id=e.pointerId;s.on=true;s.bx=s.x=e.clientX;s.by=s.y=e.clientY;placeStick(s.bx,s.by);stickEl.classList.remove('idle');try{zone.setPointerCapture(e.pointerId)}catch(_){}});
zone.addEventListener('pointermove',e=>{const s=I.stick;if(!s.on||e.pointerId!==s.id)return;s.x=e.clientX;s.y=e.clientY;let dx=s.x-s.bx,dy=s.y-s.by;const l=hyp(dx,dy);if(l>52){dx=dx/l*52;dy=dy/l*52}knob.style.transform=`translate(${dx}px,${dy}px)`});
const endStick=e=>{const s=I.stick;if(e.pointerId!==s.id)return;s.on=false;s.id=null;stickHome()};
zone.addEventListener('pointerup',endStick);zone.addEventListener('pointercancel',endStick);zone.addEventListener('lostpointercapture',endStick);addEventListener('pointerup',endStick,true);addEventListener('pointercancel',endStick,true);
INPUT_RESET.push(()=>{const s=I.stick;s.on=false;s.id=null;s.tid=null;s.x=s.bx;s.y=s.by;stickHome()});
/* iOS backup: touch events keep the stick alive if Safari cancels the pointer stream mid-drag (two-finger gestures) */
zone.addEventListener('touchstart',e=>{if(mode!=='play')return;const t=e.changedTouches[0];if(t)I.stick.tid=t.identifier},{passive:true});
addEventListener('touchmove',e=>{const s=I.stick;if(s.tid==null||mode!=='play')return;for(const t of e.changedTouches)if(t.identifier===s.tid){if(!s.on){s.on=true;s.id=-1;s.bx=s.bx||t.clientX;s.by=s.by||t.clientY;placeStick(s.bx,s.by);stickEl.classList.remove('idle')}s.x=t.clientX;s.y=t.clientY;let dx=s.x-s.bx,dy=s.y-s.by;const l=hyp(dx,dy);if(l>52){dx=dx/l*52;dy=dy/l*52}knob.style.transform=`translate(${dx}px,${dy}px)`}},{passive:true});
{const tEnd=e=>{const s=I.stick;for(const t of e.changedTouches)if(t.identifier===s.tid){s.tid=null;s.on=false;s.id=null;stickHome()}if(e.touches&&e.touches.length===0&&I.touch&&(s.on||I.fire||I.steady||document.querySelector('.tb.held')))resetInput()};addEventListener('touchend',tEnd,{passive:true});addEventListener('touchcancel',tEnd,{passive:true})}
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});document.addEventListener('gesturechange',e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(mode==='play'&&!(e.target&&e.target.closest&&e.target.closest('.screen')))e.preventDefault()},{passive:false});
for(const ev of['dblclick','selectstart','contextmenu'])document.addEventListener(ev,e=>{if(mode==='play'||mode==='pause')e.preventDefault()});
function holdBtn(id,down,up){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();A.resume();b.classList.add('held');try{b.setPointerCapture(e.pointerId)}catch(_){}down()});let pid=null,tid=null;b.addEventListener('pointerdown',e=>{pid=e.pointerId});b.addEventListener('touchstart',e=>{const t=e.changedTouches[0];if(t)tid=t.identifier},{passive:true});{const te=e=>{for(const t of e.changedTouches)if(t.identifier===tid){tid=null;u()}};addEventListener('touchend',te,{passive:true});addEventListener('touchcancel',te,{passive:true})}const u=e=>{if(e&&(e.type==='pointercancel'||e.type==='lostpointercapture')&&tid!==null)return;if(e&&e.pointerId!==undefined&&pid!==null&&e.pointerId!==pid)return;pid=null;if(!b.classList.contains('held'))return;b.classList.remove('held');up&&up()};b.addEventListener('pointerup',u);b.addEventListener('pointercancel',u);b.addEventListener('lostpointercapture',u);addEventListener('pointerup',u,true);addEventListener('pointercancel',u,true);INPUT_RESET.push(()=>{pid=null;tid=null;b.classList.remove('held');up&&up()});b.addEventListener('click',e=>e.stopPropagation())}
holdBtn('#tFire',()=>{I.fire=true},()=>{I.fire=false});
holdBtn('#tDash',doDash);holdBtn('#tDive',doDive);holdBtn('#tJump',doJump);holdBtn('#tHook',doHook);holdBtn('#tHide',toggleCrouch);holdBtn('#tSonar',doSonar);holdBtn('#tFrenzy',doFrenzy);


holdBtn('#tSnipe',toggleRifle);holdBtn('#tReload',doReload);$('#tReload').addEventListener('animationend',e=>{if(e.target===e.currentTarget)e.currentTarget.classList.remove('done')});
holdBtn('#sFire',snipeFire);holdBtn('#sScan',thermToggle);holdBtn('#sSteady',()=>{I.steady=true},()=>{I.steady=false});
{const z=$('#sZone');let id=null,lx0=0,ly0=0;
 INPUT_RESET.push(()=>{id=null});z.addEventListener('pointerdown',e=>{if(mode!=='play'||!G||!G.snipe)return;e.preventDefault();A.resume();id=e.pointerId;lx0=e.clientX;ly0=e.clientY;try{z.setPointerCapture(id)}catch(_){}});
 z.addEventListener('pointermove',e=>{if(e.pointerId!==id||!G||!G.snipe)return;G.scope.x+=(e.clientX-lx0)*1.25;G.scope.y+=(e.clientY-ly0)*1.25;lx0=e.clientX;ly0=e.clientY});
 const up=e=>{if(e.pointerId===id)id=null};z.addEventListener('pointerup',up);z.addEventListener('pointercancel',up);z.addEventListener('lostpointercapture',up);addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)}
$('#cut').addEventListener('click',e=>{if(e.target.closest('button'))return;A.init();A.resume();cutAdvance()});
cv.addEventListener('pointerdown',e=>{if(mode==='play'&&G&&G.mini==='build')buildTap(e.clientX,e.clientY)});
document.querySelectorAll('[data-mk]').forEach(b=>{const k=b.dataset.mk;const on=e=>{e.preventDefault();A.init();A.resume();if(G&&G.ctl)G.ctl[k]=true;b.classList.add('held');try{b.setPointerCapture(e.pointerId)}catch(_){}};const off=()=>{if(G&&G.ctl)G.ctl[k]=false;b.classList.remove('held')};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointercancel',off);b.addEventListener('lostpointercapture',off);INPUT_RESET.push(off)});
for(const id of ['equip152','fit152','next153']){
 const btn=$('#'+id);
 if(btn){
  let held153;
  btn.addEventListener('pointerdown',e=>{held153=$('#field152').target153||null;e.stopPropagation()});
  btn.addEventListener('pointercancel',()=>{held153=undefined});
  btn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(id==='next153')cycle153(G);else take152(id==='equip152',held153);held153=undefined})
 }
}
