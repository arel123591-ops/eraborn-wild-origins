/* ================= landmarks ================= */
function lmShadowPoly(x,pts,dx,dy,a){x.fillStyle=`rgba(0,0,0,${a||.32})`;x.beginPath();pts.forEach(([px,py],i)=>i?x.lineTo(px+dx,py+dy):x.moveTo(px+dx,py+dy));x.closePath();x.fill()}
function stoneTex(x,w,h,r,n,cols){for(let i=0;i<n;i++){x.fillStyle=cols[Math.floor(r()*cols.length)];x.fillRect((r()-.5)*w,(r()-.5)*h,1+r()*2.5,1+r()*2.5)}}
const LM={
 giza:{w:1500,h:1150,clear:1.0,solids(){const s=[];const sq=(cx0,cy0,side)=>{const q=side/4;for(const ix of[-1,1])for(const iy of[-1,1])s.push([cx0+ix*q,cy0+iy*q,q*1.12]);s.push([cx0,cy0,side*.3])};sq(330,-300,400);sq(-80,40,370);sq(-460,380,180);return s},
  draw(x,r){const pyr=(cx0,cy0,side,h,tone)=>{const s2=side/2,ap=[cx0,cy0];const sh=h*.9;lmShadowPoly(x,[[cx0-s2,cy0+s2],[cx0+s2,cy0+s2],[cx0+s2,cy0-s2],[cx0+sh*.6,cy0+sh*.75]],0,0,.34);x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.moveTo(cx0+s2,cy0-s2);x.lineTo(cx0+s2+sh*.62,cy0+sh*.7);x.lineTo(cx0-s2+sh*.62,cy0+s2+sh*.7);x.lineTo(cx0-s2,cy0+s2);x.closePath();x.fill();
   const faces=[[[cx0-s2,cy0-s2],[cx0+s2,cy0-s2],tone[0]],[[cx0+s2,cy0-s2],[cx0+s2,cy0+s2],tone[3]],[[cx0+s2,cy0+s2],[cx0-s2,cy0+s2],tone[2]],[[cx0-s2,cy0+s2],[cx0-s2,cy0-s2],tone[1]]];
   for(const[a,b,col]of faces){x.fillStyle=col;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(ap[0],ap[1]);x.closePath();x.fill();x.save();x.clip();x.strokeStyle='rgba(0,0,0,.09)';x.lineWidth=1;for(let k=1;k<26;k++){const t=k/26;x.beginPath();x.moveTo(a[0]+(ap[0]-a[0])*t,a[1]+(ap[1]-a[1])*t);x.lineTo(b[0]+(ap[0]-b[0])*t,b[1]+(ap[1]-b[1])*t);x.stroke()}stoneTex(x,side*2,side*2,r,500,['rgba(255,255,255,.08)','rgba(0,0,0,.1)']);x.restore()}
   x.strokeStyle='rgba(60,40,20,.35)';x.lineWidth=1.5;x.beginPath();x.moveTo(cx0-s2,cy0-s2);x.lineTo(cx0+s2,cy0+s2);x.moveTo(cx0+s2,cy0-s2);x.lineTo(cx0-s2,cy0+s2);x.stroke()};
   const T=['#ecd4a4','#f6e2b8','#b8945e','#9a7848'];
   x.fillStyle='rgba(180,140,90,.25)';x.fillRect(-640,-560,1320,1060);
   for(let i=0;i<14;i++){const mx=520+(i%5)*44-60,my=-560+Math.floor(i/5)*44+20;x.fillStyle='#c8a878';x.fillRect(mx,my,26,18);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(mx+26,my+4,8,18)}
   pyr(-460,380,180,110,T);pyr(-80,40,370,230,T);x.fillStyle='#f4ead6';x.beginPath();x.moveTo(-80,40);for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.lineTo(-80+a*30,40+b*30);x.closePath();x.globalAlpha=.6;x.fill();x.globalAlpha=1;pyr(330,-300,400,250,T);
   for(const[qx,qy]of[[560,-60],[600,-150],[600,40]]){pyr(qx,qy,60,40,T)}
   x.fillStyle='#a88a5a';x.fillRect(210,120,6,140);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(150,140,200,90);
   x.save();x.translate(280,170);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(14,16,90,26,0,0,TAU);x.fill();const sg=x.createLinearGradient(0,-24,0,24);sg.addColorStop(0,'#e8cc98');sg.addColorStop(1,'#a8844e');x.fillStyle=sg;x.beginPath();x.moveTo(-80,-16);x.quadraticCurveTo(-96,0,-80,16);x.lineTo(30,20);x.lineTo(30,-20);x.closePath();x.fill();x.fillStyle='#c8aa76';x.fillRect(30,-16,46,9);x.fillRect(30,7,46,9);x.fillStyle='#d8bc88';x.beginPath();x.ellipse(32,0,18,17,0,0,TAU);x.fill();x.strokeStyle='#8a6a3a';x.lineWidth=1.4;for(let k=-3;k<=3;k++){x.beginPath();x.moveTo(20,k*4.5);x.lineTo(14,k*6);x.stroke()}x.fillStyle='#b8946a';x.beginPath();x.ellipse(44,0,8,8,0,0,TAU);x.fill();x.restore()}},
 colosseum:{w:10100,h:8650,clear:1.0,rs:.22,init:(L,lm)=>colInit(L,lm),draw(x,r){colDraw2D(x,r)}},
 stonehenge:{w:820,h:820,clear:1.0,solids(){const s=[];for(let i=0;i<30;i++){const a=i/30*TAU;if([2,5,9,13,18,21,24,27].includes(i))continue;s.push([Math.cos(a)*110,Math.sin(a)*110,11])}for(const[a,d]of[[-2.4,62],[-1.6,70],[-.8,72],[.1,70],[.9,62]].map(([a,d])=>[a+Math.PI*1.2,d]))s.push([Math.cos(a)*d,Math.sin(a)*d,15]);s.push([240,-160,12]);return s},
  draw(x,r){x.strokeStyle='rgba(60,80,40,.45)';x.lineWidth=16;x.beginPath();x.arc(0,0,330,0,TAU);x.stroke();x.strokeStyle='rgba(220,230,200,.25)';x.lineWidth=6;x.beginPath();x.arc(0,0,350,0,TAU);x.stroke();
   x.fillStyle='rgba(120,140,80,.25)';x.beginPath();x.moveTo(170,-150);x.lineTo(400,-400);x.lineTo(440,-360);x.lineTo(210,-110);x.closePath();x.fill();
   const stone=(px,py,w,h,a,col)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='rgba(0,0,0,.28)';x.save();x.rotate(-a);x.fillRect(-w/2+4,-h/2+6,w+6,h+6);x.restore();const g=x.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.beginPath();x.moveTo(-w/2+2,-h/2);x.lineTo(w/2-1,-h/2+1);x.lineTo(w/2,h/2-2);x.lineTo(-w/2+1,h/2);x.closePath();x.fill();x.fillStyle='rgba(150,170,110,.18)';x.fillRect(-w/2+2,-h/2+2,w*.4,h*.3);stoneTex(x,w,h,r,20,['rgba(0,0,0,.15)','rgba(255,255,255,.15)']);x.restore()};
   const S=['#e2ded0','#9a988c'],B=['#8a98a0','#5a6670'];
   for(let i=0;i<20;i++){const a=i/20*TAU+.1;if(i%4===1)continue;stone(Math.cos(a)*88,Math.sin(a)*88,8,8,a,B)}
   for(let i=0;i<30;i++){const a=i/30*TAU;if([2,5,9,13,18,21,24,27].includes(i)){if(i%2)stone(Math.cos(a)*126,Math.sin(a)*126,22,9,a+.6,S);continue}stone(Math.cos(a)*110,Math.sin(a)*110,13,22,a+Math.PI/2,S)}
   x.strokeStyle='#b8b4a4';x.lineWidth=10;x.lineCap='butt';for(let i=0;i<30;i++){if(![0,1,6,7,8,14,15,16,28,29].includes(i))continue;const a0=i/30*TAU,a1=(i+1)/30*TAU;x.beginPath();x.arc(0,0,110,a0+.02,a1-.02);x.stroke()}
   x.strokeStyle='rgba(255,255,255,.25)';x.lineWidth=2;x.beginPath();x.arc(0,0,114,0,TAU*.27);x.stroke();
   const tri=[[-2.4,62],[-1.6,70],[-.8,72],[.1,70],[.9,62]];tri.forEach(([a,d],k)=>{a+=Math.PI*1.2;const px=Math.cos(a)*d,py=Math.sin(a)*d;stone(px,py,30,14,a+Math.PI/2,S);if(k!==2)stone(px+3,py+3,34,11,a+Math.PI/2,['#d6d2c2','#9a988a'])});
   stone(-10,8,24,7,.4,['#6a6a72','#3a3a42']);stone(240,-160,18,16,.3,S);stone(170,-120,9,26,.8,S)}},
 greatwall:{full:true,clear:0,solids(){return[]}},
 terracotta:{w:900,h:420,clear:1.08,solids(){const s=[];for(let ix=-4;ix<=4;ix++)for(let iy=-1;iy<=1;iy++)s.push([ix*96,iy*108,62]);return s},
  draw(x,r){const W2=430,H2=190;x.fillStyle='#d8c4a0';x.fillRect(-W2-30,-H2-30,W2*2+60,H2*2+60);x.strokeStyle='#8a6a42';x.lineWidth=4;x.strokeRect(-W2-30,-H2-30,W2*2+60,H2*2+60);
   x.fillStyle='#6a5034';x.fillRect(-W2,-H2,W2*2,H2*2);x.fillStyle='rgba(0,0,0,.45)';x.fillRect(-W2,-H2,W2*2,22);x.fillRect(-W2,-H2,18,H2*2);
   const rows=9,rh=H2*2/rows;for(let k=0;k<=rows;k++){const y=-H2+k*rh;x.fillStyle='#9a7a52';x.fillRect(-W2+70,y-5,W2*2-90,10);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-W2+70,y+5,W2*2-90,4)}
   for(let k=0;k<rows;k++){const y=-H2+k*rh+rh/2;for(let i=0;i<34;i++){const px=-W2+90+i*23+(k%2)*6,py=y+(r()-.5)*3;if(r()<.08)continue;x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(px+3,py+3.5,7.5,4.5,0,0,TAU);x.fill();const tc=['#9a8470','#8a7462','#a08a74'][i%3];x.fillStyle=tc;x.beginPath();x.ellipse(px,py,7.5,4.2,0,0,TAU);x.fill();x.strokeStyle='rgba(60,45,35,.55)';x.lineWidth=.7;x.beginPath();x.moveTo(px-5,py-2);x.lineTo(px-5,py+2);x.moveTo(px-2,py-3);x.lineTo(px-2,py+3);x.moveTo(px+4,py-3);x.lineTo(px+4,py+3);x.stroke();x.fillStyle='#7a6656';x.beginPath();x.arc(px+.8,py,3.4,0,TAU);x.fill();x.fillStyle='#b09a84';x.beginPath();x.arc(px+.2,py-.8,2,0,TAU);x.fill();x.fillStyle='#5a4a3c';x.beginPath();x.arc(px-1.6,py+1.6,1.5,0,TAU);x.fill()}}
   for(let k=0;k<4;k++){const py=-H2+30+k*rh*2.2;x.fillStyle='#7a6450';for(let h2=0;h2<4;h2++){x.beginPath();x.ellipse(-W2+30+h2*8,py+h2*7-10,12,4,0,0,TAU);x.fill()}x.fillStyle='#5a4a3a';x.fillRect(-W2+48,py-14,10,30)}
   x.fillStyle='#b89a6a';x.fillRect(-W2-30,-14,W2*2+60,28);x.strokeStyle='#8a6a42';x.lineWidth=2;for(let i=0;i<60;i++){x.beginPath();x.moveTo(-W2-30+i*15,-14);x.lineTo(-W2-30+i*15,14);x.stroke()}x.fillStyle='rgba(0,0,0,.3)';x.fillRect(-W2-30,14,W2*2+60,6)}},
 jtemple:{w:1000,h:1260,clear:1.05,solids(){return[]},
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
 sphinx:{w:1400,h:4200,clear:1.0,solids(){const s=[];for(let z=-1680;z<=560;z+=120)s.push([0,z,z<-1550?230:300]);for(let z=-1560;z<=-900;z+=110){s.push([-300,z,128]);s.push([300,z,128])}for(let z=-900;z<=-500;z+=80){s.push([-365,z,62]);s.push([365,z,62])}for(let z=620;z<=1500;z+=90){s.push([-207,z,96]);s.push([207,z,96])}s.push([0,690,62]);for(let z=-1960;z<=680;z+=80){s.push([-700,z,62]);s.push([700,z,62])}for(let x=-640;x<=640;x+=80)s.push([x,-2040,62]);for(let x=-540;x<=540;x+=70){if(Math.abs(x)<150)continue;s.push([x,1850,40])}for(let z=1900;z<=2160;z+=70){s.push([-530,z,40]);s.push([530,z,40])}return s},
  draw(x,r){x.fillStyle='#b89668';x.fillRect(-760,-2100,120,2800);x.fillRect(640,-2100,120,2800);x.fillRect(-760,-2100,1520,120);x.fillStyle='rgba(0,0,0,.28)';x.beginPath();x.ellipse(40,-560,360,1300,0,0,TAU);x.fill();x.fillStyle='#cfae7a';x.beginPath();x.ellipse(0,-560,310,1220,0,0,TAU);x.fill();for(const s of[-1,1]){x.beginPath();x.ellipse(s*300,-1240,135,390,0,0,TAU);x.fill();x.fillRect(s*365-65,-920,130,430)}
   for(const s of[-1,1]){x.fillRect(s*207-95,560,190,960)}x.fillStyle='#b9975f';x.beginPath();x.ellipse(0,620,200,150,0,0,TAU);x.fill();for(let i=0;i<9;i++){x.fillStyle=i%2?'#bfa070':'#d8b886';x.fillRect(-180+i*40,560,40,130)}
   x.fillStyle='#a8786a';x.fillRect(-55,675,110,30);x.fillStyle='#c4a676';x.fillRect(-560,1820,420,60);x.fillRect(140,1820,420,60);x.fillRect(-560,1820,60,360);x.fillRect(500,1820,60,360)}},
 cristo:{w:3000,h:2400,clear:0,sea:'bottom',
  draw(x,r){x.fillStyle='#1c1c1e';for(let i=-1500;i<1500;i+=60){x.beginPath();x.arc(i,-1200+Math.sin(i*.02)*20,20,0,Math.PI);x.fill()}}},
 angkor:{w:1180,h:1180,clear:1.0,solids(){const s=[];for(let k=-520;k<=520;k+=58){for(const[px,py]of[[k,-520],[k,520],[-520,k],[520,k]]){if(px<0&&Math.abs(py)<70)continue;s.push([px,py,44,1])}}return s},
  draw(x,r){const M2=560;x.fillStyle='#2a5a6a';x.fillRect(-M2,-M2,M2*2,M2*2);const wg=x.createLinearGradient(-M2,-M2,M2,M2);wg.addColorStop(0,'rgba(120,200,220,.25)');wg.addColorStop(1,'rgba(0,30,40,.3)');x.fillStyle=wg;x.fillRect(-M2,-M2,M2*2,M2*2);
   x.fillStyle='rgba(110,170,80,.6)';for(let i=0;i<70;i++){x.beginPath();x.arc((r()-.5)*M2*2,(r()-.5)*M2*2,3+r()*5,0,TAU);x.fill()}
   x.fillStyle='#6a8a44';x.fillRect(-M2+70,-M2+70,(M2-70)*2,(M2-70)*2);x.fillStyle='#8a8070';x.fillRect(-M2-40,-26,110,52);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-M2-40,26,110,6);
   x.strokeStyle='#8a8070';x.lineWidth=14;x.strokeRect(-M2+80,-M2+80,(M2-80)*2,(M2-80)*2);x.fillStyle='#a49a88';x.fillRect(-M2+60,-40,60,80);
   x.fillStyle='#9a9282';x.fillRect(-M2+120,-14,M2-200,28);for(let i=0;i<6;i++){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-M2+130+i*60,14,30,4)}
   for(const[sx,sy]of[[-300,-90],[-300,90]]){x.fillStyle='#7a7466';x.fillRect(sx-28,sy-20,56,40);x.fillStyle='#5a5448';x.fillRect(sx-20,sy-12,40,24)}
   for(const[sx,sy]of[[-230,-250],[-230,250]]){x.fillStyle='#4a7a8a';x.fillRect(sx-50,sy-30,100,60)}
   const sq=(h,col,line)=>{x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-h+14,-h+16,h*2,h*2);x.fillStyle=col;x.fillRect(-h,-h,h*2,h*2);x.strokeStyle=line;x.lineWidth=4;x.strokeRect(-h+6,-h+6,h*2-12,h*2-12);stoneTex(x,h*2,h*2,r,500,['rgba(0,0,0,.12)','rgba(255,255,255,.1)'])};
   sq(230,'#a29a86','#7e7666');sq(165,'#b2aa96','#8a8270');sq(105,'#c0b8a2','#968e7a');
   const tower=(px,py,R2)=>{x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.arc(px+R2*.4,py+R2*.5,R2*1.05,0,TAU);x.fill();for(let k=0;k<6;k++){const rr2=R2*(1-k*.15);const g=x.createRadialGradient(px-rr2*.3,py-rr2*.3,1,px,py,rr2);g.addColorStop(0,'#d6cdb4');g.addColorStop(1,'#7a7262');x.fillStyle=g;x.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,q=rr2*(i%2?.9:1);x.lineTo(px+Math.cos(a)*q,py+Math.sin(a)*q)}x.closePath();x.fill()}x.fillStyle='#e8dfc6';x.beginPath();x.arc(px,py,R2*.12,0,TAU);x.fill()};
   for(const[px,py]of[[-80,-80],[80,-80],[-80,80],[80,80]])tower(px,py,30);tower(0,0,48);
   for(const[a,b]of[[0,-1],[0,1],[-1,0],[1,0]]){x.fillStyle='#968e7a';x.fillRect(a*190-(a?14:30),b*190-(b?14:30),a?28:60,b?28:60)}}},
 uluru:{w:1300,h:700,clear:1.0,solids(){const s=[];for(let i=-5;i<=5;i++){const t=i/5;s.push([t*520,Math.sin(t*1.7)*30,170-Math.abs(t)*70])}return s},
  draw(x,r){const P=[];for(let i=0;i<48;i++){const a=i/48*TAU;const rx=600*(1+.05*Math.sin(a*3)),ry=(a<Math.PI?260:230)*(1+.06*Math.sin(a*5+1));P.push([Math.cos(a)*rx,Math.sin(a)*ry+Math.sin(Math.cos(a)*1.7)*30])}
   lmShadowPoly(x,P,70,90,.35);const g=x.createRadialGradient(-220,-160,40,0,0,700);g.addColorStop(0,'#f08a52');g.addColorStop(.5,'#c85a2e');g.addColorStop(1,'#7a2e14');x.fillStyle=g;x.beginPath();P.forEach(([px,py],i)=>i?x.lineTo(px,py):x.moveTo(px,py));x.closePath();x.fill();
   x.save();x.clip();x.strokeStyle='rgba(90,24,8,.5)';x.lineWidth=3;for(let i=0;i<34;i++){const px=-560+i*34;x.beginPath();x.moveTo(px,-260);x.bezierCurveTo(px+20,-120,px-14,40,px+10,260);x.stroke()}x.strokeStyle='rgba(255,190,140,.25)';x.lineWidth=2;for(let i=0;i<34;i++){const px=-548+i*34;x.beginPath();x.moveTo(px,-250);x.bezierCurveTo(px+20,-110,px-14,50,px+10,250);x.stroke()}
   x.fillStyle='rgba(60,14,4,.6)';for(let i=0;i<26;i++){x.beginPath();x.ellipse((r()-.5)*1100,(r()-.3)*360,6+r()*16,3+r()*8,r(),0,TAU);x.fill()}
   const rim=x.createLinearGradient(0,-260,0,260);rim.addColorStop(0,'rgba(255,220,180,.25)');rim.addColorStop(.3,'rgba(255,220,180,0)');rim.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=rim;x.fillRect(-700,-300,1400,600);x.restore();
   x.fillStyle='#3a7a8a';x.beginPath();x.ellipse(60,265,40,16,0,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.ellipse(50,261,14,4,0,0,TAU);x.fill()}},
 rapanui:{w:1060,h:340,clear:1.0,sea:'top',solids(){const s=[];for(let i=0;i<15;i++)s.push([-420+i*60,-10,24]);return s},
  draw(x,r){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(-500,-40,1020,90);x.fillStyle='#4a4440';x.fillRect(-510,-60,1020,86);x.fillStyle='#5e5650';for(let i=0;i<40;i++){x.fillRect(-506+i*25.5,-56,23,38);x.fillRect(-506+i*25.5+12,-16,23,38)}x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1;for(let i=0;i<40;i++){x.strokeRect(-506+i*25.5,-56,23,38)}
   x.fillStyle='rgba(200,200,180,.3)';x.fillRect(-510,26,1020,60);
   for(let i=0;i<15;i++){const px=-420+i*60,hh=[96,104,88,110,100,92,120,108,98,90,104,94,112,86,100][i],w=hh*.36;
    x.fillStyle='rgba(0,0,0,.32)';x.beginPath();x.moveTo(px-w*.5,0);x.lineTo(px+w*.5,0);x.lineTo(px+w*.5+hh*.5,hh*.55);x.lineTo(px-w*.5+hh*.5,hh*.55);x.closePath();x.fill();
    const g=x.createLinearGradient(px-w/2,0,px+w/2,0);g.addColorStop(0,'#6a625a');g.addColorStop(.45,'#8e857a');g.addColorStop(1,'#4a443e');x.fillStyle=g;x.beginPath();x.moveTo(px-w*.5,0);x.lineTo(px-w*.48,-hh*.55);x.quadraticCurveTo(px-w*.5,-hh,px,-hh);x.quadraticCurveTo(px+w*.5,-hh,px+w*.48,-hh*.55);x.lineTo(px+w*.5,0);x.closePath();x.fill();
    x.fillStyle='rgba(0,0,0,.4)';x.fillRect(px-w*.36,-hh*.78,w*.72,hh*.07);x.fillStyle='#3e3832';x.beginPath();x.moveTo(px,-hh*.74);x.lineTo(px-w*.12,-hh*.5);x.lineTo(px+w*.12,-hh*.5);x.closePath();x.fill();x.fillStyle='rgba(0,0,0,.35)';x.fillRect(px-w*.26,-hh*.42,w*.52,hh*.04);x.fillRect(px-w*.3,-hh*.34,w*.6,hh*.05);
    x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1.2;x.beginPath();x.moveTo(px-w*.48,-hh*.25);x.quadraticCurveTo(px-w*.2,-hh*.18,px-w*.1,-hh*.05);x.moveTo(px+w*.48,-hh*.25);x.quadraticCurveTo(px+w*.2,-hh*.18,px+w*.1,-hh*.05);x.stroke();
    if(i%3===1){x.fillStyle='#9a3a2a';x.beginPath();x.ellipse(px,-hh-4,w*.44,10,0,0,TAU);x.fill();x.fillStyle='#b8523a';x.beginPath();x.ellipse(px-2,-hh-8,w*.36,6,0,0,TAU);x.fill()}}}},
 ballarat:{w:900,h:430,clear:1.0,solids(){return[[-300,-60,40],[260,-40,40],[-40,70,30]]},
  draw(x,r){x.strokeStyle='#5a4028';x.lineWidth=7;x.beginPath();x.rect(-420,-190,840,380);x.stroke();x.fillStyle='#8a6440';for(let i=0;i<120;i++){const t=i/120;const px=t<.33?-420+t*3*840:t<.5?420:t<.83?420-(t-.5)*3*840:-420,py=t<.33?-190:t<.5?-190+(t-.33)*6*380/1.02:t<.83?190:190-(t-.83)*6*380/1.02;x.beginPath();x.arc(px,py,4,0,TAU);x.fill()}
   const tent=(px,py,a)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='rgba(0,0,0,.28)';x.fillRect(-26,-16,58,40);x.fillStyle='#ece2cc';x.fillRect(-30,-20,60,20);x.fillStyle='#cfc2a6';x.fillRect(-30,0,60,20);x.strokeStyle='#8a7a5a';x.lineWidth=2;x.beginPath();x.moveTo(-30,0);x.lineTo(30,0);x.stroke();x.restore()};
   for(let i=0;i<9;i++)tent(-340+i*84+(r()-.5)*20,(i%2?-100:110)+(r()-.5)*30,(r()-.5)*.5);
   const shaft=(px,py)=>{x.fillStyle='#7a5a3a';x.beginPath();x.ellipse(px+10,py+10,46,40,0,0,TAU);x.fill();x.fillStyle='#a07a4e';x.beginPath();x.ellipse(px,py,40,34,0,0,TAU);x.fill();x.fillStyle='#1a120c';x.fillRect(px-11,py-11,22,22);x.strokeStyle='#5a3e22';x.lineWidth=5;x.beginPath();x.moveTo(px-22,py-16);x.lineTo(px+22,py-16);x.moveTo(px-22,py+16);x.lineTo(px+22,py+16);x.stroke();x.strokeStyle='#3a2a18';x.lineWidth=3;x.beginPath();x.moveTo(px,py-16);x.lineTo(px,py+16);x.stroke()};
   shaft(-300,-60);shaft(260,-40);shaft(-40,70);
   x.save();x.translate(60,-20);x.fillStyle='#4a3420';x.fillRect(-2,-60,4,62);x.fillStyle='#1e3a7a';x.fillRect(2,-60,58,36);x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.moveTo(31,-60);x.lineTo(31,-24);x.moveTo(2,-42);x.lineTo(60,-42);x.stroke();x.fillStyle='#fff';for(const[sx,sy]of[[31,-42],[17,-52],[45,-52],[17,-32],[45,-32]]){x.beginPath();x.arc(sx,sy,2.6,0,TAU);x.fill()}x.restore();
   x.fillStyle='#ffd84a';for(let i=0;i<10;i++){x.beginPath();x.arc((r()-.5)*700,(r()-.5)*300,1.6,0,TAU);x.fill()}}},
 pole:{w:900,h:700,clear:1.0,solids(){return[[0,0,18],[-320,160,40]]},
  draw(x,r){x.strokeStyle='rgba(140,170,200,.4)';x.lineWidth=3;for(let i=0;i<5;i++){x.beginPath();x.moveTo(-440,-280+i*12);x.bezierCurveTo(-200,-200+i*12,200,-320+i*12,440,-240+i*12);x.stroke()}
   const FL=[['#74acdf','#fff','#74acdf','h'],['#00247d','#00247d','#00247d','au'],['#000','#fdda24','#ef3340','v'],['#fff','#d52b1e','#0039a6','cl'],['#002395','#fff','#ed2939','v'],['#fff','#fff','#bc002d','jp'],['#00247d','#00247d','#00247d','nz'],['#ba0c2f','#ba0c2f','#00205b','no'],['#007a4d','#ffb81c','#de3831','za'],['#fff','#0039a6','#d52b1e','h'],['#012169','#fff','#c8102e','uk'],['#b22234','#fff','#3c3b6e','us']];
   for(let i=0;i<12;i++){const a=i/12*TAU-Math.PI/2,px=Math.cos(a)*120,py=Math.sin(a)*120;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(px+2,py+2,5,5);x.fillStyle='#555';x.beginPath();x.arc(px,py,2.5,0,TAU);x.fill();const f=FL[i],fw=30,fh=19,fx=px+2,fy=py-fh-4;x.fillStyle='rgba(0,0,0,.2)';x.fillRect(fx+6,fy+fh+8,fw,6);
    if(f[3]==='v'){x.fillStyle=f[0];x.fillRect(fx,fy,fw/3,fh);x.fillStyle=f[1];x.fillRect(fx+fw/3,fy,fw/3,fh);x.fillStyle=f[2];x.fillRect(fx+fw*2/3,fy,fw/3,fh)}
    else if(f[3]==='h'){x.fillStyle=f[0];x.fillRect(fx,fy,fw,fh/3);x.fillStyle=f[1];x.fillRect(fx,fy+fh/3,fw,fh/3);x.fillStyle=f[2];x.fillRect(fx,fy+fh*2/3,fw,fh/3)}
    else if(f[3]==='jp'){x.fillStyle='#fff';x.fillRect(fx,fy,fw,fh);x.fillStyle=f[2];x.beginPath();x.arc(fx+fw/2,fy+fh/2,5,0,TAU);x.fill()}
    else if(f[3]==='cl'){x.fillStyle='#fff';x.fillRect(fx,fy,fw,fh/2);x.fillStyle=f[1];x.fillRect(fx,fy+fh/2,fw,fh/2);x.fillStyle=f[2];x.fillRect(fx,fy,fw/3,fh/2);x.fillStyle='#fff';x.beginPath();x.arc(fx+fw/6,fy+fh/4,1.8,0,TAU);x.fill()}
    else if(f[3]==='no'){x.fillStyle=f[0];x.fillRect(fx,fy,fw,fh);x.fillStyle='#fff';x.fillRect(fx+8,fy,6,fh);x.fillRect(fx,fy+fh/2-3,fw,6);x.fillStyle=f[2];x.fillRect(fx+9.5,fy,3,fh);x.fillRect(fx,fy+fh/2-1.5,fw,3)}
    else if(f[3]==='za'){x.fillStyle='#de3831';x.fillRect(fx,fy,fw,fh/2);x.fillStyle='#002395';x.fillRect(fx,fy+fh/2,fw,fh/2);x.fillStyle='#fff';x.beginPath();x.moveTo(fx,fy);x.lineTo(fx+12,fy+fh/2);x.lineTo(fx,fy+fh);x.closePath();x.fill();x.fillStyle=f[0];x.fillRect(fx+8,fy+fh/2-3,fw-8,6);x.beginPath();x.moveTo(fx,fy+2);x.lineTo(fx+10,fy+fh/2);x.lineTo(fx,fy+fh-2);x.closePath();x.fill();x.fillStyle='#000';x.beginPath();x.moveTo(fx,fy+5);x.lineTo(fx+6,fy+fh/2);x.lineTo(fx,fy+fh-5);x.closePath();x.fill()}
    else if(f[3]==='us'){for(let k=0;k<7;k++){x.fillStyle=k%2?'#fff':f[0];x.fillRect(fx,fy+k*fh/7,fw,fh/7+.3)}x.fillStyle=f[2];x.fillRect(fx,fy,fw*.42,fh*.54)}
    else if(f[3]==='uk'){x.fillStyle=f[0];x.fillRect(fx,fy,fw,fh);x.strokeStyle='#fff';x.lineWidth=4;x.beginPath();x.moveTo(fx,fy);x.lineTo(fx+fw,fy+fh);x.moveTo(fx+fw,fy);x.lineTo(fx,fy+fh);x.stroke();x.strokeStyle=f[2];x.lineWidth=1.4;x.stroke();x.fillStyle='#fff';x.fillRect(fx+fw/2-3.5,fy,7,fh);x.fillRect(fx,fy+fh/2-3.5,fw,7);x.fillStyle=f[2];x.fillRect(fx+fw/2-2,fy,4,fh);x.fillRect(fx,fy+fh/2-2,fw,4)}
    else{x.fillStyle=f[0];x.fillRect(fx,fy,fw,fh);x.fillStyle='#fff';x.fillRect(fx,fy,fw*.45,fh*.5);x.fillStyle=f[2];x.fillRect(fx+fw*.45/2-1,fy,2,fh*.5);x.fillRect(fx,fy+fh*.25-1,fw*.45,2);x.fillStyle=f[3]==='nz'?'#c8102e':'#fff';for(const[sx,sy]of[[fw*.72,fh*.3],[fw*.62,fh*.55],[fw*.82,fh*.5],[fw*.72,fh*.8]]){x.beginPath();x.arc(fx+sx,fy+sy,1.5,0,TAU);x.fill()}if(f[3]==='au'){x.beginPath();x.arc(fx+fw*.22,fy+fh*.75,2.2,0,TAU);x.fill()}}}
   x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(14,16,22,8,0,0,TAU);x.fill();for(let i=0;i<8;i++){x.fillStyle=i%2?'#c8102e':'#fff';x.fillRect(-3,-8-i*7,6,7)}const sg=x.createRadialGradient(-6,-74,2,0,-68,14);sg.addColorStop(0,'#fff');sg.addColorStop(.4,'#b8c8d8');sg.addColorStop(1,'#4a5a6a');x.fillStyle=sg;x.beginPath();x.arc(0,-68,13,0,TAU);x.fill();
   x.save();x.translate(300,-150);x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-90,-30,200,100);x.fillStyle='#4a5a6a';for(let i=0;i<6;i++){x.fillRect(-80+i*30,30,6,26)}x.fillStyle='#8a96a4';x.fillRect(-96,-50,192,84);x.fillStyle='#a8b4c2';x.fillRect(-96,-50,192,20);x.fillStyle='#2a3a4a';for(let i=0;i<10;i++)x.fillRect(-86+i*18,-18,10,8);x.restore();
   x.save();x.translate(-320,160);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.moveTo(-34,30);x.lineTo(30,-24);x.lineTo(60,40);x.closePath();x.fill();x.fillStyle='#3a2a1e';x.beginPath();x.moveTo(-40,26);x.lineTo(0,-36);x.lineTo(40,26);x.closePath();x.fill();x.fillStyle='#5a4230';x.beginPath();x.moveTo(0,-36);x.lineTo(40,26);x.lineTo(6,26);x.closePath();x.fill();x.fillStyle='#ba0c2f';x.fillRect(0,-56,20,13);x.fillStyle='#fff';x.fillRect(5,-56,4,13);x.fillRect(0,-51,20,3);x.fillStyle='#00205b';x.fillRect(6,-56,2,13);x.fillRect(0,-50.5,20,1.5);x.fillStyle='#333';x.fillRect(-1,-58,2,24);x.restore();
   x.strokeStyle='rgba(120,140,170,.35)';x.lineWidth=2;for(const o of[-6,6]){x.beginPath();x.moveTo(-440,240+o);x.bezierCurveTo(-300,200+o,-200,260+o,-120,190+o);x.stroke()}}},
 endurance:{w:860,h:520,clear:1.0,solids(){return[]},
  draw(x,r){for(let i=0;i<60;i++){const a=r()*TAU,d=180+r()*200;x.fillStyle=['#e8f2fa','#cfe0ee','#b8d0e4'][i%3];x.save();x.translate(Math.cos(a)*d*1.2,Math.sin(a)*d*.7);x.rotate(r()*TAU);x.fillStyle='rgba(60,90,130,.25)';x.fillRect(4,4,22,14);x.fillStyle=['#f4f8fc','#dceaf6','#c4d8ea'][i%3];x.fillRect(0,0,22,14);x.restore()}
   x.strokeStyle='#1a3a5a';x.lineWidth=10;x.beginPath();x.moveTo(-420,180);x.bezierCurveTo(-200,120,-140,240,60,200);x.bezierCurveTo(200,170,300,240,420,210);x.stroke();x.strokeStyle='rgba(120,170,210,.5)';x.lineWidth=2;x.stroke();
   x.save();x.rotate(-.25);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(20,24,170,40,0,0,TAU);x.fill();const hg=x.createLinearGradient(0,-40,0,40);hg.addColorStop(0,'#3a2a1e');hg.addColorStop(.5,'#2a1e14');hg.addColorStop(1,'#1a120c');x.fillStyle=hg;x.beginPath();x.moveTo(-160,-30);x.lineTo(110,-34);x.quadraticCurveTo(175,-20,180,0);x.quadraticCurveTo(175,20,110,34);x.lineTo(-160,30);x.quadraticCurveTo(-176,0,-160,-30);x.fill();
    x.fillStyle='#8a6a48';x.beginPath();x.moveTo(-150,-24);x.lineTo(105,-27);x.quadraticCurveTo(160,-16,166,0);x.quadraticCurveTo(160,16,105,27);x.lineTo(-150,24);x.closePath();x.fill();x.strokeStyle='rgba(60,40,24,.5)';x.lineWidth=1;for(let i=-11;i<=11;i++){x.beginPath();x.moveTo(-150,i*2.2);x.lineTo(150,i*2.2);x.stroke()}
    x.fillStyle='#e8e2d4';x.fillRect(-120,-10,40,20);x.fillRect(20,-12,30,24);x.fillStyle='#5a4a3a';x.fillRect(-60,-14,26,28);
    x.fillStyle='rgba(230,240,250,.8)';x.beginPath();x.moveTo(20,-34);x.lineTo(70,-40);x.lineTo(40,-26);x.closePath();x.fill();x.beginPath();x.moveTo(-40,32);x.lineTo(-10,44);x.lineTo(-30,26);x.closePath();x.fill();
    x.strokeStyle='#2a1a10';x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(100,0);x.lineTo(240,-90);x.stroke();x.lineWidth=4;x.beginPath();x.moveTo(-10,0);x.lineTo(110,120);x.stroke();x.beginPath();x.moveTo(-100,0);x.lineTo(-100,-4);x.stroke();
    x.strokeStyle='#3a2818';x.lineWidth=3;for(const[mx,len]of[[100,90],[-10,0],[-100,70]]){if(!len)continue;x.beginPath();x.moveTo(mx,-len*.5);x.lineTo(mx,len*.5);x.stroke()}
    x.strokeStyle='rgba(40,30,20,.6)';x.lineWidth=1;x.beginPath();for(const[a,b]of[[[100,0],[170,-6]],[[100,0],[-10,-30]],[[-100,0],[-160,-8]],[[-100,0],[-10,30]]]){x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1])}x.stroke();
    x.fillStyle='#2a1e14';for(const[mx]of[[100],[-10],[-100]]){x.beginPath();x.arc(mx,0,5,0,TAU);x.fill()}x.restore();
   const boat=(px,py,a)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(4,5,36,11,0,0,TAU);x.fill();x.fillStyle='#e8e0cc';x.beginPath();x.ellipse(0,0,34,10,0,0,TAU);x.fill();x.fillStyle='#6a4a30';x.beginPath();x.ellipse(0,0,29,7,0,0,TAU);x.fill();x.strokeStyle='#e8e0cc';x.lineWidth=1.5;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*9,-7);x.lineTo(i*9,7);x.stroke()}x.restore()};
   boat(-300,-180,.2);boat(-230,-210,.1);boat(-160,-190,-.1);
   for(let i=0;i<5;i++){const px=260+i*34,py=-170+(i%2)*26;x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.moveTo(px-14,py+14);x.lineTo(px+4,py-10);x.lineTo(px+24,py+18);x.closePath();x.fill();x.fillStyle='#d8ccb4';x.beginPath();x.moveTo(px-16,py+12);x.lineTo(px,py-14);x.lineTo(px+16,py+12);x.closePath();x.fill();x.fillStyle='#b8a888';x.beginPath();x.moveTo(px,py-14);x.lineTo(px+16,py+12);x.lineTo(px+2,py+12);x.closePath();x.fill()}}},
 vostok:{w:1100,h:380,clear:1.0,solids(){return[[110,-10,60],[330,10,70]]},
  draw(x,r){const bld=(px,py,w,h,col,roof)=>{x.fillStyle='rgba(0,0,0,.35)';x.fillRect(px-w/2+16,py-h/2+18,w,h);x.fillStyle=col;x.fillRect(px-w/2,py-h/2,w,h);x.fillStyle=roof;x.fillRect(px-w/2,py-h/2,w,h*.35);x.fillStyle='rgba(255,255,255,.75)';x.fillRect(px-w/2,py-h/2,w,6)};
   bld(-300,0,190,120,'#8a2a2a','#b84a3a');bld(-150,10,140,100,'#4a5a6a','#6a7a8a');
   x.fillStyle='#ffd27a';for(let i=0;i<6;i++){x.fillRect(-380+i*30,30,10,8)}
   x.save();x.translate(110,-10);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(-40,-30,110,110);x.strokeStyle='#c8ccd2';x.lineWidth=4;for(const[a,b]of[[[-40,-40],[40,40]],[[40,-40],[-40,40]]]){x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()}x.strokeRect(-40,-40,80,80);x.fillStyle='#2a3a4a';x.fillRect(-14,-14,28,28);x.fillStyle='#ff6a3a';x.beginPath();x.arc(0,0,6,0,TAU);x.fill();x.restore();
   for(let i=0;i<3;i++){const px=300+i*50;x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.arc(px+10,22,24,0,TAU);x.fill();const g=x.createRadialGradient(px-8,-8,2,px,0,24);g.addColorStop(0,'#eef2f6');g.addColorStop(1,'#8a96a4');x.fillStyle=g;x.beginPath();x.arc(px,0,24,0,TAU);x.fill()}
   x.strokeStyle='#5a5a5a';x.lineWidth=3;x.beginPath();x.moveTo(-60,-120);x.lineTo(-60,60);x.stroke();for(let i=0;i<4;i++){x.beginPath();x.moveTo(-60,-120+i*40);x.lineTo(-90,-100+i*40);x.moveTo(-60,-120+i*40);x.lineTo(-30,-100+i*40);x.stroke()}x.fillStyle='#ff3d3d';x.beginPath();x.arc(-60,-122,4,0,TAU);x.fill();
   x.save();x.translate(-30,110);x.fillStyle='#2a3440';x.fillRect(-90,-30,180,60);x.strokeStyle='#5cf2d0';x.lineWidth=2;x.strokeRect(-86,-26,172,52);x.fillStyle='#5cf2d0';x.font='700 26px "Oxanium",monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('−89.2 °C',0,1);x.restore()}},
 machu:{w:1500,h:820,clear:1.0,solids(){const s=[];s.push([520,-280,90],[600,-200,80]);return s},
  draw(x,r){for(let k=0;k<11;k++){const y0=200+k*26;x.fillStyle=k%2?'#5e7a3a':'#6a8a42';x.beginPath();x.moveTo(-760,y0);for(let i=0;i<=30;i++){const X=-760+i*1520/30;x.lineTo(X,y0+Math.sin(i*.4+k*.2)*14-Math.abs(X)*.05)}x.lineTo(760,y0+30);x.lineTo(-760,y0+30);x.closePath();x.fill();x.strokeStyle='#8a8478';x.lineWidth=5;x.beginPath();for(let i=0;i<=30;i++){const X=-760+i*1520/30;const Y=y0+Math.sin(i*.4+k*.2)*14-Math.abs(X)*.05;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=3;x.beginPath();for(let i=0;i<=30;i++){const X=-760+i*1520/30;const Y=y0+5+Math.sin(i*.4+k*.2)*14-Math.abs(X)*.05;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}
   x.fillStyle='#7aa04a';x.fillRect(-170,-90,340,160);x.strokeStyle='rgba(60,90,30,.4)';x.lineWidth=1;for(let i=0;i<20;i++){x.beginPath();x.moveTo(-170,-90+i*8);x.lineTo(170,-90+i*8);x.stroke()}
   for(const[bx,by,w,h]of MACHU_B){x.fillStyle='rgba(0,0,0,.36)';x.fillRect(bx-w/2+10,by-h/2+12,w,h);const wg=x.createLinearGradient(bx-w/2,by-h/2,bx+w/2,by+h/2);wg.addColorStop(0,'#cfc8b6');wg.addColorStop(1,'#8e8878');x.fillStyle=wg;x.fillRect(bx-w/2,by-h/2,w,h);x.fillStyle='#6e6a4a';x.fillRect(bx-w/2+10,by-h/2+10,w-20,h-20);x.fillStyle='rgba(0,0,0,.3)';x.fillRect(bx-w/2+10,by-h/2+10,w-20,5);x.fillRect(bx-w/2+10,by-h/2+10,5,h-20);x.strokeStyle='rgba(70,60,50,.45)';x.lineWidth=.8;for(let i=1;i<w/9;i++){x.beginPath();x.moveTo(bx-w/2+i*9,by-h/2);x.lineTo(bx-w/2+i*9,by-h/2+10);x.moveTo(bx-w/2+i*9+4,by+h/2-10);x.lineTo(bx-w/2+i*9+4,by+h/2);x.stroke()}x.fillStyle='#4a4636';x.beginPath();x.moveTo(bx-7,by+h/2);x.lineTo(bx-5,by+h/2-10);x.lineTo(bx+5,by+h/2-10);x.lineTo(bx+7,by+h/2);x.closePath();x.fill();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(bx-w/2,by-h/2,w,2)}
   x.save();x.translate(-330,-200);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.arc(10,12,60,0,TAU);x.fill();x.fillStyle='#b4b0a2';x.beginPath();x.arc(0,0,60,Math.PI*.15,Math.PI*1.85);x.lineTo(0,0);x.closePath();x.fill();x.fillStyle='#6a7a44';x.beginPath();x.arc(0,0,48,Math.PI*.2,Math.PI*1.8);x.lineTo(0,0);x.closePath();x.fill();x.fillStyle='#8a8a7c';x.fillRect(-14,-14,28,28);x.restore();
   x.save();x.translate(250,-300);x.fillStyle='#8a8478';x.beginPath();x.arc(0,0,58,0,TAU);x.fill();x.fillStyle='#9a9688';x.beginPath();x.arc(0,0,40,0,TAU);x.fill();x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-6,-2,30,22);x.fillStyle='#c8c4b6';x.fillRect(-14,-10,28,20);x.fillRect(-4,-24,8,14);x.restore();
   x.save();x.translate(560,-240);const hg=x.createRadialGradient(-60,-60,20,0,0,200);hg.addColorStop(0,'#5a7a3a');hg.addColorStop(.7,'#2e4a24');hg.addColorStop(1,'rgba(30,50,20,0)');x.fillStyle=hg;x.beginPath();x.arc(0,0,200,0,TAU);x.fill();x.strokeStyle='rgba(140,140,120,.5)';x.lineWidth=3;for(let i=1;i<6;i++){x.beginPath();x.arc(0,0,i*30,-.4,1.6);x.stroke()}x.restore();
   x.fillStyle='rgba(240,240,236,.85)';for(let i=0;i<5;i++){const lx=-520+i*90,ly=60+(i%2)*40;x.beginPath();x.ellipse(lx,ly,10,6,0,0,TAU);x.fill();x.beginPath();x.arc(lx+10,ly-4,4,0,TAU);x.fill()}}},
 timbuktu:{w:900,h:520,clear:1.0,solids(){return[]},
  draw(x,r){const mud=['#b8885a','#c89868','#a87a4c'];x.fillStyle='rgba(0,0,0,.3)';x.fillRect(-380,-160,780,300);x.fillStyle='#c4955f';x.fillRect(-400,-180,780,300);
   x.save();x.beginPath();x.rect(-400,-180,780,300);x.clip();stoneTex(x,780,300,r,1400,['rgba(0,0,0,.08)','rgba(255,240,210,.1)']);x.restore();
   x.fillStyle='#d8b07a';x.fillRect(-120,-120,200,150);x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-120,-120,200,8);x.fillRect(-120,-120,8,150);
   x.fillStyle='#8a5e34';for(let i=0;i<26;i++){x.fillRect(-380+i*30,-164,10,8);x.fillRect(-380+i*30,100,10,8)}for(let i=0;i<9;i++){x.fillRect(-386,-150+i*30,8,10);x.fillRect(362,-150+i*30,8,10)}
   x.strokeStyle='#9a6a3e';x.lineWidth=6;x.strokeRect(-400,-180,780,300);
   x.save();x.translate(300,-110);x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.moveTo(-40,46);x.lineTo(40,46);x.lineTo(120,140);x.lineTo(40,140);x.closePath();x.fill();
   const g=x.createLinearGradient(-44,0,44,0);g.addColorStop(0,'#a87848');g.addColorStop(.5,'#d8a874');g.addColorStop(1,'#8a5e34');x.fillStyle=g;x.beginPath();x.moveTo(-44,50);x.lineTo(-22,-110);x.quadraticCurveTo(0,-128,22,-110);x.lineTo(44,50);x.closePath();x.fill();
   x.strokeStyle='#5a3a1e';x.lineWidth=3;x.lineCap='round';for(let k=0;k<7;k++){const y=-90+k*20,hw=22+k*3.2;for(let j=-2;j<=2;j++){const px=j*hw*.42;x.beginPath();x.moveTo(px,y);x.lineTo(px+(j<0?-5:j>0?5:0),y+5);x.stroke()}}x.fillStyle='#e8c08a';x.beginPath();x.moveTo(-6,-120);x.lineTo(0,-136);x.lineTo(6,-120);x.closePath();x.fill();x.restore();
   x.save();x.translate(-260,-30);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-20,10,60,50);const g2=x.createLinearGradient(-26,0,26,0);g2.addColorStop(0,'#a87848');g2.addColorStop(1,'#8a5e34');x.fillStyle=g2;x.beginPath();x.moveTo(-26,30);x.lineTo(-14,-46);x.lineTo(14,-46);x.lineTo(26,30);x.closePath();x.fill();x.restore();
   for(let i=0;i<7;i++){const px=-330+i*100,py=200+(i%2)*20;x.fillStyle='rgba(0,0,0,.25)';x.fillRect(px+5,py+5,60,34);x.fillStyle=['#2a5a9a','#c8442a','#e0a030','#3a8a5a'][i%4];x.fillRect(px,py,60,34);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(px,py,60,6)}}},
 normandy:{w:1500,h:360,clear:1.0,sea:'bottom',solids(){const s=[];for(const[hx,hy]of NORM_H)s.push([hx,hy,20]);return s},
  draw(x,r){x.fillStyle='#6a7a44';x.beginPath();x.moveTo(-760,-200);for(let i=0;i<=30;i++)x.lineTo(-760+i*1520/30,-150+Math.sin(i*.8)*14);x.lineTo(760,-200);x.closePath();x.fill();
   x.save();x.translate(-520,-120);x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-54,-30,124,84);x.fillStyle='#8a8a84';x.fillRect(-64,-44,120,80);x.fillStyle='#a8a8a0';x.fillRect(-64,-44,120,22);x.fillStyle='#1a1a1a';x.fillRect(-40,22,72,10);x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=2;x.beginPath();x.moveTo(-50,-30);x.lineTo(-10,10);x.lineTo(20,-20);x.stroke();x.restore();
   for(const[hx,hy]of NORM_H){x.save();x.translate(hx,hy);x.rotate(r()*TAU);x.fillStyle='rgba(0,0,0,.3)';x.save();x.translate(6,8);x.fillRect(-18,-3,36,6);x.fillRect(-3,-18,6,36);x.restore();x.fillStyle='#4a3e36';x.fillRect(-18,-3,36,6);x.fillRect(-3,-18,6,36);x.rotate(.7);x.fillStyle='#6a5a4e';x.fillRect(-15,-2.5,30,5);x.restore()}
   x.save();x.translate(300,-80);for(let i=0;i<3;i++){x.save();x.rotate(-.5+i*.5);const g=x.createLinearGradient(0,-90,0,0);g.addColorStop(0,'#f4f8fc');g.addColorStop(.5,'#9aa6b4');g.addColorStop(1,'#dce4ec');x.fillStyle=g;x.beginPath();x.moveTo(-6,0);x.lineTo(-14,-60);x.lineTo(0,-110);x.lineTo(10,-60);x.lineTo(6,0);x.closePath();x.fill();x.restore()}x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(30,10,60,14,0,0,TAU);x.fill();x.restore()}},
 nazca:{w:1700,h:1100,clear:0,ground:true,draw(x,r){const line=(pts,w)=>{x.lineJoin='round';x.lineCap='round';x.strokeStyle='rgba(120,80,50,.6)';x.lineWidth=w+6;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.strokeStyle='#e8d4b4';x.lineWidth=w;x.stroke()};
   line([[-840,-520],[840,380]],10);line([[-840,300],[700,-540]],8);x.fillStyle='#e2ccaa';x.beginPath();x.moveTo(-760,520);x.lineTo(-300,140);x.lineTo(-230,170);x.lineTo(-600,540);x.closePath();x.fill();
   x.save();x.translate(150,-10);const R=[[4,-340],[7,-150],[26,-138],[36,-112],[32,-70]];
   for(let f=0;f<5;f++){const y0=-70+f*24,tip=330-f*40,base=32+f*3;R.push([base,y0],[tip,y0+f*3],[tip+9,y0+f*3+6],[tip,y0+f*3+12],[base+4,y0+12])}
   R.push([40,70]);for(let k=0;k<3;k++){const bx=34-k*13,by=86+k*4,an=.55-k*.22,L2=190-k*10;R.push([bx,by],[bx+Math.sin(an)*L2,by+Math.cos(an)*L2],[bx+Math.sin(an)*L2-11,by+Math.cos(an)*L2+3],[bx-9,by+12])}
   const Lf=R.slice().reverse().map(([a,b])=>[-a,b]);const Hp=R.concat(Lf);Hp.push(Hp[0]);line(Hp,9);x.restore();
   x.save();x.translate(-560,-300);x.rotate(.2);const sp=[];for(let i=0;i<=60;i++){const a=i/60*TAU*2.2,rr2=10+i*1.6;sp.push([Math.cos(a)*rr2,Math.sin(a)*rr2])}line(sp,7);x.restore();x.restore()}},
 serengeti:{w:700,h:600,clear:1.0,solids(){return[[-60,-30,100],[90,40,80],[-20,110,60],[150,-90,50]]},
  draw(x,r){const bould=(px,py,R)=>{x.fillStyle='rgba(0,0,0,.32)';x.beginPath();x.ellipse(px+R*.35,py+R*.45,R*1.05,R*.9,0,0,TAU);x.fill();const g=x.createRadialGradient(px-R*.35,py-R*.4,R*.1,px,py,R);g.addColorStop(0,'#d8c8b8');g.addColorStop(.6,'#9a8a7e');g.addColorStop(1,'#5a4e48');x.fillStyle=g;x.beginPath();x.ellipse(px,py,R,R*.88,r(),0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.beginPath();x.moveTo(px-R*.6,py+R*.1);x.quadraticCurveTo(px,py-R*.1,px+R*.5,py+R*.2);x.stroke()};
   bould(-60,-30,110);bould(90,40,86);bould(-20,110,64);bould(150,-90,54);bould(-170,60,40);bould(40,-140,36);bould(200,120,30);
   x.save();x.translate(-80,-60);x.fillStyle='#d8a050';x.beginPath();x.ellipse(0,0,22,9,.4,0,TAU);x.fill();x.fillStyle='#8a4a20';x.beginPath();x.arc(16,6,9,0,TAU);x.fill();x.strokeStyle='#d8a050';x.lineWidth=3;x.beginPath();x.moveTo(-20,-8);x.quadraticCurveTo(-34,-14,-38,-4);x.stroke();x.restore()}},
 amazon:{full:true,clear:0}
};
const MACHU_B=[[-60,-170,70,50],[30,-170,60,50],[-200,-40,60,46],[-200,40,60,46],[200,-40,60,46],[200,40,60,46],[-120,130,80,46],[0,130,70,46],[120,130,70,46],[-450,-60,70,50],[-450,20,70,50],[400,-120,70,50],[400,-40,60,46]];
const NORM_H=[];{const r=mulberry(99);for(let i=0;i<34;i++)NORM_H.push([-700+r()*1400,-40+r()*220])}
const lmSprCache={};
function lmSprite(type){if(lmSprCache[type])return lmSprCache[type];const d=LM[type];if(!d.draw)return null;let RS=clamp(RES_Q*1.4,1,4);RS=Math.min(RS,8000/Math.max(d.w,d.h),Math.sqrt(16e6/(d.w*d.h)));if(d.rs)RS=Math.min(RS,d.rs);const c=document.createElement('canvas');c.width=Math.ceil(d.w*RS);c.height=Math.ceil(d.h*RS);const x=c.getContext('2d');x.scale(RS,RS);x.translate(d.w/2,d.h/2);d.draw(x,mulberry(type.length*977+13));return lmSprCache[type]={c,w:d.w,h:d.h}}
function placeLandmark(L,m,rng){const d=LM[m.lm];if(!d)return;const p=m.lmPos||LMPOS[m.lm]||[.55,.45];const lm={type:m.lm,x:m.w*p[0],y:m.h*p[1],w:d.w||0,h:d.h||0};L.lm=lm;
 if(m.lm==='greatwall'){const pts=[];const N=60;for(let i=0;i<=N;i++){const t=i/N;pts.push([m.w*(.05+t*.9),m.h*(.52+Math.sin(t*5.2)*.18+Math.sin(t*13)*.03)])}const res=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];const n=Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/22);for(let k=0;k<n;k++)res.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}L.wall={pts:res,raw:pts,towers:[],gates:[]};for(let i=4;i<=N-4;i+=8){L.wall.towers.push(pts[i])}L.wall.gates=[L.wall.towers[1],L.wall.towers[3],L.wall.towers[5]].filter(Boolean);
  L.rocks=L.rocks.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<k.r+GW_HALF+60));L.kelp=L.kelp.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<GW_HALF+40));L.start.y=m.h*.88}
