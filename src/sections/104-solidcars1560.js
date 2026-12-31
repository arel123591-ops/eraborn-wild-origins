/* ================= 156.0 solid cars: the moving cars of 155 stop bullets, work as cover, carry whoever stands on them and cannot be walked through =================
   Two boxes per car, body and cabin, both turning with it: low shots over the hood pass, shots at the cabin do not.
   Only the 3D views draw these cars, so only the 3D views feel them. Everything asks through solid156(g); without cars every hook is a no-op.
   Sniper Ops keeps its own street traffic (152), which is still scenery. */
const BOX156={},BASE156=[[0,96,37,0,41],[-11,52,31,41,63]];/* middle, half length, half width, bottom, top */
function box156(c){const k=c.kind;if(!k||typeof KIND152==='undefined'||!KIND152[k])return BASE156;if(BOX156[k])return BOX156[k];
 const K=KIND152[k],top=a=>Math.max(...a.map(p=>p[1])),sh=top(K.sh),body=sh<=48?41:sh-3,n=K.roof.length;/* a standing hero shoots over an ordinary hood (42), not over the one of a tall car */
 return BOX156[k]=[[(K.B+K.X)/2,(K.X-K.B)/2-2,K.w-2,0,body],[(K.roof[0][0]+K.roof[n-1][0])/2,(K.roof[n-1][0]-K.roof[0][0])/2-9,K.w-8,body,top(K.roof)-1.5]]}
