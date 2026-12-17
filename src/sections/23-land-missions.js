/* ================= land missions ================= */
const PARTS=[
 {id:'hull',name:'Hull frame',r:[-42,-21,94,38]},
 {id:'tail',name:'Tail fin',r:[-84,-38,44,72]},
 {id:'dorsal',name:'Dorsal fin',r:[-26,-50,38,30]},
 {id:'cockpit',name:'Cockpit dome',r:[2,-34,30,15]},
 {id:'engine',name:'Thruster pack',r:[-28,-26,20,14]},
 {id:'fins',name:'Side fins',r:[-12,10,28,26]},
 {id:'cannon',name:'Dart cannon',r:[2,11,48,14]}];
const RIVETS=[[-36,-6],[-20,-17],[0,-19],[22,-16],[40,-6],[30,9],[6,13],[-22,10]];
const SYS=['ENGINE','SONAR','LIGHTS','CANNON'];
function miniBase(idx,type){const m=M[idx];A.init();A.resume();G={m,idx,mini:type,t:0,scrap:0,kills:0,intelFound:[],dmgTaken:0,stage:0,parts:[],shake:0,failT:0,winT:0,msg:'',msgT:0,P:{hp:1,max:1,x:0,y:0,ang:0},en:[],boss:null};
 G.objs=m.stages[0].map(o=>Object.assign({have:0},o));mode='play';showOnly(null);$('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;$('#mg').hidden=false;$('#mgTray').hidden=true;$('#mgSys').hidden=true;$('#mgCtl').hidden=true;$('#mgBars').hidden=true;return G}
function mgMsg(s,t){G.msg=s;G.msgT=t||2.4;$('#mgMsg').textContent=s}
function mgStep(s){$('#mgStep').textContent=s}
function setStage(i){G.stage=i;G.objs=G.m.stages[i].map(o=>Object.assign({have:0},o));mgObj()}
function mgObj(){const o=G.objs[0];$('#mgObj').textContent=o?o.label+(o.n>1?' · '+o.have+'/'+o.n:''):''}
/* ---- build ---- */
function startBuild(idx){const g=miniBase(idx,'build');Object.assign(g,{phase:'parts',placed:{},sel:null,ri:0,seq:[],seqI:0,showT:0,showI:-1,round:0,lit:-1,weldFx:0,powerT:0});
 mgStep('Step 1 of 3 · Assembly');mgMsg('Pick a part from the tray, then tap its glowing slot on the blueprint.',6);mgObj();renderTray();$('#mgTray').hidden=false}
function renderTray(){const g=G;$('#mgTray').innerHTML=PARTS.filter(p=>!g.placed[p.id]).map(p=>`<button class="part ${g.sel===p.id?'on':''}" data-part="${p.id}"><canvas width="132" height="84" data-picon="${p.id}"></canvas><span>${esc(p.name)}</span></button>`).join('');
 $('#mgTray').querySelectorAll('canvas[data-picon]').forEach(c=>{const x=hdCanvas(c,true),p=PARTS.find(q=>q.id===c.dataset.picon),[rx,ry,rw,rh]=p.r,sc=Math.min(120/rw,72/rh,2.4);x.save();x.translate(66-(rx+rw/2)*sc,42-(ry+rh/2)*sc);x.scale(sc,sc);x.beginPath();x.rect(rx,ry,rw,rh);x.clip();drawShark(x,{x:0,y:0,ang:0,s:1,t:0,swim:0,...SUBL});x.restore()})}
function buildGeom(){const sc=Math.min(W*.82/150,H*.46/92),cx0=W/2+8*sc,cy0=H*.44;return{sc,cx0,cy0}}
function buildTap(px,py){const g=G;if(g.mini!=='build')return;const{sc,cx0,cy0}=buildGeom(),lx=(px-cx0)/sc,ly=(py-cy0)/sc;
 if(g.phase==='parts'){const hits=PARTS.filter(p=>!g.placed[p.id]&&lx>=p.r[0]&&lx<=p.r[0]+p.r[2]&&ly>=p.r[1]&&ly<=p.r[1]+p.r[3]).sort((a,b)=>a.r[2]*a.r[3]-b.r[2]*b.r[3]);if(!hits.length)return;
  if(!g.sel){mgMsg('Pick a part from the tray first.');A.sfx('ui');return}
  const ok=hits.find(p=>p.id===g.sel);if(ok){g.placed[ok.id]=true;g.sel=null;g.objs[0].have++;mgObj();A.sfx('buy');for(let i=0;i<14;i++){const a=rnd(0,TAU),s=rnd(60,220);g.parts.push({x:px,y:py,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.3,.7),max:.7,col:'#ffd27a'})}renderTray();
   if(g.objs[0].have>=g.objs[0].n){g.phase='weld';setStage(1);mgStep('Step 2 of 3 · Welding');mgMsg('Tap each glowing rivet to weld the hull seams.',5);$('#mgTray').hidden=true}else mgMsg(ok.name+' installed.',1.6)}
  else{mgMsg('That slot is for the '+hits[0].name.toLowerCase()+'.');A.sfx('hurt');g.shake=6}return}
 if(g.phase==='weld'){const r=RIVETS[g.ri];if(!r)return;const sx=cx0+r[0]*sc,sy=cy0+r[1]*sc;if(hyp(px-sx,py-sy)<Math.max(26,sc*7)){g.ri++;g.objs[0].have++;mgObj();A.sfx('hit');g.weldFx=.35;for(let i=0;i<22;i++){const a=rnd(0,TAU),s=rnd(80,320);g.parts.push({x:sx,y:sy,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,life:rnd(.3,.8),max:.8,col:i%3?'#ffd27a':'#ffffff'})}
  if(g.ri>=RIVETS.length){g.phase='test';setStage(2);mgStep('Step 3 of 3 · Systems test');$('#mgSys').hidden=false;$('#mgSys').innerHTML=SYS.map((s,i)=>`<button class="sys" data-sys="${i}"><i></i>${s}</button>`).join('');newRound()}}}}
function newRound(){const g=G;g.seq=[];const n=3+g.round;for(let i=0;i<n;i++)g.seq.push(rint(0,3));g.seqI=0;g.showI=0;g.showT=-.6;mgMsg('Watch the lights...',99);sysLock(true)}
function sysLock(v){$('#mgSys').classList.toggle('lock',v)}
function sysLight(i){$('#mgSys').querySelectorAll('.sys').forEach((b,k)=>b.classList.toggle('lit',k===i))}
function sysPress(i){const g=G;if(!g||g.mini!=='build'||g.phase!=='test'||g.showI>=0)return;sysLight(i);setTimeout(()=>sysLight(-1),180);A.tone&&A.ctx&&A.tone(330+i*110,.12,'triangle',.08);
 if(g.seq[g.seqI]===i){g.seqI++;if(g.seqI>=g.seq.length){g.round++;g.objs[0].have++;mgObj();A.sfx('win');if(g.round>=2){g.phase='power';g.powerT=0;$('#mgSys').hidden=true;mgMsg('All systems green. MerfShark is alive!',9)}else{mgMsg('Correct! One more round.',1.4);setTimeout(newRound,1100)}}}
 else{mgMsg('Wrong order. Watch again.',1.6);A.sfx('hurt');setTimeout(()=>{g.seqI=0;g.showI=0;g.showT=-.4;sysLock(true)},700)}}
function updBuild(dt){const g=G;g.t+=dt;g.shake=Math.max(0,g.shake-dt*30);g.weldFx=Math.max(0,g.weldFx-dt);if(g.msgT>0){g.msgT-=dt}
 for(let i=g.parts.length-1;i>=0;i--){const p=g.parts[i];p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=500*dt;if(p.life<=0)g.parts.splice(i,1)}
 if(g.phase==='test'&&g.showI>=0){g.showT+=dt;const k=Math.floor(g.showT/.65);if(g.showT<0){sysLight(-1)}else if(k<g.seq.length){const on=(g.showT%.65)<.45;sysLight(on?g.seq[k]:-1);if(on&&k!==g.lastBeep){g.lastBeep=k;A.ctx&&A.tone(330+g.seq[k]*110,.18,'triangle',.08)}}else{sysLight(-1);g.showI=-1;g.lastBeep=-1;sysLock(false);mgMsg('Now repeat the pattern.',99)}}
 if(g.phase==='power'){g.powerT+=dt;if(g.powerT>2.6&&g.winT<=0){g.winT=1;$('#mg').hidden=true;endMission(true)}}}
function renderBuild(g){drawScene({bg:'workshop',bench:true,nolb:true},g.t);const{sc,cx0,cy0}=buildGeom();cx.setTransform(DPR,0,0,DPR,0,0);const sh=g.shake?rnd(-g.shake,g.shake):0;
 const bw=150*sc,bh=100*sc,bx=cx0-8*sc-bw/2,by=cy0-bh*.56;cx.save();cx.translate(sh,0);cx.shadowColor='rgba(0,0,0,.5)';cx.shadowBlur=30;cx.shadowOffsetY=12;const bp=cx.createLinearGradient(bx,by,bx+bw,by+bh);bp.addColorStop(0,'#1f5f9e');bp.addColorStop(1,'#123d6e');cx.fillStyle=bp;cx.fillRect(bx,by,bw,bh);cx.shadowColor='transparent';
 cx.strokeStyle='rgba(200,230,255,.12)';cx.lineWidth=1;cx.beginPath();for(let x=bx;x<bx+bw;x+=sc*5){cx.moveTo(x,by);cx.lineTo(x,by+bh)}for(let y=by;y<by+bh;y+=sc*5){cx.moveTo(bx,y);cx.lineTo(bx+bw,y)}cx.stroke();cx.strokeStyle='rgba(200,230,255,.5)';cx.lineWidth=2;cx.strokeRect(bx+6,by+6,bw-12,bh-12);
 cx.fillStyle='rgba(220,240,255,.8)';cx.font=`700 ${Math.max(10,sc*3.4)}px "Oxanium",monospace`;cx.textAlign='left';cx.fillText('PROJECT MERFSHARK · A. NAVON',bx+14,by+bh-14);if(bw>560){cx.textAlign='right';cx.fillText('SHEET 1/1 · SCALE 1:20',bx+bw-14,by+bh-14)}
 cx.translate(cx0,cy0);cx.scale(sc,sc);
 cx.globalAlpha=.18;drawShark(cx,{x:0,y:0,ang:0,s:1,t:g.t,swim:0,...SUBL});cx.globalAlpha=1;
 const placed=PARTS.filter(p=>g.placed[p.id]);if(placed.length){cx.save();cx.beginPath();for(const p of placed)cx.rect(p.r[0],p.r[1],p.r[2],p.r[3]);cx.clip();drawShark(cx,{x:0,y:0,ang:0,s:1,t:g.phase==='power'?g.t:0,swim:g.phase==='power'?.6:0,...SUBL});cx.restore()}
 if(g.phase==='parts'){for(const p of PARTS){if(g.placed[p.id])continue;const on=g.sel===p.id;cx.setLineDash([3,2]);cx.lineWidth=on?1.2:.7;cx.strokeStyle=on?`rgba(255,210,122,${.6+.4*Math.sin(g.t*6)})`:'rgba(200,235,255,.55)';cx.strokeRect(p.r[0],p.r[1],p.r[2],p.r[3]);cx.setLineDash([]);if(on){cx.fillStyle='rgba(255,210,122,.12)';cx.fillRect(p.r[0],p.r[1],p.r[2],p.r[3])}}}
 if(g.phase==='weld'){for(let i=0;i<RIVETS.length;i++){const[rx,ry]=RIVETS[i];if(i<g.ri){cx.fillStyle='#c9d4e2';cx.beginPath();cx.arc(rx,ry,1.4,0,TAU);cx.fill()}else if(i===g.ri){const pr=3+Math.sin(g.t*8)*1;cx.strokeStyle='#ffd27a';cx.lineWidth=.8;cx.beginPath();cx.arc(rx,ry,pr+2,0,TAU);cx.stroke();cx.fillStyle='rgba(255,210,122,.9)';cx.beginPath();cx.arc(rx,ry,1.8,0,TAU);cx.fill()}else{cx.fillStyle='rgba(200,235,255,.35)';cx.beginPath();cx.arc(rx,ry,1.2,0,TAU);cx.fill()}}}
 if(g.phase==='power'){cx.globalCompositeOperation='lighter';glow(cx,46,-6,30+Math.sin(g.t*10)*3,'#fff2c8',.8);glow(cx,30,-8,14,'#3ff0ff',.8);glow(cx,-26,-18,10+g.powerT*4,'#3ff0ff',.6);cx.globalCompositeOperation='source-over';cx.globalAlpha=1}
 cx.restore();
 cx.setTransform(DPR,0,0,DPR,0,0);cx.globalCompositeOperation='lighter';for(const p of g.parts){cx.globalAlpha=clamp(p.life/p.max,0,1);cx.fillStyle=p.col;cx.fillRect(p.x-1.5,p.y-1.5,3,3)}if(g.weldFx>0)glow(cx,W/2,H/2,Math.max(W,H),'#fff2c8',g.weldFx*.25);cx.globalCompositeOperation='source-over';cx.globalAlpha=1}
/* ---- launch ---- */
const LZ={rail:-300,water:470,dock:-120,dockTop:430,post:[150,178],postTop:388,boat:[520,770],boatTop:420,cabin:[585,690],cabinTop:352,zone:[222,468]};
function startLaunch(idx){const g=miniBase(idx,'launch');Object.assign(g,{tx:-430,tv:0,L:LZ.dockTop-42-LZ.rail,th:0,om:0,hull:100,phase:'crane',ctl:{},wind:0,windT:4,windD:0,splashT:0,hitCd:0,ta:0,gulls:[[-300,-120],[100,-200],[500,-140]]});
 mgStep('Harbor crane · Launch bay');mgMsg('Raise the cable to lift MerfShark off the dock, then carry her over the pier.',6);mgObj();$('#mgCtl').hidden=false;$('#mgBars').hidden=false}
function subCircles(g){const hx=g.tx+Math.sin(g.th)*g.L,hy=LZ.rail+Math.cos(g.th)*g.L+22;return[[hx-46,hy,17],[hx,hy,21],[hx+42,hy,17]]}
function updLaunch(dt){const g=G;g.t+=dt;g.shake=Math.max(0,g.shake-dt*30);g.hitCd=Math.max(0,g.hitCd-dt);if(g.msgT>0)g.msgT-=dt;
 for(let i=g.parts.length-1;i>=0;i--){const p=g.parts[i];p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;if(p.life<=0)g.parts.splice(i,1)}
 if(g.failT>0){g.failT-=dt;if(g.failT<=0){$('#mg').hidden=true;endMission(false)}return}
 if(g.phase==='float'||g.phase==='dive'){g.splashT+=dt;if(g.phase==='float'&&g.splashT>1.4){g.phase='dive';g.splashT=0;mgMsg('Diving! Next stop: the Coral Shallows.',9)}if(g.phase==='dive'&&g.splashT>1.8&&g.winT<=0){g.winT=1;$('#mg').hidden=true;endMission(true)}return}
 const k=I.keys,c=g.ctl,left=c.left||k.KeyA||k.ArrowLeft,right=c.right||k.KeyD||k.ArrowRight,down=c.down||k.KeyS||k.ArrowDown,up=c.up||k.KeyW||k.ArrowUp;
 const tv0=g.tv;g.tv+=((right?1:0)-(left?1:0))*620*dt;g.tv*=1-dt*1.8;g.tv=clamp(g.tv,-240,240);g.tx+=g.tv*dt;if(g.tx<-620||g.tx>740){g.tx=clamp(g.tx,-620,740);g.tv=0}const ta=(g.tv-tv0)/Math.max(dt,1e-3);
 g.L=clamp(g.L+((down?1:0)-(up?1:0))*120*dt,170,LZ.water+10-LZ.rail);
 g.windT-=dt;if(g.windT<=0){g.windT=rnd(3.5,6.5);g.windD=rnd(-1,1)*.5;g.wind=1.5}g.wind=Math.max(0,g.wind-dt);
 g.om+=(-(900/g.L)*Math.sin(g.th)-(ta/g.L)*Math.cos(g.th)*.85+(g.wind>0?g.windD:0))*dt;g.om*=1-dt*.25;g.th+=g.om*dt;
 const cs=subCircles(g),hvx=g.tv+g.om*g.L*Math.cos(g.th),speed=Math.abs(hvx)+Math.abs(g.om*g.L*Math.sin(g.th));
 const rects=[[-2000,LZ.dock,LZ.dockTop],[LZ.post[0],LZ.post[1],LZ.postTop],[LZ.boat[0],LZ.boat[1],LZ.boatTop],[LZ.cabin[0],LZ.cabin[1],LZ.cabinTop]];
 for(const[x1,x2,top]of rects){for(const[cxp,cyp,r]of cs){if(cxp>x1-r&&cxp<x2+r&&cyp+r>top){const fromTop=cxp>x1&&cxp<x2&&cyp<top+8;
   if(fromTop){g.L-=cyp+r-top;g.om*=.6;if(speed>90&&g.hitCd<=0)hitHull(speed)}else{const side=cxp<(x1+x2)/2?-1:1;g.tx+=side*4;g.tv=side*Math.abs(g.tv)*.3;g.om=-g.om*.45;if(g.hitCd<=0)hitHull(speed)}}}}
 const mid=cs[1],bottom=mid[1]+mid[2];
 if(bottom>LZ.water){const inZone=mid[0]>LZ.zone[0]&&mid[0]<LZ.zone[1];const sw=Math.abs(g.om*g.L);
  if(!inZone){g.L-=bottom-LZ.water;if(g.msgT<=0)mgMsg('Lower her inside the launch bay, between the orange buoys.',2)}
  else if(sw>70||Math.abs(g.tv)>60){g.L-=30;g.om*=-.4;hitHull(sw+Math.abs(g.tv));mgMsg('Too much swing! Hold still before lowering.',2)}
  else{g.phase='float';g.splashT=0;A.sfx('boom');g.shake=6;g.objs[0].have=1;mgObj();mgMsg('Splashdown! MerfShark is in the water.',9);for(let i=0;i<60;i++){const a=-Math.PI/2+rnd(-1.2,1.2),s=rnd(120,420);g.parts.push({x:mid[0]+rnd(-50,50),y:LZ.water,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.6,1.3),max:1.3,g:700,col:'#e8f6ff',r:rnd(2,6)})}}}
 if(g.msgT<=0&&g.phase==='crane'){const over=mid[0]>LZ.dock;if(!over&&g.L>LZ.dockTop-60-LZ.rail)mgMsg('Raise the cable (▲) to lift her off the dock.',1);else if(mid[0]<LZ.post[1]+30&&over)mgMsg('Lift high enough to clear the wooden pier.',1);else if(mid[0]>LZ.zone[0]-40&&mid[0]<LZ.zone[1]+40)mgMsg(Math.abs(g.om*g.L)>70?'Wait for the swing to settle...':'Now lower her gently (▼).',1)}
 $('#mgHull').style.transform=`scaleX(${Math.max(0,g.hull/100)})`;$('#mgHullN').textContent=Math.ceil(g.hull)+'%';const sw=clamp(Math.abs(g.om*g.L)/140,0,1);$('#mgSwing').style.transform=`scaleX(${sw})`;$('#mgSwing').classList.toggle('bad',Math.abs(g.om*g.L)>70)}
