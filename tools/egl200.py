"""Shared offscreen GLES setup for project rendering tests."""
def setup(width,height,depth=False):
 if width<=0 or height<=0:raise ValueError("Invalid framebuffer dimensions")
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
 if depth: attrs=(I*15)(*list(attrs)[:-1],0x3025,16,0x3038)
 assert choose(d,attrs,C.byref(config),1,C.byref(n)) and n.value,'No GLES2 pbuffer config'
 assert proc(E,'eglBindAPI',U,U)(0x30A0)
 surface=proc(E,'eglCreatePbufferSurface',P,P,P,C.POINTER(I))(d,config,(I*5)(0x3057,width,0x3056,height,0x3038))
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
 return locals()
