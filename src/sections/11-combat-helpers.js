/* ================= combat helpers ================= */
function burst(g,x,y,n,col,spd,life,size){for(let i=0;i<n;i++){const a=rnd(0,TAU),s=rnd(.2,1)*spd;g.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.5,1)*life,max:life,size:rnd(.5,1)*size,col,k:'spark'})}}
function bubbles(g,x,y,n,spread){for(let i=0;i<n;i++)g.parts.push({x:x+rnd(-spread,spread),y:y+rnd(-spread,spread),vx:rnd(-20,20),vy:rnd(-60,-20),life:rnd(.6,1.4),max:1.4,size:rnd(2,5),k:'bub'})}
function ring(g,x,y,r,col,life){g.parts.push({x,y,vx:0,vy:0,life,max:life,size:r,col,k:'ring'})}
function shake(n){if(!S.set.shake||!G)return;G.shake=Math.max(G.shake,n)}
function eShot(e,ang,spd,dmg,o){const g=G;o=o||{};e.fk=1;e.mfl=performance.now();const rise=g.v3&&g.L?.urb?.gallery100&&(e.type==='trooper'||g.P.z>60),origin100=42+(e.z||0);
 g.bl.push({h:rise?origin100:bodyH(g.P),...(rise?{slope100:(bodyH(g.P)-origin100)/Math.max(35,hyp(g.P.x-e.x,g.P.y-e.y)-e.r*.8)}:{}),x:e.x+Math.cos(ang)*(e.r*.8),y:e.y+Math.sin(ang)*(e.r*.8),vx:Math.cos(ang)*spd*(e.spdMul||1),vy:Math.sin(ang)*spd*(e.spdMul||1),dmg:dmg*DIFF[S.set.diff].dmg*(e.dmgMul||1),f:false,source:{x:e.x,y:e.y},life:o.life||4,r:o.r||6,col:o.col||'#ff3d6e',split:o.split||0});A.sfx('eshoot',e.x,e.y)}
function pShot(x,y,ang,dmg,pierce,col,spd,life){const g=G;spd=spd||760;g.bl.push({h:shotH(g.P),l0:life||.85,x,y,vx:Math.cos(ang)*spd,vy:Math.sin(ang)*spd,dmg,f:true,life:life||.85,r:5,ang,pierce:pierce||0,hitSet:pierce?new Set():null,col})}
function nearestEnemy(x,y,range){let best=null,bd=range;for(const e of G.en){if(!combatAimTarget59(e))continue;const d=hyp(e.x-x,e.y-y)-e.r;if(d<bd){bd=d;best=e}}return best}

