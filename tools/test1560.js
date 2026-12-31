/* 156: moving cars are solid (section 104) */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),root=path.join(__dirname,'..');
const S=p=>fs.readFileSync(path.join(root,'src/sections',fs.readdirSync(path.join(root,'src/sections')).find(f=>f.startsWith(p))),'utf8');
const marks=[],ctx={Math,console,window:{},DSTEP:14,DBODY:50,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),lerp:(a,b,t)=>a+(b-a)*t,A:{sfx(){}},sw155:()=>true,rn155:()=>0,burst155:(...a)=>marks.push(a),smash155:(g,c)=>{c.w={}},solidHit:(L,x,y,r)=>L.solid?L.solid(x,y,r):false,CITY155:{live:true,cars:[],g:null}};
vm.createContext(ctx);const cars=S('99-');vm.runInContext(cars.slice(cars.indexOf('const KIND152='),cars.indexOf('/* 152.0 colour grading'))+S('104-')+';this.X={hit156,touch156,push156,floor156,solid156,box156,before156,after156,shot156,KIND152}',ctx);const X=ctx.X;
const world=(a=.7)=>{const c={x:1000,y:800,z:0,a,kind:'sedan',off:false,w:null,hits:0,panic:0,dent:[0,0,0,0]},g={t:0,v3:true,L:{},P:{x:0,y:0,z:0,r:20,vx:0,vy:0},en:[],walk90:null};ctx.CITY155.cars=[c];ctx.CITY155.g=g;return{g,c,at:(l,s)=>[c.x+l*Math.cos(c.a)-s*Math.sin(c.a),c.y+l*Math.sin(c.a)+s*Math.cos(c.a)]}};
for(const k in X.KIND152){const[b,q]=X.box156({kind:k});assert(b[1]>70&&b[4]>=40&&q[4]>b[4]+12&&q[4]<80&&q[1]>35&&q[2]<b[2],k)}
{const{g,c,at}=world();assert.equal(X.hit156(g,...at(0,0),2,30),c);assert.equal(X.hit156(g,...at(75,0),2,42),null,'a standing shot passes over the hood');assert.equal(X.hit156(g,...at(75,0),2,26),c,'a crouched one does not');assert.equal(X.hit156(g,...at(-10,0),2,50),c,'the cabin stops it');assert.equal(X.hit156(g,...at(-10,0),2,75),null);assert.equal(X.hit156(g,...at(0,60),2,30),null)}
/* nobody walks through, from any side, and nothing is thrown far */
for(let a=0;a<6.3;a+=.37){const{g,c}=world(a);for(let q=0;q<48;q++){const t=q/48*6.283,P={x:c.x+Math.cos(t)*200,y:c.y+Math.sin(t)*200,vx:0,vy:0};for(let i=0;i<120;i++){const ox=P.x,oy=P.y;P.vx=-Math.cos(t)*260;P.vy=-Math.sin(t)*260;P.x+=P.vx/60;P.y+=P.vy/60;X.push156(g,P,20,0);assert(!X.touch156(g,P.x,P.y,19.9,0));assert(Math.hypot(P.x-ox,P.y-oy)<14,'no jump')}}}
/* on the car: stand, step to the roof, ride along, jump past the hood */
{const{g,c,at}=world(0),P=g.P;assert.equal(X.floor156(g,...at(75,0),0,6),0,'not from the ground');assert.equal(X.floor156(g,...at(75,0),42,6),41);assert(X.floor156(g,...at(-10,0),60,6)>60);[P.x,P.y]=at(70,5);P.z=41;assert(!X.push156(g,P,20,41));const on=X.before156(g);assert(on&&P.on156===c);c.x+=3;c.a+=.02;X.after156(g,on);const d=[P.x-c.x,P.y-c.y];assert(Math.abs(Math.hypot(...d)-Math.hypot(70,5))<.01,'carried with the car');P.z=0;assert.equal(X.before156(g),null)}
/* soldiers get round a standing car */
for(const s of[-20,-4,4,20]){const{g,c}=world(0);g.P.x=1000;g.P.y=1100;const e={x:1000+s,y:600,r:20};g.en=[e];let t=0;for(;t<900&&Math.hypot(e.x-g.P.x,e.y-g.P.y)>40;t++){const d=Math.hypot(g.P.x-e.x,g.P.y-e.y);e.x+=(g.P.x-e.x)/d*2;e.y+=(g.P.y-e.y)/d*2;X.after156(g,null)}assert(t<900,'soldier stuck at a car '+s)}
{const{g,c}=world(0);g.L.solid=()=>true;const e={x:1000,y:790,r:20};g.en=[e];X.after156(g,null);assert.deepEqual([e.x,e.y],[1000,790],'never pushed into a wall')}
/* hits */
{const{g,c}=world();for(let i=0;i<13;i++)X.shot156(g,c,{x:1000,y:800,vx:5,vy:0,f:true},30);assert(c.w&&c.dent[3]>5)}
/* where it must not act */
{const{g,c}=world();for(const f of[()=>g.v3=false,()=>{g.v3=true;g.snipe=true},()=>{g.snipe=false;ctx.CITY155.live=false}]){f();assert.equal(X.hit156(g,c.x,c.y,5,20),null);assert.equal(X.touch156(g,c.x,c.y,20,0),null);assert.equal(X.floor156(g,c.x,c.y,60,5),0);assert.equal(X.before156(g),null)}ctx.CITY155.live=true}
for(const[p,q]of[['09-','hit156(g,x,y,r,h??40)'],['09-','push156(g,P,r,z)'],['09-','touch156(g,x,y,r,z)'],['09-','floor156(g,P.x'],['14-','shot156(g,b.car156'],['103-','after156(g,on)'],['103-','P.on156!==c']])assert(S(p).includes(q),p+q);
console.log('PASS 156 solid cars: cover heights, no walking through, riding along, soldiers get round, protected levels');
