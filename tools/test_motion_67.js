'use strict';
// Isolated arithmetic and state tests. Assembled-game tests separately exercise real collision and rigs.
const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict');
const c=vm.createContext({window:{},TAU:Math.PI*2});vm.runInContext(fs.readFileSync('src/sections/60-character-motion.js','utf8'),c);
let checks=0;const ok=(v,m)=>{a.ok(v,m);checks++},eq=(x,y,m)=>{a.equal(x,y,m);checks++},near=(x,y,e=1e-6)=>ok(Math.abs(x-y)<e,x+' vs '+y);
function testSteer(hz){const p={vx:0,vy:0};for(let i=0;i<hz;i++)c.motion67Steer(p,{x:1,y:0},240,1/hz);return p.vx}
near(testSteer(30),testSteer(60));near(testSteer(60),testSteer(120));ok(testSteer(60)<240);ok(testSteer(60)>239.9);
for(let i=0;i<=100;i++){const v=c.motion67Stick(i);ok(v>=0&&v<=1);if(i<=6)eq(v,0);if(i>=52)eq(v,1);if(i>0)ok(v>=c.motion67Stick(i-1))}
let p={vx:0,vy:0};for(let i=0;i<120;i++)c.motion67Steer(p,{x:1,y:1},240,1/120);ok(Math.hypot(p.vx,p.vy)<240);near(p.vx,p.vy);
p={vx:240,vy:0};for(let i=0;i<10;i++){c.motion67Steer(p,{x:-1,y:0},240,.05);ok(p.vx>=-240&&p.vx<=240)}ok(p.vx< -200);
for(let i=0;i<20;i++)c.motion67Steer(p,{x:0,y:0},240,.05);eq(p.vx,0);eq(p.vy,0);
c.motion67Steer(p,{x:NaN,y:Infinity},NaN,.05);eq(p.vx,0);
function fixture(){const P={x:500,y:500,z:0,vz:0,vx:0,vy:0,ang:0,st:{spd:240},crouch:0,dash:0};return {P}}
function step(g,dx=0,dy=0,dt=.05,z=g.P.z,vz=g.P.vz,ground=0){c.motion67Start(g,g.P);g.P.x+=dx;g.P.y+=dy;g.P.z=z;g.P.vz=vz;c.motion67Finish(g,g.P,dt,ground);return g.P.motion67}
const g=fixture();let s;for(let i=0;i<60;i++){s=step(g,12);ok(s.ph>=0&&s.ph<2);ok(Number.isFinite(s.spd));}near(s.travel,720);ok(s.steps>0);eq(s.state,'run');const prev=s.steps,dist=s.travel,phase=s.ph;
g.P.vx=240;for(let i=0;i<30;i++)step(g);eq(s.steps,prev);eq(s.travel,dist);eq(s.ph,phase);eq(s.state,'idle');ok(s.raw===0);
step(g,-12);eq(s.dir,-1);ok(s.travel>dist);step(g,12);eq(s.dir,1);
const grounded=s.steps;step(g,8,0,.05,10,200);eq(s.state,'air');eq(s.steps,grounded);eq(s.cam.spd,0);const airPh=s.ph;
step(g,8,0,.05,16,-270);eq(s.ph,airPh);step(g,0,0,.05,0,0);eq(s.state,'land');ok(s.land>.5);
for(let i=0;i<20;i++)step(g);ok(s.land<.01);
g.P.dash=.2;step(g,32);eq(s.state,'dash');eq(s.cam.spd,0);const dashSteps=s.steps;step(g,32);eq(s.steps,dashSteps);g.P.dash=0;
g.P.climb={};step(g,0,0,.05,12,0);eq(s.state,'climb');ok(s.climbPh>0);eq(s.steps,dashSteps);g.P.climb=null;
g.P.crouch=.9;step(g,4,0,.05,12,0,12);eq(s.state,'crouch');g.P.crouch=0;
const count=s.steps,serial=s.serial;c.motion67Start(g,g.P);g.P.x+=900;g.P.portalCd=1.2;c.motion67Finish(g,g.P,.05,0);eq(s.serial,serial+1);eq(s.steps,count);eq(s.ph,0);
g.tf={era:0};c.motion67Start(g,g.P);g.tf.era=1;c.motion67Finish(g,g.P,.05,0);eq(s.serial,serial+2);eq(s.steps,count);
const mo={ox:20,oz:30};c.motion67Bind(g,mo);eq(mo.ox,0);eq(mo.oz,0);eq(mo.simPhase,s.ph);g.winT=2;c.motion67Bind(g,mo);eq(mo.simPhase,undefined);
for(const bend of [0,.25,1])for(let sp=0;sp<=1200;sp+=25){const v=c.motion67Stride(sp,1,bend);ok(v>0&&v<=120)}
const m={ph:0,spd:0,d:0};
let last=0;
for(let i=0;i<1000;i++){
 m.spd=i<500?i*.4:(1000-i)*.4;m.d=m.spd/60;
 const q=c.motion67Animal(m,42,27,1/60);near(q.walk+q.trot+q.gallop,1);ok(q.walk>=0&&q.trot>=0&&q.gallop>=0);ok(m.ph>=0&&m.ph<2);
 ok(Math.abs(q.gallop-last)<.05);last=q.gallop;
 for(let l=0;l<4;l++){const v=c.motion67AnimalLeg(q,l,.34,.46,.62,false),k=c.motion67AnimalLeg(q,l,.55,.85,1.05,true);ok(Number.isFinite(v)&&Math.abs(v)<=.63);ok(Number.isFinite(k)&&k>=0&&k<=1.06)}
}
const sounds=[];c.A={sfx:(...args)=>sounds.push(args)};c.ACTS=[{base:2}];const audioWorld=fixture();audioWorld.m={act:0};audioWorld.L={};
for(let i=0;i<30;i++)step(audioWorld,12);ok(sounds.length>0);ok(sounds.every(x=>x[0]==='step67'&&x[3]==='snow'));const ac=sounds.length;
for(let i=0;i<30;i++)step(audioWorld);eq(sounds.length,ac);audioWorld.P.dash=1;for(let i=0;i<8;i++)step(audioWorld,12);eq(sounds.length,ac);
const prevPh=m.ph;m.d=12;c.motion67Animal(m,42,27,0);eq(m.ph,prevPh);ok(Number.isFinite(c.motion67Animal({ph:NaN,spd:Infinity,d:NaN},NaN,NaN,.05).phase));
console.log('PASS 6.7 motion: '+checks+' arithmetic/state samples — 30/60/120 Hz steering parity, input/deadzone, distance-based phase, wall/air/landing/dash/climb, teleport reset, phase ownership, continuous gait weights/legs');
