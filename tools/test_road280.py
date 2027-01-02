"""Browser test of 271 to 275 and 280 from above on a phone: perfect reload, marksman, safe, One Bullet, skills, the Long Road. Needs Playwright; set CHROMIUM if wanted."""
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
    g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:err.append(m.text[:200]) if m.type=='error' else None);g.add_init_script('window.__QA=true');g.goto(f'http://127.0.0.1:{sv.server_port}/index.html');g.wait_for_function('!!window.__T280');g.set_default_timeout(40000)
    ev=g.evaluate;press=lambda q:ev("q=>document.querySelector(q).click()",q);snap=lambda n:shots and g.screenshot(path=f'{shots}/{n}.png')
    fits=lambda q:ev("q=>{const e=document.querySelector(q);return [...e.querySelectorAll('*')].every(x=>{const r=x.getBoundingClientRect();return !r.width||r.right<=innerWidth+1&&r.left>=-1})}",q)
    ev("()=>{const s=__NS.S;s.seen.diffPick=1;for(let i=0;i<9;i++)s.seen['omr_pre'+i]=1;s.set.view='top';s.set.auto=false;s.unlocked=99;for(const m of __NS.M)s.cleared[m.id]=true}")
    go=lambda:(ev("()=>{__T240.start('m8')}"),g.wait_for_function("__T280.G.r240&&__T280.G.r240.n>=5&&__NS.mode==='play'&&__T280.G.safe273!==undefined"))
    clear="()=>{const q=__T280.G;q.P.hp=q.P.max=9999;q.r240.on=false;for(const e of q.en)if(!e.obj&&!e.boss)e.dead=true;q.bl.length=0}"
    go();ev(clear)
    # a perfect reload: outside the field nothing, inside it is done at once and this magazine hits harder
    r=ev("""()=>{const T=__T280,q=T.G,P=q.P,o={};P.weapon='darts';P.mags.darts=2;P.res.darts=90;T.reload();o.t=P.reloadT;P.reloadT=o.t*.7;o.miss=T.press271(q);o.again=T.press271(q);P.reloadT=0;q.rl271=null;P.mags.darts=2;T.reload();P.reloadT=o.t*(1-.58);o.hit=T.press271(q);o.left=P.reloadT;return o}""");assert r['t']>0 and r['miss']=='miss' and r['again']=='' and r['hit']=='hit' and r['left']<.01,r
    g.wait_for_function("__T280.G.hot271&&!__T280.G.hot271.wait");r=ev("""()=>{const T=__T280,q=T.G,P=q.P,e=T.mk('trooper',P.x+200,P.y,{});e.hp=e.max=1000;T.hit(e,10,'darts');const a=1000-e.hp;q.hot271=null;T.hit(e,10,'darts');return [a,1000-a-e.hp,P.mags.darts]}""");assert abs(r[0]-1.2*r[1])<.01 and r[2]>2,r
    ev("()=>{const P=__T280.G.P;P.mags.darts=1;__T280.reload()}");g.wait_for_selector('#rel271:not([hidden])',state='attached');snap('reload')
    # marksman: a line, a hit breaks it; left alone it shoots where the line stood
    ev(clear);ev("""()=>{const T=__T280,q=T.G,P=q.P;let b=null;for(let k=0;k<60&&!b;k++){const a=k*.3,r=260+k*3,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(x<60||y<60||x>q.L.w-60||y>q.L.h-60)continue;const t=T.mk('trooper',x,y,{});t.hp=t.max=500;if(T.reach272(q,t,Math.atan2(P.y-y,P.x-x))>=r-25)b=t;else t.dead=true}b.role240='marksman';b.aggro=true;b.mk272={cd:0,t:0,hp:0,a:0};window.__e=b}""")
    g.wait_for_function('__e.mk272.t>.7');snap('marksman');ev("__T280.hit(__e,1,'darts')");g.wait_for_function('__e.mk272.t===0');assert ev('__NS.S.stats.aim272')==1
    ev('__e.mk272.cd=0;window.__s=0;__T280.G.bl.length=0');g.wait_for_function("__e.mk272.lock&&__e.mk272.t>1.5");snap('line');g.wait_for_function("__T280.G.bl.some(b=>!b.f&&b.dmg>5)||__T280.G.P.hp<9999")
    # safe: turn the dial three times
    ev(clear);r=ev("""()=>{const T=__T280,q=T.G,s=q.safe273;if(!s)return null;q.P.x=s.x+62;q.P.y=s.y;q.P.z=0;const o=[T.near273(q),T.kick()];for(const e of q.en)if(!e.obj)e.dead=true;s.t=s.at;o.push(s.open);return o}""");assert r==[True,True,True],r
    g.wait_for_selector('#dial273:not([hidden])',state='attached');snap('safe');n=ev('__NS.S.scrap');r=ev("""()=>{const T=__T280,q=T.G,s=q.safe273,o=[];s.t=s.at<.5?.95:.05;o.push(T.turn273(q));s.wait=0;for(let i=0;i<3;i++){s.t=s.at;o.push(T.turn273(q))}return o}""");assert r==['miss','click','click','open'],r
    assert ev('__NS.S.scrap')>n and ev('__NS.S.stats.file273')>0 and ev("__T280.fileHTML273().includes('1 of 12')")
    # skills in the Chronicle tab: two places
    ev("()=>{__T280.end(true)}");ev("()=>{const d=document.createElement('div');d.id='t280';d.style.cssText='position:fixed;inset:0;overflow:auto;z-index:99;background:#0b1418';d.innerHTML=__T280.skills275();document.body.appendChild(d)}");press('[data-sk275="2"]');press('[data-sk275="3"]');assert ev("document.querySelectorAll('[data-sk275][aria-pressed=true]').length")==2 and ev("document.querySelector('[data-sk275=\"4\"]').disabled") and fits('#t280');snap('skills');ev("()=>document.querySelector('#t280').remove()")
    go();assert ev('__T280.lev275(__T280.G,"coat")')==1 and ev('__T280.lev275(__T280.G,"boots")')==0
    # One Bullet
    ev('__T280.startOne274()');g.wait_for_function("__NS.mode==='play'&&__T280.G.one274");r=ev("""()=>{const T=__T280,q=T.G,P=q.P,o={b:P.mags.darts,hp:P.hp};const k=()=>{const e=T.mk('trooper',P.x+300,P.y,{});T.hit(e,1,'darts');return e.dead};P.mags.darts=0;o.k=k();o.b2=P.mags.darts;for(let i=0;i<9;i++)k();o.max=P.mags.darts;o.n=q.one274.n;P.pw=null;P.inv=0;P.dash=0;T.hurt(50,{x:0,y:0});o.h=P.hp;T.hurt(50,{x:0,y:0});o.h2=P.hp;return o}""");assert r['b']==1 and r['hp']==3 and r['k'] and r['b2']==1 and r['max']==3 and r['n']==10 and r['h']==2 and r['h2']==2,r
    g.wait_for_timeout(600);snap('one');ev("()=>{const T=__T280,P=T.G.P;for(let i=0;i<2;i++){P.inv=0;P.pw=null;T.hurt(9,{x:0,y:0})}}");g.wait_for_function("__NS.mode==='over'");assert 'Bronze' in ev("document.querySelector('#debrief').innerText") and fits('#debrief');snap('oneEnd')
    # the Long Road: four stops, the armour comes along, a gift each time
    assert 'Set out' in ev('__T280.arenaTab()');ev('__T280.begin280()');g.wait_for_timeout(300)
    for i in range(4):
        ev("()=>{const b=document.querySelector('#brief:not([hidden]) [data-start]');b&&b.click()}");g.wait_for_function(f"__NS.mode==='play'&&__T280.G.run280&&__T280.G.run280.i==={i}")
        if i==1:
            r=ev('[__T280.G.P.hp/__T280.G.P.max,__T280.lev275(__T280.G,window.__g)]');assert abs(r[0]-.8)<.03 and r[1]>=1,r
        ev("()=>{const q=__T280.G;q.t=50;q.P.hp=q.P.max*.5;__T280.end(true)}");t=ev("document.querySelector('.run280').innerText")
        if i<3:
            assert ev("document.querySelectorAll('[data-boon280]').length")==3 and fits('#debrief');i==0 and snap('gift');ev("()=>{const b=document.querySelector('[data-boon280]');window.__g=b.dataset.boon280;b.click()}");g.wait_for_timeout(300)
        else:assert 'all of it' in t,t;snap('road')
    assert ev('__NS.S.stats.road280')==4 and ev('__T280.RUN')is None
    # leaving the road: another mission is only that mission
    ev('__T280.begin280()');g.wait_for_timeout(200);go();assert ev('!__T280.G.run280&&!__T280.RUN')
    ev("()=>{document.querySelector('nav [data-enter=arena]')?.click()}")
    assert not err,err;b.close()
print('PASS 271-275, 280: perfect reload, marksman, safe, skills, One Bullet, the Long Road')
