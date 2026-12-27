/* ================= v74 Operation Midnight Rescue: a five-mission campaign in present-day Washington, D.C. =================
   ERABORN's fictional alternate universe. Koko slips out of his cage, his crew raids a science exhibition near the White
   House and kidnaps two fictional civilian specialists, Everett Sterling (technology entrepreneur) and Eitan Barak
   (archaeological researcher), whose scanner finds unstable time portals. Built on existing systems: the v73 city grid
   (streets), carved interiors (exhibition hall, tunnels, arena), the v54 chronology plates (the clock puzzle), the v62
   villain look (the Obsidian Regent on the 'crab' volley + mortar pattern) and the cutscene engine. New, contained
   systems (v74 runtime below): escort companions, scanner interactions, checkpoints (revive instead of failing), a
   time-shift passage (a sealed room that only exists in the other era) and the Regent's time rifts.
   Only the White House's public-facing exterior style inspires the exhibition hall; every interior, tunnel, entrance
   and security arrangement is invented. The two specialists are original characters with original faces. */
const ACT_OMR=ACTS.length;
ACTS.push(Object.assign({},ACTS[ACT_URB],{name:'Washington, D.C.',tree:'none',treeP:0}),Object.assign({},ACTS[ACT_URB],{name:'Midnight Complex',tree:'none',treeP:0}));
ACT_SKY[ACT_OMR]='med';ACT_SKY[ACT_OMR+1]='storm';ACT_GTX[ACT_OMR]='sand';ACT_GTX[ACT_OMR+1]='sand';ACT_KIT[ACT_OMR]='woodland';ACT_KIT[ACT_OMR+1]='woodland';
/* 6.8 Washington: clean limestone/marble blocks (no boarded or broken windows), street trees and the skyline landmark set (cityLandmark 'washington') */
URB_ST.capital={fac:['marble','marble','marble'],fl:[2,3],paved:1,shop:.22,skyline:1,cars:1,clean:1,roof:.4,trees:'plane',lm:'washington',win:[0,3,3],pal:['#f1ede4','#e8e1d2','#ddd5c4','#f6f3ec','#d2c9b7','#ebe4d6']};
/* exhibition hall, galleries, ceremonial room and the private library (om2) */
INTERIORS.omgal={zone:[900,600,2700,2300],start:[1800,2700],
 rooms:[
  {id:'foyer',n:'Exhibition Foyer',x0:1650,y0:2030,x1:1950,y1:2380,c:300,gal:1},
  {id:'hallS',n:'Hall of Inventions',x0:1100,y0:1840,x1:2500,y1:2050,c:280,gal:1},
  {id:'galW',n:'West Research Gallery',x0:1100,y0:1130,x1:1450,y1:1860,c:300,gal:1},
  {id:'galE',n:'East Research Gallery',x0:2150,y0:1130,x1:2500,y1:1860,c:300,gal:1},
  {id:'link1',n:'Gallery Passage',x0:1750,y0:1730,x1:1850,y1:1860,c:240,gal:1},
  {id:'cer',n:'Blue Ceremonial Room',x0:1550,y0:1250,x1:2050,y1:1750,c:360,gal:1,blue:1},
  {id:'link2',n:'Gallery Passage',x0:1750,y0:1130,x1:1850,y1:1270,c:240,gal:1},
  {id:'north',n:'North Colonnade',x0:1100,y0:940,x1:2500,y1:1150,c:280,gal:1},
  {id:'lib',n:'Private Library',x0:1450,y0:640,x1:2150,y1:960,c:360,lib:1}],
 torches:[[1700,2080],[1900,2080],[1150,1945],[2450,1945],[1600,1300],[2000,1300],[1600,1700],[2000,1700],[1150,1045],[2450,1045],[1500,690],[2100,690]]};
/* the invented underground complex below the exhibition grounds (om3): tunnels, a lab, the clockwork junction with its
   puzzle, the scanner vault, a passage that collapsed in the present (open in the other era), holding cells, the gate */
INTERIORS.omlab={zone:[0,0,3000,3000],start:[2550,2650],
 rooms:[
  {id:'ent',n:'Maintenance Shaft',x0:2350,y0:2450,x1:2750,y1:2800,c:220,metal:1},
  {id:'t1',n:'Service Tunnel',x0:1850,y0:2580,x1:2370,y1:2680,c:170,metal:1},
  {id:'lab',n:'Coil Laboratory',x0:1450,y0:2350,x1:1870,y1:2800,c:260,metal:1},
  {id:'t2',n:'North Tunnel',x0:1600,y0:1500,x1:1700,y1:2370,c:170,metal:1},
  {id:'junc',n:'Clockwork Junction',x0:1300,y0:1100,x1:2000,y1:1520,c:300,metal:1},
  {id:'ompass',n:'Scanner Vault',x0:1620,y0:1040,x1:1680,y1:1110,c:160,metal:1,sealed:'omvault'},
  {id:'omarm',n:'Scanner Vault',x0:1450,y0:760,x1:1850,y1:1050,c:240,metal:1},
  {id:'collapse',n:'Collapsed Passage',x0:800,y0:1260,x1:1320,y1:1360,c:170,metal:1,sealed:'omera'},
  {id:'cells',n:'Holding Cells',x0:380,y0:1000,x1:820,y1:1650,c:230,metal:1},
  {id:'t3',n:'Escort Tunnel',x0:540,y0:520,x1:640,y1:1020,c:170,metal:1},
  {id:'gate',n:'Regent Gate',x0:350,y0:260,x1:1050,y1:540,c:260,metal:1}],
 torches:[[2400,2500],[2700,2750],[2100,2630],[1500,2400],[1820,2750],[1650,2000],[1350,1150],[1950,1150],[1350,1470],[1950,1470],[1500,800],[1800,800],[1060,1310],[430,1050],[770,1600],[590,780],[400,300],[1000,300]],
 puzzle:{room:'junc',vault:'omvault',door:[1650,1105,64,150,0],plates:[[1480,1210],[1820,1210],[1480,1420],[1820,1420]],
  labels:['Six o\'clock · VI','Midnight · XII','Nine o\'clock · IX','Three o\'clock · III'],order:[2,0,3,1],
  hint:"The vault lock is a clock face. Step on the plates in the order a clock hand passes them, starting at midnight: XII, III, VI, IX."}};
/* the escape (om5): collapsing tunnels, two regroup bays, three portal fractures, the ramp up to the evacuation point */
INTERIORS.omesc={zone:[0,700,3600,2600],start:[3200,2100],
 rooms:[
  {id:'gate',n:'Regent Gate',x0:3000,y0:1900,x1:3400,y1:2300,c:260,metal:1},
  {id:'c1',n:'Fracture Gallery',x0:2330,y0:2000,x1:3020,y1:2140,c:180,metal:1},
  {id:'r1',n:'Regroup Bay',x0:2000,y0:1850,x1:2350,y1:2300,c:240,metal:1},
  {id:'c2',n:'Collapsing Tunnel',x0:1330,y0:2000,x1:2020,y1:2140,c:180,metal:1},
  {id:'r2',n:'Pump Room',x0:900,y0:1700,x1:1350,y1:2250,c:240,metal:1},
  {id:'c3',n:'Old Rail Spur',x0:1000,y0:1130,x1:1100,y1:1720,c:180,metal:1},
  {id:'r3',n:'Signal Hall',x0:700,y0:900,x1:1500,y1:1150,c:240,metal:1},
  {id:'ramp',n:'Evacuation Ramp',x0:1400,y0:600,x1:1560,y1:920,c:220,metal:1}],
 torches:[[3050,1950],[3350,2250],[2700,2020],[2050,1900],[2300,2250],[1700,2020],[950,1750],[1300,2200],[1050,1400],[750,950],[1450,950],[1480,800]]};
const OMR_VIP={everett:{n:'Everett',full:'Everett Sterling',jacket:'#3b3c42',shirt:'#7a1e2c',hair:'#6b3d1f',skin:'#e0b08e',beard:null},
 eitan:{n:'Eitan',full:'Eitan Barak',jacket:'#5f5c35',shirt:'#1f6f6a',hair:'#5d5d5f',hair2:'#cfcfcf',skin:'#d9a682',beard:'#6a6a6a'}};
VIL_LOOK.obsidian={body:'#1c1a20',suit:'#121116',armor:'#d9a640',helmet:'#16141a',eye:'#ff3a20',c2:'#d9a640',cape:'#6e1414'};
Object.assign(SPK,{EVERETT:{n:'Everett Sterling',col:'#e8a07a',p:'everett',pitch:300},EITAN:{n:'Eitan Barak',col:'#8fd6b0',p:'eitan',pitch:250},REGENT:{n:'The Obsidian Regent',col:'#e0b040',p:'regent',pitch:120}});
Object.assign(CUTS,{
 omr_pre1:{chap:'Operation Midnight Rescue',title:'Midnight Signal',shots:[
  {bg:'omDusk',lines:[['NARRATOR','Washington, D.C. A science exhibition near the White House opens its doors after dark.'],['EVERETT','This scanner finds places where time has worn thin. Eitan and I call them portals.'],['EITAN','Old cities are full of them. We only had to learn how to listen.']]},
  {bg:'omDusk',alarm:true,lines:[['NARRATOR','Then every light on the grounds went out.'],['KOKO','Thank you for the demonstration, gentlemen. I will take it from here.']]},
  {bg:'omHolo',lines:[['MIRA','Fang, Koko slipped out of his cage in the ice. His crew just took both scientists and their scanner.'],['LENA','A scanner that finds time portals, in Koko\'s hands. We cannot let him keep it.'],['ARI','Then I\'m going to Washington.']]}]},
 omr_pre2:{chap:'Operation Midnight Rescue',title:'The Silent Exhibition',shots:[{bg:'omLib',lines:[['MIRA','The distress signal came from inside the exhibition hall. Galleries, a ceremonial room, a private library.'],['LENA','Their notebook explains how the portals work. Find it before Koko does.'],['ARI','Quiet museum. Loud shark. Let\'s go.']]}]},
 omr_post2:{shots:[{bg:'omLib',alarm:true,lines:[['REGENT','You are late, shark. These two belong to Koko now.'],['EVERETT','Don\'t let him take the scanner below!'],['EITAN','There is a lift behind the shelves. The tunnels go under the whole...'],['NARRATOR','A hidden lift dropped into the dark. The Obsidian Regent went down with it.'],['MIRA','Fang, they\'re being moved underground. Follow them.']]}]},
 omr_pre3:{chap:'Operation Midnight Rescue',title:'Below the Clock',shots:[{bg:'omLab',lines:[['NARRATOR','Under the exhibition grounds, Koko\'s crew has dug a complex nobody knew about.'],['LENA','His vault opens like a clock. And one passage has collapsed, but only in this century.'],['ARI','So I visit another century. Easy.'],['MIRA','Find the scanner, free them, and get them to the Regent\'s gate. Gently.']]}]},
 omr_pre5:{chap:'Operation Midnight Rescue',title:'Escape the Fracture',shots:[{bg:'omLab',alarm:true,lines:[['EITAN','The portals are tearing these tunnels apart.'],['EVERETT','The scanner can stabilize them one at a time. Stand in the fracture and hold it steady.'],['MIRA','Evacuation vans are waiting at the top of the old rail ramp. Bring them home, Fang.'],['ARI','The Regent ran. Fine. We leave too.']]}]},
 omr_post5:{shots:[
  {bg:'omEvac',lines:[['NARRATOR','Dawn over Washington. The tunnels fell silent behind them.'],['EVERETT','We are alive. And the scanner is safe.'],['EITAN','Not all of it. Our backup drive is gone.']]},
  {bg:'omHolo',lines:[['KOKO','Half a map is still a map, little fish. I will see you in another century.'],['LENA','He escaped with part of their research. This is not over.'],['ARI','It never is. But tonight, everyone goes home.']]}]}});
