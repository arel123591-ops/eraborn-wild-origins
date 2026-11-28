#!/usr/bin/env python3
"""v59: the Colosseum gets its hypogeum. A lift trapdoor in the arena and the gladiators' tunnel from the Ludus Magnus
lead into a brick maze; a chronology-plates puzzle about Rome opens a secret armory holding a Roman pilum (relic, key 9).
The extract point becomes a real Arch of Constantine."""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)

# ---------------- interior definition ----------------
HYP = r"""INTERIORS.hypogeum={zone:[500,150,2300,1050],start:[1700,2650],
 rooms:[{id:'hgate',n:"Gladiators' Tunnel",x0:1430,y0:790,x1:1510,y1:1200,c:170,brick:1},...mazeRooms({id:'hm',n:'The Hypogeum',x0:560,y0:200,cols:10,rows:5,cell:140,w:80,c:170,seed:80,entry:[6,4],style:{brick:1}}),
  {id:'hlift',n:'Arena Lift',x0:1505,y0:780,x1:1660,y1:880,c:230,brick:1},
  {id:'hout',n:'The Hypogeum',x0:1850,y0:230,x1:1990,y1:310,c:170,brick:1},{id:'hplates',n:'Hall of the Emperors',x0:1970,y0:170,x1:2280,y1:520,c:200,brick:1},
  {id:'hpass',n:'Secret Armory',x0:2140,y0:510,x1:2200,y1:580,c:150,brick:1,sealed:'hvault'},{id:'harm',n:'Secret Armory',x0:1990,y0:570,x1:2280,y1:1000,c:200,brick:1}],
 portals:[{x:1430,y:1798,r:42,to:[1470,980],label:'Arena lift: down to the hypogeum'},{x:1615,y:830,r:40,to:[1430,1885],label:'Arena lift: up to the arena'}],
 torches:[[1470,1150],[1470,900],[630,270],[1050,410],[1330,550],[1890,830],[840,830],[1750,410],[1190,270],[770,550],[1640,800],[2000,200],[2260,200],[2000,980],[2260,980]],
 puzzle:{room:'hplates',vault:'hvault',door:[2170,545,64,150,0],plates:[[2110,260],[2220,260],[2110,420],[2220,420]],
  labels:["Titus opens the Colosseum with 100 days of games","An earthquake brings down the south side","Vespasian begins building the Colosseum","Domitian digs the tunnels under the arena"],order:[1,3,0,2],relic:{k:'pilum',x:2135,y:800},
  hint:"Step on the plates oldest first. Vespasian began the Colosseum and his son Titus opened it. Titus's younger brother ruled after him, and the great earthquake came in the Middle Ages."}};
"""
rep("function v3QinHall(g,sc,B){", HYP + "function v3QinHall(g,sc,B){")

# ---------------- the mission ----------------
rep("{id:'eu2',cont:'eu',act:11,lm:'colosseum',pin:'colosseum',site:'Rome, Italy',era:'80 CE',name:'The Colosseum',kind:'Mission',w:2600,h:1800,",
    "{id:'eu2',cont:'eu',act:11,lm:'colosseum',pin:'colosseum',site:'Rome, Italy',era:'80 CE',name:'The Colosseum',kind:'Mission',w:2600,h:2900,interior:'hypogeum',lmToo:true,lmPos:[.55,.62],")
rep("Get in through the arches, destroy the cannons and recover the files. The thick stone walls block your darts.\",",
    "Get in through the arches, destroy the cannons and recover the files. The thick stone walls block your darts. Under the arena, the hypogeum tunnels still hide the gladiators' sealed armory.\",")
rep("[{t:'extract',label:\"Reach the Arch of Constantine\"}]],\n  spawn:{trooper:7,eel:4,turret:3,mine:4,drone:5},",
    "[{t:'extract',at:[760,2400],label:\"Reach the Arch of Constantine\"}]],\n  spawn:{trooper:7,eel:4,turret:3,mine:4,drone:5},")
rep("radio:{start:[[\"LENA\",\"Two thousand years of history, and Koko is using it as a garage.\"],[\"ARI\",\"Rude.\"]],",
    "radio:{start:[[\"LENA\",\"Two thousand years of history, and Koko is using it as a garage.\"],[\"ARI\",\"Rude.\"],[\"LENA\",\"See the trapdoor in the middle of the arena? It's an old lift down to the hypogeum, the tunnels under the floor. The gladiators also walked in from their school, the Ludus Magnus, through a tunnel.\"]],")

