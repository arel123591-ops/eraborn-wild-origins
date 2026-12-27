'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const c=vm.createContext({window:{__QA:true},curW:()=>({rl:1.25})});
vm.runInContext(fs.readFileSync('src/sections/61-weapon-presentation.js','utf8'),c);
const h=c.window.__WEAPON68;
function world(weapon='darts'){return {t:0,P:{hp:100,weapon,reloadT:0},tf:{era:0}}}
let steps=0;
for(const k of ['darts','smg','shotgun','launcher','sniper','sunbow','qinbow','blowgun','pilum']){
 const g=world(k),s=h.tick(g),prof=h.profile(k);assert.equal(s.kick,0);
 h.shot(g,g.P);assert.equal(s.seq,1);assert.equal(s.flash,true);assert.equal(s.kick,prof.kick);
 assert.equal(h.consume(s,0),true);assert.equal(h.consume(s,.001),false);
 // Equal simulation time, different sample frequencies.
 for(const hz of [20,30,60,120]){
  const a=world(k);h.tick(a);h.shot(a,a.P);
  for(let i=1;i<=hz;i++){a.t=i/hz;h.tick(a);steps++;assert.ok(a.P.handling68.kick>=0&&a.P.handling68.kick<=1.4)}
  assert.ok(Math.abs(a.P.handling68.kick-Math.max(0,prof.kick*Math.exp(-prof.settle)))<.0021);assert.equal(a.P.handling68.flash,false)
 }
 g.t=1;h.tick(g);h.shot(g,g.P);assert.equal(h.consume(s,2),false);assert.equal(h.consume(s,2),false);
 for(let n=0;n<100;n++){g.t+=.002;h.shot(g,g.P);assert.ok(s.kick<=1.4);steps++}
 // Reload blends follow the existing engine timer and do not mutate resources.
 g.P.reloadT=1.25;g.P.mags={x:4};g.P.res={x:12};h.tick(g);assert.equal(s.loading,true);assert.equal(h.label(g),'RELOADING 0%');
 for(let n=0;n<100;n++){g.P.reloadT=1.25*(1-n/100);h.tick(g);assert.ok(s.reloadPose>=0&&s.reloadPose<=1);assert.equal(g.P.mags.x,4);assert.equal(g.P.res.x,12);steps++}
 g.P.reloadT=0;h.tick(g);assert.equal(s.loading,false);assert.equal(s.reloadPose,0);
 g.P.weapon=k==='darts'?'smg':'darts';h.sw(g,g.P);assert.notEqual(g.P.handling68,s);assert.equal(h.view(g).kick,0);assert.equal(h.view(g).flash,false);assert.equal(h.view(g).equipPose,1);
 g.t+=1;h.tick(g);assert.equal(h.view(g).equipPose,0);
 h.hit(g,'blocked');assert.equal(h.label(g),'BLOCKED');h.hit(g,'hit');assert.equal(h.label(g),'HIT');h.hit(g,'blocked');assert.equal(h.label(g),'HIT');h.hit(g,'defeated');assert.equal(h.label(g),'TARGET DOWN');h.hit(g,'hit');assert.equal(h.label(g),'TARGET DOWN');
 g.t+=1;h.tick(g);assert.equal(h.label(g),'');
 h.shot(g,g.P);g.tf.era=1;assert.equal(h.view(g),null);h.tick(g);assert.equal(h.view(g).flash,false);assert.equal(h.view(g).kick,0);
 h.shot(g,g.P);g.P.hp=0;h.tick(g);assert.equal(h.view(g),null);g.P.hp=100;h.tick(g);assert.equal(h.view(g).flash,false);
}
assert.equal(h.pose(0),0);assert.equal(h.pose(1),0);assert.equal(h.pose(.5),1);assert.equal(h.pose(NaN),0);
assert.equal(h.profile('__proto__'),h.profile('darts'));assert.equal(h.view(world()),null);
const g=world();h.tick(g);h.shot(g,g.P);g.t=-1;h.tick(g);assert.equal(h.view(g).seq,0);assert.equal(h.view(g).flash,false);
console.log('PASS 6.8 presentation: nine weapon profiles, '+steps+' timing/pose samples, one fresh effect per shot, equal-time settling, switches, reload conservation, impact priority, era/death/clock resets');
{
 const g=world('smg');h.shot(g,g.P);
 g.t=.09;h.shot(g,g.P);assert.equal(g.P.handling68.prev56,0);
 g.tf.era=1;assert.equal(h.tick(g).prev56,-1);
 g.t=.12;h.shot(g,g.P);g.t=.2;h.shot(g,g.P);
 g.P.reloadT=.2;assert.equal(h.tick(g).prev56,-1);
 console.log('PASS 56 previous shoulder impulse cleared on era switch and reload')
}
