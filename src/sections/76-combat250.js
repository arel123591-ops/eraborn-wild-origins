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
// Preserve the tail of the last round through a burst, including the delayed shoulder.
function burst132(state,t,delay=0){
 const age=t-state?.shot;
 if(!(age>=0&&age<.30+delay))return 0;
 const lead=recoil230(state,t-delay);
 const prior=state.prev56;
 if(!(prior>=0&&prior<state.shot&&t-delay-prior<.30))return lead;
 return lead+Math.exp(-age*21)*recoil230(state,t-delay,prior)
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
// Impact coordinates only. Never pass attacker position to the perception layer.
// Destructible infill is independent of load-bearing posts, paths and loot.
function fracture108(g,d,amount){
 if(!g.v3||!d||d.broken100||!Number.isFinite(amount)||amount<=0)return;
 const view=V3.g===g?V3.scene?.userData:null;
 if(d.car108){
  const p=d.car108,old=p.soot108||0;
  p.soot108=Math.min(1,old+amount/18);
  const cars=view?.cars108;
  if(cars&&p.soot108!==old){
   const idx=cars.list.indexOf(p);
   if(idx>=0){coat108(cars.mesh,p,idx);cars.mesh.instanceColor.needsUpdate=true}
  }
  if(old<.5&&p.soot108>=.5)record240(g,6,p.x,53,p.y,0,0,1);
  return
 }
 if(!d.infill108)return;
 d.hp108=Math.max(0,d.hp108-amount);g.damage119=(g.damage119||0)+1;
 const pack=view?.panels108?.get(d);
 if(pack){
  const geo=pack.geo,colors=geo.attributes.color,shade=.34+.66*d.hp108/8;
  for(let j=pack.start;j<pack.end;j++)colors.setXYZ(j,shade,shade*.94,shade*.89);
  colors.needsUpdate=true;
  if(!d.hp108){
   const idx=geo.index;
   idx.array.fill(pack.start,pack.first,pack.last);idx.needsUpdate=true
  }
 }
 if(!d.hp108){
  d.broken100=true;d.collapse119=g.t;
  g.L.decks=g.L.decks.filter(o=>o!==d);
  g.aimCT=0;
  record240(g,5,d.x,171,d.y,0,-1,1)
 }
}
function coat108(im,p,i){
 const v=p.soot108||0;
 im.setColorAt(i,new THREE.Color().setRGB(1-.77*v,1-.84*v,1-.88*v))
}
function blastCity108(g,x,z,rad,dmg){
 if(!g.v3||!g.L?.urb?.gallery100||g.winT>0||g.failT>0)return;
 const site=g.L.urb.gallery100;
 for(const d of site.parts){
  if(!d.infill108||d.broken100||z<d.y)continue;
  const dist=Math.hypot(Math.max(0,Math.abs(x-d.x)-d.hw),z-d.y);
  if(dist<Math.min(160,rad))fracture108(g,d,dmg*(1.25-.55*dist/rad))
 }
 for(const d of site.cars108){
  const [a,b]=deckLoc(d,x,z);
  const dist=Math.hypot(Math.max(0,Math.abs(a)-d.hw),Math.max(0,Math.abs(b)-d.hd));
  if(dist<rad){
   const steps=Math.ceil(Math.hypot(x-d.x,z-d.y)/16);
   let clear=true;
   for(let j=1;j<steps;j++){
    const hit=shotBlock(g,x+(d.x-x)*j/steps,z+(d.y-z)*j/steps,1,36,true);
    if(hit===d)break;
    if(hit){clear=false;break}
   }
   if(clear)fracture108(g,d,dmg*(1.35-.6*dist/rad))
  }
 }
 // Defenders sense a pressure wave, not the attacker's position.
 for(const e of g.en||[]){
  if(e.type!=='trooper'||e.dead||e.boss)continue;
  const dist=Math.hypot(e.x-x,e.y-z),reach=Math.min(320,rad+95);
  if(dist>=reach)continue;
  const steps=Math.ceil(dist/14);
  let exposed=true;
  for(let i=1;i<steps;i++)if(shotBlock(g,x+(e.x-x)*i/steps,z+(e.y-z)*i/steps,1,43)){exposed=false;break}
  if(!exposed)continue;
  e.shock108={x,y:z,t:g.t,era:g.tf?.era,strength:1-.7*dist/reach}
 }
}
function braceBlast108(g,e){
 const h=e.shock108;
 if(!h||h.era!==g.tf?.era||reduceMotion)return 0;
 const age=g.t-h.t;
 return age<0||age>.85?0:h.strength*Math.min(1,age*10)*Math.min(1,(.85-age)*2)
}
function pressure104(g,e){
 const hit=e.shock108;
 const h=hit&&hit.era===g.tf?.era&&g.t>=hit.t&&g.t-hit.t<.72?hit:g.near104;
 if(!g.m?.city98||!h||h.era!==g.tf?.era||g.t<h.t||g.t-h.t>.72||(e.last104?.era===h.era&&e.last104?.t<=g.t&&e.until104>g.t)||e.last104===h)return false;
 if(h!==hit&&Math.hypot(e.x-h.x,e.y-h.y)>126)return false;
 e.last104=h;e.until104=g.t+3.2;return true
}
function strike104(g,d,x,y,z,friendly){
 if(!g.m?.city98||!Number.isFinite(x+y+z))return;
 if(friendly)g.near104={x,y:z,t:g.t,era:g.tf?.era};
 if(!d||d.glass100||d.dead65||!(d.wall||d.prop||d.physics65||d.part100)||!g.v3||S.set.batt||S.set.visual64===false)return;
 const [u,v]=deckLoc(d,x,z),side=Math.abs(Math.abs(u)-d.hw)<Math.abs(Math.abs(v)-d.hd);
 const a=side?(u<0?-1:1):0,b=side?0:(v<0?-1:1);
 const nx=a*d.c-b*d.s,nz=a*d.s+b*d.c;
 const offset=side?d.hw-a*u:d.hd-b*v;
 // Avoid floating chips beyond a door jamb or over the top of a low crate.
 if(Math.abs(offset)>13||y<d.bot+7||y>d.top-7||(side?d.hd-Math.abs(v):d.hw-Math.abs(u))<7)return;
 const marks=g.marks104||(g.marks104=[]);
 if(marks.length>=32)marks.shift();
 marks.push({d,x:x+nx*(offset+.8),y,z:z+nz*(offset+.8),nx,nz,t:g.t,era:g.tf?.era})
}
function glassBurst104(g,x,z,rad){
 const panes=g.L?.urb?.gallery100?.panes;
 if(!panes||!g.v3)return;
 for(const d of panes){
  if(d.broken100||Math.hypot(Math.max(0,Math.abs(x-d.x)-d.hw),z-d.y)>Math.min(rad,146))continue;
  // Only pressure from the open street side can reach this elevated facade.
  if(z<d.y||Math.abs(x-d.x)>d.hw+20)continue;
  shatter100(g,d)
 }
}
// Four masonry panels and two panes share a single non-colliding batch.
// The original deck is authoritative even if the renderer is rebuilt mid-mission.
function scars119(g,sc,low){
 const site=g.L?.urb?.gallery100;
 let m=sc.userData.scars119;
 // Avoid an always-visible batch for remnants on the opposite side of the map.
 if(site&&g.P&&!g.snipe&&(g.P.y>2200||Math.min(Math.abs(g.P.x-site.west),Math.abs(g.P.x-site.east))>1850)){
  if(m)m.visible=false;return
 }
 if(!site||!g.damage119||S.set.batt||S.set.visual64===false||!g.v3){
  if(m)m.visible=false;return
 }
 const T=THREE;
 if(!m){
  m=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({roughness:.84}),72);
  // r128 allocates instanceColor at the current count on the first write.
  m.setColorAt(0,new T.Color());m.instanceColor.setUsage(T.DynamicDrawUsage);
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  m.frustumCulled=false;m.receiveShadow=true;m.name='Fracture remnants';
  sc.userData.scars119=m;sc.add(m);
  Object.assign(m.userData,{tmp:new T.Object3D(),rgb:new T.Color(),until:0})
 }
 const b=m.userData;
 if(b.rev===g.damage119&&b.low===low&&g.t<b.until&&g.t>=b.time){
  m.visible=m.count>0;return
 }
 b.rev=g.damage119;b.time=g.t;b.low=low;b.until=Infinity;
 const {tmp,rgb}=b;
 m.count=0;
 function piece(hex){
  tmp.updateMatrix();m.setMatrixAt(m.count,tmp.matrix);
  m.setColorAt(m.count++,rgb.setHex(hex).convertSRGBToLinear())
 }
 for(const d of site.parts){
  if(!d.glass100&&!d.infill108)continue;
  if(!d.broken100&&!(d.hp108<8))continue;
  const r=mulberry(Math.floor(d.x*137)+119);
  if(!d.broken100){
   const branches=d.hp108<=4?3:2;
   for(let k=0;k<branches;k++){
    let x=d.x,y=172;
    for(let j=0;j<3;j++){
     const a=k*2.09+.58+(r()-.5)*.88,dx=9*Math.cos(a),dy=9*Math.sin(a);
     tmp.position.set(x+dx*.5,y+dy*.5,d.y+d.hd+.45);
     tmp.rotation.set(0,0,a);tmp.scale.set(9.6,1.76-j*.39,.45);piece(0x271d1b);
     x+=dx;y+=dy
    }
   }
  }else{
   const land=(d.collapse119??g.t)+.82;
   if(!reduceMotion&&g.t<land&&g.t>=d.collapse119){b.until=Math.min(b.until,land);continue}
   const glass=d.glass100;
   // Reuse the resting shard instances during the first contact and short rebound.
   const elapsed137=g.t-land;
   const bounce137=!low&&!reduceMotion&&elapsed137>=0&&elapsed137<.18;
   if(bounce137)b.until=Math.min(b.until,land+.18,g.t+1/45);
   for(let j=0;j<(low?4:12);j++){
    const h=glass?.64:1.5+r()*4.6;
    tmp.position.set(d.x+(r()-.5)*d.hw*2.3,h*.48+.5,d.y+26+r()*85);
    tmp.rotation.set(.06,r()*Math.PI,.09);
    tmp.scale.set(4+r()*8,h,glass?1+r()*2:3+r()*5);
    if(bounce137){
     const u=Math.min(1,elapsed137/(.11+.014*(j%6)));
     const hop=4*u*(1-u);
     tmp.position.y+=hop*(glass?2.4:4.6);
     tmp.position.z-=(1-u)*(1-u)*(glass?12:7);
     tmp.rotation.x+=hop*(j%2?-.32:.32)
    }
    piece(glass?0x98cbd5:j%3?0x9c563e:0x765246)
   }
  }
 }
 m.visible=m.count>0;
 if(m.visible){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
}
function drawMarks104(g,sc,low){
 const list=g.marks104;
 let m=sc.userData.marks104;
 if(list)for(let i=list.length-1;i>=0;i--){
  const q=list[i];
  if(q.d.broken100||q.d.dead65||q.era!==g.tf?.era||q.t>g.t||g.t-q.t>18||S.set.batt||S.set.visual64===false)list.splice(i,1)
 }
 if(!list?.length){if(m)m.visible=false;return}
 const T=THREE;
 if(!m){
  const mat=new T.MeshStandardMaterial({map:urbTex('concrete'),roughnessMap:urbTex('concrete_rough'),normalMap:urbTex('concrete_n'),normalScale:new T.Vector2(.67,.67),roughness:.91});
  m=sc.userData.marks104=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,7),mat,160);
  m.setColorAt(0,new T.Color());m.instanceMatrix.setUsage(T.DynamicDrawUsage);
  m.name='Masonry scars';m.frustumCulled=false;
  m.userData.tmp=new T.Object3D();m.userData.rgb=new T.Color();sc.add(m)
 }
 const state=m.userData;
 if(state.last===list[list.length-1]&&state.size===list.length&&state.low===low&&
    Math.abs(state.x-g.P.x)+Math.abs(state.z-g.P.y)<22)return;
 state.last=list[list.length-1];state.size=list.length;state.low=low;state.x=g.P.x;state.z=g.P.y;
 m.count=0;
 const {tmp,rgb}=m.userData;
 for(let i=list.length-1;i>=Math.max(0,list.length-(low?12:32));i--){
  const q=list[i];if(Math.hypot(q.x-g.P.x,q.z-g.P.y)>(low?420:850))continue;
  const yaw=Math.atan2(q.nx,q.nz),seed=q.x*.61+q.z*1.22+q.y;
  for(let j=0;j<(low?2:5);j++){
   const ang=seed+j*2.4,r=j<2?0:4+j*.52;
   const u=r*Math.cos(ang),v=r*Math.sin(ang),depth=j===1?.43:0;
   tmp.position.set(q.x+q.nz*u+q.nx*depth,q.y+v,q.z-q.nx*u+q.nz*depth);
   tmp.rotation.set(Math.PI/2,yaw,ang,'YXZ');
   const k=j===0?4.9:j===1?3.1:.95+.6*Math.sin(ang);
   tmp.scale.set(k,.49,k*.84);tmp.updateMatrix();
   m.setMatrixAt(m.count,tmp.matrix);m.setColorAt(m.count++,rgb.setHex(j===1?0x151317:j===0?0xc4a791:0x716458).convertSRGBToLinear())
  }
 }
 m.visible=m.count>0;
 if(m.visible){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
}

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
 if(g.street103)alert103(g,x,z);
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
 e.id=++s.serial;e.life=kind>=5?1.85:kind===3?1.48:kind===4?1.35:.56;a.push(e);s.rev++
}
function bearing112(g,e,yaw){
 const h=HIT240.get(e);
 if(h&&h.era===(g.tf?.era??null)&&g.t>=h.t&&g.t-h.t<.1)
  return Math.atan2(-h.dz,-h.dx)-yaw;
 return Math.atan2(g.P.y-e.y,g.P.x-e.x)-yaw
}
function react240(g,e,vx,vz,power,head=false,height=null){
 if(e&&e.dead&&typeof hit153==='function')hit153(g,e,vx,vz,power,head,height);
 if(!g.v3||!e||e.dead||reduceMotion||S.set.shake===false)return;
 const l=Math.hypot(vx,vz);
 if(!(l>.001)||!Number.isFinite(l+power+g.t))return;
 const h=HIT240.get(e)||{};
 // Carry the previous impulse through a burst, regardless of frame cadence.
 const elapsed=g.t-h.t;
 const residual=elapsed>=0&&elapsed<.23&&h.era===(g.tf?.era??null)?
    .46*h.weight*Math.exp(-elapsed*7):0;
 h.prevX112=residual?h.dx*residual:0;
 h.prevZ112=residual?h.dz*residual:0;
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
 // Unload the struck shoulder before the opposite arm catches the weapon.
 // Decouple the recovery from view shake and leave the aiming root intact.
 if(u.arms&&u.arms.length===2&&h.zone!=='legs'){
  const hit122=side<0?0:1;
  const load122=brace*(h.zone==='abdomen'?.62:1);
  const catch122=followImpact51(age,h.weight);
  const recoil122=u.arms[hit122],support122=u.arms[1-hit122];
  if(recoil122?.[1]&&support122?.[1]){
   recoil122[1].rotation.z+=.19*load122-.085*catch122;
   support122[0].rotation.z-=.14*catch122;
   support122[1].rotation.z+=.17*catch122
  }
  if(u.pelvis)u.pelvis.rotation.y+=.085*side*catch122
 }
 if(u.torso&&(h.prevX112||h.prevZ112)){
  const lag112=Math.exp(-age*10)*(1-age/.36);
  u.torso.rotation.x+=.24*lag112*(h.prevZ112*Math.cos(yaw)-h.prevX112*Math.sin(yaw));
  u.torso.rotation.z-=.19*lag112*(h.prevX112*Math.cos(yaw)+h.prevZ112*Math.sin(yaw))
 }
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
    bool glass104=kind>3.5&&kind<4.5;bool rubble108=kind>4.5;bool blast=kind>2.5&&kind<3.5;
    float life=rubble108?1.85:glass104?1.35:blast?1.48:.56;
    vec3 p=position;
    vec3 right=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
    vec3 up=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
    vShape=uv;vType=vec3(0.,hash,age);vColour=vec4(0.);
    if(age<0.||age>=life){gl_Position=vec4(2.,2.,2.,1.);return;}
    float angle=6.283185*hash;
    vec2 radial=vec2(cos(angle),sin(angle));
    if(rubble108&&(kind>5.5||id<3.5)){
     bool smoke108=kind>5.5;
     p.xz+=radial*(6.+age*(12.+phase*18.));
     p.y+=age*(smoke108?49.+phase*19.:10.-age*26.);
     p.x+=wind250*age*age*21.;
     p.z+=smoke108?0.:12.+age*18.;
     p+=(right*uv.x+up*uv.y)*(13.+phase*15.+age*24.);
     vColour=vec4(smoke108?vec3(.085,.078,.073):vec3(.67,.44,.29),.73*smoothstep(0.,.12,age)*(1.-smoothstep(.35,1.85,age)));
     vType.x=2.;
    }else if(rubble108||glass104){
     float scatter104=fract((id+3.23)*(id+vector250.z*.73)*.1379);
     float aspect104=fract(phase*47.53+hash*31.8);
     float spin104=angle+age*(5.+13.*scatter104)+aspect104*4.;
     float extent104=1.6+3.4*aspect104;
     vec2 a104=vec2(cos(spin104),sin(spin104));
     p.x+=(hash-.5)*(rubble108?62.:133.)+radial.x*age*47.;
     p.z+=8.+age*(31.+77.*scatter104);
     float y108=p.y+(scatter104-.5)*(rubble108?51.:62.);
     float vy108=16.+aspect104*60.;
     float touch108=(vy108+sqrt(vy108*vy108+1100.*max(0.,y108-2.)))/550.;
     p.y=y108+age*(vy108-275.*age);
     if(age>touch108){
      float t108=age-touch108;
      p.y=max(1.,2.+t108*((550.*touch108-vy108)*(rubble108?.23:.34)-275.*t108));
      p.z-=t108*(31.+77.*scatter104)*.68;
     }
     p+=extent104*(right*(uv.x*a104.x-uv.y*a104.y*1.65)+up*(uv.x*a104.y+uv.y*a104.x*1.65));
     float glint104=pow(abs(a104.x),12.);
     vColour=vec4(vec3(.27,.64,.83)+glint104*1.42,.89*(.48+.52*smoothstep(0.,14.,p.y))*(1.-smoothstep(.95,1.35,age)));
     vType.x=6.;
     if(rubble108){vColour=vec4(mix(vec3(.23,.07,.026),vec3(.68,.39,.21),phase),1.-smoothstep(1.18,1.85,age));vType.x=7.;}
    }else if(blast&&id<.5){
     // Dust skirt follows the ground, fast expansion then slow dissipation.
     float spread=1.-pow(1.-min(1.,age*1.7),3.);
     p.xz+=uv*size*(.1+.94*spread);
     vColour=vec4(.89,.62,.35,.58*(1.-smoothstep(.02,.53,age)));
     vType.x=1.;
    }else if(blast&&id<7.5){
     float t=max(0.,age-.07*phase);
     p.xz+=radial*size*(.06+.17*phase+.12*t);
     p.y+=size*(.12+t*(.52+.32*phase));
     // Rising smoke rolls away from the hot centre. Limit secondary drift on mobile.
     p.x+=wind250*t*t*45.;
     float curl95=sin(t*5.+angle)*min(1.,t*2.);
     p.xz+=vec2(-radial.y,radial.x)*size*.084*curl95;
     float width=size*(.16+.28*min(1.,t*1.65)+.10*hash);
     p+=width*(right*uv.x+up*uv.y);
     vColour=vec4(mix(vec3(.18,.135,.1),vec3(.064,.073,.09),smoothstep(.1,.75,t)),
        .81*smoothstep(.015,.17,t)*(1.-smoothstep(.38,1.42,age)));
     float scatter95=(1.-smoothstep(.02,.55,t))*(.36+.64*phase);
     vColour.rgb+=vec3(.94,.315,.068)*scatter95;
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
     // One analytic ground rebound using the same event slot. Wood tumbles,
     // metal keeps momentum and dust stays on its original short arc.
     vec3 speed78=vel-vec3(0.,gravity*age,0.);
     if(p.y<1.&&speed78.y<0.){
      float contact78=(vel.y+sqrt(vel.y*vel.y+2.*gravity*max(0.,position.y-1.)))/gravity;
      float since78=max(0.,age-contact78);
      float restitution78=hot?.39:kind>.5?.19:.26;
      float rebound78=(gravity*contact78-vel.y)*restitution78;
      p.y=1.+since78*(rebound78-.5*gravity*since78);
      p.xz-=vel.xz*since78*(1.-restitution78);
      speed78=vec3(vel.x*restitution78,rebound78-gravity*since78,vel.z*restitution78);
     }
     vec3 motion=mat3(viewMatrix)*speed78;
     vec2 axis=motion.xy/max(.01,length(motion.xy));
     if(kind>.5&&!hot){
      float tumble78=age*(8.+hash*13.);
      float c78=cos(tumble78),s78=sin(tumble78);
      axis=mat2(c78,s78,-s78,c78)*axis;
     }
     float length250=hot?clamp(length(motion.xy)*.039,1.8,11.):kind>.5?3.2:1.6;
     vec3 along=axis.x*right+axis.y*up,across=axis.x*up-axis.y*right;
     float fade=(1.-smoothstep(blast?.33:.09,blast?1.15:.48,age))*smoothstep(-1.,2.,p.y);
     p+=along*length250*uv.x+across*(hot?.62:.92)*uv.y;
     vec3 tone=hot?mix(vec3(1.,.82,.25),vec3(1.,.145,.009),hash):kind>.5?vec3(.42,.19,.06):vec3(.35,.32,.29);
     if(hot&&!blast)tone+=vec3(.85,.58,.29)*(1.-smoothstep(0.,.09,age));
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
     }else{
      float rim95=smoothstep(.23,.78,edge)*(1.-smoothstep(.1,.67,t));
      c*=1.+.17*grain;
      c+=vec3(.29,.126,.034)*rim95;
     }
    }else if(vType.x<4.5)a*=(1.-abs(p.y))*(.65+.35*p.x);
    else if(vType.x>6.5){
     float edge=max(abs(p.x+.15*p.y),abs(p.y-.09*p.x));
     a*=1.-smoothstep(.78,.91,edge);
     c*=.62+.38*smoothstep(-.68,-.48,p.y)+.2*step(.54,p.x);
    }
    else if(vType.x>5.5)a*=1.-smoothstep(.91,1.,abs(p.x)*1.5+.5*(p.y+1.));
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
  const count=blast?(low?18:34):e.kind===5?(low?10:23):e.kind===6?(low?4:8):e.kind===4?(low?9:22):(low?4:10);
  // Keep the mobile quota but substitute fragments for three overlapping smoke cards.
  if(n+count>cap)break;
  for(let k=0;k<count;k++,n++)for(let i=n*4;i<n*4+4;i++){
   position.setXYZ(i,e.x,e.y,e.z);
   event250.setXYZW(i,e.t,e.kind,low&&blast&&k>=5?k+3:k,e.r);vector250.setXYZ(i,e.dx,e.dz,e.id%997)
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
 if(g.m?.city98){drawMarks104(g,sc,low);scars119(g,sc,low)}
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
// Visual roll around the grip. Sample elapsed time so pausing cannot stack motion.
function cant69(key,state,t){
 if(!state||state.key!==key||state.equipPose>0)return 0;
 const broad=key==='shotgun'||key==='launcher';
 if(!broad&&key!=='smg'&&key!=='darts'&&key!=='sniper')return 0;
 if(state.loading){
  const p=clamp(state.progress||0,0,1);
  const a=clamp(p/.27,0,1),b=clamp((1-p)/.3,0,1);
  return (key==='darts'?-.31:broad?-.14:-.22)*a*a*(3-2*a)*b*b*(3-2*b)+.046*seat154(p)
 }
 return burst132(state,t)*(broad?.094:key==='smg'?-.065:.048)
}
function shoulder42(u,B,state,t,reset){
 B.shot42=0;
 if(!state||reset||state.loading||state.equipPose>0||!(state.shot>=0))return;
 const age=t-state.shot;
 if(!(age>=0&&age<.345))return;
 const weight=(1-B.climb67)*(1-B.reload)*(1-B.dash67);
 // A new round must not abruptly erase the preceding shoulder recovery.
 const lead=burst132(state,t)*weight;
 const lag=typeof S!=='undefined'&&S.set.batt?0:burst132(state,t,.045)*weight;
 B.shot42=Math.max(0,lead);
 u.chest.rotation.y+=.145*lead-.053*lag;
 u.chest.rotation.x-=.069*lead;
 u.torso.rotation.z+=.052*lag;
 // Balance the stock side with a delayed torso response.
 const load69=state.key==='shotgun'||state.key==='launcher'?.11:.055;
 u.torso.rotation.x-=load69*lag;
 u.chest.rotation.y+=load69*lag*.6;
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
