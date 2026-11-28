/* v65 Colosseum arena floor. The Romans spread fine sand (harena) over the wooden arena floor and raked it between games:
   a compacted, pale yellow-beige surface with fine grain, small pebbles and trodden patches, not wind-blown dune ripples.
   The sand is a tileable procedural texture (grain + pebbles + soft patches, also used as the bump map) on a ring-subdivided
   disc whose vertex colours carry large-scale variation (sun-bleached middle, darker trodden ring and shaded edge by the
   podium wall), so the 6-7 m texture tile never reads as a repeat. */
let ARENA_TX=null;
function arenaSandTex(){if(ARENA_TX)return ARENA_TX;const S=MOB?512:1024,k=S/1024;
 ARENA_TX=v3TexCanvas(S,S,(x,W,H)=>{const r=mulberry(651);
  const vn=n=>{const g=new Float32Array(n*n);for(let i=0;i<n*n;i++)g[i]=r();const sm=t=>t*t*(3-2*t);
   return(u,v)=>{u*=n;v*=n;const i0=Math.floor(u),j0=Math.floor(v),fu=sm(u-i0),fv=sm(v-j0),a=(i,j)=>g[((j%n+n)%n)*n+((i%n+n)%n)];
    return(a(i0,j0)*(1-fu)+a(i0+1,j0)*fu)*(1-fv)+(a(i0,j0+1)*(1-fu)+a(i0+1,j0+1)*fu)*fv}};
  const n1=vn(3),n2=vn(9),n3=vn(27),im=x.createImageData(W,H),d=im.data;
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const u=i/W,v=j/H,m=.5*n1(u,v)+.32*n2(u,v)+.18*n3(u,v),gr=r()+r()-1;
   const l=.93+(m-.5)*.3+gr*.09,w=(m-.5)*.06;const q=(j*W+i)*4;
   d[q]=Math.min(255,192*l*(1+w));d[q+1]=Math.min(255,162*l);d[q+2]=Math.min(255,114*l*(1-w*1.5));d[q+3]=255}
  x.putImageData(im,0,0);
  const wrap=f=>{for(const ox of[-W,0,W])for(const oy of[-H,0,H]){x.save();x.translate(ox,oy);f();x.restore()}};
  // trodden marks: soft darker scuffs and a few faint rake lines
  for(let i=0;i<14;i++){const px=r()*W,py=r()*H,a=r()*TAU,len=(40+r()*120)*k,wd=(10+r()*22)*k;wrap(()=>{x.save();x.translate(px,py);x.rotate(a);
   const gr=x.createLinearGradient(0,-wd,0,wd);gr.addColorStop(0,'rgba(90,70,45,0)');gr.addColorStop(.5,`rgba(90,70,45,${.05+r()*.06})`);gr.addColorStop(1,'rgba(90,70,45,0)');
   x.fillStyle=gr;x.fillRect(-len/2,-wd,len,wd*2);x.restore()})}
  for(let i=0;i<5;i++){const py=r()*H,a=(r()-.5)*.3;wrap(()=>{x.save();x.translate(0,py);x.rotate(a);x.strokeStyle='rgba(120,98,70,.06)';x.lineWidth=1.2*k;
   for(let s=0;s<6;s++){x.beginPath();x.moveTo(-W*.2,s*5*k);x.lineTo(W*1.2,s*5*k+(r()-.5)*6*k);x.stroke()}x.restore()})}
  // pebbles and coarse grains (dark, light and reddish), drawn wrapped so the tile stays seamless
  const N=MOB?900:3200;for(let i=0;i<N;i++){const px=r()*W,py=r()*H,rad=(.5+r()*r()*2.4)*k,t=r(),ro=r()*TAU,ry=.55+r()*.45,
   col=t<.5?`rgba(88,70,50,${.22+r()*.3})`:t<.82?`rgba(242,230,205,${.28+r()*.35})`:`rgba(150,104,72,${.3+r()*.3})`;
   wrap(()=>{x.fillStyle=col;x.beginPath();x.ellipse(px,py,rad,rad*ry,ro,0,TAU);x.fill()})}});
 ARENA_TX.wrapS=ARENA_TX.wrapT=THREE.RepeatWrapping;return ARENA_TX}
function arenaDisc(A,Bh){const T=THREE,TILE=300,NR=MOB?20:36,NS=MOB?72:128,r=mulberry(652),P=[],U=[],C=[],I=[];
 const w=[];for(let i=0;i<6;i++)w.push([(r()-.5)*.0022,(r()-.5)*.0022,r()*TAU,.025+r()*.02]);   // smooth, non-repeating variation
 const col=(x,z,t)=>{let m=1;for(const[a,b,p,s]of w)m+=Math.sin(x*a+z*b+p)*s;
  m*=1+.05*(1-Math.min(1,t/.55));                       // sun-bleached, freshly raked middle
  m*=1-.07*Math.exp(-(((t-.78)/.09)**2));                  // trodden ring where fighters circled
  m*=1-.16*Math.max(0,(t-.9)/.1);                        // sand piled and shaded against the podium wall
  return m};
 for(let i=0;i<=NR;i++){const t=i/NR;for(let j=0;j<NS;j++){const a=j/NS*TAU,x=Math.cos(a)*A*t,z=Math.sin(a)*Bh*t;P.push(x,0,z);U.push(x/TILE,z/TILE);
  const m=col(x,z,t);C.push(m,m*.985,m*.96);if(i===0)break}}
 const id=(i,j)=>i===0?0:1+(i-1)*NS+(j%NS);
 for(let i=0;i<NR;i++)for(let j=0;j<NS;j++){if(i===0){I.push(0,id(1,j+1),id(1,j));continue}const a=id(i,j),b=id(i,j+1),c=id(i+1,j+1),d=id(i+1,j);I.push(a,b,c,a,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));
 g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();
 if(g.attributes.normal.getY(1)<0){for(let q=0;q<I.length;q+=3){const s=I[q+1];I[q+1]=I[q+2];I[q+2]=s}g.setIndex(I);g.computeVertexNormals()}
 g.computeBoundingSphere();return g}
