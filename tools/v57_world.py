#!/usr/bin/env python3
"""v57: The Great Sphinx (new Africa mission after the Great Pyramid, Pharaoh's guards in both Egypt missions) and
Christ the Redeemer over Copacabana (new Brazil mission: clear Koko's crew, collect the history pieces, then win a
2 v 2 beach footvolley match against Brazilian players, first to 5)."""
import sys, os, re
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
HERE = os.path.dirname(os.path.abspath(__file__))
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)

rep("/* darker inside: hemisphere + sun fade", open(os.path.join(HERE, 'v57_three.js'), encoding='utf-8').read() + "\n/* darker inside: hemisphere + sun fade")

# ---- a beach act for Rio (clone of the coast with palms), sky and ground tables
a = s.find('ACTS.push('); b = s.find(');', a) + 2
s = s[:b] + "\nACTS.push(Object.assign({},ACTS[12],{name:\"Copacabana\",tree:'palm',treeP:.2,veg:['#6a9a4a','#4a7a3a']}));" + s[b:]
rep("const ACT_GTX=['grass','redsand','snow','ash','forest','redsand','grass','sand','savanna','sand','grass','savanna','sand','forest','savanna','redsand','grass','savanna','snow','snow'];",
    "const ACT_GTX=['grass','redsand','snow','ash','forest','redsand','grass','sand','savanna','sand','grass','savanna','sand','forest','savanna','redsand','grass','savanna','snow','snow','sand'];")
rep("const ACT_SKY=['alpine','canyon','arctic','storm','jungle','canyon','alpine','dunes','savanna','dunes','country','med','country','alpine','med','canyon','country','savanna','arctic','aurora'];",
    "const ACT_SKY=['alpine','canyon','arctic','storm','jungle','canyon','alpine','dunes','savanna','dunes','country','med','country','alpine','med','canyon','country','savanna','arctic','aurora','jungle'];")

# ---- Pharaoh's guards
rep("case'trooper':{if(e.skin==='guardian'){v3Guardian(g,r);break}", "case'trooper':{if(e.skin==='guardian'){v3Guardian(g,r);break}if(e.skin==='pharaoh'){v3PharaohGuard(g,r);break}")
rep("if(e.skin==='guardian'){guardian2D(c,e,t,fl);break}", "if(e.skin==='guardian'){guardian2D(c,e,t,fl);break}if(e.skin==='pharaoh'){pharaoh2D(c,e,t,fl);break}")
rep("{col:e.skin==='guardian'?'#9be36a':'#ff5a7a'}", "{col:e.skin==='guardian'?'#9be36a':e.skin==='pharaoh'?'#ffcf5a':'#ff5a7a'}")
rep("name:'The Great Pyramid',kind:'Mission',w:3000,h:5600,seed:4101,reward:340,sp:'camel',interior:'khufu',",
    "name:'The Great Pyramid',kind:'Mission',w:3000,h:5600,seed:4101,reward:340,sp:'camel',interior:'khufu',skin:{trooper:'pharaoh'},")
rep('win:[["LENA","Khufu\'s pyramid has stood for 4,500 years. It will outlast Koko too."]]}},',
    'win:[["LENA","Khufu\'s pyramid has stood for 4,500 years. It will outlast Koko too."],["MIRA","Koko\'s raiders were spotted down the plateau, at the Great Sphinx."]]}},')

AF5 = r''' {id:'af5',cont:'af',act:7,lm:'sphinx',pin:'sphinx',site:'Giza, Egypt',era:'c. 1400 BCE',name:'The Great Sphinx',kind:'Mission',w:3600,h:4600,seed:4505,reward:360,skin:{trooper:'pharaoh'},lmPos:[.5,.38],
  brief:"Lena's chrono-scanner slipped back to about 1400 BCE, when Pharaoh Thutmose IV had the sand cleared from around the Great Sphinx. Koko's raiders followed the signal to steal the stone tablet between its paws, and Pharaoh's guards think you are one of them. Get past the guards, wreck the raiders' drills, recover the history pieces and reach the Dream Stele.",
  hist:["The Great Sphinx is about 73 m long and 20 m high. It was carved out of the limestone bedrock of the Giza plateau, most likely for the pharaoh Khafre around 2500 BCE.","Between its paws stands the Dream Stele, set up by Thutmose IV around 1400 BCE. It tells how the Sphinx came to him in a dream and asked him to clear away the sand that buried it.","The Sphinx's nose is missing. Drawings from the 1700s already show it without one, so the story that Napoleon's soldiers shot it off is a myth."],
  stages:[[{t:'kill',n:8,label:"Get past Pharaoh's guards"},{t:'intel',n:2,ids:['waf5a','waf5b'],label:"Recover the history pieces"}],[{t:'destroy',n:2,kind:'relay',label:"Wreck the raiders' sand drills"}],[{t:'extract',at:[1800,2950],label:"Reach the Dream Stele between the paws"}]],
  spawn:{trooper:10,drone:3,turret:1,mine:3},
  radio:{start:[["LENA","Egypt, about 1400 BCE. The Sphinx was already more than a thousand years old. Pharaoh's guards protect it, and to them you are a raider."],["ARI","Darts only stun. Nobody gets hurt."]],s1:[["MIRA","Guards are scattering. Koko's raiders set up drills to cut the stele free. Wreck them!"]],s2:[["LENA","The Dream Stele is between the paws. Get to it before Koko's men come back."]],win:[["LENA","The stele stays where Thutmose put it. The guards let us go."],["MIRA","Koko's poachers just moved south, to the Serengeti."]]}},
'''
rep("\n {id:'af2',cont:'af'", "\n" + AF5.rstrip('\n') + "\n {id:'af2',cont:'af'")

