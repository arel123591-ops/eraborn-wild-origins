#!/usr/bin/env python3
"""v53b: three new world missions.
 sa4 Temple of the Jade Wardens (Amazon): an invented order of temple guardians (blowguns, carved masks, shields).
 as4 Hezekiah's Tunnel (City of David, c. 701 BCE): terraced limestone city, Gihon Spring, Warren's Shaft, the tunnel,
     a classified memory card, out at the Pool of Siloam.
 as5 The Dome of the Rock (Temple Mount): fight Koko's thieves on the plaza, then a no-fire stealth infiltration of the
     Dome (octagon, tiled faces, gold dome, mosaics, the Foundation Stone) and the cave beneath it."""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:110]); s = s.replace(a, b)

# ------------------------------------------------------------------ missions
SA4 = r''' {id:'sa4',cont:'sa',act:4,lm:'jtemple',pin:'jtemple',site:'Deep Amazon, Brazil',era:'c. 500 BCE – 1500 CE',name:'Temple of the Jade Wardens',kind:'Mission',w:2600,h:2200,seed:3404,reward:250,skin:{trooper:'guardian'},lmPos:[.5,.3],
  brief:"Koko's ledger names a lost temple deep in the rainforest. Its guardians, the Jade Wardens, have protected it for centuries, and since Koko's looters came through they trust no one. They will fight you. Your foam darts only stun, so push through the Wardens, recover the history files and reach the Sun Gate before Koko's men come back.",
  hist:["Archaeologists have found hundreds of huge earthworks called geoglyphs in the western Amazon. Some were built about 2,000 years ago.","In 2024 scientists described a network of ancient towns in the Upano Valley of Ecuador's Amazon, about 2,500 years old and linked by long, straight roads.","The dark, fertile soil called terra preta was made by people who lived in the Amazon hundreds of years ago. Farmers still grow crops in it today."],
  stages:[[{t:'intel',n:2,ids:['wsa4a','wsa4b'],label:"Recover the history files"},{t:'kill',n:6,label:"Stun 6 Jade Wardens"}],[{t:'extract',at:[1300,1220],label:"Reach the Sun Gate"}]],
  spawn:{trooper:9,drone:2,mine:3},
  radio:{start:[["LENA","Careful, Fang. The Jade Wardens have guarded this temple for centuries. Koko's looters hit it last week, so to them you are just another thief."],["ARI","Then I'll stun them gently."]],s1:[["MIRA","Files secure, and the Wardens are falling back. Make for the Sun Gate!"]],win:[["LENA","The Wardens' elder lowered his blowgun. He says Koko's looters left this behind: a cargo list for an airstrip at Nazca."],["MIRA","Then Nazca is our next stop."]]}},
'''
AS4 = r''' {id:'as4',cont:'as',act:11,lm:'davidcity',pin:'jerusalem',site:'City of David, Jerusalem',era:'c. 701 BCE',name:"Hezekiah's Tunnel",kind:'Mission',w:3000,h:3700,seed:6404,reward:380,interior:'hezekiah',lmPos:[.5,.635],
  brief:"Lena's chrono-scanner has locked onto Jerusalem in 701 BCE, the year the Assyrian army marched on the city. King Hezekiah's workers have just cut a tunnel through solid rock to bring the Gihon Spring inside the walls. Koko's raiders followed the signal: they want a memory card hidden in the tunnels, packed with classified history. Wreck their drills in the valley, go down into the spring and get the card first.",
  hist:["Hezekiah's Tunnel is about 533 m long. It was cut through the rock under the City of David around 701 BCE to carry water from the Gihon Spring to the Pool of Siloam.","The Bible says King Hezekiah of Judah \"made the pool and the conduit, and brought water into the city\" (2 Kings 20:20), before the Assyrian king Sennacherib attacked.","In 1880 a boy wading in the tunnel found the Siloam Inscription. It describes the moment the two teams of diggers heard each other through the rock and broke through to meet."],
  stages:[[{t:'destroy',n:2,kind:'relay',label:"Wreck the raiders' drills"}],[{t:'extract',at:[1380,1330],label:"Enter the Gihon Spring"}],[{t:'intel',n:2,ids:['was4a','was4b'],at:[[1440,1790],[925,1700]],label:"Find the water engineers' records"}],[{t:'intel',n:1,ids:['was4c'],at:[[1370,2735]],label:"Recover the classified memory card"}],[{t:'extract',at:[1550,3140],label:"Wade out at the Pool of Siloam"}]],
  spawn:{trooper:6,eel:2,turret:2,mine:3,drone:3},inSpawn:[['trooper',1300,1800],['trooper',1215,2520],['trooper',1525,2950],['trooper',925,1690]],
  radio:{start:[["LENA","Jerusalem, 701 BCE. Under that hill, King Hezekiah's workers cut a tunnel 533 m long through solid rock."],["ARI","With hammers?"],["LENA","With hammers and chisels, digging from both ends at once."]],s1:[["MIRA","Drills down. The spring cave is at the foot of the hill. Go in."]],s2:[["LENA","This is the Gihon Spring, the city's only fresh water. Hezekiah hid it from the Assyrians and sent it through the rock to the Pool of Siloam."]],s3:[["MIRA","Koko's raiders are hunting a memory card down here. It's where the two digging crews met. Find it first!"]],s4:[["LENA","Got it. The water flows south to the Pool of Siloam. Follow it out."]],win:[["LENA","The card is safe, and the workers' inscription is still on the wall where they carved it."],["MIRA","The card points to the same hill 2,700 years later: the Temple Mount. Koko's thieves are already there."]]}},
'''
AS5 = r''' {id:'as5',cont:'as',act:11,lm:'domerock',pin:'templemount',site:'Temple Mount, Jerusalem',era:'691 CE',name:'The Dome of the Rock',kind:'Mission',w:3400,h:3600,seed:6505,reward:400,interior:'dome',nofire:true,paved:true,lmPos:[.5,.5278],
  brief:"The memory card was right. Koko's thieves have taken over the Temple Mount plaza and hidden a stolen brass astrolabe, about 1,000 years old, in the cave under the Dome of the Rock. Drive the thieves off the plaza. Inside the Dome you do not fire a single dart: it is one of the holiest places on Earth. Sneak in, stay out of sight (HIDE to crouch, columns block their view), take the astrolabe back and slip out.",
  hist:["The Dome of the Rock was completed in 691–692 CE on the orders of the Umayyad caliph Abd al-Malik. It is one of the oldest Islamic buildings still standing.","It stands over the Foundation Stone, sacred to Jews as the traditional site of the Holy of Holies of the Temple, and to Muslims as the place linked to the Prophet Muhammad's Night Journey.","The blue tiles on its outer walls were first added in the 1500s under the Ottoman sultan Suleiman the Magnificent. The golden dome is about 20 m across."],
  stages:[[{t:'kill',n:8,label:"Drive Koko's thieves off the plaza"}],[{t:'extract',at:[1700,700],label:"Reach the north door"}],[{t:'intel',n:1,ids:['was5a'],at:[[1070,1900]],label:"Find the history file (no firing)"}],[{t:'intel',n:1,ids:['was5b'],at:[[2690,2890]],label:"Take back the astrolabe from the cave"}],[{t:'extract',at:[1700,700],label:"Slip back out the north door"}]],
  spawn:{trooper:8,drone:3,turret:2},inSpawn:[['trooper',1070,1270],['trooper',2330,1270],['trooper',1070,2530],['trooper',2330,2530],['trooper',1440,2160],['trooper',2690,2780]],
  radio:{start:[["LENA","Fang, this is one of the holiest places on Earth. Fight only out on the plaza. Inside the Dome, not one dart."],["ARI","Understood. Quiet as a shark."]],s1:[["MIRA","Plaza's clear. The north door is called the Gate of Paradise. Crouch with HIDE and keep columns between you and the guards."]],s2:[["LENA","Look up. Some of the mosaics in the drum are more than 1,300 years old."],["MIRA","The thieves hid the astrolabe in the cave under the rock, the Well of Souls. The steps down are on the south-east side of the rock."]],s3:[["MIRA","Steps are south-east of the rock. Stay low."]],s4:[["MIRA","You have it! Now slip out the way you came."]],win:[["LENA","The astrolabe goes back to the museum, and not a single tile was scratched."],["MIRA","The thieves' radio says Koko's ram tank is heading for Angkor Wat, in Cambodia."]]}},
'''
rep("\n {id:'sa2',cont:'sa'", "\n" + SA4.rstrip('\n') + "\n {id:'sa2',cont:'sa'")
rep("\n {id:'as3',cont:'as'", "\n" + AS4 + AS5.rstrip('\n') + "\n {id:'as3',cont:'as'")
rep('[["MIRA","Their ledger says the next shipment lands at Nazca. Take the dock!"]]', '[["MIRA","Their ledger points to a lost temple deep in the jungle. Take the dock!"]]')
rep('"Guards are here. The looters\' boss fled to Cambodia. Move out."', '"Guards are here. The looters\' boss sent a team to Jerusalem. Move out."')
rep("sub:'The Great Wall, emperors and temples'", "sub:'The Great Wall, Jerusalem and Angkor'")
rep('"angkor":[779.5,217.9],', '"angkor":[779.5,217.9],"jtemple":[350.5,262.5],"jerusalem":[586.3,157.8],"templemount":[591.2,161.6],')

