"""Local Chromium smoke tests; requires playwright and Chromium."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os, threading, http.server
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw): super().__init__(*a,directory=str(root),**kw)
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
    for mobile in (False,True):
        ctx=b.new_context(viewport={'width':844 if mobile else 1280,'height':390 if mobile else 720},is_mobile=mobile,has_touch=mobile,device_scale_factor=1)
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url.rsplit('/',1)[0]) else r.abort())
        page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("localStorage.setItem('nerfshark-deepstrike-v1',JSON.stringify({v:3,set:{res:999,fcap:-5,sound:'false',batt:'yes',view:'top'}}))")
        page.goto(url);page.wait_for_timeout(1800)
        assert page.evaluate('S.set.res===0 || S.set.res===1');assert page.evaluate('S.set.fcap===0 && S.set.sound===true && S.set.batt===undefined')
        assert page.locator('#title').is_visible()
        page.evaluate("I.rmouse=true;resetInput()") ;assert page.evaluate('I.rmouse===false')
        page.evaluate('startMission(0)');page.wait_for_timeout(1200)
        assert page.evaluate("mode==='play' && Number.isFinite(G.P.x)")
        page.evaluate('pauseGame()');assert page.locator('#pause').is_visible();page.evaluate('resume()');assert page.evaluate("mode==='play'")
        print(('mobile viewport' if mobile else 'desktop')+': startup, malformed save, input reset, mission 0, pause/resume; errors='+str(errors),flush=True)
        assert not errors
        ctx.close()
    b.close()
server.shutdown()
