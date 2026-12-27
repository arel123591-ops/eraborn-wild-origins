"""Compare the 60 model buffers and matched test frames with the current build."""
import base64,json,sys
from pathlib import Path
import numpy as np
from PIL import Image
base=Path(sys.argv[1])
for name in ('m_hero','m_hero2','m_hero3','m_koko'):
 path=Path('assets')/(name+'.json')
 old,new=[json.loads(p.read_bytes()) for p in (base/path,path)]
 raw1,raw2=[bytearray(base64.b64decode(d['buffers'][0].pop('uri').split(',')[1])) for d in (old,new)]
 assert old==new and len(raw1)==len(raw2)
 i=new['meshes'][0]['primitives'][0]['attributes']['NORMAL']
 a=new['accessors'][i];v=new['bufferViews'][a['bufferView']]
 n1,n2=[np.ndarray((a['count'],3),'<f4',data,v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',12),4)) for data in (raw1,raw2)]
 assert np.isfinite(n2).all() and abs(np.linalg.norm(n2,axis=1)-1).max()<1e-5
 angles=np.rad2deg(np.arccos(np.clip((n1*n2).sum(1),-1,1)))
 n1[:]=n2
 assert raw1==raw2 and angles.max()<9
 print('PASS only normals changed',name,len(n2),'maximum degrees',round(float(angles.max()),3))
for pair in [('50_Portraits','62_Portraits'),('53_Storm','65_Storm')]:
 a,b=[np.asarray(Image.open(d/('ERABORN_'+name+'.png')).convert('RGB'),dtype=int) for d,name in zip([base,Path('.')],pair)]
 assert a.shape==b.shape==(720,1280,3)
 pixels=np.count_nonzero(np.abs(a-b).max(axis=2)>3)
 assert pixels>500
 print('PASS matched scene',pair,'pixels with RGB delta >3',pixels)
