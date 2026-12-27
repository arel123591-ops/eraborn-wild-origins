const fs=require('fs'),assert=require('node:assert/strict'),vm=require('vm'),T=require('../assets/vendor/three/three.min.js');
const section=n=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(x=>x.startsWith(n+'-')),'utf8');
const ctx={window:{},THREE:T,S:{set:{batt:false}},gfxLevel:()=>2,PERF70:{pressure:false},clamp:(x,a,b)=>Math.min(b,Math.max(a,x))};
const code=section('44');
vm.runInNewContext([section('60'),section('78'),section('81'),section('82'),code.slice(code.indexOf('function tfBanner'),code.indexOf('function tfBuild')), 'this.data=MOT390'].join('\n'),ctx);
for(const key of ['walk','run','shoot','stride','crouch']){
 const rows=ctx.data[key].rows;assert.equal(rows.length,48);
 for(let i=0;i<48;i++){
  const a=rows[i],b=rows[(i+24)%48];assert(a.every(Number.isFinite));assert.equal(a[0],b[1]);assert.equal(a[2],b[3]);
 }
}
for(const hz of [30,60,120]){
 const l={point:new T.Vector3()};let max=0;
 for(let i=0;i<=hz;i++){
  const x=i/hz*80;l.point.set(x,1,0);ctx.plant41(l,i/hz,80,false);max=Math.max(max,x-l.point.x);
  assert(x-l.point.x<=3.601);if(i/hz>.4&&i/hz<1)assert.equal(x,l.point.x)
 }
 assert(max>3);ctx.plant41(l,.12,80,true);assert.equal(l.fixed41,false);
 const B={hit:0,bend:0,reload:1,dash67:0,air67:0,climb67:0};
 for(let i=0;i<=hz;i++){
  let p=ctx.motion390({characterRole:'hero'},B,{ph:0},1/hz,{progress41:i/hz},0,120,i===0,false,false);
  assert(p.pose.every(Number.isFinite));assert.equal(p.name,'reload')
 }
 assert(Math.abs(B.clip390.pose[2]-ctx.data.reload.rows.at(-1)[2])<1e-5);
}
for(const batt of [false,true]){
 ctx.S.set.batt=batt;let m=ctx.tfBanner(T,44,120,'#6e1424'),p=m.geometry.attributes.position;
 for(let i=0;i<120;i++)ctx.tfFlag(m,i/60,0);
 assert(p.array.every(Number.isFinite));assert.equal(p.getZ(0),m.userData.flag.base[2]);assert(p.version<=(batt?31:61))
}
console.log('PASS 41 stride symmetry, reload endpoint, planted-foot bounds and reset at 30/60/120 Hz, cloth anchor and update limits')
for(const hz of [30,60,120]){
 const foot={point:new T.Vector3()};
 let peak=0;
 for(let i=0;i<hz;i++){
  const f=.4-i/hz,x=-80*i/hz;
  foot.point.set(x,0,0);
  ctx.plant41(foot,f,80,false,-1);
  const correction=foot.point.x-x;
  assert(correction>=0&&correction<=3.60001);
  peak=Math.max(peak,correction);
  if(f<0)assert.equal(correction,0)
 }
 assert(peak>3.5);
 foot.point.set(11,0,0);ctx.plant41(foot,.18,80,false,-1);
 foot.point.set(14,0,0);ctx.plant41(foot,.2,80,false,1);
 assert.equal(foot.point.x,14);
}
console.log('PASS 43 reverse foot stance, bounded slip correction, release and direction reversal');