function hitHull(speed){const g=G;const d=clamp((speed-50)*.14,4,28);g.hull-=d;g.dmgTaken+=d;g.hitCd=.5;g.shake=10;A.sfx('hurt');vib(40);mgMsg('Clang! Hull dented.',1.4);if(g.hull<=0&&g.failT<=0){g.hull=0;g.failT=1.5;mgMsg('Hull breached. The launch is scrubbed.',9);A.sfx('fail')}}
function harborBg(t){cx.fillStyle='#000';const sky=cx.createLinearGradient(0,-700,0,LZ.water);sky.addColorStop(0,'#14204a');sky.addColorStop(.55,'#c4576a');sky.addColorStop(.85,'#ff9e6a');sky.addColorStop(1,'#ffd08a');cx.fillStyle=sky;cx.fillRect(-1300,-800,2600,LZ.water+800);
 cx.save();cx.globalCompositeOperation='lighter';glow(cx,260,380,260,'#ffd9a0',.75);cx.restore();cx.globalAlpha=1;cx.fillStyle='#fff1cc';cx.beginPath();cx.arc(260,385,46,0,TAU);cx.fill();
 cx.fillStyle='rgba(255,190,170,.35)';for(let i=0;i<7;i++){const x=((i*330+t*6)%2600)-1300,y=-460+((i*97)%220);cx.beginPath();cx.ellipse(x,y,170,24,0,0,TAU);cx.ellipse(x+80,y-12,110,20,0,0,TAU);cx.fill()}
 cx.fillStyle='#3a2a4a';cx.beginPath();cx.moveTo(-1300,LZ.water);for(let x=-1300;x<=1300;x+=50)cx.lineTo(x,330+Math.sin(x*.003)*60-Math.max(0,300-Math.abs(x+500))*.25);cx.lineTo(1300,LZ.water);cx.fill();
 cx.fillStyle='#26203a';for(let i=0;i<46;i++){const x=-1250+i*55,h=30+((i*37)%70),y=LZ.water-40-Math.max(0,300-Math.abs(x+500))*.15;cx.fillRect(x,y-h,40,h+40);for(let k=0;k<4;k++){if(((i*7+k*3)%5)<2){cx.fillStyle='#ffd27a';cx.fillRect(x+6+k*8,y-h+8+((k*11)%(h-6||1)),4,4);cx.fillStyle='#26203a'}}}
 const sea=cx.createLinearGradient(0,LZ.water,0,900);sea.addColorStop(0,'#c9887a');sea.addColorStop(.12,'#3b6a86');sea.addColorStop(1,'#08202e');cx.fillStyle=sea;cx.fillRect(-1300,LZ.water,2600,700);
 cx.globalCompositeOperation='lighter';for(let i=0;i<40;i++){const y=LZ.water+6+i*i*.35,w=(60-i)*(1+Math.sin(t*3+i)*.4);cx.fillStyle=`rgba(255,220,170,${.5-i*.011})`;cx.fillRect(260-w/2+Math.sin(t*2+i*1.7)*10,y,w,2)}cx.globalCompositeOperation='source-over';
 cx.strokeStyle='rgba(255,255,255,.18)';cx.lineWidth=1.5;for(let r=0;r<10;r++){const y=LZ.water+10+r*r*5;cx.beginPath();for(let x=-1300;x<=1300;x+=30)cx.lineTo(x,y+Math.sin(x*.02+t*(1.5+r*.1)+r)*(2+r*.4));cx.stroke()}
 for(const[gx,gy]of[[-300,-120],[100,-200],[480,-150]]){const x=gx+Math.sin(t*.4+gx)*60,y=gy+Math.sin(t*.9+gy)*14,f=Math.sin(t*6+gx)*6;cx.strokeStyle='#1a1424';cx.lineWidth=2.4;cx.beginPath();cx.moveTo(x-14,y-f);cx.quadraticCurveTo(x-6,y-6,x,y);cx.quadraticCurveTo(x+6,y-6,x+14,y-f);cx.stroke()}}
