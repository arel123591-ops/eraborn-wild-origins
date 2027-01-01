/* ================= 201 to 205: smoke, supply drop, trip mines, mission grades, weapon mastery ================= */
const FIELD2100={SMOKE:3,MINES:3,DROPS:2,R:135,LIFE:11,g:null};
/* everything that belongs to one mission; the 3D parts leave the scene with it */
function field201(g){const Q=FIELD2100;if(g.f201)return g.f201;if(Q.g&&Q.g.f201)for(const o of Q.g.f201.obj)fieldGone201(o);Q.g=g;return g.f201={smoke:Q.SMOKE,mines:Q.MINES,drops:Q.DROPS,wait:0,clouds:[],trip:[],box:[],obj:new Set()}}
function fieldGone201(o){if(o.parent)o.parent.remove(o);o.traverse(m=>{if(m.geometry&&!m.isSprite)m.geometry.dispose();if(m.material)m.material.dispose()})}
function fieldAdd201(f,o){f.obj.add(o);V3.scene.add(o);return o}
/* colours are picked on a screen, the 3D light needs them linear */
const lin201=c=>new THREE.Color(c).convertSRGBToLinear();
const fieldSay201=(g,t,s)=>{g.placeHint=t;g.placeHintT=s||1.8};
const fieldOK201=g=>tool191(g)&&!DRONE192.on&&!g.car170&&!(g.winT>0)&&!(g.failT>0);
/* a free point in front of the hero, as far as the throw can go before a wall */
function ahead201(g,far){const P=g.P,a=g.yaw||0;let d=30;while(d<far&&losClear(g.L,P.x,P.y,P.x+Math.cos(a)*(d+20),P.y+Math.sin(a)*(d+20))&&!solidHit(g.L,P.x+Math.cos(a)*(d+20),P.y+Math.sin(a)*(d+20),8))d+=20;return{x:P.x+Math.cos(a)*d,y:P.y+Math.sin(a)*d,d}}

/* ---------- 201 smoke grenade, key O: soldiers do not see through the cloud ---------- */
let SMOKE_TEX=null;
function smokeTex201(){if(SMOKE_TEX)return SMOKE_TEX;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),r=mulberry(201);for(let i=0;i<34;i++){const a=r()*6.283,d=r()*24,u=48+Math.cos(a)*d,v=48+Math.sin(a)*d,s=10+r()*13,q=x.createRadialGradient(u,v,0,u,v,s),l=205+Math.round(r()*40);q.addColorStop(0,`rgba(${l},${l},${l+4},.2)`);q.addColorStop(1,`rgba(${l},${l},${l+4},0)`);x.fillStyle=q;x.fillRect(0,0,96,96)}return SMOKE_TEX=new THREE.CanvasTexture(c)}
function smoke201(){const g=G;if(!fieldOK201(g))return false;const f=field201(g);if(g.t<f.wait)return false;if(!f.smoke){fieldSay201(g,'No smoke left. A supply drop brings more');return false}f.smoke--;f.wait=g.t+1;const q=ahead201(g,300),T=THREE,o=new T.Group();
 const can=new T.Mesh(new T.CylinderGeometry(3,3,11,10),new T.MeshStandardMaterial({color:lin201(0x55614a),roughness:.5,metalness:.4}));o.add(can);const puff=[];for(let i=0;i<(MOB?9:16);i++){const s=new T.Sprite(new T.SpriteMaterial({map:smokeTex201(),color:0xb4b9bd,transparent:true,depthWrite:false,opacity:0,rotation:i*1.7}));s.visible=false;o.add(s);puff.push(s)}
 fieldAdd201(f,o);f.clouds.push({x:q.x,y:q.y,x0:g.P.x,y0:g.P.y,fly:0,T:Math.max(.25,q.d/480),t:0,o,can,puff});A.sfx('dash');fieldSay201(g,`Smoke · ${f.smoke} left`,1.4);return true}
