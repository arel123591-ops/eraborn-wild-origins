// Additional entrances use the original building wall and collision generator.
function alley121(U,b,ext,spans){
 if(!['pripyat','hashima','kolman','humber'].includes(U.style))return;
 const list=U.routes121||(U.routes121=[]);
 if(list.length>=4)return;
 for(const w of ext)for(const [a,z] of spans(w)){
  const c=(a+z)/2;
  const block=U.blocks[U.blocks.length-1];if(w.v&&Math.min(Math.abs(w.c-block.x0),Math.abs(w.c-block.x1))>65)continue;
  if(z-a<195||w.gaps.some(([lo,hi])=>lo<c+76&&hi>c-76))continue;
  w.gaps.push([c-52,c+52]);
  list.push({x:w.v?w.c:c,y:w.v?c:w.c,nx:w.nx,ny:w.ny,building:b});return
 }
}
function district121(g,dt){
 const s=g.L.urb?.routes121;
 if(!s?.length||g.demo||g.snipe||g.P.hp<=0||g.winT>0||g.failT>0)return;
 const id='district:'+g.m.id;
 if(S.seen[id])return;
 const u=g.district121||(g.district121={i:0,hold:0,line:''});
 const p=s[u.i];if(!p)return;
 const d=Math.hypot(g.P.x-p.x,g.P.y-p.y);
 u.hold=d<42&&!g.P.fireHeld59&&Math.hypot(g.P.vx,g.P.vy)<30?u.hold+Math.min(dt,.1):0;
 u.line='Courier trail '+(u.i+1)+'/'+s.length+' · '+(d<42?'Hold '+Math.floor(100*u.hold)+'%':bearing101(g,p));
 if(u.hold<1)return;
 u.hold=0;u.i++;
 if(u.i===s.length){
  S.seen[id]=1;const ok=persist();
  u.line='';g.banner=ok?'COURIER TRAIL ARCHIVED':'COURIER TRAIL · SAVE PENDING';g.bannerT=2.8
 }else{g.banner='ROUTE '+u.i+' · FOLLOW THE NEXT BLUE FRAME';g.bannerT=1.6}
}
function routeFrames121(g,sc){
 const routes=g.L.urb?.routes121;if(!routes?.length)return;
 const B=v3Batch();
 for(const p of routes){
  const vertical=!!p.nx;
  for(const i of [-1,1])B.box(vertical?9:7,104,vertical?7:9,p.x+p.nx*11+i*56*p.ny,0,p.y+p.ny*11+i*56*p.nx,{col:'#218bac'});
  B.box(vertical?18:122,10,vertical?122:18,p.x+p.nx*14,104,p.y+p.ny*14,{col:'#60dce8'});
  if(gfxLevel()>=2&&!S.set.batt){
   // Keep ornaments outside the 104-unit doorway. Use the existing box batch.
   const trim=(along,out,y,w,h,d,col)=>B.box(vertical?d:w,h,vertical?w:d,p.x+p.nx*out+p.ny*along,y,p.y+p.ny*out+p.nx*along,{col});
   const stone={pripyat:'#818988',hashima:'#63564d',kolman:'#bb8760',humber:'#a87048'}[g.L.urb.style]||'#957659';
   for(const i of [-1,1]){
    trim(i*64,12,0,19,14,20,stone);
    trim(i*64,12,95,19,9,19,stone);
    trim(i*61,16,14,4,81,5,'#c5934f')
   }
   trim(0,13,114,140,4,26,stone);
   trim(0,59,108,44,13,4,'#143345');
   const number=routes.indexOf(p)+1;
   for(let j=0;j<number;j++)trim((j-(number-1)*.5)*7,62,110,3,9,2,'#ffda81');

   for(let j=-3;j<=3;j++)B.box(vertical?54:19,4,vertical?19:54,p.x+p.nx*31+p.ny*j*19,118,p.y+p.ny*31+p.nx*j*19,{col:j%2?'#efe1c2':'#236280'})
  }
 }
 B.build(sc)
}
// The optional echo opens the stone side permanently after the full sequence.
// The future gate still follows the original alignment and replay rules.
function open134(g,q){
 const t=g.tf;if(!q||!t?.s?.era||!S.seen['echo96:'+g.m.id])return false;
 const past=t.s.era[0],i=past.indexOf(q.stone);if(i<0)return false;
 past.splice(i,1);q.unsealed134=true;
 if(t.era===0)tfApplyDecks(g);
 return true
}
// Close defence after a dash. A confirmed stagger grants one small cooldown
// refund, without damage, ammunition, score or currency.
function counter131(g,p,e){
 if(!Number.isFinite(p.dashCd)||!Number.isFinite(p.st?.dashCd)||p.dashCd<=0)return;
 p.dashCd=Math.min(p.dashCd,Math.max(.35,p.dashCd*.82));
 e.recover131=g.t+.85
}
function pressure132(g,e,vision){
 if(!vision.seen||!e.habit97||e.habit97.still<1.5||g.t<(e.plan132||0))return;
 e.plan132=g.t+1.25;
 let left=0,right=0;
 for(const o of g.en){
  if(o===e||o.type!=='trooper'||o.dead||o.ally||o.friend||!o.aggro||Math.hypot(o.x-e.x,o.y-e.y)>270)continue;
  if((o.x-e.x)*(vision.y-e.y)-(o.y-e.y)*(vision.x-e.x)>0)right++;else left++
 }
 if(left!==right)e.sd=left>right?-1:1
}
// Two opposite dodge corridors. Alternate the axis after each pulse.
function pulse133(e){
 const base=e.axis133??e.ang;
 for(let i=0;i<16;i++){
  if(i===0||i===8)continue;
  eShot(e,base+i*TAU/16,190,8,{col:'#ffb020',r:7})
 }
 e.axis133=base+Math.PI/2;e.recover63=.65
}
function weather125(g){
 const s=g.living60;if(!s||s.inside||!s.weather)return 0;
 return unit77(((s.weather.fog||1)-1.08)*6)
}
// Decode one short local mono radio take on demand. Three clips maximum.
const radio135={clips:new Map(),active:null};
function stop135(){
 const v=radio135.active;radio135.active=null;
 if(v&&!v.entry.done){try{v.entry.source.stop()}catch(_){}v.entry.cleanup()}
}
function play135(key){
 stop135();
 if(S.set.voice135===false||!Object.prototype.hasOwnProperty.call(VOICE135,key)||!A.ctx||!audio69CanVoice(A,'fx',2)||!A.master)return;
 const c=A.ctx;
 let clip=radio135.clips.get(key);
 if(!clip||clip.c!==c){
  const raw=atob(VOICE135[key]),buf=c.createBuffer(1,raw.length,12000),data=buf.getChannelData(0);
  const level=new Float32Array(Math.ceil(data.length/300));
  for(let i=0;i<data.length;i++){
   data[i]=(raw.charCodeAt(i)-128)/128;
   level[Math.floor(i/300)]+=Math.abs(data[i])/300
  }
  clip={c,buf,level};radio135.clips.set(key,clip)
 }
 const src=c.createBufferSource(),gain=c.createGain();
 gain.gain.value=.85;src.buffer=clip.buf;src.connect(gain);gain.connect(A.master);
 const entry=audio69TrackVoice(A,src,[src,gain],'fx');
 radio135.active={entry,start:c.currentTime,clip,key};
 audio69Start(entry,c.currentTime)
}
function jaw135(fox=false){
 const v=radio135.active;if(!v||v.entry.done||(v.key==='boss')!==fox)return 0;
 // Interpolate the original voice envelope at the audio clock, including seeks.
 const f=(v.clip.c.currentTime-v.start)*40,i=Math.floor(f),levels=v.clip.level;
 if(!(i>=0&&i<levels.length))return 0;
 const x=f-i,blend=x*x*(3-2*x);
 return Math.min(.8,4.2*((levels[i]||0)*(1-blend)+(levels[i+1]||0)*blend))
}
if(window.__QA)window.__CROSS140={alley121,district121,open134,counter131,pressure132,pulse133,weather125,routeFrames121,play135,stop135,jaw135,radio135,A,VOICE135};