/* campaign registration: a campaign chip on the world screen (after Antarctica, like every continent), map pins near D.C. */
CONT.om={name:'Operation Midnight Rescue',sub:'Present-day Washington, D.C. · a rescue against the clock',col:'#d9a640',lbl:[396,106]};
CORD.push('om');WMAP.c.om='M0 0Z';
Object.assign(WMAP.pins,{dc1:[300,131],dc2:[312,129],dc3:[305,141],dc5:[297,145]});
const OMR_OPFILE='Fictional story. The exhibition hall only borrows a famous public exterior style; every interior, tunnel, entrance and security detail is invented.';
const OMR_M=[
 {id:'om1',cont:'om',omr:1,act:ACT_OMR,pin:'dc1',urban:{style:'capital',cols:3,rows:3},paved:true,site:'Washington, D.C.',era:'Today',name:'Midnight Signal',kind:'Mission',w:3200,h:2900,seed:9101,reward:380,
  brief:"Koko's mercenaries stormed a science exhibition near the White House and took two specialists, Everett Sterling and Eitan Barak, along with their portal scanner. Fight through the patrols on the exhibition grounds, recover the scanner part they dropped, and trace the specialists' distress signal back to the Exhibition Hall.",
  hist:["Everett Sterling builds sensors for a living. Eitan Barak digs up ancient cities. Together they built a scanner that finds unstable time portals.","Koko wants the scanner to travel between historical eras and loot them at will.",OMR_OPFILE],
  stages:[[{t:'kill',n:6,label:"Stun 6 of Koko's mercenaries"},{t:'intel',n:1,ids:['omr1a'],at:[[2105,1905]],label:"Recover the damaged scanner component"}],[{t:'scan',n:2,at:[[2105,995],[1095,1905]],label:"Trace the distress signal with the scanner"}],[{t:'extract',at:[1600,1690],label:"Open the route into the Exhibition Hall"}]],
  spawn:{trooper:10,drone:2},
  radio:{start:[["MIRA","Fang, the exhibition grounds are crawling with Koko's mercenaries. Our two scientists are gone."],["LENA","They dropped part of the scanner in the scramble. Find it and it will hear their distress beacon."],["ARI","Stun first, questions later."]],s1:[["LENA","Got the component. Stand still at the relay masts and the scanner will triangulate the signal."]],s2:[["MIRA","Signal locked: it's coming from inside the Exhibition Hall. The doors are on the south steps."]],win:[["ARI","Hall doors open. Hold on, you two."]]}},
 {id:'om2',cont:'om',omr:2,act:ACT_OMR,pin:'dc2',interior:'omgal',paved:true,site:'Exhibition Hall, Washington, D.C.',era:'Today',name:'The Silent Exhibition',kind:'Mission',w:3600,h:3000,seed:9202,reward:400,
  brief:"Inside the Exhibition Hall the demonstrations stand abandoned and the lights flicker. Search the research galleries for what Koko's crew left behind, recover the specialists' portal research notebook in the private library, and follow their voices. Koko's crew sends in heavier units as you go deeper.",
  hist:["The galleries held a travelling exhibition of new inventions. Koko's crew smashed every case looking for the scanner's parts.","The notebook explains how the scanner reads a portal: Eitan maps the old cities, Everett builds the hardware.",OMR_OPFILE],
  stages:[[{t:'intel',n:2,ids:['omr2a','omr2b'],at:[[1275,1500],[2325,1500]],label:"Investigate the abandoned demonstrations"},{t:'kill',n:6,label:"Stun 6 of Koko's guards"}],[{t:'intel',n:1,ids:['omr2c'],at:[[1640,760]],label:"Recover the portal research notebook"}],[{t:'extract',at:[2040,760],label:"Find Everett and Eitan in the library"}]],
  spawn:{trooper:9},
  radio:{start:[["LENA","Their demonstration tables are in the two research galleries. Look at what Koko's crew broke. It tells us what they wanted."],["MIRA","Only foot soldiers so far. Expect worse deeper in."]],s1:[["MIRA","Drones and a sentry gun just came online near the library. Here comes the heavier stuff."],["LENA","The notebook should be on the library desk."]],s2:[["EVERETT","Hello? Is someone out there? We're in the reading alcove!"],["ARI","Coming!"]],win:[["MIRA","Fang, wait... someone else is in there with them."]]}},
 {id:'om3',cont:'om',omr:3,act:ACT_OMR+1,pin:'dc3',interior:'omlab',paved:true,site:'Below the exhibition grounds',era:'Today',name:'Below the Clock',kind:'Mission',w:3000,h:3000,seed:9303,reward:420,
  brief:"Koko's crew dug an invented complex of tunnels and laboratories under the exhibition grounds. Solve the clockwork vault to recover the scanner, use it to open the passage that only exists in another era, free Everett and Eitan from the holding cells, and escort them to the gate of the Regent's chamber.",
  hist:["The vault lock is a clock face: its plates must be pressed in the order a clock hand passes them.","Near a time portal, the scanner can shift the room around you into another era for a while. Rubble that blocks a passage today may not exist yet.",OMR_OPFILE],
  stages:[[{t:'intel',n:1,ids:['omr3a'],at:[[1650,880]],label:"Open the clockwork vault and recover the scanner"},{t:'kill',n:5,label:"Stun 5 tunnel guards"}],[{t:'vip',n:2,at:[[520,1450],[690,1450]],label:"Free Everett and Eitan from the holding cells"}],[{t:'extract',at:[700,360],escort:true,label:"Escort them to the Regent's gate"}]],
  spawn:{trooper:8,drone:2,turret:1},shift:{pad:[1365,1310],room:'collapse',key:'omera'},
  radio:{start:[["LENA","Fang, the scanner is locked in the vault off the clockwork junction. The plates on the floor work the lock."],["MIRA","Tunnel guards ahead. Keep it quiet if you can."]],s1:[["LENA","The scanner reads a portal at the west end of the junction. Stand on the glowing pad and it will shift the room into another era, before that passage collapsed."],["MIRA","The cells are on the far side of the collapse."]],s2:[["EVERETT","You came! Eitan, up, up, we're leaving."],["EITAN","Stay close to the shark. He knows the way out."]],win:[["MIRA","That's the Regent's gate. Get them behind you, Fang."]]}},
 {id:'om5',cont:'om',omr:5,act:ACT_OMR+1,pin:'dc5',interior:'omesc',paved:true,site:'Below Washington, D.C.',era:'Today',name:'Escape the Fracture',kind:'Mission',w:3600,h:2600,seed:9505,reward:460,
  brief:"At his gate the Obsidian Regent tears open the portals and escapes through one of them, and the fractures he left behind are tearing the tunnels apart. Escort Everett and Eitan through the collapsing tunnels, stabilize the three portal fractures with the scanner, and reach the evacuation vans at the top of the old rail ramp. Regroup bays along the way are safe: your companions catch up there and you restart there if you go down.",
  hist:["A portal fracture pulses before it bursts. Stand in it and hold the scanner steady to close it.","Falling debris is marked on the floor a moment before it lands.",OMR_OPFILE],
  stages:[[{t:'scan',n:3,at:[[2700,2070],[1680,2070],[900,1020]],label:"Stabilize the portal fractures"}],[{t:'extract',at:[1480,380],escort:true,label:"Reach the evacuation point"}]],
  spawn:{trooper:7,drone:3},regroup:[[2175,2075],[1125,1975]],
  radio:{start:[["MIRA","The Regent fled through a portal and the tunnels are coming down, Fang. Three fractures between you and the ramp."],["EVERETT","We're right behind you."],["EITAN","Right behind. Please don't run too fast."]],s1:[["LENA","All three fractures are stable. The ramp is clear. Go!"]],win:[["MIRA","I see you! Everyone into the vans!"]]}}];
WM.push(...OMR_M);M.push(...OMR_M);
for(const[k,t,b]of[['omr1a','Recovered · Scanner Component','A cracked antenna module from the portal scanner. It still hums when you point it at the hall.'],
 ['omr2a','Recovered · Demonstration Log','Everett\'s demonstration log: the scanner found a weak spot in time right under the exhibition grounds.'],
 ['omr2b','Recovered · Broken Prototype','An early prototype of the scanner, smashed open. Koko\'s crew was looking for the core.'],
 ['omr2c','Recovered · Portal Research Notebook','Eitan\'s notebook: hand-drawn maps of old cities and every portal they have found so far.'],
 ['omr3a','Recovered · The Portal Scanner','The scanner itself. Near a portal it can shift the room around you into another era for a while.']])INTEL[k]={t,b,m:'om'+k[3],secret:false,hist:false};

/* ---------- v74 runtime: escort, scanner, checkpoints, time shift, hazards, boss phases, HUD ---------- */
const OMR={f:0};
function omrIs(g){return !!(g&&g.m&&g.m.omr&&g.omr)}
function omrVip(k,x,y,o){return Object.assign({k,x,y,vx:0,vy:0,free:false,held:false,ang:Math.PI,spd:0,stuck:0,fr:0,cover:false,ph:Math.random()*TAU},o||{})}
function omrInit(g){const m=g.m,L=g.L;
 const O=g.omr={vips:[],scans:[],hz:[],trail:[],ck:{x:L.start.x,y:L.start.y},era:0,pad:null,regroup:[],said:{},sayT:0,hzT:2,debT:5,p2:false,p3:false,revives:0,waitT:0,scanNear:null};
 if(m.shift)O.pad={x:m.shift.pad[0],y:m.shift.pad[1],r:56,t:0,lock:false};
 for(const[x,y]of m.regroup||[])O.regroup.push({x,y,r:90,used:false});
 if(m.omr===4)O.vips.push(omrVip('everett',2400,950,{free:true,held:true}),omrVip('eitan',2400,1060,{free:true,held:true}));
 if(m.omr===3)O.vips.push(omrVip('everett',520,1450,{ang:-Math.PI/2}),omrVip('eitan',690,1450,{ang:-Math.PI/2}));
 if(m.omr===5)O.vips.push(omrVip('everett',L.start.x+50,L.start.y-60,{free:true}),omrVip('eitan',L.start.x+50,L.start.y+60,{free:true}));
 O.bot=()=>omrBot(g);omrEraSet(g,0)}
function omrStage(g,i){const O=g.omr,m=g.m;
 for(const o of g.objs){
  if(o.t==='scan')for(const[x,y]of o.at)O.scans.push({x,y,r:64,t:0,need:m.omr===5?1.8:1.4,done:false,frac:m.omr===5,pulse:1.2});
  if(o.t==='vip'){const ks=['everett','eitan'];o.at.forEach(([x,y],j)=>{if(!O.vips.some(v=>v.k===ks[j]))O.vips.push(omrVip(ks[j],x,y,{ang:-Math.PI/2}))})}}
 if(i>0){O.ck={x:g.P.x,y:g.P.y};omrCk(g)}
 /* the exhibition hall brings its enemy classes in one at a time: foot soldiers, then drones and a sentry gun, then a last squad */
 if(m.omr===2&&i===1)for(const[k,x,y]of[['drone',1600,1040],['drone',2000,1040],['drone',1800,760],['turret',1800,1060]])g.en.push(mkEnemy(k,x,y));
 if(m.omr===2&&i===2)for(const[k,x,y]of[['trooper',1550,720],['trooper',2050,880]])g.en.push(mkEnemy(k,x,y,{aggro:true}))}
function omrCk(g){txt(g,g.P.x,g.P.y-60,'CHECKPOINT','#5cf2a0');if(!S.seen.omrCk){S.seen.omrCk=1;persist();toast('Checkpoint saved','In this operation, if you are taken down you restart here and keep everything you have done.')}}
/* taken down: restart at the last checkpoint with objectives, rescues and the boss's damage all kept */
function omrRevive(g){if(!omrIs(g)||g.winT>0)return false;const O=g.omr,P=g.P;O.revives++;
 P.hp=P.max;P.inv=2.6;P.vx=0;P.vy=0;P.x=O.ck.x;P.y=O.ck.y;if(g.L.carve)carveFix(g.L,P,P.r);g.failT=0;g.bl=g.bl.filter(b=>b.f);O.hz.length=0;
 for(const e of g.en){if(e.dead||e.boss)continue;if(hyp(e.x-P.x,e.y-P.y)<520)e.stun=Math.max(e.stun||0,2.2)}
 for(const v of O.vips)if(v.free&&!v.held)omrVipTo(g,v,P.x-40,P.y+34);
 g.banner='CHECKPOINT · BACK IN THE FIGHT';g.bannerT=2.2;A.sfx('shield');ring(g,P.x,P.y,70,'#5cf2a0',.6);return true}
function omrFreeAt(L,x,y,r){if(x<r||y<r||x>L.w-r||y>L.h-r)return false;if(L.carve&&!carveOK(L,x,y,r))return false;if(rockHit(L,x,y,r))return false;if(L.decks&&deckHitZ(L,x,y,r,0))return false;return true}
function omrVipTo(g,v,x,y){for(let k=0;k<30;k++){const a=k*2.4,d=k*9,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(omrFreeAt(g.L,px,py,16)){v.x=px;v.y=py;v.stuck=0;return true}}return false}
/* companions walk the player's own trail (a path that is known to be walkable), hold still in cover while enemies are
   close, and jump to a trail point behind the player if they fall far behind or get stuck. They are never in g.en, so
   no shot (theirs or the player's) can touch them. */
