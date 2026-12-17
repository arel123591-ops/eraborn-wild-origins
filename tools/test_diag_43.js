const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const s=fs.readFileSync('src/sections/46-diagnostics.js','utf8').split('let diagPanel43')[0];let clock=0;const c={performance:{now:()=>clock}};vm.createContext(c);vm.runInContext(s+';globalThis.d=DIAG43',c);const d=c.d;
let actions=[];for(let j=0;j<240;j++){clock+=40;actions.push(d.tick(clock,40,4,false,true,16.7,true))}assert(actions.includes(-1));assert.equal(d.snapshot().frame.fps,25);assert.equal(d.snapshot().frame.heapMB,null);
d.reset();clock+=10;d.tick(clock,10,1,true,true,16.7,true);clock+=500;d.tick(clock,10,1,false,true,16.7,true);assert.equal(d.snapshot().loadMs[0],500);
for(let j=0;j<100;j++)d.event('test');assert.equal(d.snapshot().events.length,64);d.snapshot().events.pop();assert.equal(d.snapshot().events.length,64);
d.reset();for(let j=0;j<200;j++){clock+=40;assert.equal(d.tick(clock,40,4,false,true,16.7,false),0)}assert.equal(d.tick(clock,NaN,0,false,true,16.7,true),0);console.log('PASS diagnostics: FPS, unavailable heap, adaptive reduction, loading duration, bounded events, snapshot isolation, manual quality, invalid sample');