# ---------------- 3D: brick style, Ludus Magnus shell, lift, Arch of Constantine ----------------
rep("if(q.jade){wall='#66705a';flo='#4f5844'}", "if(q.jade){wall='#66705a';flo='#4f5844'}if(q.brick){wall='#9c6248';flo='#8a7058'}")
rep("if(g.m.interior==='qinpits')guard('qinhall',()=>v3QinHall(g,sc,B));",
    "if(g.m.interior==='qinpits')guard('qinhall',()=>v3QinHall(g,sc,B));if(g.m.interior==='hypogeum')guard('ludus',()=>v3LudusShell(g,sc,B));")
SHELL = r"""/* v59 the Ludus Magnus, the gladiators' school beside the Colosseum: brick walls, arched windows and a tiled roof over the hypogeum maze */
function v3LudusShell(g,sc,B){const T=THREE,x0=500,x1=2300,z0=150,z1=1050,H=240,brick='#a86a4c',dark='#3a2a22',trav='#d8ccb0';
 const wallX=(a,b,z)=>{if(b-a>2)B.box(b-a,H,22,(a+b)/2,0,z,{col:brick})};wallX(x0-22,x1+22,z0-11);wallX(x0-22,1400,z1+11);wallX(1540,x1+22,z1+11);B.box(140,H-182,22,1470,182,z1+11,{col:brick});
 B.box(22,H,z1-z0+44,x0-11,0,(z0+z1)/2,{col:brick});B.box(22,H,z1-z0+44,x1+11,0,(z0+z1)/2,{col:brick});
 // travertine plinth and cornice, pilasters and blind arched windows on the long facades
 for(const z of[z0-24,z1+24]){B.box(x1-x0+70,26,8,(x0+x1)/2,0,z,{col:trav});B.box(x1-x0+70,16,8,(x0+x1)/2,H-16,z,{col:trav})}
 for(let x=x0+60;x<x1-30;x+=120){for(const z of[z0-26,z1+26]){if(z>z1&&Math.abs(x-1470)<110)continue;B.box(26,H-42,8,x,26,z,{col:'#b8785a'});B.box(46,80,6,x+60,100,z,{col:dark});B.cyl(23,6,x+60,180,z,{rx:Math.PI/2,col:dark,center:true})}}
 // the gate arch over the gladiators' tunnel
 for(const sd of[-1,1])B.box(40,200,46,1470+sd*70,0,z1+190,{col:trav});B.box(180,40,46,1470,200,z1+190,{col:trav});
 // tiled roof on two slopes (ridge along x)
 const tt=v3TexCanvas(64,64,(x,w,h)=>{x.fillStyle='#a4553a';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){x.fillStyle='rgba(0,0,0,.22)';x.fillRect(i*16,0,3,h);x.fillStyle='rgba(255,220,190,.12)';x.fillRect(i*16+6,0,4,h)}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,h-4,w,4)});tt.wrapS=tt.wrapT=T.RepeatWrapping;tt.repeat.set(30,8);
 const rm=new T.MeshStandardMaterial({map:tt,roughness:.8});const rise=130,half=(z1-z0)/2,ang=Math.atan2(rise,half),len=Math.hypot(rise,half)+30;
 for(const sd of[-1,1]){const m=new T.Mesh(new T.BoxGeometry(x1-x0+90,12,len),rm);m.position.set((x0+x1)/2,H+rise/2,(z0+z1)/2+sd*half/2);m.rotation.x=sd*ang;m.castShadow=m.receiveShadow=true;sc.add(m)}
 B.box(x1-x0+90,14,24,(x0+x1)/2,H+rise-4,(z0+z1)/2,{col:'#8a4630'});
 for(const sd of[-1,1]){const sh=new T.Shape();sh.moveTo(-half-20,0);sh.lineTo(half+20,0);sh.lineTo(0,rise);sh.lineTo(-half-20,0);const m=new T.Mesh(new T.ShapeGeometry(sh),v3Mat(brick,{ds:true}));m.rotation.y=Math.PI/2;m.position.set(sd>0?x1+11:x0-11,H,(z0+z1)/2);sc.add(m)}
 // the wooden lift under the arena trapdoor
 const lx=1585,lz=830;for(const[dx,dz]of[[-60,-40],[60,-40],[-60,40],[60,40]])B.box(9,222,9,lx+dx,0,lz+dz,{col:'#5a3e24'});for(const y of[80,150,214])for(const dz of[-40,40])B.box(130,8,8,lx,y,lz+dz,{col:'#4a321c'});
 B.box(110,6,72,lx,0,lz,{col:'#6a4a2a'});for(const dx of[-45,45])B.cyl(1.4,216,lx+dx,6,lz,{col:'#c8b48a'});B.cyl(14,16,lx,214,lz,{rz:Math.PI/2,col:'#4a321c',center:true});
 // animal pens along the tunnel, as in the real hypogeum
 for(const dz of[880,960,1040,1120])for(const sd of[-1,1]){B.box(3,150,60,1470+sd*38,0,dz,{col:'#2e2a26'})}
}
"""
rep("function v3QinHall(g,sc,B){", SHELL + "function v3QinHall(g,sc,B){")