SA5 = r''' {id:'sa5',cont:'sa',act:20,lm:'cristo',pin:'rio',site:'Rio de Janeiro, Brazil',era:'1931',name:'Christ the Redeemer',kind:'Mission',w:3400,h:3000,seed:3505,reward:320,lmPos:[.5,.5],
  brief:"Koko's crew is unloading looted artifacts on Copacabana Beach, right under Christ the Redeemer. Clear them off the beach and collect the history pieces. Then the local footvolley champions want a match before they help: beat them, first to 5, and they will tell you where Koko's cargo plane is heading.",
  hist:["Christ the Redeemer was completed in 1931. The statue is 30 m tall, stands on an 8 m pedestal on top of Corcovado mountain, and its arms span 28 m.","It is made of reinforced concrete covered with thousands of small triangular tiles of soapstone.","Footvolley was invented on the beaches of Rio de Janeiro in 1965. It is played like beach volleyball, but without using the hands."],
  stages:[[{t:'kill',n:10,label:"Drive Koko's crew off the beach"},{t:'intel',n:3,ids:['wsa5a','wsa5b','wsa5c'],label:"Collect the history pieces"}],[{t:'footvolley',n:1,label:'Win the footvolley match (first to 5)'}]],
  spawn:{trooper:8,drone:3,mine:2},
  radio:{start:[["LENA","Rio de Janeiro. Look up: Christ the Redeemer, 700 m above the city on Corcovado."],["MIRA","Koko's crew is on the beach. Clear them out first."]],s1:[["MIRA","Beach is clear! The footvolley champions say they talk only to winners. Two against two, first to 5. Tico plays with you."]],win:[["LENA","What a match! The champions say Koko's cargo plane flies to an airstrip in the Nazca Desert."],["MIRA","Nazca it is."]]}},
'''
rep("\n {id:'sa2',cont:'sa'", "\n" + SA5.rstrip('\n') + "\n {id:'sa2',cont:'sa'")
rep('["LENA","The Wardens\' elder lowered his blowgun. He says Koko\'s looters left this behind: a cargo list for an airstrip at Nazca."],["MIRA","Then Nazca is our next stop."]',
    '["LENA","The Wardens\' elder lowered his blowgun. He says Koko\'s looters left this behind: a shipping list for Rio de Janeiro."],["MIRA","Then Rio is our next stop."]')
rep('"angkor":[779.5,217.9],', '"angkor":[779.5,217.9],"sphinx":[584.2,168.4],"rio":[390.9,332.7],')
rep("WINTEL={\n", r'''WINTEL={
 waf5a:["History Piece · Carved From the Plateau","The Sphinx was not built from blocks. Workers carved it out of the bedrock and used the stone they removed to build a temple right in front of it."],
 waf5b:["History Piece · Buried in Sand","Desert sand has buried the Sphinx up to its shoulders many times. It was fully dug out only in the 1920s and 1930s."],
 wsa5a:["History Piece · Corcovado","Corcovado, the mountain under Christ the Redeemer, is about 710 m high and covered by Tijuca Forest, one of the largest forests inside a city anywhere in the world."],
 wsa5b:["History Piece · The Wave Pavement","Copacabana's promenade is paved with small black and white stones in a wave pattern, a Portuguese tradition. In 1970 the landscape architect Roberto Burle Marx redesigned the whole avenue."],
 wsa5c:["History Piece · Sugarloaf","Sugarloaf Mountain rises 396 m straight out of Guanabara Bay. Its cable car opened in 1912."],
''')

