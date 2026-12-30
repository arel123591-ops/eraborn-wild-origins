// Optional investigation in four abandoned towns. Reuse furniture footprints,
// never add a deck or advance the main mission.
const files190={
 eu9:['Pripyat','Bus manifest','Apartment keys','Last shift','A dispatcher marked three empty buses. The keys point to a flat where Koko hid a second clock.'],
 as9:['Hashima','Lift ledger','Salt-stained chart','Shift whistle','The lift stopped at a floor missing from the chart. A second whistle answered from below the island.'],
 af9:['Kolmanskop','Survey sketch','Water voucher','Sealed telegram','The old surveyor paid for water twice on the same day. Each receipt bears a different year.'],
 sa9:['Humberstone','Rail ticket','Workshop stamp','Carbon copy','A ticket reappears in two departure books. The conductor circled the minute when the tracks disappeared.']
};
function key190(id,i){return 'case190:'+id+':'+i}
function count190(id){let n=0;for(let i=0;i<3;i++)if(S.seen[key190(id,i)])n++;return n}
function line190(g,d,x,y){
 const n=Math.max(1,Math.ceil(Math.hypot(d.x-x,d.y-y)/6));
 for(let j=1;j<=n;j++){
  const t=j/n,ob=shotBlock(g,x+(d.x-x)*t,y+(d.y-y)*t,1,18);
  if(ob&&ob!==d)return false
 }
 return true
}
function rooms190(g){
 const U=g.L.urb,id=g.m.id;
 if(!U||!files190[id]||g.demo||g.m.nofire||g.m.tf||g.rooms190||g.physics65)return;
 const state={props:[],fragments:[],acc:0,revision:0,serial:0,peak:0,impacts:0,broken:0,files:[],hold:0,line:'',near:null};
 const candidates=[];
 for(const b of U.bld){
  let chosen=null;
  for(const f of b.furn){
   if(f.k!=='counter'&&f.k!=='table')continue;
   const d=g.L.decks.find(o=>o.furn===f.k&&o.x===f.x&&o.y===f.y);
   if(!d||state.props.length>=96)continue;
   const hp=f.k==='table'?5:9;
   Object.assign(d,{physics65:true,room190:true,hp65:hp,max65:hp,kind65:0,id65:state.props.length,dead65:false});
   f.moving190=true;state.props.push(d);
   if(chosen)continue;
   // Reserve only a desk with a clear standing position on at least one side.
   for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]){
    const x=d.x+dx*(d.hw+29),y=d.y+dy*(d.hd+29);
    if(urbIn(g.L,x,y)!==b||g.L.decks.some(o=>deckBlock(o,x,y,24,0))||!line190(g,d,x,y))continue;
    chosen={d,x,y,b};break
   }
  }
  if(chosen)candidates.push(chosen)
 }
 if(!state.props.length)return;
 candidates.sort((a,b)=>Math.hypot(a.x-g.P.x,a.y-g.P.y)-Math.hypot(b.x-g.P.x,b.y-g.P.y));
 for(let i=0;i<3&&i<candidates.length;i++){
  const f=candidates[Math.floor(i*candidates.length/3)];
  f.key=key190(id,i);f.index=i;f.got=!!S.seen[f.key];f.d.case190=i;state.files.push(f)
 }
 g.rooms190=state
}
function caseTick190(g,dt){
 const s=g.rooms190;if(!s)return;
 const p=g.P;s.line='';let best=null,dist=Infinity,near=null,reach=87;
 if(p.hp>0&&g.winT<=0&&g.failT<=0&&!g.snipe&&!g.mini&&!p.climb&&!(p.dash>0)&&!g.demo){
  for(const a of s.files){
   if(a.got)continue;
   const d=a.d,r=Math.hypot(d.x-p.x,d.y-p.y);
   if(r<dist){dist=r;best=a}
   if(r<reach&&Math.abs(p.z||0)<55&&urbIn(g.L,p.x,p.y)===a.b&&line190(g,d,p.x,p.y)){near=a;reach=r}
  }
 }

 if(near!==s.near){s.hold=0;s.near=near}
 if(!near){
  s.hold=0;
  if(best&&dist<440&&!g.district121?.line)s.line='Lost files '+count190(g.m.id)+'/3 · '+bearing101(g,best.d);
  return
 }
 const reason=p.reloadT>0?'Reloading':p.fireHeld59?'Release fire':Math.hypot(p.vx||0,p.vy||0)>=25?'Stand still':'';
 const still=!reason;
 const need=near.d.dead65?1.35:.85;
 s.hold=still?s.hold+Math.min(.1,Math.max(0,char541Finite(dt))):0;
 s.line=(near.d.dead65?'Watch · Reconstruct':'Case · Examine')+' · '+(still?Math.min(100,Math.floor(s.hold*100/need))+'%':reason);
 if(s.hold<need)return;
 s.hold=0;s.line='';s.near=null;
 if(!S.seen[near.key]){
  S.seen[near.key]=1;
  if(!persist()||!S.seen[near.key]){delete S.seen[near.key];g.banner='SAVE UNAVAILABLE · RETRY';g.bannerT=2;return}
 }
 near.got=true;s.revision++;
 const n=count190(g.m.id);
 g.banner=n===3?'DOSSIER COMPLETE · HISTORY FILES':files190[g.m.id][near.index+1].toUpperCase()+' · '+n+'/3';g.bannerT=2.4
}
function completed190(){return Object.keys(files190).every(id=>count190(id)===3)}
function archive190(){
 let cards='';
 for(const [id,a] of Object.entries(files190)){
  const n=count190(id);if(!n)continue;
  const list=a.slice(1,4).map((name,i)=>S.seen[key190(id,i)]?name:'?').join(' · ');
  const notes=excerpts191[id].map((text,i)=>S.seen[key190(id,i)]?'<details><summary>'+a[i+1]+'</summary><p>'+text+'</p></details>':'').join('');
  cards+='<div class="card intel"><span class="ttl">'+a[0]+' · '+n+'/3</span><p>'+list+'</p>'+notes+(n===3?'<p>'+a[4]+'</p>':'')+'</div>'
 }
 if(completed190())cards+='<div class="card intel"><span class="ttl">The second clock · 12/12</span><p>The missing minute connects the four sites. Follow the gold dial at a regional relay to trace the signal.</p></div>';
 return cards?'<div class="act"><h3>Lost files · Fictional field notes</h3><div class="grid2">'+cards+'</div></div>':''
}
function furniture190(s,d,n,mesh,place,detail){
 const vertical=d.hd>d.hw,W=2*Math.max(d.hw,d.hd),D=2*Math.min(d.hw,d.hd),H=d.top;
 const box=(x,y,z,w,h,depth,col,shade=1)=>place(mesh,n++,d.x+(vertical?-z:x),y,d.y+(vertical?x:z),w,h,depth,0,vertical?-Math.PI/2:0,0,col,shade);
 const shade=.53+.47*d.hp65/d.max65,wood=['#9a6948','#77573d','#8c6444'][d.id65%3],dark='#4b3023';
 if(!d.dead65){
  const split93=detail&&d.hp65<=d.max65*.5;
  if(split93){
   // The broken edge faces the last impact. The remaining half still supports the case.
   const side=d.edge93||1;
   box(-side*W*.14,H-2,0,W*.72,4,D,wood,shade);
   for(let i=-1;i<=1;i++){
    const length=W*(i===0?.105:i===side?.23:.19);
    box(side*(.22*W+length*.5),H-2.4,i*D/3,length,3.2,D*.31,'#bf9469',shade)
   }
  }else box(0,H-2,0,W,4,D,wood,shade);
  if(d.furn==='table'){
   for(const x of [-1,1])for(const z of [-1,1])box(x*(W/2-4),(H-4)/2,z*(D/2-4),5,H-4,5,dark,shade);
   if(detail)for(const z of [-1,1])box(0,H-7,z*(D/2-4),W-9,7,3,wood,shade)
  }else{
   box(0,(H-4)/2,0,W-4,H-4,D-4,dark,shade);
   if(detail)for(const x of [-.32,0,.32])for(const z of [-1,1]){
    box(W*x,H*.54,z*(D/2-1.5),W*.30,H*.68,2,wood,shade);
    box(W*x,H*.73,z*(D/2-.4),8,1.5,1,'#ba9254',shade)
   }
  }
  if(detail&&d.hp65<d.max65)for(let i=0;i<3;i++)box(-14+i*7,H+.12,-6+i*3,9,.25,1.6,'#231611');
  if(detail&&d.case190===undefined){
   box(-12,H+.45,-2,18,.9,11,'#ccb895');box(-9,H+1,-2,14,.3,9,'#ede2bc');
   box(12,H+2,0,12,4,15,'#314b50');box(12,H+4.5,0,10,1,14,'#b99e76')
  }
 }else if(detail){
  for(let i=0;i<4;i++){
   const side=i%2?1:-1;
   box((i-1.5)*W*.18,1.2,side*D*.24,W*.21,2.4,4,dark);
   box((i-1.5)*W*.19,2.85,-side*D*.37,3+i,1.5,D*.22,'#af8356')
  }
 }
 if(d.case190!==undefined&&!s.files[d.case190].got){
  const h=d.dead65?2.4:H;
  box(0,h+6,0,27,12,10,'#11151e');
  d.papers147=n;
  box(0,h+12,-1,22,4,4,'#efdfbe');
  box(0,h+14,-1,17,3,2,'#fff2d8');
  for(const z of [-1,1])box(0,h+9,z*5,27,5,1,'#262632');
  for(const x of [-8,8])for(const z of [-1,1])box(x,h+7,z*5.6,2.4,4,1,'#e9ae54');
  for(const x of [-5,5])box(x,h+14,2,1.5,5,2,'#242631');
  box(0,h+17,2,11,2,2,'#191b22');
  const trim=d.dead65?'#76d9ff':'#ce9a4b';
  for(const z of [-1,1]){
   box(0,h+6.7,z*5.52,25,.27,.16,trim);
   box(0,h+8.2,z*5.61,4.8,1.9,.3,trim);
   if(detail)box(0,h+8.2,z*5.8,2.4,.45,.14,'#342c27')
  }
  if(detail)box(-6,h+15.05,-2,4,1.35,.36,'#94372a')
 }
 return n
}
function drawFiles190(g,q,vis){
 const s=g.rooms190;
 for(const d of s.props){
  if(!vis(d.x,d.y,d.br+28))continue;
  if(!d.dead65){q.fillStyle=d.hp65===d.max65?'#8c6444':'#583f2b';q.fillRect(d.x-d.hw,d.y-d.hd,2*d.hw,2*d.hd)}
  if(d.case190===undefined||s.files[d.case190].got)continue;
  q.fillStyle='#11151e';q.fillRect(d.x-13,d.y-8,26,16);
  q.strokeStyle=d.dead65?'#76d9ff':'#ffcd65';q.lineWidth=2;q.strokeRect(d.x-13,d.y-8,26,16);
  q.fillStyle='#f4e4bd';q.fillRect(d.x-8,d.y-10,16,6)
 }
}
if(window.__QA)window.__ROOM190={progress191,sheets191,radarItems,radarMap,completed190,caseTick190,archive190,phys65Hit,phys65Blast,phys65Tick,phys65Frame3D,shotBlock,updBullets,tf61Render3D};

