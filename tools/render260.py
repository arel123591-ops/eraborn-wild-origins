"""Reproducible Mesa 3D rig and time-transition review. Uses recorded bone matrices
and the actual gate decoration program. Test lighting, camera and texture pass."""
from egl200 import setup
import base64,sys,math,hashlib
import numpy as np
from PIL import Image
import os
v105='--v105' in sys.argv
if v105:sys.argv.extend(['--v43','--v42'])
v80='--v80' in sys.argv
if v80:os.environ['REVIEW80']='1'
v60=v80 or '--v60' in sys.argv
v46=v60 or '--v46' in sys.argv
v43=v46 or '--v43' in sys.argv
if v43:os.environ['REVIEW43']='1'
v42='--v42' in sys.argv
if v42:os.environ['REVIEW42']='1'
v41=v43 or v42 or '--v41' in sys.argv
steps='--steps' in sys.argv
if steps:os.environ['STEPS270']='1'
review='--review' in sys.argv
stem='/mnt/data/ERABORN_105_Motion' if v105 else '/mnt/data/ERABORN_46_Shift' if v46 else '/mnt/data/ERABORN_43_Motion' if v43 else '/mnt/data/ERABORN_42_Combat' if v42 else '/mnt/data/ERABORN_41_Motion' if v41 else 'ERABORN_30.0_Pulse' if review else 'ERABORN_27.0_Steps' if steps else 'ERABORN_26.0_Shift'
if v60:stem='/mnt/data/ERABORN_60_Gate'
if v80:stem='/mnt/data/ERABORN_80_Shift'
if '--motion80' in sys.argv:stem='/mnt/data/ERABORN_80_Motion'
if '--v125' in sys.argv or '--v130' in sys.argv or '--v133' in sys.argv or '--v150' in sys.argv:
 stem='ERABORN_150_Shift' if '--v150' in sys.argv else 'ERABORN_133_Shift' if '--v133' in sys.argv else 'ERABORN_130_Combat' if '--v130' in sys.argv else 'ERABORN_125_Shift'
 os.environ['LENS125']='1'
W,H=1152,648
globals().update(setup(W,H,True))
F=C.c_float
with tempfile.TemporaryDirectory() as t:
 p=Path(t)/'rig.json'
 subprocess.run(['node','tools/test_rig26.js','--rig',str(p)],check=True,cwd=R)
 scene=json.loads(p.read_text())
