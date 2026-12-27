/* ================= sniper ops ================= */
/* v81 Sniper Ops: urban rank-sniping. Eight cities, each one rung higher on Iron Fang's chain of command.
   Every rank is worth more cash; dropping targets in ascending rank order (lowest first) builds a CHAIN bonus. */
const RANKS=[{n:'Private',ab:'PVT',cash:2000},{n:'Corporal',ab:'CPL',cash:3500},{n:'Sergeant',ab:'SGT',cash:6000},{n:'Lieutenant',ab:'LT',cash:10000},
 {n:'Captain',ab:'CPT',cash:16000},{n:'Major',ab:'MAJ',cash:25000},{n:'Colonel',ab:'COL',cash:40000},{n:'Brigadier',ab:'BRIG',cash:60000},{n:'General',ab:'GEN',cash:90000}];
const rankCol=r=>r>=7?'#ff6a5a':r>=3?'#ffd84a':r>=1?'#7ff6ff':'#e6f0f6';
const SM=[
 {id:'s1',sky:'med',gtx:'sand',name:'Malecón Watch',site:'Havana, Cuba',actN:'Copacabana',urban:{style:'snHavana',cols:3,rows:2,street:420},w:2700,h:2000,seed:8101,reward:120,ammo:10,top:1,guards:[0,0,0,0,0],
  brief:"An Iron Fang recruiting squad has set up along Havana's old streets. Pick off the privates on patrol, then drop their corporal before he radios for help. Shots you miss make noise: if the corporal hears one near him, he runs for the jeep.",
  radio:{start:[['MIRA','Rooftop secured, Fang. Five privates and one corporal in the streets below.'],['ARI','Lowest rank first. Keep the chain going.'],['MIRA','Hold steady before you fire. Breathing moves the scope.']],win:[['MIRA','Clean work. Iron Fang just lost its Havana squad.']]}},
 {id:'s2',sky:'med',gtx:'sand',name:'Old Port',site:'Marseille, France',actN:'Rome',urban:{style:'snPort',cols:3,rows:2,street:420},w:2800,h:2000,seed:8202,reward:160,ammo:10,top:2,guards:[0,0,0,1,1],
  brief:"Smugglers are loading looted crates near Marseille's Old Port under an Iron Fang sergeant. Corporals walk the crossings. Take the lower ranks first for the chain bonus, then the sergeant.",
  radio:{start:[['MIRA','Marseille. The sergeant signs every crate that leaves the port.'],['ARI','Then he signs nothing today.']],win:[['MIRA','Port is quiet. The crates stay in France.']]}},
 {id:'s3',sky:'med',gtx:'sand',name:'Bazaar Rooftops',site:'Istanbul, Türkiye',actN:'Sahara',urban:{style:'snBazaar',cols:3,rows:2,street:400},w:2800,h:2100,seed:8303,reward:200,ammo:11,top:3,guards:[0,0,1,1,2,2],
  brief:"A lieutenant runs Iron Fang's courier network out of the streets around the Grand Bazaar. Sergeants guard the crossings. Officers wear gold tags in your scope.",
  radio:{start:[['MIRA','Istanbul. Iron Fang couriers meet the lieutenant here every evening.'],['ARI','Not this evening.']],win:[['MIRA','The courier network just went dark.']]}},
 {id:'s4',sky:'dunes',gtx:'sand',name:'City of a Thousand Minarets',site:'Cairo, Egypt',actN:'Sahara',urban:{style:'snCairo',cols:3,rows:2,street:400},w:2900,h:2100,seed:8404,reward:240,ammo:12,top:4,guards:[0,0,1,2,2,3],
  brief:"An Iron Fang captain is buying stolen papyri in old Cairo. He travels with a lieutenant and two sergeants. Captains and higher wear armour: a centre hit drops them in one round, anything else takes two.",
  radio:{start:[['LENA','Those papyri belong in a museum, Fang.'],['MIRA','The captain wears a vest. Aim for the centre of the mark.']],win:[['LENA','The papyri are safe. Thank you, Fang.']]}},
 {id:'s5',sky:'med',gtx:'savanna',name:'Causeway Market',site:'Mumbai, India',actN:'Copacabana',urban:{style:'snMumbai',cols:3,rows:2,street:400},w:2900,h:2200,seed:8505,reward:280,ammo:12,top:5,guards:[0,1,2,2,3,4],
  brief:"A major is running Iron Fang's supply line through Mumbai's busy streets. A captain and a lieutenant stay close to him. If he hears trouble he heads for his car.",
  radio:{start:[['MIRA','Mumbai. The major moves the money for the whole southern network.'],['ARI','Then the money stops here.']],win:[['MIRA','Supply line cut. The south is starving for parts.']]}},
 {id:'s6',sky:'alpine',gtx:'grass',name:'Neon Streets',site:'Hong Kong',actN:'Hashima Island',urban:{style:'snKowloon',cols:3,rows:2,street:380},w:2900,h:2200,seed:8606,reward:320,ammo:13,top:6,guards:[1,2,2,3,4,5],
  brief:"An Iron Fang colonel is meeting buyers in Kowloon. Two captains and a major guard the block. Taller buildings here: some streets are hidden from your rooftop, so wait for targets to step into view.",
  radio:{start:[['MIRA','Hong Kong. The colonel never stays more than ten minutes.'],['ARI','I only need one.']],win:[['MIRA','Colonel down. Iron Fang\'s Asian command is leaderless.']]}},
 {id:'s7',sky:'med',gtx:'sand',name:'La Boca',site:'Buenos Aires, Argentina',actN:'Copacabana',urban:{style:'snBoca',cols:3,rows:2,street:420},w:3000,h:2200,seed:8707,reward:380,ammo:14,top:7,guards:[2,3,4,4,5,6],
  brief:"A brigadier is planning Iron Fang's last big operation from the painted streets of La Boca. His staff officers patrol every crossing. Watch the alarm: if he runs, he does not stop.",
  radio:{start:[['MIRA','Buenos Aires. The brigadier answers to only one person.'],['ARI','The general.'],['MIRA','Take him and we know where the general is.']],win:[['MIRA','Brigadier down. His papers point to Berlin.']]}},
 {id:'s8',sky:'med',gtx:'sand',name:'The General',site:'Berlin, Germany',actN:'Washington, D.C.',urban:{style:'snBerlin',cols:3,rows:2,street:420},w:3000,h:2300,seed:8808,reward:480,ammo:15,top:8,guards:[3,4,5,5,6,7],
  brief:"Iron Fang's general has come to Berlin to meet Koko's agents. Every officer in the chain is here to protect him: a brigadier, a colonel, majors and captains. This is the top of the ladder.",
  radio:{start:[['KOKO','My general is untouchable, little shark.'],['ARI','Nobody is untouchable from up here.']],win:[['MIRA','The general is down. Iron Fang\'s chain of command is broken.'],['LENA','Koko just lost his army\'s head, Fang.']]}}];
for(const m of SM){m.setup='city';m.spawn={};m.fish=0;m.paved=true;
 m.obj=[{t:'hvt',n:1,label:'Eliminate the '+RANKS[m.top].n.toLowerCase()+' (commander)'},{t:'kill',n:m.guards.length+1,label:'Eliminate every marked target'}]}
