#!/usr/bin/env python3
"""v54 (phase 1 of the structures plan): dense Amazon + true-width river with a long rope bridge, Great Wall and glacier ice wall at
real size with climbing (those missions only), history pieces that read as history (scroll + HISTORY label), realistic steel cages
with a hinged door, freed animals that run off with full gait, regional uniforms for Koko's crews, and three mazes (Great Pyramid,
Terracotta Army hall, Temple of the Jade Wardens) whose secret armories open with a chronology-plates puzzle and hold relic weapons."""
import sys, re, os
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)
HERE = os.path.dirname(os.path.abspath(__file__))

# ---------------------------------------------------------------- shared code
rep("/* darker inside: hemisphere + sun fade", open(os.path.join(HERE, 'v54_three.js'), encoding='utf-8').read() + "\n/* darker inside: hemisphere + sun fade")

# ---------------------------------------------------------------- relic weapons
rep(" sniper:{name:'RIFLE',key:'5'",
    r""" sunbow:{name:'SUN BOW',key:'6',mag:10,rl:1.3,rate:1.25,dmg:2.4,spr:.008,spd:1150,life:.9,pel:1,pierce:1,col:'#ffd27a',sfx:'shoot',fp:'sunbow',relic:1,desc:"Egyptian archers used composite bows of wood, horn and sinew, which shot far harder than simple bows. Its arrows pierce one target.",icon:'M5 2q11 8 0 16M5 2v16M3 10h16l-3-2v4z'},
 qinbow:{name:'QIN CROSSBOW',key:'7',mag:12,rl:1.6,rate:.55,dmg:1.6,spr:.012,spd:1250,life:.8,pel:1,col:'#e6b25a',sfx:'shoot',fp:'qinbow',relic:1,desc:"The Terracotta Army's crossbowmen used bronze trigger mechanisms made to standard sizes, so parts could be swapped. Fast, accurate bolts.",icon:'M2 9h17v2H2zM15 3q4 7 0 14M7 11h3v5H7z'},
 blowgun:{name:'BLOWGUN',key:'8',mag:16,rl:1.2,rate:.7,dmg:.6,spr:.01,spd:900,life:.9,pel:1,stun:3,col:'#9be36a',sfx:'shoot',fp:'blowgun',relic:1,desc:"Peoples of the Amazon have hunted with long blowguns for centuries. These Warden darts stun a target for 3 seconds.",icon:'M1 9h20v2H1zM3 8h2v4H3zM9 8h2v4H9zM15 8h2v4h-2z'},
 sniper:{name:'RIFLE',key:'5'""")
rep("const WORDER=['darts','smg','shotgun','launcher','sniper'];", "const WORDER=['darts','smg','shotgun','launcher','sniper','sunbow','qinbow','blowgun'];")
rep("function wpnHave(k){return k==='sniper'?hasRifle():true}", "function wpnHave(k){return k==='sniper'?hasRifle():WPN[k]&&WPN[k].relic?!!(S.relics&&S.relics[k]):true}")
rep("const dm=/^Digit([1-5])$/.exec(e.code);", "const dm=/^Digit([1-8])$/.exec(e.code);")
rep("const DEF={v:3,scrap:0,", "const DEF={v:3,relics:{},scrap:0,")
rep("launcher:{src:'assets/fp_launcher.webp',mx:.1,my:.15,img:null}};",
    "launcher:{src:'assets/fp_launcher.webp',mx:.1,my:.15,img:null},sunbow:{gen:()=>fpRelicCanvas('sunbow'),mx:.11,my:.38,img:null},qinbow:{gen:()=>fpRelicCanvas('qinbow'),mx:.05,my:.27,img:null},blowgun:{gen:()=>fpRelicCanvas('blowgun'),mx:.12,my:.36,img:null}};")
rep("function fpwImg(k){const w=FPW[k];if(w.img===null){", "function fpwImg(k){const w=FPW[k];if(w.img===null&&w.gen){try{w.img=w.gen()}catch(e){w.img=false;w.failed=1}}if(w.img===null){")
rep("pShot(sx0,sy0,a+rnd(-w.spr,w.spr)*sm,base,fr?2:0,w.gren?'#ffd84a':undefined,w.spd,w.life);const b=g.bl[g.bl.length-1];",
    "pShot(sx0,sy0,a+rnd(-w.spr,w.spr)*sm,base,fr?2:(w.pierce||0),w.gren?'#ffd84a':w.col,w.spd,w.life);const b=g.bl[g.bl.length-1];if(w.stun)b.stun=w.stun;")
rep("curRifle=!!b.rifle;hitEnemy(e,b.dmg);", "curRifle=!!b.rifle;if(b.stun&&!e.boss&&!e.stat)e.stun=Math.max(e.stun||0,b.stun);hitEnemy(e,b.dmg);")
rep(" const want=G&&G.P&&HW.cfg[G.P.weapon]?G.P.weapon:'darts';for(const k in HW.m){",
    " const rk=G&&G.P&&WPN[G.P.weapon]&&WPN[G.P.weapon].relic?G.P.weapon:null;for(const k2 of RELIC_KEYS){if(!hw['r_'+k2]){if(k2!==rk)continue;const r=relicModel(k2);r.scale.setScalar(.6);r.position.set(10,1,0);gun.add(r);hw['r_'+k2]=r}hw['r_'+k2].visible=k2===rk}\n const want=rk?'__none':G&&G.P&&HW.cfg[G.P.weapon]?G.P.weapon:'darts';for(const k in HW.m){")

