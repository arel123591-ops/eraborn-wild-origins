#!/usr/bin/env python3
"""v51: cinematic, mysterious title screen + engraved ERABORN logo with an ancient-dial 'O' sigil + short logo reveal."""
import sys, math
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:100]); s = s.replace(a, b)

# ---------- the sigil (the "O"): ancient bronze dial, rotating tick ring, stepped pyramid, glowing slit eye ----------
def sigil(cx, cy, R, uid, big=False):
    ticks = []
    for i in range(48):
        a = i * math.tau / 48
        l = 9 if i % 4 == 0 else 4.5
        r1, r2 = R - 13, R - 13 - l
        ticks.append(f'M{cx+math.cos(a)*r1:.1f} {cy+math.sin(a)*r1:.1f}L{cx+math.cos(a)*r2:.1f} {cy+math.sin(a)*r2:.1f}')
    runes = []
    for i in range(8):
        a = i * math.tau / 8 + math.tau / 16
        rr = R - 31
        x, y = cx + math.cos(a) * rr, cy + math.sin(a) * rr
        runes.append(f'M{x-2.2:.1f} {y-2.2:.1f}l4.4 4.4M{x+2.2:.1f} {y-2.2:.1f}l-4.4 4.4' if i % 2 else f'M{x:.1f} {y-3:.1f}v6M{x-3:.1f} {y:.1f}h6')
    st = []
    w, h, y0 = R * 0.78, R * 0.13, cy + R * 0.44
    for k in range(4):
        ww = w * (1 - k * 0.22)
        st.append(f'<rect x="{cx-ww/2:.1f}" y="{y0-(k+1)*h:.1f}" width="{ww:.1f}" height="{h+0.6:.1f}"/>')
    eye = f'M{cx} {cy-R*0.46:.1f}C{cx+R*0.17:.1f} {cy-R*0.16:.1f} {cx+R*0.17:.1f} {cy+R*0.1:.1f} {cx} {cy+R*0.3:.1f}C{cx-R*0.17:.1f} {cy+R*0.1:.1f} {cx-R*0.17:.1f} {cy-R*0.16:.1f} {cx} {cy-R*0.46:.1f}Z'
    return (f'<g class="sg{" big" if big else ""}">'
            f'<circle cx="{cx}" cy="{cy}" r="{R}" fill="url(#ebSgBg{uid})"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{R-3.5}" fill="none" stroke="url(#ebMetal{uid})" stroke-width="7"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{R-11}" fill="none" stroke="rgba(120,214,255,.18)" stroke-width="1"/>'
            f'<g class="sgRing" style="transform-origin:{cx}px {cy}px"><path d="{"".join(ticks)}" stroke="rgba(150,225,240,.55)" stroke-width="1.6" fill="none"/>'
            f'<path d="{"".join(runes)}" stroke="rgba(255,196,120,.6)" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>'
            f'<g fill="#0b161d" stroke="rgba(150,225,240,.25)" stroke-width=".8">{"".join(st)}</g>'
            f'<path class="sgEye" style="transform-origin:{cx}px {cy-R*0.08:.1f}px" d="{eye}" fill="url(#ebEye{uid})" filter="url(#ebGlow{uid})"/>'
            f'<path d="M{cx} {cy-R*0.38:.1f}V{cy+R*0.2:.1f}" stroke="#eaffff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>'
            f'</g>')

def defs(uid):
    return (f'<defs>'
            f'<linearGradient id="ebMetal{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6fafc"/><stop offset=".48" stop-color="#c2cdd4"/><stop offset=".52" stop-color="#8d9ba5"/><stop offset="1" stop-color="#4c5a64"/></linearGradient>'
            f'<radialGradient id="ebSgBg{uid}"><stop offset="0" stop-color="#0f2a33"/><stop offset=".7" stop-color="#06131a"/><stop offset="1" stop-color="#03090d"/></radialGradient>'
            f'<linearGradient id="ebEye{uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bffcff"/><stop offset=".5" stop-color="#3ff0ff"/><stop offset="1" stop-color="#ff9a3c"/></linearGradient>'
            f'<filter id="ebGlow{uid}" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'
            f'<linearGradient id="ebShine{uid}" gradientUnits="userSpaceOnUse" x1="-400" y1="0" x2="-100" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>'
            f'<animate attributeName="x1" values="-400;1400;1400" keyTimes="0;.35;1" dur="7s" begin="2.6s" repeatCount="indefinite"/><animate attributeName="x2" values="-100;1700;1700" keyTimes="0;.35;1" dur="7s" begin="2.6s" repeatCount="indefinite"/></linearGradient>'
            f'</defs>')

