from inspect38 import *
from PIL import Image
from io import BytesIO
import subprocess
out=Path('assets/era38');out.mkdir(exist_ok=True)
files=[]
def encode(data,limit):
 im=Image.open(BytesIO(data)).convert('RGB');im.thumbnail((limit,limit),Image.Resampling.LANCZOS)
 stream=BytesIO();im.save(stream,'JPEG',quality=90,optimize=True);return stream.getvalue()
def chunk(k,b):
 b+=(b' ' if k==b'JSON' else b'\0')*(-len(b)%4)
 return struct.pack('<I4s',len(b),k)+b
for f in sorted(Path('production/results').glob('*')):
 if f.suffix not in ('.glb','.mp4'):continue
 dest=out/f.name
 if f.suffix=='.mp4':
  subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(f),'-an','-c:v','libx264','-threads','4','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(dest)],check=True)
  files.append(f.name);continue
 if dest.exists():files.append(f.name);continue
 j,b=parse(f);images={im['bufferView']:im for im in j.get('images',[])}
 packed=bytearray()
 for i,v in enumerate(j['bufferViews']):
  off=v.get('byteOffset',0);data=b[off:off+v['byteLength']]
  if i in images:
   data=encode(data,1024 if not j.get('animations') else 512)
   images[i]['mimeType']='image/jpeg'
  packed.extend(b'\0'*(-len(packed)%4));v.update(byteOffset=len(packed),byteLength=len(data));packed.extend(data)
 j['buffers'][0]['byteLength']=len(packed)
 body=chunk(b'JSON',json.dumps(j).encode())+chunk(b'BIN\0',bytes(packed))
 dest.write_bytes(struct.pack('<4sII',b'glTF',2,len(body)+12)+body);parse(dest);files.append(f.name)
 if f.stem.endswith('Skin'):
  name=dict(hero='hero',koko='koko',helm='merc_helm',beret='merc_beret')[f.stem[:-4]]
  src=Path('assets/m_'+name+'.json');d=json.loads(src.read_text())
  def pts(x):return set(map(tuple,np.round(x*1000).astype(int)))
  a=pts(uv('production/m_'+name+'.glb'));c=pts(uv(f));assert len(a&c)/len(a)>.995
  mat=j['materials'][0];p=mat['pbrMetallicRoughness']
  for idx,ref in enumerate([mat['normalTexture'],p['baseColorTexture'],p['metallicRoughnessTexture']]):
   im=j['images'][j['textures'][ref['index']]['source']];v=j['bufferViews'][im['bufferView']];off=v['byteOffset']
   tex=f.stem+str(idx)+'.jpg';(out/tex).write_bytes(packed[off:off+v['byteLength']]);d['images'][idx]['uri']=tex
  (out/src.name).write_text(json.dumps(d,separators=(',',':')))
Path('assets/era38/files.js').write_text('const FILES380='+json.dumps(files)+';\n')
