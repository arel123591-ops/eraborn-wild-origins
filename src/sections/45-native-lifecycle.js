/* Native lifecycle bridge: no automatic resume after backgrounding. */
let nativeLast571=-Infinity;
function nativeSuspend41(){resetInput();if(mode==='play')pauseGame();const now=Date.now();if(now-nativeLast571>=1000){nativeLast571=now;persist();}}
(function(){const cap=window.Capacitor;if(!cap||!cap.isNativePlatform||!cap.isNativePlatform())return;
 const app=cap.Plugins&&cap.Plugins.App;if(!app||!app.addListener)return;
 const listen=(event,fn)=>{try{Promise.resolve(app.addListener(event,fn)).catch(e=>console.warn('Native lifecycle',e));}catch(e){console.warn('Native lifecycle',e);}};
 listen('appStateChange',state=>{if(state&&state.isActive===false)nativeSuspend41();});
 listen('pause',nativeSuspend41);
})();
