#!/usr/bin/env python3
"""v52: photo-real title scene built from the game's own photo assets (jungle valley panorama graded day-for-night,
stepped pyramid built from the stone-wall texture rising out of the real canopy, granite outcrop, graded photo trees).
The painted v51 scene stays as the instant first frame and as the fallback; the photo scene cross-fades in when loaded."""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:100]); s = s.replace(a, b)

JS = r"""
/* ================= v52 photo-real title scene ================= */
const INTRO_PH={st:0,img:{}};
function introLoadPhotos(){if(INTRO_PH.st)return;INTRO_PH.st=1;const f={plate:'assets/sky_jungle.jpg',stone:'assets/tex_stonewall.jpg',gran:'assets/tex_granite.jpg',tree:'assets/tree_jungle.webp',palm:'assets/tree_palm.webp'};let n=0,bad=false;const ks=Object.keys(f);
 for(const k of ks){const im=new Image();im.decoding='async';im.onload=()=>{if(++n===ks.length&&!bad){INTRO_PH.st=2;introSwapToPhoto()}};im.onerror=()=>{bad=true;INTRO_PH.st=3};im.src=f[k];INTRO_PH.img[k]=im}}
function introSwapToPhoto(){try{const cv=document.getElementById('introCv');if(!cv)return;const snap=document.createElement('canvas');snap.width=cv.width;snap.height=cv.height;snap.getContext('2d').drawImage(cv,0,0);INTRO.snap=snap;INTRO.snapT=0;INTRO.L=null;const t=document.getElementById('title');if(t&&!t.hidden)introStart()}catch(e){console.warn('intro photo',e)}}
/* day-for-night grade: desaturate toward moonlit blue, exposure falls off toward the bottom, crushed toe via per-row LUT */
function introGrade(cv,o){const x=cv.getContext('2d'),W=cv.width,H=cv.height,d=x.getImageData(0,0,W,H),p=d.data,lut=new Float32Array(256);for(let k=0;k<256;k++)lut[k]=Math.pow(k/255,o.gam)*255;
 for(let yy=0;yy<H;yy++){const fy=yy/H,e=o.exp*(1-o.vd*Math.max(0,fy-o.vy)/(1-o.vy))*(o.top&&fy<o.top?1+.35*(1-fy/o.top):1);let i=yy*W*4;for(let xx=0;xx<W;xx++,i+=4){const r=p[i],g=p[i+1],b=p[i+2],l=.3*r+.59*g+.11*b;
  p[i]=lut[Math.min(255,(l*.72+r*.12)*e*o.t[0])|0]+o.lift[0];p[i+1]=lut[Math.min(255,(l*.78+g*.14)*e*o.t[1])|0]+o.lift[1];p[i+2]=lut[Math.min(255,(l*.86+b*.16)*e*o.t[2])|0]+o.lift[2]}}x.putImageData(d,0,0)}
function introGradeImg(im,w,h,o){const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);c.getContext('2d').drawImage(im,0,0,c.width,c.height);introGrade(c,o);return c}
function introBuildPhoto(){const I=INTRO_PH.img,dpr=Math.min(1.5,window.devicePixelRatio||1),w=Math.max(320,innerWidth),h=Math.max(320,innerHeight),port=h>w;const cv=document.getElementById('introCv');
 cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);Object.assign(INTRO,{w,h,dpr});const M=Math.round(w*.04),PW=w+M*2,PH=h+M*2;
 const mk=(W,H)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(W*dpr));c.height=Math.max(1,Math.round(H*dpr));const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return[c,x]};
 // the plate: cover-crop the 3840x1920 jungle panorama so the misty valley sits right of the menu
 const pl=I.plate,sW=pl.naturalWidth,sH=pl.naturalHeight,fx=sW*.495,fy=sH*.505,ax=port?.6:.7,ay=port?.52:.6;let sc=Math.max(PH/(sH*(port?.9:.72)),PW/sW);
 let x0=fx-ax*PW/sc,y0=fy-ay*PH/sc;x0=Math.max(0,Math.min(sW-PW/sc,x0));y0=Math.max(0,Math.min(sH-PH/sc,y0));
 const[plate,px]=mk(PW,PH);px.drawImage(pl,x0,y0,PW/sc,PH/sc,0,0,PW,PH);const G={exp:.6,gam:1.38,vy:.5,vd:.62,top:.45,t:[.86,.98,1.1],lift:[3,6,8]};introGrade(plate,G);
 const S2=(X,Y)=>[(X-x0)*sc,(Y-y0)*sc];const[vx,vy]=S2(fx,fy);
 // stars only where the graded sky is dark
 const stars=[],pc=plate.getContext('2d'),r=introRand(9917);for(let i=0;i<260;i++){const X=r()*PW,Y=r()*PH*.42,dd=pc.getImageData((X*dpr)|0,(Y*dpr)|0,1,1).data;if(dd[0]+dd[1]+dd[2]<75)stars.push({x:X-M,y:Y-M,s:r()<.1?1.5:.6+r()*.7,p:r()*TAU})}
 // the stepped pyramid out of the stone-wall photo
 const bw=Math.min(w*.28,h*.6)*(port?1.15:1),bh=bw*.56,bx=vx,by=vy+bh*.24;const[pyr,yx]=mk(PW,PH);
 const stoneG=introGradeImg(I.stone,384,384,{exp:.5,gam:1.25,vy:1,vd:0,t:[.86,1,1.12],lift:[1,3,5]}),pat=yx.createPattern(stoneG,'repeat');const T=8;
 for(let k=0;k<T;k++){const tw=bw*(1-k*.105),th=bh/(T+1.4),ty=by-(k+1)*th,tx=bx-tw/2;yx.save();yx.translate(tx,ty);yx.fillStyle=pat;const ps=th/150;pat.setTransform&&pat.setTransform(new DOMMatrix([ps,0,0,ps,k*37,0]));yx.fillRect(0,0,tw,th);yx.restore();
  let g=yx.createLinearGradient(0,ty,0,ty+th);g.addColorStop(0,'rgba(0,0,0,.05)');g.addColorStop(.75,'rgba(0,0,0,.2)');g.addColorStop(1,'rgba(0,0,0,.55)');yx.fillStyle=g;yx.fillRect(tx,ty,tw,th);
  g=yx.createLinearGradient(tx,0,tx+tw,0);g.addColorStop(0,'rgba(0,0,0,.45)');g.addColorStop(.55,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(150,190,210,.12)');yx.fillStyle=g;yx.fillRect(tx,ty,tw,th);
  yx.fillStyle='rgba(175,205,220,.32)';yx.fillRect(tx,ty,tw,Math.max(1,th*.07))}
 const tt=bh/(T+1.4),topY=by-T*tt;
 {const sw=bw*.15;yx.fillStyle='rgba(4,8,10,.55)';yx.beginPath();yx.moveTo(bx-sw/2,by);yx.lineTo(bx-sw*.32,topY);yx.lineTo(bx+sw*.32,topY);yx.lineTo(bx+sw/2,by);yx.fill();yx.strokeStyle='rgba(160,195,210,.18)';yx.lineWidth=1;for(let yy=by-3;yy>topY;yy-=Math.max(2.5,tt/5)){const f=(by-yy)/(by-topY),hw=lerp(sw/2,sw*.32,f);yx.beginPath();yx.moveTo(bx-hw,yy);yx.lineTo(bx+hw,yy);yx.stroke()}}
 {const tw=bw*.2,th=bh*.2;yx.save();yx.translate(bx-tw/2,topY-th);yx.fillStyle=pat;yx.fillRect(0,0,tw,th);yx.restore();yx.fillStyle='rgba(0,0,0,.35)';yx.fillRect(bx-tw/2,topY-th,tw,th);yx.fillStyle='rgba(175,205,220,.3)';yx.fillRect(bx-tw/2-2,topY-th,tw+4,2);
  const dw=tw*.2,dh=th*.55;let g=yx.createLinearGradient(0,topY-dh,0,topY);g.addColorStop(0,'rgba(120,235,245,.55)');g.addColorStop(1,'rgba(20,90,110,.35)');yx.fillStyle=g;yx.fillRect(bx-dw/2,topY-dh,dw,dh)}
 const tr=introRand(31);for(let i=0;i<9;i++){const k=Math.floor(tr()*3),tw=bw*(1-k*.105),sz=tt*(2+tr()*2.2),xx=bx+(tr()<.5?-1:1)*(tw*.32+tr()*tw*.16);const gt=introGradeImg(I.tree,sz*.75*dpr,sz*dpr,{exp:.32,gam:1.3,vy:1,vd:0,t:[.8,1,1.1],lift:[0,1,2]});yx.drawImage(gt,xx-sz*.37,by-(k+1)*tt-sz*.92,sz*.75,sz)}
 yx.globalCompositeOperation='source-atop';yx.fillStyle='rgba(105,140,152,.24)';yx.fillRect(0,0,PW,PH);{const mg=yx.createLinearGradient(0,by-bh*.42,0,by);mg.addColorStop(0,'rgba(130,165,178,0)');mg.addColorStop(.7,'rgba(130,165,178,.45)');mg.addColorStop(1,'rgba(140,175,188,.8)');yx.fillStyle=mg;yx.fillRect(0,by-bh*.42,PW,bh*.5)}yx.globalCompositeOperation='source-over';
 // the real canopy in front of the pyramid base: the plate itself, cut along a crown-shaped edge
 const[can,cx]=mk(PW,PH);cx.save();cx.beginPath();cx.moveTo(0,PH);const cr=introRand(53);for(let X=0;X<=PW;X+=6){const yy=by-bh*.2+Math.sin(X*.045)*bh*.05+Math.sin(X*.13+1)*bh*.035+Math.sin(X*.31+2)*bh*.02+(cr()-.5)*bh*.04;cx.lineTo(X,yy)}cx.lineTo(PW,PH);cx.closePath();cx.clip();cx.setTransform(1,0,0,1,0,0);cx.drawImage(plate,0,0);cx.restore();
 // left frame: a big graded jungle tree (keeps the menu readable); right: granite outcrop with the hero
 const[fgr,fx2]=mk(PW,PH);{const th=PH*(port?.62:1.15),twid=th*.74;fx2.drawImage(introGradeImg(I.tree,twid*dpr*.6,th*dpr*.6,{exp:.12,gam:1.4,vy:1,vd:0,t:[.8,1,1.1],lift:[0,0,1]}),-twid*(port?.55:.42),PH-th*.98,twid,th);
  const ph2=PH*(port?.4:.62),pw2=ph2*.66;fx2.drawImage(introGradeImg(I.palm,pw2*dpr*.6,ph2*dpr*.6,{exp:.1,gam:1.4,vy:1,vd:0,t:[.8,1,1.1],lift:[0,0,1]}),PW-pw2*.62,PH-ph2*1.02,pw2,ph2)}
 const rx=PW*(port?.72:.8),rt=PH*(port?.82:.79);const gp=fx2.createPattern(introGradeImg(I.gran,320,320,{exp:.3,gam:1.3,vy:1,vd:0,t:[.85,1,1.1],lift:[0,1,2]}),'repeat');
 fx2.fillStyle=gp;fx2.beginPath();fx2.moveTo(PW*(port?.4:.56),PH+2);fx2.lineTo(PW*(port?.5:.64),PH*.92);fx2.lineTo(rx-h*.12,rt+h*.035);fx2.lineTo(rx-h*.04,rt);fx2.lineTo(rx+h*.06,rt-h*.004);fx2.lineTo(rx+h*.15,rt+h*.055);fx2.lineTo(PW,PH*.86);fx2.lineTo(PW,PH+2);fx2.closePath();fx2.fill();
 {const g=fx2.createLinearGradient(0,rt,0,PH);g.addColorStop(0,'rgba(0,0,0,.15)');g.addColorStop(1,'rgba(0,0,0,.8)');fx2.fillStyle=g;fx2.fill()}
 fx2.strokeStyle='rgba(150,205,220,.45)';fx2.lineWidth=1.3;fx2.beginPath();fx2.moveTo(rx-h*.12,rt+h*.035);fx2.lineTo(rx-h*.04,rt);fx2.lineTo(rx+h*.06,rt-h*.004);fx2.lineTo(rx+h*.15,rt+h*.055);fx2.stroke();
 introHero(fx2,rx+h*.012,rt,h*(port?.15:.17));
 const[vg,vgx]=mk(w,h);const vv=vgx.createRadialGradient(w*.6,h*.48,Math.min(w,h)*.28,w*.6,h*.48,Math.max(w,h)*.82);vv.addColorStop(0,'rgba(0,0,0,0)');vv.addColorStop(1,'rgba(0,0,0,.72)');vgx.fillStyle=vv;vgx.fillRect(0,0,w,h);
 const fr=introRand(77),[fog,fgx]=mk(w*1.5,h*.3);for(let i=0;i<120;i++){const X=fr()*w*1.5,Y=h*.05+fr()*h*.2,R=90+fr()*280,gg=fgx.createRadialGradient(X,Y,0,X,Y,R);gg.addColorStop(0,'rgba(150,190,200,'+(.05+fr()*.07)+')');gg.addColorStop(1,'rgba(150,190,200,0)');fgx.fillStyle=gg;fgx.save();fgx.translate(X,Y);fgx.scale(1,.2);fgx.translate(-X,-Y);fgx.beginPath();fgx.arc(X,Y,R,0,TAU);fgx.fill();fgx.restore()}
 const moonT=introGradeImg(I.gran,256,256,{exp:1.5,gam:.8,vy:1,vd:0,t:[.97,1,1.03],lift:[70,74,78]});
 INTRO.L={photo:true,moonT,plate,pyr,can,fgr,vg,fog,stars,M,moon:{x:w*(port?.8:w/h>1.9?.92:.82),y:h*(port?.09:.17),r:Math.min(w,h)*(port?.07:.065)},apex:{x:bx-M,y:topY-bh*.2-M},hz:vy-M};
 const pr=introRand(5);INTRO.parts=[];for(let i=0;i<Math.round(30+w*h/26000);i++)INTRO.parts.push({x:pr()*w,y:h*.3+pr()*h*.7,v:5+pr()*14,s:.6+pr()*1.5,ph:pr()*TAU,c:pr()<.6?'255,190,110':'130,235,255'})}
/* NerfShark from behind, rim-lit by the moon (shared by both scenes) */
function introHero(gx,hx,hy,S){gx.save();gx.translate(hx,hy);gx.fillStyle='#010306';gx.beginPath();
 gx.moveTo(-S*.13,0);gx.lineTo(-S*.1,-S*.3);gx.lineTo(-S*.2,-S*.33);gx.quadraticCurveTo(-S*.21,-S*.55,-S*.17,-S*.7);gx.quadraticCurveTo(-S*.1,-S*.79,0,-S*.79);gx.quadraticCurveTo(S*.1,-S*.79,S*.17,-S*.7);gx.quadraticCurveTo(S*.21,-S*.55,S*.2,-S*.33);gx.lineTo(S*.1,-S*.3);gx.lineTo(S*.13,0);gx.closePath();gx.fill();
 gx.beginPath();gx.ellipse(0,-S*.81,S*.1,S*.09,0,0,TAU);gx.fill();gx.beginPath();gx.ellipse(0,-S*.86,S*.17,S*.025,0,0,TAU);gx.fill();gx.fillRect(-S*.085,-S*.95,S*.17,S*.09);
 gx.beginPath();gx.moveTo(S*.1,-S*.08);gx.quadraticCurveTo(S*.26,-S*.02,S*.3,-S*.14);gx.quadraticCurveTo(S*.25,0,S*.12,S*.01);gx.fill();
 gx.strokeStyle='rgba(165,230,245,.6)';gx.lineWidth=1.1;gx.beginPath();gx.moveTo(S*.17,-S*.7);gx.quadraticCurveTo(S*.21,-S*.55,S*.2,-S*.33);gx.lineTo(S*.1,-S*.3);gx.lineTo(S*.13,0);gx.moveTo(S*.17,-S*.86);gx.lineTo(S*.085,-S*.86);gx.lineTo(S*.085,-S*.95);gx.moveTo(S*.26,-S*.05);gx.quadraticCurveTo(S*.29,-S*.1,S*.3,-S*.14);gx.stroke();gx.restore()}
function introFramePhoto(c,L,w,h,d,t,dt,px,py){c.setTransform(d,0,0,d,0,0);const k1=7;c.drawImage(L.plate,-L.M-px*k1,-L.M-py*k1*.5,L.plate.width/d,L.plate.height/d);
 for(const s of L.stars){c.globalAlpha=.3+.7*Math.abs(Math.sin(t*1.2+s.p));c.fillStyle='#e8f8ff';c.fillRect(s.x-px*k1,s.y-py*k1*.5,s.s,s.s)}c.globalAlpha=1;
 const m=L.moon,mx=m.x-px*4,my=m.y-py*2;c.save();c.globalCompositeOperation='lighter';let g=c.createRadialGradient(mx,my,m.r*.5,mx,my,m.r*7);g.addColorStop(0,'rgba(190,225,240,.42)');g.addColorStop(.2,'rgba(120,175,205,.16)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<5;i++){const a=2.05+i*.13+Math.sin(t*.05+i)*.03,len=Math.hypot(w,h);c.fillStyle='rgba(150,205,225,'+(.03-i*.004)+')';c.beginPath();c.moveTo(mx,my);c.lineTo(mx+Math.cos(a-.03)*len,my+Math.sin(a-.03)*len);c.lineTo(mx+Math.cos(a+.03)*len,my+Math.sin(a+.03)*len);c.fill()}c.restore();
 g=c.createRadialGradient(mx-m.r*.35,my-m.r*.35,m.r*.1,mx,my,m.r);g.addColorStop(0,'#f6fbff');g.addColorStop(.75,'#d4e4ea');g.addColorStop(1,'#a7bfc8');c.fillStyle=g;c.beginPath();c.arc(mx,my,m.r,0,TAU);c.fill();c.save();c.beginPath();c.arc(mx,my,m.r,0,TAU);c.clip();c.globalAlpha=.22;c.globalCompositeOperation='multiply';c.drawImage(L.moonT,mx-m.r,my-m.r,m.r*2,m.r*2);c.globalCompositeOperation='source-over';c.globalAlpha=1;const sh=c.createRadialGradient(mx+m.r*.35,my+m.r*.3,m.r*.2,mx,my,m.r*1.05);sh.addColorStop(0,'rgba(0,0,0,0)');sh.addColorStop(.7,'rgba(0,0,0,.05)');sh.addColorStop(1,'rgba(20,35,45,.35)');c.fillStyle=sh;c.fillRect(mx-m.r,my-m.r,m.r*2,m.r*2);c.globalCompositeOperation='screen';c.fillStyle='rgba(215,232,240,.42)';c.fillRect(mx-m.r,my-m.r,m.r*2,m.r*2);c.globalCompositeOperation='source-over';c.restore()
 const fw=L.fog.width/d,fo=(t*7)%fw;c.globalAlpha=.75;c.drawImage(L.fog,-fo,L.hz-h*.2-py*4,fw,L.fog.height/d);c.drawImage(L.fog,fw-fo,L.hz-h*.2-py*4,fw,L.fog.height/d);c.globalAlpha=1;
 c.drawImage(L.pyr,-L.M-px*k1,-L.M-py*k1*.5,L.pyr.width/d,L.pyr.height/d);
 {const ax=L.apex.x-px*k1,ay=L.apex.y-py*k1*.5,pu=.6+.4*Math.sin(t*1.6);c.save();c.globalCompositeOperation='lighter';let b=c.createLinearGradient(0,ay,0,0);b.addColorStop(0,'rgba(120,240,255,'+(.26*pu)+')');b.addColorStop(1,'rgba(120,240,255,0)');c.fillStyle=b;c.fillRect(ax-1.4,0,2.8,ay);
  const rg=c.createRadialGradient(ax,ay,0,ax,ay,34+12*pu);rg.addColorStop(0,'rgba(210,255,255,'+(.85*pu)+')');rg.addColorStop(.25,'rgba(63,240,255,'+(.3*pu)+')');rg.addColorStop(1,'rgba(63,240,255,0)');c.fillStyle=rg;c.fillRect(ax-50,ay-50,100,100);c.restore()}
 c.drawImage(L.can,-L.M-px*k1,-L.M-py*k1*.5,L.can.width/d,L.can.height/d);
 c.globalAlpha=.55;c.drawImage(L.fog,-((t*12)%fw),L.hz+h*.02-py*8,fw,L.fog.height/d);c.drawImage(L.fog,fw-((t*12)%fw),L.hz+h*.02-py*8,fw,L.fog.height/d);c.globalAlpha=1;
 c.drawImage(L.fgr,-L.M-px*26,-L.M-py*13,L.fgr.width/d,L.fgr.height/d);
 c.save();c.globalCompositeOperation='lighter';for(const p of INTRO.parts){p.y-=p.v*dt;p.x+=Math.sin(t*.8+p.ph)*8*dt;if(p.y<h*.25){p.y=h+5;p.x=Math.random()*w}const a=(.35+.65*Math.abs(Math.sin(t*2+p.ph)))*Math.min(1,(h-p.y)/(h*.3)+.2);c.fillStyle='rgba('+p.c+','+(a*.75)+')';c.beginPath();c.arc(p.x-px*22,p.y,p.s,0,TAU);c.fill()}c.restore();
 c.drawImage(L.vg,0,0,w,h)}
"""

