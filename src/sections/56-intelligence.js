/* 6.3 — arcade perception and encounter pacing. All state is mission-local.
   No player stat, weapon, reward, save schema or time-watch rule changes. */
const AI63_MAX_RAYS=10,AI63_CUE_CAP=3;
const AI63_ROBOTS={drone:[640,.32,2.8],eel:[640,.38,2.4],turret:[480,.36,0],sentinel:[620,.44,0],node:[700,.3,0]};
function ai63Begin(g,dt=.05){
 const b=g.ai63||(g.ai63={rays:0,cues:0,peak:0,checks:0,deferred:0,cursor:0,allowed:new Set()});
 b.rays=AI63_MAX_RAYS;b.cues=AI63_CUE_CAP;
 const slots=b.allowed||(b.allowed=new Set());slots.clear();
 const n=g.en.length;if(!n||g.P.hp<=0){b.cursor=0;return}
 const start=(b.cursor||0)%n,low=pStance(g.P),era=g.tf?.successful||0;let i=0;
 // Round-robin reservation among due actors prevents the first entries of a crowded level
 // from consuming all checks. Existing simulation/update ordering is not changed.
 for(;i<n&&slots.size<AI63_MAX_RAYS;i++){
  const e=g.en[(start+i)%n],cfg=AI63_ROBOTS[e.type];
  if(e.dead||e.friend||e.ally||e.intro>0||(e.stun>0&&e.type!=='node')||(!cfg&&e.type!=='trooper'))continue;
  const range=cfg?cfg[0]*(low?.78:1):(low?420:680),dx=e.x-g.P.x,dy=e.y-g.P.y;
  if(dx*dx+dy*dy>range*range)continue;
  const v=e.sight63;
  if(!v||v.era!==era||v.geo!==g.L.decks||e.t+dt+1e-8>=v.next)slots.add(e);
 }
 b.cursor=(start+i)%n;
}
function ai63Vision(g,e,d,range){
 const b=g.ai63||(g.ai63={rays:AI63_MAX_RAYS,cues:AI63_CUE_CAP,peak:0,checks:0,deferred:0});
 const time=Number.isFinite(e.t)?e.t:0,era=g.tf?.successful||0,geo=g.L.decks;
 let v=e.sight63;
 const changed=!!v&&(v.era!==era||v.geo!==geo);
 if(!v||changed){
  v=e.sight63={era,geo,next:time,last:-Infinity,seen:false,known:false,x:0,y:0,changed};
 }else v.changed=false;
 // Never use a stale positive observation after a timeline change, range exit or long deferral.
 if(g.P.hp<=0||!Number.isFinite(d)||!Number.isFinite(g.P.x)||!Number.isFinite(g.P.y)||!Number.isFinite(e.x)||!Number.isFinite(e.y)||d>range){v.seen=false;v.next=time;return v}
 if(time>=v.next){
  if(b.rays>0&&(!b.allowed||b.allowed.has(e))){
   b.rays--;b.checks++;b.peak=Math.max(b.peak,AI63_MAX_RAYS-b.rays);
   v.next=time+.22+(Math.abs(e.seed||0)%1)*.10;v.last=time;
   v.seen=!!losSee(g,e.x,e.y,g.P);
   if(v.seen){v.known=true;v.x=g.P.x;v.y=g.P.y}
  }else{
   b.deferred++;if(time-v.last>.42)v.seen=false;
  }
 }
 return v;
}
function ai63Robot(g,e,dt,d){
 const cfg=AI63_ROBOTS[e.type];if(!cfg)return null;
 const r=cfg[0]*(pStance(g.P)?.78:1),v=ai63Vision(g,e,d,r);
 let a=e.brain63;
 if(!a||v.changed)a=e.brain63={state:'idle',hold:0,lost:0,ready:false,known:false,x:e.x,y:e.y};
 const prev=a.state;
 if(v.seen){
  a.x=v.x;a.y=v.y;a.known=true;a.lost=0;a.hold=Math.min(cfg[1],a.hold+dt);
  a.ready=a.hold>=cfg[1];a.state=a.ready?'active':'notice';
 }else{
  a.hold=0;a.ready=false;a.lost+=dt;
  if(!a.known||a.lost>cfg[2]||g.P.hp<=0){a.known=false;a.state='idle'}
  else a.state='search';
 }
 if(a.state!==prev&&a.state==='notice'&&g.ai63.cues>0&&d<580){
  g.ai63.cues--;if(typeof txt==='function')txt(g,e.x,e.y-e.r-18,'?','#ffe1a0');
 }
 e.aggro=a.state!=='idle';
 return a;
}
function ai63Vector(e,a,dx,dy,d){
 const v=a.vec||(a.vec={dx:0,dy:0,d:1,ux:0,uy:0});
 dx=a.known?a.x-e.x:0;dy=a.known?a.y-e.y:0;d=Math.hypot(dx,dy)||1;
 v.dx=dx;v.dy=dy;v.d=d;v.ux=dx/d;v.uy=dy/d;return v;
}
/* Rotate through the existing fictional attack animations rather than invent new
   attacks. Close-range selection favors a movement/recovery beat. No repeat. */
