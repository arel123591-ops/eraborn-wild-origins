#!/usr/bin/env python3
"""182 mesh quantization. Packs the numbers of the bundled models (assets/m_*.json) from 32 to 16 bits (skin weights: 8) and notes in extras.q182 how to
   unpack them; the game does that while loading (unpack182 in 47-assets.js). Running it twice changes nothing. `--check` only measures.
   Not touched: interleaved data, m_camel.json (the Open World page reads it with its own loader) and assets/era38 (own page)."""
import json,base64,sys
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[1];SKIP={'m_camel'};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def weights(a):
    s=a.sum(1,keepdims=True);s[s==0]=1;t=a/s*255;q=np.floor(t);left=(255-q.sum(1)).astype(int);o=np.argsort(q-t,axis=1)
    for k in range(a.shape[1]):q[np.arange(len(q)),o[:,k]]+=(left>k)
    return q.astype('u1')
def pack(d):
    if d.get('extras',{}).get('q182') or len(d.get('buffers',[]))!=1 or not d['buffers'][0].get('uri','').startswith('data:'):return None
    raw=base64.b64decode(d['buffers'][0]['uri'].split(',',1)[1]);role={};users={}
    for m in d['meshes']:
        for p in m['primitives']:
            for k,a in p['attributes'].items():role[a]=k
            for t in p.get('targets',[]):
                for a in t.values():role[a]='MORPH'
    for a in d.get('animations',[]):
        for s in a['samplers']:role[s['output']]='ANIM'
    for i,a in enumerate(d['accessors']):users.setdefault(a.get('bufferView'),[]).append(i)
    out=bytearray();Q={}
    for vi,v in enumerate(d['bufferViews']):
        o=v.get('byteOffset',0);b=raw[o:o+v['byteLength']];u=users.get(vi,[]);a=d['accessors'][u[0]] if len(u)==1 else None
        if a and a['componentType']==5126 and a['type'] in NC and not v.get('byteStride') and not a.get('byteOffset') and not a.get('sparse') and role.get(u[0]) in('POSITION','NORMAL','TANGENT','TEXCOORD_0','TEXCOORD_1','WEIGHTS_0','ANIM') and a['count']*NC[a['type']]*4==len(b):
            x=np.frombuffer(b,'<f4').reshape(a['count'],-1).astype('f8')
            if np.isfinite(x).all():
                if role[u[0]]=='WEIGHTS_0':q=weights(x);Q[vi]=dict(b=8,n=x.shape[1],lo=[0]*x.shape[1],k=[1/255]*x.shape[1])
                else:
                    lo=x.min(0);k=(x.max(0)-lo)/65535
                    if (k==0).all():q=np.zeros(0,'<u2')
                    else:q=np.round((x-lo)/np.where(k==0,1,k)).astype('<u2')
                    Q[vi]=dict(b=16 if len(q) else 0,n=x.shape[1],lo=lo.tolist(),k=k.tolist())
                Q[vi]['c']=a['count'];b=q.tobytes()
        while len(out)%4:out.append(0)
        v['byteOffset']=len(out);v['byteLength']=len(b);out+=b
    if not Q:return None
    d.setdefault('extras',{})['q182']=Q;d['buffers'][0]={'byteLength':len(out),'uri':'data:application/octet-stream;base64,'+base64.b64encode(bytes(out)).decode()};return d
if __name__=='__main__':
    a=b=0
    for f in sorted((ROOT/'assets').glob('m_*.json')):
        s=f.read_text();a+=len(s);d=json.loads(s);r=None if f.stem in SKIP or 'bufferViews' not in d else pack(d)
        if r:
            s=json.dumps(r,separators=(',',':'))
            if '--check' not in sys.argv:f.write_text(s)
        b+=len(s)
    print(f'{a/1e6:.1f} MB -> {b/1e6:.1f} MB')
