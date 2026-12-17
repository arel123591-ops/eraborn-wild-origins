/* ================= drawing ================= */
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function drawShark(c,o){
 c.save();c.translate(o.x,o.y);c.rotate(o.ang);if(Math.cos(o.ang)<0)c.scale(1,-1);c.scale(o.s,o.s);if(o.alpha!==undefined)c.globalAlpha*=o.alpha;
 const sw=o.swim,wig=Math.sin(o.t*(6+sw*6))*.2*(.35+sw),ghost=o.alpha!==undefined&&o.alpha<.5;let gr;
 c.save();c.translate(-38,0);c.rotate(wig);gr=c.createLinearGradient(0,-32,0,26);gr.addColorStop(0,o.light||o.body);gr.addColorStop(1,o.dark);c.fillStyle=gr;
 c.beginPath();c.moveTo(4,-6);c.quadraticCurveTo(-12,-16,-28,-33);c.quadraticCurveTo(-18,-6,-25,26);c.quadraticCurveTo(-10,12,4,6);c.closePath();c.fill();
 if(!ghost){c.strokeStyle='rgba(220,245,255,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(2,-6);c.quadraticCurveTo(-12,-16,-28,-33);c.stroke()}c.restore();
 gr=c.createLinearGradient(0,-46,0,-14);gr.addColorStop(0,o.dark);gr.addColorStop(1,o.body);c.fillStyle=gr;
 c.beginPath();c.moveTo(10,-17);c.quadraticCurveTo(-2,-32,-15,-46);c.quadraticCurveTo(-12,-27,-24,-15);c.closePath();c.fill();
 if(!ghost){c.strokeStyle='rgba(220,245,255,.4)';c.lineWidth=1.2;c.beginPath();c.moveTo(10,-17);c.quadraticCurveTo(-2,-32,-15,-46);c.stroke()}
 gr=c.createLinearGradient(0,-21,0,17);gr.addColorStop(0,o.light||o.body);gr.addColorStop(.35,o.body);gr.addColorStop(1,o.dark);c.fillStyle=gr;
 c.beginPath();c.moveTo(52,2);c.quadraticCurveTo(47,-19,12,-21);c.quadraticCurveTo(-22,-20,-42,-5);c.lineTo(-42,5);c.quadraticCurveTo(-18,17,10,17);c.quadraticCurveTo(44,16,52,2);c.fill();
 c.fillStyle=o.belly;c.beginPath();c.moveTo(49,5);c.quadraticCurveTo(26,17,-6,14);c.quadraticCurveTo(-24,12,-37,5);c.quadraticCurveTo(-8,9,10,8);c.quadraticCurveTo(30,6,49,5);c.fill();
 if(!ghost){c.strokeStyle='rgba(0,0,0,.16)';c.lineWidth=1;c.beginPath();c.moveTo(47,5);for(let i=0;i<9;i++)c.lineTo(42-i*9,7+(i%2?2:-1));c.stroke();
  c.strokeStyle='rgba(210,245,255,.55)';c.lineWidth=1.6;c.beginPath();c.moveTo(50,-3);c.quadraticCurveTo(46,-19,12,-21);c.quadraticCurveTo(-22,-20,-41,-6);c.stroke()}
 if(o.hammer){gr=c.createLinearGradient(34,0,47,0);gr.addColorStop(0,o.dark);gr.addColorStop(1,o.body);c.fillStyle=gr;rr(c,34,-33,13,66,6);c.fill();c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=1;c.stroke();
  c.fillStyle=o.plain?'#0b0d10':'#ff3d6e';c.beginPath();c.arc(41,-28,o.plain?2.6:4,0,TAU);c.arc(41,28,o.plain?2.6:4,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(40,-29,1.4,0,TAU);c.arc(40,27,1.4,0,TAU);c.fill();
  if(!o.plain){c.fillStyle='#ff3dd2';rr(c,-6,-26,14,8,2);c.fill();c.strokeStyle='#ff3dd2';c.lineWidth=1.2;c.beginPath();c.moveTo(1,-26);c.quadraticCurveTo(14,-34,36,-28);c.stroke()}}
 if(o.plain){if(o.stripes){c.strokeStyle='rgba(35,32,22,.4)';c.lineWidth=2.6;for(let i=0;i<8;i++){const x=30-i*9;c.beginPath();c.moveTo(x,-19+Math.abs(i-3)*.4);c.quadraticCurveTo(x-3,-12,x+1,-4);c.stroke()}}if(o.scars){c.strokeStyle='rgba(225,232,240,.35)';c.lineWidth=1.3;c.beginPath();c.moveTo(24,-17);c.lineTo(14,-6);c.moveTo(28,-15);c.lineTo(19,-5);c.moveTo(-8,-14);c.lineTo(-18,-4);c.stroke()}}
 else{gr=c.createLinearGradient(0,-19,0,15);gr.addColorStop(0,o.armorHi||o.armor);gr.addColorStop(1,o.armor);c.fillStyle=gr;
 c.beginPath();c.moveTo(23,-19);c.lineTo(-14,-19);c.quadraticCurveTo(-22,-2,-14,14);c.lineTo(20,15);c.quadraticCurveTo(27,-2,23,-19);c.fill();
 if(!ghost){c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1;c.stroke();
  c.strokeStyle=o.visor;c.lineWidth=1.6;c.globalAlpha*=.85;c.beginPath();c.moveTo(18,-13);c.lineTo(-11,-13);c.moveTo(3,-18);c.lineTo(3,13);c.stroke();c.globalAlpha/=.85;
  c.fillStyle='rgba(200,230,255,.45)';for(const[rx,ry]of[[19,-16],[-10,-16],[18,11],[-10,10]]){c.beginPath();c.arc(rx,ry,1.1,0,TAU);c.fill()}
  c.fillStyle=o.armor;rr(c,-25,-23,14,10,3);c.fill();c.fillStyle=o.visor;c.fillRect(-23,-19,10,1.6)}
 c.fillStyle=o.armor;c.beginPath();c.arc(8,6,9,0,TAU);c.fill();c.strokeStyle=o.visor;c.lineWidth=1.2;c.stroke();}
 c.save();c.translate(10,11);c.rotate(.12+wig*.6);gr=c.createLinearGradient(0,0,-14,22);gr.addColorStop(0,o.body);gr.addColorStop(1,o.dark);c.fillStyle=gr;c.beginPath();c.moveTo(2,-1);c.lineTo(-14,22);c.quadraticCurveTo(-16,9,-19,1);c.closePath();c.fill();c.restore();
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.4;c.beginPath();for(let i=0;i<3;i++){c.moveTo(27+i*3.4,-9);c.quadraticCurveTo(25.5+i*3.4,-3,26+i*3.4,3)}c.stroke();
 c.fillStyle='#1a0d10';c.beginPath();c.moveTo(51,4);c.quadraticCurveTo(42,12,30,10);c.quadraticCurveTo(42,8,51,4);c.fill();
 c.fillStyle='#fff';c.beginPath();for(let i=0;i<5;i++){const x=47-i*3.4;c.moveTo(x,6);c.lineTo(x-1.4,9.8);c.lineTo(x-2.8,6.6)}c.fill();
 if(o.sub&&!ghost){c.strokeStyle='rgba(10,20,30,.35)';c.lineWidth=.9;c.beginPath();for(const x of[-34,-14,30,44]){c.moveTo(x,-18+Math.abs(x)*.04);c.lineTo(x,13)}c.stroke();c.fillStyle='rgba(230,240,250,.5)';for(let i=0;i<9;i++){c.beginPath();c.arc(-36+i*9,-14.5,.8,0,TAU);c.arc(-36+i*9,11,.8,0,TAU);c.fill()}
  const cg=c.createLinearGradient(8,-32,28,-18);cg.addColorStop(0,'rgba(200,250,255,.9)');cg.addColorStop(1,'rgba(40,120,160,.8)');c.fillStyle='#2a3a4a';c.beginPath();c.ellipse(17,-19,14,4,0,0,TAU);c.fill();c.fillStyle=cg;c.beginPath();c.ellipse(17,-20,12,10,0,Math.PI,0);c.closePath();c.fill();
  c.fillStyle='rgba(20,30,40,.85)';c.beginPath();c.arc(17,-23,3.6,0,TAU);c.fill();c.fillRect(13.5,-21,7,3);c.fillStyle='#ff8a1f';c.fillRect(14,-26.4,6,1.4);c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1;c.beginPath();c.arc(17,-20,9,Math.PI*1.1,Math.PI*1.45);c.stroke();c.fillStyle='#fff6d8';c.beginPath();c.arc(49,-2,2.2,0,TAU);c.fill()}
 if(o.plain&&!o.hammer){eye(c,37,-7.5,2.5)}
 if(!o.hammer&&!o.plain){gr=c.createLinearGradient(24,-12,43,-4);gr.addColorStop(0,o.visor);gr.addColorStop(1,'#d6fdff');c.fillStyle=gr;
  c.beginPath();c.moveTo(24,-12.5);c.lineTo(43.5,-10);c.lineTo(41.5,-3.5);c.lineTo(24,-4.5);c.closePath();c.fill();
  if(!ghost){c.save();c.clip();const xs=22+((o.t*.55)%1.6)*16;c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.moveTo(xs,-13);c.lineTo(xs+4,-13);c.lineTo(xs+1,-3);c.lineTo(xs-3,-3);c.fill();c.restore();
   c.strokeStyle='rgba(10,30,40,.6)';c.lineWidth=1;c.stroke()}}
 if(o.blaster&&!o.sub){c.lineCap='round';c.lineJoin='round';c.strokeStyle=o.dark;c.lineWidth=6.5;c.beginPath();c.moveTo(2,4);c.lineTo(9,15);c.lineTo(27,16.5);c.stroke();c.fillStyle=o.armor;c.beginPath();c.arc(28,16.5,3.6,0,TAU);c.fill()}
 if(o.blaster){gr=c.createLinearGradient(0,12,0,21);gr.addColorStop(0,'#ffb25c');gr.addColorStop(1,'#d9620a');c.fillStyle=gr;rr(c,4,12,32,9,3);c.fill();
  c.fillStyle='#2f6dff';rr(c,34,13.5,12,6,2);c.fill();c.fillStyle='#16244d';c.fillRect(44.5,14.5,1.8,4);
  c.fillStyle='rgba(255,255,255,.35)';c.fillRect(7,13.4,24,1.4);
  c.fillStyle='#ffd23f';c.beginPath();c.arc(13,23,5.5,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(11.5,21.5,1.8,0,TAU);c.fill();
  c.fillStyle='#1d3c8f';c.fillRect(20,20,8,3)}
 if(o.blaster&&!o.sub&&!(o.alpha<.5)){c.lineCap='round';c.strokeStyle=o.body;c.lineWidth=8;c.beginPath();c.moveTo(8,6);c.quadraticCurveTo(7,14,13,20);c.stroke();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1.4;c.beginPath();c.moveTo(5,8);c.quadraticCurveTo(4.5,14,9,18.5);c.stroke();c.fillStyle=o.armor;c.save();c.translate(9.5,14);c.rotate(1.1);rr(c,-4,-4.5,8,9,2);c.fill();c.restore();c.strokeStyle=o.visor;c.lineWidth=1;c.beginPath();c.moveTo(7,12);c.lineTo(11,16);c.stroke();c.fillStyle=o.armor;c.beginPath();c.arc(14,20.5,4.4,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.2)';c.stroke()}
 if(o.flash){c.globalCompositeOperation='lighter';c.globalAlpha=.6;c.fillStyle='#fff';c.beginPath();c.ellipse(4,0,46,18,0,0,TAU);c.fill()}
 c.restore()}

function drawCreature(c,type,x,y,s,t,ang){c.save();c.translate(x,y);if(ang!==undefined){c.rotate(ang);if(Math.cos(ang)<0)c.scale(1,-1)}c.scale(s,s);const w=Math.sin(t*5);
 if(type==='fish'){drawQuad(c,QF.fawn,t,true);c.restore();return}if(landCreature(c,type,t)){c.restore();return}
 switch(type){
  case'turtle':c.fillStyle='#7a6a4a';for(const[fx,fy,fa]of[[10,-12,-.5],[10,12,.5],[-12,-10,-2.4],[-12,10,2.4]]){c.save();c.translate(fx,fy);c.rotate(fa+w*.3*(fx>0?1:-.5));c.beginPath();c.ellipse(6,0,9,4,0,0,TAU);c.fill();c.restore()}
   c.fillStyle='#9a8a62';c.beginPath();c.ellipse(20,0,7,6,0,0,TAU);c.fill();c.fillStyle='#000';c.beginPath();c.arc(23,-2,1.4,0,TAU);c.fill();
   c.fillStyle='#6a5232';c.beginPath();c.ellipse(0,0,16,13,0,0,TAU);c.fill();c.strokeStyle='#c8a868';c.lineWidth=1.2;c.beginPath();c.moveTo(-8,-6);c.lineTo(0,-10);c.lineTo(8,-6);c.lineTo(8,6);c.lineTo(0,10);c.lineTo(-8,6);c.closePath();c.moveTo(0,-10);c.lineTo(0,10);c.stroke();break;
  case'octopus':c.strokeStyle='#b065e8';c.lineWidth=4;c.lineCap='round';for(let i=0;i<6;i++){const a=Math.PI*.55+i*.38;c.beginPath();c.moveTo(Math.cos(a)*6-4,Math.sin(a)*6);c.quadraticCurveTo(-18+Math.sin(t*4+i)*6,(i-2.5)*5,-28,(i-2.5)*8+Math.sin(t*3+i)*4);c.stroke()}
   c.fillStyle='#c77dff';c.beginPath();c.ellipse(4,0,14,12,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(10,-4,3.4,0,TAU);c.arc(10,4,3.4,0,TAU);c.fill();c.fillStyle='#1a0830';c.beginPath();c.arc(11,-4,1.6,0,TAU);c.arc(11,4,1.6,0,TAU);c.fill();break;
  case'ray':c.fillStyle='#d8b23a';c.beginPath();c.moveTo(16,0);c.quadraticCurveTo(4,-22-w*4,-10,-26-w*6);c.quadraticCurveTo(-6,-6,-14,0);c.quadraticCurveTo(-6,6,-10,26+w*6);c.quadraticCurveTo(4,22+w*4,16,0);c.fill();
   c.strokeStyle='#d8b23a';c.lineWidth=2;c.beginPath();c.moveTo(-14,0);c.quadraticCurveTo(-26,w*4,-38,0);c.stroke();c.fillStyle='#ffd84a';c.beginPath();c.ellipse(2,0,9,6,0,0,TAU);c.fill();c.fillStyle='#000';c.beginPath();c.arc(9,-3,1.3,0,TAU);c.arc(9,3,1.3,0,TAU);c.fill();break;
  case'dolphin':c.fillStyle='#5d8fb8';c.save();c.translate(-22,0);c.rotate(w*.3);c.beginPath();c.moveTo(2,0);c.lineTo(-10,-10);c.lineTo(-6,0);c.lineTo(-10,10);c.closePath();c.fill();c.restore();
   c.beginPath();c.moveTo(30,2);c.quadraticCurveTo(24,-12,0,-11);c.quadraticCurveTo(-18,-8,-22,0);c.quadraticCurveTo(-14,8,4,9);c.quadraticCurveTo(24,9,30,2);c.fill();c.beginPath();c.moveTo(2,-10);c.lineTo(-6,-20);c.lineTo(-8,-9);c.fill();
   c.fillStyle='#cfe3f2';c.beginPath();c.moveTo(28,4);c.quadraticCurveTo(10,10,-10,5);c.quadraticCurveTo(10,4,28,4);c.fill();c.fillStyle='#000';c.beginPath();c.arc(18,-3,1.5,0,TAU);c.fill();break;
  default:c.fillStyle='#ffb25c';c.beginPath();c.ellipse(0,0,12,7,0,0,TAU);c.fill();c.beginPath();c.moveTo(-10,0);c.lineTo(-18,-7);c.lineTo(-18,7);c.fill();c.fillStyle='#000';c.beginPath();c.arc(6,-2,1.4,0,TAU);c.fill();
 }c.restore()}

function plate(c,x,y,w,h,r,a,b,fl){c.fillStyle=fl?'#fff':metal(c,h/2,a,b);rr(c,x,y,w,h,r);c.fill()}
function bolt(c,x,y){c.fillStyle='rgba(210,225,240,.55)';c.beginPath();c.arc(x,y,1.2,0,TAU);c.fill()}
function lens(c,x,y,r,col){const g=c.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.25,col);g.addColorStop(1,'#2a0610');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle='rgba(10,14,22,.9)';c.lineWidth=1.4;c.stroke()}
function drawEnemy(c,e,t){const fl=false,hitF=e.flash>0&&!SILM;c.save();c.translate(e.x,e.y);if(e.villain){c.restore();if(e.type==='hammer')drawHammerTelegraph(c,e);vil2D(c,e,t,hitF);return}
 if(e.stun>0&&e.type!=='crown'&&!SILM){c.strokeStyle='rgba(63,240,255,.7)';c.lineWidth=2;c.setLineDash([4,5]);c.beginPath();c.arc(0,0,e.r+7,t*3,t*3+TAU);c.stroke();c.setLineDash([])}
 switch(e.type){
  case'drone':{c.rotate(e.ang);/* top-down FPV strike drone: X-frame, 4 rotors, battery, slung warhead */
   c.strokeStyle=fl?'#fff':'#15171a';c.lineWidth=3.2;c.lineCap='round';c.beginPath();c.moveTo(-11,-11);c.lineTo(11,11);c.moveTo(-11,11);c.lineTo(11,-11);c.stroke();
   for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]]){c.save();c.translate(a*12,b*12);c.fillStyle='#2a2d32';c.beginPath();c.arc(0,0,3,0,TAU);c.fill();c.globalAlpha=.28;c.fillStyle='#d8dde3';c.beginPath();c.arc(0,0,8.5,0,TAU);c.fill();c.globalAlpha=1;c.strokeStyle='rgba(20,22,24,.75)';c.lineWidth=1.4;const r2=t*50*(a*b);c.beginPath();c.moveTo(Math.cos(r2)*8.5,Math.sin(r2)*8.5);c.lineTo(-Math.cos(r2)*8.5,-Math.sin(r2)*8.5);c.stroke();c.restore()}
   c.fillStyle=fl?'#fff':'#59613f';rr(c,-9,-3.2,22,6.4,3);c.fill();c.fillStyle='#4d5536';c.beginPath();c.moveTo(13,-3.2);c.quadraticCurveTo(19,0,13,3.2);c.fill();c.fillStyle='#c9a24a';c.fillRect(18,-.8,2.4,1.6);
   c.fillStyle=fl?'#fff':'#1a1c1f';rr(c,-7,-5,14,10,2);c.fill();c.fillStyle='#4b5334';rr(c,-5,-3.6,9,7.2,1.5);c.fill();c.fillStyle='#0d0e10';c.fillRect(-2.5,-3.6,1.4,7.2);c.fillRect(1.5,-3.6,1.4,7.2);
   c.fillStyle='#05070a';c.beginPath();c.arc(8.5,0,1.8,0,TAU);c.fill();c.fillStyle=Math.sin(t*6+e.seed)>0?'#ff2a2a':'#4a1010';c.beginPath();c.arc(7,-3.4,1.1,0,TAU);c.fill();break}
  case'trooper':{c.rotate(e.ang);if(Math.cos(e.ang)<0)c.scale(1,-1);const k=Math.sin(t*8+e.seed);if(e.skin==='guardian'){guardian2D(c,e,t,fl);break}if(e.skin==='pharaoh'){pharaoh2D(c,e,t,fl);break}
   c.fillStyle='#14100c';for(const s of[-1,1]){const st=Math.sin(t*8+e.seed+(s>0?0:Math.PI))*5;c.beginPath();c.ellipse(-1+st,s*7,6.5,3.6,0,0,TAU);c.fill()}
   {const K=regionKit();plate(c,-17,-9,9,18,3,K[1],K[3],fl);
   c.fillStyle=fl?'#fff':metal(c,10,K[0],K[3])}rr(c,-12,-9,22,18,8);c.fill();c.strokeStyle='rgba(255,61,110,.85)';c.lineWidth=1.6;c.beginPath();c.moveTo(-9,-8.5);c.lineTo(5,-8.5);c.stroke();
   c.fillStyle=e.hvt&&G&&G.scopePass?'#ffd84a':'#ff3d6e';c.fillRect(-8,-11,8,3);
   c.fillStyle=fl?'#fff':'#26364d';c.save();c.translate(2,7);c.rotate(-.15);rr(c,0,-2.5,12,5,2.5);c.fill();c.restore();
   c.fillStyle='#3d4a5e';rr(c,4,8,22,4,1.5);c.fill();c.fillStyle='#1a222e';c.fillRect(22,8.5,8,3);c.fillStyle='#ffb25c';c.fillRect(29,9,3,2);c.fillStyle='#26364d';c.beginPath();c.arc(8,10,3,0,TAU);c.fill();
   const hg=c.createRadialGradient(9,-3,1,10,0,10);hg.addColorStop(0,'#5c708e');hg.addColorStop(1,'#1a2433');c.fillStyle=fl?'#fff':hg;c.beginPath();c.arc(10,0,9,0,TAU);c.fill();
   c.fillStyle='#ff5a7a';rr(c,12,-3.5,7,6,2);c.fill();c.fillStyle='rgba(255,255,255,.7)';c.fillRect(13,-2.6,2.4,1.2);c.strokeStyle='rgba(220,235,255,.35)';c.lineWidth=1;c.beginPath();c.arc(10,0,8,-2.4,-.8);c.stroke();break}
  case'eel':{c.rotate(e.ang);const wind=e.st==='wind',hot=wind||e.st==='dash',tr=(t*(e.st==='dash'?60:25))%6;
    c.fillStyle='#1b1d20';rr(c,-15,-13,30,7,2);c.fill();rr(c,-15,6,30,7,2);c.fill();c.fillStyle='#3a3e44';for(let k=-15+tr;k<15;k+=6){c.fillRect(k,-13,2,7);c.fillRect(k,6,2,7)}
    c.fillStyle=fl?'#fff':'#3a4048';rr(c,-13,-7,25,14,3);c.fill();c.fillStyle=fl?'#fff':'#4b5334';rr(c,-11,-5.5,15,11,2);c.fill();
    c.fillStyle='#2a2d32';c.beginPath();c.moveTo(12,-9);c.lineTo(18,-6);c.lineTo(18,6);c.lineTo(12,9);c.closePath();c.fill();c.fillStyle='#b8bec6';for(const z of[-5,0,5]){c.beginPath();c.moveTo(18,z-1.6);c.lineTo(22,z);c.lineTo(18,z+1.6);c.fill()}
    c.fillStyle=hot?'#ffd84a':'#ff2a2a';c.fillRect(9,-4.5,2.2,9);if(hot){c.save();c.globalCompositeOperation='lighter';glow(c,10,0,16,'#ffd84a',.45);c.restore()}
   if(wind){c.strokeStyle='rgba(255,61,110,.5)';c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();c.moveTo(22,0);c.lineTo(260,0);c.stroke();c.setLineDash([])}break}
  case'koko':{c.rotate(e.ang);const hot=e.st==='wind';if(hot){c.save();c.globalCompositeOperation='lighter';glow(c,0,0,46,'#ffd84a',.6);c.restore()}c.fillStyle='#e0703a';c.beginPath();c.moveTo(-18,0);c.quadraticCurveTo(-40,10,-46,2);c.quadraticCurveTo(-40,-4,-18,-4);c.fill();c.fillStyle=hitF?'#fff':'#2b2828';c.beginPath();c.ellipse(0,0,13,20,0,0,TAU);c.fill();c.fillStyle='#d46a30';c.beginPath();c.arc(4,0,10,0,TAU);c.fill();c.beginPath();c.moveTo(10,-3);c.lineTo(20,0);c.lineTo(10,3);c.fill();c.beginPath();c.moveTo(-2,-8);c.lineTo(-8,-15);c.lineTo(2,-10);c.moveTo(-2,8);c.lineTo(-8,15);c.lineTo(2,10);c.fill();c.fillStyle='#ffd84a';c.beginPath();for(let k=0;k<5;k++){const a=k*TAU/5;c.lineTo(Math.cos(a)*6,Math.sin(a)*6);c.lineTo(Math.cos(a+TAU/10)*3,Math.sin(a+TAU/10)*3)}c.closePath();c.fill();break}
  case'seal':{c.fillStyle=hitF?'#fff':'#b39a6e';rr(c,-30,-34,60,68,4);c.fill();c.strokeStyle='rgba(60,40,20,.7)';c.lineWidth=2;c.beginPath();c.moveTo(-18,-30);c.lineTo(-4,-6);c.lineTo(-14,10);c.lineTo(2,30);c.moveTo(-4,-6);c.lineTo(16,-14);c.stroke();c.strokeStyle='rgba(63,240,255,'+(.35+.3*Math.sin(t*4))+')';c.lineWidth=3;c.strokeRect(-32,-36,64,72);break}
  case'icewall':{const hh=e.half||80;c.fillStyle=hitF?'#ffffff':'#bfe6ff';c.beginPath();c.moveTo(-30,-hh);for(let k=0;k<=8;k++){const yy=-hh+k*hh/4;c.lineTo(-30-((k*37)%11),yy)}c.lineTo(30,hh);for(let k=8;k>=0;k--){const yy=-hh+k*hh/4;c.lineTo(30+((k*23)%13),yy)}c.closePath();c.fill();c.strokeStyle='rgba(90,160,210,.8)';c.lineWidth=2;c.stroke();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1;for(let k=0;k<5;k++){c.beginPath();c.moveTo(-18+k*8,-hh+20+k*30);c.lineTo(-6+k*8,-hh+60+k*30);c.stroke()}break}
  case'turret':{c.fillStyle=fl?'#fff':metal(c,22,'#55667f','#151c28');c.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8+Math.PI/8;c.lineTo(Math.cos(a)*23,Math.sin(a)*23)}c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.15)';c.lineWidth=1;c.stroke();
   for(let i=0;i<8;i++){const a=i*TAU/8;bolt(c,Math.cos(a)*18,Math.sin(a)*18)}c.strokeStyle='#ff3d6e';c.setLineDash([4,4]);c.lineDashOffset=t*10;c.beginPath();c.arc(0,0,14,0,TAU);c.stroke();c.setLineDash([]);
   c.rotate(e.ang);for(const s of[-1,1]){plate(c,4,s*5-2.5,26,5,1.5,'#7b8ba3','#2a3446',fl);c.fillStyle='#0c1118';c.fillRect(28,s*5-1.5,3,3)}
   c.fillStyle=fl?'#fff':metal(c,10,'#61738f','#1d2633');c.beginPath();c.arc(0,0,11,0,TAU);c.fill();lens(c,4,0,4,'#ff3d6e');break}
  case'mine':{const arm=e.st==='arm';const bl=arm?(Math.sin(t*30)>0):(Math.sin(t*3+e.seed)>.6);c.rotate(t*.4+e.seed);
   for(let i=0;i<8;i++){const a=i*TAU/8;c.strokeStyle='#4a5870';c.lineWidth=3;c.beginPath();c.moveTo(Math.cos(a)*10,Math.sin(a)*10);c.lineTo(Math.cos(a)*17,Math.sin(a)*17);c.stroke();c.fillStyle='#c9d4e2';c.beginPath();c.arc(Math.cos(a)*18,Math.sin(a)*18,2.3,0,TAU);c.fill()}
   c.rotate(-(t*.4+e.seed));const g=c.createRadialGradient(-4,-5,1,0,0,13);g.addColorStop(0,'#7d8ca4');g.addColorStop(1,'#141a24');c.fillStyle=fl?'#fff':g;c.beginPath();c.arc(0,0,12.5,0,TAU);c.fill();
   c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1;c.beginPath();c.ellipse(0,0,12.5,4,0,0,TAU);c.stroke();c.fillStyle=bl?'#ff3d6e':'#5a1a2a';c.beginPath();c.arc(0,0,3.8,0,TAU);c.fill();
   if(arm){c.strokeStyle='rgba(255,61,110,.5)';c.lineWidth=2;c.beginPath();c.arc(0,0,115,0,TAU);c.stroke()}break}
  case'pylon':case'relay':{const R=e.r;
   for(let i=0;i<4;i++){const a=i*TAU/4+Math.PI/4;c.fillStyle='#1a1424';c.beginPath();c.moveTo(Math.cos(a-.25)*R*.8,Math.sin(a-.25)*R*.8);c.lineTo(Math.cos(a)*R*1.25,Math.sin(a)*R*1.25);c.lineTo(Math.cos(a+.25)*R*.8,Math.sin(a+.25)*R*.8);c.fill()}
   c.fillStyle=fl?'#fff':metal(c,R,'#55407a','#140c1c');c.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8;c.lineTo(Math.cos(a)*R,Math.sin(a)*R)}c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1.5;c.stroke();
   for(let i=0;i<8;i++){const a=i*TAU/8;bolt(c,Math.cos(a)*R*.85,Math.sin(a)*R*.85)}
   c.save();c.rotate(e.ang*.6);c.strokeStyle='#ff3dd2';c.lineWidth=4;for(let i=0;i<6;i++){c.beginPath();c.arc(0,0,R*.68,i*TAU/6,i*TAU/6+.7);c.stroke()}c.restore();
   const cg=c.createRadialGradient(0,0,1,0,0,R*.45);cg.addColorStop(0,'#fff');cg.addColorStop(.35,'#ff7be0');cg.addColorStop(1,'#7a0a5e');c.fillStyle=cg;c.beginPath();c.arc(0,0,R*.4+Math.sin(t*4)*2,0,TAU);c.fill();
   c.strokeStyle='rgba(255,220,250,.85)';c.lineWidth=1.2;for(let k=0;k<2;k++){let a=t*7+k*3+e.seed,x=0,y=0;c.beginPath();c.moveTo(0,0);for(let s=0;s<4;s++){x+=Math.cos(a)*R*.17;y+=Math.sin(a)*R*.17;a+=Math.sin(t*40+s+k)*.9;c.lineTo(x,y)}c.stroke()}
   c.strokeStyle='rgba(255,61,210,.35)';c.lineWidth=1.5;c.beginPath();c.arc(0,0,R+8+((t*30)%30),0,TAU);c.stroke();
   if(e.type==='relay'){c.rotate(e.ang);for(let i=0;i<3;i++){c.rotate(TAU/3);plate(c,R*.5,-3.5,R*.65,7,2,'#d6e0ec','#6b7a8f',fl);c.fillStyle='#ff3dd2';c.beginPath();c.arc(R*1.15,0,3,0,TAU);c.fill()}}break}
  case'node':{c.rotate(t);const g=c.createLinearGradient(-20,-20,20,20);g.addColorStop(0,'#c9d6ea');g.addColorStop(.5,'#56688a');g.addColorStop(1,'#1d2433');c.fillStyle=fl?'#fff':g;c.beginPath();c.moveTo(20,0);c.lineTo(0,20);c.lineTo(-20,0);c.lineTo(0,-20);c.closePath();c.fill();
   c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();c.moveTo(20,0);c.lineTo(-20,0);c.moveTo(0,20);c.lineTo(0,-20);c.stroke();lens(c,0,0,6,'#ff3dd2');break}
  case'torpedo':{c.rotate(e.ang);c.fillStyle=fl?'#fff':metal(c,5,'#8292ab','#20283a');c.beginPath();c.moveTo(15,0);c.quadraticCurveTo(13,-5.5,6,-5.5);c.lineTo(-12,-5);c.lineTo(-12,5);c.lineTo(6,5.5);c.quadraticCurveTo(13,5.5,15,0);c.fill();
   c.fillStyle='#ff3d6e';c.fillRect(4,-5.5,3,11);c.fillStyle='#3a4658';for(const s of[-1,1]){c.beginPath();c.moveTo(-8,s*5);c.lineTo(-14,s*10);c.lineTo(-14,s*5);c.fill()}
   c.fillStyle='#ffb25c';c.beginPath();c.moveTo(-12,-3.5);c.lineTo(-22-Math.random()*9,0);c.lineTo(-12,3.5);c.fill();c.fillStyle='#fff2c8';c.beginPath();c.moveTo(-12,-1.6);c.lineTo(-17,0);c.lineTo(-12,1.6);c.fill();break}
  case'hammer':c.restore();drawHammerTelegraph(c,e);drawRamTank(c,e,t,hitF);
   if(e.st==='dazed'){c.save();c.translate(e.x,e.y-60);for(let i=0;i<3;i++){const a=t*4+i*TAU/3;c.fillStyle='#ffd84a';c.beginPath();c.arc(Math.cos(a)*22,Math.sin(a)*7,4,0,TAU);c.fill()}c.restore()}return;
  case'crab':{c.rotate(e.ang);const R=e.r;c.lineCap='round';
   for(let s=-1;s<=1;s+=2)for(let i=0;i<4;i++){const bx=-24+i*12,ph=Math.sin(t*8+i*1.3+s)*6,kx=bx-6+ph,ky=s*(R+14),fx=bx-16+ph,fy=s*(R+32);c.strokeStyle=fl?'#fff':'#3a4250';c.lineWidth=8;c.beginPath();c.moveTo(bx,s*R*.55);c.lineTo(kx,ky);c.stroke();c.lineWidth=5.5;c.strokeStyle=fl?'#fff':'#6a7486';c.beginPath();c.moveTo(kx,ky);c.lineTo(fx,fy);c.stroke();c.fillStyle='#14181e';c.beginPath();c.arc(fx,fy,2.6,0,TAU);c.fill();c.fillStyle='#ffb25c';c.beginPath();c.arc(kx,ky,3,0,TAU);c.fill()}
   for(let s=-1;s<=1;s+=2){c.save();c.translate(R*.62,s*R*.55);c.rotate(s*(.5+Math.sin(t*3)*.15));c.strokeStyle=fl?'#fff':'#4a5262';c.lineWidth=9;c.beginPath();c.moveTo(-4,0);c.lineTo(12,0);c.stroke();
    const cg=c.createLinearGradient(0,-14,0,14);cg.addColorStop(0,'#9aa6b6');cg.addColorStop(1,'#3a4250');c.fillStyle=fl?'#fff':cg;c.beginPath();c.ellipse(26,0,20,14,0,0,TAU);c.fill();
    const op=.25+Math.sin(t*5)*.15;c.fillStyle=fl?'#fff':'#5a6474';c.save();c.translate(40,-3);c.rotate(-op);c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(14,-8,20,-2);c.lineTo(0,2);c.fill();c.restore();c.save();c.translate(40,4);c.rotate(op);c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(12,7,17,2);c.lineTo(0,-1);c.fill();c.restore();
    c.fillStyle='#14181e';for(let k=0;k<4;k++){c.beginPath();c.moveTo(44+k*3,-4);c.lineTo(45+k*3,-1);c.lineTo(46+k*3,-4);c.fill()}c.fillStyle='rgba(220,235,255,.3)';c.beginPath();c.ellipse(22,-6,10,3,-.2,0,TAU);c.fill();c.restore()}
   const sg=c.createRadialGradient(-R*.25,-R*.3,R*.1,0,0,R);sg.addColorStop(0,'#a8b4c4');sg.addColorStop(.55,'#5a6676');sg.addColorStop(1,'#1e242e');c.fillStyle=fl?'#fff':sg;
   c.beginPath();c.moveTo(R,0);for(let i=1;i<=12;i++){const a=i*TAU/12,rx=R*(i%2?1.04:.98),ry=R*.82*(i%2?1.04:.98);c.lineTo(Math.cos(a)*rx,Math.sin(a)*ry)}c.closePath();c.fill();
   c.fillStyle='rgba(20,26,36,.45)';for(let i=0;i<14;i++){const a=i*2.4,d=R*(.3+(i%4)*.15);c.beginPath();c.arc(Math.cos(a)*d,Math.sin(a)*d*.8,2+(i%3),0,TAU);c.fill()}
   c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=2;c.beginPath();c.ellipse(-4,0,R*.68,R*.52,0,0,TAU);c.stroke();
   plate(c,-24,-15,30,30,6,'#5b6b84','#1a2230',fl);for(const[bx,by]of[[-20,-11],[2,-11],[-20,11],[2,11]])bolt(c,bx,by);c.strokeStyle='#ff3dd2';c.lineWidth=1.5;c.beginPath();c.moveTo(6,0);c.quadraticCurveTo(R*.5,-12,R*.78,-12);c.moveTo(6,4);c.quadraticCurveTo(R*.5,12,R*.78,12);c.stroke();
   lens(c,-9,0,6,'#ff3dd2');
   for(const s of[-1,1]){c.strokeStyle='#3a4250';c.lineWidth=3;c.beginPath();c.moveTo(R*.75,s*7);c.lineTo(R*.95,s*12);c.stroke();c.fillStyle='#111';c.beginPath();c.arc(R*.97,s*12,4.5,0,TAU);c.fill();c.fillStyle='#ffd84a';c.beginPath();c.arc(R*.98,s*12,2.6,0,TAU);c.fill()}break}
  case'vex':{c.rotate(e.ang);if(Math.cos(e.ang)<0)c.scale(1,-1);if(e.cloak){c.globalAlpha=.16+Math.sin(t*20)*.05}drawGunship(c,e.r,t,hitF);break}
  case'sentinel':drawBunker(c,e,t,hitF);break;
  case'crown':{const R=e.r,open=e.st==='open',col=open?'#ffd84a':'#7ad8ff';
   c.strokeStyle='rgba(40,46,60,.9)';c.lineWidth=6;for(let i=0;i<8;i++){const a=i*TAU/8+.2;c.beginPath();c.moveTo(Math.cos(a)*R,Math.sin(a)*R);const w=Math.sin(t*1.5+i)*12;c.bezierCurveTo(Math.cos(a)*R*1.6+w,Math.sin(a)*R*1.6,Math.cos(a+.3)*R*2,Math.sin(a+.3)*R*2+w,Math.cos(a+.2)*R*2.5,Math.sin(a+.2)*R*2.5);c.stroke()}
   c.save();c.rotate(e.ang*.4);for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12);const sg=c.createLinearGradient(R*.7,0,R*1.45,0);sg.addColorStop(0,'#2a3040');sg.addColorStop(1,'#9ab8d8');c.fillStyle=sg;c.beginPath();c.moveTo(R*.75,-11);c.lineTo(R*1.45,0);c.lineTo(R*.75,11);c.fill();c.restore()}c.restore();
   const bg=c.createRadialGradient(-R*.3,-R*.3,R*.1,0,0,R);bg.addColorStop(0,'#3a4660');bg.addColorStop(1,'#0e1220');c.fillStyle=fl?'#fff':bg;c.beginPath();c.arc(0,0,R,0,TAU);c.fill();
   c.save();c.rotate(-e.ang*.7);c.strokeStyle=col;c.lineWidth=3;for(let i=0;i<16;i++){c.beginPath();c.arc(0,0,R*.82,i*TAU/16,i*TAU/16+.22);c.stroke()}c.restore();
   c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1.2;c.beginPath();c.arc(0,0,R*.95,0,TAU);c.stroke();
   const pul=Math.sin(t*5)*4,ir=R*.5+pul;const ig=c.createRadialGradient(0,0,ir*.1,0,0,ir);ig.addColorStop(0,'#fff');ig.addColorStop(.4,col);ig.addColorStop(1,open?'#7a5a08':'#0a3a5a');c.fillStyle=ig;c.beginPath();c.arc(0,0,ir,0,TAU);c.fill();
   const look=G&&G.P?Math.atan2(G.P.y-e.y,G.P.x-e.x):Math.sin(t*.7)*2,lx2=Math.cos(look)*ir*.3,ly2=Math.sin(look)*ir*.3;c.fillStyle='#02101a';c.beginPath();c.ellipse(lx2,ly2,R*.1,R*(open?.32:.22),0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(lx2-R*.12,ly2-R*.14,3.5,0,TAU);c.fill();
   if(!open){c.strokeStyle='rgba(185,200,219,.45)';c.lineWidth=4;c.beginPath();c.arc(0,0,R+14,0,TAU);c.stroke();c.strokeStyle='rgba(185,200,219,.2)';c.lineWidth=1;c.beginPath();c.arc(0,0,190,0,TAU);c.stroke()}break}
 }
 c.restore();
 if(hitF){c.save();c.globalCompositeOperation='lighter';glow(c,e.x,e.y,e.r*1.5,'#ffffff',.6);c.restore()}
 if(!SILM&&!e.boss&&e.hp<e.max&&e.type!=='mine'&&e.type!=='torpedo'){const w=e.r*2;c.fillStyle='rgba(0,0,0,.5)';c.fillRect(e.x-w/2,e.y-e.r-12,w,4);c.fillStyle=e.obj?'#ff3dd2':'#ff5a7a';c.fillRect(e.x-w/2,e.y-e.r-12,w*Math.max(0,e.hp/e.max),4)}}
