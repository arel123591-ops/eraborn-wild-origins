const fs=require('fs'),vm=require('vm'),a=require('assert/strict');
const c=vm.createContext({});vm.runInContext(fs.readFileSync('src/sections/52-retention.js','utf8'),c);
a.equal(c.retClean({xp:0,skills:['guard']}).skills.length,0);
a.equal(c.retClean({xp:2400,skills:['guard','vitality']}).skills.join(','),'vitality');
a.equal(c.retClean({xp:2400,skills:['vitality','recovery','focus','stride','dash','guard']}).skills.length,6);
const w=vm.createContext({carveOK:()=>true});vm.runInContext(fs.readFileSync('src/sections/51-world-detail.js','utf8'),w);const L={w:100,h:100};for(const q of [null,{}, {x:0,y:0,to:null},{x:0,y:0,to:[NaN,0]},{x:0,y:0,to:['1',0]}])a.equal(w.worldPortalSafe521(L,q),false);a.equal(w.worldPortalSafe521(L,{x:0,y:0,to:[10,20]}),true);
const diag=fs.readFileSync('src/sections/46-diagnostics.js','utf8');a.ok(!diag.includes('V3.drs=Math'));a.ok(diag.includes('quality-pressure'));a.ok(diag.includes('Math.min(60,REFRESH,gfxCap()||REFRESH)'));
console.log('PASS: 12 integration assertions (save skills, portal validation, diagnostic ownership)');
const src=fs.readFileSync('src/sections/30-3d-view-first-person-third-person.js','utf8');const calls=[];const res=n=>({dispose:()=>calls.push(n)});const shared=res('shared');const v={comp:{renderTarget1:res('rt1'),renderTarget2:res('rt2'),passes:[{material:shared}],copyPass:{material:shared}},ao:{drt:res('depth'),art:res('ao'),om:res('override'),aoM:res('shader'),qs:{traverse:f=>f({geometry:res('quad')})}}};const z=vm.createContext({V3:v});vm.runInContext(src.slice(src.indexOf('function v3DisposePost()'),src.indexOf('\nconst v3c')),z);z.v3DisposePost();z.v3DisposePost();a.equal(calls.length,8);a.equal(v.comp,null);a.equal(v.ao,null);console.log('PASS: 3 post-processing disposal assertions');