function omrVips(g,dt){const O=g.omr,P=g.P,L=g.L,t=O.trail;const last=t[t.length-1];if(!last||hyp(P.x-last[0],P.y-last[1])>36){t.push([P.x,P.y]);if(t.length>240)t.shift()}
 const foes=g.en.some(e=>!e.dead&&!e.friend&&!e.ally&&e.type!=='mine'&&!e.stat&&e.aggro&&hyp(e.x-P.x,e.y-P.y)<440);let j=0,anyCover=false;
 for(const v of O.vips){v.ph+=dt;
  if(!v.free){const d=hyp(v.x-P.x,v.y-P.y);if(d<80&&P.hp>0){v.fr+=dt;if(v.fr>=1){v.free=true;v.fr=0;objEvent('vip');A.sfx('rescue');ring(g,v.x,v.y,60,'#5cf2a0',.5);txt(g,v.x,v.y-50,'FREED','#5cf2a0');omrSay(g,'free_'+v.k)}}else v.fr=Math.max(0,v.fr-dt*2);continue}
  if(v.held){v.spd=0;v.ang=Math.atan2(P.y-v.y,P.x-v.x);continue}
  const k=Math.max(0,t.length-1-(3+j*2));j++;const tp=t[k]||[P.x,P.y],dP=hyp(v.x-P.x,v.y-P.y);
  v.cover=foes&&dP<560&&dP>90;if(v.cover)anyCover=true;
  if(dP>680||v.stuck>2.6){let bk=null;for(let q=t.length-1;q>=0;q--){const dd=hyp(t[q][0]-P.x,t[q][1]-P.y);if(dd>120+j*40&&dd<340){bk=t[q];break}}const ok=bk?omrVipTo(g,v,bk[0],bk[1]):omrVipTo(g,v,P.x-50-j*30,P.y+20);if(ok&&dP>680)omrSay(g,'catch');v.stuck=0;continue}
  const tx=tp[0],ty=tp[1],dT=hyp(tx-v.x,ty-v.y);
  if(v.cover||dT<26||dP<70){v.spd=0;v.stuck=0;continue}
  const sp=Math.min(dP>300?230:175,dT*3),ox=v.x,oy=v.y;v.ang=Math.atan2(ty-v.y,tx-v.x);v.x+=Math.cos(v.ang)*sp*dt;v.y+=Math.sin(v.ang)*sp*dt;
  if(L.carve)carveFix(L,v,15);pushOut(L,v,15);v.vx=0;v.vy=0;
  const mv=hyp(v.x-ox,v.y-oy);v.spd=mv/Math.max(dt,1e-3);if(mv<sp*dt*.25)v.stuck+=dt;else v.stuck=Math.max(0,v.stuck-dt)}
 if(anyCover)omrSay(g,'cover')}
function omrEscortOK(g){const O=g.omr;if(!O)return true;const P=g.P,fr=O.vips.filter(v=>v.free&&!v.held),ok=fr.length>=2&&fr.every(v=>hyp(v.x-P.x,v.y-P.y)<300);
 if(!ok&&O.waitT<g.t){O.waitT=g.t+3;g.banner='WAIT FOR EVERETT AND EITAN';g.bannerT=1.6;for(const v of fr)if(hyp(v.x-P.x,v.y-P.y)>380)v.stuck=9}return ok}
function omrScans(g,dt){const O=g.omr,P=g.P;O.scanNear=null;
 for(const s of O.scans){if(s.done)continue;const d=hyp(s.x-P.x,s.y-P.y);if(d<260&&(!O.scanNear||d<O.scanNear.d))O.scanNear={s,d};
  if(s.frac){s.pulse+=dt;if(s.pulse>3.2){s.pulse=0;O.hz.push({x:s.x,y:s.y,r:150,t:0,warn:1.1,dmg:6,col:'#c77dff',k:'frac'})}}
  if(d<s.r&&P.hp>0){s.t+=dt;if(s.t>=s.need){s.done=true;objEvent('scan');A.sfx('intel');ring(g,s.x,s.y,90,'#3ff0ff',.6);burst(g,s.x,s.y,24,'#3ff0ff',260,.6,4);txt(g,s.x,s.y-60,s.frac?'FRACTURE STABILIZED':'SIGNAL LOCKED','#3ff0ff');omrSay(g,s.frac?'stab':'scan');if(s.frac)O.hz=O.hz.filter(h=>h.k!=='frac'||hyp(h.x-s.x,h.y-s.y)>40)}}
  else s.t=Math.max(0,s.t-dt*.6)}}
/* telegraphed hazards: a ring glows for `warn` seconds, then snaps shut once; standing outside it is always safe */
function omrHz(g,dt){const O=g.omr,P=g.P;for(const h of O.hz){h.t+=dt;if(!h.snap&&h.t>=h.warn){h.snap=true;ring(g,h.x,h.y,h.r,h.col,.35);burst(g,h.x,h.y,14,h.col,200,.45,3);A.sfx(h.k==='deb'?'boom':'eshoot');shake(3);if(P.hp>0&&hyp(P.x-h.x,P.y-h.y)<h.r)hurtPlayer(h.dmg*DIFF[S.set.diff].dmg)}}O.hz=O.hz.filter(h=>h.t<h.warn+.45)}
function omrEraSet(g,e){if(g&&g.omr)g.omr.era=e;const f=e?'sepia(.5) saturate(1.35) hue-rotate(-12deg) brightness(1.04)':'';OMR.f=e?1:0;try{for(const id of['cv']){const el=document.getElementById(id);if(el&&el.style.filter!==f)el.style.filter=f}}catch(_){}}
/* the time-shift pad: stand on it to swap eras. The collapsed passage is a sealed carve room, so the existing collision
   treats it as rock in the present and open floor in the other era. Shifting back is refused while anyone stands in it. */
function omrShift(g,dt){const O=g.omr,pd=O.pad;if(!pd)return;const P=g.P,C=g.L.carve,sh=g.m.shift;if(!C)return;const d=hyp(pd.x-P.x,pd.y-P.y);
 if(d<pd.r&&P.hp>0){if(pd.lock)return;pd.t+=dt;if(pd.t<1.2)return;pd.t=0;pd.lock=true;const want=O.era?0:1;
  if(!want){const q=C.rooms.find(r=>r.id===sh.room),inside=o=>o.x>q.x0-24&&o.x<q.x1+24&&o.y>q.y0-24&&o.y<q.y1+24;
   if(inside(P)||O.vips.some(v=>inside(v))||g.en.some(e=>!e.dead&&inside(e))){g.banner='PASSAGE OCCUPIED · CANNOT SHIFT BACK YET';g.bannerT=1.8;A.sfx('ric');return}}
  omrEraSet(g,want);C.open[sh.key]=!!want;g.banner=want?'TIME SHIFT · THIS PASSAGE HAS NOT COLLAPSED YET':'TIME SHIFT · BACK TO THE PRESENT';g.bannerT=2.4;A.sfx('medal');ring(g,pd.x,pd.y,120,'#ffcf40',.7);omrSay(g,want?'shift':'shiftback')}
 else{pd.t=Math.max(0,pd.t-dt*2);pd.lock=false}}
function omrBoss(g,dt){const O=g.omr,b=g.boss;if(!b||b.dead||b.intro>0)return;const fr=b.hp/b.max,P=g.P;
 if(!O.p2&&fr<=.5){O.p2=true;O.hzT=1.6;O.ck={x:1300,y:1950};omrCk(g)}
 if(!O.p3&&fr<=.25){O.p3=true;omrEraSet(g,1);queueRadio(g.m.radio.p3);g.banner='THE REGENT BENDS TIME · THE HALL SHIFTS';g.bannerT=2.6;A.sfx('alarm');b.spdMul=(b.spdMul||1)*1.12;O.ck={x:1300,y:1950};omrCk(g)}
 if(O.p2){O.hzT-=dt;if(O.hzT<=0){const n=O.p3?4:3;O.hzT=O.p3?2.7:3.4;for(let i=0;i<n;i++){const a=i/(n-1||1)*TAU+g.t,dd=i===0?0:150+Math.random()*90;O.hz.push({x:clamp(P.x+Math.cos(a)*dd,360,2240),y:clamp(P.y+Math.sin(a)*dd,360,1640),r:78,t:0,warn:1.35,dmg:9,col:'#ffcf40',k:'rift'})}A.sfx('ui')}}}
function omrTick(g,dt){const O=g.omr,P=g.P;omrVips(g,dt);omrScans(g,dt);omrShift(g,dt);omrHz(g,dt);
 for(const r of O.regroup){if(!r.used&&hyp(r.x-P.x,r.y-P.y)<r.r){r.used=true;O.ck={x:r.x,y:r.y};omrCk(g);P.hp=Math.min(P.max,P.hp+P.max*.35);for(const v of O.vips)if(v.free&&!v.held&&hyp(v.x-P.x,v.y-P.y)>200)omrVipTo(g,v,r.x+40,r.y+40);omrSay(g,'regroup')}}
 if(g.m.omr===4)omrBoss(g,dt);
 if(g.m.omr===5&&g.L.carve){O.debT-=dt;const q=carveRoomAt(g.L,P.x,P.y,0);if(O.debT<=0&&q&&/^c\d$/.test(q.id)){O.debT=4.6;const a=P.ang||0;O.hz.push({x:P.x+Math.cos(a)*90,y:P.y+Math.sin(a)*90,r:70,t:0,warn:1.25,dmg:6,col:'#d9a066',k:'deb'})}}}
const OMR_SAY={free_everett:[['EVERETT','Thank you. I was starting to think nobody saw them take us.']],free_eitan:[['EITAN','Finally. Those ropes were older than some of my excavations.']],
 cover:[['EVERETT','We will keep our heads down until it is clear.'],['EITAN','Taking cover. Tell us when it is safe.'],['EVERETT','Staying behind you, out of the line of fire.']],
 catch:[['EITAN','Wait for us!'],['EVERETT','Sorry, sorry. We are here.']],
 shift:[['LENA','It worked. Same tunnel, years before it collapsed. Don\'t dawdle.']],shiftback:[['LENA','Back in the present. Mind the rubble.']],
 scan:[['LENA','Signal strength rising. One more mast.'],['LENA','Triangulated. It is coming from the Exhibition Hall.']],
 stab:[['EITAN','One fracture closed. The tunnel is breathing again.'],['EVERETT','Stable. On to the next one.'],['EITAN','That was the last of them. Now we run.']],
 regroup:[['EVERETT','A moment to breathe. Thank you.'],['EITAN','A safe spot. We stay together from here.']]};
function omrSay(g,key){const O=g.omr;if(!O)return;const pool=OMR_SAY[key];if(!pool)return;const n=O.said[key]||0;if(n>=pool.length)return;if(key==='cover'||key==='catch'){if(g.t<O.sayT)return;O.sayT=g.t+28}O.said[key]=n+1;queueRadio([pool[n]])}
/* QA bot helper: where a bot should stand for the current omr objective (plates in clock order, pad, cells, scan rings) */
function omrBot(g){const O=g.omr,C=g.L.carve;
 if(C&&C.def.puzzle&&!C.open[C.def.puzzle.vault]&&g.objs.some(o=>o.t==='intel'&&o.have<o.n)){const Z=C.def.puzzle,nx=g.puz?g.puz.next:0,p=Z.plates[Z.order.indexOf(nx)];return{x:p[0],y:p[1]}}
 const vip=O.vips.find(v=>!v.free);if(vip&&g.objs.some(o=>o.t==='vip'&&o.have<o.n)){if(O.pad&&!O.era)return{x:O.pad.x,y:O.pad.y};return{x:vip.x+30,y:vip.y}}
 const s=O.scans.find(q=>!q.done);if(s)return{x:s.x,y:s.y};return null}
/* The visible HUD repaints its percentages many times a second, so it is hidden from screen readers; a separate
   visually-hidden status line announces only real state changes (held -> freeing -> following, ring entered, era shifted). */
function omrHudSr(host){let sr=document.getElementById('omrHudSr');if(!sr){sr=document.createElement('div');sr.id='omrHudSr';sr.setAttribute('role','status');sr.setAttribute('aria-live','polite');
  sr.style.cssText='position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap;border:0';host.appendChild(sr)}return sr}
function omrHud(g){let el=document.getElementById('omrHud');if(!el){el=document.createElement('div');el.id='omrHud';el.setAttribute('aria-hidden','true');(document.getElementById('hud')||document.body).appendChild(el)}
 const O=g.omr,parts=[],said=[];for(const v of O.vips){const st=!v.free?(v.fr>0?'FREEING '+Math.round(v.fr*100)+'%':'HELD'):v.held?'SAFE BEHIND GLASS':v.cover?'IN COVER':'FOLLOWING';const nm=OMR_VIP[v.k].n;parts.push(`<span class="omv ${v.free?'ok':'held'}"><i></i>${nm.toUpperCase()} · ${st}</span>`);said.push(nm+': '+st)}
 if(O.era){parts.push('<span class="omv era">OTHER ERA</span>');said.push('OTHER ERA')}
 let pr='';const sn=O.scanNear;if(sn&&!sn.s.done)pr=sn.d<sn.s.r?`SCANNING ${Math.min(99,Math.round(sn.s.t/sn.s.need*100))}% · HOLD POSITION`:`SCANNER · STAND IN THE ${sn.s.frac?'PURPLE':'BLUE'} RING`;
 if(O.pad){const d=hyp(O.pad.x-g.P.x,O.pad.y-g.P.y);if(d<260)pr=d<O.pad.r?'SHIFTING ERA '+Math.round(O.pad.t/1.2*100)+'%':'TIME-SHIFT PAD · STAND ON IT TO '+(O.era?'RETURN TO THE PRESENT':'SHIFT ERA')}
 const html=parts.join('')+(pr?`<div class="omp">${pr}</div>`:'');if(el._h!==html){el._h=html;el.innerHTML=html}el.hidden=!html;
 if(pr)said.push(pr);const ann=said.join('. ').replace(/\s*\d+%/g,'').toLowerCase(),sr=omrHudSr(el.parentNode);if(sr._a!==ann){sr._a=ann;sr.textContent=ann}}
