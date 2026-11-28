"""Store screenshots: real gameplay frames at the exact store sizes.
Apple iPhone 6.9" 2868x1320, Apple iPad 13" 2752x2064, Google Play phone 1920x1080 (all landscape)."""
import re,threading,functools,http.server,socket,json,sys,os
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open('/home/claude/eraborn.html',encoding='utf-8').read()
open(root+'/ss63.html','w').write('<meta charset="utf-8"><script>window.__QA=1</script>'+src)
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
OUT='/home/claude/repo/store/screenshots';os.makedirs(OUT,exist_ok=True)
SIZES=[('apple-iphone-6.9',1434,660,2),('apple-ipad-13',1376,1032,2),('google-phone',1280,720,1.5)]
SCENES=json.loads(sys.argv[1])
JS="""async(a)=>{const[name,id,view,x,y,yaw,pitch]=a;const N=__NS,sl=ms=>new Promise(r=>setTimeout(r,ms));N.S.set.view=view;N.S.set.flight=false;N.S.seen.diffPick=1;N.S.set.resV21=1;N.S.set.res=1;
 const i=N.M.findIndex(m=>m.id===id);N.start(i);const t0=performance.now();while(performance.now()-t0<150000){const ge=document.getElementById('v3gate');if(N.G&&N.G.v3&&(!ge||ge.hidden)&&N.G.t>0.05)break;await sl(300)}
 const g=N.G,P=g.P;g.hintT=0;g.radioQ.length=0;
 if(name.endsWith('rio')){for(const o of g.objs)o.have=o.n;await sl(900);const f=N.G.fv;if(f){P.x=f.cx-330;P.y=f.cy+40;g.yaw=0}}
 else if(name.endsWith('wall')){const W=g.L.wall;if(W){const p=W.pts[Math.floor(W.pts.length*.35)];P.x=p[0];P.y=p[1]+520;g.yaw=-Math.PI/2}}
 else if(x!==null){P.x=x;P.y=y;g.yaw=yaw}
 if('pitch' in g&&pitch!==null)g.pitch=pitch;window.__keep={x:P.x,y:P.y,yaw:g.yaw};
 const keep=setInterval(()=>{if(N.G!==g)return;P.hp=P.max;g.radioQ.length=0;const r=document.getElementById('radio');if(r)r.hidden=true},100);window.__ki=keep;if(name.startsWith('clean'))document.querySelectorAll('#hud,#touch,#snipeTouch,#v3gate,#radio,#toast,#cv').forEach(h=>h.style.visibility='hidden');await sl(4000);return [P.x|0,P.y|0]}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
  only=sys.argv[2].split(',') if len(sys.argv)>2 else None
  for nm,w,h,dpr in SIZES:
    if only and nm not in only:continue
    ctx=b.new_context(viewport={"width":w,"height":h},device_scale_factor=dpr,has_touch=True,is_mobile=False)
    for sc in SCENES:
      pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:150]))
      pg.goto(f"http://127.0.0.1:{port}/ss63.html");pg.wait_for_timeout(1500)
      try:r=pg.evaluate(JS,sc)
      except Exception as ex:r=str(ex)[:150]
      pg.screenshot(path=f'{OUT}/{nm}-{sc[0]}.png',timeout=180000);print(nm,sc[0],r,errs[:2],flush=True);pg.close()
    ctx.close()
  b.close()