/* street centre lines of an urban sniper map */
function snStreets(g){const U=g.L.urb,L=g.L,xs=[U.M0/2],ys=[U.M0/2];for(let i=1;i<U.nc;i++)xs.push(U.M0+i*(U.BW+U.ST)-U.ST/2);xs.push(L.w-U.M0/2);for(let j=1;j<U.nr;j++)ys.push(U.M0+j*(U.BH+U.ST)-U.ST/2);ys.push(L.h-U.M0/2);return{xs,ys}}
function snFree(g,x,y){const L=g.L;return x>60&&y>60&&x<L.w-60&&y<L.h-60&&!rockHit(L,x,y,22)&&!(L.decks&&deckHitZ(L,x,y,24,0))}
/* a patrol on one street: start spot plus waypoints along the same street */
function snPatrol(g,ns,pos,span){const out=[];for(let i=0;i<40&&out.length<3;i++){const d=(out.length%2?1:-1)*rnd(span*.45,span);const p=ns?{x:pos.x+rnd(-30,30),y:clamp(pos.y+d,90,g.L.h-90)}:{x:clamp(pos.x+d,90,g.L.w-90),y:pos.y+rnd(-30,30)};if(snFree(g,p.x,p.y))out.push(p)}out.unshift({x:pos.x,y:pos.y});return out}
function snSpot(g,{xs,ys},near){for(let i=0;i<200;i++){let x,y,ns=Math.random()<.62;
  if(near){x=near.x+rnd(-340,340);y=near.y+rnd(-300,300);const nx=xs.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a),ny=ys.reduce((a,b)=>Math.abs(b-y)<Math.abs(a-y)?b:a);if(Math.abs(nx-x)<Math.abs(ny-y)){x=nx+rnd(-40,40);ns=true}else{y=ny+rnd(-40,40);ns=false}}
  else if(ns){x=xs[1+Math.floor(Math.random()*(xs.length-2))]+rnd(-45,45);y=rnd(ys[0],ys[ys.length-2]+ (ys[ys.length-1]-ys[ys.length-2])*.4)}
  else{y=ys[Math.floor(Math.random()*(ys.length-1))]+rnd(-45,45);x=rnd(xs[0]+80,xs[xs.length-1]-80)}
  if(snFree(g,x,y))return{x,y,ns}}return{x:g.L.w/2,y:g.L.h/2,ns:true}}
function snSetup(g,m){const dm=DIFF[S.set.diff].hp,st=snStreets(g),{xs,ys}=st;
 const ci=1+Math.floor(Math.random()*(xs.length-2)),cj=ys.length>2?1+Math.floor(Math.random()*(ys.length-2)):0,cx0=xs[ci],cy0=ys[cj];
 const mk=(rank,p,ns,span,hvt)=>{const e=mkEnemy('trooper',p.x,p.y,{wp:snPatrol(g,ns,p,span),wpi:0,pause:rnd(0,2),rank,hvt:!!hvt});if(rank>=4){e.hp=e.max=14*dm}g.en.push(e);return e};
 const cmd=mk(m.top,{x:cx0,y:cy0},Math.random()<.5,150,true);
 m.guards.forEach((r,k)=>{const near=r>=Math.max(2,m.top-3)&&k%2===0;const p=snSpot(g,st,near?{x:cx0,y:cy0}:null);mk(r,p,p.ns,near?200:330)});
 const left=cx0>g.L.w/2;g.ext={x:left?70:g.L.w-70,y:cy0,r:70,label:'ESCAPE JEEP'};
 Object.assign(g,{perchY:Math.max(...g.L.urb.bld.map(b=>b.fl))*U_FL+760,perchZ:260,cashE:0,chain:0,bestChain:0,lastRank:-1,byRank:{},introD:3.4,introT:reduceMotion?.01:3.4});
 {const nx=xs.reduce((a,b)=>Math.abs(b-g.L.w/2)<Math.abs(a-g.L.w/2)?b:a);g.cam.x=nx;g.cam.y=ys[Math.min(1,ys.length-1)];clampSnipeCam(g);g.aim={x:g.cam.x,y:g.cam.y}}
 g.P.weapon='sniper';g.banner='TAKE POSITION · '+m.site.toUpperCase();g.bannerT=2.4;guard('snp',()=>snpSetup(g,m))}
/* bounty for a kill: rank cash, x1.25 per step of an unbroken chain (each kill the same rank or higher than the last) */
function snRankKill(g,e){const r=e.rank;if(r>=g.lastRank){g.chain++}else{g.chain=1;g.chainBroke=true}g.lastRank=r;g.bestChain=Math.max(g.bestChain,g.chain);
 const mult=1+.25*Math.min(4,g.chain-1),val=Math.round(RANKS[r].cash*mult);g.cashE+=val;g.byRank[r]=(g.byRank[r]||0)+1;
 txt(g,e.x,e.y-e.r-30,'+'+money(val)+' · '+RANKS[r].n.toUpperCase(),rankCol(r));if(g.chain>1)txt(g,e.x,e.y-e.r-54,'CHAIN ×'+mult.toFixed(2),'#5cf2a0');A.sfx(r>=3?'medal':'pick')}
/* 3D: does the line from the scope camera to (x, height, y) pass through a building? */
function snBlocked(g,x,y,h){if(!g.v3||!g.L.urb||!V3.cam)return false;const c=V3.cam.position,o=[c.x,c.y,c.z],d=[x-c.x,h-c.y,y-c.z];
 for(const b of g.L.urb.bld){const lo=[b.x0,0,b.y0],hi=[b.x1,b.fl*U_FL,b.y1];let t0=0,t1=.97,ok=true;
  for(let k=0;k<3;k++){if(Math.abs(d[k])<1e-6){if(o[k]<lo[k]||o[k]>hi[k]){ok=false;break}continue}let ta=(lo[k]-o[k])/d[k],tb=(hi[k]-o[k])/d[k];if(ta>tb){const q=ta;ta=tb;tb=q}t0=Math.max(t0,ta);t1=Math.min(t1,tb);if(t0>t1){ok=false;break}}
  if(ok)return true}return false}
/* 3D: the centre ray of the scope crosses each body height at a different ground point; test chest and head */
function snRayHit(g,e){const c=V3.cam.position,a=g.aim,z0=e.zH||0;let best=1e9,crit=false;for(const[h0,cr]of[[24,0],[44,0],[64,1]]){const h=h0+z0,t=(c.y-h)/(c.y-16);if(!(t>0))continue;const px=c.x+(a.x-c.x)*t,pz=c.z+(a.y-c.z)*t,q=hyp(px-e.x,pz-e.y)/(e.r+(cr?-3:3));if(q<best){best=q;crit=!!cr&&q<.9}}return{q:best,crit}}
function snIntroK(g){if(!(g.introT>0))return 1;const k=1-g.introT/g.introD;return k}
/* 3D rooftop nest under the perch (seen during the over-the-shoulder intro) */
function v3SnipeFrame(g,get){if(g.m.setup!=='city'||!g.perchY)return;const L=g.L,y0=g.perchY-80,z0=L.h+g.perchZ;
 const roof=get(g.snRoof||(g.snRoof={}),()=>{const T=THREE,grp=new T.Group(),con=v3S('#8c877e',{rough:.92}),dark=v3S('#5a5650',{rough:.85}),met=v3S('#6a6e72',{rough:.4,metal:.7});
  const bx=(m,w,h,d,x,y,z)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y+h/2,z);o.castShadow=o.receiveShadow=true;grp.add(o);return o};
  bx(con,L.w+1600,40,620,L.w/2,-40,250);bx(dark,L.w+1600,28,18,L.w/2,0,-58);bx(dark,L.w+1600,700,40,L.w/2,-740,-70);
  for(let x=-600;x<L.w+600;x+=520){const t=new T.Mesh(new T.CylinderGeometry(34,34,90,14),met);t.position.set(x+260,45,300);grp.add(t);bx(met,6,160,6,x+120,0,420)}
  return grp});roof.position.set(0,y0,z0);roof.visible=snIntroK(g)<.92}