(()=>{const st=document.createElement('style');st.textContent=`#omrHud{position:absolute;top:calc(env(safe-area-inset-top,0px) + 120px);left:50%;transform:translateX(-50%);text-align:center;pointer-events:none;font:700 12px/1.45 Rajdhani,sans-serif;letter-spacing:.06em;color:#e6f5ff;z-index:3;max-width:min(92vw,560px)}
#omrHud .omv{display:inline-flex;align-items:center;gap:5px;margin:0 3px 3px;padding:1px 8px;border-radius:10px;background:rgba(3,17,29,.62);border:1px solid rgba(120,214,255,.28);white-space:nowrap}
#omrHud .omv i{width:7px;height:7px;border-radius:50%;background:#ff9a3a}#omrHud .omv.ok i{background:#5cf2a0}#omrHud .omv.era{color:#ffcf40;border-color:rgba(255,207,64,.5)}
#omrHud .omp{display:inline-block;margin-top:2px;padding:2px 10px;border-radius:10px;background:rgba(3,17,29,.72);color:#3ff0ff;border:1px solid rgba(63,240,255,.45)}
#hud[hidden] #omrHud{display:none}
@media (max-height:520px){#omrHud{top:calc(env(safe-area-inset-top,0px) + 134px);font-size:11px}}`;document.head.appendChild(st)})();
/* ---------- wiring into the existing systems ---------- */
{const _ss=setupStage;setupStage=function(i){const g=G;if(i===0&&OMR.f&&!(g&&g.m&&g.m.omr))omrEraSet(null,0);if(g&&g.m&&g.m.omr&&i===0&&!g.omr)omrInit(g);_ss(i);if(g&&g.omr)guard('omrStage',()=>omrStage(g,i))}}
{const _up=update;update=function(dt){const g=G;if(omrIs(g)&&g.failT<=0&&g.winT<=0)guard('omr',()=>omrTick(g,dt));else if(OMR.f&&!omrIs(g))omrEraSet(null,0);_up(dt);if(omrIs(G))guard('omrHud',()=>omrHud(G))}}
{const _ot=objTargets;objTargets=function(g){const out=_ot(g);if(omrIs(g)){const O=g.omr;for(const o of g.objs){if(o.have>=o.n)continue;if(o.t==='scan')O.scans.forEach(s=>{if(!s.done)out.push({x:s.x,y:s.y,col:'#3ff0ff'})});if(o.t==='vip'){O.vips.forEach(v=>{if(!v.free)out.push({x:v.x,y:v.y,col:'#5cf2a0'})});if(O.pad&&!O.era)out.push({x:O.pad.x,y:O.pad.y,col:'#ffcf40'})}}}return out}}
{const _sb=showBrief;showBrief=function(i){const m=M[i];if(m&&m.omr){const k='omr_pre'+m.omr;if(CUTS[k]&&!S.seen[k]){playCut([k],()=>_sb(i));return}}_sb(i)}}
{const _hc=histCard;histCard=function(m){if(!m.omr)return _hc(m);return`<div class="histcard"><div class="hc-top"><canvas class="lmprev" width="640" height="300" data-lm="" data-act="${m.act}"></canvas><div class="hc-tag"><span>OPERATION FILE</span><b>${esc(m.era)}</b></div></div><ul>${m.hist.map(h=>`<li>${esc(h)}</li>`).join('')}</ul></div>`}}
{const _em=endMission;endMission=function(win){const g=G,om=omrIs(g)&&!g.resultPosted?g.m.omr:0;if(OMR.f)omrEraSet(null,0);const el=document.getElementById('omrHud');if(el)el.hidden=true;_em(win);
 if(om&&win){const k='omr_post'+om;if(CUTS[k]&&!S.seen[k])setTimeout(()=>{if(mode!=='over')return;playCut([k],()=>{mode='over';showOnly('#debrief');const b=document.querySelector('#debrief button');if(b)b.focus({preventScroll:true})})},60)}}}
{const _us=urbSetup;urbSetup=function(L,m){_us(L,m);if(m.omr===1)guard('omrPlaza',()=>omrPlaza(L,m))}}
{const _um=urbMats;urbMats=function(st){const Mt=_um(st);if(!Mt.fac_marble){const mm=Mt.fac_plaster.clone();mm.map=null;mm.color=v3c('#efece4');mm.roughness=.82;Mt.fac_marble=mm}return Mt}}
{const _dp=drawPortrait;drawPortrait=function(c,key,talk,t){const sp=SPK[key];if(sp&&(sp.p==='everett'||sp.p==='eitan'||sp.p==='regent')){c.save();c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,140,140);const bg=c.createRadialGradient(70,60,10,70,70,90);bg.addColorStop(0,sp.p==='regent'?'rgba(217,166,64,.22)':'rgba(63,240,255,.18)');bg.addColorStop(1,'rgba(3,17,29,0)');c.fillStyle=bg;c.fillRect(0,0,140,140);omrFace(c,sp.p,talk,t);c.restore();return}_dp(c,key,talk,t)}}
const OMR_BG=['omDusk','omLib','omLab','omHall','omEvac','omHolo'];
{const _ds=drawScene;drawScene=function(sh,t){const o=sh||{};if(!OMR_BG.includes(o.bg)){_ds(sh,t);return}cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.fillStyle='#000';cx.fillRect(0,0,W,H);
 const port=H>W*1.1,s=(port?Math.max(W/1000,H/1750):Math.max(W/1600,H/900))*(1.02+Math.min(t,12)*.006);cx.save();cx.translate(W/2,H/2-H*(port?.1:.07));cx.scale(s,s);cx.translate(Math.sin(t*.15)*14,0);guard('omrScene',()=>omrScene(o,t));cx.restore();
 if(o.alarm){cx.fillStyle=`rgba(255,40,60,${.07+.07*Math.sin(t*6)})`;cx.fillRect(0,0,W,H)}const lb=Math.min(H*.09,70);cx.fillStyle='#000';cx.fillRect(0,0,W,lb);cx.fillRect(0,H-lb,W,lb)}}
/* om1: the exhibition grounds. The middle block becomes a lawn with the white neoclassical Exhibition Hall (an invented
   building in a famous public style); objective spots are cleared of sandbag nests so every ring can be reached */
function omrPlaza(L,m){const U=L.urb,bk=U.blocks.find(b=>b.x0<1600&&b.x1>1600&&b.y0<1450&&b.y1>1450);if(!bk)return;
 const inB=(x,y)=>x>bk.x0-2&&x<bk.x1+2&&y>bk.y0-2&&y<bk.y1+2,pts=[[2105,1905],[2105,995],[1095,1905]],nearPt=(x,y)=>pts.some(p=>hyp(p[0]-x,p[1]-y)<170);
 U.bld=U.bld.filter(b=>!inB((b.x0+b.x1)/2,(b.y0+b.y1)/2));L.decks=L.decks.filter(d=>!inB(d.x,d.y)&&!(d.prop&&nearPt(d.x,d.y)));U.props=U.props.filter(p=>!inB(p.x,p.y)&&!nearPt(p.x,p.y));
 U.spots=U.spots.filter(s=>!inB(s[0],s[1]));L.urbSpots=(L.urbSpots||[]).filter(s=>!inB(s[0],s[1]));
 const H=L.omrHall={x0:1320,y0:1270,x1:1880,y1:1530,cols:[],bk};L.decks.push(mkDeck(1600,1400,560,260,1e6,0,{abs:1,solid:1,wall:1}));
 for(let i=0;i<6;i++){const x=1430+i*68;H.cols.push([x,1585]);L.decks.push(mkDeck(x,1585,26,26,1e6,0,{abs:1,solid:1,wall:1}))}}
/* ---------- 2D top view ---------- */
function omrDraw2D(g,t){const O=g.omr;if(!O)return;const c=cx,L=g.L,C=L.carve;c.save();
 if(L.omrHall){const H=L.omrHall,k=H.bk;c.fillStyle='#3d5a36';c.fillRect(k.x0+20,k.y0+20,k.x1-k.x0-40,k.y1-k.y0-40);c.fillStyle='#6a4a8a';for(let i=0;i<18;i++){c.beginPath();c.arc(k.x0+50+i*34,k.y1-50,8,0,TAU);c.fill()}
  c.fillStyle='#d8d2c6';c.fillRect(H.x0-14,H.y0-14,H.x1-H.x0+28,H.y1-H.y0+28);c.fillStyle='#f2efe8';c.fillRect(H.x0,H.y0,H.x1-H.x0,H.y1-H.y0);c.strokeStyle='#b8b0a0';c.lineWidth=3;c.strokeRect(H.x0+20,H.y0+20,H.x1-H.x0-40,H.y1-H.y0-40);
  c.fillStyle='#e8e2d6';c.fillRect(1400,H.y1,400,90);for(const[x,y]of H.cols){c.fillStyle='#ffffff';c.beginPath();c.arc(x,y,13,0,TAU);c.fill();c.strokeStyle='#b8b0a0';c.lineWidth=2;c.stroke()}
  c.fillStyle='#8a7a5a';c.font='800 22px Cinzel,serif';c.textAlign='center';c.fillText('EXHIBITION HALL',1600,1410)}
 if(C&&g.m.interior==='omgal'){const z=C.z;c.strokeStyle='#f2efe8';c.lineWidth=18;c.strokeRect(z.x0,z.y0,z.x1-z.x0,z.y1-z.y0);c.fillStyle='#ffffff';for(let i=0;i<8;i++){c.beginPath();c.arc(1520+i*80,z.y1+26,12,0,TAU);c.fill()}}
 if(C&&g.m.shift&&!O.era){const q=C.rooms.find(r=>r.id===g.m.shift.room);if(q){c.fillStyle='#4a4038';c.fillRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0);c.fillStyle='#6a5c4e';for(let i=0;i<26;i++){const x=q.x0+((i*97)%(q.x1-q.x0)),y=q.y0+((i*53)%(q.y1-q.y0));c.beginPath();c.arc(x,y,10+(i%4)*5,0,TAU);c.fill()}}}
 if(C&&g.m.interior==='omarena'){c.fillStyle='rgba(170,220,255,.18)';c.fillRect(2280,850,240,300);c.strokeStyle='rgba(200,240,255,.7)';c.lineWidth=4;c.beginPath();c.moveTo(2300,850);c.lineTo(2300,1150);c.stroke()}
 if(O.pad){const p=O.pad,k=p.t/1.2;c.strokeStyle='#ffcf40';c.lineWidth=4;c.globalAlpha=.6+.3*Math.sin(t*4);c.beginPath();c.arc(p.x,p.y,p.r,0,TAU);c.stroke();c.globalAlpha=1;if(k>0){c.lineWidth=7;c.beginPath();c.arc(p.x,p.y,p.r+8,-Math.PI/2,-Math.PI/2+k*TAU);c.stroke()}c.fillStyle='#ffcf40';c.font='800 11px Oxanium,sans-serif';c.textAlign='center';c.fillText(O.era?'RETURN':'TIME SHIFT',p.x,p.y+4)}
 for(const s of O.scans){if(s.done)continue;const k=s.t/s.need,col=s.frac?'#c77dff':'#3ff0ff';c.strokeStyle=col;c.lineWidth=3;c.globalAlpha=.5+.3*Math.sin(t*5);c.beginPath();c.arc(s.x,s.y,s.r,0,TAU);c.stroke();c.globalAlpha=1;if(k>0){c.lineWidth=7;c.beginPath();c.arc(s.x,s.y,s.r+8,-Math.PI/2,-Math.PI/2+k*TAU);c.stroke()}
  if(s.frac){c.strokeStyle='rgba(199,125,255,.8)';c.lineWidth=2;c.beginPath();for(let i=0;i<7;i++){const a=i*.9+t*.7;c.moveTo(s.x,s.y);c.lineTo(s.x+Math.cos(a)*s.r*1.1,s.y+Math.sin(a)*s.r*1.1)}c.stroke()}
  c.fillStyle=col;c.font='800 10px Oxanium,sans-serif';c.textAlign='center';c.fillText(s.frac?'FRACTURE':'SIGNAL',s.x,s.y+4)}
 for(const r of O.regroup){c.strokeStyle=r.used?'rgba(92,242,160,.35)':'#5cf2a0';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.arc(r.x,r.y,r.r,0,TAU);c.stroke();c.setLineDash([]);if(!r.used){c.fillStyle='#5cf2a0';c.font='800 10px Oxanium,sans-serif';c.textAlign='center';c.fillText('REGROUP',r.x,r.y+4)}}
 for(const h of O.hz){const k=Math.min(1,h.t/h.warn);c.strokeStyle=h.col;c.lineWidth=h.snap?8:3;c.globalAlpha=h.snap?.8:.45+.4*k;c.beginPath();c.arc(h.x,h.y,h.r,0,TAU);c.stroke();c.fillStyle=h.col;c.globalAlpha=h.snap?.35:.1+.18*k;c.beginPath();c.arc(h.x,h.y,h.r*(h.snap?1:k),0,TAU);c.fill();c.globalAlpha=1}
 for(const v of O.vips)omrVip2D(c,v);c.restore()}