# ---------------------------------------------------------------- history pieces
a = s.find("for(const p of g.pods){if(p.got)continue;get(p,()=>{const o=new T.Group();v3P(o,'box',p.secret?")
b = s.find("V3.dyn.get(p).children[0].rotation.y=t*2}", a) + len("V3.dyn.get(p).children[0].rotation.y=t*2}")
assert a > 0 and b > a
s = s[:a] + "for(const p of g.pods){if(p.got)continue;const o=get(p,()=>v3HistoryPiece(p.secret));o.position.set(p.x,Math.sin(t*2+p.ph)*2,p.y);if(o.userData.spin)o.userData.spin.rotation.y=t*1.1}" + s[b:]
rep("cx.fillStyle=metal(cx,14,'#2a3a52','#111a28');rr(cx,-10,-14,20,28,5);cx.fill();cx.strokeStyle=col;cx.lineWidth=1.2;cx.stroke();cx.fillStyle=col;cx.fillRect(-6,-8,12,3);cx.fillRect(-6,-2,12,3);cx.fillRect(-6,4,8,3);",
    "cx.fillStyle='#efd9a6';cx.fillRect(-12,-10,24,20);cx.fillStyle='#7a5a30';cx.fillRect(-15,-12,5,24);cx.fillRect(10,-12,5,24);cx.strokeStyle='rgba(90,60,30,.85)';cx.lineWidth=1.2;for(let i=0;i<4;i++){cx.beginPath();cx.moveTo(-8,-6+i*4);cx.lineTo(7,-6+i*4);cx.stroke()}cx.fillStyle=col;cx.font='800 8px Oxanium,sans-serif';cx.textAlign='center';cx.fillText('HISTORY',0,22);")
rep("g.radioQ.unshift([p.secret?'SECRET INTEL':'INTEL RECOVERED',", "g.radioQ.unshift([p.secret?'SECRET HISTORY PIECE':'HISTORY PIECE FOUND',")

# ---------------------------------------------------------------- cages + freed animals
a = s.find("for(const c of g.cages){if(c.rescued)continue;const o=get(c,()=>{const o=new T.Group();const cg=new T.LineSegments(")
b = s.find("v3AnimCreature(an,mo,DT,t)}}}", a) + len("v3AnimCreature(an,mo,DT,t)}}}")
assert a > 0 and b > a
s = s[:a] + r"""for(const c of g.cages){const o=get(c,()=>v3Cage());o.position.set(c.x,0,c.y);const dr=o.userData.door;dr.rotation.y+=((c.open?-1.95:0)-dr.rotation.y)*Math.min(1,DT*4);
  const ak=c.ak||(c.ak={});const an=get(ak,()=>{const cr=new T.Group();const a0=c.sp==='turtle'?v3Tortoise():v3Creature(c.sp||'fawn');cr.add(a0);cr.userData.a=a0;cr.scale.setScalar(.78);return cr});
  const ax=c.rescued&&c.ax!==undefined?c.ax:c.x,ay=c.rescued&&c.ay!==undefined?c.ay:c.y;an.position.set(ax,0,ay);const a0=an.userData.a;const mo=v3Track(an,ax,ay,DT);
  if(c.rescued)v3Face(an,mo,mo.spd>10?Math.atan2(mo.vz,mo.vx):(mo.yaw||0),DT,8);else an.rotation.y=Math.sin(t*.6+c.ph)*.6;
  if(a0&&(a0.userData.body||a0.userData.glb))v3AnimCreature(a0,mo,DT,t);if(c.rescued&&c.rt>3.6)an.scale.setScalar(.78*Math.max(.01,1-(c.rt-3.6)/.9))}""" + s[b:]
rep("for(const c of g.cages){c.ph+=dt;if(c.rescued){c.rt+=dt}}\n g.cages=g.cages.filter(c=>!(c.rescued&&c.rt>1.6));",
    "for(const c of g.cages){c.ph+=dt;if(c.rescued){c.rt+=dt;if(c.ax===undefined){c.ax=c.x;c.ay=c.y;c.ra=Math.atan2(c.y-g.P.y,c.x-g.P.x)+rnd(-.6,.6);c.rs=0}c.rs=Math.min(330,c.rs+dt*(c.rt<.5?120:420));const nx=c.ax+Math.cos(c.ra)*c.rs*dt,ny=c.ay+Math.sin(c.ra)*c.rs*dt;if(rockHit(g.L,nx,ny,16)||nx<40||ny<40||nx>g.L.w-40||ny>g.L.h-40)c.ra+=1.3;else{c.ax=nx;c.ay=ny}}}\n g.cages=g.cages.filter(c=>!(c.rescued&&c.rt>4.6));")
rep("if(c.rescued){const k=c.rt/1.6;cx.globalAlpha=1-k;drawCreature(cx,c.sp,c.x,c.y-k*140,.9,t,-Math.PI/2);cx.globalAlpha=1;continue}",
    "if(c.rescued){const k=clamp((c.rt-3.6)/.9,0,1);cx.globalAlpha=1-k;drawCreature(cx,c.sp,c.ax??c.x,c.ay??c.y,.9,t,c.ra??-Math.PI/2);cx.globalAlpha=1;continue}")

# ---------------------------------------------------------------- regional uniforms
rep("m.color.setRGB(.8*tn[0]*j,.8*tn[1]*j,.78*tn[2]*j);",
    "{const kn=ACT_KIT[G&&G.m?G.m.act:0]||'woodland';const cm=m.map?kitCamoTex(m.map,kn):null;if(cm){m.map=cm;m.color.setRGB(.96*j,.96*j,.96*j)}else m.color.setRGB(.8*tn[0]*j,.8*tn[1]*j,.78*tn[2]*j)}")
