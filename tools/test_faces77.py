"""Check the four authored meshes at full expression in local bind space."""
import struct,base64,json,re,math
from pathlib import Path
def smooth(a,b,x):
 u=max(0,min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
def delta(v,c):
 h,lip,d,x,y,z=c
 X,Y,Z=abs(v[0]/h),v[1]/h,v[2]/h
 if Y<=.74 or X>=.12 or Z<=0:return 0,0
 l=lip-Y
 j=smooth(-.004,.012,l)*(1-smooth(.026,.061,l))*smooth(d-.049,d,Z)*(1-smooth(.023,.061,X))
 e=1-smooth(.06,1,((X-x)/.03)**2+((Y-y)/.026)**2+((Z-z)/.042)**2)
 return h*j*.009,h*e*(Y-y)*.72
def profiles():
 s=next(Path('src/sections').glob('66-*')).read_text()
 return {k:json.loads(v.replace(',.',',0.')) for k,v in re.findall(r'(m_\w+):(\[[^]]+\])',s)}
if __name__=='__main__':
 cfg=profiles();assert len(cfg)==4
 for key,c in cfg.items():
  f=json.loads(Path('assets/'+key+'.json').read_text())
  prim=f['meshes'][0]['primitives'][0]
  a=f['accessors'][prim['attributes']['POSITION']];v=f['bufferViews'][a['bufferView']]
  data=base64.b64decode(f['buffers'][v['buffer']]['uri'].split(',')[1])
  assert a['componentType']==5126 and a['type']=='VEC3'
  q=f.get('extras',{}).get('q182',{}).get(str(a['bufferView']))  # 182: 16-bit packed positions
  if q:data=b''.join(struct.pack('<3f',*(q['lo'][k]+x[k]*q['k'][k] for k in range(3))) for x in struct.iter_unpack('<3H',data[v['byteOffset']:v['byteOffset']+a['count']*6]));v={}
  counts=[0,0,0];peak=0
  for i in range(a['count']):
   p=struct.unpack_from('<fff',data,v.get('byteOffset',0)+a.get('byteOffset',0)+i*v.get('byteStride',12))
   j,e=delta(p,c);peak=max(peak,abs(j+e)/c[0])
   if j or e:assert p[1]/c[0]>.75 and p[2]>0 and abs(p[0]/c[0])<.09
   if j:counts[0]+=1
   if e:counts[1+(p[0]>0)]+=1
  print('FACE',key,'jaw,left/right',counts,'peak fraction',round(peak,5))
  assert min(counts)>0 and peak<.012
 print('PASS 7.3 facial region and displacement bounds across four original glTF meshes')
