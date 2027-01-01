"""Local Chromium smoke tests; requires playwright and Chromium."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os, threading, http.server, json
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw): super().__init__(*a,directory=str(root),**kw)
    def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/index.html'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,reduced_motion='reduce')
    errors=[]
    page.on("pageerror",lambda e: (errors.append(str(e)),print(e)))
    page.add_init_script("window.__QA=true")
    page.set_default_timeout(6000)
    page.goto(url);page.wait_for_function("!!window.__NS")
    def size(w,h):
        page.set_viewport_size(dict(width=w,height=h));page.wait_for_timeout(420)
    for w,h in [(390,844),(844,390),(320,568),(568,320),(768,1024)]:
        size(w,h)
        if os.getenv('SHOTS'):page.screenshot(path=f'/tmp/home{w}.jpg')
        bounds=page.locator('#deck152 button').evaluate_all("bs=>bs.map(b=>{let {x,y,width,height}=b.getBoundingClientRect();return [x,y,x+width,y+height]})")
        print(w,bounds[-1])
        assert len(bounds)==8 and all(x>=-1 and y>=-1 and r<=w+1 and d<=h+1 for x,y,r,d in bounds)
        assert all(r<=X or R<=x or d<=Y or D<=y for i,(x,y,r,d) in enumerate(bounds) for X,Y,R,D in bounds[i+1:])
    for w,h in [(390,844),(844,390)]:
        size(w,h)
        for action,target in [('missions','#worldBtn'),('armory','.wshop'),('skins','[data-hskin]'),('store','[data-up]'),('settings','#diffBtn')]:
            page.locator('#howBtn' if action=='settings' else f'nav [data-enter="{action}"]').click()
            page.wait_for_selector('#hub '+target,state='attached')
            if os.getenv('SHOTS'):page.screenshot(path=f'/tmp/{action}{w}.jpg')
            print(action,page.locator('#hub h2').first.inner_text())
            if action=='skins':page.locator('#hub [data-hskin=classic]').click()
            page.locator('#hub [data-act=title]').click()
    page.locator('#playBtn').click()
    page.wait_for_selector('#diffPick')
    page.evaluate("document.getElementById('diffPick').remove();__NS.start(0);window.held152=__NS.G")
    for w,h in [(390,844),(844,390),(390,844)]:
        size(w,h)
        assert page.evaluate("held152 && __NS.G===held152 && Number.isFinite(held152.P.x)")
        print('live mission',w,page.evaluate('__NS.mode'))
        if os.getenv('SHOTS'):page.screenshot(path=f'/tmp/play{w}.jpg')
    assert not errors,errors
    print('PASS responsive game UI and mission continuity')
    b.close()
