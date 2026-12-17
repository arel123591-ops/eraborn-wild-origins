const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('src/sections/48-beta.js','utf8').split('\n(()=>{')[0];
const ctx=vm.createContext({window:{ERABORN_DIAGNOSTICS:{snapshot:()=>({frame:{fps:60},loadMs:[100],events:[]})}}});vm.runInContext(source,ctx);
const report=(...a)=>JSON.parse(ctx.betaReport47(...a));
assert.equal(report('Gameplay','test',false).comment,'test');assert.equal(report('invalid','',false).category,'Other');assert.equal(report('Other','x'.repeat(3000),false).comment.length,2000);assert.equal(report('Other','',false).metrics,undefined);assert.equal(report('Other','',true).metrics.frame.fps,60);delete ctx.window.ERABORN_DIAGNOSTICS;assert.equal(report('Other','',true).metrics,undefined);console.log('PASS: 6 beta report assertions');
