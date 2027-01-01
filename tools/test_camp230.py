"""Browser test of the Training Camp exercises from above: real shots, results, pay, records, leaving. Needs Playwright; set CHROMIUM if wanted."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,threading,http.server
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=str(root),**k)
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader']);g=b.new_page(viewport=dict(width=844,height=390),is_mobile=True,has_touch=True,bypass_csp=True);err=[]
    g.on('pageerror',lambda e:err.append(str(e)));g.add_init_script('window.__QA=true');g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('!!window.__T230');g.set_default_timeout(40000)
    ev=g.evaluate;hub="()=>{document.querySelector('nav [data-enter=world]').click();document.querySelector('#hub [data-tab=missions]').click()}"
    ev("()=>{const s=__NS.S;s.seen.diffPick=1;s.set.view='top';s.set.auto=true}");ev(hub);press=lambda q:ev("q=>document.querySelector(q).click()",q)
    done=lambda:g.wait_for_function("!document.getElementById('debrief').hidden")
    press('#hub [data-camp=range]');g.wait_for_function('__T230.G.t>2.6');ev('__T230.G.camp.left=11');assert 's' in ev("campHud.textContent");done()
    t=ev('debrief.innerText.toUpperCase()');pts=ev('__NS.S.stats.rng223');assert pts>0 and str(pts) in t and 'FIRST RESULT' in t,t;scrap=ev('__NS.S.scrap');assert scrap>=200
    press('#debrief [data-camp=range]');g.wait_for_function("__NS.mode==='play'&&__T230.G.t>.5&&__T230.G.camp.pts===0");press('#pauseBtn');press('[data-act=restart]');g.wait_for_function("__T230.G.camp&&__T230.G.camp.kind==='range'&&__T230.G.t<2&&__NS.mode==='play'");press('#pauseBtn');press('[data-act=abort]');assert ev('hub.dataset.page')=='missions'
    # the run: through every gate by hand, one light bar on the way
    press('#hub [data-camp=run]');g.wait_for_function('__T230.G.camp.go>0')
    ev("()=>{const q=__T230.G,c=q.camp,i=c.gates.findIndex(x=>x.bar);c.i=i;const b=c.gates[i],a=b.a+q.t*1.35;q.P.x=b.x+Math.cos(a)*80;q.P.y=b.y+Math.sin(a)*80}");g.wait_for_function('__T230.G.camp.pen===2')
    for _ in range(14):
        if ev('__T230.G.camp.done'):break
        ev("()=>{const q=__T230.G,c=q.camp,a=c.gates[c.i];if(a){q.P.x=a.x;q.P.y=a.y}}");g.wait_for_timeout(120)
    done();assert ev('__NS.S.stats.run224')>2 and 'PENALTY' in ev('debrief.innerText.toUpperCase()')
    # sparring: lose once without pay, then win
    s0=ev('__NS.S.scrap');ev("__T230.startSpar225('hammer')");g.wait_for_function('!!__T230.G.boss');ev('__T230.G.P.hp=0.01;__T230.G.P.inv=0;__NS.endMission(false)');assert 'NOT FINISHED' in ev('debrief.innerText.toUpperCase()') and ev('__NS.S.scrap')==s0 and not ev('__NS.S.stats.spar_hammer')
    press('#debrief [data-camp]');g.wait_for_function("__NS.mode==='play'&&__T230.G.boss&&__T230.G.boss.intro<=0");ev('__T230.G.P.hp=__T230.G.P.max=9999;__T230.G.boss.hp=.01')
    g.wait_for_function("__T230.G.camp.done",timeout=40000);done();assert ev('__NS.S.stats.spar_hammer')>0
    press('#debrief [data-act=hub]');assert ev('hub.dataset.page')=='missions' and 'Best' in ev('hub.textContent')
    # the ordinary arena is unchanged
    ev("document.querySelector('#hub [data-tab=arena]').click()");press('#hub [data-arena="1"]');g.wait_for_function("__T230.G.wave>=1&&!__T230.G.camp&&__T230.G.en.length>0");assert ev("document.getElementById('campHud').hidden")
    assert not err,err;print('PASS camp exercises',dict(points=pts));b.close()