function renderLaunch(g){cx.setTransform(DPR,0,0,DPR,0,0);const port=H>W*1.1,s=port?Math.max(W/950,H/1500):Math.max(W/1600,H/1000);const camx=port?clamp(g.tx*.95,-380,430):clamp(g.tx*.35,-120,180);
 cx.translate(W/2+(g.shake?rnd(-g.shake,g.shake):0),H/2+(port?40:10));cx.scale(s,s);cx.translate(-camx,-80);harborBg(g.t);
 for(let x=-1300;x<LZ.dock;x+=40){}
 const dg=cx.createLinearGradient(0,LZ.dockTop,0,900);dg.addColorStop(0,'#7c7f86');dg.addColorStop(.1,'#55585e');dg.addColorStop(1,'#2a2c30');cx.fillStyle=dg;cx.fillRect(-1400,LZ.dockTop,1400+LZ.dock,600);
 for(let x=-1400;x<LZ.dock;x+=40){cx.fillStyle=((x/40)|0)%2?'#e8b52c':'#1a1a1a';cx.fillRect(x,LZ.dockTop,40,8)}cx.fillStyle='#2a2c30';for(const bx of[-560,-300]){cx.beginPath();cx.arc(bx,LZ.dockTop-8,10,Math.PI,0);cx.fill();cx.fillRect(bx-10,LZ.dockTop-8,20,8)}
 cx.fillStyle='#4a3a2a';for(const px of[LZ.post[0],LZ.post[0]+16]){cx.fillRect(px,LZ.postTop,12,LZ.water-LZ.postTop+60)}cx.fillStyle='#5e4a36';cx.fillRect(LZ.post[0]-6,LZ.postTop,LZ.post[1]-LZ.post[0]+12,10);
 const bob=Math.sin(g.t*1.4)*3;cx.save();cx.translate(0,bob);const bh=cx.createLinearGradient(0,LZ.boatTop,0,LZ.water+24);bh.addColorStop(0,'#f2f2ee');bh.addColorStop(1,'#a9aeb4');cx.fillStyle=bh;cx.beginPath();cx.moveTo(LZ.boat[0],LZ.boatTop);cx.lineTo(LZ.boat[1]+20,LZ.boatTop);cx.lineTo(LZ.boat[1]-10,LZ.water+24);cx.lineTo(LZ.boat[0]+30,LZ.water+24);cx.closePath();cx.fill();cx.fillStyle='#c4442a';cx.fillRect(LZ.boat[0]+12,LZ.boatTop+22,LZ.boat[1]-LZ.boat[0],8);
 cx.fillStyle='#e8ecef';cx.fillRect(LZ.cabin[0],LZ.cabinTop,LZ.cabin[1]-LZ.cabin[0],LZ.boatTop-LZ.cabinTop);cx.fillStyle='#2a4a6a';for(let i=0;i<3;i++)cx.fillRect(LZ.cabin[0]+10+i*32,LZ.cabinTop+14,22,16);cx.strokeStyle='#d9dde2';cx.lineWidth=3;cx.beginPath();cx.moveTo(640,LZ.cabinTop);cx.lineTo(640,LZ.cabinTop-120);cx.stroke();cx.restore();
 for(const zx of LZ.zone){const y=LZ.water-6+Math.sin(g.t*2+zx)*4;cx.fillStyle='#ff7a1a';cx.beginPath();cx.arc(zx,y,11,Math.PI,0);cx.fill();cx.fillStyle='#fff';cx.fillRect(zx-11,y-2,22,3);cx.strokeStyle='#ff7a1a';cx.lineWidth=2;cx.beginPath();cx.moveTo(zx,y-11);cx.lineTo(zx,y-26);cx.stroke()}
 cx.strokeStyle='rgba(255,122,26,.35)';cx.setLineDash([8,8]);cx.lineWidth=2;cx.beginPath();cx.moveTo(LZ.zone[0],LZ.water+2);cx.lineTo(LZ.zone[1],LZ.water+2);cx.stroke();cx.setLineDash([]);
 const yel=cx.createLinearGradient(0,LZ.rail-18,0,LZ.rail+18);yel.addColorStop(0,'#ffcf3a');yel.addColorStop(1,'#c88a0a');
 for(const lx of[-680,800]){cx.fillStyle='#c88a0a';cx.fillRect(lx-14,LZ.rail,28,(lx<0?LZ.dockTop:LZ.water+40)-LZ.rail);cx.strokeStyle='#8a5a06';cx.lineWidth=2;cx.beginPath();for(let y=LZ.rail;y<(lx<0?LZ.dockTop:LZ.water);y+=40){cx.moveTo(lx-14,y);cx.lineTo(lx+14,y+40);cx.moveTo(lx+14,y);cx.lineTo(lx-14,y+40)}cx.stroke()}
 cx.fillStyle=yel;cx.fillRect(-720,LZ.rail-18,1560,36);cx.strokeStyle='#8a5a06';cx.lineWidth=2;cx.beginPath();for(let x=-720;x<840;x+=36){cx.moveTo(x,LZ.rail-18);cx.lineTo(x+36,LZ.rail+18)}cx.stroke();
 const hx=g.tx+Math.sin(g.th)*g.L,hy=LZ.rail+Math.cos(g.th)*g.L;cx.fillStyle='#3a3f48';rr(cx,g.tx-34,LZ.rail+12,68,26,4);cx.fill();cx.fillStyle='#ff3d1a';cx.fillRect(g.tx-6,LZ.rail+16,12,6);
 if(g.phase==='crane'){cx.strokeStyle='#1a1d22';cx.lineWidth=3;cx.beginPath();cx.moveTo(g.tx,LZ.rail+38);cx.lineTo(hx,hy);cx.stroke();cx.strokeStyle='#2a2f36';cx.lineWidth=2;cx.beginPath();cx.moveTo(hx,hy);cx.lineTo(hx-40,hy+14);cx.moveTo(hx,hy);cx.lineTo(hx+36,hy+14);cx.stroke()}
 let sx=hx,sy=hy+22,ang=g.th*.25;if(g.phase==='float'){sy=LZ.water+4+Math.sin(g.t*2)*3;ang=0}if(g.phase==='dive'){sy=LZ.water+4+g.splashT*90;ang=.35}
 cx.save();if(g.phase==='dive'){cx.globalAlpha=clamp(1-g.splashT/1.8,0,1)}drawShark(cx,{x:sx,y:sy,ang,s:.92,t:g.t,swim:g.phase==='crane'?0:.7,...SUBL});cx.restore();
 if(g.phase!=='crane'){const wl=cx.createLinearGradient(0,LZ.water,0,LZ.water+60);wl.addColorStop(0,'rgba(40,90,120,.55)');wl.addColorStop(1,'rgba(10,30,45,.9)');cx.fillStyle=wl;cx.fillRect(sx-80,LZ.water,160,60)}
 for(const p of g.parts){cx.globalAlpha=clamp(p.life/p.max,0,1);cx.fillStyle=p.col;cx.beginPath();cx.arc(p.x,p.y,p.r,0,TAU);cx.fill()}cx.globalAlpha=1;
 if(g.wind>0){cx.fillStyle='rgba(255,255,255,.5)';cx.font='700 22px "Rajdhani",sans-serif';cx.textAlign='center';cx.fillText((g.windD<0?'◀◀ ':'')+'GUST'+(g.windD>0?' ▶▶':''),camx,-360)}
 cx.setTransform(DPR,0,0,DPR,0,0);const vg=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.4,W/2,H/2,Math.max(W,H)*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,5,20,.45)');cx.fillStyle=vg;cx.fillRect(0,0,W,H)}