function solid156(g){const C=typeof CITY155==='undefined'?null:CITY155;return g&&g.v3&&!g.snipe&&C&&C.live&&C.g===g&&C.cars.length?C.cars:null}
/* the car that covers a point at height h, or null */
function hit156(g,x,y,r,h){const L=solid156(g);if(!L)return null;for(const c of L){if(c.off||c.me)continue;/* 170: the hero's own car is part of the hero */const dx=x-c.x,dy=y-c.y,R=112+r;if(dx*dx+dy*dy>R*R)continue;const s=Math.sin(c.a),o=Math.cos(c.a),lx=dx*o+dy*s,lz=Math.abs(dy*o-dx*s),z=h-(c.z||0);for(const b of box156(c))if(z>=b[3]&&z<b[4]&&lz<b[2]+r&&Math.abs(lx-b[0])<b[1]+r)return c}return null}
/* does a body with radius r and feet at z touch a part it cannot step onto? [car, push x, push y, depth] */
function touch156(g,x,y,r,z){const L=solid156(g);if(!L)return null;for(const c of L){if(c.off||c.me)continue;const dx=x-c.x,dy=y-c.y,R=112+r;if(dx*dx+dy*dy>R*R)continue;const s=Math.sin(c.a),o=Math.cos(c.a),lx=dx*o+dy*s,lz=dy*o-dx*s;for(const b of box156(c)){if(b[4]+(c.z||0)<=z+DSTEP||b[3]+(c.z||0)>=z+DBODY)continue;const u=lx-b[0],qx=clamp(u,-b[1],b[1]),qz=clamp(lz,-b[2],b[2]),ex=u-qx,ez=lz-qz,d=Math.hypot(ex,ez);if(d>=r)continue;let nx,nz,pen;if(d>1e-6){nx=ex/d;nz=ez/d;pen=r-d}else{const px=b[1]+r-Math.abs(u),pz=b[2]+r-Math.abs(lz);if(px<pz){nx=u<0?-1:1;nz=0;pen=px}else{nx=0;nz=lz<0?-1:1;pen=pz}}return[c,nx*o-nz*s,nx*s+nz*o,pen]}}return null}
function push156(g,o,r,z){let hit=false;if(g.raw170)return hit;for(let q=0;q<3;q++){const t=touch156(g,o.x,o.y,r,z);if(!t)break;hit=true;o.x+=t[1]*(t[3]+.01);o.y+=t[2]*(t[3]+.01);if(o.vx!==undefined){const v=o.vx*t[1]+o.vy*t[2];if(v<0){o.vx-=v*t[1];o.vy-=v*t[2]}}}return hit}
/* highest part under (x,y) that feet at height z can stand on */
function floor156(g,x,y,z,m){const L=solid156(g);let f=0;if(L)for(const c of L){if(c.off)continue;const dx=x-c.x,dy=y-c.y;if(dx*dx+dy*dy>14400)continue;const s=Math.sin(c.a),o=Math.cos(c.a),lx=dx*o+dy*s,lz=Math.abs(dy*o-dx*s);for(const b of box156(c)){const t=b[4]+(c.z||0);if(t<=z+DSTEP&&t>f&&lz<b[2]+m&&Math.abs(lx-b[0])<b[1]+m)f=t}}return f}
/* who stands on a car goes where it goes */
function before156(g){const P=g.P,L=solid156(g);let on=null;P.on156=null;if(L&&(P.z||0)>12)for(const c of L){if(c.off)continue;const dx=P.x-c.x,dy=P.y-c.y;if(dx*dx+dy*dy>14400)continue;const s=Math.sin(c.a),o=Math.cos(c.a),lx=dx*o+dy*s,lz=dy*o-dx*s;if(box156(c).some(b=>Math.abs(b[4]+(c.z||0)-P.z)<3&&Math.abs(lz)<b[2]+5&&Math.abs(lx-b[0])<b[1]+5)){on={c,lx,lz,a:c.a};P.on156=c;break}}return on}
function after156(g,on){const P=g.P;if(on&&!on.c.off){const c=on.c,s=Math.sin(c.a),o=Math.cos(c.a),x=c.x+on.lx*o-on.lz*s,y=c.y+on.lx*s+on.lz*o;if(Math.hypot(x-P.x,y-P.y)<60&&!solidHit(g.L,x,y,(P.r||20)*.5)){P.x=x;P.y=y}}
 const L=solid156(g);if(!L)return;/* soldiers and street people walk round a car. The way round is chosen once, by the nearer end, and kept while they touch it */
 const step=(o,r,tx,ty)=>{const t=touch156(g,o.x,o.y,r,o.z||0);if(!t)return;const c=t[0],nx=t[1],ny=t[2];let m=o.way156;if(!m||m.c!==c||g.t>m.t){const s=Math.sin(c.a),q=Math.cos(c.a),mid=(o.x+tx)/2-c.x,mjd=(o.y+ty)/2-c.y,end=(mid*q+mjd*s)<0?-1:1;m=o.way156={c,k:(-ny*q+nx*s)*end<0?-1:1}}m.t=g.t+.8;
  const x=o.x+nx*(t[3]+.5),y=o.y+ny*(t[3]+.5),k=m.k*1.6;if(!solidHit(g.L,x-ny*k,y+nx*k,r*.7)){o.x=x-ny*k;o.y=y+nx*k}else{m.k=-m.k;if(!solidHit(g.L,x,y,r*.7)){o.x=x;o.y=y}}};
 for(const e of g.en)if(!e.dead&&!e.stat&&!e.boss&&e.type!=='drone'&&!((e.z||e.zH||0)>30)&&(e.r||20)<46)step(e,(e.r||20)*.8,P.x,P.y);
 if(g.walk90)for(const p of g.walk90.list)step(p,13,p.x+Math.cos(p.angle)*200,p.y+Math.sin(p.angle)*200)}
/* a bullet that ends in a car: sparks, glass, a dent, and after enough of them a wreck */
function shot156(g,c,b,h){c.hits++;c.panic=g.t+2.5;const y=clamp(h,8,64),s=Math.sin(c.a),o=Math.cos(c.a),dx=b.x-c.x,dy=b.y-c.y;burst155('spark',5,b.x,y,b.y,130,90,0xffc070);if(y>box156(c)[1][3])burst155('glass',5,b.x,y,b.y,80,60,0xcfe4ea);if(c.dent[3]<8)c.dent=[dx*o+dy*s,Math.min(y,40),dy*o-dx*s,Math.min(8,c.dent[3]+1.4)];try{A.sfx('metal159',b.x,b.y)}catch(_){}
 if(!c.w&&c.hits>=13&&sw155('crash155')){const v=Math.hypot(b.vx||1,b.vy||1)||1;smash155(g,c,b.x,b.y,(b.vx||0)/v*150+rn155(60),(b.vy||0)/v*150+rn155(60),310,!!b.f)}}
if(window.__QA)window.__SOLID156={hit156,touch156,push156,floor156,solid156,box156,before156,after156,shot156};
