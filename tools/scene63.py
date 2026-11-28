import re,threading,functools,http.server,socket,json,sys
from playwright.sync_api import sync_playwright
root='/home/claude/qa/site';src=open(sys.argv[1],encoding='utf-8').read();open(root+'/sc63.html','w').write('<meta charset="utf-8"><script>window.__QA=1</script>'+src)
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=root);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
JS="""async(id)=>{const N=__NS,sl=ms=>new Promise(r=>setTimeout(r,ms));N.S.set.view='tp';N.S.seen.diffPick=1;N.S.set.resV21=1;N.S.set.res=0;
 N.start(N.M.findIndex(m=>m.id===id));const t0=performance.now();while(performance.now()-t0<120000){const ge=document.getElementById('v3gate');if(N.G&&N.G.v3&&(!ge||ge.hidden)&&N.G.t>0.05)break;await sl(300)}await sl(1500);
 const sc=N.V3.scene,cam=N.V3.cam;cam.updateMatrixWorld();const fr=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 const out=[];for(const c of sc.children){let n=0,vis=0,tris=0,inst=0;c.traverseVisible(o=>{if(o.isMesh||o.isSprite||o.isPoints||o.isLine){n++;let inF=true;if(o.frustumCulled&&o.geometry){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();const bs=o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld);inF=fr.intersectsSphere(bs)}if(inF){vis++;const mats=Array.isArray(o.material)?o.material.length:1;inst+=mats}}});
  if(n)out.push({name:c.name||c.type,kids:c.children.length,meshes:n,inView:vis,draws:inst,ud:Object.keys(c.userData||{}).slice(0,4).join(',')})}
 out.sort((a,b)=>b.draws-a.draws);const tot=out.reduce((a,b)=>a+b.draws,0);return{tot,top:out.slice(0,25),groups:out.length,en:N.G.en.filter(e=>!e.dead).length,errs:(N.ERRS||[]).slice(-6),st:(window.__ST||[]).slice(0,2)}}"""
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl"]);ctx=b.new_context(viewport={"width":844,"height":390},is_mobile=True,has_touch=True,user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1")
  pg=ctx.new_page();pg.add_init_script("window.__ST=[];const ce=console.error;console.error=function(...a){for(const x of a)if(x&&x.stack)__ST.push(String(x.stack).slice(0,600));return ce.apply(this,a)}");pg.goto(f"http://127.0.0.1:{port}/sc63.html");pg.wait_for_timeout(1500)
  for mid in sys.argv[2].split(','):print(mid,json.dumps(pg.evaluate(JS,mid)),flush=True)
  b.close()
