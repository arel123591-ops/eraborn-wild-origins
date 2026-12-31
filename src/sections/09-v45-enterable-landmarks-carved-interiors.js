/* ================= v45 enterable landmarks: carved interiors ================= */
/* A zone of solid stone where only the listed rooms are walkable. 45 game units = 1 m. Rooms with `sealed` open when that seal breaks. */
const INTERIORS={
 khufu:{zone:[0,1800,3000,5600],start:[1500,700],
  rooms:[
   {id:'tunnel',n:"Al-Ma'mun's Tunnel",x0:1290,y0:1690,x1:1410,y1:2250,c:150,rough:1},
   {id:'junction',n:'Passage Junction',x0:1150,y0:2250,x1:1560,y1:2420,c:170},
   {id:'descend',n:'Descending Passage',x0:1460,y0:2420,x1:1560,y1:3620,c:140},
   {id:'ascend',n:'Ascending Passage',x0:1150,y0:2420,x1:1250,y1:2900,c:150},
   {id:'gallery',n:'Grand Gallery',x0:1100,y0:2900,x1:1300,y1:4900,c:387,corbel:1},
   {id:'qpass',n:"Queen's Passage",x0:1300,y0:3000,x1:1420,y1:3080,c:140},
   {id:'queen',n:"Queen's Chamber",x0:1420,y0:2920,x1:1679,y1:3155,c:280},
   {id:'ante',n:'Antechamber',x0:1150,y0:4900,x1:1250,y1:5030,c:170,granite:1},
   {id:'king',n:"King's Chamber",x0:980,y0:5030,x1:1452,y1:5264,c:261,granite:1},
   {id:'crawl',n:'Hidden Crawlway',x0:1300,y0:4280,x1:1620,y1:4360,c:130,sealed:'void',rough:1},
   {id:'void',n:'The Big Void',x0:1620,y0:3500,x1:1820,y1:4850,c:330,rough:1,sealed:'void'},
   {id:'sub',n:'Subterranean Chamber',x0:2200,y0:4300,x1:2830,y1:4675,c:240,rough:1,under:1},
   {id:'dead',n:'Dead-end Passage',x0:2450,y0:4675,x1:2520,y1:5420,c:130,rough:1,under:1}],
  portals:[{x:1510,y:3560,r:46,to:[2300,4500],label:'Down the Descending Passage'},{x:2232,y:4340,r:42,to:[1510,3460],label:'Climb back up'}],
  torches:[[1300,2120],[1395,2300],[1150,2600],[1255,2800],[1105,3300],[1295,3700],[1105,4100],[1295,4500],[1530,3120],[1000,5150],[1440,5150],[2210,4400],[2820,4600],[1640,3700],[1800,4400]],
  sarco:[1060,5147]},
 hezekiah:{zone:[600,1400,2400,3300],start:[1380,880],
  rooms:[
   {id:'gihon',n:'Gihon Spring Cave',x0:1300,y0:1250,x1:1460,y1:1720,c:170,rough:1,lime:1},
   {id:'pool',n:'The Spring Pool',x0:1180,y0:1700,x1:1560,y1:1900,c:230,rough:1,lime:1,water:1},
   {id:'warren',n:"Warren's Tunnel",x0:900,y0:1760,x1:1200,y1:1860,c:160,rough:1,lime:1},
   {id:'shaft',n:"Warren's Shaft",x0:860,y0:1630,x1:990,y1:1780,c:320,rough:1,lime:1},
   {id:'t1',n:"Hezekiah's Tunnel",x0:1440,y0:1880,x1:1510,y1:2320,c:150,rough:1,lime:1,water:1},
   {id:'t2',n:"Hezekiah's Tunnel",x0:1180,y0:2300,x1:1510,y1:2370,c:150,rough:1,lime:1,water:1},
   {id:'t3',n:"Hezekiah's Tunnel",x0:1180,y0:2350,x1:1250,y1:2700,c:150,rough:1,lime:1,water:1},
   {id:'meet',n:'Where the Crews Met',x0:1180,y0:2680,x1:1560,y1:2790,c:180,rough:1,lime:1,water:1},
   {id:'t5',n:"Hezekiah's Tunnel",x0:1490,y0:2770,x1:1560,y1:3070,c:150,rough:1,lime:1,water:1},
   {id:'siloam',n:'Pool of Siloam',x0:1360,y0:3050,x1:1760,y1:3220,c:240,rough:1,lime:1,water:1}],
  torches:[[1310,1420],[1450,1600],[1190,1730],[1550,1890],[1000,1770],[870,1700],[1450,2100],[1505,2310],[1190,2450],[1245,2650],[1300,2690],[1550,2910],[1370,3060],[1750,3200]]},
 dome:{zone:[600,800,2800,3000],start:[1700,330],start2:[1700,560],cols:1,rocks:[[1610,1900,205],[1790,1900,205]],
  rooms:[
   {id:'porch',n:'Gate of Paradise',x0:1625,y0:650,x1:1775,y1:1180,c:300,deco:1},
   {id:'rn',n:'Outer Ambulatory',x0:960,y0:1160,x1:2440,y1:1380,c:420,deco:1},
   {id:'rs',n:'Outer Ambulatory',x0:960,y0:2420,x1:2440,y1:2640,c:420,deco:1},
   {id:'rw',n:'Outer Ambulatory',x0:960,y0:1380,x1:1180,y1:2420,c:420,deco:1},
   {id:'re',n:'Outer Ambulatory',x0:2220,y0:1380,x1:2440,y1:2420,c:420,deco:1},
   {id:'hall',n:'Beneath the Dome',x0:1300,y0:1500,x1:2100,y1:2300,c:700,deco:1,noceil:1},
   {id:'arcn',n:'Inner Arcade',x0:1610,y0:1360,x1:1790,y1:1520,c:340,deco:1},
   {id:'arcs',n:'Inner Arcade',x0:1610,y0:2280,x1:1790,y1:2440,c:340,deco:1},
   {id:'arcw',n:'Inner Arcade',x0:1160,y0:1810,x1:1320,y1:1990,c:340,deco:1},
   {id:'arce',n:'Inner Arcade',x0:2080,y0:1810,x1:2240,y1:1990,c:340,deco:1},
   {id:'cave',n:'Well of Souls',x0:2500,y0:2700,x1:2780,y1:2980,c:180,rough:1,under:1}],
  portals:[{x:2000,y:2200,r:42,to:[2640,2840],label:'Down the steps to the cave'},{x:2560,y:2760,r:40,to:[1990,2110],label:'Climb back up'}],
  torches:[]}};
function domeCols(){const out=[],cx=1700,cz=1900,av=[[2000,2200],[1990,2110]];for(let i=0;i<16;i++){const a=(i+.5)*Math.PI/8,x=cx+Math.cos(a)*350,z=cz+Math.sin(a)*350;if(av.some(([px,pz])=>Math.hypot(px-x,pz-z)<100))continue;out.push([x,z])}return out}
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
INTERIORS.hypogeum={zone:[500,150,2300,1050],start:[1700,2650],
 rooms:[{id:'hgate',n:"Gladiators' Tunnel",x0:1430,y0:790,x1:1510,y1:1200,c:170,brick:1},...mazeRooms({id:'hm',n:'The Hypogeum',x0:560,y0:200,cols:10,rows:5,cell:140,w:80,c:170,seed:80,entry:[6,4],style:{brick:1}}),
  {id:'hlift',n:'Arena Lift',x0:1505,y0:780,x1:1660,y1:880,c:230,brick:1},
  {id:'hout',n:'The Hypogeum',x0:1850,y0:230,x1:1990,y1:310,c:170,brick:1},{id:'hplates',n:'Hall of the Emperors',x0:1970,y0:170,x1:2280,y1:520,c:200,brick:1},
  {id:'hpass',n:'Secret Armory',x0:2140,y0:510,x1:2200,y1:580,c:150,brick:1,sealed:'hvault'},{id:'harm',n:'Secret Armory',x0:1990,y0:570,x1:2280,y1:1000,c:200,brick:1}],
 portals:[{x:1430,y:1798,r:42,to:[1470,980],label:'Arena lift: down to the hypogeum'},{x:1615,y:830,r:40,to:[1430,1885],label:'Arena lift: up to the arena'}],
 torches:[[1470,1150],[1470,900],[630,270],[1050,410],[1330,550],[1890,830],[840,830],[1750,410],[1190,270],[770,550],[1640,800],[2000,200],[2260,200],[2000,980],[2260,980]],
 puzzle:{room:'hplates',vault:'hvault',door:[2170,545,64,150,0],plates:[[2110,260],[2220,260],[2110,420],[2220,420]],
  labels:["Titus opens the Colosseum with 100 days of games","An earthquake brings down the south side","Vespasian begins building the Colosseum","Domitian digs the tunnels under the arena"],order:[1,3,0,2],relic:{k:'pilum',x:2135,y:800},
  hint:"Step on the plates oldest first. Vespasian began the Colosseum and his son Titus opened it. Titus's younger brother ruled after him, and the great earthquake came in the Middle Ages."}};
/* v60: the Ludus Magnus and its hypogeum move east of the life-size Colosseum */
(function(){const D=INTERIORS.hypogeum,dx=10000,dy=4500;D.zone=[D.zone[0]+dx,D.zone[1]+dy,D.zone[2]+dx,D.zone[3]+dy];D.start=[11400,9800];for(const q of D.rooms){q.x0+=dx;q.x1+=dx;q.y0+=dy;q.y1+=dy}
 D.portals=[{x:5150,y:5150,r:42,to:[1470+dx,980+dy],label:'Arena lift: down to the hypogeum'},{x:1615+dx,y:830+dy,r:40,to:[5150,5262],label:'Arena lift: up to the arena'}];
 D.torches=D.torches.map(([x,y])=>[x+dx,y+dy]);const Z=D.puzzle;Z.door[0]+=dx;Z.door[1]+=dy;Z.plates=Z.plates.map(([x,y])=>[x+dx,y+dy]);Z.relic.x+=dx;Z.relic.y+=dy})();
/* v59 the Ludus Magnus, the gladiators' school beside the Colosseum: brick walls, arched windows and a tiled roof over the hypogeum maze */
function v3LudusShell(g,sc,B){const T=THREE,x0=10500,x1=12300,z0=4650,z1=5550,H=240,brick='#a86a4c',dark='#3a2a22',trav='#d8ccb0';
 const wallX=(a,b,z)=>{if(b-a>2)B.box(b-a,H,22,(a+b)/2,0,z,{col:brick})};wallX(x0-22,x1+22,z0-11);wallX(x0-22,11400,z1+11);wallX(11540,x1+22,z1+11);B.box(140,H-182,22,11470,182,z1+11,{col:brick});
 B.box(22,H,z1-z0+44,x0-11,0,(z0+z1)/2,{col:brick});B.box(22,H,z1-z0+44,x1+11,0,(z0+z1)/2,{col:brick});
 // travertine plinth and cornice, pilasters and blind arched windows on the long facades
 for(const z of[z0-24,z1+24]){B.box(x1-x0+70,26,8,(x0+x1)/2,0,z,{col:trav});B.box(x1-x0+70,16,8,(x0+x1)/2,H-16,z,{col:trav})}
 for(let x=x0+60;x<x1-30;x+=120){for(const z of[z0-26,z1+26]){if(z>z1&&Math.abs(x-11470)<110)continue;B.box(26,H-42,8,x,26,z,{col:'#b8785a'});B.box(46,80,6,x+60,100,z,{col:dark});B.cyl(23,6,x+60,180,z,{rx:Math.PI/2,col:dark,center:true})}}
 // the gate arch over the gladiators' tunnel
 for(const sd of[-1,1])B.box(40,200,46,11470+sd*70,0,z1+190,{col:trav});B.box(180,40,46,11470,200,z1+190,{col:trav});
 if(gfxLevel()>=2){
  for(const side of [-1,1]){
   B.box(10,180,10,11470+side*76,0,z1+28,{col:'#e6cfaa'});
   for(let i=0;i<4;i++)B.box(32,153,8,11470+side*(88+i*33),0,z1-12,{col:i%2?'#6e4932':'#795539'});
   for(const h of [27,114])B.box(132,9,6,11470+side*139,h,z1-17,{col:'#392e22'})
  }
  for(let i=-5;i<=5;i++)B.box(10,14,11,11470+i*15,200,z1+216,{col:trav})
 }
 // tiled roof on two slopes (ridge along x)
 const tt=v3TexCanvas(64,64,(x,w,h)=>{x.fillStyle='#a4553a';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){x.fillStyle='rgba(0,0,0,.22)';x.fillRect(i*16,0,3,h);x.fillStyle='rgba(255,220,190,.12)';x.fillRect(i*16+6,0,4,h)}x.fillStyle='rgba(0,0,0,.25)';x.fillRect(0,h-4,w,4)});tt.wrapS=tt.wrapT=T.RepeatWrapping;tt.repeat.set(30,8);
 const rm=new T.MeshStandardMaterial({map:tt,roughness:.8});const rise=130,half=(z1-z0)/2,ang=Math.atan2(rise,half),len=Math.hypot(rise,half)+30;
 for(const sd of[-1,1]){const m=new T.Mesh(new T.BoxGeometry(x1-x0+90,12,len),rm);m.position.set((x0+x1)/2,H+rise/2,(z0+z1)/2+sd*half/2);m.rotation.x=sd*ang;m.castShadow=m.receiveShadow=true;sc.add(m)}
 B.box(x1-x0+90,14,24,(x0+x1)/2,H+rise-4,(z0+z1)/2,{col:'#8a4630'});
 for(const sd of[-1,1]){const sh=new T.Shape();sh.moveTo(-half-20,0);sh.lineTo(half+20,0);sh.lineTo(0,rise);sh.lineTo(-half-20,0);const m=new T.Mesh(new T.ShapeGeometry(sh),v3Mat(brick,{ds:true}));m.rotation.y=Math.PI/2;m.position.set(sd>0?x1+11:x0-11,H,(z0+z1)/2);sc.add(m)}
 // the wooden lift under the arena trapdoor
 const lx=11585,lz=5330;for(const[dx,dz]of[[-60,-40],[60,-40],[-60,40],[60,40]])B.box(9,222,9,lx+dx,0,lz+dz,{col:'#5a3e24'});for(const y of[80,150,214])for(const dz of[-40,40])B.box(130,8,8,lx,y,lz+dz,{col:'#4a321c'});
 B.box(110,6,72,lx,0,lz,{col:'#6a4a2a'});for(const dx of[-45,45])B.cyl(1.4,216,lx+dx,6,lz,{col:'#c8b48a'});B.cyl(14,16,lx,214,lz,{rz:Math.PI/2,col:'#4a321c',center:true});
 // animal pens along the tunnel, as in the real hypogeum
 for(const dz of[5380,5460,5540,5620])for(const sd of[-1,1]){B.box(3,150,60,11470+sd*38,0,dz,{col:'#2e2a26'})}
}
/* v60: the Colosseum at true size (188 x 156 m, 48 m high, arena 83 x 48 m) as it stood when Titus opened it in 80 CE:
   80 bays, three arcades (Tuscan, Ionic, Corinthian) and the attic with its windows, shields and velarium masts,
   statues in the upper arches, the ground-floor ambulatory you can walk all the way round, 16 passages through the
   stands into the arena, stepped seating (marble below, wood at the top under a colonnade) and the emperor's box.
   Collision is analytic (no thousands of circles): COL.t() maps a point to its ring band. Plus the Arch of Titus
   at true size (15.4 m high, 13.5 m wide, 4.75 m deep). 45 units = 1 m. */
