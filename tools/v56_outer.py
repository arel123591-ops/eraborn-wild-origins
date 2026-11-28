#!/usr/bin/env python3
"""v56: the rainforest continues past the edge of the Amazon maps: an 1,800-unit belt of photo jungle trees, palms and
shrubs on every side (decoration only, no shadows), denser near the edge, with the river's water and an open lane carried
on out to the horizon where it leaves the map."""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)
rep(" V3.under=U;\n", r""" const O={bush:[],palm:[],jungle:[]};V3.outer=O;
 {const BW=1800,ends=R&&R.pts?[R.pts[0],R.pts[R.pts.length-1]]:[];const lane=(x,y)=>ends.some(p=>(p[0]<m.w/2?x<0:x>m.w)&&Math.abs(y-p[1])<R.hw+50);
  const outN=Math.round(((m.w+2*BW)*(m.h+2*BW)-m.w*m.h)/(S.set.hq===false?22000:11000));let n=0;
  for(let i=0;i<outN*3&&n<outN;i++){const x=-BW+r()*(m.w+2*BW),y=-BW+r()*(m.h+2*BW);if(x>-10&&x<m.w+10&&y>-10&&y<m.h+10)continue;const d=Math.max(-x,x-m.w,-y,y-m.h);if(r()>1.15-d/BW)continue;if(lane(x,y))continue;n++;const t=r();
   if(t<.5)O.jungle.push({x,y,r:60+r()*80});else if(t<.72)O.palm.push({x,y,r:40+r()*35});else O.bush.push({x,y,r:45+r()*45})}
  for(const p of ends){const left=p[0]<m.w/2,x0=left?-BW-200:m.w-20,ww=BW+220;const wm=v3Water(sc,x0,p[1]-R.hw,ww,R.hw*2,'#3a3420');wm.position.y=2}}
 V3.under=U;
""")
rep(" if(V3.under){const U=V3.under;for(const kd of['bush','palm','jungle'])if(U[kd].length)v3Hold(phTex('tree',kd).then(t=>{if(V3.g!==g)return;phTrees(sc,U[kd],t,kd,{under:1})}).catch(()=>{}))}",
    " if(V3.under){const U=V3.under;for(const kd of['bush','palm','jungle'])if(U[kd].length)v3Hold(phTex('tree',kd).then(t=>{if(V3.g!==g)return;phTrees(sc,U[kd],t,kd,{under:1})}).catch(()=>{}))}\n if(V3.outer){const O=V3.outer;for(const kd of['bush','palm','jungle'])if(O[kd].length)v3Hold(phTex('tree',kd).then(t=>{if(V3.g!==g)return;phTrees(sc,O[kd],t,kd,{under:1,far:1})}).catch(()=>{}))}")
rep("if(o&&o.under){mesh.castShadow=false}", "if(o&&o.under){mesh.castShadow=false}if(o&&o.far){mesh.receiveShadow=false;const c=new THREE.Color();for(let i=0;i<list.length;i++){mesh.getColorAt(i,c);c.multiplyScalar(.62);mesh.setColorAt(i,c)}}")
rep("V3.under=null;V3.procTrees=null;", "V3.under=null;V3.outer=null;V3.procTrees=null;")
rep("const fm=new T.MeshBasicMaterial({color:0x3ff0ff,transparent:true,opacity:.12,","const fm=new T.MeshBasicMaterial({color:0x3ff0ff,transparent:true,visible:!g.m.jungle,opacity:.12,")
open(p, 'w', encoding='utf-8').write(s); print('v56 ok')
