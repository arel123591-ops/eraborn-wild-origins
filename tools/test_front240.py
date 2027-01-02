"""Browser test of 231 to 235 from above: shield, medic, wanted captain, Hold the Line (choice, loss, win), album. Needs Playwright; set CHROMIUM if wanted."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys,threading,http.server
root=Path(__file__).resolve().parents[1];shots=sys.argv[1] if len(sys.argv)>1 else None
class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=str(root),**k)
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--enable-unsafe-swiftshader']);g=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,bypass_csp=True);err=[]
    g.on('pageerror',lambda e:err.append(str(e)));g.add_init_script('window.__QA=true');g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('!!window.__T240');g.set_default_timeout(40000)
    ev=g.evaluate;press=lambda q:ev("q=>document.querySelector(q).click()",q);snap=lambda n:shots and g.screenshot(path=f'{shots}/{n}.png')
    fits=lambda q:ev("q=>{const e=document.querySelector(q);return [...e.querySelectorAll('*')].every(x=>{const r=x.getBoundingClientRect();return !r.width||r.right<=innerWidth+1&&r.left>=-1})}",q)
    ev("()=>{const s=__NS.S;s.seen.diffPick=1;s.set.view='top';s.set.auto=false;s.unlocked=99;document.querySelector('nav [data-enter=world]').click()}")
    ev("()=>__T240.start('m8')");g.wait_for_function("__T240.G&&__T240.G.r240&&__T240.G.r240.n>=5&&__NS.mode==='play'")
    r=ev("""()=>{const q=__T240.G,F=__T240.FRONT2400,P=q.P;P.hp=P.max=9999;const e=q.en.find(e=>e.sh231&&!e.dead),s=e.sh231;e.x=P.x+120;e.y=P.y;e.ang=Math.PI;e.stun=0;const o={};
      let h=e.hp;__T240.hit(e,4,'rifle');o.front=e.hp===h&&s.hp===F.SHIELD.HP-4;e.ang=0;__T240.hit(e,1,'rifle');o.back=e.hp<h;e.ang=Math.PI;
      __T240.hit(e,.1,'fists');o.kick=s.open>0;h=e.hp;const k=s.hp;__T240.hit(e,1,'rifle');o.open=e.hp<h&&s.hp===k;s.open=0;e.stun=0;e.hp=e.max;__T240.hit(e,99,'rifle');o.broke=s.hp<=0&&!e.dead;h=e.hp;e.stun=0;__T240.hit(e,1,'rifle');o.after=e.hp<h;
      const m=q.en.find(e=>e.md232&&!e.dead);if(m){const w=q.en.find(x=>x!==m&&!x.dead&&x.type==='trooper'&&!x.sh231&&x.cap235===undefined);m.x=P.x;m.y=P.y+20;w.x=P.x+30;w.y=P.y+20;w.hp=w.max*.3;m.aggro=true;m.stun=0;m.md232.cd=0;h=w.hp;__T240.medic232(q,m,.1);o.heal=w.hp>h;h=w.hp;__T240.medic232(q,m,.1);o.wait=w.hp===h}
      const c=q.r240.cap;o.cap=!!c;const sc=__NS.S.scrap;c.hp=.01;c.stun=0;__T240.hit(c,50,'rifle');o.dead=c.dead;o.pay=__NS.S.scrap-sc;o.bit=__T240.bits240(__NS.S.stats.want235);return o}""")
    print(r);assert all(r.get(k) for k in('front','back','kick','open','broke','after','heal','wait','cap','dead')) and r['pay']>=75 and r['bit']==1,r
    press('#pauseBtn');press('[data-act=abort]');ev("document.querySelector('#hub [data-tab=arena]').click()");assert 'Hold the Line' in ev('hub.textContent') and fits('#hub .arena-card');snap('tab')
    # losing
    press('#hub [data-arena=hold]');g.wait_for_function("__T240.G.hold233&&__T240.G.wave>=1&&__T240.G.en.length>0");assert 'Generator' in ev('campHud.textContent');g.wait_for_timeout(300);snap('hold');ev('__T240.G.P.hp=__T240.G.P.max=9999;__T240.G.hold233.hp=0');done=lambda:g.wait_for_function("!document.getElementById('debrief').hidden");done()
    t=ev('debrief.innerText.toUpperCase()');assert 'THE GENERATOR FELL' in t and not ev('__NS.S.stats.hold233') and fits('#debrief'),t;snap('lost')
    # again, a choice after the first wave, then the win
    press('#debrief [data-arena=hold]');g.wait_for_function("__NS.mode==='play'&&__T240.G.hold233&&!__T240.G.hold233.lost&&__T240.G.wave>=1&&__T240.G.en.length>0")
    clear="()=>{const q=__T240.G;q.P.hp=q.P.max=9999;q.toSpawn=[];for(const e of q.en)if(!e.dead){e.sh231=null;e.hp=.01;__T240.hit(e,99)}}"
    n=0
    for _ in range(600):
        if ev('__T240.G.hold233.won'):break
        if ev('!!__T240.G.hold233.offer'):
            assert ev("document.querySelectorAll('#pick234 [data-pick]').length")==3 and fits('#pick234')
            if not n:snap('pick')
            n+=1;press('#pick234 [data-pick]');g.wait_for_timeout(60);assert ev("__T240.mode")=='play'
        ev(clear);ev("()=>{const q=__T240.G;if(q.waveBreak>.2&&!q.hold233.ask&&q.waveBreak<100)q.waveBreak=.1}");g.wait_for_timeout(90)
    assert ev('__T240.G.hold233.won') and n==4,(n,ev('__T240.G.wave'));done();t=ev('debrief.innerText.toUpperCase()');assert 'THE LINE HELD' in t and ev('__NS.S.stats.hold233')>0 and fits('#debrief'),t;snap('won');best=ev('__NS.S.stats.hold233')
    press('#debrief [data-act=hub-arena]');assert 'Best' in ev('hub.textContent');ev("document.querySelector('#hub [data-tab=ret], #hub [data-tab=chronicle], #hub [data-tab=retention]')?.click()");g.wait_for_timeout(200)
    if ev("!!document.querySelector('.want235')"):
        assert '1 of 12' in ev("document.querySelector('.want235').textContent") and fits('.want235');ev("document.querySelector('.want235').scrollIntoView()");snap('album')
    else:print('tabs',ev("[...document.querySelectorAll('#hub [data-tab]')].map(x=>x.dataset.tab)"));assert 0
    ev("document.querySelector('#hub [data-tab=arena]').click()");press('#hub [data-arena="1"]');g.wait_for_function("__T240.G.wave>=1&&!__T240.G.hold233&&__T240.G.en.length>0");g.wait_for_timeout(200);assert ev("document.getElementById('campHud').hidden")
    assert not err,err;print('PASS front line',dict(best=best));b.close()