slots = ['E', 'R', 'A', 'B', None, 'R', 'N']
xs = [70 + i * 143 for i in range(7)]
letters, shine = [], []
for i, (ch, x) in enumerate(zip(slots, xs)):
    if ch is None:
        continue
    letters.append(f'<g class="ebL" style="animation-delay:{0.12*i+0.15:.2f}s"><text x="{x}" y="205" class="ebT ebSh">{ch}</text><text x="{x}" y="200" class="ebT" fill="url(#ebMetalL)" stroke="rgba(255,255,255,.22)" stroke-width="1">{ch}</text></g>')
    shine.append(f'<text x="{x}" y="200" class="ebT" fill="url(#ebShineL)">{ch}</text>')
LOGO = (f'<svg class="ebLogo" viewBox="0 0 1000 300" role="img" aria-label="ERABORN: Wild Origins">{defs("L")}'
        f'<path class="ebRule" d="M70 248H930" stroke="url(#ebRuleG)" stroke-width="2"/>'
        f'<linearGradient id="ebRuleG" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="930" y2="0"><stop offset="0" stop-color="#ff8a1f" stop-opacity="0"/><stop offset=".25" stop-color="#ff8a1f" stop-opacity=".8"/><stop offset=".5" stop-color="#ffd27a"/><stop offset=".75" stop-color="#3ff0ff" stop-opacity=".8"/><stop offset="1" stop-color="#3ff0ff" stop-opacity="0"/></linearGradient>'
        f'<path d="M500 240l8 8-8 8-8-8z" fill="#ffd27a"/>'
        f'{"".join(letters)}<g class="ebShine">{"".join(shine)}</g>'
        f'<g class="ebL" style="animation-delay:.63s">{sigil(xs[4], 146, 60, "L")}</g>'
        f'<text x="500" y="290" class="ebSub" text-anchor="middle">WILD  ORIGINS</text>'
        f'</svg>')
REVEAL = (f'<div id="introReveal" hidden aria-hidden="true"><svg viewBox="0 0 400 400">{defs("R")}{sigil(200, 200, 150, "R", True)}</svg>'
          f'<b>ERABORN</b></div>')

