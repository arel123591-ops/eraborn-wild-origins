// 151.0.1: the joints between the owner's 151 line and the 67.1-73.0 work (MERGE_151.md)
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),vm=require('vm');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
// hooks of both lines that a later merge could drop
for(const h of ["skyEnv98(g,T,sc,t,act);if(typeof hdri70==='function')hdri70(","mirror210.replace('/*MIR7*/'","!(typeof MIR7!=='undefined'&&MIR7.on.value>.01)&&!in220",
 "||!!L.urb.st?.d7||m.city98)",'horizon73Frame(g,sc,cam,t)','fx70Frame(g,sc,cam,t)','libs72Frame(g,sc,t)','if(m.city98)gallery100(L,U)','parseSaveRaw(','v3SupplyCache()','nerfshark-deepstrike-v1'])
 assert(html.includes(h),'missing hook: '+h);
assert.equal(html.split('/*MIR7*/').length-1>=2,true,'mirror marker still in the road shader');
// no level belongs to both city systems
const s03=fs.readFileSync(path.join(root,'src/sections/03-world-campaign-continents-history.js'),'utf8'),s90=fs.readFileSync(path.join(root,'src/sections/90-urban700.js'),'utf8');
const na=[...s03.slice(s03.indexOf('const districts98')).split('};')[0].matchAll(/^ (m\d):/gm)].map(m=>m[1]),d7=[...s90.matchAll(/\b(c\d):'urban'/g)].map(m=>m[1]);
assert.equal(na.length,8);assert.equal(d7.length,8);assert(!na.some(k=>d7.includes(k)));
// bloom: a district keeps its own values; a 151 city stores the default values, not the district's
const src=fs.readFileSync(path.join(root,'src/sections/65-landscape71.js'),'utf8'),a=src.indexOf(' const own700='),b=src.indexOf(' layer.x=',a);assert(a>0&&b>a);
const run=(own,v,amount)=>vm.runInNewContext(`(function(v,g,amount,inside,street){${src.slice(a,b)}})`,{fxCity690:()=>own})(v,{},amount,false,{y:.5});
const v={scene:{userData:{mirror88:{}}},sharp:{uniforms:{city90:{value:0}}},bloom:{strength:.6,radius:.52,threshold:1.02},b7:1};
run({},v,.8);assert.deepEqual([v.bloom.strength,v.bloom.threshold,v.sharp.uniforms.city90.value],[.6,1.02,0]);
run(null,v,.8);assert.equal(v.cityBloom89.strength,.30);assert.equal(v.cityBloom89.threshold,.99);assert.equal(v.sharp.uniforms.city90.value,.8);
run(null,v,0);assert.deepEqual([v.bloom.strength,v.bloom.threshold,v.b7],[.30,.99,0]);
console.log('PASS 151.0.1 merge joints: hooks of both lines, separate city lists, one bloom owner per level');
