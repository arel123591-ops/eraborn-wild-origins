import struct,json,sys
from pathlib import Path
import numpy as np
def parse(f):
 raw=Path(f).read_bytes()
 assert raw[:4]==b'glTF' and len(raw)==struct.unpack_from('<I',raw,8)[0]
 end=20+struct.unpack_from('<I',raw,12)[0]
 return json.loads(raw[20:end]),raw[end+8:]
def attr(j,b,i):
 a=j['accessors'][i];v=j['bufferViews'][a['bufferView']]
 return np.frombuffer(b,dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[a['componentType']],count=a['count']*dict(VEC3=3,VEC2=2,SCALAR=1)[a['type']],offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],-1)
def uv(f):
 j,b=parse(f);p=j['meshes'][0]['primitives'][0];a=p['attributes']
 pos=attr(j,b,a['POSITION']);u=attr(j,b,a['TEXCOORD_0']);pos=(pos-pos.min(0))/np.ptp(pos,axis=0)
 return np.hstack([pos,u])
if __name__=='__main__':
 for f in Path('production/results').glob('*.glb'):
  j,b=parse(f);print(f.stem,len(j.get('animations',[])),len(j.get('skins',[])),len(j.get('images',[])))
  if f.stem.endswith('Skin'):
   name=dict(hero='hero',koko='koko',helm='merc_helm',beret='merc_beret')[f.stem[:-4]]
   a,c=uv('production/m_'+name+'.glb'),uv(f)
   def pts(x):return set(map(tuple,np.round(x*1000).astype(int)))
   print('coverage',len(pts(a)&pts(c))/len(pts(a)))