// The watch rewinds the document case visually, never the solid cover.
// A single shared ring follows the current target instead of rebuilding props.
function trace190(g,sc,v){
 const s=g.rooms190,f=s.near;
 if(!f||f.got||S.set.batt||FXLOW||gfxLevel()===0){
  if(v.trace190)v.trace190.visible=false;
  return
 }
 if(!v.trace190){
  const mat=new THREE.MeshBasicMaterial({color:0xffdb88,transparent:true,opacity:.83,depthWrite:false,side:THREE.DoubleSide});
  v.trace190=new THREE.Mesh(v3Geo('pad101'),mat);v.trace190.rotation.x=-Math.PI/2;
  sc.add(v.trace190)
 }
 const o=v.trace190,d=f.d,u=unit77(s.hold/(d.dead65?1.35:.85));
 o.visible=true;o.position.set(d.x,(d.dead65?3:d.top)+1+(reduceMotion?0:u*23),d.y);
 o.material.color.set(d.dead65?0x69eaff:0xffdb88);o.scale.setScalar(21-6*u)
}
// The bronze and cyan dials follow the active regional relay. Three notches
// reflect the existing puzzle phase, including the timed echo after completion.
function dial190(o,T,t){
 const q=T.revolution.relay;if(!q)return;
 const enabled=!S.set.batt&&!FXLOW&&gfxLevel()>=2;
 let dial=o.userData.dial190;
 if(!enabled){if(dial)dial.visible=false;return}
 if(!dial){
  dial=new THREE.Group();o.add(dial);o.userData.dial190=dial;
  const gold=completed190();
  const band=new THREE.Mesh(v3Geo('pad101'),v3Mat(gold?'#ffdf67':'#b98a5d',gold?{basic:true}:{metal:.62}));
  band.scale.setScalar(23);dial.add(band);
  const second=new THREE.Mesh(v3Geo('pad101'),v3Mat('#7ee7ff',{basic:true}));
  second.scale.setScalar(18);second.rotation.y=.7;dial.add(second);
  for(let j=0;j<3;j++){
   const a=(j-1)*.63;
   v3P(dial,'box','#fff0af',4,6,3,Math.sin(a)*24,Math.cos(a)*24,0,{basic:true,rot:[0,0,-a]})
  }
 }
 const phase=q.complete?(q.step96||0):(q.phase||0);
 const hold=unit77(q.complete?q.hold96:q.hold/TF61_HOLD);
 dial.visible=true;dial.position.y=44;dial.rotation.y=(T.era?1:-1)*(reduceMotion?.55:t*.56);
 dial.children[0].rotation.x=T.era?.86:.22;
 dial.children[1].rotation.x=.35+hold*.89;
 dial.children[1].scale.setScalar(16+5*hold);
 for(let i=0;i<3;i++)dial.children[i+2].scale.y=i<phase?8:i===phase?3+5*hold:2
}

