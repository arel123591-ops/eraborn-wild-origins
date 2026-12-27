"""Bake directional accessibility into the original four glTF meshes.
Pass the path to a clean 47–49 project as the only argument. NumPy, offline only.
A discrete depth field samples the vertices and triangle interiors from 36 directions.
The bind pose is a proxy for local cavities, not a dynamic or ray-traced shadow.
"""
import sys,base64,json
from pathlib import Path
import numpy as np
def bake(path):
 doc=json.loads(path.read_text())
 p=doc['meshes'][0]['primitives'][0]; attrs=p['attributes']
 assert 'COLOR_0' not in attrs and len(doc['buffers'])==1
 buf=doc['buffers'][0]; prefix,encoded=buf['uri'].split(',',1);raw=base64.b64decode(encoded)
 def read(i):
  a=doc['accessors'][i];v=doc['bufferViews'][a['bufferView']]
  d=np.dtype({5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']])
  size={'SCALAR':1,'VEC3':3}[a['type']]
  return np.ndarray((a['count'],size),d,raw,v.get('byteOffset',0)+a.get('byteOffset',0),(v.get('byteStride',d.itemsize*size),d.itemsize))
 pos=read(attrs['POSITION']).astype(float)
 n=read(attrs['NORMAL']).astype(float)
 tri=read(p['indices']).ravel().astype(int).reshape(-1,3)
 pos=(pos-pos.mean(axis=0))/np.ptp(pos[:,1])
 a,b,c=pos[tri.T]
 samples=np.vstack([pos,(a+b+c)/3,(a+b)/2,(b+c)/2,(c+a)/2])
 occluded=np.zeros(len(n));weights=np.zeros(len(n))
 for k in range(36):
  y=(k+.5)/18-1;h=(1-y*y)**.5;az=k*2.399963
  u=np.array([np.cos(az),0,np.sin(az)])
  sun=np.array([-h*u[2],y,h*u[0]])
  coords=samples@np.array([u,np.cross(sun,u),sun]).T
  x,z=np.floor(coords[:,:2].T*101).astype(int)
  key=x-x.min()+(z-z.min())*(np.ptp(x)+1)
  depth=np.full(key.max()+1,-np.inf)
  np.maximum.at(depth,key,coords[:,2])
  w=np.maximum(0,n@sun)*(.76+.24*y)
  gap=depth[key[:len(pos)]]-coords[:len(pos),2]
  occluded+=w*np.clip((gap-.006)/.015,0,1)
  weights+=w
 # Smooth in welded space so UV islands do not create a seam.
 _,ids=np.unique(np.round(pos,5),axis=0,return_inverse=True);ids=ids.ravel()
 value=np.bincount(ids,occluded)/np.maximum(1e-8,np.bincount(ids,weights))
 pairs=ids[tri];start=pairs.ravel();end=np.roll(pairs,1,axis=1).ravel()
 i,j=np.r_[start,end],np.r_[end,start]
 for _ in range(3):
  value=.45*value+.55*np.bincount(i,value[j],minlength=len(value))/np.maximum(1,np.bincount(i,minlength=len(value)))
 shade=np.clip(value[ids],0,1)
 rgb=np.rint(255*(1-shade[:,None]*np.array([.57,.53,.47]))).astype('u1')
 assert rgb.std()>2 and rgb.min()>=109
 packed=np.column_stack((rgb,np.full(len(pos),255,'u1'))).tobytes()
 raw+=bytes(-len(raw)%4)
 doc['bufferViews'].append(dict(buffer=0,byteOffset=len(raw),byteLength=len(packed),byteStride=4,target=34962))
 attrs['COLOR_0']=len(doc['accessors'])
 doc['accessors'].append(dict(bufferView=len(doc['bufferViews'])-1,componentType=5121,count=len(pos),type='VEC3',normalized=True))
 buf['uri']=prefix+','+base64.b64encode(raw+packed).decode();buf['byteLength']=len(raw)+len(packed)
 out=Path('assets')/path.name
 out.write_text(json.dumps(doc,separators=(',',':')))
 print(path.name,len(pos),'vertices',len(packed),'bytes',rgb.min(),rgb.max(),'mean',round(rgb.mean(),1))
if __name__=='__main__':
 for name in ['m_hero','m_hero2','m_hero3','m_koko']:
  bake(Path(sys.argv[1])/'assets'/(name+'.json'))
