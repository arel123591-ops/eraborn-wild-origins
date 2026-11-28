#!/usr/bin/env python3
"""Sculpt the Great Sphinx of Giza as a signed-distance field (true proportions, metres), mesh it with marching
cubes, simplify, bake ambient occlusion + a region id per vertex, and write a compact binary for the game.

Axes: x = across the body, y = up, z = forward (the face looks toward +z). Floor at y = 0.
Real figures used: 73 m from paw tips to rump, 20 m high, 19 m wide at the rear haunches, face about 4.1 m wide,
front paws about 15 m long with the Dream Stele between them, nose missing, beard missing, nemes headcloth with
flaps and lappets, body strongly eroded in horizontal layers (Member II) above a lower base (Member I) that is
cased in restoration blocks, tail curled along the right haunch.

Usage: python3 sphinx_mesh.py OUT.bin  (then: base64 -w0 OUT.bin > assets/sphinx_mesh.txt) [--h 0.14] [--tris 42000] [--obj preview.obj]
"""
import sys, struct, argparse
import numpy as np
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
import fast_simplification

ap = argparse.ArgumentParser()
ap.add_argument('out'); ap.add_argument('--h', type=float, default=0.14); ap.add_argument('--tris', type=int, default=42000)
ap.add_argument('--obj')
a = ap.parse_args()
H = a.h
X0, X1, Y0, Y1, Z0, Z1 = -10.8, 10.8, -0.6, 20.6, -40.6, 35.0
xs = np.arange(X0, X1 + H, H, dtype=np.float32); ys = np.arange(Y0, Y1 + H, H, dtype=np.float32); zs = np.arange(Z0, Z1 + H, H, dtype=np.float32)
X, Y, Z = np.meshgrid(xs, ys, zs, indexing='ij')
print('grid', X.shape, X.size / 1e6, 'M voxels')
rng = np.random.default_rng(1820)

def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ell(c, r):
    px, py, pz = (X - c[0]) / r[0], (Y - c[1]) / r[1], (Z - c[2]) / r[2]
    k0 = np.sqrt(px * px + py * py + pz * pz)
    k1 = np.sqrt((px / r[0]) ** 2 + (py / r[1]) ** 2 + (pz / r[2]) ** 2) + 1e-6
    return k0 * (k0 - 1) / k1
def rbox(c, b, r):
    qx = np.abs(X - c[0]) - b[0] + r; qy = np.abs(Y - c[1]) - b[1] + r; qz = np.abs(Z - c[2]) - b[2] + r
    o = np.sqrt(np.maximum(qx, 0) ** 2 + np.maximum(qy, 0) ** 2 + np.maximum(qz, 0) ** 2)
    return o + np.minimum(np.maximum(qx, np.maximum(qy, qz)), 0) - r
def capsule(p0, p1, r):
    p0 = np.array(p0, np.float32); p1 = np.array(p1, np.float32); ba = p1 - p0
    pax, pay, paz = X - p0[0], Y - p0[1], Z - p0[2]
    h = np.clip((pax * ba[0] + pay * ba[1] + paz * ba[2]) / float(ba @ ba), 0, 1)
    return np.sqrt((pax - ba[0] * h) ** 2 + (pay - ba[1] * h) ** 2 + (paz - ba[2] * h) ** 2) - r
def poly_extrude(pts, z0, z1, r, mirror=False):
    """2-D polygon in the x-y plane, extruded between z0 and z1, rounded by r (Inigo Quilez sdPolygon)."""
    px = np.abs(X) if mirror else X; py = Y
    v = np.array(pts, np.float32); n = len(v)
    d = (px - v[0, 0]) ** 2 + (py - v[0, 1]) ** 2; s = np.ones_like(px)
    j = n - 1
    for i in range(n):
        e = v[j] - v[i]; wx = px - v[i, 0]; wy = py - v[i, 1]
        t = np.clip((wx * e[0] + wy * e[1]) / float(e @ e), 0, 1)
        bx = wx - e[0] * t; by = wy - e[1] * t
        d = np.minimum(d, bx * bx + by * by)
        c1 = py >= v[i, 1]; c2 = py < v[j, 1]; c3 = e[0] * wy > e[1] * wx
        flip = (c1 & c2 & c3) | (~c1 & ~c2 & ~c3)
        s = np.where(flip, -s, s); j = i
    d2 = s * np.sqrt(d)
    dz = np.maximum(z0 - Z, Z - z1)
    return np.sqrt(np.maximum(d2 + r, 0) ** 2 + np.maximum(dz + r, 0) ** 2) + np.minimum(np.maximum(d2 + r, dz + r), 0) - r

