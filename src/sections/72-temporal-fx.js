/* ===== 6.9 temporal distortion: the screen-space signature of every time jump =====
   One extra post pass, only enabled while a jump is charging or its wave is spreading (zero cost otherwise):
   a ripple rings out from the hero, colour splits along the ripple (controlled chromatic distortion), thin
   horizontal slices tear for a few frames at the swap (temporal fragmentation) and the screen edges glow in the
   destination era's colour (warm for the past, cyan for the future). Reduced motion turns it off, Reduce flashing
   and the light-effects fallback tone it down. Works for the Colosseum watch, the 6.1 regional relays and Koko's
   forced shifts, because all three run through g.tf (charge T.t, wave T.wave). */
const TFX_FS='uniform sampler2D tDiffuse;uniform float amt;uniform float tm;uniform float asp;uniform vec2 ctr;uniform vec3 tint;varying vec2 vUv;'+
 'float h1(float n){return fract(sin(n)*43758.5453);}'+
 'void main(){vec2 d=vUv-ctr;d.x*=asp;float r=length(d);vec2 dir=r>1e-4?d/r:vec2(0.);dir.x/=asp;'+
 'float front=amt*1.15;float ring=exp(-pow((r-front)*6.,2.));'+
 'float wv=(sin(r*48.-tm*11.)*.0045+ring*.012)*amt;'+
 'float sl=floor(vUv.y*36.);float tear=(h1(sl*12.9898+floor(tm*14.)*78.233)-.5)*.02*smoothstep(.62,1.,amt);'+
 'vec2 uv=vUv+dir*wv+vec2(tear,0.);float ca=amt*(.0025+.006*ring+.004*r);'+
 'vec4 g=texture2D(tDiffuse,uv);vec3 c=vec3(texture2D(tDiffuse,uv+dir*ca).r,g.g,texture2D(tDiffuse,uv-dir*ca).b);'+
 'float edge=smoothstep(.45,1.15,r);c+=tint*(edge*.28+ring*.22)*amt;gl_FragColor=vec4(c,g.a);}';
function tfxMakePass(T){if(!T||!T.ShaderPass)return null;const p=new T.ShaderPass({uniforms:{tDiffuse:{value:null},amt:{value:0},tm:{value:0},asp:{value:1},ctr:{value:new T.Vector2(.5,.5)},tint:{value:new T.Vector3(1,.75,.4)}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:TFX_FS});p.enabled=false;return p}
const TFX={a:0,v:null};
function tfxTarget(g){const T=g&&g.tf;if(!T||reduceMotion)return 0;const ch=T.t>=0?clamp(T.t/TF_CFG.dur,0,1):-1;
 let a=ch>=0?.12+.5*ch*ch:0;if(T.wave)a=Math.max(a,1-clamp(T.wave.t/.85,0,1));
 if(S.set.flashLo===true)a*=.4;if(S.set.shake===false)a*=.5;if(FXLOW)a*=.6;return a}
function tfxUpdate(g,t){const p=V3.tfx;if(!p)return;const tg=tfxTarget(g);TFX.a=tg>TFX.a?tg:TFX.a+(tg-TFX.a)*.25;
 if(TFX.a<.003){TFX.a=0;if(p.enabled)p.enabled=false;return}const u=p.uniforms;p.enabled=true;u.amt.value=TFX.a;u.tm.value=t%97;u.asp.value=W/Math.max(1,H);
 const T=g.tf,era=T.t>=0&&!T.swapped?T.to:T.era,E=TF_ERAS[era]||TF_ERAS[0];/* era 1 is always 2380 CE (cyan), era 0 the historical era (its warm accent colour) */
 const col=era===1?'#59e6ff':(E.col||'#ffcf6a'),n=parseInt(col.slice(1),16);u.tint.value.set((n>>16&255)/255,(n>>8&255)/255,(n&255)/255);

 try{const P=g.P,v=TFX.v||(TFX.v=new THREE.Vector3());v.set(P.x,(Number.isFinite(P.z)?P.z:0)+40,P.y).project(V3.cam);if(v.z<1&&Math.abs(v.x)<1.6&&Math.abs(v.y)<1.6)u.ctr.value.set(v.x*.5+.5,v.y*.5+.5);else u.ctr.value.set(.5,.5)}catch(_){u.ctr.value.set(.5,.5)}}
