// 240.1: the far skyline plan of the eight North America cities (no browser)
const fs=require('fs'),assert=require('assert'),path=require('path'),root=path.join(__dirname,'..');
const src=fs.readFileSync(path.join(root,'src/sections/120-skyline2410.js'),'utf8');
const c=new Function('window','mulberry','clamp','MOB',src+';return{plan241,skyline241,SKY241}')({},a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},(v,a,b)=>Math.min(b,Math.max(a,v)),false);
for(const id of['m1','m2','m3','m4','m6','m7','m8','m9']){const p=c.plan241(id,7);assert.equal(p.length,3);
 assert.deepEqual(p,c.plan241(id,7),'same seed, same skyline');
 for(const l of p)for(const b of l.boxes){assert(b.every(Number.isFinite));assert(b[1]>0&&b[2]>0&&l.base+b[2]<1,id+' fits the picture')}}
assert.equal(c.plan241('c1',7),null);assert.equal(c.skyline241({m:{id:'eu9'}},null,null),false,'Pripyat keeps its photo');
const city=fs.readFileSync(path.join(root,'src/sections/33-v73-urban-warfare-enterable-city-blocks.js'),'utf8');assert(city.includes("typeof skyline241==='function'&&skyline241(g,sc,T)"));
console.log('PASS 240.1 city skylines: eight plans, repeatable, inside the picture, Pripyat untouched');
