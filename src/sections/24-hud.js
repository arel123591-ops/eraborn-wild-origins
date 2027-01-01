/* ================= HUD ================= */
let hudCache={};
function setT(id,v){if(hudCache[id]!==v){hudCache[id]=v;$(id).textContent=v}}
function updHUD(){{const on=!!(G&&G.fv&&!G.fv.done);if(document.body.classList.contains('fvon')!==on)document.body.classList.toggle('fvon',on)}const g=G;if(!g)return;const P=g.P;if(typeof hud170==='function')guard('hud170',()=>hud170(g));if(typeof hudGun180==='function')guard('hudGun180',()=>hudGun180(g));guard('crimeHud',()=>crimeHud(g));lootHud152(g);
 combatGuide101(g);const time61=timeGuide101(g,tf61HudText(g));if(hudCache.time61!==time61){hudCache.time61=time61;const el=$('#time61');el.textContent=time61;el.hidden=!time61}
 const st66=story66Hud(g);if(hudCache.story66!==st66){hudCache.story66=st66;const el=$('#story66');el.textContent=st66;el.hidden=!st66}
 const lw=g.contact108>g.t?'Dash · Stagger':g.rooms190?.line||cover108(g)||g.district121?.line||lw60Hud(g);if(hudCache.lw60!==lw){hudCache.lw60=lw;const el=$('#living60');el.textContent=lw;el.hidden=!lw;
  const room=g.rooms190,active=room?.near&&lw===room.line;
  el.classList.toggle('scan191',!!active);
  if(active){
   el.style.setProperty('--ink191',room.near.d.dead65?'#76eaff':'#ffcf73');
   el.style.setProperty('--fill191',Math.floor(100*progress191(room))+'%')
  }
 }
 const hp=Math.ceil(P.hp);setT('#hpNum',String(hp));
 const h3=!!g.v3&&!g.snipe;if(hudCache.h3!==h3){hudCache.h3=h3;$('#hud').classList.toggle('h3d',h3);$('#hud').classList.toggle('tch',!!I.touch);for(const id of['#h3mis','#h3hp','#h3am'])$(id).hidden=!h3;if(h3)$('#h3misN').textContent=(g.m&&g.m.name||'').toUpperCase()}
 {const wb=!g.snipe&&P.hp>0;if(hudCache.wbv!==wb){hudCache.wbv=wb;$('#wbar').hidden=!wb}const wk=P.weapon+'|'+hasRifle()+'|'+I.touch+'|'+(g.v3&&g.L.anchors?g.L.anchors.length:0)+'|'+WORDER.filter(wpnHave).map(k=>ammoTot(P,k)>0?1:0).join('');if(wb&&hudCache.wbar!==wk){hudCache.wbar=wk;hudCache.wam=null;$('#wbar').innerHTML=wbarHTML(P)}if(wb){const w=curW(P),mg=wpnMag(P);const at=P.reloadT>0?'RELOAD':w.mag?(P.frenzy>0?'∞':mg+' | '+wpnRes(P,P.weapon)):'∞';{const fl=P.ammoFlash>0;if(hudCache.afl!==fl){hudCache.afl=fl;const on=$('#wbar .ws.on');if(on)on.classList.toggle('flash',fl);$('#h3am').classList.toggle('flash',fl)}}if(hudCache.wam!==at){hudCache.wam=at;const el=$('#wbar .ws.on');if(el){let em=el.querySelector('em');if(!em){em=document.createElement('em');el.appendChild(em)}em.textContent=at}}}}
 if(I.touch&&!g.snipe)guard('tReload',()=>tReloadHud(g,P));
 hud260(g,h3);if(h3){setT('#h3hpN',String(hp));const hr=Math.max(0,P.hp/P.max).toFixed(3);if(hudCache.h3r!==hr){hudCache.h3r=hr;$('#h3hpF').style.transform=`scaleX(${hr})`;$('#h3hp').classList.toggle('low',P.hp/P.max<.3)}const w=curW(P),mg=wpnMag(P),rl=P.reloadT>0,inf=!w.mag||P.frenzy>0;setT('#h3amN',inf?'∞':rl?'—':String(mg));setT('#h3amM',inf?'':'/ '+wpnRes(P,P.weapon));setT('#h3amL',rl?'RELOADING…':P.frenzy>0?'FRENZY':w.name);}
 const r=(P.hp/P.max).toFixed(3);if(hudCache.hp!==r){hudCache.hp=r;$('#hpFill').style.transform=`scaleX(${r})`;$('#hpTrack').classList.toggle('low',P.hp/P.max<.3)}
 setT('#scrapHud',g.scrap+' SCRAP');
 const sp=ally('kip');if(hudCache.kip!==sp){hudCache.kip=sp;$('#shellPip').hidden=!sp}if(sp){const on=P.shield>0;if(hudCache.sh!==on){hudCache.sh=on;$('#shellPip').classList.toggle('off',!on)}}
 const fz=hasFrenzy();const sn=!!g.snipe;$('#frzHud').hidden=!fz||I.touch||sn;if(hudCache.sn!==sn){hudCache.sn=sn;$('#ammoHud').hidden=!sn}if(sn)setT('#ammoHud','ROUNDS '+g.ammo+(g.reload>0?' · CHAMBERING':''));const wp=!sn&&P.weapon==='sniper';const cb=(!g.snipe&&g.combo>=2)?g.combo:0;if(hudCache.cb!==cb){hudCache.cb=cb;$('#combo').hidden=!cb;if(cb){$('#comboN').textContent='×'+cb;const m=comboMult(g);$('#comboM').textContent=m>1?'STREAK · SCRAP ×'+m:'STREAK';const el=$('#combo');el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}}if(cb){const r=clamp(g.comboT/2.6,0,1).toFixed(2);if(hudCache.cbr!==r){hudCache.cbr=r;$('#comboBar').style.transform=`scaleX(${r})`}}
 const pws=P.pw?Object.keys(P.pw).map(k=>PW[k].name.split(' ')[0]+' '+Math.ceil(P.pw[k])).join(' · '):'';if(hudCache.pws!==pws){hudCache.pws=pws;$('#pwHud').hidden=!pws;$('#pwHud').textContent=pws}
 if(hudCache.wp!==wp){hudCache.wp=wp;$('#wpnHud').hidden=!wp||I.touch;$('#tSnipe').classList.toggle('on',wp)}if(wp)setT('#wpnHud','RIFLE [R]');if(fz&&!I.touch)setT('#frzHud',P.frenzy>0?'FRENZY!':('FRENZY '+Math.floor(P.meter)+'%'+(P.meter>=100?' [Q]':'')));
 const ol=g.objs.map(o=>{let s=o.label||'';if(o.t==='footvolley')s=fvLabel(g);if(o.t==='wave')s=g.waveBreak>0?(g.wave?'Next wave in ':'Starting in ')+Math.ceil(g.waveBreak)+'s':'Wave '+g.wave+' · '+g.arenaLeft+' left';else if(o.t==='hunt')s=money(g.cash)+' earned · '+fmtT(Math.max(0,g.huntT))+' left';else if(o.t==='survive')s+=' '+fmtT(Math.max(0,g.survT));else if(o.n>1)s+=' '+o.have+'/'+o.n;return(o.have>=o.n?'1':'0')+s}).join('|');
 if(hudCache.obj!==ol){hudCache.obj=ol;$('#objs').innerHTML=ol.split('|').map(s=>`<li class="${s[0]==='1'?'done':''}">${esc(s.slice(1))}</li>`).join('')}
 const b=g.boss;const showB=!!(b&&!b.dead&&b.intro<=0);if(hudCache.bb!==showB){hudCache.bb=showB;$('#bossbar').hidden=!showB;$('#hud').classList.toggle('hasboss',showB);if(showB)$('#bossName').textContent=b.bname||ET[b.type].boss}
 const cue59=showB?(ai63BossCue(g,b)||bossCue59(b)):'';if(hudCache.cue59!==cue59){hudCache.cue59=cue59;const el=$('#bossCue59');el.textContent=cue59;el.hidden=!cue59}
 if(showB){const br=(b.hp/b.max).toFixed(3);if(hudCache.br!==br){hudCache.br=br;$('#bossFill').style.transform=`scaleX(${Math.max(0,br)})`}const sh=b.type==='crown'&&b.st==='shielded'||!!b.cloak;if(hudCache.bsh!==sh){hudCache.bsh=sh;$('#bossTrack').classList.toggle('shielded',sh)}}
 const rc=g.radioCur;const rk=rc?rc[0]+rc[1]:'';if(hudCache.rk!==rk){hudCache.rk=rk;$('#radio').hidden=!rc;if(rc){const c=spkCol(rc[0]);$('#rSpk').textContent=rc[0];$('#rSpk').style.color=c;$('#radio').style.setProperty('--c',c);$('#rTxt').textContent=rc[1];mlogAdd(g,rc[0],rc[1])}}{const fd=!!rc&&g.radioT<.3;if(hudCache.rfd!==fd){hudCache.rfd=fd;$('#radio').classList.toggle('fade',fd)}}
 railBanner(g);
 const hn=g.placeHintT>0&&g.placeHint?g.placeHint:g.hintT>0&&g.m.tut?g.snipe?(I.touch?'Drag to aim · Hold STEADY · Tap FIRE':'Mouse to aim · Hold Shift to steady · Click to fire'):(I.touch?'Drag the left side to move · Hold FIRE to shoot':'WASD to move · Mouse to aim · Hold click to shoot · Space jump · C hide · Shift dash'):'';if(hudCache.hn!==hn){hudCache.hn=hn;$('#hint').hidden=!hn;$('#hint').textContent=hn;if(hn)mlogAdd(g,'HINT',hn)}railTick(g);
 {const sv=P.crouchOn&&P.hp>0&&!g.snipe?(P.seen?'SPOTTED':P.peekT>0?'PEEKING':'HIDDEN'):'';if(hudCache.stn!==sv){hudCache.stn=sv;const el=$('#stance');el.hidden=!sv;el.textContent=sv;el.className=sv==='HIDDEN'?'hid':sv==='SPOTTED'?'spot':''}}
 {g.hkT=(g.hkT||0)-1;if(g.hkT<=0){g.hkT=12;const rd=!!(g.v3&&g.L.anchors&&g.L.anchors.length&&hookPick(g,P));if(hudCache.hk!==rd){hudCache.hk=rd;const sl=document.querySelector('#wbar .ws.tool');if(sl)sl.classList.toggle('rdy',rd);$('#tHook').hidden=!(rd&&I.touch)}}}
 {const dv=!!(I.touch&&diveOK(g));if(hudCache.dv!==dv){hudCache.dv=dv;$('#tDive').hidden=!dv}}if(I.touch){setCd('#tDash',P.dashCd/P.st.dashCd);if(diveOK(g))setCd('#tDive',(P.diveCd||0)/6);setCd('#tSonar',P.sonarCd/P.st.sonarCd);const fr=P.frenzy>0?P.frenzy/6:1-P.meter/100;setCd('#tFrenzy',fr);const rd=P.meter>=100;if(hudCache.frd!==rd){hudCache.frd=rd;$('#tFrenzy').classList.toggle('ready',rd)}}}
