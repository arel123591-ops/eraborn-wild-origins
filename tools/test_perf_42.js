const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const s=fs.readFileSync('src/sections/41-loop.js','utf8');
const prefix=s.slice(s.indexOf('let frameHidden42'),s.indexOf(' {const cap=gfxCap()'))+'}';
let queued=0,listener;const ctx={document:{hidden:true,addEventListener:(e,f)=>listener=f},performance:{now:()=>123},last:0,FCAP_T:0,requestAnimationFrame:()=>queued++};
vm.createContext(ctx);vm.runInContext(prefix,ctx);ctx.frame(10);assert.equal(queued,0);ctx.document.hidden=false;listener();assert.equal(queued,1);assert.equal(ctx.last,123);assert.equal(ctx.FCAP_T,123);listener();assert.equal(queued,1);console.log('PASS hidden frame, single resume, fresh clocks');
