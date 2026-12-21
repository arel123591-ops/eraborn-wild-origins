// 9.3 First-person weapon pose. Aim and projectile simulation stay independent.
function weaponRoll93(s,t,enabled){
 if(!s||!enabled)return 0;
 const age=t-s.shot,impulse=s.shot>=0&&age>=0&&age<.32?Math.sin(31*age)*Math.exp(-12*age)*s.kick:0;
 return .036*impulse*(s.seq%2?1:-1)-.23*s.reloadPose+.07*s.equipPose
}
// 9.4 A stall uses the same cover footprint, revision, draw call and lifetime.
// Decorative fabric and goods are outside collision tests. 5 base + 12 detail boxes.
function market94(place,mesh,n,d,k,angle,shade,act){
 const box=(x,y,z,w,h,l,col)=>place(mesh,n++,d.x+x*d.c-z*d.s,y,d.y+x*d.s+z*d.c,w,h,l,0,-angle,0,col,shade);
 const fabric=['#28746d','#aa5038','#465e82','#934354'][act%4]||'#9f5834';
 for(const side of [-1,1])box(side*19,k.h+22,-14,2.6,45,3,'#62462c');
 for(let i=-2;i<=2;i++){
  box(10*i,k.h+45,0,10,3,41,i%2?'#e8ce94':fabric);
  box(10*i,k.h+4,3,8,7,14,['#a75430','#c68642','#6c773c'][(i+2)%3])
 }
 return n
}
// 9.5 Four-minute light cycle sampled by the existing atmosphere clock.
function sky95(g,v,s,act){
 const u=v.sky?.material?.uniforms;
 if(!u?.night||!u.top||!u.hz||!u.sun||!v.scene.fog.color)return;
 const b=s.original95||(s.original95={top:u.top.value.clone(),hz:u.hz.value.clone(),sun:u.sun.value.clone(),
  fog:v.scene.fog.color.clone(),blue:new THREE.Color(.018,.037,.095),dusk:new THREE.Color(.89,.32,.115)});
 const strength=g.demo||g.snipe||act.base===3||lw60Inside(g)?0:VIS64.strength.value;
 const h=Math.cos(g.t*Math.PI/120),night=unit77(.5-h)*strength,dusk=Math.max(0,1-Math.abs(h)*3)*strength;
 u.top.value.copy(b.top).lerp(b.blue,night);
 u.hz.value.copy(b.hz).lerp(b.dusk,dusk*.65).lerp(b.blue,night);
 u.sun.value.copy(b.sun).lerp(b.dusk,dusk*.7).multiplyScalar(1-.87*night);
 u.night.value=night;
 v.scene.fog.color.copy(b.fog).lerp(b.dusk,dusk*.35).lerp(b.blue,night*.81);
 v.scene.fog.density*=1+.18*dusk+.08*night;
 if(v.sun.shadow){
  if(b.radius===undefined)b.radius=v.sun.shadow.radius||1;
  v.sun.shadow.radius=b.radius*(1+.65*dusk+.22*night)
 }
 v.sun.intensity*=1-.56*night-.12*dusk
}
// 9.6 Optional route after relay completion. Both pads share the original safe
// placement tests. The past wall stays intact. Only the archive flag persists.
function echo96Era(q){return q.step96===2?0:1}
function echo96Target(g,q){
 if(g.tf.t>=0||q.sealed96||g.tf.era!==echo96Era(q))return null;
 return q.step96?q.A:q.B
}
function echo96Text(g,q){
 if(q.sealed96)return q.pending96?'Echo sealed · save pending':'Echo sealed · archived';
 const move=echo96Era(q)!==g.tf.era?'Shift to '+tfEra531(g,echo96Era(q)).yr:q.hold96?'Hold '+Math.floor(100*q.hold96)+'%':'Reach violet marker';
 return 'Echo '+((q.step96||0)+1)+'/3 · '+move+(q.step96?' · '+Math.max(0,Math.ceil(q.until96-g.t))+'s':'')
}
function echo96Tick(g,q,dt){
 if(q.sealed96)return;
 if(q.step96&&g.t>=q.until96){
  q.step96=q.hold96=0;tfMsg(g,'ECHO FADED · RETRY IN THE FUTURE',2);return
 }
 const a=echo96Target(g,q),p=g.P;
 if(!a||Math.hypot(a.x-p.x,a.y-p.y)>TF61_R||Math.abs(p.z||0)>=15||p.dash>0||p.fireHeld59||p.climb||Math.hypot(p.vx||0,p.vy||0)>=34){
  q.hold96=0;return
 }
 q.hold96=(q.hold96||0)+Math.min(dt,.1);
 if(q.hold96<.999999)return;
 q.hold96=0;if(!tfCommonFree61(g,a.x,a.y,TF61_R))return;
 if(!q.step96)q.until96=g.t+45;
 q.step96=(q.step96||0)+1;
 if(q.step96<3){tfMsg(g,q.step96===1?'ECHO CAPTURED · CROSS THE OPEN GATE':'RETURN TO THE PAST · SEAL THE ECHO',2);return}
 q.sealed96=true;const key='echo96:'+g.m.id;
 if(!S.seen[key]){S.seen[key]=1;q.pending96=!persist()}
 tfMsg(g,echo96Text(g,q),3)
}
// 9.7 Read only fresh, visible samples. Losing sight forgets the movement trend.
function observe97(g,e,v){
 if(!v.seen||v.changed){e.habit97=null;return}
 let h=e.habit97;if(h&&h.t===v.last)return;
 if(!h)h=e.habit97={t:v.last,x:v.x,y:v.y,still:0,rush:0};
 const dt=v.last-h.t;
 if(dt>0&&dt<=.5){
  const dx=v.x-h.x,dy=v.y-h.y,d=Math.hypot(e.x-h.x,e.y-h.y)||1;
  h.still=Math.hypot(dx,dy)<21*dt?Math.min(3,h.still+dt):0;
  h.rush=(dx*(e.x-h.x)+dy*(e.y-h.y))/d>95*dt?Math.min(2,h.rush+dt):0
 }else h.still=h.rush=0;
 h.x=v.x;h.y=v.y;h.t=v.last
}
function dolly98(g){
 if(CINE62.world!==g||!CINE62.active||!cine62Enabled())return 0;
 const kind=CINE62.active.kind;
 if(kind!=='deploy'&&kind!=='echo'&&kind!=='relay'&&kind!=='complete')return 0;
 const t=unit77(CINE62.age/CINE62_LEN[kind]);
 return (kind==='deploy'?2.6:-2.2)*Math.sin(Math.PI*t)**2
}
if(window.__QA)window.__TEST100={weaponRoll93,market94,sky95,observe97,echo96Target,echo96Tick,echo96Text,tf61MapPoint,tf61ArchiveHTML,tf61JournalHTML,worldTick52,VIS64,dolly98,CINE62,phys65Frame3D};