if(m.lm==='amazon'||m.river){const rv=m.river||{},yc=rv.y??.5,amp=rv.amp??.14,hw=rv.hw||96,pts=[];for(let i=0;i<=40;i++){const t=i/40;pts.push([m.w*(-.02+t*1.04),m.h*(yc+Math.sin(t*4.6+.5)*amp)])}const res=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];const n=Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/40);for(let k=0;k<n;k++)res.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}
  const bi=Math.floor(res.length*(rv.bridge??.45));L.river={pts,res,hw,bridge:res[bi],bang:Math.atan2(res[bi+1][1]-res[bi][1],res[bi+1][0]-res[bi][0])};
  L.rocks=L.rocks.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<k.r+hw+50));L.kelp=L.kelp.filter(k=>!res.some(p=>hyp(p[0]-k.x,p[1]-k.y)<hw+30));
  const[bx,by]=L.river.bridge,tx=Math.cos(L.river.bang),ty=Math.sin(L.river.bang),nx=-ty,ny=tx;
  for(const p of res){const al=Math.abs((p[0]-bx)*tx+(p[1]-by)*ty);if(al<hw+110)continue;L.rocks.push({x:p[0],y:p[1],r:hw,cr:hw,inv:true,water:true})}
  for(let a=-(hw+110);a<=hw+110;a+=70){if(Math.abs(a)<100)continue;for(let b=-hw+45;b<=hw-45;b+=80)L.rocks.push({x:bx+tx*a+nx*b,y:by+ty*a+ny*b,r:55,cr:55,inv:true,water:true})}
  if(m.lm==='amazon'){L.start={x:220,y:clamp(pts[2][1]+hw+260,120,m.h-120)};return}}
 if(d.sea==='top'){L.sea={side:'top',h:190};L.rocks=L.rocks.filter(k=>k.y>300);for(let x0=40;x0<m.w;x0+=90)L.rocks.push({x:x0,y:60,r:95,cr:95,inv:true,water:true})}
 if(d.sea==='bottom'){L.sea={side:'bottom',h:230};L.rocks=L.rocks.filter(k=>k.y<m.h-320);for(let x0=40;x0<m.w;x0+=90)L.rocks.push({x:x0,y:m.h-70,r:100,cr:100,inv:true,water:true})}
 if(m.lm==='cristo'){const c=fvCourt(L);L.rocks=L.rocks.filter(k=>k.inv||Math.abs(k.x-c.cx)>c.W/2+160+k.r||Math.abs(k.y-c.cy)>c.H/2+160+k.r);L.kelp=L.kelp.filter(k=>Math.abs(k.x-c.cx)>c.W/2+120||Math.abs(k.y-c.cy)>c.H/2+120);L.rocks=L.rocks.filter(k=>k.inv||(k.y>520&&rockMeta(L,k).tree));L.kelp=[]}
 if(d.clear){const hw=d.w/2*d.clear+40,hh=d.h/2*d.clear+40;L.rocks=L.rocks.filter(k=>k.inv||Math.abs(k.x-lm.x)>hw+k.r||Math.abs(k.y-lm.y)>hh+k.r);L.kelp=L.kelp.filter(k=>Math.abs(k.x-lm.x)>hw||Math.abs(k.y-lm.y)>hh)}
 if(d.solids){for(const[sx,sy,sr,wt]of d.solids(L))L.rocks.push({x:lm.x+sx,y:lm.y+sy,r:sr,cr:sr,inv:true,water:!!wt})}L.decks=[];const dk=LMDECKS[m.lm];if(dk)for(const q of dk(L)){if(!q.abs){q.x+=lm.x;q.y+=lm.y}L.decks.push(q)}
 L.access=[];L.stairs=[];L.anchors=[];L.props=[];{const ac=LMACCESS[m.lm];if(ac){const o=ac(L),sh=(q,ks)=>{if(q.abs)return q;for(const k of ks)if(q[k]!==undefined)q[k]+=/x$/.test(k)?lm.x:lm.y;return q};
  for(const q of o.ladders||[])L.access.push(sh(q,['bx','by','ex','ey','lx','ly']));for(const q of o.anchors||[])L.anchors.push(sh(q,['x','y','lx','ly']));for(const q of o.props||[])L.props.push(sh(q,['x','y']));
  for(const q of o.stairs||[]){sh(q,['x','y']);L.stairs.push(q);L.decks.push(mkDeck(q.x,q.y,q.w,q.len,0,q.a,{t0:q.t0,t1:q.t1,abs:1}))}}}if(d.init)d.init(L,lm);
 if(m.lm==='serengeti'){L.herd=[];for(let i=0;i<26;i++)L.herd.push({k:i%4===0?'zebra':'wildebeest',ox:rng()*700,oy:rng()*200,ph:rng()*TAU});L.rocks=L.rocks.filter(k=>k.inv||k.y>480||k.y<60)}
 if(m.lm==='giza'){L.caravan=true}
 if(m.lm==='nazca'){L.rocks=L.rocks.filter((k,i)=>k.inv||i%3===0);for(const k of L.rocks)if(!k.inv){k.r*=.6;k.cr*=.6}}
 if(hyp(L.start.x-lm.x,L.start.y-lm.y)<Math.max(lm.w,lm.h)*.55)L.start.y=m.h*.86}