const COL={A0:1867,B0:1080,A1:4230,B1:3510,N:80,tW:.955,tP:.875,tI:.80,ARCH:[-2900,4450]};
function colAB(t){return[COL.A0+(COL.A1-COL.A0)*t,COL.B0+(COL.B1-COL.B0)*t]}
function colT(dx,dy){const e1=(dx/COL.A1)**2+(dy/COL.B1)**2;if(e1>1)return 2;const e0=(dx/COL.A0)**2+(dy/COL.B0)**2;if(e0<1)return -1;
 let lo=0,hi=1;for(let i=0;i<14;i++){const m=(lo+hi)/2,a=COL.A0+(COL.A1-COL.A0)*m,b=COL.B0+(COL.B1-COL.B0)*m;if((dx/a)**2+(dy/b)**2>1)lo=m;else hi=m}return(lo+hi)/2}
function colFree(R,x,y){const dx=x-R.cx,dy=y-R.cy,t=colT(dx,dy);if(t<0||t>1)return true;const[a,b]=colAB(t);let u=Math.atan2(dy/b,dx/a)/TAU*COL.N+.5;u=(u%COL.N+COL.N)%COL.N;const bay=Math.floor(u),f=u-bay;
 if(t>=COL.tW)return f>.22&&f<.78;if(t>=COL.tI)return Math.abs(t-COL.tP)<.013?(f>.2&&f<.8):true;return bay%5===0&&f>.12&&f<.88}
function ringOK(L,x,y,r){const R=L.ring;if(!R)return true;if(!colFree(R,x,y))return false;if(r<=0)return true;for(const[a,b]of CARVE_PROBE)if(!colFree(R,x+a*r,y+b*r))return false;return true}
function ringFix(L,o,r){for(let d=4;d<=200;d+=6)for(let k=0;k<16;k++){const a=k/16*TAU,x=o.x+Math.cos(a)*d,y=o.y+Math.sin(a)*d;if(ringOK(L,x,y,r)&&(!L.carve||carveOKc(L,x,y,r))){const nx=x-o.x,ny=y-o.y,nl=hyp(nx,ny)||1;o.x=x;o.y=y;if(o.vx!==undefined){const vn=o.vx*(-nx/nl)+o.vy*(-ny/nl);if(vn>0){o.vx+=nx/nl*vn;o.vy+=ny/nl*vn}}return true}}return false}
/* cavea top height (units) by ring band t: podium 4 m, marble lower tiers, wooden top tier at 43.5 m */
function colCav(t){if(t<.03)return 180;if(t<.30)return 200+(t-.03)/.27*440;if(t<.62)return 760+(t-.30)/.32*530;if(t<.86)return 1420+(t-.62)/.24*300;return 1820+(t-.86)/.095*140}
function colPass(t){return Math.min(400,colCav(t)-25)}
/* procedural travertine (block courses, pores) and Roman brick */
function colTex(kind){const C=colTex.c||(colTex.c={});if(C[kind])return C[kind];const T=THREE;const t=v3TexCanvas(256,256,(x,W,H)=>{const r=mulberry(kind==='brick'?7:3);
 if(kind==='brick'){x.fillStyle='#9a5a3c';x.fillRect(0,0,W,H);for(let row=0;row<32;row++){const y=row*8,off=row%2?10:0;for(let c=-1;c<13;c++){const bx=c*20+off;x.fillStyle=`hsl(${14+r()*10},${40+r()*12}%,${30+r()*10}%)`;x.fillRect(bx+1,y+1,18,6)}}x.fillStyle='rgba(220,200,170,.18)';for(let i=0;i<500;i++)x.fillRect(r()*W,r()*H,1,1)}
 else{x.fillStyle='#e2d6be';x.fillRect(0,0,W,H);const ch=64;for(let row=0;row<4;row++){let cx0=-r()*60;while(cx0<W){const w=70+r()*90;const l=84+r()*8;x.fillStyle=`hsl(${38+r()*6},${24+r()*10}%,${l}%)`;x.fillRect(cx0+1,row*ch+1,w-2,ch-2);cx0+=w}}
  x.fillStyle='rgba(120,100,70,.55)';for(let row=0;row<=4;row++)x.fillRect(0,row*ch-1,W,2);for(let i=0;i<2600;i++){x.fillStyle=r()<.7?'rgba(110,90,60,.22)':'rgba(255,250,235,.25)';const s=r()<.9?1:2;x.fillRect(r()*W,r()*H,s*2,s)}
  for(let i=0;i<14;i++){x.fillStyle='rgba(90,75,55,.10)';x.fillRect(r()*W,r()*H,2+r()*4,20+r()*40)}}});
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=v3Aniso(4);return C[kind]=t}
function colMats(){const T=THREE;if(colMats.m)return colMats.m;const tr=colTex('trav'),tb=colTex('brick');
 const travU=tr.clone();travU.needsUpdate=true;travU.repeat.set(1/240,1/240);const brickU=tb.clone();brickU.needsUpdate=true;brickU.repeat.set(1/240,1/240);
 const M={trav:new T.MeshStandardMaterial({map:travU,color:v3c('#dccaa8'),roughness:.88,envMapIntensity:.22}),travBox:new T.MeshStandardMaterial({map:tr,color:v3c('#dccaa8'),roughness:.88,envMapIntensity:.22}),
  brick:new T.MeshStandardMaterial({map:brickU,roughness:.92,side:T.DoubleSide,envMapIntensity:.3}),seats:new T.MeshStandardMaterial({vertexColors:true,roughness:.85,envMapIntensity:.2}),
  marble:new T.MeshStandardMaterial({color:v3c('#ddd6c8'),roughness:.45,envMapIntensity:.35}),bronze:new T.MeshStandardMaterial({color:v3c('#b08a4a'),roughness:.35,metalness:.85,envMapIntensity:1}),
  wood:new T.MeshStandardMaterial({color:v3c('#6a4a2c'),roughness:.8}),dark:new T.MeshBasicMaterial({color:v3c('#141008')}),
  floor:new T.MeshStandardMaterial({map:travU,color:v3c('#b8ab92'),roughness:.92,envMapIntensity:.2})};// Graphics 2.2: reuse existing UV-aligned stone textures for shallow surface relief.
 for(const k of ['trav','travBox','brick','floor']){const m=M[k];m.bumpMap=m.map;m.bumpScale=k==='floor'?.35:k==='brick'?.65:.85;}
 return colMats.m=M}
/* landmark hook: analytic collision ring, keep the arch site clear, arch piers as solids */
function colInit(L,lm){L.ring={cx:lm.x,cy:lm.y};const ax=lm.x+COL.ARCH[0],ay=lm.y+COL.ARCH[1];
 L.rocks=L.rocks.filter(k=>k.inv||Math.abs(k.x-ax)>760+k.r||Math.abs(k.y-ay)>420+k.r);if(L.kelp)L.kelp=L.kelp.filter(k=>Math.abs(k.x-ax)>700||Math.abs(k.y-ay)>380);
 L.rocks=L.rocks.filter(k=>k.inv||colT(k.x-lm.x,k.y-lm.y)>1.2||((k.x-lm.x)/(COL.A1+500))**2+((k.y-lm.y)/(COL.B1+500))**2>1);
 for(const sx of[-1,1])for(const dz of[-60,60])L.rocks.push({x:ax+sx*212,y:ay+dz,r:95,cr:95,inv:true})}
/* ---------------- 3D ---------------- */
/* v65 Colosseum arena floor. The Romans spread fine sand (harena) over the wooden arena floor and raked it between games:
   a compacted, pale yellow-beige surface with fine grain, small pebbles and trodden patches, not wind-blown dune ripples.
   The sand is a tileable procedural texture (grain + pebbles + soft patches, also used as the bump map) on a ring-subdivided
   disc whose vertex colours carry large-scale variation (sun-bleached middle, darker trodden ring and shaded edge by the
   podium wall), so the 6-7 m texture tile never reads as a repeat. */
let ARENA_TX=null;
function arenaSandTex(){if(ARENA_TX)return ARENA_TX;const S=MOB?512:1024,k=S/1024;
 ARENA_TX=v3TexCanvas(S,S,(x,W,H)=>{const r=mulberry(651);
  const vn=n=>{const g=new Float32Array(n*n);for(let i=0;i<n*n;i++)g[i]=r();const sm=t=>t*t*(3-2*t);
   return(u,v)=>{u*=n;v*=n;const i0=Math.floor(u),j0=Math.floor(v),fu=sm(u-i0),fv=sm(v-j0),a=(i,j)=>g[((j%n+n)%n)*n+((i%n+n)%n)];
    return(a(i0,j0)*(1-fu)+a(i0+1,j0)*fu)*(1-fv)+(a(i0,j0+1)*(1-fu)+a(i0+1,j0+1)*fu)*fv}};
  const n1=vn(3),n2=vn(9),n3=vn(27),im=x.createImageData(W,H),d=im.data;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=i/W,v=j/H,m=.5*n1(u,v)+.32*n2(u,v)+.18*n3(u,v),gr=r()+r()-1;
   const l=.93+(m-.5)*.3+gr*.09,w=(m-.5)*.06;const q=(j*W+i)*4;
   d[q]=Math.min(255,192*l*(1+w));d[q+1]=Math.min(255,162*l);d[q+2]=Math.min(255,114*l*(1-w*1.5));d[q+3]=255}
  x.putImageData(im,0,0);
  const wrap=f=>{for(const ox of[-W,0,W])for(const oy of[-H,0,H]){x.save();x.translate(ox,oy);f();x.restore()}};
  // trodden marks: soft darker scuffs and a few faint rake lines
  for(let i=0;i<14;i++){const px=r()*W,py=r()*H,a=r()*TAU,len=(40+r()*120)*k,wd=(10+r()*22)*k;wrap(()=>{x.save();x.translate(px,py);x.rotate(a);
   const gr=x.createLinearGradient(0,-wd,0,wd);gr.addColorStop(0,'rgba(90,70,45,0)');gr.addColorStop(.5,`rgba(90,70,45,${.05+r()*.06})`);gr.addColorStop(1,'rgba(90,70,45,0)');
   x.fillStyle=gr;x.fillRect(-len/2,-wd,len,wd*2);x.restore()})}
  for(let i=0;i<5;i++){const py=r()*H,a=(r()-.5)*.3;wrap(()=>{x.save();x.translate(0,py);x.rotate(a);x.strokeStyle='rgba(120,98,70,.06)';x.lineWidth=1.2*k;
   for(let s=0;s<6;s++){x.beginPath();x.moveTo(-W*.2,s*5*k);x.lineTo(W*1.2,s*5*k+(r()-.5)*6*k);x.stroke()}x.restore()})}
  // pebbles and coarse grains (dark, light and reddish), drawn wrapped so the tile stays seamless
  const N=MOB?900:3200;for(let i=0;i<N;i++){const px=r()*W,py=r()*H,rad=(.5+r()*r()*2.4)*k,t=r(),ro=r()*TAU,ry=.55+r()*.45,
   col=t<.5?`rgba(88,70,50,${.22+r()*.3})`:t<.82?`rgba(242,230,205,${.28+r()*.35})`:`rgba(150,104,72,${.3+r()*.3})`;
   wrap(()=>{x.fillStyle=col;x.beginPath();x.ellipse(px,py,rad,rad*ry,ro,0,TAU);x.fill()})}});
 ARENA_TX.wrapS=ARENA_TX.wrapT=THREE.RepeatWrapping;return ARENA_TX}
