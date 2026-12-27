"""Offline, run once against an untouched 60 Full directory. Write into this checkout."""
import base64,json,sys
from pathlib import Path
import numpy as np

def unit(x):
 return x / np.maximum(1e-9,np.linalg.norm(x,axis=1,keepdims=True))

def bake(src):
 dst=Path('assets')/src.name
 assert src.resolve()!=dst.resolve()
 doc=json.loads(src.read_bytes())
 buf=doc['buffers'][0]
 prefix,payload=buf['uri'].split(',',1)
 raw=bytearray(base64.b64decode(payload))
 mesh=doc['meshes'][0]['primitives'][0]
 def read(i):
  a=doc['accessors'][i];v=doc['bufferViews'][a['bufferView']]
  size={'SCALAR':1,'VEC3':3}[a['type']]
  d=np.dtype({5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']])
  return np.ndarray((a['count'],size),d,raw,v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride',d.itemsize*size),d.itemsize))
 pos=read(mesh['attributes']['POSITION']).astype(float)
 normals=read(mesh['attributes']['NORMAL'])
 n=unit(normals.astype(float))
 tri=read(mesh['indices']).astype(int).reshape(-1,3)
 # Weld smoothing groups across UV seams. Reject bends at sharp hard-surface edges.
 _,ids=np.unique(np.round(pos,6),axis=0,return_inverse=True)
 ids=ids.ravel()
 i=tri.ravel();j=np.roll(tri,1,axis=1).ravel()
 a,b=np.r_[i,j],np.r_[j,i]
 w=np.clip((np.sum(n[a]*n[b],axis=1)-.63)/.30,0,1)**2
 def gather(x):
  return np.column_stack([np.bincount(ids[a],weights=x[b,k]*w,minlength=ids.max()+1)[ids] for k in range(3)])
 avg=unit(gather(n))
 strength=np.clip(((avg*n).sum(1)-.84)/.13,0,1)[:,None]*.38
 new=unit(n+(avg-n)*strength)
 angle=np.rad2deg(np.arccos(np.clip((new*n).sum(1),-1,1)))
 assert angle.max()<9 and np.isfinite(new).all() and abs(np.linalg.norm(new,axis=1)-1).max()<1e-6
 normals[:]=new
 buf['uri']=prefix+','+base64.b64encode(raw).decode()
 dst.write_text(json.dumps(doc,separators=(',',':')))
 print(src.name,len(n),'changed >1 degree',sum(angle>1),'maximum degrees',round(angle.max(),3))
for name in ['m_hero','m_hero2','m_hero3','m_koko']:
 bake(Path(sys.argv[1])/'assets'/(name+'.json'))