const LMPOS={giza:[.6,.5],colosseum:[.55,.5],stonehenge:[.55,.48],terracotta:[.55,.5],angkor:[.5,.42],uluru:[.58,.46],rapanui:[.55,.27],ballarat:[.5,.17],pole:[.55,.48],endurance:[.55,.5],vostok:[.5,.13],machu:[.5,.3],timbuktu:[.5,.2],normandy:[.5,.72],nazca:[.5,.5],serengeti:[.6,.6]};
function drawCarve(g,t){const L=g.L,C=L.carve,z=C.z;cx.save();if(g.m.lmToo){cx.fillStyle='rgba(40,30,20,.82)';cx.fillRect(z.x0,z.y0,z.x1-z.x0,z.y1-z.y0)}else{cx.fillStyle='#b99a68';cx.fillRect(z.x0-600,z.y0,z.x1-z.x0+1200,z.y1-z.y0+600);
 cx.strokeStyle='rgba(90,66,36,.35)';cx.lineWidth=3;for(let k=0;k<14;k++){const y=z.y0+k*126;cx.beginPath();cx.moveTo(z.x0-600,y);cx.lineTo(z.x1+600,y);cx.stroke()}}
 for(const q of C.rooms){const sealed=q.sealed&&!C.open[q.sealed];cx.fillStyle=sealed?'rgba(150,120,80,.55)':q.granite?'#5a3c34':q.under?'#4a3c2c':'#6e5a40';cx.fillRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0);if(!sealed){cx.strokeStyle='rgba(255,220,160,.35)';cx.lineWidth=2;cx.strokeRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0)}}
 for(const q of L.portals||[]){cx.strokeStyle=`rgba(63,240,255,${.5+.3*Math.sin(t*3)})`;cx.lineWidth=4;cx.beginPath();cx.arc(q.x,q.y,q.r,0,TAU);cx.stroke()}
 for(const[x,y]of C.def.torches||[]){cx.fillStyle=`rgba(255,170,60,${.6+.3*Math.sin(t*9+x)})`;cx.beginPath();cx.arc(x,y,6,0,TAU);cx.fill()}
 const Z=C.def.puzzle;if(Z){Z.plates.forEach((p,i)=>{const lit=g.puz&&(g.puz.lit.includes(i)||g.puz.done);cx.fillStyle=lit?'#e8c46a':'#8a7a5a';cx.fillRect(p[0]-26,p[1]-26,52,52);cx.fillStyle='#1a120a';cx.font='800 18px Oxanium,sans-serif';cx.textAlign='center';cx.fillText('ABCD'[i],p[0],p[1]+6);cx.fillStyle='#f4ead2';cx.font='600 11px system-ui,sans-serif';cx.fillText(Z.labels[i],p[0],p[1]-34)});
  if(Z.relic&&!g.relicGot){cx.fillStyle=`rgba(255,210,122,${.5+.3*Math.sin(t*4)})`;cx.beginPath();cx.arc(Z.relic.x,Z.relic.y,22,0,TAU);cx.fill()}}cx.restore()}
