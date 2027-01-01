/* ================= story mode ================= */
const SUBL={light:'#d7e2ec',body:'#93a7b9',dark:'#4c6173',belly:'#dfe7ee',armor:'#26384a',armorHi:'#3c546a',visor:'#3ff0ff',blaster:true,sub:true};
const SPK={ARI:{n:'MerfShark',col:'#3ff0ff',p:'shark',pitch:200},MIRA:{n:'Mira · Ranger radio',col:'#6fd18a',p:'rhea',pitch:520},KOKO:{n:'Koko the Fox',col:'#ff7a1f',p:'fox',pitch:150},LENA:{n:'Dr. Lena Navon',col:'#ffd27a',p:'lena',pitch:380},
 KIP:{n:'Tank',col:'#c8a868',p:'turtle',pitch:260},INK:{n:'Shadow',col:'#9dff7a',p:'panther',pitch:320},VOLT:{n:'Bolt',col:'#ffd84a',p:'falcon',pitch:640},ECHO:{n:'Echo',col:'#7fc8ff',p:'scoutdrone',pitch:760},NARRATOR:{n:'',col:'#8eb1c7',p:null,pitch:0}};
const CUTS={
 pre0:{chap:'Prologue',title:'Project Fang',shots:[
  {bg:'lab',memory:true,lines:[['NARRATOR','The Iron Fang fortress, high in the mountains. In tank 0-1, something is waking up.'],['LENA','Easy. You are safe. My name is Lena. I made you, and I am sorry for what they want you to be.']]},
  {bg:'command',lines:[['KOKO','Project Fang gives me soldiers that never tire. The Thunderhead gives me the sky.'],['LENA','You will drown the whole valley, Koko.'],['KOKO','Only the people who say no.']]},
  {bg:'lab',alarm:true,lines:[['LENA','Listen to me. When the doors open, run west. Find Mira. Do not look back.'],['NARRATOR','The glass cracked. The alarms began to scream.']]}]},
 post0:{shots:[{bg:'camp',lines:[['MIRA','So you are the famous Subject 0-1.'],['ARI','Call me MerfShark. My darts stun. They do not kill.'],['MIRA','A shark that never bites. I like it. But Koko does not take losses well.'],['NARRATOR','Far away, a heavy engine roared to life.']]}]},
 post1:{shots:[{bg:'forest',lines:[['MIRA','The Thunderhead plans are in an outpost in the Red Canyon. If we learn how it works, we can stop it.'],['ARI','And Lena?'],['MIRA','One thing at a time, Fang.']]}]},
 pre2:{chap:'Chapter 2',title:'Red Canyon',shots:[{bg:'canyon',lines:[['NARRATOR','The Red Canyon. Iron Fang outposts cling to the cliffs.'],['MIRA','Koko builds assault bots here. They hunt by heat.'],['ARI','Lucky for me, sharks run cold.']]}]},
 post2:{shots:[{bg:'canyon',lines:[['INK','Koko\'s towers hum day and night. Every animal in the canyon has fled.'],['ARI','Then the towers go next.']]}]},
 post3:{shots:[{bg:'command',lines:[['KOKO','He broke my towers? Then move Dr. Navon to the Frozen Pass. Tonight.']]},{bg:'canyon',lines:[['MIRA','The prisoner list. Lena was moved north, to the Frozen Pass.'],['ARI','Then I am going north.']]}]},
 pre4:{chap:'Chapter 3',title:'Frozen Pass',shots:[{bg:'snow',lines:[['NARRATOR','The Frozen Pass. Snow, ice, and concrete bunkers carved into the rock.'],['MIRA','Darts bounce off concrete. That is what the rifle is for.']]}]},
 post4:{shots:[{bg:'snow',lines:[['VOLT','From up high I saw the mountain glowing. The storm is getting stronger.'],['ARI','I have half of Lena\'s code. She has the rest.']]}]},
 pre5:{shots:[{bg:'command',lines:[['KOKO','You keep breaking my toys, shark.'],['ARI','Let Lena go.'],['KOKO','Come and take her, if Commander Vex lets you.']]}]},
 post5:{shots:[{bg:'snow',lines:[['MIRA','Vex is grounded, and Lena is inside the Thunderhead. It is now or never.']]}]},
 pre6:{chap:'Chapter 4',title:'Thunderhead',shots:[{bg:'tfort',lines:[['MIRA','Everyone you saved is coming with you.'],['VOLT','I will watch the sky.'],['KIP','Slow and steady, Fang.'],['ARI','Into the storm.']]}]},
 pre7:{shots:[{bg:'core',lines:[['LENA','Fang! You came.'],['ARI','I always will.'],['LENA','Break the shields and I will enter the code.']]}]},
 post7:{chap:'Epilogue',title:'Clear Skies',shots:[
  {bg:'dawn',lines:[['NARRATOR','The storm broke. For the first time in months, the sun rose over the valley.'],['MIRA','The rangers are rounding up Iron Fang. Commander Vex is in custody. Koko the Fox is not.']]},
  {bg:'dawn',close:true,lines:[['LENA','You were never a weapon, Fang. You were always a guardian.'],['ARI','Then I will keep guarding.'],['NARRATOR','The storm is over. The adventure has just begun.']]}]}};
const STORY_ORDER=[['Prologue',['pre0']],['Chapter 1 · The Forest',['post0','post1']],['Chapter 2 · Red Canyon',['pre2','post2','post3']],['Chapter 3 · Frozen Pass',['pre4','post4','pre5','post5']],['Chapter 4 · Thunderhead',['pre6','pre7']],['Epilogue',['post7']]];
const CUT_NAMES={pre0:'Project Fang',post0:'A Shark That Never Bites',post1:'The Plan',pre2:'Red Canyon',post2:'Shadow',post3:'Go North',pre4:'Frozen Pass',post4:'Half a Code',pre5:'The Commander',post5:'Now or Never',pre6:'Into the Storm',pre7:'Lena',post7:'Clear Skies'};

