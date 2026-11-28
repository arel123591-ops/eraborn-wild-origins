#!/usr/bin/env python3
"""v58: realistic Great Sphinx (sculpted mesh from assets/sphinx.bin), new collision footprint and enclosure walls."""
import sys, os
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)
js = open(os.path.join(os.path.dirname(__file__), 'v58_sphinx.js'), encoding='utf-8').read()
rep("function v3Sphinx(g,sc,B,X,Z){const T=THREE,lm=g.L.lm;", js + "\n/* fallback if assets/sphinx.bin cannot load: the older block-built Sphinx */\nfunction v3SphinxBlocks(g,sc,B,X,Z,only){const T=THREE,lm=g.L.lm;")
rep("grp.scale.set(1,.75,.9);sc.add(grp);\n", "grp.scale.set(1,.75,.9);sc.add(grp);if(only)return;\n")
OLD_SOL = "solids(){const s=[];for(let z=-1700;z<=400;z+=160)s.push([0,z,430]);for(let z=500;z<=1500;z+=110){s.push([-280,z,122]);s.push([280,z,122])}s.push([0,1305,36]);"
NEW_SOL = ("solids(){const s=[];for(let z=-1680;z<=560;z+=120)s.push([0,z,z<-1550?230:300]);for(let z=-1560;z<=-900;z+=110){s.push([-300,z,128]);s.push([300,z,128])}"
           "for(let z=-900;z<=-500;z+=80){s.push([-365,z,62]);s.push([365,z,62])}for(let z=620;z<=1500;z+=90){s.push([-207,z,96]);s.push([207,z,96])}s.push([0,690,62]);"
           "for(let z=-1960;z<=680;z+=80){s.push([-700,z,62]);s.push([700,z,62])}for(let x=-640;x<=640;x+=80)s.push([x,-2040,62]);")
rep(OLD_SOL, NEW_SOL)
OLD_DRAW = "draw(x,r){x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(40,-200,470,1900,0,0,TAU);x.fill();x.fillStyle='#cfae7a';x.beginPath();x.ellipse(0,-640,420,1180,0,0,TAU);x.fill();x.beginPath();x.ellipse(0,380,440,380,0,0,TAU);x.fill();\n   for(const s of[-1,1]){x.fillRect(s*280-110,450,220,1000);x.beginPath();x.ellipse(s*280,1440,118,100,0,0,TAU);x.fill()}x.fillStyle='#b9975f';x.beginPath();x.ellipse(0,520,230,200,0,0,TAU);x.fill();x.fillStyle='#d9a630';for(let i=0;i<9;i++){x.fillStyle=i%2?'#bfa070':'#d8b886';x.fillRect(-230+i*51,380,51,240)}\n   x.fillStyle='#a8786a';x.fillRect(-130,1290,260,32);"
NEW_DRAW = ("draw(x,r){x.fillStyle='#b89668';x.fillRect(-760,-2100,120,2800);x.fillRect(640,-2100,120,2800);x.fillRect(-760,-2100,1520,120);"
            "x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(40,-560,360,1300,0,0,TAU);x.fill();x.fillStyle='#cfae7a';x.beginPath();x.ellipse(0,-560,310,1220,0,0,TAU);x.fill();for(const s of[-1,1]){x.beginPath();x.ellipse(s*300,-1240,135,390,0,0,TAU);x.fill();x.fillRect(s*365-65,-920,130,430)}\n"
            "   for(const s of[-1,1]){x.fillRect(s*207-95,560,190,960)}x.fillStyle='#b9975f';x.beginPath();x.ellipse(0,620,200,150,0,0,TAU);x.fill();for(let i=0;i<9;i++){x.fillStyle=i%2?'#bfa070':'#d8b886';x.fillRect(-180+i*40,560,40,130)}\n"
            "   x.fillStyle='#a8786a';x.fillRect(-55,675,110,30);")
rep(OLD_DRAW, NEW_DRAW)
open(p, 'w', encoding='utf-8').write(s); print('v58 ok')
