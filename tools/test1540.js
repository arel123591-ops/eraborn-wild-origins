// 154.0 displacement, skin, hair curves, live bounce light: geometry is sound, budgets and switches are wired, protected levels stay as they were.
const fs=require('fs'),assert=require('assert'),D=__dirname+'/../src/sections/',S=f=>fs.readFileSync(D+fs.readdirSync(D).find(x=>x.startsWith(f)),'utf8');
const THREE=require('../assets/vendor/three/three.min.js'),src=S('102-'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const st={city:null,level:3},V3={ready:true,scene:null,r:{capabilities:{isWebGL2:true}}},W={__QA:1},set={},slot={st:0,value:null},g={t:1,m:{},P:{},L:{}};
const M=new Function('THREE','clamp','lerp','mulberry','window','S','on70','V3','MOB','I','gfxLevel','fxCity690','pbr69Slot','PERF70','reportErr','crowdGeo153','G',src+';return Object.assign(window.__SURF154,{fx154Frame,FX154_LIST,SKIN154,GI154,person154})')
 (THREE,clamp,lerp,mulberry,W,{set},k=>set[k]!==false,V3,false,{},()=>st.level,()=>st.city,()=>slot,{},(a,e)=>{throw e},()=>({hair:new THREE.SphereGeometry(4,16,12),hair2:new THREE.SphereGeometry(5,16,12)}),g);
/* budgets: nothing on Low, no road sheet or live light on phones, never less on a higher level */
assert.deepEqual(M.budget154(0,false),{cells:0,hair:0,gi:0});let last=M.budget154(0,false);for(let l=1;l<6;l++){const b=M.budget154(l,false);for(const k in b)assert(b[k]>=last[k],k+' grows');last=b;const p=M.budget154(l,true);assert(p.cells===0&&p.gi===0&&p.hair<=.2)}
/* the fine road sheet: even number of cells, all points marked, camera shifts it in whole cells */
{const s=M.sheetGeo154(10,3),p=s.attributes.position;assert.equal(p.count,121);assert(s.attributes.aD154.array.every(v=>v===1));s.computeBoundingBox();assert.equal(s.boundingBox.max.x,15)}
{const sc=V3.scene=new THREE.Scene(),mat=new THREE.MeshStandardMaterial({map:new THREE.Texture()}),rd=new THREE.Mesh(new THREE.PlaneGeometry(4000,3000),mat),cam=new THREE.PerspectiveCamera();mat.map.repeat.set(8,6);rd.position.set(900,.4,700);sc.userData.road154=rd;cam.position.set(500,60,400);
 st.city=null;M.disp154Build(g,sc);M.fx154Frame(g,sc,cam);assert(!M.DISP154.mesh&&!mat.userData.disp154&&M.SKU154.value===0,'protected level: road and skin untouched');
 const flat=(y,w)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,w),new THREE.MeshStandardMaterial());q.rotation.x=-Math.PI/2;q.position.y=y;sc.add(q);return q},near=flat(.15,9000),deep=flat(-5,9000),small=flat(.2,50);
 st.city={};M.disp154Build(g,sc);assert(mat.userData.disp154);assert(near.material.userData.hole154&&!deep.material.userData.hole154&&!small.material.userData.hole154,'the hole goes through every sheet right under the road');M.fx154Frame(g,sc,cam);assert(!M.DISP154.mesh,'waits for the height picture');
 slot.st=2;const n=128,px=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++)px[(y*n+x)*4]=x<64?0:255;M.DISP154.px={n,d:px};
 M.fx154Frame(g,sc,cam);const d=M.DISP154;assert(d.mesh&&d.mesh.visible&&d.a.value>0);assert.equal(d.c.value.x%3,0);assert.equal(d.c.value.y%3,0);assert.equal(M.SKU154.value,1);
 let lo=0,hi=-9;for(let x=0;x<500;x+=7){const y=M.ground154(d.c.value.x+x-200,d.c.value.y);assert(y<=0&&y>=-d.a.value-1e-9,'only sinks');lo=Math.min(lo,y);hi=Math.max(hi,y)}assert(lo<-d.a.value*.95&&hi===0);assert.equal(M.ground154(d.c.value.x+d.h.value,d.c.value.y),0,'flat at the edge');
 assert(d.a.value<4.9,'the hidden ground sheet at -5 stays below');set.disp154=false;M.fx154Frame(g,sc,cam);assert(!d.mesh.visible&&d.a.value===0&&M.ground154(d.c.value.x,d.c.value.y)===0);delete set.disp154;st.level=2;M.fx154Frame(g,sc,cam);assert.equal(d.cells,110);st.level=3}
