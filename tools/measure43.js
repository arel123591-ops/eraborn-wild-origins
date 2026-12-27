// Synthetic reverse stance drift. Compare both ends on identical inputs.
// Pass an extracted project root as argv[2] to measure an earlier build.
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=process.argv[2]||'.';
const dir=path.join(root,'src/sections');
const source=n=>fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(s=>s.startsWith(n+'-'))),'utf8');
const ctx={window:{},clamp:(x,a,b)=>Math.max(a,Math.min(x,b))};
vm.runInNewContext(source(60)+'\n'+source(78),ctx);
for(const hz of [30,60,120]){
 const l={point:{x:0,z:0}};
 let n=0,raw=0,adjusted=0;
 for(let i=0;i<=hz*.36;i++){
  const t=i/hz,x=-18*t;
  l.point.x=x;
  ctx.plant41(l,.38-t,80,false,-1);
  if(t>=.06&&t<=.255){n++;raw+=Math.abs(x);adjusted+=Math.abs(l.point.x)}
 }
 console.log(hz,'Hz',n,'samples, mean absolute displacement from first contact', (raw/n).toFixed(3),'->',(adjusted/n).toFixed(3),'world units');
}
