"""Pack original game rigs and UV maps into self-contained GLB references."""
import json,base64,struct,pathlib
P=pathlib.Path
def chunk(k,b):
 b+= (b' ' if k==b'JSON' else b'\0')*(-len(b)%4)
 return struct.pack('<I4s',len(b),k)+b
for name in ('m_hero','m_koko','m_merc_beret','m_merc_helm'):
 d=json.loads(P('assets',name+'.json').read_text())
 assert len(d['buffers'])==1
 b=base64.b64decode(d['buffers'][0].pop('uri').split(',')[1])
 for im in d['images']:
  data=P('assets',im.pop('uri')).read_bytes()
  b+=b'\0'*(-len(b)%4)
  im['bufferView']=len(d['bufferViews'])
  d['bufferViews'].append(dict(buffer=0,byteOffset=len(b),byteLength=len(data)))
  b+=data
 d['buffers'][0]['byteLength']=len(b)
 body=chunk(b'JSON',json.dumps(d).encode())+chunk(b'BIN\0',b)
 P('production',name+'.glb').write_bytes(struct.pack('<4sII',b'glTF',2,len(body)+12)+body)