function arenaDisc(A,Bh){const T=THREE,TILE=300,NR=MOB?20:36,NS=MOB?72:128,r=mulberry(652),P=[],U=[],C=[],I=[];
 const w=[];for(let i=0;i<6;i++)w.push([(r()-.5)*.0022,(r()-.5)*.0022,r()*TAU,.025+r()*.02]);   // smooth, non-repeating variation
 const col=(x,z,t)=>{let m=1;for(const[a,b,p,s]of w)m+=Math.sin(x*a+z*b+p)*s;
  m*=1+.05*(1-Math.min(1,t/.55));                       // sun-bleached, freshly raked middle
  m*=1-.07*Math.exp(-(((t-.78)/.09)**2));                  // trodden ring where fighters circled
  m*=1-.16*Math.max(0,(t-.9)/.1);                        // sand piled and shaded against the podium wall
  return m};
 for(let i=0;i<=NR;i++){const t=i/NR;for(let j=0;j<NS;j++){const a=j/NS*TAU,x=Math.cos(a)*A*t,z=Math.sin(a)*Bh*t;P.push(x,0,z);U.push(x/TILE,z/TILE);
  const m=col(x,z,t);C.push(m,m*.985,m*.96);if(i===0)break}}
 const id=(i,j)=>i===0?0:1+(i-1)*NS+(j%NS);
 for(let i=0;i<NR;i++)for(let j=0;j<NS;j++){if(i===0){I.push(0,id(1,j+1),id(1,j));continue}const a=id(i,j),b=id(i,j+1),c=id(i+1,j+1),d=id(i+1,j);I.push(a,b,c,a,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 if(g.attributes.normal.getY(1)<0){for(let q=0;q<I.length;q+=3){const s=I[q+1];I[q+1]=I[q+2];I[q+2]=s}g.setIndex(I);g.computeVertexNormals()}
 g.computeBoundingSphere();return g}
function v3Colosseum(g,sc,B){const T=THREE,lm=g.L.lm,cx=lm.x,cz=lm.y,M=colMats(),N=COL.N,Q=x=>(x-.5)/N*TAU;
 const E=(t,ph)=>{const[a,b]=colAB(t);return[cx+a*Math.cos(ph),cz+b*Math.sin(ph)]};
 const basis=(t,ph)=>{const[a,b]=colAB(t),s=Math.sin(ph),c=Math.cos(ph);let xx=a*s,xz=-b*c;const l1=Math.hypot(xx,xz);xx/=l1;xz/=l1;let nx=b*c,nz=a*s;const l2=Math.hypot(nx,nz);nx/=l2;nz/=l2;return{X:new T.Vector3(xx,0,xz),Y:new T.Vector3(0,1,0),Z:new T.Vector3(nx,0,nz),nx,nz}};
 const chord=(t,i)=>{const p=E(t,Q(i)),q=E(t,Q(i+1));return Math.hypot(q[0]-p[0],q[1]-p[1])};
 const inst=(geo,mat,n,shadow)=>{const m=new T.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.castShadow=!!shadow;m.receiveShadow=true;sc.add(m);return m};
 const mtx=new T.Matrix4(),sv=new T.Vector3(),qv=new T.Quaternion(),pv=new T.Vector3();
 const setM=(im,k,bs,x,y,z,sx,sy,sz)=>{mtx.makeBasis(bs.X,bs.Y,bs.Z);qv.setFromRotationMatrix(mtx);sv.set(sx,sy,sz);pv.set(x,y,z);mtx.compose(pv,qv,sv);im.setMatrixAt(k,mtx)};
 const arched=(W,hh,ow,top,D,cs)=>{const s=new T.Shape(),r=ow/2,spr=top-r;s.moveTo(-W/2,0);s.lineTo(-r,0);s.lineTo(-r,spr);s.absarc(0,spr,r,Math.PI,0,true);s.lineTo(r,0);s.lineTo(W/2,0);s.lineTo(W/2,hh);s.lineTo(-W/2,hh);s.lineTo(-W/2,0);const geo=new T.ExtrudeGeometry(s,{depth:D,bevelEnabled:false,curveSegments:cs||14});geo.translate(0,0,-D);return geo};
 // ---- outer facade: 3 arcades + attic ----
 const W0=304.6,TB=[0,472,1007,1529],TH=[472,535,522,631],D=105;
 for(let k=0;k<3;k++){const ow=W0*.56,top=k===0?315:375;const im=inst(arched(W0,TH[k],ow,top,D),M.trav,N,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph);setM(im,i,bs,p[0],TB[k],p[1],chord(1,i)/W0,1,1)}im.instanceMatrix.needsUpdate=true}
 {const win=new T.Shape();win.moveTo(-W0/2,0);win.lineTo(W0/2,0);win.lineTo(W0/2,TH[3]);win.lineTo(-W0/2,TH[3]);win.lineTo(-W0/2,0);const hole=new T.Path();hole.moveTo(-34,250);hole.lineTo(34,250);hole.lineTo(34,370);hole.lineTo(-34,370);hole.lineTo(-34,250);win.holes.push(hole);
  const gw=new T.ExtrudeGeometry(win,{depth:D,bevelEnabled:false});gw.translate(0,0,-D);const s2=new T.Shape();s2.moveTo(-W0/2,0);s2.lineTo(W0/2,0);s2.lineTo(W0/2,TH[3]);s2.lineTo(-W0/2,TH[3]);s2.lineTo(-W0/2,0);const gs=new T.ExtrudeGeometry(s2,{depth:D,bevelEnabled:false});gs.translate(0,0,-D);
  const a1=inst(gw,M.trav,N/2,true),a2=inst(gs,M.trav,N/2,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph);setM(i%2?a2:a1,i>>1,bs,p[0],TB[3],p[1],chord(1,i)/W0,1,1)}a1.instanceMatrix.needsUpdate=a2.instanceMatrix.needsUpdate=true}
 if(visual64Strength()>.45&&gfxLevel()>=2){
  // Bronze bosses over the solid piers, leaving the attic openings clear.
  const discs=inst(new T.SphereGeometry(1,12,6),new T.MeshStandardMaterial({color:0xb58a49,roughness:.48,metalness:.58}),N,false);
  discs.name='AtticBronze90';
  for(let i=0;i<N;i++){
   const a=Q(i),p=E(1,a),bs=basis(1,a);
   setM(discs,i,bs,p[0]+bs.nx*9,1880,p[1]+bs.nz*9,46,46,17)
  }
  discs.instanceMatrix.needsUpdate=true;
  const rows=MOB||I.touch?1:3;
  const band=inst(archBand71(T,W0*.28),new T.MeshStandardMaterial({vertexColors:true,roughness:.86}),N*rows,false);
  band.name='Archivolts71';
  for(let i=0;i<N;i++){
   const a=Q(i+.5),p=E(1,a),bs=basis(1,a);
   for(let k=0;k<rows;k++)setM(band,i*rows+k,bs,p[0],TB[k]+(k?375:315)-W0*.28,p[1],chord(1,i)/W0,1,1)
  }
  band.instanceMatrix.needsUpdate=true;
  const cloth=inst(standard71(T),new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide}),N/4,false);
  cloth.name="Standards71";
  for(let i=0;i<N;i+=4){
   const a=Q(i),p=E(1,a);setM(cloth,i/4,basis(1,a),p[0],1484,p[1],1,1,1)
  }
  cloth.instanceMatrix.needsUpdate=true
 }
 // engaged half-columns with capitals and bases, entablatures, attic pilasters, cornice, masts, shields
 {const col=inst(new T.CylinderGeometry(1,1,1,14),M.travBox,N*3,true),cap=inst(v3Geo('box'),M.travBox,N*6,false),ent=inst(v3Geo('box'),M.travBox,N*6,true),pil=inst(v3Geo('box'),M.travBox,N,false),mast=inst(new T.CylinderGeometry(1,1,1,6),M.wood,N,false),sh=inst(new T.CylinderGeometry(1,1,1,20),M.bronze,N/2,false);
  let c=0,cp=0,en=0;for(let i=0;i<N;i++){const ph=Q(i),bs=basis(1,ph),p=E(1,ph),phm=Q(i+.5),bm=basis(1,phm),pm=E(1,phm),cw=chord(1,i);
   for(let k=0;k<3;k++){const h=TH[k]-60-(k?50:0),y0=TB[k]+(k?50:0);setM(col,c++,bs,p[0],y0+h/2,p[1],22,h,22);setM(cap,cp++,bs,p[0]+bs.nx*8,y0+h-14,p[1]+bs.nz*8,62,28,40);setM(cap,cp++,bs,p[0]+bs.nx*8,y0+8,p[1]+bs.nz*8,56,16,40);
    setM(ent,en++,bm,pm[0]+bm.nx*14,TB[k]+TH[k]-60+30,pm[1]+bm.nz*14,cw+4,60,30);if(k)setM(ent,en++,bm,pm[0]+bm.nx*14,TB[k]+25,pm[1]+bm.nz*14,cw+2,50,24)}
   setM(pil,i,bs,p[0]+bs.nx*6,TB[3]+290,p[1]+bs.nz*6,44,520,14);setM(mast,i,bs,p[0]+bs.nx*16,2040,p[1]+bs.nz*16,7,330,7);
   if(i%2)setM(sh,i>>1,{X:bm.X,Y:bm.Z.clone().negate(),Z:bm.Y},pm[0]+bm.nx*6,TB[3]+430,pm[1]+bm.nz*6,52,8,52)}
  // top cornice
  for(let i=0;i<N;i++){const phm=Q(i+.5),bm=basis(1,phm),pm=E(1,phm);setM(ent,en++,bm,pm[0]+bm.nx*10,2135,pm[1]+bm.nz*10,chord(1,i)+6,42,48)}
  for(const m of[col,cap,ent,pil,mast,sh]){m.count=m===ent?en:m.count;m.instanceMatrix.needsUpdate=true}}
 // statues in the arches of the 2nd and 3rd arcades (on a sill), with balustrades
 {const n=N*2,ped=inst(v3Geo('box'),M.marble,n,false),bod=inst(new T.CylinderGeometry(.75,1,1,10),M.marble,n,true),hd=inst(v3Geo('sph'),M.marble,n,false),bal=inst(v3Geo('box'),M.travBox,n,false);let k2=0;
  for(let k=1;k<3;k++)for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph),x=p[0]-bs.nx*40,z=p[1]-bs.nz*40,y=TB[k]+50;setM(bal,k2,bs,p[0]-bs.nx*10,TB[k],p[1]-bs.nz*10,W0*.56,50,24);setM(ped,k2,bs,x,y+12,z,52,24,40);setM(bod,k2,bs,x,y+24+78,z,22,156,22);setM(hd,k2,bs,x,y+24+170,z,13,15,13);k2++}
  for(const m of[ped,bod,hd,bal])m.instanceMatrix.needsUpdate=true}
 // ---- ring strips: ceilings, floors, inner walls, passages, cavea ----
 const NS=MOB?N*3/2:N*2,pos=[],uv=[],bpos=[],buv=[],cpos=[],ccol=[];
 const quad=(P,U,a,b,c2,d,ua,ub,uc,ud)=>{P.push(...a,...b,...c2,...a,...c2,...d);U.push(...ua,...ub,...uc,...ua,...uc,...ud)};
 const P3=(t,ph,y)=>{const p=E(t,ph);return[p[0],y,p[1]]};
 const hband=(P,U,t0,t1,y,ph0,ph1,segs)=>{for(let j=0;j<segs;j++){const a=ph0+(ph1-ph0)*j/segs,b=ph0+(ph1-ph0)*(j+1)/segs;const[A0]=colAB(t0),[A1]=colAB(t1);quad(P,U,P3(t0,a,y),P3(t0,b,y),P3(t1,b,y),P3(t1,a,y),[a*A0,t0*2400],[b*A0,t0*2400],[b*A1,t1*2400],[a*A1,t1*2400])}};
 const vwall=(P,U,t,ph0,ph1,y0,y1,segs)=>{const[a]=colAB(t);for(let j=0;j<segs;j++){const p=ph0+(ph1-ph0)*j/segs,q=ph0+(ph1-ph0)*(j+1)/segs;quad(P,U,P3(t,p,y0),P3(t,q,y0),P3(t,q,y1),P3(t,p,y1),[p*a,y0],[q*a,y0],[q*a,y1],[p*a,y1])}};
 // ambulatory ceiling + upper corridor floors, floors, and the upper back wall
 hband(bpos,buv,COL.tI,COL.tW,420,0,TAU,NS);hband(bpos,buv,.87,COL.tW,1007,0,TAU,NS);hband(bpos,buv,.87,COL.tW,1529,0,TAU,NS);vwall(bpos,buv,.87,0,TAU,420,1830,NS);
 hband(pos,uv,COL.tI,1,1.5,0,TAU,NS);
 // pier ring between the two ground ambulatories (t .875)
 {const Wp=281,im=inst(arched(Wp,420,Wp*.6,330,80),M.trav,N,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(COL.tP,ph),p=E(COL.tP,ph);setM(im,i,bs,p[0]+bs.nx*40,0,p[1]+bs.nz*40,chord(COL.tP,i)/Wp,1,1)}im.instanceMatrix.needsUpdate=true}
 // inner substructure wall (t .80) and podium wall (t 0) with the 16 passages; passage walls, ceilings and floors
 for(let i=0;i<N;i++){const p0=Q(i),p1=Q(i+1),pa=Q(i+.12),pb=Q(i+.88);
  if(i%5){vwall(bpos,buv,COL.tI,p0,p1,0,420,2);vwall(pos,uv,0,p0,p1,0,180,2);continue}
  vwall(bpos,buv,COL.tI,p0,pa,0,420,1);vwall(bpos,buv,COL.tI,pb,p1,0,420,1);vwall(bpos,buv,COL.tI,pa,pb,colPass(COL.tI),420,2);
  vwall(pos,uv,0,p0,pa,0,180,1);vwall(pos,uv,0,pb,p1,0,180,1);vwall(pos,uv,0,pa,pb,colPass(0),180,2);
  const S=10;for(let j=0;j<S;j++){const t0=COL.tI*j/S,t1=COL.tI*(j+1)/S,h0=colPass(t0),h1=colPass(t1);
   for(const ph of[pa,pb]){const a=P3(t0,ph,0),b=P3(t1,ph,0),c2=P3(t1,ph,h1),d=P3(t0,ph,h0);quad(bpos,buv,a,b,c2,d,[t0*2400,0],[t1*2400,0],[t1*2400,h1],[t0*2400,h0])}
   quad(bpos,buv,P3(t0,pa,h0),P3(t1,pa,h1),P3(t1,pb,h1),P3(t0,pb,h0),[t0*2400,0],[t1*2400,0],[t1*2400,300],[t0*2400,300]);
   quad(pos,uv,P3(t0,pa,1.5),P3(t0,pb,1.5),P3(t1,pb,1.5),P3(t1,pa,1.5),[t0*2400,0],[t0*2400,300],[t1*2400,300],[t1*2400,0])}}
 // cavea: stepped seating rows (tread + riser), marble / travertine / wood, with dark vomitoria
 {const cA=new T.Color(),seg=NS;const sec=[[0,.03,'#d8d0c0'],[.03,.30,'#d2c9b6'],[.30,.62,'#c9bda4'],[.62,.86,'#bcae92'],[.86,.955,'#6a4c30']];
  const band=(t0,t1,y0,y1,hex,shade)=>{cA.set(hex).multiplyScalar(shade);for(let j=0;j<seg;j++){const a=j/seg*TAU,b=(j+1)/seg*TAU;const v=[P3(t0,a,y0),P3(t0,b,y0),P3(t1,b,y1),P3(t1,a,y1)];cpos.push(...v[0],...v[1],...v[2],...v[0],...v[2],...v[3]);for(let q=0;q<6;q++)ccol.push(cA.r,cA.g,cA.b)}};
  const step=MOB?.025:.0165;let t=0;while(t<COL.tW-1e-4){const t1=Math.min(COL.tW,t+step),h0=colCav(t),h1=colCav(t1+1e-5);const sc2=sec.find(s=>t>=s[0]&&t<s[1])||sec[4];const alt=(Math.round(t/step)%2)?.93:1;
   band(t,t1,h0,h0,sc2[2],alt);band(t1,t1,h0,h1,sc2[2],.62);t=t1}
  // radial stairways and vomitoria as darker strips laid on the treads
  for(let i=0;i<N;i++){if(i%5!==2)continue;for(const[t0,t1]of[[.12,.15],[.42,.45],[.70,.73]]){const a=Q(i+.35),b=Q(i+.65),y=Math.max(colCav(t0),colCav(t1))+3;cpos.push(...P3(t0,a,y),...P3(t0,b,y),...P3(t1,b,y),...P3(t0,a,y),...P3(t1,b,y),...P3(t1,a,y));for(let q=0;q<6;q++)ccol.push(.06,.05,.04)}}
  // balteus walls between the tiers
  for(const tb of[.30,.62,.86]){const y0=colCav(tb-1e-4),y1=colCav(tb+1e-4)+40;band(tb,tb,y0,y1,'#d9cdb4',.92)}}
 const mk=(P,U,mat,dbl)=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));if(U)geo.setAttribute('uv',new T.Float32BufferAttribute(U,2));geo.computeVertexNormals();const m=new T.Mesh(geo,mat);m.receiveShadow=true;m.castShadow=true;m.frustumCulled=false;if(dbl)m.material.side=T.DoubleSide;sc.add(m);return m};
 {const fm=mk(pos,uv,M.floor,false);fm.material.side=T.DoubleSide;fm.receiveShadow=false}mk(bpos,buv,M.brick,true).castShadow=false;
 {const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(cpos,3));geo.setAttribute('color',new T.Float32BufferAttribute(ccol,3));geo.computeVertexNormals();M.seats.side=T.DoubleSide;const m=new T.Mesh(geo,M.seats);m.receiveShadow=m.castShadow=true;m.frustumCulled=false;sc.add(m)}
 // colonnade crowning the cavea (porticus in summa cavea) with its roof
 {const im=inst(new T.CylinderGeometry(1,1.1,1,10),M.marble,N,true);for(let i=0;i<N;i++){const ph=Q(i),bs=basis(.945,ph),p=E(.945,ph);setM(im,i,bs,p[0],1960+100,p[1],14,200,14)}im.instanceMatrix.needsUpdate=true;const rp=[],ru=[];hband(rp,ru,.93,COL.tW,2160,0,TAU,NS);mk(rp,ru,M.wood,true)}
 // arena: sand floor, wooden trapdoors over the hypogeum lifts
 {const tx=arenaSandTex();   // v65: realistic compacted arena sand; raised to y 3 with a polygon offset so the level's ground plane (y .8) never shows through in the distance
  const sand=new T.MeshStandardMaterial({map:tx,bumpMap:tx,bumpScale:.85,roughness:1,metalness:0,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
  const ar=new T.Mesh(arenaDisc(COL.A0,COL.B0),sand);ar.position.set(cx,3,cz);ar.receiveShadow=true;sc.add(ar);
  const r=mulberry(80);for(let i=0;i<14;i++){const a=r()*TAU,d=.25+r()*.55,x=cx+Math.cos(a)*COL.A0*d,z=cz+Math.sin(a)*COL.B0*d;if(Math.hypot(x-cx,z-cz)<140)continue;B.box(70,3,70,x,2.6,z,{col:'#5a3e26'})}}
 // the emperor's box (pulvinar) on the south side of the podium
 {const ph=Math.PI/2,bs=basis(.02,ph),p=E(.02,ph);const g2=new T.Group();g2.position.set(p[0],180,p[1]);g2.rotation.y=Math.atan2(-bs.nx,-bs.nz);sc.add(g2);
  const add=(geo,mat,x,y,z,sx,sy,sz)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;g2.add(m)};
  add(v3Geo('box'),M.marble,0,20,60,420,40,180);for(const x of[-180,-60,60,180])add(new T.CylinderGeometry(1,1,1,12),M.marble,x,40+110,-10,12,220,12);add(v3Geo('box'),new T.MeshStandardMaterial({color:v3c('#5a1a4a'),roughness:.7,side:T.DoubleSide}),0,260,40,440,10,200);add(v3Geo('box'),M.bronze,0,40+4,-20,400,8,6)}
 // paved apron (17.5 m) with travertine bollards (cippi)
 {const ap=[],au=[];const ext=790;for(let j=0;j<NS;j++){const a=j/NS*TAU,b=(j+1)/NS*TAU;const o=(ph,dd)=>{const[x,z]=E(1,ph),bs=basis(1,ph);return[x+bs.nx*dd,1,z+bs.nz*dd]};quad(ap,au,o(a,0),o(b,0),o(b,ext),o(a,ext),[a*4230,0],[b*4230,0],[b*4230,ext],[a*4230,ext])}mk(ap,au,M.floor,false);
  const im=inst(v3Geo('box'),M.travBox,N,true);for(let i=0;i<N;i++){const ph=Q(i+.5),bs=basis(1,ph),p=E(1,ph);setM(im,i,bs,p[0]+bs.nx*760,70,p[1]+bs.nz*760,40,140,40)}im.instanceMatrix.needsUpdate=true}
 /* v66 art pass (reference panel 1): the arena reads as stacked arcades. Blind arches with dark recesses on the arena face of the podium
    and of the three balteus walls (one instanced frame + one recess mesh per ring), arched frames on the 16 podium passages with a
    half-raised iron portcullis on the east and west gates (you still walk under it), and burgundy banners between the arches.
    Visual only: collision, decks and passages are unchanged. */
 {const dk=new T.MeshStandardMaterial({color:v3c('#120c08'),roughness:1,envMapIntensity:0}),iron=new T.MeshStandardMaterial({color:v3c('#1a1917'),roughness:.7,metalness:.35,envMapIntensity:.25});
  const ring=(t,y0,h,D,n,phOf,skip,owK,topK,open,far)=>{const list=[];for(let i=0;i<n;i++){if(skip&&skip(i))continue;list.push(i)}if(!list.length)return;
   const[a,b]=colAB(t),per=Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b))),W=per/n,ow=W*owK,top=h*topK;
   const fr=inst(arched(W,h,ow,top,D,far?6:10),M.trav,list.length,!far),rc=open?null:inst(v3Geo('box'),dk,list.length,false);
   list.forEach((i,k)=>{const ph=phOf(i),bs=basis(t,ph),p=E(t,ph),q0=E(t,phOf(i)-TAU/n/2),q1=E(t,phOf(i)+TAU/n/2),sx=Math.hypot(q1[0]-q0[0],q1[1]-q0[1])/W;
    setM(fr,k,bs,p[0],y0,p[1],sx,1,1);if(rc)setM(rc,k,bs,p[0]-bs.nx*1.5,y0+top/2,p[1]-bs.nz*1.5,ow*sx*.98,top,2)});fr.instanceMatrix.needsUpdate=true;if(rc)rc.instanceMatrix.needsUpdate=true};
  const isPass=i=>i%5===0;
  ring(0,0,180,12,N,i=>Q(i+.5),isPass,.58,.86);                                  // podium arcade
  ring(0,0,180,14,N,i=>Q(i+.5),i=>!isPass(i),.76,colPass(0)/180,true);              // open: no recess, you walk through                // arched frames on the passages
  for(const[tb,h]of[[.30,160],[.62,170],[.86,140]]){const y0=colCav(tb-1e-4),[a,b]=colAB(tb),per=Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b))),n=Math.round(per/(h*.8)/4)*4;
   ring(tb,y0,h,10,n,i=>(i+.5)/n*TAU,null,.56,.8,false,true)}   // far tiers: coarser curve, no shadow casting
  // half-raised portcullis on the east (ph 0) and west (ph PI) gates: bars from 100 to the passage head
  {const bars=[];for(const gi of[0,N/2]){const ph=Q(gi+.5),bs=basis(0,ph),p=E(0,ph),w=chord(0,gi)*.74,yT=colPass(0),y0=100;
    for(let j=0;j<9;j++){const u=(j/8-.5)*w;bars.push([bs,p[0]+bs.X.x*u-bs.nx*6,(y0-14+yT)/2,p[1]+bs.X.z*u-bs.nz*6,7,yT-y0+14,7])}
    for(const y of[y0+2,y0+18,y0+34,y0+50])bars.push([bs,p[0]-bs.nx*6,y,p[1]-bs.nz*6,w,7,7])}
   const im=inst(v3Geo('box'),iron,bars.length,true);bars.forEach((r,k)=>setM(im,k,r[0],r[1],r[2],r[3],r[4],r[5],r[6]));im.instanceMatrix.needsUpdate=true}
  // burgundy banners with a gold border and wreath, hanging between the arches
  {const tx=v3TexCanvas(32,128,(x,Wc,Hc)=>{const g2=x.createLinearGradient(0,0,Wc,0);g2.addColorStop(0,'#4a0c16');g2.addColorStop(.5,'#7a1626');g2.addColorStop(1,'#4a0c16');x.fillStyle=g2;x.fillRect(0,0,Wc,Hc);
     x.strokeStyle='#c9a24a';x.lineWidth=2;x.strokeRect(3,2,Wc-6,Hc-14);x.beginPath();x.arc(Wc/2,30,9,0,TAU);x.stroke();x.beginPath();x.moveTo(Wc/2,42);x.lineTo(Wc/2,58);x.stroke();
     x.fillStyle='#4a0c16';x.beginPath();x.moveTo(0,Hc-12);x.lineTo(Wc/2,Hc);x.lineTo(Wc,Hc-12);x.lineTo(Wc,Hc);x.lineTo(0,Hc);x.fill()});
   tx.encoding=T.sRGBEncoding;const bm=new T.MeshStandardMaterial({map:tx,roughness:.92,side:T.DoubleSide,alphaTest:.5,transparent:false});
   const geo=new T.PlaneGeometry(1,1).translate(0,-.5,0),items=[];
   for(let i=0;i<N;i++)if(i%5===3){const ph=Q(i),bs=basis(0,ph),p=E(0,ph);items.push([bs,p[0]-bs.nx*14,176,p[1]-bs.nz*14,34,140])}
   for(const[tb,h,every]of[[.62,170,7],[.86,140,7]]){const y0=colCav(tb-1e-4),[a,b]=colAB(tb),per=Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b))),n=Math.round(per/(h*.8)/4)*4;
    for(let i=0;i<n;i+=every){const ph=i/n*TAU,bs=basis(tb,ph),p=E(tb,ph);items.push([bs,p[0]-bs.nx*12,y0+h-4,p[1]-bs.nz*12,38,h*.85])}}
   const im=inst(geo,bm,items.length,false);items.forEach((r,k)=>setM(im,k,r[0],r[1],r[2],r[3],r[4],r[5],1));im.instanceMatrix.needsUpdate=true}}
 v3ArchTitus(sc,B,cx+COL.ARCH[0],cz+COL.ARCH[1])}
