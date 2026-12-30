/* ===================== 152.0: cars. Procedural bodies as instances, painted PBR sheets, planar reflection from the street mirror, paint graded per city (CARS_152.md) =====================
   One set of numbers per kind (KIND152) drives both the body and its texture sheets, so panel gaps, lamps and arches always sit where the metal is.
   Units: 45 = 1 m. x forward, y up, z to the side. Sections run before three.js is loaded: nothing here touches THREE at top level. */
const KIND152={
 /* X front, B back, ax axle, r wheel, w half width, sh shoulder line, roof line, glass [base of screen, top, rear top, rear base], doors [front, middle, rear], sill height */
 sedan:{X:98,B:-98,ax:61,r:14.6,w:39,sh:[[-98,38],[-80,43],[-40,43.6],[10,42.4],[48,40],[78,36],[98,29]],roof:[[-72,42],[-50,56],[-34,62.5],[-10,64.4],[8,63.6],[22,58.5],[50,39.5]],belt:43,gl:[49,20,-37,-70],door:[33,-7,-44],sill:11,face:'modern'},
 hatch:{X:84,B:-84,ax:53,r:14.2,w:37.5,sh:[[-84,40],[-70,45],[-30,45],[10,43.4],[40,41],[66,37],[84,29]],roof:[[-83,44],[-76,56],[-66,64.5],[-34,67.6],[-6,67.4],[12,63],[43,40.5]],belt:44.6,gl:[42,9,-68,-82],door:[27,-20,-54],sill:11,face:'round'},
 wagon:{X:98,B:-98,ax:61,r:14.6,w:39,sh:[[-98,40],[-84,44],[-40,44],[10,42.6],[48,40],[78,36],[98,29]],roof:[[-96,43],[-88,56],[-76,64],[-40,66.4],[-6,66],[18,60.5],[50,39.5]],belt:43.4,gl:[49,17,-78,-95],door:[33,-7,-44],sill:11,rails:1,face:'modern'},
 suv:{X:96,B:-96,ax:59,r:17,w:41,sh:[[-96,45],[-84,50],[-30,50],[20,49],[52,48],[80,44.5],[96,36]],roof:[[-95,49],[-88,62],[-76,71.5],[-40,74.4],[-4,74],[16,68.5],[50,47.6]],belt:49.6,gl:[48,15,-78,-94],door:[32,-9,-44],sill:15,rails:1,clad:1,face:'suv'},
 classic:{X:106,B:-110,ax:64,r:15.6,w:41,sh:[[-110,45],[-96,48],[-60,46],[-20,43],[20,43],[70,43],[96,41],[106,35]],roof:[[-66,42.6],[-48,55],[-34,61.5],[-8,64],[14,62.5],[28,57],[48,42.4]],belt:43.6,gl:[47,27,-37,-64],door:[33,-28],sill:12,chrome:1,two:1,face:'classic'}};
/* 152.0 colour grading of the paint, one line per place: dust colour, how much of it, how much colour the sun took, gloss lost */
const PAINT152={snHavana:{dust:[.50,.44,.34],amt:.34,fade:.10,dull:.10},snPort:{dust:[.52,.49,.42],amt:.30,fade:.04,dull:.05},snBazaar:{dust:[.52,.42,.31],amt:.42,fade:.05,dull:.08},snCairo:{dust:[.60,.46,.29],amt:.72,fade:.18,dull:.20},snMumbai:{dust:[.47,.38,.28],amt:.55,fade:.08,dull:.14},snKowloon:{dust:[.20,.22,.24],amt:.24,fade:0,dull:0},snBoca:{dust:[.45,.41,.36],amt:.36,fade:.08,dull:.10},snBerlin:{dust:[.36,.35,.33],amt:.30,fade:.02,dull:.03},capital:{dust:[.40,.38,.34],amt:.22,fade:0,dull:0},na:{dust:[.33,.31,.28],amt:.34,fade:.03,dull:.05}};
const FLEET152={classic:['classic'],hatch:['hatch','hatch','wagon','suv'],sedan:['sedan','sedan','wagon','suv','hatch']};
const CARS152={sheets:{},mats:new Set(),geo:{},lamp:{value:.0},wet:{value:0},mirK:{value:0},mirT:{value:null},mirM:{value:null},mirL:{value:3},gL:{value:null},gK:{value:0},sun:{value:null},nk:{value:1},rk:{value:1},view:null};
/* smooth curve through points sorted by x (monotone cubic: no overshoot, so a roof never dips) */
function curve152(p,x){const n=p.length;if(x<=p[0][0])return p[0][1];if(x>=p[n-1][0])return p[n-1][1];let i=0;while(x>p[i+1][0])i++;const d=k=>(p[k+1][1]-p[k][1])/(p[k+1][0]-p[k][0]),m=k=>{if(k===0)return d(0);if(k===n-1)return d(n-2);const a=d(k-1),b=d(k);return a*b<=0?0:2*a*b/(a+b)},h=p[i+1][0]-p[i][0],t=(x-p[i][0])/h,t2=t*t,t3=t2*t;return p[i][1]*(2*t3-3*t2+1)+h*m(i)*(t3-2*t2+t)+p[i+1][1]*(3*t2-2*t3)+h*m(i+1)*(t3-t2)}
/* half width seen from above: straight flanks, corners drawn in */
function plan152(K,x){const f=clamp((x-(K.X-40))/40,0,1),b=clamp((K.B+32-x)/32,0,1);return K.w-(K.chrome?4.5:9)*Math.pow(f,2.4)-(K.chrome?3.5:6.5)*Math.pow(b,2.4)}
function cabW152(K,x,y){/* side glass leans in toward the roof */const t=clamp((y-K.belt)/22,0,1.15);return Math.min(K.w-3.2,plan152(K,x)-2.6)-7.4*t-1.2*t*t}
/* ---------- texture sheets: where every region sits, in pixels of a 1024 sheet ---------- */
const SH152={s:1024/226,side:[0,0,1024,316],top:[0,320,1024,200],front:[0,524,200,316],rear:[204,524,200,316],wheel:[408,524,236,236],tread:[408,764,236,60],plate:[660,524,220,52],sw:[660,584,40],room:[0,844,512,176]};
const SW152=['chrome','black','paint','sign','tail','head','liner','rubber','amber','steel'];
const uv152={side:(x,y)=>[(x+113)*SH152.s,(72.5-y)*SH152.s+(2)],top:(x,z)=>[(x+113)*SH152.s,322+Math.abs(z)*SH152.s*.96],front:(z,y)=>[2+Math.abs(z)*4.65,526+(76-y)*4.6],rear:(z,y)=>[206+Math.abs(z)*4.65,526+(76-y)*4.6],
 sw:k=>{const i=SW152.indexOf(k);return[SH152.sw[0]+(i%5)*44+20,SH152.sw[1]+Math.floor(i/5)*44+20]}};
