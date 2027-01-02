/* 240.1: the far skyline of the eight North America cities.
   The ring behind them showed the Pripyat dusk photo. They now get a skyline of their own, drawn once per level in grey
   and tinted by the haze colour of the sky, so it follows the sky photo, dusk, night and weather. Pripyat keeps its photo. */
const SKY241={ /* top: tallest tower (share of the picture), n: buildings per layer, mark: landmark silhouette */
 m1:{top:.36,n:74,mark:'needle'},m2:{top:.46,n:86,mark:'twin'},m3:{top:.20,n:52},m4:{top:.26,n:74},
 m6:{top:.28,n:70},m7:{top:.42,n:82,mark:'mast'},m8:{top:.32,n:62},m9:{top:.50,n:96,mark:'spire'}};
/* Plan in units of the picture (0..1, y up from the bottom), far layer first. Own random stream: nothing else moves. */
function plan241(id,seed){
 const c=SKY241[id];if(!c)return null;const r=mulberry((seed||0)^0x241a7),base=.10,layers=[];
 for(let k=0;k<3;k++){const near=k/2,boxes=[],n=c.n+k*8;
  for(let i=0;i<n;i++){const core=.5+.5*Math.cos(((i+.5)/n-.5)*Math.PI*2),tall=Math.pow(r(),1.7)*(.35+.65*core);
   const w=(.0055+r()*.0085)*(1+near*.35),h=c.top*(1-near*.45)*(.16+.84*tall),x=(i+r()*.7)/n;
   boxes.push([x,w,h]);if(tall>.42&&r()<.6)boxes.push([x+w*.2,w*.6,h*(1.07+r()*.08)]);if(tall>.55&&r()<.4)boxes.push([x+w*.48,w*.05,h*(1.2+r()*.12)])}
  layers.push({tone:.86-.17*k,alpha:.55+.2*k,base,boxes})}
 const t=c.top,m=[];
 if(c.mark==='needle')m.push([.4945,.011,t*.34],[.4972,.0056,t*.95],[.4935,.013,t*.95,t*.90],[.4955,.009,t*.99,t*.95],[.4991,.0018,t*1.16]);
 else if(c.mark==='mast')m.push([.4955,.009,t*.45],[.4968,.0064,t*1.05],[.4945,.011,t*.92,t*.83],[.4962,.0076,t*.96,t*.92],[.4990,.0020,t*1.42]);
 else if(c.mark==='twin')m.push([.491,.018,t*.74],[.4935,.013,t*1.02],[.4955,.0014,t*1.24],[.5025,.0014,t*1.2]);
 else if(c.mark==='spire')m.push([.4895,.021,t*.62],[.4925,.015,t*.96],[.4955,.009,t*1.05],[.4992,.0016,t*1.3]);
 layers[1].boxes.push(...m);return layers}
/* Colour and coverage are two pictures: one picture with see-through edges would get dark outlines when filtered. */
function paint241(layers,W,H){
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d')]},[c0,tone]=mk(),[c1,mask]=mk();
 const g255=v=>{const n=Math.round(clamp(v,0,1)*255);return`rgb(${n},${n},${n})`};
 tone.fillStyle=g255(layers[0].tone);tone.fillRect(0,0,W,H);mask.fillStyle='#000';mask.fillRect(0,0,W,H);
 for(const l of layers){
  tone.fillStyle=g255(l.tone);mask.fillStyle=`rgba(255,255,255,${l.alpha})`;mask.beginPath();
  for(const [x,w,h,lo=0] of l.boxes)for(const wrap of[-1,0,1]){const px=(x+wrap)*W,pw=Math.max(1,w*W);if(px>W||px+pw<0)continue;
   const y=H*(1-l.base-h),hh=H*(h-lo);tone.fillRect(px,y,pw,hh+(lo?0:l.base*H));mask.rect(px,y,pw,hh+(lo?0:l.base*H))}
  mask.fill()}
 /* haze over the feet of the towers, solid at the bottom */
 const y0=H*.80,a=tone.createLinearGradient(0,y0,0,H*.92),b=mask.createLinearGradient(0,y0,0,H*.92);
 a.addColorStop(0,'rgba(235,235,235,0)');a.addColorStop(1,'rgba(235,235,235,1)');b.addColorStop(0,'rgba(255,255,255,0)');b.addColorStop(1,'rgba(255,255,255,1)');
 tone.fillStyle=a;tone.fillRect(0,y0,W,H-y0);mask.fillStyle=b;mask.fillRect(0,y0,W,H-y0);return[c0,c1]}
function skyline241(g,sc,T){
 const layers=g.m.city98&&plan241(g.m.id,g.m.seed);if(!layers)return false;
 const L=g.L,R=Math.max(L.w,L.h)*.5+2600,Hs=R*.42,W=MOB?2048:4096;
 const [map,alphaMap]=paint241(layers,W,W/8).map(c=>{const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.repeat.set(2,1);t.anisotropy=MOB?1:4;return t});
 const m=new T.MeshBasicMaterial({map,alphaMap,transparent:true,side:T.BackSide,fog:false,depthWrite:false,toneMapped:false});
 const ring=new T.Mesh(new T.CylinderGeometry(R,R,Hs,64,1,true),m);ring.name='Skyline 241';ring.position.set(L.w/2,Hs/2-60,L.h/2);ring.renderOrder=-4;
 /* the haze colour, pulled towards a cool grey: towers are glass and stone, not the green of the fields under the sky */
 ring.onBeforeRender=(r,s)=>{if(!s.fog)return;const f=s.fog.color,l=.3*f.r+.55*f.g+.15*f.b;m.color.setRGB(.4*f.r+.6*l*.94,.4*f.g+.6*l,.4*f.b+.6*l*1.1)};sc.add(ring);return true}
if(window.__QA)window.__S241={plan:plan241,paint:paint241,SKY:SKY241};
