/* ================= game state ================= */
let G=null,scene=null,mode='menu';
const lookSens=()=>[.6,1,1.45,2][S.set.sens??1]||1;
const INPUT_RESET=[];function resetInput(){try{I.keys={};I.mdown=false;I.rmouse=false;I.fire=false;I.steady=false;if(G&&G.P)G.P.fireHeld59=false;for(const f of INPUT_RESET)try{f()}catch(_){}}catch(_){}}
const MOB=matchMedia('(pointer: coarse)').matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const I={keys:{},mx:0,my:0,mouseAim:false,mdown:false,fire:false,stick:{id:null,bx:0,by:0,x:0,y:0,on:false},touch:matchMedia('(pointer: coarse)').matches};

function newWorld(m,demo){MKSKIN=m&&m.skin||null;
 const L=genLevel(m);
 const w={m,L,demo,t:0,en:[],bl:[],pk:[],cages:[],pods:[],parts:[],ext:null,cam:{x:L.start.x,y:L.start.y},shake:0,
  P:{x:L.start.x,y:L.start.y,vx:0,vy:0,ang:0,r:20,hp:100,max:100,fireCd:0,dash:0,dashCd:0,sonarCd:0,inv:0,shield:0,shieldT:0,frenzy:0,meter:0,swim:0,st:stats(),hurtFlash:0},
  stage:0,objs:[],scrap:0,kills:0,intelFound:[],dmgTaken:0,radioQ:[],radioT:0,radioCur:null,boss:null,winT:0,failT:0,bannerT:0,banner:'',reinf:1.5,waveT:0,survT:0,bossPhase2:false,pingT:0,hintT:demo?0:7,
  echo:{x:L.start.x,y:L.start.y,cd:0,ang:0}};
 w.P.max=w.P.hp=w.P.st.max;retApply(w);
 return w;
}

/* the cage door goes on the side with the longest clear run-out (ties: towards the map centre) */
function cageDoorDir(g,x,y){const L=g.L;let best=Math.PI/2,bs=-1;for(let i=0;i<4;i++){const a=i*Math.PI/2,c=Math.cos(a),s=Math.sin(a);let f=0;for(let d=CAGE_H+20;d<=CAGE_H+260;d+=20){if(solidHit(L,x+c*d,y+s*d,18))break;f++}
 const sc=f+((L.w/2-x)*c+(L.h/2-y)*s)/(L.w+L.h)*.9;if(sc>bs){bs=sc;best=a}}return best}
/* freed animal: turn to the door, walk out through the opening, then run off (away from the player), steering round
   rocks, walls, water, carved stone and cages; it never passes through bars */
function cageEscape(g,c,dt){const L=g.L,dir=c.dir??Math.PI/2,dx=Math.cos(dir),dy=Math.sin(dir);
 if(c.ax===undefined){c.ax=c.x;c.ay=c.y;c.ra=dir;c.rs=0;c.ph2=0}
 if(c.ph2===0){c.rs=Math.min(150,c.rs+dt*260);const ex=c.x+dx*(CAGE_H+30),ey=c.y+dy*(CAGE_H+30),tx=ex-c.ax,ty=ey-c.ay,tl=hyp(tx,ty);const st=Math.min(tl,c.rs*dt);
  c.ra=dir;if(tl>1){c.ax+=tx/tl*st;c.ay+=ty/tl*st}if(tl<=st+.5){c.ph2=1;const aw=Math.atan2(c.ay-g.P.y,c.ax-g.P.x);c.want=Math.abs(angDiff(aw,dir))<1.6?aw:dir}return}
 c.rs=Math.min(330,c.rs+dt*420);const o=c.mv||(c.mv={});o.x=c.ax;o.y=c.ay;const v=avoidDir(L,o,Math.cos(c.want),Math.sin(c.want),14)||[Math.cos(c.want),Math.sin(c.want)];
 const wa=Math.atan2(v[1],v[0]);c.ra+=clamp(angDiff(c.ra,wa),-5*dt,5*dt);const nx=c.ax+Math.cos(c.ra)*c.rs*dt,ny=c.ay+Math.sin(c.ra)*c.rs*dt;
 if(solidHit(L,nx,ny,14)){c.want+=(o.avS||1)*1.1;o.avT=0;c.rs*=.5}else{c.ax=nx;c.ay=ny}}