/* tall kinds need the side picture a little lower: one offset per kind keeps the scale the same everywhere */
const top152=K=>Math.max(0,Math.max(...K.roof.map(p=>p[1]))+3-72.5);
function sheet152(kind,px){const id=kind+px;if(CARS152.sheets[id])return CARS152.sheets[id];const K=KIND152[kind],mk=()=>{const c=document.createElement('canvas');c.width=c.height=px;const x=c.getContext('2d');x.scale(px/1024,px/1024);x.lineJoin='round';x.lineCap='round';return x},C=mk(),M=mk(),I=mk(),all=[C,M,I],r=mulberry(kind.length*77+5),S=SH152.s,dy=top152(K);
 const g8=v=>Math.round(clamp(v,0,1)*255),rgb=(a,b,c)=>`rgb(${g8(a)},${g8(b)},${g8(c)})`;
 /* one stroke of the brush writes colour, height + roughness + metal, and paint + glass + lamp at the same place */
 const use=o=>{C.fillStyle=C.strokeStyle=o.c||'#fff';M.fillStyle=M.strokeStyle=rgb(o.h??.5,o.r??.3,o.m??0);I.fillStyle=I.strokeStyle=rgb(o.p??0,o.g??0,o.l??0)};
 const PAINT={c:'#fff',h:.5,r:.30,m:0,p:1},GAP={c:'#101214',h:.45,r:.75},BLACK={c:'#17191b',h:.42,r:.62},CHROME={c:'#d5d8da',h:.72,r:.12,m:1},GLASS={c:'#0c1012',h:.44,r:.05,g:1},HEAD={c:'#5c666c',h:.55,r:.05,g:.35,l:.5},TAIL={c:'#8a0f0c',h:.55,r:.07,g:.25,l:1},AMBER={c:'#e07a12',h:.6,r:.14,g:.25,l:.25},DARK={c:'#060708',h:.2,r:.95};
 const poly=(at,pts,o,line)=>{use(o);for(const x of all){x.beginPath();pts.forEach(([a,b],i)=>{const q=at(a,b);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});if(line){x.lineWidth=line*S;x.stroke()}else{x.closePath();x.fill()}}};
 const disc=(at,a,b,R,o,line)=>{use(o);const q=at(a,b);for(const x of all){x.beginPath();x.arc(q[0],q[1],R*S,0,TAU);if(line){x.lineWidth=line*S;x.stroke()}else x.fill()}};
 const box=(at,a0,b0,a1,b1,R,o)=>{use(o);const p=at(a0,b0),q=at(a1,b1),x0=Math.min(p[0],q[0]),y0=Math.min(p[1],q[1]),w=Math.abs(p[0]-q[0]),h=Math.abs(p[1]-q[1]),k=Math.min(R*S,w/2,h/2);for(const x of all){x.beginPath();x.moveTo(x0+k,y0);x.arcTo(x0+w,y0,x0+w,y0+h,k);x.arcTo(x0+w,y0+h,x0,y0+h,k);x.arcTo(x0,y0+h,x0,y0,k);x.arcTo(x0,y0,x0+w,y0,k);x.closePath();x.fill()}};
 /* relief only: a soft fold in the metal, lit from above */
 const fold=(at,pts,k,w)=>{for(let i=5;i>0;i--){M.globalAlpha=.16;M.strokeStyle=rgb(.5+k,.30,0);M.lineWidth=w*S*i/5;M.beginPath();pts.forEach(([a,b],j)=>{const q=at(a,b);j?M.lineTo(q[0],q[1]):M.moveTo(q[0],q[1])});M.stroke()}M.globalAlpha=1};
 use(PAINT);for(const x of all)x.fillRect(0,0,1024,1024);
 /* nothing painted in one region may run into the next */
 const zone=(k,f)=>{const[a,b,w,h]=SH152[k];for(const x of all){x.save();x.beginPath();x.rect(a,b,w,h);x.clip()}f();for(const x of all)x.restore()};
 const side=(a,b)=>uv152.side(a,b-dy),top=(x,z)=>[(x+113)*SH152.s,322+z*SH152.s*.96],front=(z,y)=>[2+z*4.65,526+(76-y)*4.6],rear=(z,y)=>[206+z*4.65,526+(76-y)*4.6],roof=x=>curve152(K.roof,x),sh=x=>curve152(K.sh,x),[gA,gB,gC,gD]=K.gl,rg=(a,b,n,f)=>Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n));
 /* ---- side ---- */
 zone('side',()=>{const lo=K.belt+1.2,open=(a,b,ins)=>{const up=rg(a,b,40,x=>[x,Math.max(lo+ins,roof(x)-4.4-ins)]);return[...up,[b,lo+ins],[a,lo+ins]]};
  const xa=gA-9,xb=gD+(kind==='sedan'||kind==='classic'?11:7);poly(side,open(xb,xa,0),K.chrome?CHROME:BLACK);poly(side,open(xb,xa,0),K.chrome?CHROME:BLACK,1.5);
  const cut=[xa-1.2,...K.door.slice(1),xb+1.2];/* one pane between each pair of posts */
  for(let i=0;i<cut.length-1;i++){const a=cut[i+1]+(i<cut.length-2?1.7:0),b=cut[i]-(i?1.7:0);if(b-a>5)poly(side,open(a,b,.9),GLASS)}
  if(!K.two)poly(side,[[gA-17,lo],[gA-17,roof(gA-17)-4]],BLACK,1.4);
  const base=x=>K.sill+4,dr=K.door,ar=K.r+3.2,gap=(p,w)=>{poly(side,p,GAP,w||.40)};
  /* doors: the rear edge runs round the wheel arch */
  gap([[dr[0],lo],[dr[0]+1.6,34],[dr[0]+1,base()]]);if(dr.length>2){gap([[dr[1],lo],[dr[1]-.6,base()]]);const x2=dr[2],p=[[x2,lo],[x2-1,36]];for(let a=.9;a>-.35;a-=.12)p.push([-K.ax+Math.cos(a)*(ar+2.6),K.r+Math.sin(a)*(ar+2.6)]);gap(p.filter(q=>q[1]>base()&&q[0]>=x2-26))}else gap([[dr[1],lo],[dr[1]-1.5,30],[dr[1]-1,base()]]);
  gap([[dr[0]+1,base()],[dr[dr.length-1]+4,base()]]);
  /* folds in the metal: shoulder, waist, sill */
  const run=(y0,y1)=>rg(K.B+10,K.X-10,24,x=>[x,y0+(y1-y0)*(x-K.B)/(K.X-K.B)]);if(K.chrome){fold(side,run(38,36),.22,3);fold(side,run(33,31),-.12,4)}else{fold(side,run(38.4,34.5),.20,2.2);fold(side,run(35.8,32),-.16,3.4);fold(side,run(20,21),.14,3)}
  if(K.chrome){poly(side,run(29.5,28.5),CHROME,1.5);poly(side,run(27.2,26.2),{c:'#ece6d8',h:.55,r:.3,p:0},1.6);poly(side,run(K.sill+2.5,K.sill+2.5),CHROME,1.6)}else{poly(side,run(K.sill+1.2,K.sill+1.2),BLACK,K.clad?5:3)}
  if(K.clad)for(const s of[-1,1])disc(side,s*K.ax,K.r,ar+1.8,BLACK,4.6);else for(const s of[-1,1]){M.globalAlpha=.7;disc(side,s*K.ax,K.r,ar+.9,{...PAINT,h:.74},1.2);M.globalAlpha=1}
  /* handles, fuel flap, bumper joints, repeater */
  const hy=K.belt-6.4;for(let i=0;i<dr.length-1;i++){const x=dr[i+1]+(dr.length>2?4:6);box(side,x-.4,hy+1.6,x+8.4,hy-1.9,1.6,{...PAINT,c:'#8a8a8a',h:.26});box(side,x,hy+.8,x+8,hy-.7,.8,K.chrome?CHROME:{...PAINT,h:.86})}
  box(side,-K.ax-6,K.belt-3.5,-K.ax+3,K.belt-12,1.6,GAP);box(side,-K.ax-5.5,K.belt-4,-K.ax+2.5,K.belt-11.5,1.4,PAINT);
  gap([[K.X-15,sh(K.X-15)-9],[K.ax+ar+1,30],[K.ax+ar-.5,20]]);gap([[K.B+12,sh(K.B+12)-13],[-K.ax-ar-1,29],[-K.ax-ar+.5,20]]);
  if(!K.chrome){box(side,K.ax-ar-9,31,K.ax-ar-4.5,29.2,.8,AMBER);const hx=K.X-1,hy2=sh(K.X)-1;poly(side,[[hx+2,hy2+1],[hx-20,hy2+5.4],[hx-22,hy2+3.6],[hx-13,hy2-3.6],[hx+2,hy2-5]],BLACK);poly(side,[[hx+2,hy2+.2],[hx-18.6,hy2+4.5],[hx-20,hy2+3.6],[hx-12.4,hy2-2.8],[hx+2,hy2-4]],HEAD);const tx=K.B,ty=sh(K.B);poly(side,[[tx-1,ty+2.4],[tx+13,ty+3.6],[tx+14,ty+1.4],[tx+9,ty-6.6],[tx-1,ty-8]],TAIL)}
  /* open wheel arches */
  C.globalCompositeOperation='destination-out';for(const s of[-1,1]){const q=side(s*K.ax,K.r);C.beginPath();C.arc(q[0],q[1],ar*S,Math.PI,0);C.fill();C.fillRect(q[0]-ar*S,q[1],ar*2*S,Math.max(0,317-q[1]))}C.globalCompositeOperation='source-over'});
 /* ---- top ---- */
 zone('top',()=>{const pane=(a,b,z0,z1)=>[...rg(0,1,14,t=>[a+(b-a)*0+Math.pow(t,2.4)*(b<a?-3:3),z0*t]),...rg(1,0,14,t=>[b,z1*t])];
  poly(top,[[gA+5,0],[gA+4,33],[gA-6,38],[gA-6,0]],BLACK);poly(top,pane(gA+.5,gB,31.6,24.4),BLACK);poly(top,pane(gA-1.5,gB+1,29.8,23),GLASS);poly(top,pane(gD-.5,gC,kind==='hatch'||kind==='wagon'||kind==='suv'?28.5:30,24),BLACK);poly(top,pane(gD+1.4,gC-1,kind==='hatch'?26.8:28.2,22.8),GLASS);
  const hood=K.X-9;poly(top,[[gA+5.6,0],[gA+5,32.6],[hood-16,30],[hood-2,24],[hood,0]],GAP,.40);fold(top,[[gA+8,21],[hood-6,14]],.2,3);fold(top,[[gA+8,18],[hood-6,11]],-.12,3);
  if(gD>K.B+14){poly(top,[[gD-5,0],[gD-5,31],[K.B+7,30],[K.B+5,0]],GAP,.40)}
  if(K.rails)poly(top,[[gB-4,24.6],[gC+4,24.6]],kind==='suv'?CHROME:BLACK,1.5);if(kind==='suv'||kind==='hatch'){box(top,gB-6,-1,gB-32,17,2,BLACK);box(top,gB-7,-1,gB-31,16,2,GLASS)}
  poly(top,[[gA+2,4],[gA-9,22]],DARK,.8);if(K.chrome){poly(top,[[gA+9,0],[K.X-4,0]],CHROME,1.3);poly(top,rg(K.X-1,K.B+1,2,x=>[x,37]),{...PAINT,h:.62},.6)}});
 /* ---- front ---- */
 zone('front',()=>{const Y=sh(K.X),b=K.sill;if(K.chrome){box(front,-2,Y-3,24,Y-13,2,CHROME);box(front,-2,Y-4.2,22.6,Y-11.8,1.4,DARK);for(let y=Y-5.6;y>Y-11.8;y-=1.7)poly(front,[[0,y],[22.2,y]],CHROME,.5);for(let z=4;z<22;z+=4.4)poly(front,[[z,Y-4.2],[z,Y-11.8]],CHROME,.36);disc(front,29.4,Y-7.8,5.4,CHROME);disc(front,29.4,Y-7.8,4.5,HEAD);disc(front,29.4,Y-7.8,2,{...HEAD,c:'#ffffff',r:.03},.4);box(front,26,b+7,34,b+4.6,1,AMBER)}
  else{const suv=K.face==='suv',hi=Y-3.2,lo=Y-(suv?13:8);box(front,-2,hi,suv?19:15.5,lo,1.6,suv?CHROME:BLACK);box(front,-2,hi-.9,suv?18:14.6,lo+.9,1.2,DARK);for(let y=hi-2;y>lo+1;y-=1.5)poly(front,[[0,y],[suv?17.6:14.2,y]],BLACK,.5);disc(front,0,(hi+lo)/2,2.6,CHROME);disc(front,0,(hi+lo)/2,1.7,BLACK);
   const lp=K.face==='round'?[[18,Y-2],[31,Y+.2],[33.6,Y-3],[33,Y-9.4],[24,Y-10.6],[18.6,Y-7]]:[[suv?20:17,Y-3.6],[31,Y-.4],[34,Y-2],[34,Y-7.4],[24,Y-8.6],[suv?21:18,Y-7]];poly(front,lp,BLACK);poly(front,lp,BLACK,.9);poly(front,lp.map(([z,y])=>[26+(z-26)*.92,Y-4.6+(y-Y+4.6)*.86]),{...HEAD,c:'#3a4248',l:.08});for(const z of[23,29]){disc(front,z,Y-5,2.7,CHROME);disc(front,z,Y-5,2.1,{...HEAD,c:'#dfe6ea'})}
   poly(front,[[0,lo-2.6],[20,lo-2.2],[35,lo-.6]],GAP,.5);box(front,-2,b+9.4,suv?26:22,b+3,1.4,BLACK);box(front,-2,b+8.6,suv?25:21,b+3.8,1,DARK);for(let z=2;z<21;z+=2.6)poly(front,[[z,b+8.6],[z,b+3.8]],BLACK,.4);box(front,25.5,b+9.6,33,b+4.6,1.4,BLACK);disc(front,29.2,b+7,1.9,{...HEAD,c:'#f2f0e2',l:.2});box(front,-2,b+2.2,40,b-3,.5,BLACK)}});
 /* ---- rear ---- */
 zone('rear',()=>{const Y=sh(K.B),b=K.sill,hb=kind==='hatch'||kind==='wagon'||kind==='suv';if(K.chrome){for(const y of[Y-6,Y-11]){disc(rear,33,y,2.7,CHROME);disc(rear,33,y,2.1,TAIL)}poly(rear,[[0,Y-8.6],[29,Y-8.6]],CHROME,1);box(rear,-2,Y-14,10,Y-19,.8,CHROME)}
  else{const t=hb?[[23,Y+1.4],[36,Y+1.4],[36,Y-11],[26,Y-11],[23.6,Y-7]]:[[19,Y-1.8],[36,Y-1],[36,Y-8.4],[24,Y-8.6],[19,Y-6.4]];poly(rear,t,BLACK);poly(rear,t,BLACK,.7);poly(rear,t.map(([z,y])=>[29.6+(z-29.6)*.93,y+(Y-4-y)*.1]),TAIL);box(rear,24.5,Y-(hb?6.6:5.4),34,Y-(hb?8.4:7),.4,{...HEAD,l:.06});poly(rear,[[26,Y-(hb?2:3)],[35,Y-(hb?2:3)]],{...TAIL,c:'#ff4a34'},.8);
   poly(rear,[[0,Y-12.6],[24,Y-12.4],[36,Y-11.6]],GAP,.6);box(rear,-2,Y-3.4,13.4,Y-10.6,1.4,{...PAINT,c:'#9a9a9a',h:.34});poly(rear,[[0,Y-2.6],[13,Y-2.6]],K.face==='suv'?CHROME:BLACK,.9);box(rear,-2,b+5.6,40,b-3,1,BLACK);box(rear,21,b+4.6,28,b+2,1,CHROME);box(rear,22,b+4,27,b+2.6,.7,DARK);box(rear,27,b+9.4,34,b+7.8,.6,{...TAIL,l:.1})}});
 /* the middle line of the car is the edge of a region: repeat it outwards, or the smaller mip levels show a seam */
 for(const x of all){const k=px/1024;x.drawImage(x.canvas,0,Math.round(323*k),px,1,0,317,1024,6);for(const o of[2,206])x.drawImage(x.canvas,Math.round((o+1)*k),Math.round(524*k),1,Math.round(316*k),o-2,524,4,316)}
 /* ---- wheel, face on ---- */
 {const[wx,wy,ws]=SH152.wheel,cx=wx+ws/2,cy=wy+ws/2,R=ws/2,wd=(ra,o,line)=>{use(o);for(const x of all){x.beginPath();x.arc(cx,cy,R*ra,0,TAU);if(line){x.lineWidth=R*line;x.stroke()}else x.fill()}};use({c:'#141516',h:.5,r:.88});for(const x of all)x.fillRect(wx-2,wy-2,ws+4,ws+4);wd(.86,{c:'#1a1b1c',h:.66,r:.8},.03);wd(.78,{c:'#101112',h:.4,r:.85},.05);
  for(let i=0;i<44;i++){const a=i/44*TAU;M.strokeStyle=rgb(.36,.9,0);M.lineWidth=2;M.beginPath();M.moveTo(cx+Math.cos(a)*R*.93,cy+Math.sin(a)*R*.93);M.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);M.stroke()}
  const alloy={c:'#b4b9bd',h:.75,r:.24,m:.9};wd(.71,{c:'#cfd3d6',h:.8,r:.16,m:1});wd(.66,DARK);if(K.chrome){wd(.62,CHROME);wd(.50,{c:'#fff',h:.6,r:.3,p:1});wd(.40,CHROME);wd(.30,{c:'#b9bdc0',h:.6,r:.14,m:1});wd(.12,{c:'#8e1f1a',h:.7,r:.3})}
  else{wd(.5,{c:'#6d6a66',h:.3,r:.42,m:.9});wd(.24,{c:'#3a3c3e',h:.35,r:.5,m:.6});const n=K.face==='suv'?6:K.face==='round'?7:5;for(let i=0;i<n;i++){const a=i/n*TAU+.3;use(alloy);for(const x of all){x.save();x.translate(cx,cy);x.rotate(a);x.beginPath();if(n===5){for(const s of[-1,1]){x.moveTo(0,s*R*.03);x.lineTo(R*.67,s*R*.17);x.lineTo(R*.67,s*R*.07);x.lineTo(0,s*-R*.02)}}else{x.moveTo(0,-R*.12);x.lineTo(R*.67,-R*.065);x.lineTo(R*.67,R*.065);x.lineTo(0,R*.12)}x.closePath();x.fill();x.restore()}}wd(.17,alloy);wd(.10,{c:'#22252a',h:.6,r:.3});for(let i=0;i<5;i++){const a=i/5*TAU;use({c:'#5a5e62',h:.3,r:.4,m:.8});for(const x of all){x.beginPath();x.arc(cx+Math.cos(a)*R*.135,cy+Math.sin(a)*R*.135,R*.018,0,TAU);x.fill()}}}
  const[tx,ty,tw,th]=SH152.tread;use({c:'#161718',h:.62,r:.9});for(const x of all)x.fillRect(tx-2,ty,tw+4,th);use({c:'#070707',h:.1,r:1});for(const x of all){for(const y of[.26,.5,.74])x.fillRect(tx,ty+th*y-1.5,tw,3);for(let i=0;i<30;i++){x.fillRect(tx+i*tw/30,ty+2,2.4,th*.2);x.fillRect(tx+(i+.5)*tw/30,ty+th*.78,2.4,th*.2);x.fillRect(tx+(i+.3)*tw/30,ty+th*.3,2,th*.17);x.fillRect(tx+(i+.8)*tw/30,ty+th*.54,2,th*.17)}}}
 /* ---- plate, swatches, what is behind the glass ---- */
 {const[x0,y0,w,h]=SH152.plate;use({c:'#e9e7dc',h:.6,r:.4});for(const x of all)x.fillRect(x0,y0,w,h);use({c:'#23272d',h:.75,r:.45});C.font=M.font=I.font='bold 38px sans-serif';for(const x of all){x.textAlign='center';x.textBaseline='middle';x.fillText('WO 0152',x0+w/2,y0+h/2+2);x.lineWidth=2.4;x.strokeRect(x0+4,y0+4,w-8,h-8)}
  const V={chrome:CHROME,black:BLACK,paint:PAINT,sign:{c:'#fff3cf',h:.5,r:.4,l:.12},tail:TAIL,head:HEAD,liner:DARK,rubber:{c:'#141516',h:.5,r:.88},amber:AMBER,steel:{c:'#6d6f70',h:.5,r:.45,m:.8}};SW152.forEach((k,i)=>{use(V[k]);for(const x of all)x.fillRect(SH152.sw[0]+(i%5)*44,SH152.sw[1]+Math.floor(i/5)*44,42,42)});
  const[rx,ry,rw,rh]=SH152.room,q=(x,y)=>[rx+(x+106)/212*rw,ry+rh-(y-30)/46*rh];C.fillStyle='#07090a';C.fillRect(rx-2,ry-2,rw+4,rh+4);const seat=(x,c)=>{C.fillStyle=c;C.beginPath();const p=[[x-13,30],[x-14,52],[x-12,57],[x-6,57],[x-4,34],[x+8,33],[x+8,30]];p.forEach(([a,b],i)=>{const s=q(a,b);i?C.lineTo(s[0],s[1]):C.moveTo(s[0],s[1])});C.fill();const s=q(x-13.4,63);C.fillRect(s[0],s[1],15,17);C.fillRect(s[0]+5,s[1],5,30)};
  const g=C.createLinearGradient(0,ry,0,ry+rh);g.addColorStop(0,'#2a3033');g.addColorStop(.5,'#12171a');g.addColorStop(1,'#050607');C.fillStyle=g;C.fillRect(rx,ry,rw,rh);seat(4,'#24221f');if(!K.two||kind==='classic')seat(-34,'#1c1a18');C.strokeStyle='#4a4640';C.lineWidth=4;C.beginPath();let s=q(24,42),e=q(20,54);C.moveTo(...s);C.lineTo(...e);C.stroke();C.fillStyle='#1b1d1f';s=q(26,46);C.fillRect(s[0],s[1],50,60)}
 const T=THREE,tex=(x,srgb)=>{const t=new T.CanvasTexture(x.canvas);if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=v3Aniso(4);t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.userData={keep:true};return t};
 return CARS152.sheets[id]={c:tex(C,1),m:tex(M),i:tex(I),px}}