function updMini(dt){if(G.mini==='build')updBuild(dt);else updLaunch(dt)}
function renderMini(g){if(g.mini==='build')renderBuild(g);else renderLaunch(g)}
/* ---- new story scenes ---- */
function workshopScene(t,o){if(o.maps){cx.scale(1.7,1.7);cx.translate(470,190)}const wg=cx.createLinearGradient(0,-450,0,450);wg.addColorStop(0,'#232a33');wg.addColorStop(1,'#0d1015');cx.fillStyle=wg;cx.fillRect(-1300,-800,2600,1600);
 cx.fillStyle='rgba(255,255,255,.025)';for(let i=0;i<40;i++){cx.fillRect(-1200+((i*173)%2400),-700+((i*97)%900),2,60)}
 cx.save();rr(cx,320,-400,420,290,8);cx.clip();const sk=cx.createLinearGradient(0,-400,0,-110);sk.addColorStop(0,'#0b1430');sk.addColorStop(1,'#2a2a55');cx.fillStyle=sk;cx.fillRect(320,-400,420,290);cx.fillStyle='#fff';for(let i=0;i<30;i++){cx.globalAlpha=.4+.6*Math.abs(Math.sin(t+i));cx.fillRect(330+((i*53)%400),-390+((i*37)%120),1.6,1.6)}cx.globalAlpha=1;
 cx.fillStyle='#0b0f1e';cx.fillRect(320,-190,420,80);cx.fillStyle='#ffd27a';for(let i=0;i<24;i++)cx.fillRect(330+i*17,-182+((i*7)%20),3,3);cx.fillStyle='#132448';cx.fillRect(320,-150,420,40);cx.strokeStyle='#ffcf3a';cx.lineWidth=4;cx.beginPath();cx.moveTo(560,-150);cx.lineTo(560,-330);cx.lineTo(700,-330);cx.moveTo(600,-330);cx.lineTo(600,-280);cx.stroke();cx.restore();
 cx.strokeStyle='#3a4250';cx.lineWidth=12;cx.strokeRect(320,-400,420,290);cx.lineWidth=6;cx.beginPath();cx.moveTo(530,-400);cx.lineTo(530,-110);cx.moveTo(320,-255);cx.lineTo(740,-255);cx.stroke();
 cx.fillStyle='#3a2e22';cx.fillRect(-760,-430,520,400);cx.strokeStyle='#5a4632';cx.lineWidth=10;cx.strokeRect(-760,-430,520,400);
 for(let i=0;i<6;i++){const fx=-735+(i%3)*165,fy=-405+Math.floor(i/3)*185,miss=i===4;cx.save();cx.translate(fx+75,fy+80);cx.rotate((i%2?.03:-.025));if(miss){cx.strokeStyle='rgba(255,210,122,.8)';cx.setLineDash([8,6]);cx.lineWidth=3;cx.strokeRect(-70,-75,140,150);cx.setLineDash([]);cx.fillStyle=`rgba(255,210,122,${o.maps?.7+.3*Math.sin(t*4):.6})`;cx.font='700 64px "Rajdhani",sans-serif';cx.textAlign='center';cx.fillText('?',0,22)}
  else{const pg=cx.createLinearGradient(-70,-75,70,75);pg.addColorStop(0,'#e8d8b0');pg.addColorStop(1,'#c4ad7c');cx.fillStyle=pg;cx.fillRect(-70,-75,140,150);cx.strokeStyle='rgba(90,60,30,.6)';cx.lineWidth=2;cx.beginPath();for(let k=0;k<5;k++){cx.moveTo(-60,-50+k*22);cx.bezierCurveTo(-20,-60+k*22+((i*k)%9),20,-40+k*22,60,-55+k*22)}cx.stroke();cx.strokeStyle='#a0302a';cx.lineWidth=2.5;cx.setLineDash([5,5]);cx.beginPath();cx.moveTo(-50,50);cx.quadraticCurveTo(0,-10,45,-40+i*6);cx.stroke();cx.setLineDash([]);cx.fillStyle='#a0302a';cx.beginPath();cx.arc(45,-40+i*6,5,0,TAU);cx.fill()}
  cx.fillStyle='#d03a2a';cx.beginPath();cx.arc(0,-68,5,0,TAU);cx.fill();cx.restore()}
 cx.fillStyle='#1a1e24';cx.fillRect(-1300,60,2600,30);for(let i=0;i<8;i++){cx.fillStyle=['#5a6a7a','#8a5a3a','#3a5a4a','#6a4a6a'][i%4];cx.fillRect(-1250+i*60,10,36,50)}
 for(let i=0;i<5;i++){cx.strokeStyle='#4a5260';cx.lineWidth=6;cx.beginPath();cx.moveTo(800+i*70,-60);cx.lineTo(800+i*70,40);cx.stroke()}
 const tg=cx.createLinearGradient(0,170,0,460);tg.addColorStop(0,'#6a4a2e');tg.addColorStop(1,'#3a2716');cx.fillStyle=tg;cx.beginPath();cx.moveTo(-900,190);cx.lineTo(900,190);cx.lineTo(1100,520);cx.lineTo(-1100,520);cx.fill();cx.fillStyle='#82603e';cx.fillRect(-900,182,1800,12);
 if(!o.bench&&!o.sub&&!o.maps){cx.fillStyle='#1c2230';rr(cx,330,120,220,130,6);cx.fill();cx.fillStyle='#0a2a3a';rr(cx,342,130,196,108,4);cx.fill();cx.strokeStyle='#3ff0ff';cx.lineWidth=2;cx.beginPath();cx.arc(440,184,40,0,TAU);cx.moveTo(440,184);cx.lineTo(440+Math.cos(t*2)*40,184+Math.sin(t*2)*40);cx.stroke();cx.fillStyle='#ffd27a';cx.beginPath();cx.arc(462,170,4,0,TAU);cx.fill();cx.fillStyle='#2a303c';cx.beginPath();cx.moveTo(320,250);cx.lineTo(560,250);cx.lineTo(580,270);cx.lineTo(300,270);cx.fill();cx.save();cx.translate(0,300);cx.scale(1,.55);const bp=cx.createLinearGradient(-300,-180,300,180);bp.addColorStop(0,'#2468a8');bp.addColorStop(1,'#14406e');cx.fillStyle=bp;cx.fillRect(-300,-180,600,360);cx.restore();cx.save();cx.translate(0,290);cx.scale(2.4,1.35);cx.globalAlpha=.55;drawShark(cx,{x:0,y:0,ang:0,s:1,t,swim:0,...SUBL});cx.restore();cx.globalAlpha=1}
 if(o.sub){cx.fillStyle='#2a2f36';cx.fillRect(-200,120,40,70);cx.fillRect(160,120,40,70);drawShark(cx,{x:0,y:40+Math.sin(t*1.2)*2,ang:0,s:3.2,t,swim:.2,...SUBL});cx.save();cx.globalCompositeOperation='lighter';glow(cx,140,10,120,'#fff2c8',.35);cx.restore()}
 const lc=cx.createRadialGradient(0,-300,40,0,200,700);lc.addColorStop(0,'rgba(255,220,160,.28)');lc.addColorStop(1,'rgba(255,220,160,0)');cx.fillStyle=lc;cx.beginPath();cx.moveTo(-60,-460);cx.lineTo(60,-460);cx.lineTo(620,520);cx.lineTo(-620,520);cx.fill();cx.fillStyle='#2a2f36';cx.beginPath();cx.moveTo(-70,-470);cx.lineTo(70,-470);cx.lineTo(40,-430);cx.lineTo(-40,-430);cx.fill();cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,-430,80,'#ffe2a8',.8);cx.restore();cx.globalAlpha=1}
