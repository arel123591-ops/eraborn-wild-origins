/* 6.0 Living Historical World. Bounded local simulation; no rewards, network,
   mission objective mutation, new textures, or dependency on wall-clock time. */
const LW60_PROFILES=[
 [['Clear',1,1,.70],['Overcast',1.10,.94,.95],['Mist',1.23,.86,1],['Clearing',1.06,.97,.80]],
 [['Clear',1,1,.62],['Dry haze',1.12,.96,.76],['Dust haze',1.26,.87,.90],['Clearing',1.05,.98,.68]],
 [['Light flurries',1.03,.98,.85],['Snow showers',1.14,.92,.96],['Heavy snow',1.23,.85,1],['Light flurries',1.04,.97,.85]],
 [['Light rain',1.03,.98,.85],['Rain',1.12,.92,.95],['Heavy rain',1.23,.86,1],['Rain easing',1.05,.97,.85]]
];
const LW60_HOLD=1.5,LW60_RADIUS=56,LW60_LIMIT=2;
function lw60Hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function lw60Weather(base,seed,time,era=0){
 const profile=LW60_PROFILES[base]||LW60_PROFILES[0],h=lw60Hash(seed+'|'+era),span=23+h%10;
 const t=(Number.isFinite(time)?Math.max(0,time):0)+(h%11),cycle=Math.floor(t/span),i=cycle%profile.length;
 const p=profile[i],q=profile[(i+1)%profile.length],f=Math.max(0,Math.min(1,(t%span-(span-5))/5)),u=f*f*(3-2*f);
 return {name:u>=.5?q[0]:p[0],fog:p[1]+(q[1]-p[1])*u,sun:p[2]+(q[2]-p[2])*u,cloud:p[3]+(q[3]-p[3])*u};
}
function lw60Eligible(g){return !!(g&&g.m&&g.L&&g.P&&!g.demo&&!g.snipe&&!g.mini&&!g.arena&&!g.fv&&!g.m.omr&&!g.m.nofire&&g.m.kind==='Mission')}
function lw60SurveyEligible(g){return lw60Eligible(g)&&!!g.m.site&&!!g.m.era&&/^[a-zA-Z0-9_-]{1,48}$/.test(g.m.id||'')}
function lw60Era(g){return g.tf&&g.tf.era===1?1:0}
function lw60EraLabel(g,e){return g.tf&&typeof tfEra531==='function'?tfEra531(g,e).yr:String(g.m.era||'')}
function lw60Key(g,era,index){return 'lw60:'+g.m.id+':'+era+':'+index}
function lw60Open(g,x,y,r,staticOnly=false){
 const L=g.L;return Number.isFinite(x)&&Number.isFinite(y)&&x>=r&&y>=r&&x<=L.w-r&&y<=L.h-r&&
  carveOK(L,x,y,r)&&(staticOnly&&g.tf&&g.tf.revolution&&typeof tf61SurveyStaticFree==='function'?tf61SurveyStaticFree(g,x,y,r):!(staticOnly?rockHit(L,x,y,r):solidHit(L,x,y,r)));
}
function lw60Plan(g,era){
 const out=[];if(!lw60SurveyEligible(g))return out;
 const a=g.L.start||g.P;if(!lw60Open(g,a.x,a.y,25,true))return out;
 // Candidate rays originate at the mission entrance. Verify a direct, clear walk.
 // At most 16 rays with 14 probes each, once per era, never on a render frame.
 const start=lw60Hash(g.m.id+'|'+(g.m.seed||0)+'|'+era)%360*Math.PI/180;
 for(let i=0;i<16&&out.length<LW60_LIMIT;i++){
  const angle=start+i*2.399963229728653,d=240+(i%4)*80,dx=Math.cos(angle),dy=Math.sin(angle),x=a.x+dx*d,y=a.y+dy*d;
  if(!lw60Open(g,x,y,LW60_RADIUS,true)||out.some(p=>Math.hypot(p.x-x,p.y-y)<180))continue;
  let ok=true;for(let j=1;j<=Math.ceil(d/36);j++){const s=Math.min(d,j*36);if(!lw60Open(g,a.x+dx*s,a.y+dy*s,25,true)){ok=false;break}}
  if(!ok)continue;
  const n=out.length,key=lw60Key(g,era,n);out.push({x,y,key,era,n,done:!!S.seen[key]});
 }return out;
}
function lw60Inside(g){const L=g.L,P=g.P;
 const site=L.urb?.gallery100;
 if(site&&g.v3&&P.y>=30&&P.y<=230&&P.x>=site.west-180&&P.x<=site.east+180){
  const z=P.z||0;
  if(z<90||z>=100&&z<204&&(P.y<=118||Math.abs(P.x-site.west)<=180||Math.abs(P.x-site.east)<=180))return true
 }
 return !!(L.carve&&carveRoomAt(L,P.x,P.y,0))||!!(L.urb&&urbIn(L,P.x,P.y))}
