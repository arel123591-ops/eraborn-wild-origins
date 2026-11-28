#!/usr/bin/env python3
"""Auto-rig the Tripo Koko mesh with the Meshy-style humanoid skeleton the game retargets (Hips/Spine02/.../LeftUpLeg...).
Joints are placed from measured silhouettes; weights = inverse-distance to bone segments with region masks."""
import json,struct,numpy as np,sys
src,dst=sys.argv[1],sys.argv[2]
b=open(src,'rb').read();l=struct.unpack('<I',b[12:16])[0];J=json.loads(b[20:20+l]);BIN=bytearray(b[20+l+8:])
def acc(i):
    a=J['accessors'][i];bv=J['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
    dt={5126:'<f4',5125:'<u4',5123:'<u2'}[a['componentType']];o=bv.get('byteOffset',0)+a.get('byteOffset',0)
    return np.frombuffer(bytes(BIN[o:o+a['count']*n*np.dtype(dt).itemsize]),dtype=dt).reshape(-1,n) if n>1 else np.frombuffer(bytes(BIN[o:o+a['count']*np.dtype(dt).itemsize]),dtype=dt)
pr=J['meshes'][0]['primitives'][0];P=acc(pr['attributes']['POSITION']).astype(np.float64);N=acc(pr['attributes']['NORMAL']).astype(np.float64)
# joints in source space (x forward, y up, z lateral; character's left = -z)
S=lambda side:side  # side=-1 left, +1 right (z sign)
def jt(side):
    return {'Shoulder':(0.075,0.255,0.05*side),'Arm':(0.072,0.25,0.135*side),'ForeArm':(0.085,0.10,0.19*side),'Hand':(0.13,-0.03,0.232*side),'HandEnd':(0.135,-0.13,0.23*side),
            'UpLeg':(0.11,-0.13,0.075*side),'Leg':(0.08,-0.31,0.098*side),'Foot':(0.08,-0.44,0.115*side),'ToeBase':(0.17,-0.48,0.125*side),'ToeEnd':(0.215,-0.49,0.13*side)}
JP={'Hips':(0.11,-0.10,0),'Spine02':(0.105,-0.02,0),'Spine01':(0.105,0.07,0),'Spine':(0.10,0.17,0),'neck':(0.095,0.29,0),'Head':(0.095,0.33,0),'head_end':(0.10,0.50,0),'headfront':(0.22,0.38,0)}
for nm,sd in(('Left',-1),('Right',1)):
    for k,v in jt(sd).items():JP[nm+k]=v
JP={k:np.array(v,float) for k,v in JP.items()}
parent={'Hips':None,'Spine02':'Hips','Spine01':'Spine02','Spine':'Spine01','neck':'Spine','Head':'neck','head_end':'Head','headfront':'Head'}
for s in('Left','Right'):
    parent.update({s+'Shoulder':'Spine',s+'Arm':s+'Shoulder',s+'ForeArm':s+'Arm',s+'Hand':s+'ForeArm',s+'UpLeg':'Hips',s+'Leg':s+'UpLeg',s+'Foot':s+'Leg',s+'ToeBase':s+'Foot'})
joints=list(parent.keys())  # bones that exist in the skeleton (HandEnd/ToeEnd are only segment ends)
# skinning segments: bone -> (start,end)
seg={'Hips':('Hips','Spine02'),'Spine02':('Spine02','Spine01'),'Spine01':('Spine01','Spine'),'Spine':('Spine','neck'),'neck':('neck','Head'),'Head':('Head','head_end')}
for s in('Left','Right'):
    seg.update({s+'Shoulder':(s+'Shoulder',s+'Arm'),s+'Arm':(s+'Arm',s+'ForeArm'),s+'ForeArm':(s+'ForeArm',s+'Hand'),s+'Hand':(s+'Hand',s+'HandEnd'),
                s+'UpLeg':(s+'UpLeg',s+'Leg'),s+'Leg':(s+'Leg',s+'Foot'),s+'Foot':(s+'Foot',s+'ToeBase'),s+'ToeBase':(s+'ToeBase',s+'ToeEnd')})
x,y,z=P.T;bones=list(seg.keys());D=np.full((len(P),len(bones)),np.inf)
for k,bn in enumerate(bones):
    a,c=JP[seg[bn][0]],JP[seg[bn][1]];ab=c-a;t=np.clip(((P-a)@ab)/(ab@ab),0,1);d=np.linalg.norm(P-(a+t[:,None]*ab),axis=1)
    side=-1 if bn.startswith('Left') else 1 if bn.startswith('Right') else 0
    if 'Arm' in bn or 'Hand' in bn: ok=(side*z>0.128)&(y<0.3)
    elif 'Shoulder' in bn: ok=(side*z>0.03)&(y>0.17)
    elif any(q in bn for q in('UpLeg','Leg','Foot','Toe')): ok=(y<-0.085)&(side*z>-0.01)
    elif bn in('neck','Head'): ok=y>0.25
    else: ok=(np.abs(z)<0.16)|(y>0.2)
    d[~ok]=np.inf;D[:,k]=d
tail=(x<0.02)&(y<0.08)&(y>-0.4)   # bushy tail hangs behind: ride the hips
D[tail]=np.inf;D[tail,bones.index('Hips')]=0.0
bad=~np.isfinite(D).any(1);D[bad,bones.index('Spine02')]=0.05
W=1.0/np.power(D+0.004,4);W[~np.isfinite(D)]=0
idx=np.argsort(-W,axis=1)[:,:4];w=np.take_along_axis(W,idx,1);w/=w.sum(1,keepdims=True);w[w<0.02]=0;w/=w.sum(1,keepdims=True)
jidx=np.array([joints.index(bones[i]) for i in range(len(bones))]);JI=jidx[idx].astype(np.uint8)
print('tail verts',tail.sum(),'fallback',bad.sum())
# rotate so the character faces +z (game convention), left side at +x; feet on y=0, centred
cx=0.105
def tf(p):p=np.asarray(p,float);q=np.empty_like(p);q[...,0]=-p[...,2];q[...,1]=p[...,1]+0.5;q[...,2]=p[...,0]-cx;return q
def tn(n):q=np.empty_like(n);q[...,0]=-n[...,2];q[...,1]=n[...,1];q[...,2]=n[...,0];return q
P2=tf(P).astype('<f4');N2=tn(N).astype('<f4');JW={k:tf(v) for k,v in JP.items()}
def add(data,target=None):
    while len(BIN)%4:BIN.append(0)
    o=len(BIN);BIN.extend(data);bv={'buffer':0,'byteOffset':o,'byteLength':len(data)}
    if target:bv['target']=target
    J['bufferViews'].append(bv);return len(J['bufferViews'])-1
def accessor(arr,ctype,typ,target=None,mm=False):
    v=add(arr.tobytes(),target);a={'bufferView':v,'componentType':ctype,'count':int(arr.shape[0]),'type':typ}
    if mm:a['min']=arr.min(0).tolist();a['max']=arr.max(0).tolist()
    J['accessors'].append(a);return len(J['accessors'])-1
pr['attributes']['POSITION']=accessor(P2,5126,'VEC3',34962,True);pr['attributes']['NORMAL']=accessor(N2,5126,'VEC3',34962)
pr['attributes']['JOINTS_0']=accessor(np.ascontiguousarray(JI),5121,'VEC4',34962);pr['attributes']['WEIGHTS_0']=accessor(w.astype('<f4'),5126,'VEC4',34962)
# skeleton nodes
nodes=[{'name':'koko','mesh':0,'skin':0}];nid={}
for jn in joints:nid[jn]=len(nodes);nodes.append({'name':jn})
for jn in joints:
    p=parent[jn];t=JW[jn]-(JW[p] if p else 0);nodes[nid[jn]]['translation']=[float(v) for v in t]
    if p:nodes[nid[p]].setdefault('children',[]).append(nid[jn])
ibm=[];
for jn in joints:m=np.eye(4);m[:3,3]=-JW[jn];ibm.append(m.T.reshape(-1))
J['nodes']=nodes;J['scenes']=[{'nodes':[0,nid['Hips']]}];J['scene']=0
J['skins']=[{'name':'koko','joints':[nid[j] for j in joints],'skeleton':nid['Hips'],'inverseBindMatrices':accessor(np.array(ibm,'<f4'),5126,'MAT4')}]
J['buffers']=[{'byteLength':len(BIN)}]
js=json.dumps(J,separators=(',',':')).encode();js+=b' '*((4-len(js)%4)%4)
while len(BIN)%4:BIN.append(0)
out=struct.pack('<4sII',b'glTF',2,12+8+len(js)+8+len(BIN))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(BIN),b'BIN\x00')+bytes(BIN)
open(dst,'wb').write(out);print('wrote',dst,len(out),'joints',len(joints))
