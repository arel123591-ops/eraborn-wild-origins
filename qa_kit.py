#!/usr/bin/env python3
"""ERABORN: Wild Origins QA kit: plays every mission with a bot in the 2D and 3D views, captures review screenshots,
and runs static security checks. Usage:
    python3 qa_kit.py --html eraborn.html --assets assets --out qa_out [--views top,fp] [--missions 0,1,2] [--shots]
Exit code 0 = all missions won with no page errors and no security findings; 1 otherwise.
Needs: python3, playwright (chromium). The game ships its fonts and three.js in assets/; the three.js CDN is only a fallback."""
import argparse, json, os, re, shutil, socket, subprocess, sys, threading, time, http.server, functools

BOT = """async (idx)=>{const N=__NS;N.S.set.resV21=1;N.S.set.res=0;const sleep=ms=>new Promise(r=>setTimeout(r,ms));if(N.M[idx].id==='m1'&&window.__LAB)__LAB.launch(idx);else N.start(idx);await sleep(400);let g=N.G;if(!g)return{idx,err:'noG'};
 let won=false,steps=0,issues=[];const T=60*200;
 for(;steps<T;steps++){const P=g.P;P.hp=P.max;P.inv=Math.max(P.inv||0,.5);
  if(g.lab)__LAB.bot(g);else if(steps%12===0&&g.winT<=0&&g.failT<=0){const pod=(g.pods||[]).find(p=>!p.got&&!p.secret);const cage=(g.cages||[]).find(c=>!c.rescued);const live=(g.en||[]).filter(e=>!e.dead&&!e.friend&&!e.ally);
   if(g.fv&&!g.fv.done)g.fv.us=5;
   const ob=window.__V75&&__V75.bot?__V75.bot(g):null;const go=(x,y)=>{P.x=x;P.y=y;if(g.omr)for(const v of g.omr.vips)if(v.free&&!v.held){v.x=x-30;v.y=y+20}};
   if(pod)go(pod.x,pod.y);else if(cage){cage.open=true;go(cage.x+20,cage.y)}else if(ob)go(ob.x,ob.y);else if(live.length&&steps%24===0){N.kill(live[0])}else if(g.ext){go(g.ext.x,g.ext.y)}}
  try{N.update(1/60)}catch(e){issues.push('EXC '+e.message);break}
  if(N.G!==g){if(g.lab&&N.G&&!N.G.lab){__LAB.botEnd();g=N.G;continue}break}if(isNaN(g.P.x)||isNaN(g.P.y))issues.push('NaN player');if(g.en.some(e=>isNaN(e.x)||isNaN(e.y)))issues.push('NaN enemy');
  if(g.winT>0)won=true;if(steps%90===0)await sleep(16);if(won&&N.mode!=='play')break}
 return{idx,kind:N.M[idx].kind,won,steps,issues:[...new Set(issues)].slice(0,4)}}"""

SEC_PATTERNS = [
    (r"sk-[A-Za-z0-9]{16,}", "OpenAI-style secret key"), (r"AKIA[0-9A-Z]{16}", "AWS access key"),
    (r"AIza[0-9A-Za-z_\-]{30,}", "Google API key"), (r"ghp_[A-Za-z0-9]{30,}", "GitHub token"),
    (r"xox[abpr]-[A-Za-z0-9-]{10,}", "Slack token"), (r"-----BEGIN [A-Z ]*PRIVATE KEY-----", "private key"),
    (r"\beval\s*\(", "eval()"), (r"new\s+Function\s*\(", "new Function()"), (r"document\.write\s*\(", "document.write"),
    (r"setTimeout\s*\(\s*['\"]", "string setTimeout"), (r"\.innerHTML\s*=\s*[^;]*location\.", "location -> innerHTML"),
    (r"https?://(?!cdn\.jsdelivr\.net/npm/three@0\.128\.0/|cdnjs\.cloudflare\.com/ajax/libs/three\.js/r128/)[A-Za-z0-9.-]+", "unexpected external origin"),
]

