import re,threading,functools,http.server,socket,os,json,sys
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open('/home/claude/eraborn.html',encoding='utf-8').read()
open(root+'/h60.html','w').write('<meta charset="utf-8"><script>window.__QA=1</script>'+re.sub(r'<link[^>]*fonts.googleapis[^>]*>','',src))
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
MID=sys.argv[1] if len(sys.argv)>1 else 'af1'
JS="""async(mid)=>{const N=__NS,sl=ms=>new Promise(r=>setTimeout(r,ms));N.S.set.view='tp';N.S.seen.diffPick=1;N.S.set.resV21=1;N.S.set.res=0;
 const i=N.M.findIndex(m=>m.id===mid);N.start(i);const t0=performance.now();while(performance.now()-t0<150000){const ge=document.getElementById('v3gate');if(N.G&&N.G.v3&&(!ge||ge.hidden)&&N.G.t>0.05)break;await sl(300)}
 const g=N.G,P=g.P;g.radioQ.length=0;const p=g.pods[0];P.x=p.x-200;P.y=p.y-120;g.yaw=0.55;if('pitch' in g)g.pitch=.12;
 // bring one trooper next to the pod so the rim light is visible on a character
 const e=g.en.find(q=>q.type==='trooper');if(e){e.x=p.x-60;e.y=p.y+90;e.ai='patrol'}for(const q of g.en)if(q!==e)q.dead=true;await sl(1500);const V3=N.V3,r=V3.r,orig=r.render.bind(r);const c=new THREE.PerspectiveCamera(50,1280/720,2,30000);c.position.set(p.x+40,62,p.y+150);c.lookAt(p.x-20,48,p.y);r.render=(s2,c2)=>orig(s2,s2===V3.scene?c:c2);document.querySelectorAll('#hud,.hud').forEach(h=>h.style.visibility='hidden');await sl(2000);return [p.x,p.y,!!e]}"""
with sync_playwright() as pw:
  b=pw.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"]);pg=b.new_page(viewport={"width":1280,"height":720})
  errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
  pg.goto(f"http://127.0.0.1:{port}/h60.html");pg.wait_for_timeout(1500);print(pg.evaluate(JS,MID));pg.screenshot(path=f'/tmp/claude-0/v54/hp_{MID}.png');print(errs);b.close()
