/* ================= 171 to 174: shooting from the car, a smooth camera in and out, and a car that hunts the hero =================
   Builds on 155 (traffic), 156 (solid cars) and 170 (driving). Everything needs solid156(g), so levels without city traffic never get here. */
/* ---------- 171 shoot while driving: left mouse button or J, the SHOOT button, L1. The weapon picks the nearest open target on the side the camera looks ---------- */
const GUN180={btn:null,hold:false,t:0,aim:null};
/* a hunting car counts as a target, soldiers in the open come first */
function target180(g,P,yaw,range){let b=null,bs=1e9;const look=(x,y,r,e,add)=>{const d=Math.hypot(x-P.x,y-P.y);if(d>range||d<30)return;const a=Math.abs(angDiff(yaw,Math.atan2(y-P.y,x-P.x)));if(a>1.9)return;const s=d*(1+a*.55)+add;if(s<bs&&lofClear(g,P,x,y,r)){bs=s;b=e}};
 for(const e of g.en)if(combatAimTarget59(e))look(e.x,e.y,e.r||20,e,e.type==='trooper'||e.boss?0:120);const H=HUNT180.c;if(H&&!H.w&&!H.off)look(H.x,H.y,110,H,60);return b}
function want180(g){return!!(I.mdown||I.keys.KeyJ||GUN180.hold||PAD.on&&PAD.held&&PAD.held[4])}
function gun180(g,P){const c=g.car170;if(!c||g.winT>0||P.hp<=0){GUN180.aim=null;return false}const w=curW(P),Q=GUN180;if(!(Q.t>g.t)||Q.g!==g){Q.g=g;Q.t=g.t+.1;Q.aim=target180(g,P,g.yaw||0,P.weapon==='sniper'?1100:760)}
 const t=Q.aim,fire=want180(g)||!!(S.set.auto&&t&&t!==HUNT180.c);if(!fire||P.fireCd>0||P.reloadT>0)return false;let aim;
 if(t){const v=t.hunt?{x:t.x,y:t.y,vx:Math.cos(t.a)*t.v,vy:Math.sin(t.a)*t.v}:t,q=leadPt(P,v,(w.spd||760)*(w.gren?1:V3SPD));aim={a:Math.atan2(q.y-P.y,q.x-P.x),hy:t.hunt?30:(t.z||t.zH||0)+36,hd:Math.hypot(q.x-P.x,q.y-P.y),locked:true,t}}else aim={a:g.yaw||0,hy:40,hd:500,locked:false};
 P.aimA=aim.a;const yaw=P.ang;P.ang=aim.a;const ok=fireWeapon(g,P,aim,P.frenzy>0);P.ang=yaw;return ok}
/* ---------- 173 the picture glides between the chase camera and the hero instead of jumping ---------- */
const EYE180={g:null,in:false,mix:0,p:null,q:null,lp:null,lq:null};
function eye180(g,dt){const E=EYE180,cam=V3.cam;if(!cam||!cam.position||!cam.quaternion)return;if(!E.p){const T=THREE;E.p=new T.Vector3();E.lp=new T.Vector3();E.q=new T.Quaternion();E.lq=new T.Quaternion();E.tq=new T.Quaternion()}
 const on=!!g.car170;if(E.g!==g){E.g=g;E.in=on;E.mix=0}else if(E.in!==on){E.in=on;E.mix=reduceMotion||KC.on||DV.on||E.lp.distanceTo(cam.position)>620?0:1;E.p.copy(E.lp);E.q.copy(E.lq)}
 if(E.mix>0){E.mix=KC.on||DV.on?0:Math.max(0,E.mix-dt/.55);const k=E.mix*E.mix*(3-2*E.mix);E.tq.copy(cam.quaternion);cam.position.lerp(E.p,k);cam.quaternion.copy(E.tq).slerp(E.q,k);cam.updateMatrixWorld()}
 E.lp.copy(cam.position);E.lq.copy(cam.quaternion)}
/* ---------- 174 one dark car comes after a hero who drives through the soldiers' city. It uses the streets like every other car, shoots when it sees the hero, and gives up after a while ---------- */
const HUNT180={g:null,c:null,heat:0,cd:0,paid:0};
/* shortest way over the one-way streets to the street the hero is on */
function way180(g,c){const P=g.P;let goal=null,bd=1e18;for(const e of CITY155.net.list){const p=e.s.p;for(let i=0;i<p.length;i+=6){const d=Math.hypot(p[i]-P.x,p[i+1]-P.y);if(d<bd){bd=d;goal=e}}}
 const D=new Map([[c.e,0]]),F=new Map(),open=new Set([c.e]);while(open.size){let e=null,m=1e18;for(const q of open)if(D.get(q)<m){m=D.get(q);e=q}open.delete(e);if(e===goal&&F.has(e))return F.get(e);for(const o of e.out){const d=m+o.s.l+o.n.s.l;if(o.n===c.e||D.has(o.n)&&D.get(o.n)<=d)continue;D.set(o.n,d);F.set(o.n,F.get(e)||o);open.add(o.n)}}return c.e.out[0]}