rep("WINTEL={\n", r'''WINTEL={
 wsa4a:["History File · Gardens in the Forest","Many Amazon trees, such as Brazil nut and cacao, grow in clusters near ancient settlements. People living there long ago planted and tended them."],
 wsa4b:["History File · Seen From Above","Scientists use lidar, laser scans from aircraft, to see through the forest canopy. It has revealed ancient roads, mounds and plazas hidden under the trees."],
 was4a:["History File · Warren's Shaft","In 1867 the British explorer Charles Warren found a natural shaft about 13 m deep near the spring. For a long time people thought the city drew its water up through it."],
 was4b:["History File · The Gihon Spring","The Gihon Spring was ancient Jerusalem's main source of fresh water. Its water comes out in bursts, which may be how it got its name, from a Hebrew word meaning 'to gush'."],
 was4c:["CLASSIFIED · Memory Card","Decrypted: the Siloam Inscription was cut out of the tunnel wall in 1891 and taken to Istanbul, where it is kept at the Istanbul Archaeology Museums. The card also names Koko's next target: an artifact hidden under the Dome of the Rock."],
 was5a:["History File · An Octagon of Light","The Dome of the Rock is an octagon. Inside, two rings of columns and piers circle the rock, and the drum's windows light the gold mosaics from above."],
 was5b:["Recovered · The Brass Astrolabe","Astrolabes let astronomers measure the height of the sun and stars to tell the time and find directions. Scholars in the Islamic world built some of the finest ones, more than 1,000 years ago."],
''')

