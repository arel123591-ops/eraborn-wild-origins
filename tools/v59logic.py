import re,threading,functools,http.server,socket,os,json
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open('/home/claude/eraborn.html',encoding='utf-8').read()
open(root+'/l59.html','w').write('<meta charset="utf-8"><script>window.__QA=1</script>'+re.sub(r'<link[^>]*fonts.googleapis[^>]*>','',src))
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""()=>{const N=__NS;N.S.set.view='top';const out={};const run=(id)=>{const i=N.M.findIndex(m=>m.id===id);N.start(i);for(let k=0;k<10;k++)N.update(1/60);return N.G};
 // puzzle at Giza
 for(const id of ['af1','as2','sa4','eu2']){const g=run(id);const Z=g.L.carve.def.puzzle;const P=g.P;const seq=[];const wrong=Z.order.indexOf(1);P.x=Z.plates[wrong][0];P.y=Z.plates[wrong][1];N.update(1/60);P.x=Z.plates[0][0];P.y=Z.plates[0][1]-120;N.update(1/60);const reset=g.puz.next===0;
  for(let r=0;r<4;r++){const i=Z.order.indexOf(r);P.x=Z.plates[i][0];P.y=Z.plates[i][1];for(let k=0;k<3;k++){P.hp=P.max;N.update(1/60)}P.x=Z.plates[i][0];P.y=Z.plates[i][1]-80;N.update(1/60)}
  const open=!!g.L.carve.open[Z.vault];P.x=Z.relic.x;P.y=Z.relic.y;for(let k=0;k<5;k++)N.update(1/60);out[id]={reset,open,relic:!!(N.S.relics&&N.S.relics[Z.relic.k]),weapon:P.weapon,rooms:g.L.carve.rooms.length}}
 {const g=run('eu2');const P=g.P;const q=g.L.portals[0];P.x=q.x;P.y=q.y;for(let k=0;k<4;k++)N.update(1/60);const down=[Math.round(P.x),Math.round(P.y)];P.x=g.L.portals[1].x;P.y=g.L.portals[1].y;for(let k=0;k<80;k++){P.hp=P.max;N.update(1/60)}out.portal={lm:[Math.round(g.L.lm.x),Math.round(g.L.lm.y)],down,up:[Math.round(P.x),Math.round(P.y)]};window.dispatchEvent(new KeyboardEvent('keydown',{code:'Digit1'}));window.dispatchEvent(new KeyboardEvent('keydown',{code:'Digit9'}));out.key9=P.weapon}
 // climbing great wall
 {const g=run('as1');const P=g.P;const W=g.L.wall;const p=W.pts[Math.floor(W.pts.length*.3)];P.x=p[0];P.y=p[1]+180;for(let k=0;k<5;k++)N.update(1/60);const y0=P.y;N.doJump();let maxz=0;for(let k=0;k<60*5;k++){P.hp=P.max;N.update(1/60);maxz=Math.max(maxz,P.z||0)}out.wall={from:Math.round(y0),to:Math.round(P.y),maxz:Math.round(maxz),wallY:Math.round(p[1])}}
 {const i=N.M.findIndex(m=>m.iceWall);N.start(i);const g=N.G;for(let k=0;k<5;k++)N.update(1/60);const P=g.P;const e=g.en.find(q=>q.type==='icewall');P.x=e.x-150;P.y=e.y;for(let k=0;k<5;k++)N.update(1/60);N.doJump();let maxz=0;for(let k=0;k<60*6;k++){P.hp=P.max;N.update(1/60);maxz=Math.max(maxz,P.z||0)}out.ice={wallX:Math.round(e.x),to:Math.round(P.x),maxz:Math.round(maxz)}}
 // river blocks wading but bridge passes
 {const g=run('sa1');const R=g.L.river;out.river={hw:R.hw,rocks:g.L.rocks.length,bridge:R.bridge.map(Math.round)}}
 return out}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
  pg=b.new_page(viewport={"width":960,"height":540});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
  pg.goto(f"http://127.0.0.1:{port}/l59.html");pg.wait_for_timeout(1500)
  print(json.dumps(pg.evaluate(JS)),errs[:5]);b.close()
