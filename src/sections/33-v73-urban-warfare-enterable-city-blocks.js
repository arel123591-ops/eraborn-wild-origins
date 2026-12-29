/* ================= v73 urban warfare: enterable city blocks =================
   A city mission (m.urban) lays out a street grid. Every block holds one or two buildings whose ground floor is walkable:
   outer walls with doors (and an open shopfront on shops), partition walls with doorways, furniture. Walls are solid decks,
   so movement, bullets, cover and the camera all treat them as real walls. Upper floors are facade only.
   Textures (Higgsfield, 2K from 4K sources): facades, windows, shopfront, signs, road, sidewalk, wallpaper, floors, ceiling, skyline.
   Props (Higgsfield text-to-3D): car wreck, sandbag nest, sofa, market stall. 45 units = 1 m. */
const U_CEIL=140,U_DOOR=104,U_T=14,U_FL=150,U_DW=86;
const URB_ST={
 pripyat:{fac:['concrete','concrete','brick'],fl:[4,6],paved:1,shop:.45,skyline:1,cars:1},
 hashima:{fac:['concrete'],fl:[5,7],paved:1,shop:.15,cars:0},
 kolman:{fac:['plaster'],fl:[1,2],paved:0,shop:.25,sand:1,cars:0},
 humber:{fac:['plaster','plaster','brick'],fl:[1,1],paved:0,shop:.6,cars:1},
 snHavana:{fac:['plaster','plaster','brick'],fl:[1,2],paved:1,shop:.55,cars:1,clean:1,balc:1,roof:.25,trees:'palm',lm:'capitolio',win:[0,0,3],pal:['#e9a6b8','#7fd0c8','#f2d27a','#9ac7e8','#f0b07a','#c9e29a','#f4efe4','#e7c3d9']},
 snPort:{fac:['plaster','plaster','brick'],fl:[1,2],paved:1,shop:.45,cars:1,clean:1,balc:1,roof:.75,trees:'plane',lm:'notredame',win:[0,0,3],pal:['#efe3c8','#e6cfa1','#d9b98a','#f3ead6','#e8c9a8','#dcc49c']},
 snBazaar:{fac:['plaster','marble','plaster'],fl:[1,2],paved:1,shop:.7,cars:0,clean:1,balc:1,roof:.55,lm:'mosque',win:[0,3,3],pal:['#efe6d6','#e7d2b8','#d9c3a4','#f2e8dc','#c9b59a','#e8c7b0']},
 snCairo:{fac:['plaster','plaster','brick'],fl:[1,2],paved:1,shop:.55,cars:1,clean:1,trees:'palm',lm:'cairo',win:[0,2,3],pal:['#d9c09a','#cfae82','#e3cfae','#c49a6c','#bda182','#d6b48a']},
 snMumbai:{fac:['plaster','plaster','concrete'],fl:[1,2],paved:1,shop:.65,cars:1,clean:1,balc:1,trees:'palm',lm:'mumbai',win:[0,3,3],pal:['#e9dcc0','#f1c48a','#9ad0c2','#e8a9a0','#d9c7a3','#f6efe0','#b9d48f']},
 snKowloon:{fac:['concrete','concrete','plaster'],fl:[2,3],paved:1,shop:.6,cars:1,clean:1,balc:1,neon:1,lm:'hongkong',win:[3,3,0],pal:['#d8d6d0','#c9c4bb','#b9c2c8','#e2d9c8','#a9b4ae','#d9c7b8']},
 snBoca:{fac:['plaster','plaster','brick'],fl:[1,2],paved:1,shop:.5,cars:1,clean:1,balc:1,trees:'plane',lm:'obelisco',win:[0,3],pal:['#e8432e','#2e8bd8','#f3c12e','#3fb36b','#f07ab0','#8a5fd8','#f39a2e','#22b5b0']},
 snBerlin:{fac:['plaster','brick','marble'],fl:[2,3],paved:1,shop:.35,cars:1,clean:1,balc:1,trees:'plane',lm:'berlin',win:[3,3],pal:['#d8d2c4','#cfc7b4','#bfc0bc','#e4dccb','#c9b79c','#a9a49a']}};
function urbSetup(L,m){const st=URB_ST[m.urban.style]||URB_ST.pripyat,r=mulberry(m.seed*3+17);
 L.rocks=[];L.kelp=[];L.coral=[];L.decks=L.decks||[];
 const U=L.urb={style:m.urban.style,st,bld:[],blocks:[],props:[],spots:[],lamps:[]};
 const nc=m.urban.cols||3,nr=m.urban.rows||3,M0=250,ST=m.urban.street||330,BW=(L.w-2*M0-(nc-1)*ST)/nc,BH=(L.h-2*M0-(nr-1)*ST)/nr;U.M0=M0;U.ST=ST;U.BW=BW;U.BH=BH;U.nc=nc;U.nr=nr;
 for(let i=0;i<nc;i++)for(let j=0;j<nr;j++){const x0=M0+i*(BW+ST),y0=M0+j*(BH+ST),bk={x0,y0,x1:x0+BW,y1:y0+BH};U.blocks.push(bk);const pad=62;if(st.d7&&open700(m,i,j))continue;
  if(BW>560&&r()<.55){const al=64,mid=x0+BW*(.42+r()*.16);urbBuild(L,U,st,r,x0+pad,y0+pad,mid-al/2,y0+BH-pad);urbBuild(L,U,st,r,mid+al/2,y0+pad,x0+BW-pad,y0+BH-pad)}
  else urbBuild(L,U,st,r,x0+pad,y0+pad,x0+BW-pad,y0+BH-pad);
  for(const[cx0,cy0]of[[x0-24,y0-24],[x0+BW+24,y0-24],[x0-24,y0+BH+24],[x0+BW+24,y0+BH+24]])if(r()<.5)U.lamps.push([cx0,cy0])}
 L.start={x:M0*.45,y:M0+BH+ST/2};
 // street props: wrecked cars along the kerbs, sandbag nests at crossings, market stalls by the shops
 const prop=(k,x,y,a,w,d,top)=>{U.props.push({k,x,y,a});L.decks.push(mkDeck(x,y,w,d,top,a,{abs:1,prop:k}))};
 const clearOf=(x,y,rad)=>!U.routes121?.some(p=>Math.hypot(x-p.x,y-p.y)<rad+112)&&!L.decks.some(d=>deckBlock(d,x,y,rad,0))&&hyp(x-L.start.x,y-L.start.y)>260;
 for(let i=0;i<=nc;i++)for(let j=0;j<nr;j++){/* vertical street segments */const sx=i===0?M0/2:i===nc?L.w-M0/2:M0+i*(BW+ST)-ST/2,y0=M0+j*(BH+ST);
  if(st.cars&&r()<.7){const x=sx+(r()<.5?-1:1)*(i===0||i===nc?50:105),y=y0+BH*(.2+r()*.6);if(clearOf(x,y,110))prop('ucar',x,y,Math.PI/2+(r()-.5)*.25,200,84,60)}}
 for(let j=0;j<=nr;j++)for(let i=0;i<nc;i++){const sy=j===0?M0/2:j===nr?L.h-M0/2:M0+j*(BH+ST)-ST/2,x0=M0+i*(BW+ST);
  if(st.cars&&r()<.6){const y=sy+(r()<.5?-1:1)*(j===0||j===nr?50:105),x=x0+BW*(.2+r()*.6);if(clearOf(x,y,110))prop('ucar',x,y,(r()-.5)*.25+(r()<.5?Math.PI:0),200,84,60)}}
 for(let i=1;i<nc;i++)for(let j=1;j<nr;j++){if(r()<.6){const x=M0+i*(BW+ST)-ST/2+(r()-.5)*120,y=M0+j*(BH+ST)-ST/2+(r()-.5)*120;if(clearOf(x,y,90))prop('ubags',x,y,r()*TAU,150,150,40)}}
 for(const b of U.bld)if(b.shop){const o=b.shop,ox=o.nx*92,oy=o.ny*92,x=o.x+ox+(o.nx?0:(r()<.5?-1:1)*150),y=o.y+oy+(o.ny?0:(r()<.5?-1:1)*150);if(clearOf(x,y,90))prop('ustall',x,y,Math.atan2(o.nx,-o.ny)+Math.PI,150,96,1e6)}
 // spots in rooms for intel and supplies, shuffled
 for(let i=U.spots.length-1;i>0;i--){const k=Math.floor(r()*(i+1));[U.spots[i],U.spots[k]]=[U.spots[k],U.spots[i]]}
 L.urbSpots=U.spots.slice();if(st.d7)setup700(L,m)}
function urbBuild(L,U,st,r,x0,y0,x1,y1){
 const b={x0,y0,x1,y1,fl:st.fl[0]+Math.floor(r()*(st.fl[1]-st.fl[0]+1)),fac:st.fac[Math.floor(r()*st.fac.length)],walls:[],rooms:[],shop:null,furn:[]};U.bld.push(b);
 const cut=(a,dep)=>{const w=a.x1-a.x0,h=a.y1-a.y0;if(dep>=3||(w<300&&h<260)||(dep>0&&r()<.22)){b.rooms.push(a);return}
  if(w>=h){const c=a.x0+w*(.4+r()*.2);b.walls.push({v:1,c,a:a.y0,b:a.y1,gaps:[]});cut({x0:a.x0,y0:a.y0,x1:c,y1:a.y1},dep+1);cut({x0:c,y0:a.y0,x1:a.x1,y1:a.y1},dep+1)}
  else{const c=a.y0+h*(.4+r()*.2);b.walls.push({v:0,c,a:a.x0,b:a.x1,gaps:[]});cut({x0:a.x0,y0:a.y0,x1:a.x1,y1:c},dep+1);cut({x0:a.x0,y0:c,x1:a.x1,y1:a.y1},dep+1)}};
 cut({x0,y0,x1,y1},0);
 const ext=[{v:0,c:y0,a:x0,b:x1,ext:1,nx:0,ny:-1,gaps:[]},{v:0,c:y1,a:x0,b:x1,ext:1,nx:0,ny:1,gaps:[]},{v:1,c:x0,a:y0,b:y1,ext:1,nx:-1,ny:0,gaps:[]},{v:1,c:x1,a:y0,b:y1,ext:1,nx:1,ny:0,gaps:[]}];
 const all=[...b.walls,...ext];
 // positions along a wall where another wall meets it: keep doorways clear of those
 const joints=w=>{const out=[w.a,w.b];for(const o of all){if(o===w||o.v===w.v)continue;if(o.c>w.a-1&&o.c<w.b+1&&(Math.abs(o.a-w.c)<2||Math.abs(o.b-w.c)<2))out.push(o.c)}return out.sort((p,q)=>p-q)};
 const spans=w=>{const j=joints(w),s=[];for(let i=0;i<j.length-1;i++)if(j[i+1]-j[i]>U_DW+70)s.push([j[i],j[i+1]]);return s};
 const door=(w,sp,dw)=>{const lo=sp[0]+dw/2+34,hi=sp[1]-dw/2-34;if(hi<lo)return false;const c=lo+(hi-lo)*r();w.gaps.push([c-dw/2,c+dw/2]);return c};
 for(const w of b.walls){const s=spans(w);for(const sp of s)door(w,sp,U_DW)}
 // exterior: a shopfront on one street side (shops), doors on the rest; at least two ways in
 let nd=0;const order=ext.slice().sort(()=>r()-.5);
 if(r()<st.shop){for(const w of order){const s=spans(w).sort((p,q)=>(q[1]-q[0])-(p[1]-p[0]))[0];if(!s||s[1]-s[0]<250)continue;const c=door(w,s,170);if(c!==false){w.shopG=w.gaps[w.gaps.length-1];b.shop={x:w.v?w.c:c,y:w.v?c:w.c,nx:w.nx,ny:w.ny,w};nd++;break}}}
 for(const w of order){for(const sp of spans(w)){if(w.gaps.some(g=>g[0]>=sp[0]&&g[1]<=sp[1]))continue;if(r()<.45||nd<2){if(door(w,sp,U_DW)!==false)nd++}}}
 alley121(U,b,ext,spans);
 if(st.d7)unseal700(b,ext);
 b.walls=all;
 for(const w of all){w.gaps.sort((p,q)=>p[0]-q[0]);w.pieces=[];let s=w.a;for(const g of w.gaps){if(g[0]-s>1)w.pieces.push([s,g[0]]);s=g[1]}if(w.b-s>1)w.pieces.push([s,w.b]);
  for(const[p0,p1]of w.pieces){const c=(p0+p1)/2,len=p1-p0+U_T;L.decks.push(w.v?mkDeck(w.c,c,U_T,len,1e6,0,{abs:1,solid:1,wall:1}):mkDeck(c,w.c,len,U_T,1e6,0,{abs:1,solid:1,wall:1}))}}
 // furniture: sofas in flats, counter and shelves in the shop
 for(const q of b.rooms){const cx0=(q.x0+q.x1)/2,cy0=(q.y0+q.y1)/2,w=q.x1-q.x0,h=q.y1-q.y0;U.spots.push([cx0,cy0]);
  const isShop=b.shop&&b.shop.x>=q.x0-2&&b.shop.x<=q.x1+2&&b.shop.y>=q.y0-2&&b.shop.y<=q.y1+2;q.shop=isShop;
  if(isShop){const s=b.shop;if(s.ny){const yb=s.ny<0?q.y1-30:q.y0+30;b.furn.push({k:'shelf',x:cx0,y:yb,w:Math.min(w-80,220),d:22,h:110});const yc=cy0+(s.ny<0?20:-20);b.furn.push({k:'counter',x:q.x0+w*.3,y:yc,w:110,d:34,h:48})}
   else{const xb=s.nx<0?q.x1-30:q.x0+30;b.furn.push({k:'shelf',x:xb,y:cy0,w:22,d:Math.min(h-80,220),h:110});b.furn.push({k:'counter',x:cx0+(s.nx<0?20:-20),y:q.y0+h*.3,w:34,d:110,h:48})}}
  else if(w>170&&h>150&&r()<.75){const top=r()<.5;const y=top?q.y0+U_T/2+26:q.y1-U_T/2-26;const x=q.x0+w*(.3+r()*.4);if(!b.walls.some(o=>!o.v&&Math.abs(o.c-y)<40&&o.gaps.some(g=>x>g[0]-60&&x<g[1]+60)))b.furn.push({k:'sofa',x,y,a:top?0:Math.PI,w:95,d:42,h:40})}
  if(!isShop&&w>200&&h>180&&r()<.5)b.furn.push({k:'table',x:cx0+(r()-.5)*w*.2,y:cy0+(r()-.5)*h*.2,w:70,d:46,h:34})}
 if(U.routes121)b.furn=b.furn.filter(f=>!U.routes121.some(p=>p.building===b&&
  Math.abs(p.x-f.x)<f.w/2+26+Math.abs(p.nx)*68&&Math.abs(p.y-f.y)<f.d/2+26+Math.abs(p.ny)*68));
 for(const f of b.furn){const vert=f.a!==undefined&&Math.abs(Math.sin(f.a))>.5;L.decks.push(mkDeck(f.x,f.y,vert?f.d:f.w,vert?f.w:f.d,f.h>=100?1e6:f.h,0,{abs:1,furn:f.k}))}
 return b}