CSS = r"""
/* v51 cinematic title: painted night scene behind the menu, engraved logo with an ancient-dial sigil, short reveal */
#introCv{position:fixed;inset:0;width:100%;height:100%;display:block;z-index:-1;pointer-events:none}
#title>*:not(#introCv){position:relative;z-index:1}
#title{background:none!important}
#title::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(90deg,rgba(2,6,10,.78),rgba(2,6,10,.35) 46%,rgba(2,6,10,0) 70%)}
@media (max-aspect-ratio:3/4){#title::before{background:linear-gradient(180deg,rgba(2,6,10,.1),rgba(2,6,10,.38) 40%,rgba(2,6,10,.5) 70%,rgba(2,6,10,.72))}#title .tagline{text-shadow:0 1px 10px #000,0 0 2px #000}}
.ebLogo{display:block;width:min(680px,92vw);height:auto;margin:0;overflow:visible}
.ebT{font-family:"Rajdhani","Arial Narrow",sans-serif;font-weight:700;font-size:168px;text-anchor:middle}
.ebSh{fill:#000;opacity:.55}
.ebSub{font-family:"Oxanium",monospace;font-weight:600;font-size:26px;letter-spacing:.55em;fill:#9fe9f5;opacity:.92}
.ebShine{pointer-events:none;mix-blend-mode:screen;opacity:.55}
.ebL{opacity:0;animation:ebIn 1.1s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes ebIn{from{opacity:0;transform:translateY(14px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
.sgRing{animation:sgSpin 60s linear infinite}@keyframes sgSpin{to{transform:rotate(360deg)}}
.sgEye{animation:sgPulse 3.6s ease-in-out infinite}@keyframes sgPulse{0%,100%{opacity:.85}50%{opacity:1;filter:brightness(1.35)}}
.ebRule{stroke-dasharray:860;stroke-dashoffset:860;animation:ebRule 1.4s .9s ease-out forwards}@keyframes ebRule{to{stroke-dashoffset:0}}
.logo.ebWrap{line-height:0;font-size:1rem;letter-spacing:0;margin:0 0 -8px}
#title .op{display:none}
#title .eyebrow{letter-spacing:.32em;color:rgba(159,233,245,.75)}
#title .tagline{color:#a9bcc8;text-shadow:0 1px 8px rgba(0,0,0,.8)}
#introReveal{position:fixed;inset:0;z-index:60;background:#010407;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;cursor:pointer;animation:irOut .7s 2.3s ease-in forwards}
#introReveal svg{width:min(46vmin,280px);height:auto;overflow:visible}
#introReveal .sg{animation:irSg 2.3s ease-out both}
#introReveal .sgEye{transform:scaleY(0);animation:irEye .7s .9s cubic-bezier(.3,1.6,.5,1) forwards,sgPulse 3.6s 1.6s ease-in-out infinite}
#introReveal b{font-family:"Rajdhani","Arial Narrow",sans-serif;font-weight:700;font-size:clamp(1.4rem,5vw,2.2rem);letter-spacing:.9em;margin-right:-.9em;color:#d9e6ee;opacity:0;animation:irTxt 1s 1.3s ease-out forwards}
@keyframes irSg{0%{opacity:0;transform:scale(.86)}35%{opacity:1}100%{transform:scale(1)}}
@keyframes irEye{to{transform:scaleY(1)}}
@keyframes irTxt{from{opacity:0;letter-spacing:1.4em}to{opacity:1;letter-spacing:.9em}}
@keyframes irOut{to{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion:reduce){.ebL{animation:none;opacity:1}.sgRing,.sgEye,.ebRule{animation:none}.ebRule{stroke-dashoffset:0}}
"""