function omrVip2D(c,v){const d=OMR_VIP[v.k];c.save();c.translate(v.x,v.y);c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(3,5,17,12,0,0,TAU);c.fill();c.rotate(v.ang||0);
 c.fillStyle=d.jacket;c.beginPath();c.ellipse(0,0,11,16,0,0,TAU);c.fill();c.fillStyle=d.shirt;c.beginPath();c.ellipse(5,0,4,6,0,0,TAU);c.fill();
 c.fillStyle=d.skin;c.beginPath();c.arc(2,0,7.5,0,TAU);c.fill();c.fillStyle=d.hair;c.beginPath();c.arc(-1,0,7,Math.PI*.5,Math.PI*1.5);c.fill();if(d.beard){c.fillStyle=d.beard;c.beginPath();c.arc(6,0,4,-1.2,1.2);c.fill()}
 if(!v.free){c.strokeStyle='#b8925a';c.lineWidth=3;c.beginPath();c.ellipse(0,0,13,17,0,0,TAU);c.stroke()}c.rotate(-(v.ang||0));
 c.fillStyle=v.free?'#5cf2a0':'#ff9a3a';c.font='800 10px Oxanium,sans-serif';c.textAlign='center';c.fillText(d.n.toUpperCase(),0,-26);
 if(!v.free&&v.fr>0){c.strokeStyle='#5cf2a0';c.lineWidth=4;c.beginPath();c.arc(0,0,26,-Math.PI/2,-Math.PI/2+v.fr*TAU);c.stroke()}c.restore()}
/* ---------- 3D: level dressing (built once) ---------- */
function omrBuild3D(g,sc,B){const T=THREE,L=g.L,m=g.m;
 const hm=(geo,col,o,x,y,z,rx,ry,rz)=>{const ms=new T.Mesh(geo,v3S(col,o||{}));ms.position.set(x,y,z);ms.rotation.set(rx||0,ry||0,rz||0);ms.castShadow=true;ms.receiveShadow=true;sc.add(ms);return ms};
 const glow=(col,sz,x,y,z)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:V3.glowTex,color:new T.Color(col),transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));sp.scale.set(sz,sz,1);sp.position.set(x,y,z);sc.add(sp);return sp};
 const lit=v3Mat('#ffd38a',{basic:true}),white='#f1eee6',trim='#ddd7ca';
 const hall=(x0,y0,x1,y1,H,frontZ,frontW)=>{const cxh=(x0+x1)/2;
  B.box(x1-x0+40,16,y1-y0+40,cxh,0,(y0+y1)/2,{col:'#d4cec2'});
  B.box(x1-x0,H,y1-y0,cxh,16,(y0+y1)/2,{col:white});B.box(x1-x0+24,14,y1-y0+24,cxh,16+H,(y0+y1)/2,{col:trim});B.box(x1-x0+10,26,y1-y0+10,cxh,30+H,(y0+y1)/2,{col:white});
  for(let i=0;i<Math.floor((x1-x0)/36);i++)B.box(8,22,8,x0+18+i*36,56+H,y0-4,{col:white});
  for(const fz of[y0,y1])for(const row of[60,170])for(let i=0;i<Math.floor((x1-x0)/70);i++){const wx=x0+40+i*70;if(Math.abs(wx-cxh)<frontW/2+20&&fz===frontZ)continue;const ms=new T.Mesh(v3Geo('box'),lit);ms.scale.set(30,62,3);ms.position.set(wx,16+row+31,fz+(fz===y0?-2:2));sc.add(ms);B.box(38,6,6,wx,16+row+64,fz+(fz===y0?-3:3),{col:trim})}
  if(gfxLevel()>=2){
   // Moulding, dentils and recessed door surround
   for(let k=-Math.floor(frontW/30);k<=Math.floor(frontW/30);k++)
    B.box(8,9,9,cxh+15*k,H+8,frontZ+88,{col:trim});
   for(const side of [-1,1]){
    B.box(9,118,12,cxh+side*36,16,frontZ+5,{col:trim});
    B.box(12,7,15,cxh+side*36,129,frontZ+5,{col:white})
   }
   B.box(92,7,14,cxh,136,frontZ+6,{col:white});
   B.box(4,110,4,cxh,16,frontZ+6,{col:trim})
  }
  // portico: columns, entablature and a triangular pediment
  const n=6,sp=(frontW-60)/(n-1),cg=new T.CylinderGeometry(12,14,H-10,18);for(let i=0;i<n;i++){const x=cxh-frontW/2+30+i*sp;hm(cg,'#f6f4ee',{rough:.6},x,16+(H-10)/2,frontZ+56);B.box(34,8,34,x,16,frontZ+56,{col:trim});B.box(34,8,34,x,H-2,frontZ+56,{col:trim})}
  B.box(frontW+30,26,90,cxh,H+4,frontZ+42,{col:white});{const shp=new T.Shape();shp.moveTo(-frontW/2-22,0);shp.lineTo(frontW/2+22,0);shp.lineTo(0,frontW*.2);shp.closePath();const ped=new T.Mesh(new T.ExtrudeGeometry(shp,{depth:64,bevelEnabled:false}),v3S(white,{rough:.85}));ped.position.set(cxh,H+30,frontZ+10);ped.castShadow=true;sc.add(ped)}
  for(let i=0;i<5;i++)B.box(frontW+60-i*8,8,26,cxh,i*0,frontZ+100+i*22,{col:i%2?'#d6d0c4':'#cdc6b8'});
  const door=new T.Mesh(v3Geo('box'),v3Mat('#ffcf7a',{basic:true}));door.scale.set(60,110,3);door.position.set(cxh,16+55,frontZ+3);sc.add(door);glow('#ffcf7a',150,cxh,80,frontZ+30)};
 if(m.omr===1&&L.omrHall){const H=L.omrHall,k=H.bk;B.box(k.x1-k.x0-40,2,k.y1-k.y0-40,(k.x0+k.x1)/2,6,(k.y0+k.y1)/2,{col:'#3f5e38'});
  for(let i=0;i<16;i++)B.sph(14,9,14,k.x0+60+i*38,8,k.y1-46,{col:i%2?'#8a5aa8':'#b07ac8'});
  hall(H.x0,H.y0,H.x1,H.y1,250,H.y1,420);
  // exhibition stands on the grounds: blue banners with gold trim, light standards
  for(const[x,z]of[[1290,1660],[1910,1660],[1290,1210],[1910,1210]]){B.cyl(4,230,x,0,z,{col:'#3a3a40'});B.box(4,150,70,x+2,70,z+38,{col:'#1f4f8a'});B.box(5,10,72,x+2,222,z+38,{col:'#d9a640'})}
  for(const fx of[1370,1830]){B.cyl(46,22,fx,0,1665,{col:'#cfc8ba'});B.cyl(40,3,fx,22,1665,{col:'#4a7ab0'});B.cyl(7,46,fx,0,1665,{col:'#e8e2d6'})}}
 if(m.interior==='omgal'){const z=L.carve.z;
  // exterior of the hall: white walls with a columned south front (the foyer is the way in)
    for(const[ax,bx]of[[z.x0,1650],[1950,z.x1]])B.box(bx-ax,420,24,(ax+bx)/2,0,z.y1+12,{col:white});B.box(300,120,24,1800,300,z.y1+12,{col:white});
  B.box(24,420,z.y1-z.y0,z.x0-12,0,(z.y0+z.y1)/2,{col:white});B.box(24,420,z.y1-z.y0,z.x1+12,0,(z.y0+z.y1)/2,{col:white});B.box(z.x1-z.x0+48,420,24,(z.x0+z.x1)/2,0,z.y0-12,{col:white});
  B.box(z.x1-z.x0+70,20,z.y1-z.y0+70,(z.x0+z.x1)/2,420,(z.y0+z.y1)/2,{col:trim});
  {const cg=new T.CylinderGeometry(12,14,400,18);for(let i=0;i<8;i++)hm(cg,'#f6f4ee',{rough:.6},1520+i*80,200,z.y1+40)}B.box(680,30,70,1800,400,z.y1+40,{col:white});
  for(const fz of[z.y1+25])for(let i=0;i<14;i++){const wx=z.x0+60+i*120;if(wx>1440&&wx<2160)continue;for(const row of[90,250]){const ms=new T.Mesh(v3Geo('box'),lit);ms.scale.set(40,80,3);ms.position.set(wx,row,fz);sc.add(ms)}}
  if(gfxLevel()>=2){
   for(const side of [-1,1]){
    B.box(18,300,16,1800+side*162,0,z.y1+29,{col:trim});
    B.box(34,14,24,1800+side*162,284,z.y1+29,{col:white});
    for(let i=0;i<5;i++)B.box(9,65,6,1800+side*(32+i*27),310,z.y1+28,{col:trim})
   }
   B.box(372,14,22,1800,300,z.y1+29,{col:white})
  }
  // library: shelves on three walls, a gold orrery in the middle
  const q=L.carve.rooms.find(r=>r.id==='lib');if(q){const bm=new T.MeshStandardMaterial({map:omrShelfTex(),roughness:.85,metalness:0});const sh=(w,d,x,z)=>{const ms=new T.Mesh(v3Geo('box'),bm);ms.scale.set(w,300,d);ms.position.set(x,150,z);ms.receiveShadow=true;sc.add(ms)};
   sh(q.x1-q.x0-40,24,(q.x0+q.x1)/2,q.y0+14);for(const sx of[q.x0+14,q.x1-14])sh(24,q.y1-q.y0-120,sx,(q.y0+q.y1)/2-30);
   const ox=1800,oz=830;B.cyl(5,120,ox,0,oz,{col:'#c8952e'});const r1=hm(new T.TorusGeometry(46,2.4,8,40),'#d9a640',{metal:.8,rough:.3},ox,150,oz,Math.PI/2.4,0,0);const r2=hm(new T.TorusGeometry(34,2,8,40),'#d9a640',{metal:.8,rough:.3},ox,150,oz,0,0,Math.PI/3);B.sph(12,12,12,ox,150,oz,{col:'#ffcf40'});glow('#ffcf40',140,ox,150,oz);g.omrSpin=[r1,r2];
   B.box(160,50,70,1640,0,760,{col:'#5a3a22'})}
  // galleries: demonstration plinths with glowing devices, some knocked over
  for(const id of['galW','galE']){const gq=L.carve.rooms.find(r=>r.id===id);if(!gq)continue;const cxg=(gq.x0+gq.x1)/2;for(let i=0;i<4;i++){const zz=gq.y0+120+i*160;const sx=cxg+(i%2?70:-70);B.box(46,60,46,sx,0,zz,{col:'#e8e2d6'});if(i!==2){B.box(22,22,22,sx,60,zz,{col:'#2a3a4a'});glow('#3ff0ff',70,sx,80,zz)}else B.box(22,22,22,sx+40,0,zz+30,{col:'#2a3a4a'})}}
  const cq=L.carve.rooms.find(r=>r.id==='cer');if(cq){B.box(cq.x1-cq.x0-120,2,cq.y1-cq.y0-120,(cq.x0+cq.x1)/2,4,(cq.y0+cq.y1)/2,{col:'#1e3a7a'});hm(new T.TorusGeometry(60,4,8,40),'#d9a640',{metal:.8,rough:.3},(cq.x0+cq.x1)/2,300,(cq.y0+cq.y1)/2,Math.PI/2,0,0);glow('#ffe0a0',260,(cq.x0+cq.x1)/2,290,(cq.y0+cq.y1)/2)}}
 if(m.interior==='omlab'||m.interior==='omesc'){const C=L.carve;
  // service pipes along each tunnel, hazard stripes on the floor
  for(const q of C.rooms){if(q.sealed)continue;const w=q.x1-q.x0,h=q.y1-q.y0,long=w>=h;if(long){hm(new T.CylinderGeometry(6,6,w-20,8),'#4a5560',{metal:.6,rough:.4},(q.x0+q.x1)/2,q.c-30,q.y0+14,0,0,Math.PI/2);hm(new T.CylinderGeometry(4,4,w-20,8),'#7a3a2a',{metal:.4,rough:.5},(q.x0+q.x1)/2,q.c-50,q.y0+12,0,0,Math.PI/2)}
   else{hm(new T.CylinderGeometry(6,6,h-20,8),'#4a5560',{metal:.6,rough:.4},q.x0+14,q.c-30,(q.y0+q.y1)/2,Math.PI/2,0,0)}
   if(Math.min(w,h)<=160){if(long)B.box(w-30,1.5,6,(q.x0+q.x1)/2,3.2,(q.y0+q.y1)/2,{col:'#e8b52c'});else B.box(6,1.5,h-30,(q.x0+q.x1)/2,3.2,(q.y0+q.y1)/2,{col:'#e8b52c'})}}
  if(m.shift){const q=C.rooms.find(r=>r.id===m.shift.room);if(q){const rg=new T.Group();const rr0=mulberry(77);for(let i=0;i<22;i++){const mm=new T.Mesh(v3Geo(i%3?'box':'sph'),v3S(i%2?'#5a5048':'#6e645a',{rough:.95}));const sz=24+rr0()*40;mm.scale.set(sz,sz*(.6+rr0()*.6),sz);mm.position.set(q.x0+20+rr0()*(q.x1-q.x0-40),sz*.3,q.y0+12+rr0()*(q.y1-q.y0-24));mm.rotation.set(rr0(),rr0(),rr0());mm.castShadow=true;rg.add(mm)}
   const slab=new T.Mesh(v3Geo('box'),v3S('#4a4038',{rough:.95}));slab.scale.set(q.x1-q.x0,q.c,q.y1-q.y0);slab.position.set((q.x0+q.x1)/2,q.c/2,(q.y0+q.y1)/2);rg.add(slab);sc.add(rg);L.omrRub3=rg}}
  if(m.interior==='omlab'){const q=C.rooms.find(r=>r.id==='cells');if(q)for(let i=0;i<22;i++)B.cyl(2.4,200,q.x0+30+i*((q.x1-q.x0-60)/21),0,1360,{col:'#5a6068'})}
  if(m.interior==='omesc'){for(const[x,z]of[[1240,360],[1720,360]]){B.box(200,110,90,x,0,z,{col:'#d8dce2'});B.box(70,40,84,x+60,70,z,{col:'#2a3a4a'});const r0=new T.Mesh(v3Geo('box'),v3Mat('#ff3d3d',{basic:true}));r0.scale.set(18,8,18);r0.position.set(x-10,114,z-12);sc.add(r0);const b0=new T.Mesh(v3Geo('box'),v3Mat('#3d7bff',{basic:true}));b0.scale.set(18,8,18);b0.position.set(x-10,114,z+12);sc.add(b0);glow('#7fa8ff',220,x,120,z)}glow('#fff2c8',420,1480,260,300)}}
 if(m.interior==='omarena'){
  // banners with the fox mark and hourglass sigils, a railed walkway, the glass alcove
  for(const[x,w,h]of[[700,150,330],[1000,130,280],[1300,300,400],[1600,130,280],[1900,150,330]]){B.box(w,h,4,x,470-h,304,{col:'#6e1414'});hm(new T.TorusGeometry(w*.3,2.6,8,36),'#d9a640',{metal:.7,rough:.35},x,470-h*.58,308,0,0,0);
   if(w>200){const fx=hm(new T.CylinderGeometry(1,1,1,3),'#d9a640',{metal:.7,rough:.35},x,470-h*.58,308,Math.PI/2,0,0);fx.scale.set(w*.18,3,w*.18)}else{for(const s of[-1,1]){const hg=hm(new T.ConeGeometry(18,22,3),'#d9a640',{metal:.7,rough:.35},x,470-h*.58+s*12,308,0,0,s>0?Math.PI:0);hg.scale.z=.2}}}
  B.box(2000,10,60,1300,300,330,{col:'#2a2a2e'});for(let i=0;i<34;i++)B.cyl(2,40,330+i*60,310,358,{col:'#d9a640'});B.box(2000,4,4,1300,350,358,{col:'#d9a640'});
  const gl=new T.Mesh(v3Geo('box'),v3Mat('#bfe6ff',{basic:true,op:.22,ds:true}));gl.scale.set(4,250,300);gl.position.set(2300,125,1000);sc.add(gl);B.box(10,14,310,2300,250,1000,{col:'#d9a640'});
  for(const[x,z]of[[700,1200],[1900,1200],[700,700],[1900,700]]){B.cyl(18,180,x,0,z,{col:'#1c1a1e'});B.box(30,10,30,x,180,z,{col:'#d9a640'});glow('#ffcf40',220,x,195,z)}
  for(const x of[700,1000,1300,1600,1900])glow('#ff9a50',150,x,150,330)}}