/* ---- portraits ---- */
function drawHuman(c,k,talk,t){const cf={rhea:{skin:'#c98d6a',hair:'#1c1410',suit:'#1d3a5f'},vex:{skin:'#e3b9a0',hair:'#d9dde2',suit:'#151821'},ari:{skin:'#d6a07a',hair:'#22150e',suit:'#c2561c'},lena:{skin:'#efcbb4',hair:'#eef0f2',suit:'#1f2c4a'},coral:{skin:'#f1c9a8',hair:'#ff7f6a',suit:'#0f6b6b'}}[k];
 c.save();const by=Math.sin(t*1.6)*1.5;c.translate(0,by);
 if(k==='coral'){c.fillStyle=cf.hair;c.beginPath();c.ellipse(70,70,36,44,0,0,TAU);c.fill()}
 const sg=c.createLinearGradient(0,96,0,140);sg.addColorStop(0,cf.suit);sg.addColorStop(1,'#05090e');c.fillStyle=sg;c.beginPath();c.moveTo(8,142);c.quadraticCurveTo(12,100,70,96);c.quadraticCurveTo(128,100,132,142);c.fill();
 if(k==='vex'){c.fillStyle='#d9a93a';rr(c,16,104,26,7,3);c.fill();rr(c,98,104,26,7,3);c.fill();c.fillStyle='#ff3d6e';c.fillRect(60,110,20,4);c.fillStyle='#d9a93a';for(let i=0;i<3;i++){c.beginPath();c.arc(48+i*7,124,2.4,0,TAU);c.fill()}}
 if(k==='rhea'){c.fillStyle='#3ff0ff';c.fillRect(44,116,10,3);c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.moveTo(70,98);c.lineTo(60,118);c.lineTo(70,112);c.lineTo(80,118);c.closePath();c.fill()}
 if(k==='coral'){c.strokeStyle='#ff9a8a';c.lineWidth=3;c.beginPath();c.moveTo(30,120);c.quadraticCurveTo(70,108,110,120);c.stroke()}
 c.fillStyle=cf.skin;rr(c,59,78,22,24,8);c.fill();c.fillStyle='rgba(0,0,0,.15)';c.fillRect(59,92,22,6);
 if(k==='rhea'||k==='lena'){c.fillStyle=cf.hair;c.beginPath();c.arc(70,26,13,0,TAU);c.fill()}
 const hg=c.createRadialGradient(62,52,4,70,60,34);hg.addColorStop(0,cf.skin);hg.addColorStop(1,'rgba(90,50,30,.9)');c.fillStyle=cf.skin;c.beginPath();c.ellipse(70,60,25,30,0,0,TAU);c.fill();c.fillStyle=hg;c.globalAlpha=.35;c.fill();c.globalAlpha=1;
 c.fillStyle=cf.skin;c.beginPath();c.ellipse(45,62,4,7,0,0,TAU);c.ellipse(95,62,4,7,0,0,TAU);c.fill();
 c.fillStyle=cf.hair;
 if(k==='rhea'){c.beginPath();c.moveTo(44,58);c.quadraticCurveTo(44,26,70,28);c.quadraticCurveTo(96,26,96,58);c.quadraticCurveTo(88,40,70,40);c.quadraticCurveTo(52,40,44,58);c.fill()}
 if(k==='ari'){for(const[hx,hy,hr]of[[50,40,10],[60,32,11],[72,30,11],[84,33,10],[92,42,9],[46,50,8]]){c.beginPath();c.arc(hx,hy,hr,0,TAU);c.fill()}c.fillStyle='#3a3f48';rr(c,46,40,48,8,4);c.fill();c.fillStyle='#7fd7ff';c.beginPath();c.arc(59,44,6,0,TAU);c.arc(81,44,6,0,TAU);c.fill();c.strokeStyle='#22262c';c.lineWidth=2;c.stroke();c.fillStyle=cf.hair}
 if(k==='lena'){c.beginPath();c.moveTo(44,60);c.quadraticCurveTo(44,28,70,29);c.quadraticCurveTo(96,28,96,60);c.quadraticCurveTo(90,40,70,41);c.quadraticCurveTo(50,40,44,60);c.fill()}
 if(k==='vex'){c.beginPath();c.moveTo(45,54);c.quadraticCurveTo(46,28,72,29);c.quadraticCurveTo(96,30,95,52);c.quadraticCurveTo(84,38,62,40);c.quadraticCurveTo(50,42,45,54);c.fill();
  c.beginPath();c.moveTo(47,66);c.quadraticCurveTo(50,96,70,98);c.quadraticCurveTo(90,96,93,66);c.quadraticCurveTo(88,84,70,84);c.quadraticCurveTo(52,84,47,66);c.fill()}
 if(k==='coral'){c.beginPath();c.moveTo(43,64);c.quadraticCurveTo(40,26,70,27);c.quadraticCurveTo(102,26,98,64);c.quadraticCurveTo(94,40,76,38);c.quadraticCurveTo(60,46,43,64);c.fill()}
 const blink=(t%3.4)<.12;c.fillStyle='#fff';c.beginPath();c.ellipse(60,60,5,blink?.6:3.6,0,0,TAU);c.ellipse(80,60,5,blink?.6:3.6,0,0,TAU);c.fill();
 if(!blink){c.fillStyle=k==='vex'?'#4a6a8a':'#2a1a10';c.beginPath();c.arc(60.5,60.5,2.4,0,TAU);c.arc(80.5,60.5,2.4,0,TAU);c.fill()}
 c.strokeStyle=k==='vex'?'#aab0b8':cf.hair;c.lineWidth=2.2;c.lineCap='round';c.beginPath();if(k==='vex'){c.moveTo(53,52);c.lineTo(66,55);c.moveTo(87,52);c.lineTo(74,55)}else{c.moveTo(54,53);c.quadraticCurveTo(60,50,66,53);c.moveTo(74,53);c.quadraticCurveTo(80,50,86,53)}c.stroke();
 c.strokeStyle='rgba(80,40,25,.5)';c.lineWidth=1.5;c.beginPath();c.moveTo(70,63);c.lineTo(68,72);c.lineTo(71,73);c.stroke();
 const mo=talk?2+Math.abs(Math.sin(t*16))*4:0;if(mo>0){c.fillStyle='#4a1c1c';c.beginPath();c.ellipse(70,80,6,mo,0,0,TAU);c.fill()}else{c.strokeStyle=k==='vex'?'#6a3a30':'#9a4a3a';c.lineWidth=2;c.beginPath();if(k==='vex'){c.moveTo(63,81);c.quadraticCurveTo(70,78,77,81)}else{c.moveTo(63,79);c.quadraticCurveTo(70,84,77,79)}c.stroke()}
 if(k==='rhea'){c.strokeStyle='#26323f';c.lineWidth=4;c.beginPath();c.arc(70,58,30,Math.PI*1.05,Math.PI*1.95);c.stroke();c.fillStyle='#26323f';c.beginPath();c.arc(42,62,6,0,TAU);c.fill();c.strokeStyle='#26323f';c.lineWidth=2.5;c.beginPath();c.moveTo(42,66);c.quadraticCurveTo(46,82,60,82);c.stroke();c.fillStyle='#3ff0ff';c.beginPath();c.arc(60,82,2.5,0,TAU);c.fill()}
 if(k==='vex'){c.strokeStyle='#d9a93a';c.lineWidth=2;c.beginPath();c.arc(80,60,8,0,TAU);c.stroke();c.fillStyle='rgba(255,61,110,.55)';c.fill();c.globalCompositeOperation='lighter';glow(c,80,60,16,'#ff3d6e',.6);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.beginPath();c.moveTo(88,62);c.lineTo(95,70);c.stroke()}
 if(k==='lena'){c.strokeStyle='#8a6a3a';c.lineWidth=1.6;c.beginPath();c.arc(60,60,8,0,TAU);c.moveTo(88,60);c.arc(80,60,8,0,TAU);c.moveTo(68,60);c.lineTo(72,60);c.stroke();c.strokeStyle='rgba(120,70,50,.35)';c.lineWidth=1;c.beginPath();c.moveTo(52,70);c.lineTo(56,73);c.moveTo(88,70);c.lineTo(84,73);c.moveTo(62,46);c.lineTo(78,46);c.stroke();c.fillStyle='#d9a93a';for(let i=0;i<3;i++){c.beginPath();c.arc(70,112+i*10,2.4,0,TAU);c.fill()}}
 if(k==='ari'){c.fillStyle='#ffd27a';c.fillRect(36,118,14,4);c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2;c.beginPath();c.moveTo(70,98);c.lineTo(70,140);c.stroke()}
 if(k==='coral'){c.strokeStyle='#2a1a10';c.lineWidth=1.8;c.beginPath();c.arc(60,60,8,0,TAU);c.moveTo(88,60);c.arc(80,60,8,0,TAU);c.moveTo(68,60);c.lineTo(72,60);c.stroke();c.fillStyle='rgba(255,140,120,.35)';c.beginPath();c.arc(54,72,5,0,TAU);c.arc(86,72,5,0,TAU);c.fill()}
 c.restore()}