function drawLandmarkGround(g,t){const L=g.L,lm=L.lm;if(L.urb){drawCity(g);return}if(L.carve&&!g.m.lmToo){drawCarve(g,t);return}if(!lm)return;
 if(L.river){const R=L.river;cx.lineCap='round';cx.lineJoin='round';const path=()=>{cx.beginPath();R.pts.forEach(([a,b],i)=>i?cx.lineTo(a,b):cx.moveTo(a,b))};
  path();cx.strokeStyle='#8a7a4a';cx.lineWidth=R.hw*2+140;cx.stroke();path();cx.strokeStyle='#6a5a34';cx.lineWidth=R.hw*2+20;cx.stroke();path();cx.strokeStyle='#5a4a28';cx.lineWidth=R.hw*2-20;cx.stroke();
  cx.save();cx.setLineDash([30,50]);cx.lineDashOffset=-t*40;for(const[o,a]of[[-50,.18],[0,.12],[50,.18]]){cx.save();cx.translate(0,o);path();cx.strokeStyle=`rgba(255,240,200,${a})`;cx.lineWidth=2;cx.stroke();cx.restore()}cx.restore();
  const[bx,by]=R.bridge;cx.save();cx.translate(bx,by);cx.rotate(R.bang+Math.PI/2);const BL=2*R.hw+180;cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-36,-BL/2+10,84,BL-10);cx.fillStyle='#7a5432';cx.fillRect(-46,-BL/2,92,BL);cx.fillStyle='#9a6e44';for(let i=0;i<BL/10;i++)cx.fillRect(-44,-BL/2+2+i*10,88,7);cx.fillStyle='#4a3020';cx.fillRect(-50,-BL/2,8,BL);cx.fillRect(42,-BL/2,8,BL);cx.restore();
  if(lm.type==='amazon')return}
 if(lm.type==='greatwall'){const Wl=L.wall;const path=()=>{cx.beginPath();Wl.raw.forEach(([a,b],i)=>i?cx.lineTo(a,b):cx.moveTo(a,b))};cx.lineCap='butt';cx.lineJoin='round';
  cx.save();cx.translate(40,50);path();cx.strokeStyle='rgba(0,0,0,.35)';cx.lineWidth=GW_HALF*2;cx.stroke();cx.restore();
  path();cx.strokeStyle='#6e665a';cx.lineWidth=GW_HALF*2;cx.stroke();path();cx.strokeStyle='#9a9282';cx.lineWidth=GW_HALF*2-30;cx.stroke();path();cx.strokeStyle='#b4ac9a';cx.lineWidth=GW_HALF*2-60;cx.stroke();
  cx.save();cx.setLineDash([3,10]);path();cx.strokeStyle='rgba(80,70,60,.55)';cx.lineWidth=26;cx.stroke();cx.restore();
  cx.save();cx.setLineDash([9,7]);for(const o of[-GW_HALF+12,GW_HALF-12]){cx.save();cx.beginPath();Wl.raw.forEach(([a,b],i)=>{const q=Wl.raw[Math.min(i+1,Wl.raw.length-1)],p0=Wl.raw[Math.max(i-1,0)],ang=Math.atan2(q[1]-p0[1],q[0]-p0[0]);const X=a-Math.sin(ang)*o,Y=b+Math.cos(ang)*o;i?cx.lineTo(X,Y):cx.moveTo(X,Y)});cx.strokeStyle='#5a5246';cx.lineWidth=7;cx.stroke();cx.restore()}cx.restore();
  for(const p of Wl.towers){const gate=Wl.gates.includes(p);cx.save();cx.translate(p[0],p[1]);cx.scale(3.75,3.75);cx.fillStyle='rgba(0,0,0,.35)';cx.fillRect(-30,-24,74,74);cx.fillStyle='#7a7264';cx.fillRect(-40,-40,80,80);cx.fillStyle='#9a9282';cx.fillRect(-32,-32,64,64);cx.fillStyle='#6a6254';for(let i=0;i<8;i++){cx.fillRect(-40+i*10,-40,6,6);cx.fillRect(-40+i*10,34,6,6);cx.fillRect(-40,-40+i*10,6,6);cx.fillRect(34,-40+i*10,6,6)}if(gate){cx.fillStyle='#3a2e22';cx.fillRect(-16,-50,32,100);cx.fillStyle='#c8442a';cx.fillRect(-20,-6,40,12)}cx.restore()}
  return}
 drawLandmark(g,t);if(L.carve&&g.m.lmToo)drawCarve(g,t)}
function drawLandmark(g,t){const L=g.L,lm=L.lm;if(!lm||!LM[lm.type].draw)return;const s=lmSprite(lm.type);cx.drawImage(s.c,lm.x-s.w/2,lm.y-s.h/2,s.w,s.h)}
function drawSea(g,t){const L=g.L;if(!L.sea)return;const top=L.sea.side==='top',h=L.sea.h;const y0=top?-600:L.h-h,y1=top?h:L.h+600;
 const gr=cx.createLinearGradient(0,top?h:L.h-h,0,top?h-260:L.h-h+260);gr.addColorStop(0,'#3a8aa0');gr.addColorStop(1,'#123a5a');cx.fillStyle=gr;cx.fillRect(-600,y0,L.w+1200,y1-y0);
 const edge=top?h:L.h-h;cx.fillStyle='rgba(120,200,210,.35)';cx.fillRect(-600,top?edge-26:edge,L.w+1200,26);
 cx.strokeStyle='rgba(255,255,255,.75)';cx.lineWidth=4;for(let k=0;k<3;k++){const off=((t*.6+k/3)%1);const yy=top?edge-off*120:edge+off*120;cx.globalAlpha=1-off;cx.beginPath();for(let x0=-600;x0<=L.w+600;x0+=40){const y=yy+Math.sin(x0*.02+t*2+k)*6;x0===-600?cx.moveTo(x0,y):cx.lineTo(x0,y)}cx.stroke()}cx.globalAlpha=1;
 cx.strokeStyle='rgba(255,255,255,.9)';cx.lineWidth=3;cx.beginPath();for(let x0=-600;x0<=L.w+600;x0+=30){const y=edge+Math.sin(x0*.03+t*3)*4;x0===-600?cx.moveTo(x0,y):cx.lineTo(x0,y)}cx.stroke()}
function drawHerd(g,t){const L=g.L;if(!L.herd)return;for(const h of L.herd){const {x,y}=lw60HerdPos(L,h,t);if(x<-100||x>L.w+100)continue;cx.save();cx.translate(x,y);drawQuad(cx,QF[h.k],t+h.ph,true);cx.restore()}
 }