# ------------------------------------------------------------------ interiors
rep("  sarco:[1060,5147]}};", r'''  sarco:[1060,5147]},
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
function domeCols(){const out=[],cx=1700,cz=1900,av=[[2000,2200],[1990,2110]];for(let i=0;i<16;i++){const a=(i+.5)*Math.PI/8,x=cx+Math.cos(a)*350,z=cz+Math.sin(a)*350;if(av.some(([px,pz])=>Math.hypot(px-x,pz-z)<100))continue;out.push([x,z])}return out}''')
rep(" if(d.start){L.start={x:d.start[0],y:d.start[1]}}}",
    " if(m.paved)L.rocks=L.rocks.filter(k=>k.inv||k.water||rockMeta(L,k).tree); if(d.rocks)for(const[x,y,r]of d.rocks)L.rocks.push({x,y,r,cr:r,inv:true});if(d.cols)for(const[x,y]of domeCols())L.rocks.push({x,y,r:17,cr:17,inv:true});\n if(d.start){L.start={x:d.start[0],y:d.start[1]}}}")

# ------------------------------------------------------------------ guardians (an invented order; trooper AI, own look)
rep("function mkEnemy(type,x,y,extra){const d=ET[type],", "let MKSKIN=null;\nfunction mkEnemy(type,x,y,extra){const d=ET[type],")
rep("seed:rnd(0,10),stat:!!d.stat,obj:!!d.obj,boss:!!d.boss,dead:false},extra||{})}",
    "seed:rnd(0,10),stat:!!d.stat,obj:!!d.obj,boss:!!d.boss,dead:false,skin:(MKSKIN&&MKSKIN[type])||''},extra||{})}")
