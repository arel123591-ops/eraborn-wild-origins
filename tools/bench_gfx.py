#!/usr/bin/env python3
"""Graphics benchmark (dev tool): per mission x preset, frame-stepped at a virtual 60 Hz.
Measures wall time per rendered frame (forced GPU sync), draw calls, triangles, geometries,
textures, JS heap and time to first 3D frame.  In the cloud this runs on SwiftShader (a CPU
software GPU), so absolute frame times are NOT phone numbers: use them only to compare
presets/builds with each other on the same machine.
usage: python3 tools/bench_gfx.py --url http://127.0.0.1:8777/index.html --out bench.csv [--missions m1,om1] [--presets 0,1,2,3,4,5]
"""
import argparse, csv, json, time, statistics
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('--url',required=True);ap.add_argument('--out',required=True)
ap.add_argument('--missions',default='m1,om1,eu2');ap.add_argument('--presets',default='0,1,2,3,4');ap.add_argument('--frames',type=int,default=40)
ap.add_argument('--view',default='tp');ap.add_argument('--size',default='1280x720');ap.add_argument('--label',default='')
a=ap.parse_args();w,h=map(int,a.size.split('x'))
SETUP="""()=>{window.__rafO=window.__rafO||window.requestAnimationFrame;window.__held=[];window.requestAnimationFrame=cb=>{window.__held.push(cb);return 1};window.__vt=performance.now()+20;
const R=__NS.V3.r;if(R&&!R.__bw){R.__bw=1;R.info.autoReset=false;}
window.__step=n=>{const ts=[];for(let i=0;i<n;i++){const h=window.__held;window.__held=[];window.__vt+=1000/60;const t0=performance.now();for(const cb of h)cb(window.__vt);
 const gl=R.getContext();const px=new Uint8Array(4);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);ts.push(performance.now()-t0)}return ts};return 1}"""
MEAS="""(n)=>{const R=__NS.V3.r;__step(5);R.info.reset();const ts=__step(n);const i=R.info;return {ts,calls:i.render.calls/n,tris:i.render.triangles/n,geo:i.memory.geometries,tex:i.memory.textures,prog:(i.programs||[]).length,
 heap:performance.memory?performance.memory.usedJSHeapSize/1048576:null,pr:R.getPixelRatio(),level:__SN.gfx.level()}}"""
rows=[]
with sync_playwright() as pw:
    br=pw.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-precise-memory-info'])
    for mid in a.missions.split(','):
        for ps in [int(x) for x in a.presets.split(',')]:
            pg=br.new_page(viewport={'width':w,'height':h},bypass_csp=True);errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)[:160]))
            pg.add_init_script("window.__QA=1;window.__noAutoFx=true")
            t0=time.time();pg.goto(a.url);pg.wait_for_function("!!window.__NS&&!!window.__SN",timeout=60000)
            pg.evaluate(f"(()=>{{__NS.S.set.view='{a.view}';__NS.S.seen.tacHint=1;__SN.gfx.apply({ps})}})()")
            idx=pg.evaluate(f"__NS.M.findIndex(m=>m.id==='{mid}')")
            if idx<0:print('no mission',mid);pg.close();continue
            t1=time.time();pg.evaluate(f"__NS.start({idx})")
            try:pg.wait_for_function("!!(__NS.G&&__NS.G.v3&&__NS.V3.ready&&__NS.G.t>.5)",timeout=180000)
            except Exception as e:print("timeout",mid,ps,str(e)[:300],errs[:2]);pg.close();continue
            first3d=time.time()-t1;time.sleep(3)
            pg.evaluate(SETUP);pg.evaluate("(()=>{for(const e of __NS.G.en)e.intro=99})()")
            m=pg.evaluate(MEAS,a.frames);ts=sorted(m['ts'])
            row=dict(label=a.label,mission=mid,preset=ps,preset_name=['Low','Medium','High','Ultra','Cinematic','AAAAA'][m['level']],view=a.view,size=a.size,pixel_ratio=m['pr'],
                     frame_ms_median=round(statistics.median(ts),1),frame_ms_p95=round(ts[int(len(ts)*.95)-1],1),
                     draw_calls=round(m['calls']),triangles=round(m['tris']),geometries=m['geo'],textures=m['tex'],programs=m['prog'],
                     heap_mb=round(m['heap'],1) if m['heap'] else '',first_3d_s=round(first3d,1),errors=len(errs),renderer='SwiftShader (CPU), 2-core cloud VM')
            print(json.dumps(row));rows.append(row);pg.close()
    br.close()
if rows:
    with open(a.out,'w',newline='') as f:
        wr=csv.DictWriter(f,fieldnames=list(rows[0].keys()));wr.writeheader();wr.writerows(rows)