let curRifle=false;
/* One bounded feedback animation at a time; a hit cannot obscure a recent kill. */
let hitAnim59=null,hitWorld59=null,hitAt59=-Infinity,hitKill59=false;
function hitMark(k){const el=document.getElementById('hitm');if(!el)return;const now=performance.now();
 if(hitWorld59!==G){hitWorld59=G;hitAt59=-Infinity;hitKill59=false}
 if(now-hitAt59<(hitKill59?380:65)&&(!k||hitKill59))return;
 hitAt59=now;hitKill59=!!k;if(hitAnim59)try{hitAnim59.cancel()}catch(_){}hitAnim59=null;
 el.className='';el.style.animation='';
 if(el.animate&&!reduceMotion){el.className=k?'kill':'';el.style.animation='none';hitAnim59=el.animate(k?[{opacity:1,transform:'scale(.8)'},{opacity:1,offset:.6},{opacity:0,transform:'scale(1.25)'}]:[{opacity:1,transform:'scale(.85)'},{opacity:0,transform:'scale(1.1)'}],{duration:k?380:220,easing:'ease-out'})}
 else{void el.offsetWidth;el.className=k?'kill':'on'}
 if(I.touch&&k)vib(18)
}
function hitEnemy(e,dmg,weapon){if(!Number.isFinite(dmg)||dmg<=0||!combatTarget59(e))return false;const g=G;if(e.hull||e.shieldUp)return false;if(ET[e.type]&&ET[e.type].armored&&!curRifle&&!g.snipe){e.flash=.03;burst(g,e.x+rnd(-10,10),e.y+rnd(-10,10),3,'#5cf2d0',120,.3,2);if(!g.armorHintT||g.t>g.armorHintT){g.armorHintT=g.t+3;A.sfx('ric');txt(g,e.x,e.y-e.r-20,'ARMORED · USE THE RIFLE','#5cf2d0');if(g.P.weapon!=='sniper'&&hasRifle()){g.banner='SWITCH TO RIFLE · R / SCOPE';g.bannerT=1.6}}return false}
 if(e.intro>0)return false;
 if(e.type==='crown'&&e.st==='shielded'){burst(g,e.x+rnd(-20,20),e.y+rnd(-20,20),3,'#b9c8db',120,.3,3);return false}
 if(e.type==='vex'&&e.cloak)return false;
 if(e.type==='hammer'&&e.st==='dazed')dmg*=2;
 e.hp-=dmg;e.flash=.08;if(!g.snipe&&(e.boss||e.max>8||Math.random()<.35))g.parts.push({x:e.x+rnd(-8,8),y:e.y-e.r-6,vx:rnd(-15,15),vy:-55,life:.55,max:.55,k:'txt',txt:String(Math.round(dmg*10)),col:dmg>=3?'#ffd84a':'#e6f5ff',fs:11});e.aggro=true;A.sfx('hit',e.x,e.y);
 if(hasFrenzy()&&g.P.frenzy<=0)g.P.meter=Math.min(100,g.P.meter+dmg*2.6);
 if(G.v3&&!g.snipe)hitMark(e.hp<=0);if(e.hp<=0)killEnemy(e,weapon);return true}
function killEnemy(e,weapon){const g=G;if(e.dead)return;e.dead=true;if(typeof efkKill72==='function')guard('efk72',()=>efkKill72(g,e));if(e.type==="trooper")drop152(g,e);if(!e.friend&&!e.ally){g.heat=Math.min(5,(g.heat||0)+(e.boss?1.5:.4));g.heatT=g.t;if(!g.mini){guard('kfeed',()=>killFeed(g,e,weapon));if(isLiveFoe(e))guard('mkill',()=>multiKill(g,e))}}
 const d=ET[e.type];
 if(e.type==='mine'){explode(e.x,e.y,115,d.dmg,true);return}
 if(e.type==='torpedo'){explode(e.x,e.y,70,10,false);return}
 if(e.boss){if(!e.friend&&!e.ally){dropAmmo(e.x,e.y,1,G.P&&G.P.weapon);dropAmmo(e.x,e.y,1);dropAmmo(e.x,e.y,1)}if(!g.snipe&&isLiveFoe(e))addCombo(g);if(G.v3)try{bossBoom(e)}catch(_){}bossDown(e);return}
 burst(g,e.x,e.y,16,e.obj?'#ff3dd2':'#ffb25c',260,.6,4);fxBoom(g,e.x,e.y,e.r*3.2,e.obj?'#ff7be0':'#ffb25c');bubbles(g,e.x,e.y,8,e.r);ring(g,e.x,e.y,e.r*2.4,'#ffb25c',.4);A.sfx('kill',e.x,e.y);shake(e.obj?8:3);
 S.stats.kills=(S.stats.kills||0)+1;if(!g.snipe){if(isLiveFoe(e))addCombo(g);if(Math.random()<(e.obj?.35:.06+Math.min(.06,(g.combo||0)*.004)))dropPw(e.x,e.y)}checkMedals();
 const n=rint(d.scrap[0],d.scrap[1]);for(let i=0;i<n;i++)dropPick('scrap',e.x,e.y);if(!e.friend&&!e.ally&&AMMO_DROP[e.type])dropAmmo(e.x,e.y,AMMO_DROP[e.type]);
 if(Math.random()<(e.obj?.6:.12))dropPick('hp',e.x,e.y);
 if(KILLABLE[e.type]){g.kills++;objEvent('kill')}
 if(e.obj){objEvent('destroy');A.sfx('boom')}if(e.type==='seal'&&g.L.carve){g.L.carve.open[e.seal||'void']=true;g.banner='HIDDEN PASSAGE OPEN';g.bannerT=2}}
