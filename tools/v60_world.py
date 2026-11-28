#!/usr/bin/env python3
"""v60: life-size Colosseum + Arch of Titus (eu2 map 12400 x 10600), character rim light and smoother motion,
better-looking history pieces."""
import sys, os
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
here = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)
col = open(os.path.join(here, 'v60_colosseum.js'), encoding='utf-8').read()
pol = open(os.path.join(here, 'v60_polish.js'), encoding='utf-8').read()
rep("function v3HistoryPiece(secret){", "function v3HistoryPieceOld(secret){")
rep("function v3QinHall(g,sc,B){", col + "\n" + pol + "\nfunction v3QinHall(g,sc,B){")
# landmark definition, sprite resolution cap, init hook, 3D case
i = s.index(" colosseum:{w:640"); j = s.index("\n stonehenge:", i)
s = s[:i] + " colosseum:{w:10100,h:8650,clear:1.0,rs:.22,init:(L,lm)=>colInit(L,lm),draw(x,r){colDraw2D(x,r)}}," + s[j:]
rep("RS=Math.min(RS,8000/Math.max(d.w,d.h),Math.sqrt(16e6/(d.w*d.h)));", "RS=Math.min(RS,8000/Math.max(d.w,d.h),Math.sqrt(16e6/(d.w*d.h)));if(d.rs)RS=Math.min(RS,d.rs);")
rep("if(d.solids){for(const[sx,sy,sr,wt]of d.solids(L))L.rocks.push({x:lm.x+sx,y:lm.y+sy,r:sr,cr:sr,inv:true,water:!!wt})}",
    "if(d.solids){for(const[sx,sy,sr,wt]of d.solids(L))L.rocks.push({x:lm.x+sx,y:lm.y+sy,r:sr,cr:sr,inv:true,water:!!wt})}if(d.init)d.init(L,lm);")
i = s.index("case'colosseum':{const RX=290"); j = s.index("break}", i) + len("break}")
s = s[:i] + "case'colosseum':{v3Colosseum(g,sc,B);break}" + s[j:]
# analytic ring collision joins the carve checks
rep("function carveOK(L,x,y,r){const C=L.carve;", "function carveOK(L,x,y,r){if(L.ring&&!ringOK(L,x,y,r))return false;return carveOKc(L,x,y,r)}\nfunction carveOKc(L,x,y,r){const C=L.carve;")
rep("function carveFix(L,o,r){if(carveOK(L,o.x,o.y,r))return false;", "function carveFix(L,o,r){if(carveOK(L,o.x,o.y,r))return false;if(L.ring&&!ringOK(L,o.x,o.y,r)){ringFix(L,o,r);return true}")
# the mission at the new scale
rep("w:2600,h:2900,interior:'hypogeum',lmToo:true,lmPos:[.55,.62],", "w:12400,h:10600,interior:'hypogeum',lmToo:true,lmPos:[5150/12400,5150/10600],")
rep("[{t:'extract',at:[760,2400],label:\"Reach the Arch of Constantine\"}]],\n  spawn:{trooper:7,eel:4,turret:3,mine:4,drone:5},",
    "[{t:'extract',at:[2250,9600],label:\"Reach the Arch of Titus\"}]],\n  spawn:{trooper:12,eel:5,turret:5,mine:6,drone:7},")
SHIFT = """/* v60: the Ludus Magnus and its hypogeum move east of the life-size Colosseum */
(function(){const D=INTERIORS.hypogeum,dx=10000,dy=4500;D.zone=[D.zone[0]+dx,D.zone[1]+dy,D.zone[2]+dx,D.zone[3]+dy];D.start=[11400,9800];for(const q of D.rooms){q.x0+=dx;q.x1+=dx;q.y0+=dy;q.y1+=dy}
 D.portals=[{x:5150,y:5150,r:42,to:[1470+dx,980+dy],label:'Arena lift: down to the hypogeum'},{x:1615+dx,y:830+dy,r:40,to:[5150,5262],label:'Arena lift: up to the arena'}];
 D.torches=D.torches.map(([x,y])=>[x+dx,y+dy]);const Z=D.puzzle;Z.door[0]+=dx;Z.door[1]+=dy;Z.plates=Z.plates.map(([x,y])=>[x+dx,y+dy]);Z.relic.x+=dx;Z.relic.y+=dy})();
"""
rep("/* v59 the Ludus Magnus,", SHIFT + "/* v59 the Ludus Magnus,")
i = s.index("function v3LudusShell("); j = s.index("\nfunction ", i + 10); sh = s[i:j]
for a, b in [("x0=500,x1=2300,z0=150,z1=1050", "x0=10500,x1=12300,z0=4650,z1=5550"), ("1400", "11400"), ("1540", "11540"), ("1470", "11470"), ("lx=1585,lz=830", "lx=11585,lz=5330"), ("[880,960,1040,1120]", "[5380,5460,5540,5620]")]:
    assert a in sh, a; sh = sh.replace(a, b)
