#!/usr/bin/env python3
"""v65: auto-rig a static character scan (one textured mesh, facing +z, left at +x) with the humanoid skeleton the game
retargets (Hips/Spine02/Spine01/Spine/neck/Head + Left/Right Shoulder/Arm/ForeArm/Hand + UpLeg/Leg/Foot/ToeBase), the same
bone names as tools/autorig_koko.py. Joint landmarks come from tools/scan_rigs.json (front-view x,y); depth is measured
from the mesh. Weights = inverse distance to bone segments with region masks (arms only outside the torso, legs only
near the leg, capes/wings behind the back ride the spine, tails ride the hips). The texture is resized to 2048 px.
usage: autorig_scan.py <key> <source.glb> <out.json>"""
import json, struct, sys, io
import numpy as np
np.seterr(all='ignore')  # numpy + macOS Accelerate reports spurious matmul warnings; data is checked with isfinite below
from PIL import Image

key, src, dst = sys.argv[1], sys.argv[2], sys.argv[3]
CFG = json.load(open(__file__.rsplit('/', 1)[0] + '/scan_rigs.json'))[key]
b = open(src, 'rb').read(); l = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + l]); OLD = b[20 + l + 8:]

def acc(i):
    a = J['accessors'][i]; bv = J['bufferViews'][a['bufferView']]; n = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]
    dt = {5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}[a['componentType']]; o = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    arr = np.frombuffer(OLD[o:o + a['count'] * n * np.dtype(dt).itemsize], dtype=dt)
    return arr.reshape(-1, n) if n > 1 else arr

pr = J['meshes'][0]['primitives'][0]
P = acc(pr['attributes']['POSITION']).astype(np.float64)
N = acc(pr['attributes']['NORMAL']).astype(np.float64) if 'NORMAL' in pr['attributes'] else None
UV = acc(pr['attributes']['TEXCOORD_0']).astype('<f4')
IDX = acc(pr['indices']).astype('<u4') if 'indices' in pr else np.arange(len(P), dtype='<u4')
# node transform of the mesh (some exports carry a root matrix/rotation)
mesh_node = next(n for n in J['nodes'] if n.get('mesh') == 0)
if 'matrix' in mesh_node or 'rotation' in mesh_node or 'scale' in mesh_node or 'translation' in mesh_node:
    M = np.eye(4)
    if 'matrix' in mesh_node: M = np.array(mesh_node['matrix']).reshape(4, 4).T
    else:
        t = mesh_node.get('translation', [0, 0, 0]); s = mesh_node.get('scale', [1, 1, 1]); x, y, z, w = mesh_node.get('rotation', [0, 0, 0, 1])
        R = np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
        M[:3, :3] = R * np.array(s); M[:3, 3] = t
    P = P @ M[:3, :3].T + M[:3, 3]
    if N is not None: N = N @ np.linalg.inv(M[:3, :3])
if N is None:
    N = np.zeros_like(P); tri = IDX.reshape(-1, 3); fn = np.cross(P[tri[:, 1]] - P[tri[:, 0]], P[tri[:, 2]] - P[tri[:, 0]])
    for k in range(3): np.add.at(N, tri[:, k], fn)
N /= np.maximum(1e-9, np.linalg.norm(N, axis=1, keepdims=True))
assert np.isfinite(P).all() and np.isfinite(N).all(), 'non-finite vertex data'
x, y, z = P.T

# ---- joints: x,y from the config, z = median depth of the mesh around that point (front projection) ----
def depth(px, py, r=0.035):
    for rr in (r, r * 2, r * 4):
        m = (np.abs(x - px) < rr) & (np.abs(y - py) < rr)
        if m.sum() >= 6: return float((z[m].min() + z[m].max()) / 2)
    return 0.0
JP = {}
for k, v in CFG.items():
    if isinstance(v, list): JP[k] = np.array([v[0], v[1], v[2] if len(v) > 2 else depth(v[0], v[1])])
# the spine runs through the middle of the torso slices (or a fixed depth when a cape / coat tail would drag it back)
for k in ('Hips', 'Spine02', 'Spine01', 'Spine', 'neck', 'Head', 'head_end'):
    if len(CFG[k]) < 3: JP[k][2] = depth(JP[k][0], JP[k][1], .06)
    if 'spineZ' in CFG and k in ('Hips', 'Spine02', 'Spine01', 'Spine', 'neck'): JP[k][2] = CFG['spineZ']
    if 'headZ' in CFG and k in ('Head', 'head_end'): JP[k][2] = CFG['headZ']
