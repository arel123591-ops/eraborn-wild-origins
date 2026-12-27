/* ================= 68.0 urban districts =================
   One table says what every level is. Protected levels (history, Amazon, landmarks, and anything not classified) never enter the
   urban conversion or the new graphics; only the eight fictional story missions c1..c8 do. The city itself is built by the existing
   block generator (urbSetup / v3City): this section adds districts, yards, street furniture and collision for them. */
const ENV700_BASE={
 amazon:{environmentType:'amazon',protected:true,urbanConversion:false,advancedGraphics:false},
 historical:{environmentType:'historical',protected:true,urbanConversion:false,advancedGraphics:false},
 uncertain:{environmentType:'uncertain',protected:true,urbanConversion:false,advancedGraphics:false},
 urban:{environmentType:'urban',protected:false,urbanConversion:true,advancedGraphics:true}};
/* everything else: real sites are historical; unknown ids (arena, hunts, Sniper Ops, future levels) are protected as uncertain */
const ENV700_ID={sa1:'amazon',sa4:'amazon',c1:'urban',c2:'urban',c3:'urban',c4:'urban',c5:'urban',c6:'urban',c7:'urban',c8:'urban'};
function env700(m){if(!m)return ENV700_BASE.uncertain;const k=ENV700_ID[m.id];if(k)return ENV700_BASE[k];return m.site&&(m.lm||m.hist)&&!/^s\d/.test(m.id||'')?ENV700_BASE.historical:ENV700_BASE.uncertain}
function urban700(g){return!!(g&&g.m&&!g.demo&&!g.snipe&&!g.mini&&!g.arena&&g.L&&g.L.urb&&g.L.urb.st.d7&&env700(g.m).advancedGraphics)}

/* districts: city style + size + what stands in the open yard + colour grade (lift, gamma, gain, contrast, saturation), haze and bloom */
const G700=(lift,gamma,gain,con,sat,o)=>Object.assign({lift,gamma,gain,con,sat,shaft:.6,haze:1,wet:0,bloom:.34},o||{});
const D700={
 c1:{act:'Old Quarter',from:'Pripyat',sky:'country',w:3000,h:2300,cols:3,rows:2,yard:[1,1],kind:'court',st:{fac:['brick','plaster','concrete'],fl:[2,4],shop:.5,cars:1,balc:1,roof:.35,d7trees:'oak',pal:['#c9b79c','#bfae96','#a98f78','#d2c6b0','#9f9486','#b7a58c']},
  grade:G700([.006,.004,.0],[1,1,.99],[1.05,1.01,.95],1.06,1.04,{shaft:.9,wet:.34})},
 c2:{act:'Geyser Works',from:'Pripyat',sky:'alpine',w:2700,h:2300,cols:3,rows:3,street:300,plaza:[1,1],kind:'works',st:{fac:['brick','concrete','brick'],fl:[1,2],shop:.1,cars:0,pal:['#a77c62','#9b8c7c','#b08a6c','#8f8a82']},
  grade:G700([.0,.004,.012],[1,1,1],[.98,1,1.05],1.1,.92,{shaft:.8,wet:.4})},
 c3:{act:'Canyon Row',from:'Kolmanskop',sky:'canyon',gtx:'redsand',w:3000,h:2300,cols:3,rows:2,yard:[1,0],kind:'market',st:{fac:['plaster','plaster','brick'],fl:[1,2],shop:.7,cars:1,balc:1,roof:.2,pal:['#e2b98c','#d9a273','#ecd0a6','#c98a62','#e8c79c','#cfa27c']},
  grade:G700([.012,.004,-.004],[1.02,1.01,1],[1.04,1.0,.95],1.07,.96,{shaft:1,haze:1.1})},
 c4:{act:'Relay Yards',from:'Kolmanskop',sky:'dunes',gtx:'redsand',w:3100,h:2400,cols:3,rows:2,yard:[1,1],kind:'site',st:{fac:['concrete','brick','concrete'],fl:[1,3],shop:.15,cars:1,pal:['#b9a68c','#a8937c','#c2b39b','#9a8470']},
  grade:G700([.004,.006,.012],[1,1,1],[1.04,1.0,.95],1.12,.9,{shaft:.95,haze:1.25,elev:1})},
 c5:{act:'Checkpoint Nine',from:'Antarctic Ice',sky:'arctic',gtx:'snow',w:3100,h:2400,cols:3,rows:2,yard:[1,0],kind:'camp',st:{fac:['concrete','concrete','brick'],fl:[2,4],shop:.15,cars:1,snow:1,pal:['#aab0b4','#9aa2a8','#b8b8b4','#8e969c']},
  grade:G700([.0,.006,.016],[1,1,1.01],[.97,1,1.06],1.08,.84,{shaft:.7,haze:1.1})},
 c6:{act:'White Square',from:'Polar Night',sky:'aurora',gtx:'snow',w:2700,h:2300,cols:3,rows:3,street:300,plaza:[1,1],kind:'square',st:{fac:['brick','plaster','marble'],fl:[2,4],shop:.5,cars:0,balc:1,snow:1,night:1,pal:['#a8a4a0','#b9aea0','#8f98a4','#c4bcae']},
  grade:G700([.0,.006,.022],[1.3,1.28,1.3],[1.16,1.13,1.18],1.08,1.0,{shaft:0,bloom:.62})},
 c7:{act:'Neon Mile',from:3,sky:'storm',gtx:'ash',w:3100,h:2400,cols:3,rows:2,yard:[1,1],kind:'parking',st:{fac:['concrete','concrete','brick'],fl:[4,7],shop:.7,cars:1,balc:1,neon:1,wet:1,pal:['#8f9298','#a09a94','#7f868e','#b0a89c']},
  grade:G700([.0,.005,.014],[1.44,1.44,1.46],[1.22,1.22,1.27],1.1,.98,{shaft:.25,haze:1.1,wet:.85,bloom:.6,elev:1})},
 c8:{act:'Thunderhead Core',from:3,sky:'storm',gtx:'ash',dark:.4,w:2800,h:2400,cols:3,rows:3,street:310,plaza:[1,1],kind:'core',st:{fac:['concrete'],fl:[3,6],shop:.1,cars:0,neon:1,wet:1,night:1,pal:['#6f747c','#7d7a80','#62666e']},
  grade:G700([.004,.002,.018],[1.32,1.32,1.34],[1.2,1.16,1.26],1.12,1.0,{shaft:0,wet:.95,bloom:.7})}};
