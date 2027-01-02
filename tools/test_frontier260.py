"""Browser test of 251 to 255 and 260 from above on a phone: orders, engineer, turned gun, Second Wind (up, and too late), Time Core (lost, won), order of the day, hero card. Needs Playwright; set CHROMIUM if wanted."""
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
    g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:200]) if m.type=='error' else None);g.add_init_script('window.__QA=true');g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('!!window.__T260');g.set_default_timeout(40000)
    ev=g.evaluate;press=lambda q:ev("q=>document.querySelector(q).click()",q);snap=lambda n:shots and g.screenshot(path=f'{shots}/{n}.png')
    fits=lambda q:ev("q=>{const e=document.querySelector(q);return [...e.querySelectorAll('*')].every(x=>{const r=x.getBoundingClientRect();return !r.width||r.right<=innerWidth+1&&r.left>=-1})}",q)
    ev("()=>{const s=__NS.S;s.seen.diffPick=1;for(let i=0;i<9;i++)s.seen['omr_pre'+i]=1;s.set.view='top';s.set.auto=false;s.unlocked=99;document.querySelector('nav [data-enter=world]').click()}")
    # the order of the day on the map page
    g.wait_for_timeout(300);t=ev("document.querySelector('.ord255').innerText");assert 'SCRAP' in t.upper() and fits('.ord255'),t;snap('order');press('[data-ord255]');g.wait_for_timeout(200);o=ev("()=>({b:!document.querySelector('#brief').hidden,n:[...document.querySelectorAll('[data-card194][aria-pressed=true]')].length,i:__T260.order255().i})");assert o['b'] and o['n']==2 and o['i']>=0,o
    press('#brief [data-start]') if ev("!!document.querySelector('#brief [data-start]')") else press('#brief .btn.primary');g.wait_for_function("__T260.G&&!__T260.G.demo&&__T260.G.cards194");assert ev('__T260.G.ord255===__T260.order255().d')
    ev("()=>{for(const k of __T200.CARD194.pick)__T200.CARD194.pick.delete(k);__T240.start('m8')}");g.wait_for_function("__T260.G.r240&&__T260.G.r240.n>=5&&__NS.mode==='play'")
    # clear ground: one soldier to order about, everybody else far away and asleep
    ev("""()=>{const q=__T260.G,P=q.P;P.hp=P.max=9999;q.r240.on=false;const l=q.en.filter(e=>!e.dead&&e.type==='trooper'&&!e.ally&&!e.sh231&&e.cap235===undefined);window.__e=l[0];window.__x=l[1];for(const e of q.en)if(e!==__e&&e!==__x&&!e.obj&&!e.boss)e.dead=true;
      window.__hold=setInterval(()=>{const q=__T260.G;if(!q||!window.__e||__e.dead)return;if(window.__at){__e.x=q.P.x+__at[0];__e.y=q.P.y+__at[1];__e.vx=__e.vy=0}},16);__x.stun=1e9;__x.x=60;__x.y=60}""")
    # orders: attack, come back, hold
    r=ev("""()=>{const q=__T260.G,P=q.P,T=__T260,o={};let a=0;for(let k=0;k<32;k++){const c=k*.19635,x=P.x+Math.cos(c)*260,y=P.y+Math.sin(c)*260;if([40,90,140,190,240,275].every(d=>!__NS.solid||1)){const t=T.mk('trooper',x,y,{});const s=P.ang;P.ang=c;q.yaw=c;t.stun=99;const h=T.aimAt251(q);if(h===t){a=c;t.dead=true;break}t.dead=true;P.ang=s}}window.__a=a;
      const f=T.fighter250(q,P.x+40,P.y+30,false);f.f243.t=1;__e.hp=__e.max=60;__e.stun=1e9;window.__at=[Math.cos(a)*260,Math.sin(a)*260];__e.x=P.x+__at[0];__e.y=P.y+__at[1];P.ang=a;q.yaw=a;o.r=T.order251();o.k=f.f243.ord&&f.f243.ord.k;o.t=f.f243.ord&&f.f243.ord.e===__e;return o}""");assert r=={'r':True,'k':'hit','t':True},r
    g.wait_for_function('__e.hp<60');g.wait_for_timeout(200);assert ev("!document.querySelector('#tOrder251').hidden");snap('attack')
    r=ev("()=>{const q=__T260.G,f=q.ally243.f243;__T260.order251();const a=f.ord;window.__at=null;__e.x=60;__e.y=120;__T260.order251();return [a,f.ord.k]}");assert r==[None,'hold'],r
    ev("()=>{const q=__T260.G,o=q.ally243.f243.ord;window.__o={x:o.x,y:o.y}}");g.wait_for_function('Math.hypot(__T260.G.ally243.x-__o.x,__T260.G.ally243.y-__o.y)<40');ev('__T260.G.ally243.dead=true')
    # the engineer builds; stopped once, then finished and kicked round
    r=ev("""()=>{const q=__T260.G,P=q.P;__e.dead=false;__e.role240='engineer';__e.stun=0;__e.hp=__e.max=60;__e.aggro=true;window.__at=[Math.cos(__a)*260,Math.sin(__a)*260];__e.en252={cd:0,b:null};return true}""");g.wait_for_function('!!__e.en252.b&&__e.en252.b.t>1');snap('build');ev('__e.stun=.5');g.wait_for_function('!__e.en252.b');assert ev('__NS.S.stats.stop252')==1
    ev('__e.stun=0;__e.en252.cd=0');g.wait_for_function('__T260.G.en.some(o=>o.t252&&!o.dead)');ev("""()=>{const q=__T260.G,P=q.P;window.__t=q.en.find(o=>o.t252);__t.x=P.x+Math.cos(__a)*58;__t.y=P.y+Math.sin(__a)*58;P.ang=q.yaw=__a;window.__k=q.kills}""");g.wait_for_timeout(250);assert ev("!document.querySelector('#tKick184').hidden");ev('()=>{const q=__T260.G;q.P.ang=q.yaw=__a;__t.x=q.P.x+Math.cos(__a)*58;__t.y=q.P.y+Math.sin(__a)*58;__T260.kick()}');r=ev('({a:__t.ally,k:__T260.G.kills-__k,s:__NS.S.stats.turn252})');assert r=={'a':True,'k':1,'s':1},r
    ev('window.__h0=__e.hp=60;__e.stun=1e9');g.wait_for_function('__e.hp<__h0');snap('turned');print('orders, engineer, gun: ok')
    # Second Wind: up by a take-down, only once
    r=ev("""()=>{const q=__T260.G,P=q.P;__t.dead=true;P.max=100;P.hp=5;P.inv=0;P.shield=0;q.failT=0;__T260.hurt(50,{x:P.x+50,y:P.y});return [P.hp,q.failT,__T260.wind253On(q)]}""");assert r==[1,0,True],r
    g.wait_for_timeout(700);snap('wind');assert ev("!document.querySelector('#wind253').hidden") and fits('#wind253');assert ev('__T260.G.wind253.t>.3&&__T260.G.P.crouchOn')
    ev("__e.stun=0;__e.hp=1;__T260.hit(__e,9,'rifle')");r=ev('[__T260.G.P.hp,__T260.wind253On(__T260.G),__NS.S.stats.wind253]');assert r==[40,False,1],r;g.wait_for_function("document.querySelector('#wind253').hidden")
    r=ev("()=>{const q=__T260.G,P=q.P;const t=__T260.mk('trooper',P.x+120,P.y,{});P.hp=5;P.inv=0;__T260.hurt(50,{x:P.x+50,y:P.y});return [P.hp,q.failT>0]}");assert r==[0,True],r;g.wait_for_function("!document.getElementById('debrief').hidden")
    # too late
    ev("__T240.start('m8')");g.wait_for_function("__NS.mode==='play'&&__T260.G.r240&&__T260.G.t>.3");ev("()=>{const q=__T260.G,P=q.P;for(const e of q.en)if(!e.obj)e.dead=true;let t;for(let k=0;k<20&&!__T260.windOK253(q);k++){if(t)t.dead=true;t=__T260.mk('trooper',P.x+Math.cos(k*.5)*150,P.y+Math.sin(k*.5)*150,{})}t.stun=1e9;P.hp=5;P.inv=0;P.shield=0;__T260.hurt(50,t)}");assert ev('__T260.wind253On(__T260.G)');g.wait_for_function('__T260.G.failT>0&&__T260.G.P.hp===0',timeout=60000);g.wait_for_function("!document.getElementById('debrief').hidden");print('Second Wind: ok')
    # the order is paid once
    r=ev("()=>{const s=__NS.S,a=s.scrap;return [__T260.dayPay255(__T260.order255().d),s.scrap-a,s.stats.ord255n,__T260.order255().done]}");assert r==[300,300,1,True],r
    # Time Core
    ev("document.querySelector('#debrief .actions .btn').click()");g.wait_for_timeout(200);ev("()=>{const t=document.querySelector('#hub [data-tab=arena]');t&&t.click()}");assert 'Time Core' in ev('hub.textContent') and fits('#hub .arena-card')
    press('#hub [data-arena=cart]');g.wait_for_function("__T260.G.cart254&&__NS.mode==='play'");r=ev("()=>{const f=__T260.G.cart254,q=__T260.G;return {n:f.r.pts.length,all:f.r.all,g:f.r.gate.length,inside:f.r.pts.every(p=>p.x>40&&p.y>40&&p.x<q.L.w-40&&p.y<q.L.h-40)}}");assert r['g']==3 and 2400<r['all']<4600 and r['inside'],r;print('route',round(r['all']),r['n'])
    ev("()=>{window.__c=setInterval(()=>{const q=__T260.G;if(!q||!q.cart254||q.cart254.won!==null)return;q.P.hp=q.P.max;const f=q.cart254;q.P.x=f.x+Math.cos(f.a+1.57)*70;q.P.y=f.y+Math.sin(f.a+1.57)*70;for(const e of q.en)if(!e.ally&&Math.hypot(e.x-f.x,e.y-f.y)<170)e.dead=true},16)}")
    g.wait_for_function('__T260.G.cart254.s>150');g.wait_for_timeout(200);snap('core');assert 'Core' in ev('campHud.textContent') and fits('#hud')
    ev('__T260.G.cart254.s=__T260.G.cart254.r.gate[0]-5;window.__l=__T260.G.cart254.left');g.wait_for_function('__T260.G.cart254.gi===1');assert ev('__T260.G.cart254.left>__l+30');ev('__T260.G.cart254.left=.2');g.wait_for_function("!document.getElementById('debrief').hidden");t=ev('debrief.innerText.toUpperCase()');assert 'OUT OF TIME' in t and fits('#debrief') and not ev('__NS.S.stats.cart254'),t;snap('corelost')
    press('#debrief [data-arena=cart]');g.wait_for_function("__NS.mode==='play'&&__T260.G.cart254&&__T260.G.cart254.won===null&&__T260.G.cart254.s>5",timeout=60000);ev('__T260.G.cart254.gi=2;__T260.G.cart254.left=60;__T260.G.cart254.s=__T260.G.cart254.r.all-10');g.wait_for_function("!document.getElementById('debrief').hidden");t=ev('debrief.innerText.toUpperCase()');assert 'GOLD' in t and ev('__NS.S.stats.cart254')>=50 and fits('#debrief'),t;snap('corewon');ev('clearInterval(__c);clearInterval(__hold)')
    # the hero card
    press('#debrief [data-act=hub-arena]');ev("document.querySelector('#hub [data-tab=chronicle]').click()");g.wait_for_timeout(200);press('[data-card260]');g.wait_for_function("(()=>{const i=document.querySelector('#card260 img');return i&&i.naturalWidth===1200&&!document.querySelector('#card260 [data-c=save]').disabled})()");g.wait_for_timeout(200);snap('card');assert fits('#card260')
    if shots:
        import base64;open(f'{shots}/card.full.png','wb').write(base64.b64decode(ev("()=>{const i=document.querySelector('#card260 img'),c=document.createElement('canvas');c.width=1200;c.height=675;c.getContext('2d').drawImage(i,0,0);return c.toDataURL().split(',')[1]}")))
    press('#card260 [data-c=close]');assert not ev("document.querySelector('#card260').open")
    assert not err,err;print('PASS frontier');b.close()