function drawHammerTelegraph(c,e){if(e.st!=='wind')return;c.save();c.strokeStyle='rgba(255,61,110,.55)';c.lineWidth=e.r*1.2;c.globalAlpha=.25+.2*Math.sin(G.t*30);c.beginPath();c.moveTo(e.x,e.y);c.lineTo(e.x+Math.cos(e.lock)*620,e.y+Math.sin(e.lock)*620);c.stroke();c.restore()}

/* ---------- fx assets ---------- */
const FX=()=>S.set.hq!==false&&!FXLOW;
function hexRgb(h){const n=parseInt(h.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]}
const glowCache={};
function glowSpr(col,flat){const key=col+(flat?'f':'');let s=glowCache[key];if(s)return s;s=document.createElement('canvas');s.width=s.height=256;const x=s.getContext('2d');x.scale(2,2);const[r,g,b]=hexRgb(col);const gr=x.createRadialGradient(64,64,0,64,64,64);
 if(flat){gr.addColorStop(0,`rgba(${r},${g},${b},1)`);gr.addColorStop(.5,`rgba(${r},${g},${b},.85)`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`)}
 else{gr.addColorStop(0,`rgba(${r},${g},${b},1)`);gr.addColorStop(.2,`rgba(${r},${g},${b},.55)`);gr.addColorStop(.5,`rgba(${r},${g},${b},.16)`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`)}
 x.fillStyle=gr;x.fillRect(0,0,128,128);glowCache[key]=s;return s}