rep("const s2=r/17*.95,h=v3Human2({suit:'#4e5a3c',camo:true,armor:'#343e49',helmet:'#79816b',eye:'#ff3d6e',pouch:'#353f2a',glove:'#1c1e1a',boot:'#1e1c18',pack:'#3a4430',skin:'#2a2c26',s:s2});",
    "const s2=r/17*.95,K=regionKit(),h=v3Human2({suit:K[0],camo:true,armor:K[3],helmet:K[2],eye:'#ff3d6e',pouch:K[1],glove:'#1c1e1a',boot:'#1e1c18',pack:K[1],skin:'#2a2c26',s:s2});")
rep("plate(c,-17,-9,9,18,3,'#5a6a48','#2a3222',fl);\n   c.fillStyle=fl?'#fff':metal(c,10,'#4f6040','#1e2618');",
    "{const K=regionKit();plate(c,-17,-9,9,18,3,K[1],K[3],fl);\n   c.fillStyle=fl?'#fff':metal(c,10,K[0],K[3])}")

# ---------------------------------------------------------------- climbing (Great Wall + Antarctic ice wall missions only)
rep("function doJump(){const g=G;if(!g||mode!=='play'||g.snipe||g.mini)return;const P=g.P;if(P.hp<=0)return;",
    "function doJump(){const g=G;if(!g||mode!=='play'||g.snipe||g.mini)return;const P=g.P;if(P.hp<=0)return;if(climbTry(g,P))return;")
rep("P.seen=seen}\n const moving=hyp(P.vx,P.vy);", "P.seen=seen}\n if(P.climb)climbTick(g,P,dt);else climbHint(g,P);\n const moving=hyp(P.vx,P.vy);")
rep("if(g.m.iceWall)for(const e of g.en){if(e.type!=='icewall'||e.dead)continue;const t=34+P.r;", "if(g.m.iceWall&&!P.climb)for(const e of g.en){if(e.type!=='icewall'||e.dead)continue;const t=ICE_T+P.r;")
rep("const L=hh*2,Hh=250,W=70;const geo=new T.BoxGeometry(W,Hh,L,6,26,", "const L=hh*2,Hh=ICE_H,W=ICE_T*2;const geo=new T.BoxGeometry(W,Hh,L,6,40,")
# Great Wall at Badaling size: ~7.8 m high, ~6 m wide on top, towers ~12 m
rep("greatwall:{full:true,clear:0,solids(L){const s=[];for(const p of L.wall.pts){if(L.wall.gates.some(g=>hyp(g[0]-p[0],g[1]-p[1])<70))continue;s.push([p[0],p[1],26])}return s}},",
    "greatwall:{full:true,clear:0,solids(L){const s=[];for(const p of L.wall.pts){if(L.wall.gates.some(g=>hyp(g[0]-p[0],g[1]-p[1])<190))continue;s.push([p[0],p[1],GW_HALF])}return s}},")
rep("L.rocks=L.rocks.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<k.r+70));L.kelp=L.kelp.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<60));L.start.y=m.h*.85}",
    "L.rocks=L.rocks.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<k.r+GW_HALF+60));L.kelp=L.kelp.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<GW_HALF+40));L.start.y=m.h*.88}")
a = s.find(" if(ty==='greatwall'){const Wl=L.wall,gates=Wl.gates,gap=p=>")
b = s.find("return}", s.find("for(let k=-3;k<=3;k++)for(const v of[-40,40])", a)) + len("return}")
assert a > 0 and b > a
s = s[:a] + r""" if(ty==='greatwall'){const Wl=L.wall,gates=Wl.gates,gap=p=>gates.some(q=>hyp(q[0]-p[0],q[1]-p[1])<70),H=GW_H,Wd=GW_HALF*2,TH=H+170;
  for(let i=0;i<Wl.pts.length-1;i++){const p=Wl.pts[i],q=Wl.pts[i+1];if(gap(p)||gap(q))continue;const an=Math.atan2(q[1]-p[1],q[0]-p[0]),mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2,ln=hyp(q[0]-p[0],q[1]-p[1])+3,nx=-Math.sin(an),nz=Math.cos(an);
   B.box(ln,H,Wd,mx,0,mz,{ry:-an,col:'#8e8676'});B.box(ln,3,Wd-40,mx,H,mz,{ry:-an,col:'#a39b88'});
   for(const o of[-1,1])B.box(ln,o<0?28:42,20,mx+nx*o*(Wd/2-10),H,mz+nz*o*(Wd/2-10),{ry:-an,col:'#7e7666'});
   if(i%2===0)B.box(11,32,20,mx+nx*(Wd/2-10),H+42,mz+nz*(Wd/2-10),{ry:-an,col:'#6e665a'})}
  for(const p of Wl.towers){const i=Wl.raw.indexOf(p),a=Wl.raw[Math.max(0,i-1)],b=Wl.raw[Math.min(Wl.raw.length-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0]),cu=Math.cos(an),su=Math.sin(an);const at=(u,v)=>[p[0]+cu*u-su*v,p[1]+su*u+cu*v];
   if(gates.includes(p)){for(const u of[-105,105]){const[x,z]=at(u,0);B.box(90,TH,300,x,0,z,{ry:-an,col:'#7e7666'})}const[x,z]=at(0,0);B.box(122,TH-230,300,x,230,z,{ry:-an,col:'#7e7666'});for(const v of[-152,152]){const[a2,b2]=at(0,v);B.box(70,16,6,a2,250,b2,{ry:-an,col:'#c8442a'})}}
   else B.box(300,TH,300,p[0],0,p[1],{ry:-an,col:'#7e7666'});
   for(let k=-6;k<=6;k++)for(const v of[-146,146]){if(k%2)continue;const[x,z]=at(k*24,v);B.box(14,26,10,x,TH,z,{ry:-an,col:'#6a6254'})}for(let k=-6;k<=6;k+=2)for(const u of[-146,146]){const[x,z]=at(u,k*24);B.box(10,26,14,x,TH,z,{ry:-an,col:'#6a6254'})}
   for(const u of[-80,0,80])for(const v of[-151,151]){if(gates.includes(p)&&u===0)continue;const[x,z]=at(u,v);B.box(26,46,4,x,TH-150,z,{ry:-an,col:'#1a1612'})}}return}"""[1:] + s[b:]
