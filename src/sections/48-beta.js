/* 4.7: optional onboarding and user-controlled beta report. */
function betaReport47(category,comment,includeMetrics){
 const allowed=['Gameplay','Performance','Controls','Visuals','Other'];
 const report={version:'280.0.0',category:allowed.includes(category)?category:'Other',comment:String(comment||'').slice(0,2000)};
 if(includeMetrics){const s=window.ERABORN_DIAGNOSTICS?.snapshot();if(s)report.metrics={frame:s.frame,loadMs:s.loadMs,events:s.events,performance:s.performance70,display:typeof display90==="function"?display90():undefined};const assets=window.ERABORN_ASSETS?.snapshot();if(assets)report.assets=assets;}
 return JSON.stringify(report,null,2);
}
(()=>{
 const dialog=document.getElementById('beta47'),output=document.getElementById('betaOutput47');
 const open=()=>{if(typeof dialog.showModal==='function'&&!dialog.open)dialog.showModal();};
 document.getElementById('betaOpen47').addEventListener('click',open);
 document.getElementById('betaClose47').addEventListener('click',()=>dialog.close());
 document.getElementById('betaCreate47').addEventListener('click',()=>{output.value=betaReport47(document.getElementById('betaCategory47').value,document.getElementById('betaComment47').value,document.getElementById('betaMetrics47').checked);output.hidden=false;output.focus();output.select();});
 document.getElementById('betaControls47').addEventListener('click',()=>{dialog.close();document.getElementById('howBtn').click();});
 dialog.addEventListener('close',()=>{output.value='';output.hidden=true;document.getElementById('betaComment47').value='';document.getElementById('betaMetrics47').checked=false;});
})();
