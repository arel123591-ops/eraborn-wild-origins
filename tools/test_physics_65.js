'use strict';
const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),T=require('../assets/vendor/three/three.min.js');
const read=n=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(x=>x.startsWith(n+'-')),'utf8');
const sl=(s,x,y)=>{const i=s.indexOf(x),j=s.indexOf(y,i+1);a.ok(i>=0&&j>i,x);return s.slice(i,j)};
let checks=0;const ok=(x,msg)=>{a.ok(x,msg);checks++},eq=(x,y,msg)=>{a.equal(x,y,msg);checks++},near=(x,y,n=1e-6)=>ok(Math.abs(x-y)<=n);
const c=vm.createContext({THREE:T,V3:{r:{shadowMap:{}}},window:{__QA:true},S:{set:{}},FXLOW:false,MOB:false,I:{touch:false},reduceMotion:false,gfxLevel:()=>2,ACTS:[{tree:'none'}],
 hyp:Math.hypot,TAU:2*Math.PI,clamp:(v,l,h)=>Math.min(h,Math.max(l,v)),mulberry:seed=>()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=(t+Math.imul(t^t>>>7,61|t))^t;return((t^t>>>14)>>>0)/4294967296},
 cageHit:()=>null,cageFix:()=>false,carveOK:()=>true,edgeStop(){},ICE_T:5});