JS = r"""
/* ================= v51 cinematic title scene (2D canvas, painted once into layers, animated at 30 fps while the title is open) ================= */
const INTRO={raf:0,last:0,w:0,h:0,dpr:1,L:null,parts:[],mx:0,my:0,tx:0,ty:0,seen:false};
function introRand(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return(x>>>0)/4294967296}}
function introBuild(){const cv=document.getElementById('introCv');if(!cv)return;const dpr=Math.min(2,window.devicePixelRatio||1),w=Math.max(320,innerWidth),h=Math.max(320,innerHeight);
 cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);Object.assign(INTRO,{w,h,dpr});const port=h>w;
 const mk=(W,H)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(W*dpr));c.height=Math.max(1,Math.round(H*dpr));const x=c.getContext('2d');x.scale(dpr,dpr);return[c,x]};
 const r=introRand(20891),M=w*0.06,LW=w+M*2,hz=h*(port?0.5:0.64);
 // sky + stars
 const[sky,c]=mk(w,h);let g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#010307');g.addColorStop(.38,'#05121b');g.addColorStop(.6,'#0b2430');g.addColorStop(hz/h,'#1d3138');g.addColorStop(Math.min(1,hz/h+.06),'#2b2620');g.addColorStop(1,'#07090a');c.fillStyle=g;c.fillRect(0,0,w,h);
 const glow=c.createRadialGradient(w*.68,hz,0,w*.68,hz,w*.5);glow.addColorStop(0,'rgba(255,150,70,.22)');glow.addColorStop(.4,'rgba(255,120,60,.07)');glow.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=glow;c.fillRect(0,0,w,h);
 const stars=[];for(let i=0;i<Math.round(w*h/2600);i++){const x=r()*w,y=r()*hz*.95,s=r()<.08?1.6:r()*1.1+.3;c.globalAlpha=.25+r()*.6*(1-y/hz);c.fillStyle=r()<.15?'#ffe2b8':'#cfefff';c.fillRect(x,y,s,s);if(r()<.12)stars.push({x,y,s:s+.6,p:r()*TAU})}c.globalAlpha=1;
 // moon
 const mr=Math.min(w,h)*(port?.09:.085),mx=w*(port?.8:.79),my=h*(port?.1:.22);
 // clouds (soft noise strips, dark teal)
 const[cl,cc]=mk(w*1.6,h*.5);for(let i=0;i<90;i++){const x=r()*w*1.6,y=h*.08+r()*h*.3,rx=120+r()*320,ry=22+r()*40;const gg=cc.createRadialGradient(x,y,0,x,y,rx);gg.addColorStop(0,'rgba(10,26,34,'+(.12+r()*.16)+')');gg.addColorStop(1,'rgba(12,30,40,0)');cc.fillStyle=gg;cc.save();cc.translate(x,y);cc.scale(1,ry/rx);cc.translate(-x,-y);cc.beginPath();cc.arc(x,y,rx,0,TAU);cc.fill();cc.restore()}
 // fog strip
 const[fg,fc]=mk(w*1.5,h*.32);for(let i=0;i<140;i++){const x=r()*w*1.5,y=h*.06+r()*h*.2,rx=80+r()*260;const gg=fc.createRadialGradient(x,y,0,x,y,rx);gg.addColorStop(0,'rgba(140,185,195,'+(.05+r()*.08)+')');gg.addColorStop(1,'rgba(140,185,195,0)');fc.fillStyle=gg;fc.save();fc.translate(x,y);fc.scale(1,.18);fc.translate(-x,-y);fc.beginPath();fc.arc(x,y,rx,0,TAU);fc.fill();fc.restore()}
 const ridge=(x0,base,amp,seed,col,steps)=>{const rr=introRand(seed);const ph=[rr()*9,rr()*9,rr()*9];const[cv2,x]=mk(LW,h);x.fillStyle=col;x.beginPath();x.moveTo(0,h);for(let i=0;i<=steps;i++){const t=i/steps,X=t*LW;const y=base-amp*(.55*Math.sin(t*5.3+ph[0])+.3*Math.sin(t*13.7+ph[1])+.15*Math.sin(t*31+ph[2])+.12*(rr()-.5));x.lineTo(X,y)}x.lineTo(LW,h);x.closePath();x.fill();return[cv2,x]};
 // far range + the stepped pyramid with its light
 const[far,fx]=ridge(0,hz-h*.02,h*.07,7,'#0c1f28',140);
 const px=LW*(port?.62:.66),pw=Math.min(w*.2,h*.42)*(port?1.1:1),ph=pw*.62,pb=hz+h*.004;fx.fillStyle='#091821';for(let k=0;k<7;k++){const ww=pw*(1-k/7),hh=ph/7;fx.fillRect(px-ww/2,pb-(k+1)*hh,ww,hh+1)}
 fx.fillStyle='rgba(120,200,215,.10)';for(let k=0;k<7;k++){const ww=pw*(1-k/7),hh=ph/7;fx.fillRect(px-ww/2,pb-(k+1)*hh,ww,1)}
 const apex={x:px,y:pb-ph};
 const[mid]=ridge(0,hz+h*.05,h*.045,23,'#06121a',120);
 // forest band
 const[fr,frx]=mk(LW,h);frx.fillStyle='#02080c';const fb=hz+h*(port?.13:.15);frx.fillRect(0,fb,LW,h-fb);const tr=introRand(77);for(let X=-20;X<LW+20;X+=6+tr()*12){const th=h*(.05+tr()*.09),tw=th*(.28+tr()*.12);if(tr()<.7){frx.beginPath();frx.moveTo(X,fb-th);frx.lineTo(X+tw,fb+2);frx.lineTo(X-tw,fb+2);frx.fill()}else{frx.beginPath();frx.arc(X,fb-th*.55,tw*1.3,0,TAU);frx.fill();frx.fillRect(X-1.5,fb-th*.5,3,th*.5)}}
 // foreground outcrop + the hero, back turned, looking at the pyramid (rim-lit by the moon)
 const[fgL,gx]=mk(LW,h);const rx=LW*(port?.7:.8)-M*0,rt=h*(port?.8:.77);gx.fillStyle='#010508';gx.beginPath();gx.moveTo(LW*(port?.38:.55),h+2);gx.lineTo(LW*(port?.48:.63),h*.9);gx.lineTo(rx-h*.12,rt+h*.03);gx.lineTo(rx-h*.04,rt);gx.lineTo(rx+h*.06,rt-h*.004);gx.lineTo(rx+h*.14,rt+h*.05);gx.lineTo(LW,h*.83);gx.lineTo(LW,h+2);gx.closePath();gx.fill();
 gx.strokeStyle='rgba(130,210,225,.35)';gx.lineWidth=1.2;gx.beginPath();gx.moveTo(rx-h*.12,rt+h*.03);gx.lineTo(rx-h*.04,rt);gx.lineTo(rx+h*.06,rt-h*.004);gx.lineTo(rx+h*.14,rt+h*.05);gx.stroke();
 const S=h*(port?.15:.17),hx=rx+h*.012,hy=rt;gx.save();gx.translate(hx,hy);gx.fillStyle='#010407';gx.beginPath();
 gx.moveTo(-S*.13,0);gx.lineTo(-S*.1,-S*.3);gx.lineTo(-S*.2,-S*.33);gx.quadraticCurveTo(-S*.21,-S*.55,-S*.17,-S*.7);gx.quadraticCurveTo(-S*.1,-S*.79,0,-S*.79);gx.quadraticCurveTo(S*.1,-S*.79,S*.17,-S*.7);gx.quadraticCurveTo(S*.21,-S*.55,S*.2,-S*.33);gx.lineTo(S*.1,-S*.3);gx.lineTo(S*.13,0);gx.closePath();gx.fill();
 gx.beginPath();gx.moveTo(-S*.03,-S*.74);gx.quadraticCurveTo(S*.02,-S*.93,S*.06,-S*.98);gx.quadraticCurveTo(S*.06,-S*.85,S*.07,-S*.74);gx.fill();
 gx.beginPath();gx.ellipse(0,-S*.81,S*.1,S*.09,0,0,TAU);gx.fill();gx.beginPath();gx.ellipse(0,-S*.86,S*.17,S*.025,0,0,TAU);gx.fill();gx.fillRect(-S*.085,-S*.95,S*.17,S*.09);
 gx.beginPath();gx.moveTo(S*.1,-S*.08);gx.quadraticCurveTo(S*.26,-S*.02,S*.3,-S*.14);gx.quadraticCurveTo(S*.25,0,S*.12,S*.01);gx.fill();
 gx.strokeStyle='rgba(150,225,240,.55)';gx.lineWidth=1.1;gx.beginPath();gx.moveTo(S*.17,-S*.7);gx.quadraticCurveTo(S*.21,-S*.55,S*.2,-S*.33);gx.lineTo(S*.1,-S*.3);gx.lineTo(S*.13,0);gx.moveTo(S*.17,-S*.86);gx.lineTo(S*.085,-S*.86);gx.lineTo(S*.085,-S*.95);gx.stroke();gx.restore();
 // vignette
 const[vg,vx]=mk(w,h);const vv=vx.createRadialGradient(w*.55,h*.5,Math.min(w,h)*.3,w*.55,h*.5,Math.max(w,h)*.8);vv.addColorStop(0,'rgba(0,0,0,0)');vv.addColorStop(1,'rgba(0,0,0,.75)');vx.fillStyle=vv;vx.fillRect(0,0,w,h);
 INTRO.L={sky,cl,fg,far,mid,fr,fgL,vg,stars,moon:{x:mx,y:my,r:mr},apex,M,hz};
 const pr=introRand(5);INTRO.parts=[];for(let i=0;i<Math.round(36+w*h/24000);i++)INTRO.parts.push({x:pr()*w,y:hz*.5+pr()*h*.55,v:6+pr()*16,s:.6+pr()*1.6,ph:pr()*TAU,c:pr()<.55?'255,190,110':'130,235,255'})}
function introFrame(ts){const ttl=document.getElementById('title');if(!ttl||ttl.hidden||document.hidden){INTRO.raf=0;return}INTRO.raf=requestAnimationFrame(introFrame);if(ts-INTRO.last<32)return;const dt=Math.min(.1,(ts-(INTRO.last||ts))/1000);INTRO.last=ts;
 const cv=document.getElementById('introCv'),c=cv.getContext('2d'),L=INTRO.L,w=INTRO.w,h=INTRO.h,d=INTRO.dpr,t=ts/1000;if(!L)return;
 INTRO.tx+=(INTRO.mx-INTRO.tx)*Math.min(1,dt*2);INTRO.ty+=(INTRO.my-INTRO.ty)*Math.min(1,dt*2);const px=INTRO.tx+Math.sin(t*.07)*.35,py=INTRO.ty;
 c.setTransform(1,0,0,1,0,0);c.drawImage(L.sky,0,0);c.setTransform(d,0,0,d,0,0);
 for(const s of L.stars){c.globalAlpha=.35+.65*Math.abs(Math.sin(t*1.3+s.p));c.fillStyle='#e8f8ff';c.fillRect(s.x,s.y,s.s,s.s)}c.globalAlpha=1;
 const m=L.moon,mxp=m.x-px*6,myp=m.y-py*4;let gg=c.createRadialGradient(mxp,myp,m.r*.6,mxp,myp,m.r*5);gg.addColorStop(0,'rgba(190,230,240,.30)');gg.addColorStop(.25,'rgba(120,190,210,.10)');gg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gg;c.fillRect(0,0,w,h);
 gg=c.createRadialGradient(mxp-m.r*.3,myp-m.r*.3,m.r*.1,mxp,myp,m.r);gg.addColorStop(0,'#f4fbff');gg.addColorStop(.7,'#cfe3ea');gg.addColorStop(1,'#9fb9c3');c.fillStyle=gg;c.beginPath();c.arc(mxp,myp,m.r,0,TAU);c.fill();
 c.fillStyle='rgba(90,120,135,.09)';for(const[a,b,rr]of[[-.3,-.1,.22],[.25,.2,.15],[.05,-.4,.1],[.35,-.25,.08]]){c.beginPath();c.arc(mxp+a*m.r,myp+b*m.r,rr*m.r,0,TAU);c.fill()}
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const a=2.2+i*.17+Math.sin(t*.05+i)*.04,len=Math.hypot(w,h);c.fillStyle='rgba(150,210,225,'+(.035-i*.006)+')';c.beginPath();c.moveTo(mxp,myp);c.lineTo(mxp+Math.cos(a-.035)*len,myp+Math.sin(a-.035)*len);c.lineTo(mxp+Math.cos(a+.035)*len,myp+Math.sin(a+.035)*len);c.fill()}c.restore();
 const cw=L.cl.width/d,co=(t*6)%cw;c.globalAlpha=.9;c.drawImage(L.cl,-co,0,cw,L.cl.height/d);c.drawImage(L.cl,cw-co,0,cw,L.cl.height/d);c.globalAlpha=1;
 const lay=(cv2,k,dy)=>c.drawImage(cv2,-L.M-px*k,(dy||0)-py*k*.5,cv2.width/d,cv2.height/d);
 lay(L.far,8);
 // the pyramid's light: a thin beam + a slow pulse at the apex
 {const ax=L.apex.x-L.M-px*8,ay=L.apex.y-py*4,pu=.6+.4*Math.sin(t*1.7);c.save();c.globalCompositeOperation='lighter';let b=c.createLinearGradient(0,ay,0,0);b.addColorStop(0,'rgba(120,240,255,'+(.22*pu)+')');b.addColorStop(1,'rgba(120,240,255,0)');c.fillStyle=b;c.fillRect(ax-1.2,0,2.4,ay);
  const rg=c.createRadialGradient(ax,ay,0,ax,ay,26+10*pu);rg.addColorStop(0,'rgba(200,255,255,'+(.9*pu)+')');rg.addColorStop(.25,'rgba(63,240,255,'+(.35*pu)+')');rg.addColorStop(1,'rgba(63,240,255,0)');c.fillStyle=rg;c.fillRect(ax-40,ay-40,80,80);c.restore()}
 const fw=L.fg.width/d,fo=(t*9)%fw;c.globalAlpha=.85;c.drawImage(L.fg,-fo,L.hz-h*.17,fw,L.fg.height/d);c.drawImage(L.fg,fw-fo,L.hz-h*.17,fw,L.fg.height/d);c.globalAlpha=1;
 lay(L.mid,14);lay(L.fr,22);
 c.globalAlpha=.6;c.drawImage(L.fg,-((t*14)%fw),L.hz-h*.02,fw,L.fg.height/d);c.drawImage(L.fg,fw-((t*14)%fw),L.hz-h*.02,fw,L.fg.height/d);c.globalAlpha=1;
 lay(L.fgL,34);
 c.save();c.globalCompositeOperation='lighter';for(const p of INTRO.parts){p.y-=p.v*dt;p.x+=Math.sin(t*.8+p.ph)*8*dt;if(p.y<h*.2){p.y=h+5;p.x=Math.random()*w}const a=(.35+.65*Math.abs(Math.sin(t*2+p.ph)))*Math.min(1,(h-p.y)/(h*.25)+.2);c.fillStyle='rgba('+p.c+','+(a*.8)+')';c.beginPath();c.arc(p.x-px*20,p.y,p.s,0,TAU);c.fill()}c.restore();
 c.setTransform(1,0,0,1,0,0);c.drawImage(L.vg,0,0)}
function introStart(){try{if(!document.getElementById('introCv'))return;if(!INTRO.L||INTRO.w!==Math.max(320,innerWidth)||INTRO.h!==Math.max(320,innerHeight))introBuild();if(!INTRO.raf){INTRO.last=0;INTRO.raf=requestAnimationFrame(introFrame)}
  if(!INTRO.seen){INTRO.seen=true;const rv=document.getElementById('introReveal'),rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(rv&&!rm&&!window.__QA){rv.hidden=false;const done=()=>{rv.hidden=true};rv.addEventListener('pointerdown',done,{once:true});setTimeout(done,3100)}}}catch(e){console.warn('intro',e)}}
addEventListener('resize',()=>{clearTimeout(INTRO.rz);INTRO.rz=setTimeout(()=>{INTRO.L=null;const t=document.getElementById('title');if(t&&!t.hidden)introStart()},200)});
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;INTRO.mx=(e.clientX/innerWidth-.5);INTRO.my=(e.clientY/innerHeight-.5)});
document.addEventListener('visibilitychange',()=>{const t=document.getElementById('title');if(!document.hidden&&t&&!t.hidden)introStart()});
"""

rep('<section id="title" class="screen">', '<section id="title" class="screen"><canvas id="introCv" aria-hidden="true"></canvas>')
rep('<h1 class="logo eb" aria-label="Eraborn">ERABORN</h1>', '<h1 class="logo ebWrap">' + LOGO + '</h1>')
rep('<div id="app">', '<div id="app">' + REVEAL)
# drop the v50 text wordmark styles' effect (keep rules harmless) and add the v51 styles
rep('.logo .s::after{', CSS + '\n.logo .s::after{')
rep("function goTitle(){mode='menu';", JS + "\nfunction goTitle(){setTimeout(introStart,0);mode='menu';")
rep("coverAt:(L,x,y,r,h)=>coverAt(L,x,y,r,h)};","coverAt:(L,x,y,r,h)=>coverAt(L,x,y,r,h),intro:{get S(){return INTRO},frame:t=>introFrame(t),build:()=>introBuild()}};")
open(p, 'w', encoding='utf-8').write(s); print('v51 ok')