// Field equipment. One stable configuration for each ordinary hostile soldier.
const FIELD152=[
 {key:'darts',color:'#45e6ea',speed:245,range:545,burst:3,delay:.19,damage:.45,spread:1},
 {key:'smg',color:'#ff9c46',speed:262,range:460,burst:4,delay:.115,damage:.32,spread:1.16},
 {key:'shotgun',color:'#ff617d',speed:224,range:350,burst:1,delay:.3,damage:.41,spread:.83},
 {key:'launcher',color:'#b9a0ff',speed:182,range:550,burst:1,delay:.3,damage:.96,spread:.8}
];
const BUILD152=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1],[0,1,1],[1,1,1],[2,0,0],[0,0,2],[2,1,0],[0,1,2],[1,0,2],[2,0,1],[2,1,2]];
function kit152(g,e){
 if(!g||g.demo||g.snipe||g.mini||e.type!=='trooper'||e.friend||e.ally||e.boss||e.obj||e.villain||e.civilian||['pharaoh','guardian'].includes(e.skin))return null;
 if(e.kit152)return e.kit152;
 const n=g.serial152||0;g.serial152=n+1;
 const seed=(g.m?.seed||0)>>>0,i=(n+seed)%4;
 const [p,c,h]=BUILD152[(Math.floor(n/4)+i+seed%3)%(clearedN()>=8?14:7)];
 return e.kit152=Object.freeze({...FIELD152[i],p,c,h,number:n+1,trim:((n*37)%997)/166-3})
}
function fire152(e,k,ang,T){
 const power=T.dmg*k.damage*(1+.025*k.p),speed=k.speed+k.trim*1.5;
 if(k.key==='shotgun'){
  for(const delta of [-.14,0,.14])eShot(e,ang+delta,speed,power,{col:k.color,r:4,life:1.7})
 }else eShot(e,ang,speed,power,{col:k.color,r:k.key==='launcher'?10:5})
}
function gains152(k){
 const old=S.wm?.[k.key]||{};
 return WMOD.filter(u=>k[u.id]>(old[u.id]||0))
}
function drop152(g,e){
 if(e.dropped152||!g?.P||g.P.hp<=0||g.winT>0||g.failT>0)return;
 const k=kit152(g,e);if(!k)return;
 e.dropped152=true;if(!gains152(k).length)return;
 const items=g.gear152||(g.gear152=[]);
 if(items.length>=16)items.shift();
 const z=deckFloor(g.L,e.x,e.y,Math.max(0,e.z||0)+4,0);
 items.push({k,x:e.x,y:e.y,z,until:g.t+45,era:g.tf?.era})
}
function reach152(g,o){
 const p=g.P;
 if(!p||p.hp<=0||g.snipe||g.mini||g.demo||g.failT>0||g.winT>0||o.era!==g.tf?.era||g.t>=o.until||Math.abs((p.z||0)-o.z)>42)return false;
 const d=Math.hypot(p.x-o.x,p.y-o.y);
 if(d>61)return false;
 for(let i=1;i<d;i+=5)if(shotBlock(g,o.x+(p.x-o.x)*i/d,o.y+(p.y-o.y)*i/d,1,o.z+28))return false;
 return true
}
// Keep a stable list in drop order. Manual selection survives small player movements.
function lootTick152(g){
 g.near152=null;const items=g.gear152;if(!items)return;
 const list=g.options153||(g.options153=[]);list.length=0;
 let best=Infinity;
 for(let j=items.length-1;j>=0;j--){
  const o=items[j];
  if(g.t>=o.until||!gains152(o.k).length){items.splice(j,1);continue}
  const d=(o.x-g.P.x)**2+(o.y-g.P.y)**2;
  if(d>61*61||!reach152(g,o))continue;
  list.push(o);
  if(d<best){g.near152=o;best=d}
 }
 if(g.pin153&&list.includes(g.pin153))g.near152=g.pin153;
 else g.pin153=null
}
function cycle153(g){
 if(!g||mode!=='play')return false;
 lootTick152(g);
 const list=g.options153;
 if(!list||list.length<2)return false;
 g.near152=g.pin153=list[(list.indexOf(g.near152)+1)%list.length];
 lootHud152(g);return true
}
function preview153(k){
 const old=wmS()[k.key]||{},merged={...old};
 for(const u of gains152(k))merged[u.id]=Math.min(k[u.id],u.max);
 const a=wmodW(k.key),b=stats153(WPN[k.key],merged),lines=[];
 if(a.dmg!==b.dmg)lines.push('DMG '+a.dmg.toFixed(2)+' → '+b.dmg.toFixed(2));
 if(a.mag!==b.mag)lines.push('MAG '+a.mag+' → '+b.mag);
 if(a.rl!==b.rl)lines.push('LOAD '+a.rl.toFixed(2)+' → '+b.rl.toFixed(2)+'s');
 if(a.spr!==b.spr)lines.push('SPREAD −'+Math.round((1-b.spr/a.spr)*100)+'%');
 return lines.join('  ·  ')
}
function lootHud152(g){
 const el=$('#field152');if(!el)return;
 const o=g.near152,list=g.options153||[];
 if(!o||g.snipe||g.mini||g.P.hp<=0||g.winT>0||g.failT>0){el.hidden=true;el.target153=null;return}
 const k=o.k,sec=Math.max(0,Math.ceil(o.until-g.t)),rank=wmLevel(k.key),index=list.indexOf(o)+1;
 el.hidden=false;
 if(el.target153===o&&el.sec153===sec&&el.rank153===rank&&el.count153===list.length&&el.index153===index)return;
 el.target153=o;el.sec153=sec;el.rank153=rank;el.count153=list.length;el.index153=index;
 const parts=gains152(k);
 $('#fieldName152').textContent=WPN[k.key].name+' #'+k.number+' · '+parts.map(u=>u.name+' '+k[u.id]).join(' + ');
 $('#stats153').textContent=preview153(k);
 $('#clock153').textContent=sec+'s';el.classList.toggle('urgent153',sec<=8);el.style.borderColor=k.color;
 const btn=$('#next153');btn.hidden=list.length<2;btn.textContent='Z · Next '+index+'/'+list.length
}
// Add-on meshes live only on the hero's copy. The underlying soldier meshes stay shared.
const mounts153={
 // Barrel height/radius, magazine x/y/width/depth, sight x/y in normalized model space.
 darts:[-.195,.121,-.402,-.675,.183,.156,-.08,-.052],
 smg:[-.224,.043,.026,-.667,.107,.095,-.054,.004],
 shotgun:[-.119,.087,.038,-.341,.121,.086,.01,-.014],
 launcher:[-.239,.112,.045,-.674,.175,.19,-.16,-.024]
};
// Shared profiles keep the three attachments to one mesh each.
function profiles153(){
 if(V3G.band153)return;
 const T=THREE;
 function profile(path){
  const shape=new T.Shape(path.map(([x,y])=>new T.Vector2(x,y)));
  return new T.ExtrudeGeometry(shape,{depth:.88,bevelThickness:.06,bevelSize:.03,bevelSegments:1,steps:1}).translate(0,0,-.44)
 }
 V3G.base153=profile([[-.43,.5],[.39,.5],[.46,-.18],[.5,-.24],[.5,-.4],[.4,-.5],[-.41,-.5],[-.5,-.42],[-.5,-.23],[-.43,-.18]]);
 // Window through the sight housing, with a bevel on both faces.
 const hood146=new T.Shape([[-.49,-.5],[.49,-.5],[.42,-.27],[.29,-.27],[.29,.29],[.15,.5],[-.27,.5],[-.39,.32],[-.39,-.26],[-.49,-.26]].map(([x,y])=>new T.Vector2(x,y)));
 const lens146=new T.Path();
 lens146.absellipse(-.05,.12,.213,.205,0,Math.PI*2,true);
 hood146.holes.push(lens146);
 V3G.optic153=new T.ExtrudeGeometry(hood146,{depth:.88,curveSegments:6,bevelThickness:.06,bevelSize:.026,bevelSegments:1,steps:1}).translate(0,0,-.44);
 V3G.band153=new T.LatheGeometry([[.74,-.5],[.94,-.5],[1,-.36],[1,-.27],[.91,-.23],[.91,-.15],[1,-.11],[1,.11],[.91,.15],[.91,.23],[1,.27],[1,.37],[.94,.5],[.74,.5],[.74,-.5]].map(([x,y])=>new T.Vector2(x,y)),16)
}
function mods153(r,k,m=S.wm?.[k]||{}){
 const p=m.p||0,c=m.c||0,h=m.h||0;
 let parts=r.userData.mods153;
 if(!parts&&!p&&!c&&!h)return;
 if(!parts)parts=r.userData.mods153={};
 if(parts.p===p&&parts.c===c&&parts.h===h)return;
 const color=FIELD152.find(x=>x.key===k).color;
 const [barrel,radius,mx,my,width,depth,sx,sy]=mounts153[k];
 profiles153();
 if(p&&!parts.collar)parts.collar=v3P(r,'band153',color,radius,.095,radius,.437,barrel,0,{rot:[0,0,Math.PI/2],metal:.62});
 if(c&&!parts.mag)parts.mag=v3P(r,'base153','#18222c',width,.23,depth,mx,my,0,{metal:.35});
 if(h&&!parts.sight)parts.sight=v3P(r,'optic153','#182631',.16,.061,.065,sx,sy,0,{metal:.7});
 if(parts.collar){parts.collar.visible=!!p;parts.collar.scale.y=.035+.01*p}
 if(parts.mag){parts.mag.visible=!!c;parts.mag.scale.y=.096+.026*c}
 if(parts.sight){parts.sight.visible=!!h;parts.sight.scale.x=.098+.014*h}
 parts.p=p;parts.c=c;parts.h=h
}
function take152(equip,expected){
 const g=G,o=g?.near152;
 if((expected!==undefined&&expected!==o)||mode!=='play'||!o||!g.gear152?.includes(o)||!reach152(g,o))return false;
 const k=o.k,parts=gains152(k);if(!parts.length||!WMOD_W.includes(k.key))return false;
 const before=wmS()[k.key],next={...before};
 for(const u of parts)next[u.id]=Math.min(u.max,k[u.id]);
 S.wm[k.key]=next;
 if(!persist()){
  if(before)S.wm[k.key]=before;else delete S.wm[k.key];
  g.banner='SAVE FAILED · TRY AGAIN';g.bannerT=2;return false
 }
 g.gear152.splice(g.gear152.indexOf(o),1);g.near152=null;
 if(equip)selectWeapon(k.key);
 hudCache.wbar=null;g.banner=WPN[k.key].name+' MK '+(1+wmLevel(k.key))+' · '+(equip?'EQUIPPED':'PARTS FITTED');g.bannerT=2;
 lootTick152(g);lootHud152(g);A.sfx('pick');return true
}
function fieldMesh152(k){
 const group=new THREE.Group(),model=HW.m[k.key];
 if(model){const m=new THREE.Mesh(model.g,model.m);m.scale.setScalar(29);if(!S.set.batt&&gfxLevel()>=2)mods153(m,k.key,k);group.add(m)}
 else{
  v3P(group,'box','#293441',22,5,4,0,0,0);
  v3P(group,'box','#494a51',5,7,3,-5,-5,0);
  v3P(group,'box',k.color,10,2,2,13,1,0)
 }
 group.userData.strip153=v3P(group,'box',k.color,32,1.4,3,0,-22,0,{basic:true});return group
}
function carry152(g,e,o){
 const gun=o.userData.hum?.userData.gun;
 if(!gun||gun.userData.field152)return;
 const k=kit152(g,e);if(!k)return;
 const scan=gun.userData.scan,model=HW.m[k.key];
 if(scan?.isMesh&&model){
  scan.geometry=model.g;scan.material=model.m;scan.userData.key240=k.key;
  scan.scale.x*=({darts:.76,smg:.89,shotgun:1.08,launcher:1})[k.key];
  scan.scale.y*=.78
 }else if(!scan){
  gun.scale.x*=({darts:.72,smg:.86,shotgun:1.1,launcher:1})[k.key]
 }
 const band=scan?.isMesh?scan:gun,unit=band===gun?28:1;
 if(scan?.isMesh&&model&&gfxLevel()>=2&&!S.set.batt){mods153(scan,k.key,k);gun.userData.field152=true;return}
 v3P(band,'box',k.color,.12*unit,.055*unit,.13*unit,(.07+k.trim*.016)*unit,.016*unit,0,{basic:true});
 gun.userData.field152=true
}
if(window.__QA)window.__FIELD152={finishPixels154,finish154,seat154,reload154,mods153,lootHud152,cycle153,preview153,suit152,normalizeSave58,kit152,drop152,lootTick152,take152,fire152,carry152,fieldMesh152,killEnemy,wmodW,wmLevel,workshopHTML,skinOf,hskinOf};
function rank152(){return WMOD_W.reduce((sum,k)=>sum+wmLevel(k),0)}
function suit152(m,sk){
 if(!sk.accent||!m?.isMeshStandardMaterial)return;
 const old=m.onBeforeCompile,key=m.customProgramCacheKey(),color=new THREE.Color(sk.accent).convertSRGBToLinear();
 m.onBeforeCompile=function(sh,r){
  old.call(this,sh,r);
  sh.uniforms.dye152={value:color};
  sh.fragmentShader='uniform vec3 dye152;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  #if defined(USE_MAP) && defined(USE_UV)
   float y152=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
   float panel152=1.-smoothstep(.055,.29,y152);
   vec2 uv152=vUv*vec2(19.,27.);
   float shape152=${sk.pattern===1?'fract(uv152.x+uv152.y*.42)':sk.pattern===2?'fract(uv152.y+abs(fract(uv152.x)*2.-1.)*.52)':'fract(uv152.y+.23*sin(uv152.x*2.4))'};
   float line152=smoothstep(.73,.81,shape152)*(1.-smoothstep(.89,.99,shape152));
   float near152=1.-smoothstep(160.,590.,length(vViewPosition));
   diffuseColor.rgb=mix(diffuseColor.rgb,dye152*(.062+y152*1.9),panel152*.61);
   diffuseColor.rgb+=dye152*line152*near152*panel152*.24;
  #endif`)
 };
 m.customProgramCacheKey=()=>key+'|suit152:'+sk.id;m.needsUpdate=true
}
