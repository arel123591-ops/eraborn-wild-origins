"""Browser test of 241 to 245 and 250 from above: surrender, grenades, the fighter, slide, Three Flags (loss, win), Legend page. Needs Playwright; set CHROMIUM if wanted."""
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
    g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:200]) if m.type=='error' else None);g.add_init_script('window.__QA=true');g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('!!window.__T250');g.set_default_timeout(40000)
    ev=g.evaluate;press=lambda q:ev("q=>document.querySelector(q).click()",q);snap=lambda n:shots and g.screenshot(path=f'{shots}/{n}.png')
    fits=lambda q:ev("q=>{const e=document.querySelector(q);return [...e.querySelectorAll('*')].every(x=>{const r=x.getBoundingClientRect();return !r.width||r.right<=innerWidth+1&&r.left>=-1})}",q)
    ev("()=>{const s=__NS.S;s.seen.diffPick=1;s.set.view='top';s.set.auto=false;s.unlocked=99;document.querySelector('nav [data-enter=world]').click()}")
    idx=ev("()=>{const l=__NS.M||[];return null}")
    ev("()=>__T240.start('m8')");g.wait_for_function("__T250.G&&__T250.G.r240&&__T250.G.r240.n>=5&&__NS.mode==='play'")
    # one soldier, hurt and alone
    r=ev("""()=>{const q=__T250.G,P=q.P,T=__T250,o={};P.hp=P.max=9999;const e=q.en.find(e=>e.type==='trooper'&&!e.dead&&!e.ally&&!e.sh231&&e.cap235===undefined);window.__e=e;const k=q.kills;T.giveUp250(q,e);o.kill=q.kills===k+1;o.safe=!T.hit(e,5,'rifle')&&!e.dead;e.x=P.x+150;e.y=P.y;return o}""")
    assert all(r.values()),r;g.wait_for_timeout(300);snap('kneel');ev("()=>{const P=__T250.G.P;__e.x=P.x+40;__e.y=P.y}");g.wait_for_function('__e.sur241.done');r=ev("()=>({n:__NS.S.stats.arrest241,m:__T250.G.en.filter(e=>e.mark192>__T250.G.t).length})");assert r['n']==1 and r['m']>0,r
    # a grenade: it hurts in the ring, and a kick sends it back
    r=ev("""()=>{const q=__T250.G,P=q.P;q.sur250=1;for(const e of q.en)if(e!==__e&&!e.obj&&!e.dead&&e.type!=='trooper')e.dead=true;const e=q.en.find(e=>e.type==='trooper'&&!e.dead&&!e.ally&&!e.friend&&!e.sh231&&e.cap235===undefined);window.__t=e;e.role240='x';e.stun=99;e.x=P.x+230;e.y=P.y;P.inv=0;window.__hp=P.hp;__T250.throw250(q,e,P.x,P.y);return q.gr242.length}""");assert r==1
    g.wait_for_timeout(900);snap('grenade');g.wait_for_function('!__T250.G.gr242.length');assert ev('__T250.G.P.hp<__hp'),'no damage'
    ev("()=>{const q=__T250.G,P=q.P;__t.stun=99;__t.hp=__t.max=40;window.__th=__t.hp;__t.x=P.x+230;__t.y=P.y;__t.vx=__t.vy=0;__T250.throw250(q,__t,P.x+20,P.y)}");g.wait_for_function('!!__T250.live250(__T250.G,84)');g.wait_for_timeout(60);ok=ev("!document.querySelector('#tKick184').hidden");ev('__T250.kick()');assert ok and ev('__T250.G.gr242[0].back');g.wait_for_function('!__T250.G.gr242.length');r=ev("()=>({h:__th-__t.hp,b:__NS.S.stats.back242})");assert r['h']>=5 and r['b']==1,r
    # the fighter
    r=ev("""()=>{const q=__T250.G,P=q.P;const e=q.ally243&&!q.ally243.dead?q.ally243:__T250.fighter250(q,P.x+200,P.y,true);e.x=P.x+30;e.y=P.y+10;return e.f243.tied}""");assert r;g.wait_for_function('!__T250.G.ally243.f243.tied')
    ev("()=>{const q=__T250.G,P=q.P;__t.hp=__t.max=40;window.__th=40;__t.stun=99;__t.aggro=true;__t.x=P.x+180;__t.y=P.y;for(const e of q.en)if(e!==__t&&!e.ally&&!e.friend&&e.type==='trooper')e.dead=true}");g.wait_for_timeout(200);snap('ally');g.wait_for_function('__t.hp<__th');print('the fighter shoots')
    # slide
    r=ev("""()=>{const P=__T250.G.P;P.crouchOn=false;P.slideCd=0;P.vx=P.st.spd;P.vy=0;__t.x=P.x+70;__t.y=P.y;__t.stun=0;__T250.slide();return !!P.slide245&&P.crouchOn}""");assert r;g.wait_for_timeout(160);snap('slide');g.wait_for_function('!__T250.G.P.slide245');assert ev('__t.stun>0&&__NS.S.stats.sweep245>=1')
    assert not ev("()=>{const P=__T250.G.P;P.crouchOn=false;P.slideCd=0;P.vx=10;P.vy=0;__T250.slide();return !!P.slide245}"),'no slide while standing'
    press('#pauseBtn');press('[data-act=abort]');ev("document.querySelector('#hub [data-tab=arena]').click()");assert 'Three Flags' in ev('hub.textContent') and fits('#hub .arena-card');snap('tab')
    # Three Flags: lost, then won by standing at the flags
    press('#hub [data-arena=flags]');g.wait_for_function("__T250.G.flags244&&__NS.mode==='play'&&__T250.G.en.length>1");r=ev("()=>{const z=__T250.G.flags244.z;return z.length===3&&z.every((a,i)=>z.every((b,j)=>i===j||Math.hypot(a.x-b.x,a.y-b.y)>200))}");assert r
    ev("()=>{const q=__T250.G;q.P.hp=q.P.max=9999;const z=q.flags244.z[1];q.P.x=z.x+50;q.P.y=z.y;window.__h=setInterval(()=>{const q=__T250.G;if(!q||!q.flags244)return;q.P.hp=q.P.max;q.P.x=q.flags244.z[1].x+50;q.P.y=q.flags244.z[1].y;for(const e of q.en)if(!e.ally&&Math.hypot(e.x-q.P.x,e.y-q.P.y)<150)e.stun=1},30)}")
    g.wait_for_function('__T250.G.flags244.z[1].own===1');g.wait_for_timeout(400);snap('flags');assert 'You' in ev('campHud.textContent') and ev('__T250.G.flags244.me>0')
    ev('__T250.G.flags244.them=99.9;__T250.G.flags244.z[0].own=-1;__T250.G.flags244.z[0].k=-1');g.wait_for_function("!document.getElementById('debrief').hidden");t=ev('debrief.innerText.toUpperCase()');assert 'THEY WERE FASTER' in t and fits('#debrief') and not ev('__NS.S.stats.flags244'),t;snap('lost')
    press('#debrief [data-arena=flags]');g.wait_for_function("__NS.mode==='play'&&__T250.G.flags244&&__T250.G.flags244.t>.2&&__T250.G.flags244.won===null&&__T250.G.flags244.z[1].own===1",timeout=60000);ev('__T250.G.flags244.me=99.5;__T250.G.flags244.them=20');g.wait_for_function("!document.getElementById('debrief').hidden");t=ev('debrief.innerText.toUpperCase()');assert 'WON BY' in t and ev('__NS.S.stats.flags244')>=75 and fits('#debrief'),t;snap('won');ev('clearInterval(__h)')
    press('#debrief [data-act=hub-arena]');ev("document.querySelector('#hub [data-tab=chronicle]').click()");g.wait_for_timeout(200);t=ev("document.querySelector('.leg250').textContent");assert 'Legend' in t and '%' in t and fits('.leg250'),t;ev("document.querySelector('.leg250').scrollIntoView()");snap('legend')
    r=ev("()=>({p:__T250.legPct250([['a',5,10],['b',20,10]]),r:[0,9,10,59,60,100].map(__T250.legRank250)})");assert r=={'p':75,'r':[0,0,1,3,4,6]},r
    assert not err,err;print('PASS alliance');b.close()