# ---------------- body: per-slice rounded section with profiles along z ----------------
zt = [-40.0, -39.0, -37.5, -35.0, -31.0, -27.0, -22.0, -14.0, -4.0, 4.0, 9.0, 12.5, 14.6]
tp = [2.0, 5.6, 8.4, 10.3, 11.4, 11.7, 11.3, 11.0, 11.2, 11.8, 12.4, 12.3, 10.8]
zw = [-40.0, -38.5, -35.0, -29.0, -22.0, -12.0, -2.0, 6.0, 11.0, 14.6]
wd = [4.0, 5.8, 6.9, 7.1, 6.6, 6.1, 6.2, 6.8, 6.9, 6.3]
top = np.interp(Z, zt, tp).astype(np.float32); hw = np.interp(Z, zw, wd).astype(np.float32)
rr = 3.2
qx = np.abs(X) - hw + rr; qy = np.abs(Y - (top - 3.0) / 2) - (top + 3.0) / 2 + rr
dsl = np.sqrt(np.maximum(qx, 0) ** 2 + np.maximum(qy, 0) ** 2) + np.minimum(np.maximum(qx, qy), 0) - rr
body = smax(dsl, Z - 14.3, 1.6)
body = smax(body, -39.6 - Z, 4.0)
# shoulder blades and the rise of the back behind the neck
body = smin(body, ell((0, 11.0, 8.0), (5.6, 1.8, 5.0)), 1.2)
# chest between the forelegs
body = smin(body, ell((0, 7.0, 13.2), (5.0, 5.4, 1.6)), 1.2)
# forelegs coming down from the shoulders
for s in (-1, 1):
    body = smin(body, ell((s * 6.0, 5.2, 10.6), (2.3, 5.0, 3.4)), 1.2)
    body = smin(body, ell((s * 6.3, 3.0, 6.4), (1.7, 2.6, 2.4)), 1.0)       # elbow
# haunches (widest point, 19 m) and the folded hind legs
for s in (-1, 1):
    body = smin(body, ell((s * 6.7, 5.3, -27.8), (2.9, 5.7, 8.6)), 1.6)
    body = smin(body, rbox((s * 8.1, 0.95, -15.5), (1.45, 1.25, 4.6), 0.8), 1.0)
    for t in (-0.9, 0, 0.9):
        body = smin(body, ell((s * 8.1 + t, 0.75, -10.9), (0.48, 0.75, 0.7)), 0.25)

# ---------------- erosion of the soft middle layers (Member II) ----------------
lay = []; y = 2.7
while y < 10.6:
    th = rng.uniform(0.45, 1.25); lay.append((y, y + th, rng.uniform(0.04, 0.36))); y += th
wav = 0.18 * np.sin(Z * 0.21 + X * 0.05) + 0.09 * np.sin(Z * 0.63 + 1.7) + 0.05 * np.sin(Z * 1.7 - X * 0.4)
yy = Y + wav
E = np.zeros_like(X)
for y0, y1, dep in lay:
    mid = (y0 + y1) / 2; half = (y1 - y0) / 2
    prof = np.clip(1 - np.abs(yy - mid) / half, 0, 1) ** 0.6
    E = np.maximum(E, prof * dep * (0.75 + 0.25 * np.sin(Z * 0.37 + dep * 9)))
fade = np.clip((Y - 2.5) / 0.6, 0, 1) * np.clip((11.0 - Y) / 0.8, 0, 1)
E *= fade * np.where(Z < 15.0, 1.0, 0.0)
body = body + E
# the neck (between Member II and the harder head layer) is eroded too
neck = ell((0, 12.4, 12.7), (2.9, 3.3, 2.7))
neck = neck + 0.16 * (0.5 + 0.5 * np.sin(Y * 6.2 + np.sin(Z * 0.9))) * np.clip((13.6 - Y) / 1.0, 0, 1)

