#!/usr/bin/env python3
"""151.1: sculpts the first-person fist + forearm and the kicking boot as distance fields and writes assets/fp151.json.
Original work, no outside model. Needs numpy, scipy, scikit-image, fast-simplification.  python3 tools/sculpt_fists151.py
Frame of both parts: metres, -z forward (at the target), y up, right side (the left one is mirrored in the game).
Per vertex: position, colour (albedo x occlusion), and a material id: 0 leather, 1 armour, 2 cloth, 3 skin, 4 rubber."""
import base64, json, sys, numpy as np
from scipy import ndimage as ni
from skimage import measure
import fast_simplification as fs
rng = np.random.default_rng(151)

class Grid:
    def __init__(s, lo, hi, h):
        s.lo, s.h = np.array(lo), h
        n = np.ceil((np.array(hi) - s.lo) / h).astype(int) + 1
        s.x, s.y, s.z = np.meshgrid(*[s.lo[i] + h * np.arange(n[i]) for i in range(3)], indexing='ij', sparse=False)
        s.x, s.y, s.z = [a.astype(np.float32) for a in (s.x, s.y, s.z)]
    def cone(s, a, b, r1, r2, sq=None):          # tapered capsule, sq = squash of (x, y, z)
        a, b = np.array(a, float), np.array(b, float); q = np.ones(3) if sq is None else np.array(sq, float)
        d = (b - a) / q; L2 = d @ d
        px, py, pz = (s.x - a[0]) / q[0], (s.y - a[1]) / q[1], (s.z - a[2]) / q[2]
        t = np.clip((px * d[0] + py * d[1] + pz * d[2]) / L2, 0, 1)
        return (np.sqrt((px - t * d[0]) ** 2 + (py - t * d[1]) ** 2 + (pz - t * d[2]) ** 2) - (r1 + (r2 - r1) * t)) * q.min()
    def ell(s, c, r):
        r = np.array(r, float); k = np.sqrt(((s.x - c[0]) / r[0]) ** 2 + ((s.y - c[1]) / r[1]) ** 2 + ((s.z - c[2]) / r[2]) ** 2)
        return (k - 1) * r.min()
    def box(s, c, b, r):
        q = [np.abs(v - c[i]) - b[i] + r for i, v in enumerate((s.x, s.y, s.z))]
        return np.sqrt(sum(np.maximum(v, 0) ** 2 for v in q)) + np.minimum(np.maximum.reduce(q), 0) - r
    def noise(s, freq, seed):                    # smooth value noise, freq per metre (3 values)
        r = np.random.default_rng(seed).random((24, 24, 24)).astype(np.float32)
        return ni.map_coordinates(r, [(s.x * freq[0]) % 23, (s.y * freq[1]) % 23, (s.z * freq[2]) % 23], order=1, mode='wrap') * 2 - 1
def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def seam(d, at, w, depth): return depth * np.exp(-((at) / w) ** 2)

def polyline(g, pts):                            # distance to a chain of segments
    d = None
    for a, b in zip(pts, pts[1:]):
        q = g.cone(a, b, 0, 0); d = q if d is None else np.minimum(d, q)
    return d

