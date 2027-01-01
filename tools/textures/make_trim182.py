"""182 trim sheet: four strips of 128 rows each (painted wood, stone moulding, plain render, painted iron), repeats sideways.
   python3 tools/textures/make_trim182.py   -> assets/u_trim182{,_n}.webp"""
import numpy as np
from PIL import Image
from pathlib import Path
W,H,R=1024,512,128;rng=np.random.default_rng(182)
def noise(w,h,fx,fy,o=4):
    out=np.zeros((h,w));a=1;t=0
    for i in range(o):
        nx,ny=max(1,fx<<i),max(2,fy<<i);g=rng.random((ny+1,nx));g=np.concatenate([g,g[:,:1]],1)
        x=np.linspace(0,nx,w,endpoint=False);y=np.linspace(0,ny,h,endpoint=False);xi,yi=x.astype(int),y.astype(int);fx_,fy_=x-xi,y-yi;fx_=fx_*fx_*(3-2*fx_);fy_=(fy_*fy_*(3-2*fy_))[:,None]
        A=g[yi][:,xi]*(1-fx_)+g[yi][:,xi+1]*fx_;B=g[yi+1][:,xi]*(1-fx_)+g[yi+1][:,xi+1]*fx_;out+=a*(A*(1-fy_)+B*fy_);t+=a;a*=.5
    return out/t
ss=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1))
y=(np.arange(R)+.5)/R;prof=lambda f:np.repeat(f(y)[:,None],W,1)
col=np.zeros((H,W,3));hgt=np.zeros((H,W))
def put(i,c,h):col[i*R:(i+1)*R]=c;hgt[i*R:(i+1)*R]=h
# 0 painted wood: two beads, grain under the paint, chips that show the wood, dirt in the grooves
p=prof(lambda y:1-.55*np.exp(-((y-.2)/.03)**2)-.55*np.exp(-((y-.8)/.03)**2)-.25*ss(.06,0,y)-.25*ss(.94,1,y));g=noise(W,R,8,48);chip=ss(.63,.70,noise(W,R,22,9,5))*ss(.35,.6,noise(W,R,5,3,3))
c=(.86+.10*(g-.5))[...,None]*np.array([1,.99,.965]);dirt=ss(.95,.45,p)*(.5+.5*noise(W,R,14,6));c=c*(1-.42*dirt[...,None]);wood=(.34+.30*(g-.5))[...,None]*np.array([1.05,.86,.66]);c=c*(1-chip[...,None])+wood*chip[...,None];put(0,c,p*1.0+.06*g-.13*chip)
# 1 stone moulding: fillet, cove, round and drip edge, joints every 256, pits, rain marks
p=prof(lambda y:.35*ss(.0,.05,y)+.3*np.sin(np.clip((y-.08)/.34,0,1)*np.pi/2)+.35*np.sqrt(np.clip(1-((y-.66)/.22)**2,0,1))*(y>.44)+.25*(y>.9));n=noise(W,R,20,6,5);f=noise(W,R,90,12,3);x=np.arange(W);j=np.exp(-(((x+40)%512-256)/2.2)**2)[None]*np.ones((R,1));pit=ss(.66,.74,f)*ss(.45,.6,n);run=noise(W,R,70,2,3)
c=(.70+.26*(n-.5)+.09*(f-.5))[...,None]*np.array([1,.985,.945]);c*=(1-.30*ss(.5,.8,run)*prof(lambda y:ss(.1,.8,y)))[...,None]*(1-.5*j)[...,None]*(1-.35*pit)[...,None]*(.78+.3*np.clip(p,0,1))[...,None];put(1,c,p*1.2+.10*n-.25*pit-.5*j)
# 2 plain render   3 painted iron with rivets and rust
n=noise(W,R,16,4,5);c=(.72+.25*(n-.5))[...,None]*np.array([1,.99,.97]);put(2,c,.5+.12*n)
p=prof(lambda y:1-.5*ss(.1,.04,y)-.5*ss(.9,.96,y));yy,xx=np.mgrid[0:R,0:W];d=np.hypot((xx%64)-32,np.minimum(abs(yy-26),abs(yy-102)));riv=np.sqrt(np.clip(1-(d/6.5)**2,0,1));n=noise(W,R,24,5,5);rust=ss(.57,.72,n+.18*(d<11));c=(.42+.1*(n-.5))[...,None]*np.array([.96,1,1.03]);c=c*(1-rust[...,None])+(.30+.3*(noise(W,R,60,12)-.5))[...,None]*np.array([1.5,.8,.46])*rust[...,None];put(3,c,p+.5*riv-.05*rust)
out=Path(__file__).resolve().parents[2]/'assets';Image.fromarray((np.clip(col,0,1)*255).astype('uint8')).save(out/'u_trim182.webp',quality=88,method=6)
s=7.;dx=(np.roll(hgt,-1,1)-np.roll(hgt,1,1))*s;dy=np.zeros_like(hgt)
for i in range(4):b=hgt[i*R:(i+1)*R];q=np.pad(b,((1,1),(0,0)),'edge');dy[i*R:(i+1)*R]=(q[2:]-q[:-2])*s
n=np.dstack([-dx,dy,np.ones_like(hgt)]);n/=np.linalg.norm(n,axis=2,keepdims=True);Image.fromarray(((n*.5+.5)*255).round().astype('uint8')).save(out/'u_trim182_n.webp',quality=92,method=6)