# ---------------- front paws (restored masonry) with toes ----------------
paws = None
for s in (-1, 1):
    p = rbox((s * 4.6, 1.3, 23.1), (2.1, 1.4, 10.8), 0.85)
    p = smin(p, ell((s * 4.6, 2.1, 14.0), (2.2, 1.6, 2.6)), 0.8)            # wrist where the leg meets the paw
    for t in (-1.5, -0.5, 0.5, 1.5):
        p = smin(p, ell((s * 4.6 + t, 0.85, 33.4), (0.5, 0.85, 0.85)), 0.22)
    p = smax(p, -capsule((s * 4.6 - 1.0, 1.9, 34.8), (s * 4.6 - 1.0, 1.9, 31.9), 0.12), 0.05)
    p = smax(p, -capsule((s * 4.6, 1.9, 34.8), (s * 4.6, 1.9, 31.9), 0.12), 0.05)
    p = smax(p, -capsule((s * 4.6 + 1.0, 1.9, 34.8), (s * 4.6 + 1.0, 1.9, 31.9), 0.12), 0.05)
    paws = p if paws is None else np.minimum(paws, p)

# ---------------- tail curled along the right (-x) haunch ----------------
tpath = [(-4.6, 0.75, -39.4), (-7.3, 0.7, -37.6), (-9.1, 0.8, -34.3), (-9.85, 1.25, -30.4), (-10.0, 2.2, -27.0), (-9.75, 3.2, -24.4)]
tail = None
for i in range(len(tpath) - 1):
    c = capsule(tpath[i], tpath[i + 1], 0.48 + 0.12 * (i == len(tpath) - 2))
    tail = c if tail is None else np.minimum(tail, c)

# ---------------- head: face (Member III), nemes headcloth ----------------
zf = 16.1                                                                       # front plane of the face
face = rbox((0, 16.0, 14.5), (2.0, 2.3, 1.6), 0.7)
face = smin(face, ell((0, 14.15, zf - 0.55), (1.05, 0.62, 0.62)), 0.35)      # chin
for s in (-1, 1):
    face = smin(face, ell((s * 1.2, 15.9, zf - 0.75), (0.95, 1.05, 0.85)), 0.35)   # cheeks
face = smin(face, capsule((-1.55, 17.32, zf - 0.22), (1.55, 17.32, zf - 0.22), 0.24), 0.2)   # brow ridge
for s in (-1, 1):
    face = smax(face, -ell((s * 0.98, 16.8, zf + 0.04), (0.72, 0.4, 0.42)), 0.12)          # eye socket
    face = smin(face, ell((s * 0.98, 16.8, zf - 0.22), (0.5, 0.25, 0.18)), 0.06)           # eye
face = smin(face, rbox((0, 16.1, zf - 0.02), (0.3, 0.55, 0.12), 0.08), 0.18)             # what is left of the bridge of the nose (the nose itself is missing)
face = smin(face, ell((0, 15.45, zf - 0.08), (0.62, 0.22, 0.14)), 0.1)                    # chipped nostril base
face = smin(face, ell((0, 15.08, zf - 0.04), (1.08, 0.2, 0.26)), 0.1)                     # upper lip
face = smin(face, ell((0, 14.72, zf - 0.1), (0.92, 0.2, 0.26)), 0.1)                      # lower lip
face = smax(face, -capsule((-1.0, 14.9, zf + 0.12), (1.0, 14.9, zf + 0.12), 0.09), 0.04)  # mouth line
for s in (-1, 1):
    face = smin(face, ell((s * 2.2, 16.35, 13.75), (0.38, 0.9, 0.55)), 0.15)              # ears

nemes = ell((0, 17.95, 13.7), (2.5, 2.0, 2.55))                                          # rounded crown under the cloth (top ~19.95 m)
nemes = smax(nemes, Z - (zf - 0.05), 0.3)
nemes = smin(nemes, capsule((-2.2, 17.72, zf - 0.12), (2.2, 17.72, zf - 0.12), 0.2), 0.15)  # forehead band
wing = [(1.9, 19.1), (2.9, 18.7), (3.85, 17.3), (4.35, 15.4), (4.35, 13.9), (3.3, 13.3), (2.15, 14.0)]
nemes = smin(nemes, poly_extrude(wing, 11.9, 13.95, 0.3, mirror=True), 0.55)            # flaps behind the ears
lap = [(2.3, 14.4), (3.85, 14.3), (3.5, 10.5), (2.45, 10.7)]
nemes = smin(nemes, poly_extrude(lap, 14.05, 14.75, 0.12, mirror=True), 0.25)            # lappets on the chest
nemes = smin(nemes, ell((0, 15.6, 11.6), (2.3, 3.2, 1.6)), 0.6)                          # gathered cloth at the back of the neck
nemes = smax(nemes, -ell((0, 19.95, 13.6), (0.9, 0.35, 0.9)), 0.15)                      # the hollow on top of the head

