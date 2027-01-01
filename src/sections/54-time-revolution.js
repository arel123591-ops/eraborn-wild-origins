/* ERABORN 6.1: fictional temporal relay puzzles and safe time-travel diagnostics.
   Mission-local, opt-in regional content. No new assets, rewards or required objectives. */
const TF61_SITES={nazca:{name:'Geoglyph resonance',anchor:'Pattern memory',receiver:'Future scanner'},
 sphinx:{name:'Stele resonance',anchor:'Stone memory',receiver:'Future archive'},
 greatwall:{name:'Watchtower resonance',anchor:'Signal memory',receiver:'Future receiver'},
 canyon:{name:'Canyon resonance',anchor:'Expedition signal',receiver:'Future scanner'},
 stonehenge:{name:'Plain resonance',anchor:'Field memory',receiver:'Future receiver'},
 rapanui:{name:'Island resonance',anchor:'Expedition memory',receiver:'Future archive'},
 pole:{name:'Polar resonance',anchor:'Expedition signal',receiver:'Future station'}};
const TF61_HOLD=1.2,TF61_R=48;
// Check common collision independently of era decks. Match the active camera's actual collision rules.
function tfCommonFree61(g,x,y,r){
 const L=g.L,z=g.v3?Math.max(0,Number.isFinite(g.P.z)?g.P.z:0):0;
 if(![x,y,r].every(Number.isFinite)||r<=0||x<r||y<r||x>L.w-r||y>L.h-r)return false;
 for(const d of L.decks||[])if(!d.tfE&&deckBlock(d,x,y,r,z))return false;
 if(L.carve&&!(g.v3&&L.ring&&ringUp(L,{x,y,z}))&&!carveOK(L,x,y,r))return false;
 for(const k of L.rocks||[]){
  if(g.v3){if(!k.mt)rockMeta(L,k);const R=k.tree?k.tr+r*.5:k.cr+r,d=hyp(k.x-x,k.y-y);
   if(d<R&&(k.top>=1e8||pRockSurf(k,d,r)>z+12))return false;
  }else if(hyp(k.x-x,k.y-y)<k.cr+r)return false;
 }
 if(z<70&&typeof cageHit==='function'&&cageHit(x,y,r))return false;
 return true;
}
function tfCommonPath61(g,x,y,nx,ny,r){
 const d=Math.hypot(nx-x,ny-y),n=Math.max(1,Math.ceil(d/Math.max(8,r*.7)));
 for(let i=0;i<=n;i++)if(!tfCommonFree61(g,x+(nx-x)*i/n,y+(ny-y)*i/n,r))return false;
 return true;
}
function tf61Radius(g){return Math.max(TF_CFG.radius,Math.min(80,Number.isFinite(g.P.r)?g.P.r:TF_CFG.radius))}
function tf61Plan(g){
 const T=g.tf,def=TF61_SITES[T.site];if(!def||!T.s.regional||g.m.kind!=='Mission'||g.demo||g.m.nofire||g.m.omr)return null;
 const a=g.L.start||g.P;if(!a||![a.x,a.y].every(Number.isFinite))return null;
 const ground={...g,v3:false,P:{...g.P,z:0}};
 // Probe small footprints instead of demanding a huge empty circle (dense historical maps).
 // At most 64 candidate centers, each with two short pad approaches and a bounded wall footprint.
 const items=[...(g.pods||[]),...(g.cages||[]),...(g.en||[]).filter(e=>e.stat||e.obj),...(g.ext?[g.ext]:[])];
 // Respect fixed future-stage objective points too, not just entities spawned in stage zero.
 for(const stage of g.m.stages||[])for(const o of stage){if(!Array.isArray(o.at))continue;const list=Number.isFinite(o.at[0])?[o.at]:o.at;for(const pt of list)if(Array.isArray(pt)&&pt.slice(0,2).every(Number.isFinite))items.push({x:pt[0],y:pt[1],r:60})}
 const phase=(Number(g.m.seed)||0)%360*Math.PI/180;
 for(let i=0;i<64;i++){
  const angle=phase+(i%16)*TAU/16,d=150+Math.floor(i/16)*115,x=a.x+Math.cos(angle)*d,y=a.y+Math.sin(angle)*d;
  const ux=Math.cos(angle),uy=Math.sin(angle),A={x:x-ux*80,y:y-uy*80},B={x:x+ux*80,y:y+uy*80};
  if(!tfCommonFree61(ground,A.x,A.y,TF61_R+5)||!tfCommonFree61(ground,B.x,B.y,TF61_R+5))continue;
  let clear=true;for(const off of [-56,-28,0,28,56])if(!tfCommonFree61(ground,x-uy*off,y+ux*off,18)){clear=false;break}
  if(!clear||items.some(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)&&[A,B,{x,y}].some(p=>Math.hypot(p.x-e.x,p.y-e.y)<72+(e.r||20))))continue;
  if(!tfCommonPath61(ground,a.x,a.y,A.x,A.y,22)||!tfCommonPath61(ground,A.x,A.y,B.x,B.y,22))continue;
  const rot=angle+Math.PI/2,gate=mkDeck(x,y,112,20,0,rot,{solid:true,wall:true,tf:1,k:'relay61',tf61:true}),
   stone=mkDeck(x,y,92,24,0,rot,{solid:true,wall:true,tf:1,k:'stone61',tf61:true});
  if(deckBlock(stone,a.x,a.y,tf61Radius(g),0)||deckBlock(gate,a.x,a.y,tf61Radius(g),0))continue;
  return {def,A,B,gate,stone,phase:0,hold:0,near:false,complete:false};
 }return null;
}
function tf61Init(g){
 const T=g.tf;
 // Preview/echo are deliberately transient, bounded state. Replay resets puzzle mechanics.
 T.revolution={relay:null,preview:'',nextPreview:0,echo:null,denied:0};
 const q=tf61Plan(g);if(!q)return;
 T.revolution.relay=q;T.s.era[0].push(q.stone);T.s.era[1].push(q.gate);if(typeof open134==="function")open134(g,q);
}
function tf61Target(g){
 const T=g&&g.tf,q=T&&T.revolution&&T.revolution.relay;if(!q||q.complete||T.t>=0)return null;
 return {point:q.phase===1?q.B:q.A,era:q.phase===1?1:0,label:q.phase===0?q.def.anchor:q.phase===1?q.def.receiver:'Seal the resonance'};
}
function tf61BeforeShift(g){const q=g.tf.revolution?.relay;if(q){q.hold=0;q.near=false}}
function tf61AfterShift(g,from,sp){
 const r=g.tf.revolution;if(!r)return;
 r.echo={x:g.P.x,y:g.P.y,from,to:g.tf.era,t:g.t,moved:!!sp.moved};r.nextPreview=0;r.preview='';
}
function tf61Denied(g){const r=g.tf.revolution;if(r){r.denied++;r.preview='Destination blocked';r.nextPreview=g.t+1}}
function tf61Advance(g,q){
 const T=g.tf;q.phase++;q.hold=0;q.near=false;
 if(q.phase===1){
  // Ancient alignment actually removes the future barrier from geometry/collision, not only its mesh.
  T.s.era[1]=T.s.era[1].filter(d=>d!==q.gate);
  if(T.era===1)tfApplyDecks(g);
  tfMsg(g,'ANCIENT SIGNAL ALIGNED · FUTURE GATE OPEN',2.5);
 }else if(q.phase===2){tfMsg(g,'FUTURE SIGNAL RECEIVED · RETURN TO THE PAST',2.5)}
 else{
  q.complete=true;const key='tf61:'+g.m.id;
  let saved=true;if(!S.seen[key]){S.seen[key]=1;saved=persist();}
  tfMsg(g,saved?'TEMPORAL RELAY RESTORED · ARCHIVED':'RELAY RESTORED · SAVE PENDING',3);
  if(saved)toast('Temporal relay restored','Fictional expedition record added. No combat reward.');
 }
}
function tf61Tick(g,dt){
 const T=g&&g.tf,r=T&&T.revolution;if(!r||g.P.hp<=0||g.winT>0||g.failT>0||!Number.isFinite(dt)||dt<=0)return;
 const P=g.P,q=r.relay;
 if(r.echo&&g.t-r.echo.t>6)r.echo=null;
 if(T.t<0&&g.t>=r.nextPreview){r.nextPreview=g.t+.4;
  r.preview=tfFree(g,1-T.era,P.x,P.y,tf61Radius(g))?'Destination clear':'Landing adjustment may be needed';
 }
 if(q?.complete&&typeof echo96Tick==='function')echo96Tick(g,q,dt);
 if(!q||q.complete)return;
 const a=tf61Target(g);
 const idle=a&&a.era===T.era&&Math.hypot(a.point.x-P.x,a.point.y-P.y)<=TF61_R&&Math.abs(P.z||0)<15&&
  !(P.dash>0)&&!P.fireHeld59&&!P.climb&&Math.hypot(P.vx||0,P.vy||0)<34;
 if(!idle){q.hold=0;q.near=false;return}
 // Dynamic cage/carved object check before final activation; no interaction through a wall.
 q.near=true;q.hold+=Math.min(dt,.1);
 if(q.hold>=TF61_HOLD){if(tfCommonFree61(g,a.point.x,a.point.y,TF61_R))tf61Advance(g,q);else{q.hold=0;q.near=false}}
}
function tf61HudText(g){
 const T=g&&g.tf,r=T&&T.revolution;if(!r||g.winT>0||g.failT>0||g.P.hp<=0)return '';
 if(T.t>=0)return (T.forced?'Koko shifting':'Shifting')+' · '+tfEra531(g,T.to).yr;
 const q=r.relay;if(q&&!q.complete){const a=tf61Target(g);
  if(q.near)return 'Resonance '+(q.phase+1)+'/3 · '+Math.min(99,Math.floor(q.hold/TF61_HOLD*100))+'%';
  if(a.era!==T.era)return 'Resonance '+(q.phase+1)+'/3 · Shift to '+tfEra531(g,a.era).yr;
  return 'Resonance '+(q.phase+1)+'/3 · '+a.label;
 }
 if(q?.complete&&typeof echo96Text==='function')return echo96Text(g,q);
 return (q&&q.complete?'Relay restored · ':'')+(r.preview||'Time watch online');
}
function tf61JournalHTML(g){
 const T=g.tf,r=T.revolution,q=r&&r.relay;
 const a=q&&!q.complete?tf61Target(g):null;
 return '<div class="tacSt">TIME WATCH</div><p class="tacBrief">'+esc(tfEra531(g,T.era).yr)+' · '+Math.floor(T.energy)+' / '+TF_CFG.max+' energy</p>'+
 '<p class="tacBrief">Next: '+esc(tfEra531(g,1-T.era).yr)+' · '+esc(r?.preview||'Preview unavailable during transition')+'. Watch cost: '+tfCost(g)+' energy.</p>'+
 (q?'<div class="tacSt">'+esc(q.def.name)+'</div><p class="tacBrief">'+q.phase+'/3 · '+(q.complete?'Restored':a?'Go to '+esc(tfEra531(g,a.era).yr)+' · '+esc(a.label):'Transition in progress')+'</p>'+
 '<p class="tacBrief">Stand still on the violet marker for 1.2 s without firing. Align the past signal to open the future gate, receive the signal in the future, then return to seal the resonance. Optional fictional puzzle; no rewards or mission locks.</p>':'<p class="tacBrief">Use the watch to compare eras. This mission has no optional relay station.</p>')+
 (q?.complete&&typeof echo96Text==='function'?'<p class="tacBrief">'+esc(echo96Text(g,q))+'. Optional echo trail. Hold still on each violet marker for one second. Each alignment survives a shift. Finish within 45 seconds of the first alignment to archive the echo.</p>':'')+
 '<div class="tacSt">ERA RECORD</div>'+[0,1].map(e=>'<p class="tacBrief">'+esc(tfEra531(g,e).yr)+': '+T.visits[e]+' visits · '+Math.floor(T.eraTime[e])+'s</p>').join('')+
 '<p class="tacBrief">'+T.successful+' successful shifts'+(r?' · '+r.denied+' blocked landings':'')+'</p>';
}
function tf61MapPoint(g){
 const q=g.tf?.revolution?.relay;
 if(q?.complete&&typeof echo96Target==='function')return echo96Target(g,q);
 const a=tf61Target(g);return a&&a.era===g.tf.era?a.point:null}
