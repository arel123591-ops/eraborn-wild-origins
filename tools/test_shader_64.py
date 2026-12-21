#!/usr/bin/env python3
"""Optional Linux Mesa EGL/GLES shader compilation/link QA, using the bundled r128 chunks.
Not a browser test, FPS benchmark, or actual scene render. No external dependencies."""
import ctypes as C, json, os, re, subprocess, tempfile
from pathlib import Path
os.environ.setdefault('EGL_PLATFORM','surfaceless')
os.environ.setdefault('LIBGL_ALWAYS_SOFTWARE','1')
R=Path(__file__).resolve().parents[1]
E=C.CDLL('libEGL.so.1'); G=C.CDLL('libGLESv2.so.2')
I=C.c_int; U=C.c_uint; P=C.c_void_p; S=C.c_char_p
def proc(lib,n,ret,*args):
 f=getattr(lib,n); f.restype=ret; f.argtypes=list(args);return f
get=proc(E,'eglGetDisplay',P,P);init=proc(E,'eglInitialize',U,P,C.POINTER(I),C.POINTER(I))
d=get(None);ma=I();mi=I();assert d and init(d,C.byref(ma),C.byref(mi)), 'EGL initialization unavailable'
choose=proc(E,'eglChooseConfig',U,P,C.POINTER(I),C.POINTER(P),I,C.POINTER(I))
config=P();n=I();attrs=(I*13)(0x3033,1,0x3040,4,0x3024,8,0x3023,8,0x3022,8,0x3021,8,0x3038)
assert choose(d,attrs,C.byref(config),1,C.byref(n)) and n.value,'No GLES2 pbuffer config'
assert proc(E,'eglBindAPI',U,U)(0x30A0)
surface=proc(E,'eglCreatePbufferSurface',P,P,P,C.POINTER(I))(d,config,(I*5)(0x3057,4,0x3056,4,0x3038))
ctx=proc(E,'eglCreateContext',P,P,P,P,C.POINTER(I))(d,config,None,(I*3)(0x3098,2,0x3038))
assert surface and ctx and proc(E,'eglMakeCurrent',U,P,P,P,P)(d,surface,surface,ctx)
print('EGL %s.%s | %s | %s'%(ma.value,mi.value,proc(G,'glGetString',S,U)(0x1F02).decode(),proc(G,'glGetString',S,U)(0x1F01).decode()),flush=True)
create=proc(G,'glCreateShader',U,U); source=proc(G,'glShaderSource',None,U,I,C.POINTER(S),C.POINTER(I)); compile_=proc(G,'glCompileShader',None,U)
siv=proc(G,'glGetShaderiv',None,U,U,C.POINTER(I)); slog=proc(G,'glGetShaderInfoLog',None,U,I,C.POINTER(I),P)
program=proc(G,'glCreateProgram',U); attach=proc(G,'glAttachShader',None,U,U); link=proc(G,'glLinkProgram',None,U)
piv=proc(G,'glGetProgramiv',None,U,U,C.POINTER(I)); plog=proc(G,'glGetProgramInfoLog',None,U,I,C.POINTER(I),P)
delete=proc(G,'glDeleteShader',None,U); deletep=proc(G,'glDeleteProgram',None,U)
def check(id,status,iv,lg,name,src=None):
 v=I();iv(id,status,C.byref(v))
 if not v.value:
  b=C.create_string_buffer(16384);lg(id,len(b),None,b)
  if src: Path('/tmp/era64_failed_shader.glsl').write_text(src)
  raise RuntimeError(name+': '+b.value.decode())
def shader(kind,src,name):
 sh=create(kind);b=S(src.encode());source(sh,1,C.byref(b),None);compile_(sh);check(sh,0x8B81,siv,slog,name,src);return sh
