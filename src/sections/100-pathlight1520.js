/* ===================== 152.0: path-traced light (CARS_152.md, second part) =====================
   Real light paths, traced on the processor against the houses of the level: from thousands of points in the streets, rays go out in all
   directions, bounce up to three times on ground and walls, and at every hit ask whether the sun is visible. The result is kept in a small
   3D texture (how much sky a place sees, and the coloured light that walls and ground throw at it) which streets, walls and cars read.
   The sun and the houses do not move, so it is traced once per mission, in slices of a few milliseconds, and faded in when it is ready.
   Cities only (fxCity690), on computers from High. Inside houses it is neutral: rooms keep the light they had. */
const PT152={on:{value:0},tex:{value:null},org:{value:null},inv:{value:null},job:null,sc:null,done:0,rays:0,want:0};
const PT152_LIST=[['path152','Path-traced light','Sun and sky light bounces between walls, ground and cars']];
const PTALB152={brick:[.30,.135,.085],plaster:[.44,.37,.28],concrete:[.27,.26,.24],marble:[.50,.46,.40]};
function budget152(level,phone){return phone||level<2?null:level===2?{cell:58,rays:40}:level===3?{cell:46,rays:56}:{cell:40,rays:80}}
/* the scene as boxes: [x0,y0(up),z0,x1,y1,z1,r,g,b] */
function boxes152(U){const e=U_T/2,pal=U.st.pal,avg=pal?pal.map(c=>v3c(c)).reduce((a,c)=>[a[0]+c.r/pal.length,a[1]+c.g/pal.length,a[2]+c.b/pal.length],[0,0,0]):null;return U.bld.map(b=>{const a=(PTALB152[b.fac]||PTALB152.concrete).slice();if(avg&&b.fac==='plaster')for(let i=0;i<3;i++)a[i]=.25*a[i]+.62*avg[i];return[b.x0-e,0,b.y0-e,b.x1+e,U_CEIL+(b.fl-1)*U_FL+10,b.y1+e,...a]})}
/* nearest hit of a ray: distance, and the face it met in H152 (axis, sign, box) */
const H152={t:0,ax:0,sg:0,b:-1};
function hit152(B,ox,oy,oz,dx,dy,dz,any){let best=1e9,ax=-1,sg=0,bi=-1;const ix=1/(dx||1e-9),iy=1/(dy||1e-9),iz=1/(dz||1e-9);
 for(let i=0;i<B.length;i++){const b=B[i],x0=(b[0]-ox)*ix,x1=(b[3]-ox)*ix,y0=(b[1]-oy)*iy,y1=(b[4]-oy)*iy,z0=(b[2]-oz)*iz,z1=(b[5]-oz)*iz,nx=x0<x1?x0:x1,fx=x0<x1?x1:x0,ny=y0<y1?y0:y1,fy=y0<y1?y1:y0,nz=z0<z1?z0:z1,fz=z0<z1?z1:z0,n=nx>ny?(nx>nz?nx:nz):(ny>nz?ny:nz),f=fx<fy?(fx<fz?fx:fz):(fy<fz?fy:fz);
  if(n<f&&n>1e-3&&n<best){if(any)return true;best=n;bi=i;ax=n===nx?0:n===ny?1:2;sg=ax===0?(dx>0?-1:1):ax===1?(dy>0?-1:1):(dz>0?-1:1)}}
 if(any)return false;if(dy<0){const t=-oy/dy;if(t<best){best=t;ax=1;sg=1;bi=-2}}H152.t=best;H152.ax=ax;H152.sg=sg;H152.b=bi;return bi!==-1}