def security_scan(src):
    out = []
    for pat, name in SEC_PATTERNS:
        for m in re.finditer(pat, src):
            out.append({"issue": name, "at": m.start(), "snippet": src[max(0, m.start()-40):m.end()+40].replace("\n", " ")})
    # every dynamically loaded script must carry an SRI hash
    sri = re.search(r"const SRI=(\{.*?\});", src)
    urls = set(re.findall(r"v3Script\('([^']+)'\)", src))
    base = re.search(r"const V3URL='([^']+)'", src)
    if base:
        i = src.find("v3Script(V3URL+f)"); j = src.rfind("[", 0, i)
        urls |= {base.group(1)+f for f in re.findall(r"'([^']+\.js)'", src[j:i])}
        urls |= {base.group(1)+f for f in re.findall(r"v3Script\(V3URL\+'([^']+)'\)", src)}
    known = json.loads(sri.group(1)) if sri else {}
    for u in sorted(urls):
        if u not in known: out.append({"issue": "script without SRI", "snippet": u})
    if "function installCSP()" not in src or "object-src 'none'" not in src:
        out.append({"issue": "runtime CSP missing", "snippet": "installCSP"})
    if "'unsafe-eval'" in src:
        out.append({"issue": "unsafe-eval in CSP", "snippet": "'unsafe-eval'"})
    if "window.__NS=" in src and "if(window.__QA)window.__NS=" not in src:
        out.append({"issue": "QA hook exposed in production", "snippet": "window.__NS"})
    return out