rep("cx.save();cx.translate(14,18);path();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=50;cx.stroke();cx.restore();\n  path();cx.strokeStyle='#6e665a';cx.lineWidth=50;cx.stroke();path();cx.strokeStyle='#9a9282';cx.lineWidth=36;cx.stroke();path();cx.strokeStyle='#b4ac9a';cx.lineWidth=28;cx.stroke();",
    "cx.save();cx.translate(40,50);path();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=GW_HALF*2;cx.stroke();cx.restore();\n  path();cx.strokeStyle='#6e665a';cx.lineWidth=GW_HALF*2;cx.stroke();path();cx.strokeStyle='#9a9282';cx.lineWidth=GW_HALF*2-30;cx.stroke();path();cx.strokeStyle='#b4ac9a';cx.lineWidth=GW_HALF*2-60;cx.stroke();")
rep("for(const o of[-21,21]){cx.save();cx.beginPath();Wl.raw.forEach", "for(const o of[-GW_HALF+12,GW_HALF-12]){cx.save();cx.beginPath();Wl.raw.forEach")
rep("cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-30,-24,74,74);cx.fillStyle='#7a7264';cx.fillRect(-40,-40,80,80);cx.fillStyle='#9a9282';cx.fillRect(-32,-32,64,64);cx.fillStyle='#6a6254';for(let i=0;i<8;i++){cx.fillRect(-40+i*10,-40,6,6);cx.fillRect(-40+i*10,34,6,6);cx.fillRect(-40,-40+i*10,6,6);cx.fillRect(34,-40+i*10,6,6)}if(gate){cx.fillStyle='#3a2e22';cx.fillRect(-18,-50,36,100);cx.fillStyle='#c8442a';cx.fillRect(-20,-6,40,12)}",
    "cx.scale(3.75,3.75);cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-30,-24,74,74);cx.fillStyle='#7a7264';cx.fillRect(-40,-40,80,80);cx.fillStyle='#9a9282';cx.fillRect(-32,-32,64,64);cx.fillStyle='#6a6254';for(let i=0;i<8;i++){cx.fillRect(-40+i*10,-40,6,6);cx.fillRect(-40+i*10,34,6,6);cx.fillRect(-40,-40+i*10,6,6);cx.fillRect(34,-40+i*10,6,6)}if(gate){cx.fillStyle='#3a2e22';cx.fillRect(-16,-50,32,100);cx.fillStyle='#c8442a';cx.fillRect(-20,-6,40,12)}")
# mission flags + radio
s, n = re.subn(r"(\{id:'as1',cont:'as',act:13,lm:'greatwall',pin:'wall',)", r"\1climb:true,", s); assert n == 1
rep('["MIRA","Use the tower gates to get through the wall."]', '["MIRA","Go through the tower gates, or climb the wall: it is almost 8 m high here. Press JUMP at the wall."]')
s, n = re.subn(r"(\{id:'[a-z0-9]+',[^\n]*?)(iceWall:)", r"\1climb:true,\2", s); assert n == 1, n

# ---------------------------------------------------------------- Amazon: dense rainforest and a far wider river with a long rope bridge
rep("const want=boss?6:Math.round(m.w*m.h/95000);let tries=0;\n while(L.rocks.length<want&&tries++<900){",
    "const want=boss?6:Math.round(m.w*m.h/95000*(m.dense||1));let tries=0;\n while(L.rocks.length<want&&tries++<(m.dense?3000:900)){")
rep("if(L.rocks.some(o=>hyp(o.x-x,o.y-y)<o.r+r+95))continue;", "if(L.rocks.some(o=>hyp(o.x-x,o.y-y)<o.r+r+(m.dense?22:95)))continue;")
rep("const nk=Math.floor(rng()*4);", "const nk=Math.floor(rng()*(m.dense?9:4));")
a = s.find(" if(m.lm==='amazon'){const pts=[];for(let i=0;i<=40;i++)")
b = s.find("L.start={x:220,y:clamp(pts[2][1]+260,120,m.h-120)};return}", a) + len("L.start={x:220,y:clamp(pts[2][1]+260,120,m.h-120)};return}")
assert a > 0 and b > a
s = s[:a] + r""" if(m.lm==='amazon'||m.river){const rv=m.river||{},yc=rv.y??.5,amp=rv.amp??.14,hw=rv.hw||96,pts=[];for(let i=0;i<=40;i++){const t=i/40;pts.push([m.w*(-.02+t*1.04),m.h*(yc+Math.sin(t*4.6+.5)*amp)])}const res=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];const n=Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/40);for(let k=0;k<n;k++)res.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  const bi=Math.floor(res.length*(rv.bridge??.45));L.river={pts,res,hw,bridge:res[bi],bang:Math.atan2(res[bi+1][1]-res[bi][1],res[bi+1][0]-res[bi][0])};
  L.rocks=L.rocks.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<k.r+hw+50));L.kelp=L.kelp.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<hw+30));
  const[bx,by]=L.river.bridge,tx=Math.cos(L.river.bang),ty=Math.sin(L.river.bang),nx=-ty,ny=tx;
  for(const p of res){const al=Math.abs((p[0]-bx)*tx+(p[1]-by)*ty);if(al<hw+110)continue;L.rocks.push({x:p[0],y:p[1],r:hw,cr:hw,inv:true,water:true})}
  for(let a=-(hw+110);a<=hw+110;a+=70){if(Math.abs(a)<100)continue;for(let b=-hw+45;b<=hw-45;b+=80)L.rocks.push({x:bx+tx*a+nx*b,y:by+ty*a+ny*b,r:55,cr:55,inv:true,water:true})}
  if(m.lm==='amazon'){L.start={x:220,y:clamp(pts[2][1]+hw+260,120,m.h-120)};return}}"""[1:] + s[b:]
