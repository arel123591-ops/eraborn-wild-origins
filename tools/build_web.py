#!/usr/bin/env python3
"""Build dist/: a standalone HTML page for the game plus its assets (models, textures, music, bundled fonts and three.js),
the privacy policy page, used by GitHub Pages and by the Capacitor app shell (iOS / Android)."""
import os, re, shutil
os.makedirs('dist', exist_ok=True)
src = open('index.html', encoding='utf-8').read()
# index.html is the published page, which may sit inside a host document skeleton: keep only the game itself
m = re.search(r'<body[^>]*>', src)
if src.lstrip().lower().startswith('<!doctype') and m:
    body = src[m.end():]
    k = body.rfind('</body>')
    body = body[:k] if k >= 0 else body
else:
    body = src
head = ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">'
        '<meta name="theme-color" content="#03111d"><title>ERABORN: Wild Origins</title></head><body>')
open('dist/index.html', 'w', encoding='utf-8').write(head + body + '</body></html>')
if os.path.exists('dist/assets'): shutil.rmtree('dist/assets')
shutil.copytree('assets', 'dist/assets')
for f in ('privacy.html',):
    if os.path.exists(f): shutil.copy(f, 'dist/' + f)
print('dist/ ready')