const sUnlocked=i=>i===0||!!S.scleared[SM[i-1].id];
const hasRifle=()=>!!(S.scleared.s1||S.cleared.m2||S.cleared.c2);
function snipeVS(g){return Math.max(W/g.L.w,H/g.L.h,Math.min(W,H)/900)}
const scopeR=()=>clamp(Math.min(W,H)*.31*(1+.1*gl('zoom')),115,285);
let ZOOM=2.7;
/* 69.0: the scope aims at a ground point; a man on a high roof lines up with a point beyond the map edge, so the sweep opens exactly that far */
function snOver(g){if(g.snOv||!g.v3||!g.perchY)return g.snOv||null;const L=g.L,py=g.perchY,pz=L.h+(g.perchZ||420),o={x:0,y:0};for(const e of g.en){if(!e.snp)continue;const t=(py-(e.zH||0)-64)/(py-16);if(t<=.05)continue;o.y=Math.max(o.y,90-(pz+(e.y-pz)/t));o.x=Math.max(o.x,Math.abs(e.x-L.w/2)/t-L.w/2+90)}return g.snOv=o}
function clampSnipeCam(g){const v=snipeVS(g),hw=W/2/v,hh=H/2/v,L=g.L,o=snOver(g)||{x:0,y:0},ax=(lo,hi,mid,x)=>lo>hi?mid:clamp(x,lo,hi);g.cam.x=ax(hw-o.x,L.w-hw+o.x,L.w/2,g.cam.x);g.cam.y=ax(hh-o.y,L.h-hh,L.h/2,g.cam.y)}
function makeWp(g,s,rad){const out=[{x:s.x,y:s.y}];for(let k=0;k<3;k++){for(let i=0;i<30;i++){const x=clamp(s.x+rnd(-rad,rad),70,g.L.w-70),y=clamp(s.y+rnd(-rad*.7,rad*.7),70,g.L.h-70);if(!rockHit(g.L,x,y,40)){out.push({x,y});break}}}return out}
function startSnipe(i){document.body.classList.remove('tacOn');const m=SM[i];A.init();A.resume();if(m.actN){if(m.actI===undefined){const ai=ACTS.length;ACTS.push(Object.assign({},ACTS[ACT_URB],{name:m.site,tree:'none',treeP:0},m.base===undefined?{}:{base:m.base}));ACT_SKY[ai]=m.sky||'med';ACT_GTX[ai]=m.gtx||'sand';ACT_KIT[ai]=m.sky==='dunes'?'desert':'med';m.actI=ai}m.act=m.actI}
 const mm=Object.assign({kind:'Sniper',stages:[m.obj]},m);
 G=newWorld(mm,false);G.idx=i;const g=G;g.snipe=true;
 ZOOM=2.7+.5*gl('zoom');Object.assign(g,{ammo:m.ammo+3*gl('mag'),shots:0,hits:0,civHits:0,reload:0,breath:1,breathing:false,kick:0,slowT:0,civs:[],eelT:4,hvtRun:false,noAmmoT:0,failReason:'',scope:{x:W/2,y:H/2},sway:{x:0,y:0}});
 g.P.x=g.L.w/2;g.P.y=g.L.h+170;g.P.max=g.P.hp=stats().max;g.P.shield=ally('kip')?1:0;
 g.cam.x=g.L.w/2;g.cam.y=g.L.h/2;clampSnipeCam(g);g.aim={x:g.cam.x,y:g.cam.y};
 const dm=DIFF[S.set.diff].hp;
 if(m.setup==='city'){snSetup(g,m)}
 else if(m.setup==='hvt'){const grp=[];for(let k=0;k<2;k++){const s=findSpot(g,0,120);grp.push(s)}let n=0;const hv=rint(0,5);
  for(let k=0;k<6;k++){const c=grp[k%2];const s={x:clamp(c.x+rnd(-90,90),80,g.L.w-80),y:clamp(c.y+rnd(-70,70),80,g.L.h-80)};const e=mkEnemy('trooper',s.x,s.y,{wp:makeWp(g,c,220),wpi:rint(0,3),pause:rnd(0,2),hvt:n===hv});n++;g.en.push(e)}
  for(let k=0;k<(m.spawn.drone||0);k++){const s=findSpot(g,0,40);g.en.push(mkEnemy('drone',s.x,s.y,{wp:makeWp(g,s,300),wpi:0,pause:rnd(0,2)}))}
  g.ext={x:g.L.w-90,y:rnd(200,g.L.h-200),r:60,label:'ESCAPE SUB'}}
 else{for(const [type,n] of Object.entries(m.spawn)){for(let k=0;k<n;k++){const s=findSpot(g,0,type==='turret'?60:40);g.en.push(mkEnemy(type,s.x,s.y,{wp:makeWp(g,s,type==='trooper'?240:320),wpi:0,pause:rnd(0,2)}))}}}
 for(let k=0;k<(m.fish||0);k++){const s=findSpot(g,0,30);g.civs.push({sp:'fish',x:s.x,y:s.y,r:14,ang:rnd(0,TAU),vx:0,vy:0,wp:makeWp(g,s,300),wpi:0,ph:rnd(0,TAU)})}
 if(m.setup==='escort'){for(let k=0;k<3;k++)g.civs.push({sp:'turtle',escort:true,x:90,y:g.L.h*(.28+k*.22),r:22,hp:3,ang:0,vx:0,vy:0,ph:rnd(0,TAU),spd:rnd(32,37)});g.ext={x:g.L.w-70,y:g.L.h/2,r:70,label:'SAFE WATER'};g.cam.x=0;clampSnipeCam(g)}
 setupStage(0);
 if(m.setup==='pylon'){let k=0;for(const e of g.en)if(e.type==='pylon'){e.hp=e.max=18*dm;e.shieldUp=true;e.sT=1.5+k*1.6;k++}}
 if(m.setup==='sub'){const sub=mkEnemy('vex',140,g.L.h*.5,{hull:true,base:g.L.h*.5,ang:0});g.en.push(sub);g.sub=sub;
  for(const[ox,oy]of[[-44,-30],[-44,30],[12,-40],[12,40]])g.en.push(mkEnemy('node',sub.x+ox,sub.y+oy,{owner:sub,ox,oy,hp:14*dm,max:14*dm,stat:true}));
  for(let k=0;k<4;k++)g.en.push(mkEnemy('drone',sub.x,sub.y,{follow:sub,orb:k*TAU/4}));g.cam.x=0;clampSnipeCam(g)}
 queueRadio(m.radio.start);
 mode='play';showOnly(null);$('#hud').hidden=false;$('#hud').classList.remove('hasboss');$('#hud').classList.add('snipe');$('#touch').hidden=true;$('#snipeTouch').hidden=!I.touch;hudCache={};
 g.hintT=i===0?8:0;g.m.tut=i===0;
}
function snipeAimWorld(g){const v=snipeVS(g);return{x:(g.scope.x-W/2)/v+g.cam.x+g.sway.x/(v*ZOOM),y:(g.scope.y-H/2)/v+g.cam.y+(g.sway.y-g.kick*34)/(v*ZOOM)}}
function snipeFire(){const g=G;if(!g||!g.snipe||mode!=='play'||g.winT>0||g.failT>0)return;if(g.introT>0){g.introT=Math.min(g.introT,.45);return}if(g.reload>0)return;if(g.ammo<=0){A.sfx('ui');return}
 g.ammo--;g.shots++;g.reload=boltTime();g.kick=1;shake(5);A.sfx('snipe');vib(30);
 const a=g.aim;let best=null,bs=1e9;
 const ray3=g.m.setup==='city'&&g.v3&&V3.cam;let rcrit=false;
 for(const e of g.en){if(e.dead)continue;let q;if(ray3){const h=snRayHit(g,e);q=h.q;if(q<1&&q<bs)rcrit=h.crit}else q=hyp(e.x-a.x,e.y-a.y)/(e.r+3);if(q<1&&q<bs){bs=q;best=e}}
 if(ray3&&best&&snBlocked(g,best.x,best.y,44+(best.zH||0))){best=null;burst(g,a.x,a.y,8,'#d8cbb4',140,.35,2);A.sfx('ric');txt(g,a.x,a.y-20,'WALL','#b9c8db');for(const e of g.en){if(!e.dead&&hyp(e.x-a.x,e.y-a.y)<240){e.alert=true;if(e.hvt)g.hvtRun=true}}return}
 for(const p of (g.prey||[])){if(p.dead)continue;const si=segInfo(p),q=segDist(a.x,a.y,si.hx,si.hy,si.tx,si.ty)/p.def.rr;if(q<1&&q<bs){bs=q;best=p}}
 for(const c of g.civs){if(c.safe)continue;const d=hyp(c.x-a.x,c.y-a.y),q=d/(c.r+2);if(q<1&&q<bs){bs=q;best=c}}
 const v=snipeVS(g),nx=(W/2-W/2)/v+g.cam.x,ny=(H-H/2)/v+g.cam.y+40;
 g.parts.push({x:a.x,y:a.y,x0:nx,y0:ny,vx:0,vy:0,life:.18,max:.18,k:'tracer'});
 g.parts.push({x:a.x,y:a.y,vx:0,vy:0,life:.14,max:.14,size:30,col:'#ffe0a0',k:'flash'});
 const alertR=(r)=>{for(const e of g.en){if(!e.dead&&hyp(e.x-a.x,e.y-a.y)<r){e.alert=true;if(e.hvt)g.hvtRun=true}}};
 if(best&&best.def){huntShot(best,a,bs);return}
 if(!best&&g.prey){for(const p of g.prey)if(!p.dead&&hyp(p.x-a.x,p.y-a.y)<240+p.def.hl)p.flee=true}
 if(!best){burst(g,a.x,a.y,6,'#b9c8db',120,.35,2);bubbles(g,a.x,a.y,6,6);if(rockHit(g.L,a.x,a.y,0))A.sfx('ric');alertR(200);txt(g,a.x,a.y-20,'MISS','#8eb1c7');return}
 if(best.sp){g.civHits++;A.sfx('hurt');txt(g,best.x,best.y-28,'FRIENDLY!','#5cf2a0');ring(g,best.x,best.y,40,'#5cf2a0',.4);best.stun=1.2;
  if(best.escort){best.hp=Math.max(0,best.hp-1);if(best.hp<=0){g.failReason='A turtle was hurt too badly.';g.failT=1.6;A.sfx('fail')}}
  else{g.P.inv=0;hurtPlayer(14)}return}
 const e=best;
 if(e.hull){A.sfx('ric');burst(g,a.x,a.y,10,'#ffd84a',220,.4,3);txt(g,a.x,a.y-24,'ARMORED','#b9c8db');alertR(260);return}
 if(e.shieldUp){A.sfx('ric');burst(g,a.x,a.y,10,'#7fc8ff',220,.4,3);ring(g,e.x,e.y,e.r+14,'#7fc8ff',.35);txt(g,a.x,a.y-24,'SHIELDED','#7fc8ff');alertR(240);return}
 g.hits++;const crit=ray3?rcrit:bs<.42;const dmg=10*stats().dmg*(1+.2*gl('heavy'))*(crit?2:1);const was=!e.dead;
 if(crit){txt(g,e.x,e.y-e.r-14,'CRITICAL','#ffd84a')}
 hitEnemy(e,dmg);burst(g,a.x,a.y,8,'#ffb25c',200,.4,3);
 if(was&&e.dead&&e.rank!==undefined)snRankKill(g,e);
 if(was&&e.dead&&e.snp)snpKill(g,e);
 if(was&&e.dead){if(e.hvt){objEvent('hvt');g.slowT=.9;txt(g,e.x,e.y-40,'TARGET DOWN','#ffd84a')}if(e.type==='node'){objEvent('engines');if(g.sub&&!g.en.some(n=>n.type==='node'&&!n.dead&&n.owner===g.sub)){const s=g.sub;s.hull=false;fxBoom(g,s.x,s.y,160,'#ffd27a');explode(s.x,s.y,140,0,false);s.dead=true}}if(crit)g.slowT=Math.max(g.slowT,.35)}
 alertR(e.dead?230:300);
 if(!e.hvt&&!g.hvtRun&&g.m.setup==='hvt'){g.hvtRun=true}
 if(g.hvtRun&&(g.m.setup==='hvt'||g.m.setup==='city')&&!g.hvtBanner&&g.en.some(o=>o.hvt&&!o.dead)){g.hvtBanner=true;g.banner=g.m.setup==='city'?'THE '+RANKS[g.m.top].n.toUpperCase()+' IS RUNNING':'THE OFFICER IS RUNNING';g.bannerT=1.8;A.sfx('alarm');for(const o of g.en)o.alert=true}
}
function txt(g,x,y,s,col){g.parts.push({x,y,vx:0,vy:-30,life:.9,max:.9,k:'txt',txt:s,col})}
function updSnipe(dt){const g=G;
 if(g.slowT>0){g.slowT-=dt;dt*=.3}
 g.t+=dt;
 if(g.failT>0){g.failT-=dt;updParts(dt);g.shake=Math.max(0,g.shake-dt*30);if(g.failT<=0)endMission(false);return}
 if(g.winT>0){g.winT-=dt;updParts(dt);updRadio(dt);g.shake=Math.max(0,g.shake-dt*30);if(g.winT<=0)endMission(true);return}
 if(g.m.setup==='city'){const L=g.L;g.perch={x:L.w/2+(g.aim.x-L.w/2)*.55,z:L.h+g.perchZ};if(g.introT>0){g.introT-=dt;g.scope.x=W/2;g.scope.y=H/2;const P=g.P;P.x=g.perch.x;P.y=g.perch.z;P.z=g.perchY-80;P.vx=P.vy=0;P.ang=Math.atan2(g.aim.y-P.y,g.aim.x-P.x);if(g.introT<=0){P.z=0;P.y=L.h+170;g.hintT=g.idx===0?8:0}}}
 const k=I.keys;let mx=0,my=0;if(!(g.introT>0)){if(k.KeyA||k.ArrowLeft)mx--;if(k.KeyD||k.ArrowRight)mx++;if(k.KeyW||k.ArrowUp)my--;if(k.KeyS||k.ArrowDown)my++;
 if(mx||my){g.scope.x+=mx*520*dt;g.scope.y+=my*520*dt;I.mouseAim=false}
 else if(I.mouseAim&&!I.touch){g.scope.x=I.mx;g.scope.y=I.my}}
 g.scope.x=clamp(g.scope.x,0,W);g.scope.y=clamp(g.scope.y,0,H);
 const v=snipeVS(g),ex=W*.13,ey=H*.13;let px=0,py=0;
 if(g.scope.x<ex)px=-(1-g.scope.x/ex);else if(g.scope.x>W-ex)px=(g.scope.x-(W-ex))/ex;
 if(g.scope.y<ey)py=-(1-g.scope.y/ey);else if(g.scope.y>H-ey)py=(g.scope.y-(H-ey))/ey;
 g.cam.x+=px*620*dt/v;g.cam.y+=py*620*dt/v;clampSnipeCam(g);
 const want=(k.ShiftLeft||k.ShiftRight||k.Space||I.rmouse||I.steady);
 if(want&&g.breath>0&&!g.breathLock){g.breathing=true;g.breath=Math.max(0,g.breath-dt/3.2);if(g.breath<=0){g.breathLock=true}}else{g.breathing=false;g.breath=Math.min(1,g.breath+dt/4.5);if(g.breath>.35)g.breathLock=false}
 const amp=(g.breathing?.6:6.2)*(g.breathLock?1.6:1)*DIFF[S.set.diff].dmg**.4*(1-.25*gl('stab')),t=g.t;
 g.sway.x=(Math.sin(t*.78)+.42*Math.sin(t*1.9+1))*amp;g.sway.y=(Math.cos(t*.95)+.38*Math.sin(t*2.2))*amp*.8;
 g.kick=Math.max(0,g.kick-dt*3);g.reload=Math.max(0,g.reload-dt);if(g.snpT)thermTick(g,dt);
 g.aim=snipeAimWorld(g);
 if(!(g.introT>0))g.P.x=clamp(g.cam.x,60,g.L.w-60);
 if(ally('kip')&&g.P.shield<=0){g.P.shieldT-=dt;if(g.P.shieldT<=0){g.P.shield=1;A.sfx('shield')}}
 g.P.inv=Math.max(0,g.P.inv-dt);g.P.hurtFlash=Math.max(0,g.P.hurtFlash-dt);
 for(const e of g.en.slice())if(!e.dead)updSnipeEnemy(e,dt);
 g.en=g.en.filter(e=>!e.dead);
 for(const c of g.civs)updCiv(c,dt);
 g.civs=g.civs.filter(c=>!(c.safe&&c.st>1.2));
 if(g.m.setup==='escort'){g.eelT-=dt;const hunters=g.en.filter(e=>e.type==='eel').length;if(g.eelT<=0&&hunters<3&&g.civs.some(c=>c.escort&&!c.safe)){g.eelT=rnd(5,7);const tg=g.civs.filter(c=>c.escort&&!c.safe)[0];const top=Math.random()<.5;const x=clamp(tg.x+rnd(80,420),80,g.L.w-80),y=top?40:g.L.h-40;g.en.push(mkEnemy('eel',x,y,{hunter:true,alert:true}));bubbles(g,x,y,8,10)}}
 if(g.hunt)updHunt(dt);
 if(g.sub&&!g.sub.dead&&g.sub.x>g.L.w-150&&g.failT<=0){g.failReason='The Tidebreaker escaped.';g.failT=1.6;A.sfx('fail')}
 for(let i=g.pk.length-1;i>=0;i--){const p=g.pk[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*2;p.vy*=1-dt*2;if(p.t>.7){if(p.type==='scrap'){const val=Math.round(p.val*(ally('volt')?1.2:1));g.scrap+=val}else g.P.hp=Math.min(g.P.max,g.P.hp+p.val*.5);g.pk.splice(i,1);A.sfx('pick')}}
 updBullets(dt);
 if(g.hunt){if(g.ammo<=0&&g.reload<=0&&g.winT<=0){g.noAmmoT+=dt;if(g.noAmmoT>1.5){g.winT=.6;g.endReason='Out of rounds.'}}}
 else if(g.ammo<=0&&g.reload<=0&&!g.objs.every(o=>o.have>=o.n)){g.noAmmoT+=dt;if(g.noAmmoT>1.2&&g.failT<=0){g.failReason='Out of rounds.';g.failT=1.4;A.sfx('fail')}}
 checkStage();updParts(dt);updAmbient(g,dt);updRadio(dt);g.shake=Math.max(0,g.shake-dt*30);
 if(g.bannerT>0)g.bannerT-=dt;if(g.hintT>0)g.hintT-=dt;
}
function updCiv(c,dt){const g=G;c.ph+=dt;if(c.stun>0){c.stun-=dt;c.vx*=.9;c.vy*=.9}
 else if(c.safe){c.st+=dt;c.vx=40;c.vy=-20}
 else if(c.escort){let tx=1,ty=Math.sin(c.ph*.5)*.35;const l=hyp(tx,ty);steer(c,tx/l,ty/l,c.spd,dt,2);if(c.x>g.L.w-110){c.safe=true;c.st=0;objEvent('escort');A.sfx('rescue');ring(g,c.x,c.y,50,'#5cf2a0',.5);txt(g,c.x,c.y-30,'SAFE','#5cf2a0')}}
 else{const w=c.wp[c.wpi],dx=w.x-c.x,dy=w.y-c.y,d=hyp(dx,dy);if(d<20)c.wpi=(c.wpi+1)%c.wp.length;else steer(c,dx/d,dy/d,45,dt,2)}
 c.x+=c.vx*dt;c.y+=c.vy*dt;if(!c.safe)pushOut(g.L,c,c.r);if(hyp(c.vx,c.vy)>3)c.ang=Math.atan2(c.vy,c.vx)}
function updSnipeEnemy(e,dt){if(e.snp){snpTick(e,dt);return}const g=G,P=g.P;e.t+=dt;e.flash=Math.max(0,e.flash-dt);
 if(e.owner){e.x=e.owner.x+e.ox;e.y=e.owner.y+e.oy;if(e.owner.dead){killEnemy(e)}return}
 if(e.stun>0){e.stun-=dt;e.vx*=.9;e.vy*=.9;e.x+=e.vx*dt;e.y+=e.vy*dt;return}
 const fr=FR(),alert=e.alert;
 const shootNest=(dmg,cd)=>{e.cd-=dt;if(e.cd<=0){const ang=Math.atan2(P.y-e.y,P.x-e.x)+rnd(-.05,.05);eShot(e,ang,300,dmg,{col:'#ff5a7a',life:8});g.bl[g.bl.length-1].nest=true;e.cd=cd*fr*rnd(.85,1.2);ring(g,e.x,e.y,e.r+10,'#ff5a7a',.25)}};
 switch(e.type){
  case'drone':case'trooper':case'eel':{
   if(e.follow){const s=e.follow;if(s.dead){e.follow=null;e.alert=true;e.wp=makeWp(g,e,250);e.wpi=0}else{const tx=s.x+Math.cos(g.t*.8+e.orb)*120,ty=s.y+Math.sin(g.t*.8+e.orb)*95,dx=tx-e.x,dy=ty-e.y,d=hyp(dx,dy)||1;steer(e,dx/d,dy/d,Math.min(160,d*2),dt,3);e.ang=Math.atan2(e.vy,e.vx);break}}
   if(e.hunter){const tg=g.civs.filter(c=>c.escort&&!c.safe).sort((a,b)=>hyp(a.x-e.x,a.y-e.y)-hyp(b.x-e.x,b.y-e.y))[0];
    if(!tg){steer(e,0,-1,90,dt);break}
    const dx=tg.x-e.x,dy=tg.y-e.y,d=hyp(dx,dy)||1;e.cd-=dt;
    if(e.cd>0){steer(e,-dx/d,-dy/d,90,dt,2)}else steer(e,dx/d,dy/d,95+Math.sin(e.t*4)*20,dt,3);
    e.ang=Math.atan2(e.vy,e.vx);
    if(d<e.r+tg.r&&e.cd<=0){tg.hp--;e.cd=2.5;A.sfx('hurt');ring(g,tg.x,tg.y,36,'#ff3d6e',.4);txt(g,tg.x,tg.y-28,'BITTEN','#ff5a7a');if(tg.hp<=0&&g.failT<=0){g.failReason='The eels caught a turtle.';g.failT=1.6;A.sfx('fail');burst(g,tg.x,tg.y,14,'#8fd18a',160,.5,3)}}
    break}
   if(e.hvt&&g.hvtRun&&g.ext){const dx=g.ext.x-e.x,dy=g.ext.y-e.y,d=hyp(dx,dy)||1;steer(e,dx/d,dy/d,78,dt,3);e.ang=Math.atan2(dy,dx);if(d<g.ext.r&&g.failT<=0){g.failReason='The officer escaped.';g.failT=1.6;A.sfx('fail')}break}
   if(e.pause>0){e.pause-=dt;steer(e,0,0,0,dt,2)}
   else{const w=e.wp[e.wpi%e.wp.length],dx=w.x-e.x,dy=w.y-e.y,d=hyp(dx,dy)||1;const sp=ET[e.type].spd*(alert?.9:.42);if(d<24){e.wpi=alert?rint(0,e.wp.length-1):e.wpi+1;e.pause=alert?rnd(0,.3):rnd(.8,2.2)}else steer(e,dx/d,dy/d,sp,dt,2.5)}
   e.ang=e.type==='trooper'&&alert?Math.atan2(P.y-e.y,P.x-e.x):(hyp(e.vx,e.vy)>5?Math.atan2(e.vy,e.vx):e.ang);
   if(alert&&e.type==='trooper')shootNest(7,2.8);
   break}
  case'turret':{const tgt=alert?Math.atan2(P.y-e.y,P.x-e.x):Math.sin(e.t*.5+e.seed)*1.2+Math.PI/2;e.ang+=angDiff(e.ang,tgt)*Math.min(1,dt*2);if(alert)shootNest(8,3.4);return}
  case'mine':e.y+=Math.sin(e.t*1.5+e.seed)*6*dt;if(e.st==='arm'){e.stT-=dt;if(e.stT<=0)killEnemy(e)}return;
  case'pylon':e.ang+=dt;e.sT-=dt;if(e.sT<=0){e.shieldUp=!e.shieldUp;e.sT=e.shieldUp?rnd(3.2,4.4):2.4;if(!e.shieldUp)ring(g,e.x,e.y,e.r+16,'#7fc8ff',.4)}return;
  case'vex':{if(!e.hull)return;e.x+=g.L.w/78*dt;e.y=e.base+Math.sin(g.t*.45)*60;e.ang=Math.atan2(Math.cos(g.t*.45)*27,g.L.w/78);if(Math.random()<.3)bubbles(g,e.x-60,e.y,1,8);return}
  default:return}
 e.x+=e.vx*dt;e.y+=e.vy*dt;pushOut(g.L,e,e.r)}
function renderSnipe(g){if(g.v3){v3Frame(g);v3ScopeOverlay(g);return}const save=VS,v=snipeVS(g);
 VS=v;render(g);
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.fillStyle='rgba(0,6,14,.4)';cx.fillRect(0,0,W,H);
 drawIndicators(g);
 const R=Math.max(4,scopeR()*Math.pow(snIntroK(g),2)),sx=g.scope.x,sy=g.scope.y;
 cx.save();cx.beginPath();cx.arc(sx,sy,R,0,TAU);cx.clip();
 const cs={x:g.cam.x,y:g.cam.y};VS=v*ZOOM;g.cam.x=g.aim.x;g.cam.y=g.aim.y;g.scopePass=true;g.screenOff={x:sx-W/2,y:sy-H/2};
 render(g);
 cx.setTransform(DPR,0,0,DPR,0,0);cx.translate(sx,sy);cx.scale(VS,VS);cx.translate(-g.cam.x,-g.cam.y);
 const t=g.t;cx.lineWidth=2/VS*1.4;cx.font=`700 ${11/VS*1.6}px "Oxanium",monospace`;cx.textAlign='center';
 const bracket=(x,y,r,col)=>{const s=r*.45;cx.strokeStyle=col;cx.beginPath();for(const[ax,ay]of[[-1,-1],[1,-1],[1,1],[-1,1]]){cx.moveTo(x+ax*r,y+ay*(r-s));cx.lineTo(x+ax*r,y+ay*r);cx.lineTo(x+ax*(r-s),y+ay*r)}cx.stroke()};
 for(const e of g.en){if(e.dead||hyp(e.x-g.cam.x,e.y-g.cam.y)>R/VS+80)continue;
  if(e.rank!==undefined){const col=e.alert?'#ff3d6e':rankCol(e.rank);bracket(e.x,e.y,e.r+8,col);cx.fillStyle=col;cx.fillText((e.hvt?'★ ':'')+RANKS[e.rank].n.toUpperCase()+' · '+money(RANKS[e.rank].cash),e.x,e.y-e.r-16);continue}
  if(e.hvt){bracket(e.x,e.y,e.r+10,'#ffd84a');cx.fillStyle='#ffd84a';cx.beginPath();const hy=e.y-e.r-20;cx.moveTo(e.x,hy-7);cx.lineTo(e.x+6,hy);cx.lineTo(e.x,hy+7);cx.lineTo(e.x-6,hy);cx.fill();cx.fillText('OFFICER',e.x,hy-12);continue}
  if(e.hull){cx.fillStyle='#b9c8db';cx.fillText('ARMORED HULL',e.x,e.y-e.r-26);continue}
  if(e.type==='mine'){bracket(e.x,e.y,e.r+8,'rgba(255,216,74,.7)');continue}
  if(e.shieldUp){cx.fillStyle='#7fc8ff';cx.fillText('SHIELD UP',e.x,e.y-e.r-26);continue}
  bracket(e.x,e.y,e.r+8,e.alert?'#ff3d6e':'rgba(255,90,122,.65)');if(e.alert){cx.fillStyle='#ff3d6e';cx.fillText('ALERT',e.x,e.y-e.r-16)}}
 for(const p of (g.prey||[])){if(p.dead||hyp(p.x-g.cam.x,p.y-g.cam.y)>R/VS+p.def.hl+60)continue;const big=p.def.value>=150000;cx.fillStyle=p.flee?'#ff8aa0':big?'#ffd84a':'#5cf2a0';cx.fillText(p.def.name+' · '+money(p.def.value),p.x,p.y-p.def.rr-18);if(p.flee)cx.fillText('WOUNDED · FLEEING',p.x,p.y+p.def.rr+26)}
 for(const c of g.civs){if(c.safe||hyp(c.x-g.cam.x,c.y-g.cam.y)>R/VS+80)continue;cx.strokeStyle='rgba(92,242,160,.8)';cx.beginPath();cx.arc(c.x,c.y,c.r+8,0,TAU);cx.stroke();cx.fillStyle='#5cf2a0';cx.fillText(c.escort?'TURTLE '+'♥'.repeat(c.hp):'FRIENDLY',c.x,c.y-c.r-14)}
 g.cam.x=cs.x;g.cam.y=cs.y;g.scopePass=false;g.screenOff=null;VS=v;
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;
 let gr=cx.createRadialGradient(sx,sy,R*.7,sx,sy,R);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');cx.fillStyle=gr;cx.fillRect(sx-R,sy-R,R*2,R*2);
 cx.globalCompositeOperation='lighter';gr=cx.createLinearGradient(sx-R,sy-R,sx,sy);gr.addColorStop(0,'rgba(150,230,255,.12)');gr.addColorStop(1,'rgba(150,230,255,0)');cx.fillStyle=gr;cx.beginPath();cx.ellipse(sx-R*.35,sy-R*.4,R*.5,R*.28,-.7,0,TAU);cx.fill();cx.globalCompositeOperation='source-over';
 const rc=g.reload>0?'rgba(255,138,31,.85)':'rgba(255,61,110,.95)';
 cx.strokeStyle='rgba(5,15,25,.9)';cx.lineWidth=3;cx.beginPath();cx.moveTo(sx-R,sy);cx.lineTo(sx-14,sy);cx.moveTo(sx+14,sy);cx.lineTo(sx+R,sy);cx.moveTo(sx,sy-R);cx.lineTo(sx,sy-14);cx.moveTo(sx,sy+14);cx.lineTo(sx,sy+R);cx.stroke();
 cx.strokeStyle='rgba(5,15,25,.95)';cx.lineWidth=7;cx.beginPath();cx.moveTo(sx-R,sy);cx.lineTo(sx-R*.55,sy);cx.moveTo(sx+R*.55,sy);cx.lineTo(sx+R,sy);cx.moveTo(sx,sy+R*.55);cx.lineTo(sx,sy+R);cx.stroke();
 cx.fillStyle='rgba(5,15,25,.9)';for(let i=1;i<=4;i++){const d=i*R*.11;for(const[ax,ay]of[[1,0],[-1,0],[0,1],[0,-1]]){cx.beginPath();cx.arc(sx+ax*d,sy+ay*d,1.8,0,TAU);cx.fill()}}
 cx.strokeStyle=rc;cx.lineWidth=1.5;cx.beginPath();cx.arc(sx,sy,6,0,TAU);cx.stroke();cx.fillStyle=rc;cx.beginPath();cx.arc(sx,sy,1.8,0,TAU);cx.fill();
 cx.restore();
 cx.lineWidth=10;cx.strokeStyle='#050d16';cx.beginPath();cx.arc(sx,sy,R+4,0,TAU);cx.stroke();cx.lineWidth=1.5;cx.strokeStyle='rgba(63,240,255,.6)';cx.beginPath();cx.arc(sx,sy,R+10,0,TAU);cx.stroke();
 cx.globalCompositeOperation='lighter';cx.lineWidth=1.5;cx.strokeStyle='rgba(255,60,90,.35)';cx.beginPath();cx.arc(sx-1.5,sy,R+1,0,TAU);cx.stroke();cx.strokeStyle='rgba(60,200,255,.35)';cx.beginPath();cx.arc(sx+1.5,sy,R+1,0,TAU);cx.stroke();cx.globalCompositeOperation='source-over';
 cx.strokeStyle='rgba(230,245,255,.5)';cx.lineWidth=1;cx.beginPath();for(let i=0;i<72;i++){const an=i*TAU/72,l=i%6?3:7;cx.moveTo(sx+Math.cos(an)*(R+1),sy+Math.sin(an)*(R+1));cx.lineTo(sx+Math.cos(an)*(R+1+l),sy+Math.sin(an)*(R+1+l))}cx.stroke();
 cx.lineCap='round';cx.lineWidth=4;cx.strokeStyle='rgba(63,240,255,.2)';cx.beginPath();cx.arc(sx,sy,R+18,Math.PI*.65,Math.PI*1.35);cx.stroke();
 cx.strokeStyle=g.breathLock?'#ff3d6e':'#3ff0ff';cx.beginPath();cx.arc(sx,sy,R+18,Math.PI*1.35-Math.PI*.7*g.breath,Math.PI*1.35);cx.stroke();
 if(g.reload>0){const k=1-g.reload/(boltTime());cx.strokeStyle='rgba(255,138,31,.25)';cx.beginPath();cx.arc(sx,sy,R+18,-Math.PI*.35,Math.PI*.35);cx.stroke();cx.strokeStyle='#ff8a1f';cx.beginPath();cx.arc(sx,sy,R+18,-Math.PI*.35,-Math.PI*.35+Math.PI*.7*k);cx.stroke()}
 cx.lineCap='butt';cx.font='700 12px "Oxanium",monospace';cx.textAlign='center';cx.fillStyle='rgba(230,245,255,.85)';
 const dist=Math.round(hyp(g.P.x-g.aim.x,g.P.y-g.aim.y)/8);
 cx.fillText(`RANGE ${dist} m · ×${ZOOM.toFixed(1)}`,sx,sy+R+34);
 cx.fillStyle=g.ammo>0?'#ffd84a':'#ff3d6e';cx.fillText(g.reload>0?'CHAMBERING…':(g.ammo>0?'READY':'NO ROUNDS'),sx,sy-R-24);
 VS=save}
function endSnipe(win){if(!G)return;if(G.hunt)return endHunt();const g=G;if(g.payoutPosted)return;g.payoutPosted=true;mode='over';const m=SM[g.idx],first=!S.scleared[m.id],diff=DIFF[S.set.diff];
 const acc=g.shots?Math.round(g.hits/g.shots*100):0,stars=win?(acc>=80&&!g.civHits&&!g.chainBroke?3:acc>=50?2:1):0;let lines=[],unl=[];
 const col=rewardAmount(g.scrap,diff.scrap*(win?(first?1:ECON.replayCollected):ECON.failCollected));
 const cash=rewardAmount(g.cashE||0,diff.scrap*(win?1:.5));if(cash>0){S.cash=(S.cash||0)+cash;S.stats.cash=(S.stats.cash||0)+cash}
 if(win){const rew=Math.round((first?m.reward:m.reward*ECON.replayReward)*diff.scrap),bonus=stars===3&&(S.sstars[m.id]||0)<3?Math.round(m.reward*ECON.marksman):0;lines=[['Mission reward'+(first?'':' (replay)'),rew],[first?'Scrap collected':'Scrap collected (replay, half)',col]];if(bonus)lines.push(['Marksman bonus',bonus]);const tot=rew+col+bonus;lines.push(['Total scrap',tot]);S.scrap+=tot;
  S.scleared[m.id]=true;S.sstars[m.id]=Math.max(S.sstars[m.id]||0,stars);
  if(first&&g.idx===0)unl.push('New weapon: Sniper rifle in every mission (R key or SCOPE button)');
  if(first&&g.idx+1<SM.length)unl.push(`Unlocked: Sniper ${g.idx+2} · ${SM[g.idx+1].name} · ${SM[g.idx+1].site}`)}
 else{S.scrap+=col;lines=[['Scrap recovered (half)',col]]}
 try{thermClear()}catch(_){}retResult(g,win,first);persist();$('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;showOnly('#debrief');
 const st='★'.repeat(stars)+'☆'.repeat(3-stars);
 const ranks=Object.keys(g.byRank||{}).map(Number).sort((a,b)=>b-a).map(r=>`${g.byRank[r]}× ${RANKS[r].n}`).join(', ');
 $('#debrief').innerHTML=`<div class="sheet"><div class="eyebrow">Sniper ${g.idx+1} · ${esc(m.site||m.name)} · ${fmtT(g.t)}</div><h2 class="${win?'good':'bad'}">${win?'Target zone clear':'Mission failed'}</h2>
 ${win?`<div class="stars" aria-label="${stars} of 3 stars">${st}</div>`:`<p>${esc(g.failReason||'MerfShark\'s position was overrun.')} Steady your aim before each shot: misses near the commander send him running.</p>`}
 <div class="ledger">${lines.map(([k,v],i)=>`<span class="${i===lines.length-1&&win?'tot':''}">${esc(k)}</span><span class="v ${i===lines.length-1&&win?'tot':''}">+${v}</span>`).join('')}${cash?`<span>Bounty cash${win?'':' (half)'}</span><span class="v" style="color:#5cf2a0">+${esc(money(cash))}</span>`:''}<span>Accuracy</span><span class="v">${acc}% (${g.hits}/${g.shots})</span><span>Best chain</span><span class="v">${g.bestChain||0}</span>${ranks?`<span>Eliminated</span><span class="v">${esc(ranks)}</span>`:''}</div>
 ${unl.map(u=>`<div class="unlock">${esc(u)}</div>`).join('')}
 <div class="actions">${win?(g.idx+1<SM.length?`<button class="btn" data-act="hub-sniper">Base</button><button class="btn primary" data-snext="${g.idx+1}">Next city</button>`:`<button class="btn primary" data-act="hub-sniper">Return to base</button>`):`<button class="btn" data-act="hub-sniper">Base</button><button class="btn primary" data-sstart="${g.idx}">Retry</button>`}</div></div>`;
 setTimeout(()=>{const b=$('#debrief .btn.primary');b&&b.focus({preventScroll:true})},50)}
function snipeCtrlHelp(){return I.touch?'Drag anywhere: move the scope (edges pan the view)<br>FIRE: take the shot<br>STEADY: hold to calm the current sway<br>Rank tags show what each target is worth':'Mouse or <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>: move the scope · screen edges pan<br>Click or <kbd>F</kbd>: fire<br>Hold <kbd>Shift</kbd>, <kbd>Space</kbd> or right-click: steady aim<br><kbd>Esc</kbd>: pause'}
function showSnipeBrief(i){const m=SM[i];showOnly('#brief');const rs=[...new Set([...m.guards,m.top])].sort((a,b)=>a-b);
 $('#brief').innerHTML=`<div class="sheet"><div class="eyebrow">Sniper Ops · City S${i+1} · ${esc(m.site)}</div><h2>${esc(m.name)}</h2><p>${esc(m.brief)}</p>
 <ul class="objlist">${m.obj.map(o=>`<li>${esc(o.label)}${o.n>1?' ×'+o.n:''}</li>`).join('')}<li>Bonus: take targets lowest rank first to keep the CHAIN (cash ×1.25 per step)</li></ul>
 <div class="ledger">${rs.map(r=>`<span>${esc(RANKS[r].n)}${r===m.top?' · commander':''}</span><span class="v">${esc(money(RANKS[r].cash))}</span>`).join('')}</div>
 <div class="ctrlhelp">${snipeCtrlHelp()}</div>
 <div class="row mono" style="font-size:.8rem;color:var(--muted)"><span>Rounds: ${m.ammo}</span><span>Difficulty: ${DIFF[S.set.diff].name}</span><span>Reward: ${S.scleared[m.id]?Math.round(m.reward*.4)+' (replay)':m.reward} scrap + bounty cash</span></div>
 <div class="actions"><button class="btn ghost" data-act="hub-sniper">Back</button><button class="btn primary" data-sstart="${i}">Take position</button></div></div>`;
 setTimeout(()=>{const b=$('#brief [data-sstart]');b&&b.focus({preventScroll:true})},50)}
function sniperTab(){return`<p style="margin:0;color:var(--muted)">City sniping. Climb Iron Fang's chain of command one city at a time, from privates to the general. Every rank pays more bounty cash, and taking targets lowest rank first builds a chain bonus. Three stars need 80% accuracy and an unbroken chain.</p>
 <div class="mgrid">${SM.map((m,i)=>{const u=sUnlocked(i),c=S.scleared[m.id],nx=u&&!c;return`<button class="mcard sniper ${c?'done':''} ${nx?'next':''}" data-sm="${i}" ${u?'':'disabled'}><span class="num">S${i+1}</span><span class="nm">${esc(m.name)}</span><span class="st">${esc(m.site)} · ${esc(RANKS[m.top].n)}<br>${!u?'Locked':c?'<b class="stars sm">'+'★'.repeat(S.sstars[m.id]||0)+'☆'.repeat(3-(S.sstars[m.id]||0))+'</b>':'Ready · '+m.ammo+' rounds'}</span></button>`}).join('')}</div>
 <div class="card"><div class="row"><h4>Hunting Grounds</h4><span class="tagpill ${hasRifle()?'on':'lock'}">${hasRifle()?'Open':'Clear S1'}</span></div><p>Hunt wild animals worth $10,000 to $750,000 each. Every animal is worth more than the last. Spend the cash on rifle gear.</p><div class="row"><button class="btn sm ${hasRifle()?'primary':''}" data-act="hub-hunt" ${hasRifle()?'':'disabled'}>Go hunting</button></div></div>
 <div class="card"><div class="row"><h4>Sniper rifle</h4><span class="tagpill ${hasRifle()?'on':'lock'}">${hasRifle()?'Unlocked':'Clear S1'}</span></div><p>Swap to the rifle in any mission with <b style="color:var(--foam)">R</b> or the SCOPE button. Slow, piercing shots that hit five times harder, with a laser sight. You move a little slower while it is out.</p></div>`}