function drawPortrait(c,key,talk,t){const sp=SPK[key];c.save();c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,140,140);const bg=c.createRadialGradient(70,60,10,70,70,90);bg.addColorStop(0,'rgba(63,240,255,.18)');bg.addColorStop(1,'rgba(3,17,29,0)');c.fillStyle=bg;c.fillRect(0,0,140,140);
 if(!sp||!sp.p){c.restore();return}
 const pim=CPL.por[sp.p];if(cplOk(pim)){c.clearRect(0,0,140,140);const z=1.04+(talk?.012*Math.sin(t*9):0)+.01*Math.sin(t*.8),d=140*z,ox=(140-d)/2,oy=(140-d)/2+Math.sin(t*1.1)*.8;c.imageSmoothingQuality='high';c.drawImage(pim,ox,oy,d,d);
  const v=c.createRadialGradient(70,62,40,70,70,100);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=v;c.fillRect(0,0,140,140);
  if(talk){c.strokeStyle=`rgba(${sp.col==='#ff7a1f'?'255,140,60':'143,227,239'},${.35+.25*Math.sin(t*8)})`;c.lineWidth=1.2;c.strokeRect(1,1,138,138)}c.restore();return}
 if(sp.p==='shark'){drawSharkman(c,50,172+Math.sin(t*2)*1.5,1.18,t)}
 else if(['rhea','vex','coral','ari','lena'].includes(sp.p))drawHuman(c,sp.p,talk,t);
 else drawCreature(c,sp.p,70,74+Math.sin(t*2)*2,sp.p==='panther'?2.1:2.6,t*(talk?1.8:1),0);
 c.restore()}
/* ---- scenes ---- */
function sceneWater(top,mid,bot,rays,t){const g=cx.createLinearGradient(-450,-450,0,450);const gg=cx.createLinearGradient(0,-450,0,450);gg.addColorStop(0,top);gg.addColorStop(.55,mid);gg.addColorStop(1,bot);cx.fillStyle=gg;cx.fillRect(-1200,-700,2400,1400);
 if(rays){cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=-700+i*260+Math.sin(t*.2+i)*40;const r=cx.createLinearGradient(0,-450,0,350);r.addColorStop(0,`rgba(170,235,255,${rays})`);r.addColorStop(1,'rgba(170,235,255,0)');cx.fillStyle=r;cx.beginPath();cx.moveTo(x,-460);cx.lineTo(x+80,-460);cx.lineTo(x+260,350);cx.lineTo(x+120,350);cx.fill()}cx.restore()}
 cx.fillStyle='rgba(200,235,255,.3)';for(let i=0;i<70;i++){const x=((i*137.5+t*8)%1600)-800,y=((i*91.3+t*14)%900)-450;cx.fillRect(x,y,1.6,1.6)}}
function seabed(col,y,t){cx.fillStyle=col;cx.beginPath();cx.moveTo(-1200,700);cx.lineTo(-1200,y);for(let x=-1200;x<=1200;x+=60)cx.lineTo(x,y+Math.sin(x*.01)*14+Math.sin(x*.023)*8);cx.lineTo(1200,700);cx.fill()}
function kelpAt(x,y,len,t,col){cx.strokeStyle=col;cx.lineWidth=6;cx.lineCap='round';cx.beginPath();cx.moveTo(x,y);for(let i=1;i<=8;i++)cx.lineTo(x+Math.sin(t*1.2+i*.6+x)*i*3,y-len*i/8);cx.stroke()}
function stationShape(t,o){const lit=!o.broken;
 cx.fillStyle='#1b2e40';cx.strokeStyle='rgba(160,220,255,.25)';cx.lineWidth=3;
 for(const[x,r]of[[-330,90],[330,100]]){cx.beginPath();cx.arc(x,250,r,Math.PI,0);cx.fill();cx.stroke()}
 cx.fillStyle='#22384d';cx.fillRect(-250,200,140,26);cx.fillRect(110,200,140,26);
 const dg=cx.createLinearGradient(0,40,0,250);dg.addColorStop(0,'#2d4a63');dg.addColorStop(1,'#132332');cx.fillStyle=dg;cx.beginPath();cx.arc(0,250,190,Math.PI,0);cx.fill();cx.stroke();
 if(o.broken){cx.fillStyle='#071019';cx.beginPath();cx.moveTo(-60,72);cx.lineTo(-10,130);cx.lineTo(-40,160);cx.lineTo(30,190);cx.lineTo(70,110);cx.lineTo(20,64);cx.closePath();cx.fill()}
 for(let i=0;i<7;i++){const a=Math.PI+.35+i*.4,x=Math.cos(a)*150,y=250+Math.sin(a)*150;const on=lit?(o.alarm?(Math.sin(t*8)>0?'#ff5a5a':'#5a1a1a'):'#ffd27a'):(Math.random()<.04?'#ffd27a':'#2a2a22');cx.fillStyle=on;cx.beginPath();cx.arc(x,y,9,0,TAU);cx.fill();if(lit){cx.save();cx.globalCompositeOperation='lighter';glow(cx,x,y,30,o.alarm?'#ff3d6e':'#ffd27a',.35);cx.restore()}}
 cx.strokeStyle='#8aa0bb';cx.lineWidth=4;cx.beginPath();cx.moveTo(0,60);cx.lineTo(0,-30);cx.stroke();cx.fillStyle=Math.sin(t*4)>0?'#ff3d6e':'#5a1a2a';cx.beginPath();cx.arc(0,-34,7,0,TAU);cx.fill();
 cx.fillStyle='rgba(230,245,255,.75)';cx.font='700 22px "Rajdhani",sans-serif';cx.textAlign='center';cx.fillText(o.rebuilt?'HALCYON II':'HALCYON',0,232);cx.globalAlpha=1}
