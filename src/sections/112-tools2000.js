/* ================= 191 to 194: torch, scout drone, whistle, mission cards ================= */
/* ---------- 191 a torch on key L. Dark levels already have one on the camera: there the key switches that one ---------- */
const TORCH191={g:null,on:false,l:null,pw:2.2};
const tool191=g=>!!(g&&g.v3&&mode==='play'&&!g.lab&&!g.snipe&&!g.mini&&!g.demo&&g.P.hp>0&&!(g.fv&&!g.fv.done));
function torch191(){const g=G;if(!tool191(g))return false;const Q=TORCH191;if(Q.g!==g)torchNew191(g);if(V3.flash){Q.pw=V3.flash.intensity||Q.pw;V3.flash.intensity=Q.on?0:Q.pw;Q.on=!Q.on}
 else{if(!Q.l){const l=Q.l=new THREE.SpotLight(0xfff2d0,0,1300,.46,.6,1.2);l.target.position.set(0,-.15,-1);l.name='torch191'}if(Q.l.parent!==V3.cam)V3.cam.add(Q.l,Q.l.target);Q.on=!Q.on;Q.l.intensity=Q.on?3:0}A.sfx('ui');g.placeHint=Q.on?'Torch on. Crouching does not hide you now':'Torch off';g.placeHintT=1.6;return true}
/* a light costs time in every picture, so it leaves the scene again with the mission */
function torchNew191(g){const Q=TORCH191;Q.g=g;if(Q.l&&Q.l.parent)Q.l.parent.remove(Q.l,Q.l.target);Q.on=!!V3.flash}
{const _ps=pStance;pStance=function(P){return TORCH191.on&&TORCH191.l&&TORCH191.l.parent&&G&&G===TORCH191.g&&P===G.P?false:_ps(P)}}

/* ---------- 192 a small drone: the hero kneels and steers it with the movement controls; soldiers it sees stay marked ---------- */
const DRONE192={g:null,on:false,x:0,y:0,bat:20,cd:0,n:0,MAX:20,MARK:25};
function drone192(){const g=G,D=DRONE192;if(!tool191(g)||g.car170||DV.on||KC.on)return false;if(D.g!==g)Object.assign(D,{g,on:false,bat:D.MAX,cd:0,n:0});if(D.on){droneEnd192('Drone is back');return true}if(g.winT>0||g.failT>0||g.P.climb||(g.P.z||0)>140)return false;if(D.bat<5){g.placeHint='The drone is charging';g.placeHintT=1.4;return false}
 Object.assign(D,{on:true,x:g.P.x,y:g.P.y,vx:0,vy:0,n:0,yaw:g.yaw||0,pitch:g.pitch||0,hp:g.P.hp,k:0});g.P.vx=g.P.vy=0;I.fire=false;A.sfx('dash');return true}
function droneEnd192(t){const D=DRONE192,g=D.g;if(!D.on)return;D.on=false;g.yaw=D.yaw;g.pitch=D.pitch;if(V3.drone192)V3.drone192.visible=false;if(t){g.placeHint=t+(D.n?` · ${D.n} marked`:'');g.placeHintT=2}}
let move192=()=>({x:0,y:0});
{const _iv=inputVec;move192=_iv;inputVec=function(){if(DRONE192.on&&DRONE192.g===G)return Array.isArray(_iv())?[0,0]:{x:0,y:0};return _iv()}
 const _j=doJump;doJump=function(){if(DRONE192.on)return;_j()}}