def fist():
    g = Grid((-.082, -.092, -.128), (.075, .075, .36), .00115)
    mcp = [(-.0315, .0015, -.084), (-.0095, .0065, -.088), (.0125, .004, -.083), (.0325, -.0045, -.074)]
    L = [(.040, .025, .019), (.043, .028, .020), (.040, .026, .020), (.032, .020, .017)]; R = [.0138, .0142, .0136, .0122]
    fing = None; creases = []
    for i, (m, l, r) in enumerate(zip(mcp, L, R)):
        ang = 0; p = np.array(m, float); f = None
        for j, (len_, bend) in enumerate(zip(l, (78, 96, 62))):
            ang += np.radians(bend); q = p + len_ * np.array([(-.10, -.03, .05, .13)[i] * -.35, -np.sin(ang), -np.cos(ang)])
            c = g.cone(p, q, r * (1.0, .97, .9)[j], r * (.96, .91, .84)[j]); f = c if f is None else smin(f, c, .0028); p = q
        f = smin(f, g.ell((m[0], m[1] + .001, m[2] - .001), (r * 1.08, r * 1.02, r * 1.1)), .006)      # big knuckle
        fing = f if fing is None else smin(fing, f, .0012)
    # palm and back of the hand
    palm = None
    for i, m in enumerate(mcp):
        c = g.cone(((-.0165, -.004, .012, .021)[i], (-.004, 0, -.001, -.006)[i], -.004), m, .0165, R[i] * 1.02); palm = c if palm is None else smin(palm, c, .010)
    palm = smin(palm, g.ell((-.030, -.022, -.034), (.0185, .019, .032)), .012)                         # thumb muscle
    palm = smin(palm, g.ell((.028, -.022, -.030), (.0165, .018, .034)), .012)
    palm = smin(palm, g.ell((0, -.024, -.045), (.030, .015, .030)), .012)
    hand = smin(palm, fing, .005)
    th = [(-.030, -.020, -.030), (-.0465, -.031, -.056), (-.0375, -.0515, -.083), (-.011, -.0600, -.0905)]
    t = smin(smin(g.cone(th[0], th[1], .0168, .0146), g.cone(th[1], th[2], .0145, .0132), .004), g.cone(th[2], th[3], .0133, .0116), .003)
    hand = smin(hand, t, .0035)
    # tendons on the back
    for m in mcp: hand = smin(hand, g.cone((m[0] * .45, m[1] + .0105, -.014), (m[0], m[1] + .0095, m[2] + .012), .0026, .0034), .009)
    # forearm: a heavy, lean arm. z 0 wrist .. .36 past the elbow, off screen
    z = g.z
    prof = np.interp(z, [-.02, .0, .03, .07, .12, .17, .23, .30, .36], [.0275, .0268, .0285, .037, .0475, .0525, .0535, .052, .050])
    arm = (np.sqrt((g.x / 1.09) ** 2 + ((g.y + .004) / .90) ** 2) - prof) * .9
    arm = np.maximum(arm, -.02 - z)
    mus = [((-.010, .006, .03), (-.033, .012, .125), (-.027, .022, .27), .0125, .0265, .0250),           # brachioradialis
           ((.001, .008, .03), (-.004, .032, .135), (-.006, .031, .27), .0115, .0205, .0215),               # wrist extensors
           ((.009, .004, .03), (.022, .023, .130), (.020, .026, .27), .0120, .0195, .0215),                 # finger extensors
           ((.010, -.004, .03), (.036, -.003, .125), (.032, .002, .27), .0125, .0195, .0230),               # ulnar side
           ((-.006, -.008, .03), (-.018, -.027, .13), (-.014, -.028, .27), .0125, .0215, .0225),            # flexors
           ((.008, -.008, .03), (.019, -.025, .13), (.018, -.026, .27), .0125, .0205, .0215)]
    skinarm = arm + .0060
    for a, b, c, r1, r2, r3 in mus: skinarm = smin(skinarm, smin(g.cone(a, b, r1, r2), g.cone(b, c, r2, r3), .012), .0036)
    for a, b in (((.006, .024, .05), (.010, .034, .10)), ((-.007, .024, .05), (-.008, .036, .10))): skinarm = smin(skinarm, g.cone(a, b, .0030, .0034), .006)  # tendons
    # veins
    vein = np.minimum(polyline(g, [(-.016, .026, .055), (-.021, .034, .082), (-.017, .046, .108), (-.022, .049, .135), (-.016, .055, .165), (-.02, .056, .23)]),
                      np.minimum(polyline(g, [(.013, .027, .055), (.010, .040, .085), (.012, .046, .110), (-.004, .054, .140), (-.016, .055, .165)]), polyline(g, [(.012, .046, .110), (.024, .044, .14), (.030, .042, .20)])))
    # veins live on the surface: use distance across it only
    skinarm = skinarm - .0030 * np.exp(-(np.maximum(vein - .0050, 0) / .0022) ** 2) * ss(.05, .07, z); g.vein = vein
    glove = smin(hand, np.maximum(arm - .0012, z - .052), .010)
    base = glove.copy()
    # leather wrinkles: across the wrist and the back of the knuckles
    wr = g.noise((46, 60, 300), 1) * ss(-.045, -.005, z) * ss(.052, .03, z) + .7 * g.noise((150, 150, 210), 2) * ss(-.03, -.07, z)
    glove = glove + .0010 * wr
    fold = np.sin(z * 520 + 3.2 * g.noise((22, 22, 30), 3) * 2 + g.x * 60); glove += .0011 * np.clip(fold, 0, 1) ** 2 * ss(-.03, -.012, z) * ss(.018, .006, z)
    # seams: between back and sides, and along each finger
    side = np.abs(g.y - (-.006 + .10 * np.abs(g.x))); glove += .0013 * np.exp(-(side / .0011) ** 2) * ss(-.075, -.06, z) * ss(.0, -.012, z)
    # armour over the knuckles: one shell, cut into four bevelled plates, and a plate on the back
    kn = None; cut = None
    for i, m in enumerate(mcp):
        k = g.ell((m[0], m[1] + .0050, m[2] + .002), (R[i] * .92, R[i] * .98, .0175)); kn = k if kn is None else np.minimum(kn, k)
    shell = smax(ni.gaussian_filter(base, 1.2) - .0046, kn + .0002, .0016)
    fk = None
    for i, m in enumerate(mcp):                                                                          # finger guards on the first phalanx
        a = np.array((m[0], m[1] - .016, m[2] - .013)); k = g.box(a, (R[i] * .60, .0085, .010), .003); fk = k if fk is None else np.minimum(fk, k)
    guard = smax(base - .0026, fk, .0015)
    pl = np.maximum(np.maximum(np.abs(g.x + .001 - .10 * (z + .045)) - (.0215 - .22 * np.abs(z + .044)), np.abs(z + .043) - .0185), -(g.y))
    plate = smax(base - .0030 + .0012 * ss(.0035, .0, np.abs(pl + .0045)), pl, .0018)
    glove = np.minimum(glove, base + .0009 + 0 * z) if False else glove
    rim = np.abs(pl - .0022); glove += .0012 * np.exp(-(rim / .0010) ** 2) * (g.y > 0)                    # stitched border round the plate
    # wrist strap with a pull tab, and the cuff
    st = np.maximum(np.abs(z - .017) - .0105, 0); strap = smax(base - .0036 - .0004 * np.sin(z * 2600), np.abs(z - .017) - .0105, .0014)
    tab = smax(base - .0066, g.box((.008, .035, .017), (.0135, .02, .0088), .002), .0014)
    cuff = smax(np.abs(base - .0009) - .0016 + .0006 * np.sin(z * 900), np.abs(z - .046) - .0065, .0016)
    # rolled sleeve
    sl = .172; ang = np.arctan2(g.y, g.x)
    fo = g.noise((34, 34, 60), 5) * .0036 + .0034 * np.sin(z * 170 + 2.6 * np.sin(ang * 2 + 1) + 5 * g.noise((14, 14, 16), 6)) + .0014 * g.noise((120, 120, 160), 7)
    sleeve = np.maximum(np.minimum(skinarm, arm) - .0066 - fo * ss(sl, sl + .03, z), sl + .010 - z)
    roll = smax(np.abs(np.minimum(skinarm, arm) - .0072) - .0052 + .0013 * g.noise((60, 60, 220), 8), np.abs(z - (sl + .006) - .004 * np.sin(ang * 2)) - .013, .005)
    skin = np.maximum(skinarm, .040 - z)
    parts = [(glove, 0), (shell, 1), (guard, 1), (plate, 1), (strap, 2), (tab, 0), (cuff, 0), (skin, 3), (np.minimum(sleeve, roll), 2)]
    col = {0: (.030, .031, .034), 1: (.052, .055, .060), 2: (.036, .039, .044), 3: (.34, .195, .130)}
    def paint(P, mid, G):
        c = np.array([col[m] for m in mid]); sk = (mid == 3)
        v = np.exp(-(ni.map_coordinates(g.vein.astype(np.float32), ((P - G.lo) / G.h).T, order=1) / .0072) ** 2) * sk
        c = c * (1 - v[:, None] * np.array([.34, .16, .04])); n = ni.map_coordinates(rng.random((20, 20, 20)), ((P * 60) % 19).T, order=1) - .5
        c = c * (1 + (n * sk)[:, None] * np.array([.10, .22, .24])); return c
    return g, parts, paint, 24000