/* the Arch of Titus (c. 81 CE, on the Via Sacra): 15.4 m high, 13.5 m wide, 4.75 m deep, one passage 5.36 x 8.3 m,
   composite half-columns, Victories in the spandrels, the dedication in the attic and, inside the passage, the two famous
   reliefs: the spoils of the Temple of Jerusalem with the menorah, and Titus in his triumphal chariot */
function v3ArchTitus(sc,B,ax,az){const T=THREE,M=colMats(),Dp=214,hw=304,pw=120.5,pt=374;const s=new T.Shape();
 s.moveTo(-hw,0);s.lineTo(-pw,0);s.lineTo(-pw,pt-pw);s.absarc(0,pt-pw,pw,Math.PI,0,true);s.lineTo(pw,0);s.lineTo(hw,0);s.lineTo(hw,470);s.lineTo(-hw,470);s.lineTo(-hw,0);
 const geo=new T.ExtrudeGeometry(s,{depth:Dp,bevelEnabled:false,curveSegments:20});geo.translate(0,0,-Dp/2);const body=new T.Mesh(geo,M.trav);body.position.set(ax,0,az);body.castShadow=body.receiveShadow=true;sc.add(body);
 if(gfxLevel()>=2)arch104(B,ax,az);
 B.box(640,30,Dp+36,ax,470,az,{col:'#dcd2bc'});B.box(600,180,Dp,ax,500,az,{col:'#e2d8c2'});B.box(624,14,Dp+20,ax,680,az,{col:'#d6ccb4'});
 for(const sd of[-1,1]){const fz=az+sd*(Dp/2+12);
  for(const px of[-280,-165,165,280]){B.box(54,100,30,ax+px,0,fz,{col:'#d8ceb6'});const c=new T.Mesh(new T.CylinderGeometry(17,19,330,14),M.marble);c.position.set(ax+px,100+165,fz);c.castShadow=true;sc.add(c);B.box(48,30,34,ax+px,430,fz,{col:'#e6dcc4'})}
  B.box(40,48,22,ax,pt-5,az+sd*(Dp/2+4),{col:'#e8dfcc'});
  for(const sx of[-1,1]){const v=new T.Mesh(new T.PlaneGeometry(120,70),new T.MeshStandardMaterial({map:titusTex('victory'),transparent:true,roughness:.8}));v.position.set(ax+sx*135,pt+5,az+sd*(Dp/2+1));v.scale.x=sx*(sd>0?1:-1);if(sd<0)v.rotation.y=Math.PI;sc.add(v)}
  const it=new T.Mesh(new T.PlaneGeometry(420,150),new T.MeshStandardMaterial({map:titusTex('insc'),roughness:.8}));it.position.set(ax,590,az+sd*(Dp/2+2));if(sd<0)it.rotation.y=Math.PI;sc.add(it)}
 for(const sd of[-1,1]){const m=new T.Mesh(new T.PlaneGeometry(200,90),new T.MeshStandardMaterial({map:titusTex(sd<0?'menorah':'triumph'),roughness:.85}));m.position.set(ax+sd*(pw-1),185,az);m.rotation.y=sd<0?Math.PI/2:-Math.PI/2;sc.add(m)}}
