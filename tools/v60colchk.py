import re,threading,functools,http.server,socket,os,json
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open('/home/claude/eraborn.html',encoding='utf-8').read()
open(root+'/c60.html','w').write('<meta charset="utf-8"><script>window.__QA=1</script>'+re.sub(r'<link[^>]*fonts.googleapis[^>]*>','',src))
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""()=>{const N=__NS;N.S.set.view='top';const i=N.M.findIndex(m=>m.id==='eu2');N.start(i);for(let k=0;k<10;k++)N.update(1/60);const g=N.G,L=g.L,P=g.P,out={lm:[L.lm.x,L.lm.y],ring:!!L.ring,start:[Math.round(P.x),Math.round(P.y)],r:P.r};
 // walk the player in from outside along the +x axis (through an arch, the ambulatory and passage 0) to the arena
 P.x=L.lm.x+4230+300;P.y=L.lm.y+3;const path=[];for(let k=0;k<60*30;k++){P.hp=P.max;const tx=L.lm.x,ty=L.lm.y+3;const dx=tx-P.x,dy=ty-P.y,d=Math.hypot(dx,dy);if(d<60)break;P.vx=dx/d*235;P.vy=dy/d*235;
  const x0=P.x;P.x+=dx/d*235/60;P.y+=dy/d*235/60;N.pushOut(L,P,P.r);if(k%120===0)path.push([Math.round(P.x-L.lm.x),Math.round(P.y-L.lm.y)])}
 out.walkIn=[Math.round(P.x-L.lm.x),Math.round(P.y-L.lm.y)];out.path=path;
 // spot checks: pier (blocked) vs arch (open) on the outer wall; inner solid vs passage
 const R=L.ring;const t=(x,y)=>N.carveOK(L,R.cx+x,R.cy+y,0);const ph=.5/80*Math.PI*2,at=(tt,f)=>{const a=1867+2363*tt,b=1080+2430*tt,q=f/80*Math.PI*2;return[a*Math.cos(q),b*Math.sin(q)]};out.chk={archOpen:t(...at(.98,0)),pierBlocked:!t(...at(.98,.5)),ambulatory:t(...at(.84,2.5)),pierRing:!t(...at(.875,2.5)),solid:!t(...at(.4,2.5)),passage:t(...at(.4,0)),passage5:t(...at(.4,5)),arena:t(0,0)};
 // enemies and objects never spawn inside walls
 let bad=0;for(const e of g.en){if(!N.carveOK(L,e.x,e.y,0))bad++}out.badSpawn=bad;out.en=g.en.length;
 const Z=L.carve.def.puzzle;out.relic=[Z.relic.x,Z.relic.y];out.portals=L.portals.map(q=>[q.x,q.y,q.to]);return out}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader"]);pg=b.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:300]))
  pg.goto(f"http://127.0.0.1:{port}/c60.html");pg.wait_for_timeout(1500);print(json.dumps(pg.evaluate(JS)),errs);b.close()