/* ---- land cutscene scenes ---- */
function sky(c0,c1,c2){const g=cx.createLinearGradient(0,-500,0,300);g.addColorStop(0,c0);g.addColorStop(.6,c1);g.addColorStop(1,c2);cx.fillStyle=g;cx.fillRect(-1300,-800,2600,1600)}
function ridge(col,y,amp,f,ph){cx.fillStyle=col;cx.beginPath();cx.moveTo(-1300,800);cx.lineTo(-1300,y);for(let x=-1300;x<=1300;x+=40)cx.lineTo(x,y-Math.abs(Math.sin(x*f+ph))*amp-Math.sin(x*f*2.7+ph)*amp*.25);cx.lineTo(1300,800);cx.fill()}
function pineS(x,y,h,col,snow){cx.fillStyle='#3a2a1a';cx.fillRect(x-4,y-h*.15,8,h*.15);for(let i=0;i<3;i++){const w=h*(.42-i*.1),yy=y-h*.12-i*h*.26;cx.fillStyle=col;cx.beginPath();cx.moveTo(x-w,yy);cx.lineTo(x,yy-h*.42);cx.lineTo(x+w,yy);cx.fill();if(snow){cx.fillStyle='rgba(245,250,255,.9)';cx.beginPath();cx.moveTo(x-w*.45,yy-h*.24);cx.lineTo(x,yy-h*.42);cx.lineTo(x+w*.45,yy-h*.24);cx.fill()}}}
function oakS(x,y,r,col,col2){cx.fillStyle='#4a3420';cx.fillRect(x-r*.12,y-r*.9,r*.24,r*.9);for(const[dx,dy,k]of[[0,-1.3,1],[-.6,-1.0,.75],[.6,-1.0,.75],[-.3,-1.7,.7],[.35,-1.65,.7]]){cx.fillStyle=k>.9?col:col2;cx.beginPath();cx.arc(x+dx*r,y+dy*r,r*k*.75,0,TAU);cx.fill()}}
function cloudS(x,y,s,col){cx.fillStyle=col;for(const[dx,dy,r]of[[0,0,60],[55,10,45],[-55,12,42],[25,-25,40],[-25,-20,38]]){cx.beginPath();cx.arc(x+dx*s,y+dy*s,r*s,0,TAU);cx.fill()}}
function rainS(t,n,a){cx.strokeStyle=`rgba(200,215,240,${a})`;cx.lineWidth=2;cx.beginPath();for(let i=0;i<n;i++){const x=((i*97.3+t*120)%2400)-1200,y=((i*61.7+t*900)%1400)-700;cx.moveTo(x,y);cx.lineTo(x-14,y+40)}cx.stroke()}
function snowS(t,n){cx.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<n;i++){const x=((i*137.5+t*30+Math.sin(t+i)*20)%2400)-1200,y=((i*91.3+t*70)%1400)-700;cx.beginPath();cx.arc(x,y,2+(i%3),0,TAU);cx.fill()}}
function ground(col,y){cx.fillStyle=col;cx.fillRect(-1300,y,2600,800)}
function landScene(bg,t,o){switch(bg){
 case'camp':{sky('#2a2050','#c25a3a','#ffb26a');cx.save();cx.globalCompositeOperation='lighter';glow(cx,300,120,260,'#ffb25c',.6);cx.restore();ridge('#3a2a40',140,140,.004,1);ridge('#1f2a24',220,80,.007,2);for(let i=-7;i<=7;i++)pineS(i*170+((i*37)%60),250,180+((i*53)%60),'#14201a');ground('#1a2216',250);
  cx.fillStyle='#4a5a3a';cx.beginPath();cx.moveTo(220,260);cx.lineTo(380,100);cx.lineTo(540,260);cx.fill();cx.fillStyle='#2a3422';cx.beginPath();cx.moveTo(360,260);cx.lineTo(380,120);cx.lineTo(400,260);cx.fill();
  cx.fillStyle='#3a3a30';rr(cx,-700,170,260,90,10);cx.fill();rr(cx,-520,120,90,60,8);cx.fill();cx.fillStyle='#1a1a16';for(const wx of[-650,-490]){cx.beginPath();cx.arc(wx,262,26,0,TAU);cx.fill()}
  const fl=Math.sin(t*20)*.1+Math.sin(t*7)*.1;cx.save();cx.globalCompositeOperation='lighter';glow(cx,60,230,200+fl*60,'#ff8a1f',.55);cx.restore();cx.fillStyle='#ff8a1f';cx.beginPath();cx.moveTo(30,262);cx.quadraticCurveTo(60,170-fl*60,90,262);cx.fill();cx.fillStyle='#ffd84a';cx.beginPath();cx.moveTo(45,262);cx.quadraticCurveTo(60,205-fl*40,75,262);cx.fill();cx.fillStyle='#3a2a1a';cx.fillRect(20,258,80,10);
  drawSharkman(cx,-200,262,1.7,t);break}
 case'forest':{sky('#6ab0e6','#bfe2f2','#e6f2e0');cloudS(-400,-350,1.2,'rgba(255,255,255,.85)');cloudS(400,-300,.9,'rgba(255,255,255,.75)');ridge('#7a9a8a',100,160,.003,0);ridge('#4a7a44',190,90,.006,1);for(let i=-8;i<=8;i++)oakS(i*150+((i*41)%50),255,70+((i*29)%30),'#3e7430','#2f5a24');ground('#3d5a2a',250);
  cx.fillStyle='#8a6a3a';cx.beginPath();cx.moveTo(-200,800);cx.quadraticCurveTo(0,300,60,252);cx.lineTo(110,252);cx.quadraticCurveTo(100,300,300,800);cx.fill();drawSharkman(cx,-60+Math.sin(t*.4)*20,300,1.9,t);break}
 case'canyon':{sky('#ff9a4a','#ffcf8a','#ffe6b8');cx.save();cx.globalCompositeOperation='lighter';glow(cx,-350,-180,240,'#fff2c8',.7);cx.restore();
  for(const[x,w,h,col]of[[-800,300,380,'#b05a30'],[-380,220,300,'#c06a38'],[420,340,420,'#a04a28'],[860,260,320,'#b85e34']]){cx.fillStyle=col;cx.beginPath();cx.moveTo(x-w/2-40,260);cx.lineTo(x-w/2,260-h);cx.lineTo(x+w/2,260-h);cx.lineTo(x+w/2+40,260);cx.fill();cx.fillStyle='rgba(0,0,0,.15)';for(let k=1;k<5;k++)cx.fillRect(x-w/2-k*8,260-h+k*h/5,w+k*16,6)}
  ground('#c08a4c',250);cx.fillStyle='#8a5a30';cx.beginPath();cx.ellipse(0,420,900,120,0,0,TAU);cx.fill();
  cx.fillStyle='#2a2a2a';rr(cx,380,160-260,120,80,4);cx.fill();cx.strokeStyle='#3a3a3a';cx.lineWidth=6;cx.beginPath();cx.moveTo(440,-180);cx.lineTo(440,-260);cx.stroke();cx.fillStyle=Math.sin(t*4)>0?'#ff3d6e':'#5a1a2a';cx.beginPath();cx.arc(440,-266,8,0,TAU);cx.fill();
  drawSharkman(cx,-150,300,1.9,t);cx.save();cx.translate(250+Math.sin(t*.7)*80,-150+Math.sin(t)*30);cx.rotate(.3);cx.scale(2.2,2.2);landCreature(cx,'falcon',t);cx.restore();break}
 case'snow':{sky('#8aa8c8','#cfdbe5','#eef4f8');ridge('#9ab0c4',60,260,.0035,2);ridge('#e8eef4',150,140,.005,0);for(let i=-7;i<=7;i++)pineS(i*170+((i*31)%70),262,200+((i*47)%80),'#1d4436',true);ground('#eef3f8',255);
  cx.fillStyle='#6a6a62';rr(cx,330,170,260,90,12);cx.fill();cx.fillStyle='#16181c';cx.fillRect(380,200,160,18);cx.fillStyle='rgba(255,255,255,.9)';rr(cx,320,160,280,22,10);cx.fill();
  snowS(t,120);drawSharkman(cx,-220,300,1.9,t);break}
 case'tfort':{sky('#1a1420','#3a2a3a','#4a3a40');const lf=(t%3.1)<.1;if(lf){cx.fillStyle='rgba(220,220,255,.35)';cx.fillRect(-1300,-800,2600,1600)}
  cloudS(-500,-380,2,'rgba(20,16,26,.9)');cloudS(200,-420,2.4,'rgba(30,24,36,.9)');cloudS(700,-360,1.8,'rgba(20,16,26,.9)');
  ridge('#120e14',210,330,.0025,0.6);cx.fillStyle='#1a161c';cx.fillRect(-160,-160,320,360);for(let i=-2;i<=2;i++){cx.fillRect(i*70-14,-230,28,80)}cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,-260,240,'#9a7dff',.5+.2*Math.sin(t*4));const bm=cx.createLinearGradient(0,-800,0,-250);bm.addColorStop(0,'rgba(154,125,255,0)');bm.addColorStop(1,'rgba(154,125,255,.45)');cx.fillStyle=bm;cx.fillRect(-24,-800,48,560);cx.restore();
  for(let i=0;i<10;i++){cx.fillStyle=Math.sin(t*3+i)>0?'#ff3d6e':'#4a1020';cx.fillRect(-130+i*28,-100+(i%3)*60,10,8)}
  if(lf){cx.strokeStyle='#e6e6ff';cx.lineWidth=5;cx.beginPath();let x=-500+((Math.floor(t/3.1)*373)%900),y=-700;cx.moveTo(x,y);while(y<150){x+=rnd(-60,60);y+=rnd(50,110);cx.lineTo(x,y)}cx.stroke()}
  ground('#1a1416',250);rainS(t,160,.45);drawSharkman(cx,-380,320,2,t);cx.save();cx.translate(-180,40+Math.sin(t*2)*10);cx.scale(2.2,2.2);landCreature(cx,'scoutdrone',t);cx.restore();break}
 case'command':{cx.fillStyle='#0d0f14';cx.fillRect(-1300,-800,2600,1600);cx.save();rr(cx,-200,-380,700,420,20);cx.clip();sky('#1a1420','#3a2a3a','#5a4048');ridge('#120e14',40,200,.004,1);if((t%2.7)<.08){cx.fillStyle='rgba(220,220,255,.4)';cx.fillRect(-300,-400,900,500)}rainS(t,80,.35);cx.restore();
  cx.strokeStyle='#3a3e4a';cx.lineWidth=24;rr(cx,-200,-380,700,420,20);cx.stroke();cx.lineWidth=10;cx.beginPath();cx.moveTo(150,-380);cx.lineTo(150,40);cx.stroke();
  cx.fillStyle='#161a26';cx.fillRect(-1300,300,2600,500);for(let i=-8;i<=8;i++){cx.fillStyle=Math.sin(t*4+i)>0?'#ff3d6e':'#ffd84a';cx.fillRect(i*80-10,330+((i*17)%30),20,6)}
  cx.fillStyle='#0a1a22';rr(cx,560,-200,300,200,8);cx.fill();cx.strokeStyle='#ff3d6e';cx.lineWidth=2;cx.beginPath();for(let i=0;i<30;i++)cx.lineTo(580+i*9,-100+Math.sin(t*3+i*.6)*40);cx.stroke();cx.fillStyle='#ff3d6e';cx.font='700 22px "Oxanium",monospace';cx.textAlign='left';cx.fillText('STORM CORE '+Math.min(99,80+Math.floor(t)%20)+'%',580,-160);
  cx.fillStyle='#05070d';cx.beginPath();cx.ellipse(-480,150,100,44,0,Math.PI,0);cx.fill();cx.fillRect(-580,150,200,220);cx.beginPath();cx.arc(-480,40,56,0,TAU);cx.fill();cx.fillStyle='#d9a93a';cx.fillRect(-575,160,40,8);cx.fillRect(-425,160,40,8);cx.save();cx.globalCompositeOperation='lighter';glow(cx,-462,34,26,'#ff3d6e',.8+.2*Math.sin(t*3));cx.restore();break}
 case'core':{const g=cx.createRadialGradient(0,-60,40,0,0,900);g.addColorStop(0,'#2a2040');g.addColorStop(1,'#06050a');cx.fillStyle=g;cx.fillRect(-1300,-800,2600,1600);
  cx.strokeStyle='rgba(154,200,255,.5)';cx.lineWidth=3;for(let k=0;k<4;k++){let a=t*3+k*1.6,x=0,y=-80;cx.beginPath();cx.moveTo(x,y);for(let s=0;s<8;s++){x+=Math.cos(a)*60;y+=Math.sin(a)*60;a+=Math.sin(t*30+s+k)*.9;cx.lineTo(x,y)}cx.stroke()}
  const e={type:'crown',x:0,y:-40,ang:t*.5,flash:0,stun:0,st:'shielded',hp:1,max:1,r:72,seed:0,boss:true};cx.save();cx.scale(2.2,2.2);cx.translate(0,-20);drawEnemy(cx,e,t);cx.restore();cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,-80,420,'#7ad8ff',.3);cx.restore();
  cx.fillStyle='#1a1c24';cx.fillRect(-1300,280,2600,500);cx.fillStyle='#2a2e3a';rr(cx,250,150,200,130,8);cx.fill();cx.fillStyle='#0a2a3a';rr(cx,265,165,170,80,4);cx.fill();cx.fillStyle='#5cf2d0';cx.font='700 20px "Oxanium",monospace';cx.textAlign='center';cx.fillText('CODE ▮▮▮▮',350,212);
  drawSharkman(cx,-400,320,1.9,t);break}
 case'dawn':{sky('#3a6ab0','#ffb37a','#ffe6a8');cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,180,520,'#fff2c8',.8);cx.restore();cx.fillStyle='#fff6d8';cx.beginPath();cx.arc(0,170,90,0,TAU);cx.fill();
  cloudS(-520,-260,1.1,'rgba(255,220,200,.6)');cloudS(480,-320,1.3,'rgba(255,220,200,.5)');ridge('#7a7aa0',190,180,.003,1);ridge('#4a7a44',230,90,.006,2);for(let i=-8;i<=8;i++)if(Math.abs(i)>1)oakS(i*150,260,60+((i*29)%30),'#3e7430','#2f5a24');ground('#3d5a2a',255);
  for(let i=0;i<5;i++){cx.save();cx.translate(-600+((t*60+i*260)%1300),-300+Math.sin(t+i)*30+i*20);cx.scale(1.2,1.2);drawBird(cx,0,0,.1,1,'#2a2020',t,i);cx.restore()}
  cx.save();cx.translate(380+Math.sin(t*.6)*60,-120+Math.sin(t)*20);cx.scale(2.2,2.2);landCreature(cx,'falcon',t);cx.restore();cx.save();cx.translate(-420,0+Math.sin(t*1.4)*10);cx.scale(2,2);landCreature(cx,'scoutdrone',t);cx.restore();
  drawSharkman(cx,-60,320,o.close?2.4:2,t);break}
 default:return false}return true}

function rockSprite(k,ai){const act=ACTS[ai];const RS=SRS();const half=k.r*1.25+30;const sz=Math.ceil(half*2*RS);const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d');x.scale(RS,RS);x.translate(half,half);
 const rng=mulberry(Math.floor(k.x*13+k.y*7));const R=k.r;let g;
 /* v66 (7/7): the round baked blob is gone; bakeSil() casts the rock's own outline */
 smoothBlob(x,k.pts,R,k.rot);g=x.createRadialGradient(-R*.35,-R*.45,R*.05,0,0,R*1.1);g.addColorStop(0,act.rock2);g.addColorStop(.55,act.rock);g.addColorStop(1,'#1a140e');x.fillStyle=g;x.fill();
 x.save();x.clip();
 for(let i=0;i<6;i++){const a=rng()*TAU,len=R*(.5+rng()*.6);x.fillStyle=rng()<.5?'rgba(255,255,255,.04)':'rgba(0,0,0,.13)';x.beginPath();x.moveTo(Math.cos(a)*R*.1,Math.sin(a)*R*.1);x.lineTo(Math.cos(a-.5)*len*1.4,Math.sin(a-.5)*len*1.4);x.lineTo(Math.cos(a+.4)*len*1.4,Math.sin(a+.4)*len*1.4);x.fill()}
 x.lineWidth=2;x.strokeStyle='rgba(0,0,0,.2)';for(let i=0;i<4;i++){const y0=-R+R*2*(i+1)/5+(rng()-.5)*R*.2;x.beginPath();x.moveTo(-R*1.2,y0);x.bezierCurveTo(-R*.4,y0+(rng()-.5)*R*.5,R*.4,y0+(rng()-.5)*R*.5,R*1.2,y0+(rng()-.5)*R*.3);x.stroke()}
 x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.3;for(let i=0;i<3;i++){let px=(rng()-.5)*R,py=(rng()-.5)*R;x.beginPath();x.moveTo(px,py);for(let s=0;s<5;s++){px+=(rng()-.5)*R*.35;py+=(rng()-.5)*R*.35;x.lineTo(px,py)}x.stroke()}
 for(let i=0;i<Math.round(R*.7);i++){const px=(rng()-.5)*2*R,py=(rng()-.5)*2*R;x.fillStyle=rng()<.5?'rgba(0,0,0,.25)':'rgba(255,245,220,.1)';x.beginPath();x.arc(px,py,.6+rng()*2.2,0,TAU);x.fill()}
 g=x.createLinearGradient(0,-R,0,R);g.addColorStop(0,'rgba(255,245,220,.26)');g.addColorStop(.42,'rgba(255,245,220,0)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.5)');x.fillStyle=g;x.fillRect(-R*1.3,-R*1.3,R*2.6,R*2.6);
 const[mr,mg,mb]=hexRgb(ACTS[ai].moss||KELP[ai]||'#5a6a3a');for(let i=0;i<7;i++){const a=-Math.PI/2+(rng()-.5)*2.2,d=R*(.72+rng()*.22);x.fillStyle=`rgba(${mr},${mg},${mb},${.2+rng()*.22})`;x.beginPath();x.ellipse(Math.cos(a)*d,Math.sin(a)*d,R*(.12+rng()*.15),R*(.06+rng()*.08),a+Math.PI/2,0,TAU);x.fill()}
 x.restore();
 smoothBlob(x,k.pts,R,k.rot);g=x.createLinearGradient(0,-R,0,R*.4);g.addColorStop(0,'rgba(255,250,235,.45)');g.addColorStop(1,'rgba(255,250,235,0)');x.strokeStyle=g;x.lineWidth=2.5;x.stroke();
 for(let i=0;i<5;i++){const a=rng()*TAU,d=R*(.6+rng()*.3);const bx=Math.cos(a)*d,by=Math.sin(a)*d,s=1.5+rng()*2.5;x.fillStyle='rgba(170,190,120,.5)';x.beginPath();x.arc(bx,by,s,0,TAU);x.fill();x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.arc(bx,by,s*.4,0,TAU);x.fill()}
 const nc=0;x.lineCap='round';
 for(let i=0;i<nc;i++){const a=-Math.PI/2+(rng()-.5)*2.6;const ex=Math.cos(a)*R*.88,ey=Math.sin(a)*R*.88;const col=act.coral[Math.floor(rng()*3)];const type=Math.floor(rng()*3);
  if(type===0){const br=(x0,y0,an,len,w,d)=>{if(d<=0)return;const x1=x0+Math.cos(an)*len,y1=y0+Math.sin(an)*len;x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();br(x1,y1,an-.35-rng()*.3,len*.7,w*.72,d-1);br(x1,y1,an+.35+rng()*.3,len*.7,w*.72,d-1)};br(ex,ey,a,8+rng()*6,4.5,4)}
  else if(type===1){for(let k2=0;k2<11;k2++){const ta=a-1+k2*.2,l=9+rng()*7;x.strokeStyle=col;x.lineWidth=2.2;x.beginPath();x.moveTo(ex,ey);x.quadraticCurveTo(ex+Math.cos(ta)*l*.5+(rng()-.5)*4,ey+Math.sin(ta)*l*.5,ex+Math.cos(ta)*l,ey+Math.sin(ta)*l);x.stroke();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(ex+Math.cos(ta)*l,ey+Math.sin(ta)*l,1.4,0,TAU);x.fill()}x.fillStyle=col;x.beginPath();x.arc(ex,ey,4,0,TAU);x.fill()}
  else{const[cr,cg,cb]=hexRgb(col);const rad=16+rng()*8;x.fillStyle=`rgba(${cr},${cg},${cb},.5)`;x.beginPath();x.moveTo(ex,ey);x.arc(ex,ey,rad,a-.7,a+.7);x.closePath();x.fill();x.strokeStyle=col;x.lineWidth=1.2;for(let k2=0;k2<6;k2++){const ta=a-.7+k2*.28;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+Math.cos(ta)*rad,ey+Math.sin(ta)*rad);x.stroke()}}}
 return{c,half}}
function drawFish(c,x,y,a,s,col,t,ph){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const w=Math.sin(t*14+ph)*.35;c.fillStyle=col;c.beginPath();c.ellipse(0,0,7,3,0,0,TAU);c.fill();c.beginPath();c.moveTo(-5,0);c.lineTo(-11,-4+w*3);c.lineTo(-11,4+w*3);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-2,-2.6,6,1.1);c.restore()}
function drawJelly(c,j,t){const p=Math.sin(t*2+j.ph),sx=1+p*.12,sy=1-p*.1;c.save();c.translate(j.x,j.y);c.scale(j.s,j.s);const[r,g,b]=hexRgb(j.col);
 c.strokeStyle=`rgba(${r},${g},${b},.35)`;c.lineWidth=1.4;c.beginPath();for(let i=0;i<5;i++){const x0=-10+i*5;c.moveTo(x0,1);for(let k=1;k<=6;k++)c.lineTo(x0+Math.sin(t*3+i+k*.8+j.ph)*3,1+k*7)}c.stroke();
 const gr=c.createRadialGradient(0,-5,2,0,-2,18);gr.addColorStop(0,`rgba(${r},${g},${b},.6)`);gr.addColorStop(1,`rgba(${r},${g},${b},.12)`);c.fillStyle=gr;
 c.beginPath();c.ellipse(0,0,16*sx,14*sy,0,Math.PI,0);c.quadraticCurveTo(0,6,-16*sx,0);c.fill();c.strokeStyle=`rgba(${r},${g},${b},.75)`;c.lineWidth=1.2;c.stroke();c.restore()}
function updAmbient(g,dt){const L=g.L,P=g.P,t=g.t;
 for(const s of L.schools){const dx=s.x-P.x,dy=s.y-P.y,d=hyp(dx,dy);let want=s.ang+Math.sin(t*.35+s.seed)*.9*dt,sp=55;if(d<230){want=Math.atan2(dy,dx);sp=230}
  s.ang+=clamp(angDiff(s.ang,want),-3*dt,3*dt);s.spd=lerp(s.spd,sp,Math.min(1,dt*3));
  const o={x:s.x+Math.cos(s.ang)*s.spd*dt,y:s.y+Math.sin(s.ang)*s.spd*dt,vx:Math.cos(s.ang),vy:Math.sin(s.ang)};if(pushOut(L,o,40))s.ang=Math.atan2(o.vy,o.vx)+.3;s.x=o.x;s.y=o.y}
 for(const j of L.jellies){j.y-=(10+22*Math.max(0,Math.sin(t*2+j.ph)))*dt;j.x+=Math.sin(t*.4+j.ph)*10*dt;if(j.y<-80)j.y=L.h+80}}
const LG={drone:['#ff3d6e',34,.55],trooper:['#ff5a7a',30,.45],eel:['#ff3dd2',32,.45],turret:['#ff3d6e',40,.45],mine:['#ff3d6e',30,.3],pylon:['#ff3dd2',110,.6],relay:['#ff3dd2',120,.6],node:['#ff3dd2',38,.55],torpedo:['#ff8a1f',34,.7],hammer:['#ff3d6e',80,.35],crab:['#ff3dd2',110,.4],vex:['#ffd84a',100,.3],crown:['#7ad8ff',260,.55],sentinel:['#5cf2d0',50,.35]};
const lc=document.createElement('canvas'),lx=lc.getContext('2d');
function drawDarkness(g,dark){const DS=Math.min(DPR,2)*.5,mw=Math.ceil(W*DS),mh=Math.ceil(H*DS);if(lc.width!==mw||lc.height!==mh){lc.width=mw;lc.height=mh}
 lx.setTransform(1,0,0,1,0,0);lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.clearRect(0,0,mw,mh);lx.fillStyle=`rgba(0,3,10,${dark})`;lx.fillRect(0,0,mw,mh);
 lx.globalCompositeOperation='destination-out';lx.setTransform(DS,0,0,DS,0,0);const hs=glowSpr('#ffffff',true);
 const hole=(x,y,r,a)=>{const s=(x-g.cam.x)*VS+W/2,u=(y-g.cam.y)*VS+H/2,q=r*VS;if(s+q<0||u+q<0||s-q>W||u-q>H)return;lx.globalAlpha=clamp(a,0,1);lx.drawImage(hs,s-q,u-q,q*2,q*2)};
 const P=g.P;if(g.snipe){hole(g.aim.x,g.aim.y,240,1)}else{hole(P.x,P.y,300,1);
 const px=(P.x-g.cam.x)*VS+W/2,py=(P.y-g.cam.y)*VS+H/2,R=560*VS;const gr=lx.createRadialGradient(px,py,0,px,py,R);gr.addColorStop(0,'rgba(0,0,0,.95)');gr.addColorStop(1,'rgba(0,0,0,0)');lx.globalAlpha=1;lx.fillStyle=gr;lx.beginPath();lx.moveTo(px,py);lx.arc(px,py,R,P.ang-.45,P.ang+.45);lx.closePath();lx.fill();}
 for(const e of g.en){const lg=LG[e.type];if(lg)hole(e.x,e.y,lg[1]*1.7,e.cloak?.15:.85)}
 for(const b of g.bl)hole(b.x,b.y,b.f?40:46,.75);
 for(const p of g.pods)if(!p.got)hole(p.x,p.y,90,.9);
 for(const c of g.cages)hole(c.x,c.y,110,.8);
 for(const p of g.pk)hole(p.x,p.y,40,.7);
 for(const j of g.L.jellies)hole(j.x,j.y,60*j.s,.6);
 for(const p of g.parts)if(p.k==='flash')hole(p.x,p.y,p.size*2,p.life/p.max);
 if(g.ext)hole(g.ext.x,g.ext.y,240,1);
 lx.globalAlpha=1;cx.drawImage(lc,0,0,W,H)}
