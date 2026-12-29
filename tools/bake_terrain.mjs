// Bakes the hills that stand around the districts (assets/terrain73.png, 1024x1024): a warped ridged height field, thermal slumping, then hydraulic
// erosion with water droplets (each one picks up soil on the way down, and drops it where it slows). R,G = height (16 bit), B = where water ran.
// node tools/bake_terrain.mjs [droplets]
import fs from 'node:fs';import zlib from 'node:zlib';import path from 'node:path';
const N=1024,DROPS=+(process.argv[2]||900000);let seed=730;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const P=Array.from({length:512},()=>{const a=rnd()*Math.PI*2;return[Math.cos(a),Math.sin(a)]}),pm=new Uint16Array(1024);for(let i=0;i<512;i++)pm[i]=i;for(let i=511;i>0;i--){const j=rnd()*(i+1)|0;[pm[i],pm[j]]=[pm[j],pm[i]]}for(let i=0;i<512;i++)pm[i+512]=pm[i];
const g=(X,Y,x,y)=>{const v=P[pm[(X&511)+pm[Y&511]]];return v[0]*x+v[1]*y},noise=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y);x-=X;y-=Y;const u=x*x*x*(x*(x*6-15)+10),v=y*y*y*(y*(y*6-15)+10);return 1.5*((g(X,Y,x,y)*(1-u)+g(X+1,Y,x-1,y)*u)*(1-v)+(g(X,Y+1,x,y-1)*(1-u)+g(X+1,Y+1,x-1,y-1)*u)*v)};
const H=new Float32Array(N*N);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i/N*5.2,y=j/N*5.2,wx=x+.42*noise(x*1.3+9,y*1.3),wy=y+.42*noise(x*1.3,y*1.3+17);let a=.5,f=1,s=0,w=1;
 for(let o=0;o<7;o++){const c=Math.cos(o*1.1),q=Math.sin(o*1.1);/* every octave turned, so ridges do not run in parallel */let r=1-Math.abs(noise((wx*c-wy*q)*f+o*31,(wx*q+wy*c)*f+o*7));r*=r*w;s+=r*a;w=Math.min(1,Math.max(0,r*1.9));f*=2.03;a*=.48}const broad=.5+.5*noise(x*.55+40,y*.55);H[j*N+i]=s*(.35+.8*broad)}
let lo=1e9,hi=-1e9;for(const v of H){lo=Math.min(lo,v);hi=Math.max(hi,v)}for(let i=0;i<H.length;i++)H[i]=((H[i]-lo)/(hi-lo))**1.25*150;/* in cells */
const flow=new Float32Array(N*N),R=3,brush=[];{let s=0;for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const w=Math.max(0,R-Math.hypot(x,y));if(w){brush.push([x,y,w]);s+=w}}brush.forEach(b=>b[2]/=s)}
const thermal=n=>{for(let k=0;k<n;k++)for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const i=y*N+x;for(const d of[1,-1,N,-N]){const e=H[i]-H[i+d];if(e>1.15){const m=(e-1.15)*.22;H[i]-=m;H[i+d]+=m}}}};
thermal(4);
for(let k=0;k<DROPS;k++){let x=2+rnd()*(N-5),y=2+rnd()*(N-5),dx=0,dy=0,sp=1,wa=1,sed=0;
 for(let t=0;t<70;t++){const X=x|0,Y=y|0,u=x-X,v=y-Y,i=Y*N+X,a=H[i],b=H[i+1],c=H[i+N],d=H[i+N+1],gx=(b-a)*(1-v)+(d-c)*v,gy=(c-a)*(1-u)+(d-b)*u,h=a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v;
  dx=dx*.08-gx*.92;dy=dy*.08-gy*.92;const l=Math.hypot(dx,dy);if(l<1e-5)break;dx/=l;dy/=l;x+=dx;y+=dy;flow[i]+=wa;const rim=Math.min(x,y,N-1-x,N-1-y);if(rim<R+2)break;const soft=Math.min(1,(rim-R-2)/40);/* no digging at the rim, where the water leaves the map */
  const X2=x|0,Y2=y|0,u2=x-X2,v2=y-Y2,j=Y2*N+X2,h2=H[j]*(1-u2)*(1-v2)+H[j+1]*u2*(1-v2)+H[j+N]*(1-u2)*v2+H[j+N+1]*u2*v2,dh=h2-h,cap=Math.max(-dh,.012)*sp*wa*3.2;
  if(sed>cap||dh>0){const m=dh>0?Math.min(dh,sed):(sed-cap)*.28;sed-=m;H[i]+=m*(1-u)*(1-v);H[i+1]+=m*u*(1-v);H[i+N]+=m*(1-u)*v;H[i+N+1]+=m*u*v}
  else{const m=Math.min((cap-sed)*.24,-dh,.35)*soft;sed+=m;for(const[bx,by,w]of brush)H[i+by*N+bx]-=m*w}
  sp=Math.min(3.2,Math.sqrt(Math.max(0,sp*sp*.96-dh*2.4)));wa*=.985}}
thermal(2);
lo=1e9;hi=-1e9;for(const v of H){lo=Math.min(lo,v);hi=Math.max(hi,v)}
const W=N*3+1,raw=Buffer.alloc(W*N);let nan=0;for(let y=0;y<N;y++){raw[y*W]=2;for(let x=0;x<N;x++){const i=y*N+x,q=Math.round((H[i]-lo)/(hi-lo)*16383)<<2;if(!Number.isFinite(H[i]))nan++;const o=y*W+1+x*3;raw[o]=q>>8;raw[o+1]=q&255;raw[o+2]=Math.min(255,Math.round(Math.log2(1+flow[i])*22))}}
for(let y=N-1;y>0;y--)for(let k=1;k<W;k++)raw[y*W+k]=(raw[y*W+k]-raw[(y-1)*W+k])&255;/* PNG "up" filter */
const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=T[(c^x)&255]^(c>>>8);return~c>>>0},chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(b.length+8);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc(b),b.length+4);return o},ih=Buffer.alloc(13);ih.writeUInt32BE(N);ih.writeUInt32BE(N,4);ih[8]=8;ih[9]=2;
const out=path.join(import.meta.dirname,'../assets/terrain73.png');fs.writeFileSync(out,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]));console.log('terrain73.png',fs.statSync(out).size,'relief',(hi-lo).toFixed(1),'cells, bad',nan);