rep(" if(ty==='amazon'){const R=L.river;const strip=", " if(L.river){const R=L.river;const strip=")
rep("strip(118,.6,'#8a7a4a');strip(96,2,'#5e4c2a',.9);const[bx,bz]=R.bridge,ba=R.bang+Math.PI/2;const ca=Math.cos(ba),sa=Math.sin(ba);B.box(300,8,92,bx,10,bz,{ry:-ba,col:'#8a5e38'});for(const o of[-44,44]){B.box(300,16,5,bx-sa*o,18,bz+ca*o,{ry:-ba,col:'#5a3a22'});for(let i=-3;i<=3;i++)B.cyl(4,34,bx+ca*i*48-sa*o,0,bz+sa*i*48+ca*o,{col:'#4a3020'})}return}",
    r"""strip(R.hw+70,.6,'#6e5e38');strip(R.hw,2,'#3a3420',.96);const[bx,bz]=R.bridge,ba=R.bang+Math.PI/2;const ca=Math.cos(ba),sa=Math.sin(ba),BL=2*R.hw+180,nP=Math.ceil(BL/96);B.box(BL,8,92,bx,10,bz,{ry:-ba,col:'#8a5e38'});
  for(const o of[-44,44]){B.box(BL,5,5,bx-sa*o,44,bz+ca*o,{ry:-ba,col:'#7a5a34'});B.box(BL,16,5,bx-sa*o,18,bz+ca*o,{ry:-ba,col:'#5a3a22'});for(let i=-nP;i<=nP;i++)B.cyl(4,i%2?46:70,bx+ca*i*48-sa*o,i%2?0:-24,bz+sa*i*48+ca*o,{col:'#4a3020'})}
  {const rr=mulberry(9);for(let i=0;i<R.res.length;i+=2){const p=R.res[i],q=R.res[Math.min(R.res.length-1,i+1)],an=Math.atan2(q[1]-p[1],q[0]-p[0]),nx=-Math.sin(an),nz=Math.cos(an);for(const sd of[-1,1]){if(hyp(p[0]-bx,p[1]-bz)<160)continue;for(let k=0;k<4;k++){const o=R.hw+20+rr()*70;B.cone(1.4+rr()*1.4,28+rr()*40,p[0]+nx*sd*o+(rr()-.5)*30,0,p[1]+nz*sd*o+(rr()-.5)*30,{col:rr()<.5?'#3e5a26':'#567030',rx:(rr()-.5)*.6,rz:(rr()-.5)*.6})}if(i%4===0){const o=R.hw+60+rr()*40;B.sph(26+rr()*20,16+rr()*10,26+rr()*20,p[0]+nx*sd*o,4,p[1]+nz*sd*o,{col:rr()<.5?'#2f4f22':'#3a5a28'})}}}}
  if(ty==='amazon')return}""")
rep("path();cx.strokeStyle='#8a7a4a';cx.lineWidth=230;cx.stroke();path();cx.strokeStyle='#6a5a34';cx.lineWidth=200;cx.stroke();path();cx.strokeStyle='#5a4a28';cx.lineWidth=176;cx.stroke();",
    "path();cx.strokeStyle='#8a7a4a';cx.lineWidth=R.hw*2+140;cx.stroke();path();cx.strokeStyle='#6a5a34';cx.lineWidth=R.hw*2+20;cx.stroke();path();cx.strokeStyle='#5a4a28';cx.lineWidth=R.hw*2-20;cx.stroke();")
rep("cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-36,-140,84,290);cx.fillStyle='#7a5432';cx.fillRect(-46,-150,92,300);cx.fillStyle='#9a6e44';for(let i=0;i<30;i++)cx.fillRect(-44,-148+i*10,88,7);cx.fillStyle='#4a3020';cx.fillRect(-50,-150,8,300);cx.fillRect(42,-150,8,300);cx.restore();\n  return}",
    "const BL=2*R.hw+180;cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-36,-BL/2+10,84,BL-10);cx.fillStyle='#7a5432';cx.fillRect(-46,-BL/2,92,BL);cx.fillStyle='#9a6e44';for(let i=0;i<BL/10;i++)cx.fillRect(-44,-BL/2+2+i*10,88,7);cx.fillStyle='#4a3020';cx.fillRect(-50,-BL/2,8,BL);cx.fillRect(42,-BL/2,8,BL);cx.restore();\n  if(lm.type==='amazon')return}")
rep("{id:'sa1',cont:'sa',act:4,lm:'amazon',pin:'amazon',site:'Amazon River, Brazil',era:'1542',name:'River of the Amazons',kind:'Mission',w:2600,h:1700,",
    "{id:'sa1',cont:'sa',act:4,lm:'amazon',pin:'amazon',site:'Amazon River, Brazil',era:'1542',name:'River of the Amazons',kind:'Mission',w:3600,h:3000,dense:2.4,river:{hw:460,amp:.12},")