rep("function newWorld(m,demo){\n const L=genLevel(m);", "function newWorld(m,demo){MKSKIN=m&&m.skin||null;\n const L=genLevel(m);")
rep("eShot(e,ang,240,T.dmg*.45,{col:'#ff5a7a'})", "eShot(e,ang,240,T.dmg*.45,{col:e.skin==='guardian'?'#9be36a':'#ff5a7a'})")
rep("if(e.cd<=0&&d<560&&sees&&e.mag>0){", "if(e.cd<=0&&d<560&&sees&&e.mag>0&&!g.inStealth){")
rep("case'trooper':{c.rotate(e.ang);if(Math.cos(e.ang)<0)c.scale(1,-1);const k=Math.sin(t*8+e.seed);",
    "case'trooper':{c.rotate(e.ang);if(Math.cos(e.ang)<0)c.scale(1,-1);const k=Math.sin(t*8+e.seed);if(e.skin==='guardian'){guardian2D(c,e,t,fl);break}")
rep("case'trooper':{const s2=r/17*.95,h=v3Human2({suit:'#4e5a3c'", "case'trooper':{if(e.skin==='guardian'){v3Guardian(g,r);break}const s2=r/17*.95,h=v3Human2({suit:'#4e5a3c'")

# ------------------------------------------------------------------ stealth inside the Dome: no firing, spotted = thrown out
rep("const wantFire=I.fire||I.mdown||I.keys.KeyJ||(S.set.auto&&aim.locked&&aim.t&&!aim.blk);",
    "if(g.m.nofire)guard('stealth',()=>domeStealth(g,dt));const wantFire=!g.inStealth&&(I.fire||I.mdown||I.keys.KeyJ||(S.set.auto&&aim.locked&&aim.t&&!aim.blk));")
rep("function doJump(){const g=G;", r'''/* v53: the Dome of the Rock is a no-fire zone. Guards inside never shoot either; a guard who keeps you in sight for about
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
function doJump(){const g=G;''')

