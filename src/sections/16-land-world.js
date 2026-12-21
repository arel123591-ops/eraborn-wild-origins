/* ================= land world ================= */
const DUST=['#c9b48a','#e0c08a','#ffffff','#8a7a7a'];
function drawQuad(c,cf,t,mv){const L=cf.L,Wd=cf.W,ph=t*(cf.gait||10),sw=mv?1:.15;
 c.fillStyle=cf.leg||cf.col2;for(const[lx,s,o]of[[L*.3,-1,0],[L*.3,1,Math.PI],[-L*.3,-1,Math.PI],[-L*.3,1,0]]){const f=Math.sin(ph+o)*L*.13*sw;c.beginPath();c.ellipse(lx+f,s*Wd*.47,Math.max(2,L*.085),Math.max(1.6,Wd*.15),0,0,TAU);c.fill()}
 if(cf.tail){c.strokeStyle=cf.tailCol||cf.col2;c.lineWidth=cf.tailW||3;c.lineCap='round';const tw=Math.sin(t*6)*cf.tail*.28;c.beginPath();c.moveTo(-L*.46,0);c.quadraticCurveTo(-L*.46-cf.tail*.6,tw,-L*.46-cf.tail,tw*1.6);c.stroke();if(cf.tuft){c.fillStyle=cf.tuftCol||cf.col2;c.beginPath();c.arc(-L*.46-cf.tail,tw*1.6,cf.tuft,0,TAU);c.fill()}}
 const g=c.createLinearGradient(0,-Wd/2,0,Wd/2);g.addColorStop(0,cf.col2);g.addColorStop(.5,cf.col);g.addColorStop(1,cf.col2);c.fillStyle=g;c.beginPath();c.ellipse(0,0,L/2,Wd/2,0,0,TAU);c.fill();
 if(cf.hump){c.fillStyle=cf.hump;c.beginPath();c.ellipse(L*.16,0,L*.24,Wd*.46,0,0,TAU);c.fill()}
 c.fillStyle=cf.hi||'rgba(255,255,255,.13)';c.beginPath();c.ellipse(-L*.02,0,L*.4,Wd*.13,0,0,TAU);c.fill();
 if(cf.fur){c.strokeStyle=cf.fur;c.lineWidth=1;c.beginPath();for(let i=0;i<34;i++){const a=i*2.39,rx=Math.cos(a)*L*.42*((i%5)/5+.3),ry=Math.sin(a)*Wd*.4*((i%3)/3+.4);c.moveTo(rx,ry);c.lineTo(rx-4,ry+(ry>0?1.5:-1.5))}c.stroke()}
 if(cf.spots){c.fillStyle=cf.spots;for(let i=0;i<12;i++){c.beginPath();c.arc(-L*.36+i*L*.062,(i%2?-1:1)*Wd*(.12+(i%3)*.06),Math.max(1.2,L*.03),0,TAU);c.fill()}}
 if(cf.stripes){c.strokeStyle=cf.stripes;c.lineWidth=Math.max(1.5,L*.04);for(let i=0;i<6;i++){const x=-L*.3+i*L*.11;c.beginPath();c.moveTo(x,-Wd*.42);c.quadraticCurveTo(x+3,0,x,Wd*.42);c.stroke()}}
 if(cf.back){c.strokeStyle=cf.back;c.lineWidth=2;c.beginPath();c.moveTo(-L*.35,0);c.lineTo(L*.3,0);c.stroke()}
 const hx=L/2+cf.hl*.22;
 if(cf.mane){c.fillStyle=cf.mane;c.beginPath();c.arc(L*.4,0,cf.hw*1.08,0,TAU);c.fill();c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=1;c.beginPath();for(let i=0;i<14;i++){const a=i*TAU/14;c.moveTo(L*.4+Math.cos(a)*cf.hw*.6,Math.sin(a)*cf.hw*.6);c.lineTo(L*.4+Math.cos(a)*cf.hw*1.05,Math.sin(a)*cf.hw*1.05)}c.stroke()}
 if(cf.longEars){c.fillStyle=cf.earCol||cf.col2;for(const s of[-1,1]){c.beginPath();c.ellipse(hx-cf.hl*.55,s*cf.hw*.22,cf.longEars*.6,cf.hw*.18,s*.18,0,TAU);c.fill()}}
 if(cf.ears){c.fillStyle=cf.earCol||cf.col2;for(const s of[-1,1]){c.beginPath();c.ellipse(hx-cf.hl*.22,s*cf.hw*.48,cf.ears*.55,cf.ears*.38,s*.7,0,TAU);c.fill()}}
 c.fillStyle=cf.head||cf.col;c.beginPath();c.ellipse(hx,0,cf.hl/2,cf.hw/2,0,0,TAU);c.fill();
 if(cf.snout){c.fillStyle=cf.snout;c.beginPath();c.ellipse(hx+cf.hl*.36,0,cf.hl*.2,cf.hw*.3,0,0,TAU);c.fill();c.fillStyle='#1a1210';c.beginPath();c.arc(hx+cf.hl*.5,0,Math.max(1,cf.hw*.09),0,TAU);c.fill()}
 if(cf.antlers){c.strokeStyle=cf.antlers;c.lineWidth=cf.antW||2;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(hx-cf.hl*.15,s*cf.hw*.28);c.quadraticCurveTo(hx-cf.hl*.6,s*cf.hw*1.3,hx-cf.hl*.2,s*cf.hw*2.1);c.moveTo(hx-cf.hl*.42,s*cf.hw*.95);c.lineTo(hx+cf.hl*.25,s*cf.hw*1.2);c.moveTo(hx-cf.hl*.38,s*cf.hw*1.55);c.lineTo(hx+cf.hl*.2,s*cf.hw*1.9);c.stroke()}}
 if(cf.horns){c.strokeStyle=cf.horns;c.lineWidth=cf.hornW||3;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(hx-cf.hl*.1,s*cf.hw*.38);c.quadraticCurveTo(hx-cf.hl*.12,s*cf.hw*.95,hx+cf.hl*.28,s*cf.hw*.82);c.stroke()}}
 if(cf.trunk){c.strokeStyle=cf.head||cf.col;c.lineWidth=cf.trunk;c.lineCap='round';c.beginPath();c.moveTo(hx+cf.hl*.35,0);c.quadraticCurveTo(hx+cf.hl*.9,Math.sin(t*2)*6,hx+cf.hl*1.15,Math.sin(t*2+1)*10);c.stroke()}
 if(cf.tusks){c.strokeStyle=cf.tusks;c.lineWidth=cf.tuskW||3;c.lineCap='round';for(const s of[-1,1]){c.beginPath();c.moveTo(hx+cf.hl*.28,s*cf.hw*.24);c.quadraticCurveTo(hx+cf.hl*.95,s*cf.hw*.95,hx+cf.hl*1.12,s*cf.hw*.3);c.stroke()}}
 c.fillStyle='#0a0806';for(const s of[-1,1]){c.beginPath();c.arc(hx+cf.hl*.12,s*cf.hw*.3,cf.eye||Math.max(1,cf.hw*.1),0,TAU);c.fill()}
 if(cf.eyeGlow){c.fillStyle=cf.eyeGlow;for(const s of[-1,1]){c.beginPath();c.arc(hx+cf.hl*.12,s*cf.hw*.3,(cf.eye||Math.max(1,cf.hw*.1))*1.15,0,TAU);c.fill()}}}
