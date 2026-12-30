// Local presentation only. No game RNG, gameplay timers, render targets or external textures.
function fronts220(g,act,out,quality,inside,reduced,lightning){
 const style=g.L?.urb?.style,coast=style==='pripyat'||style==='hashima';
 const time=Number.isFinite(g.t)?Math.max(0,g.t):0;
 const phase=g.living60?.weather;
 const haze=unit77(((phase?.fog||1)-1)/.23);
 const power=inside||g.demo||g.mini||g.snipe||g.L?.carve||act.dark||act.base===2?0:unit77(quality);
 const shower106=g.m?.city98&&act.base===0&&(g.L?.urb?.st?.moist98||0)>.36;
 const rain=act.base===3?.29+.71*haze:coast?unit77((haze-.14)*1.23):shower106?unit77((haze-.28)*1.22):0;
 const dust=act.base===1?unit77((haze-.19)*1.21):0;
 const seed=(g.m.seed||0)>>>0;
 // A single soft pulse per cycle, with a quiet interval of at least 16 seconds.
 const period=17+seed%8,age=(time+seed%7)%period,cycle=Math.floor((time+seed%7)/period);
 const pulse=age<.92?Math.sin(Math.PI*age/.92)**2:0;
 out.t=time;out.power=power;out.rain=rain*power;out.dust=dust*power;
 out.bolt=!lightning||reduced||!power?0:pulse*unit77((rain-.67)*3.1)*power;
 out.angle=(seed%17-8)*.18+cycle*2.39996-.059;
 out.moving=!reduced&&power>0;
 out.coast=coast;
 return out
}
// One fixed batch. A closed-form world-space rain field wraps around the camera.
// Vertices are uploaded once. A draw range trims the dense tail during load.
function build220(g,base,compact){
 const T=THREE,rng=mulberry(((g.m.seed||0)^220197)>>>0);
 const xyz=[],uv=[],data=[],index=[];
 const add=(p,kind,a,b,end)=>{
  const n=xyz.length/3;
  for(let i=0;i<4;i++){
   const v=i>1&&end?end:p;
   xyz.push(v[0],v[1],v[2]);uv.push(i===1||i===2?1:-1,i>1?1:-1);data.push(kind,a,b)
  }
  index.push(n,n+1,n+2,n,n+2,n+3)
 };
 const dry=base===1;
 if(!dry){
  // A broken leader with two short forks, in a distant vertical plane.
  const strand=(x,y,count,step,dx,w)=>{
   let a=[x,y,-1740];
   for(let i=0;i<count;i++){
    const b=[a[0]+dx+(rng()-.5)*step*1.5,a[1]-step,-1740];
    add(a,3,w*(1-.58*i/count),0,b);
    if(w>5&&(i===8||i===15))strand(b[0],b[1],8,20,i===8?18:-17,3);
    a=b
   }
  };
  add([0,460,-1744],4,590,0,[0,1420,-1744]);
  strand(0,1050,32,33,1.5,7)
 }
 let smoke=0;
 if(g.L.urb&&!g.L.urb.st?.clean){
  for(const p of g.L.urb.props||[]){
   if(p.k!=='ucar')continue;
   const x=p.x+57*Math.cos(p.a||0),z=p.y+57*Math.sin(p.a||0);
   for(let i=0;i<6;i++)add([x,52,z],2,i/6,rng());
   if(++smoke===3)break
  }
 }
 if(dry)for(let i=0;i<(compact?14:32);i++)add([rng()*1100,rng()*34,rng()*1100],1,rng(),rng());
 const prefix=index.length;
 const drops=dry?0:compact?440:1120;
 for(let i=0;i<drops;i++)add([rng()*680,rng()*306,rng()*680],0,rng(),rng());
 const geo=new T.BufferGeometry();
 for(const [key,buf,dim] of [['position',xyz,3],['uv',uv,2],['weather220',data,3]])geo.setAttribute(key,new T.Float32BufferAttribute(buf,dim));
 geo.setIndex(index);
 const mat=new T.ShaderMaterial({
  uniforms:{front220:{value:new T.Vector4()},clock220:{value:new T.Vector4()}},
  transparent:true,depthWrite:false,side:T.DoubleSide,toneMapped:false,
  vertexShader:`
   uniform vec4 front220,clock220;
   attribute vec3 weather220;
   varying vec2 shape220;
   varying vec4 tint220;
   varying float type220;
   void main(){
    float kind=weather220.x,seed=weather220.y,phase=weather220.z;
    float time=clock220.x,wind=front220.x,flash=front220.w;
    vec3 p=position;
    vec3 eyeRight=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
    vec3 eyeUp=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
    shape220=uv;type220=kind;
    if(kind<.5){
     float speed=415.+seed*106.;
     float top=max(0.,cameraPosition.y-165.);
     float y=mod(position.y-time*speed-top,306.)+top;
     // A coherent moving front, decorrelated by altitude, drives the drop field.
     float gust75=sin(time*1.35+position.z*.008+position.x*.003);
     vec2 drift=vec2(.12+.15*wind+.065*gust75,.035*sin(phase*6.28+time*.7)+.04*gust75);
     vec2 pos=position.xz+drift*(306.-(y-top));
     p=vec3(0.,y,0.);
     p.xz=cameraPosition.xz+mod(pos-cameraPosition.xz+340.,680.)-340.;
     // Slender distant streaks and a brighter, wider near layer.
     float near53=smoothstep(.56,.94,phase);
     float length220=(4.2+seed*5.7)*(1.+.34*near53);
     p+=uv.y*length220*vec3(-drift.x,1.,-drift.y)+uv.x*eyeRight*(.20+.22*phase);
     float dist=length(cameraPosition-p);
     float fade=smoothstep(26.,78.,dist)*(1.-smoothstep(220.,338.,dist))*smoothstep(.5,12.,p.y);
     vec3 sky53=mix(vec3(.51,.71,.94),vec3(.85,.93,1.),near53);
     tint220=vec4(sky53,fade*front220.y*(.26+.29*phase+.11*flash));
    }else if(kind<2.5){
     bool smoke=kind>1.5;
     float u=fract(time*(smoke?.24:.11)+seed);
     float width;
     if(smoke){
      p+=vec3((24.+wind*41.)*u+11.*sin(phase*13.+time)*u,154.*u,17.*sin(u*5.+phase*4.));
      float curl75=sin(phase*11.+time*1.35+position.z*.008+u*5.);
      p.xz+=vec2(19.,-12.)*curl75*u*u;
      width=(16.+51.*u)*(1.+.12*curl75);
      tint220=vec4(mix(vec3(.17,.195,.21),vec3(.55,.6,.63),u),.41*clock220.z);
     }else{
      p.xz=cameraPosition.xz+mod(p.xz+vec2(80.*time,26.*sin(time*.5+phase))-cameraPosition.xz+550.,1100.)-550.;
      float gust75=sin(time*1.35+p.z*.008+p.x*.003);
      p.y+=13.+16.*u+9.*gust75*u;
      p.z+=wind*gust75*32.;
      width=84.+88.*phase;
      tint220=vec4(.79,.59,.34,.32*front220.z*(1.-smoothstep(330.,540.,length(p.xz-cameraPosition.xz))));
     }
     tint220.a*=sin(3.141593*u)*smoothstep(58.,140.,length(cameraPosition-p));
     p+=width*(eyeRight*uv.x+eyeUp*uv.y*(smoke?1.1:.34));
     shape220.x+=.08*sin(uv.y*5.+phase*9.+time);
    }else{
     if(flash<.001){gl_Position=vec4(2.,2.,2.,1.);return;}
     float angle=clock220.y;
     p.x+=uv.x*seed;
     p.xz=cameraPosition.xz+mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
     float cloud=smoothstep(0.,182.,p.y)*(1.-smoothstep(839.,1050.,p.y));
     tint220=kind>3.5?vec4(.57,.73,1.,flash*.46):vec4(.83,.927,1.,flash*cloud);
    }
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
  fragmentShader:`
   varying vec2 shape220;
   varying vec4 tint220;
   varying float type220;
   void main(){
    float a=tint220.w;
    if(type220<.5)a*=(1.-abs(shape220.x))*(1.-shape220.y*shape220.y);
    else if(type220>3.5){
     float fringe=1.-smoothstep(.01,1.,dot(shape220,shape220));
     a*=fringe*fringe;
    }
    else if(type220>2.5)a*=1.-smoothstep(.19,1.,abs(shape220.x));
    else{
     vec2 p=shape220;
     float f=sin(8.*p.y+3.*sin(p.x*4.))*sin(p.x*7.+p.y*2.);
     float fold53=sin(p.x*12.-f*2.)*sin(10.*p.y+f);
     a*=1.-smoothstep(.02,1.,dot(p,p)+.13*f+.075*fold53);
    }
    gl_FragColor=vec4(tint220.rgb,max(0.,a));
    #include <encodings_fragment>
   }`
 });
 const mesh=new T.Mesh(geo,mat);
 mesh.name='Weather 22';mesh.renderOrder=4;mesh.frustumCulled=false;
 mesh.userData.batch220={prefix,drops,smoke};return mesh
}
// Surface water follows simulation time. Do not carry rain between missions or eras.
function surface106(g,s,active,inside,compact,ads){
 const out=AIR170.surface106.value,t=s.t,era=g.tf?.era;
 const enabled=g.m?.city98&&active&&!S.set.batt&&S.set.visual64!==false;
 if(!enabled){out.x=out.y=out.z=out.w=0;s.pool106=undefined;return}
 const reset=s.pool106===undefined||era!==s.era106||s.game106!==g||t<s.time106;
 const dt=reset?0:Math.min(.25,t-s.time106);
 const target=inside&&!reset?s.pool106:s.rain;
 const prev=reset?target:s.pool106;
 s.pool106=prev+(target-prev)*(1-Math.exp(-dt*(target>prev?1.1:.095)));
 s.time106=t;s.era106=era;s.game106=g;
 out.x=s.pool106;out.y=compact?.44:1;
 out.z=inside||!s.moving?0:t;
 out.w=inside||compact||g.snipe||ads>.1?0:1
}
function weatherFrame220(g,v,act,quality,inside,reduced,lightning,compact){
 const sc=v.scene;if(!sc)return;
 const s=sc.userData.weather220||(sc.userData.weather220={});
 const state=fronts220(g,act,s,quality,inside,reduced,lightning);
 surface106(g,s,quality>0&&!g.demo&&!g.snipe,inside,compact,v.ads);
 const fog=AIR170.front220.value;
 fog.x=state.rain;fog.y=state.dust;fog.z=state.bolt;fog.w=state.moving?state.t:0;
 const active=state.moving&&(act.base===1||act.base===3||state.coast||state.rain>0||!!g.street103);
 if(v.wx)v.wx.visible=!inside&&!reduced&&!active&&v.wx.geometry.drawRange.count>0;
 if(!active){
  if(s.mesh)s.mesh.visible=false;
  return
 }
 if(!s.mesh){s.mesh=build220(g,act.base,compact);sc.add(s.mesh)}
 const mesh=s.mesh,b=mesh.userData.batch220;
 const count=Math.min(b.drops,Math.ceil((compact?440:1120)*Math.sqrt(state.rain)));
 mesh.visible=!!(count||state.dust||b.smoke||state.bolt);
 mesh.geometry.setDrawRange(0,b.prefix+count*6);
 mesh.material.uniforms.front220.value.set(SHOW77.wind.value,state.rain,state.dust,state.bolt);
 mesh.material.uniforms.clock220.value.set(state.t,state.angle,state.power,0);
 if(state.rain){
  SHOW77.rain.value=Math.max(SHOW77.rain.value,state.rain);
  if(state.coast)VIS64.moist156.value=Math.max(VIS64.moist156.value,state.rain);
 }
 if(state.bolt&&v.sun?.color){
  // lighting72 restores the base colour each frame. No cumulative exposure gain.
  const c=v.sun.color;c.r+=.10*state.bolt;c.g+=.16*state.bolt;c.b+=.26*state.bolt
 }
}