# ------------------------------------------------------------------ 2D landmark sprites
rep(" angkor:{w:1180,h:1180,clear:1.0,", r''' jtemple:{w:1000,h:1260,clear:1.05,solids(){const s=[];for(let ix=-4;ix<=4;ix++)for(let iy=-3;iy<=3;iy++)s.push([ix*100,iy*108,74]);for(const ix of[-1,0,1])s.push([ix*90,430,60]);s.push([-170,440,40],[170,440,40],[-150,560,30],[150,560,30]);return s},
  draw(x,r){const C=['#5e6a4a','#6a7356','#56603f','#727a5e','#7e8466'];for(let k=0;k<5;k++){const w=900-k*150,d=760-k*130;x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-w/2+10,-d/2+12,w,d);x.fillStyle=C[k];x.fillRect(-w/2,-d/2,w,d);x.strokeStyle='rgba(30,40,20,.6)';x.lineWidth=3;x.strokeRect(-w/2,-d/2,w,d)}
   x.fillStyle='#8a8a70';x.fillRect(-100,110,200,360);x.strokeStyle='rgba(40,40,30,.5)';x.lineWidth=2;for(let i=0;i<22;i++){const y=110+i*360/22;x.beginPath();x.moveTo(-100,y);x.lineTo(100,y);x.stroke()}
   x.fillStyle='#4a4436';x.fillRect(-140,-120,280,240);x.fillStyle='#1a1a14';x.fillRect(-50,80,100,40);x.fillStyle='rgba(79,224,176,.85)';x.beginPath();x.arc(0,10,24,0,TAU);x.fill();
   for(let i=0;i<70;i++){x.fillStyle=r()<.5?'rgba(46,110,40,.7)':'rgba(70,130,50,.6)';x.beginPath();x.arc((r()-.5)*900,(r()-.5)*760,8+r()*22,0,TAU);x.fill()}
   for(const sd of[-1,1]){x.fillStyle='#6e6a58';x.fillRect(sd*170-35,405,70,70);x.fillRect(sd*150-25,535,50,50)}x.fillStyle='#7a7460';x.fillRect(-190,540,380,40);x.fillStyle='#e2b04a';x.beginPath();x.arc(0,560,28,0,TAU);x.fill()}},
 davidcity:{w:1800,h:1900,clear:1.0,
  draw(x,r){x.fillStyle='#cbbd9b';x.fillRect(-900,-950,1800,1900);x.fillStyle='#d6c9a8';x.fillRect(-830,-880,1660,1760);x.fillStyle='#dfd3b4';x.fillRect(-600,-650,1200,1300);
   x.strokeStyle='#a8987a';x.lineWidth=14;x.strokeRect(-600,-650,1200,1300);for(let gx=-540;gx<540;gx+=130)for(let gz=-590;gz<590;gz+=130){if(r()<.18)continue;const w=80+r()*40,d=80+r()*40;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(gx+6,gz+6,w,d);x.fillStyle=['#e4d9be','#d8ccb0','#cfc2a4'][Math.floor(r()*3)];x.fillRect(gx,gz,w,d)}
   x.fillStyle='#5c4a34';x.fillRect(-80,-950,160,140)}},
 domerock:{w:3000,h:2300,clear:1.0,solids(){return[[1380,0,95]]},
  draw(x,r){x.fillStyle='#cfc6b2';x.fillRect(-1500,-1150,3000,2300);x.strokeStyle='rgba(120,110,90,.25)';x.lineWidth=2;for(let i=-1500;i<1500;i+=60){x.beginPath();x.moveTo(i,-1150);x.lineTo(i,1150);x.stroke()}
   x.fillStyle='#dcd3bf';x.fillRect(-1100,-1100,2200,2200);const A=1050,R=A/Math.cos(Math.PI/8);x.beginPath();for(let k=0;k<8;k++){const ph=k*Math.PI/4+Math.PI/8;x.lineTo(R*Math.sin(ph),-R*Math.cos(ph))}x.closePath();x.fillStyle='#2a62a4';x.fill();x.lineWidth=18;x.strokeStyle='#f1ede2';x.stroke();
   const gg=x.createRadialGradient(-120,-120,40,0,0,440);gg.addColorStop(0,'#fff0b0');gg.addColorStop(.5,'#f1c35a');gg.addColorStop(1,'#a87a20');x.fillStyle=gg;x.beginPath();x.arc(0,0,440,0,TAU);x.fill();
   x.fillStyle='#dcd3bf';x.fillRect(-75,-1250,150,220);x.fillStyle='#e8e2d2';x.beginPath();x.arc(1380,0,130,0,TAU);x.fill();x.fillStyle='#8d9297';x.beginPath();x.arc(1380,0,80,0,TAU);x.fill()}},
 angkor:{w:1180,h:1180,clear:1.0,''')

