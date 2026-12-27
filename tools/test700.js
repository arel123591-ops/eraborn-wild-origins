// 68.0 urban districts: protection table, repeatable layout, no sealed rooms, neutral graphics outside the districts.
const fs=require('fs'),assert=require('assert'),vm=require('vm');
const S=f=>fs.readFileSync(__dirname+'/../src/sections/'+fs.readdirSync(__dirname+'/../src/sections').find(x=>x.startsWith(f)),'utf8');
const src=S('90-'),grab=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const env=new Function(grab('const ENV700_BASE','function urban700')+';return{env700,ENV700_ID}')();
const lists=S('03-')+S('02-')+S('42-')+S('19-');const ids=[...new Set([...lists.matchAll(/\{id:'((?:c|m|sa|af|eu|as|oc|an|om)\d+)'/g)].map(m=>m[1]))];
const urban=ids.filter(id=>env.env700({id,site:'x',lm:'y',hist:[]}).advancedGraphics);
assert.deepEqual(urban.sort(),['c1','c2','c3','c4','c5','c6','c7','c8'],'only the fictional story missions may be converted');
for(const id of ids)if(!urban.includes(id)){const e=env.env700({id,site:'x',lm:'y'});assert(e.protected&&!e.urbanConversion&&!e.advancedGraphics,id)}
assert.equal(env.env700({id:'sa1'}).environmentType,'amazon');assert.equal(env.env700({id:'eu2',site:'Rome',lm:'colosseum'}).environmentType,'historical');assert.equal(env.env700({id:'new9'}).environmentType,'uncertain');assert(env.env700(null).protected);
const fx=S('92-'),B=new Function(fx.slice(fx.indexOf('function budget700'),fx.indexOf('/* colour grading'))+';return budget700')();
for(let l=0;l<6;l++)assert.deepEqual(B(l,true),{mir:0,every:0,steps:0},'phones never pay for the mirror or the march');
for(let l=2;l<6;l++)assert(B(l,false).mir>=B(l-1,false).mir&&B(l,false).steps>=B(l-1,false).steps);
const un=new Function('U_DW',grab('function unseal700','/* ---------- level layout')+';return unseal700')(86);
const b={rooms:[{x0:0,y0:0,x1:200,y1:200},{x0:200,y0:0,x1:400,y1:200}],walls:[{v:1,c:200,a:0,b:200,gaps:[]}]},ext=[{v:0,c:0,a:0,b:400,gaps:[]},{v:0,c:200,a:0,b:400,gaps:[]},{v:1,c:0,a:0,b:200,gaps:[]},{v:1,c:400,a:0,b:200,gaps:[]}];
un(b,ext);assert([...b.walls,...ext].reduce((n,w)=>n+w.gaps.length,0)>=2,'both rooms need a way out');
assert(/uGA7:\{value:new T\.Vector4\(0,0,0,0\)\}/.test(fx)&&/V3\.sharp\.uniforms\.uGA7\.value\.w=0/.test(fx),'grade must be neutral outside the districts');
console.log('PASS 68.0 urban: '+urban.length+' converted, '+(ids.length-urban.length)+' protected');
