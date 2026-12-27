// 23.0. Normalized sockets on the existing aligned meshes, independent of skin.
const SOCKET230={
 darts:[.46,.23,.00,.00],smg:[.43,.22,.69,.32],
 shotgun:[.38,.24,.65,.41],launcher:[.34,.28,.62,.38]
};
function anchor230(mesh,k,point,hand=false,travel=0){
 const b=mesh?.geometry?.boundingBox,r=SOCKET230[k];
 if(!mesh?.visible||!b||!r||(hand&&!r[2]))return false;
 const x=hand?r[2]-(k==='shotgun'?.105*travel:0):r[0],y=hand?r[3]:r[1];
 point.set(b.min.x+(b.max.x-b.min.x)*x,b.max.y-(b.max.y-b.min.y)*y,
  hand?(b.min.z+b.max.z)*.5:b.max.z);
 if(hand)mesh.updateWorldMatrix(true,false);
 mesh.localToWorld(point);
 return Number.isFinite(point.x+point.y+point.z)
}
function recoil230(state,t,origin56=state?.shot){
 if(!state||state.shot<0||state.loading||state.equipPose>0)return 0;
 const age=t-origin56;if(!(age>=0&&age<.30))return 0;
 const profile=HAND68[state.key];
 if(!profile)return 0;
 const speed=profile.settle;
 return profile.kick*Math.sin(age*(18+speed))*Math.exp(-age*speed)*(1-age/.30)
}
function pump230(state,t){
 if(state?.key!=='shotgun'||state.shot<0||state.loading)return 0;
 const u=(t-state.shot-.095)/.32;
 return u>0&&u<1?Math.sin(u*Math.PI)**2:0
}
function eject230(g,sold,weapon,seq){
 const d=sold.muzD,has=sold.port230&&sold.portKey230===weapon;
 const p=has?sold.port230:sold.muz,back=has?0:7;
 const random=mulberry((g.m?.seed||23)^Math.imul(seq||1,233));
 const speed=55+30*random(),pull=5+15*random();
 const c=GF.free230.pop()||{};
 c.x=p.x-d.x*back;c.y=p.y+(has?0:1);c.z=p.z-d.z*back;
 c.vx=-d.z*speed-d.x*pull;c.vz=d.x*speed-d.z*pull;c.vy=60+35*random();
 c.rx=6*random();c.ry=6*random();c.wx=48*random()-24;c.wy=36*random()-18;
 c.l=2.4;c.b=0;c.gy=(g.P.z||0)+.5;c.big=weapon==='shotgun';c.rem=0;
 GF.sh.push(c)
}
function casing230(c,dt){
 const h=1/120;
 c.rem+=Number.isFinite(dt)?Math.max(0,Math.min(.1,dt)):0;
 while(c.rem+1e-10>=h){
  c.rem-=h;c.vy-=520*h;c.x+=c.vx*h;c.y+=c.vy*h;c.z+=c.vz*h;c.rx+=c.wx*h;c.ry+=c.wy*h;
  if(c.y>c.gy)continue;
  c.y=c.gy;
  if(c.vy<-25&&c.b<3){
   c.b++;c.vy*=-.34;c.vx*=.55;c.vz*=.55;c.wx*=.5;c.wy*=.5
  }else{
   c.vy=0;c.vx*=.92774;c.vz*=.92774;c.wx*=.93551;c.wy*=.93551;
   c.rx+=(Math.round(c.rx/Math.PI)*Math.PI-c.rx)*.07996
  }
 }
}

