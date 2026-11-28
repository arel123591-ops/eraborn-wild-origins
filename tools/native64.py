import json, os, sys, threading, http.server, functools, socket, shutil
src=open('/home/claude/repo/index.html',encoding='utf-8').read()
out='/tmp/claude-0/-home-claude/b4b3f180-305c-5e6f-b80f-a1c0e08e5b2a/scratchpad/nat'; os.makedirs(out,exist_ok=True)
fake='''<script>window.__QA=1;window.__noAutoFx=true;(function(){const L={};const back=[];const store=JSON.parse(sessionStorage.getItem('fakePrefs')||'{}');
window.__fake={store,back,min:0,sets:0};
window.Capacitor={isNativePlatform:()=>true,getPlatform:()=>'android',
 nativePromise:(pl,m,o)=>{if(pl==='Preferences'&&m==='set'){store[o.key]=o.value;__fake.sets++;sessionStorage.setItem('fakePrefs',JSON.stringify(store));return Promise.resolve()}
  if(pl==='Preferences'&&m==='get')return Promise.resolve({value:store[o.key]??null});if(pl==='App'&&m==='minimizeApp'){__fake.min++;return Promise.resolve()}return Promise.resolve()},
 addListener:(pl,n,f)=>{if(pl==='App')(L[n]=L[n]||[]).push(f);return {remove(){}}}};
window.__fire=n=>(L[n]||[]).forEach(f=>f())})()</script>'''
open(out+'/qa.html','w',encoding='utf-8').write('<meta charset="utf-8">'+fake+src)
if not os.path.exists(out+'/assets'): os.symlink('/home/claude/repo/assets',out+'/assets')
s=socket.socket();s.bind(('127.0.0.1',0));port=s.getsockname()[1];s.close()
import sys
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory=out);H.log_message=lambda *a:None
srv=http.server.ThreadingHTTPServer(('127.0.0.1',port),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
from playwright.sync_api import sync_playwright
R={}
with sync_playwright() as p:
  b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"]);pg=b.new_page(viewport={'width':900,'height':500});errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
  url=f'http://127.0.0.1:{port}/qa.html';pg.goto(url);pg.wait_for_timeout(2500)
  R['native']=pg.evaluate("!!window.__NATIVE&&!!__NATIVE.prefs&&!!__NATIVE.app")
  pg.evaluate("__NS.S.scrap=4321;__NATIVE_T.persist()");pg.wait_for_timeout(200)
  # call persist through game: use a known path
  pg.wait_for_timeout(900)
  R['mirrored']=pg.evaluate("()=>{const v=__fake.store['nerfshark-deepstrike-v1'];return !!v&&v===localStorage.getItem('nerfshark-deepstrike-v1')}")
  R['scrap_in_prefs']=pg.evaluate("()=>{try{return JSON.parse(__fake.store['nerfshark-deepstrike-v1']).scrap}catch(e){return null}}")
  # wipe localStorage (iOS purge) and reload: must restore from prefs
  pg.evaluate("localStorage.removeItem('nerfshark-deepstrike-v1');sessionStorage.removeItem('ebRestored')")
  pg.reload();pg.wait_for_timeout(4500)
  R['restored_scrap']=pg.evaluate("__NS.S.scrap")
  R['restored_ls']=pg.evaluate("!!localStorage.getItem('nerfshark-deepstrike-v1')")
  # back button flow
  seq=[]
  pg.evaluate("__NS.start(0)");pg.wait_for_timeout(2500)
  st=lambda: pg.evaluate("()=>{const v=id=>{const e=document.querySelector(id);return !!e&&!e.hidden};return __NS.mode+'|'+['#title','#hub','#brief','#pause','#debrief','#cut'].filter(v).join(',')}")
  seq.append(st())
  for i in range(6):
    pg.evaluate("__fire('backButton')");pg.wait_for_timeout(700);seq.append(st())
  pg.evaluate("__NATIVE_T.goHub()");pg.wait_for_timeout(800);seq.append('HUB:'+st())
  for i in range(2):
    pg.evaluate("__fire('backButton')");pg.wait_for_timeout(900);seq.append(st())
  R['back_seq']=seq;R['minimized']=pg.evaluate("__fake.min")
  R['errors']=errs[:5]
  b.close()
srv.shutdown();print(json.dumps(R,indent=1))
