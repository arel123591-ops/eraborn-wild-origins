/* ================= v76 home screen: cinematic key art =================
   Higgsfield key art (a wide plate for landscape screens, a tall one for phones) brought to life in canvas: slow push-in
   and mouse parallax, a pulsing cyan beam on the temple, double-strike lightning, two layers of drifting ground fog,
   wind-driven rain and rising embers, then a legibility grade under the menu. Falls back to the painted intro while
   the image loads or if it fails. Reduced motion keeps the still plate and the fog only. */
const KART={img:{},st:{},beam:{wide:[.759,.012,.19],tall:[.352,.36,.53]},focus:{wide:[.6,.5],tall:[.42,.55]},next:4,strike:-9,raf:0};
function keyOri(){return innerHeight>innerWidth*1.1?'tall':'wide'}
function keyLoad(o){if(KART.st[o])return;KART.st[o]=1;const im=new Image();im.decoding='async';im.onload=()=>{KART.img[o]=im;KART.st[o]=2;KART.L=null;const t=document.getElementById('title');if(t&&!t.hidden)introStart()};im.onerror=()=>{KART.st[o]=3};im.src='assets/home_'+o+'.webp'}
function keyFogTex(seed){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d'),r=introRand(seed);
 for(let i=0;i<70;i++){const px=r()*1024,py=60+r()*170,rr=40+r()*120,a=.05+r()*.09;for(const dx of[-1024,0,1024]){const g=x.createRadialGradient(px+dx,py,0,px+dx,py,rr);g.addColorStop(0,`rgba(190,225,230,${a})`);g.addColorStop(1,'rgba(190,225,230,0)');x.fillStyle=g;x.fillRect(px+dx-rr,py-rr,rr*2,rr*2)}}
 x.globalCompositeOperation='destination-in';const m=x.createLinearGradient(0,0,0,256);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.35,'#000');m.addColorStop(.75,'#000');m.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=m;x.fillRect(0,0,1024,256);return c}
function keyBuild(o){const cv=document.getElementById('introCv'),dpr=Math.min(1.75,window.devicePixelRatio||1),w=Math.max(320,innerWidth),h=Math.max(320,innerHeight);cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);
 const r=introRand(4242),rain=[],emb=[];const nR=Math.min(320,Math.round(w*h/5200));for(let i=0;i<nR;i++)rain.push({x:r()*w,y:r()*h,l:10+r()*22,v:620+r()*520,a:.06+r()*.14});
 for(let i=0;i<Math.round(26+w*h/40000);i++)emb.push({x:r()*w,y:h*(.55+r()*.5),v:10+r()*26,s:.6+r()*1.5,p:r()*TAU});
 KART.L={o,w,h,dpr,rain,emb,fogA:KART.fogA||(KART.fogA=keyFogTex(11)),fogB:KART.fogB||(KART.fogB=keyFogTex(29))};document.body.classList.add('keyart')}
function keyStart(){const o=keyOri();keyLoad(o);if(KART.st[o]!==2)return false;const w=Math.max(320,innerWidth),h=Math.max(320,innerHeight);
 if(!KART.L||KART.L.o!==o||KART.L.w!==w||KART.L.h!==h)keyBuild(o);if(INTRO.raf&&INTRO.rafK!=='key'){cancelAnimationFrame(INTRO.raf);INTRO.raf=0}
 if(!INTRO.raf){INTRO.last=0;INTRO.rafK='key';INTRO.raf=requestAnimationFrame(keyFrame)}return true}