/* v77 cinematic story plates: realistic 4K stills (HD on phones / small screens) with Ken Burns, light and weather layers */
const CPL={bg:{},por:{},q:null};const CPL_BG=['lab','command','camp','forest','canyon','snow','tfort','core','dawn'],CPL_POR=['shark','rhea','fox','lena','panther','turtle','falcon'];
function cplQ(){if(CPL.q)return CPL.q;const px=Math.max(innerWidth,innerHeight)*(devicePixelRatio||1);return CPL.q=(px>=2200&&!MOB)?'':'_hd'}
function cplLoad(bgs,pors){for(const b of bgs||[])if(CPL_BG.includes(b)&&!CPL.bg[b]){const im=new Image();im.decoding='async';im.onerror=()=>{im._bad=1};im.src='assets/cut_'+b+cplQ()+'.webp';CPL.bg[b]=im}
 for(const p of pors||[])if(CPL_POR.includes(p)&&!CPL.por[p]){const im=new Image();im.decoding='async';im.onerror=()=>{im._bad=1};im.src='assets/por_'+p+'.webp';CPL.por[p]=im}}
const cplOk=im=>im&&!im._bad&&im.complete&&im.naturalWidth>0;
const CPL_MV={lab:[.3,-.2],command:[-.4,.1],camp:[.25,.15],forest:[-.2,-.3],canyon:[.45,0],snow:[-.3,.2],tfort:[.2,-.25],core:[0,-.35],dawn:[-.15,-.1]};
function cutPlate(o,t){const im=CPL.bg[o.bg];if(!cplOk(im))return false;if(!im._seen)im._seen=performance.now();
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';cx.fillStyle='#000';cx.fillRect(0,0,W,H);
 const iw=im.naturalWidth,ih=im.naturalHeight,mv=CPL_MV[o.bg]||[0,0],port=H>W*1.1;
 const shot=cine62Plate(o,t),kb=shot.travel,zoom=shot.zoom;
 const sc=Math.max(W/iw,H/ih)*zoom,dw=iw*sc,dh=ih*sc;
 /* on portrait phones keep the subject (left-centre of the frame) in view */
 const fx=port?({lab:.5,command:.32,camp:.3,forest:.76,canyon:.22,snow:.45,tfort:.3,core:.62,dawn:.4}[o.bg]??.45):.5;
 const ex=(dw-W),ey=(dh-H);let x=-ex*fx-mv[0]*kb*W*.0028,y=-ey*.5-mv[1]*kb*H*.0028;x=Math.min(0,Math.max(-ex,x));y=Math.min(0,Math.max(-ey,y));
 cx.imageSmoothingEnabled=true;cx.imageSmoothingQuality='high';cx.drawImage(im,x,y,dw,dh);
 if(!reduceMotion)cplFx(o,t);
 const fin=Math.min(1,(performance.now()-im._seen)/700,t*1.8);if(fin<1){cx.fillStyle=`rgba(0,0,0,${1-fin})`;cx.fillRect(0,0,W,H)}
 return true}