/* story text that named a place the level no longer shows. Objectives, counts, speakers, rewards and ids are unchanged */
const TEXT700={
 c1:"The Iron Fang quarter has gone into lockdown: every gate in the old town is held shut by two generators in the streets. Knock out the generators, free the tortoise Koko kept for his tests, grab Lena's research notes from the flats, and run for the pine forest. Your foam darts stun. They never hurt.",
 c2:"Koko sent his enforcer, Brutus \"The Ram\" Kragg, to flatten the geyser power works, and his crew caged the camp's young deer. Kragg charges in straight lines: sidestep him so he slams into concrete and is dazed. Then free the deer before the steam lines blow.",
 c3:"Koko's outpost in the canyon town guards the Thunderhead plans and a kennel where he keeps a captured black panther. Clear the patrols on Canyon Row, free the panther, copy both halves of the plans in the houses, and climb out by the river trail. Assault bots lock on, then ram in a straight line.",
 c4:"Koko's jammer towers black out every radio in the valley from the industrial yards. Plant charges on the three towers, hold the yards while the rangers' radios reconnect, then free the fawns penned below the ridge.",
 c5:"A line of concrete bunkers guards Koko's snowbound garrison town on the Frozen Pass. Darts bounce off concrete, so crack the bunkers with the rifle (R or SCOPE). Then find Koko's transfer orders in the buildings, free the falcons trapped in the camp, and reach the cable car.",
 c6:"Commander Vex, the White Wolf, flies a stolen jet-wing harness over the frozen town. Wreck the two fuel pumps that feed it, and he has to come down and fight you in the square. He fires spirals and homing rockets, and he can vanish into smoke.",
 c7:"The only way into the Thunderhead fortress is a cargo lift in the drowned downtown, in the eye of the storm. Free the captured ranger scout drones, break the storm guard around the lift, hold on while it climbs, then ride into the fortress."};
