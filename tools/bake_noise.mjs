// Bakes the tiling 3D noise that the city shaders read (assets/noise3d.png, 128^3 as 16x8 slices). Uses FastNoise Lite 1.1.1 (MIT).
// npm i --no-save fastnoise-lite@1.1.1 && node tools/bake_noise.mjs
import fs from 'node:fs';import zlib from 'node:zlib';import path from 'node:path';import {pathToFileURL} from 'node:url';
const lib=process.env.FNL||'fastnoise-lite',FNL=(await import(lib.startsWith('/')?pathToFileURL(lib):lib)).default;
const N=128,CELLS=16,noise=new FNL(690);noise.SetNoiseType(FNL.NoiseType.OpenSimplex2S);noise.SetFrequency(1);
const v=new Float32Array(N**3),k=CELLS/N,f=(x,y,z)=>noise.GetNoise(x*k*.8,y*k*.8,z*k*.8);
// blend eight copies one period apart, so every edge meets its opposite; dividing by the weight norm keeps the contrast even
let m=0,q=0;for(let z=0,i=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++,i++){let s=0,w2=0;for(let c=0;c<8;c++){const s5=t=>t*t*t*(t*(t*6-15)+10),wx=c&1?s5(x/N):1-s5(x/N),wy=c&2?s5(y/N):1-s5(y/N),wz=c&4?s5(z/N):1-s5(z/N),w=wx*wy*wz;if(w<1e-6)continue;s+=w*f(x-(c&1?N:0),y-(c&2?N:0),z-(c&4?N:0));w2+=w*w}v[i]=s/Math.sqrt(w2);m+=v[i];q+=v[i]*v[i]}
m/=v.length;const sd=Math.sqrt(q/v.length-m*m);
const W=N*16,H=N*8,raw=Buffer.alloc((W+1)*H);for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++)raw[(Math.floor(z/16)*N+y)*(W+1)+1+(z%16)*N+x]=Math.max(0,Math.min(255,Math.round((.5+(v[z*N*N+y*N+x]-m)/sd*.118)*255)));
const crcT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0}),crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return~c>>>0};
const chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(b.length+8);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc(b),b.length+4);return o},ih=Buffer.alloc(13);ih.writeUInt32BE(W);ih.writeUInt32BE(H,4);ih[8]=8;
const out=path.join(import.meta.dirname,'../assets/noise3d.png');fs.writeFileSync(out,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]));console.log('noise3d.png',fs.statSync(out).size,'sd',sd.toFixed(3));