// Excerpts are revealed independently, in any order, using existing save keys.
const excerpts191={
 eu9:['All three buses returned empty. The driver recorded four shadows.','The brass key turns only when the kitchen clock stops.','At midnight the dispatcher signed out twice, one minute apart.'],
 as9:['The lift descended past the last numbered landing.','Salt outlines a stairway beneath the engine room.','Two whistles start the shift. A third means the island has moved.'],
 af9:['The compass needle points to the old water tank.','Same serial number, same signature, forty years apart.','Hold the train. The surveyor is already on board.'],
 sa9:['Seat 12 was sold to the same passenger in both years.','The stamp shows a clock with its minute hand missing.','For sixty seconds the rails led into open water.']
};
// Lift the two paper packets from the desk or the remains of a broken counter.
// Only their existing transform slots change. Restore both on interruption.
function papers147(s,v,progress){
 const active=progress>0?s.near?.d:null;
 if(!active&&!v.open147)return;
 // Once the papers finish rising only the individual sheet particles still move.
 const travel150=active?Math.min(1,progress*2.5):0;
 if(v.open147===active&&v.travel150===travel150&&v.rev150===v.revision&&v.tier150===v.market)return;
 v.travel150=travel150;v.rev150=v.revision;v.tier150=v.market;
 const attrs=v.blocks.instanceMatrix;
 function pose(d,p){
  if(!d||d.papers147===undefined||s.files[d.case190].got)return;
  const h=d.dead65?2.4:d.top,vertical=d.hd>d.hw;
  const a=unit77(p*2.5),rise=a*a*(3-2*a);
  for(let i=0;i<2;i++){
   const off=(d.papers147+i)*16+12;
   const side=(i?1:-1)*rise*3;
   attrs.array[off]=d.x+(vertical?1:side);
   attrs.array[off+1]=h+(i?14:12)+rise*(i?7:4);
   attrs.array[off+2]=d.y+(vertical?side:-1)
  }
 }
 if(v.open147!==active)pose(v.open147,0);
 if(active)pose(active,progress);
 v.open147=active;
 attrs.needsUpdate=true
}
function progress191(s){
 return s?.near?unit77(s.hold/(s.near.d.dead65?1.35:.85)):0
}
function sheets191(s,mesh,n,place,u){
 const d=s.near.d,base=d.dead65?2.4:d.top;
 const angle=d.hd>d.hw?-Math.PI/2:0;
 for(let i=0;i<3;i++){
  const t=unit77((u-i*.09)/.82);
  if(!t||t>=1)continue;
  const arc=Math.sin(Math.PI*t),side=(i-1)*10*arc;
  const scale=Math.min(1,t*6,(1-t)*6);
  place(mesh,n++,d.x+side*Math.cos(angle),base+15+25*t+6*arc,d.y-side*Math.sin(angle),
   12*scale,.48*scale,16*scale,.25+.65*arc,angle+(i-1)*arc*.55,.18*Math.sin(6*t+i),
   d.dead65?'#abf1ff':['#d5b680','#fff0c9','#f2d89e'][i])
 }
 return n
}