/* one path from a point: adds the light it brings back to out[0..2]; returns true when it left straight into the sky */
function path152(J,ox,oy,oz,dx,dy,dz,out){const B=J.B,S=J.sun,E=J.sunC,K=J.sky,r=J.r;let tr=1,tg=1,tb=1;
 for(let n=0;n<4;n++){if(!hit152(B,ox,oy,oz,dx,dy,dz)){if(!n)return true;const u=Math.max(0,dy)*.5+.5;out[0]+=tr*K[0]*u;out[1]+=tg*K[1]*u;out[2]+=tb*K[2]*u;return false}if(n===3)return false;
  const{t,ax,sg,b}=H152,a=b===-2?J.gnd:B[b],o=b===-2?0:6;ox+=dx*t;oy+=dy*t;oz+=dz*t;tr*=a[o];tg*=a[o+1];tb*=a[o+2];if(ax===0)ox+=sg*.5;else if(ax===1)oy+=sg*.5;else oz+=sg*.5;
  const nl=(ax===0?S[0]:ax===1?S[1]:S[2])*sg;J.n+=1;if(nl>0&&!hit152(B,ox,oy,oz,S[0],S[1],S[2],true)){out[0]+=tr*E[0]*nl;out[1]+=tg*E[1]*nl;out[2]+=tb*E[2]*nl}
  /* next direction: cosine around the face */
  const z=2*r()-1,p=r()*TAU,q=Math.sqrt(Math.max(0,1-z*z));dx=q*Math.cos(p);dy=z;dz=q*Math.sin(p);if(ax===0)dx+=sg;else if(ax===1)dy+=sg;else dz+=sg;const l=Math.hypot(dx,dy,dz)||1;dx/=l;dy/=l;dz/=l}return false}
function start152(g,b,sun,sunC,sky,gnd){const U=g.L.urb,c=b.cell,B=boxes152(U),pad=120,x0=-pad,z0=-pad,nx=Math.ceil((g.L.w+pad*2)/c)+1,nz=Math.ceil((g.L.h+pad*2)/c)+1,top=Math.max(300,...B.map(q=>q[4]))+60,ny=clamp(Math.ceil(top/(c*1.5))+1,5,16),dy=top/(ny-1);
 return{B,c,x0,z0,nx,ny,nz,dy,rays:b.rays,sun,sunC,sky,gnd,i:0,n:0,r:mulberry((g.m.seed||1)*7+152),v:new Float32Array(nx*ny*nz*4)}}
/* works until the clock says stop; true when every point is done */
function step152(J,ms){const t0=performance.now(),N=J.nx*J.ny*J.nz,out=[0,0,0],R=J.rays,go=2.399963;while(J.i<N){const i=J.i++,x=i%J.nx,y=((i/J.nx)|0)%J.ny,z=(i/(J.nx*J.ny))|0,px=J.x0+x*J.c,py=Math.max(6,y*J.dy),pz=J.z0+z*J.c;let solid=false;for(const b of J.B)if(px>b[0]&&px<b[3]&&pz>b[2]&&pz<b[5]&&py<b[4]){solid=true;break}
   const k=i*4;if(solid){J.v[k+3]=-1;continue}out[0]=out[1]=out[2]=0;let up=0,all=0;const ph=J.r()*TAU,j0=J.r();
   /* directions spread evenly over the sphere (golden spiral), turned at random for each point */
   for(let s=0;s<R;s++){const h=1-2*(s+j0)/R,q=Math.sqrt(Math.max(0,1-h*h)),a=s*go+ph,w=Math.max(0,h);all+=w;if(path152(J,px,py,pz,q*Math.cos(a),h,q*Math.sin(a),out))up+=w}
   J.v[k]=out[0]/R;J.v[k+1]=out[1]/R;J.v[k+2]=out[2]/R;J.v[k+3]=all?up/all:1;if((i&7)===0&&performance.now()-t0>ms)return false}return true}
/* grain out (one blur that never crosses a wall), then into bytes. Points inside houses are neutral: full sky, no added light */
function pack152(J){const{nx,ny,nz,v}=J,o=new Float32Array(v.length),id=(x,y,z)=>(x+nx*(y+ny*z))*4;for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const k=id(x,y,z);if(v[k+3]<0){o[k+3]=1;continue}let w=0,s=[0,0,0,0];for(let c=-1;c<=1;c++)for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Y=y+b,Z=z+c;if(X<0||Y<0||Z<0||X>=nx||Y>=ny||Z>=nz)continue;const q=id(X,Y,Z);if(v[q+3]<0)continue;const m=(a?1:2)*(b?1:2)*(c?1:2);w+=m;for(let e=0;e<4;e++)s[e]+=v[q+e]*m}for(let e=0;e<4;e++)o[k+e]=s[e]/w}
 const d=new Uint8Array(o.length),b=n=>Math.round(clamp(n,0,1)*255);for(let k=0;k<o.length;k+=4){for(let e=0;e<3;e++)d[k+e]=b(Math.sqrt(o[k+e]/2));d[k+3]=b(o[k+3])}return d}