const col=read('09'),view=read('30');
vm.runInContext(sl(col,'function rockMeta','/* first entry of segment')+'\n'+col.slice(col.indexOf('const DSTEP=14'))+'\n'+sl(col,'function solidHit','function avoidDir')+'\n'+read('12').match(/function movePlayerPhysics[^\n]+/)[0]+'\n'+sl(view,'function v3FreeScene','/* v65 realism pass')+'\n'+read('58'),c);
const newG=(extra={})=>({m:{kind:'Mission',seed:77,stages:[[{t:'extract',at:[1500,1500]}]]},L:{w:2400,h:1800,rocks:[],decks:[],act:0},P:{x:400,y:900,r:20,hp:100,vx:0,vy:0},en:[],cages:[],pods:[],caches:[],winT:0,failT:0,...extra});
const plan=(extra={})=>{const g=newG(extra);c.phys65Plan(g);return g};
let g=plan(),s=g.physics65;eq(s.props.length,4);eq(g.L.decks.length,4);const coords=s.props.map(d=>[d.x,d.y,d.kind65]);
const replay=plan();eq(JSON.stringify(coords),JSON.stringify(replay.physics65.props.map(d=>[d.x,d.y,d.kind65])));
c.phys65Plan(g);eq(s.props.length,4);
for(const k of ['tf','nofire','omr','iceWall','koko','jungle']){let q=newG();q.m[k]=true;c.phys65Plan(q);eq(q.physics65,undefined)}
for(const k of ['urb','carve','river','sea','portals']){let q=newG();q.L[k]={};c.phys65Plan(q);eq(q.physics65,undefined)}
for(const k of ['demo','snipe','mini','arena','fv']){let q=newG({[k]:true});c.phys65Plan(q);eq(q.physics65,undefined)}
let b=newG();b.m.kind='Boss';c.phys65Plan(b);eq(b.physics65,undefined);
let bad=newG();bad.L.w=bad.L.h=100;c.phys65Plan(bad);eq(bad.physics65,undefined);
for(const d of s.props){
 eq(c.shotBlock(g,d.x,d.y,1,40),d);g.v3=true;eq(c.shotBlock(g,d.x,d.y,1,40),d);eq(c.shotBlock(g,d.x,d.y,1,d.top+1),null);
 ok(c.pHit(g,d.x,d.y,20,0));eq(c.pHit(g,d.x,d.y,20,d.top),null);
 near(c.pGround(g,{x:d.x,y:d.y,z:d.top,r:20}),d.top);
 g.v3=false;ok(c.rockHit(g.L,d.x,d.y,20));
}
const d=s.props[0],before=g.L.decks;
const invalid=[NaN,Infinity,-2,0];for(const val of invalid)eq(c.phys65Hit(g,d,val,d.x,d.y),false);
eq(c.phys65Hit(g,{...d},2,d.x,d.y),false);eq(c.phys65Hit(g,d,1,d.x,d.y),true);eq(d.hp65,d.max65-1);eq(g.L.decks,before);
eq(c.phys65Hit(g,d,999,d.x,d.y),true);eq(s.broken,1);ok(g.L.decks!==before);ok(!g.L.decks.includes(d));eq(c.shotBlock(g,d.x,d.y,1,40),null);eq(c.phys65Hit(g,d,1,d.x,d.y),false);
eq(s.fragments.length,8);ok(s.fragments.every(p=>p.vz>0&&p.z>0));let sawFall=false,sawBounce=false;
for(let i=0;i<90;i++){const velocities=s.fragments.map(p=>p.vz);c.phys65Tick(g,1/30);for(let j=0;j<s.fragments.length;j++){const p=s.fragments[j];ok(p.z>=0&&p.x>=0&&p.y>=0);ok([p.x,p.y,p.z,p.vx,p.vy,p.vz].every(Number.isFinite));sawFall||=p.vz<0;sawBounce||=velocities[j]<-8&&p.vz>0}}
ok(sawFall);ok(sawBounce);eq(s.fragments.length,0);
// Fixed visual step gives identical outcomes at 30/60 Hz.
let q1=plan(),q2=plan();for(const q of[q1,q2]){let p=q.physics65.props[0];c.phys65Hit(q,p,99,p.x-20,p.y)}
for(let i=0;i<24;i++)c.phys65Tick(q1,1/30);for(let i=0;i<48;i++)c.phys65Tick(q2,1/60);
eq(JSON.stringify(q1.physics65.fragments),JSON.stringify(q2.physics65.fragments));
for(const mode of ['weak','mobile','battery','reduced','normal']){
 c.FXLOW=mode==='weak';c.MOB=mode==='mobile';c.S.set.batt=mode==='battery';c.reduceMotion=mode==='reduced';
 let q=plan();for(const p of q.physics65.props)c.phys65Hit(q,p,99,p.x-20,p.y);
 const cap={weak:6,mobile:12,battery:6,reduced:0,normal:24}[mode];ok(q.physics65.fragments.length<=cap);ok(q.physics65.peak<=cap);eq(q.physics65.broken,q.physics65.props.length);
}
c.FXLOW=c.MOB=c.reduceMotion=c.S.set.batt=false;
// Occluded blast vs direct blast; static geometry must not be destroyed.
g=plan();s=g.physics65;const target=s.props[0],remote=s.props[1],ox=target.x-99,oy=target.y;
const wall=c.mkDeck(ox+37,oy,10,100,100,0,{});g.L.decks.push(wall);const old=target.hp65;
c.phys65Blast(g,ox,oy,180,20);eq(target.hp65,old);ok(g.L.decks.includes(wall));
g.L.decks=g.L.decks.filter(p=>p!==wall);c.phys65Blast(g,ox,oy,180,20);eq(target.dead65,true);
ok(remote.hp65>=0);ok(!g.L.decks.includes(target));
// Actual deck-based swept motion and underside clamp.
g=newG({v3:true});const thin=c.mkDeck(700,900,5,100,100,0,{});g.L.decks=[thin];
const P=g.P;P.x=640;P.y=900;P.vx=1500;P.vy=0;c.movePlayerPhysics(g,P,.05);ok(P.x<=680+1e-6);eq(P.vx,0);
P.x=500;P.vx=1e8;c.movePlayerPhysics(g,P,2);ok(P.x<=500+160);P.vx=NaN;P.vy=Infinity;c.movePlayerPhysics(g,P,.05);eq(P.vx,0);eq(P.vy,0);
P.x=700;P.y=900;P.vz=100;g.L.decks=[c.mkDeck(700,900,100,100,105,0,{bot:75})];eq(c.phys65Ceiling(g,P,20,40),25);eq(P.vz,0);
P.x=850;P.vz=100;eq(c.phys65Ceiling(g,P,20,40),40);eq(P.vz,100);
P.x=700;eq(c.phys65Ceiling(g,P,40,20),20);g.v3=false;eq(c.phys65Ceiling(g,P,20,40),40);
// Bounded impulses, no statics or boss motion; check collision against actual wall.
g=plan();g.en=[];const player=g.P;player.x=650;player.y=900;player.r=20;g.L.decks.push(c.mkDeck(685,900,10,100,100,0,{}));c.phys65Impulse(g,player,600,900,1000);
ok(g.physics65.kicks.get(player).x<=95);for(let i=0;i<30;i++)c.phys65Tick(g,.05);ok(player.x<=660+1e-6);eq(g.physics65.kicks.size,0);
const boss={x:900,y:1000,hp:100,type:'trooper',boss:true,r:20};g.en.push(boss);c.phys65Impulse(g,boss,800,1000,100);eq(g.physics65.kicks.size,0);
for(let i=0;i<20;i++){const e={x:1100+i*2,y:1300,hp:100,type:'trooper',r:15};g.en.push(e);c.phys65Impulse(g,e,1000,1300,1000)}
eq(g.physics65.kicks.size,8);ok([...g.physics65.kicks.values()].every(v=>Math.hypot(v.x,v.y)<=125+1e-6));
// Unobstructed impulse integration is refresh-rate independent.
const i1=plan(),i2=plan();for(const q of [i1,i2]){q.L.decks=[];q.P.x=1000;q.P.y=1000;c.phys65Impulse(q,q.P,900,1000,95)}
for(let i=0;i<8;i++)c.phys65Tick(i1,1/30);for(let i=0;i<16;i++)c.phys65Tick(i2,1/60);near(i1.P.x,i2.P.x);
ok(i1.P.x>1000&&i1.P.x<1012);
// Real bundled Three.js instances, matrix/colour ownership, scene transition disposal.
g=plan();const scene=new T.Scene();c.V3.physics65=null;c.phys65Frame3D(g,scene);let mesh=c.V3.physics65;
eq(scene.children.length,2);eq(mesh.blocks.count,20);eq(mesh.debris.count,0);
const M=new T.Matrix4(),vec=new T.Vector3();mesh.blocks.getMatrixAt(0,M);vec.setFromMatrixPosition(M);near(vec.x,g.physics65.props[0].x,1e-3);near(vec.z,g.physics65.props[0].y,1e-3);
const broken=g.physics65.props[0];c.phys65Hit(g,broken,999,broken.x,broken.y);c.phys65Frame3D(g,scene);eq(mesh.blocks.count,15);eq(mesh.debris.count,8);eq(c.V3.r.shadowMap.needsUpdate,true);
let geom=0,mat=0,instances=0;mesh.blocks.geometry.addEventListener('dispose',()=>geom++);mesh.blocks.material.addEventListener('dispose',()=>mat++);
for(const p of[mesh.blocks,mesh.debris])p.addEventListener('dispose',()=>instances++);
c.v3FreeScene(scene);eq(geom,1);eq(mat,1);eq(instances,2);
c.V3.physics65=null;const sc2=new T.Scene();c.phys65Frame3D(plan(),sc2);ok(c.V3.physics65.blocks!==mesh.blocks);eq(c.V3.physics65.blocks.count,20);
console.log('PASS 6.5: '+checks+' checks — placement and exclusion, real 2D/3D deck/shot geometry, damage/idempotence, occlusion, fixed-step gravity and bounce, quality caps, swept motion, ceiling, impulse bounds, real Three r'+T.REVISION+' instance transforms and disposal');
