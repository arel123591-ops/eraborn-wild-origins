import re,threading,functools,http.server,socket,os,json,sys
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open('/home/claude/eraborn.html',encoding='utf-8').read()
open(root+'/s54.html','w').write('<meta charset="utf-8"><script>window.__QA=1</script>'+re.sub(r'<link[^>]*fonts.googleapis[^>]*>','',src))
if not os.path.exists(root+'/assets'): os.symlink('/home/claude/assets',root+'/assets')
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
SHOTS=json.loads(sys.argv[1]) if len(sys.argv)>1 else [
 ["sa4","tp",1300,1560,-1.5708,0,"temple"],
 ["as4","tp",2500,900,2.3,0,"hill"],
 ["as4","fp",1475,1960,1.5708,0,"tunnel"],
 ["as5","tp",1700,240,1.5708,0,"dome_n"],
 ["as5","tp",3150,700,2.4,0,"dome_ne"],
 ["as5","fp",1700,1560,1.5708,.25,"hall"],
 ["as5","fp",1070,1500,1.5708,0,"ring"],
 ["as5","fp",2600,2760,.8,0,"cave"]]
JS="""async(a)=>{const[id,view,x,y,yaw,pitch]=a;const N=__NS,sl=ms=>new Promise(r=>setTimeout(r,ms));N.S.set.view=view;N.S.set.flight=false;N.S.seen.diffPick=1;N.S.set.resV21=1;N.S.set.res=0;
 const i=N.M.findIndex(m=>m.id===id);const e0=N.ERRS.length;N.start(i);const t0=performance.now();while(performance.now()-t0<150000){const ge=document.getElementById('v3gate');if(N.G&&N.G.v3&&(!ge||ge.hidden)&&N.G.t>0.05)break;await sl(300)}
 const g=N.G,P=g.P;for(const e of g.en)if(!e.stat&&!(id==='sa4'&&Math.hypot(e.x-x,e.y-y)<900))e.dead=true;g.hintT=0;g.radioQ.length=0;P.x=x;P.y=y;g.yaw=yaw;if('pitch' in g)g.pitch=pitch;if(a[6].startsWith("w_")){N.S.relics={sunbow:true,qinbow:true,blowgun:true,pilum:true};g.P.weapon=a[6].slice(2).replace(/2$/,"")}if(a[6]==='cage'){const c=g.cages[0];if(c){P.x=c.x;P.y=c.y+150;g.yaw=-Math.PI/2}}if(a[6]==='pod'){const c=g.pods[0];if(c){P.x=c.x;P.y=c.y+110;g.yaw=-Math.PI/2}}if(a[6]==='wall'){const W=g.L.wall,p=W.pts[Math.floor(W.pts.length*.35)];P.x=p[0];P.y=p[1]+520;g.yaw=-Math.PI/2}if(a[6]==='ice'){const e=g.en.find(q=>q.type==='icewall');if(e){P.x=e.x-600;P.y=e.y;g.yaw=0}}if(a[6]==='run'){const c=g.cages[0];if(c){P.x=c.x;P.y=c.y+150;g.yaw=-Math.PI/2;c.open=true;await sl(300);P.x=c.x;P.y=c.y+40;await sl(900);P.x=c.x;P.y=c.y+260}}const sx=P.x,sy=P.y,syaw=g.yaw;if(false){const e=g.en.filter(q=>!q.dead&&q.type==='trooper')[0];if(e){e.x=x+170;e.y=y;e.stun=99;e.ang=Math.PI;e.aggro=false}for(const q of g.en)if(q!==e&&!q.stat)q.dead=true;g.yaw=0}await sl(4500);if(a[6]!=='run'){P.x=sx;P.y=sy;g.yaw=syaw}await sl(1500);
 return {i,errs:N.ERRS.slice(e0),room:(N.G.L.carve&&N.G.L.carve.rooms.find(q=>x>=q.x0&&x<=q.x1&&y>=q.y0&&y<=q.y1)||{}).n||'',fps:0}}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
  pg=b.new_page(viewport={"width":1280,"height":720})
  errs=[];pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
  pg.goto(f"http://127.0.0.1:{port}/s54.html");pg.wait_for_timeout(1500)
  for sh in SHOTS:
    r=pg.evaluate(JS,sh[:7]);pg.screenshot(path=f'/tmp/claude-0/v54/{sh[6]}.png');print(sh[6],json.dumps(r),errs[-3:],flush=True)
  b.close()