/* ---------- 3D: per-frame (companions, rings, hazards, rubble) ---------- */
function omrShelfTex(){if(OMR.shelf)return OMR.shelf;const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d'),r=mulberry(5);x.fillStyle='#3a2414';x.fillRect(0,0,512,512);
 for(let row=0;row<5;row++){const y0=row*102+6;x.fillStyle='#24160c';x.fillRect(0,y0+86,512,12);let bx=4;while(bx<500){const bw=10+Math.floor(r()*14),bh=58+Math.floor(r()*24);x.fillStyle=['#7a1e2c','#1f4f6a','#5a5a2a','#8a6a3a','#2a3a5a','#6a3a1a','#3a4a2a'][Math.floor(r()*7)];x.fillRect(bx,y0+86-bh,bw-1,bh);x.fillStyle='rgba(217,166,64,.6)';x.fillRect(bx+2,y0+86-bh+8,bw-5,2);x.fillRect(bx+2,y0+86-14,bw-5,2);bx+=bw}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=v3Aniso();OMR.shelf=t;return t}
function omrCiv3D(k){const d=OMR_VIP[k],T=THREE,s=.98,h=v3Human2({suit:d.jacket,pants:'#2b2b30',armor:d.jacket,pouch:d.jacket,glove:d.skin,skin:d.skin,boot:'#2a1e16',s}),u=h.userData,hd=u.head;
 const skin=v3S(d.skin,{rough:.55}),hair=v3S(d.hair,{rough:.8});v3M(hd,'sphs',skin,5*s,5.8*s,4.8*s,.4*s,4.4*s,0);
 if(k==='everett'){v3M(hd,'sphs',hair,5.4*s,3.4*s,5.2*s,-1.3*s,8.3*s,0);v3M(hd,'box',hair,6.2*s,2.4*s,9*s,-2*s,6.4*s,0);v3M(hd,'sphs',v3S('#5a4030',{rough:.95}),3.4*s,2.6*s,4.6*s,2.6*s,2.4*s,0)}
 else{const r=mulberry(19);for(const[x,y,z]of[[-1,8.4,0],[1.2,8.7,2.2],[1.2,8.7,-2.2],[-2.4,7.4,3],[-2.4,7.4,-3],[-3.4,6,0],[2.4,8.1,0],[0,9,1],[0,9,-1]])v3M(hd,'sphs',v3S(r()<.4?d.hair2:d.hair,{rough:.85}),2.7*s,2.5*s,2.7*s,x*s,y*s,z*s);v3M(hd,'sphs',v3S(d.beard,{rough:.9}),3.8*s,3.2*s,4.6*s,2.9*s,2.2*s,0)}
 v3M(u.chest,'box',v3S(d.shirt,{rough:.7}),1*s,8*s,4.4*s,8.6*s,8*s,0);
 const rope=new T.Mesh(new T.TorusGeometry(10.5*s,1.1*s,6,20),v3S('#b8925a',{rough:.9}));rope.rotation.x=Math.PI/2;rope.position.y=40*s;h.add(rope);u.rope=rope;
 const g=new T.Group();g.add(h);g.userData={h,u,ph:0};if(k==='everett')try{omrScannerOn(g)}catch(_){}/* v75 */return g}
function omrCivAnim(o,spd,dt,free){const ud=o.userData,u=ud.u;ud.mov=lerp(ud.mov||0,clamp(spd/120,0,1),1-Math.exp(-dt*9));const mov=ud.mov;ud.ph+=dt*(2+spd*.05)*mov;const p=ud.ph*3;
 u.legs.forEach(([th,kn],i)=>{const sg=i?1:-1;th.rotation.z=Math.sin(p)*.55*mov*sg;kn.rotation.z=-Math.max(0,Math.sin(p+sg*1.2))*.7*mov});
 u.arms.forEach(([up,lo],i)=>{const sg=i?-1:1;if(!free){up.rotation.x=sg*.35;up.rotation.z=.55;lo.rotation.z=-.7}else{up.rotation.x=0;up.rotation.z=Math.sin(p)*.45*mov*sg;lo.rotation.z=-.25-.2*mov}});
 if(u.rope)u.rope.visible=!free}
function omrRing3D(r,col,op){const T=THREE,ms=new T.Mesh(new T.RingGeometry(r*.84,r,48),new T.MeshBasicMaterial({color:new T.Color(col),transparent:true,opacity:op,side:T.DoubleSide,depthWrite:false,toneMapped:false}));ms.rotation.x=-Math.PI/2;ms.position.y=4;const gq=new T.Group();gq.add(ms);gq.userData.ms=ms;return gq}
function omr3D(g,get,t,DT){const O=g.omr;if(!O)return;
 if((O.era|0)!==(O.eraL|0)){O.eraL=O.era;try{const hs=V3.hemi,su=V3.sun;if(hs){if(!O.l0)O.l0={h:hs.color.getHex(),hg:hs.groundColor?hs.groundColor.getHex():0,s:su?su.color.getHex():0};if(O.era){hs.color.setHex(0xffc890);if(hs.groundColor)hs.groundColor.setHex(0x7a4a20);if(su)su.color.setHex(0xffb070)}else{hs.color.setHex(O.l0.h);if(hs.groundColor)hs.groundColor.setHex(O.l0.hg);if(su)su.color.setHex(O.l0.s)}}}catch(_){}}
 if(g.L.omrRub3)g.L.omrRub3.visible=!O.era;if(g.omrSpin){g.omrSpin[0].rotation.z=t*.5;g.omrSpin[1].rotation.y=t*.8}
 for(const v of O.vips){const o=get(v,()=>omrCiv3D(v.k));o.position.set(v.x,0,v.y);const mo=v3Track(o,v.x,v.y,DT);v3Face(o,mo,mo.spd>10?Math.atan2(mo.vz,mo.vx):v.ang,DT,8);if(v.k==='everett')omrEvScan(o);omrCivAnim(o,mo.spd||0,DT,v.free)}
 for(const s of O.scans){if(s.done)continue;const o=get(s,()=>omrRing3D(s.r,s.frac?'#c77dff':'#3ff0ff',.6));o.position.set(s.x,0,s.y);o.userData.ms.material.opacity=.4+.25*Math.sin(t*5);const k=1+(s.t/s.need)*.25;o.scale.set(k,1,k)}
 if(O.pad){const o=get(O.pad,()=>omrRing3D(O.pad.r,'#ffcf40',.7));o.position.set(O.pad.x,0,O.pad.y);o.userData.ms.material.opacity=.45+.3*Math.sin(t*4)}
 for(const r of O.regroup){const o=get(r,()=>omrRing3D(r.r,'#5cf2a0',.5));o.position.set(r.x,0,r.y);o.userData.ms.material.opacity=r.used?.15:.5}
 for(const h of O.hz){const o=get(h,()=>omrRing3D(h.r,h.col,.5));o.position.set(h.x,0,h.y);const k=Math.min(1,h.t/h.warn);o.userData.ms.material.opacity=h.snap?.85:.3+.5*k}}
/* ---------- portraits (original faces) ---------- */
function omrFace(c,k,talk,t){c.translate(0,Math.sin(t*1.6)*1.5);
 if(k==='regent'){c.fillStyle='#4e0e10';c.beginPath();c.moveTo(4,142);c.lineTo(22,92);c.lineTo(118,92);c.lineTo(136,142);c.fill();
  const ag=c.createLinearGradient(0,92,0,142);ag.addColorStop(0,'#2a2630');ag.addColorStop(1,'#0c0b0e');c.fillStyle=ag;c.beginPath();c.moveTo(14,142);c.quadraticCurveTo(18,100,70,96);c.quadraticCurveTo(122,100,126,142);c.fill();
  c.strokeStyle='#d9a640';c.lineWidth=2.4;c.beginPath();c.moveTo(24,112);c.quadraticCurveTo(70,100,116,112);c.stroke();c.fillStyle='#d9a640';for(const s of[-1,1]){c.beginPath();c.ellipse(70+s*42,104,15,8,s*.3,0,TAU);c.fill()}
  c.fillStyle='#ffcf40';c.beginPath();c.moveTo(62,112);c.lineTo(78,112);c.lineTo(70,122);c.closePath();c.fill();c.beginPath();c.moveTo(62,132);c.lineTo(78,132);c.lineTo(70,122);c.closePath();c.fill();
  c.fillStyle='#17151b';c.beginPath();c.ellipse(70,60,25,31,0,0,TAU);c.fill();
  c.fillStyle='#d9a640';c.beginPath();c.moveTo(70,4);c.lineTo(78,34);c.lineTo(70,40);c.lineTo(62,34);c.closePath();c.fill();
  for(const s of[-1,1]){c.beginPath();c.moveTo(70+s*8,36);c.lineTo(70+s*34,12);c.lineTo(70+s*22,42);c.closePath();c.fill();c.beginPath();c.moveTo(70+s*20,46);c.lineTo(70+s*40,30);c.lineTo(70+s*26,56);c.closePath();c.fill()}
  c.fillStyle='#0a090c';rr(c,50,52,40,12,4);c.fill();c.fillStyle='#ff3a20';c.shadowColor='#ff3a20';c.shadowBlur=6;for(const s of[-1,1]){c.beginPath();c.ellipse(70+s*9,58,5,2.4,0,0,TAU);c.fill()}c.shadowBlur=0;
  c.fillStyle='#2a2630';c.beginPath();c.moveTo(52,70);c.lineTo(88,70);c.lineTo(80,90);c.lineTo(60,90);c.closePath();c.fill();c.strokeStyle='#d9a640';c.lineWidth=1.5;c.stroke();
  if(talk){c.fillStyle='#ff3a20';c.globalAlpha=.4+.4*Math.abs(Math.sin(t*10));c.fillRect(62,80,16,2);c.globalAlpha=1}return}
 const d=OMR_VIP[k],jg=c.createLinearGradient(0,92,0,142);jg.addColorStop(0,d.jacket);jg.addColorStop(1,'#08090b');c.fillStyle=jg;c.beginPath();c.moveTo(6,142);c.quadraticCurveTo(10,100,70,95);c.quadraticCurveTo(130,100,134,142);c.fill();
 c.fillStyle=d.shirt;c.beginPath();c.moveTo(58,97);c.lineTo(82,97);c.lineTo(76,128);c.lineTo(64,128);c.closePath();c.fill();
 c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.moveTo(58,97);c.lineTo(46,132);c.lineTo(62,112);c.closePath();c.fill();c.beginPath();c.moveTo(82,97);c.lineTo(94,132);c.lineTo(78,112);c.closePath();c.fill();
 if(k==='eitan'){c.fillStyle='rgba(0,0,0,.25)';rr(c,24,116,20,14,3);c.fill();rr(c,96,116,20,14,3);c.fill()}
 c.fillStyle=d.skin;rr(c,60,78,20,22,7);c.fill();c.fillStyle='rgba(0,0,0,.15)';c.fillRect(60,92,20,6);
 c.fillStyle=d.skin;c.beginPath();c.ellipse(70,58,23,29,0,0,TAU);c.fill();c.fillStyle='rgba(120,60,30,.18)';c.beginPath();c.ellipse(70,70,21,16,0,0,Math.PI);c.fill();
 c.fillStyle=d.skin;c.beginPath();c.ellipse(47,60,4,7,0,0,TAU);c.ellipse(93,60,4,7,0,0,TAU);c.fill();
 if(k==='everett'){c.fillStyle=d.hair;c.beginPath();c.moveTo(46,56);c.quadraticCurveTo(42,24,72,22);c.quadraticCurveTo(100,22,95,54);c.quadraticCurveTo(92,38,78,34);c.quadraticCurveTo(62,30,52,40);c.quadraticCurveTo(48,46,46,56);c.fill();
  c.strokeStyle='rgba(255,220,180,.18)';c.lineWidth=1.2;for(let i=0;i<5;i++){c.beginPath();c.moveTo(54+i*7,32);c.quadraticCurveTo(64+i*7,26,80+i*4,30);c.stroke()}
  c.fillStyle='rgba(185,175,165,.55)';c.fillRect(46,50,4,8);c.fillRect(90,50,4,8);
  c.fillStyle='rgba(60,40,30,.26)';c.beginPath();c.moveTo(50,66);c.quadraticCurveTo(52,88,70,90);c.quadraticCurveTo(88,88,90,66);c.quadraticCurveTo(84,80,70,80);c.quadraticCurveTo(56,80,50,66);c.fill()}
 else{[[50,40,7],[58,32,8],[68,28,8],[78,29,8],[87,34,7],[93,43,6],[46,49,6],[94,52,5],[62,38,6],[74,36,6]].forEach(([x,y,rad],i)=>{c.fillStyle=i%3===1?d.hair2:d.hair;c.beginPath();c.arc(x,y,rad,0,TAU);c.fill()});
  c.fillStyle='rgba(220,220,220,.5)';for(const[x,y]of[[56,30],[72,26],[86,32],[48,44]]){c.beginPath();c.arc(x,y,2.5,0,TAU);c.fill()}
  c.fillStyle=d.beard;c.beginPath();c.moveTo(48,62);c.quadraticCurveTo(50,92,70,94);c.quadraticCurveTo(90,92,92,62);c.quadraticCurveTo(88,78,78,77);c.quadraticCurveTo(70,74,62,77);c.quadraticCurveTo(52,78,48,62);c.fill();
  c.fillStyle='rgba(225,225,225,.35)';for(let i=0;i<10;i++){c.beginPath();c.arc(54+i*3.4,82+Math.sin(i)*4,1.4,0,TAU);c.fill()}}
 c.strokeStyle=k==='everett'?'#4a2a16':'#3a3a3a';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(56,49);c.lineTo(65,48);c.moveTo(75,48);c.lineTo(84,49);c.stroke();
 c.fillStyle='#fff';for(const s of[-1,1]){c.beginPath();c.ellipse(70+s*9,55,3.6,2.2,0,0,TAU);c.fill()}c.fillStyle='#2a2018';for(const s of[-1,1]){c.beginPath();c.arc(70+s*9,55,1.6,0,TAU);c.fill()}
 c.strokeStyle='rgba(90,50,30,.45)';c.lineWidth=1;c.beginPath();c.moveTo(70,57);c.lineTo(68,66);c.lineTo(72,67);c.stroke();c.beginPath();c.moveTo(58,42);c.lineTo(66,41);c.moveTo(74,41);c.lineTo(82,42);c.stroke();
 const mo=talk?2+2*Math.abs(Math.sin(t*11)):0;c.fillStyle='#5a2a22';c.beginPath();c.ellipse(70,73,6,1.2+mo,0,0,TAU);c.fill()}
/* ---------- cutscene backdrops (painted on the 2D canvas, no images) ---------- */
function omrFox(c,x,y,r,col){c.save();c.translate(x,y);c.fillStyle=col;c.beginPath();c.moveTo(-r,-r*.55);c.lineTo(-r*.55,-r*1.05);c.lineTo(-r*.2,-r*.45);c.lineTo(r*.2,-r*.45);c.lineTo(r*.55,-r*1.05);c.lineTo(r,-r*.55);c.lineTo(r*.75,r*.1);c.lineTo(0,r*.95);c.lineTo(-r*.75,r*.1);c.closePath();c.fill();
 c.fillStyle='rgba(0,0,0,.55)';for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.2,-r*.05);c.lineTo(s*r*.6,-r*.2);c.lineTo(s*r*.45,r*.1);c.closePath();c.fill()}c.restore()}