function wreckScene(t){sceneWater('#11506e','#08304a','#021626',.12,t);seabed('#0d2a33',250,t);
 cx.save();cx.translate(60,150);cx.rotate(-.12);const hg=cx.createLinearGradient(0,-80,0,90);hg.addColorStop(0,'#4a3a2e');hg.addColorStop(1,'#1e1610');cx.fillStyle=hg;cx.beginPath();cx.moveTo(-460,-40);cx.lineTo(440,-60);cx.quadraticCurveTo(520,-50,500,0);cx.lineTo(380,90);cx.lineTo(-400,90);cx.quadraticCurveTo(-470,40,-460,-40);cx.fill();
 cx.fillStyle='#0a0806';cx.beginPath();cx.moveTo(-60,-46);cx.lineTo(40,-50);cx.lineTo(10,40);cx.lineTo(-80,30);cx.fill();cx.fillStyle='#8a7a5a';for(let i=0;i<8;i++){cx.beginPath();cx.arc(-360+i*100,0,9,0,TAU);cx.fill();cx.fillStyle='#050403';cx.beginPath();cx.arc(-360+i*100,0,5,0,TAU);cx.fill();cx.fillStyle='#8a7a5a'}
 cx.fillStyle='rgba(230,220,190,.75)';cx.font='700 34px "Rajdhani",sans-serif';cx.textAlign='center';cx.fillText('SERAPH',300,50);cx.strokeStyle='#3a2e22';cx.lineWidth=12;cx.beginPath();cx.moveTo(-120,-46);cx.lineTo(-260,-330);cx.stroke();cx.lineWidth=6;cx.beginPath();cx.moveTo(-200,-210);cx.lineTo(-60,-260);cx.stroke();
 cx.fillStyle='rgba(60,140,110,.5)';for(let i=0;i<12;i++){cx.beginPath();cx.ellipse(-420+i*75,-44+((i*13)%10),22,8,0,0,TAU);cx.fill()}cx.restore();
 for(let i=0;i<8;i++)drawFish(cx,((t*40+i*150)%1700)-850,-260+Math.sin(i*1.9)*70,0,1.4,'#ffb84a',t,i);
 drawShark(cx,{x:-430,y:-150+Math.sin(t)*10,ang:.2,s:1.8,t,swim:.5,...SUBL});cx.save();cx.globalCompositeOperation='lighter';const bm=cx.createRadialGradient(-350,-130,10,-150,-60,360);bm.addColorStop(0,'rgba(255,240,200,.35)');bm.addColorStop(1,'rgba(255,240,200,0)');cx.fillStyle=bm;cx.beginPath();cx.moveTo(-350,-130);cx.lineTo(60,-260);cx.lineTo(80,120);cx.closePath();cx.fill();cx.restore()}