let glowK=1;
function glow(c,x,y,r,col,a){c.globalAlpha=clamp(a*glowK,0,1);c.drawImage(glowSpr(col),x-r,y-r,r*2,r*2)}
let blobSpr=null;
/* v66 (7/7) 2D shadows that match their caster: one sun per map (the same direction as the 3D sun: 2D y is 3D z), each shadow is the
   caster's own outline, darkened, drawn at low resolution (soft edge) and shifted away from the sun by the caster's height.
   Moving casters keep a small cached outline refreshed every few frames; rocks and trees build theirs once with their sprite. */
const SUN2={x:.79,y:.61,a:.3};let SILM=0,silFrame=0;const SILP=new WeakMap();
function sunSet(act){act=act||{};let d=[.55,.42];if(act.base===3)d=[.3,.8];else if(act.base===1)d=[.5,.6];const l=Math.hypot(d[0],d[1]);SUN2.x=d[0]/l;SUN2.y=d[1]/l;SUN2.a=act.dark?.18:act.base===3?.22:.34}
function silOf(src,q){const w=Math.max(2,Math.ceil(src.width*q)),h=Math.max(2,Math.ceil(src.height*q)),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(src,0,0,w,h);x.globalCompositeOperation='source-in';x.fillStyle='#000';x.fillRect(0,0,w,h);return c}
/* rock/tree shadow baked into the sprite once (sprite grows by the shadow offset), so drawing it per frame costs nothing extra */
function bakeSil(sp,k){const h=sp.half,off=sp.tree?k.r*.62:k.r*.26,ox=SUN2.x*off,oy=SUN2.y*off,sc=sp.c.width/(h*2),l=Math.max(0,-ox),t=Math.max(0,-oy),W=h*2+Math.abs(ox),Hh=h*2+Math.abs(oy);
 const c=document.createElement('canvas');c.width=Math.ceil(W*sc);c.height=Math.ceil(Hh*sc);const x=c.getContext('2d');const sh=silOf(sp.c,.3);x.globalAlpha=SUN2.a*(sp.tree?.95:1.1);x.drawImage(sh,(l+ox)*sc,(t+oy)*sc,h*2*sc,h*2*sc);x.globalAlpha=1;x.drawImage(sp.c,l*sc,t*sc,h*2*sc,h*2*sc);return{c,half:h,l:h+l,t:h+t,w:W,h2:Hh,tree:sp.tree,baked:1}}