function setCd(id,v){v=clamp(v,0,1).toFixed(2);if(hudCache[id]!==v){hudCache[id]=v;$(id).style.setProperty('--cd',v)}}
/* v66 (6/6) message rail: at most 2 compact lines (radio > toast > status > hint), auto-dismissed; boss WARNING stays centre; READY/CLIMBING are a tiny chip; all lines go to the pause-menu log */
const CHIPRX=/ READY$|^CLIMBING|^GRAPPLE$|^NO ANCHOR|^NOTHING TO HOOK/;let railTst=null,railLT=0;
function mlogAdd(g,k,t){if(!g||!t)return;const L=g.mlog||(g.mlog=[]);const l=L[L.length-1];if(l&&l[0]===k&&l[1]===t)return;L.push([k,t]);if(L.length>40)L.shift()}
function railToast(t){railTst={a:t[0],b:t[1],g:G,until:(G.t||0)+2.4};mlogAdd(G,'',t[0]+' · '+t[1])}
function railBanner(g){const bn=g.bannerT>0?g.banner:'',now=g.t||0;
 if(hudCache.bnRaw!==bn){hudCache.bnRaw=bn;hudCache.bnAt=now;if(bn){const boss=!!(g.boss&&bn===(g.boss.bname||ET[g.boss.type].boss));hudCache.bnK=boss?'boss':CHIPRX.test(bn)?'chip':'st';if(hudCache.bnK!=='chip')mlogAdd(g,boss?'WARNING':'',bn)}}
 const k=bn?hudCache.bnK:'',age=now-hudCache.bnAt,cap=k==='boss'?1.6:k==='st'?2.2:1,on=age<cap;
 const ban=k==='boss'&&on?bn:'',st=k==='st'&&on?bn:'',ch=k==='chip'&&on?bn:'';
 if(hudCache.ban!==ban){hudCache.ban=ban;$('#banner').hidden=!ban;if(ban)$('#banner').innerHTML='<small>WARNING</small>'+esc(ban)}
 if(hudCache.st!==st){hudCache.st=st;$('#status').hidden=!st;if(st)$('#status').textContent=st}
 if(hudCache.ch!==ch){hudCache.ch=ch;$('#chip').hidden=!ch;if(ch)$('#chip').textContent=ch}}