/* what the drone sees: in front of it, near enough, and not behind a wall */
function spot192(g,D){const a=g.yaw||0;for(const e of g.en){if(e.dead||e.type==='mine'||e.obj&&e.stat)continue;const dx=e.x-D.x,dy=e.y-D.y,d=Math.hypot(dx,dy);if(d>560||d>90&&Math.abs(angDiff(a,Math.atan2(dy,dx)))>.75)continue;if(!(e.mark192>g.t)&&losClear(g.L,D.x,D.y,e.x,e.y)){D.n++;e.mark192=g.t+DRONE192.MARK;A.sfx('pick')}else if(e.mark192>g.t)e.mark192=Math.max(e.mark192,g.t+DRONE192.MARK-.5)}}
function droneTick192(g,dt){const D=DRONE192;if(D.g!==g)return;if(!D.on){D.bat=Math.min(D.MAX,D.bat+dt*.66);return}D.bat-=dt;D.k=Math.min(1,D.k+dt*2.5);I.fire=false;
 const P=g.P;if(P.hp<D.hp-.5)return droneEnd192('You were hit');if(D.bat<=0)return droneEnd192('Battery empty');if(g.winT>0||g.failT>0||g.car170||P.hp<=0)return droneEnd192();
 let m=move192();if(Array.isArray(m))m={x:m[0],y:m[1]};const a=g.yaw||0,c=Math.cos(a),s=Math.sin(a),f=-(m.y||0),r=m.x||0,tx=(c*f-s*r)*300,ty=(s*f+c*r)*300,k=1-Math.exp(-dt*4);D.vx+=(tx-D.vx)*k;D.vy+=(ty-D.vy)*k;
 const nx=clamp(D.x+D.vx*dt,40,g.L.w-40),ny=clamp(D.y+D.vy*dt,40,g.L.h-40),far=Math.hypot(nx-P.x,ny-P.y)>950;if(!far&&!solidHit(g.L,nx,D.y,16))D.x=nx;else D.vx=0;if(!far&&!solidHit(g.L,D.x,ny,16))D.y=ny;else D.vy=0;
 D.sc=(D.sc||0)-dt;if(D.sc<=0){D.sc=.1;spot192(g,D)}g.placeHint=`Scout drone · ${Math.ceil(D.bat)} s · ${D.n} marked · ${I.touch?'TOOLS':PAD.on?'Crouch + D-pad right':'U'} to return`;g.placeHintT=.3}
function droneCam192(g){const D=DRONE192,c=V3.cam;if(!D.on||D.g!==g||!c)return;const k=D.k*D.k*(3-2*D.k),h=lerp(60,122,k),p=-.42*k+(g.pitch||0),a=g.yaw||0;c.position.set(D.x,h+Math.sin(g.t*3)*1.2,D.y);c.up.set(0,1,0);c.lookAt(D.x+Math.cos(a)*100,c.position.y+Math.tan(p)*100,D.y+Math.sin(a)*100);c.rotateZ(clamp(-(D.vx*-Math.sin(a)+D.vy*Math.cos(a))/2600,-.12,.12));c.updateMatrixWorld();if(V3.vm)V3.vm.visible=false;if(PVM&&PVM.g)PVM.g.visible=false;if(V3.hero)V3.hero.visible=k>.4}
/* marks are drawn over walls; the number is the distance */
function marks192(g){const D=DRONE192;if(D.g!==g||!V3.cam||!g.v3)return;const v=marks192.v||(marks192.v=new THREE.Vector3());let n=0;if(D.on){cx.save();cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=2;const q=Math.min(W,H)*.09;for(const[x,y,a,b]of[[.14,.16,1,1],[.86,.16,-1,1],[.14,.8,1,-1],[.86,.8,-1,-1]]){cx.beginPath();cx.moveTo(x*W+a*q,y*H);cx.lineTo(x*W,y*H);cx.lineTo(x*W,y*H+b*q);cx.stroke()}cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(W/2-61,H*.16-4,122,8);cx.fillStyle=D.bat<5?'#ff5a4a':'#8ff8ff';cx.fillRect(W/2-60,H*.16-3,120*D.bat/D.MAX,6);cx.restore()}for(const e of g.en){if(!(e.mark192>g.t)||e.dead||n>=24)continue;v.set(e.x,(e.zH||e.z||0)+74,e.y).project(V3.cam);if(v.z>1||Math.abs(v.x)>1.05||Math.abs(v.y)>1.05)continue;n++;const x=(v.x+1)*W/2,y=(1-v.y)*H/2;cx.save();cx.globalAlpha=Math.min(1,(e.mark192-g.t)/3);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x-7,y-11);cx.lineTo(x+7,y-11);cx.closePath();cx.fillStyle='#ff5a4a';cx.strokeStyle='rgba(0,0,0,.75)';cx.lineWidth=3;cx.stroke();cx.fill();cx.font='700 11px "Oxanium",sans-serif';cx.textAlign='center';const t=String(Math.round(Math.hypot(e.x-g.P.x,e.y-g.P.y)/36))+' m';cx.strokeText(t,x,y-16);cx.fillStyle='#fff';cx.fillText(t,x,y-16);cx.restore()}}
{const _r=drawRadar;drawRadar=function(g){guard('marks192',()=>marks192(g));if(g.cards194&&g.cards194.dark)return;_r(g)}}

