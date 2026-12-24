const fs=require('fs'),vm=require('vm'),assert=require('assert');
let level=1,calls=[],fail=false,loaded,frame,clicked,closed;
const panel={open:false,showModal(){this.open=true},appendChild(f){frame=f},close(){this.open=false;this.onclose()}};
const btn={focus(){},addEventListener(_,f){clicked=f}};
const ctx={S:{set:{photo:true,batt:false}},gfxLevel:()=>level,
 assetLoad44(url,ok,_,bad){calls.push(url);if(fail&&url.includes('/era38/'))return bad();ok(url)},
 document:{getElementById:id=>id==='open380'?btn:panel,createElement:()=>({style:{},remove(){frame=null}}),querySelector:()=>({addEventListener(_,f){closed=f}})}};
vm.runInNewContext(fs.readFileSync('src/sections/80-gallery380.js','utf8'),ctx);
function run(k,rich,count=1){
 const path='assets/'+k+'.json';calls=[];loaded=null;
 ctx.character380(path,url=>loaded=url);
 assert.equal(loaded,rich?'assets/era38/'+k+'.json':path);assert(fs.existsSync(loaded));assert.equal(calls.length,count)
}
for(let k of ['m_hero','m_koko','m_merc_beret','m_merc_helm']){
 run(k,true);level=0;run(k,false);level=1;ctx.S.set.batt=true;run(k,false);ctx.S.set.batt=false;
 ctx.S.set.photo=false;run(k,false);ctx.S.set.photo=true;fail=true;run(k,false,2);fail=false;
}
run('m_hero2',false);run('m_hero3',false);
for(let i=0;i<10;i++){clicked();assert(panel.open&&fs.existsSync(frame.src));let old=frame;clicked();assert.strictEqual(frame,old);closed();assert(!panel.open&&!frame)}
console.log('PASS 22 material routes and 10 archive lifecycles in mocked DOM')