/* ---------- the body: one loft for the lower shell, one for the cabin, two end faces, then the small parts ---------- */
function body152(kind,q){const id='b'+kind+q;if(CARS152.geo[id])return CARS152.geo[id];const T=THREE,K=KIND152[kind],P=[],U=[],R=[],I=[],dy=top152(K),nx=q>1?56:q?34:16,nt=q>1?7:q?5:3;
 const side=(a,b)=>uv152.side(a,b-dy),put=(x,y,z,uv,reg)=>{P.push(x,y,z);U.push(uv[0]/1024,1-uv[1]/1024);R.push(reg);return P.length/3-1};
 /* quads between two rows, wound so that the outside is in front on both halves of the car */
 const grid=(rows,flip)=>{for(let i=0;i<rows.length-1;i++)for(let j=0;j<rows[i].length-1;j++){const a=rows[i][j],b=rows[i][j+1],c=rows[i+1][j+1],d=rows[i+1][j];flip?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d)}};
 const roof=x=>curve152(K.roof,x),sh=x=>curve152(K.sh,x),bot=x=>K.sill+4*Math.pow(clamp((Math.abs(x)-K.ax-18)/18,0,1),2);
 /* section of the lower shell, bottom to shoulder, then across to the middle */
 const low=x=>{const w=plan152(K,x),y0=bot(x),y1=sh(x),h=y1-y0,s=[[w-4.4,y0],[w-1.5,y0+2.4],[w-.5,y0+h*.24],[w,y0+h*.48],[w-.35,y0+h*.70],[w-1,y0+h*.84],[w-2.2,y0+h*.94],[w-4.6,y1]];return q?s:[s[0],s[2],s[4],s[6],s[7]]};
 const crown=x=>(K.chrome?2.2:3.4)*(x>K.ax-30?1:.55),over=(x,z)=>{const w=plan152(K,x)-4.6,t=clamp(z/w,0,1);return sh(x)+crown(x)*(1-t*t)};
 const xs=Array.from({length:nx+1},(_,i)=>{const t=i/nx*2-1,s=Math.sign(t)*(1-Math.pow(1-Math.abs(t),1.25));return(K.X+K.B)/2+(K.X-K.B)/2*s});
 for(const s of[1,-1]){grid(xs.map(x=>low(x).map(([z,y])=>put(x,y,s*z,side(x,y),0))),s>0);
  grid(xs.map(x=>{const w=plan152(K,x)-4.6;return Array.from({length:nt+1},(_,j)=>{const z=w*(1-j/nt);return put(x,over(x,z),s*z,uv152.top(x,z),1)})}),s>0);
  /* cabin */
  const a=K.roof[0][0],b=K.roof[K.roof.length-1][0],cx=Array.from({length:nx+1},(_,i)=>a+(b-a)*(.5-.5*Math.cos(Math.PI*i/nx))*.6+(b-a)*i/nx*.4),rail=x=>{const y=roof(x),base=Math.min(y,sh(x)-.6),t=Math.max(base+.05,y-3.2);return{y,base,t}};
  grid(cx.map(x=>{const{y,base,t}=rail(x);return[0,.34,.68,1].map(f=>{const h=base+(t-base)*f;return put(x,h,s*cabW152(K,x,h),side(x,h),0)}).concat([put(x,t+(y-t)*.62,s*(cabW152(K,x,t)-1.5),side(x,t+(y-t)*.62),0)])}),s>0);
  grid(cx.map(x=>{const{y,t}=rail(x),w=cabW152(K,x,t),y5=t+(y-t)*.62,p=[[w-1.5,y5]];const w2=w-1.5;for(let j=1;j<=nt;j++){const z=w2*(1-j/nt),f=z/w2;p.push([z,y5+(y+1.1-y5)*(1-Math.pow(f,3.2))])}return p.map(([z,h])=>put(x,h,s*z,uv152.top(x,z),1))}),s>0);
  /* end faces, slightly domed so they catch the light like pressed metal */
  for(const e of[1,-1]){const x=e>0?K.X:K.B,L=low(x),n=q>1?8:5,reg=e>0?uv152.front:uv152.rear,bul=(z,y,w)=>e*((K.chrome?2.2:3.2)*(1-Math.pow(clamp(z/w,0,1),2.2))),rows=L.map(([z,y])=>Array.from({length:n+1},(_,k)=>{const zz=z*(1-k/n);return put(x+bul(zz,y,z),y,s*zz,reg(zz,y),2)}));
   const z1=L[L.length-1][0];rows.push(Array.from({length:n+1},(_,k)=>{const zz=z1*(1-k/n);return put(x+bul(zz,0,z1)*.35,over(x,zz),s*zz,reg(zz,over(x,zz)),2)}));grid(rows,(s<0)!==(e<0))}}
 /* small parts: every one takes its look from a swatch */
 const add=(g,look,uvf)=>{const n=P.length/3,p=g.attributes.position;for(let i=0;i<p.count;i++){const v=uvf?uvf(p.getX(i),p.getY(i),p.getZ(i),i):uv152.sw(look);put(p.getX(i),p.getY(i),p.getZ(i),v,3)}const ix=g.index?Array.from(g.index.array):Array.from({length:p.count},(_,i)=>i);for(const k of ix)I.push(n+k);g.dispose()};
 const at=(g,x,y,z,rx,ry,rz)=>{if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g},bx=(w,h,d)=>new T.BoxGeometry(w,h,d);
 for(const s of[-1,1]){for(const e of[-1,1]){const g=new T.CylinderGeometry(K.r+3.3,K.r+3.3,24,q?18:10,1,true,0,Math.PI);g.rotateX(Math.PI/2);g.rotateZ(-Math.PI/2+Math.PI);for(let i=0,p=g.attributes.position;i<p.count;i++)if(p.getY(i)<0)p.setY(i,-p.getY(i));const ix=g.index.array.slice();for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}g.setIndex([...g.index.array,...ix]);add(at(g,e*K.ax,K.r,s*(K.w-14)),'liner');add(at(bx(K.r*2+6,K.r+4,1),e*K.ax,K.r*1.5+1,s*(K.w-24)),'liner')}
  /* mirror: housing in body colour, glass at the back */
  const m=new T.SphereGeometry(1,q?10:6,q?7:4);m.scale(3.4,3.1,4.6);add(at(m,K.gl[0]-15,K.belt+3.4,s*(K.w+2.6)),K.chrome?'chrome':'paint');add(at(bx(.4,4,6.6),K.gl[0]-18.1,K.belt+3.5,s*(K.w+2.6)),'chrome');add(at(bx(3,1.4,5),K.gl[0]-14,K.belt+1.2,s*(K.w-1.8)),'black');
  if(K.rails)add(at(new T.CylinderGeometry(.75,.75,K.gl[1]-K.gl[2]-14,6),(K.gl[1]+K.gl[2])/2,Math.max(...K.roof.map(p=>p[1]))-1.3,s*(cabW152(K,0,60)-4.6),0,0,Math.PI/2),kind==='suv'?'chrome':'black')}
 add(at(bx(K.X-K.B-46,3,K.w*2-30),(K.X+K.B)/2,K.sill-.6,0),'liner');
 for(const e of[1,-1]){const x=e>0?K.X+(K.chrome?6.6:3.5):K.B-(K.chrome?6.6:3.4),y=e>0?K.sill+(K.chrome?4:11.6):K.chrome?K.sill+4:sh(K.B)-7,g=new T.PlaneGeometry(22,5.2);g.rotateY(e*Math.PI/2);const[px,py,pw,ph]=SH152.plate;add(at(g,x+e*.5,y,0),'',(X,Y,Z)=>[px+pw*(.5-e*Z/22),py+ph*(.5-(Y-y)/5.2)])}
 if(K.chrome){for(const e of[1,-1]){const x=e>0?K.X:K.B,w=plan152(K,x)+3,pt=[];for(let i=0;i<=(q?14:7);i++){const t=i/(q?14:7)*2-1;pt.push(new T.Vector3(x+e*(4-9*Math.pow(Math.abs(t),5)),K.sill+4.4,t*w))}add(new T.TubeGeometry(new T.CatmullRomCurve3(pt),q?26:9,3,q?9:5),'chrome');for(const s of[-1,1]){const o=new T.SphereGeometry(1,...(q?[8,6]:[5,3]));o.scale(2.4,4.4,2.2);add(at(o,x+e*7.4,K.sill+5.4,s*13),'chrome')}}
  for(const s of[-1,1]){const f=new T.ConeGeometry(2.6,52,q?8:5);f.scale(1,1,.55);add(at(f,-85,45.6,s*(K.w-6.4),0,0,Math.PI/2+.10),'paint');const t=new T.SphereGeometry(2,...(q?[8,6]:[5,3]));t.scale(.8,1,.7);add(at(t,K.B-.2,43,s*(K.w-6.4)),'tail')}
  const o=new T.SphereGeometry(1,...(q?[8,6]:[5,3]));o.scale(5,1.2,1);add(at(o,K.X-10,sh(K.X-10)+3.6,0),'chrome')}
 else add(at(new T.CylinderGeometry(.22,.4,11,5),K.gl[2]+7,Math.max(...K.roof.map(p=>p[1]))+4.4,0,0,0,.62),'black');
 /* smooth normals across every seam of the shell; small parts keep their own */
 const N=new Float32Array(P.length),bag=new Map(),v=(k)=>[P[k*3],P[k*3+1],P[k*3+2]],key=k=>R[k]===3?'p'+k:Math.round(P[k*3]*20)+','+Math.round(P[k*3+1]*20)+','+Math.round(P[k*3+2]*20);const F=[];for(let i=0;i<I.length;i+=3){const a=v(I[i]),b=v(I[i+1]),c=v(I[i+2]),e=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],f=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]],l=Math.hypot(...n)||1;F.push(n,l);for(let k=0;k<3;k++){const j=key(I[i+k]);let s=bag.get(j);if(!s)bag.set(j,s=[]);s.push([n[0]/l,n[1]/l,n[2]/l,l])}}
 for(let i=0;i<I.length;i+=3){const n=F[i/3*2],l=F[i/3*2+1],u=[n[0]/l,n[1]/l,n[2]/l];for(let k=0;k<3;k++){const j=I[i+k];for(const s of bag.get(key(j)))if(s[0]*u[0]+s[1]*u[1]+s[2]*u[2]>.45)for(let d=0;d<3;d++)N[j*3+d]+=s[d]*s[3]}}
 for(let i=0;i<N.length;i+=3){const l=Math.hypot(N[i],N[i+1],N[i+2]);if(l<1e-6){N[i]=N[i+2]=0;N[i+1]=1;continue}/* where the cabin runs out into the hood */N[i]/=l;N[i+1]/=l;N[i+2]/=l}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('aR152',new T.Float32BufferAttribute(R,1));g.setIndex(I);g.userData.keep=true;return CARS152.geo[id]=g}
