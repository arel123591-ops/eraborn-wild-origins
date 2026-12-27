/* 6.6: optional fictional field operations. Never register as a required mission
   objective, reward source, kill target, or temporal collider. One branch per run. */
const ST66_RADIUS=48,ST66_PLANS=40,ST66_POINTS=['First record','Second record','Transmit'];
const ST66_BRANCH={escort:'Courier reached refuge',evidence:'Records transmitted'};
function story66Eligible(g){
 if(!lw60Eligible(g)||!g.m||!g.L||!/^[a-zA-Z0-9_-]{1,47}$/.test(g.m.id||''))return false;
 const L=g.L,m=g.m;
 return !(L.urb&&!L.urb.st?.d7||L.carve||L.ring||L.sea||L.river||L.portals?.length||m.iceWall||m.koko||m.final||m.worldFinal||
  g.boss||(m.stages||[m.obj||[]]).some(s=>s.some(o=>['boss','hvt','escort','survive','wave'].includes(o.t))));
}
function story66Era(g){return g.tf?g.tf.era:0}
function story66InEra(g,s){return !g.tf||(g.tf.t<0&&g.tf.era===s.era)}
function story66Open(g,x,y,r=24){
 const L=g.L;return [x,y,r].every(Number.isFinite)&&x>=r&&y>=r&&x<=L.w-r&&y<=L.h-r&&carveOK(L,x,y,r)&&!solidHit(L,x,y,r);
}
function story66Anchors(g){
 const items=[...(g.cages||[]),...(g.pods||[]),...(g.en||[]).filter(e=>e.stat||e.obj),...(g.ext?[g.ext]:[]),...(g.caches||[]),...lw60Points(g)];
 for(const stage of g.m.stages||[g.m.obj||[]])for(const o of stage){
  if(!Array.isArray(o.at))continue;
  for(const p of Number.isFinite(o.at[0])?[o.at]:o.at)if(Array.isArray(p)&&p.slice(0,2).every(Number.isFinite))items.push({x:p[0],y:p[1],r:60});
 }
 const rel=g.tf?.revolution?.relay;if(rel)items.push(rel.A,rel.B,rel.gate,rel.stone);
 return items.filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.y));
}
function story66Path(g,a,b,r,anchors=[],gap=0){
 const d=Math.hypot(b.x-a.x,b.y-a.y);if(!Number.isFinite(d)||d>1000)return false;
 const n=Math.max(1,Math.ceil(d/22));
 for(let i=0;i<=n;i++){
  const x=a.x+(b.x-a.x)*i/n,y=a.y+(b.y-a.y)*i/n;
  if(!story66Open(g,x,y,r)||anchors.some(e=>Math.hypot(e.x-x,e.y-y)<gap+(e.r||e.br||20)))return false;
 }return true;
}
// Spread bounded candidate work across simulation updates; no work in render loop.
function story66Plan(g,s,limit=3){
 const items=story66Anchors(g),phase=lw60Hash(g.m.id+'|'+s.era)%360*Math.PI/180;
 for(let count=0;count<limit&&s.probe<ST66_PLANS;count++){
  const i=s.probe++,a=i<20?s.anchor:g.L.start;
  if(!a||!story66Open(g,a.x,a.y,24))continue;
  const ang=phase+i*2.399963229728653,ux=Math.cos(ang),uy=Math.sin(ang),d=130+(i%4)*50;
  const leg= i%4<2?125:170,turn=ang+(i%2?.85:-.85);
  const A={x:a.x+ux*d,y:a.y+uy*d},B={x:A.x+ux*leg,y:A.y+uy*leg};
  const C={x:B.x+Math.cos(turn)*(leg+10),y:B.y+Math.sin(turn)*(leg+10)};
  if(![A,B,C].every(p=>story66Open(g,p.x,p.y,ST66_RADIUS+4)&&!items.some(e=>Math.hypot(e.x-p.x,e.y-p.y)<100+(e.r||e.br||20))))continue;
  if(!story66Path(g,a,A,24)||!story66Path(g,A,B,24,items,57)||!story66Path(g,B,C,24,items,57))continue;
  return [A,B,C];
 }return null;
}
function story66Context(g){
 // Earlier mission outcomes change the dispatch dialogue, not the main story gate.
 for(let i=Math.min(g.idx||0,M.length)-1;i>=0;i--){const m=M[i];if((m.cont||'main')!==(g.m.cont||'main'))continue;
  const a=S.seen['story66:'+m.id+':escort'],b=S.seen['story66:'+m.id+':evidence'];if(a&&b)return 'Your previous courier and record routes are both in the archive.';if(a)return 'Our earlier courier reached safety. The network is listening.';if(b)return 'Your earlier records helped us locate this signal.';
 }return 'An independent field team is requesting help.';
}
function story66Signal(g,s,txt){
 s.message=txt;
 if(g===G&&g.radioQ&&g.radioQ.length<8)queueRadio([['LENA',txt]]);
}
function story66Available(g){return !!(g?.story66?.points&&g.story66.state!=='skipped')}
function story66Hostile(e){return !!(e&&!e.dead&&!e.stat&&!e.obj&&!e.boss&&!e.ally&&!e.friendly&&['trooper','drone','eel'].includes(e.type))}
function story66Choose(g,choice){
 const s=g?.story66;if(g!==G||mode!=='pause'||$('#tac').hidden||!s?.points||g.resultPosted||g.winT>0||g.failT>0)return false;
 if(choice==='abort'&&['offered','active'].includes(s.state)){
  s.state='aborted';s.hold=0;return true;
 }
 if(s.state!=='offered'||!Object.hasOwn(ST66_BRANCH,choice)||!story66InEra(g,s))return false;
 s.branch=choice;s.state='active';s.phase=0;s.hold=0;s.nextThreat=0;
 if(choice==='escort')s.courier={...s.points[0],r:13,ang:0,moving:false,started:false};
 story66Signal(g,s,choice==='escort'?'Meet the courier, then stay close until refuge.':'Collect both field records, then transmit them.');
 return true;
}
function story66OnFoot(P){return Math.abs(P.z||0)<15&&!P.climb&&!P.dash&&!P.fireHeld59}
function story66Idle(P){return story66OnFoot(P)&&Math.hypot(P.vx||0,P.vy||0)<34}
function story66Finish(g,s){
 if(s.state!=='active'||g.P.hp<=0)return false;
 s.state='complete';s.doneAt=g.t;s.hold=0;s.benefit=0;
 if(s.branch==='escort'){
  if(Number.isFinite(g.P.max)&&Number.isFinite(g.P.hp)){s.benefit=Math.max(0,Math.min(10,g.P.max-g.P.hp));g.P.hp+=s.benefit}
 }else{
  for(const e of g.en){if(s.benefit>=2)break;if(story66Hostile(e)&&Math.hypot(e.x-g.P.x,e.y-g.P.y)<=280){e.stun=Math.max(e.stun||0,.75);s.benefit++}}
 }
 story66Signal(g,s,ST66_BRANCH[s.branch]+'. Complete the main mission to archive the result.');
 return true;
}
function story66Tick(g,dt){
 if(!g||g.resultPosted||g.P.hp<=0||g.winT>0||g.failT>0||!Number.isFinite(dt)||dt<=0)return;
 let s=g.story66;
 if(!s){
  if(!story66Eligible(g)){g.story66={state:'skipped'};return}
  s=g.story66={state:'waiting',due:7+lw60Hash(g.m.id)%5,probe:0,hold:0};
 }
 if(s.state==='waiting'){
  if(g.t<s.due||g.tf&&g.tf.t>=0||!story66OnFoot(g.P))return;
  s.state='planning';s.era=story66Era(g);s.anchor={x:g.P.x,y:g.P.y};s.nextPlan=0;
 }
 if(s.state==='planning'){
  if(!story66InEra(g,s))return;
  if(g.t<s.nextPlan)return;s.nextPlan=g.t+.12;
  const points=story66Plan(g,s);
  if(points){
   const w=lw60Atmosphere(g);s.points=points;s.weather=w?.name||'Clear';s.transmit=w?.fog>=1.16?1.7:1.2;
   s.title=g.tf?'An echo across time':s.transmit>1.2?'Signal in the haze':'An unexpected transmission';s.context=story66Context(g);s.state='offered';
   story66Signal(g,s,s.context+' Open the map → Operations.');
  }else if(s.probe>=ST66_PLANS)s.state='skipped';
  return;
 }
 if(s.state!=='active')return;
 const P=g.P;
 if(!story66InEra(g,s)){s.hold=0;if(s.courier)s.courier.moving=false;return}
 const d=(p)=>Math.hypot(p.x-P.x,p.y-P.y),target=s.points[s.phase];
 if(s.branch==='evidence'){
  const duration=s.phase===2?s.transmit:.9;
  if(!story66Idle(P)||d(target)>ST66_RADIUS||!story66Open(g,target.x,target.y,24)||!story66Path(g,P,target,12)){s.hold=0;return}
  s.hold+=Math.min(dt,.1);
  if(s.hold+1e-8>=duration){
   s.hold=0;if(s.phase===2)story66Finish(g,s);else{s.phase++;story66Signal(g,s,'Record secured. '+ST66_POINTS[s.phase]+'.')}
  }return;
 }
 const c=s.courier;c.moving=false;
 if(!c.started){
  if(story66OnFoot(P)&&d(c)<=ST66_RADIUS&&story66Path(g,P,c,12)){c.started=true;s.phase=1}
  return;
 }
 if(g.t>=s.nextThreat){s.nextThreat=g.t+.25;c.threat=g.en.some(e=>story66Hostile(e)&&Math.hypot(e.x-c.x,e.y-c.y)<115)}
 if(!story66OnFoot(P)||d(c)>155||c.threat)return;
 const dest=s.points[s.phase],dx=dest.x-c.x,dy=dest.y-c.y,len=Math.hypot(dx,dy),step=Math.min(len,102*Math.min(dt,.1));
 const nx=len?c.x+dx*step/len:c.x,ny=len?c.y+dy*step/len:c.y;
 if(!story66Open(g,nx,ny,24)){c.blocked=true;return}
 c.blocked=false;c.ang=len?Math.atan2(dy,dx):c.ang;c.x=nx;c.y=ny;c.moving=step>0;c.phase67=motion67Wrap((c.phase67||0)+step/70);
 if(len<=step+.001){if(s.phase===2)story66Finish(g,s);else s.phase++}
}
function story66Markers(g){
 const s=g?.story66;if(!s?.points||!story66InEra(g,s)||!['offered','active'].includes(s.state))return [];
 if(s.state==='offered')return [{p:s.points[0],k:'op66'}];
 if(s.branch==='evidence')return [{p:s.points[s.phase],k:'op66'}];
 return [{p:s.courier,k:'courier66'},...(s.courier.started?[{p:s.points[s.phase],k:'op66'}]:[])];
}
function story66Hud(g){
 const s=g?.story66;if(!s?.points||g.P.hp<=0||g.winT>0||g.failT>0)return '';
 if(s.state==='offered')return 'OPTIONAL · Map → Operations';
 if(s.state==='complete')return g.t-s.doneAt<5?'FIELD OPERATION COMPLETE':'';
 if(s.state!=='active')return '';
 if(!story66InEra(g,s))return 'OPERATION · Return to origin era';
 if(s.branch==='evidence')return 'OPERATION · '+ST66_POINTS[s.phase]+(s.hold?' · '+Math.min(99,Math.floor(s.hold/(s.phase===2?s.transmit:.9)*100))+'%':'');
 const c=s.courier;return 'OPERATION · '+(!c.started?'Meet courier':c.threat?'Courier waiting: danger nearby':c.blocked?'Courier waiting: route blocked':'Escort to refuge · '+s.phase+'/2');
}
function story66HTML(g){
 const s=g.story66,origin=g.tf?' · '+esc(tfEra531(g,s.era).yr):'';
 const btn=(choice,label)=>'<button class="btn" data-story66-choice="'+choice+'">'+label+'</button>';
 const html='<div class="tacSt">FIELD OPERATION · OPTIONAL</div><h3>'+esc(s.title)+'</h3><p class="tacBrief">Fictional dispatch · '+esc(s.weather)+origin+'. Your main objectives are unchanged.</p><p class="tacBrief">'+esc(s.context)+'</p>';
 if(s.state==='offered')return html+'<p class="tacBrief">Choose one route for this run.</p>'+(story66InEra(g,s)?'<div class="story66Choices">'+btn('escort','Escort courier · up to 10 HP')+btn('evidence','Recover records · brief local disruption')+'</div>':'<p>Return to the origin era to choose.</p>')+btn('abort','Decline dispatch');
 if(s.state==='active')return html+'<p>'+esc(story66Hud(g))+'</p><p class="tacBrief">'+(s.branch==='escort'?'Reach the blue courier on foot. Stay within range and clear nearby threats. Follow the gold route marker.':'Find the gold marker, stand still without firing, and repeat for each record. The final transmission takes '+s.transmit.toFixed(1)+' s.')+'</p>'+btn('abort','Abandon operation');
 return html+'<p>'+esc(s.state==='complete'?ST66_BRANCH[s.branch]+'. Archive on main mission victory.': 'Dispatch closed. You may replay the mission to choose again.')+'</p>';
}
function story66Commit(g,win){
 const s=g.story66;if(!win||!s||s.state!=='complete'||!Object.hasOwn(ST66_BRANCH,s.branch)||!story66Eligible(g))return false;
 const key='story66:'+g.m.id+':'+s.branch;if(S.seen[key])return false;S.seen[key]=1;return true;
}
function story66Debrief(g,win){
 const s=g.story66;if(!s?.points||!s.branch)return '';
 const out=s.state==='complete'?ST66_BRANCH[s.branch]+(win?(g.story66Saved?' · archived with mission result':' · save pending'):' · not archived (mission failed)'):'Operation unfinished · no archive';
 return '<div class="unlock">Field operation: '+esc(out)+'</div>';
}
function story66ArchiveHTML(){
 const rows=[];
 for(const m of M)for(const branch of Object.keys(ST66_BRANCH))if(S.seen['story66:'+m.id+':'+branch])rows.push('<li><b>'+esc(m.name)+'</b> · '+esc(ST66_BRANCH[branch])+'</li>');
 return '<div class="act"><h3>Field operations · '+rows.length+' outcomes</h3><p class="tacBrief">Fictional dispatches recorded on mission victory. Replay to discover the other route.</p>'+(rows.length?'<ul>'+rows.join('')+'</ul>':'<p>No operations archived yet.</p>')+'</div>';
}
function story66Draw2D(g,q,vis){
 for(const {p,k} of story66Markers(g)){if(!vis(p.x,p.y,65))continue;
  q.save();q.translate(p.x,p.y);q.strokeStyle=k==='courier66'?'#65c8ff':'#ffcc74';q.lineWidth=3;q.beginPath();q.arc(0,0,k==='courier66'?24:ST66_RADIUS,0,TAU);q.stroke();
  if(k==='courier66'){q.rotate(p.ang||0);q.fillStyle='#314e61';q.fillRect(-12,-10,25,20);q.fillStyle='#f1cd9e';q.beginPath();q.arc(13,0,8,0,TAU);q.fill();q.fillStyle='#78cfff';q.fillRect(-15,-8,9,16)}else{q.fillStyle='#ffcc74';q.rotate(Math.PI/4);q.fillRect(-7,-7,14,14)}
  q.restore();
 }
}
// Shared geometry/materials; no per-frame geometry creation or external assets.
function story66Mesh(k){
 const T=THREE,o=new T.Group();
 const part=(geo,col,sx,sy,sz,x,y,z)=>{const m=new T.Mesh(v3Geo(geo),v3Mat(col));m.scale.set(sx,sy,sz);m.position.set(x,y,z);o.add(m);return m};
 if(k==='courier66'){
  part('box','#386783',14,23,18,0,38,0);part('sphs','#cda27c',7,8,7,0,57,0);part('box','#b6a275',9,16,15,-10,39,0);
  o.userData.legs=[part('box','#334451',7,20,6,0,15,-5),part('box','#334451',7,20,6,0,15,5)];
  o.userData.arms=[part('box','#567b92',6,19,5,0,39,-12),part('box','#567b92',6,19,5,0,39,12)];
 }else{part('box','#ffcc74',12,12,12,0,36,0).rotation.z=Math.PI/4;part('cyl','#d9b76d',2,27,2,0,14,0)}
 return o;
}
function story66Frame3D(g,get,t){
 for(const {p,k} of story66Markers(g)){
  const o=get(p,()=>story66Mesh(k));o.position.set(p.x,0,p.y);
  if(k==='courier66'){o.rotation.y=-p.ang;const swing=p.moving?Math.sin((p.phase67||0)*TAU)*.55:0;const u=o.userData;u.legs.forEach((l,i)=>{l.rotation.z=(i?1:-1)*swing;l.position.x=(i?1:-1)*swing*7});u.arms.forEach((l,i)=>{l.rotation.z=(i?-1:1)*swing})}
 }
}
function story66Stats(g){const s=g?.story66;return s?{state:s.state,branch:s.branch||null,phase:s.phase||0,probes:s.probe||0}:null}
if(window.__QA)window.__STORY66={tick:story66Tick,eligible:story66Eligible,open:story66Open,path:story66Path,markers:story66Markers,choose:story66Choose,openTac:()=>openTac('ops'),closeTac,commit:story66Commit,archive:story66ArchiveHTML,stats:story66Stats,radar:radarMap,frame3D:story66Frame3D,context:story66Context};