function outpostScene(t){sceneWater('#0e2f5a','#071a36','#020814',.05,t);seabed('#0a1626',260,t);
 for(let i=-4;i<=4;i++){const x=i*170,h=320+((i*53+400)%140);const cg=cx.createLinearGradient(x-34,0,x+34,0);cg.addColorStop(0,'#2a3348');cg.addColorStop(.5,'#46526e');cg.addColorStop(1,'#1c2234');cx.fillStyle=cg;cx.fillRect(x-30,260-h,60,h);cx.fillStyle='#525e7c';cx.fillRect(x-40,260-h-16,80,18);
  cx.strokeStyle=`rgba(92,242,208,${.45+.35*Math.sin(t*1.5+i)})`;cx.lineWidth=2.5;cx.beginPath();for(let k=0;k<5;k++){const gy=260-h+40+k*48;cx.moveTo(x-14,gy);cx.lineTo(x+14,gy);cx.moveTo(x,gy-8);cx.lineTo(x,gy+8);cx.arc(x,gy,9,0,Math.PI)}cx.stroke()}
 cx.strokeStyle='#3a4560';cx.lineWidth=40;cx.beginPath();cx.arc(0,60,260,Math.PI,0);cx.stroke();cx.strokeStyle='rgba(92,242,208,.7)';cx.lineWidth=3;cx.beginPath();cx.arc(0,60,250,Math.PI,0);cx.stroke();
 cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,-120,300,'#5cf2d0',.22);cx.restore();cx.globalAlpha=1;
 drawCreature(cx,'ray',-300,-200+Math.sin(t)*12,2.4,t,.1);drawShark(cx,{x:220,y:140+Math.sin(t*1.1)*10,ang:Math.PI-.1,s:1.7,t,swim:.5,...SUBL})}
