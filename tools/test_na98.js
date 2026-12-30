// Assembled campaign, route probes and linear sky data using bundled Three.
const fs=require('fs');
const prefix=fs.readFileSync('tools/test_rig26.js','utf8').split("if(process.argv[2]==='--rig'){")[0].replace("window.rig26={","window.rig26={contMissions,urbanCover98,clearShot98,deckHitZ,setupStage,radiance98,");
new Function('require','process',prefix+`
const f=c.rig26,ids=f.contMissions('na'),cities=new Set();
assert.equal(ids.length,8);
const sky=f.radiance98(T,new Uint8Array(256*128*4),256,128,new T.Vector3(1,0,0),18);
assert(sky.image.data.some(x=>x>15360&&x<31744));sky.dispose();
for(const index of ids){
 ns.start(index);tick(2);const g=ns.G,L=g.L,U=L.urb;
 cities.add(g.m.city98);assert(U&&U.bld.length>=4);assert(!f.deckHitZ(L,g.P.x,g.P.y,18,0));
 if(g.boss)assert(!f.deckHitZ(L,g.boss.x,g.boss.y,460,0));
 if(g.m.id==='m3')assert(g.tf?.revolution);
 const a={x:0,y:0},b={type:'trooper',x:125,y:5};
 assert(!f.clearShot98({L,en:[a,b]},a,300,0));b.y=70;assert(f.clearShot98({L,en:[a,b]},a,300,0));
 const d=16,W=Math.ceil(L.w/d),H=Math.ceil(L.h/d),seen=new Uint8Array(W*H);
 const q=[Math.round(g.P.y/d)*W+Math.round(g.P.x/d)];
 const r=g.P.r||18;
 for(let i=0;i<q.length;i++){
  const t=q[i];
  for(const k of [t-1,t+1,t-W,t+W]){
   const x=k%W*d,y=Math.floor(k/W)*d;
   if(seen[k]||x<r||y<r||x>L.w-r||y>L.h-r)continue;
   seen[k]=1;if(!f.deckHitZ(L,x,y,r,0))q.push(k);
  }
 }
 const check=(t,range,key)=>assert(q.some(k=>Math.hypot(k%W*d-t.x,Math.floor(k/W)*d-t.y)<range),g.m.id+' '+key+' '+t.x+','+t.y);
 for(const p of g.pods)check(p,42,'intel');
 for(const p of g.cages)check(p,95,'cage');
 for(const p of g.en)if(p.type==='relay'||p.type==='sentinel')check(p,120,p.type);
 if(g.boss)check(g.boss,100,'boss');
 tick(3);
 for(let i=1;i<g.m.stages.length;i++)f.setupStage(i);
 if(g.ext)check(g.ext,65,'exit');
 console.log(g.m.id,g.m.city98,U.bld.length,'buildings',U.props.length,'props',q.length,'reachable cells',r);
}
assert.equal(cities.size,8);assert(!errors.length,errors.join(' '));
console.log('PASS 98 routes, tactical fire and HDR data');
`)(require,process)