function titusTex(k){const C=titusTex.c||(titusTex.c={});if(C[k])return C[k];const stone='#ddd2bc',ink='rgba(70,58,44,.85)';
 const t=k==='insc'?v3TexCanvas(1024,360,(x,W,H)=>{x.fillStyle='#e9e1cd';x.fillRect(0,0,W,H);x.strokeStyle='#a89878';x.lineWidth=8;x.strokeRect(12,12,W-24,H-24);x.fillStyle='#3a3026';x.textAlign='center';x.font='700 64px Georgia,serif';x.fillText('SENATVS',W/2,96);x.fillText('POPVLVSQVE · ROMANVS',W/2,180);x.font='700 52px Georgia,serif';x.fillText('DIVO · TITO · DIVI · VESPASIANI · F',W/2,256);x.fillText('VESPASIANO · AVGVSTO',W/2,322)})
 :k==='victory'?v3TexCanvas(256,160,(x,W,H)=>{x.clearRect(0,0,W,H);x.fillStyle='rgba(225,216,196,.98)';x.strokeStyle=ink;x.lineWidth=3;x.beginPath();x.ellipse(110,90,22,40,-.6,0,TAU);x.fill();x.stroke();x.beginPath();x.arc(140,48,12,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(110,70);x.quadraticCurveTo(60,10,20,30);x.quadraticCurveTo(60,60,95,90);x.fill();x.stroke();x.beginPath();x.moveTo(150,70);x.lineTo(230,40);x.stroke();x.beginPath();x.arc(232,38,8,0,TAU);x.stroke()})
 :v3TexCanvas(512,230,(x,W,H)=>{x.fillStyle=stone;x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(0,0,0,.18)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.22)');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle=ink;x.fillStyle='rgba(120,104,82,.55)';x.lineWidth=4;
  const fig=(fx,fy,s)=>{x.beginPath();x.arc(fx,fy-60*s,9*s,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(fx,fy-50*s);x.lineTo(fx-4*s,fy-10*s);x.lineTo(fx-14*s,fy+30*s);x.moveTo(fx-4*s,fy-10*s);x.lineTo(fx+10*s,fy+30*s);x.moveTo(fx,fy-40*s);x.lineTo(fx+14*s,fy-56*s);x.stroke()};
  if(k==='menorah'){for(let i=0;i<9;i++)fig(40+i*56,170,1);x.lineWidth=7;const mx=250,my=150;x.beginPath();x.moveTo(mx,my);x.lineTo(mx,my-110);x.stroke();for(const r of[30,52,74]){x.beginPath();x.arc(mx,my-110,r,0,Math.PI);x.stroke()}x.fillRect(mx-34,my,68,20);x.strokeRect(mx-34,my,68,20);x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(mx-60+i*40,my+24);x.lineTo(mx-60+i*40,my+46);x.stroke()}
   x.strokeRect(390,70,60,36);x.beginPath();x.moveTo(390,110);x.lineTo(450,110);x.stroke()}
  else{x.lineWidth=4;x.beginPath();x.ellipse(230,175,60,30,0,0,TAU);x.stroke();for(let h=0;h<4;h++){x.beginPath();x.ellipse(330+h*26,130,30,16,-.3,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(320+h*26,140);x.lineTo(312+h*26,190);x.moveTo(340+h*26,140);x.lineTo(348+h*26,190);x.stroke()}fig(230,140,1.25);fig(200,150,1.1);x.beginPath();x.moveTo(205,95);x.quadraticCurveTo(170,40,150,70);x.stroke();for(let i=0;i<4;i++)fig(40+i*40,175,1)}});
 return C[k]=t}
/* 2D board: the amphitheatre seen from above */
function colDraw2D(x,r){const A1=COL.A1,B1=COL.B1,A0=COL.A0,B0=COL.B0;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(80,90,A1+40,B1+40,0,0,TAU);x.fill();
 x.fillStyle='#d6cbb2';x.beginPath();x.ellipse(0,0,A1+790,B1+790,0,0,TAU);x.fill();x.fillStyle='#e8dcc2';x.beginPath();x.ellipse(0,0,A1,B1,0,0,TAU);x.fill();
 for(let k=0;k<40;k++){const t=k/40,[a,b]=colAB(t*.955);x.strokeStyle=k%2?'rgba(120,100,70,.35)':'rgba(255,250,235,.35)';x.lineWidth=18;x.beginPath();x.ellipse(0,0,a,b,0,0,TAU);x.stroke()}
 x.strokeStyle='rgba(90,70,45,.45)';x.lineWidth=10;for(const t of[.30,.62,.86]){const[a,b]=colAB(t);x.beginPath();x.ellipse(0,0,a,b,0,0,TAU);x.stroke()}
 x.fillStyle='rgba(60,45,30,.85)';for(let i=0;i<COL.N;i+=5){x.beginPath();for(let j=0;j<=8;j++){const t=j/8*COL.tI,[a,b]=colAB(t),ph=(i-.38)/COL.N*TAU;const px=a*Math.cos(ph),py=b*Math.sin(ph);j?x.lineTo(px,py):x.moveTo(px,py)}for(let j=8;j>=0;j--){const t=j/8*COL.tI,[a,b]=colAB(t),ph=(i+.38)/COL.N*TAU;x.lineTo(a*Math.cos(ph),b*Math.sin(ph))}x.fill()}
 const[ai,bi]=colAB(COL.tI);x.fillStyle='rgba(80,60,40,.75)';x.beginPath();x.ellipse(0,0,A1*.985,B1*.985,0,0,TAU);x.ellipse(0,0,ai,bi,0,0,TAU,true);x.fill('evenodd');
 x.fillStyle='#ead6a6';x.beginPath();x.ellipse(0,0,A0,B0,0,0,TAU);x.fill();x.strokeStyle='#f2ebe0';x.lineWidth=24;x.stroke();
 x.fillStyle='rgba(90,60,30,.6)';for(let i=0;i<14;i++){const a=r()*TAU,d=.25+r()*.55;x.fillRect(Math.cos(a)*A0*d-35,Math.sin(a)*B0*d-35,70,70)}}

/* v60 characters: a soft rim light (fresnel) so figures read clearly against any background, without changing shared
   scenery materials (character copies are cached per material); smoother motion: critically-damped turning and a pop
   filter that hides one-frame position snaps from collision push-outs. */
const RIM={c:{value:null},k:{value:.3}},RIMC=new Map();
function rimMat(m){if(!m||!m.isMeshStandardMaterial||m.transparent)return m;if(m.userData.rimOK)return m;let c;
 if(m.userData.keep)c=m;else{c=RIMC.get(m);if(c)return c;c=m.clone();RIMC.set(m,c)}
 const P0=THREE.Material.prototype,prev=m.onBeforeCompile!==P0.onBeforeCompile?m.onBeforeCompile:null,pk=m.customProgramCacheKey!==P0.customProgramCacheKey?m.customProgramCacheKey.call(m):'';
 if(!RIM.c.value)RIM.c.value=new THREE.Color(1,.95,.88);
 c.onBeforeCompile=function(sh,r){if(prev)prev.call(this,sh,r);sh.uniforms.uRimC=RIM.c;sh.uniforms.uRimK=RIM.k;
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uRimC;uniform float uRimK;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float nv=clamp(dot(normal,normalize(vViewPosition)),0.,1.);totalEmissiveRadiance+=uRimC*uRimK*pow(1.-nv,3.)*(.35+.65*dot(diffuseColor.rgb,vec3(.333)));}')};
 c.customProgramCacheKey=()=>pk+'|rim1';c.userData.rimOK=true;c.needsUpdate=true;return c}
function charPolish(o){if(!o)return o;try{o.traverse(n=>{if(!n.isMesh||n.isInstancedMesh)return;n.material=Array.isArray(n.material)?n.material.map(rimMat):rimMat(n.material)})}catch(e){}return o}
function rimTick(){if(!RIM.c.value)return;const s=V3.sun;const i=s?s.intensity:2;RIM.k.value=.3*clamp(i/2.2,.2,1);if(s)RIM.c.value.copy(s.color).lerp(new THREE.Color(1,1,1),.55)}
{const _h=v3Human2;v3Human2=function(o){return charPolish(_h(o))};const _c=v3Creature;v3Creature=function(k){return charPolish(_c(k))}}
/* history pieces: carved pedestal with a gold band, a bigger floating scroll, a pulsing ground ring, a light beam that
   fades as you get close, orbiting sparks and a small marker that stays the same size on screen when far away */
const HPX={};
function hpBeamTex(){return HPX.b||(HPX.b=v3TexCanvas(8,256,(x,W,H)=>{const g=x.createLinearGradient(0,H,0,0);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H)}))}
function hpRingTex(){return HPX.r||(HPX.r=v3TexCanvas(128,128,(x,W,H)=>{const g=x.createRadialGradient(64,64,30,64,64,64);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.55,'rgba(255,255,255,.9)');g.addColorStop(.7,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*TAU;x.beginPath();x.moveTo(64+Math.cos(a)*40,64+Math.sin(a)*40);x.lineTo(64+Math.cos(a)*48,64+Math.sin(a)*48);x.stroke()}}))}
function hpMarkTex(secret){const k='m'+(secret?1:0);return HPX[k]||(HPX[k]=v3TexCanvas(64,64,(x,W,H)=>{x.translate(32,32);x.rotate(Math.PI/4);x.fillStyle='rgba(0,0,0,.55)';x.fillRect(-16,-16,32,32);x.fillStyle=secret?'#c8a4ff':'#ffd84a';x.fillRect(-12,-12,24,24);x.fillStyle='#1a1206';x.fillRect(-4,-4,8,8)}))}
function v3HistoryPiece(secret){const T=THREE,o=new T.Group();const gold=secret?'#b48aff':'#ffd84a',gc=new T.Color(gold);
 const sp=(V3.archive70||(V3.archive70=archive70Model(T))).clone();sp.position.y=16;sp.rotation.x=-.1;o.add(sp);o.userData.spin=sp;o.userData.archive70=true;
 const lab=new T.Sprite(new T.SpriteMaterial({map:hpTex('label'),transparent:true,depthWrite:false,toneMapped:false}));lab.scale.set(76,24,1);lab.position.y=63;o.add(lab);o.userData.lab=lab;
 const glow=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:gc,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));glow.scale.set(150,150,1);glow.position.y=24;glow.material.opacity=.09;o.add(glow);
 const ring=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:hpRingTex(),color:gc,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));ring.rotation.x=-Math.PI/2;ring.position.y=1.5;ring.scale.set(130,130,1);o.add(ring);
 const beam=new T.Mesh(new T.CylinderGeometry(10,16,900,18,1,true),new T.MeshBasicMaterial({map:hpBeamTex(),color:gc,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false}));beam.position.y=450;o.add(beam);
 const sparks=[];for(let i=0;i<2;i++){const s=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:gc,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));s.scale.set(9,9,1);o.add(s);sparks.push(s)}
 const mark=new T.Sprite(new T.SpriteMaterial({map:hpMarkTex(secret),transparent:true,depthWrite:false,depthTest:false,sizeAttenuation:false,toneMapped:false}));mark.scale.set(.035,.035,1);mark.position.y=190;mark.renderOrder=5;o.add(mark);
 o.userData.fx={ring,beam,sparks,glow,mark,ph:Math.random()*TAU};return o}