function findSpot(g,minP,clr,tries){tries=tries||250;const L=g.L;
 for(let i=0;i<tries;i++){const x=rnd(90,L.w-90),y=rnd(90,L.h-90);
  if(hyp(x-g.P.x,y-g.P.y)<minP)continue;
  // Keep objective and patrol spawns on the connected street network.
  if(g.m?.city98&&(y<270||y>L.h-238-(clr||0)||L.urb?.bld.some(b=>x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1)))continue;
  if(L.rocks.some(k=>hyp(k.x-x,k.y-y)<k.cr+clr))continue;if(L.decks&&deckHitZ(L,x,y,clr,0))continue;if(L.carve&&!carveOK(L,x,y,Math.min(clr,60)))continue;if(L.carve){const q=carveRoomAt(L,x,y,0),Z=L.carve.def.puzzle;if(q&&(q.maze||q.sealed||/arm$/.test(q.id)||(Z&&q.id===Z.room)))continue}
  /* 151.0.1: nothing may spawn inside the ice wall (an3) */if(g.m?.iceWall&&Math.abs(x-L.w*g.m.iceWall)<ICE_T+clr+20)continue;
  if(g.cages.some(c=>hyp(c.x-x,c.y-y)<clr+60))continue;
  if(g.pods.some(c=>hyp(c.x-x,c.y-y)<clr+60))continue;
  if(g.en.some(e=>e.stat&&hyp(e.x-x,e.y-y)<clr+e.r+40))continue;
  if(g.ext&&hyp(g.ext.x-x,g.ext.y-y)<clr+120)continue;
  return{x,y}}
 return minP>100?findSpot(g,minP*.6,clr,tries):{x:L.w/2,y:L.h/2}}
function farSpot(g,clr){let best=null,bd=-1;for(let i=0;i<40;i++){const s=findSpot(g,0,clr,60);const d=hyp(s.x-g.P.x,s.y-g.P.y);if(d>bd){bd=d;best=s}}return best}
function cornerSpot(g,clr){const L=g.L;const cs=[[90,90],[L.w-90,90],[90,L.h-90],[L.w-90,L.h-90]].filter(c=>hyp(c[0]-g.P.x,c[1]-g.P.y)>500);const c=cs[Math.floor(Math.random()*cs.length)]||[L.w-90,90];
 for(let i=0;i<200;i++){const x=clamp(c[0]+rnd(-260,260),60,L.w-60),y=clamp(c[1]+rnd(-200,200),60,L.h-(g.m?.city98?258:60));if(!rockHit(L,x,y,clr))return{x,y}}return{x:c[0],y:Math.min(c[1],L.h-(g.m?.city98?258:60))}}

let MKSKIN=null;
function mkEnemy(type,x,y,extra){const d=ET[type],hm=DIFF[S.set.diff].hp*(d.boss?(S.set.diff===0?.9:S.set.diff===2?.96:1):1);
 return Object.assign({type,x,y,vx:0,vy:0,r:d.r,hp:d.hp*hm,max:d.hp*hm,cd:rnd(.6,2.2),t:0,st:'idle',stT:0,stun:0,flash:0,ang:rnd(0,TAU),aggro:false,seed:rnd(0,10),stat:!!d.stat,obj:!!d.obj,boss:!!d.boss,dead:false,skin:(MKSKIN&&MKSKIN[type])||''},extra||{})}