function dynSil(c,key,x,y,half,lift,alpha,draw,every){const q=.4,sz=Math.max(8,Math.ceil(half*2*q));let o=SILP.get(key);
 if(!o||o.c.width!==sz){o={c:document.createElement('canvas'),f:-99};o.c.width=o.c.height=sz;SILP.set(key,o)}
 if(silFrame-o.f>=(every||4)||silFrame<o.f){o.f=silFrame;const x2=o.c.getContext('2d');x2.setTransform(1,0,0,1,0,0);x2.globalAlpha=1;x2.globalCompositeOperation='source-over';x2.clearRect(0,0,sz,sz);
  x2.setTransform(q,0,0,q,(half-x)*q,(half-y)*q);SILM=1;try{draw(x2)}catch(_){}SILM=0;x2.setTransform(1,0,0,1,0,0);x2.globalAlpha=1;x2.globalCompositeOperation='source-in';x2.fillStyle='#000';x2.fillRect(0,0,sz,sz);x2.globalCompositeOperation='source-over'}
 const ga=c.globalAlpha;c.globalAlpha=ga*alpha;c.drawImage(o.c,x-half+SUN2.x*lift,y-half+SUN2.y*lift,half*2,half*2);c.globalAlpha=ga}
function enLift(e){return e.type==='drone'||e.fly?26+e.r*.6:e.type==='mine'||e.type==='torpedo'?2:e.boss?e.r*.6+6:e.r*.6+5}
function shadowAt(c,x,y,r,a){if(!blobSpr){blobSpr=document.createElement('canvas');blobSpr.width=blobSpr.height=64;const b=blobSpr.getContext('2d');const g=b.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(.6,'rgba(0,0,0,.3)');g.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=g;b.fillRect(0,0,64,64)}
 c.globalAlpha=a;c.drawImage(blobSpr,x-r*1.2,y+r*.5,r*2.4,r*.95);c.globalAlpha=1}
