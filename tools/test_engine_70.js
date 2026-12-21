const fs=require('fs'),assert=require('assert'),vm=require('vm'),T=require('../assets/vendor/three/three.min.js');
const links=[],c={URLSearchParams,location:{search:''},window:{},document:{head:{appendChild:x=>links.push(x)},createElement:()=>({})},navigator:{connection:{saveData:true}},S:{set:{}},V3:{dyn:new Map()}};
for(const f of ['graphics/engine-loader','sections/63-engine70','sections/64-archive70'])vm.runInNewContext(fs.readFileSync('src/'+f+'.js','utf8'),c);
c.engine70Preload();assert.equal(links.length,0);c.navigator.connection.saveData=false;c.engine70Preload();c.engine70Preload();assert.equal(links.length,10);
for(const x of links)assert(fs.existsSync(x.href)&&x.integrity.startsWith('sha384-'));
for(const hz of [30,60]){
 const g={},t=1/hz,run=(n,dt)=>{let v;while(n--)v=c.perf70Sample(g,dt,t,false);return v};
 assert.equal(run(hz,t),t);assert(run(hz,t*2)>t*1.5);assert.equal(c.perf70Stats().missPct,100);assert(run(4*hz,t)<t*1.01);assert.equal(run(1,.5),t);assert.equal(c.perf70Stats().windows,0)
}
const a=c.V3.archive70=c.archive70Model(T),b=a.clone();assert.equal(a.children.length,3);
let count=0,freed=0;
a.children.forEach((m,i)=>{
 assert.equal(m.geometry,b.children[i].geometry);for(const v of Object.values(m.geometry.attributes))assert(v.array.every(Number.isFinite));
 count+=m.geometry.attributes.position.count/3;m.geometry.addEventListener('dispose',()=>freed++)
});assert(count<3000);
const obj=()=>({isSprite:true,material:new T.SpriteMaterial()});
const o={userData:{archive70:true,lab:obj(),fx:{ring:obj(),beam:obj(),mark:obj(),glow:obj(),sparks:[]}}};
c.V3.dyn.set(1,o);c.archive70Release(o);assert.equal(freed,0);c.V3.dyn.clear();c.archive70Release(o);assert.equal(freed,3);assert.equal(c.V3.archive70,null);
let rect=0;c.archive70Icon({save(){},restore(){},strokeRect(){},fillRect(){rect++}});assert(rect>=8);
console.log('PASS 7.0 preload gating and local paths, overload and recovery 30/60, shared r128 geometry and disposal, icon, triangles',count)
