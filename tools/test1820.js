/* 182: culling, baking, pooling, echo, trim sheet, packed models, no dead functions */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),root=path.join(__dirname,'..'),R=p=>fs.readFileSync(path.join(root,p),'utf8'),dir=path.join(root,'src/sections');
const S=p=>R('src/sections/'+fs.readdirSync(dir).find(f=>f.startsWith(p)));global.THREE=require(path.join(root,'assets/vendor/three/three.min.js'));
const c={Math,Object,Map,Set,WeakMap,Int16Array,Float32Array,THREE,S:{set:{}},window:{__QA:1},U_FL:150,MOB:false,G:null,fxCity690:g=>g.city,V3:{inDark:0}};vm.createContext(c);vm.runInContext(S('110-')+';Object.assign(this,{SP182,speed182,free182,walls182,wall182,hidden182,info182,bake182,echo182,wet182,rec182,PT182,strip182,SKY182})',c);
/* walls: only real wall pieces of a building, as high as that building */
const deck=(x,y,hw,hd,o)=>Object.assign({x,y,hw,hd,c:1,s:0,top:1e6,abs:1,solid:1,wall:1},o),L={w:2000,h:2000,urb:{bld:[{x0:400,y0:0,x1:700,y1:1000,fl:2}]},decks:[deck(400,200,8,208),deck(400,800,8,208),deck(400,500,8,10,{wall:0}),deck(400,500,8,10,{tf:1}),deck(1500,500,8,500)]},W=c.walls182({L});
assert.equal(W.length,2);for(const l of[{},{decks:[]},{urb:{bld:[]}},undefined])assert.equal(c.walls182({L:l}).length,0);assert.equal(c.walls182({L}).length,2);assert.equal(W[0][4],300);
/* a wall stops a line, a doorway and the air above the roof do not */
assert(c.wall182(W,100,60,200,900,30,200,-1)===0);assert.equal(c.wall182(W,100,60,500,900,30,500,-1),-1);assert.equal(c.wall182(W,100,600,200,500,550,200,-1),-1);assert.equal(c.wall182(W,100,60,200,300,30,200,-1),-1);
/* groups: behind the wall hidden; at the doorway, or with the shadow in the open, not */
const q=()=>({R:20,top:60,bot:0,h:new Int16Array(16).fill(-1)}),sun=new THREE.Vector3(.5,.7,0).normalize();
assert(c.hidden182(W,q(),100,60,200,900,0,200,null,false));assert(!c.hidden182(W,q(),100,60,500,900,0,500,null,false));assert(!c.hidden182(W,q(),100,60,430,900,0,470,null,false));
assert(!c.hidden182(W,q(),100,60,200,425,0,200,sun,true),'shadow falls in front of the wall');assert(c.hidden182(W,q(),100,60,200,425,0,200,sun,false));
/* measure: light and see-through groups are left alone, a parent part or a skinned body is never left out by size */
{const T=THREE,g=new T.Group(),a=new T.Mesh(new T.SphereGeometry(1),new T.MeshBasicMaterial()),b=new T.Mesh(new T.SphereGeometry(5),a.material);a.add(b);g.add(a);const i=c.info182(g);assert(i.ok&&i.m.find(w=>w[0]===a)[1]===0&&i.m.find(w=>w[0]===b)[1]>4.9);
 const h=new T.Group();h.add(new T.PointLight(),b.clone());assert(!c.info182(h).ok);const k=new T.Group(),m=b.clone();m.material=new T.MeshBasicMaterial({depthTest:false});k.add(m);assert(!c.info182(k).ok);
 g.visible=b.visible=false;c.SP182.hid.push(g);c.SP182.parts.push(b);c.free182();assert(g.visible&&b.visible&&!c.SP182.hid.length&&!c.SP182.parts.length)}
