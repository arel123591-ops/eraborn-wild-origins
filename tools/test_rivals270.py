"""Browser test of 261 to 265 and 270 from above on a phone: perfect dodge, radio operator, payback, Arsenal Run, veteran star, challenge codes. Needs Playwright; set CHROMIUM if wanted."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys,threading,http.server
root=Path(__file__).resolve().parents[1];shots=sys.argv[1] if len(sys.argv)>1 else None
class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=str(root),**k)
    def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Quiet);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox']);g=b.new_page(viewport=dict(width=390,height=844),is_mobile=True,has_touch=True,bypass_csp=True);err=[]
    g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:200]) if m.type=='error' else None);g.add_init_script('window.__QA=true');g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('!!window.__T270');g.set_default_timeout(40000)
    ev=g.evaluate;press=lambda q:ev("q=>document.querySelector(q).click()",q);snap=lambda n:shots and g.screenshot(path=f'{shots}/{n}.png')
    fits=lambda q:ev("q=>{const e=document.querySelector(q);return [...e.querySelectorAll('*')].every(x=>{const r=x.getBoundingClientRect();return !r.width||r.right<=innerWidth+1&&r.left>=-1})}",q)
    ev("()=>{const s=__NS.S;s.seen.diffPick=1;for(let i=0;i<9;i++)s.seen['omr_pre'+i]=1;s.set.view='top';s.set.auto=false;s.unlocked=99;for(const m of __NS.M)s.cleared[m.id]=true}")
    go=lambda:(ev("()=>{__T240.start('m8')}"),g.wait_for_function("__T270.G.r240&&__T270.G.r240.n>=5&&__NS.mode==='play'"))
    go();i=ev('__T270.G.idx')
    assert ev('__T270.G.en.some(e=>e.role240)')
    clear="()=>{const q=__T270.G;q.P.hp=q.P.max=9999;q.r240.on=false;for(const e of q.en)if(!e.obj&&!e.boss)e.dead=true;q.bl.length=0}"
    # perfect dodge: a dash with nothing near is only a dash; with a shot on the way it is perfect, slow, and doubles one hit
    ev(clear);r=ev("""()=>{const T=__T270,q=T.G,P=q.P,o={};P.dashCd=0;P.dash=0;T.dash();o.plain=q.pdN261||0;P.dash=0;P.dashCd=0;q.bl.push({h:30,x:P.x+70,y:P.y,vx:-300,vy:0,dmg:5,f:false,life:3,r:6,col:'#f00'});T.dash();o.n=q.pdN261;o.s=T.scale();o.cd=P.dashCd;const e=T.mk('trooper',P.x+200,P.y,{});e.hp=e.max=100;T.hit(e,10,'darts');o.a=100-e.hp;const h=e.hp;T.hit(e,10,'darts');o.b=h-e.hp;return o}""");assert r['plain']==0 and r['n']==1 and r['s']<.5 and r['cd']<=.25 and abs(r['a']-2*r['b'])<.01,r
    snap('dodge');g.wait_for_function('__T270.scale()===1')
    # radio operator: cut off by a hit, then goes through, then the radio is ours
    ev(clear);ev("()=>{const T=__T270,q=T.G,P=q.P;let p=null;for(let k=0;k<40&&!p;k++){const a=k*.157;const e=T.mk('trooper',P.x+Math.cos(a)*240,P.y+Math.sin(a)*240,{});p=e}window.__e=p;p.hp=p.max=500;p.aggro=true;p.role240='radio';p.rd262={cd:0,t:0,hp:0}}")
    g.wait_for_function('__e.rd262.t>.8');snap('radio');ev("__T270.hit(__e,1,'darts')");g.wait_for_function('__e.rd262.t===0');assert ev('__NS.S.stats.cut262')==1
    ev('window.__old=new Set(__T270.G.en);__e.rd262.cd=0');g.wait_for_function('__T270.G.calls262===1');n=ev('__T270.G.en.filter(e=>!__old.has(e)).map(e=>[e.type,e.role240,e.aggro])');assert n.count(['trooper','',True])==2,n
    ev("__e.hp=.5;__T270.hit(__e,5,'darts')");assert ev('__T270.G.en.filter(e=>!e.dead&&e.mark192>__T270.G.t).length')>=2
    # payback
    ev(clear);ev("()=>{const T=__T270,q=T.G,P=q.P;q.wind253={on:false};const e=T.mk('trooper',P.x+150,P.y,{});e.role240='grenadier';e.stun=99;P.inv=0;P.dash=0;P.shield=0;P.hp=1;T.hurt(50,{x:e.x,y:e.y})}");g.wait_for_function("__NS.mode==='over'")
    t=ev("document.querySelector('.back263').innerText");assert 'grenadier' in t and fits('#debrief'),t;snap('back');go();s=ev('__NS.S.scrap');ev("()=>{const q=__T270.G,e=__T270.mk('trooper',q.P.x+200,q.P.y,{});e.role240='grenadier';e.hp=.1;__T270.hit(e,5,'darts')}");assert ev('__NS.S.stats.back263')==1 and ev('__NS.S.scrap')>=s+30
    # a win gives a code; the code opens the same mission with its rules
    ev("()=>{const q=__T270.G;q.t=100;__T270.end(true)}");c=ev("document.querySelector('.code270 b').textContent");assert len(c)==9 and fits('#debrief');snap('code');d=ev('c=>__T270.decode270(c)',c);assert d['i']==i and d['t']==100 and not d['vet'],d
    ev("()=>{document.querySelector('nav [data-enter=world]').click()}");g.wait_for_timeout(300);assert fits('.ch270');ev("()=>{document.querySelector('.ch270 input').value='AAAA-AAAA';document.querySelector('.ch270 button').click()}");assert 'not a code' in ev("document.querySelector('.chMsg').textContent")
    snap('challenge');ev("c=>{document.querySelector('.ch270 input').value=c.toLowerCase().replace('-',' ');document.querySelector('.ch270 button').click()}",c);g.wait_for_timeout(200);t=ev("document.querySelector('#brief').innerText");assert 'Challenge: finish in' in t,t
    # veteran on top of it: the star, the bonus, and the code is won
    press('[data-vet265]');assert ev("document.querySelector('[data-vet265]').getAttribute('aria-pressed')")=='true' and fits('#brief');snap('brief');press('#brief [data-start]');g.wait_for_function("__NS.mode==='play'&&__T270.G.vet265");assert ev('!!__T270.G.ch270&&!__T270.wind(__T270.G)')
    ev("()=>{const q=__T270.G;q.t=80;__T270.end(true)}");t=ev("document.querySelector('#debrief').innerText");assert 'Gold star 1' in t and 'Challenge won' in t,t;snap('won');assert ev('__NS.S.stats.beat270===1&&__T270.stars265()===1')
    ev("()=>{document.querySelector('nav [data-enter=world]').click()}");ev("()=>{const b=document.querySelector('[data-cont=na]');b&&b.click()}");g.wait_for_timeout(200);assert ev("__T270.worldTab().includes('star265')");snap('stars')
    # Arsenal Run: one weapon after the other
    ev('__T270.startArms264()');g.wait_for_function("__NS.mode==='play'&&__T270.G.arms264");g.wait_for_timeout(700);snap('arms');r=ev("""()=>{const T=__T270,q=T.G,P=q.P,o=[];P.hp=P.max=9999;T.sel('darts');o.push(P.weapon);for(let k=0;k<24;k++){const e=T.mk('trooper',P.x+300,P.y,{});e.hp=.1;T.hit(e,9,P.weapon);if(k%3===2)o.push(P.weapon)}return [o,q.arms264.won,q.arms264.i]}""");assert r[0][0]=='launcher' and r[0][:8]==ev('__T270.RIVAL2700.ARMS.LIST') and r[1] is True and r[2]==8,r
    g.wait_for_function("__NS.mode==='over'");t=ev("document.querySelector('#debrief').innerText");assert 'Gold' in t and fits('#debrief'),t;snap('armsend');ev("()=>document.querySelector('#debrief [data-act=hub-arena]').click()");g.wait_for_timeout(200);assert 'BEST' in ev("[...document.querySelectorAll('.arena-card')].find(c=>/arsenal run/i.test(c.innerText)).innerText").upper() and fits('.arena-card');snap('arena')
    assert not err,err
    print('PASS rivals',c)