/* one wheel, axis along z, centre at the origin: rounded tyre, dished rim */
function wheel152(kind,q){const id='w'+kind+q;if(CARS152.geo[id])return CARS152.geo[id];const T=THREE,K=KIND152[kind],n=q>1?36:q?24:12,r=K.r,h=K.chrome?4.6:5.2,P=[],U=[],I=[],R=[],[wx,wy,ws]=SH152.wheel,[tx,ty,tw,th]=SH152.tread;
 const face=(p,s,rr)=>[wx+ws/2+Math.cos(p)*rr*ws/2*s,wy+ws/2-Math.sin(p)*rr*ws/2];/* [radius share, side offset, texture] */
 const ring=[[.0,h-2.4,0],[.18,h-1.7,0],[.62,h-1.5,0],[.70,h-.2,0],[.74,h,0],[.88,h+.5,0],[.96,h-.6,0],[1,h-1.9,0]];
 const strip=(rows)=>{for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){const a=rows[i]+j,b=a+1,c=rows[i+1]+j+1,d=rows[i+1]+j;I.push(a,b,c,a,c,d)}};
 for(const s of[1,-1]){const rows=ring.map(([f,z])=>{const o=P.length/3;for(let j=0;j<=n;j++){const p=-s*j/n*TAU;P.push(Math.cos(p)*r*f,Math.sin(p)*r*f,s*z);const u=face(p,s,f*.99);U.push(u[0]/1024,1-u[1]/1024);R.push(3)}return o});strip(rows)}
 const rows=[0,.5,1].map(t=>{const o=P.length/3,z=(h-1.9)*(1-2*t);for(let j=0;j<=n;j++){const p=-j/n*TAU;P.push(Math.cos(p)*r*(t===.5?1.004:1),Math.sin(p)*r*(t===.5?1.004:1),z);U.push((tx+tw*((j/n*3)%1.0001))/1024,1-(ty+th*t)/1024);R.push(3)}return o});strip(rows);
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('aR152',new T.Float32BufferAttribute(R,1));g.setIndex(I);g.computeVertexNormals();g.userData.keep=true;return CARS152.geo[id]=g}
/* ---------- the material ---------- */
const PLANAR152=`uniform sampler2D tMir152;uniform mat4 mMir152;uniform float uMir152,uLod152;
/* the street mirror holds what a camera under the road sees. A flat panel sees the same picture from a little higher up: follow the reflected ray to the houses and read it there */
vec4 plan152(vec3 P,vec3 R,float rough,float flat7){if(uMir152<.01||R.y<.02)return vec4(0.);vec4 c=mMir152*vec4(P+R*900.,1.);if(c.w<=0.)return vec4(0.);vec2 u=c.xy/c.w,e=abs(u-.5);float in7=1.-smoothstep(.40,.495,max(e.x,e.y));if(in7<=0.)return vec4(0.);return vec4(min(texture2D(tMir152,u,rough*uLod152).rgb,vec3(6.)),in7*uMir152*flat7);}`;
const NOISE152=`float h152(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n152(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h152(i),h152(i+vec3(1,0,0)),f.x),mix(h152(i+vec3(0,1,0)),h152(i+vec3(1,1,0)),f.x),f.y),mix(mix(h152(i+vec3(0,0,1)),h152(i+vec3(1,0,1)),f.x),mix(h152(i+vec3(0,1,1)),h152(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const GRADE152=`uniform vec4 uGrL152;uniform vec3 uGrG152;uniform float uGrK152;
/* the city's own grade, applied to the car's light: cool shade, warm sun, a little more colour in the middle. Exposure is kept */
vec3 grade152(vec3 c){float y=dot(c,vec3(.2126,.7152,.0722)),t=y/(1.+y);vec3 d=mix(vec3(-.05,.0,.07),vec3(.05,.01,-.05),smoothstep(.10,.62,t));vec3 o=c*(1.+d*uGrL152.w)*mix(vec3(1.),uGrG152,.5);float y2=dot(o,vec3(.2126,.7152,.0722));o=mix(vec3(y2),o,1.+.10*uGrL152.x*(1.-t));o*=y/max(dot(o,vec3(.2126,.7152,.0722)),1e-4);return mix(c,o,uGrK152);}`;
function uni152(sh){if(typeof ptUni152==='function'){ptInit152();ptUni152(sh)}const A=CARS152;sh.uniforms.tMir152=A.mirT;sh.uniforms.mMir152=A.mirM;sh.uniforms.uMir152=A.mirK;sh.uniforms.uLod152=A.mirL;sh.uniforms.uGrL152=A.gL;sh.uniforms.uGrG152=A.gG;sh.uniforms.uGrK152=A.gK;sh.uniforms.uWet152=A.wet}
function init152(){const A=CARS152,T=THREE;if(A.gG)return;A.gL.value=new T.Vector4(1,0,0,1);A.gG={value:new T.Vector3(1,1,1)};A.mirM.value=new T.Matrix4();const t=new T.DataTexture(new Uint8Array([128,128,128,255]),1,1,T.RGBAFormat);t.needsUpdate=true;A.flat=A.mirT.value=t}
function mat152(kind,o){init152();const T=THREE,s=sheet152(kind,o.px),p=o.paint||PAINT152.na,m=new(o.coat?T.MeshPhysicalMaterial:T.MeshStandardMaterial)({map:s.c,roughness:1,metalness:1,envMapIntensity:1.15});if(o.coat){m.clearcoat=1;m.clearcoatRoughness=.045}
 m.userData.car152=1;m.extensions={derivatives:true};const local={tM152:{value:s.m},tI152:{value:s.i},uDust152:{value:new T.Vector4(p.dust[0],p.dust[1],p.dust[2],p.amt)},uFade152:{value:new T.Vector2(p.fade,p.dull)}};
 m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,local);uni152(sh);sh.uniforms.uLamp152=CARS152.lamp;sh.uniforms.uNk152=typeof FX70==='undefined'?CARS152.nk:FX70.nrm;sh.uniforms.uRk152=typeof FX70==='undefined'?CARS152.rk:FX70.rgh;
  sh.vertexShader='attribute float aR152;varying float vR152,vS152;varying vec3 vO152,vW152,vE152;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  {mat4 M7=modelMatrix;
  #ifdef USE_INSTANCING
  M7=modelMatrix*instanceMatrix;
  #endif
  vO152=position;vR152=aR152;vW152=(M7*vec4(position,1.)).xyz;vE152=transposeMat3(mat3(M7))*(cameraPosition-vW152);vS152=fract(sin(dot(floor(M7[3].xz*.1),vec2(12.9898,78.233)))*4375.85);
  #ifdef MOVE152
  vS152=.37;
  #endif
  }`);
  sh.fragmentShader=`varying float vR152,vS152;varying vec3 vO152,vW152,vE152;uniform sampler2D tM152,tI152;uniform vec4 uDust152;uniform vec2 uFade152;uniform float uLamp152,uNk152,uRk152,uWet152;float rough152=.3,metal152=0.,paint152=0.,glass152=0.,dirt152=0.;
${NOISE152}\n${PLANAR152}\n${GRADE152}\n${typeof PTGLSL152==='string'?PTGLSL152:''}\n`+sh.fragmentShader.replace('#include <color_fragment>',`if(diffuseColor.a<.5)discard;diffuseColor.a=1.;
  vec3 m7=texture2D(tM152,vUv).rgb,i7=texture2D(tI152,vUv).rgb;paint152=i7.r;glass152=i7.g;float far7=1.-smoothstep(260.,900.,length(vViewPosition));vec3 q7=vO152+vS152*317.;
  {vec3 c7=vColor;/* sun bleached paint loses colour before it loses light */float y7=dot(c7,vec3(.2126,.7152,.0722));c7=mix(c7,vec3(y7)*1.08+.02,uFade152.x);diffuseColor.rgb*=mix(vec3(1.),c7,paint152);}
  if(glass152>.7){/* seats and wheel stand behind the pane: shift them with the eye */vec3 e7=normalize(vE152);if(vR152<.5&&abs(e7.z)>.12){vec2 o7=vO152.xy-e7.xy/abs(e7.z)*15.;vec2 u7=vec2((o7.x+106.)/212.*512.,844.+176.-(clamp(o7.y,31.,75.)-30.)/46.*176.)/1024.;diffuseColor.rgb=texture2D(map,vec2(clamp(u7.x,.004,.496),1.-u7.y)).rgb;diffuseColor.rgb*=diffuseColor.rgb*.9+.25;}}
  /* road film low down and behind the wheels, dust on what faces up, streaks where rain ran */
  float a7=n152(q7*.075)*.6+n152(q7*.31)*.4,up7=clamp(normalize(cross(dFdx(vW152),dFdy(vW152))).y,0.,1.);float low7=(1.-smoothstep(6.,30.,vW152.y+14.*(a7-.5)))*.85,run7=n152(vec3(q7.x*.5,q7.y*.03,q7.z*.5));
  dirt152=clamp((low7+up7*up7*.34*(.4+a7)*(1.-.7*uWet152)+.09*smoothstep(.52,.85,run7)*(1.-up7))*uDust152.w*(.6+.7*vS152),0.,.8);if(glass152>.5)dirt152*=.2;
  diffuseColor.rgb=mix(diffuseColor.rgb,uDust152.rgb*uDust152.rgb*(.7+.5*a7),dirt152*(1.-.35*uWet152));
  rough152=mix(m7.g+uFade152.y*paint152,.93-.35*uWet152,dirt152*uRk152);rough152=clamp(mix(.5,rough152+(a7-.5)*.05*paint152,uRk152),.035,1.);metal152=m7.b*(1.-dirt152);
  /* metallic flakes: only on paint, only close */
  float fl7=far7*paint152*(1.-dirt152);if(fl7>.02)diffuseColor.rgb*=1.+fl7*.05*(h152(floor(vO152*14.))-.5);`)
  .replace('#include <roughnessmap_fragment>','float roughnessFactor=rough152;').replace('#include <metalnessmap_fragment>','float metalnessFactor=metal152;')
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  if(uNk152>.01){/* relief from the painted height: no tangents needed */vec2 dx7=dFdx(vUv),dy7=dFdy(vUv);float h7=texture2D(tM152,vUv).r;vec2 dh7=vec2(texture2D(tM152,vUv+dx7).r-h7,texture2D(tM152,vUv+dy7).r-h7)*.55*uNk152*(1.-smoothstep(420.,1100.,length(vViewPosition)));vec3 sx7=dFdx(-vViewPosition),sy7=dFdy(-vViewPosition),r17=cross(sy7,normal),r27=cross(normal,sx7);float d7=dot(sx7,r17);if(abs(d7)>1e-7)normal=normalize(abs(d7)*normal-sign(d7)*(dh7.x*r17+dh7.y*r27));}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  totalEmissiveRadiance+=diffuseColor.rgb*i7.b*uLamp152*(1.-dirt152)*(vO152.x<0.?1.5:3.2);`)
  .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
  #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
  {vec3 wn7=inverseTransformDirection(geometry.normal,viewMatrix),r7=reflect(normalize(vW152-cameraPosition),wn7);vec4 p7=plan152(vW152,r7,roughnessFactor,smoothstep(.45,.85,wn7.y));radiance=mix(radiance,p7.rgb,p7.a);
  #ifdef CLEARCOAT
  vec3 cn7=inverseTransformDirection(geometry.clearcoatNormal,viewMatrix),cr7=reflect(normalize(vW152-cameraPosition),cn7);vec4 c7=plan152(vW152,cr7,.05,smoothstep(.45,.85,cn7.y));clearcoatRadiance=mix(clearcoatRadiance,c7.rgb,c7.a);
  #endif
  }
  #endif`)
  .replace('#include <aomap_fragment>',typeof PTUSE152==='function'?PTUSE152('vW152','inverseTransformDirection(normal,viewMatrix)')+'\n#include <aomap_fragment>':'#include <aomap_fragment>')
  .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>
  #ifdef CLEARCOAT
  material.clearcoat*=paint152*(1.-dirt152)*(1.-.6*uFade152.y);
  #endif`)
  .replace('#include <tonemapping_fragment>','gl_FragColor.rgb=grade152(gl_FragColor.rgb);\n#include <tonemapping_fragment>')};
 m.customProgramCacheKey=()=>'car152'+(o.coat?'c':'')+(o.move?'m':'');if(o.move)m.defines=Object.assign(m.defines||{},{MOVE152:1});CARS152.mats.add(m);return m}