head = np.minimum(face, nemes)
D = smin(body, neck, 1.3)
D = smin(D, head, 0.35)
D = smin(D, paws, 0.6)
D = smin(D, tail, 0.3)
D = np.maximum(D, -Y - 0.25)                     # the figure sits on (and is cut flush with) the floor
D = D.astype(np.float32)
del dsl, qx, qy, top, hw, E, wav, yy, fade

# region id per voxel: 0 body stone, 1 restoration casing, 2 face, 3 nemes, 4 paws (casing)
R = np.zeros(D.shape, np.uint8)
R[(Y < 2.75) & (Z < 14.6)] = 1
R[np.abs(paws - D) < 0.25] = 4
R[np.abs(face - D) < 0.3] = 2
R[np.abs(nemes - D) < 0.3] = 3

print('marching cubes')
v, f, nrm, _ = marching_cubes(D, 0.0, spacing=(H, H, H))
v[:, 0] += X0; v[:, 1] += Y0; v[:, 2] += Z0
keep = v[:, 1] > -0.1                            # drop the underside below the floor
fk = keep[f].all(1); f = f[fk]
print('raw', len(v), 'verts', len(f), 'tris')
vs, fs = fast_simplification.simplify(v.astype(np.float32), f.astype(np.int64), target_reduction=max(0.0, 1 - a.tris / len(f)))
used = np.unique(fs); remap = -np.ones(len(vs), np.int64); remap[used] = np.arange(len(used)); vs = vs[used]; fs = remap[fs]
print('simplified', len(vs), 'verts', len(fs), 'tris')

# vertex normals for the AO probe
vn = np.zeros_like(vs); tri = vs[fs]; fn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])
for k in range(3): np.add.at(vn, fs[:, k], fn)
vn /= np.linalg.norm(vn, axis=1, keepdims=True) + 1e-9
def sample(field, P):
    idx = np.stack([(P[:, 0] - X0) / H, (P[:, 1] - Y0) / H, (P[:, 2] - Z0) / H])
    return map_coordinates(field, idx, order=1, mode='nearest')
ao = np.zeros(len(vs), np.float32)
for i, step in enumerate((0.25, 0.55, 1.0, 1.7, 2.6)):
    d = sample(D, vs + vn * step)
    ao += (step - np.minimum(d, step)) / step * (0.5 ** i)
ao = np.clip(1 - ao * 0.55, 0.25, 1)
ao = np.where(vs[:, 1] < 0.35, ao * (0.75 + 0.25 * np.clip(vs[:, 1] / 0.35, 0, 1)), ao)   # contact shadow at the floor
reg = map_coordinates(R.astype(np.float32), np.stack([(vs[:, 0] - X0) / H, (vs[:, 1] - Y0) / H, (vs[:, 2] - Z0) / H]), order=0, mode='nearest').astype(np.uint8)

mn = vs.min(0); mx = vs.max(0); sc = (mx - mn) / 65535.0
q = np.round((vs - mn) / sc).astype(np.uint16)
nv, ni = len(vs), fs.size
assert nv < 65536
with open(a.out, 'wb') as fo:
    fo.write(b'SPHX'); fo.write(struct.pack('<II', nv, ni)); fo.write(struct.pack('<6f', *mn, *sc))
    fo.write(q.tobytes()); fo.write(np.round(ao * 255).astype(np.uint8).tobytes()); fo.write(reg.tobytes())
    if (nv * 6 + nv * 2) % 2: fo.write(b'\0')
    fo.write(fs.astype(np.uint16).tobytes())
print('wrote', a.out, nv, 'verts', ni // 3, 'tris', 'bbox', mn, mx)
if a.obj:
    with open(a.obj, 'w') as fo:
        for p, c in zip(vs, ao): fo.write('v %.3f %.3f %.3f %.3f %.3f %.3f\n' % (*p, c, c, c))
        for t in fs: fo.write('f %d %d %d\n' % tuple(t + 1))