# ---------------------------------------------------------------- carved interiors: new styles, mouths on the south side, landmark + interior together
rep("if(q.lime){wall='#cdbd98';flo='#9e8d6c'}", "if(q.lime){wall='#cdbd98';flo='#9e8d6c'}if(q.earth){wall='#8f6e4a';flo='#6e5638'}if(q.jade){wall='#66705a';flo='#4f5844'}")
rep("if(hz&&ay===q.y0&&q.y0<z.y0)continue;", "if(hz&&ay===q.y0&&q.y0<z.y0)continue;if(hz&&ay===q.y1&&q.y1>z.y1)continue;")
rep("const inr=!!carveRoomAt(g.L,g.P.x,g.P.y,0)&&g.P.y>g.L.carve.z.y0+40;", "const cz=g.L.carve.z,inr=!!carveRoomAt(g.L,g.P.x,g.P.y,0)&&g.P.y>cz.y0+40&&g.P.y<cz.y1-40;")
rep("function v3Landmark(g,sc,B){if(g.L.carve){v3Carve(g,sc,B);return}", "function v3Landmark(g,sc,B){if(g.L.carve){v3Carve(g,sc,B);if(!g.m.lmToo)return}")
rep("if(g.m.interior==='dome')guard('dome',()=>v3DomeShell(g,sc,B));", "if(g.m.interior==='dome')guard('dome',()=>v3DomeShell(g,sc,B));if(g.m.interior==='qinpits')guard('qinhall',()=>v3QinHall(g,sc,B));")
rep("markGround(g,t){const L=g.L,lm=L.lm;if(L.carve){drawCarve(g,t);return}", "markGround(g,t){const L=g.L,lm=L.lm;if(L.carve&&!g.m.lmToo){drawCarve(g,t);return}")
rep(" drawLandmark(g,t)}\nfunction drawLandmark(g,t){", " drawLandmark(g,t);if(L.carve&&g.m.lmToo)drawCarve(g,t)}\nfunction drawLandmark(g,t){")
rep("function drawCarve(g,t){const L=g.L,C=L.carve,z=C.z;cx.save();cx.fillStyle='#b99a68';cx.fillRect(z.x0-600,z.y0,z.x1-z.x0+1200,z.y1-z.y0+600);\n cx.strokeStyle='rgba(90,66,36,.35)';cx.lineWidth=3;for(let k=0;k<14;k++){const y=z.y0+k*126;cx.beginPath();cx.moveTo(z.x0-600,y);cx.lineTo(z.x1+600,y);cx.stroke()}",
    "function drawCarve(g,t){const L=g.L,C=L.carve,z=C.z;cx.save();if(g.m.lmToo){cx.fillStyle='rgba(40,30,20,.82)';cx.fillRect(z.x0,z.y0,z.x1-z.x0,z.y1-z.y0)}else{cx.fillStyle='#b99a68';cx.fillRect(z.x0-600,z.y0,z.x1-z.x0+1200,z.y1-z.y0+600);\n cx.strokeStyle='rgba(90,66,36,.35)';cx.lineWidth=3;for(let k=0;k<14;k++){const y=z.y0+k*126;cx.beginPath();cx.moveTo(z.x0-600,y);cx.lineTo(z.x1+600,y);cx.stroke()}}")
rep(" for(const[x,y]of C.def.torches||[]){cx.fillStyle=`rgba(255,170,60,${.6+.3*Math.sin(t*9+x)})`;cx.beginPath();cx.arc(x,y,6,0,TAU);cx.fill()}cx.restore()}",
    r""" for(const[x,y]of C.def.torches||[]){cx.fillStyle=`rgba(255,170,60,${.6+.3*Math.sin(t*9+x)})`;cx.beginPath();cx.arc(x,y,6,0,TAU);cx.fill()}
 const Z=C.def.puzzle;if(Z){Z.plates.forEach((p,i)=>{const lit=g.puz&&(g.puz.lit.includes(i)||g.puz.done);cx.fillStyle=lit?'#e8c46a':'#8a7a5a';cx.fillRect(p[0]-26,p[1]-26,52,52);cx.fillStyle='#1a120a';cx.font='800 18px Oxanium,sans-serif';cx.textAlign='center';cx.fillText('ABCD'[i],p[0],p[1]+6);cx.fillStyle='#f4ead2';cx.font='600 11px system-ui,sans-serif';cx.fillText(Z.labels[i],p[0],p[1]-34)});
  if(Z.relic&&!g.relicGot){cx.fillStyle=`rgba(255,210,122,${.5+.3*Math.sin(t*4)})`;cx.beginPath();cx.arc(Z.relic.x,Z.relic.y,22,0,TAU);cx.fill()}}cx.restore()}""")