/* ---------- 193 a whistle: soldiers on patrol who hear it come and look ---------- */
const WHISTLE193={cd:0,R:470};
function whistle193(){const g=G;if(!tool191(g)||g.t<(g.whistle193||0)||DRONE192.on||g.car170)return 0;g.whistle193=g.t+4;const P=g.P;try{A.tone(1900,.14,'sine',.09);setTimeout(()=>{try{A.tone(2500,.24,'sine',.1)}catch(_){}},130)}catch(_){}let n=0;
 for(const e of g.en){if(e.dead||e.type!=='trooper'||e.boss||e.aggro||e.stat||e.ai&&e.ai!=='patrol'||e.stun>0)continue;const d=Math.hypot(e.x-P.x,e.y-P.y);if(d>WHISTLE193.R)continue;trooperInit(e);e.pt={x:P.x+(e.x-P.x)/d*26,y:P.y+(e.y-P.y)/d*26};e.aiT=3+d/34;e.lure193=e.aiT;txt(g,e.x,e.y-e.r-24,'?','#ffd84a');n++}
 ring(g,P.x,P.y,WHISTLE193.R*.5,'#ffe9a0',.5);g.placeHint=n?`${n} ${n===1?'soldier comes':'soldiers come'} to look`:'Nobody heard you';g.placeHintT=1.8;return n}