# ---- landmarks: 2D sprites + solids, 3D builders
LMS = r''' sphinx:{w:1400,h:4200,clear:1.0,solids(){const s=[];for(let z=-1700;z<=400;z+=160)s.push([0,z,430]);for(let z=500;z<=1500;z+=110){s.push([-280,z,122]);s.push([280,z,122])}s.push([0,1305,36]);for(let x=-540;x<=540;x+=70){if(Math.abs(x)<150)continue;s.push([x,1850,40])}for(let z=1900;z<=2160;z+=70){s.push([-530,z,40]);s.push([530,z,40])}return s},
  draw(x,r){x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(40,-200,470,1900,0,0,TAU);x.fill();x.fillStyle='#cfae7a';x.beginPath();x.ellipse(0,-640,420,1180,0,0,TAU);x.fill();x.beginPath();x.ellipse(0,380,440,380,0,0,TAU);x.fill();
   for(const s of[-1,1]){x.fillRect(s*280-110,450,220,1000);x.beginPath();x.ellipse(s*280,1440,118,100,0,0,TAU);x.fill()}x.fillStyle='#b9975f';x.beginPath();x.ellipse(0,520,230,200,0,0,TAU);x.fill();x.fillStyle='#d9a630';for(let i=0;i<9;i++){x.fillStyle=i%2?'#bfa070':'#d8b886';x.fillRect(-230+i*51,380,51,240)}
   x.fillStyle='#a8786a';x.fillRect(-130,1290,260,32);x.fillStyle='#c4a676';x.fillRect(-560,1820,420,60);x.fillRect(140,1820,420,60);x.fillRect(-560,1820,60,360);x.fillRect(500,1820,60,360)}},
 cristo:{w:3000,h:2400,clear:0,sea:'bottom',
  draw(x,r){x.fillStyle='#1c1c1e';for(let i=-1500;i<1500;i+=60){x.beginPath();x.arc(i,-1200+Math.sin(i*.02)*20,20,0,Math.PI);x.fill()}}},
'''
rep(" angkor:{w:1180,h:1180,clear:1.0,", LMS.lstrip('\n') + " angkor:{w:1180,h:1180,clear:1.0,")
rep("  case'jtemple':{", "  case'sphinx':{v3Sphinx(g,sc,B,X,Z);break}\n  case'cristo':{v3Cristo(g,sc,B);break}\n  case'jtemple':{")

# ---- footvolley wiring
rep("  if(o.t==='survive'){g.survT=o.n;g.waveT=1}", "  if(o.t==='survive'){g.survT=o.n;g.waveT=1}\n  if(o.t==='footvolley')fvSetup(g,o);")
rep("if(g.L.carve&&g.L.carve.def.puzzle)guard('puzzle',()=>puzzleTick(g,dt));", "if(g.fv)guard('fv',()=>fvTick(g,dt));if(g.L.carve&&g.L.carve.def.puzzle)guard('puzzle',()=>puzzleTick(g,dt));")
rep("const wantFire=!g.inStealth&&(", "const wantFire=!g.inStealth&&!g.fv&&(")
rep("const ol=g.objs.map(o=>{let s=o.label||'';", "const ol=g.objs.map(o=>{let s=o.label||'';if(o.t==='footvolley')s=fvLabel(g);")
rep(" for(const c of g.cages){if(!vis(c.x,c.y,50))continue;\n", " if(g.fv)fvDraw2D(g,t);\n for(const c of g.cages){if(!vis(c.x,c.y,50))continue;\n")
rep("{const C=g.L.carve,Z=C&&C.def.puzzle;if(Z){const K=g.pzk", "if(g.fv)guard('fv3',()=>v3FvFrame(g,get,DT,t));\n {const C=g.L.carve,Z=C&&C.def.puzzle;if(Z){const K=g.pzk")
rep(" if(d.clear){const hw=d.w/2*d.clear+40", " if(m.lm==='cristo'){const c=fvCourt(L);L.rocks=L.rocks.filter(k=>k.inv||Math.abs(k.x-c.cx)>c.W/2+160+k.r||Math.abs(k.y-c.cy)>c.H/2+160+k.r);L.kelp=L.kelp.filter(k=>Math.abs(k.x-c.cx)>c.W/2+120||Math.abs(k.y-c.cy)>c.H/2+120);L.rocks=L.rocks.filter(k=>k.inv||(k.y>520&&rockMeta(L,k).tree));L.kelp=[]}\n if(d.clear){const hw=d.w/2*d.clear+40")
open(p, 'w', encoding='utf-8').write(s); print('v57 ok')
