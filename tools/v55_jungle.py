#!/usr/bin/env python3
"""v55: the Amazon missions become real rainforest. Hundreds of extra canopy trees that block only at the trunk (you
squeeze between trunks under the canopy), photo palms mixed into the photo jungle trees, lianas hanging from the canopy,
and a dense understory you wade through (elephant-ear leaves, ferns, understory palms, heliconia, saplings, buttress roots)
that never blocks movement or shots."""
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:120]); s = s.replace(a, b)

# --- level: extra canopy trees (trunk-only collision) for jungle maps
rep(" for(const k of L.rocks){\n  const nk=Math.floor(rng()*(m.dense?9:4));",
    """ if(m.jungle){const N=Math.round(m.w*m.h/(m.jungle.per||9000));let t2=0,n2=0;while(n2<N&&t2++<N*6){const x=60+rng()*(m.w-120),y=60+rng()*(m.h-120),r=70+rng()*80;if(L.start&&hyp(x-L.start.x,y-L.start.y)<220)continue;if(L.rocks.some(o=>hyp(o.x-x,o.y-y)<o.cr+r*.18+46))continue;L.rocks.push({x,y,r,cr:r*.17,jt:1,pts:[1,1,1,1,1,1,1,1,1,1,1],rot:rng()*TAU});n2++}}
 for(const k of L.rocks){
  const nk=Math.floor(rng()*(k.jt?3:m.dense?9:4));""")
rep(" if(act.tree!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100){k.tree=true;",
    " if(k.jt||act.tree!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100){k.tree=true;")
rep("if(!k.spr)k.spr=(act.tree!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100)?treeSprite(k,act.tree):rockSprite(k,g.m.act);",
    "if(!k.spr)k.spr=(k.jt||act.tree!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100)?treeSprite(k,act.tree):rockSprite(k,g.m.act);")
rep("const isTree=st!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100;",
    "const isTree=k.jt||st!=='none'&&(Math.floor(k.x*7+k.y*3))%100<(act.treeP??.6)*100;")
# photo palms share the photo-tree pass: every fourth jungle tree is a palm
rep("  V3.treeList.push({x:k.x,y:k.y,r:R});\n", "  if(k.jt&&(Math.floor(k.x+k.y)%4)===0)(V3.palmList||(V3.palmList=[])).push({x:k.x,y:k.y,r:R*.9});else V3.treeList.push({x:k.x,y:k.y,r:R});\n")
rep("V3.treeList=[];V3.procTrees=null;", "V3.treeList=[];V3.palmList=null;V3.under=null;V3.procTrees=null;")
rep("function phTrees(sc,list,tex,kind){","function phTrees(sc,list,tex,kind,o){")
rep("mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;lifeTreeWind(mesh);sc.add(mesh);V3.needCompile=true;\n if(V3.procTrees)","if(o&&o.under){mesh.castShadow=false}mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;lifeTreeWind(mesh);sc.add(mesh);V3.needCompile=true;\n if(o&&o.under)return;if(V3.procTrees)")
rep("if(act.tree!=='none'&&V3.treeList&&V3.treeList.length){const kind=TREE_OF[act.tree]||'oak';v3Hold(phTex('tree',kind).then(t=>{if(V3.g!==g)return;phTrees(sc,V3.treeList,t,kind)}).catch(()=>{}))}}",
    "if(act.tree!=='none'&&V3.treeList&&V3.treeList.length){const kind=TREE_OF[act.tree]||'oak';v3Hold(phTex('tree',kind).then(t=>{if(V3.g!==g)return;phTrees(sc,V3.treeList,t,kind)}).catch(()=>{}))}\n if(V3.palmList&&V3.palmList.length){const pl=V3.palmList;v3Hold(phTex('tree','palm').then(t=>{if(V3.g!==g)return;phTrees(sc,pl,t,'palm')}).catch(()=>{}))}\n if(V3.under){const U=V3.under;for(const kd of['bush','palm','jungle'])if(U[kd].length)v3Hold(phTex('tree',kd).then(t=>{if(V3.g!==g)return;phTrees(sc,U[kd],t,kd,{under:1})}).catch(()=>{}))}}")