function keyFrame(ts){const ttl=document.getElementById('title');if(!ttl||ttl.hidden||document.hidden){INTRO.raf=0;return}INTRO.raf=requestAnimationFrame(keyFrame);if(ts-INTRO.last<32)return;
 const dt=Math.min(.1,(ts-(INTRO.last||ts))/1000);INTRO.last=ts;const L=KART.L,im=L&&KART.img[L.o];if(!im)return;const cv=document.getElementById('introCv'),c=cv.getContext('2d'),w=L.w,h=L.h,t=ts/1000,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 INTRO.tx+=(INTRO.mx-INTRO.tx)*Math.min(1,dt*1.6);INTRO.ty+=(INTRO.my-INTRO.ty)*Math.min(1,dt*1.6);
 c.setTransform(L.dpr,0,0,L.dpr,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
 // plate: cover-fit around the focus point, slow breathing push-in, parallax against the pointer
 const iw=im.naturalWidth,ih=im.naturalHeight,[fx,fy]=KART.focus[L.o],zoom=rm?1.04:1.05+.018*Math.sin(t*.05),s=Math.max(w/iw,h/ih)*zoom;
 let ox=w*.5-fx*iw*s-(rm?0:INTRO.tx*18),oy=h*.5-fy*ih*s-(rm?0:INTRO.ty*12);ox=Math.min(0,Math.max(w-iw*s,ox));oy=Math.min(0,Math.max(h-ih*s,oy));
 c.drawImage(im,ox,oy,iw*s,ih*s);const P=(u,v)=>[ox+u*iw*s,oy+v*ih*s];
 // lightning: a bright strike, a short gap, a weaker re-strike; the sky and the whole plate lift for a moment
 if(!rm&&t>KART.next){KART.strike=t;KART.next=t+5+Math.random()*9}const ld=t-KART.strike,fl=ld<0?0:ld<.07?1:ld<.13?.15:ld<.22?.75:ld<.6?.75*Math.exp(-(ld-.22)*9):0;
 c.globalCompositeOperation='lighter';
 if(fl>.01){const g=c.createLinearGradient(0,0,0,h*.7);g.addColorStop(0,`rgba(150,190,255,${.30*fl})`);g.addColorStop(1,'rgba(150,190,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h*.7);c.fillStyle=`rgba(90,120,150,${.10*fl})`;c.fillRect(0,0,w,h)}
 // the temple beam: core, halo and a glow where it leaves the summit
 {const[bu,b0,b1]=KART.beam[L.o],[bx,by0]=P(bu,b0),[,by1]=P(bu,b1),pu=.75+.2*Math.sin(t*2.1)+.08*Math.sin(t*13.7),bw=Math.max(10,w*.012);
  let g=c.createLinearGradient(bx-bw*3,0,bx+bw*3,0);g.addColorStop(0,'rgba(40,230,255,0)');g.addColorStop(.5,`rgba(60,240,255,${.16*pu})`);g.addColorStop(1,'rgba(40,230,255,0)');c.fillStyle=g;c.fillRect(bx-bw*3,Math.min(by0,0),bw*6,by1-Math.min(by0,0));
  g=c.createRadialGradient(bx,by1,0,bx,by1,bw*9);g.addColorStop(0,`rgba(120,250,255,${.42*pu})`);g.addColorStop(.35,`rgba(40,210,240,${.14*pu})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(bx-bw*9,by1-bw*9,bw*18,bw*18)}
 // ground fog, two layers drifting in opposite directions
 c.globalCompositeOperation='screen';for(const[tex,sp,y0,hh,a]of[[L.fogA,14,.52,.36,.55],[L.fogB,-9,.66,.4,.65]]){const th=h*hh,tw=th*4,off=((t*sp)%tw+tw)%tw;c.globalAlpha=a;for(let x=-off;x<w;x+=tw)c.drawImage(tex,x,h*y0,tw,th)}c.globalAlpha=1;
 // rain and embers
 c.globalCompositeOperation='source-over';if(!rm){c.lineWidth=1;c.strokeStyle='rgba(185,225,235,1)';const wx=-.18;for(const d of L.rain){d.y+=d.v*dt;d.x+=d.v*dt*wx;if(d.y>h){d.y=-d.l;d.x=Math.random()*w*1.2}if(d.x<-30)d.x+=w+30;c.globalAlpha=d.a*(1+fl*1.5);c.beginPath();c.moveTo(d.x,d.y);c.lineTo(d.x-d.l*wx,d.y-d.l);c.stroke()}
  c.globalCompositeOperation='lighter';for(const e of L.emb){e.y-=e.v*dt;e.x+=Math.sin(t*.8+e.p)*.35;if(e.y<h*.35){e.y=h*(1+Math.random()*.1);e.x=Math.random()*w}const k=(.5+.5*Math.sin(t*3+e.p))*clamp((e.y-h*.35)/(h*.3),0,1);c.globalAlpha=.75*k;c.fillStyle='#ffab4a';c.beginPath();c.arc(e.x,e.y,e.s,0,TAU);c.fill()}}
 // legibility grade under the menu + vignette
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 if(L.o==='wide'){const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(1,4,6,.82)');g.addColorStop(.38,'rgba(1,4,6,.5)');g.addColorStop(.62,'rgba(1,4,6,0)');c.fillStyle=g;c.fillRect(0,0,w,h)}
 else{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(1,4,6,.5)');g.addColorStop(.3,'rgba(1,4,6,.5)');g.addColorStop(.58,'rgba(1,4,6,.12)');g.addColorStop(1,'rgba(1,4,6,.4)');c.fillStyle=g;c.fillRect(0,0,w,h)}
 const v=c.createRadialGradient(w*.55,h*.5,Math.min(w,h)*.35,w*.55,h*.5,Math.max(w,h)*.78);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=v;c.fillRect(0,0,w,h)}
function introStart(){try{if(!document.getElementById('introCv'))return;let key=false;try{key=keyStart()}catch(e){console.warn('keyart',e);key=false}
 if(!key){document.body.classList.remove('keyart');introLoadPhotos();if(!INTRO.L||INTRO.w!==Math.max(320,innerWidth)||INTRO.h!==Math.max(320,innerHeight)){let ok=false;if(INTRO_PH.st===2){try{introBuildPhoto();ok=true}catch(e){console.warn('intro photo',e);INTRO_PH.st=3}}if(!ok)introBuild()}if(INTRO.raf&&INTRO.rafK==='key'){cancelAnimationFrame(INTRO.raf);INTRO.raf=0}if(!INTRO.raf){INTRO.last=0;INTRO.rafK='old';INTRO.raf=requestAnimationFrame(introFrame)}}
  if(!INTRO.seen){INTRO.seen=true;const rv=document.getElementById('introReveal'),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(rv&&!rm&&!window.__QA){rv.hidden=false;const iv=rv.querySelector('video');if(iv){try{/* v77: 4K master on large, high-density screens; 1080p elsewhere */if(!iv.dataset.q){iv.dataset.q='1';const px=Math.max(screen.width,screen.height)*(window.devicePixelRatio||1);if(px>=2500&&!MOB&&!S.set.batt&&!(navigator.deviceMemory&&navigator.deviceMemory<=4)){iv.src='assets/intro_earth_4k.mp4';iv.load()}}iv.currentTime=0;const p=iv.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}const done=()=>{if(rv.hidden)return;rv.hidden=true;if(iv)try{iv.pause();iv.removeAttribute("src");for(const source of iv.querySelectorAll("source"))source.removeAttribute("src");iv.load()}catch(e){}};rv.addEventListener('pointerdown',done,{once:true});setTimeout(done,7300)}}}catch(e){console.warn('intro',e)}}
addEventListener('resize',()=>{clearTimeout(INTRO.rz);INTRO.rz=setTimeout(()=>{INTRO.L=null;const t=document.getElementById('title');if(t&&!t.hidden)introStart()},200)});
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;INTRO.mx=(e.clientX/innerWidth-.5);INTRO.my=(e.clientY/innerHeight-.5)});
document.addEventListener('visibilitychange',()=>{const t=document.getElementById('title');if(!document.hidden&&t&&!t.hidden)introStart()});

function goTitle(){try{thermClear()}catch(_){}setTimeout(introStart,0);mode='menu';G=null;csMaybeAdopt58();$('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;showOnly('#title');{const nx=nextIdx();const profile=retClean(S.retention);
 $('#level152').innerHTML='LVL '+retLevel(profile)+'<progress max="200" value="'+(profile.xp%200)+'"></progress>';
 $('#balance152').textContent=S.scrap.toLocaleString();
 $('#chapter152').textContent=nx<0?'Campaign complete':'Chapter '+(1+Math.floor(storyPos(nx)/2))+' · '+M[nx].name;
 $('#playBtn').textContent=nx===-1?'Story mode':storyPos(nx)===0?'Start story':'Continue'}$('#saveNote').textContent=Object.keys(S.cleared).length?`Progress saved${CS.ref?'':' on this device'} · ${Object.keys(S.cleared).length} of ${M.length} missions cleared`:'Best with sound on · Plays on phone or desktop'}
function goHub(tab){$('#hub').scrollTop=0;if(tab)hubTab=tab;mode='menu';G=null;csMaybeAdopt58();$('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;$('#mg').hidden=true;showOnly('#hub');renderHub()}
function renderHub(){const el=$('#hub');
 const tabs=[['world','World Map'],['story','Story'],['missions','Training Camp'],['sniper','Sniper Ops'],['hunt','Hunting'],['arena','Arena'],['armory','Armory'],['skins','Skins'],['store','Store'],['squad','Squad'],['sanc','Sanctuary'],['intel','Intel'],['medals','Medals'],['chronicle','Chronicle'],['settings','Settings']];
 let body='';
 if(hubTab==='missions'){const nx=nextDrill222();
  body=ACTS.slice(0,4).map((a,ai)=>`<div class="act"><h3><span>LEVEL ${['I','II','III','IV'][ai]}</span>${esc(a.name)}</h3><div class="mgrid">${M.map((m,i)=>((m.chap??m.act)!==ai||i>=SN)?'':`<button class="mcard ${m.kind==='Boss'?'boss':''} ${S.cleared[m.id]?'done':''} ${i===nx?'next':''}" data-m="${i}" ${unlocked(i)?'':'disabled'}><span class="num">${i+1}</span><span class="nm">${esc(m.name)}</span><span class="st">${!unlocked(i)?'Locked':S.cleared[m.id]?'Cleared · best '+fmtT(S.best[m.id]||0):(m.kind==='Boss'?'Boss · ':'')+'Ready'}</span>${typeof starRow226==='function'?starRow226(m):''}</button>`).join('')}</div></div>`).join('');
  body=`<div class="card"><h4>${nx===-1?'Every drill cleared':'Ranger simulator'}</h4><p>Mira's simulator rebuilds Iron Fang strongholds for practice. Scrap, allies and abilities you earn here are yours to keep. The story and all other missions are on the World Map.</p></div>`+(typeof campHTML223==='function'?campHTML223():'')+body}
 else if(hubTab==='chronicle'){body=retTab()}
 else if(hubTab==='world'){body=worldTab()}
 else if(hubTab==='sniper'){body=sniperTab()}
 else if(hubTab==='hunt'){body=huntTab()}
 else if(hubTab==='story'){body=storyTab()}
 else if(hubTab==='arena'){body=arenaTab()}
 else if(hubTab==='medals'){body=medalsTab()}
 else if(hubTab==='skins'){body=workshopHTML('skins')}
 else if(hubTab==='store'||hubTab==='armory'){
  body=`<div class="grid2">${UPG.map(u=>{const l=u?(S.up[u.id]||0):0,locked=u.req&&!S.cleared[u.req]&&!(u.req==='m2'&&hasSonar()),max=l>=u.max,c=upCost(u,l);return`<div class="card"><div class="row"><h4>${esc(u.name)}</h4><div class="pips">${Array.from({length:u.max},(_,k)=>`<i class="${k<l?'on':''}"></i>`).join('')}</div></div><p>${esc(u.desc)}</p><div class="row"><span class="scrap"><i></i>${max?'MAX':c}</span>${locked?'<span class="tagpill lock">Unlocks after Mission 2</span>':`<button class="btn sm ${!max&&S.scrap>=c?'primary':''}" data-up="${u.id}" ${max||S.scrap<c?'disabled':''}>${max?'Maxed':'Upgrade'}</button>`}</div></div>`}).join('')}</div>
  <div class="grid2" style="margin-top:4px"><div class="card"><div class="row"><h4>Shock Pulse</h4><span class="tagpill ${hasSonar()?'on':'lock'}">${hasSonar()?'Online':'Clear Mission 2'}</span></div><p>Stuns every enemy in range, deals damage, and wipes enemy shots out of the air.</p></div>
  <div class="card"><div class="row"><h4>Frenzy Mode</h4><span class="tagpill ${hasFrenzy()?'on':'lock'}">${hasFrenzy()?'Online':'Clear Mission 4'}</span></div><p>Land hits to charge the meter. Then fire 2.4× faster with piercing darts for six seconds.</p></div></div>`;if(hubTab==='armory'){body+=workshopHTML();if(typeof masteryHTML205==='function')body+=masteryHTML205()}else body='<div class="eyebrow">Upgrade store · Spend scrap earned in missions</div>'+body}
 else if(hubTab==='sanc'){body=sanctuaryTab()}
 else if(hubTab==='squad'){
  body=`<p style="margin:0;color:var(--muted)">Animals and machines you free can join you. Bring one on each mission.</p><div class="grid2">${ALLIES.map(a=>{const have=S.allies.includes(a.id),eq=S.equip===a.id;const src=M.findIndex(m=>m.id===a.from);/* training c1 gives the same ally as story mission 1 */return`<div class="card ally"><canvas data-ally="${a.id}" width="168" height="168" ${have?'':'style="filter:brightness(0) opacity(.5)"'}></canvas><div class="info"><div class="row"><h4>${have?esc(a.name):'Unknown'}</h4><span class="tagpill ${eq?'on':have?'':'lock'}">${eq?'Equipped':have?esc(a.species):'Mission '+(src+1)}</span></div><p><b style="color:var(--foam)">${esc(a.perk)}.</b> ${esc(a.desc)}</p>${have?`<button class="btn sm ${eq?'':'primary'}" data-eq="${a.id}">${eq?'Unequip':'Equip'}</button>`:''}</div></div>`}).join('')}</div>`}
 else if(hubTab==='intel'){
  const ids=Object.keys(INTEL),card=id=>{const it=INTEL[id],have=S.intel.includes(id),mi=M.findIndex(m=>m.id===it.m),mm=M[mi],where=mi<SN?'Training '+(mi+1)+': '+mm.name:CONT[mm.cont].name+' · '+mm.name;return have?`<div class="card intel ${it.hist?'hist':''}"><span class="ttl">${esc(it.t)}</span><blockquote>${esc(it.b)}</blockquote></div>`:`<div class="card intel locked"><span class="ttl">${it.hist?'Sealed history file':'Encrypted file'}</span><p>${it.secret?'Hidden somewhere in':'Recovered during'} ${esc(where)}.</p></div>`};
  const st=ids.filter(k=>!INTEL[k].hist),hs=ids.filter(k=>INTEL[k].hist);
  body=`<p style="margin:0;color:var(--muted)">${S.intel.length} of ${ids.length} files recovered. Violet pods are hidden off the main route.</p><div class="act"><h3><span>STORY</span>Iron Fang files · ${st.filter(k=>S.intel.includes(k)).length}/${st.length}</h3><div class="grid2">${st.map(card).join('')}</div></div><div class="act"><h3><span>WORLD</span>History files · ${hs.filter(k=>S.intel.includes(k)).length}/${hs.length}</h3><div class="grid2">${hs.map(card).join('')}</div></div>`+lw60ArchiveHTML()+tf61ArchiveHTML()+archive190()+story66ArchiveHTML()}
 else{const st=S.set;const tg=(k,t,d)=>`<button class="toggle" role="switch" aria-checked="${!!st[k]}" data-set="${k}"><span><b>${t}</b><small>${d}</small></span><span class="sw"></span></button>`;
  const gl0=gfxLevel(),caps=[0,30,60,...(REFRESH>=85?[90]:[]),...(REFRESH>=115?[120]:[])];
  body=`<div class="setgrid"><div class="card gfxcard"><h4>Graphics quality</h4><div class="seg"><button aria-pressed="${gfxAuto()}" data-gq="-1">Auto</button>${GFX_P.map((p,i)=>`<button aria-pressed="${!gfxAuto()&&S.set.gq===i}" data-gq="${i}">${p.n}</button>`).join('')}</div><p>${gfxAuto()?'Auto picked <b>'+GFX_P[gfxRecommend()].n+'</b> for this device. ':''}${esc(GFX_P[gl0].d)} The game still lowers and restores 3D resolution on its own to keep play smooth.</p>
   ${profileCards80()}
   ${tg('stable79','Steady detail','Reduce edge shimmer and grain during turns and running.')}
   <h4 style="margin-top:10px">Frame-rate limit</h4><div class="seg">${caps.map(c=>`<button aria-pressed="${(+S.set.fcap||0)===c}" data-fcap="${c}">${c?c+' FPS':'Screen max'}</button>`).join('')}</div><p>This screen refreshes at about ${REFRESH} Hz. A lower limit saves battery and keeps the device cooler.</p>
   <div class="row"><button class="btn sm" data-gfxreset="1">Restore recommended settings</button></div></div>
   ${fxPanel70()}
   ${tg('batt','Battery saver','Caps play at 30 FPS and uses Medium graphics or lower.')}${tg('pmon','Performance monitor','For testing: frame-time graph, 1% low FPS, draw calls, triangles and memory in the corner.')}
   <div class="card"><h4>Difficulty</h4><div class="seg">${DIFF.map((d,i)=>`<button aria-pressed="${st.diff===i}" data-diff="${i}">${d.name}</button>`).join('')}</div><p>${esc(DIFF[st.diff].desc)}</p></div>
   ${tg('hq','High-detail graphics','Dynamic lighting, weather, cloud shadows and detailed ground. Turn off if the game stutters.')}${tg('voice135','Radio dialogue','Play three synthetic story lines with cinematic cards.')}${tg('cine62','Cinematic presentation','Location, timeline and mission cards; story camera polish and soundtrack transitions.')}${tg('killcam','Headshot kill cam','Slow-motion x-ray close-up after a lethal headshot.')}${tg('visual64','Enhanced visual realism','Weather-sensitive surfaces, distant water stability and regional colour; adapts to performance.')}${tg('air170','Cinematic lighting','3D haze, sun shafts, night windows and streetlights. Requires Enhanced visual realism.')}${tg('lightning220','Distant lightning','A soft light pulse and branching bolt in heavy rain. Disabled with reduced motion.')}${tg('grain','Film grain','Subtle cinematic grain over the 3D view.')}${tg('post','Cinematic 3D effects','Glow, film-style color and soft lighting in Eyes and 3rd-person views. Turn off if 3D stutters.')}${tg('photo','Photoreal world','Photographic skies, terrain, trees and a first-person weapon in Eyes and 3rd-person views. Applies from the next mission.')}${tg('fps','Show FPS','Frame rate, frame time and render resolution in the corner while you play.')}${tg('auto','Auto-fire','Shoot automatically whenever a target is in range.')}${tg('sound','Sound effects','Blaster, explosions and pickups.')}${tg('music','Music','Orchestral adventure soundtrack. Battle drums fade in during fights.')}<div class="card"><h4>Music volume</h4><div class="seg">${['Low','Medium','High','Max'].map((n,i)=>`<button aria-pressed="${(st.mvol??2)===i}" data-mvol="${i}">${n}</button>`).join('')}</div><p>Music sits under the sound effects; turn it down here without losing it.</p></div>${tg('vib','Vibration','Buzz on hits, on phones that support it.')}${tg('shake','Screen shake','Turn off if motion bothers you.')}${tg('city690','City architecture','Local windows, balconies, signs, cars and roofs in the real cities.')}${tg('pbr69','Surface detail','Relief, shine and shaded cracks on ground, rock, walls and streets. Follows the graphics level.')}${tg('clut68','Ground detail','Plants, stones and debris around you, chosen by each mission\'s climate. Follows the graphics level.')}${tg('flashLo','Reduce flashing','Dimmer, smaller muzzle flashes and softer explosion light, for players sensitive to flashing.')}${tg('cap185','Sound captions','Names important sounds and shows which side they come from.')}<div class="card"><h4>Colour help</h4><div class="seg">${['Off','Red weak','Green weak','Blue weak'].map((n,i)=>`<button aria-pressed="${(st.cb185|0)===i}" data-cb185="${i}">${n}</button>`).join('')}</div><p>Moves colours that are hard to tell apart, for colour-blind players.</p></div>
   <div class="card"><h4>Camera</h4><div class="seg">${[['top','Top-down'],['fp','First person'],['tp','Third person']].map(([k,n])=>`<button aria-pressed="${viewMode()===k}" data-view="${k}">${n}</button>`).join('')}</div><p>First person shows the battle through MerfShark's eyes. Switch any time in a mission with the view button or the V key.</p></div>
   <div class="card"><h4>Resolution</h4><div class="seg">${['Auto','Max','Ultra'].map((n,i)=>`<button aria-pressed="${resMode()===i}" data-res="${i}">${n}</button>`).join('')}</div><p>${['Recommended for phones. Scales resolution and effects to help keep play smooth.','Targets a sharper image and may lower 3D resolution under load.','Targets supersampling for smoother edges. Use it when the game runs smoothly.'][resMode()]}${G&&G.v3&&V3.r?` 3D render size: <span class="mono">${V3.r.domElement.width}×${V3.r.domElement.height}</span>.`:''}</p></div>
   <div class="card"><h4>Look sensitivity</h4><div class="seg">${['Low','Normal','High','Max'].map((n,i)=>`<button aria-pressed="${(st.sens??1)===i}" data-sens="${i}">${n}</button>`).join('')}</div><p>How fast the camera turns when you drag or move the mouse in Eyes and 3rd-person views.</p></div>
   ${tg('lefty','Left-handed controls','Puts the fire buttons on the left and the move stick on the right (touch screens).')}
   <div class="card"><h4>Controls</h4><div class="ctrlhelp">${ctrlHelp()}</div></div>${typeof padSettingsHTML==='function'?padSettingsHTML():''}
   <div class="card"><h4>Privacy</h4><p>No accounts, ads, analytics or tracking. Your progress and settings are saved on this device.${CS.ref?' When you play inside Claude, a copy is also kept in your own private Claude storage so your progress follows you to your other devices.':''}</p><details class="plog"><summary>Read the privacy policy</summary><pre>ERABORN: Wild Origins - Privacy Policy (effective 22 November 2026)

The game does not collect, store on a server, share or sell any personal data. There are no accounts, no ads, no analytics and no tracking.

Saved on this device only: your progress and settings (missions, unlocks, in-game currency, control and graphics options). They never leave the device and are removed when you uninstall the game or clear its data.

Network: the game works offline. Only if its packaged copy of the open-source three.js graphics library cannot load, it may download the same file from cdnjs.cloudflare.com or cdn.jsdelivr.net, which, like any web request, reveals your IP address and browser type to that network; nothing else is sent.

No device permissions are requested (camera, microphone, location, contacts, photos or files). The game collects no personal information from anyone, including children.

Questions: [SUPPORT EMAIL]. Full policy: privacy.html on the game's website.</pre></details></div>
   <div class="card"><h4>Reset progress</h4><p>Erases missions, scrap, upgrades, allies and intel on this device.</p><div class="row"><button class="btn sm" id="resetBtn">${resetArmed?'Tap again to erase':'Reset progress'}</button></div></div></div>`}
 const extras=document.getElementById('extras152');
 for(const item of el.querySelectorAll('.quick152 button'))extras.append(item);
 const switched=el.dataset.page!==hubTab;
 el.dataset.page=hubTab;
 el.innerHTML=`<div class="hubtop"><div><div class="eyebrow">Ranger Base · Year 2089</div><h2>${(tabs.find(x=>x[0]===hubTab)||['','Operations'])[1]}</h2></div><div class="row"><span class="scrap"><i></i>${S.scrap} scrap</span>${hasRifle()?`<span class="cash">${money(S.cash||0)}</span>`:''}<button class="btn sm ghost" data-act="title">Home</button></div></div>
  <div class="tabs" role="tablist">${tabs.map(([k,n])=>`<button class="tab" role="tab" aria-selected="${hubTab===k}" data-tab="${k}">${n}</button>`).join('')}</div>${body}`;
 const strip=el.querySelector('.tabs'),active=strip.querySelector('[aria-selected="true"]');
 if(active)strip.scrollLeft=active.offsetLeft-strip.offsetLeft-(strip.clientWidth-active.offsetWidth)/2;
 if(switched)el.scrollTop=0;
 if(hubTab==='settings'||hubTab==='missions'||hubTab==='world'){
   const extra=document.createElement('div');extra.className='row quick152';
   for(const id of hubTab==='settings'?['diffBtn','betaOpen47','open380']:['owBtn',hubTab==='world'?'trainBtn':'worldBtn','sniperBtn','arenaBtn']){
     const item=document.getElementById(id);
     if(item)extra.append(item);
   }
   strip.after(extra);
 }
 if(hubTab==='world')requestAnimationFrame(()=>worldMapFrame(performance.now()/1000));
 drawTrophies(el);try{sancDraw(el)}catch(_){}el.querySelectorAll('canvas[data-ally]').forEach(c=>{const x=hdCanvas(c,true);const a=c.dataset.ally;drawCreature(x,{kip:'turtle',ink:'panther',volt:'falcon',echo:'scoutdrone'}[a],84,84,2.6,1,0)})}
let resetArmed=false;
function ctrlHelp(){return I.touch?'Left thumb: drag to move<br>FIRE: hold to shoot, auto-aims at the nearest threat<br>DASH: quick burst, dodges all damage; in the last moment it is perfect: slow time, and the next hit counts double<br>RELOAD: again when the light is in the field: perfect, this magazine hits harder<br>JUMP: hop onto and over low rocks<br>HIDE: crouch behind cover; enemies lose track of you, firing peeks up<br>PULSE / FRENZY: special abilities<br>TOOLS: scout drone, whistle, torch, smoke, supply drop, trip mine, decoy<br>ORDER: your partner attacks, holds or comes back':'<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or arrows: move<br>Mouse: aim · Hold click or <kbd>J</kbd>: fire<br><kbd>Space</kbd>: jump · <kbd>C</kbd>: crouch / hide · <kbd>Shift</kbd>: dash (in the last moment: the next hit counts double) · <kbd>E</kbd>: shock pulse · <kbd>Q</kbd>: frenzy<br><kbd>L</kbd>: torch · <kbd>U</kbd>: scout drone · <kbd>K</kbd>: whistle · <kbd>O</kbd>: smoke · <kbd>I</kbd>: supply drop · <kbd>0</kbd>: trip mine · <kbd>.</kbd>: decoy · <kbd>F</kbd>: kick, or turn the dial of a safe · <kbd>R</kbd>: reload; again when the light is in the field: perfect · <kbd>,</kbd>: order your partner · <kbd>Esc</kbd>: pause'}
function showBrief(i){const m=M[i];showOnly('#brief');try{phPreload(m.act)}catch(e){}const wd=i>=SN;
 $('#brief').innerHTML=`<div class="sheet"><div class="eyebrow">${wd?(storyPos(i)>=0?'Story · Mission '+(storyPos(i)+1)+' · ':'')+esc(CONT[m.cont].name)+' · '+esc(m.site||ACTS[m.act].name):'Training Camp · Drill '+(i+1)+' · '+esc(ACTS[m.act].name)}</div><h2>${esc(m.name)}</h2>${wd&&m.hist?histCard(m):''}${m.id==='m1'?"<p>You wake up in a glass tank in Koko's secret lab, with no weapon. Break the glass, beat the guards with your bare hands, take their weapons and get out to the city.</p>":''}<p>${wd?'':'Simulation. '}${esc(m.brief)}</p>
 <ul class="objlist">${m.stages.map((st,si)=>(m.stages.length>1?`<li class="stg">PHASE ${si+1}</li>`:'')+st.map(o=>`<li>${esc(o.label)}${o.t==='survive'?' ('+o.n+' s)':o.n>1?' ×'+o.n:''}</li>`).join('')).join('')}</ul>
 <div class="ctrlhelp">${ctrlHelp()}</div>
 ${typeof cardHTML194==='function'?cardHTML194(m):''}<div class="row mono" style="font-size:.8rem;color:var(--muted)"><span>Difficulty: ${DIFF[S.set.diff].name}</span><span>Ally: ${S.equip?esc(ALLIES.find(a=>a.id===S.equip).name):'None'}</span><span>Reward: ${S.cleared[m.id]?Math.round(m.reward*.4)+' (replay)':m.reward} scrap</span>${typeof gradeTag204==='function'?gradeTag204(m):''}</div>
 <div class="actions"><button class="btn ghost" data-act="${wd?'world':'hub'}">Back</button><button class="btn primary" data-start="${i}">Deploy</button></div></div>`;
 $('#brief').querySelectorAll('canvas.lmprev').forEach(drawLmPreview);if(typeof briefFilm400==='function')briefFilm400(m);
 setTimeout(()=>{const b=$('#brief [data-start]');b&&b.focus({preventScroll:true})},50)}
/* fq: quick-setting key whose button keeps keyboard focus after the sheet re-renders; otherwise Resume gets focus */
function pauseGame(fq){if(mode!=='play')return;if(document.pointerLockElement)document.exitPointerLock();mode='pause';resetInput();showOnly('#pause');
 $('#pause').innerHTML=`<div class="sheet"><div class="eyebrow">Paused · ${esc(G.m.name)}</div><h2 id="pauseTtl">Holding position</h2><ul class="objlist">${G.objs.map(o=>`<li>${esc(o.label)}${o.have>=o.n?' · done':''}</li>`).join('')}</ul>
 ${G.mlog&&G.mlog.length?`<details class="plog mlog"><summary>Messages · ${G.mlog.length}</summary><ol class="mlogl">${G.mlog.slice().reverse().map(m=>`<li>${m[0]?`<b style="color:${m[0]==='HINT'?'#8eb1c7':m[0]==='WARNING'?'#ff3d6e':spkCol(m[0])}">${esc(m[0])}</b>`:''}${esc(m[1])}</li>`).join('')}</ol></details>`:''}
 ${PLOG.length?`<details class="plog"><summary>Performance log · ${PLOG.length} slow frames</summary><pre>${esc(PLOG.slice(-20).join('\n'))}</pre></details>`:''}
 ${labAllowed78()?(visual64Strength()>0?'<button class="btn sm" data-lab="open">Compare graphics</button>':'<p>Use Balanced or Detail in Settings to compare graphics.</p>'):''}
 <div class="actions"><button class="btn primary" data-act="resume">Resume</button><button class="btn" data-act="restart">Restart</button><button class="btn ghost" data-act="abort">Abort to base</button></div>
 <div class="row">${typeof photoOk183==='function'&&photoOk183()?'<button class="btn sm" data-photo="1">Photo mode</button>':''}<button class="btn sm ${S.set.sound?'':'ghost'}" data-qs="sound" aria-pressed="${!!S.set.sound}">Sound ${S.set.sound?'on':'off'}</button><button class="btn sm ${S.set.music?'':'ghost'}" data-qs="music" aria-pressed="${!!S.set.music}">Music ${S.set.music?'on':'off'}</button><button class="btn sm ${S.set.auto?'':'ghost'}" data-qs="auto" aria-pressed="${!!S.set.auto}">Auto-fire ${S.set.auto?'on':'off'}</button></div></div>`;
 setTimeout(()=>{if(mode!=='pause')return;const k=['sound','music','auto'].includes(fq)?fq:null;const b=$(k?'#pause [data-qs="'+k+'"]':'#pause [data-act="resume"]');b&&b.focus({preventScroll:true})},30)}
function resume(){if(mode!=='pause')return;labClose78();mode='play';showOnly(null);last=performance.now();A.resume();if(A.applySettings69)A.applySettings69()}
function endMission(win){if(!G||G.resultPosted)return;G.resultPosted=true;if(G.snipe)return endSnipe(win);if(G.arena)return endArena();G.payoutPosted=true;const openBefore=CORD.filter(contOpen);if(win&&G&&!G.mini&&G.dmgTaken===0)S.stats.flawless=1;const g=G;mode='over';const m=g.m,idx=g.idx;const first=!S.cleared[m.id];
 retResult(g,win,first);const diff=DIFF[S.set.diff];let lines=[],unl=[];
 const col=rewardAmount(g.scrap,diff.scrap*(win?(first?1:ECON.replayCollected):ECON.failCollected));
 if(win){const rew=Math.round((first?m.reward:m.reward*ECON.replayReward)*diff.scrap);lines=[['Mission reward'+(first?'':' (replay)'),rew],[first?'Scrap collected':'Scrap collected (replay, half)',col]];
  const cb194=typeof cardPay194==='function'?cardPay194(g,rew):0;if(cb194)lines.push(['Mission cards (+'+cardBonus194(g.cards194)+'%)',cb194]);const tot=rew+col+cb194;S.scrap+=tot;lines.push(['Total',tot]);
  S.cleared[m.id]=true;const tm=Math.round(g.t);if(!S.best[m.id]||tm<S.best[m.id])S.best[m.id]=tm;
  if(m.ally&&!S.allies.includes(m.ally)){S.allies.push(m.ally);if(!S.equip)S.equip=m.ally;const a=ALLIES.find(x=>x.id===m.ally);unl.push(`New ally: ${a.name} the ${a.species.toLowerCase()} · ${a.perk}`)}
  if(first&&m.unlock==='sonar')unl.push('New ability: Sonar Pulse');if(first&&m.unlock==='frenzy')unl.push('New ability: Frenzy Mode');
  if(first)try{window.__askReview&&window.__askReview()}catch(_){}
  if(first&&idx+1<SN)unl.push(`Unlocked: Training ${idx+2} · ${M[idx+1].name}`);
  if(first&&idx>=SN){const ms=contMissions(m.cont),k=ms.indexOf(idx);if(k+1<ms.length)unl.push(`Unlocked: ${M[ms[k+1]].name} · ${M[ms[k+1]].site}`)}
  for(const c of CORD)if(contOpen(c)&&!openBefore.includes(c))unl.push(`New continent unlocked: ${CONT[c].name}`);
  if(first&&m.secret===undefined&&false){}
  try{for(const sk of skinsNew())unl.push('New weapon finish: '+sk.name+' · equip it in the Armory')}catch(_){}try{for(const sk of hskinsNew())unl.push('New hero skin: '+sk.name+' · equip it in the Armory')}catch(_){}
  try{const can=WMOD_W.some(k=>{const mm=wmS()[k]||{};return WMOD.some(u=>(mm[u.id]||0)<u.max&&S.scrap>=u.cost[mm[u.id]||0])});if(can)unl.push('Weapon mod affordable · visit the Armory workshop')}catch(_){}
 }else{S.scrap+=col;lines=[['Scrap recovered (half)',col]]}
 story66Commit(g,win);g.story66Saved=persist();
 $('#hud').hidden=true;$('#touch').hidden=true;$('#snipeTouch').hidden=true;showOnly('#debrief');
 const fin=win&&storyPos(idx)===STORY222.length-1,wfin=win&&m.worldFinal;const wNext=idx>=SN?(()=>{const ms=contMissions(m.cont),k=ms.indexOf(idx);return k+1<ms.length?ms[k+1]:-1})():-1;
 $('#debrief').innerHTML=`<div class="sheet"><div class="eyebrow">${esc(m.name)} · ${fmtT(g.t)}</div><h2 class="${win?'good':'bad'}">${fin?'The storm is over':wfin?'The world is safe':win?(idx<SN?'Training complete':'Mission complete'):'Signal lost'}</h2>
 ${fin?`<div class="dialog"><div><b style="color:#ffd27a">LENA</b>Shutdown code accepted. The Thunderhead is offline.</div><div><b style="color:#3ff0ff">MERFSHARK</b>Lena... we did it.</div><div style="color:var(--muted)">Commander Vex is in custody, but Koko the Fox got away. Iron Fang's teams are looting history on every continent. The World Map is open.</div></div>`:wfin?`<div class="dialog"><div><b style="color:#ffd27a">LENA</b>Every continent is safe, Fang. And now you know their history too.</div><div><b style="color:#6fd18a">MIRA</b>World tour complete. Come home, hero.</div></div>`:win?'':`<p>MerfShark's armor gave out. Upgrade at the Armory, bring an ally, or try Recruit difficulty in Settings.</p>`}
 ${typeof grade204==='function'?grade204(g,win):''}${story66Debrief(g,win)}<div class="ledger">${lines.map(([k,v],i)=>`<span class="${i===lines.length-1&&win?'tot':''}">${esc(k)}</span><span class="v ${i===lines.length-1&&win?'tot':''}">+${v}</span>`).join('')}<span>Intel found</span><span class="v">${g.intelFound.length}</span><span>Hostiles neutralized</span><span class="v">${g.kills}</span></div>
 ${unl.map(u=>`<div class="unlock">${esc(u)}</div>`).join('')}
 <div class="actions">${win?(fin?`<button class="btn" data-act="world">World map</button><button class="btn primary" data-ending="1">Watch the ending</button>`:idx>=SN?(wNext>=0?`<button class="btn" data-act="world">World map</button><button class="btn primary" data-next="${wNext}">Next mission</button>`:`<button class="btn primary" data-act="world">World map</button>`):idx+1<SN?`<button class="btn" data-act="hub">Training Camp</button><button class="btn primary" data-next="${idx+1}">Next drill</button>`:`<button class="btn" data-act="hub">Training Camp</button><button class="btn primary" data-act="world">World map</button>`):`<button class="btn" data-act="${idx<SN?'hub':'world'}">${idx<SN?'Training Camp':'World map'}</button><button class="btn primary" data-start="${idx}">Retry</button>`}</div></div>`;
 setTimeout(()=>{const b=$('#debrief .btn.primary');b&&b.focus({preventScroll:true})},50)}

document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;A.init();A.resume();
 if(b.id!=='resetBtn')resetArmed=false;
 const d=b.dataset;
 if(b.id==='cutSkip'){skipCut();return}
 if(b.id==='mgPause'){pauseGame();return}
 if(d.part&&G&&G.mini==='build'){G.sel=G.sel===d.part?null:d.part;A.sfx('ui');renderTray();mgMsg(G.sel?'Now tap the glowing '+PARTS.find(p=>p.id===G.sel).name.toLowerCase()+' slot.':'Pick a part from the tray.',3);return}
 if(d.sys!==undefined){sysPress(+d.sys);return}
 if(d.mk)return;
 if(d.enter){A.sfx('ui');goHub(d.enter);return}
 if(b.id==='baseBtn'){A.sfx('ui');goHub('world');return}
 if(d.story){storyStart();return}
 if(d.cut){playCut([d.cut],()=>goHub('story'));return}
 if(d.ending){storyGo(-1);return}
 if(d.sens!==undefined){S.set.sens=clamp(+d.sens||0,0,3);persist();A.sfx('ui');renderHub();return}if(d.mvol!==undefined){S.set.mvol=clamp(Math.round(+d.mvol||0),0,3);persist();A.trkT=0;A.applySettings69();A.sfx('ui');renderHub();return}
 if(d.profile80!==undefined){profile80(+d.profile80);A.sfx('ui');renderHub();return}
 if(d.lab){if(d.lab==='open')labOpen78();else if(d.lab==='clock')cycle170();else if(d.lab==='back')labClose78();else labSelect78(+d.lab);return}
 if(d.gq!==undefined){gfxApply(+d.gq<0?-1:+d.gq);A.sfx('ui');renderHub();return}
 if(d.fcap!==undefined){S.set.fcap=+d.fcap||0;FCAP_T=0;persist();A.sfx('ui');renderHub();return}
 if(d.gfxreset){S.set.air170=true;S.set.stable79=true;S.set.visual64=true;S.set.fcap=0;S.set.batt=false;gfxApply(-1);A.sfx('ui');renderHub();return}
 if(d.res!==undefined){S.set.gq=9;S.set.res=+d.res;RSMAX=4;FXLOW=false;perfHi=perfLo=perfT=0;resize();persist();A.sfx('ui');renderHub();return}
 if(d.cont){wSel=d.cont;A.sfx('ui');renderHub();return}
 if(d.act==='world'){A.sfx('ui');goHub('world');return}
 if(b.id==='worldBtn'){A.sfx('ui');pickDiff(()=>goHub('world'));return}
 if(b.id==='playBtn'){A.sfx('ui');pickDiff(storyStart);return}  if(b.id==='diffBtn'){A.sfx('ui');pickDiff(()=>{},true);return}
 if(b.id==='playBtnOld'){A.sfx('ui');const nx=nextIdx();if(Object.keys(S.cleared).length===0){showBrief(0)}else goHub('missions');return}
 if(b.id==='howBtn'){goHub('settings');return}
 if(b.id==='arenaBtn'){A.sfx('ui');pickDiff(()=>goHub('arena'));return}
 if(b.id==='sniperBtn'){A.sfx('ui');pickDiff(()=>goHub('sniper'));return}
 if(b.id==='pauseBtn'){pauseGame();return}
 if(b.id==='viewBtn'){cycleView();return}
 if(d.view){setView(d.view);A.sfx('ui');renderHub();return}
 if(b.id==='resetBtn'){if(!resetArmed){resetArmed=true;renderHub();return}S=JSON.parse(JSON.stringify(DEF));persist();resetArmed=false;A.setMusic();renderHub();return}
 if(d.retskill){if(retSkill(S.retention,d.retskill))persist();renderHub();return}
 if(d.retsecret!==undefined){const i=Number(d.retsecret);if(Number.isInteger(i)&&M[i]?.secret&&unlocked(i))flyThen(i,()=>launchMission151(i));return}
 if(d.tab){hubTab=d.tab;A.sfx('ui');renderHub();return}
 if(d.m!==undefined){A.sfx('ui');showBrief(+d.m);return}
 if(d.start!==undefined){const si=+d.start;flyThen(si,()=>launchMission151(si));return}
 if(d.next!==undefined){if(storyPos(+d.next)>=0)storyGo(+d.next);else showBrief(+d.next);return}
 if(wmClick(d))return;
 if(d.up){const u=UPG.find(x=>x.id===d.up),l=u?(S.up[u.id]||0):0,c=u?upCost(u,l):Infinity;if(u&&l<u.max&&S.scrap>=c){S.scrap-=c;S.up[u.id]=l+1;persist();A.sfx('buy')}renderHub();return}
 if(d.eq){S.equip=S.equip===d.eq?null:d.eq;persist();A.sfx('ui');renderHub();return}
 if(d.diff!==undefined){S.set.diff=+d.diff;persist();renderHub();return}
 if(d.cb185!==undefined){S.set.cb185=clamp(+d.cb185|0,0,3);persist();access185();A.sfx('ui');renderHub();return}
 if(d.set){S.set[d.set]=!S.set[d.set];if(['hq','post','grain'].includes(d.set))S.set.gq=9;if(d.set==='batt')gfxApply(S.set.gq);if(d.set==='hq'&&S.set.hq&&FXLOW){FXLOW=false;resize()}persist();if(d.set==='music'||d.set==='sound')A.applySettings69();A.sfx('ui');renderHub();return}
 if(d.qs){S.set[d.qs]=!S.set[d.qs];persist();A.applySettings69();mode='play';pauseGame(d.qs);return}
 if(d.act==='title'){goTitle();return}
 if(d.act==='hub'){goHub('missions');return}
 if(d.act==='hub-sniper'){goHub('sniper');return}
 if(d.act==='hub-hunt'){goHub('hunt');return}
 if(d.act==='hub-arena'){goHub('arena');return}
 if(d.arena){if(d.arena==='200')startOp200();else if(d.arena==='ladder')startLadder214();else if(d.arena==='hold')startHold233();else if(d.arena==='flags')startFlags244();else if(d.arena==='arms')startArms264();else if(d.arena==='one')startOne274();else if(d.arena==='road')begin280();else if(d.arena==='cart')startCart254();else startArena();return}
 if(d.hz!==undefined){A.sfx('ui');showHuntBrief(+d.hz);return}
 if(d.hstart!==undefined){startHunt(+d.hstart);return}
 if(d.permit!==undefined){const z=HZ[+d.permit];if(z&&(S.cash||0)>=z.permit&&!S.permits[z.id]){S.cash-=z.permit;S.permits[z.id]=true;persist();A.sfx('buy')}renderHub();return}
 if(d.gun){const u=GUN.find(x=>x.id===d.gun),l=u?gl(u.id):0;if(u&&l<u.cost.length&&(S.cash||0)>=u.cost[l]){S.cash-=u.cost[l];S.gun[u.id]=l+1;persist();A.sfx('buy')}renderHub();return}
 if(d.exch){const X=ECON.exchange;if((S.cash||0)>=X.cash){S.cash-=X.cash;S.scrap+=X.scrap;persist();A.sfx('buy')}renderHub();return}
 if(d.sm!==undefined){A.sfx('ui');showSnipeBrief(+d.sm);return}
 if(d.sstart!==undefined){startSnipe(+d.sstart);return}
 if(d.snext!==undefined){showSnipeBrief(+d.snext);return}
 if(d.act==='resume'){resume();return}
 if(d.act==='restart'){if(G.camp){restart223();return}if(G.op200)startOp200();else if(G.lad214)startLadder214();else if(G.hold233)startHold233();else if(G.flags244)startFlags244();else if(G.arms264)startArms264();else if(G.one274)startOne274();else if(G.cart254)startCart254();else if(G.arena)startArena();else if(G.hunt)startHunt(G.idx);else if(G.snipe)startSnipe(G.idx);else launchMission151(G.idx);return}
 if(d.act==='abort'){const g=G;goHub(!g?'world':g.camp?'missions':g.arena?'arena':g.snipe?'sniper':g.hunt?'hunt':g.idx<SN?'missions':'world');return}
});