# puzzle tick + 3D plates / vault door / relic altar
rep("if(g.m.nofire)guard('stealth',()=>domeStealth(g,dt));", "if(g.L.carve&&g.L.carve.def.puzzle)guard('puzzle',()=>puzzleTick(g,dt));if(g.m.nofire)guard('stealth',()=>domeStealth(g,dt));")
rep("for(const p of g.pods){if(p.got)continue;const o=get(p,()=>v3HistoryPiece(p.secret));",
    r"""{const C=g.L.carve,Z=C&&C.def.puzzle;if(Z){const K=g.pzk||(g.pzk={pl:[],door:{},relic:{}});Z.plates.forEach((p,i)=>{const key=K.pl[i]||(K.pl[i]={});const o=get(key,()=>v3Plate({label:Z.labels[i],sym:'ABCD'[i]}));o.position.set(p[0],0,p[1]);const lit=!!(g.puz&&(g.puz.lit.includes(i)||g.puz.done));if(o.userData.lit!==lit){o.userData.lit=lit;o.userData.top.material.emissive.set(lit?'#c89a2a':'#000000');o.userData.top.position.y=lit?5:8}});
  const dob=get(K.door,()=>{const o=new T.Group();const m=new T.Mesh(v3Geo('box'),v3S('#7a6a52',{rough:.9}));m.scale.set(Z.door[2],Z.door[3],18);m.position.y=Z.door[3]/2;m.castShadow=true;o.add(m);if(Z.door[4])o.rotation.y=Math.PI/2;return o});const op=!!C.open[Z.vault];if(op&&!K.ot)K.ot=g.t;dob.position.set(Z.door[0],op?-(Z.door[3]+6)*Math.min(1,(g.t-K.ot)/1.6):0,Z.door[1]);
  if(Z.relic&&!g.relicGot){const ro=get(K.relic,()=>{const o=new T.Group();const al=new T.Mesh(v3Geo('box'),v3S('#6e6452',{rough:.9}));al.scale.set(70,40,40);al.position.y=20;o.add(al);const md=relicModel(Z.relic.k);md.position.y=64;o.add(md);o.userData.md=md;const gl=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:0xffd27a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));gl.scale.set(150,150,1);gl.position.y=64;o.add(gl);return o});ro.position.set(Z.relic.x,0,Z.relic.y);ro.userData.md.rotation.y=t*.8}}}
 for(const p of g.pods){if(p.got)continue;const o=get(p,()=>v3HistoryPiece(p.secret));""")

# ---------------------------------------------------------------- the three mazes
MAZES = r"""
/* v54 mazes: each secret armory sits behind a chronology-plates puzzle */
INTERIORS.khufu.rooms.push({id:'gzin',n:"Robbers' Crawl",x0:800,y0:5040,x1:1000,y1:5110,c:120,rough:1},...mazeRooms({id:'gz',n:"The Robbers' Maze",x0:100,y0:3840,cols:6,rows:12,cell:130,w:78,c:120,seed:41,entry:[5,9],style:{rough:1}}),
 {id:'gzout',n:"The Robbers' Maze",x0:130,y0:3770,x1:205,y1:3920,c:120,rough:1},{id:'gzplates',n:'Hall of Ages',x0:100,y0:3480,x1:520,y1:3790,c:200},{id:'gzpass',n:'Secret Armory',x0:280,y0:3440,x1:340,y1:3500,c:150,sealed:'gzvault'},{id:'gzarm',n:'Secret Armory',x0:140,y0:3200,x1:480,y1:3450,c:200});
INTERIORS.khufu.torches.push([150,3520],[490,3520],[160,3240],[460,3240],[830,5075],[420,4520],[180,4200]);
INTERIORS.khufu.puzzle={room:'gzplates',vault:'gzvault',door:[310,3485,64,150,0],plates:[[170,3650],[270,3650],[370,3650],[470,3650]],
 labels:["Caliph al-Ma'mun's workers tunnel in","Khufu's pyramid is built","Muons reveal the Big Void","The Great Sphinx is carved"],order:[2,0,3,1],relic:{k:'sunbow',x:310,y:3320},
 hint:"These plates tell the pyramid's story. Step on them oldest first. Remember, the Sphinx was carved for Khufu's son, Khafre."};
INTERIORS.qinpits={zone:[700,120,2000,860],start:[420,2200],rooms:[{id:'qgate',n:'Exhibition Hall Door',x0:1100,y0:700,x1:1220,y1:1000,c:150,earth:1},...mazeRooms({id:'qm',n:'The Buried Corridors',x0:700,y0:140,cols:8,rows:5,cell:125,w:76,c:140,seed:77,entry:[3,4],style:{earth:1}}),
 {id:'qout',n:'The Buried Corridors',x0:1600,y0:165,x1:1740,y1:240,c:140,earth:1},{id:'qplates',n:'Hall of the Generals',x0:1720,y0:150,x1:1980,y1:470,c:200,earth:1},{id:'qpass',n:'Secret Armory',x0:1820,y0:460,x1:1880,y1:530,c:150,earth:1,sealed:'qvault'},{id:'qarm',n:'Secret Armory',x0:1740,y0:520,x1:1960,y1:840,c:200,earth:1}],
 torches:[[1160,760],[720,160],[1980,160],[1730,460],[1750,830],[1950,830],[1000,450],[1400,300]],
 puzzle:{room:'qplates',vault:'qvault',door:[1850,495,64,150,0],plates:[[1790,240],[1910,240],[1790,390],[1910,390]],
  labels:["Farmers digging a well find the army","The museum over the pits opens","Qin unites China under one emperor","The clay army is buried"],order:[2,3,0,1],relic:{k:'qinbow',x:1850,y:700},
  hint:"Step on the plates oldest first. China was united in 221 BCE, and the museum opened five years after the farmers' find."}};
INTERIORS.jade={zone:[860,380,1740,1120],start:[1300,3050],rooms:[{id:'jgate',n:'Under the Great Stair',x0:1250,y0:950,x1:1350,y1:1240,c:100,jade:1},...mazeRooms({id:'jm',n:"The Wardens' Labyrinth",x0:880,y0:640,cols:7,rows:3,cell:120,w:70,c:100,seed:23,entry:[3,2],style:{jade:1}}),
 {id:'jout',n:"The Wardens' Labyrinth",x0:1265,y0:600,x1:1335,y1:700,c:100,jade:1},{id:'jplates',n:'Chamber of Seasons',x0:1100,y0:460,x1:1500,y1:620,c:200,jade:1},{id:'jpass',n:'Secret Armory',x0:1490,y0:510,x1:1530,y1:570,c:140,jade:1,sealed:'jvault'},{id:'jarm',n:'Secret Armory',x0:1520,y0:440,x1:1665,y1:620,c:200,jade:1}],
 torches:[[1300,1000],[900,700],[1700,700],[1110,470],[1490,470],[1650,600],[1000,960],[1600,960]],
 puzzle:{room:'jplates',vault:'jvault',door:[1510,540,64,140,1],plates:[[1160,540],[1250,540],[1340,540],[1430,540]],
  labels:["Orellana sails down the Amazon","Lidar reveals the hidden Upano towns","The Upano Valley towns are built","Huge earthworks are dug in the west"],order:[2,3,0,1],relic:{k:'blowgun',x:1592,y:530},
  hint:"Oldest first. The Upano towns are about 2,500 years old, the western earthworks about 2,000."}};
function v3QinHall(g,sc,B){const T=THREE,x0=700,x1=2000,z0=120,z1=860,H=260,col='#c9c2b2';
 B.box(x1-x0+40,H,20,(x0+x1)/2,0,z0-10,{col});B.box(1100-x0+20,H,20,(x0+1100)/2-10,0,z1+10,{col});B.box(x1-1220+20,H,20,(1220+x1)/2+10,0,z1+10,{col});B.box(120,H-150,20,1160,150,z1+10,{col});
 B.box(20,H,z1-z0+40,x0-10,0,(z0+z1)/2,{col});B.box(20,H,z1-z0+40,x1+10,0,(z0+z1)/2,{col});
 const roof=new T.Mesh(new T.CylinderGeometry((z1-z0)/2+40,(z1-z0)/2+40,x1-x0+80,40,1,true,0,Math.PI),v3S('#8e969c',{rough:.45,metal:.6,ds:true}));roof.rotation.z=Math.PI/2;roof.scale.set(.5,1,1);roof.position.set((x0+x1)/2,H,(z0+z1)/2);roof.castShadow=true;sc.add(roof);
 for(const[x,z]of[[1745,175],[1955,175],[1760,560],[1940,560],[1760,820],[1940,820]]){B.cyl(9,42,x,0,z,{col:'#8a7462'});B.box(18,30,12,x,40,z,{col:'#9a8470'});B.sph(7,8,7,x,78,z,{col:'#7a6656'})}}
"""
rep("function carveSetup(L,m){", MAZES.lstrip('\n') + "function carveSetup(L,m){")
rep("{id:'as2',cont:'as',act:14,lm:'terracotta',pin:'xian',site:\"Xi'an, China\",era:'210 BCE',name:'The Terracotta Army',kind:'Mission',w:2700,h:1800,",
    "{id:'as2',cont:'as',act:14,lm:'terracotta',pin:'xian',site:\"Xi'an, China\",era:'210 BCE',name:'The Terracotta Army',kind:'Mission',w:2700,h:2400,interior:'qinpits',lmToo:true,lmPos:[.45,.66],")