// 24.0. Contacts from the simulation (not the last sampled tracer position).
// 0 masonry, 1 wood, 2 metal, 3 blast. No progression or damage decisions here.
const CONTACT240=new WeakMap(),HIT240=new WeakMap();
function material240(d){
 if(!d)return 0;
 if(d.surface240!=null)return d.surface240;
 if(d.room190||d.kind65===0||d.tree||d.prop==='ustall')return 1;
 if(d.prop==='ucar'||d.metal||d.armored)return 2;
 return 0
}
function record240(g,kind,x,y,z,vx,vz,radius){
 if(!g.v3||g.snipe||g.demo||reduceMotion||S.set.batt||S.set.visual64===false||
  !Number.isFinite(x+y+z+vx+vz+radius+g.t))return;
 const era=g.tf?.era??null;
 let s=CONTACT240.get(g);
 if(!s){s={items:[],spare:[],era,rev:0,serial:0,t:g.t};CONTACT240.set(g,s)}
 if(s.era!==era||s.t>g.t){while(s.items.length)s.spare.push(s.items.pop());s.era=era}
 s.t=g.t;
 const a=s.items;
 let e;
 if(a.length>=32){
  // Prefer dropping a minor contact over a recent explosion.
  let i=a.findIndex(q=>q.kind!==3||g.t-q.t>1.2);
  if(i<0&&kind!==3)return;
  e=a.splice(Math.max(0,i),1)[0]
 }else e=s.spare.pop()||{};
 const len=Math.hypot(vx,vz)||1;
 e.t=g.t;e.x=x;e.y=Math.max(1,y);e.z=z;e.dx=vx/len;e.dz=vz/len;
 e.kind=kind;e.r=kind===3?Math.max(24,Math.min(165,radius)):1;
 e.id=++s.serial;e.life=kind===3?1.48:.56;a.push(e);s.rev++
}
function react240(g,e,vx,vz,power,head=false,height=null){
 if(!g.v3||!e||e.dead||reduceMotion||S.set.shake===false)return;
 const l=Math.hypot(vx,vz);
 if(!(l>.001)||!Number.isFinite(l+power+g.t))return;
 const h=HIT240.get(e)||{};
 h.dx=vx/l;h.dz=vz/l;h.era=g.tf?.era??null;h.t=g.t;
 h.weight=Math.min(1,.36+power*.17)*(e.boss?.48:1);h.head=head;
 // Classify visuals separately from authoritative damage and headshot rules.
 h.zone=head?'head':'chest';
 if(!head&&Number.isFinite(height)){
  const v=KC._v||(KC._v=new THREE.Vector3()),r=hsHeadPos(e,v);
  if(r){
   const below=(v.y-height)/r.s;
   h.zone=below>30?'legs':below>18?'abdomen':'chest'
  }
 }
 HIT240.set(e,h)
}
function followImpact51(age,weight){
 if(!(age>.05&&age<.36))return 0;
 const p=(age-.05)/.31;
 return weight*Math.sin(p*Math.PI)**2*(1-.46*p)
}
function lean240(g,e,yaw,hum){
 const h=HIT240.get(e);if(!h||!hum?.userData)return;
 const age=g.t-h.t;
 if(age<0||age>.36||h.era!==(g.tf?.era??null)||reduceMotion||S.set.shake===false){HIT240.delete(e);return}
 const u=hum.userData,side=h.dz*Math.cos(yaw)-h.dx*Math.sin(yaw);
 const front=h.dx*Math.cos(yaw)+h.dz*Math.sin(yaw);
 const amp=h.weight*Math.sin(age*14.5)*Math.exp(-age*7)*(1-age/.36);
 const brace=h.weight*Math.sin(Math.PI*age/.36)*Math.exp(-age*3);
 // Delayed counterbalance, sampled on the same clock as the impact.
 const follow51=followImpact51(age,h.weight);
 if(u.torso){
  u.torso.rotation.x-=side*follow51*(h.zone==='legs'?.16:.095);
  u.torso.rotation.z+=front*follow51*(h.zone==='abdomen'?.22:.10)
 }
 if(u.head)u.head.rotation.y-=side*follow51*(h.head?.19:.085);
 if(h.zone==='legs'&&u.legs){
  const pair=u.legs[side<0?0:1];
  if(pair){
   pair[0].rotation.z+=.31*brace;
   pair[1].rotation.z-=.59*brace;
   pair[2].rotation.z+=.28*brace
  }
  if(u.torso)u.torso.rotation.x+=.17*brace*(side<0?-1:1)
 }else if(h.zone==='abdomen'&&u.torso){
  u.torso.rotation.z-=.36*brace;
  if(u.head)u.head.rotation.z+=.17*brace
 }else if(h.zone==='chest'&&u.arms){
  const arm=u.arms[side<0?0:1];
  if(arm)arm[0].rotation.z-=.29*brace
 }
 if(u.chest){u.chest.rotation.x+=side*.23*amp;u.chest.rotation.z-=front*.16*amp;u.chest.rotation.y+=side*.18*amp}
 if(u.head){u.head.rotation.x+=side*(h.head?.32:.12)*amp;u.head.rotation.z-=front*(h.head?.26:.10)*amp}
}

