// 26.0. Inertial offsets live in the pose, never in the collision or camera root.
function weight260(B,m,dt,yaw,size,rk,reset,off){
 const q=B.mass260||(B.mass260={});
 const scale=Math.max(1,240*size);
 const x=clamp((m.vx||0)/scale,-1,1),z=clamp((m.vz||0)/scale,-1,1);
 if(reset||off||!Number.isFinite(q.x)){
  q.transfer55=q.bank43=q.brake43=q.rebound43=0;q.x=x;q.z=z;q.pitch=q.roll=q.sink=q.shoulder=q.heel=q.follow=q.breath=0;q.kick=rk;
  if(off)return q
 }
 const c=Math.cos(yaw),s=Math.sin(yaw),ground=(1-B.air67)*(1-B.climb67);
 // Fast muscle control follows velocity. The delayed centre of mass carries through stops.
 const lag=1-Math.exp(-dt*7.8),relax=1-Math.exp(-dt*18);
 q.x+=(x-q.x)*lag;q.z+=(z-q.z)*lag;
 const dx=q.x-x,dz=q.z-z,stop=clamp(Math.hypot(q.x,q.z)-Math.hypot(x,z),0,.78);
 const stride=clamp(x*c+z*s,-1,1);
 // In the facing frame, separate a cut across the run from straight braking.
 // Delayed compression unloads on the next step instead of snapping to neutral.
 const support43=ground*(1-(B.dash67||0));
 // Signed support changes sides every half gait. Transfer less at running cadence.
 const stance55=Math.cos(((m.ph||0)-.13)*Math.PI*2);
 const drive55=clamp(Math.hypot(x,z)*2.5,0,1)*(1-.48*(B.run||0));
 const foot55=stance55*drive55*support43*(1-(B.bend||0))*(1-.55*(B.aim||0));
 q.transfer55+=(foot55-q.transfer55)*(1-Math.exp(-dt*26));
 const coast43=dx*c+dz*s;
 const lateral43=dz*c-dx*s;
 const load43=support43*clamp(stop+.34*Math.abs(lateral43)+.34*B.land67,0,1);
 q.brake43+=(load43-q.brake43)*relax;
 q.rebound43+=(q.brake43-q.rebound43)*lag;
 const cut43=clamp((B.turn||0)*.14*Math.abs(stride)-lateral43,-1,1);
 q.bank43+=(support43*cut43-q.bank43)*relax;
 q.pitch+=(-ground*(.085*stride+.23*coast43+.14*stop*clamp((q.x*c+q.z*s)*8,-1,1))-q.pitch)*relax;
 q.roll+=(ground*clamp(.22*(dz*c-dx*s)+.013*B.turn,-.135,.135)-q.roll)*relax;
 const impulse=clamp(rk-q.kick,0,1);q.kick=rk;
 q.shoulder=Math.min(1,q.shoulder*Math.exp(-dt*15)+impulse);
 q.follow+=(q.shoulder-q.follow)*(1-Math.exp(-dt*12));
 q.sink+=(ground*(.22*stop+.24*B.land67+.058*q.follow)-q.sink)*(1-Math.exp(-dt*(B.land67>.1?28:14)));
 q.heel+=(ground*(.35*stop+.13*B.land67)-q.heel)*relax;
 q.breath+=(Math.max(B.run,B.land67,q.follow)-q.breath)*(1-Math.exp(-dt*(B.run>q.breath?4:1.35)));
 return q
}
// Only demote after clearing a band. Promote immediately on approach or a hit.
function cadence300(state,d,important,pressure,battery){
 const next=interval260(d,important,pressure,battery);
 const prior=state.poseInterval300;
 if(prior&&next>prior&&interval260(d-60,important,pressure,battery)<=prior)return prior;
 state.poseInterval300=next;
 return next
}
function interval260(d,protectedPose,pressure,battery){
 if(protectedPose||d<620)return 1;
 if(battery||pressure)return d<1100?2:d<1900?3:5;
 return d<900?1:d<2000?2:4
}

