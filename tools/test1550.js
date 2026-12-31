/* 155.0: city life (section 103) and the Open World ride (assets/openworld/ride.js) */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),root=path.join(__dirname,'..');
const S=p=>fs.readFileSync(path.join(root,'src/sections',fs.readdirSync(path.join(root,'src/sections')).find(f=>f.startsWith(p))),'utf8'),src=S('103-');
global.THREE=require(path.join(root,'assets/vendor/three/three.min.js'));
const ctx={THREE,Math,console,S:{set:{}},MOB:false,I:{touch:false},PERF70:{pressure:0},V3:{},VIS64:{wet:{value:1}},TAU:Math.PI*2,window:{},reduceMotion:false,A:{sfx(){}},clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),lerp:(a,b,t)=>a+(b-a)*t,
 mulberry:a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},lv:4,gfxLevel(){return ctx.lv},fxCity690:g=>g.city?{}:null,lw60Era:()=>0,solidHit:(L,x,y,r)=>x<r||y<r||x>L.w-r||y>L.h-r||L.solid(x,y,r),open90:()=>true};
vm.createContext(ctx);vm.runInContext(src+';this.X={CITY155,PUD155,GOLD155,FX155_LIST,budget155,net155,at155,seg155,puddle155,tick155,smash155,boom155,slow155,crowd155,mate155,walk155,gold155,goldFit155,build155,fx155Frame,shots155}',ctx);
const X=ctx.X,U={M0:250,ST:330,BW:613,BH:735,nc:3,nr:2,bld:[],props:[],st:{cars:1}},w=3000,h=2300;
const inBlock=(x,y,r)=>{for(let i=0;i<3;i++)for(let j=0;j<2;j++){const a=250+i*943,b=250+j*1065;if(x>a-r&&x<a+613+r&&y>b-r&&y<b+735+r)return true}return false};
/* --- traffic paths --- */
{const free=(x,y,r)=>x>30&&y>30&&x<w-30&&y<h-30&&!inBlock(x,y,r)&&!(Math.hypot(x-1028,y-600)<40+r),N=X.net155(U,w,h,free);assert(N.list.length>8,'a real grid has a network '+N.list.length);
 const o=[0,0,0,0],keys=new Set(N.list.map(e=>e.k));for(const e of N.list){assert(e.out.length>0,'no dead ends');for(let q=0;q<=40;q++){X.at155(e.s,q/40,o);assert(free(o[0],o[1],34),'lane leaves the open street')}
  for(const t of e.out){assert(keys.has(t.n.k));const a=X.at155(e.s,1,[0,0,0,0]),b=X.at155(t.s,0,[0,0,0,0]),c=X.at155(t.s,1,[0,0,0,0]),d=X.at155(t.n.s,0,[0,0,0,0]);assert(Math.hypot(a[0]-b[0],a[1]-b[1])<.5&&Math.hypot(c[0]-d[0],c[1]-d[1])<.5,'paths join without a jump')}}
 for(const e of N.list){const r=N.edge[e.I+','+e.J+','+(e.d+2)%4];if(!r)continue;for(let q=0;q<=20;q++){const a=X.at155(e.s,q/20,[0,0,0,0]);let m=1e9;for(let z=0;z<=60;z++){const b=X.at155(r.s,z/60,o);m=Math.min(m,Math.hypot(a[0]-b[0],a[1]-b[1]))}assert(m>70,'two-way streets keep the lanes apart '+m)}}
 assert.equal(X.net155(U,w,h,()=>false).list.length,0,'a blocked city has no traffic and does not hang')}
/* --- driving: no overlaps, stops for people --- */
const world=()=>({m:{id:'c1'},city:true,t:0,L:{w,h,urb:U,solid:inBlock},P:{x:1028,y:1150,z:0,r:20},en:[],bl:[],walk90:null});
{const g=world();ctx.S.set={};let near=0,moved=0;for(let i=0;i<60*70;i++){g.t+=1/60;X.tick155(g,1/60);const C=X.CITY155.cars;if(i%6)continue;for(let a=0;a<C.length;a++){const c=C[a];if(c.off)continue;moved=Math.max(moved,c.v);assert(Number.isFinite(c.x+c.y+c.a));const dx=g.P.x-c.x,dy=g.P.y-c.y,f=dx*Math.cos(c.a)+dy*Math.sin(c.a),s=dy*Math.cos(c.a)-dx*Math.sin(c.a);assert(!(Math.abs(f)<98&&Math.abs(s)<38&&c.v>40),'ran over the player');for(let b=a+1;b<C.length;b++)if(!C[b].off&&Math.hypot(C[b].x-c.x,C[b].y-c.y)<78)near++}}
 assert(X.CITY155.cars.length>0&&moved>120);assert(near<14,'cars overlap: '+near);
 /* crash rig */const c=X.CITY155.cars.find(q=>!q.off);X.boom155(g,c.x+60,c.y,115);assert(c.w&&c.dent[3]>5,'an explosion wrecks the car');for(let i=0;i<360;i++){g.t+=1/60;X.tick155(g,1/60)}assert(c.z===0&&Math.hypot(c.w.vx,c.w.vy)<30,'the wreck comes to rest');assert(!inBlock(c.x,c.y,20),'the wreck stays out of the walls');
 const d=X.CITY155.cars.find(q=>!q.off&&!q.w);if(d){for(let i=0;i<13;i++)g.bl.push({x:d.x,y:d.y,h:30,vx:900,vy:0,f:true,life:1,dmg:10});const before=JSON.stringify(g.bl.map(b=>[b.x,b.y,b.life,b.dmg]));X.shots155(g);assert(d.w,'enough hits disable a car');assert.equal(JSON.stringify(g.bl.map(b=>[b.x,b.y,b.life,b.dmg])),before,'bullets are only read')}}
