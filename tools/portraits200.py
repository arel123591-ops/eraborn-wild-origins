"""Optional Mesa portrait test. Render the actual glTF meshes with the face programs.
Run python3 tools/test_shader_64.py --portraits with numpy and Pillow installed."""
import ctypes as C,base64,json,struct,zlib
import numpy as np
from PIL import Image
I=C.c_int;U=C.c_uint;P=C.c_void_p;F=C.c_float
class Portrait:
 def __init__(self,G,proc,root):
  self.gl=lambda name,*args:proc(G,'gl'+name,None,*args)
  self.proc=proc; self.g=G;self.root=root;self.seen=set()
  self.gl('Enable',U)(0x0B71)
  self.gl('Enable',U)(0x0C11)
 def draw(self,pg,key):
  gl=self.gl;G=self.g;proc=self.proc
  gl('UseProgram',U)(pg)
  loc=proc(G,'glGetUniformLocation',I,U,C.c_char_p)
  def at(k):return loc(pg,k.encode())
  def uni(k,*values):gl('Uniform%df'%len(values),I,*([F]*len(values)))(at(k),*values)
  def mat(k,m):
   a=np.ascontiguousarray(m.T,dtype='f')
   gl('UniformMatrix%dfv'%len(m),I,I,U,P)(at(k),1,0,a.ctypes.data)
  troop=key.startswith('m_merc_');fox=key=='m_koko';x=640 if fox or key=='m_merc_beret' else 0
  gl('Scissor',I,I,I,I)(x,0,640,720)
  gl('Viewport',I,I,I,I)(x,0,640,720)
  gl('ClearColor',F,F,F,F)(*((.17,.081,.052,1) if fox else (.029,.103,.15,1)))
  gl('Clear',U)(0x4100)
  a=self.root/'assets'
  model=json.loads((a/(key+'.json')).read_text())
  prim=model['meshes'][0]['primitives'][0]
  def data(idx):
   acc=model['accessors'][idx];v=model['bufferViews'][acc['bufferView']]
   raw=base64.b64decode(model['buffers'][v['buffer']]['uri'].split(',')[1])
   d={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[acc['componentType']]
   size={'VEC3':3,'VEC2':2,'SCALAR':1}[acc['type']]
   return np.ndarray((acc['count'],size),dtype=d,buffer=raw,offset=v.get('byteOffset',0)+acc.get('byteOffset',0),strides=(v['byteStride'],np.dtype(d).itemsize) if 'byteStride' in v else None)
  def buf(kind,arr):
   handle=U();gl('GenBuffers',I,P)(1,C.byref(handle));gl('BindBuffer',U,U)(kind,handle)
   gl('BufferData',U,C.c_ssize_t,P,U)(kind,arr.nbytes,arr.ctypes.data,0x88e4)
  for k,attr in [('position','POSITION'),('normal','NORMAL'),('uv','TEXCOORD_0'),('color','COLOR_0')]:
   if attr not in prim['attributes']:continue
   values=np.ascontiguousarray(data(prim['attributes'][attr]),dtype='f')
   if attr=='COLOR_0':values=values/255.
   i=proc(G,'glGetAttribLocation',I,U,C.c_char_p)(pg,k.encode())
   if i<0:continue
   buf(0x8892,values)
   gl('EnableVertexAttribArray',U)(i)
   gl('VertexAttribPointer',U,I,U,U,I,P)(i,values.shape[1],0x1406,0,0,None)
  idx=np.ascontiguousarray(data(prim['indices']),dtype=np.uint32);buf(0x8893,idx)
  for i,(suffix,names) in enumerate([('',('map',)),('_mr',('metalnessMap','roughnessMap')),('_n',('normalMap',))]):
   tex=U();gl('ActiveTexture',U)(0x84c0+i);gl('GenTextures',I,P)(1,C.byref(tex))
   gl('BindTexture',U,U)(0x0de1,tex)
   for name in names:gl('Uniform1i',I,I)(at(name),i)
   arr=np.asarray(Image.open(a/(key+suffix+'.jpg')).convert('RGBA'))
   gl('TexImage2D',U,I,I,I,I,I,U,U,P)(3553,0,6408,arr.shape[1],arr.shape[0],0,6408,5121,arr.ctypes.data)
   gl('GenerateMipmap',U)(3553)
  angle=-.43 if fox else .52
  c,s=np.cos(angle),np.sin(angle);rot=np.array([[c,0,s],[0,1,0],[-s,0,c]])
  if troop:
   angle=.32 if x==0 else -.32
   c,s=np.cos(angle),np.sin(angle);rot=np.array([[c,0,s],[0,1,0],[-s,0,c]])
  h=1 if fox else 1.90
  view=np.eye(4);view[:3,:3]=rot
  view[:3,3]=[-s*(.06 if fox else .09)*h,-(.829 if fox else .878)*h,-1.35*h]
  if troop:view[:3,3]=[0,-1.36,-2.72]
  if not fox and not troop:
   pitch=-.08
   co,si=np.cos(pitch),np.sin(pitch)
   tilt=np.array([[1,0,0],[0,co,-si],[0,si,co]])
   rot=tilt@rot
   view[:3,:3]=rot
   view[:3,3]=tilt@(view[:3,3]+[0,0,1.26*h])-[0,0,1.26*h]
  zoom=1.3/(.207 if fox else .16)
  if troop:zoom=5.2
  proj=np.array([[zoom*720/640,0,0,0],[0,zoom,0,0],[0,0,-1.01,-.2],[0,0,-1,0]])
  for k,m in [('modelMatrix',np.eye(4)),('viewMatrix',view),('modelViewMatrix',view),('normalMatrix',rot),('projectionMatrix',proj),('uvTransform',np.eye(3))]:mat(k,m)
  for k,v in dict(diffuse=(1,1,1),normalScale=(.6,.6),roughness=(.75,),metalness=(.2,),opacity=(1,),toneMappingExposure=(1.12,),weight73=(1,),wet73=(.12,),key200=(-.5,.64,.58,.86),tone200=(.3,),face73=(.2,.1),look155=(.3,0,.9),strain200=(.22,.4),ambientLightColor=(.48,.57,.7)).items():uni(k,*v)
  for i,(dr,col) in enumerate([((-.53,.59,.61),(2.45,2.06,1.8)),((.65,.36,-.66),(.84,1.75,2.6))]):
   uni('directionalLights[%d].direction'%i,*dr);uni('directionalLights[%d].color'%i,*col)
  def sample():
   gl('Clear',U)(0x4100)
   gl('DrawElements',U,I,U,P)(4,idx.size,0x1405,None)
   pixels=np.empty((720,640,4),dtype='uint8')
   gl('ReadPixels',I,I,I,I,U,U,P)(x,0,640,720,6408,5121,pixels.ctypes.data)
   return pixels[:,:,:3]
  if troop:
   uni('roughness',.8);uni('metalness',0.);uni('normalScale',.88,.88)
  uni('wet73',0)
  dry44=sample()
  uni('wet73',1)
  rain44=sample()
  wetPixels=np.count_nonzero((rain44!=dry44).any(axis=2))
  assert wetPixels>1000
  print('PASS 44 dry versus wet changed pixels',key,wetPixels)
  uni('wet73',.12)
  uni('key200',-.5,.64,.58,0)
  dark=sample()
  uni('key200',-.5,.64,.58,.86)
  lit=sample()
  if troop:
   assert np.any(lit!=dark)
   self.seen.add(key);return
  uni('strain200',0,0)
  calm=sample()
  uni('strain200',.22,.4)
  final=sample()
  assert np.array_equal(final,lit)
  glow=np.count_nonzero((lit!=dark).any(axis=2))
  motion=np.count_nonzero((lit!=calm).any(axis=2))
  print(key,'changed pixels for directional light',glow,'and facial strain',motion)
  assert glow>1000 and motion>10

  err=proc(G,'glGetError',U)();assert err==0,hex(err)
  if hasattr(self,'acting'):
   if not hasattr(self,'frames'):self.frames=np.empty((96,720,1280,3),dtype=np.uint8)
   for i,cue in enumerate(self.acting[key]):
    for k,v in cue.items():uni(k,*v)
    self.frames[i,:,x:x+640]=sample()[::-1]
   for k,v in dict(face73=(.2,.1),look155=(.3,0,.9),strain200=(.22,.4),body70=(0,0),watch66=(0,0)).items():uni(k,*v)
   assert np.array_equal(sample(),lit)
  self.seen.add(key)
 def save(self):
  assert len(self.seen)==2
  if hasattr(self,'frames'):
   import subprocess,hashlib
   assert len(set(hashlib.sha256(frame).digest() for frame in self.frames))==96
   with subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-','-an','-c:v','libx264','-threads','3','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart',str(self.root/'ERABORN_150_Acting.mp4')],stdin=subprocess.PIPE) as video:
    for frame in self.frames:video.stdin.write(frame.tobytes())
    video.stdin.close();assert video.wait()==0
   print('PASS 96 unique frames from expression drivers')
  pix=np.empty((720,1280,4),dtype='uint8')
  self.gl('ReadPixels',I,I,I,I,U,U,P)(0,0,1280,720,6408,5121,pix.ctypes.data)
  for half in np.hsplit(pix,2):assert half[:,:,:3].std()>20
  def chunk(kind,data):
   return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data))
  # Serialize bottom-up GL framebuffer without postprocessing.
  (self.root/('ERABORN_150_Troops.png' if 'm_merc_helm' in self.seen else 'ERABORN_150_Portraits.png')).write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',1280,720,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in pix[::-1])))+chunk(b'IEND',b''))
  print('PASS two 640x720 model renders')
