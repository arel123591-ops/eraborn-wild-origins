// Animation curves blend into the authoritative proxy rig; existing collision, IK, game timing and weapons remain authoritative.
function select390(role,B,st,rk,spd,previous){
 if(role==='koko')return B.dash67>.25||B.hit>.3?'counter':'stride';
 if(role!=='hero')return B.hit>.2?(spd>100?'stumble':'hit'):B.bend>.35?'crouch':spd>140?'run':'walk';
 if(B.climb67>.25||B.air67>.4)return 'vault';
 if(B.dash67>.25)return 'roll';
 if(B.reload>.25)return 'reload';
 if(rk>.12&&spd>45)return 'shoot';
 if(B.bend>.35)return 'crouch';
 if(previous>155&&spd<145)return 'stop';
 return spd>160?'run':'walk'
}
// Immutable source curves share one bounded tangent table per traversal mode.
const slopes80=new WeakMap();
function tangents80(rows,loop){
 let cache=slopes80.get(rows);
 if(!cache){cache=[];slopes80.set(rows,cache)}
 const key=loop?1:0;
 if(cache[key])return cache[key];
 const n=rows.length,slopes=new Float32Array(n*6);
 for(let i=0;i<n;i++){
  if(!loop&&(i===0||i===n-1))continue;
  const l=rows[(i+n-1)%n],r=rows[(i+1)%n],a=rows[i];
  for(let j=0;j<6;j++){
   const u=a[j]-l[j],v=r[j]-a[j];
   slopes[i*6+j]=u*v>0?2*u*v/(u+v):0
  }
 }
 return cache[key]=slopes
}
function sample390(name,phase,out,loop){
 const rows=MOT390[name].rows,n=rows.length,x=loop?((phase%1+1)%1)*n:Math.max(0,Math.min(1,phase))*(n-1),i=Math.floor(x),f=x-i;
 const a=rows[i%n],b=rows[loop?(i+1)%n:Math.min(n-1,i+1)];
 // Monotone cubic interpolation. A change of direction gets zero tangent.
 // Use wrapped neighbours for gait loops and hold the end poses for actions.
 const slopes=tangents80(rows,loop),next=(loop?(i+1)%n:Math.min(n-1,i+1))*6;
 const w=f*f*(3-2*f),left=f*(1-f)*(1-f),right=f*f*(f-1);
 for(let j=0;j<6;j++){
  out[j]=a[j]+(b[j]-a[j])*w+slopes[6*i+j]*left+slopes[next+j]*right
 }
}
function motion390(u,B,m,dt,st,rk,spd,reset,off,low){
 if(off||low){if(B.clip390){B.clip390.weight=0;B.clip390.disabled=true}return null}
 const p=B.clip390||(B.clip390={name:'walk',age:0,speed:0,serial:0,weight:0,from:new Float32Array(6),raw:new Float32Array(6),pose:new Float32Array(6)});
 if(reset||p.disabled){p.disabled=false;p.age=p.weight=0;p.name='walk';p.speed=spd;p.pose.fill(0);p.from.fill(0)}
 let name=select390(u.characterRole,B,st,rk,spd,p.speed);
 // Finish the braking pose and suppress speed threshold chatter.
 if(name==='walk'&&p.name==='stop'&&p.age<.31&&spd<110)name='stop';
 if(name==='walk'&&p.name==='run'&&spd>146&&u.characterRole==='hero')name='run';
 p.speed=spd+(p.speed-spd)*Math.exp(-dt*3);
 if(name!==p.name){p.name=name;p.age=0;p.from.set(p.pose)}
 p.age+=dt;
 const loop=name==='walk'||name==='run'||name==='shoot'||name==='stride'||name==='crouch';
 const phase=loop?m.ph:name==='reload'&&Number.isFinite(st.progress41)?st.progress41:
  p.age/Math.min(MOT390[name].duration,name==='stop'?.38:name==='roll'?.46:name==='counter'?.78:1.1);
 sample390(name,phase,p.raw,loop);
 const f=Math.min(1,p.age/(name==='hit'||name==='shoot'?.075:.14)),blend=f*f*(3-2*f);
 // Remove the phase lag of a second low-pass filter at high stride frequency.
 for(let i=0;i<6;i++)p.pose[i]=p.from[i]+(p.raw[i]-p.from[i])*blend;
 const target=off||low?0:Math.min(.52,Math.max(0,spd/60)*.48+(name==='stop'?p.speed/230*.24:0)+Math.max(B.hit||0,B.dash67||0,B.climb67||0,B.land67||0)*.22);
 p.weight=off?0:p.weight+(target-p.weight)*(1-Math.exp(-dt*10));
 return p
}