const smokeR201=c=>c.fly<1||c.t>FIELD2100.LIFE?0:FIELD2100.R*Math.min(1,c.t/1.1);
/* true when the straight line from a to b passes through a cloud */
function smokeCut201(g,x0,y0,x1,y1){const f=g&&g.f201;if(!f||!f.clouds.length)return false;const dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy;if(l<75*75)return false;for(const c of f.clouds){const r=smokeR201(c)*.85;if(r<40)continue;const k=Math.max(0,Math.min(1,((c.x-x0)*dx+(c.y-y0)*dy)/l)),u=x0+dx*k-c.x,v=y0+dy*k-c.y;if(u*u+v*v<r*r)return true}return false}
{const _ls=losSee;losSee=function(g,x,y,P){return smokeCut201(g,x,y,P.x,P.y)?false:_ls(g,x,y,P)}}
function smokeTick201(g,f,dt){for(let i=f.clouds.length-1;i>=0;i--){const c=f.clouds[i],L=FIELD2100.LIFE;if(c.fly<1){c.fly=Math.min(1,c.fly+dt/c.T);const k=c.fly;c.o.position.set(c.x0+(c.x-c.x0)*k,45*(1-k)+Math.sin(k*Math.PI)*70+4,c.y0+(c.y-c.y0)*k);c.can.rotation.set(k*14,0,k*9);if(c.fly>=1){c.o.position.set(c.x,0,c.y);c.can.position.y=3;c.can.rotation.set(1.57,0,.4);A.sfx('splash159',c.x,c.y)}continue}
  c.t+=dt;if(c.t>L+2.5){fieldGone201(c.o);f.obj.delete(c.o);f.clouds.splice(i,1);continue}const r=FIELD2100.R*(1-Math.exp(-c.t*1.9)),op=Math.min(1,c.t/.7)*Math.min(1,Math.max(0,L+2.5-c.t)/2.5),cam=V3.cam&&V3.cam.position;
  c.puff.forEach((s,n)=>{const a=n*2.4+c.t*.07,q=Math.sqrt((n+.5)/c.puff.length)*r*.74;s.visible=true;s.position.set(Math.cos(a)*q,30+(n*37%52)+c.t*1.5,Math.sin(a)*q);s.scale.setScalar(70+r*.85);s.material.rotation=n*1.7+c.t*.06*(n%2?1:-1);/* a puff right on the lens would hide the whole picture */const d=cam?Math.hypot(cam.x-c.x-s.position.x,cam.z-c.y-s.position.z):200;s.material.opacity=op*.9*Math.min(1,Math.max(.12,(d-25)/95))})}}

/* ---------- 202 supply drop, key I: ammunition, health, smoke and mines by parachute. The flare can be seen ---------- */
function drop202(){const g=G;if(!fieldOK201(g))return false;const f=field201(g);if(V3.flash||g.L.carve||g.m.boat){fieldSay201(g,'No drop here: the plane cannot see you');return false}if(!f.drops){fieldSay201(g,'No supply drops left');return false}if(g.t<(f.dropT||0)){fieldSay201(g,`The plane comes back in ${Math.ceil(f.dropT-g.t)} s`);return false}
 f.drops--;f.dropT=g.t+60;const q=ahead201(g,190),T=THREE,o=new T.Group(),M=(c,x)=>new T.MeshStandardMaterial(Object.assign({color:lin201(c),roughness:.8},x)),add=(geo,m,x,y,z)=>{const k=new T.Mesh(geo,m);k.position.set(x,y,z);k.castShadow=true;o.add(k);return k};
 add(new T.BoxGeometry(44,28,30),M(0x4e5b38),0,14,0);const dark=M(0x2c3422);for(const x of[-15,15])add(new T.BoxGeometry(4,29,31),dark,x,14,0);const lid=add(new T.BoxGeometry(46,5,32),M(0x5f6d45),0,30.5,0);add(new T.BoxGeometry(12,9,.8),M(0xe9e3c8),0,15,15.3);
 const ch=new T.Group(),G_=new T.SphereGeometry(62,20,7,0,Math.PI*2,0,1.25);{const p=G_.attributes.position,c=new Float32Array(p.count*3),A_=lin201(0xd8702a),B_=lin201(0xd9cfb8);for(let i=0;i<p.count;i++){const k=(i%21)%4<2?A_:B_;c.set([k.r,k.g,k.b],i*3)}G_.setAttribute('color',new T.BufferAttribute(c,3))}
 const top=new T.Mesh(G_,M(0xffffff,{vertexColors:true,side:T.DoubleSide}));top.position.y=88;ch.add(top);const ln=[];for(let i=0;i<8;i++){const a=i*Math.PI/4;ln.push(0,32,0,Math.cos(a)*58,108,Math.sin(a)*58)}const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(ln,3));ch.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:0x2a2a2a})));o.add(ch);
 o.position.set(q.x,900,q.y);fieldAdd201(f,o);f.box.push({x:q.x,y:q.y,h:900,t:0,o,ch,lid,down:false});ring(g,q.x,q.y,60,'#ff8a3a',1);A.sfx('equip69');fieldSay201(g,'Supply drop on its way. The flare can be seen',2.6);
 for(const e of g.en){if(e.dead||e.type!=='trooper'||e.boss||e.aggro||e.stat||e.ai&&e.ai!=='patrol')continue;const d=Math.hypot(e.x-q.x,e.y-q.y);if(d>560||d<1)continue;trooperInit(e);e.pt={x:q.x+(e.x-q.x)/d*60,y:q.y+(e.y-q.y)/d*60};e.aiT=5+d/34}return true}