/* ---------- 194 mission cards: chosen before the mission, paid after a win ---------- */
const CARDS194=[['glass','Thin armour','Every hit hurts twice as much.',40],['tough','Tough soldiers','Enemies take half as many hits again.',35],['heal','No healing','Lost health does not come back.',25],['dark','No radar','The small map stays off.',20]];
const CARD194={pick:new Set(),arm:null};
const cardBonus194=c=>c?CARDS194.reduce((a,k)=>a+(c[k[0]]?k[3]:0),0):0;
function cardPay194(g,rew){return Math.round(Math.max(0,rew)*cardBonus194(g&&g.cards194)/100)}
function cardHTML194(m){if(m.kind==='Build'||m.kind==='Launch'||m.lab151)return'';const b=CARDS194.reduce((a,k)=>a+(CARD194.pick.has(k[0])?k[3]:0),0);return`<div class="cards194"><h4>Mission cards <small>${b?'+'+b+'% reward':'Make it harder, earn more'}</small></h4><div>${CARDS194.map(c=>`<button data-card194="${c[0]}" aria-pressed="${CARD194.pick.has(c[0])}"><b>${c[1]}</b><small>${c[2]}</small><i>+${c[3]}%</i></button>`).join('')}</div></div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-card194]');if(!b)return;const k=b.dataset.card194,P=CARD194.pick;if(P.has(k))P.delete(k);else P.add(k);A.sfx('ui');b.setAttribute('aria-pressed',String(P.has(k)));const s=b.closest('.cards194').querySelector('small'),n=CARDS194.reduce((a,c)=>a+(P.has(c[0])?c[3]:0),0);s.textContent=n?'+'+n+'% reward':'Make it harder, earn more'});
{const _sm=startMission;startMission=function(i){const m=M[i];CARD194.arm=CARD194.pick.size&&!/^(Build|Launch)$/.test(m.kind)?Object.fromEntries([...CARD194.pick].map(k=>[k,true])):null;try{return _sm(i)}finally{CARD194.arm=null}};
 const _nw=newWorld;newWorld=function(m,demo){const g=_nw(m,demo);if(CARD194.arm&&!demo&&g){g.cards194=CARD194.arm}return g};
 const _mk=mkEnemy;mkEnemy=function(t,x,y,o){const e=_mk(t,x,y,o);if(G&&G.cards194&&G.cards194.tough&&!e.obj&&!e.stat){e.hp*=1.5;e.max*=1.5}return e};
 const _hp=hurtPlayer;hurtPlayer=function(d,s){return _hp(G&&G.cards194&&G.cards194.glass?d*2:d,s)}}
function cardTick194(g){const c=g.cards194;if(!c||!c.heal)return;const P=g.P,o=g.hp194;/* a checkpoint may still bring a fallen hero back */if(o>0&&P.hp>o)P.hp=o;g.hp194=P.hp}

/* ---------- keys, controller, touch ---------- */
addEventListener('keydown',e=>{if(e.repeat||mode!=='play'||!G||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target&&e.target.tagName||''))return;if(e.code==='KeyL')torch191();else if(e.code==='KeyU')drone192();else if(e.code==='KeyK')whistle193()});
/* crouched, three D-pad directions are tools; true when the press was used */
function padTools2000(down){const g=G;if(!g||!g.P.crouchOn&&!DRONE192.on)return false;if(down[12]){whistle193();return true}if(down[14]&&!DRONE192.on){torch191();return true}if(down[15]){drone192();return true}return false}
const TB2000={el:null};
function touchTools2000(g){let e=TB2000.el;const on=I.touch&&tool191(g)&&!g.car170;if(!e){if(!on)return;e=TB2000.el=document.createElement('div');e.id='tools2000';e.innerHTML='<button class="tb" data-t="o" aria-expanded="false"><span>TOOLS</span></button><button class="tb" data-t="u" hidden><span>DRONE</span></button><button class="tb" data-t="k" hidden><span>WHISTLE</span></button><button class="tb" data-t="l" hidden><span>TORCH</span></button><button class="tb" data-t="s" hidden><span>SMOKE</span></button><button class="tb" data-t="d" hidden><span>DROP</span></button><button class="tb" data-t="m" hidden><span>MINE</span></button><button class="tb" data-t="y" hidden><span>DECOY</span></button>';$('#touch').appendChild(e);
  e.addEventListener('pointerdown',v=>{const b=v.target.closest('button');if(!b)return;v.preventDefault();v.stopPropagation();const t=b.dataset.t;if(t==='o'&&DRONE192.on){drone192();return}const open=t==='o'&&b.getAttribute('aria-expanded')!=='true';if(t==='u')drone192();if(t==='k')whistle193();if(t==='l')torch191();if(t==='s')smoke201();if(t==='d')drop202();if(t==='m')mine203();if(t==='y')decoy211();e.firstChild.setAttribute('aria-expanded',String(open));for(const q of e.querySelectorAll('[data-t]:not([data-t=o])'))q.hidden=!open})}
 if(e.hidden===on)e.hidden=!on}
function tools2000(g,dt){if(TORCH191.g!==g)torchNew191(g);droneTick192(g,dt);cardTick194(g);touchTools2000(g)}
if(window.__QA)window.__T200={TORCH191,DRONE192,CARD194,CARDS194,torch191,drone192,droneTick192,whistle193,spot192,cardPay194,cardBonus194,cardHTML194,cardTick194,padTools2000,tools2000,showBrief:i=>showBrief(i),get G(){return G}};