function dropPick(type,x,y){G.pk.push({type,x:x+rnd(-10,10),y:y+rnd(-10,10),vx:rnd(-90,90),vy:rnd(-90,90),t:0,val:type==='scrap'?Math.round(rint(3,5)*(G&&!G.snipe?comboMult(G):1)):22})}
function explode(x,y,rad,dmg,mine){const g=G;if(typeof record240==='function')record240(g,3,x,4,y,0,0,rad);fxBoom(g,x,y,rad*1.1,'#ffd27a');burst(g,x,y,26,'#ffd84a',340,.7,5);burst(g,x,y,14,'#ff3d6e',200,.5,4);ring(g,x,y,rad,'#ffd84a',.45);bubbles(g,x,y,14,rad*.5);if(typeof boom155==='function')boom155(g,x,y,rad);A.sfx('boom',x,y);shake(10);vib(40);
 phys65Blast(g,x,y,rad,dmg);const P=g.P;if(hyp(P.x-x,P.y-y)<rad+P.r*.5){const hp=P.hp;hurtPlayer(dmg*DIFF[S.set.diff].dmg,{x,y});if(P.hp<hp)phys65Impulse(g,P,x,y,95);}
 for(const e of g.en){if(e.dead||e.boss||e.type==='crown')continue;const dd=hyp(e.x-x,e.y-y);if(dd<rad+e.r&&dd>1){if(e.type==='mine'){if(e.st!=='arm'){e.st='arm';e.stT=.25}}else if(hitEnemy(e,mine?8:3)){if(typeof react240==='function')react240(g,e,e.x-x,e.y-y,mine?8:3);phys65Impulse(g,e,x,y,110)}}}
 for(const e of g.en){if(e.boss&&!e.dead&&hyp(e.x-x,e.y-y)<rad+e.r)hitEnemy(e,mine?6:0)}}
function hurtPlayer(d,source){if(!Number.isFinite(d)||d<=0)return;const g=G,P=g.P;if(P.inv>0||P.dash>0||g.winT>0||P.hp<=0||g.failT>0)return;if(g.car170&&typeof armor170==='function')d=armor170(g,d);guard('dmgdir',()=>dmgDir(g,P,source));if(P.pw&&P.pw.bubble){ring(g,P.x,P.y,50,'#5cf2a0',.3);P.inv=.25;A.sfx('shield');return}
 if(P.shield>0){P.shield=0;P.shieldT=8;P.inv=.6;A.sfx('shield');ring(g,P.x,P.y,46,'#6fd18a',.4);return}
 const dd=Math.min(d,P.hp);g.streak=0;P.hp-=dd;P.inv=.7;P.hurtFlash=.25;g.dmgTaken+=dd;shake(7);if(g.v3)guard('flinch',()=>fpFlinchKick(g.lastHitRel,dd));A.sfx('hurt');vib(35);
 if(P.hp<=0){P.hp=0;burst(g,P.x,P.y,40,'#3ff0ff',320,1,5);bubbles(g,P.x,P.y,24,30);A.sfx('fail');g.failT=1.8;g.radioQ=[];}}
function bossDown(e){const g=G;g.boss=e;e.dead=true;e.dying=e.type==='koko'?0:2.4;objEvent('boss');
 for(const o of g.en){if(!o.dead&&!o.boss){o.dead=true;burst(g,o.x,o.y,10,'#ffb25c',200,.5,3)}}
 for(const b of g.bl)if(!b.f){b.life=0;b.split=0}A.sfx('boom');shake(16);vib([60,40,90]);
 for(let i=0;i<14;i++)dropPick('scrap',e.x,e.y);checkStage()}