/* --- protected levels and switches --- */
{const g=world();g.city=false;X.tick155(g,.02);assert(!X.CITY155.live&&!X.CITY155.cars.length);assert.equal(X.crowd155(g,6),6);assert.equal(X.gold155(g,0,.2),.2);X.build155(g,new THREE.Scene());assert.equal(X.PUD155.k.value,0);
 const q=world();for(const k of['traf155'])ctx.S.set[k]=false;X.tick155(q,.02);assert(!X.CITY155.live);ctx.S.set={batt:true};X.tick155(q,.02);assert(!X.CITY155.live,'battery saver');ctx.S.set={}}
/* --- budgets --- */
for(let l=1;l<6;l++)for(const k of['cars','people','kit','pts'])assert(X.budget155(l,false)[k]>=X.budget155(l-1,false)[k]);assert.equal(X.budget155(0,false).cars,0);assert(X.budget155(5,true).cars<=2&&X.budget155(5,true).pts<200);
/* --- slow motion --- */
{X.CITY155.slow=.62;let t=0,n=0;while(X.CITY155.slow>0&&n++<200){const k=X.slow155(1/60);assert(k>=.35&&k<=1);t+=1/60}assert(t<.7&&X.slow155(1/60)===1);ctx.reduceMotion=true;X.CITY155.slow=.6;assert.equal(X.slow155(.016),1);ctx.reduceMotion=false;
 const g=world();X.tick155(g,.02);ctx.window.__QA=1;X.CITY155.slow=0;X.boom155(g,X.CITY155.cars[0].x+20,X.CITY155.cars[0].y,115);assert(!(X.CITY155.slow>0),'never slows the QA bot')}
/* --- puddle map --- */
{const p=X.puddle155(U,w,h,192),q=X.puddle155(U,w,h,192);assert.deepEqual(Buffer.from(p.d),Buffer.from(q.d),'repeatable');let wet=0,n=0;for(let j=0;j<192;j++)for(let i=0;i<192;i++){const x=(i+.5)/192*w,y=(j+.5)/192*h,v=p.d[(j*192+i)*4];if(inBlock(x,y,-4))assert.equal(v,0,'no puddle under a building block');else{n++;if(v>140)wet++}}assert(wet/n>.06&&wet/n<.6,'share of wet road '+wet/n)}
/* --- golden hour --- */
{const g=world();ctx.V3.scene={};assert(X.gold155(g,0,0)>.4&&X.gold155(g,1,0)===0&&X.gold155(g,0,.95)===.95);ctx.S.set.gold155=false;assert.equal(X.gold155(g,0,0),0);ctx.S.set={};g.m.id='c5';assert.equal(X.gold155(g,0,0),0,'snow keeps its light')}
/* --- crowd pairs --- */
{const g=world(),l={x:500,y:120,angle:0,alert:0},p={x:0,y:0,angle:1,alert:0};X.mate155(g,[{},l,p]);assert(p.mate155===l);for(let i=0;i<300;i++){l.x+=.5;X.walk155(g,p,[l,p]);p.x+=Math.cos(p.angle)*.5*p.pace155;p.y+=Math.sin(p.angle)*.5*p.pace155}assert(Math.hypot(p.x-l.x,p.y-l.y)<60,'friends stay together')}
/* --- hooks and settings --- */
const save=S('05-');for(const[k]of X.FX155_LIST){assert(save.includes(k+':true'),k);assert(save.includes("'"+k+"'"),k+' clean-up')}
for(const[p,q]of[['30-','build155(g,sc)'],['38-','fx155Frame(g,sc,cam)'],['14-','tick155(g,dt)'],['41-','slow155(dt)'],['11-','boom155(g,x,y,rad)'],['68-','crowd155(g,b90)'],['33-','PUDGL155'],['69-','gold155(g,0,0)'],['94-','FX155_LIST']])assert(S(p).includes(q),p+q);
assert(/delete q\.userData\.depth7/.test(src),'moving cars stay out of the depth pass');assert(!/^(const|let)[^\n]*new THREE/m.test(src));
/* --- Open World ride --- */
const{RG,ROUTE}=require(path.join(root,'assets/openworld/ride.js'));
{const m=RG.mask(),n=m.n,at=(x,y,k)=>m.d[(((y+n)%n)*n+(x+n)%n)*4+k];assert.equal(m.d.length,n*n*4);let jump=0;for(let y=0;y<n;y++)jump=Math.max(jump,Math.abs(at(0,y,1)-at(-1,y,1)),Math.abs(at(y,0,1)-at(y,-1,1)));assert(jump<70,'the puddle picture repeats without a seam '+jump);for(let t=0;t<40;t+=.25)assert(!(ROUTE.green(1,1,0,t)&&ROUTE.green(1,1,1,t)),'signals never show green both ways')}
{const g=RG.loft([[-1,0,.5,.3],[-.5,0,1,.5],[.5,0,1,.5],[1,0,.6,.3]],10,2.4),p=g.attributes.position;let v=0;const ix=g.index?i=>g.index.getX(i):i=>i,c=g.index?g.index.count:p.count,a=new THREE.Vector3,b=new THREE.Vector3,d=new THREE.Vector3;for(let i=0;i<c;i+=3){a.fromBufferAttribute(p,ix(i));b.fromBufferAttribute(p,ix(i+1));d.fromBufferAttribute(p,ix(i+2));v+=a.dot(b.cross(d))/6}assert(v>.2,'shell faces point outward '+v)}
console.log('PASS 155 city traffic, crash rig, crowd pairs, puddle map, golden hour, slow motion, protected levels, Open World ride');