# --- 3D: understory + lianas (decor only)
rep(" // landmark\n if(L.lm)v3Landmark(g,sc,B);", " if(g.m.jungle)guard('jungle',()=>v3Jungle(g,sc,B,BT));\n // landmark\n if(L.lm)v3Landmark(g,sc,B);")
rep("/* darker inside: hemisphere + sun fade", r"""/* v55 rainforest understory: decoration only (no collision, never blocks shots) */
function v3Jungle(g,sc,B,BT){const L=g.L,m=g.m,r=mulberry(m.seed*7+11),R=L.river,lm=L.lm,C=L.carve;
 const free=(x,y)=>{if(R&&R.res){for(let i=0;i<R.res.length;i+=2){const p=R.res[i];if(Math.abs(p[0]-x)<R.hw+60&&hyp(p[0]-x,p[1]-y)<R.hw+30)return false}}
  if(C){const z=C.z;if(x>z.x0-30&&x<z.x1+30&&y>z.y0-30&&y<z.y1+30)return false}if(lm&&lm.w&&Math.abs(x-lm.x)<lm.w/2+20&&Math.abs(y-lm.y)<(lm.h||lm.w)/2+20)return false;
  if(hyp(x-L.start.x,y-L.start.y)<90)return false;if(L.ext&&hyp(x-L.ext.x,y-L.ext.y)<60)return false;return true};
 const U={bush:[],palm:[],jungle:[]};const area=m.w*m.h,N=Math.round(area/(m.jungle.under||3800)*(S.set.hq===false?.45:1));let placed=0;
 for(let i=0;i<N*2&&placed<N;i++){const x=r()*m.w,y=r()*m.h;if(!free(x,y))continue;placed++;const t=r();
  if(t<.56)U.bush.push({x,y,r:30+r()*34});else if(t<.8)U.palm.push({x,y,r:18+r()*14});else U.jungle.push({x,y,r:22+r()*16})}
 V3.under=U;
 // lianas hanging from the canopy trees (bark-textured)
 for(const k of L.rocks){if(!k.jt||r()>.5)continue;const R2=k.r,n=1+Math.floor(r()*3);for(let i=0;i<n;i++){const a=r()*TAU,d=R2*(.3+r()*.5),h=R2*(1.4+r()*1.2);B.cyl(1.4,h,k.x+Math.cos(a)*d,0,k.y+Math.sin(a)*d,{col:'#5a5a34',rx:(r()-.5)*.1,rz:(r()-.5)*.1})}}}
/* darker inside: hemisphere + sun fade""")
# --- missions: sa1 and sa4 are jungle
rep("name:'River of the Amazons',kind:'Mission',w:3600,h:3000,dense:2.4,", "name:'River of the Amazons',kind:'Mission',w:3600,h:3000,dense:2.4,jungle:{per:16000,under:7000},")
rep("lmPos:[.5,.22],interior:'jade',lmToo:true,dense:2.4,", "lmPos:[.5,.22],interior:'jade',lmToo:true,dense:2.4,jungle:{per:16000,under:7000},")
rep("V3.grass=(V3_GRASS[g.m.act]&&!L.river&&","V3.grass=(V3_GRASS[g.m.act]&&!L.river&&")
rep("lifeTreeWind(mesh);sc.add(mesh);V3.needCompile=true;\n if(o&&o.under)return;","lifeTreeWind(mesh);treeNearFade(mesh.material);sc.add(mesh);V3.needCompile=true;\n if(o&&o.under)return;")
rep("function lifeTreeWind(mesh){", "/* foliage right in front of the camera dissolves (dithered) so leaves never fill the screen in first or third person */\nfunction treeNearFade(m){const prev=m.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{prev&&prev(sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\\n{float cd=length(vViewPosition);float th=clamp((105.0-cd)/65.0,0.0,1.0);float n=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5453);if(n<th)discard;}')};m.customProgramCacheKey=()=>'tree-wind-near';m.needsUpdate=true}\nfunction lifeTreeWind(mesh){")
open(p, 'w', encoding='utf-8').write(s); print('v55 ok')
