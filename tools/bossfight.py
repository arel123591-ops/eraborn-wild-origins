#!/usr/bin/env python3
"""v46: Koko the Fox as a live, fully animated final boss (no statue)."""
import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:90]);s=s.replace(a,b)
rep("ET.seal={r:34,hp:14,spd:0,dmg:0,scrap:[3,5],stat:true,obj:true};",
    "ET.seal={r:34,hp:14,spd:0,dmg:0,scrap:[3,5],stat:true,obj:true};ET.koko={r:30,hp:420,spd:0,dmg:14,scrap:[0,0],boss:'KOKO THE FOX'};")
rep("case'vex':updVex(e,dt,dx,dy,d);break;","case'vex':updVex(e,dt,dx,dy,d);break;case'koko':updKoko(e,dt,dx,dy,d);break;")
AI=r"""/* v46 Koko the Fox, on foot: circles you firing golden 3-round bursts, crouches (light flashes) and dashes in a straight line,
   and in phase 2 calls his guards and fires a crown shockwave ring */
function updKoko(e,dt,dx,dy,d){const g=G,P=g.P,p2=g.bossPhase2;
 if(phase2(e)){spawnAround('trooper',2,340);e.ringT=2}
 e.stT-=dt;e.ang=Math.atan2(dy,dx);
 switch(e.st){
  case'idle':e.st='strafe';e.stT=3.2;e.cd=1;e.burst=0;break;
  case'strafe':{const dir=e.side||(e.side=Math.random()<.5?1:-1);const tang=Math.atan2(-dy,-dx)+dir*.75*dt*(p2?1.3:1);const want=p2?250:290;const tx=P.x+Math.cos(tang)*want-e.x,ty=P.y+Math.sin(tang)*want-e.y,l=hyp(tx,ty)||1;steer(e,tx/l,ty/l,p2?200:160,dt,3);
   e.cd-=dt;if(e.cd<=0){eShot(e,e.ang+rnd(-.05,.05),340,9,{col:'#ffd84a',r:6});e.burst++;if(e.burst>=3){e.burst=0;e.cd=(p2?.75:1.05)*FR()}else e.cd=.12}
   if(p2){e.ringT-=dt;if(e.ringT<=0){e.ringT=7;for(let i=0;i<16;i++)eShot(e,i*TAU/16,190,8,{col:'#ffb020',r:7});ring(g,e.x,e.y,90,'#ffd84a',.5)}}
   if(e.stT<=0){e.st='wind';e.stT=.55;e.lock=e.ang;e.vx*=.2;e.vy*=.2;if(Math.random()<.3)e.side=-e.side}break}
  case'wind':steer(e,0,0,0,dt,8);e.lock=e.ang;if(e.stT<=0){e.st='charge';e.stT=.42;A.sfx('dash')}break;
  case'charge':e.vx=Math.cos(e.lock)*640;e.vy=Math.sin(e.lock)*640;if(e.stT<=0){e.st='strafe';e.stT=p2?2.6:3.4;e.vx*=.25;e.vy*=.25}break}}
"""
rep("function updVex(e,dt,dx,dy,d){",AI+"function updVex(e,dt,dx,dy,d){")
rep("function bossDown(e){const g=G;g.boss=e;e.dead=true;e.dying=2.4;","function bossDown(e){const g=G;g.boss=e;e.dead=true;e.dying=e.type==='koko'?0:2.4;")
rep("crown:'STORM ENGINE · DESTROY THE NODES TO EXPOSE THE CORE'})","crown:'STORM ENGINE · DESTROY THE NODES TO EXPOSE THE CORE',koko:'THE FOX KING · DODGE THE DASH WHEN HIS LIGHT FLASHES'})")
rep("case'icewall':{const hh=e.half||80,ice=",
    "case'koko':{const h=v3Human2({suit:'#2b2828',pants:'#242121',armor:'#2b2828',glove:'#b8582a',boot:'#0d0e10',pack:'#2b2828',strip:'#2b2828',pouch:'#2b2828',skin:'#c8642e',s:1.3});g.add(h);g.userData.hum=h;g.userData.s=1.3;g.userData.koko=1;try{kokoLoad()}catch(_){}break}\n   case'icewall':{const hh=e.half||80,ice=")
rep("else if(u.hum){const mo=v3Track(o,e.x,e.y,DT);const pat=e.ai==='patrol'||!e.ai;",
    "else if(u.hum){if(u.koko&&KOKO.src&&!KOKO.fail&&!u.hum.userData.sold){try{if(soldAttach(u.hum,null,{src:KOKO.src,skin:heroSkin,fail:()=>{KOKO.fail=true},hScale:1.0}))u.hum.userData.sold.e=e}catch(err){KOKO.fail=true}}const mo=v3Track(o,e.x,e.y,DT);const pat=!u.koko&&(e.ai==='patrol'||!e.ai);")
