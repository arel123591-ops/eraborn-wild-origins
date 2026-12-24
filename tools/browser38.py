from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(executable_path=__import__('shutil').which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 p=b.new_page(viewport=dict(width=940,height=560))
 p.on('pageerror',lambda e: print('ERROR',e,flush=True))
 p.goto('http://localhost:8399/',wait_until='domcontentloaded');p.wait_for_timeout(1500)
 p.screenshot(path='/tmp/title38.jpg')
 p.locator('#open380').click(timeout=5000)
 f=p.frame_locator('iframe');s=f.locator('select')
 s.wait_for(timeout=6000)
 for n in s.locator('option').evaluate_all('os=>os.map(o=>o.value)'):
  s.select_option(n)
  if n.endswith('mp4'):
   f.locator('video').evaluate('v=>new Promise((ok,bad)=>{if(v.readyState>=2)return ok();v.onloadeddata=ok;v.onerror=bad;setTimeout(bad,9000)})')
  else:
   f.locator('#play:enabled').wait_for(timeout=12000)
   assert f.locator('#play').is_enabled()
  print('PASS',n,flush=True)
  if n in ('hero.glb','walk.glb','counter.glb','rome.mp4','heroSkin.glb','bag.glb','gate.glb'):p.screenshot(path='/tmp/'+n+'.jpg')
 p.locator('#museum380 button').click();assert not p.locator('iframe').count()
 print('PASS close')
 b.close()