function hpFx(o,t){const f=o.userData.fx;if(!f)return;const cam=V3.cam;const d=cam?Math.hypot(cam.position.x-o.position.x,cam.position.z-o.position.z):999;const far=clamp((d-140)/520,0,1),ph=f.ph;
 f.beam.visible=far>.05;f.beam.material.opacity=.4*far;const k=1+.14*Math.sin(t*3+ph);f.ring.scale.set(94*k,94*k,1);f.ring.material.opacity=.55+.3*Math.sin(t*3+ph);f.glow.scale.setScalar(83+8*Math.sin(t*4+ph));
 f.sparks.forEach((s,i)=>{const a=t*(1.2+i*.11)+i*TAU/f.sparks.length;const r=30+6*Math.sin(t*2+i);s.position.set(Math.cos(a)*r,40+18*Math.sin(t*1.7+i*1.3),Math.sin(a)*r);s.material.opacity=.6+.4*Math.sin(t*5+i)});
 f.mark.visible=d>650;f.mark.material.opacity=clamp((d-650)/300,0,1)}

/* v63 phones: fewer draw calls. Enemy models, cages and procedural animals are built from dozens of small meshes; every
   mesh is a separate draw call (twice with shadows). v3MergeParts bakes the parts that never move relative to the
   model into one mesh per material. Anything the game animates or toggles keeps its own node: objects referenced from
   the model's userData or from the game entity (parts under such a moving node are merged into one mesh that moves with it), meshes with their own userData, skinned or
   instanced meshes, sprites, and anything hidden at build time. (v3MergeStatic, an older helper, only handles direct
   children of a few models.) */
/* parts that differ only in colour share one material with the colour baked per vertex (same shading otherwise) */
const VCM=new Map();
function vcOK(m,gm){return m.isMeshStandardMaterial&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&!m.map&&!m.emissiveMap&&!m.normalMap&&!m.alphaMap&&!m.roughnessMap&&!m.metalnessMap&&!m.aoMap&&!m.transparent&&!m.vertexColors&&!m.userData.keep&&!gm.attributes.color&&m.side===THREE.FrontSide}
function vcKey(m){const P0=THREE.Material.prototype;const ck=m.customProgramCacheKey!==P0.customProgramCacheKey?m.customProgramCacheKey.call(m):'';return [m.type,m.roughness,m.metalness,m.flatShading,m.envMapIntensity,m.emissive.getHexString(),m.emissiveIntensity,m.opacity,m.wireframe,m.depthWrite,ck,m.onBeforeCompile!==P0.onBeforeCompile?String(m.onBeforeCompile).length:0].join('|')}
function vcMat(m){const k=vcKey(m);let c=VCM.get(k);if(c)return c;c=m.clone();c.color.setRGB(1,1,1);c.vertexColors=true;const P0=THREE.Material.prototype;if(m.onBeforeCompile!==P0.onBeforeCompile)c.onBeforeCompile=m.onBeforeCompile;const pk=m.customProgramCacheKey!==P0.customProgramCacheKey?m.customProgramCacheKey.call(m):'';c.customProgramCacheKey=()=>pk+'|vc';c.userData={...m.userData,vc:true};c.needsUpdate=true;VCM.set(k,c);return c}
function v3MergeParts(root,refs){const T=THREE;if(!root||!root.isObject3D)return root;try{
 const keep=new Set(),seen=new Set();
 const mark=(v,d)=>{if(!v||d>4||typeof v!=='object'||seen.has(v))return;seen.add(v);if(v.isObject3D){keep.add(v);return}
  if(v.isMaterial||v.isTexture||v.isBufferGeometry||v.isColor||v.isVector3||v.isVector2||v.isQuaternion||v.isEuler||v.isMatrix4||ArrayBuffer.isView(v))return;
  if(Array.isArray(v)){for(const x of v)mark(x,d+1);return}if(Object.getPrototypeOf(v)!==Object.prototype)return;for(const k in v)mark(v[k],d+1)};
 const own=o=>o.userData?Object.keys(o.userData).filter(k=>k!=='m0').length:0;
 root.traverse(o=>{if(o!==root&&own(o))keep.add(o);if(o.userData)for(const k in o.userData)mark(o.userData[k],0)});
 for(const r of refs||[])if(r&&typeof r==='object')for(const k in r){const v=r[k];if(v&&typeof v==='object'&&k!=='L'&&k!=='g')mark(v,1)}
 root.updateMatrixWorld(true);
 const groups=new Map();
 root.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!o.visible||Array.isArray(o.material))return;const m=o.material;if(!m||!/^Mesh(Standard|Physical|Lambert|Phong|Basic)Material$/.test(m.type))return;
  const gm=o.geometry;if(!gm||!gm.isBufferGeometry||!gm.attributes.position||Object.keys(gm.morphAttributes||{}).length)return;
  if(keep.has(o)||o.onBeforeRender!==T.Object3D.prototype.onBeforeRender)return;let an=root;for(let p=o.parent;p&&p!==root;p=p.parent){if(!p.visible||p.isBone)return;if(keep.has(p)){an=p;break}}
  const vc=vcOK(m,gm);const sig=['normal','uv','color'].map(a=>gm.attributes[a]?a+gm.attributes[a].itemSize:'-').join(',');const key=an.uuid+'|'+(vc?'vc:'+vcKey(m):m.uuid)+'|'+o.castShadow+o.receiveShadow+'|'+o.renderOrder+'|'+sig;
  let G=groups.get(key);if(!G){groups.set(key,G=[]);G.an=an;G.vc=vc}G.push(o)});
 const v=new T.Vector3(),nm=new T.Matrix3();let merged=0;
 for(const[key,list]of groups){if(list.length<2||Math.abs(list.an.matrixWorld.determinant())<1e-9||list.some(o=>Math.abs(o.matrixWorld.determinant())<1e-12))continue;let nv=0,ni=0;for(const o of list){const g=o.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
  const hasN=!!list[0].geometry.attributes.normal,hasU=!!list[0].geometry.attributes.uv,cA=list[0].geometry.attributes.color||(list.vc?{itemSize:3}:null),cs=cA?cA.itemSize:0;
  const P=new Float32Array(nv*3),N=hasN?new Float32Array(nv*3):null,U=hasU?new Float32Array(nv*2):null,C=cA?new Float32Array(nv*cs):null,I=nv>65535?new Uint32Array(ni):new Uint16Array(ni);
  const inv=new T.Matrix4().copy(list.an.matrixWorld).invert();let vo=0,io=0;for(const o of list){const g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,ca=g.attributes.color;const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(M);const flip=M.determinant()<0;
   for(let i=0;i<pa.count;i++){v.fromBufferAttribute(pa,i).applyMatrix4(M);P[(vo+i)*3]=v.x;P[(vo+i)*3+1]=v.y;P[(vo+i)*3+2]=v.z;
    if(N){v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N[(vo+i)*3]=v.x;N[(vo+i)*3+1]=v.y;N[(vo+i)*3+2]=v.z}if(U){U[(vo+i)*2]=ua.getX(i);U[(vo+i)*2+1]=ua.getY(i)}if(C){if(list.vc){const c=o.material.color;C[(vo+i)*3]=c.r;C[(vo+i)*3+1]=c.g;C[(vo+i)*3+2]=c.b}else for(let k=0;k<cs;k++)C[(vo+i)*cs+k]=ca.getComponent?ca.getComponent(i,k):ca.array[i*cs+k]}}
   const n=g.index?g.index.count:pa.count;for(let t=0;t<n;t+=3){const a=g.index?g.index.getX(t):t,b=g.index?g.index.getX(t+1):t+1,c=g.index?g.index.getX(t+2):t+2;I[io++]=vo+a;I[io++]=vo+(flip?c:b);I[io++]=vo+(flip?b:c)}vo+=pa.count}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));if(N)geo.setAttribute('normal',new T.BufferAttribute(N,3));if(U)geo.setAttribute('uv',new T.BufferAttribute(U,2));if(C)geo.setAttribute('color',new T.BufferAttribute(C,cs));geo.setIndex(new T.BufferAttribute(I,1));if(!P.every(Number.isFinite))continue;geo.computeBoundingSphere();
  const mesh=new T.Mesh(geo,list.vc?vcMat(list[0].material):list[0].material);mesh.castShadow=list[0].castShadow;mesh.receiveShadow=list[0].receiveShadow;mesh.renderOrder=list[0].renderOrder;mesh.name='merged';if(list.some(o=>o.userData&&o.userData.m0))mesh.userData.m0=mesh.material;list.an.add(mesh);
  for(const o of list)o.parent.remove(o);merged+=list.length-1}
 root.userData.mergedDraws=merged}catch(e){if(window.__QA)console.warn('merge',e)}return root}
{const _en=v3Enemy;v3Enemy=function(e){return v3MergeParts(_en(e),[e])};const _cg=v3Cage;v3Cage=function(){return v3MergeParts(_cg.apply(this,arguments))};const _cr=v3Creature;v3Creature=function(k){return v3MergeParts(_cr(k))}}

function v3QinHall(g,sc,B){const T=THREE,x0=700,x1=2000,z0=120,z1=860,H=260,col='#c9c2b2';
 B.box(x1-x0+40,H,20,(x0+x1)/2,0,z0-10,{col});B.box(1100-x0+20,H,20,(x0+1100)/2-10,0,z1+10,{col});B.box(x1-1220+20,H,20,(1220+x1)/2+10,0,z1+10,{col});B.box(120,H-150,20,1160,150,z1+10,{col});
 B.box(20,H,z1-z0+40,x0-10,0,(z0+z1)/2,{col});B.box(20,H,z1-z0+40,x1+10,0,(z0+z1)/2,{col});
 const roof=new T.Mesh(new T.CylinderGeometry((z1-z0)/2+40,(z1-z0)/2+40,x1-x0+80,40,1,true,0,Math.PI),v3S('#8e969c',{rough:.45,metal:.6,ds:true}));roof.rotation.z=Math.PI/2;roof.scale.set(.5,1,1);roof.position.set((x0+x1)/2,H,(z0+z1)/2);roof.castShadow=true;sc.add(roof);
 for(const[x,z]of[[1745,175],[1955,175],[1760,560],[1940,560],[1760,820],[1940,820]]){B.cyl(9,42,x,0,z,{col:'#8a7462'});B.box(18,30,12,x,40,z,{col:'#9a8470'});B.sph(7,8,7,x,78,z,{col:'#7a6656'})}}
function carveSetup(L,m){const d=INTERIORS[m.interior];if(!d)return;const z=d.zone;if(!m.lmToo){L.access=[];L.stairs=[];L.anchors=[];L.props=[]}if(L.decks)L.decks=m.lmToo?L.decks.filter(q=>!(q.x>z[0]&&q.x<z[2]&&q.y>z[1]&&q.y<z[3])):[];
 L.carve={def:d,z:{x0:z[0],y0:z[1],x1:z[2],y1:z[3]},rooms:d.rooms.map(r=>Object.assign({},r)),open:{}};L.portals=(d.portals||[]).map(q=>Object.assign({cd:0},q));
 const inZ=(x,y,pad)=>x>z[0]-pad&&x<z[2]+pad&&y>z[1]-pad&&y<z[3]+pad;
 L.rocks=L.rocks.filter(k=>!inZ(k.x,k.y,(k.cr||k.r||40)+60));if(L.kelp)L.kelp=L.kelp.filter(k=>!inZ(k.x,k.y,30));if(L.jellies)L.jellies=L.jellies.filter(k=>!inZ(k.x,k.y,30));
 if(m.paved)L.rocks=L.rocks.filter(k=>k.inv||k.water||rockMeta(L,k).tree); if(d.rocks)for(const[x,y,r]of d.rocks)L.rocks.push({x,y,r,cr:r,inv:true});if(d.cols)for(const[x,y]of domeCols())L.rocks.push({x,y,r:17,cr:17,inv:true});
 if(d.start){L.start={x:d.start[0],y:d.start[1]}}}
