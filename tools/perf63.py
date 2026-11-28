"""Mobile-profile render budget per mission: draw calls, triangles, live geometries/textures (iPhone-class emulation,
third-person view). Usage: python3 perf63.py [html] [missions comma list or 'all']"""
import re,threading,functools,http.server,socket,json,sys,os
from playwright.sync_api import sync_playwright
html=sys.argv[1] if len(sys.argv)>1 else '/home/claude/eraborn.html';root='/home/claude/qa/site'
src=open(html,encoding='utf-8').read();open(root+'/p63.html','w').write('<meta charset="utf-8"><script>window.__QA=1</script>'+src)
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""async(i)=>{const N=__NS,sl=ms=>new Promise(r=>setTimeout(r,ms));N.S.set.view='tp';N.S.seen.diffPick=1;N.S.set.resV21=1;N.S.set.res=0;
 N.start(i);const t0=performance.now();while(performance.now()-t0<120000){const ge=document.getElementById('v3gate');if(N.G&&N.G.v3&&(!ge||ge.hidden)&&N.G.t>0.05)break;await sl(300)}
 if(N.G&&N.G.radioQ)N.G.radioQ.length=0;await sl(1200);const r=N.V3.r;if(!r)return{i,err:'no renderer'};r.info.autoReset=false;r.info.reset();const C=[],Tr=[],F=[];let last=performance.now();
 await new Promise(done=>{let k=0;const f=()=>{const now=performance.now();C.push(r.info.render.calls);Tr.push(r.info.render.triangles);F.push(now-last);last=now;r.info.reset();if(++k<14)requestAnimationFrame(f);else done()};requestAnimationFrame(f)});
 r.info.autoReset=true;const med=a=>{const b=a.slice(2).sort((x,y)=>x-y);return b[b.length>>1]};
 return{i,id:N.M[i].id,calls:med(C),tris:med(Tr),geo:r.info.memory.geometries,tex:r.info.memory.textures,ms:Math.round(med(F)),progs:(r.info.programs||[]).length,pr:+r.getPixelRatio().toFixed(2)}}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
  ctx=b.new_context(viewport={"width":844,"height":390},device_scale_factor=3,is_mobile=True,has_touch=True,user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
  pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
  pg.goto(f"http://127.0.0.1:{port}/p63.html");pg.wait_for_timeout(1500)
  n=pg.evaluate("__NS.M.length");arg=sys.argv[2] if len(sys.argv)>2 else 'all'
  idx=range(n) if arg=='all' else [int(x) for x in arg.split(',')]
  for i in idx:
    try:print(json.dumps(pg.evaluate(JS,i)),flush=True)
    except Exception as ex:print(json.dumps({"i":i,"err":str(ex)[:160]}),flush=True)
  print("ERRS",errs[:5]);b.close()
