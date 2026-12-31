/* ERABORN open world 160: the checkpoint race. One loop: city streets, out into the desert, over a jump ramp, back to the start.
   The route comes from the same formulas as the world, so it needs no data file and always fits the streets and the ramp. */
const RACE160={MEDAL:[72,85,105],/* seconds: gold, silver, bronze */
 medal:t=>t<=RACE160.MEDAL[0]?'Gold':t<=RACE160.MEDAL[1]?'Silver':t<=RACE160.MEDAL[2]?'Bronze':'',
 fmt:t=>{const c=Math.max(0,Math.round(t*100)),m=Math.floor(c/6000);return m+':'+String((c%6000/100).toFixed(2)).padStart(5,'0')},
 /* way points; g marks a gate, the others only guide round a corner */
 route(rampOf,CH){const out=[405,0],back=[415,-60];let best=null,bd=1e9;for(let i=5;i<11;i++)for(let j=-5;j<5;j++){const r=rampOf(i,j);if(!r||Math.hypot(r.x-442,r.z+181)<150)continue;const s=Math.sin(r.a),o=Math.cos(r.a),e=[r.x-s*34,r.z-o*34],x=[r.x+s*30,r.z+o*30];if(e[0]<395||x[0]<395)continue;const d=Math.hypot(e[0]-out[0],e[1]-out[1])+64+Math.hypot(x[0]-back[0],x[1]-back[1]),a=Math.atan2(e[0]-out[0],e[1]-out[1]),t=Math.abs(Math.atan2(Math.sin(a-r.a),Math.cos(a-r.a)));const c=d+t*60;if(c<bd){bd=c;best=[r,e,x]}}
  const w=[[0,-30,0]],P=(x,z,g)=>w.push([x,z,g?1:0]);P(0,90,1);P(0,180);P(90,180,1);P(180,180);P(180,90,1);P(180,0);P(255,0,1);P(330,0,1);P(...out);if(best){P(best[1][0],best[1][1],1);P(best[0].x,best[0].z);P(best[2][0],best[2][1],1)}P(...back);P(330,-60,1);P(195,-60,1);P(75,-60,1);P(0,-60);P(0,-30,1);
  return{way:w,ramp:best&&best[0]}}};
function makeRace(X){
 const{T,S,P,car,RD,U,say,height,hear,post}=X,R=RACE160.route(RD.rampOf,X.CH),way=R.way,gates=way.map((q,i)=>q[2]?i:-1).filter(i=>i>=0),M={on:false,lock:0,t:0,i:1,best:X.best||0,n:0,last:0,way,ramp:R.ramp,gates};
 /* two arches are enough: the next gate and the one after it */
 const mk=(c,op)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(op>.5?1.15:.55)}),b=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.07*op,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});for(const x of[-5,5]){const p=new T.Mesh(new T.CylinderGeometry(.24,.24,5.4,10),m);p.position.set(x,2.7,0);g.add(p);const k=new T.Mesh(new T.CylinderGeometry(.55,.75,.35,12),m);k.position.set(x,.17,0);g.add(k)}const t=new T.Mesh(new T.BoxGeometry(10.4,.5,.26),m);t.position.y=5.4;g.add(t);const l=new T.Mesh(new T.CylinderGeometry(5,5,60,24,1,true),b);l.position.y=30;g.add(l);g.visible=false;S.add(g);return g},A=mk('#ffb02e',1),B=mk('#59c8ff',.4);
 const sh=new T.Shape();sh.moveTo(0,1.1);sh.lineTo(.75,-.55);sh.lineTo(0,-.2);sh.lineTo(-.75,-.55);const ag=new T.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false});ag.scale(.8,.8,.7);ag.rotateX(Math.PI/2);const arrow=new T.Mesh(ag,new T.MeshBasicMaterial({color:new T.Color('#1f9dff')}));arrow.visible=false;S.add(arrow);
 const el=document.getElementById('race'),dir=i=>{const a=way[Math.max(0,i-1)],b=way[i];return Math.atan2(b[0]-a[0],b[1]-a[1])},put=(g,i)=>{g.visible=i!==undefined;if(!g.visible)return;const q=way[i];g.position.set(q[0],height(q[0],q[1]),q[1]);g.rotation.y=dir(i)};
 const nextGates=()=>{const k=gates.findIndex(i=>i>=M.i);put(A,gates[k]);put(B,gates[k+1])};
 M.start=()=>{const s=way[0];if(!P.ride){P.ride=true;P.steer=0}car.position.set(s[0],height(s[0],s[1])+.35,s[1]);P.cyaw=0;P.csp=0;P.cy=Math.PI;RD.repair();RD.clear(s[0],s[1],26);M.on=true;document.body.classList.add('racing');M.lock=3;M.t=0;M.i=1;M.last=4;arrow.visible=true;nextGates();say('Race: follow the arrow through the gates',2.4)};
 M.stop=t=>{if(!M.on)return;M.on=false;document.body.classList.remove('racing');A.visible=B.visible=arrow.visible=false;el.textContent='';if(t)say(t,2.2)};
 M.step=dt=>{if(!M.on)return;if(!P.ride){M.stop('Race stopped');return}const c=car.position;
  if(M.lock>0){const n=Math.ceil(M.lock);M.lock-=dt;if(n!==M.last){M.last=n;say(String(n),.9);hear('beep',c.x,c.z,1)}if(M.lock<=0){M.lock=0;say('Go!',1);hear('beep',c.x,c.z,2)}}
  else{M.t+=dt;const q=way[M.i],d=Math.hypot(q[0]-c.x,q[1]-c.z);if(d<(q[2]?7.6:15)){M.i++;if(q[2]){hear('gate',c.x,c.z,1);if(M.i>=way.length)return finish();nextGates()}}
   /* a driver who found another way to the next gate is not sent back to a corner */else if(!q[2]){const g=way[M.i+1];if(g&&g[2]&&Math.hypot(g[0]-c.x,g[1]-c.z)<30)M.i++}}
  const q=way[M.i];arrow.position.set(c.x,c.y+3.3,c.z);const a=Math.atan2(q[0]-c.x,q[1]-c.z);arrow.rotation.set(-.4,a,0,'YXZ')};
 const finish=()=>{const t=M.t,m=RACE160.medal(t),rec=!M.best||t<M.best;M.n++;M.done=t;if(rec){M.best=t;post(t)}hear('win',P.x,P.z,1);M.stop();say(`${RACE160.fmt(t)}${m?' · '+m:''}${rec?' · New best time':' · Best '+RACE160.fmt(M.best)}`,6)};
 M.hud=()=>{if(M.on)el.textContent=`Gate ${gates.filter(i=>i<M.i).length+1} of ${gates.length}   ${RACE160.fmt(M.t)}${M.best?'   Best '+RACE160.fmt(M.best):''}`};
 M.gate=()=>{const k=gates.find(i=>i>=M.i);return M.on&&k!==undefined?way[k]:null};
 return M}
if(typeof module!=='undefined')module.exports={RACE160};