function fxBoom(g,x,y,size,col){g.parts.push({x,y,vx:0,vy:0,life:.24,max:.24,size,col:col||'#ffd27a',k:'flash'});
 for(let i=0;i<5;i++)g.parts.push({x:x+rnd(-size*.3,size*.3),y:y+rnd(-size*.3,size*.3),vx:rnd(-25,25),vy:rnd(-35,-5),life:rnd(.9,1.6),max:1.6,size:size*rnd(.22,.4),k:'smoke'});
 for(let i=0;i<7;i++){const a=rnd(0,TAU),s=rnd(80,260);g.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.6,1.2),max:1.2,size:rnd(3,7),rot:rnd(0,TAU),vr:rnd(-10,10),k:'debris'})}}

const snow=[];{const r=mulberry(7);for(let i=0;i<90;i++)snow.push({x:r()*900,y:r()*900,s:.6+r()*1.8,d:.3+r()*.7})}
const fgDust=[];{const r=mulberry(11);for(let i=0;i<14;i++)fgDust.push({x:r(),y:r(),s:6+r()*12,d:1.35+r()*.4,ph:r()*TAU})}
function render(g){
 if(g.v3&&!g.scopePass&&!g.demo){v3Frame(g);cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);wpnSpring(g,V3.dt||1/60);drawFPWeapon(g);drawADSScope(g,V3.ads||0);if(g.P.hurtFlash>0){cx.fillStyle=`rgba(255,40,80,${g.P.hurtFlash*.5})`;cx.fillRect(0,0,W,H)}if(g.failT<=0){drawObjBars(g);drawRadar(g)}return}
 const act=ACTS[g.m.act],AB=act.base,L=g.L,t=g.t,fx=FX(),P=g.P;
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
 const bg=cx.createLinearGradient(0,0,0,H);const dp=clamp(g.cam.y/L.h,0,1);bg.addColorStop(0,act.bg[0]);bg.addColorStop(.55,act.bg[1]);bg.addColorStop(1,act.bg[2]);cx.fillStyle=bg;cx.fillRect(0,0,W,H);
 const {x:sx,y:sy}=cine62Shake(g);
 const enterWorld=()=>{cx.save();cx.translate(W/2+sx+(g.screenOff?g.screenOff.x:0),H/2+sy+(g.screenOff?g.screenOff.y:0));cx.scale(VS,VS);cx.translate(-g.cam.x,-g.cam.y)};
 enterWorld();
 const so=g.screenOff||{x:0,y:0},vl=g.cam.x-(W/2+so.x)/VS-120,vr=g.cam.x+(W/2-so.x)/VS+120,vt=g.cam.y-(H/2+so.y)/VS-120,vb=g.cam.y+(H/2-so.y)/VS+120;
 const vis=(x,y,r)=>x+r>vl&&x-r<vr&&y+r>vt&&y-r<vb;
 cx.save();cx.beginPath();cx.rect(0,0,L.w,L.h);cx.clip();cx.fillStyle=act.bg[1];cx.fillRect(vl,vt,vr-vl,vb-vt);if(fx){const gp=landGround(act.gnd);fillPat(gp,0,0,1/(gp.__ts||1),vl,vt,vr-vl,vb-vt)}cx.restore();
 cx.fillStyle=AB===2?'rgba(255,255,255,.7)':AB===3?'rgba(255,120,60,.45)':'rgba(255,240,170,.5)';for(const m of L.motes){if(!vis(m.x,m.y,4))continue;cx.globalAlpha=.5+.3*Math.sin(t*1.5+m.ph);cx.beginPath();cx.arc(m.x,m.y,m.s,0,TAU);cx.fill()}cx.globalAlpha=1;
 if(L.sea)drawSea(g,t);if(L.urb)drawCity(g);else if(L.lm||(L.carve&&g.m.omr)){drawLandmarkGround(g,t);drawHerd(g,t)}
 if(g.ext){const e=g.ext;cx.save();cx.translate(e.x,e.y);cx.globalCompositeOperation='lighter';const pr=e.r+Math.sin(t*3)*6;cx.strokeStyle='rgba(63,240,255,.8)';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,pr,0,TAU);cx.stroke();
  cx.setLineDash([14,10]);cx.lineDashOffset=-t*30;cx.strokeStyle='rgba(63,240,255,.45)';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,pr+12,0,TAU);cx.stroke();cx.setLineDash([]);
  cx.strokeStyle='rgba(63,240,255,.3)';cx.lineWidth=12;cx.beginPath();cx.arc(0,0,((t*50)%e.r),0,TAU);cx.stroke();
  const bm=cx.createLinearGradient(0,-600,0,0);bm.addColorStop(0,'rgba(63,240,255,0)');bm.addColorStop(1,'rgba(63,240,255,.25)');cx.fillStyle=bm;cx.fillRect(-26,-600,52,600);cx.restore();
  cx.fillStyle='#3ff0ff';cx.font='700 14px "Rajdhani",sans-serif';cx.textAlign='center';cx.fillText(e.label||'EXTRACT',e.x,e.y+5)}
 for(const k of L.kelp){if(vis(k.x,k.y,k.len))drawVeg(k,act.veg,t)}
 if(((g.purgeT=(g.purgeT||0)+1)%180)===0){for(const k of L.rocks)if(k.spr&&!vis(k.x,k.y,k.r+1400))k.spr=null}
 sunSet(act);silFrame++;for(const k of L.rocks){if(k.inv||!vis(k.x,k.y,k.spr?k.spr.half+k.r*.62:k.r*2.2))continue;if(!k.spr){const tr=!!(k.jt||act.tree!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100);const sp=tr?treeSprite(k,act.tree):rockSprite(k,g.m.act);sp.tree=tr;k.spr=bakeSil(sp,k)}const q=k.spr;cx.drawImage(q.c,k.x-q.l,k.y-q.t,q.w,q.h2)}
 for(const j of L.jellies){if(vis(j.x,j.y,30))drawFly(cx,j,t,AB)}
 cx.fillStyle='rgba(10,12,8,.8)';cx.fillRect(-2000,-2000,L.w+4000,2000);cx.fillRect(-2000,L.h,L.w+4000,2000);cx.fillRect(-2000,0,2000,L.h);cx.fillRect(L.w,0,2000,L.h);
 cx.strokeStyle='rgba(63,240,255,.15)';cx.lineWidth=2;cx.setLineDash([10,14]);cx.strokeRect(0,0,L.w,L.h);cx.setLineDash([]);
 drawMap90(g,cx,vis);
 for(const p of g.pods){if(p.got||!vis(p.x,p.y,30))continue;const col=p.secret?'#c77dff':'#ffd84a';const by=Math.sin(t*2+p.ph)*4;cx.save();cx.translate(p.x,p.y+by);archive70Icon(cx);cx.fillStyle=col;cx.font='800 8px Oxanium,sans-serif';cx.textAlign='center';cx.fillText('HISTORY',0,22);cx.strokeStyle=col;cx.lineWidth=1.5;cx.globalAlpha=.5+.5*Math.sin(t*4+p.ph);cx.beginPath();cx.arc(0,0,22,0,TAU);cx.stroke();cx.restore()}
 phys65Draw2D(g,cx,vis);story66Draw2D(g,cx,vis);lw60DrawGround(g,cx,vis);if(g.fv)fvDraw2D(g,t);if(g.tf)tfDraw2D(g);if(g.omr)guard('omr2d',()=>omrDraw2D(g,t));
 for(const c of g.cages){if(!vis(c.x,c.y,50))continue;
  if(c.open){/* open cage stays a solid frame: three barred sides, door swung out on its hinge */cx.save();cx.translate(c.x,c.y);cx.rotate((c.dir??Math.PI/2)-Math.PI/2);cx.strokeStyle='#8a99ad';cx.lineWidth=3;cx.beginPath();cx.moveTo(-36,36);cx.lineTo(-36,-36);cx.lineTo(36,-36);cx.lineTo(36,36);cx.stroke();
   cx.lineWidth=1.5;cx.beginPath();for(let i=-2;i<=2;i++){cx.moveTo(i*12,-36);cx.lineTo(i*12,-30)}cx.stroke();cx.lineWidth=3;cx.beginPath();cx.moveTo(-36,36);cx.lineTo(-36-27,36+66);cx.stroke();cx.restore()}
  if(c.rescued){const k=clamp((c.rt-3.6)/.9,0,1);cx.globalAlpha=1-k;drawCreature(cx,c.sp,c.ax??c.x,c.ay??c.y,.9,t,c.ra??-Math.PI/2);cx.globalAlpha=1;continue}
  dynSil(cx,c,c.x,c.y,52,11,SUN2.a,x=>{drawCreature(x,c.sp,c.x,c.y,.85,t,c.open?Math.sin(t*2+c.ph)*.3:0);if(!c.open){x.save();x.translate(c.x,c.y);x.rotate((c.dir??Math.PI/2)-Math.PI/2);x.strokeStyle='#000';x.lineWidth=3;x.strokeRect(-30,-26,60,52);x.beginPath();for(let i=-2;i<=2;i++){x.moveTo(i*12,-26);x.lineTo(i*12,26)}x.stroke();x.restore()}},6);drawCreature(cx,c.sp,c.x,c.y+Math.sin(t*2+c.ph)*3,.85,t,c.open?Math.sin(t*2+c.ph)*.3:0);
  if(!c.open){cx.save();cx.translate(c.x,c.y);cx.rotate((c.dir??Math.PI/2)-Math.PI/2);cx.translate(-c.x,-c.y);cx.strokeStyle='#8a99ad';cx.lineWidth=3;rr(cx,-30+c.x,-26+c.y,60,52,6);cx.stroke();cx.beginPath();for(let i=-2;i<=2;i++){cx.moveTo(c.x+i*12,c.y-26);cx.lineTo(c.x+i*12,c.y+26)}cx.stroke();cx.strokeStyle='rgba(255,255,255,.25)';cx.lineWidth=1;cx.beginPath();cx.moveTo(c.x-27,c.y-25);cx.lineTo(c.x+27,c.y-25);cx.stroke();
   cx.fillStyle='#ff3d6e';rr(cx,c.x-7,c.y+19,14,11,2);cx.fill();cx.fillStyle='#ffd84a';cx.fillRect(c.x-1.5,c.y+22,3,5);cx.restore();
   cx.fillStyle='rgba(0,0,0,.5)';cx.fillRect(c.x-30,c.y-38,60,4);cx.fillStyle='#b9c8db';cx.fillRect(c.x-30,c.y-38,60*Math.max(0,c.hp/6),4)}
  else{cx.strokeStyle='rgba(92,242,160,.7)';cx.lineWidth=2;cx.beginPath();cx.arc(c.x,c.y,34+Math.sin(t*5)*4,0,TAU);cx.stroke()}}
 for(const c of g.caches||[]){if(!vis(c.x,c.y,30))continue;cx.fillStyle='#5f5030';rr(cx,c.x-18,c.y-13,36,26,3);cx.fill();cx.fillStyle=c.cd>0?'#3a3220':'#ffcf3a';cx.fillRect(c.x-15,c.y-2,30,4)}
 for(const o of g.gear152||[]){
  if(o.era!==g.tf?.era||!vis(o.x,o.y,24))continue;
  cx.save();cx.translate(o.x,o.y);cx.fillStyle='#0a1725';cx.strokeStyle=o.k.color;cx.lineWidth=g.near152===o?4:2;
  if(g.near152===o){cx.beginPath();cx.arc(0,0,21,0,TAU);cx.stroke()}
  cx.beginPath();cx.arc(0,0,15,0,TAU);cx.fill();cx.stroke();cx.fillStyle=o.k.color;cx.fillRect(-9,-4,18,5);cx.fillRect(-6,0,4,7);cx.restore()
 }
 for(const p of g.pk){if(!vis(p.x,p.y,10))continue;cx.save();cx.translate(p.x,p.y);
  if(p.type==='scrap'){cx.rotate(t*2+p.x*.1);const s=5;cx.fillStyle='#e8b52c';cx.beginPath();cx.moveTo(0,-s*1.3);cx.lineTo(s,0);cx.lineTo(0,s*1.3);cx.lineTo(-s,0);cx.closePath();cx.fill();cx.fillStyle='#fff3b0';cx.beginPath();cx.moveTo(0,-s*1.3);cx.lineTo(s*.55,-s*.25);cx.lineTo(0,0);cx.lineTo(-s*.55,-s*.25);cx.closePath();cx.fill()}
  else if(p.type==='ammo'){cx.rotate(Math.sin(t*2+p.x)*.2);cx.fillStyle='#5f6a30';rr(cx,-9,-6,18,12,2);cx.fill();cx.fillStyle='#ffd84a';cx.fillRect(-9,-1.5,18,3)}
  else if(p.type==='pw'){const d=PW[p.pw];cx.fillStyle='rgba(3,17,29,.85)';cx.beginPath();cx.arc(0,0,11,0,TAU);cx.fill();cx.strokeStyle=d.col;cx.lineWidth=2.5;cx.beginPath();cx.arc(0,0,11+Math.sin(t*6)*1.5,0,TAU);cx.stroke();cx.fillStyle=d.col;cx.font='700 13px "Rajdhani",sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(d.ch,0,1);cx.textBaseline='alphabetic'}
  else{cx.rotate(Math.sin(t*2+p.x)*.3);cx.fillStyle=metal(cx,6,'#8dffc4','#1fae66');rr(cx,-10,-6.5,20,13,6.5);cx.fill();cx.fillStyle='#fff';cx.fillRect(-4.5,-1.3,9,2.6);cx.fillRect(-1.3,-4.5,2.6,9)}cx.restore()}
 for(const p of g.parts)if(p.k==='ink'){cx.fillStyle=`rgba(40,42,48,${.55*p.life/p.max})`;cx.beginPath();cx.arc(p.x,p.y,p.size*(1.2-.4*p.life/p.max),0,TAU);cx.fill()}
 for(const e of g.en){if(e.dead||!vis(e.x,e.y,e.r+60))continue;dynSil(cx,e,e.x,e.y,e.r*1.8+12,enLift(e),SUN2.a*(e.cloak?.2:1),x=>drawEnemy(x,e,t),e.stat?12:e.boss?2:4)}
 for(const p of (g.prey||[])){if(!vis(p.x,p.y,p.def.hl+p.def.rr+20))continue;if(!p.dead)dynSil(cx,p,p.x,p.y,(p.def.hl+p.def.rr)*1.3+12,p.def.rr*.6+5,SUN2.a,x=>drawPrey(x,p,t));drawPrey(cx,p,t)}
 for(const c of (g.civs||[])){if(c.safe&&c.st>1.2||!vis(c.x,c.y,40))continue;cx.globalAlpha=c.safe?clamp(1-c.st/1.2,0,1):1;dynSil(cx,c,c.x,c.y,c.r*2.6+16,c.r*.6+5,SUN2.a,x=>drawCreature(x,c.sp,c.x,c.y,c.sp==='fish'?1.15:.9,t,c.ang));drawCreature(cx,c.sp,c.x,c.y,c.sp==='fish'?1.15:.9,t,c.ang);cx.globalAlpha=1}
 for(const e of g.en){if(e.dead&&!e.dying)continue;if(!vis(e.x,e.y,e.r+60))continue;drawEnemy(cx,e,t);if(e.shieldUp){cx.fillStyle='rgba(127,200,255,.14)';cx.strokeStyle='rgba(127,200,255,.75)';cx.lineWidth=3;cx.beginPath();cx.arc(e.x,e.y,e.r+14+Math.sin(t*4)*2,0,TAU);cx.fill();cx.stroke()}}
 if(g.boss&&g.boss.dead&&g.boss.dying>0){cx.globalAlpha=clamp(g.boss.dying/2.4,0,1);drawEnemy(cx,Object.assign({},g.boss,{flash:Math.sin(t*30)>0?.1:0}),t);cx.globalAlpha=1}
 if(!g.demo&&!g.snipe&&ally('echo')&&P.hp>0){dynSil(cx,g.echo,g.echo.x,g.echo.y,34,30,SUN2.a*.8,x=>drawCreature(x,'scoutdrone',g.echo.x,g.echo.y,.9,t,g.echo.ang));drawCreature(cx,'scoutdrone',g.echo.x,g.echo.y,.9,t,g.echo.ang)}
 if((P.hp>0||g.demo)&&!g.snipe){{const z=P.z||0;dynSil(cx,P,P.x,P.y,54,15+z*.6,SUN2.a*(1-Math.min(.6,z/300)),x=>drawHero(x,{x:P.x,y:P.y,ang:P.ang,s:.95*(1-.1*(P.crouch||0)),walk:motion67DrawWalk(g),wph:motion67DrawPhase(g,t),side:motion67DrawSide(g),weaponKey:P.weapon,rifle:P.weapon==='sniper'}),1)}
  if(P.frenzy>0){cx.strokeStyle='rgba(255,138,31,.6)';cx.lineWidth=3;cx.beginPath();cx.arc(P.x,P.y,40+Math.sin(t*20)*3,0,TAU);cx.stroke()}
  if(!g.demo&&P.pw&&P.pw.bubble){const bg=cx.createRadialGradient(P.x,P.y,20,P.x,P.y,52);bg.addColorStop(0,'rgba(92,242,160,0)');bg.addColorStop(1,'rgba(92,242,160,.28)');cx.fillStyle=bg;cx.beginPath();cx.arc(P.x,P.y,52,0,TAU);cx.fill();cx.strokeStyle='rgba(180,255,220,.7)';cx.lineWidth=2;cx.stroke()}
  if(!g.demo&&P.pw&&P.pw.over&&P.swim>.3){for(let k=1;k<=2;k++)drawHero(cx,{x:P.x-P.vx*.04*k,y:P.y-P.vy*.04*k,ang:P.ang,s:.95,alpha:.15})}
  if(!g.demo&&P.shield>0){cx.strokeStyle='rgba(111,209,138,.55)';cx.lineWidth=2.5;cx.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6+t*.5;cx.lineTo(P.x+Math.cos(a)*44,P.y+Math.sin(a)*44)}cx.closePath();cx.stroke();cx.fillStyle='rgba(111,209,138,.06)';cx.fill()}
  if(!(P.inv>0&&Math.sin(t*40)>0&&P.dash<=0)){
   if(P.dash>0){for(let k=1;k<=3;k++)drawHero(cx,{x:P.x-P.vx*.02*k,y:P.y-P.vy*.02*k,ang:P.ang,s:.95,alpha:.2})}
   drawHero(cx,{x:P.x,y:P.y-(P.z||0)*.5,ang:P.ang,s:.95*(1+(P.z||0)*.004)*(1-.1*(P.crouch||0)),walk:motion67DrawWalk(g),wph:motion67DrawPhase(g,t),side:motion67DrawSide(g),weaponKey:P.weapon,rifle:P.weapon==='sniper',flash:P.hurtFlash>0})}}
 for(const b of g.bl){if(!vis(b.x,b.y,20))continue;
  if(b.f){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));cx.fillStyle=b.col||'#ff8a1f';rr(cx,-8,-2.6,13,5.2,2.4);cx.fill();cx.fillStyle='#2f6dff';rr(cx,4,-2.8,5,5.6,2.6);cx.fill();cx.fillStyle='rgba(255,255,255,.5)';cx.fillRect(-6,-2,9,1);cx.restore()}
  else{cx.globalCompositeOperation='lighter';cx.fillStyle=b.col;cx.beginPath();cx.arc(b.x,b.y,b.r,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.arc(b.x,b.y,b.r*.45,0,TAU);cx.fill();cx.globalCompositeOperation='source-over'}}
 for(const p of g.parts){if(p.k==='ink'||p.k==='flash')continue;const a=clamp(p.life/p.max,0,1);
  if(p.k==='spark'){cx.fillStyle=p.col;cx.globalAlpha=a;cx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size)}
  else if(p.k==='bub'){cx.fillStyle=act.dust||DUST[AB];cx.globalAlpha=a*.35;cx.beginPath();cx.arc(p.x,p.y,p.size*(2.2-a),0,TAU);cx.fill()}
  else if(p.k==='ring'){cx.strokeStyle=p.col;cx.globalAlpha=a;cx.lineWidth=3*a+1;cx.beginPath();cx.arc(p.x,p.y,p.size*(1-a*.7),0,TAU);cx.stroke()}
  else if(p.k==='smoke'){cx.fillStyle='rgba(90,90,90,1)';cx.globalAlpha=a*.2;cx.beginPath();cx.arc(p.x,p.y,p.size*(1.7-a*.7),0,TAU);cx.fill()}
  else if(p.k==='coin'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.life*9);cx.scale(Math.cos(p.life*12),1);cx.globalAlpha=a;cx.fillStyle='#ffd84a';cx.fillRect(-p.size/2,-p.size/2,p.size,p.size);cx.fillStyle='#fff6c2';cx.fillRect(-p.size/2,-p.size/2,p.size/2,p.size/2);cx.restore()}
  else if(p.k==='debris'){cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);cx.globalAlpha=a;cx.fillStyle='#4a586c';cx.fillRect(-p.size/2,-p.size/3,p.size,p.size*.66);cx.fillStyle='#ffb25c';cx.globalAlpha=a*a;cx.fillRect(-p.size/2,-p.size/3,p.size*.4,p.size*.3);cx.restore()}
  else if(p.k==='txt'){cx.globalAlpha=a;cx.font=`700 ${p.fs||15}px "Rajdhani",sans-serif`;cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(3,17,29,.8)';cx.strokeText(p.txt,p.x,p.y);cx.fillStyle=p.col;cx.fillText(p.txt,p.x,p.y)}}
 for(const s of L.schools){if(!vis(s.x,s.y,140))continue;const ca=Math.cos(s.ang),sa=Math.sin(s.ang);for(const f of s.fish){const lx0=f.ox*1.6+Math.sin(t*2+f.ph)*5,ly0=f.oy*1.6+Math.cos(t*1.7+f.ph)*4,bx=s.x+lx0*ca-ly0*sa,by=s.y+lx0*sa+ly0*ca;cx.globalAlpha=.18;drawBird(cx,bx+40,by+60,s.ang,f.s*1.1,'#000',t,f.ph);cx.globalAlpha=1;drawBird(cx,bx,by,s.ang+Math.sin(t*3+f.ph)*.1,f.s*1.1,AB===2?'#2a3440':'#3a2e26',t,f.ph)}}
 cx.globalAlpha=1;cx.restore();
 if(fx&&!g.scopePass&&AB<3&&!act.dark){if(!cloudSpr){cloudSpr=document.createElement('canvas');cloudSpr.width=cloudSpr.height=256;const q=cloudSpr.getContext('2d');const r=mulberry(5);for(let i=0;i<9;i++){const x=60+r()*136,y=60+r()*136,rad=40+r()*50,gg=q.createRadialGradient(x,y,0,x,y,rad);gg.addColorStop(0,'rgba(0,0,0,.55)');gg.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gg;q.fillRect(0,0,256,256)}}
  const span=2600*VS;for(let i=0;i<4;i++){const wx=((i*900+t*22-g.cam.x)*VS%span+span)%span-span*.25+W/2-span*.25,wy=((i*640+t*9-g.cam.y)*VS%(span*.8)+span*.8)%(span*.8)-span*.2+H/2-span*.2,sz=820*VS;cx.globalAlpha=.2;cx.drawImage(cloudSpr,wx-sz/2,wy-sz/2,sz,sz)}cx.globalAlpha=1}
 {const dk=act.dark??[0,0,0,.55][AB];if(fx&&dk>0&&!g.scopePass)drawDarkness(g,dk*(g.demo?.85:1))}
 enterWorld();cx.globalCompositeOperation='lighter';glowK=(AB<3&&!act.dark)?.55:1;
 if(AB>=3)for(const j of L.jellies)if(vis(j.x,j.y,60))glow(cx,j.x,j.y,20*j.s,'#e8ff9a',.3+.15*Math.sin(t*3+j.ph));
 if(g.ext)glow(cx,g.ext.x,g.ext.y,160,'#3ff0ff',.25);
 for(const p of g.pods)if(!p.got&&vis(p.x,p.y,40))glow(cx,p.x,p.y,42,p.secret?'#c77dff':'#ffd84a',.4);
 for(const c of g.cages)if(c.open&&!c.rescued&&vis(c.x,c.y,60))glow(cx,c.x,c.y,60,'#5cf2a0',.3);
 for(const p of g.pk)if(vis(p.x,p.y,30))glow(cx,p.x,p.y,p.type==='scrap'?16:26,p.type==='scrap'?'#ffd84a':p.type==='pw'?PW[p.pw].col:'#5cf2a0',.55);
 for(const e of g.en){if(e.dead||!vis(e.x,e.y,e.r+80))continue;const lg=LG[e.type];if(!lg)continue;let col=lg[0],a=lg[2];
  if(e.type==='mine')a=e.st==='arm'?(Math.sin(t*30)>0?.9:.2):.22+.18*Math.sin(t*3+e.seed);if(e.type==='crown'&&e.st==='open')col='#ffd84a';if(e.cloak)a*=.12;if(e.intro>0)a*=.5;glow(cx,e.x,e.y,lg[1],col,a)}
 for(const b of g.bl){if(!vis(b.x,b.y,30))continue;if(b.f){const sp=hyp(b.vx,b.vy)||1;cx.globalAlpha=.55;cx.strokeStyle=b.col||'#ff8a1f';cx.lineWidth=3;cx.beginPath();cx.moveTo(b.x,b.y);cx.lineTo(b.x-b.vx/sp*30,b.y-b.vy/sp*30);cx.stroke();glow(cx,b.x,b.y,16,b.col||'#ff8a1f',.5)}else glow(cx,b.x,b.y,b.r*4.2,b.col,.5)}
 if((P.hp>0||g.demo)&&!g.snipe){const ca=Math.cos(P.ang),sa=Math.sin(P.ang);glow(cx,P.x+ca*14,P.y+sa*14,24,'#3ff0ff',.35);if(AB>=3||act.dark)glow(cx,P.x+ca*60,P.y+sa*60,60,'#fff2c8',.35);if(P.frenzy>0)glow(cx,P.x,P.y,80,'#ff8a1f',.35);if(!g.demo&&P.shield>0)glow(cx,P.x,P.y,56,'#6fd18a',.12)}
 if(!g.demo&&!g.snipe&&ally('echo')&&P.hp>0)glow(cx,g.echo.x,g.echo.y,30,'#7fc8ff',.25);
 for(const p of g.parts)if(p.k==='tracer'){const a=clamp(p.life/p.max,0,1);cx.globalAlpha=a;cx.strokeStyle='#ffe6b0';cx.lineWidth=3/Math.max(VS,.3);cx.beginPath();cx.moveTo(p.x0,p.y0);cx.lineTo(p.x,p.y);cx.stroke();cx.globalAlpha=a*.4;cx.lineWidth=9/Math.max(VS,.3);cx.stroke()}
 if(!g.demo&&!g.snipe&&P.weapon==='sniper'&&P.hp>0&&P.aimA!==undefined){const ax=Math.cos(P.aimA),ay=Math.sin(P.aimA);let len=950;for(let d=40;d<950;d+=20){if(rockHitB(L,P.x+ax*d,P.y+ay*d,0)){len=d;break}}cx.globalAlpha=.35+.1*Math.sin(t*12);cx.strokeStyle='#ff3d6e';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(P.x+ax*30,P.y+ay*30);cx.lineTo(P.x+ax*len,P.y+ay*len);cx.stroke();glow(cx,P.x+ax*len,P.y+ay*len,14,'#ff3d6e',.7)}
 for(const p of g.parts)if(p.k==='flash'){const a=clamp(p.life/p.max,0,1);glow(cx,p.x,p.y,p.size*(1+.6*(1-a)),p.col,a)}
 cx.globalAlpha=1;glowK=1;cx.globalCompositeOperation='source-over';cx.restore();
 if(fx&&!g.scopePass){const ai=AB,lw=lw60Atmosphere(g),wa=lw?lw.cloud:1;if(ai===2){cx.fillStyle='rgba(255,255,255,'+(.85*wa)+')';for(const s2 of snow){const x=((s2.x*1.6-g.cam.x*VS*s2.d*.8+Math.sin(t+s2.y)*20)%1440+1440)%1440,y=((s2.y*1.6-g.cam.y*VS*s2.d*.8+t*60*s2.d)%1440+1440)%1440;for(let ox=0;ox<W;ox+=1440)for(let oy=0;oy<H;oy+=1440){cx.beginPath();cx.arc(x+ox,y+oy,s2.s*1.3,0,TAU);cx.fill()}}}
  if(ai===3){cx.strokeStyle='rgba(190,205,230,'+(.35*wa)+')';cx.lineWidth=1.5;cx.beginPath();for(const s2 of snow){const x=((s2.x*1.6-g.cam.x*VS*.9+t*140)%1440+1440)%1440,y=((s2.y*1.6-g.cam.y*VS*.9+t*900*s2.d)%1440+1440)%1440;for(let ox=0;ox<W;ox+=1440)for(let oy=0;oy<H;oy+=1440){cx.moveTo(x+ox,y+oy);cx.lineTo(x+ox-8,y+oy+26)}}cx.stroke();const lt=t%6.3;if(lt<.14){cx.fillStyle=`rgba(225,225,255,${lt<.05||lt>.09?.28:.05})`;cx.fillRect(0,0,W,H)}}}
 if(fx&&!g.scopePass){for(const d of fgDust){const x=((d.x*(W+300)-g.cam.x*VS*d.d*.6+t*8)%(W+300)+W+300)%(W+300)-150,y=((d.y*(H+300)-g.cam.y*VS*d.d*.6+Math.sin(t*.5+d.ph)*20)%(H+300)+H+300)%(H+300)-150;glow(cx,x,y,d.s*2,AB===3?'#ff9a6a':'#fff4d0',.06)}cx.globalAlpha=1}
 if(!g.scopePass){const vg=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,act.fog+'0)');vg.addColorStop(1,act.fog+(.38+(AB===3||act.dark?.2:0))+')');cx.fillStyle=vg;cx.fillRect(0,0,W,H);
 lw60DrawTint(g,cx,W,H);if(!g.demo&&P.hurtFlash>0){cx.fillStyle=`rgba(255,40,80,${P.hurtFlash*.5})`;cx.fillRect(0,0,W,H)}
 if(!g.demo&&!g.snipe&&g.failT<=0&&P.weapon==='sniper')draw2DScope(g);
 if(!g.demo&&!g.snipe&&g.failT<=0){drawObjBars(g);drawIndicators(g);if(fx||true)drawRadar(g)}}
}
/* v83 health bars over objective targets (drills, pylons, relays, bunkers), so every hit visibly counts */
function drawObjBars(g){const v=drawObjBars.v||(drawObjBars.v=typeof THREE!=='undefined'?new THREE.Vector3():null);cx.save();cx.setTransform(DPR,0,0,DPR,0,0);
 for(const e of g.en){if(e.dead||!e.obj||!e.max)continue;let sx,sy,sc=1;
  if(g.v3&&V3.cam&&v){const d=hyp(e.x-g.P.x,e.y-g.P.y);if(d>1400)continue;v.set(e.x,(e.h3||150)+40,e.y).project(V3.cam);if(v.z>1||v.z<-1)continue;sx=(v.x+1)/2*W;sy=(1-v.y)/2*H;sc=clamp(520/Math.max(200,d),.6,1.4)}
  else{sx=(e.x-g.cam.x)*VS+W/2;sy=(e.y-g.cam.y)*VS+H/2-(e.r+18)*VS;}
  if(sx<-60||sx>W+60||sy<-30||sy>H+30)continue;const f=clamp(e.hp/e.max,0,1),bw=70*sc,bh=7*sc;
  cx.fillStyle='rgba(0,0,0,.65)';cx.fillRect(sx-bw/2-2,sy-2,bw+4,bh+4);cx.fillStyle=f>.5?'#ff3dd2':f>.25?'#ffb02e':'#ff3d4e';cx.fillRect(sx-bw/2,sy,bw*f,bh);
  cx.strokeStyle='rgba(255,255,255,.55)';cx.lineWidth=1;cx.strokeRect(sx-bw/2-.5,sy-.5,bw+1,bh+1);
  if(e.flash>0||f<1){cx.font=`700 ${Math.round(10*sc)}px "Oxanium",monospace`;cx.textAlign='center';cx.fillStyle='#fff';cx.fillText(Math.ceil(f*100)+'%',sx,sy-4)}}
 cx.restore()}