/* ---------- parked cars of a clean city: same spots, same colours, same footprint as before ---------- */
const lv152=()=>{const phone=MOB||I.touch,l=gfxLevel();return{q:phone?(l>=2?1:0):l>=3?2:l>=1?1:0,px:phone||l<3?512:1024,coat:!phone&&l>=3}};
function mesh152(sc,geo,mat,n,name,cast){const im=new THREE.InstancedMesh(geo,mat,n);im.name=name;im.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);im.userData.depth7=1;im.castShadow=!!cast;im.receiveShadow=true;im.frustumCulled=false;sc.add(im);return im}
function pick152(base,p,i,taxi){if(taxi||base==='classic')return base;const f=FLEET152[base]||FLEET152.sedan;return f[Math.floor(cl68Hash(Math.round(p.x*1.7),Math.round(p.y*2.3),i*7+11)*f.length*.999)]}
function free152(){/* only the sheets of the level being built stay in memory */for(const k in CARS152.sheets){const s=CARS152.sheets[k];for(const t of[s.c,s.m,s.i])t.dispose()}for(const m of CARS152.mats)m.dispose();CARS152.mats.clear();CARS152.sheets={};CARS152.view=null}
function parked152(g,sc,c,st){if(!g||typeof document==='undefined')return false;const U=g.L.urb,sets={},signs=[],o=new THREE.Object3D(),col=new THREE.Color(),L=lv152(),phone=MOB||I.touch;free152();
 U.props.forEach((p,i)=>{if(p.k!=='ucar')return;const t=c.car[1+Math.floor(cl68Hash(Math.round(p.x*7.3),Math.round(p.y*3.1),i*13+3)*(c.car.length-1)*.999)],taxi=t[0]!=='#',cab=taxi||/f2b81f|c0281f|e6dcb8/.test(t),k=pick152(c.car[0],p,i,cab);(sets[k]=sets[k]||[]).push({p,t:taxi?'#20242a':t});if(cab)signs.push([p,taxi,KIND152[k]])});
 let n=0;for(const k in sets){const K=KIND152[k],list=sets[k],m=mat152(k,{px:L.px,coat:L.coat,paint:PAINT152[g.L.urb.style]||PAINT152.na}),b=mesh152(sc,body152(k,L.q),m,list.length,'car152_'+k,!phone),w=mesh152(sc,wheel152(k,L.q),m,list.length*4,'car152w_'+k,!phone);
  list.forEach(({p,t},i)=>{o.position.set(p.x,.6,p.y);o.rotation.set(0,-p.a,0);o.updateMatrix();b.setMatrixAt(i,o.matrix);b.setColorAt(i,col.copy(v3c(t)));const M=o.matrix.clone(),v=(cl68Hash(i,5,9)-.5)*.5;[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([e,s],j)=>{o.position.set(e*K.ax,K.r,s*(K.w-6));o.rotation.set(0,e>0?v:0,cl68Hash(i,j,4)*TAU);o.updateMatrix();o.matrix.premultiply(M);w.setMatrixAt(i*4+j,o.matrix);w.setColorAt(i*4+j,col.copy(v3c(t)))})});n+=list.length}
 if(signs.length){const y=K=>Math.max(...K.roof.map(q=>q[1])),lamp=mesh152(sc,cl68Geo([W69(8,7,24,0,4.4,0,'#ffffff'),W69(9,1.4,25,0,.7,0,'#2a2c2e'),W69(8.4,3,15,0,4.6,0,'#33363a')],1),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4,emissive:new THREE.Color(.5,.38,.12),emissiveIntensity:c.night?1.6:.25}),signs.length,'car152_sign',false);
  signs.forEach(([p,taxi,K],i)=>{o.position.set(p.x-6*Math.cos(p.a),.6+y(K)+.6,p.y-6*Math.sin(p.a));o.rotation.set(0,-p.a,0);o.updateMatrix();lamp.setMatrixAt(i,o.matrix);lamp.setColorAt(i,col.copy(v3c(taxi?'#f2b81f':'#fff6d8')))});
  const yel=signs.filter(q=>q[1]);if(yel.length){/* two-colour taxis: the whole roof skin in yellow, a hair above the body's own */const K=KIND152.sedan,rf=roof152(K),im=mesh152(sc,rf,new THREE.MeshStandardMaterial({roughness:.34,envMapIntensity:1.1}),yel.length,'car152_roof',false);yel.forEach(([p],i)=>{o.position.set(p.x,.6,p.y);o.rotation.set(0,-p.a,0);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,col.copy(v3c('#f2b81f')))})}}
 return n}