s = s[:i] + sh + s[j:]
# smoother motion: pop filter + critically damped turning + smoothed frame time
rep("if(d>90||dt<=0){m.vx=m.vz=m.spd=0;m.d=0;return m}", "if(d>90||dt<=0){m.vx=m.vz=m.spd=0;m.d=0;m.ox=m.oz=0;return m}\n {const dec=Math.exp(-dt*14);m.ox=(m.ox||0)*dec;m.oz=(m.oz||0)*dec;const ex=dx-m.vx*dt,ez=dz-m.vz*dt,el=Math.hypot(ex,ez);if(el>5&&el<40&&m.spd>4){m.ox=clamp(m.ox-ex*.7,-30,30);m.oz=clamp(m.oz-ez*.7,-30,30)}}")
rep("function v3Face(o,m,target,dt,rate){m.yaw=m.yaw==null?target:angLerp(m.yaw,target,1-Math.exp(-dt*(rate||12)));o.rotation.y=-m.yaw}",
    "function v3Face(o,m,target,dt,rate){rate=rate||12;if(m.yaw==null){m.yaw=target;m.yv=0}else if(rate>=16)m.yaw=angLerp(m.yaw,target,1-Math.exp(-dt*rate));else{let d=target-m.yaw;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;const w=rate*.85,h=Math.min(dt,.05);m.yv=(m.yv||0)+(w*w*d-2*w*(m.yv||0))*h;m.yaw+=m.yv*h;m.yaw=((m.yaw+Math.PI)%TAU+TAU)%TAU-Math.PI}o.rotation.y=-m.yaw;if(m.ox||m.oz){o.position.x+=m.ox;o.position.z+=m.oz}}")
rep("{const nw=performance.now();V3.dt=V3.lt?clamp((nw-V3.lt)/1000,0,.05):1/60;V3.lt=nw}const DT=V3.dt;",
    "{const nw=performance.now();const raw=V3.lt?clamp((nw-V3.lt)/1000,0,.05):1/60;V3.dts=V3.dts&&Math.abs(raw-V3.dts)<.02?V3.dts+(raw-V3.dts)*.3:raw;V3.dt=V3.dts;V3.lt=nw}const DT=V3.dt;try{rimTick()}catch(_){}")
rep("function frame(now){const iv=now-last,fj0=performance.now();const dt=Math.min(.05,Math.max(0,(now-last)/1000));",
    "function frame(now){const iv=now-last,fj0=performance.now();const dtr=Math.min(.05,Math.max(0,(now-last)/1000));V3.fdt=V3.fdt&&Math.abs(dtr-V3.fdt)<.02?V3.fdt+(dtr-V3.fdt)*.3:dtr;const dt=V3.fdt;")
rep("return new THREE.Mesh(v3Loft(secs,14,v3White()),mat)}", "return new THREE.Mesh(v3Loft(secs,MOB?14:20,v3White()),mat)}")
rep("if(o.userData.spin)o.userData.spin.rotation.y=t*1.1}", "if(o.userData.spin)o.userData.spin.rotation.y=t*1.1;if(o.userData.fx)hpFx(o,t)}")
rep("window.__NS={A,", "window.__NS={A,carveOK:(L,x,y,r)=>carveOK(L,x,y,r),pushOut:(L,o,r)=>pushOut(L,o,r),")
rep('Even the emperors never had a show like that."]]}},', 'Even the emperors never had a show like that."],["LENA","The arch you just ran through is the Arch of Titus. It honours his capture of Jerusalem in 70 CE, and inside the passage a relief shows Roman soldiers carrying the menorah from the Temple."]]}},')
open(p, 'w', encoding='utf-8').write(s); print('v60 ok')
