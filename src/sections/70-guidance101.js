// Direction to the active pad. World x points right on the map; yaw zero
// looks toward positive x in 3D. Distance uses the mission waypoint scale.
const compass101=['↑','↗','→','↘','↓','↙','←','↖'];
function bearing101(g,p){
 const dx=p.x-g.P.x,dy=p.y-g.P.y,d=Math.hypot(dx,dy);
 if(d<=TF61_R){
  if(g.P.fireHeld59)return 'Release fire';
  if(Math.abs(g.P.z||0)>=15||g.P.climb)return 'Reach ground';
  return 'Stand still'
 }
 const a=Math.atan2(dy,dx)-(g.v3?(g.yaw||0):-Math.PI/2);
 return compass101[Math.round(a*4/Math.PI)&7]+' '+Math.round(d/33)+'m'
}
function timeGuide101(g,text){
 const q=g.tf?.revolution?.relay;
 let fill=0,urgent=false;
 if(text&&q&&g.tf.t<0&&!q.sealed96){
  const p=tf61MapPoint(g),echo=q.complete;
  urgent=!!(echo&&q.step96&&q.until96-g.t<=10);
  if(p){
   fill=Math.round(100*unit77(echo?q.hold96:q.hold/TF61_HOLD));
   if(!fill)text=bearing101(g,p)+' · '+text
  }else if(g.tf.cd>0&&!(g.tf.lock>0))text+=' · '+Math.ceil(g.tf.cd)+'s cooldown';
  else if(g.tf.energy<tfCost(g))text+=' · Charging'
 }
 const key=fill+(urgent?101:0);
 if(hudCache.guide101!==key){
  hudCache.guide101=key;const el=$('#time61');
  el.style.setProperty('--hold101',fill+'%');el.classList.toggle('urgent101',urgent)
 }
 return text
}
// Keep ammo status and impact information separate, including the last shot
// in a magazine. Quantize the reload ring to avoid subpixel DOM churn.
function combatGuide101(g){
 const s=handling68View(g),active=!!s&&!(g.tf?.t>=0)&&g.v3&&!g.snipe&&!g.mini&&!g.demo;
 const fill=active&&s.loading?Math.round(unit77(s.progress)*50)*2:-1;
 const hit=active&&s.hitUntil>g.t?s.hit:'';
 if(hudCache.fill101!==fill){
  hudCache.fill101=fill;const ring=$('#ring101');
  ring.hidden=fill<0;if(fill>=0)ring.style.setProperty('--reload101',fill+'%')
 }
 if(hudCache.impact101!==hit){
  hudCache.impact101=hit;const el=$('#impact101');
  el.hidden=hit!=='blocked'&&hit!=='defeated';
  el.dataset.result=hit;el.textContent=hit==='blocked'?'◆':hit==='defeated'?'✓':''
 }
}
if(window.__QA)window.__GUIDE101={bearing101,timeGuide101,combatGuide101,tf61Render3D,TF61_R,TF61_HOLD};