// 25.0. Shared procedural effect batch. Compute trajectories in the vertex shader
// from simulation timestamps. No full-screen pass or wall-clock particle timers.
const QUADS250=256;
function build250(){
 const T=THREE,geo=new T.BufferGeometry(),uv=[],idx=[];
 for(let i=0;i<QUADS250;i++){
  const j=i*4;idx.push(j,j+1,j+2,j,j+2,j+3);uv.push(-1,-1,1,-1,1,1,-1,1)
 }
 geo.setIndex(idx);geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 for(const [key,n] of [['position',3],['event250',4],['vector250',3]])
  geo.setAttribute(key,new T.BufferAttribute(new Float32Array(QUADS250*4*n),n).setUsage(T.DynamicDrawUsage));
 const mat=new T.ShaderMaterial({
  uniforms:{time250:{value:0},wind250:SHOW77.wind},
  depthWrite:false,transparent:true,toneMapped:false,side:T.DoubleSide,
  vertexShader:`
   attribute vec4 event250;
   attribute vec3 vector250;
   uniform float time250,wind250;
   varying vec2 vShape;
   varying vec4 vColour;
   varying vec3 vType;
   void main(){
    float age=time250-event250.x;
    float id=event250.z,kind=event250.y,size=event250.w;
    float hash=fract(vector250.z*.618034+id*.7548777);
    float phase=fract(hash*17.34+id*.393);
    bool blast=kind>2.5;
    float life=blast?1.48:.56;
    vec3 p=position;
    vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
    vec3 up=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
    vShape=uv;vType=vec3(0.,hash,age);vColour=vec4(0.);
    if(age<0.||age>=life){gl_Position=vec4(2.,2.,2.,1.);return;}
    float angle=6.283185*hash;
    vec2 radial=vec2(cos(angle),sin(angle));
    if(blast&&id<.5){
     // Dust skirt follows the ground, fast expansion then slow dissipation.
     float spread=1.-pow(1.-min(1.,age*1.7),3.);
     p.xz+=uv*size*(.1+.94*spread);
     vColour=vec4(.89,.62,.35,.58*(1.-smoothstep(.02,.53,age)));
     vType.x=1.;
    }else if(blast&&id<7.5){
     float t=max(0.,age-.07*phase);
     p.xz+=radial*size*(.06+.17*phase+.12*t);
     p.y+=size*(.12+t*(.52+.32*phase));
     p.x+=wind250*t*t*45.;
     float width=size*(.16+.28*min(1.,t*1.65)+.10*hash);
     p+=width*(right*uv.x+up*uv.y);
     vColour=vec4(mix(vec3(.18,.135,.1),vec3(.064,.073,.09),smoothstep(.1,.75,t)),
        .81*smoothstep(.015,.17,t)*(1.-smoothstep(.38,1.42,age)));
     vType.x=2.;
    }else if(blast&&id<14.5){
     float t=age*(1.35+.66*phase);
     p.xz+=radial*size*(.05+.21*phase);
     p.y+=size*(.08+.52*t+.1*hash);
     float width=size*(.12+.27*smoothstep(0.,.22,t))*(1.-.75*smoothstep(.25,.94,t));
     p+=width*(right*uv.x+up*uv.y);
     vColour=vec4(1.,.55,.07,1.-smoothstep(.18,.89,t));
     vType.x=3.;vType.z=t;
    }else if(!blast&&id<1.5){
     float d=age/.56;
     p.xz-=vector250.xy*(6.+16.*d);
     p.xz+=radial*d*10.;p.y+=15.*d;
     p+=(right*uv.x+up*uv.y)*(5.+d*24.);
     vec3 tone=kind<.5?vec3(.62,.56,.47):kind<1.5?vec3(.48,.29,.12):vec3(.53,.61,.66);
     vColour=vec4(tone,(1.-d)*(kind>1.5?.28:.66));vType.x=2.;
    }else{
     bool hot=kind>1.5;
     float speed=blast?size*(.52+1.19*phase):hot?110.+115.*phase:42.+67.*phase;
     vec2 planar=blast?radial:radial*.61-vector250.xy*.79;
     vec3 vel=vec3(planar.x,blast?.76+hash:.32+.76*hash,planar.y)*speed;
     float gravity=blast?298.:398.;
     if(!blast)p.xz-=vector250.xy*5.;
     p+=vel*age;p.y-=.5*gravity*age*age;
     vec3 motion=mat3(viewMatrix)*(vel-vec3(0.,gravity*age,0.));
     vec2 axis=motion.xy/max(.01,length(motion.xy));
     float length250=hot?clamp(length(motion.xy)*.039,1.8,11.):kind>.5?3.2:1.6;
     vec3 along=axis.x*right+axis.y*up,across=axis.x*up-axis.y*right;
     float fade=(1.-smoothstep(blast?.33:.09,blast?1.15:.48,age))*smoothstep(-1.,2.,p.y);
     p+=along*length250*uv.x+across*(hot?.62:.92)*uv.y;
     vec3 tone=hot?mix(vec3(1.,.82,.25),vec3(1.,.145,.009),hash):kind>.5?vec3(.42,.19,.06):vec3(.35,.32,.29);
     vColour=vec4(tone,fade);vType.x=hot?4.:5.;
    }
    vColour.a*=1.-smoothstep(760.,1480.,length(cameraPosition-p));
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 vShape;
   varying vec4 vColour;
   varying vec3 vType;
   void main(){
    vec2 p=vShape;float r=length(p),t=vType.z;
    float a=vColour.a;vec3 c=vColour.rgb;
    if(vType.x<1.5)a*=1.-smoothstep(.014,.15,abs(r-.78));
    else if(vType.x<3.5){
     vec2 q=p*6.+vec2(vType.y*27.,t*4.);
     float grain=sin(q.x+1.6*sin(q.y))*cos(q.y-.9*cos(q.x))+.42*sin(2.7*q.x-1.2*q.y);
     float edge=r+.125*grain;
     a*=1.-smoothstep(.37,1.,edge);
     if(vType.x>2.5){
      float heat=clamp(1.22-.9*edge-.81*t,0.,1.);
      c=mix(vec3(.72,.049,.006),vec3(1.,.52,.045),smoothstep(.03,.74,heat));
      c=mix(c,vec3(1.,.96,.68),smoothstep(.55,.98,heat));
     }else c*=1.+.17*grain;
    }else if(vType.x<4.5)a*=(1.-abs(p.y))*(.65+.35*p.x);
    else a*=1.-smoothstep(.7,1.,r);
    gl_FragColor=vec4(c,a);
    #include <encodings_fragment>
   }`
 });
 const m=new T.Mesh(geo,mat);m.name='Impact 25';m.frustumCulled=false;m.renderOrder=3;
 geo.setDrawRange(0,0);m.visible=false;return m
}
function batch250(s,mesh,low){
 const geo=mesh.geometry,{position,event250,vector250}=geo.attributes;
 let n=0;
 // New blasts first. Remaining capacity belongs to nearby material hits.
 const cap=low?88:QUADS250;
 for(let pass=0;pass<2;pass++)for(let j=s.items.length-1;j>=0;j--){
  const e=s.items[j],blast=e.kind===3;
  if(blast!==(pass===0))continue;
  const count=blast?(low?18:34):(low?4:10);
  if(n+count>cap)break;
  for(let k=0;k<count;k++,n++)for(let i=n*4;i<n*4+4;i++){
   position.setXYZ(i,e.x,e.y,e.z);
   event250.setXYZW(i,e.t,e.kind,k,e.r);vector250.setXYZ(i,e.dx,e.dz,e.id%997)
  }
 }
 geo.setDrawRange(0,6*n);
 for(const a of [position,event250,vector250]){
  a.updateRange.offset=0;a.updateRange.count=n*4*a.itemSize;if(n)a.needsUpdate=true
 }
 mesh.userData.rev=s.rev;mesh.userData.low=low;mesh.userData.owner=s
}
function illuminate250(light,e,age){
 if(e.kind===3&&age>=0&&age<.38&&S.set.shake!==false){
  const power=e.r*(1-age/.38)**2;
  if(power>light.w){light.x=e.x;light.y=e.y+e.r*.21;light.z=e.z;light.w=power}
 }
}
function frame250(g,sc,low){
 const s=CONTACT240.get(g),light=AIR170.blast250.value;
 let mesh=sc.userData.impact250;
 light.w=0;
 if(!s){if(mesh)mesh.visible=false;return}
 const era=g.tf?.era??null;
 const reset=!g.v3||s.era!==era||s.t>g.t||reduceMotion||S.set.batt||S.set.visual64===false||g.snipe;
 const list=s.items;
 for(let i=list.length-1;i>=0;i--){
  const e=list[i],age=g.t-e.t;
  if(reset||age<0||age>=e.life){s.spare.push(list.splice(i,1)[0]);s.rev++;continue}
  illuminate250(light,e,age)
 }
 if(!list.length){if(mesh){mesh.visible=false;mesh.geometry.setDrawRange(0,0)}return}
 if(!mesh){mesh=sc.userData.impact250=build250();sc.add(mesh)}
 if(mesh.userData.owner!==s||mesh.userData.rev!==s.rev||mesh.userData.low!==low)batch250(s,mesh,low);
 mesh.material.uniforms.time250.value=g.t;mesh.visible=true
}
if(window.__QA)window.__ACTION250={anchor230,recoil230,pump230,casing230,record240,material240,react240,lean240,build250,batch250,illuminate250,frame250,pBlast,updBullets,events:g=>CONTACT240.get(g),light:AIR170.blast250};