# ------------------------------------------------------------------ 3D: Amazon temple (outside landmark)
rep("case'terracotta':{const W2=430,H2=190;", r'''case'jtemple':{const r=mulberry(44),C=['#66705a','#5d684e','#6f7860','#646d55','#77806a'];
   for(let k=0;k<5;k++){const w=900-k*150,d=760-k*130;B.box(w,110,d,X(0),k*110,Z(0),{col:C[k]});
    B.box(w-14,7,d-14,X(0),k*110+110,Z(0),{col:'#4d6638'});for(let i=0;i<12;i++){const sd=r()*4|0,t=r()-.5;const px=sd<2?t*w*.9:(sd===2?-1:1)*(w/2-30),pz=sd<2?(sd?1:-1)*(d/2-30):t*d*.9;if(Math.abs(px)<130&&pz>0)continue;B.sph(22+r()*20,20+r()*16,22+r()*20,X(px),k*110+120,Z(pz),{col:r()<.5?'#2f5a26':'#3e6a2e'})}
    for(let i=0;i<10;i++){const px=(r()-.5)*w*.92,hh=40+r()*70;if(Math.abs(px)<130)continue;B.cyl(2.2,hh,X(px),k*110+110-hh,Z(d/2+3),{col:'#3d5a26'})}}
   const top=550,zF=470,zB=110,N=22;for(let i=0;i<N;i++){const zi=zF-i*(zF-zB)/N,yb=i*top/N,dd=zi-zB+30;B.box(200,top/N,dd,X(0),yb,Z((zi+zB-30)/2),{col:'#8b8a72'});for(const sd of[-1,1])B.box(28,top/N+26,dd,X(sd*114),yb,Z((zi+zB-30)/2),{col:'#707058'})}
   // shrine on the top platform; the treasure glows inside
   B.box(260,150,24,X(0),top,Z(-100),{col:'#7a7a62'});for(const sd of[-1,1]){B.box(24,150,200,X(sd*118),top,Z(0),{col:'#7a7a62'});B.box(80,150,24,X(sd*90),top,Z(100),{col:'#7a7a62'})}B.box(260,40,30,X(0),top+110,Z(100),{col:'#6e6e56'});
   B.box(290,30,240,X(0),top+150,Z(0),{col:'#727258'});B.box(220,30,180,X(0),top+180,Z(0),{col:'#7a7a60'});B.box(150,40,120,X(0),top+210,Z(0),{col:'#828268'});B.box(40,80,140,X(0),top+250,Z(0),{col:'#6a6a52'});
   for(const sd of[-1,1]){B.box(70,64,72,X(sd*170),0,Z(440),{col:'#7c7a62'});B.box(56,36,40,X(sd*170),64,Z(474),{col:'#86846a'});B.box(76,18,80,X(sd*170),100,Z(445),{col:'#6c6a52'})}
   const jade=v3Mat('#4fe0b0',{basic:true});for(const sd of[-1,1])for(const ex of[-14,14]){const m=new T.Mesh(v3Geo('sph'),jade);m.scale.set(6,5,3);m.position.set(X(sd*170+ex),88,Z(477));sc.add(m)}
   const gem=new T.Mesh(new T.IcosahedronGeometry(24,1),new T.MeshStandardMaterial({color:v3c('#3fd8a0'),emissive:v3c('#1fa878'),roughness:.15,metalness:.2,envMapIntensity:1.4}));gem.position.set(X(0),top+46,Z(20));sc.add(gem);
   const gm=new T.SpriteMaterial({map:V3.glowTex,color:0x60ffc0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});const gs=new T.Sprite(gm);gs.scale.set(170,170,1);gs.position.copy(gem.position);sc.add(gs);
   const fm=new T.SpriteMaterial({map:V3.glowTex,color:0xffa040,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false});
   const fire=(x,y,z)=>{B.cyl(13,30,x,y,z,{col:'#4a3a2a'});const fl=new T.Mesh(v3Geo('cone'),v3Mat('#ffb040',{basic:true}));fl.scale.set(9,22,9);fl.position.set(x,y+42,z);sc.add(fl);const sp=new T.Sprite(fm);sp.scale.set(160,160,1);sp.position.set(x,y+44,z);sc.add(sp)};
   fire(X(-150),0,Z(505));fire(X(150),0,Z(505));fire(X(-110),top,Z(150));fire(X(110),top,Z(150));
   // the Sun Gate in front of the stairs
   for(const sd of[-1,1])B.box(50,240,50,X(sd*150),0,Z(560),{col:'#7a7660'});B.box(380,50,70,X(0),240,Z(560),{col:'#6e6a54'});
   const sun=new T.Mesh(new T.CylinderGeometry(42,42,8,40),new T.MeshStandardMaterial({color:v3c('#e8b44a'),metalness:1,roughness:.25,envMapIntensity:1.5}));sun.rotation.x=Math.PI/2;sun.position.set(X(0),336,Z(560));sc.add(sun);
   // strangler figs growing out of the ruin
   for(const[px,pz]of[[-330,-250],[320,-230],[-280,250]]){B.cyl(15,300,X(px),110,Z(pz),{col:'#5a4a36'});for(let k=0;k<4;k++)B.cyl(5,180,X(px+Math.cos(k*1.6)*20),0,Z(pz+Math.sin(k*1.6)*20),{col:'#5a4a36',rz:Math.cos(k*1.6)*.25,rx:Math.sin(k*1.6)*.25});B.sph(170,80,150,X(px),430,Z(pz),{col:'#2f5e26'});B.sph(110,60,110,X(px+60),480,Z(pz-40),{col:'#3a6a2c'})}
   break}
  case'terracotta':{const W2=430,H2=190;''')

