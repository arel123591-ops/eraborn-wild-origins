// Invoke from Preview 80 with node tools/paired80.js /absolute/path/to/67.
// Two isolated game contexts share the runtime. Interleave warmed samples.
const path=require('path'),fs=require('fs'),assert=require('assert');
const here=process.cwd(),base=path.resolve(process.argv[2]);
async function load(dir){
 process.chdir(dir);
 try{
  const raw=fs.readFileSync('tools/test_rig26.js','utf8');
  const marker="if(process.argv[2]==='--rig'){";
  const code=raw.slice(0,raw.indexOf(' const times=[];')).replace(marker+'\n','{ return ')+`
   return function batch(){
    const t=performance.now();
    for(let i=0;i<480;i++)frame(i,true);
    const elapsed=performance.now()-t;
    assert(!U.sold.ikErr&&sk.skeleton.boneMatrices.every(Number.isFinite));
    return elapsed/480
   }
  })();}
  `;
  return await new Function('require','process',code)(require,process)
 }finally{process.chdir(here)}
}
(async()=>{
 const run=[await load(base),await load(here)],results=[[],[]];
 for(let i=0;i<16;i++)for(const j of (i%2?[1,0]:[0,1])){
  const t=run[j]();if(i>=4)results[j].push(t)
 }
 for(let i=0;i<2;i++){
  const v=results[i];console.log('version',i?80:67,'ms/frame',JSON.stringify(v));
  v.sort((a,b)=>a-b);console.log('median',(v[5]+v[6])*.5);
 }
})().catch(e=>{console.error(e);process.exitCode=1})
