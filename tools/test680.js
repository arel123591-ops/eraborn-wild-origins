// 68.0 ground detail: kits build, placement is repeatable, and nothing lands inside solids.
const fs=require('fs'),assert=require('assert'),THREE=require('../assets/vendor/three/three.min.js');
const src=fs.readFileSync(__dirname+'/../src/sections/87-instancing680.js','utf8');
const api=new Function('THREE','window','TAU','lerp','clamp','v3c','ACTS','ACT_SKY','S','gfxLevel','MOB','I','V3','reduceMotion','urbIn','ringOK','deckBlock',
 src+';return{CL68_KIT,CL68_BIOME,cl68Geo,cl68Cell,cl68Free,cl68Biome,cl68Build,cl68Stats}');
const V3={treeList:[]},S={set:{hq:true}},deck=(d,x,y,r)=>Math.abs(x-d.x)<d.w+r&&Math.abs(y-d.y)<d.w+r;
const A=api(THREE,{},Math.PI*2,(a,b,t)=>a+(b-a)*t,(x,a,b)=>Math.min(b,Math.max(a,x)),c=>new THREE.Color(c),[{base:0}],['alpine'],S,()=>4,false,{touch:false},V3,false,()=>null,()=>true,deck);
const sky=fs.readFileSync(__dirname+'/../src/sections/30-3d-view-first-person-third-person.js','utf8').match(/const ACT_SKY=\[([^\]]+)\]/)[1].match(/\w+/g);
for(const k of sky)assert(A.CL68_BIOME[k],'no ground detail for '+k);
for(const[b,list]of Object.entries(A.CL68_BIOME)){assert(list.length<=6,b);for(const[k,pal]of list){const g=A.cl68Geo(A.CL68_KIT[k](pal)),n=g.attributes.position.count;assert(n>0&&n<4500,k+' '+n);for(const a of['position','normal','color','aW68'])assert(g.attributes[a].array.every(Number.isFinite),k+' '+a);g.computeBoundingBox();assert(g.boundingBox.max.y<40,k+' too tall')}}
const L={w:2400,h:1600,rocks:[{x:700,y:700,r:160}],decks:[{x:1500,y:900,w:150}]},g={m:{act:0,seed:7},L,P:{x:1000,y:800}};
A.cl68Build(g,new THREE.Scene());const s1=JSON.stringify([...V3.cl68.cells]),items=[...V3.cl68.cells.values()].flat();
A.cl68Build(g,new THREE.Scene());assert.equal(JSON.stringify([...V3.cl68.cells]),s1,'placement must repeat');assert(items.length>150);
for(const e of items){assert(Math.hypot(e[1]-700,e[2]-700)>150,'item inside a rock');assert(!deck(L.decks[0],e[1],e[2],0),'item inside a building')}
S.set.clut68=false;A.cl68Build(g,new THREE.Scene());assert.equal(A.cl68Stats().items,0,'switch must turn it off');
console.log('PASS 68.0 ground detail',items.length,'items');
