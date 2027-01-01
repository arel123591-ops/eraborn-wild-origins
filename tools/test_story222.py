"""Browser test: the story starts in Koko's lab and runs over the eight North America missions; c1 to c8 are the Training Camp. Needs Playwright; set CHROMIUM and SHOTS (a folder) if wanted."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,threading,http.server,json
root=Path(__file__).resolve().parents[1];shots=os.getenv('SHOTS')
class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=str(root),**k)
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader']);g=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,reduced_motion='reduce');err=[]
    g.on('pageerror',lambda e:err.append(str(e)));g.add_init_script('window.__QA=true');g.set_default_timeout(8000)
    g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('!!window.__NS')
    ev=g.evaluate;vis=lambda q:ev("q=>{const e=document.querySelector(q);return !!e&&!e.hidden}",q)
    def shot(n):
        if shots:g.wait_for_timeout(300);g.screenshot(path=f'{shots}/{n}.png')
    def cut():
        """the title of the scene that is on, then skip it"""
        t=None
        while vis('#cut') and ev("__NS.mode")=='cut':
            t=t or ev("cutTitle.textContent");ev("cutSkip.click()");g.wait_for_timeout(60)
        return t
    def win():ev("__NS.G.lab=null;__NS.endMission(true)")
    ev("__NS.S.seen.diffPick=1");shot('home');assert ev("playBtn.textContent")=='Start story' and 'Escape the Lab' in ev("chapter152.textContent")
    g.click('#playBtn');assert cut()=='Project Fang';assert 'Story · Mission 1' in ev("brief.textContent");shot('brief')
    g.click('#brief [data-start]');g.wait_for_function("__NS.mode==='play'&&!!__NS.G");assert ev("!!__NS.G.lab&&__NS.G.P.weapon")=='fists','the first mission opens in the lab';shot('lab')
    order=[]
    for k in range(8):
        i=ev("__NS.M.indexOf(__NS.M.find(m=>m.id===['m1','m2','m3','m4','m6','m7','m8','m9'][%d]))"%k)
        ev("i=>__NS.start(i)",i);win();order.append(ev("__NS.M[%d].id"%i));g.wait_for_timeout(60)
        if k<7:
            assert ev("!!document.querySelector('#debrief [data-next]')");g.evaluate("document.querySelector('#debrief [data-next]').click()");g.wait_for_timeout(60);cut();assert f'Story · Mission {k+2} ·' in ev("brief.textContent"),(k,ev("brief.textContent")[:90])
        else:
            assert 'The storm is over' in ev("debrief.textContent");shot('ending');ev("document.querySelector('#debrief [data-ending]').click()");g.wait_for_timeout(60);assert cut()=='Clear Skies';assert ev("hub.dataset.page")=='world'
    print('story',order)
    ev("document.querySelector('#hub [data-act=title]').click()");assert ev("chapter152.textContent")=='Campaign complete'
    # a save from before 222: training kept, the story starts in the lab
    ev("()=>{const s=__NS.S;s.cleared={c1:true,c2:true,c3:true};s.allies=['kip','ink']}");g.click('nav [data-enter=world]');shot('world');assert ev("document.querySelectorAll('[data-cont].lock').length")<ev("document.querySelectorAll('[data-cont]').length")
    sa=ev("!document.querySelector('[data-cont=sa]')?.classList.contains('lock')");g.click('#trainBtn');assert g.locator('#hub h2').first.inner_text().upper()=='TRAINING CAMP';shot('training')
    assert ev("[...document.querySelectorAll('#hub [data-m]')].map(b=>__NS.M[+b.dataset.m].id).join()")=='c1,c2,c3,c4,c5,c6,c7,c8';assert ev("document.querySelector('#hub .mcard.next').dataset.m")=='3'
    g.click('#hub [data-m="0"]');t=ev("brief.textContent");assert 'Training Camp · Drill 1' in t and 'Simulation.' in t;shot('drill');ev("__NS.start(0)");win();t=ev("debrief.textContent");assert 'Training complete' in t and 'Next drill' in t
    ev("__NS.start(0)");g.wait_for_timeout(100);ev("pauseBtn.click()");ev("document.querySelector('[data-act=abort]').click()");a=ev("hub.dataset.page");ev("__NS.start(__NS.M.findIndex(m=>m.id==='eu1'))");g.wait_for_timeout(100);ev("pauseBtn.click()");ev("document.querySelector('[data-act=abort]').click()");assert (a,ev("hub.dataset.page"))==('missions','world')
    assert ev("__NS.S.cleared.c3===true");ev("document.querySelector('#hub [data-tab=story]').click()");assert 'Next: Mission 1' in ev("hub.textContent")
    ev("document.querySelector('#hub [data-act=title]').click()");assert 'Escape the Lab' in ev("chapter152.textContent")
    assert not err,err;print('PASS story from the lab, training camp, old save',dict(southAmericaOpen=sa));b.close()
