import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
n1=s.count('NerfShark');n2=s.count('NERFSHARK')
s=s.replace('NerfShark','MerfShark').replace('NERFSHARK','MERFSHARK')
k0=s.index('<link rel="preconnect" href="https://fonts.googleapis.com">');old=s[k0:s.index('<style>',k0)]
ff=''.join("@font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;src:url(assets/fonts/%s-latin-%d-normal.woff2) format('woff2')}"%(fam,w,slug,w) for fam,slug,ws in [('Rajdhani','rajdhani',[500,600,700]),('Exo 2','exo-2',[400,500,600,700]),('Oxanium','oxanium',[500,600,700])] for w in ws)
s=s.replace(old,'<style>/* fonts bundled with the game (SIL Open Font License, assets/fonts/OFL.txt): works offline, no third-party requests */'+ff+'</style>\n',1)
i=s.index('function v3Script(src){');j=s.index('\n',i)
b=("function v3Script1(src,sri){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;if(sri){s.integrity=sri;s.crossOrigin='anonymous'}s.referrerPolicy='no-referrer';s.onload=res;s.onerror=()=>{s.remove();rej()};document.head.appendChild(s)})}\n"
 "/* the app ships three.js r128 in assets/vendor (byte-identical to the CDN files, same SRI hash), so it runs offline; the CDN is only a fallback */\n"
 "function v3Local(src){const m=/^https:\\/\\/(?:cdnjs\\.cloudflare\\.com\\/ajax\\/libs\\/three\\.js\\/r128\\/(three\\.min\\.js)|cdn\\.jsdelivr\\.net\\/npm\\/three@0\\.128\\.0\\/examples\\/js\\/([a-zA-Z]+\\/[A-Za-z]+\\.js))$/.exec(src);return m?'assets/vendor/three/'+(m[1]||m[2]):null}\n"
 "function v3Script(src){const loc=v3Local(src);return loc&&SRI[src]?v3Script1(loc,SRI[src]).catch(()=>v3Script1(src,SRI[src])):v3Script1(src,SRI[src])}")
s=s[:i]+b+s[j:]
open(p,'w',encoding='utf-8').write(s);print(n1,n2,'googleapis' in s)
# in-game privacy policy (Apple asks for an easy-to-find link inside the app); shown inline, no navigation away
s=open(p,encoding='utf-8').read()
POL=("ERABORN: Wild Origins - Privacy Policy (effective 22 November 2026)\n\n"
 "The game does not collect, store on a server, share or sell any personal data. There are no accounts, no ads, no analytics and no tracking.\n\n"
 "Saved on this device only: your progress and settings (missions, unlocks, in-game currency, control and graphics options). They never leave the device and are removed when you uninstall the game or clear its data.\n\n"
 "Network: the game works offline. Only if its packaged copy of the open-source three.js graphics library cannot load, it may download the same file from cdnjs.cloudflare.com or cdn.jsdelivr.net, which, like any web request, reveals your IP address and browser type to that network; nothing else is sent.\n\n"
 "No device permissions are requested (camera, microphone, location, contacts, photos or files). The game collects no personal information from anyone, including children.\n\n"
 "Questions: [SUPPORT EMAIL]. Full policy: privacy.html on the game's website.")
a="   <div class=\"card\"><h4>Reset progress</h4>"
card=("   <div class=\"card\"><h4>Privacy</h4><p>No accounts, ads, analytics or tracking. Your progress and settings are saved only on this device.</p><details class=\"plog\"><summary>Read the privacy policy</summary><pre>"
      +POL.replace('&','&amp;').replace('<','&lt;')+"</pre></details></div>\n")
assert s.count(a)==1;s=s.replace(a,card+a)
open(p,'w',encoding='utf-8').write(s);print('privacy card ok')
s=open(p,encoding='utf-8').read()
js=open('/home/claude/koko/v63_mobile.js',encoding='utf-8').read()
a="function v3QinHall(g,sc,B){"
assert s.count(a)==1;s=s.replace(a,js+"\n"+a)
open(p,'w',encoding='utf-8').write(s);print('merge ok')
s=open(p,encoding='utf-8').read()
for a,b in [("N=Math.round(area/(m.jungle.under||3800)*(S.set.hq===false?.45:1))","N=Math.round(area/(m.jungle.under||3800)*(S.set.hq===false?.45:MOB?.6:1))"),
            ("/(S.set.hq===false?22000:11000))","/(S.set.hq===false?22000:MOB?16500:11000))"),
            ("const step=.0165;let t=0;","const step=MOB?.025:.0165;let t=0;"),
            ("const NS=N*2,pos=[]","const NS=MOB?N*3/2:N*2,pos=[]")]:
    assert s.count(a)==1,a;s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s);print('mobile density ok')
s=open(p,encoding='utf-8').read()
a="sand.color.set(v3c('#a78e66'))";assert s.count(a)==1;s=s.replace(a,"sand.color.set(v3c('#8c7450'))")
open(p,'w',encoding='utf-8').write(s);print('sand ok')
s=open(p,encoding='utf-8').read()
for a,b in [("if(L.herd){V3.herd=L.herd.map(h=>{const o=v3Creature(h.k==='zebra'?'zebra':'wildebeest');sc.add(o);return o})}",
             "if(L.herd){V3.herd=L.herd.map((h,i)=>{if(MOB&&i%2)return null;const o=v3Creature(h.k==='zebra'?'zebra':'wildebeest');if(MOB)o.traverse(n=>{n.castShadow=false});sc.add(o);return o})}"),
            ("L.herd.forEach((h,i)=>{const o=V3.herd[i];const x=","L.herd.forEach((h,i)=>{const o=V3.herd[i];if(!o)return;const x=")]:
    assert s.count(a)==1,a[:60];s=s.replace(a,b)
open(p,'w',encoding='utf-8').write(s);print('herd ok')
