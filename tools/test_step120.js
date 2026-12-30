const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={perf70Sample,perf70Reset,get perf(){return PERF70},scars119,fracture108};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
for(const hz of [30,60]){
 const p=f.perf,g={},dt=1/hz;
 f.perf70Sample(g,dt,dt,false);
 function span(slow){const start=p.windows;let i=0;while(start===p.windows){f.perf70Sample(g,i++<slow?dt*2:dt,dt,false);assert(i<120)}}
 span(hz);assert(p.pressure);span(0);assert(p.pressure);span(Math.round(hz*.09));assert(p.pressure);
 span(0);assert(p.pressure);span(0);assert(!p.pressure);span(hz);f.perf70Reset();assert(!p.pressure);
 console.log('PASS 120 quality hysteresis, recovery and reset',hz)
}
ns.start(ns.M.findIndex(m=>m.id==='m1'));tick(2);
const g=ns.G,sc=new T.Scene(),site=g.L.urb.gallery100;
g.v3=true;g.P.x=site.west;g.P.y=310;ns.S.set.batt=false;
f.fracture108(g,site.parts.find(d=>d.infill108),2);f.scars119(g,sc,false);
const m=sc.userData.scars119;assert(m.visible);g.P.y=2500;f.scars119(g,sc,false);assert(!m.visible);
g.P.y=330;f.scars119(g,sc,false);assert(m.visible);
console.log('PASS 120 debris culling and return')
`)(require,process)