function urbIn(L,x,y){const U=L.urb;if(!U)return null;for(const b of U.bld)if(x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1)return b;return null}
/* ---------- 2D top view: streets, sidewalks and floor plans ---------- */
function drawCity(g){const L=g.L,U=L.urb,st=U.st;cx.save();cx.fillStyle=st.paved?'#3c3e42':'#c8a878';cx.fillRect(0,0,L.w,L.h);
 for(const k of U.blocks){cx.fillStyle=st.paved?'#8a8a86':'#b89a6a';cx.fillRect(k.x0,k.y0,k.x1-k.x0,k.y1-k.y0)}
 if(st.paved){cx.strokeStyle='rgba(230,220,180,.35)';cx.lineWidth=5;cx.setLineDash([40,40]);for(let i=0;i<=U.nc;i++){const x=i===0?U.M0/2:i===U.nc?L.w-U.M0/2:U.M0+i*(U.BW+U.ST)-U.ST/2;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,L.h);cx.stroke()}for(let j=0;j<=U.nr;j++){const y=j===0?U.M0/2:j===U.nr?L.h-U.M0/2:U.M0+j*(U.BH+U.ST)-U.ST/2;cx.beginPath();cx.moveTo(0,y);cx.lineTo(L.w,y);cx.stroke()}cx.setLineDash([])}
 for(const b of U.bld){for(const q of b.rooms){cx.fillStyle=q.shop?'#8a6a5a':'#9a7a52';cx.fillRect(q.x0,q.y0,q.x1-q.x0,q.y1-q.y0)}
  cx.fillStyle='#2a2a2c';for(const w of b.walls)for(const[p0,p1]of w.pieces){if(w.v)cx.fillRect(w.c-U_T/2,p0-U_T/2,U_T,p1-p0+U_T);else cx.fillRect(p0-U_T/2,w.c-U_T/2,p1-p0+U_T,U_T)}
  for(const f of b.furn){if(f.moving190)continue;cx.fillStyle=f.k==='sofa'?'#c8b48a':'#6a4a2a';const vert=f.a!==undefined&&Math.abs(Math.sin(f.a))>.5;const fw=vert?f.d:f.w,fd=vert?f.w:f.d;cx.fillRect(f.x-fw/2,f.y-fd/2,fw,fd)}}
 for(const p of U.props){cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.k==='ucar'?'#7a4a3a':p.k==='ubags'?'#b8a070':'#a06a4a';if(p.k==='ubags'){cx.beginPath();cx.arc(0,0,72,0,TAU);cx.fill()}else cx.fillRect(p.k==='ucar'?-100:-75,p.k==='ucar'?-42:-48,p.k==='ucar'?200:150,p.k==='ucar'?84:96);cx.restore()}
 cx.restore()}
/* ---------- 3D city ---------- */
const URBTX={};
function urbTex(k,rep){const T=THREE;let t=URBTX[k];if(!t){t=URBTX[k]=new T.TextureLoader().load('assets/u_'+k+'.webp');if(!/_n$/.test(k))t.encoding=T.sRGBEncoding;t.anisotropy=v3Aniso();t.wrapS=t.wrapT=T.RepeatWrapping}return t}
/* v82 city identity for the Sniper Ops maps: each URB_ST style can carry
   pal (facade colours), win (allowed window types), roof (chance of a tiled hip roof), balc (balconies), clean (no rubble),
   trees ('palm'|'plane'), neon (projecting signs) and lm (skyline landmark built north of the map, where the rooftop looks). */
const hexRGB=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
function cityTrees(g,sc,st){if(!st.trees||typeof city690==='function'&&city690(st)?.tree)return;const T=THREE,L=g.L,U=L.urb,r=mulberry(g.m.seed*17+5),pts=[];
 for(const k of U.blocks){for(const[ax,ay,bx,by]of[[k.x0+28,k.y0+28,k.x1-28,k.y0+28],[k.x0+28,k.y1-28,k.x1-28,k.y1-28],[k.x0+28,k.y0+28,k.x0+28,k.y1-28],[k.x1-28,k.y0+28,k.x1-28,k.y1-28]]){
  const len=Math.hypot(bx-ax,by-ay),n=Math.floor(len/240);for(let i=1;i<n;i++){const t=i/n,x=ax+(bx-ax)*t+(r()-.5)*30,y=ay+(by-ay)*t+(r()-.5)*30;if(r()<.25||L.decks.some(d=>!d.wall&&deckBlock(d,x,y,40,0)))continue;pts.push([x,y,.8+r()*.45,r()*TAU])}}}
 if(!pts.length)return;const o=new T.Object3D(),bark=new T.MeshStandardMaterial({color:v3c(st.trees==='palm'?'#8a6e4e':'#6a5a48'),roughness:.95}),leaf=new T.MeshStandardMaterial({color:v3c(st.trees==='palm'?'#55913c':'#5b8a3c'),roughness:.85,side:T.DoubleSide,flatShading:true});
 const rich210=!!sc.userData.street210?.rich;
 if(st.trees==='palm'){const tg=new T.CylinderGeometry(4.5,7,1,7);tg.translate(0,.5,0);const tr=new T.InstancedMesh(tg,bark,pts.length);
  const lg=new T.PlaneGeometry(1,1,1,3);{const p=lg.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+.5;p.setZ(i,-y*y*.55);p.setX(i,p.getX(i)*(1-y*.8))}lg.translate(0,.5,0);lg.rotateX(-Math.PI/2);lg.computeVertexNormals()}
  const lv=new T.InstancedMesh(lg,leaf,pts.length*7);let k=0;
  pts.forEach(([x,y,s,a],i)=>{const h=250*s,lean=.08*Math.sin(a*3);o.position.set(x,0,y);o.rotation.set(lean,a,0);o.scale.set(1,h,1);o.updateMatrix();tr.setMatrixAt(i,o.matrix);
   const tx=x,ty=h*Math.cos(lean),tz=y+Math.sin(lean)*h;for(let j=0;j<7;j++){o.position.set(tx,ty,tz);o.rotation.set(-.15,a+j/7*TAU,0,'YXZ');if(rich210){
     const wave=Math.sin(a+2.4*j);
     lv.setColorAt(k,new T.Color().setRGB(.76+wave*.13,.87+wave*.11,.69+wave*.1));
     o.scale.set((32+5*wave)*s,50*s,(109+16*wave)*s)
    }else o.scale.set(34*s,1,120*s);o.updateMatrix();lv.setMatrixAt(k++,o.matrix)}});
  for(const m of[tr,lv]){m.castShadow=true;m.receiveShadow=true;sc.add(m)}}
 else{const tg=new T.CylinderGeometry(5,8,1,7);tg.translate(0,.5,0);const tr=new T.InstancedMesh(tg,bark,pts.length),cg=new T.IcosahedronGeometry(1,1),cr=new T.InstancedMesh(cg,leaf,pts.length*2);let k=0;
  if(rich210){
   const p=cg.attributes.position,shade=[];
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),z=p.getZ(i),y=p.getY(i);
    const shape=1+.11*Math.sin(x*7+z*5+y*4)+.06*Math.cos(z*11-y*7);
    p.setXYZ(i,x*shape,y*shape,z*shape);
    const v=.75+.25*y+.08*Math.sin(x*9+z*7);
    shade.push(v*1.08,v,v*.87)
   }
   cg.setAttribute('color',new T.Float32BufferAttribute(shade,3));cg.computeVertexNormals();leaf.vertexColors=true
  }
  pts.forEach(([x,y,s,a],i)=>{o.position.set(x,0,y);o.rotation.set(0,a,0);o.scale.set(1,150*s,1);o.updateMatrix();tr.setMatrixAt(i,o.matrix);
   for(const[dx,dy,dz,rr]of[[0,175,0,78],[22,215,-14,52]]){o.position.set(x+dx*s,dy*s,y+dz*s);o.scale.set(rr*s,rr*.78*s,rr*s);o.updateMatrix();cr.setMatrixAt(k++,o.matrix)}});
  for(const m of[tr,cr]){m.castShadow=true;m.receiveShadow=true;sc.add(m)}}}
/* glyph atlas for the neon signs: 4 vertical boards (anisotropic, so the glyphs stay sharp on facades seen edge-on from the street) */
function neonTex(){if(neonTex.t)return neonTex.t;const c=document.createElement('canvas');c.width=256;c.height=512;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,256,512);
 const cols=['#ff2d6f','#2df6ff','#ffd23f','#7dff5a'],words=['酒店','茶樓','金龍','夜市'];
 for(let i=0;i<4;i++){const x0=i*64;x.strokeStyle=cols[i];x.lineWidth=5;x.shadowColor=cols[i];x.shadowBlur=10;x.strokeRect(x0+6,8,52,496);x.fillStyle=cols[i];x.font='bold 46px sans-serif';x.textAlign='center';
  const w=words[i];for(let j=0;j<w.length;j++)x.fillText(w[j],x0+32,90+j*120);x.fillRect(x0+18,380,28,6);x.fillRect(x0+18,420,28,6)}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=v3Aniso();return neonTex.t=t}
/* v82 the rest of the city: low-detail blocks out to the horizon, so the playable streets sit inside a real city instead of open country */
function citySprawl(g,sc,st){const T=THREE,L=g.L,U=L.urb,ex=2,cw=U.BW+U.ST,ch=U.BH+U.ST,r=mulberry(g.m.seed*23+11);
 const x0r=U.M0-(2+ex)*cw-60,x1r=U.M0+(U.nc+2+ex)*cw+60,z0r=U.M0-2*ch-60,z1r=U.M0+(U.nr+2+ex)*ch+60;
 const c=document.createElement('canvas');c.width=128;c.height=128;const x=c.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,128,128);
 for(let j=0;j<4;j++){x.fillStyle='rgba(0,0,0,.08)';x.fillRect(0,j*32+29,128,3);for(let i=0;i<4;i++){x.fillStyle=st.neon&&r()<.2?'#ffe6a0':'#3e4a52';x.fillRect(i*32+8,j*32+8,16,15)}}
 const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(2,2);tx.anisotropy=v3Aniso();
 const mat=new T.MeshStandardMaterial({map:tx,roughness:.85}),geo=new T.BoxGeometry(1,1,1);geo.translate(0,.5,0);
 const cells=[],step=st.neon?360:420,ext=5200,tall=st.neon?[500,1700]:[st.fl[0]*U_FL+60,(st.fl[1]+1)*U_FL+60];
 for(let xx=-ext;xx<L.w+ext;xx+=step)for(let zz=-ext-1800;zz<L.h+ext;zz+=step){const cx0=xx+(r()-.5)*80,cz0=zz+(r()-.5)*80;if(cx0>x0r&&cx0<x1r&&cz0>z0r&&cz0<z1r)continue;
  if(st.lm&&Math.abs(cx0-L.w/2)<2600&&cz0<z0r&&cz0>-3600)continue;cells.push([cx0,cz0])}
 const im=new T.InstancedMesh(geo,mat,cells.length),o=new T.Object3D(),col=new T.Color();
 cells.forEach(([px,pz],i)=>{const w=step*(.55+r()*.3),d=step*(.55+r()*.3),far=Math.max(0,Math.min(1,(Math.max(Math.abs(px-L.w/2),Math.abs(pz-L.h/2))-2500)/3500));
  const h=tall[0]+r()*(tall[1]-tall[0])*(1-far*.4);o.position.set(px,0,pz);o.scale.set(w,h,d);o.rotation.y=(r()-.5)*.08;o.updateMatrix();im.setMatrixAt(i,o.matrix);
  const c3=hexRGB(st.pal[Math.floor(r()*st.pal.length)]);col.setRGB(c3[0]*.68,c3[1]*.68,c3[2]*.7);im.setColorAt(i,col)});
 if(im.instanceColor)im.instanceColor.needsUpdate=true;im.receiveShadow=true;im.frustumCulled=false;sc.add(im);
 const gp=new T.Mesh(new T.PlaneGeometry(L.w+2*ext,L.h+2*ext+1800),new T.MeshStandardMaterial({color:v3c('#5b5d60'),roughness:1}));gp.rotation.x=-Math.PI/2;gp.position.set(L.w/2,.15,L.h/2-900);gp.receiveShadow=true;sc.add(gp)}