function lw60Active(g){return lw60Eligible(g)&&g.living60&&g.living60.era===lw60Era(g)&&(!g.tf||g.tf.t<0)?g.living60:null}
function lw60Points(g){const s=lw60Active(g);return s?s.points:[]}
function lw60Observe(g,s,p){
 if(p.done||S.seen[p.key]||!lw60Open(g,p.x,p.y,LW60_RADIUS))return false;
 p.done=true;S.seen[p.key]=1;const saved=persist();s.last=(saved?'Survey recorded · ':'Survey recorded (not yet saved) · ')+lw60EraLabel(g,p.era);s.lastUntil=g.t+4;
 if(saved&&typeof toast==='function')toast('Field survey recorded','Saved in your field journal. No combat reward.');
 return true;
}
function livingTick60(g,dt){
 if(!lw60Eligible(g)||!Number.isFinite(dt)||dt<=0||g.P.hp<=0||g.winT>0||g.failT>0)return;
 const era=lw60Era(g),s=g.living60||(g.living60={era:-1,sets:[],points:[],hold:0,near:null,next:0,last:'',lastUntil:0,weather:null,inside:false});
 if(g.tf&&g.tf.t>=0){s.hold=0;s.near=null;return}
 if(s.era!==era){s.era=era;s.points=s.sets[era]||(s.sets[era]=lw60Plan(g,era));s.hold=0;s.near=null;s.next=0;s.last='';}
 if(g.t>=s.next){s.next=g.t+.25;const act=ACTS[g.m.act]||{};s.inside=lw60Inside(g);s.weather=lw60Weather(act.base,g.m.seed||g.m.id,g.tf&&g.tf.eraTime?g.tf.eraTime[era]:g.t,era);for(const p of s.points){if(S.seen[p.key])p.done=true;if(!p.done)p.blocked=!lw60Open(g,p.x,p.y,LW60_RADIUS);}}
 // Survey a nearby eligible point by standing still, on the ground and not firing.
 const P=g.P,point=s.points.find(p=>!p.done&&!p.blocked&&Math.hypot(P.x-p.x,P.y-p.y)<=LW60_RADIUS);
 const idle=point&&!P.dash&&!P.fireHeld59&&Math.abs(P.z||0)<15&&Math.hypot(P.vx||0,P.vy||0)<34;
 if(!idle||point!==s.near){s.hold=0;s.near=idle?point:null}
 if(idle&&point===s.near){s.hold+=Math.min(dt,.1);if(s.hold>=LW60_HOLD){lw60Observe(g,s,point);s.hold=0;s.near=null}}
}
function lw60Atmosphere(g){const s=lw60Active(g);return s&&!s.inside?s.weather:null}
function lw60Hud(g){
 const s=lw60Active(g);if(!s||g.winT>0||g.failT>0||g.P.hp<=0)return '';
 if(s.last&&g.t<s.lastUntil)return s.last;
 if(s.near)return 'Surveying · '+Math.min(99,Math.floor(s.hold/LW60_HOLD*100))+'%';
 const p=s.points.find(p=>!p.done&&!p.blocked&&Math.hypot(g.P.x-p.x,g.P.y-p.y)<=LW60_RADIUS);
 if(p)return 'Stand still to survey';
 return [s.inside?'Sheltered':s.weather&&s.weather.name,s.points.length?'Survey '+s.points.filter(p=>p.done).length+'/'+s.points.length:''].filter(Boolean).join(' · ');
}
function lw60JournalHTML(g){
 const s=g.living60,eras=g.tf?[0,1]:[0],site=g.m.site||g.m.name;
 return (g.L?.urb?.routes121?.length?'<div class="tacSt">COURIER TRAIL</div><p class="tacBrief">'+(S.seen['district:'+g.m.id]?'All entrances archived.':'Find the blue frames in order. Stand still without firing for one second at each entrance.')+'</p>':'')+'<div class="tacSt">FIELD JOURNAL</div><p class="tacBrief">'+esc(site)+' · '+esc(lw60EraLabel(g,lw60Era(g)))+'</p>'+
 '<p class="tacBrief">Optional fictional expedition records. Follow the mint diamond on the map, stop moving and firing for 1.5 seconds. No effect on objectives, equipment or rewards.</p>'+
 eras.map(e=>{const points=s&&s.sets[e],saved=[0,1].filter(i=>S.seen[lw60Key(g,e,i)]).length;
 return '<div class="tacSt">'+esc(lw60EraLabel(g,e)||'Current era')+'</div><p class="tacBrief">'+(points?points.filter(p=>p.done).length+' / '+points.length+' surveyed':saved+' recorded · visit era to find sites')+'</p>'+
 (points||[]).map(p=>'<p class="tacBrief">'+(p.done?'✓ Field observation recorded':'◇ Observation '+(p.n+1)+(p.blocked?' · temporarily obstructed':' · available'))+'</p>').join('')}).join('')+
 (Array.isArray(g.m.hist)&&g.m.hist.length?'<div class="tacSt">Historical context</div>'+g.m.hist.map(h=>'<p class="tacBrief">'+esc(h)+'</p>').join(''):'');
}
function lw60DrawGround(g,q,vis){for(const p of lw60Points(g)){if(p.done||p.blocked||!vis(p.x,p.y,64))continue;q.save();q.strokeStyle='#83f4ce';q.lineWidth=3;q.beginPath();q.arc(p.x,p.y,LW60_RADIUS,0,TAU);q.stroke();q.restore()}}
function lw60DrawTint(g,q,w,h){const a=lw60Atmosphere(g);if(!a||a.fog<=1)return;q.save();q.fillStyle=visual64FogTint(g,Math.min(.10,(a.fog-1)*.32));q.fillRect(0,0,w,h);q.restore()}
// Existing Serengeti herd stays decorative and follows its original route;
// proximity makes it accelerate and veer, easing back into the route over time.
function lw60HerdPos(L,h,t){const a=h.lw60||{extra:0,alert:0};return {x:((h.ox+t*38+a.extra)%(L.w+800))-400,y:110+h.oy+Math.sin(t*.6+h.ph)*10+a.alert*(a.side124||1)*30}}
function lw60HerdTick(g,dt){
 if(!g.L.herd||g.demo||!Number.isFinite(dt)||dt<=0)return;
 dt=Math.min(dt,.1);const P=g.P;for(const h of g.L.herd){
  const a=h.lw60||(h.lw60={extra:0,alert:0}),v=lw60HerdPos(g.L,h,g.t),d=Math.hypot(v.x-P.x,v.y-P.y);
  const shot=P.handling68?.shot;
  if(d<520&&shot>=0&&g.t-shot<.35)a.fleeUntil=g.t+1.75;
  if(d<210&&a.alert<.15)a.side124=v.y<P.y?-1:1;
  const flee=d<210||a.fleeUntil>g.t;
  a.alert+=(Number(flee)-a.alert)*Math.min(1,dt*(flee?4:1.2));
  a.extra=(a.extra+dt*(64+12*Math.sin(h.ph||0))*a.alert)%(g.L.w+800);
 }
}

function lw60ArchiveHTML(){
 const rows=[];for(const m of M){if(m.kind!=='Mission'||!m.site||!m.era||m.omr||m.nofire)continue;
  if(S.seen['district:'+m.id])rows.push('<div class="card intel"><span class="ttl">'+esc(m.site)+'</span><p>Courier trail · Four side entrances recorded</p></div>');
  for(const era of m.tf?[0,1]:[0]){const n=[0,1].filter(i=>S.seen[lw60Key({m},era,i)]).length;if(!n)continue;
   const label=m.tf&&typeof tfEra531==='function'?tfEra531({tf:{site:m.tf}},era).yr:m.era;
   rows.push('<div class="card intel"><span class="ttl">'+esc(m.site)+' · '+esc(label)+'</span><p>'+esc(m.name)+' — '+n+' field observation'+(n===1?'':'s')+' recorded.</p></div>');
  }
 }
 return '<div class="act"><h3><span>FIELD</span>Expedition journal</h3>'+(rows.length?'<div class="grid2">'+rows.join('')+'</div>':'<p>Find mint survey diamonds in historical missions to record optional field observations.</p>')+'</div>';
}