function railTick(g){const now=performance.now();if(railTst&&(railTst.g!==g||(g.t||0)>=railTst.until))railTst=null;const tk=railTst?railTst.a+'|'+railTst.b:'';
 if(hudCache.tk!==tk){hudCache.tk=tk;const el=$('#rToast');el.hidden=!tk;if(tk)el.innerHTML=`<b>${esc(railTst.a)}</b>${esc(railTst.b)}`}
 const ids=['#radio','#rToast','#status','#hint'],vk=ids.map(id=>$(id).hidden?0:1).join('');
 if(hudCache.rvk!==vk){hudCache.rvk=vk;let n=0;for(const id of ids){const e=$(id);const show=!e.hidden&&n<2;if(!e.hidden)n++;e.classList.toggle('cut',!e.hidden&&!show)}}
 if(now-railLT>300||hudCache.rlay!==1){railLT=now;hudCache.rlay=1;guard('railLayout',()=>railLayout(g))}}
function railLayout(g){const rail=$('#rail'),hud=$('#hud'),W=innerWidth,Hh=innerHeight;
 const R=e=>{if(!e||e.hidden||e.offsetParent===null)return null;const r=e.getBoundingClientRect();return r.width&&r.height?r:null};
 const bot=!!I.touch&&Hh<=440&&W>=Hh*4/3;hud.classList.toggle('railbot',bot);
 /* phones: objectives sit below a top weapon bar instead of under it */
 const ob=$('#objs'),mi=$('#h3mis');ob.style.marginTop='';mi.style.visibility='';const wb=R($('#wbar'));
 if(wb&&wb.top<Hh/2){const o=R(ob);if(o&&o.left<wb.right&&o.right>wb.left&&o.top<wb.bottom+4)ob.style.marginTop=(2+wb.bottom+4-o.top)+'px';const m=R(mi);if(m&&m.left<wb.right&&m.right>wb.left&&m.top<wb.bottom&&m.bottom>wb.top)mi.style.visibility='hidden'}
 if(bot){let L=8,Rt=W-8;for(const e of document.querySelectorAll('#touch .tb,#stick,#h3hp,#h3am')){const r=R(e);if(!r||r.bottom<Hh*.5)continue;if((r.left+r.right)/2<W/2)L=Math.max(L,r.right+8);else Rt=Math.min(Rt,r.left-8)}
  rail.style.top='';rail.style.left=L+'px';rail.style.width=Math.max(180,Rt-L)+'px';rail.style.maxHeight=Math.max(36,Hh/2-52)+'px';return}
 rail.style.left='';rail.style.width='';rail.style.top='';const rr=rail.getBoundingClientRect(),hr=R(document.querySelector('#hud .hudrow'));let top=hr?hr.top:12;
 const obs=[...document.querySelectorAll('#bossbar,#wbar,#hud .vitals,#viewBtn,#pauseBtn')].map(R).filter(Boolean);
 const pb=R($('#pauseBtn'));if(pb&&!g.snipe){const cx=pb.right-56,cy=pb.bottom+70;obs.push({left:cx-62,right:cx+62,top:cy-62,bottom:cy+74})}
 for(const r of obs)if(r.left<rr.right&&r.right>rr.left&&r.top<Hh/2)top=Math.max(top,r.bottom+6);
 rail.style.top=top+'px';rail.style.maxHeight=Math.max(36,Hh/2-46-top)+'px'}
function spkCol(s){return{ARI:'#ff8a1f',MIRA:'#3ff0ff',KOKO:'#ff7a1f',LENA:'#ffd27a',CONTROL:'#3ff0ff',MERFSHARK:'#ff8a1f',VEX:'#ff3d6e',KRAGG:'#ff4a2a','TOLL KING':'#ffcf40','CINDER REGENT':'#ff6a2a','OXYGEN BARON':'#7fe6ff',ASURA:'#ff5a3a',AUCTIONEER:'#e8d6a8',KIP:'#6fd18a',INK:'#c77dff',VOLT:'#ffd84a',ECHO:'#7fc8ff','INTEL RECOVERED':'#ffd84a','SECRET INTEL':'#c77dff'}[s]||'#e6f5ff'}
function refreshTouchButtons(){$('#tSonar').hidden=!hasSonar();$('#tFrenzy').hidden=!hasFrenzy();$('#tSnipe').hidden=!hasRifle()}
function toggleRifle(){const g=G;if(!g||g.snipe||mode!=='play'||!hasRifle())return;const P=g.P;if(P.weapon==='sniper')selectWeapon(P.prevW||'darts');else{P.prevW=P.weapon;selectWeapon('sniper')}}

