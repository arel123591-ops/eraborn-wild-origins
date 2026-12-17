#!/usr/bin/env python3
"""Assemble source fragments into the original offline-compatible single HTML."""
from pathlib import Path
import re, argparse
ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/'src'
def expand(s):
    return re.sub(r'/\* @include ([\w./-]+) \*/\n?',lambda m:expand((SRC/m[1]).read_text()),s)
def build():
    return expand((SRC/'index.template.html').read_text()).replace('/* @game */',expand((SRC/'game.js').read_text()))
if __name__=='__main__':
    p=argparse.ArgumentParser(); p.add_argument('--check',action='store_true'); args=p.parse_args(); result=build(); target=ROOT/'index.html'
    if args.check:
        if target.read_text()!=result: raise SystemExit('Generated index.html differs; run tools/build_web.py')
        print('Build reproducibility OK')
    else: target.write_text(result)