(function(){for(const m of STORY_M){const d=D700[m.id];if(!d||!env700(m).urbanConversion)continue;const src=typeof d.from==='number'?ACTS[d.from]:ACTS.find(a=>a.name===d.from)||ACTS[ACT_URB],ai=ACTS.length;
  m.chap=m.act;ACTS.push(Object.assign({},src,{name:d.act,tree:'none',treeP:0,base:ACTS[m.act].base},d.dark?{dark:d.dark}:{}));
  ACT_SKY[ai]=d.sky;ACT_GTX[ai]=d.gtx||'sand';ACT_KIT[ai]=['woodland','redearth','winter','night'][ACTS[m.act].base]||'med';
  const key='d7'+m.id;URB_ST[key]=Object.assign({paved:1,clean:0,d7:m.id,win:[0,3,3,1]},d.st);
  Object.assign(m,{act:ai,w:d.w,h:d.h,paved:true,urban:{style:key,cols:d.cols,rows:d.rows,street:d.street||330,plaza:d.plaza,yard:d.yard}});
  if(m.kind==='Boss')m.bossAt=[.56,.5];if(TEXT700[m.id])m.brief=TEXT700[m.id]}})();

/* the block generator can leave a room, or a whole small building, without a door: walk from the street and open the widest shared wall */
function unseal700(b,ext){const R=b.rooms,W=[...b.walls,...ext],side=(w,t,s)=>R.findIndex(q=>{const x=w.v?w.c+s*20:t,y=w.v?t:w.c+s*20;return x>q.x0&&x<q.x1&&y>q.y0&&y<q.y1});
 for(let pass=0;pass<R.length+1;pass++){const seen=new Set([-1]);let grow=true;while(grow){grow=false;for(const w of W)for(const g of w.gaps){const t=(g[0]+g[1])/2,p=side(w,t,-1),q=side(w,t,1);if(seen.has(p)!==seen.has(q)){seen.add(p);seen.add(q);grow=true}}}
  if(seen.size===R.length+1)return;let best=null;for(const w of W){const cut=[w.a,w.b];for(const q of R)for(const e of w.v?[q.y0,q.y1]:[q.x0,q.x1])if(e>w.a&&e<w.b)cut.push(e);cut.sort((p,q)=>p-q);for(let i=0;i<cut.length-1;i++){const len=cut[i+1]-cut[i];if(len<104)continue;const t=(cut[i]+cut[i+1])/2;if(seen.has(side(w,t,-1))===seen.has(side(w,t,1))||w.gaps.some(g=>g[0]<cut[i+1]&&g[1]>cut[i]))continue;if(!best||len>best.len)best={w,t,len}}}
  if(!best)return;const h=Math.min(U_DW,best.len-34)/2;best.w.gaps.push([best.t-h,best.t+h])}}