function metal(c,r,a,b){const g=c.createLinearGradient(0,-r,0,r);g.addColorStop(0,a);g.addColorStop(1,b);return g}
let causticPat=null,groundPat=null,cloudSpr=null;
function makeCaustics(){const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');const id=x.createImageData(N,N),d=id.data;const r=mulberry(42);const pts=[];for(let i=0;i<28;i++)pts.push([r()*N,r()*N]);
 for(let y=0;y<N;y++)for(let X=0;X<N;X++){let d1=1e9,d2=1e9;for(const p of pts){let dx=Math.abs(X-p[0]),dy=Math.abs(y-p[1]);if(dx>N/2)dx=N-dx;if(dy>N/2)dy=N-dy;const q=dx*dx+dy*dy;if(q<d1){d2=d1;d1=q}else if(q<d2)d2=q}
  let v=1-(Math.sqrt(d2)-Math.sqrt(d1))/7;if(v<0)v=0;v=v*v*v;const i=(y*N+X)*4;d[i]=200;d[i+1]=245;d[i+2]=255;d[i+3]=v*255}
 x.putImageData(id,0,0);return cx.createPattern(c,'repeat')}
function makeGround(){const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');const r=mulberry(9);
 const wrap=f=>{for(const ox of[-N,0,N])for(const oy of[-N,0,N])f(ox,oy)};
 for(let i=0;i<26;i++){const px=r()*N,py=r()*N,rad=40+r()*110,dark=r()<.55;wrap((ox,oy)=>{const g=x.createRadialGradient(px+ox,py+oy,0,px+ox,py+oy,rad);g.addColorStop(0,dark?'rgba(0,0,0,.16)':'rgba(190,235,255,.06)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px+ox-rad,py+oy-rad,rad*2,rad*2)})}
 x.strokeStyle='rgba(200,240,255,.05)';x.lineWidth=2;for(let i=0;i<24;i++){const px=r()*N,py=r()*N,len=60+r()*120;wrap((ox,oy)=>{x.beginPath();for(let k=0;k<=12;k++){const t=k/12;const X=px+ox+t*len,Y=py+oy+Math.sin(t*6.28+i)*5;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()})}
 for(let i=0;i<280;i++){const px=r()*N,py=r()*N,s=.6+r()*2.2;x.fillStyle=r()<.5?'rgba(0,0,0,.22)':'rgba(210,240,255,.09)';x.beginPath();x.arc(px,py,s,0,TAU);x.fill()}
 return cx.createPattern(c,'repeat')}
function fillPat(pat,ox,oy,sc,vl,vt,vw,vh){cx.save();cx.translate(ox,oy);cx.scale(sc,sc);cx.fillStyle=pat;cx.fillRect((vl-ox)/sc,(vt-oy)/sc,vw/sc,vh/sc);cx.restore()}
function smoothBlob(c,pts,r,rot){const n=pts.length,Q=[];for(let i=0;i<n;i++){const a=i*TAU/n+rot;Q.push([Math.cos(a)*r*pts[i],Math.sin(a)*r*pts[i]])}
 c.beginPath();c.moveTo((Q[n-1][0]+Q[0][0])/2,(Q[n-1][1]+Q[0][1])/2);for(let i=0;i<n;i++){const q=Q[i],q2=Q[(i+1)%n];c.quadraticCurveTo(q[0],q[1],(q[0]+q2[0])/2,(q[1]+q2[1])/2)}c.closePath()}
const KELP=['#4f8a34','#8a7a3a','#2f5a44','#5a4a3a'];