def boot():
    g = Grid((-.075, -.175, -.215), (.075, .12, .43), .0014); z, y, x = g.z, g.y, g.x
    # foot points up-forward in the game; here the sole faces -z (at the target), the toe is up (+y), the leg runs back (+z)
    u = y; # along the foot: heel -.14 .. toe .11
    w = np.interp(u, [-.16, -.12, -.06, 0, .05, .085, .112], [.030, .036, .034, .043, .048, .043, .025])
    h = np.interp(u, [-.16, -.10, -.04, .02, .07, .112], [.060, .085, .080, .058, .044, .030])
    foot = smax(np.abs(x + .004 * np.sin(u * 14)) - w, np.maximum(u - .114, -.158 - u), .026); foot = smax(foot, np.maximum(-.165 - z, z - (-.165 + h)), .022)
    calf = lambda k: (np.sqrt((x / 1.0) ** 2 + ((y + .098 - .10 * np.clip(z + .06, 0, 1) * 0) / 1.08) ** 2) - k)
    leg = calf(np.interp(z, [-.12, -.07, 0, .06, .14, .22, .30, .43], [.044, .043, .047, .053, .062, .066, .062, .060]))
    shaft = np.maximum(leg - .004, np.maximum(z - .075, -.13 - z)); up = smin(foot, shaft, .030); base = up.copy()
    up += .0012 * g.noise((70, 70, 90), 11) + .0016 * np.clip(np.sin(z * 260 + 3 * g.noise((20, 20, 24), 12)), 0, 1) ** 2 * ss(-.09, -.05, z) * ss(.03, -.02, z)
    cap = smax(base - .0026, .062 - u, .002); heelc = smax(base - .0024, np.maximum(u + .105, z + .085), .002)
    sole = smax(np.abs(x + .004 * np.sin(u * 14)) - w - .006, np.maximum(u - .121, -.166 - u), .024); lug = np.maximum(np.cos(u * 330) * .5 + .5, 0) * np.where(np.abs(x) > .010, 1, .25)
    sole = smax(sole, np.maximum(-.183 - z + .008 * (lug > .55) * 1.0 * (np.abs(u + .03) > .012), z + .153), .004); sole += .0012 * np.sin(z * 900) * (np.abs(z + .162) < .009)
    welt = smax(sole - .001, np.abs(z + .152) - .003, .002)
    # laces on the front (+y) of the shaft and the instep
    tongue = smax(base - .003, np.abs(x) - .017, .003); tongue = np.maximum(tongue, np.maximum(-(y + .055), u - .055))
    lace = None
    for i in range(9):
        zz = .062 - i * .0175; yy = -.098 + 1.08 * .0515 if zz > -.07 else None
        s1 = smax(np.abs(base - .0052) - .0022, np.abs(z - zz - .35 * x * (1 if i % 2 else -1)) - .0026, .0012); s1 = np.maximum(np.maximum(s1, np.abs(x) - .025), -(y + .058)); lace = s1 if lace is None else np.minimum(lace, s1)
    eye = None
    ang = np.arctan2(y + .098, x); fo = .0042 * np.sin(z * 120 + 2.4 * np.sin(ang * 2) + 5 * g.noise((12, 12, 14), 13)) + .004 * g.noise((30, 30, 44), 14) + .0013 * g.noise((120, 120, 120), 15)
    pant = np.maximum(leg - .0105 - fo * ss(.06, .1, z) , .066 - z); hem = smax(np.abs(leg - .009) - .006 + .0012 * g.noise((60, 60, 200), 16), np.abs(z - .068) - .011, .005)
    band = smax(leg - .0125, np.abs(z - .034) - .010, .002)
    parts = [(up, 0), (cap, 0), (heelc, 0), (sole, 4), (welt, 4), (tongue, 2), (lace, 2), (np.minimum(pant, hem), 2), (band, 1)]
    col = {0: (.034, .033, .033), 1: (.05, .052, .056), 2: (.040, .043, .047), 4: (.020, .020, .021)}
    return g, parts, lambda P, mid, G: np.array([col[m] for m in mid]), 13000

