/* ================= 68.0 Open World preview =================
   The prototype lives in assets/openworld/ and runs in its own same-origin frame, so it cannot touch the save or a mission.
   While it is open the game's own loop, controller input and sound are parked; closing removes the frame and frees its GPU memory. */
var OW680={open:false};
function ow680Show(){const d=document.getElementById('world680');if(!d||d.open)return;
 const f=document.createElement('iframe');f.title='ERABORN Open World preview';f.allow='gamepad; autoplay; fullscreen';f.src='assets/openworld/index.html';f.onload=()=>{try{f.contentWindow.focus()}catch(_){}};
 const msg=e=>{if(e.source===f.contentWindow&&e.data==='eraborn-world-exit')d.close()};addEventListener('message',msg);
 d.appendChild(f);d.onclose=()=>{removeEventListener('message',msg);f.remove();OW680.open=false;resetInput();try{A.resume()}catch(_){}document.getElementById('owBtn').focus()};
 OW680.open=true;try{A.suspend69('world')}catch(_){}d.showModal()}
document.getElementById('owBtn').addEventListener('click',ow680Show);
document.getElementById('world680Close').addEventListener('click',()=>document.getElementById('world680').close());