for s in ('Left', 'Right'):
    f = JP[s + 'Foot'].copy(); sole = (np.abs(x - f[0]) < .09) & (y < f[1] - .03) & (np.abs(z - f[2]) < .3)
    zt = f[2] + .15 if len(CFG[s + 'Foot']) > 2 or sole.sum() <= 6 else float(np.percentile(z[sole], 92))
    JP[s + 'ToeBase'] = np.array([f[0], y.min() + .05, (f[2] + zt) / 2 + .02]); JP[s + 'ToeEnd'] = np.array([f[0], y.min() + .03, zt])
JP['headfront'] = JP['Head'] + np.array([0, .05, .12])

parent = {'Hips': None, 'Spine02': 'Hips', 'Spine01': 'Spine02', 'Spine': 'Spine01', 'neck': 'Spine', 'Head': 'neck', 'head_end': 'Head', 'headfront': 'Head'}
for s in ('Left', 'Right'):
    parent.update({s+'Shoulder': 'Spine', s+'Arm': s+'Shoulder', s+'ForeArm': s+'Arm', s+'Hand': s+'ForeArm', s+'UpLeg': 'Hips', s+'Leg': s+'UpLeg', s+'Foot': s+'Leg', s+'ToeBase': s+'Foot'})
joints = list(parent.keys())
seg = {'Hips': ('Hips', 'Spine02'), 'Spine02': ('Spine02', 'Spine01'), 'Spine01': ('Spine01', 'Spine'), 'Spine': ('Spine', 'neck'), 'neck': ('neck', 'Head'), 'Head': ('Head', 'head_end')}
for s in ('Left', 'Right'):
    seg.update({s+'Shoulder': (s+'Shoulder', s+'Arm'), s+'Arm': (s+'Arm', s+'ForeArm'), s+'ForeArm': (s+'ForeArm', s+'Hand'), s+'Hand': (s+'Hand', s+'HandEnd'),
                s+'UpLeg': (s+'UpLeg', s+'Leg'), s+'Leg': (s+'Leg', s+'Foot'), s+'Foot': (s+'Foot', s+'ToeBase'), s+'ToeBase': (s+'ToeBase', s+'ToeEnd')})
bones = list(seg.keys())

def segd(bn):
    a, c = JP[seg[bn][0]], JP[seg[bn][1]]; ab = c - a; t = np.clip(((P - a) @ ab) / (ab @ ab), 0, 1); return np.linalg.norm(P - (a + t[:, None] * ab), axis=1)
SD = {bn: segd(bn) for bn in bones}
torsoZ = JP['Spine01'][2]; hipY = JP['Hips'][1]; neckY = JP['neck'][1]; spY = JP['Spine01'][1]
behind = z < torsoZ - .07                         # capes, wings, long coat tails
D = np.full((len(P), len(bones)), np.inf)
for k, bn in enumerate(bones):
    d = SD[bn].copy(); side = 1 if bn.startswith('Left') else -1 if bn.startswith('Right') else 0
    if any(q in bn for q in ('Arm', 'Hand')):
        sn = 'Left' if side > 0 else 'Right'; ax = abs(JP[sn + 'Arm'][0])
        near = np.minimum(SD[sn + 'ForeArm'], SD[sn + 'Hand'])
        ok = ((side * x > ax * .8) | (near < .05)) & ~(behind & (y > spY) & (near > .06))
    elif 'Shoulder' in bn: ok = (side * x > .02) & (y > spY - .02) & ~behind
    elif any(q in bn for q in ('UpLeg', 'Leg', 'Foot', 'Toe')): ok = (y < hipY + .03) & (side * x > -.03) & (d < .12)
    elif bn in ('neck', 'Head'): ok = y > neckY - .03
    else: ok = np.ones(len(P), bool)
    d[~ok] = np.inf; D[:, k] = d
t = CFG.get('tail')
if t:
    tail = (y < t.get('ymax', 1)) & (x < t.get('xmax', 9)) & (y > hipY - .7)
    if 'behind' in t: tail &= z < torsoZ - t['behind']
    D[tail] = np.inf; D[tail, bones.index('Hips')] = 0.0
else: tail = np.zeros(len(P), bool)
bad = ~np.isfinite(D).any(1); D[bad, bones.index('Hips')] = 0.05
W = 1.0 / np.power(D + 0.006, 4); W[~np.isfinite(D)] = 0
idx = np.argsort(-W, axis=1)[:, :4]; w = np.take_along_axis(W, idx, 1); w /= w.sum(1, keepdims=True); w[w < 0.02] = 0; w /= w.sum(1, keepdims=True)
JI = np.array([joints.index(bones[i]) for i in range(len(bones))])[idx].astype(np.uint8)
print(key, 'verts', len(P), 'tail', int(tail.sum()), 'behind', int(behind.sum()), 'fallback', int(bad.sum()))