function dropTick202(g,f,dt){for(let i=f.box.length-1;i>=0;i--){const b=f.box[i];b.t+=dt;if(!b.down){b.h=Math.max(0,b.h-dt*(b.h>120?235:130));b.o.position.y=b.h;b.o.rotation.y=Math.sin(b.t)*.3;b.o.rotation.z=Math.sin(b.t*1.9)*.07*Math.min(1,b.h/200);if(b.h<=0){b.down=true;b.t=0;b.o.rotation.z=0;A.sfx('wall69',b.x,b.y);burst(g,b.x,b.y,10,'#cdb58a',140,.5,4)}continue}
  const k=Math.min(1,b.t/1.1);b.ch.scale.set(1+k*.3,Math.max(.01,1-k),1+k*.3);b.ch.position.x=k*40;if(k>=1)b.ch.visible=false;
  if(!b.open&&Math.hypot(g.P.x-b.x,g.P.y-b.y)<62){b.open=b.t;const w=g.P.weapon;dropAmmo(b.x,b.y,2,w);dropAmmo(b.x,b.y,1);dropPick('hp',b.x,b.y);dropPick('hp',b.x,b.y);f.smoke=Math.min(5,f.smoke+2);f.mines=Math.min(5,f.mines+1);A.sfx('pick');fieldSay201(g,'Ammunition, health, 2 smoke, 1 trip mine',2.4)}
  if(b.open){const q=Math.min(1,(b.t-b.open)/.4);b.lid.rotation.x=-1.7*q;b.lid.position.set(0,30.5+10*q,-20*q)}
  if(b.open&&b.t>b.open+25){fieldGone201(b.o);f.obj.delete(b.o);f.box.splice(i,1)}}}

/* ---------- 203 trip mine, key 0: lies where the hero stood and waits for a soldier ---------- */
function mine203(){const g=G;if(!fieldOK201(g)||typeof labOn==='function'&&labOn(g))return false;const f=field201(g),P=g.P;if((P.z||0)>2||P.climb)return false;if(!f.mines){fieldSay201(g,'No trip mines left. A supply drop brings more');return false}if(f.trip.some(m=>Math.hypot(m.x-P.x,m.y-P.y)<50))return false;f.mines--;const T=THREE,o=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(11,13,5,18),new T.MeshStandardMaterial({color:lin201(0x3c4434),roughness:.6,metalness:.3})),l=new T.Mesh(new T.SphereGeometry(2.4,10,8),new T.MeshBasicMaterial({color:0xffb020}));b.position.y=2.5;l.position.y=6;b.castShadow=true;o.add(b,l);o.position.set(P.x,0,P.y);fieldAdd201(f,o);f.trip.push({x:P.x,y:P.y,t:0,o,l});A.sfx('ui');fieldSay201(g,`Trip mine set · ${f.mines} left. Step back`,1.8);return true}
function mineTick203(g,f,dt){for(let i=f.trip.length-1;i>=0;i--){const m=f.trip[i];m.t+=dt;const on=m.t>1.5;m.l.material.color.setHex(on?0xff2a1a:0xffb020);m.l.visible=!on||Math.sin(m.t*6)>-.2;if(!on)continue;let hit=false;for(const e of g.en)if(!e.dead&&!e.friend&&!e.ally&&!e.stat&&!e.obj&&e.type!=='mine'&&e.type!=='drone'&&!((e.z||0)>40)&&!(e.intro>0)&&Math.hypot(e.x-m.x,e.y-m.y)<(e.r||17)+34){hit=true;break}
  if(hit){f.trip.splice(i,1);fieldGone201(m.o);f.obj.delete(m.o);explode(m.x,m.y,125,16,true)}}}

/* ---------- 204 a grade for every mission ---------- */
const GRADE204={NAME:['','C','B','A','S'],AT:[0,55,75,90]};
/* armour 50, headshots 20, combo 20, intel 10. Missions with almost no fighting give the two fighting parts in full */
function gradeOf204(d){const few=d.kills<4,a=Math.round(50*Math.max(0,1-d.hurt)),h=few?20:Math.round(Math.min(20,d.heads/d.kills*50)),c=few?20:Math.round(Math.min(20,d.combo*2.5)),i=d.intelAll?Math.round(10*Math.min(1,d.intel/d.intelAll)):10,p=a+h+c+i;let n=1;for(let k=1;k<4;k++)if(p>=GRADE204.AT[k])n=k+1;return{n,p,a,h,c,i,few}}
function grade204(g,win){if(!win||!g||!g.P||g.mini||g.snipe||g.lab||g.grade204)return'';const m=g.m,r=g.grade204=gradeOf204({hurt:(g.dmgTaken||0)/Math.max(1,g.P.max*1.5),heads:g.hs204||0,kills:g.kills||0,combo:g.bestCombo||0,intel:(g.intelFound||[]).length,intelAll:g.intelAll204||0}),k='grade_'+m.id,old=S.stats[k]||0,rec=r.n>old;if(rec){S.stats[k]=r.n;checkMedals();persist()}
 return`<div class="grade204 g${r.n}"><b>${GRADE204.NAME[r.n]}</b><div><strong>${rec&&old?'Better grade: it was '+GRADE204.NAME[old]:rec?'First grade':'Grade · best '+GRADE204.NAME[old]}</strong><span>Armour kept ${r.a} of 50 · ${r.few?'Quiet mission 40 of 40':`Headshots ${r.h} of 20 · Combo ${r.c} of 20`} · Intel ${r.i} of 10</span></div></div>`}
