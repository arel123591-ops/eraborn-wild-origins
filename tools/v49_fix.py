#!/usr/bin/env python3
"""v49 devil's-advocate fixes: GPU memory freed between missions, env-map render targets released,
crouch 'invisibility' in open ground removed for turrets/drones/bosses, empty-weapon mag key, carve ceiling with jump."""
import sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:100]);s=s.replace(a,b)
FREE=r"""/* v49: free the previous mission's GPU memory. Every mission build left the old scene's geometries, materials and
   textures on the GPU (+~140 geometries / +~22 textures per mission) until iOS killed the app. Shared/cached assets are
   only released from the GPU and re-upload by themselves on next use; textures with no CPU copy (render targets) are skipped. */
function v3FreeScene(sc){if(!sc)return;const geos=new Set(),mats=new Set(),texs=new Set(),sks=new Set();
 sc.traverse(o=>{if(o.geometry)geos.add(o.geometry);const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>x&&mats.add(x));if(o.skeleton)sks.add(o.skeleton)});
 const addT=v=>{if(v&&v.isTexture&&v.image&&(v.image.data||v.image.width||v.image.naturalWidth||(typeof ImageBitmap!=='undefined'&&v.image instanceof ImageBitmap)))texs.add(v)};
 for(const m of mats){for(const k in m)addT(m[k]);if(m.uniforms)for(const k in m.uniforms)addT(m.uniforms[k]&&m.uniforms[k].value)}
 if(sc.background&&sc.background.isTexture)addT(sc.background);texs.delete(sc.environment);
 for(const x of geos)try{x.dispose()}catch(_){}for(const x of mats)try{x.dispose()}catch(_){}for(const x of texs)try{x.dispose()}catch(_){}for(const x of sks)try{x.dispose&&x.dispose()}catch(_){}}
function v3SetEnv(sc,rt){try{if(V3.envRT&&V3.envRT!==rt)V3.envRT.dispose()}catch(_){}V3.envRT=rt;sc.environment=rt.texture}
"""
rep("function v3Build(g){const T=THREE,L=g.L,act=ACTS[g.m.act],sc=new T.Scene();",
    FREE+"function v3Build(g){const T=THREE,L=g.L,act=ACTS[g.m.act];try{if(V3.scene&&V3.scene!==V3.freed){V3.freed=V3.scene;v3FreeScene(V3.scene)}}catch(e){console.warn('free',e)}const sc=new T.Scene();")
rep("try{const es=new T.Scene();es.add(new T.Mesh(new T.SphereGeometry(100,32,16),v3SkyMat(sk,hz,gr,sunc,V3.sunDir,night)));const pm=new T.PMREMGenerator(V3.r);sc.environment=pm.fromScene(es,.04).texture;pm.dispose()}catch(e){}",
    "try{const es=new T.Scene(),em=new T.Mesh(new T.SphereGeometry(100,32,16),v3SkyMat(sk,hz,gr,sunc,V3.sunDir,night));es.add(em);const pm=new T.PMREMGenerator(V3.r);v3SetEnv(sc,pm.fromScene(es,.04));pm.dispose();em.geometry.dispose();em.material.dispose()}catch(e){}")
rep("try{const pm=new T.PMREMGenerator(V3.r);sc.environment=pm.fromEquirectangular(t).texture;pm.dispose()}catch(e){}",
    "try{const pm=new T.PMREMGenerator(V3.r);v3SetEnv(sc,pm.fromEquirectangular(t));pm.dispose()}catch(e){}")
# crouching in open ground no longer makes turrets / drones / bosses ignore you: the shorter range applies only behind cover
rep("if(!e.aggro&&d<(pStance(P)?340:640)&&e.type!=='trooper')e.aggro=true;",
    "if(!e.aggro&&d<640&&e.type!=='trooper'){let hid=false;if(pStance(P)&&d>=340){if(!(e.hidT>g.t)){e.hidT=g.t+.3;e.hidV=!losSee(g,e.x,e.y,P)}hid=e.hidV}if(!hid)e.aggro=true}")
# weapon not yet chosen on frame 0 wrote mags[undefined]
rep("function wpnMag(P){const w=curW(P);if(!w.mag)return Infinity;if(!P.mags)P.mags={};",
    "function wpnMag(P){if(!WPN[P.weapon])P.weapon='darts';const w=curW(P);if(!w.mag)return Infinity;if(!P.mags)P.mags={};")
# inside the pyramid, jumping lifts the camera before the ceiling clamp, not after it
rep("let back=V3.tpBack||124,up=V3.tpUp||74,sho=V3.tpSide??22;if(G&&G.L&&G.L.carve){const cc=camClamp(G.L,P,yaw,back,sho,up);",
    "let back=V3.tpBack||124,up=(V3.tpUp||74)+pz*.8,sho=V3.tpSide??22;if(G&&G.L&&G.L.carve){const cc=camClamp(G.L,P,yaw,back,sho,up);")
rep("tz=P.y+Math.sin(yaw)*140+Math.cos(yaw)*sho*.6;up+=pz*.8;const ex=P.x,","tz=P.y+Math.sin(yaw)*140+Math.cos(yaw)*sho*.6;const ex=P.x,")
# portrait phones: keep every button out of the move-stick half of the screen
rep("body.lefty #tHide{right:auto;left:calc(186px + var(--sal))}",
    "body.lefty #tHide{right:auto;left:calc(186px + var(--sal))}\n@media (max-aspect-ratio:3/4){#stickZone{width:50%}#tJump{right:calc(128px + var(--sar));bottom:calc(94px + var(--sab))}#tHide{right:calc(128px + var(--sar));bottom:calc(166px + var(--sab))}#tFrenzy{right:calc(30px + var(--sar));bottom:calc(204px + var(--sab))}#tSnipe{right:calc(96px + var(--sar));bottom:calc(238px + var(--sab))}#hud.h3d.tch #h3am{display:none}#hud.tch #radio,#hud.tch.hasboss #radio{top:calc(198px + var(--sat));bottom:auto}body.lefty #tJump{left:calc(128px + var(--sal))}body.lefty #tHide{left:calc(128px + var(--sal))}body.lefty #tFrenzy{left:calc(30px + var(--sal))}body.lefty #tSnipe{left:calc(96px + var(--sal))}}")
rep("#hud.h3d.tch #h3am{bottom:calc(210px + var(--sab))}","#hud.h3d.tch #h3am{right:calc(204px + var(--sar));bottom:calc(166px + var(--sab))}")
rep("#hud.h3d.tch #h3am{right:calc(204px + var(--sar));bottom:calc(166px + var(--sab))}","#hud.h3d.tch #h3am{right:calc(204px + var(--sar));bottom:calc(166px + var(--sab))}@media (max-height:440px) and (min-aspect-ratio:4/3){#tSnipe{right:calc(266px + var(--sar));bottom:calc(22px + var(--sab))}#tSonar{bottom:calc(128px + var(--sab))}#hud.h3d.tch #h3am{display:none}#hud.tch #radio,#hud.tch.hasboss #radio{top:calc(124px + var(--sat));bottom:auto;width:min(380px,50vw);padding:5px 12px 6px;font-size:.8rem;line-height:1.3}body.lefty #tSnipe{left:calc(266px + var(--sal))}}")
open(p,'w',encoding='utf-8').write(s);print('v49 ok')