# ---------------- the relic: Roman pilum, key 9 ----------------
rep("const WORDER=['darts','smg','shotgun','launcher','sniper','sunbow','qinbow','blowgun'];", "const WORDER=['darts','smg','shotgun','launcher','sniper','sunbow','qinbow','blowgun','pilum'];")
rep(" sniper:{name:'RIFLE',key:'5',mag:0,", " pilum:{name:'PILUM',key:'9',mag:6,rl:1.8,rate:1.45,dmg:3.1,spr:.006,spd:1000,life:.85,pel:1,pierce:1,col:'#d6dde2',sfx:'shoot',fp:'pilum',relic:1,desc:\"Roman legionaries threw the pilum, a heavy javelin with a long iron neck that bent on impact, so the enemy could not throw it back. It punches through one target into the next.\",icon:'M1 11h13v1H1zM14 10.5h5l3 1-3 1h-5zM12 10h2v3h-2z'},\n sniper:{name:'RIFLE',key:'5',mag:0,")
rep("const RELIC_KEYS=['sunbow','qinbow','blowgun'];", "const RELIC_KEYS=['sunbow','qinbow','blowgun','pilum'];")
rep("blowgun:{gen:()=>fpRelicCanvas('blowgun'),mx:.12,my:.36,img:null}};", "blowgun:{gen:()=>fpRelicCanvas('blowgun'),mx:.12,my:.36,img:null},pilum:{gen:()=>fpRelicCanvas('pilum'),mx:.04,my:.18,img:null}};")
rep(" else{const cane=v3S('#5e4a2a',{rough:.6}),band=v3S('#1f7a66',{rough:.5}),jade=v3S('#3fd8a0',{rough:.2,metal:.2});",
    " else if(k==='pilum'){const wood=v3S('#6a4a2a',{rough:.6}),iron=v3S('#8a9298',{rough:.35,metal:.9}),lead=v3S('#4a4e52',{rough:.5,metal:.6});v3M(o,'cyl',wood,1.2,34,1.2,6,0,0,[0,0,Math.PI/2]);v3M(o,'cyl',iron,.55,26,.55,-24,0,0,[0,0,Math.PI/2]);v3M(o,'sph',lead,2.4,2.4,2.4,-11,0,0);v3M(o,'cyl',iron,1.5,2,1.5,-9,0,0,[0,0,Math.PI/2]);v3M(o,'cone',iron,1.4,5,1.4,-39.5,0,0,[0,0,Math.PI/2])}\n else{const cane=v3S('#5e4a2a',{rough:.6}),band=v3S('#1f7a66',{rough:.5}),jade=v3S('#3fd8a0',{rough:.2,metal:.2});")
rep(" else{const g=x.createLinearGradient(300,200,1100,1000);g.addColorStop(0,'#7a6038');",
    " else if(k==='pilum'){x.lineCap='round';const w=x.createLinearGradient(640,560,1180,1050);w.addColorStop(0,'#8a6038');w.addColorStop(1,'#3a2410');x.strokeStyle=w;x.lineWidth=30;x.beginPath();x.moveTo(650,570);x.lineTo(1180,1050);x.stroke();\n  const ir=x.createLinearGradient(380,320,650,570);ir.addColorStop(0,'#dfe6ea');ir.addColorStop(1,'#6a7278');x.strokeStyle=ir;x.lineWidth=12;x.beginPath();x.moveTo(392,332);x.lineTo(650,570);x.stroke();x.fillStyle='#c8d0d6';x.beginPath();x.moveTo(350,292);x.lineTo(408,326);x.lineTo(386,350);x.closePath();x.fill();\n  x.fillStyle='#4a4e52';x.beginPath();x.arc(650,570,24,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.25)';x.beginPath();x.arc(643,562,8,0,TAU);x.fill();x.strokeStyle='#2a1a0c';x.lineWidth=34;for(const t of[.08,.12])x.beginPath(),x.moveTo(650+530*t,570+480*t),x.lineTo(650+530*(t+.015),570+480*(t+.015)),x.stroke();glove(930,830,1);glove(1100,990,.9)}\n else{const g=x.createLinearGradient(300,200,1100,1000);g.addColorStop(0,'#7a6038');")
rep("const dm=/^Digit([1-8])$/.exec(e.code)", "const dm=/^Digit([1-9])$/.exec(e.code)")
open(p, 'w', encoding='utf-8').write(s); print('v59 ok')
