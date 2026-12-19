'use strict';
const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict');
const read=n=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(x=>x.startsWith(n+'-')),'utf8');
let checks=0;const eq=(x,y)=>{a.equal(x,y);checks++},ok=x=>{a.ok(x);checks++};
let visible=true,blocked=false,shots=[],calls=0,cues=0,drops=0,collision=false;
const ET={};for(const type of ['drone','eel','turret','sentinel','node','trooper','hammer','crab','vex','koko','crown','torpedo'])ET[type]={spd:100,r:20,dmg:8};
const c=vm.createContext({window:{__QA:true},S:{set:{diff:1}},DIFF:[{fire:1,dmg:1,hp:1},{fire:1,dmg:1,hp:1},{fire:1,dmg:1,hp:1}],ET,TAU:2*Math.PI,hyp:Math.hypot,AVOID:{},
 clamp:(x,l,h)=>Math.min(h,Math.max(l,x)),angDiff:(x,y)=>Math.atan2(Math.sin(y-x),Math.cos(y-x)),rnd:(x,y)=>(x+y)/2,
 pStance:P=>!!P.crouchOn,losSee:()=>{calls++;return visible},txt:()=>cues++,solidHit:()=>blocked,rockHit:()=>blocked,hammerLane:(_g,e)=>blocked?null:e.lock,
 flyBounds:()=>false,pushOut:(_l,e)=>{if(collision)e.vx=e.vy=0;return collision},hurtPlayer(){},combatTarget59:e=>!e.dead&&!e.friend&&!e.ally,
 A:{sfx(){}},eShot:(e,ang)=>shots.push([e.type,ang]),bubbles(){},ring(){},burst(){},shake(){},dropPw(){drops++},queueRadio(){},killEnemy:e=>e.dead=true,
 mkEnemy:(type,x,y,extra)=>enemy(type,{x,y,...extra})});
