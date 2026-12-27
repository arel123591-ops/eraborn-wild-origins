#!/usr/bin/env python3
"""68.x surface maps. assets/tex_*.jpg -> assets/surf_*.webp (R,G = slope, B = height) and
assets/u_*.webp -> assets/u_*_h.webp (height only; the city already has normal maps).
Run once after changing a source photo: python3 tools/make_pbr_maps.py   (needs numpy, scipy, Pillow)"""
import glob, os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
A = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets')
CITY = ['asphalt', 'sidewalk', 'brick', 'plaster', 'concrete']
def height(p, n):
    im = np.asarray(Image.open(p).convert('RGB').resize((n, n), Image.LANCZOS), np.float32) / 255
    l = (im ** 2.2) @ np.array([.2126, .7152, .0722], np.float32)
    l = np.log(l + .02)                                   # shade ratio, so dark photos keep their relief
    g = lambda s: G(l, s, mode='wrap')
    h = .55 * (g(.7) - g(5)) + .8 * (g(3) - g(20)) + .45 * (g(10) - g(60))   # band-pass: drops baked large-scale light
    lo, hi = np.percentile(h, [1, 99])
    return np.clip((h - lo) / (hi - lo), 0, 1)
def main():
    for p in sorted(glob.glob(A + '/tex_*.jpg')):
        n = 1024; h = height(p, n); s = G(h, .8, mode='wrap')
        # texture v runs up while image rows run down, so +row slope is -v slope
        sx = (np.roll(s, -1, 1) - np.roll(s, 1, 1)) * .5; sy = (np.roll(s, -1, 0) - np.roll(s, 1, 0)) * .5
        k = .30 / max(1e-5, np.percentile(np.hypot(sx, sy), 90))  # same average steepness for every photo
        v = np.stack([-sx * k, sy * k], -1); v /= np.maximum(1, np.hypot(v[..., 0], v[..., 1]) / .95)[..., None]
        o = np.dstack([v * .5 + .5, h]); q = os.path.join(A, 'surf_' + os.path.basename(p)[4:-4] + '.webp')
        Image.fromarray((o * 255 + .5).astype('uint8')).save(q, quality=80, method=6); print(os.path.basename(q), os.path.getsize(q))
    for k in CITY:
        h = height(f'{A}/u_{k}.webp', 512); q = f'{A}/u_{k}_h.webp'
        Image.fromarray((h * 255 + .5).astype('uint8')).convert('RGB').save(q, quality=78, method=6); print(os.path.basename(q), os.path.getsize(q))
if __name__ == '__main__': sys.exit(main())
