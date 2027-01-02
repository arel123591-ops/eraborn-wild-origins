/* ================= 240: clearer people. Detailed soldiers in every mission, light that separates them from the street, sharper cloth, livelier bodies ================= */
const FIG240={fill:{value:.0},rim:{value:null},sharp:{value:0},on:1,hooks:new WeakSet(),n:0};
/* how much: the plain levels of quality keep the old picture */
function fig240Level(){if(typeof S==='undefined'||S.set.photo===false)return 0;const l=gfxLevel();return l<1?0:S.set.batt||FXLOW?.6:l<2?.8:1}
/* The detailed scans came in one brown and one navy suit. Dye the cloth for the land they stand in, with printed camouflage; face, beret and helmet strap keep their own colour. rest97 is the place on the standing body (surface73) */
const DYE240=`uniform vec4 uDye240;uniform float uSeed240;
float h240(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n240(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h240(i),h240(i+vec3(1,0,0)),f.x),mix(h240(i+vec3(0,1,0)),h240(i+vec3(1,1,0)),f.x),f.y),mix(mix(h240(i+vec3(0,0,1)),h240(i+vec3(1,0,1)),f.x),mix(h240(i+vec3(0,1,1)),h240(i+vec3(1,1,1)),f.x),f.y),f.z);}
`,CAMO240=(officer)=>`{float face240=${officer?'smoothstep(1.50,1.53,rest97.y)':'smoothstep(1.525,1.545,rest97.y)*(1.-smoothstep(1.685,1.70,rest97.y))*smoothstep(.02,.045,rest97.z)*(1.-smoothstep(.078,.09,abs(rest97.x)))'},l240=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)),red240=smoothstep(.10,.27,diffuseColor.r-max(diffuseColor.g,diffuseColor.b));
 float k240=uDye240.w*(1.-face240*smoothstep(.02,.07,diffuseColor.r-diffuseColor.b))*(1.-red240*face240);vec3 q240=rest97*vec3(8.5,6.,8.5)+uSeed240;float p240=n240(q240)*.62+n240(q240*2.3+5.1)*.38;
 vec3 a240=uDye240.rgb*mix(vec3(.50,.52,.50),mix(vec3(1.),vec3(1.42,1.30,1.12),smoothstep(.57,.60,p240)),smoothstep(.40,.43,p240));
 /* keep light and shade of the scan, lift its darkest folds a little */diffuseColor.rgb=mix(diffuseColor.rgb,a240*${officer?'min(l240*3.3+.010,.17)':'(l240*1.25+.008)'},k240);}`;
