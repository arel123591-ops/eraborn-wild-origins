"""181.0 street textures. Run from the repository root: python3 tools/textures/make_street181.py
Asphalt is made here from noise (own work, no outside source). Brick, concrete and pavement keep their picture; only their relief is new,
because the old height maps were plain brightness: oil stains became holes and dirty bricks became gaps."""
import numpy as np, sys
from PIL import Image
from scipy import ndimage as nd
A='assets/'; rng=np.random.default_rng(181)
G=lambda a,s:nd.gaussian_filter(a,s,mode='wrap')
def ss(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def noise(n,s,seed):
    a=G(np.random.default_rng(seed).standard_normal((n,n)).astype('f4'),s);return a/a.std()
def normal(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*k
    z=1/np.sqrt(dx*dx+dy*dy+1);return np.stack([-dx*z,dy*z,z],-1)*.5+.5
def save(a,f,n,q):
    a=np.clip(a*255+.5,0,255).astype('u1');im=Image.fromarray(a);im=im.convert('RGB');im.resize((n,n),Image.LANCZOS).save(A+f,quality=q,method=6);print(f)
def worley(n,c,seed):
    """distance to the nearest cell border, tileable"""
    from scipy.spatial import cKDTree
    r=np.random.default_rng(seed);p=r.random((c,2))*n;P=np.concatenate([p+[i*n,j*n] for i in(-1,0,1) for j in(-1,0,1)])
    y,x=np.mgrid[0:n,0:n].astype('f4');wx=noise(n,26,seed+1)*9+noise(n,7,seed+3)*2.6;wy=noise(n,26,seed+2)*9+noise(n,7,seed+4)*2.6
    d,_=cKDTree(P).query(np.stack([(x+wx).ravel(),(y+wy).ravel()],-1),k=2,workers=4);return (d[:,1]-d[:,0]).reshape(n,n)
def asphalt():
    n=2048;st=noise(n,1.1,1)*.6+noise(n,1.9,2)*.4+noise(n,.7,3)*.4;st/=st.std()
    top=ss(.1,1.5,st);pale=ss(1.35,2.3,noise(n,1.3,4));dark=ss(1.3,2.4,noise(n,1.4,5))
    big=noise(n,150,6)*.55+noise(n,60,7)*.3+noise(n,300,8)*.5
    e=worley(n,15,40);m=ss(.15,1.1,noise(n,170,9));crack=(1-ss(.7,3.4,e))*m
    e2=worley(n,120,60);m2=ss(.9,1.7,noise(n,120,10));web=(1-ss(.6,3.2,e2))*m2
    e3=worley(n,7,80);m3=ss(.25,.8,noise(n,210,11));tar=(1-ss(6,9,e3+noise(n,9,12)*.9))*m3*ss(-.2,.5,noise(n,40,15))
    c=np.maximum(crack,web*.8)*(1-tar)
    v=.345*(1+.085*big)*(.90+.17*top+.20*pale-.16*dark);v=v*(1-.62*c)*(1-.34*tar)
    dust=ss(.4,1.8,noise(n,45,13));t=np.stack([v*1.012+.014*dust,v*1.0+.011*dust,v*.985+.006*dust],-1)
    save(t,'u_asphalt.webp',2048,84);save(t,'openworld/asphalt.webp',1024,84)
    h=.80+.045*noise(n,90,14)*.5+.055*top-.03*dark-.62*c-.06*tar
    nm=normal(G(h,.8)*(1-tar*.0),9.);save(nm,'u_asphalt_n.webp',1024,86);save(nm,'openworld/asphalt_n.webp',1024,86)
    save(np.clip(G(h,1.5),0,1),'u_asphalt_h.webp',512,90);save(np.clip(.86+.05*big*.4-.34*tar-.05*top+.06*c,0,1),'u_asphalt_rough.webp',512,86)
def load(f,n):return np.asarray(Image.open(ORIG+f).convert('RGB').resize((n,n),Image.LANCZOS)).astype('f4')/255
def flat(a,s,k):
    """even out big dark stains, keep the fine picture"""
    l=a.mean(-1);b=G(l,s);return a*((l.mean()/np.maximum(b,.03))**k)[...,None]
def brick():
    a=load('u_brick.webp',2048);l=a.mean(-1);l=l/np.maximum(G(l,26),.04);d=G(l,1.6)
    # joints are thin and darker than what is round them: compare with the brightest stone nearby, then drop single specks
    c=nd.grey_closing(d,size=(23,23),mode='wrap');b=1-ss(.10,.34,c-d);b=G(nd.median_filter(b,size=7,mode='wrap'),1.8);fine=(l-G(l,7))*.12
    t=flat(a,90,.45);t=t*(1+.55*ss(.16,.02,t.mean(-1)))[...,None];g=t.mean(-1,keepdims=True);t=g+(t-g)*.80;save(np.clip(t*1.12+.012,0,1),'u_brick.webp',2048,84)
    h=.24+.58*b+.9*fine;save(normal(G(h,1.2),7.),'u_brick_n.webp',1024,86);save(np.clip(G(h,2),0,1),'u_brick_h.webp',512,90)
def plain(k,s,kn):
    a=load(f'u_{k}.webp',2048);l=a.mean(-1);f=l-G(l,s);h=.74+f*1.5;t=flat(a,120,.35);save(np.clip(t,0,1),f'u_{k}.webp',2048,84);save(normal(G(h,1.2),kn),f'u_{k}_n.webp',1024,86);save(np.clip(G(h,2),0,1),f'u_{k}_h.webp',512,90)
ORIG=(sys.argv[1] if len(sys.argv)>1 else A)
W=sys.argv[2] if len(sys.argv)>2 else "abcs"
if "a" in W:asphalt()
if "b" in W:brick()
if "c" in W:plain("concrete",16,7.)
if "s" in W:plain("sidewalk",22,7.)