function roof152(K){const T=THREE,P=[],I=[],n=14,m=8,a=K.gl[2]-1,b=K.gl[1]-2;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,y=curve152(K.roof,x),t=y-3.2,w=cabW152(K,x,t)-1.4,y5=t+3.2*.62;for(let j=0;j<=m;j++){const f=j/m*2-1;P.push(x,y5+(y+1.1-y5)*(1-Math.pow(Math.abs(f),3.2))+.28,f*w)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const p=i*(m+1)+j;I.push(p,p+1,p+m+2,p,p+m+2,p+m+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();return g}
/* ---------- moving traffic of the North America cities: takes the place of the box cars, reads the same state ---------- */
const TRAF152=['sedan','suv','hatch','wagon'];
function traffic152(g,sc,s,cheap,b,part){if(typeof document==='undefined')return false;let v=CARS152.view;if(!v||v.sc!==sc){free152();const L=lv152();v=CARS152.view={sc,k:{},o:new THREE.Object3D(),M:new THREE.Matrix4(),c:new THREE.Color()};TRAF152.forEach((k,i)=>{const n=s.cars.filter((_,j)=>j%4===i).length||1,m=mat152(k,{px:L.px,coat:L.coat,move:1,paint:PAINT152.na});v.k[k]={b:mesh152(sc,body152(k,L.q),m,n,'car152_t_'+k,!cheap),w:mesh152(sc,wheel152(k,L.q),m,n*4,'car152w_t_'+k,!cheap)};for(const q of[v.k[k].b,v.k[k].w]){delete q.userData.depth7;/* these levels have no coloured instances in the depth pass: keep it so (HORIZON_73.md) */q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);q.count=0}b.meshes.push(v.k[k].b,v.k[k].w)})}
 const{o,M,c}=v,lit=b.meshes[2],night=AIR170.street.value.x;for(const k in v.k)v.k[k].b.count=v.k[k].w.count=0;
 s.cars.forEach((a,j)=>{if(Math.abs(a.x-g.P.x)>(cheap?800:1380)||a.x<-120||a.x>g.L.w+120)return;const kind=TRAF152[j%4],K=KIND152[kind],e=v.k[kind],i=e.b.count;if(i>=e.b.instanceMatrix.count)return;e.b.count++;
  o.position.set(a.x,.6,a.y);o.rotation.set(0,a.dir>0?0:Math.PI,a.brake?-.012:0);o.updateMatrix();M.copy(o.matrix);e.b.setMatrixAt(i,M);c.setHex(paint103[a.coat]).convertSRGBToLinear();e.b.setColorAt(i,c);
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([f,z],q)=>{o.position.set(f*K.ax,K.r,z*(K.w-6));o.rotation.set(0,0,-a.x*a.dir/K.r);o.updateMatrix();o.matrix.premultiply(M);e.w.setMatrixAt(i*4+q,o.matrix);e.w.setColorAt(i*4+q,c)});e.w.count+=4;
  /* lamps are light sources of their own, bright enough for the bloom */
  const hz=a.warning124>g.t&&Math.floor(g.t*3)%2===0,yh=curve152(K.sh,K.X)-5,yt=curve152(K.sh,K.B)-4;for(const z of[-1,1]){if(night>.17||hz)part(lit,a.x+a.dir*(K.X+.9),yh,a.y+z*26,1,3.4,8,hz?0xff8d17:0xfff3bf);if(a.brake||hz||night>.17)part(lit,a.x+a.dir*(K.B-.7),yt,a.y+z*29,1,3,7,hz?0xff8d17:a.brake?0xff3016:0x8b1710)}});
 for(const k in v.k)for(const q of[v.k[k].b,v.k[k].w]){q.visible=true;q.instanceMatrix.needsUpdate=true;q.instanceColor.needsUpdate=true}return true}
