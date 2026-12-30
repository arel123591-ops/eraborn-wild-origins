"""Render a QA street view from v3City using Mesa, numpy and Pillow.
Export static batches only, no actors, props loaded asynchronously or postprocessing.
Run python3 tools/test_shader_64.py --city from the project root."""
from portraits200 import Portrait,I,U,P,F,C,np,base64,Image
class City(Portrait):
 def __init__(self,G,proc,root,city):
  super().__init__(G,proc,root)
  self.city=city
  self.textures={};self.commands=[];self.replay=False
  gl=self.gl
  gl('Viewport',I,I,I,I)(0,0,1280,720)
  gl('Scissor',I,I,I,I)(0,0,1280,720)
  gl('ClearColor',F,F,F,F)(.32,.4,.54,1)
  gl('Clear',U)(0x4100)
  self.eye=np.array([1086,56,1932.])
  focus=np.array([1265,106,1390.])
  if 'street98' in city:
   self.eye=np.array(city['street98']['eye'],dtype=float)
   focus=np.array(city['street98']['focus'],dtype=float)
  z=self.eye-focus;z/=np.linalg.norm(z)
  x=np.cross([0,1,0],z);x/=np.linalg.norm(x)
  self.view=np.eye(4);self.view[:3,:3]=np.array([x,np.cross(z,x),z])
  self.view[:3,3]=-self.view[:3,:3]@self.eye
 def draw(self,pg,q):
  gl=self.gl;G=self.g;proc=self.proc
  gl('UseProgram',U)(pg)
  loc=proc(G,'glGetUniformLocation',I,U,C.c_char_p)
  def at(k):return loc(pg,k.encode())
  def uni(k,*values):gl('Uniform%df'%len(values),I,*([F]*len(values)))(at(k),*values)
  def mat(k,m):
   a=np.ascontiguousarray(m.T,dtype='f')
   gl('UniformMatrix%dfv'%len(m),I,I,U,P)(at(k),1,0,a.ctypes.data)
  world=np.array(q['world']).reshape(4,4).T
  if q['name']=='Dusk sky':world[:3,3]=self.eye
  mv=self.view@world;zoom=1.67
  proj=np.array([[zoom*720/1280,0,0,0],[0,zoom,0,0],[0,0,-1.0004,-2.],[0,0,-1,0]])
  if getattr(self,'mirroring',False):proj=np.array(self.city['mirror']['projection']).reshape(4,4).T
  if q['name']=='road' and hasattr(self,'reflected'):
   gl('ActiveTexture',U)(0x84c0+5);gl('BindTexture',U,U)(3553,self.reflected)
   gl('Uniform1i',I,I)(at('image88'),5);uni('mix88',1);mat('vp88',np.array(self.city['mirror']['vp']).reshape(4,4).T)
  for k,m in [('modelMatrix',world),('viewMatrix',self.view),('modelViewMatrix',mv),('normalMatrix',np.linalg.inv(mv[:3,:3]).T),('projectionMatrix',proj),('uvTransform',np.diag([*(q.get('repeat') or [1,1]),1]))]:mat(k,m)
  enabled=[];buffers=[]
  def buf(kind,arr):
   handle=U();gl('GenBuffers',I,P)(1,C.byref(handle));buffers.append(handle)
   gl('BindBuffer',U,U)(kind,handle);gl('BufferData',U,C.c_ssize_t,P,U)(kind,arr.nbytes,arr.ctypes.data,0x88e4)
  for key,(dim,data) in q['attributes'].items():
   i=proc(G,'glGetAttribLocation',I,U,C.c_char_p)(pg,key.encode())
   if i<0:continue
   enabled.append(i);buf(34962,np.frombuffer(base64.b64decode(data),dtype='f'))
   gl('EnableVertexAttribArray',U)(i)
   gl('VertexAttribPointer',U,I,U,U,I,P)(i,dim,5126,0,0,None)
  idx=np.frombuffer(base64.b64decode(q['indices']),dtype='uint32');buf(34963,idx)
  for i,(name,source) in enumerate([('map',q.get('map')),('normalMap',q.get('normal')),('blockMap210','grid'),('paneMap210','panes'),('roughnessMap',q.get('roughMap')),('reserved88',None),('wear101',q.get('wearMap')),('district102','district' if 'district' in self.city else None)]):
   if at(name)<0 or not source:continue
   gl('ActiveTexture',U)(0x84c0+i)
   if source not in self.textures:
    tex=U();gl('GenTextures',I,P)(1,C.byref(tex));self.textures[source]=tex
    gl('BindTexture',U,U)(3553,tex)
    if source=='district':
     arr=np.frombuffer(base64.b64decode(self.city['district']),dtype='uint8').reshape(256,256,4)
     for par in [10240,10241]:gl('TexParameteri',U,U,I)(3553,par,9729)
     for par in [10242,10243]:gl('TexParameteri',U,U,I)(3553,par,33071)
    elif source=='panes':
     arr=np.frombuffer(base64.b64decode(self.city['panes']),dtype='uint8').reshape(self.city['size'][1]*8,self.city['size'][0]*32,4)
     for par in [10240,10241]:gl('TexParameteri',U,U,I)(3553,par,9728)
    elif source=='grid':
     arr=np.frombuffer(base64.b64decode(self.city['blocks']),dtype='uint8').reshape(*self.city['size'][::-1],4)
     for par in [10240,10241]:gl('TexParameteri',U,U,I)(3553,par,9728)
    else:
     arr=np.ascontiguousarray(np.asarray(Image.open(self.root/source).convert('RGBA'))[::-1])
    gl('TexImage2D',U,I,I,I,I,I,U,U,P)(3553,0,6408,arr.shape[1],arr.shape[0],0,6408,5121,arr.ctypes.data)
    if source not in ('grid','panes','district'):gl('GenerateMipmap',U)(3553)
   gl('BindTexture',U,U)(3553,self.textures[source]);gl('Uniform1i',I,I)(at(name),i)
  for k,v in dict(surface106=self.city.get('surface106',(0.,1.,0.,1.)),beams103=self.city.get('beams103',(0.,0.,0.,0.)),light102=(.82,.51,.76,1.),sun102=(-.55,.72,-.42),scale102=self.city.get('scale102',(0.,0.)),strength101=(1,),rain101=(.09,),damp101=(.76,),sky45=(.88*.58*(1-.7*.09),.58,.42),phase142=(.42,.88,.72,1),dir142=(.26,.13,-.956),grade170=(1,),diffuse=q['color'],normalScale=(.8,.8),roughness=(q.get('rough',.8),),metalness=(q.get('metal',0),),opacity=(q['opacity'],),toneMappingExposure=(1.1,),grid210=self.city['grid'],size210=self.city['size'],cameraPosition=self.eye,street170=(.82,.76,1),street210=(.82,.76,1),uGlass71=(1,),uV64=(1,),moist156=(.76,),uWet64=(.09,),ambientLightColor=(.19,.26,.42),fogColor=(.32,.4,.54),fogDensity=(.00074,),fogSunDir=(-.54,.72,-.42)).items():uni(k,*v)
  if 'wave113' in self.city:uni('wave113',*self.city['wave113'])
  if self.city.get('ridge110'):
   uni('fogDensity',.00016);uni('phase142',0,.24,.72,1);uni('dir142',.35,.45,-.822)
  if 'effects' in self.city:
   e=self.city['effects']
   if 'action' in self.city:
    uni('time250',e['t']);uni('wind250',.45);uni('blast250',*e['light'])
   uni('weather53',*e['fog']);uni('wind52',e['front'][0]);uni('clock52',.81,.15,e['clock'][0]*.041)
   uni('front220',*e['front']);uni('clock220',*e['clock'])
   uni('air220',*e['fog']);uni('drops220',*e['fog'])
   uni('layer170',.81,.15,1.2);uni('fogDensity',.00108)
   uni('sky45',.23*.30*(1-.7*.09),.30,.7);uni('phase142',.7,.23,.98,1);uni('fogColor',.23,.305,.405)
  for i,(dr,col) in enumerate([((-.55,.72,-.42),(1.30,.83,.45)),((.65,.46,.61),(.22,.34,.55))]):
   if i==0 and 'effects' in self.city:
    col=np.array(col)+self.city['effects']['front'][3]*np.array([.10,.16,.26])
   uni('directionalLights[%d].direction'%i,*(self.view[:3,:3]@dr));uni('directionalLights[%d].color'%i,*col)
  if q['transparent']:
   gl('Enable',U)(3042);gl('BlendFunc',U,U)(*( (0,768) if q['multiply'] else (770,1) if q['name'].startswith('Street lights') else (770,771) ))
  def draw():
   gl('DrawElements',U,I,U,P)(4,idx.size,5125,None)
  if q['name'] in ('Impact 25','assets/u_skyline.webp','Street lights 17.0'):gl('DepthMask',U)(0)
  if self.replay:draw()
  elif q['name']=='road':
   def compare():
    gl('Clear',U)(0x4100);draw();return self.pixels()
   uni('damp101',0);uni('rain101',0);uni('moist156',0);uni('uWet64',0);dry=compare()
   if q.get('wearMap'):
    uni('strength101',0);control101=compare();uni('strength101',1)
    pixels101=int(np.any(control101[:,:,:3]!=dry[:,:,:3],axis=2).sum())
    print('Dry road material RGB delta',pixels101);assert pixels101>100
   if 'district' in self.city:
    uni('light102',.82,.51,.76,0.);no102=compare()
    uni('light102',.82,.51,.76,1.);yes102=compare()
    delta=int((np.max(np.abs(yes102[:,:,:3].astype('i')-no102[:,:,:3]),axis=2)>3).sum())
    print('District light RGB delta above 3',delta);assert delta>500
   uni('damp101',.76);uni('rain101',.09)
   if 'street98' in self.city:uni('uWet64',.76)
   uni('moist156',.76);uni('street210',0,.76,1);wet=compare()
   uni('street210',.82,.76,1);lit=compare()
   change=lambda a,b:int(np.any(a[:,:,:3]!=b[:,:,:3],axis=2).sum())
   self.delta=change(wet,lit)
   print('Road wetness and reflected window deltas',change(dry,wet),self.delta)
   assert change(dry,wet)>500
   if 'street98' not in self.city:assert self.delta>20
  elif q['name'] in ('Weather 22','Impact 25'):
   before=self.pixels();draw();after=self.pixels()
   difference=np.max(np.abs(after[:,:,:3].astype('i')-before[:,:,:3]),axis=2)
   count=int((difference>3).sum());print(q['name'],'pixels with RGB delta above 3',count)
   assert count>1000
  else:draw()
  if q['name'] in ('Impact 25','assets/u_skyline.webp','Street lights 17.0'):gl('DepthMask',U)(1)
  err=proc(G,'glGetError',U)();assert err==0,(q['name'],hex(err))
  for i in enabled:gl('DisableVertexAttribArray',U)(i)
  for obj in buffers:gl('DeleteBuffers',I,P)(1,C.byref(obj))
 def pixels(self):
  pix=np.empty((720,1280,4),dtype='uint8')
  self.gl('ReadPixels',I,I,I,I,U,U,P)(0,0,1280,720,6408,5121,pix.ctypes.data)
  return pix
 def reflect88(self):
  self.replay=True
  gl=self.gl
  def begin(w,h):
   gl('Disable',U)(3042);gl('Viewport',I,I,I,I)(0,0,w,h);gl('Clear',U)(0x4100)
  eye,view=self.eye,self.view
  self.eye=np.array(self.city['mirror']['eye']);self.view=np.array(self.city['mirror']['view']).reshape(4,4).T
  self.mirroring=True;begin(320,180)
  for pg,q in self.commands:
   if q['name']!='road':self.draw(pg,q)
  self.eye,self.view=eye,view
  self.mirroring=False
  arr=self.pixels()[:180,:320].copy()
  arr[:,:,:3]=np.round(255*(arr[:,:,:3]/255.)**2.2)
  tex=U();gl('GenTextures',I,P)(1,C.byref(tex))
  gl('ActiveTexture',U)(0x84c0+5);gl('BindTexture',U,U)(3553,tex)
  for k,v in [(10240,9729),(10241,9729),(10242,33071),(10243,33071)]:gl('TexParameteri',U,U,I)(3553,k,v)
  gl('TexImage2D',U,I,I,I,I,I,U,U,P)(3553,0,6408,320,180,0,6408,5121,arr.ctypes.data)
  begin(1280,720);self.draw(*self.commands[0]);before=self.pixels()
  self.reflected=tex
  begin(1280,720);self.draw(*self.commands[0]);after=self.pixels()
  count=int(np.any(before[:,:,:3]!=after[:,:,:3],axis=2).sum())
  print('Mirror delta on road',count);assert count>100
  for pg,q in self.commands[1:]:self.draw(pg,q)
 def save(self):
  import struct,zlib
  if self.city.get('ridge110'):assert self.pixels()[:,:,:3].std()>8
  elif 'street98' in self.city:assert hasattr(self,'reflected')
  else:assert self.delta>0
  def chunk(kind,data):return struct.pack('>I',len(data))+kind+data+struct.pack('>I',zlib.crc32(kind+data))
  pix=self.pixels()
  (self.root/('Street150_'+self.city['street98']['id']+'.png' if 'street98' in self.city else 'ERABORN_95_Impact.png' if 'action' in self.city else 'ERABORN_95_Storm.png' if 'effects' in self.city else 'ERABORN_95_Dusk.png')).write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',1280,720,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row[:,:3].tobytes() for row in pix[::-1])))+chunk(b'IEND',b''))
  print('PASS static street batches',len(self.city['cases']))
 def movie(self):
  import subprocess,hashlib
  self.replay=True
  path=self.root/('ERABORN_115_Shift.mp4' if 'wave113' in self.city else 'ERABORN_108_Breach.mp4' if 'street98' in self.city else 'ERABORN_95_Impact.mp4' if 'action' in self.city else 'ERABORN_95_Storm.mp4')
  seen=set()
  with subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1280x720','-r','24','-i','-','-an','-c:v','libx264','-threads','3','-preset','fast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',str(path)],stdin=subprocess.PIPE) as video:
   for i,effect in enumerate(self.city['frames']):
    if 'wave113' in effect:self.city['wave113']=effect['wave113']
    else:self.city['effects']=effect
    self.gl('Disable',U)(3042)
    self.gl('Clear',U)(0x4100)
    for pg,q in self.commands:self.draw(pg,q)
    rgb=self.pixels()[::-1].tobytes()
    seen.add(hashlib.sha256(rgb).digest())
    video.stdin.write(rgb)
    if i%24==23:print('Rendered frames',i+1,flush=True)
   video.stdin.close()
   assert video.wait()==0 and len(seen)==96
  print('PASS 96 distinct frames')