/* v82 radar: a real map under the sweep (terrain colour, rocks, walls, buildings), icons instead of dots,
   and a tap / M key opens the full-screen tactical screen (map, objectives, weapon upgrades, skins). */
let radarPos=null,radarT=0;const RMAP={g:null,c:null,k:1};
const GTX_COL={grass:'#3c5a33',forest:'#2c4a2c',redsand:'#7c4a32',sand:'#7e6a48',savanna:'#6e6a3e',snow:'#b9c6cf',ash:'#4a4644'};
function radarMap(g){const rev=g.physics65?.broken||g.rooms190?.broken||0;if(RMAP.g===g&&RMAP.c&&RMAP.rev===rev)return RMAP;const L=g.L,k=Math.min(1024/L.w,1024/L.h),c=document.createElement('canvas');c.width=Math.ceil(L.w*k);c.height=Math.ceil(L.h*k);const x=c.getContext('2d');
 x.fillStyle=GTX_COL[ACT_GTX[g.m.act]]||'#3c5a33';x.fillRect(0,0,c.width,c.height);x.scale(k,k);
 const U=L.urb;if(U){x.fillStyle=U.st.paved?'#3b3d41':'#b49870';x.fillRect(0,0,L.w,L.h);x.fillStyle=U.st.paved?'#77766f':'#a88c62';for(const b of U.blocks)x.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0);x.fillStyle='#c8c2b2';for(const b of U.bld)x.fillRect(b.x0,b.y0,b.x1-b.x0,b.y1-b.y0)}
 x.fillStyle='rgba(20,22,24,.55)';for(const r of L.rocks||[]){x.beginPath();x.arc(r.x,r.y,r.r,0,TAU);x.fill()}
 for(const d of L.decks||[]){if(d.tfE!==undefined)continue;if(!(d.solid||d.wall||d.top>=40))continue;x.fillStyle=d.wall?'#d8d2c2':'rgba(190,184,170,.8)';x.beginPath();for(const[lx,ly]of[[-d.hw,-d.hd],[d.hw,-d.hd],[d.hw,d.hd],[-d.hw,d.hd]])x.lineTo(d.x+lx*d.c-ly*d.s,d.y+lx*d.s+ly*d.c);x.closePath();x.fill()}
 x.setTransform(1,0,0,1,0,0);x.fillStyle='rgba(0,34,44,.42)';x.fillRect(0,0,c.width,c.height);x.strokeStyle='rgba(120,240,255,.10)';x.lineWidth=1;for(let i=0;i<c.width;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i,c.height);x.stroke()}for(let j=0;j<c.height;j+=32){x.beginPath();x.moveTo(0,j);x.lineTo(c.width,j);x.stroke()}
 RMAP.g=g;RMAP.rev=rev;RMAP.c=c;RMAP.k=k;return RMAP}
/* icons: q is the 2D context, s the size in px, a the facing for arrows */
function rIcon(q,k,x,y,s,a){q.save();q.translate(x,y);q.lineJoin='round';const ol=()=>{q.lineWidth=Math.max(1.2,s*.22);q.strokeStyle='rgba(0,0,0,.75)';q.stroke()};
 if(k==='case190'||k==='trace190'){
  q.fillStyle='#101621';q.fillRect(-s,-s*.62,2*s,1.28*s);q.strokeStyle=k==='trace190'?'#71edff':'#ffd670';q.lineWidth=Math.max(1,s*.22);
  q.strokeRect(-s,-s*.62,2*s,1.28*s);q.strokeRect(-s*.4,-s*.94,s*.8,s*.32);q.fillStyle=q.strokeStyle;q.fillRect(-s*.22,-s*.25,s*.44,s*.45)
 }
 else if(k==='enemy'){q.rotate(a||0);q.beginPath();q.moveTo(s,0);q.lineTo(-s*.7,-s*.7);q.lineTo(-s*.3,0);q.lineTo(-s*.7,s*.7);q.closePath();ol();q.fillStyle='#ff4a5e';q.fill()}
 else if(k==='drone'){q.beginPath();for(let i=0;i<4;i++){const t=i/4*TAU+Math.PI/4;q.moveTo(Math.cos(t)*s*.9+s*.32,Math.sin(t)*s*.9);q.arc(Math.cos(t)*s*.9,Math.sin(t)*s*.9,s*.32,0,TAU)}ol();q.fillStyle='#ff6a7a';q.fill();q.beginPath();q.arc(0,0,s*.35,0,TAU);q.fill()}
 else if(k==='turret'){q.beginPath();q.rect(-s*.7,-s*.7,s*1.4,s*1.4);ol();q.fillStyle='#ff4a5e';q.fill();q.rotate(a||0);q.fillRect(0,-s*.18,s*1.3,s*.36)}
 else if(k==='mine'){q.beginPath();q.moveTo(0,-s);q.lineTo(s*.95,s*.75);q.lineTo(-s*.95,s*.75);q.closePath();ol();q.fillStyle='#ffd84a';q.fill();q.fillStyle='#1a1400';q.fillRect(-s*.1,-s*.45,s*.2,s*.7);q.fillRect(-s*.1,s*.38,s*.2,s*.2)}
 else if(k==='boss'){q.beginPath();q.arc(0,-s*.15,s*1.05,0,TAU);ol();q.fillStyle='#ff3d6e';q.fill();q.fillStyle='#1a0006';q.beginPath();q.arc(-s*.38,-s*.25,s*.26,0,TAU);q.arc(s*.38,-s*.25,s*.26,0,TAU);q.fill();q.fillRect(-s*.45,s*.42,s*.9,s*.22);q.fillStyle='#ff3d6e';for(const t of[-.25,0,.25])q.fillRect(s*t-s*.04,s*.42,s*.08,s*.22)}
 else if(k==='rescue'){q.fillStyle='#5cf2a0';q.strokeStyle='rgba(0,0,0,.75)';q.lineWidth=Math.max(1,s*.18);q.beginPath();q.ellipse(0,s*.3,s*.55,s*.45,0,0,TAU);q.stroke();q.fill();for(const[tx,ty]of[[-.62,-.25],[-.22,-.62],[.22,-.62],[.62,-.25]]){q.beginPath();q.arc(tx*s,ty*s,s*.24,0,TAU);q.stroke();q.fill()}}
 else if(k==='intel'){q.beginPath();q.moveTo(-s*.7,-s*.9);q.lineTo(s*.3,-s*.9);q.lineTo(s*.7,-s*.5);q.lineTo(s*.7,s*.9);q.lineTo(-s*.7,s*.9);q.closePath();ol();q.fillStyle='#ffd84a';q.fill();q.fillStyle='rgba(60,40,0,.75)';for(const yy of[-.2,.15,.5])q.fillRect(-s*.45,yy*s,s*.9,s*.12)}
 else if(k==='destroy'){q.strokeStyle='rgba(0,0,0,.75)';q.lineWidth=s*.55;q.beginPath();q.arc(0,0,s*.75,0,TAU);q.stroke();q.strokeStyle='#ff3dd2';q.lineWidth=s*.28;q.stroke();q.beginPath();for(const[a1,b1]of[[0,1],[0,-1],[1,0],[-1,0]]){q.moveTo(a1*s*.35,b1*s*.35);q.lineTo(a1*s*1.15,b1*s*1.15)}q.stroke();q.fillStyle='#ff3dd2';q.beginPath();q.arc(0,0,s*.16,0,TAU);q.fill()}
 else if(k==='extract'){q.beginPath();q.arc(0,0,s*1.05,0,TAU);ol();q.fillStyle='#14b8d0';q.fill();q.fillStyle='#fff';q.font=`700 ${Math.round(s*1.3)}px "Oxanium",monospace`;q.textAlign='center';q.textBaseline='middle';q.fillText('H',0,s*.05)}
 else if(k==='time61'){q.beginPath();q.moveTo(0,-s);q.lineTo(s,0);q.lineTo(0,s);q.lineTo(-s,0);q.closePath();ol();q.fillStyle='#d7a2ff';q.fill()}
 else if(k==='op66'||k==='courier66'){q.beginPath();q.rect(-s*.72,-s*.72,s*1.44,s*1.44);ol();q.fillStyle=k==='op66'?'#ffcc74':'#65c8ff';q.fill()}
 else if(k==='survey'){q.beginPath();q.moveTo(0,-s);q.lineTo(s,0);q.lineTo(0,s);q.lineTo(-s,0);q.closePath();ol();q.fillStyle='#83f4ce';q.fill()}
 else if(k==='ally'){q.beginPath();q.arc(0,0,s*.7,0,TAU);ol();q.fillStyle='#5aa8ff';q.fill()}
 else if(k==='player'){q.rotate(a||0);q.beginPath();q.moveTo(s*1.3,0);q.lineTo(-s*.8,-s*.85);q.lineTo(-s*.35,0);q.lineTo(-s*.8,s*.85);q.closePath();q.lineWidth=2;q.strokeStyle='rgba(0,0,0,.8)';q.stroke();q.fillStyle='#ffffff';q.fill()}
 else{q.beginPath();q.arc(0,0,s*.6,0,TAU);ol();q.fillStyle='#3ff0ff';q.fill()}
 q.restore()}