function ai63Pattern(e,d){
 const options=e.type==='hammer'?['wind','burst']:e.type==='crab'?['claw','skitter','mortar']:e.type==='vex'?['torp','cloak']:null;
 if(!options)return '';
 const b=e.pattern63||(e.pattern63={last:'',n:0,mask:0});
 const all=(1<<options.length)-1;if(b.mask===all)b.mask=0;
 const prefer=e.type==='crab'&&d<210?1:e.type==='crab'&&d>390?2:e.type==='hammer'&&d<175?1:b.n;
 let idx=prefer;for(let i=0;i<options.length;i++){const k=(prefer+i)%options.length;if(!(b.mask&(1<<k))&&options[k]!==b.last){idx=k;break}}
 // A cycle never omits an original animation; avoid boundary repeats.
 if(b.mask&(1<<idx)||options[idx]===b.last){for(let k=0;k<options.length;k++)if(!(b.mask&(1<<k))){idx=k;break}}
 const pick=options[idx];b.mask|=1<<idx;b.last=pick;b.n=(idx+1)%options.length;return pick;
}
function ai63Wind(base,phase2){return Math.max(base,phase2?.68:.8)}
function ai63ClearStart(g,e,angle,travel){
 if(!Number.isFinite(angle))return false;
 const r=e.r||16;
 for(let d=Math.max(12,r*.6);d<=travel;d+=20)
  if(solidHit(g.L,e.x+Math.cos(angle)*d,e.y+Math.sin(angle)*d,r*.75,e.cage))return false;
 return true;
}
function ai63Landing(g,e,x,y){
 const r=Math.max(16,e.r||16);
 return Number.isFinite(x)&&Number.isFinite(y)&&!solidHit(g.L,x,y,r)&&Math.hypot(x-g.P.x,y-g.P.y)>r+(g.P.r||20)+34;
}
function ai63SupportAllowance(g,n){
 if(!g.P||g.P.hp<=0||!Number.isFinite(n)||n<=0)return 0;
 let support=0,active=0;for(const e of g.en){if(e.dead||e.friend||e.ally)continue;if(e.support63)support++;if(!e.stat&&!e.boss)active++}
 const cap=[5,6,7][S.set.diff]||6;
 return Math.max(0,Math.min(Math.floor(n),cap-support,22-active));
}
function ai63BossCue(g,b){
 if(!b||b.dead||b.intro>0)return '';
 if(b.type==='koko'&&g.tf?.desyncT>0)return 'TEMPORAL DESYNC · RECOVERY WINDOW';
 if(b.type==='koko'&&g.tf?.warnT>0)return 'TIME SHIFT INCOMING';
 if(b.type==='hammer'&&b.st==='burst')return 'ENERGY WAVE INCOMING';
 if(b.type==='vex'&&b.st==='torp'&&b.vol===0)return 'ENERGY VOLLEY INCOMING';
 if(b.type==='hammer'&&b.st==='dazed')return 'STUNNED · RECOVERY WINDOW';
 if(b.type==='crab'&&!b.vol&&b.st==='claw')return 'FAN ATTACK · DODGE SIDEWAYS';
 if(b.type==='crab'&&!b.vol&&b.st==='mortar')return 'SPLIT SHOT INCOMING';
 if(b.type==='crab'&&b.st==='skitter')return 'REPOSITIONING';
 if(b.type==='koko'&&b.st==='strafe'&&b.ringT>0&&b.ringT<.9)return 'PULSE · WATCH FOR TWO GAPS';
 if(b.type==='koko'&&b.st==='strafe'&&b.recover63>0)return 'RECOVERY WINDOW';
 return '';
}
function ai63Stats(g){const b=g?.ai63;return b?{rays:b.rays,used:AI63_MAX_RAYS-b.rays,limit:AI63_MAX_RAYS,peak:b.peak,checks:b.checks,deferred:b.deferred}:null}
if(window.__QA)window.__AI63={stats:ai63Stats,vision:e=>e.sight63?{seen:e.sight63.seen,known:e.sight63.known,x:e.sight63.x,y:e.sight63.y}:null,brain:e=>e.brain63?{...e.brain63}:null,make:(...a)=>mkEnemy(...a),support:ai63SupportAllowance,pattern:ai63Pattern};