const PTGLSL152=`
#if __VERSION__ >= 300
uniform highp sampler3D uPt152;
#endif
uniform float uPk152;uniform vec3 uPo152,uPi152;
/* a: share of the sky this place sees; rgb: light thrown at it. Read a little in front of the surface, so a wall takes its own side */
vec4 pt152(vec3 P,vec3 N){
#if __VERSION__ >= 300
 vec3 q=(P+N*26.-uPo152)*uPi152;vec2 e=abs(q.xz-.5);float in7=(1.-smoothstep(.46,.5,max(e.x,e.y)))*(1.-smoothstep(.92,1.,q.y))*uPk152;if(in7<=0.)return vec4(0.,0.,0.,1.);vec4 c=textureLod(uPt152,q,0.);return vec4(c.rgb*c.rgb*2.*in7,mix(1.,c.a,in7));
#else
 return vec4(0.,0.,0.,1.);
#endif
}
`;
/* what every reader does with it, placed before the ambient occlusion of the material */
const PTUSE152=(pos,nor)=>`if(uPk152>.01){vec4 p152=pt152(${pos},${nor});float s152=smoothstep(0.,1.,p152.a);reflectedLight.indirectDiffuse*=.16+.88*s152;reflectedLight.indirectDiffuse+=diffuseColor.rgb*p152.rgb*1.5;reflectedLight.indirectSpecular*=.36+.64*s152;}`;
function ptUni152(sh){ptInit152();sh.uniforms.uPt152=PT152.tex;sh.uniforms.uPk152=PT152.on;sh.uniforms.uPo152=PT152.org;sh.uniforms.uPi152=PT152.inv}
function ptInit152(){if(!PT152.org.value){PT152.org.value=new THREE.Vector3();PT152.inv.value=new THREE.Vector3(1,1,1)}}
function ptFree152(){if(PT152.tex.value)PT152.tex.value.dispose();PT152.tex.value=null;PT152.job=null;PT152.done=0;PT152.on.value=0}
let last152=0;const dt152=t=>{const d=t-last152;last152=t;return d>0&&d<1?d:.016};
function path152Frame(g,sc,dt){const P=PT152,D=fxCity690(g),phone=MOB||I.touch,b=D&&S.set.hq!==false&&on70('path152')&&V3.r.capabilities.isWebGL2?budget152(gfxLevel(),phone):null;ptInit152();
 if(P.sc!==sc){ptFree152();P.sc=sc}if(!b||!g.L.urb||!V3.sun){P.on.value=0;return}
 if(!P.done&&!P.job&&V3.ready&&g.t>.6){const s=V3.sun,d=V3.sunDir,h=V3.hemi?V3.hemi.color:{r:.6,g:.7,b:.9},act=ACTS[g.m.act],dark=act.dark||act.base===3||g.L.urb.st.night,k=dark?.12:.62,l=Math.hypot(d.x,d.y,d.z)||1,al=albedo71(g);P.job=start152(g,b,[d.x/l,Math.max(.05,d.y/l),d.z/l],[s.color.r*s.intensity,s.color.g*s.intensity,s.color.b*s.intensity],[h.r*k,h.g*k,h.b*k],al)}
 if(P.job){const J=P.job;/* a slow frame gets a smaller slice */if(step152(J,dt>.034?1.2:2.6)){const T=THREE,t=new T.DataTexture3D(pack152(J),J.nx,J.ny,J.nz);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.ClampToEdgeWrapping;t.unpackAlignment=1;t.needsUpdate=true;P.tex.value=t;P.inv.value.set(1/(J.nx*J.c),1/(J.ny*J.dy),1/(J.nz*J.c));P.org.value.set(J.x0-J.c/2,-J.dy/2,J.z0-J.c/2);P.rays=J.n;P.job=null;P.done=1}}
 P.on.value=P.done?lerp(P.on.value,1,.03):0}
if(window.__QA)window.__PT152={PT152,boxes152,hit152,path152,start152,step152,pack152,budget152};