// The time system owns the era and the wave. Sample them without changing time or physics.
function future260(T,reduced){
 if(!T)return 0;
 if(!T.wave||reduced)return T.era;
 const p=clamp(T.wave.t/.87,0,1),mix=p*p*(3-2*p);
 return T.era?mix:1-mix
}
function wave260(age){
 // Reserve the first part of the wave for the immediate area around the watch.
 const f=clamp(age/1.1,0,1);
 return 5200*f*(.19+.81*f)
}
// Authored decoration on the EXISTING supports only. One static buffer for the moving stones,
// foliage and lookouts. Branches in the vertex program keep the CPU out of debris animation.
function ruins260(g){
 const T=THREE,s=g.tf.s,relay=g.tf.revolution?.relay,regional=!!s.regional;
 const pos=[],normal=[],pivot=[],style=[],color=[],indices=[];
 const box=new T.BoxGeometry(1,1,1),round=new T.SphereGeometry(.5,6,4),leaf=new T.OctahedronGeometry(.5),v=new T.Vector3(),mat=new T.Color();
 const rnd=mulberry((g.m.seed||1)^260);
 function piece(x,y,z,w,h,d,hex,type,seed=rnd(),ang=0,radius=0){
  const shape=type===1||type===6?leaf:type===2&&w>2?round:box;
  const offset=pos.length/3;
  mat.setHex(hex).convertSRGBToLinear();
  const c=Math.cos(ang),sn=Math.sin(ang);
  for(let i=0;i<shape.attributes.position.count;i++){
   v.fromBufferAttribute(shape.attributes.position,i);
   if(type===1){v.x+=v.y*(seed-.5);v.z+=.34*v.y}
   if(radius){
    // The local horizontal axis is tangent to the arch. Widen the outside
    // of each stone to leave a uniform mortar gap, including the keystone.
    const dy=h*v.y,dx=w*v.x*(1+dy/radius);
    pos.push(c*dx-sn*dy,sn*dx+c*dy,d*v.z)
   }else pos.push(c*w*v.x-sn*d*v.z,h*v.y,sn*w*v.x+c*d*v.z);
   pivot.push(x,y,z);style.push(type,seed);
   v.fromBufferAttribute(shape.attributes.normal,i);
   // Inverse transpose of the scale and blade shear, baked once at upload.
   v.set(v.x/w,(v.y-(type===1?(seed-.5)*v.x+.34*v.z:0))/h,v.z/d).normalize();
   if(radius){
    const dx=v.x,dy=v.y-Math.abs(dx)*w/(2*radius);
    v.set(c*dx-sn*dy,sn*dx+c*dy,v.z).normalize();
    normal.push(v.x,v.y,v.z)
   }else normal.push(c*v.x-sn*v.z,v.y,sn*v.x+c*v.z);
   color.push(mat.r,mat.g,mat.b)
  }
  if(shape.index)for(const i of shape.index.array)indices.push(offset+i);
  else for(let i=0;i<shape.attributes.position.count;i++)indices.push(offset+i)
 }
 const stone=[0xc0a17c,0xe1c197,0xb29773,0xe4cbaa],moss=[0x557036,0x79913d,0x354f32];
 if(!regional){
  for(const side of [-1,1]){
   // Travertine coping falls away from the gate, leaving its playable opening intact.
   for(let i=0;i<14;i++){
    const x=s.ax+side*(173+i*34);
    piece(x,136,s.y0,33.5,16,38,stone[i%4],0);
    piece(x,147,s.y0,34,6,42,stone[(i+2)%4],0)
   }
   for(const d of s.era[0])if(d.k==='barricade'){
    const n=side*(d.hw-8);
    piece(d.x+d.c*n,d.top+27,d.y+d.s*n,14,6,14,0xbb843c,4,d.x%17/17);
   }
   for(const d of s.era[1])if(d.k==='pylon'&&side===1)
    piece(d.x,164,d.y,36,8,36,0x6eb1be,5,d.y%19/19)
  }
 }else if(relay){
  const d=relay.stone;
  for(let i=-3;i<=3;i++)piece(d.x+i*13*d.c,70,d.y+i*13*d.s,12,8,24,stone[(i+3)%4],0,rnd(),Math.atan2(d.s,d.c))
 }
 // Roman voussoirs above the existing capitals. Use a separate deterministic
 // sequence so adding masonry does not move the sentries or the vines.
 if(!regional&&s.gw>0){
  const radius=s.gw/2+14,step=Math.PI/25;
  for(let i=-12;i<=12;i++){
   const angle=i*step,seed=((i+12)*17%25)/25;
   const x=s.ax-radius*Math.sin(angle),y=202+radius*Math.cos(angle);
   piece(x,y,s.y0,2*radius*Math.tan(step/2)-.65,i?31:43,i?46:54,
    i?stone[(i+12)%4]:0xf4d394,-1,seed,angle,radius)
  }
 }
 const primary=indices.length;
 if(!regional)for(const side of [-1,1]){
  const x=s.ax+side*310,z=s.y0,phase=rnd();
  // A pair of sentries on the parapet in the ancient timeline.
  for(const n of [-1,1]){
   piece(x+n*4,159,z,6,18,7,0x352820,2,phase);
   piece(x+n*10,179,z,5,17,8,0x965032,2,phase)
  }
  piece(x,174,z,19,27,14,0x842e1e,2,phase);
  piece(x,181,z,20,17,14,0x886443,2,phase);
  piece(x,192,z,10,10,10,0xb58562,2,phase);
  piece(x,196,z,13,10,13,0xcd9951,2,phase);
  piece(x,201,z,4,7,15,0x9c271a,2,phase);
  piece(x-side*9,177,z-6,15,26,5,0xa13824,2,phase);
  piece(x-side*9,177,z-9,6,6,3,0xe8bf67,2,phase);
  piece(x+side*13,178,z,1.4,67,1.4,0x694329,2,phase)
 }
 if(g.tf.site!=='pole')for(let k=0;k<(regional?5:20);k++){
  const d=relay?.stone;
  if(regional&&!d)break;
  const a=(rnd()-.5)*78;
  const x=regional?d.x+a*d.c-13*d.s:s.ax+(k%2?1:-1)*(174+rnd()*433);
  const z=regional?d.y+a*d.s+13*d.c:s.y0-21;
  const len=3+Math.floor(rnd()*6);
  for(let i=0;i<len;i++){
   piece(x+Math.sin(i*1.5)*2,(regional?66:128)-i*6,z,9+rnd()*6,15,6,moss[i%3],1,rnd(),rnd()*3)
  }
 }
 // Recessed bronze ribs trace the lost arch in the future. Keep outside
 // the primary range, allowing the mobile draw limit to remove the inlay.
 if(!regional&&s.gw>0){
  for(let i=-12;i<=12;i++){
   const a=i*Math.PI/25,r=s.gw/2+4;
   {
    const dr=i%3?8:11;
    const radius=r+dr;
    piece(s.ax-radius*Math.sin(a),170+radius*Math.cos(a),s.y0,
     (i%3?11:14),dr===8?6:12,dr===8?12:7,dr===8?0x926143:0x77ced3,7,(i+12)/25,a,radius)
   }
  }
 }
 // Tail of the existing index buffer. No draw outside a live high-detail pulse.
 const resting=indices.length;
 for(let i=0;i<(regional?24:96);i++){
  const d=relay?.stone;
  if(regional&&!d)break;
  const span=(rnd()-.5)*98;
  const x=regional?d.x+span*d.c:s.ax+(i%2?1:-1)*(154+rnd()*467);
  const z=regional?d.y+span*d.s:s.y0-24-rnd()*21;
  const size=1.7+rnd()*4;
  piece(x,(regional?68:139)+rnd()*12,z,size,size*1.45,size*.8,stone[i%4],6,rnd(),rnd()*3)
 }
 box.dispose();round.dispose();leaf.dispose();
 const geo=new T.BufferGeometry();geo.setIndex(indices);
 for(const [key,values,stride] of [['position',pos,3],['normal',normal,3],['anchor26',pivot,3],['part26',style,2],['tone26',color,3]])
  geo.setAttribute(key,new T.Float32BufferAttribute(values,stride));
 const material=new T.ShaderMaterial({
  uniforms:{clock26:{value:new T.Vector4()},wave26:{value:new T.Vector4()},boss26:{value:new T.Vector2()},wind26:SHOW77.wind},
  vertexShader:`
   attribute vec3 anchor26,tone26;
   attribute vec2 part26;
   uniform vec4 clock26,wave26;
   uniform vec2 boss26;
   uniform float wind26;
   varying vec3 rgb26;
   varying vec4 cut41;
   varying float seam46;

   void main(){
    float t=clock26.x,k=part26.x,h=part26.y;
    float range26=length(anchor26.xz-wave26.xy);
    float p=smoothstep(0.,290.,wave26.z-range26);
    float f=mix(1.-clock26.y,clock26.y,p);
    vec3 center=anchor26,local=position,n=normal;
    float scale=1.,light=0.;
    cut41=vec4(0.);seam46=0.;
    if(k<.5 && wave26.w>.5){
     // Map each face in local coordinates so erosion follows rotating blocks.
     vec3 an=abs(normal);
     vec2 uv=an.y>.5?position.xz:an.x>.5?position.zy:position.xy;
     cut41=vec4(uv,h,1.-smoothstep(420.,1000.,distance(cameraPosition,anchor26)));
     // A narrow, signed front traverses each block before the block falls.
     float arrival46=wave26.z-length(anchor26.xz+position.xz-wave26.xy);
     seam46=(2.*clock26.y-1.)*smoothstep(-76.,24.,arrival46)*(1.-smoothstep(30.,195.,arrival46));
    }
    if(k>6.5){
     float lock58=smoothstep(.26,.98,f);
     scale=lock58;
     center.y+=(1.-lock58)*24.;
     float chase58=max(0.,cos(6.283185*(h-.21*t)));
     chase58*=chase58;chase58*=chase58;chase58*=chase58*clock26.w;
     light=lock58*(.16+chase58*.95);
    }else if(k>5.5){
     // Fragments follow the front locally and reassemble in reverse on return.
     float life=smoothstep(0.,.98,(wave26.z-range26)/(520.+h*470.));
     float age=mix(1.-life,life,clock26.y);
     float arc=4.*age*(1.-age);
     float a=h*31.+age*6.;
     mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
     local.xy=rot*local.xy;n.xy=rot*n.xy;
     center.xz+=vec2(sin(h*74.)*65.,-40.-h*90.)*age;
     center.y+=arc*(8.+36.*h)-age*age*(center.y-2.);
     // Slow flakes and faster stone chips share one index buffer.
     float spin46=age*(3.+h*9.);
     mat2 pitch46=mat2(cos(spin46),sin(spin46),-sin(spin46),cos(spin46));
     local.yz=pitch46*local.yz;n.yz=pitch46*n.yz;
     center.x+=wind26*arc*(4.+h*11.);
     // Lift fine flecks on a delayed eddy, then dim them on descent.
     float fine59=1.-smoothstep(.9,2.8,max(abs(position.x),max(abs(position.y)/1.45,abs(position.z)/.8)));
     center.y+=fine59*arc*(24.+age*58.);
     center.x+=fine59*arc*sin(age*8.+h*33.)*21.;
     scale=arc;light=arc*(.5+h+fine59*(1.-age)*3.);
    }else if(k<.5||k>3.5){
     float collapse=k<.5?f:(k<4.5?max(f,boss26.x):max(1.-f,boss26.y));
     float u=smoothstep(.02+.20*h,.94,collapse);
     float a=u*(h-.5)*4.;
     mat2 rot=mat2(cos(a),sin(a),-sin(a),cos(a));
     local.xy=rot*local.xy;n.xy=rot*n.xy;
     float impact41=max(0.,u-.72)/.28;
     float fall41=min(1.,u/.72);
     // Disintegrate high masonry overhead, keeping the lane readable.
     center.y-=fall41*fall41*(k<-.5?74.:anchor26.y-4.);
     center.y+=impact41*(1.-impact41)*h*36.;
     local.z+=sin(u*3.14159)*h*3.;
     center.xz+=vec2((h-.5)*56.,-18.-h*14.)*u;
     scale=1.-smoothstep(.75,1.,u);light=3.2*u*(1.-u);
    }else if(k<1.5){
     scale=smoothstep(.02,.94,f);
     center.y+=8.*(1.-scale);
     center.x+=clock26.w*(.7+abs(wind26))*sin(1.6*t+h*5.+anchor26.y*.035);
    }else{
     scale=1.-smoothstep(.0,.48,f);
     center.x+=clock26.w*max(0.,center.y-158.)*.049*sin(t*1.4+h*10.);
     center.y+=clock26.w*.52*sin(t*2.2+h*6.);
    }
    if(scale<.001){gl_Position=vec4(2.,2.,2.,1.);rgb26=vec3(0.);return;}
    vec3 world=center+scale*local;
    float sun=max(0.,dot(n,normalize(vec3(-.55,.82,-.45))));
    vec3 tint=mix(vec3(1.,.89,.76),vec3(.53,.8,1.),clock26.z);
    float fill41=.28+.17*max(0.,n.y)+.09*max(0.,-n.x);
    vec3 sky41=mix(vec3(.85,.93,1.1),vec3(.53,.85,1.21),clock26.z);
    rgb26=tone26*(sky41*fill41+tint*(.95*sun));
    if(k>0.5&&k<1.5){
     float tip46=smoothstep(-6.,6.,local.y);
     rgb26*=mix(vec3(.44,.59,.46),vec3(1.3,1.2,.91),tip46);
     rgb26+=vec3(.055,.096,.028)*tip46*(1.-sun);
    }
    if(k<.5)rgb26*=.77+.23*smoothstep(-5.,6.,local.y);
    rgb26=mix(rgb26,vec3(.17,.21,.28),smoothstep(680.,2900.,distance(cameraPosition,world)));
    float edge=1.-smoothstep(0.,105.,abs(wave26.z-range26-110.));
    vec3 glow=mix(vec3(.64,.25,.035),vec3(.035,.32,.5),clock26.y);
    rgb26+=glow*(edge*.85+light);
    
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
   }`,
  fragmentShader:`
   varying vec3 rgb26;
   varying vec4 cut41;
   varying float seam46;

   void main(){
    vec3 shade41=rgb26;
    if(cut41.w>.001){
     vec2 grain41=cut41.xy+cut41.z*53.;
     float vein41=sin(grain41.y*3.2+sin(grain41.x*.45)+grain41.x*.15);
     vec3 hash41=fract(vec3(floor(grain41*1.6).xyx)*vec3(.1031,.103,.0973));
     hash41+=dot(hash41,hash41.yzx+33.33);
     float grit41=fract((hash41.x+hash41.y)*hash41.z);
     shade41*=1.+cut41.w*(.11*(grit41-.5)+.043*vein41);
     if(abs(seam46)>.001){
      float fracture46=abs(sin(grain41.x*.31+grain41.y*.19+vein41*.24+.12*grit41));
      float hot46=1.-smoothstep(.025,.18,fracture46);
      vec3 energy46=seam46>0.?vec3(.12,1.04,1.74):vec3(1.67,.56,.093);
      shade41+=energy46*abs(seam46)*cut41.w*(.10+hot46*.96);
     }
    }
    gl_FragColor=vec4(shade41,1.);
    #include <tonemapping_fragment>
    #include <encodings_fragment>
   }`
 });
 const mesh=new T.Mesh(geo,material);
 mesh.frustumCulled=false;mesh.name='Timeline 26';mesh.userData.primary=primary;mesh.userData.resting=resting;
 return mesh
}
function ruinFrame260(g,get,t,low){
 const T=g.tf,q=T.revolution?.relay;
 if(T.s.regional&&!q)return;
 const m=get(T.s,()=>ruins260(g)),u=m.material.uniforms,d=m.userData;
 const simple=low||S.set.batt,compact=simple||PERF70.pressure||gfxLevel()<1;
 const w=T.wave;
 m.geometry.setDrawRange(0,compact?d.primary:w?m.geometry.index.count:d.resting);
 u.clock26.value.set(t,T.era,future260(T,simple),simple?0:1);
 // Once the pulse has crossed the nearby level, distant scenery must also converge.
 const radius=w&&!simple?wave260(w.t)+Math.max(0,w.t-1.1)*30000:1e6;
 u.wave26.value.set(w?.x||0,w?.y||0,radius,compact?0:1);
 if(T.phase>=2&&d.p2==null)d.p2=t;
 if(T.phase>=3&&d.p3==null)d.p3=t;
 const elapsed=x=>x==null?0:simple?1:clamp((t-x)/.88,0,1);
 u.boss26.value.set(elapsed(d.p2),elapsed(d.p3));
 if(T.s.regional){
  m.visible=!q.complete&&T.s.era[0].includes(q.stone);
  const ring=get(T.revolution,()=>{
   const r=new THREE.Mesh(new THREE.RingGeometry(.95,1,64),new THREE.MeshBasicMaterial({color:0x6defff,transparent:true,depthWrite:false,side:THREE.DoubleSide}));
   r.rotation.x=-Math.PI/2;return r
  });
  ring.visible=!!w&&!simple;
  if(ring.visible){ring.position.set(w.x,2,w.y);ring.scale.setScalar(Math.max(2,radius));ring.material.opacity=.72*(1-clamp(w.t/1.1,0,1));ring.material.color.setHex(T.era?0x58ddff:0xffbc58)}
 }
}