function cityLandmark(g,sc,st){if(!st.lm)return;const T=THREE,L=g.L,cx0=L.w/2,zN=-1300,grp=new T.Group();
 const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:v3c(c),roughness:.8},o||{}));
 const add=(geo,m,x,y,z,sx,sy,sz,ry)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(sx)o.scale.set(sx,sy,sz);if(ry)o.rotation.y=ry;o.castShadow=true;o.receiveShadow=true;grp.add(o);return o};
 const bx=(m,w,h,d,x,y,z)=>add(new T.BoxGeometry(w,h,d),m,x,y+h/2,z);
 const cyl=(m,rt,rb,h,x,y,z,seg)=>add(new T.CylinderGeometry(rt,rb,h,seg||20),m,x,y+h/2,z);
 const dome=(m,r,x,y,z,sy)=>add(new T.SphereGeometry(r,28,14,0,TAU,0,Math.PI/2),m,x,y,z,1,sy||1,1);
 const cone=(m,r,h,x,y,z,seg)=>add(new T.ConeGeometry(r,h,seg||16),m,x,y+h/2,z);
 const minaret=(m,x,z,h,r,cap)=>{cyl(m,r*.8,r,h,x,0,z,14);cyl(m,r*1.6,r*1.6,14,x,h*.72,z,14);cyl(m,r*1.45,r*1.45,12,x,h*.88,z,14);cone(cap||m,r*1.05,r*5,x,h,z,14)};
 const k=st.lm;
 if(k==='capitolio'){const w=mat('#ece4d2'),gd=mat('#d8c9a0',{metalness:.25,roughness:.5});bx(w,1700,280,420,cx0,0,zN-200);bx(w,520,120,480,cx0,280,zN-200);
  for(let i=0;i<12;i++)cyl(w,14,16,260,cx0-330+i*60,0,zN+30,10);bx(w,760,40,90,cx0,260,zN+30);cyl(w,200,215,240,cx0,400,zN-200,28);for(let i=0;i<20;i++){const a=i/20*TAU;cyl(w,10,10,200,cx0+Math.cos(a)*225,400,zN-200+Math.sin(a)*225,8)}
  dome(w,205,cx0,640,zN-200,1.3);cyl(w,40,46,90,cx0,905,zN-200,14);dome(gd,42,cx0,995,zN-200,1.2)}
 else if(k==='notredame'){const hill=mat('#9c967c',{flatShading:true}),st2=mat('#d9cfbc'),gold=mat('#e8c35a',{metalness:.7,roughness:.3,emissive:v3c('#3a2a08')});const hx=cx0-900,hz=zN-1500;
  add(new T.SphereGeometry(1500,20,10,0,TAU,0,Math.PI/2),hill,hx,0,hz,1.5,.48,1);const top=700;bx(st2,520,200,180,hx,top,hz);bx(st2,140,560,140,hx-200,top,hz);cone(st2,80,160,hx-200,top+560,hz,8);cyl(gold,12,12,60,hx-200,top+720,hz,8);dome(gold,18,hx-200,top+780,hz);dome(st2,90,hx+120,top+200,hz,1.3)}
 else if(k==='mosque'){const w=mat('#e7e1d6'),lead=mat('#6f7a84',{roughness:.5,metalness:.35}),z=zN-500;grp.scale.set(1.45,1.45,1.45);grp.position.set(-cx0*.45,0,-z*.45);bx(w,700,360,700,cx0,0,z);dome(lead,330,cx0,360,z,.72);
  for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])dome(lead,200,cx0+dx*330,330,z+dz*330,.7);for(const[dx,dz]of[[1,1],[-1,1],[1,-1],[-1,-1]])dome(lead,110,cx0+dx*300,360,z+dz*300,.8);
  for(const[dx,dz]of[[-560,-560],[560,-560],[-560,560],[560,560],[-900,0],[900,0]])minaret(w,cx0+dx,z+dz,1250,36,lead)}
 else if(k==='cairo'){const s=mat('#cdaa78'),s2=mat('#bf9a68'),z=zN-300;for(const[dx,h,r]of[[-700,1100,38],[-420,900,32],[380,1250,40],[760,950,34]]){minaret(s,cx0+dx,z,h,r,s2)}
  bx(s,600,320,500,cx0,0,z-200);dome(s2,230,cx0,320,z-200,1.1);const py=mat('#b8925e',{flatShading:true,roughness:1});for(const[dx,sz]of[[-3200,2400],[-900,2800],[1600,1700]])cone(py,sz*.72,sz*.95,cx0+dx,0,zN-6800,4)}
 else if(k==='mumbai'){const s=mat('#cbb68c'),red=mat('#a8523c'),z=zN-300;bx(s,200,700,200,cx0+500,0,z);bx(s,150,220,150,cx0+500,700,z);cone(s,110,320,cx0+500,920,z,8);for(const[dx,dz]of[[-80,-80],[80,-80],[-80,80],[80,80]])cone(s,22,120,cx0+500+dx,700,z+dz,8);
  const gw=mat('#c9a874');bx(gw,560,430,220,cx0-500,0,z+200);bx(mat('#2a2622'),180,280,232,cx0-500,0,z+200);for(const dx of[-250,250])cyl(gw,48,48,560,cx0-500+dx,0,z+200,8);
  bx(s,900,300,400,cx0-1300,0,z-500);for(const dx of[-300,0,300])dome(red,dx?90:150,cx0-1300+dx,300,z-500,1.2)}
 else if(k==='hongkong'){const hill=mat('#3e5a3a',{flatShading:true});add(new T.SphereGeometry(3000,18,9,0,TAU,0,Math.PI/2),hill,cx0+600,0,zN-4600,1,.55,1);
  const wtex=(base,glass)=>{const c=document.createElement('canvas');c.width=128;c.height=256;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,128,256);const rr=mulberry(base.length*31+glass.length);
   for(let j=0;j<16;j++)for(let i=0;i<4;i++){x.fillStyle=rr()<.28?'#ffe6a6':glass;x.fillRect(i*32+4,j*16+3,24,10)}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=v3Aniso();return t};
  const kinds=[['#9aa3a6','#50606a'],['#c9c2b4','#5a6670'],['#7e8f99','#3d5566'],['#b8bcc0','#2f4a5e']].map(([b2,gl])=>wtex(b2,gl));
  const r=mulberry(77);for(let i=0;i<14;i++){const h=1300+r()*2200,w=260+r()*240,x=cx0-2300+i*340+r()*120,z=zN-900-r()*1300,t=kinds[i%4].clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(w/130)),Math.round(h/150));
   const tm=new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:v3c('#fff0c0'),emissiveIntensity:.18,roughness:.35,metalness:.35});bx(tm,w,h,w*(.8+r()*.4),x,0,z)}
  {const t=kinds[3].clone();t.needsUpdate=true;t.repeat.set(3,26);const tm=new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:v3c('#fff0c0'),emissiveIntensity:.18,roughness:.3,metalness:.4});bx(tm,380,3900,380,cx0+250,0,zN-2000);
   const m2=mat('#aeb8bc',{roughness:.35,metalness:.5});for(let i=0;i<4;i++)bx(m2,380-i*70,140,380-i*70,cx0+250,3900+i*140,zN-2000)}}
 else if(k==='obelisco'){const w=mat('#efece4'),z=zN-200;add(new T.CylinderGeometry(20,95,1700,4),w,cx0,850,z,1,1,1,Math.PI/4);cone(w,22,90,cx0,1700,z,4);
  const blue=mat('#1f4fa8'),yel=mat('#f2c230');const sx=cx0+1300,sz=zN-900;for(let i=0;i<5;i++)add(new T.CylinderGeometry(560-i*10,540-i*10,70,32,1,true),i%2?yel:blue,sx,35+i*70,sz)}
 else if(k==='berlin'){const sil=mat('#c9cdd2',{metalness:.5,roughness:.35}),cc=mat('#bfbcb4'),z=zN-1700;cyl(cc,46,70,2000,cx0+600,0,z,20);add(new T.SphereGeometry(190,28,18),sil,cx0+600,2050,z);
  cyl(cc,30,40,260,cx0+600,2200,z,16);const rw=[mat('#d8d8d8'),mat('#c0392b')];for(let i=0;i<6;i++)cyl(rw[i%2],10,12,90,cx0+600,2460+i*90,z,8);
  const sg=mat('#d6ccb2'),gz=zN-150;bx(sg,980,40,240,cx0-500,0,gz);for(let i=0;i<6;i++)cyl(sg,22,24,380,cx0-500-450+i*180,40,gz,12);bx(sg,1000,120,250,cx0-500,420,gz);bx(sg,300,60,200,cx0-500,540,gz);bx(mat('#3d6b5a',{metalness:.5}),180,90,80,cx0-500,600,gz)}
 else if(k==='washington'){/* 6.8: Washington skyline built from public exteriors only: a fictionalised neoclassical executive mansion with lawn and fountain, the obelisk with its ring of flags and a domed capitol far behind. No interiors, grounds layout or security features are modelled. Repeated parts are instanced to keep draw calls low. */
  const wh=mat('#f4f2ec',{roughness:.6}),wh2=mat('#e4dfd2',{roughness:.72}),glass=mat('#22303f',{roughness:.18,metalness:.35,emissive:v3c('#5a4320'),emissiveIntensity:.45}),lawn=mat('#5d8c43',{roughness:1}),gravel=mat('#cfc6b2',{roughness:1}),wat=mat('#9cc3d6',{roughness:.06,metalness:.35}),iron=mat('#1a1c1f',{metalness:.65,roughness:.42}),leaf=mat('#3f6b32',{roughness:.95}),bark=mat('#4a3a2c');
  const O=new T.Object3D(),inst=(geo,m,list,cast)=>{const im=new T.InstancedMesh(geo,m,list.length);list.forEach((q,i)=>{O.position.set(q[0],q[1],q[2]);O.rotation.set(0,q[3]||0,0);O.scale.set(q[4]||1,q[5]||1,q[6]||1);O.updateMatrix();im.setMatrixAt(i,O.matrix)});im.castShadow=cast!==false;im.receiveShadow=true;grp.add(im);return im};
  const plane=(m,w,d,x,y,z)=>{const o=add(new T.PlaneGeometry(w,d),m,x,y,z);o.rotation.x=-Math.PI/2;o.castShadow=false;return o};
  const mz=zN-280,fz=mz+130;/* everything sits in the open strip the outer ring leaves north of the map (z < -860) */
  plane(lawn,2400,760,cx0,1.2,mz+280);plane(gravel,180,520,cx0,1.6,mz+400);plane(gravel,900,70,cx0,1.7,fz+70);
  // mansion: rusticated base, central block, two wings, attic balustrade
  bx(wh2,1380,26,300,cx0,0,mz);bx(wh,560,170,260,cx0,26,mz);for(const sx of[-1,1])bx(wh,400,132,210,cx0+sx*480,26,mz);
  bx(wh2,580,12,272,cx0,196,mz);for(const sx of[-1,1])bx(wh2,410,10,220,cx0+sx*480,158,mz);
  const bal=[];for(let x=-280;x<=280;x+=14)bal.push([cx0+x,214,fz+2]);for(const sx of[-1,1])for(let x=-200;x<=200;x+=16)bal.push([cx0+sx*480+x,174,mz+107]);inst(new T.CylinderGeometry(2.2,2.2,14,6),wh2,bal,false);
  // north portico: four giant columns, entablature and pediment
  const colG=new T.CylinderGeometry(11,12.5,160,14);colG.translate(0,80,0);inst(colG,wh,[-120,-42,42,120].map(x=>[cx0+x,26,fz+78]));
  bx(wh,300,24,120,cx0,186,fz+62);const pg=new T.CylinderGeometry(1,1,1,3);pg.rotateX(-Math.PI/2);add(pg,wh,cx0,230,fz+62,186,30,118);bx(wh2,320,8,126,cx0,208,fz+62);
  // tall windows with pediment caps on every facade facing the lawn
  const wins=[],caps=[];const row=(x0,n,step,y,z)=>{for(let i=0;i<n;i++){const x=x0+i*step;wins.push([x,y,z]);caps.push([x,y+30,z+2])}};
  for(const y of[62,132]){row(cx0-240,3,48,y,fz+1);row(cx0+144,3,48,y,fz+1)}for(const sx of[-1,1])for(const y of[60,118])row(cx0+sx*480-160,5,80,y,mz+106);
  inst(new T.BoxGeometry(24,44,2),glass,wins,false);inst(new T.BoxGeometry(32,6,5),wh2,caps,false);
  cyl(iron,2,2,96,cx0,208,mz);add(new T.PlaneGeometry(64,38),mat('#b8323c',{side:T.DoubleSide,roughness:.9}),cx0+33,282,mz);
  // fountain on the axis
  cyl(wh2,96,104,16,cx0,0,mz+390,36);cyl(wat,88,88,2,cx0,16,mz+390,36);cone(mat('#e6f4ff',{transparent:true,opacity:.7,roughness:.1}),9,96,cx0,18,mz+390,10);
  // iron railings along the front edge and street trees either side of the lawn
  const bars=[];for(let x=-1180;x<=1180;x+=16)bars.push([cx0+x,0,mz+640]);const barG=new T.CylinderGeometry(1.3,1.3,58,5);barG.translate(0,29,0);inst(barG,iron,bars,false);bx(iron,2360,4,3,cx0,52,mz+640);
  const tr=[],cr=[];for(const sx of[-1,1])for(let i=0;i<7;i++){const x=cx0+sx*(760+(i%2)*120),z=mz+60+i*80;tr.push([x,0,z]);cr.push([x,92,z,0,1+(i%3)*.12,.9+(i%2)*.15,1+(i%3)*.1])}
  const trG=new T.CylinderGeometry(5,8,80,7);trG.translate(0,40,0);inst(trG,bark,tr);inst(new T.IcosahedronGeometry(62,1),leaf,cr);
  // the obelisk and its ring of flags
  const ox=cx0+1700,oz=zN-1900;bx(wh2,260,18,260,ox,0,oz);add(new T.CylinderGeometry(40,62,1150,4),wh,ox,18+575,oz,1,1,1,Math.PI/4);cone(wh,40,80,ox,18+1150,oz,4);
  const fl=[];for(let i=0;i<40;i++){const a=i/40*TAU;fl.push([ox+Math.cos(a)*240,0,oz+Math.sin(a)*240])}const flG=new T.CylinderGeometry(1.6,1.6,74,5);flG.translate(0,37,0);inst(flG,mat('#d9d9d9',{metalness:.6,roughness:.35}),fl,false);
  // domed capitol on the far skyline
  const qx=cx0-1950,qz=zN-2900;bx(wh,1500,230,380,qx,0,qz);for(const sx of[-1,1])bx(wh,360,260,300,qx+sx*620,0,qz);cyl(wh,180,190,210,qx,230,qz,32);
  const rc=[];for(let i=0;i<28;i++){const a=i/28*TAU;rc.push([qx+Math.cos(a)*205,230,qz+Math.sin(a)*205])}const rcG=new T.CylinderGeometry(9,10,180,10);rcG.translate(0,90,0);inst(rcG,wh,rc,false);
  bx(wh2,440,16,440,qx,410,qz);dome(wh,185,qx,426,qz,1.28);cyl(wh,30,34,76,qx,660,qz,16);dome(wh,30,qx,736,qz,1.3);cone(mat('#7d8a8f',{metalness:.5,roughness:.4}),9,40,qx,770,qz,8)}
 guard('lmMerge',()=>lmMergeStatic(grp,0));sc.add(grp)}
/* 6.8: merge the plain (non-instanced) meshes a landmark added into one mesh per material: same image, far fewer draw calls in the colour, shadow and AO passes */
function lmMergeStatic(grp,from){const T=THREE,by=new Map(),kids=grp.children.slice(from);grp.updateMatrixWorld(true);
 for(const o of kids){if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))continue;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
  if(!g.attributes.normal||!g.attributes.uv)continue;o.updateMatrix();g.applyMatrix4(o.matrix);const k=o.material;if(!by.has(k))by.set(k,{gs:[],cast:false,ds:false});const e=by.get(k);e.gs.push(g);e.cast=e.cast||o.castShadow;grp.remove(o);o.geometry.dispose()}
 for(const[m,e]of by){let n=0;for(const g of e.gs)n+=g.attributes.position.count;const pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let i=0;
  for(const g of e.gs){pos.set(g.attributes.position.array,i*3);nor.set(g.attributes.normal.array,i*3);uv.set(g.attributes.uv.array,i*2);i+=g.attributes.position.count;g.dispose()}
  const mg=new T.BufferGeometry();mg.setAttribute('position',new T.BufferAttribute(pos,3));mg.setAttribute('normal',new T.BufferAttribute(nor,3));mg.setAttribute('uv',new T.BufferAttribute(uv,2));mg.computeBoundingSphere();mg.computeBoundingBox();
  const me=new T.Mesh(mg,m);me.castShadow=e.cast;me.receiveShadow=true;grp.add(me)}}