/* ---------- the scanned wreck: same model, but rust, old paint, glass and rubber now answer light differently ---------- */
function wreck152(m){if(!m||!m.isMeshStandardMaterial||m.userData.wreck152)return m;init152();m.extensions={derivatives:true};m.userData.wreck152=1;m.envMapIntensity=.8;m.roughness=1;m.metalness=0;const old=m.onBeforeCompile,prior=m.customProgramCacheKey();
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);uni152(sh);sh.uniforms.uNk152=typeof FX70==='undefined'?CARS152.nk:FX70.nrm;sh.uniforms.uRk152=typeof FX70==='undefined'?CARS152.rk:FX70.rgh;sh.vertexShader='varying vec3 vO152,vW152;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vO152=position;{vec4 w7=vec4(position,1.);
  #ifdef USE_INSTANCING
  w7=instanceMatrix*w7;
  #endif
  vW152=(modelMatrix*w7).xyz;}`);
  sh.fragmentShader=`varying vec3 vO152,vW152;uniform float uWet152,uNk152,uRk152;float rough152=.9,metal152=0.,pit152=0.;\n${NOISE152}\n${PLANAR152}\n${GRADE152}\n${typeof PTGLSL152==='string'?PTGLSL152:''}\n`+sh.fragmentShader.replace('#include <color_fragment>',`{/* what the photo shows decides what the surface is */
  vec3 c7=diffuseColor.rgb;float y7=dot(c7,vec3(.2126,.7152,.0722)),red7=smoothstep(1.25,2.1,c7.r/max(c7.g,.004)),dark7=1.-smoothstep(.012,.045,y7),a7=n152(vO152*.12)*.6+n152(vO152*.43)*.4,f7=n152(vO152*1.9);float up7=clamp(normalize(cross(dFdx(vW152),dFdy(vW152))).y,0.,1.);
  float rust7=clamp(red7*(1.-dark7)+smoothstep(.60,.78,a7)*.6*(1.-dark7),0.,1.),coat7=(1.-rust7)*(1.-dark7);
  c7=mix(c7*1.22,mix(vec3(.13,.052,.026),vec3(.27,.125,.058),a7)*(.55+.9*f7)*(.5+2.4*y7),rust7*.62);c7=mix(c7,vec3(.30,.26,.20)*(.7+.5*a7),up7*.16*(1.-uWet152));c7*=1.-.28*uWet152*(1.-dark7);diffuseColor.rgb=c7;pit152=rust7;
  rough152=mix(.86,mix(.42+.2*a7,.94-.12*f7,rust7),1.-dark7);rough152=mix(.85,rough152,uRk152);rough152=clamp(rough152-uWet152*(.18+.34*up7)*(1.-.35*rust7),.12,1.);metal152=coat7*.18+rust7*.06;}
  #include <color_fragment>`).replace('#include <roughnessmap_fragment>','float roughnessFactor=rough152;').replace('#include <metalnessmap_fragment>','float metalnessFactor=metal152;').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  {float k7=pit152*uNk152*(1.-smoothstep(180.,620.,length(vViewPosition)));if(k7>.02){vec3 p7=vO152*1.35;float o7=n152(p7);vec3 g7=vec3(n152(p7+vec3(.35,0.,0.))-o7,n152(p7+vec3(0.,.35,0.))-o7,n152(p7+vec3(0.,0.,.35))-o7);normal=normalize(normal-g7*k7*.85);}}`)
  .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
  #if defined(USE_ENVMAP)&&defined(RE_IndirectSpecular)
  {vec3 wn7=inverseTransformDirection(geometry.normal,viewMatrix),r7=reflect(normalize(vW152-cameraPosition),wn7);vec4 p7=plan152(vW152,r7,roughnessFactor,smoothstep(.5,.9,wn7.y)*uWet152);radiance=mix(radiance,p7.rgb,p7.a);}
  #endif`).replace('#include <aomap_fragment>',typeof PTUSE152==='function'?PTUSE152('vW152','inverseTransformDirection(normal,viewMatrix)')+'\n#include <aomap_fragment>':'#include <aomap_fragment>').replace('#include <tonemapping_fragment>','gl_FragColor.rgb=grade152(gl_FragColor.rgb);\n#include <tonemapping_fragment>')};
 m.customProgramCacheKey=()=>prior+'|wreck152';m.needsUpdate=true;return m}