def gl(k,*args):return proc(G,'gl'+k,None,*args)
def loc(k):return proc(G,'glGetUniformLocation',I,U,S)(current,k.encode())
def uni(k,*v):gl('Uniform%df'%len(v),I,*([F]*len(v)))(loc(k),*v)
def mat(k,v):
 a=np.ascontiguousarray(v,dtype='f')
 gl('UniformMatrix4fv',I,I,U,P)(loc(k),a.size//16,0,a.ctypes.data)
def compile26(vert,frag):
 pg=program()
 for n,k,s in [('vertex',35633,vert),('fragment',35632,frag)]:attach(pg,shader(k,'precision highp float;\n'+s,n))
 link(pg);check(pg,0x8B82,piv,plog,'link')
 return pg
common='uniform mat4 viewMatrix,projectionMatrix; uniform vec3 cameraPosition; attribute vec3 position,normal;'
timeline=compile26(common+scene['vertex'],scene['fragment'].replace('#include <tonemapping_fragment>','').replace('#include <encodings_fragment>','gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(.4545));'))
vert=common+"""
attribute vec2 uv;attribute vec3 color;varying vec3 fabric41;
uniform mat4 model;
varying vec3 n,p;
varying vec2 tc;
#ifdef ACTOR
attribute vec4 skinIndex,skinWeight;
uniform mat4 bones[24];
#endif
void main(){
#ifdef ACTOR
 mat4 m=bones[int(skinIndex.x)]*skinWeight.x+bones[int(skinIndex.y)]*skinWeight.y+bones[int(skinIndex.z)]*skinWeight.z+bones[int(skinIndex.w)]*skinWeight.w;
#else
 mat4 m=model;
#endif
 vec4 w=m*vec4(position,1.);
 fabric41=color;p=w.xyz;tc=uv;n=normalize(mat3(m)*normal);
 gl_Position=projectionMatrix*viewMatrix*w;
}"""
frag="""
varying vec3 fabric41;uniform vec3 tint,cameraPosition;
uniform float future,kind;
uniform vec4 hero;uniform float pulse;
uniform sampler2D tx;
varying vec3 n,p;
varying vec2 tc;
void main(){
 if(kind>4.5){
  vec3 sky=texture2D(tx,vec2(tc.x,1.-tc.y)).rgb;
  gl_FragColor=vec4(sky*mix(vec3(1.,.89,.74),vec3(.18,.36,.59),future),1.);return;
 }
 vec3 N=normalize(n),v=normalize(cameraPosition-p);
 vec3 light=normalize(vec3(-.43,.72,-.52));
 vec3 warm=vec3(1.,.82,.64),blue=vec3(.41,.7,1.);
 vec3 key=mix(warm,blue,future);
 vec3 base=kind<-.5?fabric41:tint;
 if(kind>2.5&&kind<3.5)base*=fabric41;
 if(kind>.5){
  vec2 st=kind>2.5?tc:kind>1.5?p.xz/385.:vec2(dot(p.xz,vec2(abs(N.z),abs(N.x))),p.y)/215.;
  vec3 tex=texture2D(tx,st).rgb;base*=tex*tex; if(kind>1.5&&kind<2.5)base*=vec3(.65,.67,.75);
 }
 float rim=pow(1.-clamp(abs(dot(v,N)),0.,1.),3.);
 vec3 col=base*(vec3(.23,.29,.35)+key*(1.43*max(0.,dot(light,N))+.13));
 if(kind>2.5)col=col*1.15+rim*vec3(.1,.2,.28)+.32*vec3(.34,.63,.92)*max(0.,dot(N,normalize(vec3(1.,.42,.95))));
 if(kind>1.5&&kind<2.5){
  vec2 off=p.xz-hero.xy;
  col*=1.-.81*exp(-dot(off/vec2(21.,12.),off/vec2(21.,12.)));
  col*=.52+.48*smoothstep(14.,80.,abs(p.z));
  if(pulse>0.)col+=blue*1.6*(1.-smoothstep(0.,12.,abs(length(p.xz-hero.zw)-pulse)));
  vec2 s=p.xz-hero.xy;
  float along=clamp(dot(s,vec2(.8,.6)),0.,69.);
  col*=1.-.53*(1.-smoothstep(9.,22.,length(s-vec2(.8,.6)*along)));
  col*=.77+.23*smoothstep(0.,28.,abs(p.z+32.));
 }
 if(kind<.5&&base.b>.8)col+=base;
 if(pulse>0.&&pulse<1100.&&kind<2.5)col+=vec3(.045,.46,.88)*(1.-smoothstep(2.,38.,abs(length(p.xz-hero.zw)-pulse)));
 float fog=smoothstep(245.,1170.,length(cameraPosition-p));
 col=mix(col,mix(vec3(.57,.45,.35),vec3(.063,.12,.20),future),fog);
 gl_FragColor=vec4(pow(col/(.87+col*.56),vec3(.4545)),1.);
}"""
basic=compile26(vert,frag);actor=compile26('#define ACTOR\n'+vert,frag)
def upload(kind,arr):
 handle=U();gl('GenBuffers',I,P)(1,C.byref(handle));gl('BindBuffer',U,U)(kind,handle)
 gl('BufferData',U,C.c_ssize_t,P,U)(kind,arr.nbytes,arr.ctypes.data,35044);return handle
def prepare(o,pg):
 o['pg']=pg;o['buffers']=[]
 for k,(d,raw) in o['attributes'].items():
  i=proc(G,'glGetAttribLocation',I,U,S)(pg,k.encode())
  if i<0:continue
  a=np.frombuffer(base64.b64decode(raw),'f') if isinstance(raw,str) else np.array(raw,'f')
  if k=='anchor26':a=(a.reshape(-1,3)-np.array([scene['origin'][0],0,scene['origin'][1]],dtype='f')).copy()
  o['buffers'].append((i,d,upload(34962,a)))
 raw=o['indices'];a=np.frombuffer(base64.b64decode(raw),'uint32') if isinstance(raw,str) else np.array(raw,'uint32')
 o['idx']=upload(34963,a);o['count']=a.size
floor={'attributes':{'position':[3,[-4000,0,-4000,4000,0,-4000,4000,0,4000,-4000,0,4000]],'normal':[3,[0,1,0]*4]},'indices':[0,1,2,0,2,3]}
for o in scene['static']+scene['hand']+[floor,scene['sky']]:prepare(o,basic)
prepare(scene['hero'],actor);prepare(scene['gate'],timeline)
textures=[]
for file in ['tex_stonewall.jpg','tex_sand.jpg','era38/heroSkin1.jpg' if v41 else 'm_hero.jpg','m_wsmg.jpg','sky_med.jpg']:
 tex=U();gl('GenTextures',I,P)(1,C.byref(tex));gl('BindTexture',U,U)(3553,tex)
 a=np.asarray(Image.open(R/'assets'/file).convert('RGBA'))
 gl('TexImage2D',U,I,I,I,I,I,U,U,P)(3553,0,6408,a.shape[1],a.shape[0],0,6408,5121,a.ctypes.data)
 gl('GenerateMipmap',U)(3553);textures.append(tex)
gl('Enable',U)(2929)
def draw(o,matrix=None,kind=0):
 global current
 if current!=o['pg']:
  current=o['pg'];gl('UseProgram',U)(current);mat('viewMatrix',view.T);mat('projectionMatrix',proj.T);uni('cameraPosition',*eye)
  if current!=timeline:uni('future',f);uni('hero',q['x'],q['z'],q['wave'][0]-ax,q['wave'][1]-az);uni('pulse',q['wave'][2])
 if current==timeline:
  uni('clock26',*q['clock']);uni('wave26',*(np.array(q['wave'])-[ax,az,0,0]));uni('wind26',.8);uni('boss26',0,0)
 elif current==actor:
  mat('bones[0]',q['bones']);uni('kind',3);uni('tint',1,1,1)
 else:
  mat('model',matrix);uni('kind',kind);uni('tint',*o.get('color',[1,1,1]))
 if kind>0:gl('BindTexture',U,U)(3553,textures[kind-1])
 for i,d,b in o['buffers']:
  gl('BindBuffer',U,U)(34962,b);gl('EnableVertexAttribArray',U)(i);gl('VertexAttribPointer',U,I,U,U,I,P)(i,d,5126,0,0,None)
 gl('BindBuffer',U,U)(34963,o['idx']);gl('DrawElements',U,I,U,P)(4,o['count'],5125,None)
 for i,d,b in o['buffers']:gl('DisableVertexAttribArray',U)(i)
pix=np.empty((H,W,4),'uint8')
proj=np.array([[1.78*H/W,0,0,0],[0,1.78,0,0],[0,0,-1.0004,-2],[0,0,-1,0]])
count=96;seen=set()
# W and player origins are exported in world and relative coordinates respectively.
ax,az=scene['origin']
movie='--clip' in sys.argv
if '--v125' in sys.argv or '--v130' in sys.argv or '--v133' in sys.argv or '--v150' in sys.argv:
 z125=[q['zoom125'] for q in scene['frames']]
 print('Lens range',min(z125),max(z125))
 assert max(z125)-min(z125)>1
if movie:video=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',f'{W}x{H}','-r','24','-i','-','-an','-c:v','libx264','-crf','16','-threads','3','-pix_fmt','yuv420p','-movflags','+faststart',str(R/(stem+'.mp4'))],stdin=subprocess.PIPE)
for i in (range(count) if movie else [19,38,70]):
 current=None;q=scene['frames'][int(i*2.5)];f=q['clock'][2];x=q['x'];z=q['z']
 if '--v125' in sys.argv or '--v130' in sys.argv or '--v133' in sys.argv or '--v150' in sys.argv:
  focal125=1/math.tan(math.atan(1/1.78)+math.radians(q['zoom125'])*.5)
  proj[0,0]=focal125*H/W;proj[1,1]=focal125
 eye=np.array([x+89-i*.56,43.+7*math.cos(i*.04),z-126.-17*math.sin(i*.04)])
 if review:eye=np.array([x+64.-.91*i,49.+.22*i,z-127.-.9*i])
 target=np.array([x*.81+23.,54 if steps else 44,z+24])
 if v43:
  eye=np.array([x+54-1.04*i,44+5*math.cos(i*.066),z-100+9*math.cos(i*.06)])
  target=np.array([x+8,38,z])
 if v46:
  # Pull out to show both the player and the upper edge of the gate.
  eye=np.array([x+105.-1.85*i,84.+24.*math.sin(i*.04),z-174.])
  target=np.array([x*.61-42,80,z+104])
 if v60:
  eye=np.array([x+101.-1.6*i,96.+12.*math.sin(i*.04),z-244.])
  target=np.array([x*.43,119,z+129])
 if v42 and not v105:
  blend=min(1,max(0,(i-24)/31))
  blend=blend*blend*(3-2*blend)
  eye=eye*(1-blend)+np.array([x+42-.6*(i-55),58,z-64])*blend
  target=target*(1-blend)+np.array([x+6,56,z-3])*blend
 if v105:
  # Side track the change of heading and keep the entire body in view.
  yaw=.94*min(1,max(0,(i-65)/20))
  yaw=yaw*yaw*(3.-2.*yaw)
  eye=np.array([x+110*math.sin(.38+yaw),46.,z-110*math.cos(.38+yaw)])
  target=np.array([x+7,37,z])
 v=eye-target;v/=np.linalg.norm(v)
 side=np.cross([0,1,0],v);side/=np.linalg.norm(side)
 view=np.eye(4);view[:3,:3]=np.array([side,np.cross(v,side),v]);view[:3,3]=-view[:3,:3]@eye
 gl('ClearColor',F,F,F,F)(.65-.49*f,.59-.28*f,.55-.14*f,1);gl('Clear',U)(0x4100)
 sky=np.eye(4);sky[:3,3]=eye
 draw(scene['sky'],sky.T,5)
 draw(floor,np.eye(4),2)
 for o in scene['static']:
  if v80 and 'state76' in q and o.get('id76',-1)>=0:
   sy,py=q['state76'][o['id76']]
   if py<-9000:continue
   local=o['matrix'].copy();local[5]=sy;local[13]=py
   draw(o,local,-1 if 'color' in o['attributes'] else o['tex'])
   continue
  if v46 and o['era']!=-1:
   # Review individual props against the advancing radius, as in v3TfFrame.
   r=q['wave'][2]
   passed=math.hypot(o['matrix'][12]+ax-q['wave'][0],o['matrix'][14]+az-q['wave'][1])<r
   if (o['era']==q['era'])!=passed:continue
  elif o['era'] not in (-1,q['era']):continue
  draw(o,o['matrix'],-1 if 'color' in o['attributes'] else o['tex'])
 draw(scene['gate']);draw(scene['hero'],None,3)
 for m,o in zip(q['hands'],scene['hand']):draw(o,m,4 if o['scan'] else 0)
 gl('ReadPixels',I,I,I,I,U,U,P)(0,0,W,H,6408,5121,pix.ctypes.data)
 assert not proc(G,'glGetError',U)()
 rgb=pix[::-1].tobytes();seen.add(hashlib.sha256(rgb).digest())
 if i in [19,38,70]:Image.fromarray(pix[::-1,:,:3]).save(R/(stem+'.png') if i==(38 if review else 19) else Path('/tmp')/('shift%d.png'%i))
 if movie:video.stdin.write(rgb)
if movie:
 video.stdin.close();assert video.wait()==0 and len(seen)==96
print('PASS timeline program and GPU skinning, distinct frames',len(seen))
