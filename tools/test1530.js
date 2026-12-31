// 153.0 motion: a planted foot stands still, falls stay finite, above the ground and come to rest, hooks are wired.
const fs=require('fs'),assert=require('assert'),D=__dirname+'/../src/sections/',S=f=>fs.readFileSync(D+fs.readdirSync(D).find(x=>x.startsWith(f)),'utf8');
const THREE=require('../assets/vendor/three/three.min.js'),src=S('101-'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
const g={t:0,L:{decks:[]},P:{x:-200,y:0},v3:1},V3={corpses:[]},win={__QA:1},st={wall:null};
const M=new Function('THREE','clamp','TAU','G','V3','window','S','PERF70','reduceMotion','MOB','I','deckFloor','pHit','gfxLevel','corpseFade','reportErr','v3Loft','v3c','v3S','_hik','hikArm','motion67Stride','DV',src+';return Object.assign(window.__MOVE153,{sheet153,depth153,crowdPose153})')
 (THREE,clamp,TAU,g,V3,win,{set:{}},{},false,false,{},()=>0,(q,x,y)=>!!(st.wall&&x>st.wall),()=>3,()=>{},(a,e)=>{throw e},null,null,null,{},()=>{},()=>60,{});
/* steps */
const o=[0,0,0,0];
for(const leg of[24,27])for(const run of[0,.5,1])for(const stride of[14,30,60,95]){let lo=1e9,hi=-1e9,last=null;
 for(let i=0;i<=400;i++){const f=i/400*.99999;M.step153(f,stride,leg,run,o);assert(o.every(Number.isFinite));assert(o[1]>=-1e-9&&o[1]<leg*.75,'foot height '+o[1]);
  if(f<o[3]){const w=o[0]+stride*f;lo=Math.min(lo,w);hi=Math.max(hi,w)}
  if(last)assert(Math.abs(o[0]-last[0])<stride*.03+.4&&Math.abs(o[1]-last[1])<1.2,'no jump');last=[...o]}
 assert(hi-lo<1e-9,'the carrying foot does not slide');M.step153(0,stride,leg,run,o);const a=o[0];M.step153(.999999,stride,leg,run,o);assert(Math.abs(a-o[0])<.01,'the stride closes')}
/* falls: a plain figure with the joints the game's soldiers have */
function man(){const T=THREE,O=()=>new T.Object3D(),o=O(),h=O();o.add(h);o.userData={hum:h,mo:{vx:0,vz:0}};const at=(p,x,y,z)=>{const n=O();n.position.set(x,y,z);p.add(n);return n};
 const pelvis=at(h,0,27,0),torso=at(h,0,29,0),chest=at(torso,0,0,0),neck=at(chest,0,17,0),head=at(neck,0,3,0),limb=(r,y,z,a,b)=>{const u=at(r,0,y,z),m=at(u,0,-a,0);m.position.x=.3;return[u,m,at(m,-.3,-b,0)]};
 h.userData={s:1,hy:27,ty:29,pelvis,torso,chest,neck,head,arms:[limb(chest,15,-7,11,10),limb(chest,15,7,11,10)],legs:[limb(pelvis,0,-3,12,12),limb(pelvis,0,3,12,12)]};return o}
const zones={};
for(const[name,hit]of Object.entries({chest:[1,0,2,false,40],head:[1,0,3,true,52],legs:[1,0,2,false,8],hard:[0,1,9,false,40],blast:[60,0,3,false],none:null}))for(let n=0;n<8;n++){
 const e={x:0,y:0},c={o:man(),t:0,k:e};if(hit)M.hit153(g,e,...hit);const f=M.fallStart153(c,g);assert(f,name);zones[name]=f.zone;let top=0;
 for(let i=0;i<240&&!f.done;i++){M.fallTick153(f,1/60,g);M.fallPose153(c,f);for(let j=0;j<15;j++){assert(Number.isFinite(f.p[j*3]));assert(f.p[j*3+1]>=0,'above the ground');top=Math.max(top,f.p[j*3+1])}
  c.o.traverse(q=>assert(q.matrixWorld.elements.every(Number.isFinite)))}
 assert(f.done&&!f.bad,name+' comes to rest');assert(f.p[4]<22&&f.p[7]<24,name+' lies down: '+f.p[4].toFixed(1)+' '+f.p[7].toFixed(1));const far=Math.hypot(f.p[0],f.p[2]);assert(far<130,name+' stays near: '+far);assert(top<95,name+' height '+top);
 for(const[a,b,d,k]of f.links)if(k===1)assert(Math.abs(Math.hypot(f.p[a*3]-f.p[b*3],f.p[a*3+1]-f.p[b*3+1],f.p[a*3+2]-f.p[b*3+2])-d)<d*.2+.6,'limbs keep their length')}
assert.deepEqual([zones.chest,zones.head,zones.legs,zones.blast],['chest','head','legs','blast']);
/* a shot pushes the body along its line, a wall stops it */
{let sum=0;for(let n=0;n<12;n++){const e={x:0,y:0},c={o:man(),t:0,k:e};M.hit153(g,e,1,0,4,false,40);const f=M.fallStart153(c,g);for(let i=0;i<240;i++)M.fallTick153(f,1/60,g);sum+=f.p[3]}assert(sum/12>4,'falls away from the shot: '+sum/12)}
st.wall=20;for(let n=0;n<6;n++){const e={x:0,y:0},c={o:man(),t:0,k:e};M.hit153(g,e,20,0,3,false);const f=M.fallStart153(c,g);for(let i=0;i<240;i++)M.fallTick153(f,1/60,g);assert(f.p[0]<=21,'wall '+f.p[0])}st.wall=null;
{const o=man();o.userData.hum.userData.sold={hero:true};assert.equal(M.fallStart153({o,k:{x:0,y:0}},g),null,'heroes and bosses keep their own ending')}
/* ground sheet and depth */
{const sc=new THREE.Scene(),mk=(y,w)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w),new THREE.MeshStandardMaterial());m.rotation.x=-Math.PI/2;m.position.y=y;sc.add(m);return m},a=mk(0,2000),b=mk(.4,3000),c=mk(0,50);
 assert.equal(M.sheet153({L:{w:1500}},sc),0);assert.equal(M.sheet153({L:{w:1500,urb:{st:{paved:1}}}},sc),1);assert(a.position.y<-1&&b.position.y===.4&&c.position.y===0)}
/* hooks */
const v=S('30-3d');for(const h of['depth153(r)','sheet153(g,sc)','plant153','fall153(','ank153'])assert(v.includes(h),h);assert(S('68-').includes('crowd153(g,sc)'));assert(S('76-').includes('hit153('));assert(S('38-').includes('V3.corpses.push({o,t:0,k})'));
assert(!/^const [^=]*=new THREE/m.test(src));console.log('PASS 153.0 planted steps, physical falls (48 bodies), walls, ground sheet, hooks');