function omrHall2(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);
 c.fillStyle='#d8d2c6';c.fillRect(-470,-40,940,22);c.fillStyle='#efebe2';c.fillRect(-450,-250,900,215);c.fillStyle='#e2ddd2';c.fillRect(-460,-262,920,16);c.fillRect(-465,-272,930,10);
 c.fillStyle='#e8e3d8';for(let i=0;i<23;i++)c.fillRect(-455+i*40,-292,10,20);c.fillRect(-460,-296,920,6);
 for(const row of[-215,-120])for(let i=0;i<10;i++){const wx=-420+i*86;if(Math.abs(wx+20)<200)continue;c.fillStyle='#b8b0a0';c.fillRect(wx-3,row-3,46,66);c.fillStyle=(i*7+row)%5!==0?'#ffd27a':'#4a4a52';c.fillRect(wx,row,40,60);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(wx+19,row,2,60);c.fillRect(wx,row+28,40,2)}
 c.fillStyle='#f4f0e8';c.beginPath();c.moveTo(-220,-262);c.lineTo(0,-360);c.lineTo(220,-262);c.closePath();c.fill();c.strokeStyle='#cfc8ba';c.lineWidth=4;c.stroke();c.fillStyle='#e6e1d6';c.fillRect(-230,-270,460,14);
 for(let i=0;i<6;i++){const xp=-190+i*76,gr=c.createLinearGradient(xp-14,0,xp+14,0);gr.addColorStop(0,'#c9c2b4');gr.addColorStop(.5,'#ffffff');gr.addColorStop(1,'#bdb6a8');c.fillStyle=gr;c.fillRect(xp-13,-256,26,214);c.fillStyle='#e0dbd0';c.fillRect(xp-17,-260,34,8);c.fillRect(xp-17,-48,34,8)}
 c.fillStyle='#ffd27a';c.fillRect(-40,-150,80,108);c.fillStyle='#8a6a3a';c.fillRect(-36,-146,72,104);c.fillStyle='rgba(255,210,122,.6)';c.fillRect(-30,-140,60,40);
 for(let i=0;i<5;i++){c.fillStyle=i%2?'#d6d0c4':'#cdc6b8';c.fillRect(-240-i*14,-40+i*10,480+i*28,10)}c.restore()}