const QF={
 hare:{L:16,W:9,col:'#a88a6a',col2:'#7a6048',hl:9,hw:7,longEars:9,earCol:'#9a7a5a',tail:2,tuft:3,tuftCol:'#f4efe6',gait:18},
 fox:{L:26,W:11,col:'#d06a2a',col2:'#8a3a14',hl:12,hw:9,snout:'#efe2d2',ears:5,earCol:'#2a1a10',tail:18,tailW:7,tailCol:'#c25a20',tuft:4,tuftCol:'#fff',gait:14},
 deer:{L:38,W:15,col:'#a8703e',col2:'#6a4424',hl:14,hw:10,ears:6,antlers:'#e0cfa8',spots:'#f4e6d0',tail:4,tuft:3,tuftCol:'#fff',gait:12},
 fawn:{L:28,W:11,col:'#b8804a',col2:'#7a5030',hl:11,hw:8,ears:5,spots:'#f8ecd8',tail:3,tuft:2,tuftCol:'#fff',gait:12},
 boar:{L:36,W:20,col:'#4a3a30',col2:'#2a1e18',hl:14,hw:13,snout:'#8a6a5a',ears:4,tusks:'#f2ead8',tail:6,back:'#1a120e',fur:'rgba(0,0,0,.35)',gait:14},
 wolf:{L:40,W:15,col:'#8a8f96',col2:'#4a4f56',hl:15,hw:11,snout:'#c9ccd2',ears:5,tail:20,tailW:6,tailCol:'#6a6f76',fur:'rgba(255,255,255,.15)',gait:12},
 bison:{L:60,W:34,col:'#5a3e28',col2:'#2e1e12',hump:'#3e2a1a',hl:18,hw:20,horns:'#e6dccb',head:'#3a2616',tail:10,fur:'rgba(0,0,0,.3)',gait:8},
 bear:{L:56,W:32,col:'#6a4428',col2:'#3a2414',hl:18,hw:18,ears:6,snout:'#8a6a48',tail:3,fur:'rgba(0,0,0,.3)',gait:9},
 lion:{L:58,W:24,col:'#d4a457',col2:'#9a6e30',mane:'#8a4a1a',hl:16,hw:15,snout:'#e8cfa0',tail:26,tailW:3,tuft:4,tuftCol:'#5a2e10',gait:11},
 goldstag:{L:46,W:18,col:'#ecc865',col2:'#b08a2a',hl:16,hw:12,ears:6,antlers:'#fff6d8',antW:3,spots:'#fff6d8',tail:4,tuft:3,tuftCol:'#fff',hi:'rgba(255,255,220,.3)',gait:12},
 mammoth:{L:84,W:50,col:'#6a4a32',col2:'#3a2414',hump:'#5a3c26',head:'#5a3e2a',hl:26,hw:28,trunk:9,tusks:'#f4ecd8',tuskW:6,ears:10,tail:8,fur:'rgba(0,0,0,.35)',gait:5},
 hound:{L:34,W:13,col:'#5a6a80',col2:'#2a3240',hl:14,hw:9,ears:5,earCol:'#2a3240',tail:10,tailCol:'#2a3240',back:'#ff3d6e',eyeGlow:'#ff3d6e',gait:16},
 houndHot:{L:34,W:13,col:'#a8486a',col2:'#4a1a2a',hl:14,hw:9,ears:5,earCol:'#4a1a2a',tail:10,tailCol:'#4a1a2a',back:'#ffd84a',eyeGlow:'#ffd84a',gait:20},
 panther:{L:40,W:15,col:'#24242e',col2:'#0a0a12',hl:14,hw:11,ears:5,tail:24,tailW:4,tailCol:'#16161e',eyeGlow:'#9dff7a',hi:'rgba(140,160,255,.18)',gait:12}};