# ------------------------------------------------------------------ 3D: carved interiors (lime tunnels, decorated Dome rooms)
rep("for(const q of C.rooms){const w=q.x1-q.x0,h=q.y1-q.y0,cxr=", "for(const q of C.rooms){let w=q.x1-q.x0,h=q.y1-q.y0,cxr=")
rep("B.box(w,3,h,cxr,0,czr,{col:flo});B.box(w+2*T,T,h+2*T,cxr,q.c,czr,{col:wall});",
    "if(q.lime){wall='#cdbd98';flo='#9e8d6c'}if(q.deco){wall='#ddd5c4';flo='#8a3426'}B.box(w,3,h,cxr,0,czr,{col:flo});if(!q.noceil)B.box(w+2*T,T,h+2*T,cxr,q.c,czr,{col:wall});")
rep("const seg=(a,b,y0,hh)=>{if(b-a<2||hh<2)return;if(hz)B.box",
    "const seg=(a,b,y0,hh)=>{if(b-a<2||hh<2)return;if(q.deco){domeSeg(sc,hz,a,b,y0,hh,hz?ay+(ay===q.y0?-T/2:T/2):ax+(ax===q.x0?-T/2:T/2),q.c);return}if(hz)B.box")
rep(" if(d.sarco){B.box(103,47,47", r''' for(const q of C.rooms)if(q.water){const wm=v3Water(sc,q.x0,q.y0,q.x1-q.x0,q.y1-q.y0,'#3c5a4c');wm.position.y=6;wm.material.opacity=.78}
 if(g.m.interior==='hezekiah')guard('hill',()=>v3HillShell(g,sc,B));if(g.m.interior==='dome')guard('dome',()=>v3DomeShell(g,sc,B));
 if(d.sarco){B.box(103,47,47''')
rep("V3.grass=(V3_GRASS[g.m.act]&&!L.river&&", "V3.grass=(V3_GRASS[g.m.act]&&!L.river&&!g.m.paved&&")

V3NEW = open(__file__.replace('v53b_missions.py', 'v53b_three.js'), encoding='utf-8').read()
rep("/* darker inside: hemisphere + sun fade", V3NEW + "\n/* darker inside: hemisphere + sun fade")
open(p, 'w', encoding='utf-8').write(s); print('v53b ok')