const gradeTag204=m=>{const n=S.stats['grade_'+m.id]||0;return n?`<span>Best grade: ${GRADE204.NAME[n]}</span>`:''};
const gradesS204=()=>{let n=0;for(const k in S.stats)if(k.startsWith('grade_')&&S.stats[k]===4)n++;return n};
MEDALS.push({id:'grade204',name:'Spotless',desc:'Earn grade S in five missions.',r:150,ok:()=>gradesS204()>=5});

/* ---------- 205 weapon mastery: a weapon gets a little stronger the more it is used ---------- */
const MASTER205={AT:[25,100,250],UP:[0,.03,.06,.1],NAME:['','Bronze','Silver','Gold']};
const mast205=k=>{const n=S.stats['wk_'+k]||0;let l=0;while(l<3&&n>=MASTER205.AT[l])l++;return l};
{const _h=hitEnemy;hitEnemy=function(e,d,w){return _h(e,w&&WPN[w]?d*(1+MASTER205.UP[mast205(w)]):d,w)};
 const _k=killEnemy;killEnemy=function(e,w){const was=e.dead,r=_k(e,w),g=G;if(!was&&e.dead&&w&&WPN[w]&&g&&!g.demo&&!e.friend&&!e.ally&&KILLABLE[e.type]){const a=mast205(w),k='wk_'+w;S.stats[k]=(S.stats[k]||0)+1;const b=mast205(w);if(b>a){toast(WPN[w].name+' · '+MASTER205.NAME[b]+' mastery','+'+Math.round(MASTER205.UP[b]*100)+'% damage');A.sfx('win')}}return r}}
function masteryHTML205(){return`<div class="card mast205"><h4>Weapon mastery</h4><p>Every kill counts for the weapon that did it. Bronze, silver and gold add 3, 6 and 10% damage.</p><ul>${WORDER.filter(wpnHave).map(k=>{const n=S.stats['wk_'+k]||0,l=mast205(k),to=MASTER205.AT[l],from=l?MASTER205.AT[l-1]:0;return`<li class="m${l}"><span>${esc(WPN[k].name)}</span><i><u style="width:${to?Math.round((n-from)/(to-from)*100):100}%"></u></i><em>${l?MASTER205.NAME[l]+' · ':''}${to?n+' of '+to:n+' kills'}</em></li>`}).join('')}</ul></div>`}
MEDALS.push({id:'mast205',name:'Gold Hand',desc:'Reach gold mastery with any weapon.',r:200,ok:()=>WORDER.some(k=>mast205(k)===3)});

/* ---------- keys, controller, each tick ---------- */
addEventListener('keydown',e=>{if(e.repeat||mode!=='play'||!G||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target&&e.target.tagName||''))return;if(e.code==='KeyO')smoke201();else if(e.code==='KeyI')drop202();else if(e.code==='Digit0')mine203()});
/* crouched: triangle throws smoke, L3 calls the drop, R3 sets a mine. True when the press was used */
function padField2100(down){const g=G;if(!g||!g.P.crouchOn||!fieldOK201(g))return false;let u=false;for(const[i,f]of[[3,smoke201],[10,drop202],[11,mine203]])if(down[i]){f();down[i]=false;u=true}return u}
function field2100(g,dt){if(!g.v3||!V3.scene)return;if(g.intelAll204===undefined)g.intelAll204=(g.pods||[]).filter(p=>!p.secret).length;const f=field201(g);for(const o of f.obj)if(o.parent!==V3.scene)V3.scene.add(o);smokeTick201(g,f,dt);dropTick202(g,f,dt);mineTick203(g,f,dt)}
if(window.__QA)window.__T210={FIELD2100,GRADE204,MASTER205,smoke201,drop202,mine203,smokeCut201,smokeR201,gradeOf204,grade204,mast205,masteryHTML205,padField2100,field2100,field201,get G(){return G}};