function tf61MapWalls(g,q,ox,oy,scale){
 const T=g.tf;if(!T)return;for(const d of T.s.era[T.era]){
  q.save();q.translate(ox+d.x*scale,oy+d.y*scale);q.rotate(Math.atan2(d.s,d.c));q.fillStyle=T.era?'#70e5ff':'#ffcf6a';q.fillRect(-d.hw*scale,-d.hd*scale,Math.max(1,d.hw*2*scale),Math.max(1,d.hd*2*scale));q.restore()
 }
}
function tf61Draw2D(g){
 const p=tf61MapPoint(g),r=g.tf.revolution,echo=r&&r.echo;if(!p&&!echo)return;cx.save();
 if(p){cx.strokeStyle='#d7a2ff';cx.lineWidth=3;cx.beginPath();cx.arc(p.x,p.y,TF61_R,0,TAU);cx.stroke();cx.fillStyle='#d7a2ff';cx.font='bold 14px sans-serif';cx.textAlign='center';cx.fillText(r.relay?.complete?'ECHO':'RESONANCE',p.x,p.y-60);
 const u=r.relay?.complete?r.relay.hold96:r.relay?.hold/TF61_HOLD;
 if(u>0){cx.strokeStyle='#92ffe8';cx.lineWidth=5;cx.beginPath();cx.arc(p.x,p.y,TF61_R-5,-Math.PI/2,TAU*u-Math.PI/2);cx.stroke()}}
 if(echo&&!reduceMotion){cx.globalAlpha=.65*(1-(g.t-echo.t)/6);cx.strokeStyle='#b7eaff';cx.lineWidth=2;cx.beginPath();cx.arc(echo.x,echo.y,24,0,TAU);cx.stroke()}cx.restore()
}
// Cached shared cube/materials; normal v3 dynamic scene ownership controls removal on era/mission changes.
function tf61Render3D(g,get,t){
 const T=g.tf;if(!T.s.regional||!T.revolution)return;
 for(const d of T.s.era[T.era]){if(!d.tf61)continue;
  const o=get(d,()=>{const m=new THREE.Mesh(v3Geo('box'),d.k!=='relay61'&&typeof stone181==='function'?stone181():v3Mat(d.k==='relay61'?'#62e6ff':'#b5a18a',{basic:d.k==='relay61'}));m.scale.set(d.hw*2,66,d.hd*2);m.rotation.y=-Math.atan2(d.s,d.c);return m});o.position.set(d.x,33,d.y)
 }
 const p=tf61MapPoint(g);if(p){const o=get(p,()=>{const root=new THREE.Group(),mat=v3Mat('#d7a2ff',{basic:true}),m=typeof gem181==='function'?gem181('#d7a2ff',16):new THREE.Mesh(v3Geo('box'),mat);
  m.position.y=46;root.add(m);
  const pad=new THREE.Mesh(v3Geo('pad101'),mat);pad.scale.setScalar(TF61_R);pad.rotation.x=-Math.PI/2;pad.position.y=2;root.add(pad);if(typeof prop400==='function')prop400(root,'scarab',[13,13,5],[0,44,11]);return root});
  o.position.set(p.x,0,p.y);o.children[0].rotation.y=reduceMotion?0:t*.6;
  o.children[1].visible=!S.set.batt;if(typeof dial190==='function')dial190(o,T,t)}
 const echo=T.revolution.echo;if(echo&&!reduceMotion&&Math.hypot(echo.x-g.P.x,echo.y-g.P.y)<700){const o=get(echo,()=>{const m=new THREE.Mesh(v3Geo('box'),v3Mat('#b7eaff',{basic:true}));return m});const f=Math.max(0,1-(g.t-echo.t)/6);o.scale.set(12*f+.1,3,12*f+.1);o.position.set(echo.x,8,echo.y)}
}
function tf61ArchiveHTML(){
 const rows=M.filter(m=>TF61_SITES[m.tf]&&S.seen['tf61:'+m.id]).map(m=>'<div class="card intel"><span class="ttl">'+esc(m.site)+' · '+esc(TF61_SITES[m.tf].name)+'</span><p>Temporal relay restored in a fictional timeline.'+(S.seen['echo96:'+m.id]?' · Echo trail sealed · Past crossing open':'')+'</p></div>');
 return rows.length?'<div class="act"><h3><span>TIME</span>Temporal chronicle</h3><div class="grid2">'+rows.join('')+'</div></div>':'';
}

function tf61SurveyStaticFree(g,x,y,r){
 const L=g.L;
 for(const d of L.decks||[])if(!d.tf61&&deckBlock(d,x,y,r,0))return false;
 for(const k of L.rocks||[])if(hyp(k.x-x,k.y-y)<k.cr+r)return false;
 return !L.carve||carveOK(L,x,y,r);
}