rep("name:'Temple of the Jade Wardens',kind:'Mission',w:2600,h:2200,seed:3404,reward:250,skin:{trooper:'guardian'},lmPos:[.5,.3],",
    "name:'Temple of the Jade Wardens',kind:'Mission',w:2600,h:3400,seed:3404,reward:250,skin:{trooper:'guardian'},lmPos:[.5,.22],interior:'jade',lmToo:true,dense:2.4,river:{y:.66,amp:.04,hw:420,bridge:.5},")
rep("{t:'extract',at:[1300,1220],label:\"Reach the Sun Gate\"}", "{t:'extract',at:[1300,1300],label:\"Reach the Sun Gate\"}")
rep("for(const ix of[-1,0,1])s.push([ix*90,430,60]);s.push([-170,440,40],[170,440,40],[-150,560,30],[150,560,30]);return s}",
    "s.push([-90,420,42],[90,420,42],[-90,340,42],[90,340,42],[-170,440,40],[170,440,40],[-150,560,30],[150,560,30]);return s}")
rep("B.box(200,top/N,dd,X(0),yb,Z((zi+zB-30)/2),{col:'#8b8a72'});",
    "if(yb<120){for(const sd of[-1,1])B.box(45,top/N,dd,X(sd*77.5),yb,Z((zi+zB-30)/2),{col:'#8b8a72'})}else B.box(200,top/N,dd,X(0),yb,Z((zi+zB-30)/2),{col:'#8b8a72'});")
rep("if(L.carve&&!carveOK(L,x,y,Math.min(clr,60)))continue;\n  if(g.cages.some(",
    "if(L.carve&&!carveOK(L,x,y,Math.min(clr,60)))continue;if(L.carve){const q=carveRoomAt(L,x,y,0),Z=L.carve.def.puzzle;if(q&&(q.maze||q.sealed||/arm$/.test(q.id)||(Z&&q.id===Z.room)))continue}\n  if(g.cages.some(")
rep("return new T.MeshStandardMaterial({envMapIntensity:.35,color:v3c(col),roughness:.22,metalness:0,normalMap:nm,normalScale:new T.Vector2(.5,.5),transparent:true,opacity:op,side:T.DoubleSide})",
    "return new T.MeshStandardMaterial({envMapIntensity:.9,color:v3c(col),roughness:.07,metalness:.05,normalMap:nm,normalScale:new T.Vector2(.9,.9),transparent:true,opacity:op,side:T.DoubleSide})")
open(p, 'w', encoding='utf-8').write(s); print('v54 ok')
