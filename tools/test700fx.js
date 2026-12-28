// 70.0: twelve switches, all wired to a saved setting; shadow patch applies to the shipped three.js; budgets keep phones and low levels light.
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const S=__dirname+'/../src/sections/',src=fs.readFileSync(S+'94-effects700.js','utf8'),save=fs.readFileSync(S+'05-save.js','utf8');
const list=new Function(src.match(/const FX70_LIST=[\s\S]*?;\n/)[0]+'return FX70_LIST')();assert.equal(list.length,12);
for(const[k]of list)assert(new RegExp('\\b'+k+':').test(save),k+' has a default');assert(!/window\.__(FX70)=/.test(src.replace(/if\(window\.__QA\)window\.__FX70=/,'')),'QA hook is gated');
const cut=n=>{const i=src.indexOf('function '+n+'(');let d=0,j=src.indexOf('{',i);for(;j<src.length;j++){if(src[j]==='{')d++;if(src[j]==='}'&&!--d)break}return src.slice(i,j+1)};
const bud=new Function(cut('budget70')+';return budget70')();for(let l=0;l<6;l++){const p=bud(l,true);assert(!p.soft&&!p.blur&&!p.noise&&p.motes<=320,'phone '+l)}assert.equal(bud(0,false).motes,0);assert(bud(3,false).blur>0&&bud(1,false).blur===0);
const ctx={self:{},console};ctx.window=ctx.self;ctx.globalThis=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+'/../assets/vendor/three/three.min.js','utf8'),ctx);const T=ctx.THREE||ctx.self.THREE;
const i=src.indexOf('function installSoft70('),j=src.indexOf('\n\n/* ---------- procedural noise',i),ins=new Function(src.slice(i,j)+';return installSoft70')();
const before=T.ShaderChunk.shadowmap_pars_fragment;assert(ins(T),'soft shadow patch applied');const c=T.ShaderChunk.shadowmap_pars_fragment;assert(c.includes('pcss70')&&c.includes('shadowRadius>=40.'));assert.equal(c.split('{').length,c.split('}').length,'balanced braces');assert(!ins(T),'applied once');assert(c.length>before.length);
console.log('PASS 70.0 effects',list.length);
