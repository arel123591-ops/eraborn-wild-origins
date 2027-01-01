// 151.1: m1 begins with the escape from Koko's lab (src/sections/98-labescape151.js). Plays it in the assembled game with real punches.
'use strict';
const src=require('fs').readFileSync('tools/test_field152.js','utf8'),cut=src.indexOf('const h=c.__LAB80');if(cut<0)throw new Error('harness moved');
globalThis.__labRun=(ns,c,tick,assert)=>{
 const L=c.__LAB,I=ns.input,m1=ns.M.findIndex(m=>m.id==='m1'),have=()=>ns.ammo().map(a=>a[0]).sort().join();
 ns.S.set.view='top';const city=ns.M[m1],saved=JSON.stringify(ns.S.cleared);
 L.start();let g=ns.G;assert.equal(g.m.id,'m1lab');assert.equal(g.idx,m1);assert.equal(ns.M[m1],city,'the city mission object is back in place');
 // no weapons, closed tank
 assert.equal(g.P.weapon,'fists');assert.equal(have(),'fists');for(const k of ['darts','smg','shotgun','launcher','sniper']){L.select(k);assert.equal(g.P.weapon,'fists')}
 assert.equal(g.en.length,2);const x0=g.P.x,y0=g.P.y,hp=g.P.hp;I.keys.KeyD=1;tick(30);I.keys.KeyD=0;
 assert(Math.hypot(g.P.x-L.cfg.X,g.P.y-L.cfg.Y)<=L.cfg.R,'the tank holds the hero');assert.equal(g.stage,0);assert.equal(g.P.hp,hp,'guards do nothing while the tank is closed');assert.equal(g.bl.filter(b=>b.f).length,0);
 // five blows break it
 const step=(cond,max)=>{let n=0;while(!cond()&&n<max){if(ns.G.lab){ns.G.P.hp=ns.G.P.max;L.bot(ns.G)}tick();n++}L.botEnd();return n};
 assert(step(()=>g.lab.open,200)<200);assert.equal(g.lab.glass,0);tick();assert.equal(g.stage,1);
 // three punches: guard down, no bullet fired, his weapon drops and is taken
 assert(step(()=>g.en.filter(e=>e.lab151&&!e.dead).length<2,200)<200);assert.equal(g.bl.filter(b=>b.f).length,0,'bare hands fire nothing');assert.equal(g.P.weapon,'fists');assert.equal(g.lab.drops.length,1);assert(!(g.gear152||[]).length);
 const got=g.lab.drops[0].k;assert(step(()=>g.P.weapon!=='fists',60)<60);assert.equal(g.P.weapon,got);assert(g.lab.have.has(got));assert.equal(have(),[got,'fists'].sort().join());
 // kick on demand: no fire button held, more damage than a jab
 const o1=g.en.find(e=>e.lab151&&!e.dead);if(o1){L.select('fists');o1.stun=9;g.P.x=o1.x-45;g.P.y=o1.y;g.P.ang=I.padA=0;g.P.fireCd=0;const h0=o1.hp;assert.equal(L.kick(),true);tick(8);I.padA=null;assert(g.P.fist.kick);assert(o1.dead||h0-o1.hp>=o1.max*.45,'kick '+h0+' '+o1.hp);L.select(got);assert.equal(g.P.weapon,got)}
 // empty weapon falls back to fists, never a soft lock
 g.P.mags[got]=0;g.P.res[got]=0;tick(2);assert.equal(g.P.weapon,'fists');
 assert(step(()=>g.stage>=2,600)<600);assert(g.L.carve.open.lab1);assert.equal(g.en.filter(e=>e.lab151&&!e.dead).length,3);
 // knocked out: back at the last door, weapons kept
 const w=[...g.lab.have].join();{g.P.inv=0;g.P.pw=null;/* a dropped bubble shield would take the blow */L.hurt(9999);tick(60);assert.equal(ns.G,g);assert(g.P.hp>0);assert.equal(g.lab.lives,1);assert.equal([...g.lab.have].join(),w)}
 assert(step(()=>g.stage>=4,3000)<3000);assert(g.L.carve.open.lab2);assert.equal(ns.mode,'play');
 assert(step(()=>ns.G!==g,900)<900);const o=g;g=ns.G;
 // the city: the unchanged mission with the whole arsenal
 assert.equal(g.m.id,'m1');assert.equal(g.m,city);assert(!g.lab&&g.labOut);assert(g.L.urb);assert(o.kills>=8&&g.kills>=o.kills);assert(!have().includes('fists'));for(const k of ['darts','smg'])assert(have().includes(k));
 assert.equal(ns.S.cleared&&JSON.stringify(ns.S.cleared),saved,'escaping the lab alone clears nothing');tick(20);assert.equal(ns.ERRS.length,0,ns.ERRS.join());
 // beaten in the city: retry stays in the city. A fresh launch opens the lab. Other missions never do.
 g.P.hp=0;L.launch(m1);assert(!ns.G.lab&&ns.G.labOut);ns.G.P.hp=ns.G.P.max;L.launch(m1);assert(ns.G.lab);
 L.launch(ns.M.findIndex(m=>m.id==='m3'));assert.equal(ns.G.m.id,'m3');assert(!ns.G.lab);assert(!have().includes('fists'));assert.equal(ns.ERRS.length,0,ns.ERRS.join());
 console.log('PASS 151.1 lab escape: tank, bare hands, taken weapons, checkpoint, shutter, city')};
(0,eval)(`(function(require){${src.slice(0,cut)};c.THREE=require('../assets/vendor/three/three.min.js');run(ns,c,tick,assert)})`.replace('run(ns','globalThis.__labRun(ns'))(require);
