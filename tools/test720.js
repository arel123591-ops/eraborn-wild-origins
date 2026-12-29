// 72.0: optional libraries are local, lazy, gated and have a fallback; routes come from the shipped Recast build; models stay valid.
const fs=require('fs'),assert=require('assert'),path=require('path'),{pathToFileURL}=require('url'),R=__dirname+'/../',S=R+'src/sections/';
const src=fs.readFileSync(S+'95-libs720.js','utf8'),game=fs.readFileSync(R+'src/game.js','utf8'),cut=n=>{const i=src.indexOf('function '+n+'(');assert(i>=0,n);let d=0,j=src.indexOf('{',i);for(;j<src.length;j++){if(src[j]==='{')d++;if(src[j]==='}'&&!--d)break}return src.slice(i,j+1)};
assert(!/https?:\/\//.test(src),'no external address');for(const f of src.matchAll(/vendor\/[\w./-]+\.(?:js|wasm)/g))assert(fs.existsSync(R+'assets/'+f[0]),f[0]);
for(const d of['recast','jolt','effekseer'])assert(/MIT/.test(fs.readFileSync(R+'assets/vendor/'+d+'/LICENSE','utf8')),d+' licence');
assert(/'wasm-unsafe-eval'/.test(game)&&!/'unsafe-eval'/.test(game),'WebAssembly allowed, eval not');assert(game.indexOf('95-libs720')<game.lastIndexOf('goTitle();requestAnimationFrame'));
const hooks=src.split('\n').filter(l=>/window\.__/.test(l));assert(hooks.length===1&&hooks[0].startsWith('if(window.__QA)'),'QA hook is gated');
// each library is off in the right places
const env={MOB:false,I:{},FXLOW:false,reduceMotion:false,S:{set:{}},gfxLevel:()=>3,fxCity690:g=>g.city};const gate=(n,o)=>new Function(...Object.keys(env),cut(n)+';return '+n)(...Object.values({...env,...o}));
const g={L:{},m:{},physics65:{},city:1};assert(gate('joltUse72',{})(g)&&gate('efkUse72',{})(g)&&gate('navUse72',{})(g));for(const o of[{MOB:true},{FXLOW:true},{reduceMotion:true},{gfxLevel:()=>1},{S:{set:{batt:1}}}])assert(!gate('joltUse72',o)(g)&&!gate('efkUse72',o)(g));
assert(!gate('efkUse72',{})({...g,city:null}),'protected levels get no new effect');assert(!gate('navUse72',{})({...g,snipe:1}));
// noise volume has the size the loader expects
const png=fs.readFileSync(R+'assets/noise3d.png');assert.equal(png.readUInt32BE(16),2048);assert.equal(png.readUInt32BE(20),1024);
// models: indices in range and buffers consistent after the vertex-order pass
let n=0;for(const f of fs.readdirSync(R+'assets').filter(f=>/^m_.*\.json$/.test(f))){const d=JSON.parse(fs.readFileSync(R+'assets/'+f,'utf8'));if(!d.meshes||!d.buffers[0].uri)continue;const b=Buffer.from(d.buffers[0].uri.split(',')[1],'base64');assert(b.length>=d.buffers[0].byteLength,f);for(const v of d.bufferViews)assert((v.byteOffset||0)+v.byteLength<=b.length,f+' view');
 for(const m of d.meshes)for(const p of m.primitives){if(p.indices===undefined)continue;const a=d.accessors[p.indices],v=d.bufferViews[a.bufferView],o=(v.byteOffset||0)+(a.byteOffset||0),c=d.accessors[p.attributes.POSITION].count;for(let i=0;i<a.count;i++){const k=a.componentType===5125?b.readUInt32LE(o+i*4):a.componentType===5123?b.readUInt16LE(o+i*2):b[o+i];if(k>=c)assert.fail(f+' index')}}n++}
// a wall with one door: the route goes through the door
(async()=>{const T=fs.mkdtempSync(require('os').tmpdir()+'/rc72');fs.writeFileSync(T+'/package.json','{"type":"module"}');for(const f of['recast-core.js','recast-generators.js','recast-wasm.js'])fs.copyFileSync(R+'assets/vendor/recast/'+f,T+'/'+f);
 const[c,gen,w]=await Promise.all(['recast-core.js','recast-generators.js','recast-wasm.js'].map(f=>import(pathToFileURL(path.join(T,f)))));await c.init(w.default);
 const solidHit=(L,x,y,r)=>x<r||y<r||x>L.w-r||y>L.h-r||(Math.abs(x-600)<20+r&&!(y>900+r&&y<980-r));
 const K=new Function('solidHit','fxCity690','performance',src.match(/const NAV72=.*\n/)[0]+cut('navScan72')+cut('navBuild72')+cut('route72')+cut('walk72')+cut('routeLen72')+'const W72=[0,0];return{NAV72,navScan72,navBuild72,walk72,routeLen72}')(solidHit,()=>null,performance);
 const gm={L:{w:1200,h:1200},t:0},N={id:1,row:0,nx:100,ny:100,pos:[],idx:[],free:0};while(!K.navScan72(gm,N));assert(K.navBuild72({c,g:gen},N));K.NAV72.s={g:gm,cur:N,n:0};
 const e={x:300,y:200,seed:0};let door=false,k=0;for(;k<2000&&Math.hypot(900-e.x,200-e.y)>20;k++){gm.t+=1/30;K.NAV72.s.n=0;const l=Math.hypot(900-e.x,200-e.y),v=K.walk72(gm,e,900,200,(900-e.x)/l,(200-e.y)/l);e.x+=v[0]*4;e.y+=v[1]*4;assert(!solidHit(gm.L,e.x,e.y,4),'walked into the wall at '+[e.x|0,e.y|0]);if(Math.abs(e.x-600)<6)door=e.y>900&&e.y<980}
 assert(door&&k<2000,'reached the target through the door');console.log('PASS 72.0 libraries',n,'models, route steps',k)})().catch(e=>{console.error(e);process.exit(1)});