function enemyIcon(e){return e.boss?'boss':e.type==='mine'?'mine':e.type==='drone'?'drone':e.type==='turret'?'turret':e.obj?'destroy':'enemy'}
function radarItems(g){const out=[];
 if(g.rooms190)for(const f of g.rooms190.files)if(!f.got)out.push({k:f.d.dead65?'trace190':'case190',x:f.d.x,y:f.d.y});
 for(const e of g.en){if(e.dead||e.cloak)continue;if(e.obj){continue}out.push({k:enemyIcon(e),x:e.x,y:e.y,a:typeof e.ang==='number'?e.ang:null,ping:true})}
 for(const o of objTargets(g))if(!o.small)out.push({k:o.k||'obj',x:o.x,y:o.y});for(const p of lw60Points(g))if(!p.done&&!p.blocked)out.push({k:'survey',x:p.x,y:p.y});const tp=tf61MapPoint(g);if(tp)out.push({k:'time61',x:tp.x,y:tp.y});for(const {p,k} of story66Markers(g))out.push({k,x:p.x,y:p.y});return out}
function drawRadar(g){if(!document.body.classList.contains('tacOn')){document.body.classList.add('tacOn');if(!S.seen.tacHint&&!g.demo){S.seen.tacHint=1;persist();setTimeout(()=>toast('Map','Tap the radar (or press M) for objectives, weapon upgrades and skins.'),2500)}}radarT-=1/60;if(!radarPos||radarT<=0){radarT=.5;const b=$('#pauseBtn').getBoundingClientRect();radarPos={x:b.right-52,y:b.bottom+66};radarBtnPlace()}
 const R=g.v3?60:52,cxr=radarPos.x-(g.v3?8:0),cyr=radarPos.y+(g.v3?10:0),P=g.P,rng=900,t=g.t,k=R/rng,rot=g.v3?-(g.yaw||0)-Math.PI/2:0;if(cxr<R||cyr+R>H)return;radarPos.cx=cxr;radarPos.cy=cyr;radarPos.R=R;
 const rm=radarMap(g);cx.save();cx.translate(cxr,cyr);cx.beginPath();cx.arc(0,0,R,0,TAU);cx.fillStyle='rgba(3,14,20,.9)';cx.fill();cx.save();cx.clip();cx.rotate(rot);
 cx.globalAlpha=.92;cx.drawImage(rm.c,-P.x*k,-P.y*k,g.L.w*k,g.L.h*k);cx.globalAlpha=1;tf61MapWalls(g,cx,-P.x*k,-P.y*k,k);
 cx.strokeStyle='rgba(255,90,90,.55)';cx.lineWidth=1.5;cx.setLineDash([4,4]);cx.strokeRect(-P.x*k,-P.y*k,g.L.w*k,g.L.h*k);cx.setLineDash([]);
 cx.strokeStyle='rgba(120,240,255,.22)';cx.lineWidth=1;for(const f of[.33,.66])cx.beginPath(),cx.arc(0,0,R*f,0,TAU),cx.stroke();
 const sa=t*1.6%TAU,sw=cx.createRadialGradient(0,0,0,0,0,R);sw.addColorStop(0,'rgba(90,255,200,.28)');sw.addColorStop(1,'rgba(90,255,200,0)');cx.fillStyle=sw;cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,R,sa-.7,sa);cx.closePath();cx.fill();
 for(const it of radarItems(g)){let dx=(it.x-P.x)*k,dy=(it.y-P.y)*k;const d=hyp(dx,dy),edge=d>R-7;if(edge){dx*=(R-7)/d;dy*=(R-7)/d}
  let a=1;if(it.ping){const ang=Math.atan2(dy,dx);let df=(sa-ang)%TAU;if(df<0)df+=TAU;a=.45+.55*Math.max(0,1-df/2.8)}cx.globalAlpha=edge?a*.7:a;
  cx.save();cx.translate(dx,dy);cx.rotate(-rot);rIcon(cx,it.k,0,0,it.k==='boss'?6:it.k==='enemy'?4.6:4.8,it.a!==null&&it.a!==undefined?it.a+rot:0);cx.restore()}
 cx.globalAlpha=1;cx.restore();
 if(g.v3){for(const[l,a]of[['N',0],['E',Math.PI/2],['S',Math.PI],['W',-Math.PI/2]]){const aa=a+rot-Math.PI/2+Math.PI/2;cx.save();cx.rotate(rot+a);cx.translate(0,-(R-9));cx.rotate(-(rot+a));cx.font=(l==='N'?'bold 12px':'10px')+' "Oxanium",monospace';cx.textAlign='center';cx.textBaseline='middle';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.7)';cx.strokeText(l,0,0);cx.fillStyle=l==='N'?'#ffd84a':'rgba(230,245,255,.85)';cx.fillText(l,0,0);cx.restore()}}
 rIcon(cx,'player',0,0,5.5,g.v3?-Math.PI/2:P.ang);cx.restore();
 const ring=cx.createLinearGradient(cxr,cyr-R,cxr,cyr+R);ring.addColorStop(0,'#8ff8ff');ring.addColorStop(1,'#1c8fa6');cx.strokeStyle=ring;cx.lineWidth=3;cx.beginPath();cx.arc(cxr,cyr,R,0,TAU);cx.stroke();
 cx.strokeStyle='rgba(0,0,0,.55)';cx.lineWidth=1;cx.beginPath();cx.arc(cxr,cyr,R+2,0,TAU);cx.stroke();
 const st=objProgress(g);cx.font='700 10px "Oxanium",monospace';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='rgba(0,0,0,.7)';const lab=(I.touch?'TAP':'M')+' · MAP'+(st?'  '+st:'');cx.strokeText(lab,cxr,cyr+R+13);cx.fillStyle='#bff6ff';cx.fillText(lab,cxr,cyr+R+13)}
function objProgress(g){if(!g.objs||!g.objs.length)return'';let h=0,n=0;for(const o of g.objs){h+=Math.min(o.have,o.n);n+=o.n}return h+'/'+n}
function radarBtnPlace(){const b=$('#radarBtn');if(!b||!radarPos)return;const R=(G&&G.v3?60:52)+6,x=radarPos.x-(G&&G.v3?8:0),y=radarPos.y+(G&&G.v3?10:0);b.style.left=(x-R)+'px';b.style.top=(y-R)+'px';b.style.width=b.style.height=(2*R)+'px'}
/* ---------- full-screen tactical screen ---------- */
const TAC={tab:'obj'};
function openTac(tab){if(mode!=='play'||!G||G.snipe||G.winT>0||G.failT>0)return;if(document.pointerLockElement)document.exitPointerLock();mode='pause';resetInput();showOnly('#tac');TAC.tab=tab||TAC.tab||'obj';A.sfx('ui');renderTac();
 setTimeout(()=>{const b=$('#tac [data-tac-close]');b&&b.focus({preventScroll:true})},30)}
function closeTac(){if(mode!=='pause'||$('#tac').hidden)return;resume()}
function tacObjHTML(g){const m=g.m,ns=(m.stages||[m.obj||[]]).length,si=(g.stage||0);
 const icon=t=>({rescue:'rescue',intel:'intel',destroy:'destroy',extract:'extract',boss:'boss',hvt:'enemy',kill:'enemy',wave:'enemy',survive:'ally',escort:'rescue'})[t]||'obj';
 return`<div class="tacSt">Stage ${Math.min(si+1,ns)} of ${ns}</div><ul class="tacObj">${g.objs.map(o=>{const p=o.n?Math.min(1,o.have/o.n):0,done=o.have>=o.n;
  return`<li class="${done?'done':''}"><canvas width="44" height="44" data-ic="${icon(o.t)}"></canvas><div><b>${esc(o.label)}</b><span class="bar"><i style="width:${Math.round(p*100)}%"></i></span><small>${done?'Done':o.t==='survive'?Math.ceil(Math.max(0,o.n-o.have))+' s left':o.n>1?o.have+' / '+o.n:'To do'}</small></div></li>`}).join('')}</ul>
  <p class="tacBrief">${esc(m.brief||'')}</p>`}
function tacMapDraw(g){const cv=$('#tacMap');if(!cv)return;const rect=cv.getBoundingClientRect(),dp=Math.min(2,window.devicePixelRatio||1);cv.width=Math.max(10,Math.round(rect.width*dp));cv.height=Math.max(10,Math.round(rect.height*dp));
 const q=cv.getContext('2d'),rm=radarMap(g),L=g.L,s=Math.min(cv.width/L.w,cv.height/L.h)*.96,ox=(cv.width-L.w*s)/2,oy=(cv.height-L.h*s)/2;q.fillStyle='#03121a';q.fillRect(0,0,cv.width,cv.height);
 q.drawImage(rm.c,ox,oy,L.w*s,L.h*s);tf61MapWalls(g,q,ox,oy,s);q.strokeStyle='rgba(143,248,255,.7)';q.lineWidth=2*dp;q.strokeRect(ox,oy,L.w*s,L.h*s);
 const P=g.P,sz=7*dp;for(const it of radarItems(g))rIcon(q,it.k,ox+it.x*s,oy+it.y*s,it.k==='boss'?sz*1.5:sz,it.a!==null&&it.a!==undefined?it.a:0);
 const pa=g.v3?(g.yaw||0):P.ang;q.save();q.globalAlpha=.25;q.fillStyle='#fff';q.beginPath();q.moveTo(ox+P.x*s,oy+P.y*s);q.arc(ox+P.x*s,oy+P.y*s,90*dp,pa-.5,pa+.5);q.closePath();q.fill();q.restore();rIcon(q,'player',ox+P.x*s,oy+P.y*s,sz*1.3,pa);
 q.font=`700 ${12*dp}px "Oxanium",monospace`;q.fillStyle='#ffd84a';q.textAlign='center';q.fillText('N',cv.width/2,14*dp);
 for(const c of document.querySelectorAll('#tac canvas[data-ic]')){const x=c.getContext('2d');x.clearRect(0,0,44,44);rIcon(x,c.dataset.ic,22,22,11,0)}}
function renderTac(){const g=G;if(!g)return;const el=$('#tac'),tab=(TAC.tab==='journal'&&!lw60SurveyEligible(g)||TAC.tab==='timeline'&&!g.tf||TAC.tab==='ops'&&!story66Available(g))?(TAC.tab='obj'):TAC.tab;let body='';
 if(tab==='obj')body=tacObjHTML(g);
 else if(tab==='journal')body=lw60JournalHTML(g);else if(tab==='timeline')body=tf61JournalHTML(g);else if(tab==='ops')body=story66HTML(g);
 else{const tmp=document.createElement('div');tmp.innerHTML=workshopHTML();const acts=tmp.querySelectorAll('.act');
  if(tab==='wpn')body=`<div class="tacScrap">Scrap <b>${S.scrap}</b></div>`+(acts[1]?acts[1].outerHTML:'');
  else body=(acts[0]?acts[0].outerHTML:'')+(acts[2]?acts[2].outerHTML:'')}
 el.innerHTML=`<div class="tacWrap"><div class="tacMapBox"><div class="tacHead"><span class="eyebrow">${esc(g.m.site||g.m.name)}</span><b>${esc(g.m.name)}</b></div><canvas id="tacMap" aria-label="Map of the area"></canvas>
  <div class="tacLegend">${[['player','You'],['enemy','Enemy'],['boss','Boss'],['mine','Mine'],['destroy','Target'],['rescue','Rescue'],['intel','Intel'],['extract','Exit'],...(lw60SurveyEligible(g)?[['survey','Survey']]:[]),...(g.tf?[['time61','Relay']]:[]),...(story66Available(g)?[['op66','Operation'],['courier66','Courier']]:[])].map(([k,l])=>`<span><canvas width="28" height="28" data-ic="${k}"></canvas>${l}</span>`).join('')}</div></div>
  <div class="tacSide"><div class="tacTabs" role="tablist">${[['obj','Objectives'],['wpn','Weapons'],['skin','Skins'],...(lw60SurveyEligible(g)?[['journal','Journal']]:[]),...(g.tf?[['timeline','Timeline']]:[]),...(story66Available(g)?[['ops','Operations']]:[])].map(([k,l])=>`<button class="tacTab ${tab===k?'on':''}" role="tab" aria-selected="${tab===k}" data-tac-tab="${k}">${l}</button>`).join('')}<button class="tacX" data-tac-close aria-label="Back to the mission">✕</button></div>
  <div class="tacBody">${body}</div><button class="btn primary tacGo" data-tac-close>Back to the mission</button></div></div>`;
 for(const c of document.querySelectorAll('#tac canvas[data-ic]')){const x=c.getContext('2d'),w=c.width;rIcon(x,c.dataset.ic,w/2,w/2,w/4,c.dataset.ic==='player'?-Math.PI/2:0)}
 requestAnimationFrame(()=>tacMapDraw(g))}
function heroSkinLive(){if(!G||!G.v3||!V3.scene||!V3.hero)return;const sc=V3.scene,old=V3.hero;let n=0;try{heroLoad()}catch(_){}
 const swap=()=>{if(V3.hero!==old||V3.g!==G)return;if(!HERO.src){if(HERO.fail||++n>60)return;setTimeout(swap,250);return}sc.remove(old);V3.hero=v3Hero();sc.add(V3.hero);try{hwLoad();pkLoad();heroAttach()}catch(_){}};swap()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#tac button,#radarBtn');if(!t)return;
 if(t.id==='radarBtn'){openTac();return}
 if(t.dataset.tacClose!==undefined){closeTac();return}
 if(t.dataset.story66Choice){story66Choose(G,t.dataset.story66Choice);renderTac();return}
 if(t.dataset.tacTab){TAC.tab=t.dataset.tacTab;A.sfx('ui');renderTac();return}
 const d=t.dataset;if(d.wm||d.hskin||d.skin){const before=S.heroSkin;wmClick(d);if(d.hskin&&S.heroSkin!==before)heroSkinLive();renderTac()}});
addEventListener('resize',()=>{if(G&&!$('#tac').hidden)tacMapDraw(G)});
function objTargets(g){const out=[];for(const o of g.objs){if(o.have>=o.n)continue;
 if(o.t==='rescue')g.cages.forEach(c=>{if(!c.rescued)out.push({x:c.x,y:c.y,col:'#5cf2a0',k:'rescue'})});
 if(o.t==='intel')g.pods.forEach(p=>{if(!p.got&&!p.secret)out.push({x:p.x,y:p.y,col:'#ffd84a',k:'intel'})});
 if(o.t==='destroy')g.en.forEach(e=>{if(e.obj&&!e.dead)out.push({x:e.x,y:e.y,col:'#ff3dd2',k:'destroy'})});
 if(o.t==='extract'&&g.ext)out.push({x:g.ext.x,y:g.ext.y,col:'#3ff0ff',k:'extract'});
 if(o.t==='escort')(g.civs||[]).forEach(c=>{if(c.escort&&!c.safe)out.push({x:c.x,y:c.y,col:'#5cf2a0',k:'ally'})});
 if(o.t==='wave'){if(g.boss&&!g.boss.dead&&!g.boss.cloak)out.push({x:g.boss.x,y:g.boss.y,col:'#ff3d6e'});let n=0;for(const e of g.en){if(KILLABLE[e.type]&&n<4){out.push({x:e.x,y:e.y,col:'#ff8a1f',small:true});n++}}}
 if(o.t==='hunt')(g.prey||[]).forEach(p=>{if(!p.dead&&(gl('spot')||p.def.value>=150000))out.push({x:p.x,y:p.y,col:p.def.value>=150000?'#ffd84a':'#5cf2a0'})});
 if(o.t==='engines')g.en.forEach(e=>{if(e.type==='node'&&!e.dead)out.push({x:e.x,y:e.y,col:'#ff3dd2',k:'destroy'})});
 if(o.t==='destroy'&&g.snipe)0;
 if(o.t==='boss'&&g.boss&&!g.boss.dead&&!g.boss.cloak)out.push({x:g.boss.x,y:g.boss.y,col:'#ff3d6e',k:'boss'});}
 if(g.objs.some(o=>o.t==='kill'&&o.have<o.n)){let n=0;for(const e of g.en){if(KILLABLE[e.type]&&n<3){out.push({x:e.x,y:e.y,col:'#ff8a1f',small:true});n++}}}
 return out}
function drawIndicators(g){const tg=objTargets(g);const top=I.touch?120:110,bot=I.touch?200:60;
 for(const o of tg){const sx=(o.x-g.cam.x)*VS+W/2,sy=(o.y-g.cam.y)*VS+H/2;if(sx>20&&sx<W-20&&sy>20&&sy<H-20)continue;
  const cx0=W/2,cy0=H/2,a=Math.atan2(sy-cy0,sx-cx0);const x=clamp(sx,26,W-26),y=clamp(sy,top,H-bot);
  cx.save();cx.translate(x,y);cx.rotate(a);cx.fillStyle=o.col;cx.globalAlpha=o.small?.5:.9;cx.beginPath();const s=o.small?8:12;cx.moveTo(s,0);cx.lineTo(-s,-s*.8);cx.lineTo(-s*.5,0);cx.lineTo(-s,s*.8);cx.closePath();cx.fill();cx.restore()}}