function cityScene(t,o){cx.translate(0,-90);const g=cx.createLinearGradient(0,-450,0,450);g.addColorStop(0,'#04122a');g.addColorStop(.5,'#0a2a52');g.addColorStop(1,'#020a18');cx.fillStyle=g;cx.fillRect(-1300,-800,2600,1600);
 cx.save();if(o.close){cx.scale(1.35,1.35);cx.translate(0,40)}
 cx.fillStyle='#0b1a33';cx.beginPath();cx.moveTo(-1300,180);for(let x=-1300;x<=1300;x+=40)cx.lineTo(x,180+Math.sin(x*.01)*20);cx.lineTo(1300,800);cx.lineTo(-1300,800);cx.fill();
 const domes=[[-520,170,120],[-260,150,90],[260,155,100],[520,175,130],[-760,190,80],[760,190,90]];for(const[x,y,r]of domes){const dg=cx.createRadialGradient(x-r*.3,y-r*.6,r*.1,x,y,r);dg.addColorStop(0,'rgba(140,240,255,.55)');dg.addColorStop(1,'rgba(30,90,140,.25)');cx.fillStyle=dg;cx.beginPath();cx.arc(x,y,r,Math.PI,0);cx.fill();cx.strokeStyle='rgba(160,250,255,.55)';cx.lineWidth=2;cx.stroke();for(let k=0;k<6;k++){cx.fillStyle=Math.sin(t*2+k+x)>-.2?'#ffd27a':'#6a5a2a';cx.fillRect(x-r*.6+k*r*.22,y-r*.25,5,8)}}
 for(let i=-6;i<=6;i++){if(Math.abs(i)<1)continue;const x=i*120,h=180+((i*61+700)%160);const tg=cx.createLinearGradient(x-12,0,x+12,0);tg.addColorStop(0,'#2a4a7a');tg.addColorStop(1,'#0e2244');cx.fillStyle=tg;cx.beginPath();cx.moveTo(x-14,180);cx.lineTo(x-6,180-h);cx.lineTo(x,180-h-30);cx.lineTo(x+6,180-h);cx.lineTo(x+14,180);cx.fill();cx.save();cx.globalCompositeOperation='lighter';glow(cx,x,180-h-30,20,'#5cf2d0',.5+.3*Math.sin(t*2+i));cx.restore()}
 const mg=cx.createRadialGradient(-50,-40,20,0,60,240);mg.addColorStop(0,'rgba(255,240,190,.75)');mg.addColorStop(.4,'rgba(255,190,90,.35)');mg.addColorStop(1,'rgba(40,120,180,.2)');cx.fillStyle=mg;cx.beginPath();cx.arc(0,180,240,Math.PI,0);cx.fill();cx.strokeStyle='rgba(255,230,170,.7)';cx.lineWidth=3;cx.stroke();
 cx.save();cx.globalCompositeOperation='lighter';glow(cx,0,40,200+Math.sin(t*1.5)*20,'#ffd27a',.6);glow(cx,0,40,60,'#ffffff',.6);const bm=cx.createLinearGradient(0,-800,0,0);bm.addColorStop(0,'rgba(255,220,150,0)');bm.addColorStop(1,'rgba(255,220,150,.25)');cx.fillStyle=bm;cx.fillRect(-30,-800,60,840);cx.restore();cx.globalAlpha=1;
 cx.strokeStyle='rgba(160,250,255,.4)';cx.lineWidth=4;cx.beginPath();cx.moveTo(-520,110);cx.quadraticCurveTo(-390,60,-260,100);cx.moveTo(260,100);cx.quadraticCurveTo(390,60,520,110);cx.stroke();
 cx.fillStyle='rgba(200,235,255,.4)';for(let i=0;i<60;i++){const x=((i*137+t*10)%2400)-1200,y=((i*71-t*16)%900+900)%900-450;cx.fillRect(x,y,2,2)}cx.restore();
 if(!o.close){drawShark(cx,{x:-60,y:330+Math.sin(t)*8,ang:-.08,s:2.2,t,swim:.4,...SUBL});drawCreature(cx,'turtle',-380,300,2.2,t,-.2);drawCreature(cx,'dolphin',320,280+Math.sin(t*1.3)*10,2.2,t,-.2);drawCreature(cx,'ray',-560,240,2,t,0);drawCreature(cx,'octopus',540,350,2,t,0)}}

