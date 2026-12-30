#!/usr/bin/env python3
"""Optional Linux Mesa EGL/GLES shader compilation/link QA, using the bundled r128 chunks.
Not a browser test, FPS benchmark, or actual scene render. No external dependencies."""
import sys
combat="--combat-clip" in sys.argv or "--impact" in sys.argv
clip="--storm-clip" in sys.argv or "--combat-clip" in sys.argv
storm="--storm" in sys.argv or clip or combat
city="--city" in sys.argv or storm
troops="--troops" in sys.argv
portrait="--portraits" in sys.argv or troops
from egl200 import setup
globals().update(setup(1280,720,True) if portrait or city else setup(4,4))
# Read back the actual fused post shader on a tiny deterministic colour tile.
# The legacy program is used as a control, not as a gameplay screenshot.
def post_pixels(pg,look,motion=0,grade90=0,blur=0):
 proc(G,'glUseProgram',None,U)(pg)
 loc=proc(G,'glGetUniformLocation',I,U,S)
 f1=proc(G,'glUniform1f',None,I,C.c_float);f2=proc(G,'glUniform2f',None,I,C.c_float,C.c_float);f3=proc(G,'glUniform3f',None,I,C.c_float,C.c_float,C.c_float)
 for k,val in [(b'amt',.4),(b'on',1),(b'tm',0),(b'grn',0)]:f1(loc(pg,k),val)
 f1(loc(pg,b'motion79'),motion);f1(loc(pg,b'city90'),grade90)
 f2(loc(pg,b'blur98'),blur,0)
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
 p=Path(tmp)/'shaders.json';subprocess.run(['node','tools/test_graffiti151.js','--city',str(p),'combat' if combat else 'storm' if storm else 'dry','clip' if clip else 'still'] if city else ['node','tools/test_visual_64.js',str(p)],cwd=R,check=True)
 j=json.loads(p.read_text())
if city:
 from city210 import City
 display=City(G,proc,R,j)
elif portrait:
 from portraits200 import Portrait
 display=Portrait(G,proc,R)
 if "--acting" in sys.argv:display.acting=j["actors66"]
for q in j['cases']:
 if portrait and q['name'] not in (('m_merc_helm','m_merc_beret') if troops else ('m_hero_face73','m_koko_face73')):continue
 # WebGL1/GLSL ES 1 representative normal/material defines and actual r128 expanded chunks.
 # Three normally substitutes light counts, clipping planes and encoding helpers.
 defs='\n'.join('#define '+d for d in q['defines'])+'\n'
 ids=set(re.findall(r'\b(?:NUM_[A-Z0-9_]+|UNION_CLIPPING_PLANES)\b',q['vertex']+q['fragment']))
 defs+=''.join('#define '+x+' 0\n' for x in sorted(ids))
 if portrait or city:defs=defs.replace('NUM_DIR_LIGHTS 0','NUM_DIR_LIGHTS 2')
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
 if city:display.draw(pg,q)
 elif portrait:display.draw(pg,q['name'].replace('_face73',''))
 if q['name']=='fused_post':
  readback['off']=post_pixels(pg,(.55,.06,0));readback['on']=post_pixels(pg,(.55,.06,1));readback['moving']=post_pixels(pg,(.55,.06,1),1)
  blur=post_pixels(pg,(.55,.06,1),blur=1.8);assert blur!=readback['on'] and blur[3::4]==readback['on'][3::4];print('PASS 98 motion blur RGB and alpha')
  g90=post_pixels(pg,(.55,.06,1),0,1);assert g90!=readback['on'] and g90[3::4]==readback['on'][3::4];print('PASS 90 city grading RGB and alpha')
 if q['name']=='legacy_post':readback['legacy']=post_pixels(pg,(0,0,0))
 if city:display.commands.append((pg,q))
 else:deletep(pg)
 delete(vs);delete(fs);print('PASS GLES compile+link:',q['name'],flush=True)
if portrait or city:
 if city and (storm or 'street98' in j) and not clip and not j.get('ridge110'):display.reflect88()
 display.save()
 if clip or '--breach-clip' in sys.argv or '--shift-clip' in sys.argv:display.movie()
 sys.exit(0)
print('PASS %d representative shader pairs (not rendered gameplay)'%len(j['cases']))

assert readback['off']==readback['legacy'],'disabled grade must preserve legacy pixels'
assert any(a!=b for a,b in zip(readback['off'],readback['on'])),'grade must visibly change test image'
assert readback['on'][3::4]==readback['off'][3::4],'alpha preserved'
print('PASS actual GLES pixel readback: disabled grade matches legacy exactly; active grade changes RGB and preserves alpha')

assert readback['moving']!=readback['on'] and readback['moving'][3::4]==readback['on'][3::4]
print('PASS 7.9 real GLES motion branch changes RGB, alpha unchanged')