function carveRoomAt(L,x,y,r){const C=L.carve;if(!C)return null;r=r||0;for(const q of C.rooms){if(q.sealed&&!C.open[q.sealed])continue;if(x>=q.x0+r&&x<=q.x1-r&&y>=q.y0+r&&y<=q.y1-r)return q}return null}
function carveFree(L,x,y){const C=L.carve,z=C.z;if(x<=z.x0||x>=z.x1||y<=z.y0||y>=z.y1)return true;for(const q of C.rooms){if(q.sealed&&!C.open[q.sealed])continue;if(x>=q.x0&&x<=q.x1&&y>=q.y0&&y<=q.y1)return true}return false}
const CARVE_PROBE=[[1,0],[-1,0],[0,1],[0,-1],[.7071,.7071],[-.7071,.7071],[.7071,-.7071],[-.7071,-.7071]];
/* a circle is clear when its centre and 8 rim points all stand in open space (rooms may simply touch, the union counts) */
function carveOK(L,x,y,r){if(L.ring&&!ringOK(L,x,y,r))return false;return carveOKc(L,x,y,r)}
function carveOKc(L,x,y,r){const C=L.carve;if(!C)return true;const z=C.z;if(x<=z.x0-r||x>=z.x1+r||y<=z.y0-r||y>=z.y1+r)return true;if(!carveFree(L,x,y))return false;if(r<=0)return true;for(const[a,b]of CARVE_PROBE)if(!carveFree(L,x+a*r,y+b*r))return false;return true}
function carveFix(L,o,r){if(carveOK(L,o.x,o.y,r))return false;if(L.ring&&!ringOK(L,o.x,o.y,r)){ringFix(L,o,r);return true}const C=L.carve,z=C.z;let bx=o.x,by=z.y0-r-.5,bd=by<r?1e9:Math.abs(o.y-by)+(bx<r||bx>L.w-r?1e9:0);
 for(const q of C.rooms){if(q.sealed&&!C.open[q.sealed])continue;if(q.x1-q.x0<2*r+2||q.y1-q.y0<2*r+2)continue;const cx=clamp(o.x,q.x0+r+.5,q.x1-r-.5),cy=clamp(o.y,q.y0+r+.5,q.y1-r-.5),d=Math.hypot(cx-o.x,cy-o.y);if(d<bd){bd=d;bx=cx;by=cy}}
 const nx=bx-o.x,ny=by-o.y,nl=Math.hypot(nx,ny)||1;o.x=bx;o.y=by;if(o.vx!==undefined){const vn=o.vx*(-nx/nl)+o.vy*(-ny/nl);if(vn>0){o.vx+=nx/nl*vn;o.vy+=ny/nl*vn}}return true}
const CARVE_HIT={x:0,y:0,r:0,cr:0,carve:true};
function portalTick(g,dt){const L=g.L,P=g.P;if(!L.portals||P.hp<=0)return;if(g.placeHintT>0)g.placeHintT-=dt;{const rm=carveRoomAt(L,P.x,P.y,0);const r2=rm&&P.y>L.carve.z.y0?rm:null;if(r2!==g.lastRoom){g.lastRoom=r2;if(r2){g.placeHint=r2.n.toUpperCase();g.placeHintT=2.6}}}for(const q of L.portals){if(!worldPortal52(P,q)||!worldPortalSafe521(L,q))continue;q.cd=Math.max(0,(Number.isFinite(q.cd)?q.cd:0)-dt);const d=hyp(P.x-q.x,P.y-q.y);if(d<q.r+90){g.placeHint=q.label;g.placeHintT=Math.max(g.placeHintT||0,.3)}
  if(d<q.r&&q.cd<=0&&!(P.portalCd>0)){P.x=q.to[0];P.y=q.to[1];P.vx=P.vy=0;P.portalCd=1.2;P.z=0;P.vz=0;for(const o of L.portals)if(o)o.cd=1.2;g.cam.x=P.x;g.cam.y=P.y;g.fadeT=.5;A.sfx('dash');if(V3.hero&&V3.hero.userData.mo)V3.hero.userData.mo.x=1e9;break}}
 if(P.portalCd>0)P.portalCd-=dt}
/* third-person camera inside: pull in so it never leaves the room or pokes through the ceiling */
function camClamp(L,P,yaw,back,sho,up){
 const q=carveRoomAt(L,P.x,P.y,0);
 if(q){up=Math.max(0,Math.min(up,q.c-30));if(q.x1-q.x0<160||q.y1-q.y0<160)sho=Math.min(sho,10)}
 if(back<=0)return[0,up,0];
 const dx=Math.cos(yaw),dy=Math.sin(yaw);
 let clear=0;
 for(let d=Math.min(8,back);;d=Math.min(d+8,back)){
  const s=sho*d/back,x=P.x-dx*d-dy*s,y=P.y-dy*d+dx*s;
  if(!carveOK(L,x,y,10))break;
  clear=d;
  if(d===back)break;
 }
 return[clear,up,sho*clear/back]
}
/* v48 cover with real heights (3D): trees block only at the trunk, boulders only up to their real dome height
   (shots pass over low rocks), landmark walls / carved stone / deep water block everything */
function rockMeta(L,k){if(k.mt)return k;k.mt=1;if(k.inv||k.water){k.top=1e9;return k}const act=ACTS[L.act]||{};
 if(k.jt||act.tree!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100){k.tree=true;k.top=1e9;k.tr=Math.max(7,k.r*.12);return k}
 const r=mulberry(Math.floor(k.x*7+k.y*13)+3);r();k.top=k.r*.12+k.r*(.55+r()*.25)*1.04;return k}
function coverAt(L,x,y,r,h,detail104=false){if(L.decks)for(const d of L.decks){const t=deckAt(d,x,y,r);if(t>=0&&t>h&&deckBotL(d,deckLoc(d,x,y)[1])<h){if(detail104||d.physics65||d.glass100)return d;DECK_HIT.surface240=typeof material240==='function'?material240(d):0;DECK_HIT.x=x;DECK_HIT.y=y;return DECK_HIT}}for(const k of L.rocks){if(k.water)continue;if(!k.mt)rockMeta(L,k);const R=(k.tree?k.tr:k.cr)+r,dx=k.x-x,dy=k.y-y,d2=dx*dx+dy*dy;if(d2>=R*R)continue;if(k.top>=1e8)return k;if(k.top*Math.sqrt(Math.max(0,1-d2/(R*R)))>h)return k}
 if(L.carve&&!carveOK(L,x,y,Math.min(r,4))){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}return null}
/* what stops a projectile at (x,y): 3D uses real heights, the 2D board keeps the classic "rocks are walls" rule */
function shotBlock(g,x,y,r,h,detail104=false){return g.v3?coverAt(g.L,x,y,r,h??40,detail104)||(typeof hit156==='function'?hit156(g,x,y,r,h??40):null):rockHitB(g.L,x,y,r)}
/* player stance: crouched behind cover = low and hard to see; firing pops you up for a moment (peek) */
function pStance(P){return!!P.crouchOn&&!(P.peekT>0)&&(P.z||0)<2}
function shotH(P){return(P.z||0)+(pStance(P)?26:42)}
function bodyH(P){return(P.z||0)+(pStance(P)?22:40)}
/* player vs rocks in 3D: tree trunks only; a boulder you are above (jumped onto, or low enough to step on) does not block */
function pRockSurf(k,d,r){const dn=Math.max(0,d-r*.6);return dn<k.cr?k.top*Math.sqrt(1-(dn/k.cr)**2):0}
function pHit(g,x,y,r,z){const L=g.L;if(!g.v3)return rockHit(L,x,y,r);z=z||0;for(const k of L.rocks){if(!k.mt)rockMeta(L,k);const R=k.tree?k.tr+r*.5:k.cr+r,d=hyp(x-k.x,y-k.y);if(d>=R)continue;if(k.top>=1e8)return k;if(pRockSurf(k,d,r)>z+12)return k}
 const dk=deckHitZ(L,x,y,r,z);if(dk){DECK_HIT.x=x;DECK_HIT.y=y;return DECK_HIT}
 if(L.carve&&!(L.ring&&ringUp(L,{x,y,z}))&&!carveOK(L,x,y,r)){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}if(typeof touch156==='function'){const t=touch156(g,x,y,r,z);if(t)return t[0]}return null}
function pPush(g,P,r){const L=g.L;if(!g.v3)return pushOut(L,P,r);let hit=false;if(L.carve&&withRing(L,P,()=>carveFix(L,P,r)))hit=true;const z=P.z||0;if(z<70&&cageFix(P,r))hit=true;if(typeof push156==='function'&&push156(g,P,r,z))hit=true;if(L.decks&&deckFix(L,P,r,z))hit=true;
 for(const k of L.rocks){if(!k.mt)rockMeta(L,k);const R=k.tree?k.tr+r*.5:k.cr+r,dx=P.x-k.x,dy=P.y-k.y,d=hyp(dx,dy);if(d>=R)continue;if(k.top<1e8&&pRockSurf(k,d,r)<=z+12)continue;
  hit=true;const nx=d>1e-8?dx/d:1,ny=d>1e-8?dy/d:0;P.x=k.x+nx*R;P.y=k.y+ny*R;const vn=P.vx*nx+P.vy*ny;if(vn<0){P.vx-=vn*nx*1.2;P.vy-=vn*ny*1.2}}
 if(P.x<r){P.x=r;P.vx=Math.abs(P.vx)*.3;hit=true}if(P.y<r){P.y=r;P.vy=Math.abs(P.vy)*.3;hit=true}
 if(P.x>L.w-r){P.x=L.w-r;P.vx=-Math.abs(P.vx)*.3;hit=true}if(P.y>L.h-r){P.y=L.h-r;P.vy=-Math.abs(P.vy)*.3;hit=true}return hit}
/* height of the rock top under the player (0 = ground) */
function pGround(g,P){if(!g.v3)return 0;const z=P.z||0;let gz=deckFloor(g.L,P.x,P.y,z,(P.r||16)*.3);for(const k of g.L.rocks){if(!k.mt)rockMeta(g.L,k);if(k.tree||!(k.top<1e8))continue;const d=hyp(P.x-k.x,P.y-k.y);if(d>=k.cr)continue;const sf=k.top*Math.sqrt(1-(d/k.cr)**2);if(sf<=z+12&&sf>gz)gz=sf}if(typeof floor156==='function')gz=Math.max(gz,floor156(g,P.x,P.y,z,(P.r||16)*.3));return gz}
/* first entry of segment (x0,y0)+t*(dx,dy), t in [0,1], into a circle; -1 = no hit */
function segT(x0,y0,dx,dy,cx,cy,R){const fx=x0-cx,fy=y0-cy,c=fx*fx+fy*fy-R*R;if(c<=0)return 0;const a=dx*dx+dy*dy;if(a<1e-9)return-1;const bq=2*(fx*dx+fy*dy),disc=bq*bq-4*a*c;if(disc<0)return-1;const t=(-bq-Math.sqrt(disc))/(2*a);return t>=0&&t<=1?t:-1}
/* is the line of fire from the player to (tx,ty) open at shot height? */
function lofClear(g,P,tx,ty,skip){const h=shotH(P),d=hyp(tx-P.x,ty-P.y),n=Math.ceil(d/14);for(let i=1;i<n;i++){const f=i/n;if(d*(1-f)<(skip||0))break;if(shotBlock(g,P.x+(tx-P.x)*f,P.y+(ty-P.y)*f,2,h))return false}return true}
/* lead: where to aim so a round at speed spd meets a moving target */
function leadPt(P,e,spd){const vx=e.vx||0,vy=e.vy||0;let t=hyp(e.x-P.x,e.y-P.y)/spd;for(let i=0;i<3;i++){t=Math.min(1.2,hyp(e.x+vx*t-P.x,e.y+vy*t-P.y)/spd)}return{x:e.x+vx*t,y:e.y+vy*t}}
/* real weapon spread: tighter aiming down sights, crouched and on the first shot; wider moving and in the air */
const V3SPD=1.9;
/* vertical extent of an enemy's body in the 3D view (feet..top of head), null when unknown */
function eVert(e){if(!V3.dyn)return null;const v=V3._ev||(V3._ev=new THREE.Vector3());const r=hsHeadPos(e,v);if(r)return[(e.z||0)-8,v.y+14*r.s];const o=V3.dyn.get(e),u=o&&o.userData;if(u&&u.fly){const h=u.h||44;return[h-36,h+30]}return null}
function sprMul(g,P){const mv=clamp(hyp(P.vx||0,P.vy||0)/260,0,1),ads=g.v3?(V3.ads||0):0;let m=(1+.6*mv)*(1-.35*(P.crouch||0))*(1-.65*ads)*((P.z||0)>2?1.6:1);if((g.t-(P.lastShotT??-9))>.4)m*=.12;return m*.75}
/* can an enemy at (x0,y0) see the player? crouched behind anything taller than your head hides you */
function losSee(g,x0,y0,P){const L=g.L;if(!g.v3)return losClear(L,x0,y0,P.x,P.y);const th=(P.z||0)+(pStance(P)?30:66),d=hyp(P.x-x0,P.y-y0),n=Math.ceil(Math.max(d,L.urb?.gallery100?Math.abs(th-62):0)/(L.urb?.gallery100?9:24));for(let i=1;i<n;i++){const f=i/n;if(coverAt(L,x0+(P.x-x0)*f,y0+(P.y-y0)*f,2,lerp(62,th,f)))return false}return true}
/* v53: the Dome of the Rock is a no-fire zone. Guards inside never shoot either; a guard who keeps you in sight for about
   a second (longer when you crouch) has you thrown back out of the north door, and the guards go back to their rounds. */
