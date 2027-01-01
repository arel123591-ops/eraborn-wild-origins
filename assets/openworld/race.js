/* ERABORN open world 160/161/162: three checkpoint races and a ghost of the best run.
   The routes come from the same formulas as the world, so they need no data file and always fit the streets, the ramp and the dunes. */
const RACE160={COURSE:[{n:'City and desert',m:[72,85,105]},{n:'City sprint',m:[61,72,90]},{n:'Desert rally',m:[46,55,68]},{n:'Through time',m:[49,58,75]}],/* seconds: gold, silver, bronze */
 medal:(t,i=0)=>{const m=RACE160.COURSE[i].m;return t<=m[0]?'Gold':t<=m[1]?'Silver':t<=m[2]?'Bronze':''},
 fmt:t=>{const c=Math.max(0,Math.round(t*100)),m=Math.floor(c/6000);return m+':'+String((c%6000/100).toFixed(2)).padStart(5,'0')},
 /* way points; the third number marks a gate, the others only guide round a corner */
 route(rampOf,CH){const out=[405,0],back=[415,-60];let best=null,bd=1e9;for(let i=5;i<11;i++)for(let j=-5;j<5;j++){const r=rampOf(i,j);if(!r||Math.hypot(r.x-442,r.z+181)<150)continue;const s=Math.sin(r.a),o=Math.cos(r.a),e=[r.x-s*34,r.z-o*34],x=[r.x+s*30,r.z+o*30];if(e[0]<395||x[0]<395)continue;const d=Math.hypot(e[0]-out[0],e[1]-out[1])+64+Math.hypot(x[0]-back[0],x[1]-back[1]),a=Math.atan2(e[0]-out[0],e[1]-out[1]),t=Math.abs(Math.atan2(Math.sin(a-r.a),Math.cos(a-r.a)));const c=d+t*60;if(c<bd){bd=c;best=[r,e,x]}}
  const w=[[0,-30,0]],P=(x,z,g)=>w.push([x,z,g?1:0]);P(0,90,1);P(0,180);P(90,180,1);P(180,180);P(180,90,1);P(180,0);P(255,0,1);P(330,0,1);P(...out);if(best){P(best[1][0],best[1][1],1);P(best[0].x,best[0].z);P(best[2][0],best[2][1],1)}P(...back);P(330,-60,1);P(195,-60,1);P(75,-60,1);P(0,-60);P(0,-30,1);
  return{way:w,ramp:best&&best[0]}},
 sprint:()=>({way:[[0,-30,0],[0,30,1],[0,60,0],[-60,60,1],[-120,60,0],[-120,-30,1],[-120,-60,0],[-180,-60,1],[-240,-60,0],[-240,-120,1],[-240,-180,0],[-150,-180,1],[-30,-180,1],[60,-180,1],[120,-180,0],[120,-90,1],[120,-60,0],[30,-60,1],[0,-60,0],[0,-30,1]],ramp:null}),
 /* 175: a loop through town; the third number 1 is a gate, the fourth the era it opens */
 time:()=>({way:[[0,30,0],[0,90,1,2],[0,120,0],[60,120,1],[120,120,0],[120,60,1,0],[120,0,0],[60,0,1],[30,0,1,1],[-60,0,1],[-120,0,0],[-120,-60,1,2],[-120,-120,0],[-60,-120,1],[0,-120,0],[0,-90,1,0],[0,-60,0],[0,-20,1,1],[0,30,1]],ramp:null}),
 /* a ring in the open desert, as near to the first city as it fits: no houses, no pyramid */
 rally(nearCity,pyrOf,hash){let c=null,bd=1e9;for(let x=-900;x<=900;x+=60)for(let z=-900;z<=900;z+=60){const n=nearCity(x,z),d=Math.hypot(x,z);if(d>=bd||n.d<640)continue;let ok=true;for(let i=-1;i<2&&ok;i++)for(let j=-1;j<2;j++){const p=pyrOf(nearCity(x+i*600,z+j*600));if(Math.hypot(p.x-x,p.z-z)<310){ok=false;break}}if(ok){bd=d;c=[x,z]}}if(!c)c=[0,800];
  const w=[],N=11;for(let i=0;i<=N;i++){const a=i%N/N*Math.PI*2,r=i%N?118+52*hash(i,7,31):140;w.push([c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r,i?1:0])}return{way:w,ramp:null,c}}};
