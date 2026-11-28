import re,threading,functools,http.server,socket,sys,json
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open(sys.argv[1],encoding='utf-8').read();out=sys.argv[2]
open(root+'/a65.html','w').write('<meta charset="utf-8"><script>window.__QA=1;window.__noAutoFx=true</script>'+src)
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"]);pg=b.new_page(viewport={'width':1280,'height':720});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
  pg.goto(f"http://127.0.0.1:{port}/a65.html");pg.wait_for_timeout(1500)
  pg.evaluate("()=>{const N=__NS;N.S.set.view='fp';N.S.set.resV21=1;N.S.set.res=0;N.start(N.M.findIndex(m=>m.id==='eu2'))}")
  pg.wait_for_function("()=>{const g=__NS.G,ge=document.getElementById('v3gate');return g&&g.v3&&(!ge||ge.hidden)&&g.t>0}",timeout=120000)
  for i,(dx,dy,yaw,pitch) in enumerate([(0,0,0,-0.05),(-1500,300,0,-0.12),(0,0,1.57,-0.02),(800,-600,3.14,-0.2),(-300,200,0.6,-0.75)]):
    pg.evaluate(f"()=>{{const g=__NS.G,L=g.L;g.P.x=L.ring.cx+{dx};g.P.y=L.ring.cy+{dy};g.yaw={yaw};g.pitch={pitch};for(const e of g.en)e.x+=1e5;g.P.hp=1e9}}")
    pg.wait_for_timeout(5000);pg.screenshot(path=f'{out}_{i}.png')
  print(errs);b.close()