# load photos when the title opens; build the photo scene once they are in
rep("function introStart(){try{if(!document.getElementById('introCv'))return;if(!INTRO.L||INTRO.w!==Math.max(320,innerWidth)||INTRO.h!==Math.max(320,innerHeight))introBuild();",
    JS + "function introStart(){try{if(!document.getElementById('introCv'))return;introLoadPhotos();if(!INTRO.L||INTRO.w!==Math.max(320,innerWidth)||INTRO.h!==Math.max(320,innerHeight)){let ok=false;if(INTRO_PH.st===2){try{introBuildPhoto();ok=true}catch(e){console.warn('intro photo',e);INTRO_PH.st=3}}if(!ok)introBuild()}")
# frame: photo path + cross-fade from the painted snapshot
rep("const cv=document.getElementById('introCv'),c=cv.getContext('2d'),L=INTRO.L,w=INTRO.w,h=INTRO.h,d=INTRO.dpr,t=ts/1000;if(!L)return;\n INTRO.tx+=(INTRO.mx-INTRO.tx)*Math.min(1,dt*2);INTRO.ty+=(INTRO.my-INTRO.ty)*Math.min(1,dt*2);const px=INTRO.tx+Math.sin(t*.07)*.35,py=INTRO.ty;",
    "const cv=document.getElementById('introCv'),c=cv.getContext('2d'),L=INTRO.L,w=INTRO.w,h=INTRO.h,d=INTRO.dpr,t=ts/1000;if(!L)return;\n INTRO.tx+=(INTRO.mx-INTRO.tx)*Math.min(1,dt*2);INTRO.ty+=(INTRO.my-INTRO.ty)*Math.min(1,dt*2);const px=INTRO.tx+Math.sin(t*.07)*.35,py=INTRO.ty;\n if(L.photo){introFramePhoto(c,L,w,h,d,t,dt,px,py);if(INTRO.snap){INTRO.snapT+=dt;const a=1-INTRO.snapT/1.2;if(a<=0)INTRO.snap=null;else{c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(INTRO.snap,0,0,cv.width,cv.height);c.globalAlpha=1}}return}")
open(p, 'w', encoding='utf-8').write(s); print('v52 ok')