# Read back the actual fused post shader on a tiny deterministic colour tile.
# The legacy program is used as a control, not as a gameplay screenshot.
def post_pixels(pg,look,motion=0):
 proc(G,'glUseProgram',None,U)(pg)
 loc=proc(G,'glGetUniformLocation',I,U,S)
 f1=proc(G,'glUniform1f',None,I,C.c_float);f2=proc(G,'glUniform2f',None,I,C.c_float,C.c_float);f3=proc(G,'glUniform3f',None,I,C.c_float,C.c_float,C.c_float)
 for k,val in [(b'amt',.4),(b'on',1),(b'tm',0),(b'grn',0)]:f1(loc(pg,k),val)
 f1(loc(pg,b'motion79'),motion)
 f2(loc(pg,b'px'),.25,.25)
 f3(loc(pg,b'uLook64'),*look)
 ident=(C.c_float*16)(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)
 matrix=proc(G,'glUniformMatrix4fv',None,I,I,C.c_ubyte,P)
 for k in [b'projectionMatrix',b'modelViewMatrix']:matrix(loc(pg,k),1,0,ident)
 tex=U();proc(G,'glGenTextures',None,I,C.POINTER(U))(1,C.byref(tex))
 proc(G,'glActiveTexture',None,U)(0x84C0);proc(G,'glBindTexture',None,U,U)(0x0DE1,tex)
 param=proc(G,'glTexParameteri',None,U,U,I)
 for k,val in [(0x2801,0x2600),(0x2800,0x2600),(0x2802,0x812F),(0x2803,0x812F)]:param(0x0DE1,k,val)
 pixels=(C.c_ubyte*64)(*[v for i in range(16) for v in (36+i*10,54+i*8,72+i*6,255)])
 proc(G,'glTexImage2D',None,U,I,I,I,I,I,U,U,P)(0x0DE1,0,0x1908,4,4,0,0x1908,0x1401,pixels)
 proc(G,'glUniform1i',None,I,I)(loc(pg,b'tDiffuse'),0)
 verts=(C.c_float*20)(-1,-1,0,0,0,1,-1,0,1,0,-1,1,0,0,1,1,1,0,1,1)
 buffer=U();proc(G,'glGenBuffers',None,I,C.POINTER(U))(1,C.byref(buffer))
 proc(G,'glBindBuffer',None,U,U)(0x8892,buffer);proc(G,'glBufferData',None,U,C.c_ssize_t,P,U)(0x8892,C.sizeof(verts),verts,0x88E4)
 aloc=proc(G,'glGetAttribLocation',I,U,S);enable=proc(G,'glEnableVertexAttribArray',None,U);disable=proc(G,'glDisableVertexAttribArray',None,U)
 pointer=proc(G,'glVertexAttribPointer',None,U,I,U,C.c_ubyte,I,P)
 indices=[]
 for k,size,offset in [(b'position',3,0),(b'uv',2,12)]:
  idx=aloc(pg,k);assert idx>=0;indices.append(idx);enable(idx);pointer(idx,size,0x1406,0,20,P(offset))
 proc(G,'glViewport',None,I,I,I,I)(0,0,4,4);proc(G,'glDrawArrays',None,U,I,I)(5,0,4)
 out=(C.c_ubyte*64)();proc(G,'glReadPixels',None,I,I,I,I,U,U,P)(0,0,4,4,0x1908,0x1401,out)
 err=proc(G,'glGetError',U)();assert err==0,hex(err)
 for idx in indices:disable(idx)
 proc(G,'glDeleteBuffers',None,I,C.POINTER(U))(1,C.byref(buffer));proc(G,'glDeleteTextures',None,I,C.POINTER(U))(1,C.byref(tex))
 return bytes(out)
readback={}
with tempfile.TemporaryDirectory() as tmp:
 p=Path(tmp)/'shaders.json';subprocess.run(['node','tools/test_visual_64.js',str(p)],cwd=R,check=True)
 j=json.loads(p.read_text())
for q in j['cases']:
 # WebGL1/GLSL ES 1 representative normal/material defines and actual r128 expanded chunks.
 # Three normally substitutes light counts, clipping planes and encoding helpers.
 defs='\n'.join('#define '+d for d in q['defines'])+'\n'
 ids=set(re.findall(r'\b(?:NUM_[A-Z0-9_]+|UNION_CLIPPING_PLANES)\b',q['vertex']+q['fragment']))
 defs+=''.join('#define '+x+' 0\n' for x in sorted(ids))
 prefix='precision highp float;\nprecision highp int;\n'+defs
 v=prefix+'''uniform mat4 modelMatrix,modelViewMatrix,projectionMatrix,viewMatrix;
uniform mat3 normalMatrix;uniform vec3 cameraPosition;uniform bool isOrthographic;
attribute vec3 position,normal;attribute vec2 uv,uv2;attribute vec3 color;
#ifdef USE_INSTANCING
attribute mat4 instanceMatrix;
#endif
'''+q['vertex']
 f='#extension GL_OES_standard_derivatives : enable\n'+prefix+'''uniform mat4 viewMatrix;
uniform vec3 cameraPosition;uniform bool isOrthographic;
'''+j['encodings']+'\n'+j['tone']+'''
vec4 linearToOutputTexel(vec4 value){return LinearTosRGB(value);}
vec4 mapTexelToLinear(vec4 value){return sRGBToLinear(value);}
vec4 envMapTexelToLinear(vec4 value){return value;}
vec3 toneMapping(vec3 color){return ACESFilmicToneMapping(color);}
#define TONE_MAPPING
'''+q['fragment']
 vs=shader(0x8B31,v,q['name']+' vertex');fs=shader(0x8B30,f,q['name']+' fragment')
 pg=program();attach(pg,vs);attach(pg,fs);link(pg);check(pg,0x8B82,piv,plog,q['name']+' link')
 if q['name']=='fused_post':
  readback['off']=post_pixels(pg,(.55,.06,0));readback['on']=post_pixels(pg,(.55,.06,1));readback['moving']=post_pixels(pg,(.55,.06,1),1)
 if q['name']=='legacy_post':readback['legacy']=post_pixels(pg,(0,0,0))
 deletep(pg);delete(vs);delete(fs);print('PASS GLES compile+link:',q['name'],flush=True)
print('PASS %d representative shader pairs (not rendered gameplay)'%len(j['cases']))

assert readback['off']==readback['legacy'],'disabled grade must preserve legacy pixels'
assert any(a!=b for a,b in zip(readback['off'],readback['on'])),'grade must visibly change test image'
assert readback['on'][3::4]==readback['off'][3::4],'alpha preserved'
print('PASS actual GLES pixel readback: disabled grade matches legacy exactly; active grade changes RGB and preserves alpha')

assert readback['moving']!=readback['on'] and readback['moving'][3::4]==readback['on'][3::4]
print('PASS 7.9 real GLES motion branch changes RGB, alpha unchanged')