function enemy(type,extra={}){return {type,x:100,y:100,r:20,seed:.5,t:0,st:'idle',stT:0,stun:0,flash:0,cd:0,vx:0,vy:0,ang:0,aggro:false,hp:100,max:100,stat:['turret','sentinel','node','crown'].includes(type),boss:['hammer','crab','vex','koko','crown'].includes(type),...extra}}
function world(en=[]){return {L:{w:2000,h:2000,decks:[]},P:{x:400,y:100,hp:100,r:20},en,m:{radio:{}},t:0,bossPhase2:false,parts:[]}}
vm.runInContext(read('56')+'\n'+read('13'),c);
function steps(g,n,dt=.05){c.G=g;for(let i=0;i<n;i++){g.t+=dt;c.ai63Begin(g);for(const e of [...g.en])if(!e.dead)c.updEnemy(e,dt)}}
for(const type of ['turret','sentinel','node']){
 const e=enemy(type),g=world([e]);shots=[];visible=false;steps(g,25);eq(shots.length,0);eq(e.brain63.state,'idle');
 visible=true;steps(g,4);eq(shots.length,0);steps(g,20);ok(shots.length>0);eq(e.brain63.state,'active');
 shots=[];e.cd=0;visible=false;g.L.decks=[];steps(g,15);eq(shots.length,0);ok(!e.brain63.ready);
}
for(const type of ['drone','eel']){
 const e=enemy(type),g=world([e]);visible=true;steps(g,20);ok(e.brain63.known);const x=e.brain63.x;
 visible=false;g.P.x+=60;steps(g,10);eq(e.brain63.x,x);ok(!e.brain63.ready);steps(g,80);eq(e.brain63.state,'idle');ok(!e.aggro);
}
visible=true;let g=world(),e=enemy('turret');g.en=[e];steps(g,20);ok(e.brain63.ready);e.stun=.5;steps(g,2);ok(!e.brain63.ready);ok(!e.sight63.seen);
g.tf={successful:1};visible=false;e.stun=0;steps(g,1);ok(!e.brain63.known);
g=world(Array.from({length:65},()=>enemy('turret')));visible=true;const before=calls;steps(g,1);eq(calls-before,10);eq(g.ai63.peak,10);eq(g.ai63.deferred,55);
for(let i=0;i<20;i++){const n=calls;steps(g,1);ok(calls-n<=10)}ok(g.en.every(e=>e.sight63.known));
g.P.hp=0;steps(g,1);ok(g.en.every(e=>!e.brain63.ready));
g=world([enemy('turret')]);g.P.x=NaN;steps(g,1);ok(!g.en[0].brain63.ready);
for(const t of ['hammer','crab','vex']){e=enemy(t);const size=t==='crab'?3:2;let prev='';for(let i=0;i<100;i++){const set=new Set();for(let k=0;k<size;k++){const p=c.ai63Pattern(e,(i%2)?100:500);ok(p!==prev);set.add(p);prev=p}eq(set.size,size)}}
g=world();for(let d=0;d<3;d++){c.S.set.diff=d;eq(c.ai63SupportAllowance(g,99),5+d)}
c.S.set.diff=1;g.en=Array.from({length:6},()=>enemy('drone',{support63:true}));eq(c.ai63SupportAllowance(g,3),0);g.en[0].dead=true;eq(c.ai63SupportAllowance(g,3),1);g.P.hp=0;eq(c.ai63SupportAllowance(g,3),0);
g=world(Array.from({length:22},()=>enemy('drone')));eq(c.ai63SupportAllowance(g,3),0);c.G=g;eq(c.ai63Landing(g,enemy('vex'),g.P.x,g.P.y),false);blocked=true;eq(c.ai63Landing(g,enemy('vex'),600,600),false);eq(c.ai63ClearStart(g,enemy('hammer'),0,100),false);blocked=false;eq(c.ai63Landing(g,enemy('vex'),600,600),true);
e=enemy('hammer',{st:'charge',stT:.5,vx:600,lock:0});g=world([e]);collision=true;steps(g,1);eq(e.st,'dazed');collision=false;
e=enemy('hammer',{st:'wind',stT:.05,lock:0,locked63:true});g=world([e]);blocked=true;steps(g,1);eq(e.st,'swim');blocked=false;
e=enemy('vex',{st:'cloak',stT:.01,cloak:true,dest:{x:700,y:700}});g=world([e]);blocked=true;steps(g,1);eq(e.st,'strafe');ok(!e.cloak);eq(e.x,100);ok(!e.dest);blocked=false;
e=enemy('vex',{st:'cloak',stT:.01,cloak:true,dest:{x:700,y:700}});g=world([e]);steps(g,1);eq(e.x,700);eq(e.y,700);eq(e.st,'strafe');
e=enemy('koko',{st:'wind',stT:.1,lock:0});g=world([e]);g.tf={warnT:.3,t:-1};steps(g,1);eq(e.st,'strafe');ok(e.stT>=.7);eq(c.ai63BossCue(g,e),'TIME SHIFT INCOMING');g.tf.warnT=0;g.tf.desyncT=.5;eq(c.ai63BossCue(g,e),'TEMPORAL DESYNC · RECOVERY WINDOW');
e=enemy('crown',{st:'shielded',init:true,cd:0});g=world([e]);steps(g,1);eq(e.st,'open');ok(e.stT>9.4&&e.stT<=9.5);ok(e.cd>.5);
e=enemy('hammer',{hp:49});g=world([e]);c.G=g;const d0=drops;eq(c.phase2(e),true);eq(c.phase2(e),false);eq(drops-d0,1);const fresh=enemy('hammer',{hp:49});eq(c.phase2(fresh),true);eq(drops-d0,2);
g=world();c.G=g;blocked=true;c.spawnAround('drone',4,380,true);eq(g.en.length,0);blocked=false;c.spawnAround('drone',4,380,true);ok(g.en.length>0);ok(g.en.every(e=>e.support63));ok(g.en.length<=6);
const times=[];for(const hz of [30,60]){g=world([enemy('turret')]);visible=true;let k=0;while(!g.en[0].brain63?.ready&&k<hz){steps(g,1,1/hz);k++}times.push(k/hz)}
ok(Math.abs(times[0]-times[1])<=1/30+1e-8);
const st=c.ai63Stats(g);eq(st.limit,10);ok(st.used<=10);st.peak=999;ok(c.ai63Stats(g).peak<=10);
console.log('PASS 6.3: '+checks+' assertions — bounded perception, occlusion/reaction, finite memory, timeline invalidation, fair pattern cycles, support budget, collision recovery, safe cloak landing, Koko and core windows');
