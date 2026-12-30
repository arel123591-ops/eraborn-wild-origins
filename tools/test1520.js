// 152.0 cars and path-traced light: bodies are closed and sit on their footprint, sheets and hooks are wired, the tracer agrees with cases that can be worked out by hand.
const fs=require('fs'),assert=require('assert'),D=__dirname+'/../src/sections/',S=f=>fs.readFileSync(D+fs.readdirSync(D).find(x=>x.startsWith(f)),'utf8');
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const THREE=require('../assets/vendor/three/three.min.js'),car=S('99-'),pt=S('100-');
const C=new Function('THREE','clamp','lerp','TAU','mulberry','window',car+';return{KIND152,body152,wheel152,curve152,FLEET152,PAINT152,SW152}')(THREE,clamp,lerp,TAU,mulberry,{});
for(const[k,K]of Object.entries(C.KIND152))for(const q of[0,1,2]){const g=C.body152(k,q),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,b=new THREE.Box3().setFromBufferAttribute(p);
 for(const a of[p,n,u])for(const v of a.array)assert(Number.isFinite(v),k+' finite');for(const v of u.array)assert(v>=-.001&&v<=1.001,k+' uv');
 assert(b.min.x>-122&&b.max.x<122&&b.min.z>-49&&b.max.z<49,k+' stays on the 200 x 84 footprint: '+JSON.stringify(b));assert(b.min.y>0&&b.max.y<92,k+' height');
 for(let i=0;i<n.count;i++)assert(Math.abs(Math.hypot(n.getX(i),n.getY(i),n.getZ(i))-1)<.02,k+' normal');
 /* every shell panel faces away from the inside of the car */
 let good=0,all=0;const ix=g.index.array,R=g.attributes.aR152;for(let i=0;i<ix.length;i+=3){if(R.getX(ix[i])>2)continue;const A=[0,1,2].map(j=>new THREE.Vector3().fromBufferAttribute(p,ix[i+j])),N=A[1].clone().sub(A[0]).cross(A[2].clone().sub(A[0]));if(N.length()<1e-3)continue;const c=A[0].clone().add(A[1]).add(A[2]).divideScalar(3);all++;if(N.dot(c.sub(new THREE.Vector3(clamp(c.x,-60,60),30,0)))>0)good++}assert(good/all>.96,k+' panels face outward '+good/all);
 const tri=ix.length/3;assert(q===0?tri<1800:tri<9000,k+' triangles '+tri);C.wheel152(k,q)}
for(const f of Object.values(C.FLEET152))for(const k of f)assert(C.KIND152[k]);for(const K of Object.values(C.KIND152)){let y=-1e9;for(let x=K.roof[0][0];x<K.roof[2][0];x+=1){const h=C.curve152(K.roof,x);assert(h>=y-1e-6,'roof never dips');y=h}}
/* hooks */
assert(/parked152\(g,sc,c,st\)/.test(S('93-')));assert(/traffic152\(g,sc,s,cheap,b,part\)/.test(S('68-')));assert(/wreck152\(mt\)/.test(S('33-')));for(const f of['92-','33-'])assert(/mir152\(1\)/.test(S(f))&&/mir152\(0\)/.test(S(f)),'mirror may not read itself');
assert(/delete q\.userData\.depth7/.test(car),'traffic stays out of the depth pass');assert(/car152_t_|car152_'\+k/.test(car));assert(!/^const [^=]*=new THREE/m.test(car+pt),'nothing at top level needs three.js');
/* the tracer */
const P=new Function('THREE','clamp','lerp','TAU','mulberry','window','U_T','U_CEIL','U_FL','v3c','performance',pt+';return{boxes152,hit152,H152,start152,step152,pack152,budget152,PT152_LIST,path152}')(THREE,clamp,lerp,TAU,mulberry,{},14,140,150,h=>new THREE.Color(h),performance);
const B=[[10,0,-50,20,100,50,.5,.5,.5]];assert(P.hit152(B,0,20,0,1,0,0));assert(Math.abs(P.H152.t-10)<1e-9&&P.H152.ax===0&&P.H152.sg===-1);assert(!P.hit152(B,0,20,0,-1,0,0));assert(P.hit152([],0,10,0,0,-1,0)&&P.H152.b===-2&&P.H152.t===10);assert(P.hit152(B,0,20,0,1,0,0,true)&&!P.hit152(B,0,120,0,1,0,0,true));
const lv=(bld,o)=>{const g={m:{seed:5},L:{w:600,h:600,urb:{st:{},bld}}},J=P.start152(g,{cell:60,rays:64},[0,1,0],o.sun,o.sky,[.5,.5,.5]);while(!P.step152(J,50));return J},at=(J,x,z,y=0)=>{const i=(Math.round((x-J.x0)/J.c)+J.nx*(y+J.ny*Math.round((z-J.z0)/J.c)))*4;return[...J.v.slice(i,i+4)]};
/* open field: full sky; half of all directions meet lit ground: .5 * albedo .5 * sun 2 = .5 */
const O=at(lv([],{sun:[2,2,2],sky:[0,0,0]}),300,300);assert(O[3]===1);assert(Math.abs(O[0]-.5)<.02,'open ground bounce '+O[0]);
/* furnace: white sky, no sun: ground returns albedo * sky */
const F=at(lv([],{sun:[0,0,0],sky:[1,1,1]}),300,300);assert(F[0]>.2&&F[0]<=.26,'sky bounce '+F[0]);
/* a narrow lane sees less sky than a square, and its brick walls throw back red light */
const wall=x=>({x0:x,x1:x+150,y0:0,y1:600,fl:4,fac:'brick'}),L=lv([wall(100),wall(340)],{sun:[2,2,2],sky:[1,1,1]}),a=at(L,300,300);assert(a[3]>.02&&a[3]<.6,'lane sky '+a[3]);assert(a[0]>a[2]*1.02,'brick tint');assert(at(L,180,300)[3]===-1,'inside a house');const pk=P.pack152(L);assert(pk.length===L.v.length);
assert.equal(P.budget152(3,true),null);assert.equal(P.budget152(1,false),null);assert(/path152:true/.test(S('05-')));assert(/PTUSE152\('vW70'/.test(S('94-')));assert(P.PT152_LIST[0][0]==='path152');
console.log('PASS 152.0 cars',Object.keys(C.KIND152).length,'kinds, path-traced light');