function end180(c){const H=HUNT180;if(c){c.hunt=null;if(c.col180!==undefined){c.col=c.col180;c.col180=undefined}}H.c=null;H.heat=0;H.cd=38}
function call180(g){const H=HUNT180;let b=null,bs=1e9;for(const c of CITY155.cars){if(c.off||c.me||c.w||c.park||c===g.P.on156||!c.e)continue;const d=Math.hypot(c.x-g.P.x,c.y-g.P.y);if(d<430)continue;if(d<bs){bs=d;b=c}}if(!b)return false;/* too far to matter: it comes out of a side street instead, never in sight */for(let q=0;q<24&&bs>1150;q++){const x=b.x,y=b.y;if(!spawn155(g,b,560))return false;bs=Math.hypot(b.x-g.P.x,b.y-g.P.y)}b.hunt={t:0,foot:0,cd:2,n:0,push:0};b.hits=0;b.col180=b.col;b.col=0x171c22;H.c=b;g.banner='A CAR IS AFTER YOU';g.bannerT=2.2;try{A.sfx('horn159',b.x,b.y,.9)}catch(_){}return true}
function hunt180(g,dt){const H=HUNT180;if(H.g!==g)Object.assign(H,{g,c:null,heat:0,cd:0,paid:0});if(H.cd>0)H.cd-=dt;const c=H.c,P=g.P;
 if(!c){if(!g.car170||H.cd>0||g.winT>0||g.failT>0)return;/* only soldiers who know about the hero send a car */let n=0;for(const e of g.en)if(!e.dead&&!e.friend&&!e.ally&&e.type==='trooper'&&e.aggro&&Math.hypot(e.x-P.x,e.y-P.y)<1500)n++;if(n){H.heat+=dt*Math.min(2,.6+n*.3);if(H.heat>9){if(!call180(g))H.heat=6}}return}
 const h=c.hunt;if(!h||c.off||!CITY155.cars.includes(c)){end180(c);return}if(c.w){end180(c);if(H.paid<3){H.paid++;g.scrap+=60;try{toast('PURSUIT CAR DOWN','+60 scrap')}catch(_){}}return}if(c.me){end180(c);return}
 h.t+=dt;h.foot=g.car170?0:h.foot+dt;if(h.t>80||h.foot>16||g.winT>0||g.failT>0){end180(c);return}
 h.cd-=dt;if(h.cd>0)return;const d=Math.hypot(P.x-c.x,P.y-c.y);if(d>620||P.hp<=0||g.inStealth||!losClear(g.L,c.x,c.y,P.x,P.y)){h.cd=.3;h.n=0;return}
 const V=g.car170v,t=d/620,tx=P.x+(V?V.x:P.vx||0)*t*.7,ty=P.y+(V?V.y:P.vy||0)*t*.7;eShot({x:c.x,y:c.y,r:138,z:0,type:'trooper'},Math.atan2(ty-c.y,tx-c.x)+rn155(.07),620,4,{col:'#ff5a7a',life:1.3,r:5});h.n++;if(h.n>=4){h.n=0;h.cd=1.9+Math.random()*.9}else h.cd=.16}
/* ---------- the touch button; on a phone FIRE is the gas pedal while driving ---------- */
function hudGun180(g){let b=GUN180.btn;const on=!!(g&&g.car170&&I.touch);if(!b){if(!on)return;b=GUN180.btn=document.createElement('button');b.id='shoot180';b.type='button';b.className='tb';b.innerHTML='<span>SHOOT</span>';b.setAttribute('aria-label','Shoot from the car');b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();GUN180.hold=true});for(const n of['pointerup','pointercancel','pointerleave'])b.addEventListener(n,()=>{GUN180.hold=false});(document.getElementById('touch')||document.body).appendChild(b)}if(b.hidden===on){b.hidden=!on;GUN180.hold=false}}
if(typeof INPUT_RESET!=='undefined')INPUT_RESET.push(()=>{GUN180.hold=false});
if(window.__QA)window.__HUNT180={GUN180,EYE180,HUNT180,target180,gun180,eye180,way180,call180,hunt180,end180};

