/* v64 app shell (Capacitor): durable save + Android back button. On the web nothing here runs.
   Save: iOS may purge a WebView's localStorage when storage is low, so every save is mirrored to native Preferences
   (UserDefaults / SharedPreferences). At start, if localStorage lost the save but Preferences still has it, the save is
   restored and the page reloads once. Back button: same as Escape (pause / resume / skip), then back to the hub, then
   to the title screen; on the title screen the app goes to the background. */
const NATIVE=(()=>{const C=window.Capacitor;if(!C||typeof C.isNativePlatform!=='function'||!C.isNativePlatform())return null;
 // The game ships without a JS bundler, so @capacitor/core's plugin proxies are not loaded; the native bridge that
 // Capacitor injects into the WebView still offers nativePromise / addListener, which is all these two plugins need.
 const P=C.Plugins||{},np=typeof C.nativePromise==='function',nl=typeof C.addListener==='function';
 const call=(pl,m,o)=>np?C.nativePromise(pl,m,o||{}):Promise.reject(new Error('no bridge'));
 const prefs=P.Preferences||(np?{get:o=>call('Preferences','get',o),set:o=>call('Preferences','set',o)}:null);
 const app=P.App||(nl?{addListener:(ev,cb)=>C.addListener('App',ev,cb),minimizeApp:()=>call('App','minimizeApp'),exitApp:()=>call('App','exitApp')}:null);
 return {prefs,app,platform:typeof C.getPlatform==='function'?C.getPlatform():''}})();
if(NATIVE&&NATIVE.prefs){
 let pend=null,tm=0,ready=false;   // ready: never overwrite the native copy before the restore check has run
 const flush=()=>{tm=0;if(pend===null||!ready)return;const v=pend;pend=null;try{NATIVE.prefs.set({key:KEY,value:v}).catch(()=>{})}catch(e){}};
 const mirror=()=>{try{pend=localStorage.getItem(KEY)}catch(e){pend=null}if(pend===null)return;if(!tm)tm=setTimeout(flush,400)};
 const _persist=persist;persist=function(){_persist.apply(this,arguments);mirror()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden){mirror();if(tm){clearTimeout(tm);flush()}}});
 addEventListener('pagehide',()=>{mirror();if(tm){clearTimeout(tm);flush()}});
 const go=()=>{ready=true;mirror()};
 try{NATIVE.prefs.get({key:KEY}).then(r=>{const nv=r&&typeof r.value==='string'?r.value:null;
  if(SAVE_HAD||!nv||nv.length>2e6){go();return}let ok=false;try{const o=JSON.parse(nv);ok=!!o&&typeof o==='object'&&!Array.isArray(o)}catch(e){}if(!ok){go();return}
  let done=false;try{done=sessionStorage.getItem('ebRestored')==='1'}catch(e){}if(done){go();return}
  try{localStorage.setItem(KEY,nv);sessionStorage.setItem('ebRestored','1')}catch(e){go();return}
  location.reload()}).catch(go)}catch(e){go()}
}
if(NATIVE&&NATIVE.app){
 const vis=id=>{const e=$(id);return !!e&&!e.hidden};
 const back=()=>{try{
  if(mode==='cut'){skipCut();return}
  if(mode==='flight'){endFlight();return}
  if(mode==='play'){pauseGame();return}
  if(mode==='pause'){resume();return}
  if(mode==='over'){goHub();return}
  if(vis('#brief')||vis('#debrief')){goHub();return}
  if(vis('#hub')){goTitle();return}
  persist();NATIVE.app.minimizeApp?NATIVE.app.minimizeApp().catch(()=>NATIVE.app.exitApp()):NATIVE.app.exitApp()}catch(e){}};
 try{NATIVE.app.addListener('backButton',back)}catch(e){}
 try{NATIVE.app.addListener('pause',()=>{try{if(mode==='play')pauseGame();persist()}catch(e){}})}catch(e){}
 if(window.__QA)window.__NATIVE_BACK=back;
}
if(window.__QA){window.__NATIVE=NATIVE;window.__NATIVE_T={persist:()=>persist(),goHub:()=>goHub(),goTitle:()=>goTitle()}}
