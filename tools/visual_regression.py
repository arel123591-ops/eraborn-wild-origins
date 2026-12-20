#!/usr/bin/env python3
"""Visual regression (dev tool): renders fixed camera shots of two builds and compares them.
Math.random is replaced by a seeded generator and the game is frame-stepped at a virtual 60 Hz, so the
same build gives near-identical images; remaining differences come from timers and asynchronous loads.
For every shot it saves before.jpg, after.jpg, a side-by-side and the mean absolute pixel difference.
usage: python3 tools/visual_regression.py --before http://127.0.0.1:8790/index.html --after http://127.0.0.1:8777/index.html --out vr_out
"""
import argparse, json, os, time
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops, ImageStat, ImageDraw
SHOTS=[  # id, mission, view, preset, camera [x,y,z, lookx,looky,lookz] or None (gameplay camera)
 ('m1_tp_high','m1','tp',2,None),
 ('m1_fp_high','m1','fp',2,None),
 ('om1_street_high','om1','tp',2,None),
 ('om1_north_high','om1','tp',2,[1450,170,-700,1600,110,-1500]),
 ('om1_roof_high','om1','tp',2,[1600,700,-300,1650,120,-1700]),
 ('eu2_tp_high','eu2','tp',2,None),
 ('m1_tp_cinematic','m1','tp',4,None),
]
SEED="""(()=>{let s=12345;Math.random=function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();window.__QA=1;window.__noAutoFx=true;"""
STEP="""()=>{window.__held=[];window.requestAnimationFrame=cb=>{window.__held.push(cb);return 1};window.__vt=performance.now()+20;
window.__step=n=>{for(let i=0;i<n;i++){const h=window.__held;window.__held=[];window.__vt+=1000/60;for(const cb of h)cb(window.__vt)}};return 1}"""
def shoot(br,url,sh,path):
    sid,mid,view,preset,cam=sh
    pg=br.new_page(viewport={'width':1280,'height':720},bypass_csp=True);errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
    pg.add_init_script(SEED);pg.goto(url);pg.wait_for_function("!!window.__NS&&!!window.__SN",timeout=60000)
    pg.evaluate(f"(()=>{{__NS.S.set.view='{view}';__NS.S.seen.tacHint=1;__SN.gfx.apply({preset});__NS.start(__NS.M.findIndex(m=>m.id==='{mid}'))}})()")
    pg.wait_for_function("!!(__NS.G&&__NS.G.v3&&__NS.V3.ready&&__NS.G.t>.3)",timeout=300000);time.sleep(6)
    if cam:pg.evaluate("c=>{window.__camOv=()=>c}",cam)
    pg.evaluate("(()=>{for(const e of __NS.G.en)e.intro=99;document.querySelectorAll('#toast,#caption,#cap,#banner').forEach(x=>x.style.visibility='hidden')})()")
    pg.evaluate(STEP);pg.evaluate("__step(24)");time.sleep(2);pg.screenshot(path=path,type="jpeg",quality=90,timeout=180000);pg.close();return errs
ap=argparse.ArgumentParser();ap.add_argument('--before',required=True);ap.add_argument('--after',required=True);ap.add_argument('--out',required=True);ap.add_argument('--only',default='')
a=ap.parse_args();os.makedirs(a.out,exist_ok=True);res=[]
with sync_playwright() as pw:
    br=pw.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist'])
    for sh in SHOTS:
        if a.only and sh[0] not in a.only.split(','):continue
        b=os.path.join(a.out,sh[0]+'_before.jpg');f=os.path.join(a.out,sh[0]+'_after.jpg')
        e1=shoot(br,a.before,sh,b);e2=shoot(br,a.after,sh,f)
        A=Image.open(b).convert('RGB');B=Image.open(f).convert('RGB');d=ImageChops.difference(A,B);mad=sum(ImageStat.Stat(d).mean)/3
        W=Image.new('RGB',(1280,360+24),(16,16,16));W.paste(A.resize((640,360)),(0,24));W.paste(B.resize((640,360)),(640,24));dr=ImageDraw.Draw(W);dr.text((8,5),f'{sh[0]}  before',fill=(255,255,255));dr.text((648,5),'after',fill=(255,255,255))
        W.save(os.path.join(a.out,sh[0]+'_compare.jpg'),quality=88)
        r=dict(shot=sh[0],mission=sh[1],view=sh[2],preset=sh[3],mean_abs_diff=round(mad,2),errors_before=len(e1),errors_after=len(e2));print(json.dumps(r));res.append(r)
    br.close()
json.dump(res,open(os.path.join(a.out,'results.json'),'w'),indent=1)