# ---- place on the ground, hips over the origin ----
off = np.array([-JP['Hips'][0], -y.min(), -JP['Hips'][2]])
P2 = (P + off).astype('<f4'); N2 = N.astype('<f4'); JW = {k: v + off for k, v in JP.items()}

# ---- texture: keep one material, resize the base colour map to 2048 ----
mat = J['materials'][pr.get('material', 0)]; ti = mat['pbrMetallicRoughness']['baseColorTexture']['index']; img = J['images'][J['textures'][ti]['source']]
bv = J['bufferViews'][img['bufferView']]; raw = OLD[bv.get('byteOffset', 0):bv.get('byteOffset', 0) + bv['byteLength']]
im = Image.open(io.BytesIO(raw)).convert('RGB')
if max(im.size) > 2048: im = im.resize((2048, 2048), Image.LANCZOS)
jb = io.BytesIO(); im.save(jb, 'JPEG', quality=86, optimize=True); JPG = jb.getvalue()
pbr = mat['pbrMetallicRoughness']; pbr['metallicFactor'] = 0.0; pbr['roughnessFactor'] = 0.82; pbr.pop('baseColorFactor', None)

BIN = bytearray(); OUT = {'asset': {'version': '2.0', 'generator': 'eraborn autorig_scan'}, 'bufferViews': [], 'accessors': []}
def add(data, target=None):
    while len(BIN) % 4: BIN.append(0)
    o = len(BIN); BIN.extend(data); v = {'buffer': 0, 'byteOffset': o, 'byteLength': len(data)}
    if target: v['target'] = target
    OUT['bufferViews'].append(v); return len(OUT['bufferViews']) - 1
def accessor(arr, ctype, typ, target=None, mm=False):
    v = add(np.ascontiguousarray(arr).tobytes(), target); a = {'bufferView': v, 'componentType': ctype, 'count': int(arr.shape[0]), 'type': typ}
    if mm: a['min'] = arr.min(0).tolist(); a['max'] = arr.max(0).tolist()
    OUT['accessors'].append(a); return len(OUT['accessors']) - 1
attrs = {'POSITION': accessor(P2, 5126, 'VEC3', 34962, True), 'NORMAL': accessor(N2, 5126, 'VEC3', 34962), 'TEXCOORD_0': accessor(UV, 5126, 'VEC2', 34962),
         'JOINTS_0': accessor(JI, 5121, 'VEC4', 34962), 'WEIGHTS_0': accessor(w.astype('<f4'), 5126, 'VEC4', 34962)}
ind = accessor(IDX.astype('<u4'), 5125, 'SCALAR', 34963)
imv = add(JPG)
OUT['images'] = [{'bufferView': imv, 'mimeType': 'image/jpeg'}]; OUT['samplers'] = [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 10497, 'wrapT': 10497}]
OUT['textures'] = [{'source': 0, 'sampler': 0}]; pbr['baseColorTexture'] = {'index': 0}
OUT['materials'] = [{'name': key, 'pbrMetallicRoughness': pbr}]
OUT['meshes'] = [{'name': key, 'primitives': [{'attributes': attrs, 'indices': ind, 'material': 0}]}]
nodes = [{'name': key, 'mesh': 0, 'skin': 0}]; nid = {}
for jn in joints: nid[jn] = len(nodes); nodes.append({'name': jn})
for jn in joints:
    p = parent[jn]; tr = JW[jn] - (JW[p] if p else 0); nodes[nid[jn]]['translation'] = [float(v) for v in tr]
    if p: nodes[nid[p]].setdefault('children', []).append(nid[jn])
ibm = []
for jn in joints: m = np.eye(4); m[:3, 3] = -JW[jn]; ibm.append(m.T.reshape(-1))
OUT['nodes'] = nodes; OUT['scenes'] = [{'nodes': [0, nid['Hips']]}]; OUT['scene'] = 0
OUT['skins'] = [{'name': key, 'joints': [nid[j] for j in joints], 'skeleton': nid['Hips'], 'inverseBindMatrices': accessor(np.array(ibm, '<f4'), 5126, 'MAT4')}]
while len(BIN) % 4: BIN.append(0)
OUT['buffers'] = [{'byteLength': len(BIN)}]
js = json.dumps(OUT, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4)
out = struct.pack('<4sII', b'glTF', 2, 12 + 8 + len(js) + 8 + len(BIN)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(BIN), b'BIN\x00') + bytes(BIN)
open(dst, 'wb').write(out)
print('wrote', dst, len(out), 'bytes; joints', {k: [round(float(c), 3) for c in JW[k]] for k in ('Hips', 'Head', 'LeftHand', 'RightHand', 'LeftFoot', 'RightFoot')})
json.dump({k: [float(c) for c in (JP[k])] for k in JP}, open(dst + '.joints', 'w'))