function urbMats(st){const T=THREE,M={},S=o=>new T.MeshStandardMaterial(Object.assign({roughness:.93,metalness:0,envMapIntensity:.35,vertexColors:true},o));
 const tx=k=>urbTex(k),nm=(k,s)=>({normalMap:tx(k+'_n'),normalScale:new T.Vector2(s,s)});
 /* vertex colours carry baked AO and per-building tint; make the emissive "bounce light" respect them too */
 const aoE=m=>{m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n#ifdef USE_COLOR\ntotalEmissiveRadiance*=vColor;\n#endif')};m.customProgramCacheKey=()=>'urbAO';return m};
 M.fac_brick=S(Object.assign({map:tx('brick'),roughness:.88},nm('brick',.95)));M.fac_plaster=S(Object.assign({map:tx('plaster'),roughness:.82},nm('plaster',.65)));M.fac_concrete=S(Object.assign({map:tx('concrete'),roughness:.89},nm('concrete',.85)));M.fac_marble=S(Object.assign({map:tx('plaster'),color:v3c('#f4f1ea'),roughness:.52,envMapIntensity:.48},nm('plaster',.3)));
 M.tile=S({color:v3c('#b4573a'),roughness:.9,bumpMap:tx('brick'),bumpScale:.28,side:T.DoubleSide});M.neon=new T.MeshStandardMaterial({map:neonTex(),emissiveMap:neonTex(),emissive:v3c('#ffffff'),emissiveIntensity:1.3,roughness:.5,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
 M.trim=S(Object.assign({map:tx('concrete'),color:v3c('#cfcac0')},nm('concrete',.7)));M.roof=S(Object.assign({map:tx('ceiling'),color:v3c('#8a8680')},nm('ceiling',1)));
 M.frame=S({color:v3c('#d9d4c6'),roughness:.7});M.door=S({map:tx('plaster'),color:v3c('#7a5638'),roughness:.72});M.metal=S({color:v3c('#4a4c4e'),roughness:.55,metalness:.6});M.rust=S({map:tx('concrete'),color:v3c('#6a4a36'),roughness:.8,metalness:.3});
 const lit=(k,c,ns)=>aoE(S(Object.assign({map:tx(k),emissiveMap:tx(k),emissive:v3c(c||'#3a3a3a')},nm(k,ns||1))));
 M.in_wall=lit('wallpaper','#3a3a3a',.8);M.in_plaster=lit('plaster','#363636');M.floor_parq=lit('parquet','#262626');M.floor_tile=lit('tiles','#282828');M.ceil=lit('ceiling','#6e6a62');M.ceil.color=v3c('#5e5c56');M.wood=lit('plaster','#1c140c',.6);M.wood.color=v3c('#7a583a');M.wood.roughness=.7;
 M.base=aoE(S({map:tx('parquet'),color:v3c('#6a5038'),emissive:v3c('#1a140e'),roughness:.6}));
 M.road=new T.MeshStandardMaterial(Object.assign({map:tx('asphalt'),roughness:.97,envMapIntensity:.35},nm('asphalt',1.1)));M.sand=S({color:v3c('#cfa468'),bumpMap:tx('asphalt'),bumpScale:.5,roughness:1});M.walk=S(Object.assign({map:tx('sidewalk')},nm('sidewalk',1.1)));
 const po=f=>({polygonOffset:true,polygonOffsetFactor:f,polygonOffsetUnits:f});
 M.win=S(Object.assign({map:tx('windows'),roughness:.29,metalness:.08,envMapIntensity:1.05},po(-2)));M.winIn=aoE(S(Object.assign({map:tx('windows'),emissiveMap:tx('windows'),emissive:v3c('#c8c0b0'),roughness:.5},po(-2))));
 M.shop=S(Object.assign({map:tx('shopfront')},po(-2)));M.sign=S(Object.assign({map:tx('signs'),roughness:.7},po(-3)));
 // balcony railing: vertical bars from a tiny canvas, cut out with alphaTest
 {const c=document.createElement('canvas');c.width=64;c.height=64;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,64,64);x.fillStyle='#fff';x.fillRect(0,0,64,7);x.fillRect(0,57,64,7);for(let i=0;i<4;i++)x.fillRect(4+i*16,0,4,64);const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.anisotropy=v3Aniso();
  M.rail=S({color:v3c('#3c3e40'),metalness:.6,roughness:.5,alphaMap:t,alphaTest:.5,side:T.DoubleSide})}
 glass71(M.win);if(typeof roomMat73==='function')roomMat73(M.win,'tex');
 for(const k of ['fac_brick','fac_plaster','fac_concrete']){M[k].bumpMap=M[k].map;M[k].bumpScale=.18;}
 for(const k of ['fac_brick','fac_plaster','fac_concrete','fac_marble','tile','trim','roof','road','sand','walk'])visual64WrapMaterial(M[k],.18,['road','walk','sand','roof'].includes(k)?1:.44);
 if(typeof pbr69City==='function')for(const[k,t]of[['fac_brick','brick'],['fac_plaster','plaster'],['fac_concrete','concrete'],['trim','concrete'],['road','asphalt'],['walk','sidewalk']])pbr69City(M[k],t);
 for(const k of ['in_wall','in_plaster','floor_parq','floor_tile','ceil','wood','base'])visual64WrapMaterial(M[k],.12,0);
 return M}
// Paint only continuous solid wall. Coordinates along each face are in world units.
// No simulation random draws, collision bodies, or changes to the town layout.
function streetArt151(U,seed,limit){
 if(!['pripyat','hashima','kolman','humber'].includes(U.style)||limit<=0)return [];
 const rand=mulberry((seed^0x1fab0151)>>>0),out=[],extra=[];
 let tile={pripyat:0,hashima:1,kolman:2,humber:3}[U.style];
 for(const b of U.bld){
  const candidates=[];
  for(const w of b.walls){
   if(!w.ext)continue;
   const nx=w.v?w.nx:0,nz=w.v?0:w.ny;
   for(const [lo,hi] of w.pieces){
    const span=hi-lo;
    if(span<104||b.shop&&span>230&&w!==b.shop.w)continue;
    const count=Math.max(0,Math.floor((span-40)/170));
    let start=lo+25;
    const consider=end=>{
     const width=Math.min(100,end-start);
     if(width<62)return;
     const center=(start+end)/2;
     const x=w.v?w.c+nx*(U_T/2+.42):center;
     const z=w.v?center:w.c+nz*(U_T/2+.42);
     const near=(U.routes121||[]).some(p=>Math.hypot(x-p.x,z-p.y)<215);
     candidates.push({x,z,nx,nz,width,bottom:28+rand()*6,score:width+rand()*25+(near?70:0),w,lo,hi})
    };
    for(let j=0;j<count;j++){
     const mid=lo+20+(j+.5)*(span-40)/count;
     consider(mid-41);start=mid+41
    }
    consider(hi-25)
   }
  }
  candidates.sort((a,b)=>b.score-a.score);
  if(candidates.length){
   const best=candidates[0];out.push(best);
   const other=candidates.find(p=>p.w!==best.w);
   if(other&&rand()<.55)extra.push(other)
  }
 }
 const picks=out.concat(extra).slice(0,limit);
 for(const p of picks){p.tile=tile++%4;p.tone=.78+rand()*.21}
 return picks
}
const ART151_UV=[[.005,.511,.483,.995],[.512,.508,.996,.995],[.01,.006,.472,.5],[.478,.013,.996,.469]];

// Model-space variation for merged urban meshes. No new samplers.
function street156(m,kind,coastal){
 const old=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.userData.street156=kind;
 m.onBeforeCompile=function(sh,r){
  old.call(this,sh,r);
  sh.uniforms.sky45=AIR170.sky45;sh.uniforms.moist156=VIS64.moist156;sh.uniforms.blast250=AIR170.blast250;
  if(kind==='road'){
   sh.uniforms.grid210={value:m.userData.grid210};sh.uniforms.size210={value:m.userData.size210};
   sh.uniforms.paneMap210={value:m.paneMap210};sh.uniforms.blockMap210={value:m.blockMap210};sh.uniforms.street210=AIR170.street;sh.uniforms.drops220=AIR170.front220;
   sh.fragmentShader='uniform vec4 drops220;uniform vec4 grid210;uniform vec2 size210;uniform vec3 street210;uniform sampler2D blockMap210,paneMap210;\n'+sh.fragmentShader;if(typeof mirU700==='function')mirU700(sh)
  }
  sh.vertexShader='varying vec3 streetPos156;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   streetPos156=(modelMatrix*vec4(position,1.)).xyz;`);
  const fx=kind==='wall'?`
   float row=fract((p.x+p.z)*.00625);
   float streak=sin((p.x+p.z)*.213+.5*sin(p.y*.041));
   float runs=smoothstep(.65,1.,streak)*smoothstep(.1,.9,row);
   // Rain runoff collects at the masonry course beneath each storey.
   float grain49=dot(diffuseColor.rgb,vec3(.21,.72,.07));
   float pit49=(1.-smoothstep(.015,.125,grain49))*gain;
   roughnessFactor=clamp(roughnessFactor+.13*pit49*(1.-wet),.16,1.);
   diffuseColor.rgb*=1.-.18*pit49;
   float course45=fract((p.y-7.)/150.)*150.;
   float ledge45=1.-smoothstep(.0,13.,course45);
   float drip45=smoothstep(.28,.94,streak)*wet*(1.-smoothstep(0.,89.,course45));
   diffuseColor.rgb*=1.-gain*(.27*ledge45+.18*drip45);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.83,.98),gain*wet*.68);
   roughnessFactor=mix(roughnessFactor,.34,drip45*gain*.65);
   float foot=1.-smoothstep(6.,68.+22.*streak,p.y);
   diffuseColor.rgb*=1.-gain*(.21*foot+.095*runs)*(1.+.5*wet);
   diffuseColor.rgb+=gain*foot*vec3(.012,.009,.004);
   roughnessFactor=mix(roughnessFactor,.52,wet*gain*(.43*foot+.26*runs));`
  :kind==='walk'?`
   vec2 edge=abs(fract(p.xz/50.+.5)-.5)*50.;
   float join156=1.-smoothstep(.22,1.38,min(edge.x,edge.y));
   float chamfer210=smoothstep(.8,1.7,min(edge.x,edge.y))*(1.-smoothstep(1.7,3.1,min(edge.x,edge.y)));
   diffuseColor.rgb+=gain*chamfer210*vec3(.024,.021,.016);
   float tile49=fract(dot(floor(p.xz/50.+.5),vec2(.38197,.61803)));
   diffuseColor.rgb*=1.+gain*(tile49-.5)*.16;
   float grit=sin(p.x*.13+p.z*.31)*sin(p.z*.082-p.x*.045);
   diffuseColor.rgb*=1.-gain*(.29*join156+.06*grit+.15*wet);
   roughnessFactor=mix(roughnessFactor,.29,gain*wet*(.6+.25*grit));`
  :`
   vec2 q=p.xz*vec2(.017,.026);
   float dents=.42*sin(q.x+.64*sin(q.y))+.31*sin(q.y+q.x*.32)+.21*sin(q.y*2.13-q.x*1.8)+.06*sin(q.x*5.+q.y*4.);
   float pool=gain*smoothstep(.04,.42,wet)*smoothstep(.64-.52*wet,.75-.52*wet,dents);
   diffuseColor.rgb*=1.-.43*pool;
   roughnessFactor=mix(roughnessFactor,.095,pool);
   vec3 flat156=normalize(mat3(viewMatrix)*vec3(.017*sin(q.x*8.),1.,.012*sin(q.y*7.)));
   normal=normalize(mix(normal,flat156,.94*pool));
   float glance=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   totalEmissiveRadiance+=vec3(.085,.126,.171)*pool*glance*glance;
   ${typeof mirU700==='function'?mirror210.replace('/*MIR7*/',MIR7_GLSL+'else{').replace(/\}\s*$/,'}}'):mirror210}`;
  sh.fragmentShader='uniform vec3 sky45;uniform vec4 blast250;varying vec3 streetPos156;uniform float moist156;\n'+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   if(uV64>.01){
    float gain=uV64*(1.-smoothstep(260.,1150.,length(vViewPosition)));
    if(gain>.01){
     vec3 p=streetPos156;
     float wet=max(uWet64,moist156*${coastal?'1.0':'0.0'});
     ${fx}
     if(blast250.w>.01){
      vec3 diff250=blast250.xyz-p;
      float fall250=1.-smoothstep(0.,32.+blast250.w*2.6,length(diff250));
      float facing250=max(.0,dot(normal,mat3(viewMatrix)*diff250/max(.1,length(diff250))));
      totalEmissiveRadiance+=vec3(1.,.32,.045)*gain*fall250*fall250*(.22+.78*facing250)*min(1.,blast250.w*.035);
     }
    }
   }`)
 };
 m.customProgramCacheKey=()=>key+'|street490:'+kind+':'+Number(coastal);
 VIS64.wrapped.set(m,m.onBeforeCompile);
 return m
}
// One RGBA texel per city block. R/G are heights in floors, B/A delimit the alley.
// The material owns this data texture, so v3FreeScene can reclaim it with the road.
function blocks210(U,m){
 const data=new Uint8Array(U.nc*U.nr*4),stride=U.BW+U.ST;
 for(const b of U.bld){
  const i=Math.floor((b.x0-U.M0)/stride),j=Math.floor((b.y0-U.M0)/(U.BH+U.ST));
  const off=(i+j*U.nc)*4,left=U.M0+i*stride;
  const start=b.x0-left-7,end=b.x1-left+7;
  if(start<56){
   data[off]=b.fl;data[off+2]=Math.round(255*end/U.BW)
  }else{
   data[off+1]=b.fl;data[off+3]=Math.round(255*start/U.BW)
  }
 }
 const tex=m.blockMap210=new THREE.DataTexture(data,U.nc,U.nr,THREE.RGBAFormat);
 tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true;
 m.userData.grid210=new THREE.Vector4(U.BW,U.BH,U.ST,U.M0);
 m.userData.size210=new THREE.Vector2(U.nc,U.nr)
}
// Four facade directions per texel. Rasterize only actual window quads from this city.
// 32 bins across a block, eight storeys. A zero channel denotes an unlit or blank area.
function panes210(U,m,q,rooms){
 const W=U.nc*32,H=U.nr*8,bytes=new Uint8Array(W*H*4);
 for(let k=0;k<rooms.length;k+=4){
  const a=k*3,nx=q.n[a],nz=q.n[a+2];
  const x=(q.p[a]+q.p[a+6])*.5-U.M0,z=(q.p[a+2]+q.p[a+8])*.5-U.M0;
  const i=Math.floor(x/(U.BW+U.ST)),j=Math.floor(z/(U.BH+U.ST)),floor=Math.floor(q.p[a+1]/150);
  if(i<0||i>=U.nc||j<0||j>=U.nr||floor<0||floor>=8||rooms[k]>=1)continue;
  const local=nx?z-j*(U.BH+U.ST):x-i*(U.BW+U.ST);
  const span=nx?U.BH:U.BW;
  if(nx&&Math.abs(x-i*(U.BW+U.ST)-(nx<0?55:U.BW-55))>4)continue;
  const channel=nx?(nx<0?0:1):(nz<0?2:3);
  const left=Math.max(0,Math.ceil((local-30)*32/span-.5)),right=Math.min(31,Math.floor((local+30)*32/span-.5));
  for(let t=left;t<=right;t++)bytes[4*((8*j+floor)*W+32*i+t)+channel]=255-Math.round(254*rooms[k])
 }
 const tex=m.paneMap210=new THREE.DataTexture(bytes,W,H,THREE.RGBAFormat);
 tex.magFilter=tex.minFilter=THREE.NearestFilter;tex.generateMipmaps=false;tex.needsUpdate=true
}
const mirror210=`
 // Nearest street centre, road paint and paired tyre wear. Stop markings at junctions.
 vec2 span210=grid210.xy+grid210.z;
 vec2 origin210=vec2(grid210.w-.5*grid210.z);
 vec2 coord210=p.xz-origin210;
 vec2 lane210=(fract(coord210/span210+.5)-.5)*span210;
 vec2 edge210=abs(lane210);
 float width210=grid210.z*.5;
 float across210=min(edge210.x,edge210.y);
 float run210=edge210.x<edge210.y?p.z:p.x;
 vec2 bound210=min(coord210,span210*size210-coord210);
 float line210=gain*smoothstep(0.,18.,min(bound210.x,bound210.y))*smoothstep(width210+10.,width210+42.,max(edge210.x,edge210.y));
 float wear210=sin(run210*.74+lane210.x*.42+lane210.y*.41)*sin(run210*.19);
 float dash210=(1.-smoothstep(2.,3.9,across210))*(1.-smoothstep(.18,.21,abs(fract(run210/109.)-.5)));
 float tread210=1.-smoothstep(4.,15.,abs(abs(across210-.48*width210)-24.));
 diffuseColor.rgb*=1.-.19*tread210*line210;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.49,.34),line210*dash210*(.52+.29*wear210)*(1.-.7*pool));
 if(pool>.01){
  if(drops220.x>.04&&drops220.w>0.&&length(vViewPosition)<490.){
   vec2 grid220=p.xz/32.;
   vec2 cell220=floor(grid220);
   float hash220=fract(dot(cell220,vec2(.317,.713))+.19*sin(dot(cell220,vec2(.82,.63))));
   float age220=fract(drops220.w*1.64+hash220*9.);
   vec2 rel220=fract(grid220)-(.24+.52*fract(hash220*vec2(3.72,7.21)));
   float ring220=1.-smoothstep(.013,.051,abs(length(rel220)-age220*.24));
   // Secondary wavelet propagates inside an existing splash without new samples.
   float echo53=1.-smoothstep(.008,.028,abs(length(rel220)-age220*.145));
   ring220=max(ring220,.46*echo53*smoothstep(.16,.49,age220));
   float ripple220=ring220*(1.-age220)*pool*drops220.x*(1.-smoothstep(250.,490.,length(vViewPosition)));
   normal=normalize(normal+mat3(viewMatrix)*vec3(rel220.x,0.,rel220.y)*ripple220*.32);
   totalEmissiveRadiance+=vec3(.07,.12,.16)*ripple220;
  }
  /*MIR7*/
  vec3 ray210=(vec4(reflect(-normalize(vViewPosition),normal),0.)*viewMatrix).xyz;
  float line45=1.-smoothstep(.0,.29,abs(ray210.y));
  vec3 horizon45=vec3(.46,.163,.058)*sky45.x*line45;
  totalEmissiveRadiance+=vec3(.11,.18,.29)*pool*glance*drops220.z*(.45+.55*line45);
  vec3 zenith45=vec3(.032,.088,.153)*(sky45.y+.43*sky45.z);
  totalEmissiveRadiance+=pool*glance*(horizon45+zenith45*(1.-line45));
  // Find the next facing facade along each horizontal axis, then reject side streets.
  vec2 dir210=ray210.xz;
  vec2 sign210=step(vec2(0.),dir210)*2.-1.;
  vec2 delta210=fract((sign210*(origin210-p.xz)+width210+55.)/span210)*span210;
  vec2 travel210=delta210/max(abs(dir210),vec2(.0001));
  vec2 sideDist210=abs(fract((coord210.yx+dir210.yx*travel210)/span210.yx+.5)-.5)*span210.yx;
  travel210+=step(sideDist210,vec2(width210+55.))*10000.;
  float dist210=min(travel210.x,travel210.y);
  if(dist210<1500.&&ray210.y>0.){
   vec2 at210=coord210+dir210*dist210;
   vec2 tile210=floor(at210/span210);
   vec2 local210=at210-tile210*span210-width210;
   if(all(greaterThanEqual(tile210,vec2(0.)))&&all(lessThan(tile210,size210))){
    vec4 info210=texture2D(blockMap210,(tile210+.5)/size210);
    bool right210=info210.g>0.&&local210.x>=info210.a*grid210.x-2.;
    float floors210=right210?info210.g:(local210.x<=info210.b*grid210.x+2.?info210.r:0.);
    float h210=ray210.y*dist210;
    float wall210=(1.-smoothstep(1300.,1500.,dist210))*step(.001,floors210)*(1.-smoothstep(0.,18.,h210-150.*(255.*floors210)));
    float band210=travel210.x<travel210.y?local210.y:local210.x;
    vec2 cell210=vec2(band210-55.,h210-8.)/150.;
    vec2 edgePane210=abs(fract(cell210)-.5);
    float pane210=(1.-smoothstep(.14,.25,edgePane210.x))*(1.-smoothstep(.21,.32,edgePane210.y));
    float light210=0.,litPane210=0.;
    if(street210.x>.01&&wall210>.01){
     bool cross210=travel210.x<travel210.y;
     float slot210=band210/(cross210?grid210.y:grid210.x);
     vec4 rooms210=texture2D(paneMap210,(tile210+vec2(slot210,(floor(h210/150.)+.5)/8.))/size210);
     float code210=cross210?(dir210.x>0.?rooms210.r:rooms210.g):(dir210.y>0.?rooms210.b:rooms210.a);
     light210=step(.001,code210)*smoothstep(.12,.44,street210.x-(1.-code210)*.57)*street210.x;
     litPane210=1.-smoothstep(.17,.30,abs(fract((h210-7.)/150.)-.5));
    }
    totalEmissiveRadiance+=pool*wall210*glance*(litPane210*light210*vec3(.49,.25,.09)-glance*vec3(.055,.076,.091)*(1.-.56*pane210));
   }
  }
 }`;

// Ivy lives in the frame batch. Only green leaf vertices have a nonzero
// weight. Window frames and architectural trim keep their exact positions.
function ivyWind52(m){
 const original=m.onBeforeCompile,key=m.customProgramCacheKey();
 m.onBeforeCompile=function(sh,r){
  original.call(this,sh,r);
  sh.uniforms.wind52=SHOW77.wind;
  sh.uniforms.clock52={value:AIR170.layer};
  sh.vertexShader='uniform float wind52;uniform vec3 clock52;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   #ifdef USE_COLOR
    if(color.g>color.r+.025&&color.g>color.b+.025){/* leaves only: cool window frames are bluish, not green */
     float blade52=1.-uv.y;
     float pulse52=sin(clock52.z*41.+dot(position.xz,vec2(.047,.031))+position.y*.021);
     transformed.xz+=normal.xz*wind52*blade52*(1.85+1.62*pulse52);
     transformed.y+=wind52*blade52*.88*pulse52;
     vColor.rgb*=mix(vec3(1.33,1.18,.83),vec3(.64,.75,.68),uv.y);
    }
   #endif`)
 };
 m.customProgramCacheKey=()=>key+'|ivy52';return m
}
function verge156(m){
 m.onBeforeCompile=sh=>{
  sh.uniforms.gust156=SHOW77.wind;
  sh.vertexShader='uniform float gust156;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float tip45=smoothstep(1.5,17.,position.y);
   float bend45=gust156*tip45;
   transformed.x+=bend45*(2.6+1.45*sin(position.x*.14+position.z*.03));
   transformed.z+=bend45*1.4*sin(position.z*.14-position.x*.046);
   #ifdef USE_COLOR
    if(color.g>color.r)vColor.rgb*=mix(vec3(.61,.72,.68),vec3(1.58,1.33,.97),tip45);
   #endif`)
 };
 m.customProgramCacheKey=()=>'verge450';return m
}