/* strands: finite, rooted on the surface, unit directions along it, bones copied from the skin */
{const s=new THREE.SphereGeometry(10,20,14),c=s.attributes.position.count,si=new Uint16Array(c*4),sw=new Float32Array(c*4);for(let i=0;i<c;i++){si[i*4]=i%5;sw[i*4]=1}s.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));s.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));
 const v=new THREE.Vector3(),G=M.strandGeo154(s,{n:400,seg:3,pick:p=>p.y>0?2:0,comb:()=>v.set(0,-1,0)}),a=G.attributes,ix=G.index.array;assert.equal(a.position.count,2800);assert.equal(ix.length,400*G.userData.tri);
 for(const k of Object.values(a))for(const x of k.array)assert(Number.isFinite(x));for(const i of ix)assert(i<2800);
 for(let i=0;i<2800;i+=7){const p=new THREE.Vector3().fromBufferAttribute(a.position,i),q=new THREE.Vector3().fromBufferAttribute(a.aC154,i);assert(p.length()>9.3&&p.length()<=10.001&&p.y>-2);assert(Math.abs(q.length()-1)<1e-4);assert(a.aS154.getZ(i)>0&&a.aS154.getZ(i)<2.6);assert.equal(a.skinWeight.getX(i),1)}
 assert.equal(M.strandGeo154(s,{n:9,pick:()=>0,comb:()=>v}),null,'nothing to grow on');for(const k of['hair','hair2'])assert(M.crowdHair154(k).index.count>1000)}
/* strands never show without the head they grow on */
{const sc=V3.scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(),on={visible:false},m=new THREE.InstancedMesh(M.crowdHair154('hair'),new THREE.MeshStandardMaterial(),6);m.userData.on=on;sc.add(m);M.HAIR154.all=[m];st.city={};g.walk90={list:[{x:0,y:0}]};M.fx154Frame(g,sc,cam);assert(!m.visible);on.visible=true;M.fx154Frame(g,sc,cam);assert(m.visible);st.city=null;M.fx154Frame(g,sc,cam);assert(!m.visible,'protected level')}
/* skin: with uSk154=0 the text reduces to the old formula */
assert(/mix\(1\.,mix\(\.62,1\.35,cv154\),uSk154\)/.test(M.SKIN154)&&/nl154=mix\(vec3\(nl70\),nl154,uSk154\)/.test(M.SKIN154)&&/-\.12\*uSk154/.test(M.SKIN154));
assert.equal(M.FOX154.on,true);/* Koko's HD file binds colour, relief and roughness pictures in the right order */
{const k=JSON.parse(fs.readFileSync(__dirname+'/../assets/era38/m_koko.json','utf8')).materials[0];assert.deepEqual([k.pbrMetallicRoughness.baseColorTexture.index,k.pbrMetallicRoughness.metallicRoughnessTexture.index,k.normalTexture.index],[1,2,0])}
/* a person reads the traced light once, also when the material already has it */
{const sh={fragmentShader:'uPt152',vertexShader:'',uniforms:{}};M.person154(sh);assert.equal(sh.fragmentShader,'uPt152')}
/* hooks and switches */
const n=S('94-');for(const h of['FX154_LIST','SKIN154','GI154','giWrap154(A)','person154(sh)','uSk154=SKU154'])assert(n.includes(h),h);assert(S('30-3d').includes('disp154Build(g,sc)')&&S('30-3d').includes('foxHair154(h)'));assert(S('33-').includes('road154=rd')&&S('33-').includes('a.d154.visible=true'));assert(S('92-').includes('hide(DISP154.mesh)'));assert(S('38-').includes('fx154Frame(g,sc,cam)'));assert(S('101-').includes('crowdHair154(k)')&&S('101-').includes('ground154(mx,mz)'));
for(const[k]of M.FX154_LIST)assert(new RegExp(k+':true').test(S('05-'))&&S('05-').includes(`'${k}'`),k);
assert(!/^const [^=\n]*=new THREE/m.test(src));console.log('PASS 154.0 displacement, skin, hair curves, live bounce light');