rep("  case'seal':{c.fillStyle=hitF?'#fff':'#b39a6e';",
    "  case'koko':{c.rotate(e.ang);const hot=e.st==='wind';if(hot){c.save();c.globalCompositeOperation='lighter';glow(c,0,0,46,'#ffd84a',.6);c.restore()}c.fillStyle='#e0703a';c.beginPath();c.moveTo(-18,0);c.quadraticCurveTo(-40,10,-46,2);c.quadraticCurveTo(-40,-4,-18,-4);c.fill();c.fillStyle=hitF?'#fff':'#2b2828';c.beginPath();c.ellipse(0,0,13,20,0,0,TAU);c.fill();c.fillStyle='#d46a30';c.beginPath();c.arc(4,0,10,0,TAU);c.fill();c.beginPath();c.moveTo(10,-3);c.lineTo(20,0);c.lineTo(10,3);c.fill();c.beginPath();c.moveTo(-2,-8);c.lineTo(-8,-15);c.lineTo(2,-10);c.moveTo(-2,8);c.lineTo(-8,15);c.lineTo(2,10);c.fill();c.fillStyle='#ffd84a';c.beginPath();for(let k=0;k<5;k++){const a=k*TAU/5;c.lineTo(Math.cos(a)*6,Math.sin(a)*6);c.lineTo(Math.cos(a+TAU/10)*3,Math.sin(a+TAU/10)*3)}c.closePath();c.fill();break}\n  case'seal':{c.fillStyle=hitF?'#fff':'#b39a6e';")
rep("[{t:'extract',label:\"Reach Koko the Fox\"}]],\n  spawn:{trooper:9,turret:4,sentinel:2,drone:5,eel:3,mine:6},",
    "[{t:'boss',boss:'koko',label:\"Defeat Koko the Fox\"}]],bossAt:[.84,.5],\n  spawn:{trooper:9,turret:4,sentinel:2,drone:5,eel:3,mine:6},")
rep("V3.koko=null;try{if(kokoWanted(g)){V3.koko=v3KokoBuild(g);sc.add(V3.koko)}}catch(e){console.warn('koko',e);V3.koko=null}",
    "V3.koko=null;try{if(kokoWanted(g))kokoLoad()}catch(e){console.warn('koko',e)}")
rep("function kokoFrame(g,dt,t){const o=V3.koko;if(!o)return;",
    "function kokoFrame(g,dt,t){if(!V3.koko){const b=g.boss;if(!(b&&b.type==='koko'&&b.dead))return;const o=v3KokoBuild(g,b);V3.scene.add(o);V3.koko=o}const o=V3.koko;if(!o)return;")
rep("const at=g.m.kokoAt||[.88,.5];k.x=g.L.w*at[0];k.y=g.L.h*at[1];k.y0=26;pf.position.set(k.x,k.y0,k.y);",
    "k.x=b.x;k.y=b.y;k.y0=0;pf.position.set(k.x,k.y0,k.y);pf.children.forEach(c=>{if(c!==hum)c.visible=false});")
rep("function v3KokoBuild(g){","function v3KokoBuild(g,b){")
rep("hum.position.y=6.5;hum.scale.setScalar(1.55);","hum.position.y=0;hum.scale.setScalar(1.3);")
rep("pf.scale.setScalar(1.25);v3P(pf,'cyl','#1a1c1f',46,8,46","v3P(pf,'cyl','#1a1c1f',46,8,46")
rep("const types=new Set(['trooper','drone','turret','mine','eel']);","const types=new Set(['trooper','drone','turret','mine','eel']);if(g.m&&g.m.koko)types.add('koko');")
# the caged Koko floats no longer: no bob once caught
rep("k.st=(k.st||0)+dt;let y=k.y0+Math.sin(k.t*1.1)*6;","k.st=(k.st||0)+dt;let y=k.y0;")
# radio: the fight lines
rep('s2:[["LENA","That\'s every file. Now go and get him."],["KOKO","Bring them to me, little fish."]]',
    's2:[["LENA","That\'s every file. Now go and get him."],["KOKO","Bring them to me, little fish. Then I\'ll take them back the hard way."]],p2:[["KOKO","Guards! Get this fish off my ice!"],["ARI","Last call, Koko."]]')
open(p,'w',encoding='utf-8').write(s);print('bossfight ok')