def mesh(g, parts, paint, tris):
    D = np.minimum.reduce([p for p, _ in parts]).astype(np.float32)
    V, F, _, _ = measure.marching_cubes(D, 0.); lab, _ = ni.label(D < 0); big = np.bincount(lab.ravel())[1:].argmax() + 1
    keep = ni.map_coordinates((ni.binary_dilation(lab == big, iterations=2)).astype(np.float32), V.T, order=0) > .5; F = F[keep[F].all(1)]
    for agg in (3, 5, 7, 9):
        if len(F) > tris * 1.05: V, F = fs.simplify(np.ascontiguousarray(V, np.float32), np.ascontiguousarray(F, np.int32), 1 - tris / len(F), agg=agg)
    u = np.unique(F); mp = np.full(len(V), -1); mp[u] = np.arange(len(u)); V = V[u]; F = mp[F]
    # shading comes from the fine field, not from the reduced triangles
    Ds = ni.gaussian_filter(D, .7); gr = [ni.sobel(Ds, i) for i in range(3)]; N = np.stack([ni.map_coordinates(q, V.T, order=1) for q in gr], 1); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    d = np.stack([ni.map_coordinates(p.astype(np.float32), V.T, order=1) for p, _ in parts], 1); mid = np.array([m for _, m in parts])[d.argmin(1)]
    occ = np.zeros(len(V))
    for s, w in ((2, .2), (4, .25), (8, .3), (15, .25)):                                                 # occlusion: how far the field really opens along the normal
        q = ni.map_coordinates(D, (V + N * s).T, order=1, mode='nearest') / g.h; occ += w * np.clip(q / s, 0, 1)
    P = V * g.h + g.lo; c = paint(P, mid, g)
    c = c * (1 + .16 * (rng.random((len(P), 1)) - .5)) * (.30 + .70 * occ[:, None] ** 1.3)
    # worn edges on leather and armour
    curv = ni.map_coordinates(ni.gaussian_filter(D, 2.6) - D, V.T, order=1) / g.h; e = np.clip((curv - .28) * 1.9, 0, 1)[:, None] * np.isin(mid, (0, 1))[:, None]; c = c * (1 + 1.5 * e)
    return P, N, np.clip(c, 0, 1), mid, F

out = {}
for name, fn in (('fist', fist), ('boot', boot)):
    g, parts, paint, tris = fn(); P, N, C, M, F = mesh(g, parts, paint, tris)
    lo, hi = P.min(0), P.max(0); b = lambda a: base64.b64encode(a.tobytes()).decode()
    out[name] = dict(lo=lo.round(5).tolist(), hi=hi.round(5).tolist(), n=len(P), p=b(np.round((P - lo) / (hi - lo) * 65535).astype('<u2')), nn=b(np.round(N * 127).astype('i1')),
                     c=b(np.concatenate([np.round(np.sqrt(C) * 255).astype('u1'), M[:, None].astype('u1')], 1)), i=b(F.astype('<u2')))
    assert len(P) < 65536; print(name, len(P), 'vertices', len(F), 'triangles', lo.round(3), hi.round(3))
json.dump(out, open(sys.argv[1] if len(sys.argv) > 1 else 'assets/fp151.json', 'w'), separators=(',', ':'))