def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--html", required=True); ap.add_argument("--assets", default="assets")
    ap.add_argument("--out", default="qa_out"); ap.add_argument("--views", default="top,fp"); ap.add_argument("--missions", default="")
    ap.add_argument("--slice", default="1/1", help="k/n: play every n-th mission starting at the k-th, so n jobs together play them all")
    ap.add_argument("--shots", action="store_true"); a = ap.parse_args()
    sk, sn = (int(x) for x in a.slice.split("/"))
    if not 1 <= sk <= sn: ap.error("--slice needs k/n with 1 <= k <= n")
    os.makedirs(a.out, exist_ok=True); src = open(a.html, encoding="utf-8").read()
    report = {"security": security_scan(src), "runs": {}, "page_errors": []}
    page = '<meta charset="utf-8"><script>window.__QA=1;window.__noAutoFx=true</script>' + re.sub(r'<link[^>]*fonts.googleapis[^>]*>', '', src)
    open(os.path.join(a.out, "qa.html"), "w", encoding="utf-8").write(page)
    if os.path.isdir(a.assets):
        dst = os.path.join(a.out, "assets")
        shutil.copytree(a.assets, dst, dirs_exist_ok=True)  # always refresh: a reused --out folder may hold old assets
    port = free_port(); H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=a.out)
    H.log_message = lambda *x: None
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", port), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
        for view in a.views.split(","):
            pg = b.new_page(viewport={"width": 1280, "height": 720}); errs = []
            pg.on("pageerror", lambda e: errs.append("PE " + str(e)[:200]))
            pg.on("console", lambda m: errs.append("CE " + m.text[:200]) if m.type == "error" else None)
            pg.goto(f"http://127.0.0.1:{port}/qa.html"); pg.wait_for_timeout(1200)
            pg.evaluate(f"__NS.S.set.view='{view}';__NS.S.set.flight=false")
            n = pg.evaluate("__NS.M.length"); idxs = [int(x) for x in a.missions.split(",")] if a.missions else range(n)
            idxs = list(idxs)[sk - 1::sn]
            if not idxs: raise SystemExit("no missions in this slice")
            res = []
            for i in idxs:
                e0 = len(errs)
                try: r = pg.evaluate(BOT, i)
                except Exception as ex: r = {"idx": i, "err": str(ex)[:200]}
                r["errs"] = errs[e0:][:3]; res.append(r); print(view, json.dumps(r), flush=True)
            report["runs"][view] = res; pg.close()
        # 3D hit test: shooting enemies in first person must never break rendering (v33 bug: tank flash left meshes without a material)
        pg = b.new_page(viewport={"width": 640, "height": 360}); herr = []
        pg.on("pageerror", lambda e: herr.append(str(e)[:160]))
        pg.goto(f"http://127.0.0.1:{port}/qa.html"); pg.wait_for_timeout(1200)
        hit3d = pg.evaluate("""async()=>{const N=__NS;N.S.set.view='fp';N.S.set.flight=false;N.S.set.resV21=1;N.S.set.res=0;const sl=ms=>new Promise(r=>setTimeout(r,ms));
          const fr=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const out=[];
          for(const mi of [1,0]){N.start(mi);const t0=performance.now();while(performance.now()-t0<60000){const ge=document.getElementById('v3gate');if(N.G&&N.G.v3&&(!ge||ge.hidden)&&N.G.t>0)break;await sl(250)}
            const g=N.G;const e0=N.ERRS.length;const tg=g.en.filter(e=>!e.dead&&!e.stat).slice(0,6);for(const e of tg)e.intro=0;
            for(let k=0;k<4;k++){for(const e of tg)if(!e.dead){N.hitEnemy(e,.2);}N.update(1/60);await fr();for(let i=0;i<8;i++)N.update(1/60);await fr()}
            out.push(...N.ERRS.slice(e0).filter(x=>/render|update|enemy/.test(x)))}return [...new Set(out)].slice(0,5)}""")
        print("HIT3D", json.dumps(hit3d + herr[:3]), flush=True); pg.close()
        if hit3d or herr:
            report["runs"].setdefault("robustness", []).append({"idx": -2, "won": False, "issues": ["3D hit test errors: " + json.dumps(hit3d + herr[:3])]})
        # robustness: a lost touch must never latch the move stick; a wedged / NaN player must recover
        ctx = b.new_context(viewport={"width": 844, "height": 390}, is_mobile=True, has_touch=True); pg = ctx.new_page()
        pg.goto(f"http://127.0.0.1:{port}/qa.html"); pg.wait_for_timeout(1200)
        pg.evaluate("__NS.S.set.view='top';__NS.start(1)"); pg.wait_for_timeout(2000)
        pg.evaluate("""()=>{const z=document.getElementById('stickZone');const r=z.getBoundingClientRect();window.__sx=r.left+r.width*.3;window.__sy=r.top+r.height*.6;
          window.__pe=(t,id,dx)=>z.dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:__sx+dx,clientY:__sy,bubbles:true,pointerType:'touch',isPrimary:true}));
          __pe('pointerdown',5,0);__pe('pointermove',5,-40)}"""); pg.wait_for_timeout(500)
        x0 = pg.evaluate("__NS.G.P.x"); pg.evaluate("()=>{__pe('pointerdown',9,0);__pe('pointermove',9,60)}"); pg.wait_for_timeout(1200)
        moved = pg.evaluate("__NS.G.P.x") - x0
        wedge = pg.evaluate("""()=>{const g=__NS.G,k=[...g.L.rocks].sort((a,b)=>b.cr-a.cr)[0];if(!k)return {inside:false,finite:true};g.P.x=k.x;g.P.y=k.y;for(let i=0;i<60;i++)__NS.update(1/60);
          const inside=g.L.rocks.some(q=>Math.hypot(q.x-g.P.x,q.y-g.P.y)<q.cr+g.P.r*.55);g.P.x=NaN;__NS.update(1/60);return {inside,finite:Number.isFinite(g.P.x)}}""")
        # iOS: Safari may cancel the pointer stream mid-drag (two-finger gestures); touch events must keep the stick alive
        pg.evaluate("__NS.start(0)"); pg.wait_for_timeout(1500)
        surv = pg.evaluate("""async()=>{const z=document.getElementById('stickZone');const r=z.getBoundingClientRect();const x=r.left+r.width*.3,y=r.top+r.height*.6;
          const T=(id,cx,cy)=>new Touch({identifier:id,target:z,clientX:cx,clientY:cy});const te=(t,id,cx,cy,end)=>z.dispatchEvent(new TouchEvent(t,{bubbles:true,cancelable:true,touches:end?[]:[T(id,cx,cy)],changedTouches:[T(id,cx,cy)]}));
          const pe=(t,id,cx,cy)=>z.dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:cx,clientY:cy,bubbles:true,pointerType:'touch',isPrimary:true}));const sl=ms=>new Promise(q=>setTimeout(q,ms));
          pe('pointerdown',21,x,y);te('touchstart',21,x,y);pe('pointermove',21,x+50,y);te('touchmove',21,x+50,y);await sl(200);
          pe('pointercancel',21,x+50,y);te('touchmove',21,x+52,y);const x0=__NS.G.P.x;await sl(900);const x1=__NS.G.P.x;
          te('touchend',21,x+52,y,true);await sl(700);const v=Math.hypot(__NS.G.P.vx,__NS.G.P.vy);return {alive:x1-x0,stopV:v}}""")
        ew = pg.evaluate("""()=>{const g=__NS.G,k=[...g.L.rocks].sort((a,b)=>b.cr-a.cr)[0],e=g.en.find(q=>!q.dead&&!q.stat);if(!k||!e)return true;e.x=k.x;e.y=k.y;
          for(let i=0;i<180;i++){e.x=k.x;e.y=k.y;if(i>170)break;__NS.update(1/60)}for(let i=0;i<150;i++)__NS.update(1/60);return !g.L.rocks.some(q=>Math.hypot(q.x-e.x,q.y-e.y)<q.cr+(e.r||12)*.5)||e.dead}""")
        # Ram Tank (mission 2): charges must travel — never a lunge-and-daze loop against a rock
        tank = pg.evaluate("""()=>{__NS.start(1);const g=__NS.G,b=g.boss;if(!b||b.type!=='hammer')return 0;let prev=b.st,t0=0,short=0,run=0;
          for(let i=0;i<60*90&&!b.dead;i++){g.P.hp=g.P.max;__NS.update(1/60);if(b.hp<b.max*.3)b.hp=b.max*.3;if(b.st!==prev){if(b.st==='charge')t0=i;if(prev==='wind'&&b.st==='dazed'){run++;short=Math.max(short,run)}else if(prev==='charge'){if(i-t0<12){run++;short=Math.max(short,run)}else run=0}prev=b.st}}return short}""")
        rob = {"tank_short_charge_run": tank, "enemy_wedge_freed": ew, "touch_takeover_px": round(moved), "wedge_freed": not wedge["inside"], "nan_recovered": wedge["finite"],
               "cancel_survived_px": round(surv["alive"]), "release_stops": surv["stopV"] < 30}
        report["robustness"] = rob; print("ROBUSTNESS", json.dumps(rob), flush=True); ctx.close()
        if rob["touch_takeover_px"] < 40 or not rob["wedge_freed"] or not rob["nan_recovered"] or rob["cancel_survived_px"] < 40 or not rob["release_stops"] or not rob["enemy_wedge_freed"] or rob["tank_short_charge_run"] >= 3:
            report["runs"].setdefault("robustness", []).append({"idx": -1, "won": False, "issues": ["robustness check failed: " + json.dumps(rob)]})
        if a.shots:
            pg = b.new_page(viewport={"width": 1280, "height": 720}); pg.goto(f"http://127.0.0.1:{port}/qa.html"); pg.wait_for_timeout(1200)
            pg.screenshot(path=os.path.join(a.out, "shot_menu.png"))
            for view, mi, name in (("fp", 0, "shot_fp"), ("tp", 1, "shot_tp_boss")):
                pg.evaluate(f"__NS.S.set.resV21=1;__NS.S.set.res=0;__NS.S.set.view='{view}';__NS.start({mi})"); pg.wait_for_timeout(30000)
                pg.screenshot(path=os.path.join(a.out, name + ".png"))
        b.close()
    srv.shutdown()
    bad = [r for v in report["runs"].values() for r in v if not r.get("won") or r.get("issues") or r.get("errs") or r.get("err")]
    report["summary"] = {"missions": sum(len(v) for v in report["runs"].values()), "failed": len(bad), "security_findings": len(report["security"])}
    json.dump(report, open(os.path.join(a.out, "report.json"), "w"), indent=1)
    print("SUMMARY", json.dumps(report["summary"]), flush=True)
    sys.exit(0 if not bad and not report["security"] else 1)

if __name__ == "__main__":
    main()