/* ---------- level layout (runs inside genLevel, seeded by the mission: the same every time) ---------- */
function open700(m,i,j){const u=m.urban;return!!(u.plaza&&u.plaza[0]===i&&u.plaza[1]===j||u.yard&&u.yard[0]===i&&u.yard[1]===j)}
function setup700(L,m){const U=L.urb,D=D700[m.id];if(!U||!U.st.d7||!D)return;const r=mulberry((m.seed*31+700)|0),out=U.k700={};
 const add=(k,x,y,a,o)=>{(out[k]=out[k]||[]).push(Object.assign({x,y,a:a||0},o||{}))};
 const deck=(x,y,w,d,top,a,o)=>{const q=mkDeck(x,y,w,d,top,a||0,Object.assign({abs:1,prop:'d700'},o||{}));L.decks.push(q);return q};
 const doors=[];for(const b of U.bld)for(const w of b.walls)if(w.ext)for(const q of w.gaps)doors.push(w.v?[w.c,(q[0]+q[1])/2]:[(q[0]+q[1])/2,w.c]);
 const clear=(x,y,R)=>x>R&&y>R&&x<L.w-R&&y<L.h-R&&hyp(x-L.start.x,y-L.start.y)>230&&!doors.some(q=>hyp(q[0]-x,q[1]-y)<R+70)&&!L.decks.some(d=>deckBlock(d,x,y,R,0));
 /* nothing may stand in a doorway: drop furniture and cars that the generator put in front of one */
 for(const b of U.bld)for(const w of b.walls)for(const q of w.gaps)for(const s of[-34,34]){const t=(q[0]+q[1])/2,x=w.v?w.c+s:t,y=w.v?t:w.c+s;L.decks=L.decks.filter(d=>{if(!(d.furn||d.prop)||!deckBlock(d,x,y,24,0))return true;for(const c of U.bld)c.furn=c.furn.filter(f=>f.x!==d.x||f.y!==d.y);U.props=U.props.filter(p=>p.x!==d.x||p.y!==d.y);return false})}
 const vx=i=>i===0?U.M0/2:i===U.nc?L.w-U.M0/2:U.M0+i*(U.BW+U.ST)-U.ST/2,hy=j=>j===0?U.M0/2:j===U.nr?L.h-U.M0/2:U.M0+j*(U.BH+U.ST)-U.ST/2;
 const col=m.id==='c5'||m.id==='c6'?['#8fa3b3','#5f7486','#b9c2c8']:m.id==='c3'||m.id==='c4'?['#b5562e','#c98a3a','#5f7a78']:['#3f6f8c','#a8432f','#c79a3a'];
 const box20=(x,y,a,o)=>{deck(x,y,206,86,104,a);add('container',x,y,a,Object.assign({t:col[Math.floor(r()*3)]},o||{}))};
 /* raised route: stairs - platform - container bridge - stairs. Walkable tops, cover on both levels */
 const high=(cx0,cy0,w)=>{const px=cx0-w*.5+70;deck(px,cy0,140,150,104,0);add('platform',px,cy0,0);box20(px+173,cy0,0);
  for(const[sx,sy,a]of[[px,cy0+75+92,Math.PI],[px+173+103+92,cy0,Math.PI/2]]){const q=mkDeck(sx,sy,66,184,0,a,{t0:0,t1:104,abs:1,prop:'d700'});L.decks.push(q);add('stairs',sx,sy,a)}};
 const plazaB=m.urban.plaza&&U.blocks[m.urban.plaza[0]*U.nr+m.urban.plaza[1]],yardB=m.urban.yard&&U.blocks[m.urban.yard[0]*U.nr+m.urban.yard[1]];
 if(yardB){const k=yardB,cx0=(k.x0+k.x1)/2,cy0=(k.y0+k.y1)/2,w=k.x1-k.x0,h=k.y1-k.y0;high(cx0-40,cy0-h*.12,Math.min(560,w-120));
  if(D.kind==='market')for(let i=0;i<3;i++){const x=k.x0+110+i*(w-220)/2,y=k.y1-80;U.props.push({k:'ustall',x,y,a:0});deck(x,y,150,96,1e6,0)}
  if(D.kind==='site'){box20(k.x1-130,k.y1-90,.06);add('pallet',k.x0+80,k.y1-70,.3);add('pallet',k.x0+150,k.y1-60,1.2);add('mixer',k.x0+90,k.y0+80,.5);deck(k.x0+90,k.y0+80,60,60,60,.5)}
  if(D.kind==='camp'){for(const x of[k.x0+90,k.x1-90]){U.props.push({k:'ubags',x,y:k.y1-90,a:0});deck(x,k.y1-90,150,150,40,0)}add('booth',k.x1-70,k.y0+70,0);deck(k.x1-70,k.y0+70,70,70,1e6,0,{solid:1})}
  if(D.kind==='parking')for(let i=0;i<4;i++){const x=k.x0+90+i*(w-180)/3;if(r()<.75){U.props.push({k:'ucar',x,y:k.y1-70,a:Math.PI/2});deck(x,k.y1-70,84,150,60,0)}}
  if(D.kind==='court')for(let i=0;i<4;i++)add('bench',k.x0+80+i*(w-160)/3,k.y1-50,0)}
 if(plazaB){const k=plazaB,x0=k.x0-60,x1=k.x1+60,y0=k.y0-60,y1=k.y1+60;/* corner blocks: something hard for a charging boss to hit, sight-line breaks for the player, centre left open */
  for(const[x,y]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){deck(x,y,74,74,1e6,.4,{solid:1});add('block',x,y,.4)}
  for(const[x,y,a]of[[(x0+x1)/2,y0-20,0],[(x0+x1)/2,y1+20,0]]){deck(x,y,120,26,40,a);add('barrier',x,y,a)}}
 /* cover in the streets: staggered concrete barriers, skips and hedgehogs near the kerb, never in front of a door */
 const nCover=D.kind==='camp'?16:12;for(let n=0,t=0;n<nCover&&t<160;t++){const v=r()<.5,i=Math.floor(r()*((v?U.nc:U.nr)+1)),off=(r()<.5?-1:1)*(i===0||i===(v?U.nc:U.nr)?34:72+r()*24),x=v?vx(i)+off:80+r()*(L.w-160),y=v?80+r()*(L.h-160):hy(i)+off;if(!clear(x,y,78))continue;
  const a=(v?Math.PI/2:0)+(r()-.5)*.3,k=r();if(k<.55){deck(x,y,120,26,40,a);add('barrier',x,y,a);const s=r()<.5?1:-1,x2=x+Math.cos(a)*124,y2=y+Math.sin(a)*124+s*8;if(clear(x2,y2,64)){deck(x2,y2,120,26,40,a);add('barrier',x2,y2,a)}}
  else if(k<.85||D.kind!=='camp'&&k<.92){deck(x,y,96,50,54,a);add('skip',x,y,a,{t:col[Math.floor(r()*3)]})}else{deck(x,y,52,52,44,a);add('hedgehog',x,y,a)}n++}
 /* furniture on the pavements: kerb-side, small, no collision (like the existing lamps) */
 for(const k of U.blocks)for(const[ax,ay,bx,by,a]of[[k.x0,k.y0+15,k.x1,k.y0+15,Math.PI],[k.x0,k.y1-15,k.x1,k.y1-15,0],[k.x0+15,k.y0,k.x0+15,k.y1,Math.PI/2],[k.x1-15,k.y0,k.x1-15,k.y1,-Math.PI/2]]){const len=hyp(bx-ax,by-ay);
  for(let s=70+r()*40;s<len-60;s+=95+r()*110){const x=ax+(bx-ax)*s/len,y=ay+(by-ay)*s/len;if(doors.some(q=>hyp(q[0]-x,q[1]-y)<74))continue;const q=r(),kd=q<.17?'hydrant':q<.37?'bin':q<.5?'cabinet':q<.62?'bench':q<.8?'bollards':q<.9?'sacks':'signpost';if(U.st.snow&&kd==='bench')continue;add(kd,x,y,a)}}
 /* night and storm districts: a lamp on every pavement, not only at some corners */
 if(U.st.night||U.st.wet)for(const k of U.blocks)for(let s=150;s<k.x1-k.x0-100;s+=300)for(const y of[k.y0-24+48,k.y1+24-48]){const x=k.x0+s;if(!doors.some(q=>hyp(q[0]-x,q[1]-y)<70))U.lamps.push([x,y])}
 /* traffic lights and zebra crossings at every inner junction */
 for(let i=1;i<U.nc;i++)for(let j=1;j<U.nr;j++){const x=vx(i),y=hy(j),s=U.ST/2;add('traffic',x-s+14,y-s+14,0);add('traffic',x+s-14,y+s-14,Math.PI);for(const[zx,zy,a]of[[x-s-26,y,Math.PI/2],[x+s+26,y,Math.PI/2],[x,y-s-26,0],[x,y+s+26,0]])if(zx>30&&zy>30&&zx<L.w-30&&zy<L.h-30)add('zebra',zx,zy,a)}
 for(let i=0;i<=U.nc;i++)for(let j=0;j<U.nr;j++)add('manhole',vx(i)+(r()-.5)*60,U.M0+j*(U.BH+U.ST)+U.BH*(.3+r()*.4),r()*3);
 /* wires: poles along the outer streets */
 for(let s=160;s<L.w-100;s+=310)for(const y of[U.M0-18,L.h-U.M0+18])if(!doors.some(q=>hyp(q[0]-s,q[1]-y)<60))add('pole',s,y,0);
 /* rooftops */
 for(const b of U.bld){const H=U_CEIL+10+(b.fl-1)*U_FL,w=b.x1-b.x0,h=b.y1-b.y0,n=2+Math.floor(r()*3);for(let i=0;i<n;i++)add('acunit',b.x0+40+r()*(w-80),b.y0+40+r()*(h-80),Math.floor(r()*4)*Math.PI/2,{z:H});if(r()<.45)add('tank',b.x0+55+r()*(w-110),b.y0+55+r()*(h-110),r()*3,{z:H});if(r()<.6)add('dish',b.x0+30+r()*(w-60),b.y0+30,r()*6,{z:H})}
 if(D.grade.elev&&U.nr>1){const y=hy(1),H=350;U.elev=[y,H];for(let x=-1400;x<L.w+1400;x+=520)for(const s of[-1,1]){const px=x+90,py=y+s*(U.ST/2-26);if(px>40&&px<L.w-40){if(hyp(px-L.start.x,py-L.start.y)<150||doors.some(q=>hyp(q[0]-px,q[1]-py)<74)||L.decks.some(d=>deckBlock(d,px,py,26,0)))continue;deck(px,py,34,34,1e6,0,{solid:1})}add('pier',px,py,0,{h:H})}}
 L.urbSpots=U.spots.slice()}
