// The native game keeps its existing humanoid rig and IK sockets.
function character380(url,ok,progress,fail){
 const enabled=S.set.photo!==false&&!S.set.batt&&gfxLevel()>0;
 if(!enabled||!/^assets\/m_(hero|koko|merc_beret|merc_helm)\.json$/.test(url))return assetLoad44(url,ok,progress,fail);
 return assetLoad44(url.replace('assets/','assets/era38/'),ok,progress,()=>assetLoad44(url,ok,progress,fail))
}
function open380(){
 const panel=document.getElementById('museum380');
 if(panel.open)return;
 const iframe=document.createElement('iframe');
 iframe.title='ERABORN • Archive';iframe.src='assets/era38/index.html';
 iframe.style.cssText='width:100%;height:100%;border:none;display:block';
 panel.appendChild(iframe);
 panel.onclose=()=>{iframe.remove();document.getElementById('open380').focus()};
 panel.showModal()
}
document.getElementById('open380').addEventListener('click',open380);
document.querySelector('#museum380 button').addEventListener('click',()=>document.getElementById('museum380').close());