function startMission(idx){resetInput();if(M[idx].kind==='Build'){startBuild(idx);return}if(M[idx].kind==='Launch'){startLaunch(idx);return}$('#mg').hidden=true;
 const m=M[idx];A.init();A.resume();
 G=newWorld(m,false);G.idx=idx;
 const g=G;
 for(const [type,n] of Object.entries(m.spawn||{})){for(let i=0;i<n;i++){const s=findSpot(g,type==='mine'?350:520,40);g.en.push(mkEnemy(type,s.x,s.y))}}
 if(m.secret&&!S.intel.includes(m.secret)){const s=cornerSpot(g,30);g.pods.push({x:s.x,y:s.y,id:m.secret,secret:true,got:false,ph:rnd(0,TAU)})}
 setupStage(0);guard('caches',()=>cacheSetup(g));guard('physics65plan',()=>phys65Plan(g));if(g.L.urb)guard('interiors190',()=>rooms190(g));
 queueRadio(m.radio.start);
 mode='play';showOnly(null);$('#hud').hidden=false;$('#touch').hidden=!I.touch;$('#snipeTouch').hidden=true;$('#hud').classList.remove('snipe');
 $('#hud').classList.toggle('hasboss',m.kind==='Boss');
 hudCache={};refreshTouchButtons();
 if(m.kind==='Boss'){A.sfx('alarm')}
}
function setupStage(i){const g=G,m=g.m;g.stage=i;g.objs=m.stages[i].map(o=>Object.assign({have:0,n:1},o));
 for(const o of g.objs){
  if(o.t==='rescue'){for(let k=0;k<o.n;k++){const s=findSpot(g,480,62);g.cages.push({x:s.x,y:s.y,hp:6,open:false,rescued:false,sp:m.sp||SPECIES[m.id]||'fish',ph:rnd(0,TAU),dir:cageDoorDir(g,s.x,s.y)})}}
  if(o.t==='intel'){for(const[ii,id]of o.ids.entries()){const us=!m.city98&&!(o.at&&o.at[ii])&&g.L.urbSpots&&g.L.urbSpots.length?g.L.urbSpots.shift():null;const s=o.at&&o.at[ii]?{x:o.at[ii][0],y:o.at[ii][1]}:us?{x:us[0],y:us[1]}:findSpot(g,450,m.city98?64:32);g.pods.push({x:s.x,y:s.y,id,secret:false,got:false,ph:rnd(0,TAU)})}}
  if(o.t==='destroy'){if(o.at){for(const a of o.at)g.en.push(mkEnemy(o.kind,a[0],a[1],{seal:a[2]}))}else if(o.kind==='icewall'&&m.iceWall){const gap=g.L.h/o.n;for(let k=0;k<o.n;k++)g.en.push(mkEnemy('icewall',g.L.w*m.iceWall,gap*(k+.5),{half:gap/2+6}))}else for(let k=0;k<o.n;k++){const s=findSpot(g,560,90);g.en.push(mkEnemy(o.kind,s.x,s.y))}}
  if(o.t==='extract'){const s=o.at?{x:o.at[0],y:o.at[1]}:m.kokoAt?{x:g.L.w*m.kokoAt[0]-120,y:g.L.h*m.kokoAt[1]}:farSpot(g,90);g.ext={x:s.x,y:s.y,r:m.kokoAt?110:70}}
  if(o.t==='survive'){g.survT=o.n;g.waveT=1}
  if(o.t==='footvolley')fvSetup(g,o);
  if(o.t==='boss'){const b=mkEnemy(o.boss,g.L.w*.62,g.L.h/2,{intro:1.6});if(o.boss==='crown'){b.x=g.L.w/2;b.y=g.L.h/2}if(g.m.bossAt){b.x=g.L.w*g.m.bossAt[0];b.y=g.L.h*g.m.bossAt[1]}if(g.m.bname)b.bname=g.m.bname;vilApply(b,g.m);g.en.push(b);g.boss=b;g.bossPhase2=false;g.banner=b.bname||ET[o.boss].boss;g.bannerT=2.4}
 }
 if(i===0&&m.inSpawn)for(const[k,x,y]of m.inSpawn)g.en.push(mkEnemy(k,x,y));if(i>0&&m.radio['s'+i])queueRadio(m.radio['s'+i]);
}
function objEvent(kind,amount){if(!G)return;for(const o of G.objs){if(o.t===kind&&o.have<o.n)o.have=Math.min(o.n,o.have+(amount||1))}}
function checkStage(){const g=G;if(g.winT>0||g.failT>0)return;
 if(g.objs.every(o=>o.have>=o.n)){if(g.stage+1<g.m.stages.length){A.sfx('intel');setupStage(g.stage+1)}else{g.winT=g.m.kind==='Boss'?2.4:1.5;if(g.m.kind!=='Boss')A.sfx('win');queueRadio(g.m.radio.win)}}}

function queueRadio(lines){if(!lines||!G)return;for(const l of lines)G.radioQ.push(l)}