/* baked sky: phones in cities only, darker in a lane than in the open */
{const U={bld:[{x0:0,y0:0,x1:300,y1:300,fl:4},{x0:360,y0:0,x1:660,y1:300,fl:4}]};assert.equal(c.bake182(U,2,true),null);assert.equal(c.bake182(U,1,false),null);const f=c.bake182(U,1,true),lane=f([330,0,150],[0,1,0]),open=f([1500,0,1500],[0,1,0]),hi=f([300,580,150],[1,0,0]),lo=f([300,20,150],[1,0,0]);assert(lane<open-.08&&lo<hi&&open<=1.03&&lane>=.66,[lane,open,lo,hi].join())}
assert(c.SKY182.test('fac_brick')&&!c.SKY182.test('letter99')&&!c.SKY182.test('neon')&&!c.SKY182.test('win'));
/* records are reused, and keep their own values inside one picture */
{const a=c.rec182(1,2,3,'x'),b=c.rec182(4,5,6,'y',.5);assert(a!==b&&a[4]===1&&b[4]===.5);c.PT182.n=0;assert(c.rec182(7,8,9,'z')===a&&a[0]===7&&a[4]===1)}
/* echo: fades out, no click at the end, silent on phones and outside the cities */
{let s=5;const d=c.echo182(8000,()=>(s=s*16807%2147483647)/2147483647),e=(a,b)=>{let x=0;for(let i=a;i<b;i++)x+=d[0][i]**2;return x/(b-a)};assert(d[0].every(Number.isFinite)&&Math.max(...d[0].map(Math.abs))<=1);assert(e(200,1500)>20*e(5500,7500)&&Math.abs(d[0][d[0].length-1])<1e-3);assert(c.wet182({city:1},false)>0&&c.wet182({},false)===0&&c.wet182(null)===0);c.MOB=true;assert.equal(c.wet182({city:1}),0)}
/* trim sheet: every face points outwards, inside its own strip */
for(const k of['frame','trim'])for(const z of[[0,0,0,60,8,4],[0,0,0,5,90,4],[0,0,0,4,8,60]]){let n=0;c.strip182((key,a,b,C,d,nn,...uv)=>{n++;assert.equal(key,'sheet182');const u=new THREE.Vector3(...b).sub(new THREE.Vector3(...a)),v=new THREE.Vector3(...C).sub(new THREE.Vector3(...a));assert(u.cross(v).dot(new THREE.Vector3(...nn))>0,k+z+nn);for(const t of uv)assert(k==='frame'?t[1]>.75:t[1]>.5&&t[1]<.75)},k,...z);assert.equal(n,5)}
/* packed models: same counts, unpacked numbers inside the announced box, weights add up */
{const f=require('./unpack182.js')(null);let n=0;for(const k of fs.readdirSync(path.join(root,'assets')).filter(f=>/^m_.*\.json$/.test(f))){const d=JSON.parse(R('assets/'+k));if(!d.extras||!d.extras.q182)continue;n++;const u=f.unpack182(d);for(const m of d.meshes)for(const p of m.primitives)for(const r in p.attributes){const a=u.json.accessors[p.attributes[r]],v=u.json.bufferViews[a.bufferView],N={VEC2:2,VEC3:3,VEC4:4}[a.type];if(a.componentType!==5126||v.byteStride)continue;const F=new Float32Array(u.bin.buffer,v.byteOffset+(a.byteOffset||0),a.count*N);
  if(r==='POSITION')for(let i=0;i<F.length;i+=97)assert(F[i]>=a.min[i%3]-1e-3*(1+Math.abs(a.min[i%3]))&&F[i]<=a.max[i%3]+1e-3*(1+Math.abs(a.max[i%3])),k);if(r==='WEIGHTS_0')for(let i=0;i<F.length;i+=396)assert(Math.abs(F[i]+F[i+1]+F[i+2]+F[i+3]-1)<1e-5,k)}
  const g=new DataView(f.glb182(u));assert(g.getUint32(0,true)===0x46546C67&&g.getUint32(8,true)===g.byteLength)}assert(n>=40,'packed '+n);assert.equal(f.unpack182({}),null)}
/* hooks, and no function that nobody calls */
for(const[p,t]of[['38-',"guard('speed182'"],['38-','show182();V3.comp.render()'],['38-',"finally{if(typeof free182==='function')free182();"],['66-','PT182.n=0'],['33-','strip182(quad'],['47-','loader182(THREE);return'],['06-','room182(this']])assert(S(p).includes(t),p+t);
{const all=[...fs.readdirSync(dir).map(f=>R('src/sections/'+f)),R('src/game.js'),R('src/index.template.html')],cnt=new Map();for(const s of all)for(const m of s.matchAll(/[A-Za-z_$][\w$]*/g))cnt.set(m[0],(cnt.get(m[0])||0)+1);const dead=[];for(const s of all)for(const m of s.matchAll(/^(?:async )?function ([\w$]+)\(/gm))if(cnt.get(m[1])===1&&m[1]!=='tracerLength572')dead.push(m[1]);assert.deepEqual(dead,[])}
console.log('PASS 182 occlusion, parts, baked sky, pooling, echo, trim sheet, packed models, no dead functions');