function omrScene(o,t){const c=cx;switch(o.bg){
 case'omDusk':{const sk=c.createLinearGradient(0,-700,0,200);sk.addColorStop(0,'#2a1f5a');sk.addColorStop(.45,'#7a4a8a');sk.addColorStop(.75,'#e88a5a');sk.addColorStop(1,'#f2b46a');c.fillStyle=sk;c.fillRect(-1200,-700,2400,1400);
  c.fillStyle='rgba(255,190,150,.25)';for(let i=0;i<6;i++){c.beginPath();c.ellipse(-900+i*330+Math.sin(t*.1+i)*20,-480+(i%3)*60,170,26,0,0,TAU);c.fill()}
  c.fillStyle='#1e2a26';for(let i=0;i<14;i++){c.beginPath();c.arc(-1150+i*175,40-(i%2)*30,90+(i*37)%50,0,TAU);c.fill()}
  omrHall2(c,0,60,1);c.fillStyle='#24402a';c.fillRect(-1200,150,2400,600);c.fillStyle='#2f5234';c.beginPath();c.ellipse(0,300,900,120,0,0,TAU);c.fill();
  for(let i=0;i<40;i++){c.fillStyle=i%2?'#a86ad0':'#d08ae0';c.beginPath();c.arc(-1100+i*56,170+(i*29)%40,9,0,TAU);c.fill()}
  for(const x of[-560,560]){c.fillStyle='#3a3a40';c.fillRect(x-4,-180,8,340);c.fillStyle='#1f4f8a';c.fillRect(x+4,-170,70,150);c.strokeStyle='#d9a640';c.lineWidth=3;c.strokeRect(x+4,-170,70,150);c.fillStyle='#d9a640';c.font='700 22px Rajdhani,sans-serif';c.textAlign='center';c.save();c.translate(x+39,-95);c.rotate(-Math.PI/2);c.fillText('SCIENCE',0,8);c.restore()}
  if(o.alarm){c.fillStyle='rgba(20,10,30,.45)';c.fillRect(-1200,-700,2400,1400);for(let i=0;i<5;i++){const x=-600+i*300+Math.sin(t+i)*40,y=-380+Math.sin(t*1.3+i)*30;c.fillStyle='#14161a';c.beginPath();c.ellipse(x,y,34,10,0,0,TAU);c.fill();c.fillStyle=Math.sin(t*9+i)>0?'#ff3d3d':'#5a1010';c.beginPath();c.arc(x,y+4,4,0,TAU);c.fill()}
   c.fillStyle='rgba(120,110,110,.35)';for(let i=0;i<8;i++){c.beginPath();c.arc(-300+i*90+Math.sin(t*.5+i)*30,-60-i*30-t*8%60,60+i*6,0,TAU);c.fill()}}break}
 case'omLib':{c.fillStyle='#1a120c';c.fillRect(-1200,-700,2400,1400);
  c.fillStyle='#1d3a6a';c.beginPath();c.moveTo(-160,200);c.lineTo(-160,-260);c.arc(0,-260,160,Math.PI,0);c.lineTo(160,200);c.closePath();c.fill();c.strokeStyle='#3a2a1a';c.lineWidth=10;c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(0,-420);c.lineTo(0,200);c.moveTo(-160,-120);c.lineTo(160,-120);c.moveTo(-160,40);c.lineTo(160,40);c.stroke();
  c.fillStyle='rgba(200,220,255,.5)';for(let i=0;i<20;i++)c.fillRect(-150+((i*67)%300),-400+((i*91)%560),2,2);
  for(const sd of[-1,1]){const x0=sd<0?-1150:220;c.fillStyle='#3a2414';c.fillRect(x0,-600,930,860);for(let r=0;r<7;r++){const y=-580+r*120;c.fillStyle='#24160c';c.fillRect(x0,y+100,930,14);for(let b=0;b<40;b++){c.fillStyle=['#7a1e2c','#1f4f6a','#5a5a2a','#8a6a3a','#2a3a5a','#6a3a1a'][(b+r)%6];c.fillRect(x0+10+b*23,y+30+(b%3)*6,14+(b*7+r*3)%10,70-(b%3)*6)}}}
  c.fillStyle='#2a1a10';c.fillRect(-1200,260,2400,500);c.strokeStyle='rgba(217,166,64,.75)';c.lineWidth=4;c.beginPath();c.ellipse(0,420,520,110,0,0,TAU);c.stroke();c.beginPath();c.ellipse(0,420,400,80,0,0,TAU);c.stroke();
  c.fillStyle='rgba(217,166,64,.8)';c.font='700 26px Cinzel,serif';c.textAlign='center';const RN=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];for(let i=0;i<12;i++){const a=i/12*TAU+t*.05;c.fillText(RN[i],Math.cos(a)*460,428+Math.sin(a)*96)}
  c.save();c.translate(-430,-60);c.strokeStyle='#d9a640';c.lineWidth=5;c.beginPath();c.ellipse(0,0,110,40,t*.3,0,TAU);c.stroke();c.beginPath();c.ellipse(0,0,80,80,-t*.2,0,TAU);c.stroke();c.fillStyle='#ffcf40';c.beginPath();c.arc(0,0,22,0,TAU);c.fill();c.fillStyle='#d9a640';c.fillRect(-6,40,12,220);c.restore();
  if(o.alarm){c.fillStyle='#16141a';c.beginPath();c.moveTo(380,330);c.lineTo(420,40);c.lineTo(540,40);c.lineTo(580,330);c.fill();c.fillStyle='#4e0e10';c.beginPath();c.moveTo(350,340);c.lineTo(420,60);c.lineTo(330,60);c.closePath();c.fill();c.fillStyle='#d9a640';c.beginPath();c.moveTo(480,-60);c.lineTo(494,-10);c.lineTo(466,-10);c.closePath();c.fill();c.fillStyle='#16141a';c.beginPath();c.arc(480,10,30,0,TAU);c.fill();c.fillStyle='#ff3a20';c.fillRect(464,6,10,4);c.fillRect(486,6,10,4)}break}
 case'omLab':{c.fillStyle='#14171c';c.fillRect(-1200,-700,2400,1400);
  for(let i=0;i<9;i++){const k=1-i/9,w=1300*k+60,h=760*k+40;c.strokeStyle=`rgba(90,110,130,${.15+.4*k})`;c.lineWidth=3;c.strokeRect(-w/2,-60-h/2,w,h);if(i%2===0){c.fillStyle=`rgba(255,240,200,${.25*k+.1})`;c.fillRect(-w*.08,-60-h/2+6,w*.16,8*k+2)}}
  c.fillStyle='#262a30';c.beginPath();c.moveTo(-1200,700);c.lineTo(-60,-40);c.lineTo(60,-40);c.lineTo(1200,700);c.fill();
  c.fillStyle='#e8b52c';for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*620,700);c.lineTo(sd*40,-40);c.lineTo(sd*50,-40);c.lineTo(sd*700,700);c.fill()}
  c.strokeStyle='#4a5560';c.lineWidth=18;for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*1200,-560);c.lineTo(sd*120,-130);c.stroke()}c.strokeStyle='#7a3a2a';c.lineWidth=10;for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*1200,-500);c.lineTo(sd*110,-110);c.stroke()}
  c.fillStyle='#3a4048';c.fillRect(-90,-140,180,170);c.strokeStyle='#d9a640';c.lineWidth=4;c.beginPath();c.arc(0,-55,52,0,TAU);c.stroke();omrFox(c,0,-55,30,'#d9a640');
  c.fillStyle=o.alarm&&Math.sin(t*8)>0?'#ff3d3d':'#6a1a1a';c.beginPath();c.arc(-140,-120,12,0,TAU);c.arc(140,-120,12,0,TAU);c.fill();
  c.fillStyle='rgba(230,220,200,.35)';for(let i=0;i<60;i++)c.fillRect(((i*131+t*14)%2000)-1000,((i*71+t*9)%1100)-550,2,2);
  if(o.alarm){c.strokeStyle='rgba(199,125,255,.8)';c.lineWidth=3;for(let i=0;i<3;i++){const x=-500+i*500;c.beginPath();for(let k=0;k<8;k++)c.lineTo(x+Math.sin(t*6+k*1.7+i)*30+k*6,-200+k*40);c.stroke()}}break}
 case'omHall':{const g0=c.createLinearGradient(0,-700,0,700);g0.addColorStop(0,'#3a2418');g0.addColorStop(1,'#120c08');c.fillStyle=g0;c.fillRect(-1200,-700,2400,1400);
  c.fillStyle='#4a4038';c.fillRect(-1100,-420,2200,560);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;for(let y=-420;y<140;y+=56){c.beginPath();c.moveTo(-1100,y);c.lineTo(1100,y);c.stroke();for(let x=-1100+((y/56)%2?0:70);x<1100;x+=140){c.beginPath();c.moveTo(x,y);c.lineTo(x,y+56);c.stroke()}}
  c.fillStyle='#5a3a26';c.beginPath();c.moveTo(-1200,-700);c.lineTo(1200,-700);c.lineTo(1200,-420);c.quadraticCurveTo(0,-640,-1200,-420);c.fill();
  c.fillStyle='#2a2a2e';c.fillRect(-1100,-330,2200,16);c.strokeStyle='#d9a640';c.lineWidth=3;for(let x=-1100;x<1100;x+=60){c.beginPath();c.moveTo(x,-330);c.lineTo(x,-380);c.stroke()}c.beginPath();c.moveTo(-1100,-380);c.lineTo(1100,-380);c.stroke();
  for(const[x,w,h]of[[-640,150,360],[-330,130,300],[0,320,420],[330,130,300],[640,150,360]]){const y0=-300;c.fillStyle='#6e1414';c.beginPath();c.moveTo(x-w/2,y0);c.lineTo(x+w/2,y0);c.lineTo(x+w/2,y0+h);c.lineTo(x,y0+h-30);c.lineTo(x-w/2,y0+h);c.closePath();c.fill();c.strokeStyle='#d9a640';c.lineWidth=3;c.stroke();const cy0=y0+h*.42,r0=w*.32;c.beginPath();c.arc(x,cy0,r0,0,TAU);c.stroke();
   if(w>200){omrFox(c,x,cy0,r0*.62,'#d9a640');c.fillStyle='#d9a640';for(let i=0;i<8;i++){const a=i/8*TAU;c.beginPath();c.arc(x+Math.cos(a)*r0*1.18,cy0+Math.sin(a)*r0*1.18,5,0,TAU);c.fill()}}
   else{c.fillStyle='#d9a640';c.beginPath();c.moveTo(x-18,cy0-24);c.lineTo(x+18,cy0-24);c.lineTo(x,cy0);c.closePath();c.fill();c.beginPath();c.moveTo(x-18,cy0+24);c.lineTo(x+18,cy0+24);c.lineTo(x,cy0);c.closePath();c.fill()}}
  c.fillStyle='#2a1e16';c.fillRect(-1200,140,2400,600);
  c.fillStyle='#3a2414';c.fillRect(-520,250,300,60);c.fillStyle='rgba(180,220,255,.15)';c.fillRect(-510,110,280,140);c.strokeStyle='rgba(220,240,255,.5)';c.lineWidth=2;c.strokeRect(-510,110,280,140);omrHall2(c,-370,236,.26);
  for(const x of[-900,900]){c.fillStyle='#3a3030';c.fillRect(x-20,60,40,90);const fg=c.createRadialGradient(x,40,4,x,40,90);fg.addColorStop(0,'rgba(255,200,90,.9)');fg.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=fg;c.beginPath();c.arc(x,40+Math.sin(t*9+x)*3,90,0,TAU);c.fill()}
  c.fillStyle='#4e0e10';c.beginPath();c.moveTo(100,330);c.lineTo(150,90);c.lineTo(250,90);c.lineTo(300,330);c.fill();c.fillStyle='#16141a';rr(c,165,60,70,190,20);c.fill();c.fillStyle='#d9a640';c.beginPath();c.moveTo(200,-20);c.lineTo(212,30);c.lineTo(188,30);c.closePath();c.fill();
  c.fillStyle='#16141a';c.beginPath();c.arc(200,40,24,0,TAU);c.fill();c.fillStyle='#ff3a20';c.fillRect(188,36,8,3);c.fillRect(204,36,8,3);break}
 case'omEvac':{const sk=c.createLinearGradient(0,-700,0,200);sk.addColorStop(0,'#1a2a5a');sk.addColorStop(.6,'#c06a5a');sk.addColorStop(1,'#f2c27a');c.fillStyle=sk;c.fillRect(-1200,-700,2400,1400);
  omrHall2(c,560,-40,.42);c.fillStyle='#1c2420';for(let i=0;i<10;i++){if(i>=6&&i<=8)continue;c.beginPath();c.arc(-1100+i*240,-40,110,0,TAU);c.fill()}c.fillStyle='#2a2a2e';c.fillRect(-1200,0,2400,700);
  c.fillStyle='#3a3a40';c.beginPath();c.moveTo(-700,260);c.lineTo(-700,40);c.quadraticCurveTo(-520,-60,-340,40);c.lineTo(-340,260);c.fill();c.fillStyle='#0a0a0c';c.beginPath();c.moveTo(-660,260);c.lineTo(-660,60);c.quadraticCurveTo(-520,-20,-380,60);c.lineTo(-380,260);c.fill();
  for(const x of[-40,330]){c.fillStyle='#d8dce2';rr(c,x,120,260,120,14);c.fill();c.fillStyle='#2a3a4a';c.fillRect(x+170,138,70,44);c.fillStyle='#14161a';c.beginPath();c.arc(x+50,245,26,0,TAU);c.arc(x+210,245,26,0,TAU);c.fill();const on=Math.sin(t*7+x)>0;c.fillStyle=on?'#ff3d3d':'#3d7bff';c.fillRect(x+90,108,30,12);c.fillStyle=on?'#3d7bff':'#ff3d3d';c.fillRect(x+130,108,30,12);
   const lg=c.createRadialGradient(x+125,114,4,x+125,114,160);lg.addColorStop(0,on?'rgba(255,80,80,.3)':'rgba(80,120,255,.3)');lg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=lg;c.beginPath();c.arc(x+125,114,160,0,TAU);c.fill()}
  drawSharkman(c,-560,250,.8,t);for(const[x,col,sh]of[[-440,'#3b3c42','#7a1e2c'],[-385,'#5f5c35','#1f6f6a']]){c.fillStyle=col;rr(c,x-14,170,28,70,8);c.fill();c.fillStyle=sh;c.fillRect(x-4,174,8,22);c.fillStyle='#d9a682';c.beginPath();c.arc(x,160,12,0,TAU);c.fill()}break}
 case'omHolo':{c.fillStyle='#071722';c.fillRect(-1200,-700,2400,1400);
  for(let i=0;i<5;i++){const x=-760+i*380;c.fillStyle='#10283a';c.fillRect(x-150,150,300,160);c.fillStyle='rgba(63,240,255,.35)';c.fillRect(x-130,170,260,90);c.strokeStyle='rgba(63,240,255,.8)';c.lineWidth=2;c.beginPath();for(let k=0;k<26;k++)c.lineTo(x-125+k*10,215+Math.sin(t*3+k*.7+i)*24);c.stroke()}
  const gr=c.createLinearGradient(0,330,0,-360);gr.addColorStop(0,'rgba(63,200,255,.35)');gr.addColorStop(1,'rgba(63,200,255,0)');c.fillStyle=gr;c.beginPath();c.moveTo(-60,330);c.lineTo(60,330);c.lineTo(300,-360);c.lineTo(-300,-360);c.closePath();c.fill();
  c.save();c.globalAlpha=.6+.15*Math.sin(t*13);omrFox(c,0,-120,150,'rgba(120,230,255,.45)');c.strokeStyle='rgba(127,230,255,.12)';c.lineWidth=2;c.beginPath();for(let y=-300;y<120;y+=10){c.moveTo(-200,y);c.lineTo(200,y)}c.stroke();c.restore();
  c.fillStyle='#0c1c28';c.beginPath();c.ellipse(0,330,120,26,0,0,TAU);c.fill();break}}}

