"""Run the game's sky function on the bundled panorama in a GLES pbuffer.
Requires the same Mesa runtime as test_shader_64 and ffmpeg. No game UI or post."""
from pathlib import Path
import sys
W,H=960,360
root=Path(__file__).resolve().parents[1]
from egl200 import setup
globals().update(setup(W,H))
info=json.loads(subprocess.check_output(['node','tools/test_sky142.js','--json'],cwd=root))
vs='attribute vec2 position; varying vec3 ray142;void main(){gl_Position=vec4(position,0.,1.);ray142=vec3(-.575-position.x*.96,.245+position.y*.442,.818-position.x*.68);}'
fs='precision highp float; uniform sampler2D pano;\n'+info['code']+'''
void main(){
 vec3 d=normalize(ray142);
 vec2 uv=vec2(fract(YAW142+atan(d.z,d.x)/6.2831853),.56+asin(d.y)/3.14159265);
 vec3 raw=texture2D(pano,vec2(uv.x,1.-uv.y)).rgb;
 vec3 c=mix(raw/12.92,pow((raw+.055)/1.055,vec3(2.4)),step(vec3(.04045),raw));
 c=max(vec3(0.),sky142(c,d));
 gl_FragColor=vec4(mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(vec3(.0031308),c)),1.);
}'''
fs=fs.replace('YAW142',str(info['yaw']/6.283185307179586))
pg=program()
for typ,code in [(0x8B31,vs),(0x8B30,fs)]:attach(pg,shader(typ,code,'panorama'))
link(pg);check(pg,0x8B82,piv,plog,'sky')
proc(G,'glUseProgram',None,U)(pg)
raw=subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(root/'assets/sky_med.jpg'),'-f','rawvideo','-pix_fmt','rgba','-'])
assert len(raw)==3840*1920*4
tex=U();proc(G,'glGenTextures',None,I,C.POINTER(U))(1,C.byref(tex));proc(G,'glBindTexture',None,U,U)(0xDE1,tex)
for k,x in [(0x2801,0x2601),(0x2800,0x2601),(0x2802,0x812F),(0x2803,0x812F)]:proc(G,'glTexParameteri',None,U,U,I)(0xDE1,k,x)
proc(G,'glTexImage2D',None,U,I,I,I,I,I,U,U,P)(0xDE1,0,0x1908,3840,1920,0,0x1908,0x1401,raw)
verts=(C.c_float*8)(-1,-1,1,-1,-1,1,1,1)
idx=proc(G,'glGetAttribLocation',I,U,S)(pg,b'position');proc(G,'glEnableVertexAttribArray',None,U)(idx)
proc(G,'glVertexAttribPointer',None,U,I,U,C.c_ubyte,I,P)(idx,2,0x1406,0,0,verts)
loc=proc(G,'glGetUniformLocation',I,U,S)
proc(G,'glViewport',None,I,I,I,I)(0,0,W,H)
proc(G,'glUniform1f',None,I,C.c_float)(loc(pg,b'grade170'),1.)
parts=[]
for frame in info['frames'][:4]+[info['frames'][3]]:
 if len(parts)==4:proc(G,'glUniform1f',None,I,C.c_float)(loc(pg,b'grade170'),0.)
 for k,name in [('dir',b'dir142'),('phase',b'phase142')]:
  vals=frame[k];proc(G,'glUniform%df'%len(vals),None,I,*([C.c_float]*len(vals)))(loc(pg,name),*vals)
 proc(G,'glDrawArrays',None,U,I,I)(5,0,4)
 out=(C.c_ubyte*(W*H*4))();proc(G,'glReadPixels',None,I,I,I,I,U,U,P)(0,0,W,H,0x1908,0x1401,out)
 assert proc(G,'glGetError',U)()==0
 parts.append(bytes(out))
assert parts.pop()!=parts[3], 'Night grade disabled and enabled pixels must differ'
assert len(set(parts))==4
print('PASS sky142 GLES compile, link and four distinct pixel buffers')
if len(sys.argv)>1:
 subprocess.run(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',f'{W}x{H}','-i','-','-vf','vflip,tile=1x4:padding=3','-frames:v','1',sys.argv[1]],input=b''.join(parts),check=True)