/* ---------- every frame: connect the cars to the mirror, the weather, the night and the grade that already exist ---------- */
function cars152Frame(g,sc){const A=CARS152;if(!A.gG)return;const D=typeof fxCity690==='function'?fxCity690(g):null,own=sc.userData.mirror88,on=S.set.mir700!==false&&!(MOB||I.touch)&&gfxLevel()>=1;
 A.wet.value=VIS64.wet?VIS64.wet.value||0:0;const n=typeof AIR170!=='undefined'&&AIR170.street?AIR170.street.value.x:0,st=g.L.urb&&g.L.urb.st;A.lamp.value=lerp(A.lamp.value,(D&&(st&&st.night||D.night))?.5:clamp(n,0,1)*.55,.1);
 if(on&&D&&MIR7.on.value>.01&&MIR7.rt){A.mirT.value=MIR7.rt.texture;A.mirM.value.copy(MIR7.mat.value);A.mirK.value=MIR7.on.value;A.mirL.value=6}
 else if(on&&own&&own.mix.value>.01&&own.rt&&own.vp.value){A.mirT.value=own.rt.texture;A.mirM.value.copy(own.vp.value);A.mirK.value=own.mix.value*.9;A.mirL.value=0}
 else{A.mirK.value=0;A.mirT.value=A.flat}
 A.gK.value=S.set.grade700===false||gfxLevel()<1?0:1;if(D&&D.gain)A.gG.value.set(D.gain[0],D.gain[1],D.gain[2]);else A.gG.value.set(1,1,1)}
/* a picture may not be read while it is being drawn: the mirror passes call this around their render */
function mir152(off){const A=CARS152;if(!A.gG)return;if(off){A.keep=[A.mirK.value,A.mirT.value];A.mirK.value=0;A.mirT.value=A.flat}else if(A.keep){A.mirK.value=A.keep[0];A.mirT.value=A.keep[1];A.keep=null}}
if(window.__QA)window.__CAR152={KIND152,CARS152,body152,wheel152,sheet152,mat152,wreck152,curve152};