function v3City(g,sc){const T=THREE,L=g.L,U=L.urb,st=U.st,M=urbMats(st),G={},A7=typeof arch690==='function'?arch690(g,st):null;
 const rich156=gfxLevel()>=2&&!S.set.batt&&S.set.visual64!==false&&S.set.hq!==false&&!FXLOW;
 const rng156=mulberry((g.m.seed||0)^156773);
 if(rich156){
  ivyWind52(M.frame);
  const damp=U.style==='pripyat'||U.style==='hashima';
  for(const k of ['fac_brick','fac_plaster','fac_concrete','fac_marble'])street156(M[k],'wall',damp);
  if(st.paved){
   blocks210(U,M.road);street156(M.road,'road',damp);street156(M.walk,'walk',damp);
   M.detail156=verge156(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89}))
  }
 }
 if(st.paved)M.gutter156=new T.MeshBasicMaterial({color:0,transparent:true,opacity:.22,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 let tint=[1,1,1],aoF=null;/* aoF(y) -> brightness for the vertex at height y (baked contact shadow) */
 const geo=k=>G[k]||(G[k]={p:[],n:[],u:[],c:[],i:[]});
 const quad=(k,a,b,c,d,n,ua,ub,uc,ud)=>{const q=geo(k),o=q.p.length/3;q.p.push(...a,...b,...c,...d);for(let i=0;i<4;i++)q.n.push(...n);q.u.push(...ua,...ub,...uc,...ud);
  for(const v of[a,b,c,d]){const s=aoF?aoF(v[1],v):1;q.c.push(tint[0]*s,tint[1]*s,tint[2]*s)}q.i.push(o,o+1,o+2,o,o+2,o+3)};
 /* vertical face: line centre (cx,cz) half-length l, outward normal (nx,nz); world-anchored uv unless a rect is given; bands split it horizontally so baked AO has vertices */
 const vf=(k,cx0,cz0,l,y0,y1,nx,nz,tu,tv,rect,bands)=>{const rx=nz,rz=-nx,ax=cx0-rx*l,az=cz0-rz*l,bx=cx0+rx*l,bz=cz0+rz*l;
  if(rect){const[u0,v0,u1,v1]=rect;quad(k,[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az],[nx,0,nz],[u0,v0],[u1,v0],[u1,v1],[u0,v1]);return}
  const sa=(ax*rx+az*rz)/tu,sb=(bx*rx+bz*rz)/tu,ys=[y0,...(bands||[]).filter(y=>y>y0&&y<y1),y1];
  for(let i=0;i<ys.length-1;i++){const p=ys[i],q=ys[i+1];quad(k,[ax,p,az],[bx,p,bz],[bx,q,bz],[ax,q,az],[nx,0,nz],[sa,p/tv],[sb,p/tv],[sb,q/tv],[sa,q/tv])}};
 const hf=(k,x0,z0,x1,z1,y,up,tu)=>{const uv=(x,z)=>[x/tu,-z/tu];if(up)quad(k,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[0,1,0],uv(x0,z1),uv(x1,z1),uv(x1,z0),uv(x0,z0));else quad(k,[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1],[0,-1,0],uv(x0,z0),uv(x1,z0),uv(x1,z1),uv(x0,z1))};
 /* room floor / ceiling with a darker rim along the walls (3x3 patch, rim vertices shaded) */
 const hfAO=(k,x0,z0,x1,z1,y,up,tu,rim,dark)=>{const xs=[x0,x0+rim,x1-rim,x1],zs=[z0,z0+rim,z1-rim,z1],sv=aoF;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){aoF=(yy,v)=>(v[0]<=x0+.01||v[0]>=x1-.01||v[2]<=z0+.01||v[2]>=z1-.01)?dark:1;hf(k,xs[i],zs[j],xs[i+1],zs[j+1],y,up,tu)}aoF=sv};
 const box=(k,x,z,w,d,y0,y1,tu,noTop)=>{vf(k,x,z-d/2,w/2,y0,y1,0,-1,tu,tu);vf(k,x,z+d/2,w/2,y0,y1,0,1,tu,tu);vf(k,x-w/2,z,d/2,y0,y1,-1,0,tu,tu);vf(k,x+w/2,z,d/2,y0,y1,1,0,tu,tu);if(!noTop)hf(k,x-w/2,z-d/2,x+w/2,z+d/2,y1,true,tu)};
 /* a box on a facade: centred at s along the face, sticking out by dep from the wall plane */
 const fbox=(k,px,pz,nx,nz,s,w,y0,y1,dep,tu)=>{const vx=nx!==0,cx0=vx?px+nx*dep/2:px+s,cz0=vx?pz+s:pz+nz*dep/2;box(k,cx0,cz0,vx?dep:w,vx?w:dep,y0,y1,tu||60)};
 const TU={fac_brick:130,fac_plaster:280,fac_concrete:330,fac_marble:280};const wr=mulberry(g.m.seed*5+3);
 const WIN=[[.035,.52,.465,.995],[.535,.52,.965,.995],[.035,.02,.465,.5],[.535,.02,.965,.5]];/* atlas quadrants (u0,v0,u1,v1): shutters, broken, boarded, curtain */
 const SIGN=[[.005,.505,.495,.995],[.505,.505,.995,.995],[.005,.005,.495,.495],[.505,.005,.995,.495]];
 const wt=r=>st.win?st.win[Math.floor(r()*st.win.length)]:Math.floor(r()*4),pick=r=>{const c=hexRGB(st.pal[Math.floor(r()*st.pal.length)]),v=1.04+r()*.14;return[c[0]*v,c[1]*v,c[2]*v]},roofs=[];
 const facAO=y=>y<1?.62:y<30?.8:1, inAO=y=>y<1?.5:y>U_CEIL-1?.6:1;
 // ground: road + raised sidewalks with kerbs (paved towns); dusty streets keep the desert ground
 if(st.paved){const RW=L.w+2*(U.BW+U.ST)*2+800,RH=L.h+2*(U.BH+U.ST)*2+800;const rd=new T.Mesh(new T.PlaneGeometry(RW,RH),M.road);for(const t of[M.road.map,M.road.normalMap])t.repeat.set(RW/520,RH/520);rd.rotation.x=-Math.PI/2;rd.position.set(L.w/2,.4,L.h/2);rd.receiveShadow=true;sc.add(rd);
  for(const k of U.blocks){const bs=U.bld.filter(q=>q.x0>=k.x0&&q.x1<=k.x1&&q.y0>=k.y0&&q.y1<=k.y1),xs=[...new Set([k.x0,k.x1,...bs.flatMap(q=>[q.x0-U_T/2,q.x1+U_T/2])])].sort((p,q)=>p-q),ys=[...new Set([k.y0,k.y1,...bs.flatMap(q=>[q.y0-U_T/2,q.y1+U_T/2])])].sort((p,q)=>p-q);
   aoF=(y,v)=>bs.some(q=>Math.abs(v[0]-(q.x0-U_T/2))<1||Math.abs(v[0]-(q.x1+U_T/2))<1||Math.abs(v[2]-(q.y0-U_T/2))<1||Math.abs(v[2]-(q.y1+U_T/2))<1)?.72:1;
   for(let i=0;i<xs.length-1;i++)for(let j=0;j<ys.length-1;j++){const mx=(xs[i]+xs[i+1])/2,my=(ys[j]+ys[j+1])/2;if(bs.some(q=>mx>q.x0-U_T/2&&mx<q.x1+U_T/2&&my>q.y0-U_T/2&&my<q.y1+U_T/2))continue;hf('walk',xs[i],ys[j],xs[i+1],ys[j+1],7,true,150)}aoF=null;
   const kb=(x,z,l,nx,nz)=>{vf('trim',x,z,l,0,7,nx,nz,120,120);aoF=null};kb((k.x0+k.x1)/2,k.y0,(k.x1-k.x0)/2,0,-1);kb((k.x0+k.x1)/2,k.y1,(k.x1-k.x0)/2,0,1);kb(k.x0,(k.y0+k.y1)/2,(k.y1-k.y0)/2,-1,0);kb(k.x1,(k.y0+k.y1)/2,(k.y1-k.y0)/2,1,0);
   // gutter: darker band of road along the kerb
   for(const[x,z,w,d]of[[(k.x0+k.x1)/2,k.y0-9,k.x1-k.x0+36,18],[(k.x0+k.x1)/2,k.y1+9,k.x1-k.x0+36,18],[k.x0-9,(k.y0+k.y1)/2,18,k.y1-k.y0],[k.x1+9,(k.y0+k.y1)/2,18,k.y1-k.y0]]){
    hf('gutter156',x-w/2,z-d/2,x+w/2,z+d/2,.7,true,40);
    if(!rich156)continue;
    const along=w>d;
    // Iron frame and slots, merged with the leaves and grass in a single buffer.
    const rect=(a,b,l,r,y,col)=>{
     tint=col;const X=x+(along?a:b),Z=z+(along?b:a),W=along?l:r,D=along?r:l;
     hf('detail156',X-W/2,Z-D/2,X+W/2,Z+D/2,y,true,20)
    };
    rect(0,0,33,14,1,[.117,.121,.12]);
    for(let j=-3;j<=3;j++)rect(j*4,0,2.1,10,1.18,[.018,.021,.025]);
    for(let j=0;j<(st.clean?2:5);j++){
     const a=(rng156()-.5)*(Math.max(w,d)-64);
     if(Math.abs(a)<23)continue;
     const px=x+(along?a:0),pz=z+(along?0:a);
     const drift=rng156()*3;
     tint=[.25+drift*.046,.105+drift*.034,.029];
     quad('detail156',[px-3,.92,pz],[px,1.11,pz+1.7],[px+4,1.4,pz-drift],[px,.94,pz-1.8],[0,1,0],[0,0],[1,0],[1,1],[0,1]);
     if(st.clean||j>2)continue;
     const X=px+(along?0:Math.sign((k.x0+k.x1)*.5-x)*7),Z=pz+(along?Math.sign((k.y0+k.y1)*.5-z)*7:0);
     for(let n=0;n<7;n++){
      const a=n*2.4,dx=Math.cos(a),dz=Math.sin(a),height=6+rng156()*13;
      tint=[.079+.06*rng156(),.13+.14*rng156(),.035];
      const tip=[X+dx*8,height*1.38,Z+dz*8];
      quad('detail156',[X-dz,1,Z+dx],[X+dz,1,Z-dx],[tip[0]+dz*.26,tip[1],tip[2]-dx*.26],tip,[dx*.6,.8,dz*.6],[0,0],[1,0],[1,1],[0,1])
     }
    }
    tint=[1,1,1]
   }
  }
  const lm=new T.MeshStandardMaterial({color:0xd8d2b0,roughness:.9,transparent:true,opacity:.5});const lg=new T.PlaneGeometry(36,6);const lines=[];
  for(let i=0;i<=U.nc;i++){const x=i===0?U.M0/2:i===U.nc?L.w-U.M0/2:U.M0+i*(U.BW+U.ST)-U.ST/2;for(let y=40;y<L.h;y+=90)lines.push([x,y,Math.PI/2])}
  for(let j=0;j<=U.nr;j++){const y=j===0?U.M0/2:j===U.nr?L.h-U.M0/2:U.M0+j*(U.BH+U.ST)-U.ST/2;for(let x=40;x<L.w;x+=90)lines.push([x,y,0])}
  const li=new T.InstancedMesh(lg,lm,lines.length),o3=new T.Object3D();lines.forEach(([x,y,a],i)=>{o3.position.set(x,.8,y);o3.rotation.set(-Math.PI/2,0,a);o3.updateMatrix();li.setMatrixAt(i,o3.matrix)});li.receiveShadow=true;sc.add(li)}
 // Keep geometry and random streams independent of doors, pickups, and routes.
 const garden210=mulberry((g.m.seed||0)^210091),stats210=sc.userData.street210={rich:rich156,awnings:0,ivy:0,shade:0};
 if(rich156)M.ao210=new T.MeshBasicMaterial({vertexColors:true,blending:T.MultiplyBlending,transparent:true,depthWrite:false,fog:false,toneMapped:false});
 // Elliptical contact shadows in a single multiply batch. White outer ring is neutral.
 const soft210=(x,y,z,rx,rz,angle,strength)=>{
  const cs=Math.cos(angle),sn=Math.sin(angle);
  const point=(a,r)=>[x+rx*r*Math.cos(a)*cs-rz*r*Math.sin(a)*sn,y,z+rx*r*Math.cos(a)*sn+rz*r*Math.sin(a)*cs];
  for(let i=0;i<12;i++){
   const a=i*TAU/12,b=(i+1)*TAU/12;
   const q=geo('ao210'),base=q.p.length/3;
   for(const [pt,d] of [[[x,y,z],1],[point(b,1),0],[point(a,1),0]]){
    q.p.push(...pt);q.n.push(0,1,0);q.u.push(0,0);
    const k=1-strength*d;q.c.push(k,k,k)
   }
   q.i.push(base,base+1,base+2)
  }
  stats210.shade++
 };
 if(rich156&&st.paved){
  for(const p of U.props)if(p.k==='ucar'||p.k==='ubags')
   soft210(p.x,.88,p.y,p.k==='ucar'?131:98,p.k==='ucar'?63:87,p.a||0,.64);
  for(const [x,z] of U.lamps)soft210(x,.93,z,19,19,0,.5)
 }
 const awning210=(px,pz,nx,nz,half,y,shop)=>{
  const saved=tint,depth=shop?44:30,width=half*2+17;
  const trim=(offset,w,base,height,out,from=0)=>{
   const X=px+nx*(7+from),Z=pz+nz*(7+from);
   fbox('metal',X,Z,nx,nz,offset,w,base,base+height,out)
  };
  tint=shop?[1.65,.81,.45]:[.62,.92,1.12];
  trim(0,width,y,3,depth);
  // Underside in shadow. Both ribs are kept outside the opening.
  const x=px+nx*(7+depth/2),z=pz+nz*(7+depth/2);
  const w=nx?depth:width,d=nz?depth:width;
  hf('metal',x-w/2,z-d/2,x+w/2,z+d/2,y,false,60);
  tint=[.47,.57,.65];trim(0,width+2,y-4,7,2.5,depth);
  for(const side of [-1,1])trim(side*(half+3),4,y-8,8,depth-2);
  if(st.paved)soft210(px+nx*24,7.23,pz+nz*24,nx?29:half+8,nz?29:half+8,0,.38);
  tint=saved;stats210.awnings++
 };
 // Cascading ivy is attached only to selected upper sills in the damp towns.
 const ivy210=(x,z,nx,nz,y)=>{
  if(stats210.ivy>=42||garden210()>.24)return;
  const saved=tint,offset=(garden210()-.5)*42;
  const point=(a,h,out)=>[x+nx*out+nz*a,y+h,z+nz*out-nx*a];
  for(let row=0;row<3;row++){
   const len=4+Math.floor(6*garden210()),side=offset+row*10-10;
   for(let i=0;i<len;i++){
    const s=side+Math.sin(i*.64+row)*4,h=-i*6.6,dir=i%2?1:-1,w=(8+5*garden210())*(1-.36*i/len);
    tint=[.06+garden210()*.09,.18+garden210()*.24,.038+garden210()*.056];
    const left=point(s+dir*2-w*.55,h-3,11+row),right=point(s+dir*2+w*.55,h-3,11+row);
    quad('frame',point(s+dir*2,h-11,14+row),right,point(s,h+2,9+row),left,[nx,.14,nz],[0,0],[1,0],[1,1],[0,1])
   }
  }
  tint=saved;stats210.ivy++
 };

 const resi=st.fl[1]>=4||!!st.balc;/* apartment blocks get balconies and AC boxes */
 /* window with real depth: reveal frame, sill, lintel; optional balcony */
 const window3=(px,pz,nx,nz,s,wy,ww,wh,t,fk,upper)=>{const vx=nx!==0,ox=vx?px:px+s,oz=vx?pz+s:pz,half=ww/2;
  if(rich156&&upper&&wy<405&&ox>U.M0&&oz>U.M0&&ox<L.w-U.M0&&oz<L.h-U.M0&&(U.style==='pripyat'||U.style==='hashima'))ivy210(ox,oz,nx,nz,wy-4);
  if(A7){A7.w.push([ox,oz,nx,nz,wy,ww,wh,upper?1:0]);return}
  vf('win',ox+nx*1.2,oz+nz*1.2,half,wy,wy+wh,nx,nz,1,1,WIN[t]);
  // reveal frame pieces (stick out 4) and a deeper sill
  fbox('frame',px,pz,nx,nz,s-half-2,5,wy-2,wy+wh+2,4);fbox('frame',px,pz,nx,nz,s+half+2,5,wy-2,wy+wh+2,4);fbox('frame',px,pz,nx,nz,s,ww+9,wy+wh,wy+wh+5,4);
  fbox('trim',px,pz,nx,nz,s,ww+18,wy-7,wy-2,9);if(fk==='fac_brick')fbox('trim',px,pz,nx,nz,s,ww+16,wy+wh+5,wy+wh+15,2.5);
  if(upper&&resi&&wr()<.22){/* balcony: slab, railing, a bit of clutter */const bw=ww+40,bd=44,y=wy-10;fbox('trim',px,pz,nx,nz,s,bw,y-7,y,bd);
   const fx=vx?px+nx*bd:px+s,fz=vx?pz+s:pz+nz*bd;vf('rail',fx,fz,bw/2,y,y+40,nx,nz,16,40);
   for(const sd of[-1,1]){const cx0=vx?px+nx*bd/2:px+s+sd*bw/2,cz0=vx?pz+s+sd*bw/2:pz+nz*bd/2;vf('rail',cx0,cz0,bd/2,y,y+40,vx?0:sd,vx?sd:0,16,40)}}
  else if(upper&&resi&&wr()<.12)fbox('metal',px,pz,nx,nz,s+half+22,30,wy+10,wy+34,16)};
 const shell=(b,fk,tu,H,cxb,czb,Y0,F0)=>{const e=U_T/2;if(A7)A7.b.push({b,H,ring:Y0===0,tile:0});
  for(const[nx,nz]of[[0,-1],[0,1],[-1,0],[1,0]]){const vx=nx!==0,c=vx?(nx<0?b.x0-e:b.x1+e):(nz<0?b.y0-e:b.y1+e),hl=(vx?(b.y1-b.y0):(b.x1-b.x0))/2+e;const px=vx?c:cxb,pz=vx?czb:c;
   aoF=y=>y<Y0+1?(Y0>0?.9:.62):y<Y0+30?.86:1;vf(fk,px,pz,hl,Y0,H+22,nx,nz,tu,tu,null,[Y0+30]);aoF=null;
   // parapet inner face and coping
   vf('trim',px-nx*8,pz-nz*8,hl-8,H,H+22,-nx,-nz,200,200);fbox('trim',px,pz,nx,nz,0,hl*2+8,H+22,H+27,4);
   // plinth on the street level for low towns
   if(Y0===0&&!resi)fbox('trim',px,pz,nx,nz,0,hl*2+4,0,24,3);
   // cornices at every floor
   for(let f=0;f<b.fl;f++){const y=U_CEIL+f*U_FL;fbox('trim',px,pz,nx,nz,0,hl*2+8,y-2,y+9,5)}
   // windows: evenly spaced bays on every upper floor (ground floor too for the outer ring)
   const n=Math.max(1,Math.floor(hl*2/150));for(let f=F0;f<b.fl;f++)for(let i=0;i<n;i++){const s=-hl+(i+.5)*hl*2/n,wy=f===0?40:U_CEIL+(f-1)*U_FL+48;window3(px,pz,nx,nz,s,wy,60,84,wt(wr),fk,f>0)}
   if(st.neon&&hl>140&&wr()<.7){const s=(wr()-.5)*hl,y0=U_CEIL+10,y1=Math.min(H-10,y0+260),q=Math.floor(wr()*4);vf('neon',px+nx*3,pz+nz*3,30,y0,y1,nx,nz,1,1,[q*.25+.01,0,q*.25+.24,1])}}
  // drainpipes on two corners, rooftop clutter
  const H2=H+22;box('metal',b.x0-e-4,b.y0-e-4,6,6,0,H2,40,true);box('metal',b.x1+e+4,b.y1+e+4,6,6,0,H2,40,true);
  const rr=mulberry(Math.floor(b.x0*7+b.y0*13));for(let i=0;i<2+Math.floor(rr()*3);i++){const x=b.x0+30+rr()*(b.x1-b.x0-60),z=b.y0+30+rr()*(b.y1-b.y0-60);if(rr()<.5){box('rust',x,z,44,44,H+16,H+56,60);for(const[a,c2]of[[-1,-1],[1,1],[-1,1],[1,-1]])box('metal',x+a*18,z+c2*18,4,4,H,H+16,30,true)}else box('trim',x,z,30+rr()*30,26,H,H+18+rr()*14,60)}
  if(resi&&rr()<.6){const x=b.x0+40+rr()*(b.x1-b.x0-80),z=b.y0+40;box('metal',x,z,3,3,H,H+90,30,true);box('metal',x,z,40,3,H+70,H+73,30,true)}};
 {const orr=mulberry(g.m.seed*9+1),ex=st.lm?2:0;for(let i=-2-ex;i<=U.nc+1+ex;i++)for(let j=-2;j<=U.nr+1+ex;j++){if(i>=0&&i<U.nc&&j>=0&&j<U.nr)continue;if(st.lm&&j===-2&&i>=-1&&i<=U.nc)continue;if(!st.paved&&orr()<.45)continue;
   const x0=U.M0+i*(U.BW+U.ST),y0=U.M0+j*(U.BH+U.ST);const pad=62;const ob={x0:x0+pad,y0:y0+pad,x1:x0+U.BW-pad,y1:y0+U.BH-pad,fl:st.fl[0]+Math.floor(orr()*(st.fl[1]-st.fl[0]+2)),fac:st.fac[Math.floor(orr()*st.fac.length)]};
   const far=Math.abs(i-(U.nc-1)/2)>U.nc/2+.6||Math.abs(j-(U.nr-1)/2)>U.nr/2+.6;const tv=.86+orr()*.2;tint=st.pal?pick(orr):[tv,tv*(.97+orr()*.05),tv*(.94+orr()*.06)];
   if(st.paved)hf('walk',x0,y0,x0+U.BW,y0+U.BH,7,true,150);const fk='fac_'+ob.fac,H=U_CEIL+10+(ob.fl-1)*U_FL;
   if(far){const e=U_T/2;for(const[nx,nz]of[[0,-1],[0,1],[-1,0],[1,0]]){const vx=nx!==0,c=vx?(nx<0?ob.x0-e:ob.x1+e):(nz<0?ob.y0-e:ob.y1+e),hl=(vx?(ob.y1-ob.y0):(ob.x1-ob.x0))/2+e;vf(fk,vx?c:(ob.x0+ob.x1)/2,vx?(ob.y0+ob.y1)/2:c,hl,0,H+22,nx,nz,TU[fk],TU[fk]);const n=Math.max(1,Math.floor(hl*2/150));for(let f=0;f<ob.fl;f++)for(let q=0;q<n;q++){const s=-hl+(q+.5)*hl*2/n,wy=f===0?40:U_CEIL+(f-1)*U_FL+48;vf('win',(vx?c:(ob.x0+ob.x1)/2+s)+nx*1.2,(vx?(ob.y0+ob.y1)/2+s:c)+nz*1.2,30,wy,wy+84,nx,nz,1,1,WIN[wt(orr)])}}}
   else shell(ob,fk,TU[fk],H,(ob.x0+ob.x1)/2,(ob.y0+ob.y1)/2,0,0);
   hf('roof',ob.x0-7,ob.y0-7,ob.x1+7,ob.y1+7,H,true,300);if(st.roof&&orr()<st.roof){roofs.push([ob.x0,ob.y0,ob.x1,ob.y1,H]);if(A7&&!far)A7.b[A7.b.length-1].tile=1}}tint=[1,1,1]}
 for(const b of U.bld){const fk='fac_'+b.fac,tu=TU[fk],H=U_CEIL+10+(b.fl-1)*U_FL,cxb=(b.x0+b.x1)/2,czb=(b.y0+b.y1)/2;const br=mulberry(Math.floor(b.x0*3+b.y0*5));
  const tv=.88+br()*.18;tint=st.pal?pick(br):[tv,tv*(.97+br()*.05),tv*(.93+br()*.07)];
  const e=U_T/2;
  // floors (darker along the walls), ceilings, roof
  for(const q of b.rooms){const sv=tint;tint=[1,1,1];hfAO(q.shop?'floor_tile':'floor_parq',q.x0+e,q.y0+e,q.x1-e,q.y1-e,1.2,true,q.shop?180:160,22,.58);hfAO('ceil',q.x0+e,q.y0+e,q.x1-e,q.y1-e,U_CEIL,false,260,18,.62);
   if(gfxLevel()>=2&&q.shop){
    const x=(q.x0+q.x1)/2,z=(q.y0+q.y1)/2;
    for(const off of [-1,1])box('base',x,z+off*42,q.x1-q.x0-18,5,U_CEIL-8,U_CEIL,40);
    for(let j=-2;j<=2;j++)box('metal',x+j*14,z,3,31,U_CEIL-10,U_CEIL-7,20)
   }
   // ceiling lamp
   box('metal',(q.x0+q.x1)/2,(q.y0+q.y1)/2,16,16,U_CEIL-6,U_CEIL,20,true);hf('winIn',(q.x0+q.x1)/2-7,(q.y0+q.y1)/2-7,(q.x0+q.x1)/2+7,(q.y0+q.y1)/2+7,U_CEIL-6.2,false,1000);tint=sv}
  if(st.sand)for(const q of b.rooms){const e2=U_T/2,d=60+wr()*70,h=18+wr()*22,sd=Math.floor(wr()*4);let A,B2,C,D;
   if(sd===0){A=[q.x0+e2,1.3,q.y0+e2+d];B2=[q.x1-e2,1.3,q.y0+e2+d];C=[q.x1-e2,h,q.y0+e2];D=[q.x0+e2,h,q.y0+e2]}else if(sd===1){A=[q.x1-e2,1.3,q.y1-e2-d];B2=[q.x0+e2,1.3,q.y1-e2-d];C=[q.x0+e2,h,q.y1-e2];D=[q.x1-e2,h,q.y1-e2]}
   else if(sd===2){A=[q.x0+e2+d,1.3,q.y1-e2];B2=[q.x0+e2+d,1.3,q.y0+e2];C=[q.x0+e2,h,q.y0+e2];D=[q.x0+e2,h,q.y1-e2]}else{A=[q.x1-e2-d,1.3,q.y0+e2];B2=[q.x1-e2-d,1.3,q.y1-e2];C=[q.x1-e2,h,q.y1-e2];D=[q.x1-e2,h,q.y0+e2]}
   const nx=(C[0]-B2[0])||0,nz=(C[2]-B2[2])||0,nl=Math.hypot(nx,d)||1;quad('sand',A,B2,C,D,[-nx/nl*.3,1,-nz/nl*.3],[A[0]/120,A[2]/120],[B2[0]/120,B2[2]/120],[C[0]/120,C[2]/120],[D[0]/120,D[2]/120])}
  hf('roof',b.x0-e,b.y0-e,b.x1+e,b.y1+e,H,true,300);const tile7=st.roof&&br()<st.roof;if(tile7)roofs.push([b.x0,b.y0,b.x1,b.y1,H]);
  shell(b,fk,tu,H,cxb,czb,U_CEIL,1);if(A7&&tile7)A7.b[A7.b.length-1].tile=1;
  // ground floor walls: exterior facade outside, wallpaper/plaster inside (baked contact shadow at floor and ceiling), skirting boards, door frames and open doors
  const inK=b.shop&&U.st.shop>.5?'in_plaster':'in_wall';
  for(const w of b.walls){const ext=!!w.ext;
   for(const[p0,p1]of w.pieces){const c=(p0+p1)/2,l=(p1-p0)/2+(ext?e:0),li=(p1-p0)/2-(ext?e:0)+(ext?0:0);
    const sO=ext?(w.v?w.nx:w.ny):1;
    aoF=ext?facAO:inAO;if(w.v)vf(ext?fk:inK,w.c+sO*e,c,l,0,U_CEIL,sO,0,ext?tu:150,ext?tu:150,null,ext?[30]:[14,U_CEIL-12]);else vf(ext?fk:inK,c,w.c+sO*e,l,0,U_CEIL,0,sO,ext?tu:150,ext?tu:150,null,ext?[30]:[14,U_CEIL-12]);
    aoF=inAO;if(w.v)vf(inK,w.c-sO*e,c,li,0,U_CEIL,-sO,0,150,150,null,[14,U_CEIL-12]);else vf(inK,c,w.c-sO*e,li,0,U_CEIL,0,-sO,150,150,null,[14,U_CEIL-12]);aoF=null;
    // skirting boards
    for(const sd of ext?[-1]:[-1,1]){const s2=sd*sO,dx=w.v?s2:0,dz=w.v?0:s2;const L2=sd<0?li:(p1-p0)/2;if(w.v)box('base',w.c+dx*(e+1),c,2,L2*2,0,9,40,false);else box('base',c,w.c+dz*(e+1),L2*2,2,0,9,40,false)}
    if(ext&&!resi&&w.pieces.length)fbox('trim',w.v?w.c+w.nx*e:c,w.v?c:w.c+w.ny*e,w.v?w.nx:0,w.v?0:w.ny,0,(p1-p0)+2*e+2,0,24,3);
    // ground-floor windows on long outer stretches (lit from outside on the inner face)
    if(ext&&p1-p0>170){const n=Math.floor((p1-p0-40)/170);for(let i=0;i<n;i++){const s=p0+20+(i+.5)*(p1-p0-40)/n,t=wt(wr);
      if(w.v){window3(w.c+w.nx*e,0,w.nx,0,s,40,56,78,t,fk,false);vf('winIn',w.c-w.nx*(e+1),s,26,44,116,-w.nx,0,1,1,WIN[3])}
      else{window3(0,w.c+w.ny*e,0,w.ny,s,40,56,78,t,fk,false);vf('winIn',s,w.c-w.ny*(e+1),26,44,116,0,-w.ny,1,1,WIN[3])}}}}
   for(const gp of w.gaps){const c=(gp[0]+gp[1])/2,l=(gp[1]-gp[0])/2,shopG=w.shopG===gp,top=shopG?U_DOOR+6:U_DOOR;
    const nx=w.v?(ext?w.nx:1):0,nz=w.v?0:(ext?w.ny:1),px=w.v?w.c:c,pz=w.v?c:w.c;
    vf(ext?fk:inK,px+nx*e,pz+nz*e,l,top,U_CEIL,nx,nz,tu||150,tu||150);aoF=inAO;vf(inK,px-nx*e,pz-nz*e,l,top,U_CEIL,-nx,-nz,150,150);aoF=null;
    if(w.v)hf('trim',w.c-e,gp[0],w.c+e,gp[1],top,false,100);else hf('trim',gp[0],w.c-e,gp[1],w.c+e,top,false,100);
    for(const s of[-1,1]){const jc=c+s*l;if(w.v)vf('trim',w.c,jc,e,0,top,0,-s,100,100);else vf('trim',jc,w.c,e,0,top,-s,0,100,100)}
    if(ext&&rich156)awning210(px,pz,nx,nz,l,shopG?141:122,shopG);
    if(shopG){const sx=px+nx*(e+3),sz=pz+nz*(e+3);vf('metal',sx,sz,l,top-16,top,nx,nz,60,60);vf('sign',px+nx*(e+1.6),pz+nz*(e+1.6),Math.min(l,70),top+2,U_CEIL-3,nx,nz,1,1,SIGN[Math.floor(wr()*4)]);continue}
    // architraves on both faces and an open door leaf swung against the wall
    for(const sd of[1,-1]){const fx=w.v?w.c+sd*nx*e:0,fz=w.v?0:w.c+sd*nz*e;const ax0=w.v?nx*sd:0,az0=w.v?0:nz*sd;
     if(w.v){fbox('frame',fx,0,ax0,0,c-l-3,6,0,top+6,2.5);fbox('frame',fx,0,ax0,0,c+l+3,6,0,top+6,2.5);fbox('frame',fx,0,ax0,0,c,l*2+12,top,top+6,2.5)}
     else{fbox('frame',0,fz,0,az0,c-l-3,6,0,top+6,2.5);fbox('frame',0,fz,0,az0,c+l+3,6,0,top+6,2.5);fbox('frame',0,fz,0,az0,c,l*2+12,top,top+6,2.5)}}
    if(!ext||wr()<.7){const sd=ext?-(w.v?w.nx:w.ny):(wr()<.5?1:-1),hs=wr()<.5?-1:1,dw=l*2-4,hx=w.v?w.c+sd*(e+2):c+hs*(l-1),hz=w.v?c+hs*(l-1):w.c+sd*(e+2);
     if(w.v)box('door',hx+sd*dw/2,hz,dw,3,1,top-2,90);else box('door',hx,hz+sd*dw/2,3,dw,1,top-2,90)}}}
  if(b.shop){for(const w of b.walls){if(!w.ext||w===b.shop.w)continue;const p=w.pieces.find(q=>q[1]-q[0]>230);if(!p)continue;const s=(p[0]+p[1])/2;if(w.v)vf('shop',w.c+w.nx*(e+1.4),s,72,0,U_CEIL-6,w.nx,0,1,1,[0,0,1,1]);else vf('shop',s,w.c+w.ny*(e+1.4),72,0,U_CEIL-6,0,w.ny,1,1,[0,0,1,1]);break}}
  tint=[1,1,1];
  for(const f of b.furn){if(f.k==='sofa'||f.moving190)continue;const vert=f.a!==undefined&&Math.abs(Math.sin(f.a))>.5;const fw=vert?f.d:f.w,fd=vert?f.w:f.d;
   if(f.k==='shelf'&&rich156){
    const wide=fw>fd,w=Math.max(fw,fd),d=Math.min(fw,fd);
    const plank=(off,y,h,width,depth,k)=>box(k,f.x+(wide?off:0),f.y+(wide?0:off),wide?width:depth,wide?depth:width,y,y+h,70);
    for(const y of [0,35,70,106])plank(0,y,4,w,d,'wood');
    for(const sign of [-1,1])plank(sign*(w/2-2),0,109,4,d,'wood');
    for(let i=0;i<3;i++)for(let j=0;j<6;j++){
     tint=[.43+.11*((i+j)%4),.4+.16*((i*3+j)%3),.4+.19*((i+j*2)%4)];
     plank(w*(j-2.5)*.147,4+35*i,12+(i*7+j*17)%17,w*.122,d*.72,'frame')
    }
    tint=[1,1,1];continue
   }
   if(f.k==='table'){box('wood',f.x,f.y,fw,fd,f.h-4,f.h,90);for(const[a,c2]of[[-1,-1],[1,1],[-1,1],[1,-1]])box('wood',f.x+a*(fw/2-4),f.y+c2*(fd/2-4),4,4,0,f.h-4,30,true)}
   else{box('wood',f.x,f.y,fw,fd,0,f.h,90);if(f.k==='shelf'){for(const y of[36,72])hf('wood',f.x-fw/2,f.y-fd/2-1,f.x+fw/2,f.y+fd/2+1,y,true,90)}}}}
 // A single additive batch for bulbs and light pools. Raised pavements and walls occlude the pool with depth testing.
 if(rich156&&st.paved&&U.lamps.length){
  M.lamp170=lamp170(T);
  for(const [x,z] of U.lamps){
   const X=x+30;
   quad('lamp170',[X-6,161.8,z-4],[X+6,161.8,z-4],[X+6,161.8,z+4],[X-6,161.8,z+4],[0,-1,0],[2,0],[3,0],[3,1],[2,1]);
   hf('lamp170',X-82,z-82,X+82,z+82,1.32,true,164);
   const uv=G.lamp170.u;uv.splice(uv.length-8,8,0,0,1,0,1,1,0,1);
   // Four anchors per light. The vertex shader expands the beam in the
   // camera-facing horizontal direction, preserving the vertical axis.
   quad('lamp170',[X,2,z],[X,2,z],[X,162,z],[X,162,z],[0,1,0],[4,0],[5,0],[5,1],[4,1]);
  }
 }
 // street lamps: pole, arm, lamp head
 for(const[x,z]of U.lamps){box('metal',x,z,6,6,0,175,40,true);box('metal',x,z,8,8,0,14,40);box('metal',x+16,z,32,4,170,174,40);box('metal',x+30,z,14,10,162,170,40)}
 // v82 tiled hip roofs (terracotta), sitting on the parapet
 for(const[x0,y0,x1,y1,H]of roofs){const o=U_T/2+12,X0=x0-o,X1=x1+o,Z0=y0-o,Z1=y1+o,yb=H+27,w=X1-X0,d=Z1-Z0,rh=Math.min(w,d)*.32,lx=w>=d,inset=Math.min(w,d)/2;tint=[1,1,1];
  if(lx){const a=[X0,yb,Z0],b2=[X1,yb,Z0],c=[X1,yb,Z1],dd=[X0,yb,Z1],r0=[X0+inset,yb+rh,(Z0+Z1)/2],r1=[X1-inset,yb+rh,(Z0+Z1)/2];
   quad('tile',a,b2,r1,r0,[0,.7,-.7],[0,0],[w/90,0],[(w-inset)/90,inset/90],[inset/90,inset/90]);quad('tile',c,dd,r0,r1,[0,.7,.7],[0,0],[w/90,0],[(w-inset)/90,inset/90],[inset/90,inset/90]);
   quad('tile',dd,a,r0,r0,[-.7,.7,0],[0,0],[d/90,0],[d/180,inset/90],[d/180,inset/90]);quad('tile',b2,c,r1,r1,[.7,.7,0],[0,0],[d/90,0],[d/180,inset/90],[d/180,inset/90])}
  else{const a=[X0,yb,Z0],b2=[X1,yb,Z0],c=[X1,yb,Z1],dd=[X0,yb,Z1],r0=[(X0+X1)/2,yb+rh,Z0+inset],r1=[(X0+X1)/2,yb+rh,Z1-inset];
   quad('tile',dd,a,r0,r1,[-.7,.7,0],[0,0],[d/90,0],[(d-inset)/90,inset/90],[inset/90,inset/90]);quad('tile',b2,c,r1,r0,[.7,.7,0],[0,0],[d/90,0],[(d-inset)/90,inset/90],[inset/90,inset/90]);
   quad('tile',a,b2,r0,r0,[0,.7,-.7],[0,0],[w/90,0],[w/180,inset/90],[w/180,inset/90]);quad('tile',c,dd,r1,r1,[0,.7,.7],[0,0],[w/90,0],[w/180,inset/90],[w/180,inset/90])}}
 // One atlas and one transparent draw for the entire district.
 const paint151=streetArt151(U,g.m.seed,S.set.batt||gfxLevel()===0?8:gfxLevel()===1?18:36);
 if(paint151.length){
  const texture=urbTex('graffiti151');
  M.paint151=new T.MeshStandardMaterial({map:texture,vertexColors:true,roughness:.96,metalness:0,transparent:true,opacity:.91,alphaTest:.09,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  aoF=null;
  for(const p of paint151){
   tint=[p.tone,p.tone,p.tone];
   vf('paint151',p.x,p.z,p.width/2,p.bottom,p.bottom+p.width*(p.tile===3?.83:1),p.nx,p.nz,1,1,ART151_UV[p.tile])
  }
  tint=[1,1,1]
 }
 // Outside the traversable area, add a second depth plane to the Pripyat ring.
 // Isolated random stream keeps the placement of playable buildings unchanged.
 if(rich156&&st.skyline&&!st.lm&&G.fac_concrete){
  const seed45=mulberry((g.m.seed||0)^450451),saved45=aoF,initial45=G.fac_concrete.i.length;
  aoF=y=>.48+.52*Math.min(1,Math.max(0,y/265));
  for(let side=0;side<4;side++){
   const horizontal=side<2,span=horizontal?L.w:L.h,count=Math.min(12,Math.ceil(span/365));
   for(let i=0;i<count;i++){
    const u=(i+.18+.62*seed45())*span/count;
    const edge=370+seed45()*260;
    const x=horizontal?u:side===2?-edge:L.w+edge;
    const z=horizontal?side===0?-edge:L.h+edge:u;
    const ht=128+Math.floor(seed45()*5)*74;
    tint=[.39,.45,.51];
    box('fac_concrete',x,z,horizontal?242:134,horizontal?134:242,-6,ht,265);
    tint=[.22,.26,.31];
    box('fac_concrete',x-22,z-18,61,52,ht,ht+21+seed45()*39,114)
   }
  }
  sc.userData.horizon45=(G.fac_concrete.i.length-initial45)/3;
  tint=[1,1,1];aoF=saved45
 }
 // recorded windows (real cities) still light the puddles
 if(A7&&M.road.blockMap210){const q={p:[],n:[]},seed=mulberry((g.m.seed||0)^170017),rooms=new Float32Array(A7.w.length*4);A7.w.forEach(([x,z,nx,nz,wy,ww,wh],i)=>{const a=seed(),l=ww/2;rooms.fill(!st.clean&&a>.22?2:a,i*4,i*4+4);for(const[s,y]of[[-1,wy],[1,wy],[1,wy+wh],[-1,wy+wh]]){q.p.push(x+nz*l*s,y,z-nx*l*s);q.n.push(nx,0,nz)}});panes210(U,M.road,q,rooms)}
 // emit merged meshes, one per material
 for(const k in G){const q=G[k],bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(q.p,3));bg.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));bg.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));bg.setAttribute('color',new T.Float32BufferAttribute(q.c,3));bg.setIndex(q.i);bg.computeBoundingSphere();
  if(k==='win'){
   const rooms=new Float32Array(q.p.length/3),seed=mulberry((g.m.seed||0)^170017);
   for(let i=0;i<rooms.length;i+=4){
    const pick=seed();rooms.fill(!st.clean&&pick>.22?2:pick,i,i+4)
   }
   if(M.road.blockMap210&&!A7)panes210(U,M.road,q,rooms);
   bg.setAttribute('room170',new T.BufferAttribute(rooms,1));
   {/* 73.0: centre of each window, the anchor of the room behind it */const mid=new Float32Array(q.p.length);for(let i=0;i<mid.length;i+=12)for(let a=0;a<3;a++){const v=(q.p[i+a]+q.p[i+3+a]+q.p[i+6+a]+q.p[i+9+a])/4;for(let k=0;k<4;k++)mid[i+k*3+a]=v}bg.setAttribute('mid73',new T.BufferAttribute(mid,3))}
  }
  const m=new T.Mesh(bg,M[k]);if(k==='ao210'){m.name='Contact shade 21';m.renderOrder=1}if(k==='lamp170'){m.name='Street lights 17.0';m.renderOrder=2;sc.userData.lamps170=m;m.visible=false}if(k==='detail156'||k==='gutter156')m.name=k;if(k==='paint151')m.name='Street Art 15.1';m.castShadow=!/^(ao210|lamp170|detail156|gutter156|paint151|win|sign|shop|walk|floor_|ceil|base)/.test(k);m.receiveShadow=true;sc.add(m)}
 // rubble and debris: broken concrete chunks along walls, in the street and in rooms (not in the living cities)
 if(!st.clean){const rr=mulberry(g.m.seed*13+7),n=st.paved?220:120,ge=new T.IcosahedronGeometry(1,0),mt=new T.MeshStandardMaterial({map:urbTex('concrete'),color:v3c(st.paved?'#9a958c':'#c8a878'),roughness:.95,flatShading:true});
  const im=new T.InstancedMesh(ge,mt,n),o3=new T.Object3D();let k=0;
  for(let i=0;i<n*3&&k<n;i++){let x,z;const b=U.bld[Math.floor(rr()*U.bld.length)];if(rr()<.55){const sd=Math.floor(rr()*4);x=sd<2?b.x0+rr()*(b.x1-b.x0):(sd===2?b.x0-U_T/2-6-rr()*20:b.x1+U_T/2+6+rr()*20);z=sd>=2?b.y0+rr()*(b.y1-b.y0):(sd===0?b.y0-U_T/2-6-rr()*20:b.y1+U_T/2+6+rr()*20)}
   else{const q=b.rooms[Math.floor(rr()*b.rooms.length)];const sd=rr()<.5;x=sd?q.x0+U_T/2+8+rr()*14:q.x0+rr()*(q.x1-q.x0);z=sd?q.y0+rr()*(q.y1-q.y0):q.y0+U_T/2+8+rr()*14}
   if(L.decks.some(d=>deckBlock(d,x,z,4,0)))continue;const s=2+rr()*rr()*9;o3.position.set(x,s*.3,z);o3.rotation.set(rr()*3,rr()*3,rr()*3);o3.scale.set(s*(1+rr()),s*.6,s*(1+rr()));o3.updateMatrix();im.setMatrixAt(k++,o3.matrix)}
  im.count=k;im.castShadow=im.receiveShadow=true;sc.add(im)}
 // distant skyline (Pripyat): a ring backdrop that fades into the sky
 if(st.lm){guard('lm',()=>cityLandmark(g,sc,st));guard('sprawl',()=>citySprawl(g,sc,st));guard('trees',()=>cityTrees(g,sc,st))}else if(st.trees)guard('trees',()=>cityTrees(g,sc,st));
 if(st.skyline&&!st.lm){const R=Math.max(L.w,L.h)*.5+2600,Hs=R*.42,c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#000');gr.addColorStop(.42,'#000');gr.addColorStop(.62,'#fff');gr.addColorStop(1,'#fff');x.fillStyle=gr;x.fillRect(0,0,4,256);
  const tx=urbTex('skyline');const m=new T.MeshBasicMaterial({map:tx,alphaMap:new T.CanvasTexture(c),transparent:true,side:T.BackSide,fog:false,depthWrite:false,toneMapped:false,color:v3c('#b8b0a4')});tx.repeat.set(3,1);
  const cy=new T.Mesh(new T.CylinderGeometry(R,R,Hs,64,1,true),m);cy.position.set(L.w/2,Hs/2-60,L.h/2);cy.renderOrder=-4;sc.add(cy)}
 if(A7)guard('city690',()=>build690(g,sc,A7,M,st));if(st.d7)guard('d700',()=>build700(g,sc,M,st));routeFrames121(g,sc);urbProps(g,sc)}
