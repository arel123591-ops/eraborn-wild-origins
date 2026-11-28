#!/usr/bin/env python3
"""Convert a GLB into the game's asset format: glTF JSON with the geometry buffer embedded as base64
and textures as separate compressed JPEGs (assets/<name>.jpg, <name>_n.jpg). Usage: glb2json.py in.glb outdir name [texsize]"""
import sys,json,struct,base64,io,os
from PIL import Image
src,out,name=sys.argv[1],sys.argv[2],sys.argv[3];TS=int(sys.argv[4]) if len(sys.argv)>4 else 1024
b=open(src,'rb').read();assert b[:4]==b'glTF'
off=12;J=None;BIN=None
while off<len(b):
    ln,typ=struct.unpack('<I4s',b[off:off+8]);ch=b[off+8:off+8+ln];off+=8+ln
    if typ==b'JSON':J=json.loads(ch)
    elif typ==b'BIN\x00':BIN=ch
imgBV={im['bufferView'] for im in J.get('images',[]) if 'bufferView' in im}
# drop vertex tangents (three.js derives them in the shader) to keep the download small
for me in J['meshes']:
    for pr in me['primitives']:
        t=pr['attributes'].pop('TANGENT',None)
        if t is not None:imgBV.add(J['accessors'][t]['bufferView'])
# textures: map image index -> role by material usage
role={}
for m in J.get('materials',[]):
    pb=m.get('pbrMetallicRoughness',{})
    if 'baseColorTexture' in pb:role[J['textures'][pb['baseColorTexture']['index']]['source']]='base'
    if 'normalTexture' in m:role[J['textures'][m['normalTexture']['index']]['source']]='n'
    if 'metallicRoughnessTexture' in pb:role[J['textures'][pb['metallicRoughnessTexture']['index']]['source']]='mr'
newImages=[];keepTex={}
for i,im in enumerate(J.get('images',[])):
    r=role.get(i)
    if r not in('base','n','mr'):continue
    bv=J['bufferViews'][im['bufferView']];data=BIN[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']]
    pic=Image.open(io.BytesIO(data)).convert('RGB');sz=TS if r!='mr' else TS//2;pic=pic.resize((sz,sz),Image.LANCZOS)
    fn={'base':f"{name}.jpg",'n':f"{name}_n.jpg",'mr':f"{name}_mr.jpg"}[r];pic.save(os.path.join(out,fn),quality=86 if r=='base' else 90,optimize=True)
    keepTex[i]=len(newImages);newImages.append({'uri':fn,'mimeType':'image/jpeg'})
# rebuild buffer without image views
nb=bytearray();remap={}
for i,bv in enumerate(J['bufferViews']):
    if i in imgBV:continue
    while len(nb)%4:nb.append(0)
    s0=bv.get('byteOffset',0);nbv=dict(bv);nbv['byteOffset']=len(nb);nb+=BIN[s0:s0+bv['byteLength']];remap[i]=nbv
order=sorted(remap);idx={o:k for k,o in enumerate(order)}
J['bufferViews']=[remap[o] for o in order]
for a in J.get('accessors',[]):
    if 'bufferView' in a:
        if a['bufferView'] in idx:a['bufferView']=idx[a['bufferView']]
        else:a.pop('bufferView');a.pop('byteOffset',None)
for sk in J.get('skins',[]):pass
J['images']=newImages
tex=[];tmap={}
for i,t in enumerate(J.get('textures',[])):
    if t['source'] in keepTex:tmap[i]=len(tex);tt=dict(t);tt['source']=keepTex[t['source']];tex.append(tt)
J['textures']=tex
for m in J.get('materials',[]):
    m.pop('emissiveFactor',None)
    pb=m.get('pbrMetallicRoughness',{})
    for k in list(pb):
        if k.endswith('Texture'):
            if pb[k]['index'] in tmap:pb[k]['index']=tmap[pb[k]['index']]
            else:del pb[k]
    for k in ('normalTexture','occlusionTexture','emissiveTexture'):
        if k in m:
            if m[k]['index'] in tmap:m[k]['index']=tmap[m[k]['index']]
            else:del m[k]
J.pop('animations',None)
J['buffers']=[{'byteLength':len(nb),'uri':'data:application/octet-stream;base64,'+base64.b64encode(bytes(nb)).decode()}]
open(os.path.join(out,name+'.json'),'w').write(json.dumps(J,separators=(',',':')))
print('ok',name,len(nb),'bytes geometry',[im['uri'] for im in newImages],'nodes',len(J['nodes']))