function drawHero(c,o){c.save();c.translate(o.x,o.y);c.rotate(o.ang);c.scale(o.s||1,o.s||1);if(o.alpha!==undefined)c.globalAlpha*=o.alpha;const w=o.walk||0,ph=o.wph||0;
 c.fillStyle='#69727d';const tw=Math.sin(ph)*w*3,tip=Math.sin(ph-.65)*w*7;c.beginPath();c.moveTo(-12,-3);c.quadraticCurveTo(-26,tw,-36,-8+tip);c.lineTo(-31,1+tip*.7);c.quadraticCurveTo(-24,4,-12,4);c.fill();
 for(const sd of[-1,1]){const step=Math.sin(ph+(sd>0?0:Math.PI))*w*9,side=clamp(o.side||0,-1,1),sx=step*Math.sqrt(1-side*side),sy=sd*8-4+step*side*.5;c.fillStyle='#1b2733';rr(c,-8+sx,sy,13,8,3);c.fill();c.fillStyle='#0d1218';rr(c,2+sx,sy,5,8,2);c.fill()}
 {const fl=Math.sin(ph*.5)*w*2.5;c.fillStyle='#0f1012';c.beginPath();c.moveTo(-4,-15);c.quadraticCurveTo(-20,-17-fl,-24,-8);c.lineTo(-24,8);c.quadraticCurveTo(-20,17+fl,-4,15);c.closePath();c.fill()}
 const vg=c.createLinearGradient(0,-16,0,16);vg.addColorStop(0,'#2c2e33');vg.addColorStop(.5,'#16171a');vg.addColorStop(1,'#0b0c0e');c.fillStyle=vg;c.beginPath();c.ellipse(0,0,11,16.5,0,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;c.beginPath();c.moveTo(9,-8);c.lineTo(2,0);c.lineTo(9,8);c.stroke();c.fillStyle='#c9a24a';c.beginPath();c.moveTo(5,-5);c.lineTo(9,-5);c.lineTo(8.7,-2.4);c.lineTo(7,-.8);c.lineTo(5.3,-2.4);c.closePath();c.fill();
 c.strokeStyle='#17181b';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(3,13);c.quadraticCurveTo(13,12,17,6);c.moveTo(3,-13);c.quadraticCurveTo(12,-9,23,2);c.stroke();
 for(const sd of[-1,1]){c.fillStyle='#1d1e22';c.beginPath();c.ellipse(1,sd*14,6,4.5,0,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=.8;c.stroke()}
 if(o.rifle){c.fillStyle='#2a3038';rr(c,10,1,44,5,2);c.fill();c.fillStyle='#3ff0ff';rr(c,22,-1.5,12,3.5,1.5);c.fill()}else{const wk=o.weaponKey,style=wk&&typeof handling68Profile==='function'?handling68Profile(wk).style:'compact';c.fillStyle=style==='relic'?'#b58f54':style==='arc'?'#626e72':style==='broad'?'#a66546':wk==='smg'?'#6589a1':'#ff8a1f';rr(c,11,1,22,7,2.5);c.fill();c.fillStyle=style==='relic'?'#ffcd79':'#2f6dff';rr(c,31,2,8,5,2);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(16,9,3,0,TAU);c.fill()}
 c.fillStyle='#0c0d0f';c.beginPath();c.arc(17,6,3.1,0,TAU);c.arc(23,2.5,3.1,0,TAU);c.fill();
 const hg=c.createLinearGradient(0,-9,0,9);hg.addColorStop(0,'#647b8c');hg.addColorStop(.52,'#899ba6');hg.addColorStop(1,'#c8d2d3');c.fillStyle=hg;c.beginPath();c.moveTo(19,0);c.quadraticCurveTo(15,-8.5,2,-8.5);c.quadraticCurveTo(-6,-7.5,-6,0);c.quadraticCurveTo(-6,7.5,2,8.5);c.quadraticCurveTo(15,8.5,19,0);c.fill();
 c.fillStyle='#4e5761';c.beginPath();c.moveTo(0,-1.6);c.lineTo(-15,0);c.lineTo(0,1.6);c.fill();
 /* fedora seen from above */ c.fillStyle='rgba(0,0,0,.28)';c.beginPath();c.ellipse(2,1.2,12.5,12,0,0,TAU);c.fill();c.fillStyle='#1c1d20';c.beginPath();c.ellipse(1,0,12,11.4,0,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.1)';c.lineWidth=.8;c.stroke();
 {const cg=c.createRadialGradient(-1,-2,1,0,0,7.5);cg.addColorStop(0,'#3a3c41');cg.addColorStop(1,'#151619');c.fillStyle=cg;c.beginPath();c.ellipse(0,0,7.6,6.8,0,0,TAU);c.fill();c.strokeStyle='#08090a';c.lineWidth=1.6;c.stroke();c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1;c.beginPath();c.moveTo(-4,0);c.lineTo(4,0);c.stroke()}
 if(o.flash){c.globalAlpha*=.8;c.strokeStyle='#ffd585';c.lineWidth=2;c.beginPath();c.ellipse(2,0,22,18,0,0,TAU);c.stroke()}
 c.restore()}
function drawSharkman(c,x,y,s,t,o){o=o||{};c.save();c.translate(x,y);if(o.flip)c.scale(-1,1);c.scale(s,s);const br=Math.sin(t*2)*1.2;
 c.fillStyle='#69727d';c.beginPath();c.moveTo(-10,-58);c.quadraticCurveTo(-34,-52,-48,-30+Math.sin(t*2)*3);c.lineTo(-41,-25);c.quadraticCurveTo(-26,-40,-8,-46);c.fill();
 c.fillStyle='#141518';rr(c,-14,-50,12,42,4);c.fill();rr(c,2,-50,12,42,4);c.fill();c.fillStyle='#0e0f11';c.beginPath();c.moveTo(-20,-56);c.lineTo(-25,-22+Math.sin(t*2)*1.5);c.lineTo(-6,-22);c.lineTo(-4,-56);c.closePath();c.fill();c.beginPath();c.moveTo(4,-56);c.lineTo(8,-22);c.lineTo(24,-24+Math.sin(t*2+1)*1.5);c.lineTo(20,-56);c.closePath();c.fill();
 c.fillStyle='#10161c';rr(c,-17,-10,18,10,3);c.fill();rr(c,0,-10,20,10,3);c.fill();
 c.fillStyle='#0b0b0c';c.fillRect(-17,-54,34,5);c.fillStyle='#b8bcc4';c.fillRect(-3,-54,6,5);
 c.strokeStyle='#17181b';c.lineWidth=8;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-12,-90+br);c.lineTo(-6,-68);c.lineTo(12,-67);c.stroke();
 const tg=c.createLinearGradient(-20,0,20,0);tg.addColorStop(0,'#0c0d0f');tg.addColorStop(.5,'#2a2c31');tg.addColorStop(1,'#0c0d0f');c.fillStyle=tg;c.beginPath();c.moveTo(-18,-52);c.lineTo(-21,-94+br);c.quadraticCurveTo(0,-102+br,21,-94+br);c.lineTo(18,-52);c.closePath();c.fill();
 c.fillStyle='#090a0b';c.beginPath();c.moveTo(-9,-96+br);c.lineTo(0,-74+br);c.lineTo(9,-96+br);c.lineTo(6,-96+br);c.lineTo(0,-80+br);c.lineTo(-6,-96+br);c.closePath();c.fill();c.strokeStyle='rgba(200,205,212,.8)';c.lineWidth=.8;c.beginPath();c.moveTo(-5,-96+br);c.lineTo(0,-80+br);c.lineTo(5,-96+br);c.stroke();c.fillStyle='#c9a24a';c.beginPath();c.arc(0,-78+br,3,0,TAU);c.fill();
 c.fillStyle='#ff8a1f';rr(c,2,-76,38,10,3);c.fill();c.fillStyle='#2f6dff';rr(c,38,-74,11,6,2);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(12,-63,5,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(6,-74,28,1.6);
 c.strokeStyle='#17181b';c.lineWidth=9;c.beginPath();c.moveTo(14,-90+br);c.lineTo(17,-72);c.lineTo(26,-70);c.stroke();c.fillStyle='#0c0d0f';c.beginPath();c.arc(26,-70,5,0,TAU);c.fill();
 c.fillStyle='#1c1d21';c.beginPath();c.ellipse(13,-92+br,9,6,0,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;c.stroke();
 c.save();c.translate(2,-102+br);const hg=c.createLinearGradient(0,-26,0,10);hg.addColorStop(0,'#a9b1ba');hg.addColorStop(.5,'#6c7581');hg.addColorStop(1,'#4e5761');c.fillStyle=hg;
 c.beginPath();c.moveTo(-14,8);c.quadraticCurveTo(-16,-16,0,-24);c.quadraticCurveTo(24,-28,41,-8);c.quadraticCurveTo(30,4,10,8);c.closePath();c.fill();
 c.fillStyle='#4a6074';c.beginPath();c.moveTo(-6,-20);c.lineTo(-22,-46);c.lineTo(8,-24);c.fill();
 c.fillStyle='#e3edf3';c.beginPath();c.moveTo(39,-6);c.quadraticCurveTo(24,6,0,8);c.quadraticCurveTo(20,0,39,-6);c.fill();
 c.strokeStyle='#1a0d10';c.lineWidth=2;c.beginPath();c.moveTo(38,-4);c.quadraticCurveTo(26,2,14,1);c.stroke();c.fillStyle='#fff';c.beginPath();for(let i=0;i<4;i++){const xx=34-i*4;c.moveTo(xx,-2.6+i*.9);c.lineTo(xx-1.5,1.2+i*.9);c.lineTo(xx-3,-1.8+i*.9)}c.fill();
 c.fillStyle='#22557e';c.beginPath();c.arc(25,-12,2.6,0,TAU);c.fill();c.fillStyle='#fff';c.fillRect(25,-13.5,1.2,1.2);c.strokeStyle='#3f464e';c.lineWidth=2.2;c.beginPath();c.moveTo(18,-17);c.lineTo(31,-14);c.stroke();
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.4;c.beginPath();for(let i=0;i<3;i++){c.moveTo(2-i*4,-10);c.lineTo(0-i*4,0)}c.stroke();
 /* fedora */ c.save();c.translate(6,-21);c.rotate(.1);c.fillStyle='#17181b';c.beginPath();c.ellipse(0,0,24,4.2,0,0,TAU);c.fill();c.beginPath();c.moveTo(-12,0);c.lineTo(-10,-14);c.quadraticCurveTo(0,-18,10,-14);c.lineTo(12,0);c.closePath();c.fill();c.fillStyle='#08090a';c.fillRect(-12,-4.5,24,4);c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1;c.beginPath();c.moveTo(-6,-15.5);c.quadraticCurveTo(0,-12,6,-15.5);c.stroke();c.restore();c.restore();
 c.restore()}
function treeSprite(k,ai){const RS=SRS(),R=k.r,half=R*1.5+24,sz=Math.ceil(half*2*RS);const cv2=document.createElement('canvas');cv2.width=cv2.height=sz;const x=cv2.getContext('2d');x.scale(RS,RS);x.translate(half,half);const rng=mulberry(Math.floor(k.x*7+k.y*13)+1);
 if(ai===2){for(let L=0;L<3;L++){const r0=R*(1.28-L*.33);x.fillStyle=['#1d4436','#28584a','#35705c'][L];x.beginPath();for(let i=0;i<18;i++){const a=i*TAU/18+L*.25,r2=i%2?r0*.7:r0;x.lineTo(Math.cos(a)*r2,Math.sin(a)*r2)}x.closePath();x.fill();
   x.save();x.globalAlpha=.7;x.fillStyle='#f4f8fb';x.beginPath();for(let i=0;i<18;i++){const a=i*TAU/18+L*.25,r2=(i%2?r0*.7:r0)*.78;x.lineTo(Math.cos(a)*r2-R*.08,Math.sin(a)*r2-R*.1)}x.closePath();x.fill();x.restore()}}
 else{const cols=ai===3?['#2a2420','#3a2e26','#4a3a2e']:ai===1?['#5a6a2a','#6e7f34','#879a40']:['#1f4418','#2a5a20','#37722a','#4e8c36'];
  for(let i=0;i<14;i++){const a=rng()*TAU,d=rng()*R*.55,r2=R*(.42+rng()*.38);x.fillStyle=cols[Math.floor(rng()*cols.length)];x.beginPath();x.arc(Math.cos(a)*d,Math.sin(a)*d,r2,0,TAU);x.fill()}
  x.globalCompositeOperation='source-atop';for(let i=0;i<160;i++){const a=rng()*TAU,d=rng()*R*1.1;x.fillStyle=rng()<.5?'rgba(255,255,200,.12)':'rgba(0,0,0,.16)';x.beginPath();x.arc(Math.cos(a)*d,Math.sin(a)*d,1.5+rng()*3,0,TAU);x.fill()}
  const hl=x.createRadialGradient(-R*.45,-R*.5,R*.1,0,0,R*1.25);hl.addColorStop(0,'rgba(230,255,190,.35)');hl.addColorStop(.6,'rgba(0,0,0,0)');hl.addColorStop(1,'rgba(0,0,0,.4)');x.fillStyle=hl;x.fillRect(-half,-half,half*2,half*2);
  if(ai===3){x.fillStyle='rgba(255,90,40,.25)';for(let i=0;i<8;i++){x.beginPath();x.arc((rng()-.5)*R,(rng()-.5)*R,2,0,TAU);x.fill()}}x.globalCompositeOperation='source-over'}
 /* v66 (7/7): baked round blob removed; bakeSil() casts the crown's own outline */
 return{c:cv2,half}}
const landPats={};
function landGround(ai){if(landPats[ai])return landPats[ai];const N=512,TS=GTS(),c=document.createElement('canvas');c.width=c.height=N*TS;const x=c.getContext('2d');x.scale(TS,TS);const r=mulberry(77+ai);const wrap=f=>{for(const ox of[-N,0,N])for(const oy of[-N,0,N])f(ox,oy)};
 const blobs=(n,cols,rmin,rmax)=>{for(let i=0;i<n;i++){const px=r()*N,py=r()*N,rad=rmin+r()*(rmax-rmin),col=cols[Math.floor(r()*cols.length)];wrap((ox,oy)=>{const g=x.createRadialGradient(px+ox,py+oy,0,px+ox,py+oy,rad);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(px+ox-rad,py+oy-rad,rad*2,rad*2)})}};
 if(ai===0){blobs(22,['rgba(90,70,30,.22)','rgba(120,170,60,.18)','rgba(20,40,10,.2)'],40,140);x.lineCap='round';for(let i=0;i<1400;i++){const px=r()*N,py=r()*N,l=3+r()*7,a=-Math.PI/2+(r()-.5)*.9;x.strokeStyle=r()<.5?'rgba(140,200,80,.28)':'rgba(30,60,20,.3)';x.lineWidth=1+r();x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}for(let i=0;i<40;i++){x.fillStyle=['#ffe27a','#fff','#ff9ec0','#b8a0ff'][i%4];x.beginPath();x.arc(r()*N,r()*N,1.6,0,TAU);x.fill()}}
 if(ai===1){blobs(18,['rgba(120,70,30,.18)','rgba(255,230,180,.16)'],50,160);x.strokeStyle='rgba(120,70,30,.18)';x.lineWidth=2;for(let i=0;i<26;i++){const px=r()*N,py=r()*N,len=80+r()*140;wrap((ox,oy)=>{x.beginPath();for(let k=0;k<=14;k++){const t=k/14;const X=px+ox+t*len,Y=py+oy+Math.sin(t*6.28+i)*6;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()})}for(let i=0;i<320;i++){x.fillStyle=r()<.5?'rgba(90,50,20,.35)':'rgba(255,240,210,.25)';x.beginPath();x.arc(r()*N,r()*N,.8+r()*2.2,0,TAU);x.fill()}x.strokeStyle='rgba(90,50,20,.25)';x.lineWidth=1.2;for(let i=0;i<10;i++){let px=r()*N,py=r()*N;x.beginPath();x.moveTo(px,py);for(let s=0;s<6;s++){px+=(r()-.5)*40;py+=(r()-.5)*40;x.lineTo(px,py)}x.stroke()}}
 if(ai===2){blobs(22,['rgba(140,170,200,.22)','rgba(255,255,255,.4)'],50,160);for(let i=0;i<300;i++){x.fillStyle=r()<.7?'rgba(255,255,255,.7)':'rgba(120,150,180,.3)';x.beginPath();x.arc(r()*N,r()*N,.6+r()*1.6,0,TAU);x.fill()}x.strokeStyle='rgba(120,150,180,.2)';x.lineWidth=3;for(let i=0;i<8;i++){const px=r()*N,py=r()*N;wrap((ox,oy)=>{x.beginPath();x.moveTo(px+ox,py+oy);x.bezierCurveTo(px+ox+60,py+oy-30,px+ox+120,py+oy+30,px+ox+200,py+oy);x.stroke()})}}
 if(ai===3){blobs(22,['rgba(0,0,0,.3)','rgba(90,60,60,.18)'],40,150);for(let i=0;i<16;i++){let px=r()*N,py=r()*N;const hot=r()<.4;x.strokeStyle=hot?'rgba(255,90,40,.35)':'rgba(0,0,0,.45)';x.lineWidth=hot?1.6:2;x.beginPath();x.moveTo(px,py);for(let s=0;s<7;s++){px+=(r()-.5)*50;py+=(r()-.5)*50;x.lineTo(px,py)}x.stroke()}for(let i=0;i<220;i++){x.fillStyle=r()<.6?'rgba(0,0,0,.3)':'rgba(200,180,170,.12)';x.beginPath();x.arc(r()*N,r()*N,.8+r()*2,0,TAU);x.fill()}}
 const pt=cx.createPattern(c,'repeat');pt.__ts=TS;if(typeof landTiles!=='undefined'){landTiles['n'+ai]=c;c.__ts=TS}return landPats[ai]=pt}
function drawVeg(k,ai,t){const n=ai===0?9:7,L=k.len*.28,sway=Math.sin(t*1.4+k.ph)*.12;cx.save();cx.translate(k.x,k.y);
 if(ai===0&&k.len>110){for(let i=0;i<7;i++){const a=i*TAU/7+k.ph,d=L*.45;cx.fillStyle=i%2?'#2f5a24':'#3e7430';cx.beginPath();cx.arc(Math.cos(a)*d,Math.sin(a)*d,L*.55,0,TAU);cx.fill()}cx.fillStyle='#d43a4a';for(let i=0;i<6;i++){const a=i*1.7+k.ph;cx.beginPath();cx.arc(Math.cos(a)*L*.5,Math.sin(a)*L*.5,2,0,TAU);cx.fill()}cx.restore();return}
 const cols=[['#5a9a3a','#3d7a2a'],['#a08a4a','#7a6430'],['#2a5a44','#e8f0f6'],['#4a3e38','#ff7a3a']][ai];cx.lineCap='round';
 for(let i=0;i<n;i++){const a=i*TAU/n+k.ph+sway;cx.strokeStyle=cols[i%2===0||ai===0?0:1];if(ai===2&&i%2)cx.strokeStyle='#2a5a44';cx.lineWidth=ai===3?1.4:2.2;cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(Math.cos(a+.3)*L*.5,Math.sin(a+.3)*L*.5,Math.cos(a)*L,Math.sin(a)*L);cx.stroke()}
 if(ai===2){cx.fillStyle='rgba(240,248,255,.85)';cx.beginPath();cx.arc(-L*.1,-L*.15,L*.35,0,TAU);cx.fill()}
 if(ai===3&&Math.sin(t*3+k.ph)>.3){cx.fillStyle='#ff7a3a';cx.beginPath();cx.arc(0,0,2,0,TAU);cx.fill()}cx.restore()}
function drawBird(c,x,y,a,s,col,t,ph){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);const f=Math.sin(t*12+ph);c.fillStyle=col;c.beginPath();c.moveTo(7,0);c.lineTo(-1,-2);c.lineTo(-5-f*2,-12-f*3);c.lineTo(-7,-1.5);c.lineTo(-12,0);c.lineTo(-7,1.5);c.lineTo(-5-f*2,12+f*3);c.lineTo(-1,2);c.closePath();c.fill();c.restore()}
function drawFly(c,j,t,ai){if(ai===2)return;if(ai>=3){c.fillStyle='#e8ff9a';c.beginPath();c.arc(j.x,j.y,2.2,0,TAU);c.fill();return}const f=Math.abs(Math.sin(t*14+j.ph));c.save();c.translate(j.x,j.y);c.rotate(Math.sin(t*.7+j.ph));c.scale(j.s,j.s);c.fillStyle=j.col;for(const s of[-1,1]){c.beginPath();c.ellipse(2,s*5*f,4,5*f+.5,0,0,TAU);c.fill();c.beginPath();c.ellipse(-3,s*4*f,3,4*f+.5,0,0,TAU);c.fill()}c.fillStyle='#2a2020';c.fillRect(-4,-.8,8,1.6);c.restore()}
function landCreature(c,type,t){switch(type){
 case'panther':drawQuad(c,QF.panther,t,true);return true;
 case'fawn':drawQuad(c,QF.fawn,t,true);return true;
 case'falcon':{const f=Math.sin(t*9);c.fillStyle='#6a4a2a';c.beginPath();c.moveTo(14,0);c.lineTo(2,-4);c.lineTo(-4-f*3,-26-f*4);c.lineTo(-10,-6);c.lineTo(-20,-6);c.lineTo(-24,0);c.lineTo(-20,6);c.lineTo(-10,6);c.lineTo(-4-f*3,26+f*4);c.lineTo(2,4);c.closePath();c.fill();c.fillStyle='#c9a87a';c.beginPath();c.ellipse(0,0,9,4.5,0,0,TAU);c.fill();c.fillStyle='#3a2a1a';c.beginPath();c.ellipse(10,0,5,4,0,0,TAU);c.fill();c.fillStyle='#ffd84a';c.beginPath();c.moveTo(15,-1.5);c.lineTo(19,0);c.lineTo(15,1.5);c.fill();c.fillStyle='#000';c.beginPath();c.arc(11,-2,1,0,TAU);c.arc(11,2,1,0,TAU);c.fill();return true}
 case'scoutdrone':{c.fillStyle='#2a3a4a';rr(c,-10,-8,20,16,5);c.fill();for(const[dx,dy]of[[-12,-12],[12,-12],[-12,12],[12,12]]){c.strokeStyle='#4a5a6a';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(dx,dy);c.stroke();c.fillStyle='rgba(190,230,255,.35)';c.beginPath();c.arc(dx,dy,7,0,TAU);c.fill();c.strokeStyle='rgba(220,240,255,.7)';c.lineWidth=1;c.beginPath();const a=t*40;c.moveTo(dx+Math.cos(a)*7,dy+Math.sin(a)*7);c.lineTo(dx-Math.cos(a)*7,dy-Math.sin(a)*7);c.stroke()}c.fillStyle='#3ff0ff';c.beginPath();c.arc(6,0,3,0,TAU);c.fill();return true}}
 return false}
function drawRamTank(c,e,t,fl){const R=e.r;c.save();c.translate(e.x,e.y);c.rotate(e.ang);if(e.st==='wind'){const a=.35+.3*Math.sin(t*22),lg=c.createLinearGradient(R,0,R+620,0);lg.addColorStop(0,`rgba(255,50,40,${a})`);lg.addColorStop(1,'rgba(255,50,40,0)');c.fillStyle=lg;c.fillRect(R,-R*.8,620,R*1.6);c.fillStyle=`rgba(255,235,210,${a+.2})`;for(let x=R+30;x<R+560;x+=60){c.beginPath();c.moveTo(x,-R*.4);c.lineTo(x+26,0);c.lineTo(x,R*.4);c.lineTo(x+10,0);c.fill()}}
 for(const s of[-1,1]){c.fillStyle='#14181c';rr(c,-R*1.1,s*R*.62-R*.22,R*2.1,R*.44,6);c.fill();c.strokeStyle='#3a4048';c.lineWidth=2;const off=(t*(e.st==='charge'?70:18))%10;c.beginPath();for(let x=-R*1.05+off;x<R*.98;x+=10){c.moveTo(x,s*R*.62-R*.2);c.lineTo(x,s*R*.62+R*.2)}c.stroke()}
 const hg=c.createLinearGradient(0,-R*.6,0,R*.6);hg.addColorStop(0,'#7a8462');hg.addColorStop(.5,'#4e5640');hg.addColorStop(1,'#262b1e');c.fillStyle=fl?'#fff':hg;c.beginPath();c.moveTo(R*.95,-R*.46);c.lineTo(R*.95,R*.46);c.lineTo(-R*.95,R*.5);c.lineTo(-R,-R*.5);c.closePath();c.fill();
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.strokeRect(-R*.75,-R*.34,R*1.2,R*.68);c.fillStyle='#e8b52c';for(let i=0;i<4;i++)c.fillRect(-R*.9+i*R*.22,R*.38,R*.1,R*.07);
 const pg=c.createLinearGradient(R*.9,0,R*1.45,0);pg.addColorStop(0,'#9aa6b6');pg.addColorStop(1,'#3a4250');c.fillStyle=fl?'#fff':pg;c.beginPath();c.moveTo(R*.9,-R*.88);c.lineTo(R*1.22,-R*.72);c.lineTo(R*1.48,0);c.lineTo(R*1.22,R*.72);c.lineTo(R*.9,R*.88);c.closePath();c.fill();c.strokeStyle='rgba(255,255,255,.25)';c.stroke();
 c.fillStyle='#e6ecf2';for(let i=-2;i<=2;i++){const bx=R*1.3+(2-Math.abs(i))*R*.06;c.beginPath();c.moveTo(bx,i*R*.28-6);c.lineTo(bx+R*.3,i*R*.28);c.lineTo(bx,i*R*.28+6);c.fill()}
 c.fillStyle=fl?'#fff':'#3a4232';c.beginPath();c.arc(-R*.18,0,R*.38,0,TAU);c.fill();c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1.5;c.stroke();c.fillStyle='#1c1f22';rr(c,-R*.1,-5,R*.95,10,3);c.fill();lens(c,R*.2,-R*.2,5,'#ff3d6e');
 if(e.st==='charge'||e.st==='wind'){c.fillStyle='rgba(60,60,60,.35)';for(let i=0;i<3;i++){c.beginPath();c.arc(-R*1.2-i*14,(i%2?1:-1)*R*.3,8+i*4,0,TAU);c.fill()}}
 c.restore()}
function drawGunship(c,R,t,fl){
 c.fillStyle='#262c36';c.beginPath();c.moveTo(-R*.2,-R*.12);c.lineTo(-R*1.5,-R*.06);c.lineTo(-R*1.5,R*.06);c.lineTo(-R*.2,R*.12);c.fill();
 c.fillStyle='#1a1f28';c.beginPath();c.moveTo(-R*1.3,0);c.lineTo(-R*1.55,-R*.34);c.lineTo(-R*1.45,0);c.lineTo(-R*1.55,R*.34);c.closePath();c.fill();
 c.save();c.translate(-R*1.48,R*.1);c.rotate(t*40);c.strokeStyle='rgba(210,220,230,.7)';c.lineWidth=2;c.beginPath();c.moveTo(-11,0);c.lineTo(11,0);c.stroke();c.restore();
 for(const s of[-1,1]){c.fillStyle='#2e3542';c.fillRect(-R*.32,s>0?R*.15:-R*.78,R*.34,R*.63);c.fillStyle='#4a5262';rr(c,-R*.45,s*R*.68-5,R*.6,10,4);c.fill();c.fillStyle='#ff3d6e';for(let i=0;i<3;i++){c.beginPath();c.arc(R*.13,s*R*.68-3+i*3,1.3,0,TAU);c.fill()}}
 const hg=c.createLinearGradient(0,-R*.4,0,R*.4);hg.addColorStop(0,'#5a6476');hg.addColorStop(.5,'#2e3542');hg.addColorStop(1,'#141820');c.fillStyle=fl?'#fff':hg;c.beginPath();c.ellipse(R*.15,0,R*.85,R*.36,0,0,TAU);c.fill();
 c.fillStyle='#ff3d6e';c.fillRect(-R*.5,-R*.04,R*.9,R*.08);
 const gg=c.createLinearGradient(R*.5,-R*.25,R*.9,R*.25);gg.addColorStop(0,'rgba(140,210,255,.85)');gg.addColorStop(1,'rgba(20,60,100,.9)');c.fillStyle=gg;c.beginPath();c.ellipse(R*.68,0,R*.28,R*.22,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(R*.72,-R*.08,R*.1,R*.04,0,0,TAU);c.fill();
 c.fillStyle='#1a1f28';c.beginPath();c.arc(R*1.0,0,R*.08,0,TAU);c.fill();c.strokeStyle='#1a1f28';c.lineWidth=3;c.beginPath();c.moveTo(R*.95,0);c.lineTo(R*1.25,0);c.stroke();
 c.fillStyle=Math.sin(t*6)>0?'#ff3d6e':'#5a1a2a';c.beginPath();c.arc(-R*1.5,0,3,0,TAU);c.fill();
 c.save();c.translate(R*.1,0);c.fillStyle='rgba(200,210,220,.10)';c.beginPath();c.arc(0,0,R*1.25,0,TAU);c.fill();c.rotate(t*22);c.fillStyle='rgba(30,34,42,.75)';for(let i=0;i<4;i++){c.rotate(TAU/4);rr(c,0,-4,R*1.25,8,3);c.fill()}c.fillStyle='#4a5262';c.beginPath();c.arc(0,0,R*.12,0,TAU);c.fill();c.restore()}
function drawBunker(c,e,t,fl){const R=e.r;
 for(let i=0;i<12;i++){const a=i*TAU/12;c.fillStyle=i%2?'#8a7a58':'#7a6a4a';c.beginPath();c.ellipse(Math.cos(a)*R*1.3,Math.sin(a)*R*1.3,R*.3,R*.18,a+Math.PI/2,0,TAU);c.fill()}
 c.fillStyle=fl?'#fff':'#5a5a52';c.beginPath();for(let i=0;i<6;i++){const a=i*TAU/6;c.lineTo(Math.cos(a)*R*1.1,Math.sin(a)*R*1.1)}c.closePath();c.fill();
 const g2=c.createRadialGradient(-R*.3,-R*.3,2,0,0,R);g2.addColorStop(0,'#c8c6b8');g2.addColorStop(1,'#5a584e');c.fillStyle=fl?'#fff':g2;c.beginPath();c.arc(0,0,R*.88,0,TAU);c.fill();
 c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=1.5;c.beginPath();c.arc(0,0,R*.58,0,TAU);c.stroke();c.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<6;i++){c.beginPath();c.arc(Math.cos(i*1.7)*R*.5,Math.sin(i*2.3)*R*.5,1.5,0,TAU);c.fill()}
 c.rotate(e.ang);c.fillStyle='#16181c';c.fillRect(R*.5,-R*.2,R*.42,R*.4);c.fillStyle='#2a2e34';rr(c,R*.45,-3,R*.85,6,2);c.fill();lens(c,R*.62,0,4,'#5cf2d0');
 c.strokeStyle='rgba(92,242,208,.55)';c.lineWidth=2;c.setLineDash([3,5]);c.beginPath();c.arc(0,0,R*1.55,t,t+TAU);c.stroke();c.setLineDash([])}
/* ---- land prey ---- */
const PREY_RAW={
 hare:{name:'Snow Hare',value:10000,hp:1,spd:95,beh:'dart',sc:1.6},
 fox:{name:'Red Fox',value:15000,hp:1,spd:85,beh:'dart',sc:1.45},
 deer:{name:'Red Deer',value:25000,hp:2,spd:70,beh:'cruise',sc:1.4},
 boar:{name:'Wild Boar',value:40000,hp:2,spd:75,beh:'patrol',sc:1.35},
 wolf:{name:'Grey Wolf',value:60000,hp:2,spd:95,beh:'patrol',sc:1.4},
 bison:{name:'Bison',value:90000,hp:4,spd:40,beh:'whale',sc:1.45},
 bear:{name:'Brown Bear',value:150000,hp:4,spd:55,beh:'patrol',sc:1.5},
 lion:{name:'Lion',value:250000,hp:4,spd:85,beh:'patrol',sc:1.5},
 goldstag:{name:'Golden Stag',value:400000,hp:3,spd:150,beh:'pass',sc:1.5},
 mammoth:{name:'Woolly Mammoth',value:750000,hp:9,spd:30,beh:'whale',sc:1.75}};
const PREY={};for(const k in PREY_RAW){const q=QF[k],d=Object.assign({},PREY_RAW[k]);d.hl=Math.round((q.L/2+q.hl*.7+(q.trunk?q.hl*.6:0))*d.sc);d.rr=Math.round(q.W/2*d.sc+3);d.fit=Math.min(2.4,125/(2.3*(d.hl+(q.tail||0)*d.sc*.5)));PREY[k]=d}
function drawPrey(c,p,t){const k=p.k,a=p.ang,dead=p.dead,d=PREY[k];c.save();if(dead)c.globalAlpha*=clamp(1-p.deadT/2.2,0,1);
 c.translate(p.x,p.y);c.rotate(dead?a+Math.min(p.deadT,1)*.5:a);c.scale(d.sc,d.sc);if(k==='goldstag'&&!dead){c.save();c.globalCompositeOperation='lighter';glow(c,0,0,60,'#ffd84a',.35);c.restore();c.globalAlpha=dead?c.globalAlpha:1}
 drawQuad(c,QF[k],dead?0:t*(p.flee?1.7:1),!dead);
 if(p.flash>0){c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.fillStyle='#fff';c.beginPath();c.ellipse(0,0,QF[k].L*.6,QF[k].W*.6,0,0,TAU);c.fill()}
 c.restore()}