const UGLB={ucar:{L:200,y:0},ubags:{L:150,y:0},usofa:{L:95,y:0},ustall:{L:150,y:0}};const UGLBM={};
function urbProps(g,sc){const T=THREE,L=g.L,U=L.urb,list={};for(const p of U.props)if(!(p.k==='ucar'&&U.st.clean&&typeof city690==='function'&&city690(U.st)?.car))(list[p.k]||(list[p.k]=[])).push(p);
 for(const b of U.bld)for(const f of b.furn)if(f.k==='sofa')(list.usofa||(list.usofa=[])).push({x:f.x,y:f.y,a:f.a+Math.PI});
 for(const k in list){const go=m=>{if(V3.g!==g||!V3.scene)return;const n=list[k].length,im=new T.InstancedMesh(m.geometry,m.material,n),o3=new T.Object3D();
   list[k].forEach((p,i)=>{o3.position.set(p.x,0,p.y);o3.rotation.set(0,-p.a,0);o3.updateMatrix();im.setMatrixAt(i,o3.matrix)});im.castShadow=im.receiveShadow=true;V3.scene.add(im)};
  if(UGLBM[k])go(UGLBM[k]);else if(THREE.GLTFLoader)assetLoad44('assets/m_'+k+'.json',gl=>{let mesh=null;gl.scene.traverse(o=>{if(o.isMesh&&!mesh)mesh=o});if(!mesh)return;gl.scene.updateMatrixWorld(true);
   const geo=mesh.geometry.clone();geo.applyMatrix4(mesh.matrixWorld);geo.computeBoundingBox();const bb=geo.boundingBox,sz=new T.Vector3();bb.getSize(sz);if(sz.z>sz.x){geo.rotateY(Math.PI/2);geo.computeBoundingBox();bb.copy(geo.boundingBox);bb.getSize(sz)}
   const s=UGLB[k].L/sz.x;geo.translate(-(bb.min.x+bb.max.x)/2,-bb.min.y,-(bb.min.z+bb.max.z)/2);geo.scale(s,s,s);const mt=mesh.material;if(mt.map)mt.map.encoding=T.sRGBEncoding;mt.envMapIntensity=.5;
   UGLBM[k]={geometry:geo,material:mt};go(UGLBM[k])},undefined,e=>console.warn('urb glb',k,e&&e.message||e))}}
/* camera: stay inside the walls, and under the ceiling when indoors */
function urbCam(L,P,yaw,back,sho,up){const b=urbIn(L,P.x,P.y);if(b)up=Math.min(up,U_CEIL-34-(P.z||0)*.8);const dx=Math.cos(yaw),dy=Math.sin(yaw);let clear=0;
 for(let d=Math.min(8,back);;d=Math.min(d+8,back)){const s=sho*d/back,x=P.x-dx*d-dy*s,y=P.y-dy*d+dx*s;let hit=false;for(const q of L.decks){if(!q.wall)continue;if(deckBlock(q,x,y,12,0)){hit=true;break}}if(hit)break;clear=d;if(d===back)break}
 const tight=clamp((70-clear)/50,0,1);if(tight>0)up=Math.min(b?U_CEIL-30-(P.z||0)*.8:up+40,up+tight*38);
 return[Math.max(clear,34),up,sho*clear/back*(1-tight*.6)]}

