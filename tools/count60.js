// Usage: run from the checkout under test. Counts parent-chain refreshes, not GPU cost.
const fs=require('fs');
const raw=fs.readFileSync('tools/test_rig26.js','utf8');
const marker=' const times=[];';
if(!raw.includes(marker))throw Error('Missing rig harness');
const code=raw.slice(0,raw.indexOf(marker))+`
 const proto=T.Object3D.prototype,old=proto.updateWorldMatrix;
 let calls=0;
 proto.updateWorldMatrix=function(a,b){calls++;return old.call(this,a,b)};
 for(let i=0;i<480;i++)frame(i,true);
 assert(!U.sold.ikErr);
 console.log('refreshes',calls,'for 480 frames');
 })().catch(e=>{console.error(e);process.exitCode=1});
}`;
new Function('require','process',code)(require,process);