function cplFx(o,t){const b=o.bg,m=Math.min(W,H)/900;cx.save();
 const pr=(n,f)=>{for(let i=0;i<n;i++)f(i,(i*0.618034)%1,(i*0.7548777)%1)};
 if(b==='snow'){cx.fillStyle='rgba(235,245,255,.75)';pr(140,(i,a,c)=>{const z=.4+c*1.2,x=((a*W*1.3+t*40*z+Math.sin(t*.8+i)*20)%(W*1.3))-W*.15,y=((c*H+t*110*z)%(H+20))-10;cx.globalAlpha=.25+z*.4;cx.beginPath();cx.arc(x,y,1.2*z*m+.6,0,TAU);cx.fill()})}
 else if(b==='tfort'){cx.strokeStyle='rgba(190,200,230,.35)';cx.lineWidth=1;cx.beginPath();pr(160,(i,a,c)=>{const x=((a*W*1.2+t*120)%(W*1.2))-W*.1,y=((c*H+t*900*(.7+c*.5))%(H+60))-30;cx.moveTo(x,y);cx.lineTo(x-10*m,y+34*m)});cx.stroke();
  const f=(t%4.3);if(f<.09||(f>.18&&f<.24)){cx.globalCompositeOperation='screen';cx.fillStyle='rgba(200,170,255,.35)';cx.fillRect(0,0,W,H)}}
 else if(b==='command'){const f=(t%5.1);if(f<.07||(f>.15&&f<.2)){cx.globalCompositeOperation='screen';cx.fillStyle='rgba(190,150,255,.22)';cx.fillRect(W*.4,0,W*.6,H*.7)}}
 else if(b==='camp'){cx.globalCompositeOperation='lighter';pr(40,(i,a,c)=>{const life=((t*.35+c)%1),x=W*(.62+a*.16)+Math.sin(t*2+i)*14*m,y=H*(.86-life*.6);cx.globalAlpha=(1-life)*.8;cx.fillStyle='#ffb04a';cx.beginPath();cx.arc(x,y,(1.6-life)*1.6*m+.5,0,TAU);cx.fill()});
  cx.globalAlpha=.10+.05*Math.sin(t*9)+.04*Math.sin(t*23);const g=cx.createRadialGradient(W*.7,H*.85,0,W*.7,H*.85,W*.5);g.addColorStop(0,'#ff9a3a');g.addColorStop(1,'rgba(255,120,40,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 else if(b==='forest'||b==='canyon'||b==='dawn'){cx.globalCompositeOperation='lighter';const col=b==='forest'?'rgba(230,255,200,':'rgba(255,225,170,';pr(60,(i,a,c)=>{const x=((a*W+Math.sin(t*.3+i)*30*m+t*6)%W),y=((c*H-t*(4+c*8))%H+H)%H;cx.fillStyle=col+(.15+.25*(.5+.5*Math.sin(t*1.5+i)))+')';cx.beginPath();cx.arc(x,y,(1+c*1.6)*m,0,TAU);cx.fill()});
  if(b==='dawn'){cx.globalAlpha=.16+.05*Math.sin(t*.7);const g=cx.createRadialGradient(W*.62,H*.42,0,W*.62,H*.42,W*.55);g.addColorStop(0,'#ffd9a0');g.addColorStop(1,'rgba(255,200,140,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}}
 else if(b==='core'){cx.globalCompositeOperation='lighter';cx.globalAlpha=.08+.07*Math.max(0,Math.sin(t*7)*Math.sin(t*3.3));const g=cx.createRadialGradient(W*.5,H*.25,0,W*.5,H*.25,W*.45);g.addColorStop(0,'#8fb8ff');g.addColorStop(1,'rgba(120,150,255,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  cx.globalAlpha=1;pr(30,(i,a,c)=>{const life=((t*.9+c)%1),x=W*(.2+a*.6),y=H*(.75-life*.5);cx.fillStyle=`rgba(170,210,255,${(1-life)*.7})`;cx.fillRect(x,y,1.5*m+.5,1.5*m+.5)})}
 else if(b==='lab'){cx.globalCompositeOperation='lighter';pr(26,(i,a,c)=>{const life=((t*.25+c)%1),x=W*(.42+a*.16)+Math.sin(t*1.5+i)*6*m,y=H*(.8-life*.6);cx.strokeStyle=`rgba(255,230,160,${(1-life)*.45})`;cx.lineWidth=1;cx.beginPath();cx.arc(x,y,(2+c*3)*m,0,TAU);cx.stroke()})}
 cx.restore();
 if(o.alarm){const k=.5+.5*Math.sin(t*6);cx.save();cx.globalCompositeOperation='multiply';cx.fillStyle=`rgba(255,${120-k*60|0},${110-k*60|0},1)`;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(W*.5,0,0,W*.5,0,H*.9);g.addColorStop(0,`rgba(255,40,50,${.18*k})`);g.addColorStop(1,'rgba(255,0,0,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.restore()}
 if(o.memory){cx.save();cx.globalCompositeOperation='saturation';cx.fillStyle='rgba(128,128,128,.55)';cx.fillRect(0,0,W,H);cx.restore()}
 /* film grain-ish flicker + top/bottom grade */
 const gr=cx.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(0,0,0,.35)');gr.addColorStop(.35,'rgba(0,0,0,0)');gr.addColorStop(.6,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.55)');cx.fillStyle=gr;cx.fillRect(0,0,W,H)}
function drawScene(sh,t){const o=sh||{},bg=o.bg;cx.setTransform(DPR,0,0,DPR,0,0);cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
 const plated=cutPlate(o,t);if(!plated){
const port=H>W*1.1,s=(port?Math.max(W/1000,H/1750):Math.max(W/1600,H/900))*(reduceMotion?1.02:mode==='cut'&&cine62Enabled()?cine62Plate(o,t).zoom:1.02+Math.min(t,12)*.006);cx.translate(W/2,H/2-H*(port?.1:.07));cx.scale(s,s);cx.translate(reduceMotion?0:Math.sin(t*.15)*14,0);
 if(landScene(bg,t,o)){}else switch(bg){
  case'lab':{cx.fillStyle='#0b1a20';cx.fillRect(-1200,-700,2400,1400);cx.fillStyle='#132a33';for(let i=-3;i<=3;i++)cx.fillRect(i*240-6,-700,12,1400);cx.fillStyle='#0f2028';cx.fillRect(-1200,-420,2400,40);cx.fillRect(-1200,250,2400,500);
   cx.fillStyle='#e8b52c';for(let x=-1200;x<1200;x+=60){cx.beginPath();cx.moveTo(x,250);cx.lineTo(x+30,250);cx.lineTo(x+10,270);cx.lineTo(x-20,270);cx.fill()}
   for(const sx of[-420,420]){cx.fillStyle='#0a161c';rr(cx,sx-90,-140,180,130,8);cx.fill();cx.strokeStyle='#3ff0ff';cx.lineWidth=2;cx.beginPath();for(let i=0;i<20;i++)cx.lineTo(sx-80+i*8,-70+Math.sin(t*3+i*.7+sx)*24);cx.stroke()}
   cx.fillStyle='#2b3b4a';rr(cx,-150,-290,300,40,8);cx.fill();rr(cx,-150,230,300,30,6);cx.fill();
   const tg=cx.createLinearGradient(-130,0,130,0);tg.addColorStop(0,'rgba(63,240,255,.25)');tg.addColorStop(.5,'rgba(63,240,255,.1)');tg.addColorStop(1,'rgba(63,240,255,.3)');cx.fillStyle='rgba(20,90,110,.55)';cx.fillRect(-130,-250,260,480);cx.fillStyle=tg;cx.fillRect(-130,-250,260,480);
   for(let i=0;i<14;i++){const by=200-((t*40+i*60)%440);cx.strokeStyle='rgba(220,250,255,.6)';cx.lineWidth=1.5;cx.beginPath();cx.arc(-90+((i*53)%180),by,3+(i%3),0,TAU);cx.stroke()}
   drawSharkman(cx,-14,190+Math.sin(t*1.2)*8,1.55,t);
   cx.strokeStyle='rgba(200,240,255,.5)';cx.lineWidth=3;cx.strokeRect(-130,-250,260,480);cx.fillStyle='#d6e0ec';rr(cx,-110,160,220,34,4);cx.fill();cx.fillStyle='#0b1a20';cx.font='700 18px "Oxanium",monospace';cx.textAlign='center';cx.fillText('PROJECT FANG 0-1',0,184);
   cx.fillStyle=Math.sin(t*3)>0?'#ff3d6e':'#4a1020';cx.beginPath();cx.arc(0,-305,10,0,TAU);cx.fill();break}
  case'station':{const al=o.alarm;sceneWater(al?'#1a3550':'#13597e',al?'#0b2236':'#07304a','#021626',.08,t);seabed('#0d2a3a',255,t);
   for(const x of[-620,-540,520,600])kelpAt(x,260,170,t,'rgba(60,150,110,.8)');
   stationShape(t,o);
   if(!al){for(let i=0;i<9;i++){const x=((t*40+i*90)%1800)-900,y=-200+Math.sin(i)*60;drawFish(cx,x,y,0,1.3,'#ffd166',t,i)}}
   if(al){for(let i=0;i<5;i++){const e={type:'drone',x:0,y:0,ang:.2,flash:0,stun:0,hp:1,max:1,r:15,seed:i};cx.save();cx.translate(-700+((t*60+i*300)%1400),-260+i*40+Math.sin(t+i)*20);cx.scale(1.6,1.6);drawEnemy(cx,e,t);cx.restore()}
    if(t>2.5){const k=(t*1.7)%1;cx.save();cx.globalCompositeOperation='lighter';glow(cx,-200+Math.sin(Math.floor(t*1.7))*260,140,140*(1-k)+40,'#ffd27a',1-k);cx.restore()}
    cx.fillStyle=`rgba(255,30,60,${.1+.08*Math.sin(t*8)})`;cx.fillRect(-1200,-700,2400,1400)}
   if(o.rebuilt){cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,120,420,'#3ff0ff',.12);cx.restore();drawCreature(cx,'turtle',-330,40+Math.sin(t)*10,2.4,t,0);drawCreature(cx,'dolphin',300,-60+Math.sin(t*1.3)*12,2.4,t,Math.PI)}
   break}
  case'ruins':{sceneWater('#10283a','#08182a','#020a12',.03,t);seabed('#0a1c28',255,t);stationShape(t,{broken:true});
   for(let i=0;i<6;i++){const x=-500+i*200,y=240;cx.fillStyle='#1b2e40';cx.save();cx.translate(x,y);cx.rotate(i);cx.fillRect(-30,-8,60,16);cx.restore()}
   if(Math.random()<.2){cx.save();cx.globalCompositeOperation='lighter';glow(cx,rnd(-200,200),rnd(80,220),30,'#ffd27a',.8);cx.restore()}
   drawShark(cx,{x:-260,y:-60+Math.sin(t*1.4)*8,ang:.05,s:1.8,t,swim:.4,...SUBL});break}
  case'ocean':{sceneWater(o.radio?'#1b2a6e':'#1a7fb0','#0a3e66','#03182e',.14,t);
   cx.save();cx.translate(320,-180+Math.sin(t*.5)*20);cx.scale(2,2);drawManta(cx,t);cx.restore();
   if(o.hammer)drawShark(cx,{x:200+t*60,y:-40+Math.sin(t)*10,ang:-.1,s:1.6,t,swim:.8,plain:true,hammer:true,light:'#b4bfcb',body:'#7d8a99',dark:'#4a5563',belly:'#c9d2db'});
   if(o.ink)drawCreature(cx,'octopus',200,-80+Math.sin(t*1.4)*12,3,t,0);
   drawShark(cx,{x:-150,y:40+Math.sin(t*1.1)*12,ang:o.hammer?0:.02,s:2.2,t,swim:.6,...SUBL});
   if(o.radio){cx.strokeStyle='rgba(255,154,138,.6)';cx.lineWidth=3;for(let i=0;i<3;i++){const r=((t*80+i*60)%180)+20;cx.globalAlpha=1-r/200;cx.beginPath();cx.arc(-150,40,r,-.8,.8);cx.stroke()}cx.globalAlpha=1}break}
  case'reef':{sceneWater('#1c9a9a','#0b5a5e','#032628',.12,t);seabed('#1a4a3a',240,t);
   const cols=['#ff6fa8','#ffd84a','#8cf26b','#ff8a6b'];for(let i=0;i<14;i++){const x=-760+i*115,h=60+((i*47)%90);cx.strokeStyle=cols[i%4];cx.lineWidth=7;cx.lineCap='round';const br=(x0,y0,a,l,d)=>{if(d<=0)return;const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x1,y1);cx.stroke();br(x1,y1,a-.4,l*.7,d-1);br(x1,y1,a+.4,l*.7,d-1)};br(x,250,-Math.PI/2+Math.sin(t*.8+i)*.04,h*.5,4)}
   for(let i=0;i<3;i++){const x=-260+i*260,y=150;drawCreature(cx,'turtle',x,y,1.8,t,0);if(!o.kip||i!==1){cx.strokeStyle='#8a99ad';cx.lineWidth=4;rr(cx,x-50,y-42,100,84,8);cx.stroke();cx.beginPath();for(let k=-2;k<=2;k++){cx.moveTo(x+k*20,y-42);cx.lineTo(x+k*20,y+42)}cx.stroke()}}
   if(o.kip)drawCreature(cx,'turtle',0,-60+Math.sin(t*1.5)*10,3.2,t,0);
   for(let i=0;i<10;i++)drawFish(cx,((t*50+i*130)%1700)-850,-240+Math.sin(i*2)*50,0,1.5,'#ffd84a',t,i);break}
  case'fortress':{sceneWater('#3a1440','#1a0822','#06020a',.03,t);
   for(const sd of[-1,1]){cx.fillStyle='#160a1a';cx.beginPath();cx.moveTo(sd*1200,-700);for(let y=-700;y<=700;y+=80)cx.lineTo(sd*(560+Math.sin(y*.02)*50+(y+700)*.08),y);cx.lineTo(sd*1200,700);cx.fill()}
   const sc=o.far?.6:1;cx.save();cx.scale(sc,sc);cx.translate(0,o.far?260:60);
   for(let i=-3;i<=3;i++){const h=260-Math.abs(i)*55,w=46;const x=i*90;const sg=cx.createLinearGradient(x-w/2,0,x+w/2,0);sg.addColorStop(0,'#2a1230');sg.addColorStop(.5,'#4a2052');sg.addColorStop(1,'#1a0a1e');cx.fillStyle=sg;cx.beginPath();cx.moveTo(x-w/2,200);cx.lineTo(x-w/3,200-h);cx.lineTo(x,200-h-50);cx.lineTo(x+w/3,200-h);cx.lineTo(x+w/2,200);cx.fill();for(let k=0;k<4;k++){cx.fillStyle=Math.sin(t*2+k+i)>-.3?'#ff3dd2':'#4a0a3a';cx.fillRect(x-4,200-h+30+k*40,8,12)}}
   cx.fillStyle='#24102a';cx.fillRect(-380,190,760,80);cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,-140,260,'#ff3dd2',.35+.1*Math.sin(t*2));const bm=cx.createLinearGradient(0,-700,0,-150);bm.addColorStop(0,'rgba(255,61,210,0)');bm.addColorStop(1,'rgba(255,61,210,.3)');cx.fillStyle=bm;cx.fillRect(-20,-700,40,560);cx.restore();cx.restore();
   if(!o.far){for(let i=0;i<4;i++){const e={type:'drone',x:-500+((t*50+i*350)%1000),y:-300+i*30,ang:0,flash:0,stun:0,hp:1,max:1,r:15,seed:i};drawEnemy(cx,e,t)}drawShark(cx,{x:-380,y:220+Math.sin(t)*8,ang:-.25,s:1.7,t,swim:.6,...SUBL});drawCreature(cx,'turtle',-500,140,1.8,t,0);drawCreature(cx,'ray',-260,120,1.8,t,0);drawCreature(cx,'dolphin',-320,320,1.8,t,0);drawCreature(cx,'octopus',-540,300,1.8,t,0)}break}
  case'archive':{cx.fillStyle='#0a0f1e';cx.fillRect(-1200,-700,2400,1400);
   for(let r=0;r<2;r++)for(let i=-6;i<=6;i++){const x=i*130,y=r?120:-200,sc=r?1:.8;cx.fillStyle=r?'#141c33':'#10162a';rr(cx,x-50*sc,y-150*sc,100*sc,300*sc,6);cx.fill();for(let k=0;k<12;k++){cx.fillStyle=Math.sin(t*5+i*3+k*1.7+r)>.3?'#3ff0ff':'#16304a';cx.fillRect(x-38*sc,y-130*sc+k*22*sc,6*sc,4*sc);cx.fillStyle=Math.sin(t*4+i+k)>.6?'#ff3d6e':'#2a1020';cx.fillRect(x+28*sc,y-130*sc+k*22*sc,6*sc,4*sc)}}
   cx.fillStyle='rgba(5,10,20,.85)';rr(cx,-260,-120,520,250,10);cx.fill();cx.strokeStyle='#ff3d6e';cx.lineWidth=3;cx.stroke();cx.fillStyle='#ff3d6e';cx.font='700 30px "Rajdhani",sans-serif';cx.textAlign='center';cx.fillText('STRIKE ORDER 0-1',0,-60);cx.fillStyle='#e6f5ff';cx.font='20px "Oxanium",monospace';cx.fillText('TARGET: HALCYON STATION',0,-10);cx.fillText('REMOVE MARINE UNIT 9',0,24);cx.fillStyle=Math.sin(t*3)>0?'#ffd84a':'#8a7020';cx.fillText('AUTHORIZED: ADM. VEX',0,72);break}
  case'storm':{const g2=cx.createLinearGradient(0,-450,0,450);g2.addColorStop(0,'#2a3040');g2.addColorStop(1,'#05080c');cx.fillStyle=g2;cx.fillRect(-1200,-700,2400,1400);
   cx.fillStyle='#3a4458';cx.beginPath();cx.moveTo(-1200,-300);for(let x=-1200;x<=1200;x+=40)cx.lineTo(x,-300+Math.sin(x*.012+t*2)*30+Math.sin(x*.03-t*3)*12);cx.lineTo(1200,-700);cx.lineTo(-1200,-700);cx.fill();
   cx.save();cx.translate(Math.sin(t*.4)*30,-320+Math.sin(t*1.5)*10);cx.rotate(Math.sin(t*.9)*.12+.2);cx.fillStyle='#10141c';cx.beginPath();cx.moveTo(-260,0);cx.lineTo(240,0);cx.lineTo(200,60);cx.lineTo(-220,60);cx.fill();cx.fillRect(-60,-70,110,70);cx.restore();
   if((t%3.2)<.12){cx.fillStyle='rgba(255,255,255,.5)';cx.fillRect(-1200,-700,2400,1400)}break}
  case'bridge':{cx.fillStyle='#0d1120';cx.fillRect(-1200,-700,2400,1400);cx.save();cx.beginPath();cx.arc(80,-60,300,0,TAU);cx.clip();cx.translate(80,-60);sceneWater('#1a4a7e','#0b2a4e','#041226',.1,t);drawShark(cx,{x:-40+Math.sin(t*.5)*60,y:20+Math.sin(t)*14,ang:Math.PI+.05,s:1.6,t,swim:.5,...SUBL});cx.restore();
   cx.strokeStyle='#4a5a7e';cx.lineWidth=30;cx.beginPath();cx.arc(80,-60,315,0,TAU);cx.stroke();for(let i=0;i<12;i++){const a=i*TAU/12;cx.fillStyle='#8592ad';cx.beginPath();cx.arc(80+Math.cos(a)*315,-60+Math.sin(a)*315,6,0,TAU);cx.fill()}
   cx.fillStyle='#161c33';cx.beginPath();cx.moveTo(-1200,300);cx.lineTo(1200,300);cx.lineTo(1200,700);cx.lineTo(-1200,700);cx.fill();for(let i=-8;i<=8;i++){cx.fillStyle=Math.sin(t*4+i)>0?'#ff3d6e':'#ffd84a';cx.fillRect(i*80-10,330+((i*17)%30),20,6)}
   cx.fillStyle='#05070d';cx.beginPath();cx.ellipse(-380,150,90,40,0,Math.PI,0);cx.fill();cx.fillRect(-470,150,180,200);cx.beginPath();cx.arc(-380,40,52,0,TAU);cx.fill();cx.save();cx.globalCompositeOperation='lighter';glow(cx,-362,34,26,'#ff3d6e',.8+.2*Math.sin(t*3));cx.restore();break}
  case'core':{sceneWater('#3a0a3a','#1a0420','#05010a',0,t);const e={type:'crown',x:0,y:-40,ang:t*.5,flash:0,stun:0,st:'shielded',hp:1,max:1,r:72,seed:0,boss:true};cx.save();cx.scale(2.2,2.2);cx.translate(0,-20);drawEnemy(cx,e,t);cx.restore();cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,-80,420,'#ff3dd2',.3);cx.restore();
   cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.55+.15*Math.sin(t*9);cx.fillStyle='#5cf2d0';cx.beginPath();cx.arc(330,120,20,0,TAU);cx.fill();cx.beginPath();cx.moveTo(300,150);cx.lineTo(360,150);cx.lineTo(380,260);cx.lineTo(280,260);cx.closePath();cx.fill();cx.globalAlpha=.25;for(let y=100;y<260;y+=6)cx.fillRect(270,y,120,2);glow(cx,330,180,140,'#5cf2d0',.35);cx.restore();cx.globalAlpha=1;cx.fillStyle='rgba(92,242,208,.3)';cx.beginPath();cx.ellipse(330,265,70,14,0,0,TAU);cx.fill();
   drawShark(cx,{x:-380,y:200+Math.sin(t)*10,ang:-.3,s:1.7,t,swim:.6,...SUBL});break}
  case'dawn':{const g3=cx.createLinearGradient(0,-450,0,450);g3.addColorStop(0,'#ffcf8a');g3.addColorStop(.25,'#5fc7d6');g3.addColorStop(.7,'#1a6f9e');g3.addColorStop(1,'#073452');cx.fillStyle=g3;cx.fillRect(-1200,-700,2400,1400);
   cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,-470,420,'#fff2c8',.8);for(let i=0;i<8;i++){const x=-500+i*140+Math.sin(t*.3+i)*30;const r=cx.createLinearGradient(0,-450,0,400);r.addColorStop(0,'rgba(255,240,200,.25)');r.addColorStop(1,'rgba(255,240,200,0)');cx.fillStyle=r;cx.beginPath();cx.moveTo(x-20,-460);cx.lineTo(x+20,-460);cx.lineTo(x*1.6+70,420);cx.lineTo(x*1.6-70,420);cx.fill()}cx.restore();
   cx.strokeStyle='rgba(255,255,255,.4)';cx.lineWidth=2;cx.beginPath();for(let x=-1200;x<=1200;x+=30)cx.lineTo(x,-420+Math.sin(x*.02+t*2)*6);cx.stroke();
   drawCreature(cx,'turtle',-420,-80+Math.sin(t)*14,2.6,t,-.4);drawCreature(cx,'dolphin',380,-160+Math.sin(t*1.2)*16,2.6,t,-.5);drawCreature(cx,'ray',-260,180,2.4,t,-.3);drawCreature(cx,'octopus',420,160,2.4,t,0);
   drawShark(cx,{x:-40,y:30+Math.sin(t*1.1)*12,ang:-.25,s:2.4,t,swim:.6,...SUBL});
   for(let i=0;i<12;i++)drawFish(cx,((t*60+i*140)%1800)-900,-300+Math.sin(i*1.7)*80,-.1,1.6,'#ffd166',t,i);break}
  case'workshop':workshopScene(t,o);break;
  case'wreck':wreckScene(t);break;
  case'outpost':outpostScene(t);break;
  case'city':cityScene(t,o);break;
  default:sceneWater('#0e5a7e','#06304a','#021626',.1,t)}}
 cx.setTransform(DPR,0,0,DPR,0,0);
 if(o.memory&&!plated){cx.globalCompositeOperation='color';cx.fillStyle='#8a6a40';cx.fillRect(0,0,W,H);cx.globalCompositeOperation='source-over';cx.fillStyle=`rgba(255,240,210,${.03+Math.random()*.03})`;cx.fillRect(0,0,W,H)}
 const vg=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.65)');cx.fillStyle=vg;cx.fillRect(0,0,W,H);
 if(o.nolb)return;const lb=Math.min(H*.09,70);cx.fillStyle='#000';cx.fillRect(0,0,W,lb);cx.fillRect(0,H-lb,W,lb)}
/* ---- cutscene engine ---- */
let CUT=null;const pctx=()=>$('#cutPortrait').getContext('2d');
function playCut(keys,done){keys=keys.filter(k=>CUTS[k]);if(!keys.length){done&&done();return}try{const bgs=[],ps=[];for(const k of keys)for(const sh of CUTS[k].shots){bgs.push(sh.bg);for(const l of sh.lines){const sp=SPK[l[0]];if(sp&&sp.p)ps.push(sp.p)}}cplLoad(bgs,ps);$('#cut').classList.add('cine')}catch(e){}A.init();A.resume();CUT={keys,ki:0,done,shot:0,line:0,chars:0,t:0,shotT:0,card:0,blip:0};mode='cut';G=null;
 $('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;showOnly('#cut');startCutKey()}
function startCutKey(){const k=CUT.keys[CUT.ki],c=CUTS[k];CUT.shot=0;CUT.line=0;CUT.chars=0;CUT.shotT=0;CUT.card=c.chap?2.6:0;S.seen[k]=1;persist();updCutDom()}
function curLine(){const c=CUTS[CUT.keys[CUT.ki]];return c.shots[CUT.shot].lines[CUT.line]}
function updCutDom(){const c=CUTS[CUT.keys[CUT.ki]];const card=CUT.card>0;$('#cutCard').hidden=!card;$('#cutBox').hidden=card;if(card){$('#cutChap').textContent=c.chap;$('#cutTitle').textContent=c.title;return}
 const ln=curLine(),sp=SPK[ln[0]];$('#cutName').textContent=sp.n;$('#cutName').style.color=sp.col;$('#cutBox').classList.toggle('narr',!sp.p);$('#cutText').textContent=ln[1].slice(0,Math.floor(CUT.chars));
 const tot=c.shots.reduce((a,s)=>a+s.lines.length,0),done=c.shots.slice(0,CUT.shot).reduce((a,s)=>a+s.lines.length,0)+CUT.line+1;$('#cutProg').textContent=done+' / '+tot}
function cutAdvance(){if(!CUT)return;const c=CUTS[CUT.keys[CUT.ki]];if(CUT.card>0){CUT.card=0;updCutDom();return}const ln=curLine();if(CUT.chars<ln[1].length){CUT.chars=ln[1].length;updCutDom();return}
 CUT.line++;CUT.chars=0;const sh=c.shots[CUT.shot];if(CUT.line>=sh.lines.length){CUT.line=0;CUT.shot++;CUT.shotT=0;if(CUT.shot>=c.shots.length){CUT.ki++;if(CUT.ki>=CUT.keys.length){endCut();return}startCutKey();return}}A.sfx('ui');updCutDom()}
function endCut(){const d=CUT&&CUT.done;CUT=null;mode='menu';showOnly(null);if(d)d();else goHub('story')}
function skipCut(){if(!CUT)return;for(const k of CUT.keys)S.seen[k]=1;persist();endCut()}
function updCut(dt){CUT.t+=dt;CUT.shotT+=dt;if(CUT.card>0){CUT.card-=dt;if(CUT.card<=0)updCutDom();return}
 const ln=curLine();if(CUT.chars<ln[1].length){const before=Math.floor(CUT.chars);CUT.chars=Math.min(ln[1].length,CUT.chars+dt*46);const now=Math.floor(CUT.chars);if(now!==before){$('#cutText').textContent=ln[1].slice(0,now);CUT.blip-=now-before;const sp=SPK[ln[0]];if(CUT.blip<=0&&sp.pitch&&A.ctx&&S.set.sound){CUT.blip=3;try{A.tone(sp.pitch*(1+Math.random()*.15),.04,'square',.025)}catch(e){}}}}}
function renderCut(){const c=CUTS[CUT.keys[CUT.ki]];const sh=c.shots[Math.min(CUT.shot,c.shots.length-1)];drawScene(sh,CUT.shotT);
 if(CUT.card<=0){const ln=curLine();drawPortrait(pctx(),ln[0],CUT.chars<ln[1].length,CUT.t)}else{const k=clamp(CUT.card/2.6,0,1);cx.fillStyle=`rgba(0,0,0,${Math.max(0,k-.6)*1.5})`;cx.fillRect(0,0,W,H)}}
function storyKeysFor(i){const k=storyPos(i);if(k<0)return[];return['post'+(k-1),'pre'+k].filter(k=>CUTS[k]&&!S.seen[k])}
function storyGo(i){if(i<0){playCut(['post'+(STORY222.length-1)],()=>goHub('world'));return}playCut(storyKeysFor(i),()=>showBrief(i))}
/* v46: choose a difficulty the first time you start playing (and any time from the title) */
function pickDiff(next,force){if(S.seen.diffPick&&!force){next();return}const old=document.getElementById('diffPick');if(old)old.remove();
 const wrap=document.createElement('section');wrap.id='diffPick';wrap.className='screen modal';wrap.style.zIndex='20';
 wrap.setAttribute('role','dialog');wrap.setAttribute('aria-modal','true');wrap.setAttribute('aria-label','Choose your difficulty');const sh=document.createElement('div');sh.className='sheet';wrap.appendChild(sh);
 const ey=document.createElement('div');ey.className='eyebrow';ey.textContent='Before you deploy';const h=document.createElement('h2');h.textContent='Choose your difficulty';const p0=document.createElement('p');p0.textContent='You can change it any time from the title screen or in Settings.';sh.append(ey,h,p0);
 DIFF.forEach((d,i)=>{const b=document.createElement('button');b.className='toggle';b.setAttribute('aria-pressed',String(S.set.diff===i));b.style.minHeight='64px';
  const t=document.createElement('span');const nm=document.createElement('b');nm.textContent=d.name+(i===1?' (recommended)':'');const sm=document.createElement('small');sm.textContent=d.desc;t.append(nm,sm);const sw=document.createElement('span');sw.className='sw';b.append(t,sw);
  b.addEventListener('click',()=>{S.set.diff=i;S.seen.diffPick=1;persist();A.sfx('ui');wrap.remove();next()});sh.appendChild(b)});
 document.getElementById('app').appendChild(wrap);const f=sh.querySelector('button[aria-pressed="true"]')||sh.querySelector('button');if(f)f.focus()}
function storyStart(){const i=nextIdx();if(i===-1){goHub('story');return}storyGo(i)}
function storyTab(){const nx=nextIdx();return`<div class="card story-hero"><div class="row"><h4>${nx===-1?'Story complete':'Continue the story'}</h4><span class="tagpill ${nx===-1?'on':''}">${nx===-1?'All chapters':'Next: Mission '+(storyPos(nx)+1)}</span></div>
 <p>Built as a weapon in Koko the Fox's secret lab, MerfShark escaped with the help of Dr. Lena Navon. Now the walking shark commando must stop Koko's Thunderhead storm machine and bring Lena home.</p>
 <div class="row"><span></span>${nx===-1?'<button class="btn primary" data-cut="post7">Watch the ending</button>':'<button class="btn primary" data-story="1">'+(storyPos(nx)===0?'Start story':'Continue story')+'</button>'}</div></div>
 ${STORY_ORDER.map(([ch,keys])=>`<div class="act"><h3>${esc(ch)}</h3><div class="mgrid">${keys.map(k=>{const seen=!!S.seen[k];return`<button class="mcard scene ${seen?'done':''}" data-cut="${k}" ${seen?'':'disabled'}><span class="num">▶</span><span class="nm">${seen?esc(CUT_NAMES[k]):'Locked scene'}</span><span class="st">${seen?'Watch again':'Keep playing to unlock'}</span></button>`}).join('')}</div></div>`).join('')}`}