function makeRace(X){
 const{T,S,P,car,RD,U,say,height,hear}=X,ROUTES=[RACE160.route(RD.rampOf,X.CH),RACE160.sprint(),RACE160.rally(X.nearCity,X.pyrOf,X.hash),RACE160.time()],M={on:false,lock:0,t:0,i:1,c:0,bests:(X.bests||[]).slice(),n:0,last:0,ROUTES,get best(){return M.bests[M.c]||0}};
 const use=c=>{M.c=c;M.way=ROUTES[c].way;M.ramp=ROUTES[c].ramp;M.gates=M.way.map((q,i)=>q[2]?i:-1).filter(i=>i>=0)};use(0);
 /* two arches are enough: the next gate and the one after it */
 const mk=(c,op)=>{const g=new T.Group(),m=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(op>.5?1.15:.55)}),b=new T.MeshBasicMaterial({color:c,transparent:true,opacity:.07*op,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false});for(const x of[-5,5]){const p=new T.Mesh(new T.CylinderGeometry(.24,.24,5.4,10),m);p.position.set(x,2.7,0);g.add(p);const k=new T.Mesh(new T.CylinderGeometry(.55,.75,.35,12),m);k.position.set(x,.17,0);g.add(k)}const t=new T.Mesh(new T.BoxGeometry(10.4,.5,.26),m);t.position.y=5.4;g.add(t);const l=new T.Mesh(new T.CylinderGeometry(5,5,60,24,1,true),b);l.position.y=30;g.add(l);g.visible=false;S.add(g);return g},A=mk('#ffb02e',1),B=mk('#59c8ff',.4);
 const sh=new T.Shape();sh.moveTo(0,1.1);sh.lineTo(.75,-.55);sh.lineTo(0,-.2);sh.lineTo(-.75,-.55);const ag=new T.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false});ag.scale(.8,.8,.7);ag.rotateX(Math.PI/2);const arrow=new T.Mesh(ag,new T.MeshBasicMaterial({color:new T.Color('#1f9dff')}));arrow.visible=false;S.add(arrow);
 M.aim=q=>{arrow.visible=!!q;if(!q)return;const c=car.position;arrow.position.set(c.x,c.y+3.3,c.z);arrow.rotation.set(-.4,Math.atan2(q[0]-c.x,q[1]-c.z),0,'YXZ')};
 /* 162: the ghost. Ten samples a second of the best run, kept in this browser only (not in the save) */
 const GH=new T.Group(),gm=new T.MeshBasicMaterial({color:'#0b57c4',transparent:true,opacity:.45,depthWrite:false});for(const o of X.shape||[]){const m=new T.Mesh(o.g,gm);if(o.p)m.position.copy(o.p);GH.add(m)}GH.visible=false;S.add(GH);
 const ghosts=ROUTES.map(()=>null),key=i=>'eraborn-ow-ghost-'+i,load=i=>{if(ghosts[i]!==null)return ghosts[i];ghosts[i]=false;try{const q=JSON.parse(localStorage.getItem(key(i))||'null');if(q&&q.t>0&&Array.isArray(q.d)&&q.d.length<16000&&q.d.length%4===0&&q.d.every(Number.isFinite))ghosts[i]=q}catch(_){}return ghosts[i]};let rec=[];
 M.ghost=(i,t)=>{const g=ghosts[i];if(!g)return null;const n=g.d.length/4,f=Math.min(n-1,t*10),a=Math.floor(f),b=Math.min(n-1,a+1),k=f-a,d=g.d,v=q=>d[a*4+q]+(d[b*4+q]-d[a*4+q])*k;let dy=d[b*4+3]-d[a*4+3];dy=Math.atan2(Math.sin(dy/1e3),Math.cos(dy/1e3));return[v(0)/100,v(1)/100,v(2)/100,d[a*4+3]/1e3+dy*k,f>=n-1]};
 const el=document.getElementById('race'),dir=i=>{const w=M.way,a=w[Math.max(0,i-1)],b=w[i];return Math.atan2(b[0]-a[0],b[1]-a[1])},put=(g,i)=>{g.visible=i!==undefined;if(!g.visible)return;const q=M.way[i];g.position.set(q[0],height(q[0],q[1]),q[1]);g.rotation.y=dir(i)};
 const nextGates=()=>{const k=M.gates.findIndex(i=>i>=M.i);put(A,M.gates[k]);put(B,M.gates[k+1])};
 /* pressed again during the countdown: the next course */
 M.start=()=>{if(M.on&&M.lock>0)use((M.c+1)%ROUTES.length);const s=M.way[0];if(!P.ride){P.ride=true;P.steer=0}car.position.set(s[0],height(s[0],s[1])+.35,s[1]);P.cyaw=dir(1);P.csp=0;P.cy=P.cyaw+Math.PI;RD.repair();RD.clear(s[0],s[1],26);M.on=true;document.body.classList.add('racing');M.lock=3;M.t=0;M.i=1;M.last=4;rec=[];load(M.c);nextGates();X.begin?.(M.c);say(RACE160.COURSE[M.c].n+' · '+(X.TOUCH?'tap NEXT':'press R again')+' for another race',2.8)};
 M.stop=t=>{if(!M.on)return;M.on=false;document.body.classList.remove('racing');A.visible=B.visible=GH.visible=false;M.aim(null);el.textContent='';if(t)say(t,2.2)};
 M.step=dt=>{if(!M.on)return;if(!P.ride){M.stop('Race stopped');return}const c=car.position,way=M.way;
  if(M.lock>0){const n=Math.ceil(M.lock);M.lock-=dt;if(n!==M.last){M.last=n;if(n<3)say(String(n),.9);hear('beep',c.x,c.z,1)}if(M.lock<=0){M.lock=0;say('Go!',1);hear('beep',c.x,c.z,2)}}
  else{while(rec.length/4<=M.t*10&&rec.length<16e3)rec.push(Math.round(c.x*100),Math.round(c.y*100),Math.round(c.z*100),Math.round(P.cyaw*1e3));M.t+=dt;const q=way[M.i],d=Math.hypot(q[0]-c.x,q[1]-c.z);if(d<(q[2]?7.6:15)){M.i++;if(q[2]){hear('gate',c.x,c.z,1);if(q[3]!==undefined)X.era?.(q[3]);if(M.i>=way.length)return finish();nextGates()}}
   /* a driver who found another way to the next gate is not sent back to a corner */else if(!q[2]){const g=way[M.i+1];if(g&&g[2]&&Math.hypot(g[0]-c.x,g[1]-c.z)<30)M.i++}}
  const g=M.ghost(M.c,M.t);GH.visible=!!g&&!g[4];if(GH.visible){GH.position.set(g[0],g[1],g[2]);GH.rotation.y=g[3]}M.aim(way[M.i])};
 const finish=()=>{const t=M.t,i=M.c,m=RACE160.medal(t,i),rec1=!M.best||t<M.best;M.n++;M.done=t;if(rec1){M.bests[i]=t;ghosts[i]={t,d:rec};try{localStorage.setItem(key(i),JSON.stringify(ghosts[i]))}catch(_){}X.post(t,i)}X.won?.(m,rec1);hear('win',P.x,P.z,1);M.stop();say(`${RACE160.fmt(t)}${m?' · '+m:''}${rec1?' · New best time':' · Best '+RACE160.fmt(M.best)}`,6)};
 M.hud=()=>{if(M.on)el.textContent=`Gate ${M.gates.filter(i=>i<M.i).length+1} of ${M.gates.length}   ${RACE160.fmt(M.t)}${M.best?'   Best '+RACE160.fmt(M.best):''}`};
 M.gate=()=>{const k=M.gates.find(i=>i>=M.i);return M.on&&k!==undefined?M.way[k]:null};
 return M}
if(typeof module!=='undefined')module.exports={RACE160};