// 42. Sample the presentation clock, never integrate a kick per render frame.
// A delayed second sample lets the neck settle after the shoulder.
function shoulder42(u,B,state,t,reset){
 B.shot42=0;
 if(!state||reset||state.loading||state.equipPose>0||!(state.shot>=0))return;
 const age=t-state.shot;
 if(!(age>=0&&age<.345))return;
 const weight=(1-B.climb67)*(1-B.reload)*(1-B.dash67);
 // A new round must not abruptly erase the preceding shoulder recovery.
 const prior56=state.prev56>=0&&state.prev56<state.shot?state.prev56:-1;
 const decay56=prior56>=0?Math.exp(-age*21):0;
 const lead=(recoil230(state,t)+(decay56?decay56*recoil230(state,t,prior56):0))*weight;
 const lag=typeof S!=='undefined'&&S.set.batt?0:(recoil230(state,t-.045)+(decay56?decay56*recoil230(state,t-.045,prior56):0))*weight;
 B.shot42=Math.max(0,lead);
 u.chest.rotation.y+=.145*lead-.053*lag;
 u.chest.rotation.x-=.069*lead;
 u.torso.rotation.z+=.052*lag;
 // Shift weight into the supporting leg without changing the root or ankle angle.
 if(u.legs&&lag>0){
  const absorb51=.092*lag*(1-B.air67)*(1-B.bend);
  for(let j=0;j<u.legs.length;j++){
   const leg=u.legs[j],angle=absorb51*(j?.58:1);
   leg[0].rotation.z+=angle;leg[1].rotation.z-=2*angle;leg[2].rotation.z+=angle
  }
 }
 if(u.head){
  u.head.rotation.y-=.095*lead-.022*lag;
  u.head.rotation.z+=.041*(lead-lag)
 }
}