const DYES240={wood:[.72,.84,.42],jungle:[.56,.88,.42],desert:[1.5,1.16,.74],winter:[2.1,2.2,2.3],night:[.66,.74,.86]};
function dye240(kind){const g=typeof G!=='undefined'&&G,th=soldTheatre(),c=DYES240[th]||DYES240.wood,own=!!(g&&g.m&&(g.m.omr||g.m.cont==='as'||g.m.setup==='city')),j=(.86+Math.random()*.26)*(kind==='officer97'?.9:1);return{o:kind==='officer97',c:{value:new THREE.Vector4(c[0]*j,c[1]*j,c[2]*j,own?0:.92)},s:{value:Math.random()*40}}}
/* On every material of a person: the cloth print a little crisper than the picture file, soft light from the sky on the dark side, and a thin light edge. Written into the material's own shader, so it costs one extra sample of the picture */
function fig240(m,kind,dye){if(!m||!m.isMeshStandardMaterial||FIG240.hooks.has(m))return m;FIG240.hooks.add(m);const old=m.onBeforeCompile,prior=m.customProgramCacheKey(),fur=kind==='fur';if(!FIG240.rim.value)FIG240.rim.value=new THREE.Color(.1,.12,.15);
 m.onBeforeCompile=function(sh,r){old.call(this,sh,r);sh.uniforms.uFill240=FIG240.fill;sh.uniforms.uRim240=FIG240.rim;sh.uniforms.uSharp240=FIG240.sharp;if(dye){sh.uniforms.uDye240=dye.c;sh.uniforms.uSeed240=dye.s}
  /* the thread and leather patterns were so coarse that they read as a net; finer and fainter now */const fine=r&&r.capabilities&&r.capabilities.isWebGL2;
  sh.fragmentShader=(dye?DYE240:'')+'uniform float uFill240,uSharp240;uniform vec3 uRim240;\n'+sh.fragmentShader
   .replace('vUv*vec2(616.,773.)','vUv*vec2(1900.,2390.)').replace('1.+.079*thread97*amount97',fine?'1.+.07*thread97*amount97*(1.-smoothstep(.6,2.2,fwidth(weave97.y)))':'1.').replace('.048*near143*leather102*cells155','.008*near143*leather102*cells155').replace('near143*hide143*.054*pore143','near143*hide143*.018*pore143').replace('near143*hide143*.039*pore143','near143*hide143*.012*pore143')
   .replace('#include <map_fragment>',`#include <map_fragment>
 #ifdef USE_MAP
 if(uSharp240>.01){vec3 w240=vec3(.2126,.7152,.0722);float a240=dot(mapTexelToLinear(texture2D(map,vUv)).rgb,w240),b240=dot(mapTexelToLinear(texture2D(map,vUv,2.4)).rgb,w240);
  diffuseColor.rgb*=clamp(1.+uSharp240*(a240-b240)/(b240+.05),.7,1.28);}
 #endif
 ${dye?CAMO240(dye.o):''}`)
   /* the older glow on the cloth was grey-blue and washed the colours out: most of it goes, the real fill below replaces it */
   .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance=mix(totalEmissiveRadiance,emissive+(totalEmissiveRadiance-emissive)*${dye?'.25':fur?'1.':'.6'},step(.001,uFill240));
 #include <emissivemap_fragment>`)
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 if(uFill240>.001){float nv240=clamp(dot(normal,normalize(vViewPosition)),0.,1.),up240=clamp((viewMatrix*vec4(0.,1.,0.,0.)).xyz==vec3(0.)?0.:dot(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)),-1.,1.);
  vec3 c240=diffuseColor.rgb;
  /* fill: strongest where the cloth is darkest, so black and dark green keep their folds */
  reflectedLight.indirectDiffuse+=uRim240*uFill240*(sqrt(max(c240,vec3(0.)))*.20+c240*.9)*(.62+.38*up240)*(.45+.55*nv240);
  float e240=1.-nv240;e240*=e240*e240;reflectedLight.indirectDiffuse+=uRim240*uFill240*e240*(.30+.70*max(0.,up240*.6+.4))*${fur?'.5':'.42'};}`)};
 m.customProgramCacheKey=()=>prior+'|fig240'+(fur?'f':'')+(dye?dye.o?'o':'d':'');m.needsUpdate=true;return m}
{const _h=heroSkin;heroSkin=function(root,finish,id){const l=_h(root,finish,id);for(const m of l)fig240(m,finish==='fur'?'fur':'',finish==='field97'||finish==='officer97'?dye240(finish):null);return l};
 const _s=soldSkin;soldSkin=function(root,e){const l=_s(root,e);for(const m of l)fig240(m);return l};
 const _g=sgMat;sgMat=function(k){const m=_g(k);return k==='glass'?m:fig240(m)}}
function figLight240(g){const k=fig240Level(),h=V3.hemi;FIG240.sharp.value=k*.75;if(!k||!h||!V3.scene){FIG240.fill.value=0;return}
 if(!FIG240.rim.value)FIG240.rim.value=new THREE.Color();/* the colour of the sky, never black, never a lamp */const c=FIG240.rim.value,i=h.intensity;c.setRGB(h.color.r*.45+.55,h.color.g*.45+.53,h.color.b*.45+.50).multiplyScalar(.24+.95*Math.min(1,i));
 FIG240.fill.value=lerp(FIG240.fill.value,k,.1)}

/* ---------- the detailed scans (20 000 faces) walk in every mission on computers with Medium quality or more; phones keep the light soldier except where they already had the others ---------- */
const figScan240=()=>fig240Level()>=.8&&!MOB&&!I.touch&&!S.set.batt&&!(V3.drs<.7);
/* the mission opens when the figures are here, so nobody starts as the light soldier and stays one */function figWait240(){return mercOn()&&MERC_V.some(k=>SCANV[k]&&SCANV[k].loading)}
{const _o=mercOn;mercOn=function(){if(_o())return true;const g=typeof G!=='undefined'&&G;return !!(g&&g.m&&g.v3&&!g.snipe&&!g.lab&&figScan240())};
 /* a crowd keeps the light soldier after the tenth, so a big fight stays smooth */const _m=mercAttach;mercAttach=function(h,e){const g=typeof G!=='undefined'&&G;if(g&&g.en&&!_o()){let n=0;for(const q of SOLD.list)if(q.userData.sold&&q.userData.sold.merc&&q.userData.sold.e&&!q.userData.sold.e.dead)n++;if(n>=(gfxLevel()<2?6:10))return false}return _m(h,e)}}

/* ---------- life: weight from one leg to the other, breath, eyes on the street, hand signals, and a wounded soldier looks wounded. Only pictures; nothing here changes aim, speed or health ---------- */
const GEST240={radio:2.4,point:1.15,wave:1.25,throw:.95};
const ease240=x=>{x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
/* up in .22 s, down in .3 s */const env240=(t,T)=>ease240(t/.22)*ease240((T-t)/.3);
function gesture240(g,e,k){const S0=e.life240;if(!S0||S0.k&&g.t-S0.at<GEST240[S0.k])return false;S0.k=k;S0.at=g.t;return true}
function life240(g,e,yaw,hum){if(e.type!=='trooper'||e.dead||reduceMotion||!hum||!hum.userData)return;const u=hum.userData,B=u.bl;if(!B||!u.chest)return;const q=e.life240||(e.life240={s:(e.seed||Math.random())*40,next:g.t+2+Math.random()*9,was:!!e.aggro}),t=g.t+q.s,idle=1-clamp(B.mov||0,0,1),s=u.s||1,pat=e.ai==='patrol'||!e.ai,far=Math.hypot(e.x-g.P.x,e.y-g.P.y);if(far>1500)return;
 /* weight: stand on one leg, then on the other */const sh=Math.tanh(2.4*Math.sin(t*.55))*idle*(e.aggro?.45:1),S0=u.sold;u.pelvis.rotation.x+=.05*sh;u.torso.rotation.x-=.062*sh;if(u.head)u.head.rotation.x+=.03*sh;
 if(S0&&S0.wrap){if(S0.wz240===undefined)S0.wz240=S0.wrap.position.z;S0.wrap.position.z=S0.wz240+1.05*s*sh}
 /* breath: slow on watch, quick in a fight */const br=Math.sin(t*(e.aggro?3.1:1.75));u.chest.rotation.z+=(e.aggro?.014:.022)*br;if(u.head)u.head.rotation.z-=.012*br;
 /* on watch the head looks along the street, stops, and looks the other way */if(pat&&u.head){const l=Math.tanh(3*Math.sin(t*.62+.7*Math.sin(t*.31)));u.head.rotation.y+=.62*l*(1-.45*(B.mov||0));u.chest.rotation.y+=.13*l*idle}
 const hurt=clamp(1-(e.hp/(e.max||1))/.4,0,1);if(hurt>0){u.torso.rotation.z-=.15*hurt;u.torso.rotation.x+=.07*hurt*(1+.8*Math.sin((u.bl.ph||0)+t*2));if(u.head)u.head.rotation.z+=.09*hurt}
 /* signals: who sees the hero first points; one who goes round waves the others on; a guard talks on the radio */
 if(e.aggro&&!q.was){q.was=true;if(far<900&&!(g.point240>g.t-5)&&!(e.mag===0)){g.point240=g.t;gesture240(g,e,'point')}}
 if(e.ai==='flank'&&q.ai!=='flank'&&!(g.wave240>g.t-6)){g.wave240=g.t;gesture240(g,e,'wave')}q.ai=e.ai;
 if(pat&&!e.aggro&&g.t>q.next){q.next=g.t+9+Math.random()*12;if(idle>.7)gesture240(g,e,'radio')}
 if(q.k){const a=g.t-q.at,T=GEST240[q.k];if(a<0||a>T||e.stun>0||e.mag===0||e.sh231&&e.sh231.hp>0){q.k='';q.w=0}else{q.w=env240(a,T);if(q.k==='radio'&&u.head){u.head.rotation.x-=.16*q.w;u.head.rotation.y-=.12*q.w}else if(q.k==='point')u.chest.rotation.y+=.10*q.w}}else q.w=0}
{const _l=lean240;lean240=function(g,e,yaw,hum){_l(g,e,yaw,hum);try{life240(g,e,yaw,hum)}catch(x){if(!FIG240.err){FIG240.err=1;console.warn('life240',x)}}};
 /* the free hand leaves the rifle for the signal and comes back to it */
 const _s=soldHands;soldHands=function(S0){_s(S0);const e=S0.e,q=e&&e.life240;if(!q||!q.w||!q.k||S0.hsw===undefined||e.dead)return;const A=S0.hsw?{a:S0.B.rua,f:S0.B.rfa,h:S0.B.rha}:{a:S0.B.lua,f:S0.B.lfa,h:S0.B.lha},T=THREE,v=q.v||(q.v=[0,1,2,3].map(()=>new T.Vector3()));if(!A.a||!A.f||!A.h)return;const[a,h,d,c]=v;A.a.getWorldPosition(a);A.h.getWorldPosition(h);const P=G.P,n=Math.hypot(P.x-e.x,P.y-e.y)||1,L=a.distanceTo(A.f.getWorldPosition(c))+c.distanceTo(h);d.set((P.x-e.x)/n,0,(P.y-e.y)/n);
  if(q.k==='radio'){if(!S0.B.head)return;S0.B.head.getWorldPosition(c);/* beside the ear, on the side of this arm */c.y+=1.5;d.subVectors(a,c);d.y=0;d.normalize();c.addScaledVector(d,5.2)}
  else if(q.k==='point'){c.copy(a).addScaledVector(d,Math.min(L,a.distanceTo(c)*2)*.96);c.y+=2}
  else if(q.k==='throw'){/* back behind the ear, then over and through */const p=clamp((G.t-q.at-.3)/.2,0,1);c.copy(a).addScaledVector(d,-8+22*p);c.y+=13-7*p}
  else{/* the whole arm beckons twice */const w=Math.sin((G.t-q.at)*10);c.copy(a).addScaledVector(d,6+4*w);c.y+=15+3*w}
  c.sub(h).multiplyScalar(q.w).add(h);ikArm(A.a,A.f,A.h,c)};
 /* the hero breathes and shifts weight too, a little, and never while aiming through the sight */
 const _a=v3AnimHuman2;v3AnimHuman2=function(o,m,dt,t,face,rk,s,st){_a(o,m,dt,t,face,rk,s,st);if(o!==V3.hero||reduceMotion)return;const u=o.userData,B=u.bl,g=typeof G!=='undefined'&&G;if(!B||!g||!u.chest||g.demo)return;const idle=(1-clamp(B.mov||0,0,1))*(1-(B.air67||0))*(1-(B.climb67||0))*(1-clamp(V3.ads||0,0,1));if(idle<.02)return;const sh=Math.tanh(2.2*Math.sin(g.t*.47))*idle,br=Math.sin(g.t*1.6)*idle;u.pelvis.rotation.x+=.034*sh;u.torso.rotation.x-=.042*sh;u.chest.rotation.z+=.014*br;if(u.head){u.head.rotation.x+=.02*sh;u.head.rotation.z-=.008*br}};}
if(window.__QA)window.__FIG240={fig240Level,figScan240,env240,gesture240,DYES240,FIG240,HW,SOLD,VIS64,SCANV,mercOn,figWait240};
