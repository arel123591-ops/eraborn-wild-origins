import re,threading,functools,http.server,socket,os,json,sys
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open('/home/claude/eraborn.html',encoding='utf-8').read()
open(root+'/sx.html','w').write('<meta charset="utf-8"><script>window.__QA=1;window.__MID='+json.dumps(os.environ.get('MID','af5'))+'</script>'+re.sub(r'<link[^>]*fonts.googleapis[^>]*>','',src))
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
# shots: [name, eye(m, sphinx-local: x,y,z), target(m), fov]
SHOTS=json.loads(sys.argv[1])
JS="""async()=>{const N=__NS,sl=ms=>new Promise(r=>setTimeout(r,ms));N.S.set.view='tp';N.S.seen.diffPick=1;N.S.set.resV21=1;N.S.set.res=0;
 const i=N.M.findIndex(m=>m.id===(window.__MID||'af5'));N.start(i);const t0=performance.now();while(performance.now()-t0<150000){const ge=document.getElementById('v3gate');if(N.G&&N.G.v3&&(!ge||ge.hidden)&&N.G.t>0.05)break;await sl(300)}
 const g=N.G;for(const e of g.en)e.dead=true;g.radioQ.length=0;const V3=N.V3,r=V3.r,orig=r.render.bind(r);r.render=(s,c)=>orig(s,(s===V3.scene&&window.__CAM)?window.__CAM:c);await sl(1500);return g.L.lm.x+','+g.L.lm.y}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
  pg=b.new_page(viewport={"width":1280,"height":720})
  errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]));pg.on("console",lambda m:m.type in('warning','error') and errs.append(m.text[:200]))
  pg.goto(f"http://127.0.0.1:{port}/sx.html");pg.wait_for_timeout(1500)
  print(pg.evaluate(JS))
  for n,e,t,fov in SHOTS:
    pg.evaluate("""([e,t,fov])=>{const N=__NS,V3=N.V3,lm=N.G.L.lm;const c=new THREE.PerspectiveCamera(fov,1280/720,5,40000);c.position.set(lm.x+e[0]*45,e[1]*45,lm.y+e[2]*45);c.lookAt(lm.x+t[0]*45,t[1]*45,lm.y+t[2]*45);window.__CAM=c;document.querySelectorAll('#hud,.hud').forEach(h=>h.style.visibility='hidden')}""",[e,t,fov])
    pg.wait_for_timeout(2500);pg.screenshot(path=f'/tmp/claude-0/v54/{n}.png');print(n,errs[-3:],flush=True)
  b.close()