function domeStealth(g,dt){const L=g.L,P=g.P,C=L.carve;if(!C){g.inStealth=false;return}const inr=!!carveRoomAt(L,P.x,P.y,0)&&P.y>C.z.y0;
 if(inr&&!g.inStealth){g.banner='HOLY SITE · NO FIRING · STAY HIDDEN';g.bannerT=2.6}g.inStealth=inr;
 if(!inr){g.spot=Math.max(0,(g.spot||0)-dt);return}
 if((I.fire||I.mdown||I.keys.KeyJ)&&g.t-(g.nfT||-9)>2.2){g.nfT=g.t;g.banner='NO FIRING INSIDE THE DOME';g.bannerT=1.4}
 const low=pStance(P);let w=null;for(const e of g.en){if(e.dead||e.type!=='trooper'||!e.sees)continue;if(hyp(e.x-P.x,e.y-P.y)<(low?300:520)){w=e;break}}
 g.spot=clamp((g.spot||0)+(w?dt*(low?.85:1.6):-dt*.6),0,1);
 if(w&&g.t-(g.spotTxt||-9)>.9){g.spotTxt=g.t;txt(g,w.x,w.y-w.r-22,g.spot>.5?'!':'?','#ffd84a');if(g.spot>.45){g.banner='THEY SEE YOU · HIDE!';g.bannerT=.9}}
 if(g.spot>=1){g.spot=0;const s2=C.def.start2||C.def.start;P.x=s2[0];P.y=s2[1];P.vx=P.vy=0;g.banner='SPOTTED · THE GUARDS THREW YOU OUT';g.bannerT=2.4;A.sfx('hurt');
  for(const e of g.en){if(e.dead||e.type!=='trooper'||!carveRoomAt(L,e.x,e.y,0))continue;e.aggro=false;e.ai='patrol';e.pt=null;e.lost=0;e.alert=false}}}
function guardian2D(c,e,t,fl){c.fillStyle='#1c140c';for(const s of[-1,1]){const st=Math.sin(t*8+e.seed+(s>0?0:Math.PI))*5;c.beginPath();c.ellipse(-1+st,s*7,6.5,3.6,0,0,TAU);c.fill()}
 c.fillStyle=fl?'#fff':'#3f6a32';c.beginPath();c.ellipse(-8,0,9,12,0,0,TAU);c.fill();
 c.fillStyle=fl?'#fff':'#6b5434';rr(c,-11,-9,20,18,7);c.fill();c.strokeStyle='#c9a25a';c.lineWidth=1.4;c.beginPath();c.moveTo(-8,-6);c.lineTo(6,-6);c.moveTo(-8,6);c.lineTo(6,6);c.stroke();
 c.fillStyle='#8a5a2a';c.beginPath();c.arc(-2,-12,7,0,TAU);c.fill();c.strokeStyle='#2fb59a';c.lineWidth=2;c.beginPath();c.arc(-2,-12,4.2,0,TAU);c.stroke();
 c.strokeStyle='#4a3420';c.lineWidth=2.4;c.beginPath();c.moveTo(4,6);c.lineTo(34,6);c.stroke();c.fillStyle='#9be36a';c.fillRect(33,5,2,2);
 c.fillStyle=fl?'#fff':'#b8874a';c.beginPath();c.arc(10,0,8.5,0,TAU);c.fill();c.fillStyle='#1f5a4a';c.fillRect(12,-1,6,2);c.fillStyle='#4fe0b0';c.fillRect(14,-4.5,3,2);c.fillRect(14,2.5,3,2);
 c.fillStyle='#2fb59a';c.beginPath();c.moveTo(4,-8);c.lineTo(10,-14);c.lineTo(16,-8);c.closePath();c.fill()}
function doJump(){const g=G;if(!g||mode!=='play'||g.snipe||g.mini||g.car170)return;const P=g.P;if(P.hp<=0)return;if(g.fv&&!g.fv.done){g.fv.jbuf=g.t;return}if(climbTry(g,P))return;P.jumpQ=.15}
function toggleCrouch(){const g=G;if(!g||mode!=='play'||g.snipe||g.mini||g.car170)return;const P=g.P;if(P.hp<=0)return;P.crouchOn=!P.crouchOn;A.sfx('ui');const b=document.getElementById('tHide');if(b){b.classList.toggle('on',P.crouchOn);b.setAttribute('aria-pressed',P.crouchOn?'true':'false')}}
/* v66 solid cages: a cage is an 80x80 steel box (door on side c.dir); nothing walks through its bars */
const CAGE_H=40;
function cageHit(x,y,r,skip){const cs=G&&G.cages;if(!cs)return null;for(const c of cs){if(c===skip)continue;const qx=clamp(x,c.x-CAGE_H,c.x+CAGE_H),qy=clamp(y,c.y-CAGE_H,c.y+CAGE_H);if((x-qx)**2+(y-qy)**2<r*r)return c}return null}
function cageFix(o,r,skip){const cs=G&&G.cages;if(!cs||!cs.length)return false;let hit=false;for(const c of cs){if(c===skip)continue;const lx=o.x-c.x,ly=o.y-c.y,R=CAGE_H+r;if(Math.abs(lx)>=R||Math.abs(ly)>=R)continue;
 const qx=clamp(lx,-CAGE_H,CAGE_H),qy=clamp(ly,-CAGE_H,CAGE_H),ex=lx-qx,ey=ly-qy,ed=hyp(ex,ey);let nx,ny,pen;
 if(ed>0){if(ed>=r)continue;nx=ex/ed;ny=ey/ed;pen=r-ed}else{const px=R-Math.abs(lx),py=R-Math.abs(ly);if(px<py){nx=lx<0?-1:1;ny=0;pen=px}else{nx=0;ny=ly<0?-1:1;pen=py}}
 hit=true;o.x+=nx*pen;o.y+=ny*pen;const vn=(o.vx||0)*nx+(o.vy||0)*ny;if(vn<0){o.vx-=vn*nx;o.vy-=vn*ny}}return hit}
/* anything a walker cannot stand in: rocks / walls / water circles, carved stone, cages, the map edge */
function solidHit(L,x,y,r,skip){return x<r||y<r||x>L.w-r||y>L.h-r||!!rockHit(L,x,y,r)||!!cageHit(x,y,r,skip)}
/* steer a walker around obstacles: probe ahead, and if blocked try fanned headings on a remembered side, so it slides round walls and finds gaps and gates */
const AVOID={trooper:1,eel:1,koko:1};
function avoidDir(L,o,tx,ty,r){const m=hyp(tx,ty);if(m<1e-4)return null;const a0=Math.atan2(ty,tx),look=r+34;
 if((o.avT=(o.avT||0)-1/60)>0&&o.avA0!==undefined&&Math.abs(angDiff(o.avA0,a0))<.35){const a=a0+o.avO;return[Math.cos(a)*m,Math.sin(a)*m]}
 o.avT=.12;o.avA0=a0;const free=a=>!solidHit(L,o.x+Math.cos(a)*look,o.y+Math.sin(a)*look,r*.8,o.cage)&&!solidHit(L,o.x+Math.cos(a)*look*.5,o.y+Math.sin(a)*look*.5,r*.8,o.cage);
 let off=0;if(!free(a0)){off=null;const sd=o.avS||(Math.random()<.5?1:-1);for(const k of[.45,.9,1.35,1.8,2.3]){for(const s2 of[sd,-sd]){if(free(a0+k*s2)){off=k*s2;o.avS=s2;break}}if(off!==null)break}if(off===null)off=0}
 o.avO=off;const a=a0+off;return[Math.cos(a)*m,Math.sin(a)*m]}
/* v66 walkable tops ("decks"): every flat-topped structure is a real block with a footprint and a top height.
   Below its top it is a wall; once you are on it, it is a floor. Ramps (stairs) rise along their local y axis;
   `bot` lifts the block off the ground (a lintel you can walk under); `th` makes a ramp a thin slab (stairs over a tunnel).
   Enemies and the 2D board treat decks as walls (z = 0). */
const DSTEP=14,DBODY=50,DECK_HIT={x:0,y:0,r:0,cr:0,deck:true};
function mkDeck(x,y,w,d,top,a,o){a=a||0;return Object.assign({x,y,c:Math.cos(a),s:Math.sin(a),hw:w/2,hd:d/2,top,bot:0,br:Math.hypot(w,d)/2},o||{})}
function deckLoc(d,x,y){const dx=x-d.x,dy=y-d.y;return[dx*d.c+dy*d.s,-dx*d.s+dy*d.c]}
function deckTopL(d,ly){return d.t1!==undefined?d.t0+(d.t1-d.t0)*clamp((ly+d.hd)/(2*d.hd),0,1):d.top}
function deckBotL(d,ly){return d.th?Math.max(0,deckTopL(d,ly)-d.th):d.bot}
/* height of deck d under (x,y) with an edge allowance m, or -1 */
function deckAt(d,x,y,m){if(d.broken100)return -1;const dx=x-d.x,dy=y-d.y,R=d.br+m;if(dx*dx+dy*dy>R*R)return-1;const[lx,ly]=deckLoc(d,x,y);if(Math.abs(lx)>d.hw+m||Math.abs(ly)>d.hd+m)return-1;return deckTopL(d,ly)}
/* highest walkable top at (x,y) that a body standing at height z can be on */
function deckFloor(L,x,y,z,m){let gz=0;if(L.decks)for(const d of L.decks){if(d.solid)continue;const t=deckAt(d,x,y,m);if(t>gz&&t<=z+DSTEP&&deckBotL(d,deckLoc(d,x,y)[1])<=z+DSTEP)gz=t}
 if(L.ring){const R=L.ring,t=colT(x-R.cx,y-R.cy);if(t>=0&&t<=1){const c=colCav(t);if(c>gz&&c<=z+DSTEP)gz=c}}return gz}
/* does a body of radius r with feet at z overlap a deck it cannot step onto? */
function deckBlock(d,x,y,r,z){if(d.broken100)return null;const dx=x-d.x,dy=y-d.y,R=d.br+r;if(dx*dx+dy*dy>R*R)return null;const[lx,ly]=deckLoc(d,x,y);const qx=clamp(lx,-d.hw,d.hw),qy=clamp(ly,-d.hd,d.hd),ex=lx-qx,ey=ly-qy;if(ex*ex+ey*ey>=r*r)return null;
 const h=d.solid?1e9:deckTopL(d,qy),b=deckBotL(d,qy);if(h<=z+DSTEP||b>=z+DBODY)return null;return[lx,ly,qx,qy,ex,ey]}
function deckHitZ(L,x,y,r,z){if(!L.decks)return null;for(const d of L.decks)if(deckBlock(d,x,y,r,z))return d;return null}
function deckFix(L,o,r,z){if(!L.decks||!L.decks.length)return false;let hit=false;for(const d of L.decks){const q=deckBlock(d,o.x,o.y,r,z);if(!q)continue;const[lx,ly,qx,qy,ex,ey]=q;let nx,ny,pen;const ed=hyp(ex,ey);
  if(ed>1e-6){nx=ex/ed;ny=ey/ed;pen=r-ed}else{const px=d.hw+r-Math.abs(lx),py=d.hd+r-Math.abs(ly);if(px<py){nx=lx<0?-1:1;ny=0;pen=px}else{nx=0;ny=ly<0?-1:1;pen=py}}
  const wx=nx*d.c-ny*d.s,wy=nx*d.s+ny*d.c;o.x+=wx*pen;o.y+=wy*pen;hit=true;if(o.vx!==undefined){const vn=o.vx*wx+o.vy*wy;if(vn<0){o.vx-=vn*wx;o.vy-=vn*wy}}}return hit}
/* Colosseum: when you are up on the cavea the ground-level ring walls no longer apply */
function ringUp(L,P){const R=L.ring;if(!R)return false;const t=colT(P.x-R.cx,P.y-R.cy);return t>=0&&t<=1&&(P.z||0)>=colCav(t)-DSTEP}
function withRing(L,P,f){const R=L.ring;if(R&&ringUp(L,P))return false;return f()}
function rockHit(L,x,y,r){if(L.decks&&L.decks.length&&deckHitZ(L,x,y,r,0)){DECK_HIT.x=x;DECK_HIT.y=y;return DECK_HIT}for(const k of L.rocks){if(hyp(k.x-x,k.y-y)<k.cr+r)return k}if(L.carve&&!carveOK(L,x,y,r)){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}return null}
function rockHitB(L,x,y,r){const d=L.decks&&L.decks.length&&deckHitZ(L,x,y,r,0);if(d){if(d.physics65)return d;DECK_HIT.surface240=typeof material240==='function'?material240(d):0;DECK_HIT.x=x;DECK_HIT.y=y;return DECK_HIT}for(const k of L.rocks){if(!k.water&&hyp(k.x-x,k.y-y)<k.cr+r)return k}if(L.carve&&!carveOK(L,x,y,Math.min(r,4))){CARVE_HIT.x=x;CARVE_HIT.y=y;return CARVE_HIT}return null}
function flyBounds(L,o,r){let hit=false;if(L.carve&&carveFix(L,o,r))hit=true;const x=clamp(o.x,r,L.w-r),y=clamp(o.y,r,L.h-r);if(x!==o.x||y!==o.y){o.x=x;o.y=y;hit=true}return hit}
function pushOut(L,o,r){let hit=false;if(L.carve&&carveFix(L,o,r))hit=true;if(cageFix(o,r))hit=true;if(L.decks&&deckFix(L,o,r,0))hit=true;for(const k of L.rocks){const dx=o.x-k.x,dy=o.y-k.y,d=hyp(dx,dy),mn=k.cr+r;if(d<mn){hit=true;const nx=d>1e-8?dx/d:1,ny=d>1e-8?dy/d:0;o.x=k.x+nx*mn;o.y=k.y+ny*mn;const vn=o.vx*nx+o.vy*ny;if(vn<0){o.vx-=vn*nx*1.2;o.vy-=vn*ny*1.2}}}
 if(o.x<r){o.x=r;o.vx=Math.abs(o.vx)*.3;hit=true}if(o.y<r){o.y=r;o.vy=Math.abs(o.vy)*.3;hit=true}
 if(o.x>L.w-r){o.x=L.w-r;o.vx=-Math.abs(o.vx)*.3;hit=true}if(o.y>L.h-r){o.y=L.h-r;o.vy=-Math.abs(o.vy)*.3;hit=true}return hit}