// Feed cinematic offsets into existing intro and combat poses without moving boss hitboxes.
const SHOTS260={koko:[-1.42,1.18,.78],hammer:[.84,.54,1.32],crab:[-1.06,.84,1.1],vex:[1.78,1.38,.61],crown:[-.75,1.3,1.04]};
function boss260(g,e,o,t){
 const data=o.userData;
 const phase=e.type==='koko'&&g.tf?Math.max(1,g.tf.phase):e.hp>e.max*.66?1:e.hp>e.max*.33?2:3;
 if(data.stage260!==phase){
  if(data.stage260&&phase>data.stage260)data.changed260=t;
  data.stage260=phase
 }
 const a=t-(data.changed260??-10);
 const pulse=a>=0&&a<.66?Math.sin(a*4.76)*(1-a/.66):0;
 const entry=e.intro>0&&e.cineDur?Math.sin(Math.PI*clamp(e.intro/e.cineDur,0,1)):0;
 const hit=e.flash>0?1:0;
 const u=data.hum?.userData;
 if(!u&&data.fly)return;
 if(reduceMotion){if(u?.bl)u.bl.threat300=0;data.at42=undefined;if(!u)o.rotation.z=o.rotation.x=0;return}
 if(u?.head&&u.chest){
  const target42=e.type==='koko'?Math.min(1,Math.max(0,(g.tf?.warnT||0)*2)):0;
  const elapsed42=t-data.at42,prev42=u.bl?.threat300||0;
  data.at42=t;
  const threat=elapsed42>=0&&elapsed42<.2?lerp(prev42,target42,1-Math.exp(-elapsed42*(target42>prev42?18:9))):target42;
  if(e.type==='koko'){
   // Head leads the turn. Release the opposite shoulder as time fractures.
   u.head.rotation.y+=.19*(target42-threat);
   u.chest.rotation.x-=.11*threat*(phase===3?-1:1)
  }
  // Koko braces before a forced shift, then follows the phase change with his eyes.
  if(u.bl)u.bl.threat300=threat;
  if(e.type==='koko'){
   u.head.rotation.x+=.13*threat-.15*pulse;
   u.head.rotation.y+=.23*pulse*(phase===3?-1:1);
   if(u.arms?.[0]){
    // Wind up before the forced shift and open the opposite arm on release.
    const signal65=threat*threat*(3-2*threat),release65=Math.max(0,prev42-target42);
    const [upper,fore]=u.arms[0];
    upper.rotation.z+=.33*threat+.21*pulse+.22*entry;
    upper.rotation.x-=.31*signal65;
    if(fore)fore.rotation.z+=.48*signal65-.19*release65;
    if(u.arms[1])u.arms[1][0].rotation.x+=.42*release65+.11*entry;
   }
  }
  u.chest.rotation.y+=entry*.39+threat*.22;
  u.chest.rotation.z+=pulse*.18-.13*threat;
  u.head.rotation.y-=entry*.3;
  u.head.rotation.z+=.13*entry+.22*threat-.12*pulse
 }else if(!u){
  const k=1-Math.exp(-Math.max(0,t-(data.last260??t))*17);
  data.flinch260=(data.flinch260||0)+(hit-(data.flinch260||0))*k;data.last260=t;
  const r=data.flinch260;
  if(e.type==='hammer')o.rotation.z=.045*r+.035*pulse;
  if(e.type==='crab')o.rotation.x=.085*r-.09*pulse+.04*entry;
  if(e.type==='vex')o.rotation.x=-.25*entry+.15*pulse+.095*r;
  if(e.type==='crown')o.rotation.z=.09*Math.sin(t*3)*entry-.07*r
 }
}
const BEARING260=['N','NE','E','SE','S','SW','W','NW'];
function hud260(g,enabled){
 if(!enabled)return;
 const p=g.P,watch=g.tf,now=g.t;
 const ammo=wpnMag(p),hp=p.hp,key=p.weapon;
 const a=g.hud260||(g.hud260={until:now+4});
 if(hp!==a.hp||ammo!==a.ammo||key!==a.key||p.reloadT>0||p.fireHeld59||watch?.t>=0||g.boss&&!g.boss.dead)a.until=now+3.2;
 a.hp=hp;a.ammo=ammo;a.key=key;
 const quiet=now>a.until&&hp>.4*p.max&&ammo>0;
 if(hudCache.quiet260!==quiet){hudCache.quiet260=quiet;$('#hud').classList.toggle('quiet260',quiet)}
 const deg=(Math.round((g.yaw||0)*180/Math.PI)+90)%360,b=(deg+360)%360;
 const d=BEARING260[Math.round(b/45)%8];
 setT('#bearing260',d+'  '+String(b).padStart(3,'0')+'°')
}
if(window.__QA)window.__DIRECT26={cadence300,weight260,interval260,ruins260,ruinFrame260,wave260,future260,boss260,tfActivate,tfTick,hud260,SHOTS260};
