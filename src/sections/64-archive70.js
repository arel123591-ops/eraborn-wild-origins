// Shared static geometry. One batch each for hide, hardware and stationery.
function archive70Model(T){
 const root=new T.Group(),bins=[0,1,2].map(()=>({p:[],n:[],c:[],uv:[]}));
 function add(g,i,col,x,y,z,a=0){
  g.rotateZ(a);g.translate(x,y,z);
  const b=bins[i],v=g.attributes,c=new T.Color(col).convertSRGBToLinear();
  for(let j=0;j<(g.index||v.position).count;j++){
   const k=g.index?g.index.getX(j):j;
   for(const [attr,out] of [[v.position,b.p],[v.normal,b.n],[v.uv,b.uv]])for(let l=0;l<attr.itemSize;l++)out.push(attr.array[k*attr.itemSize+l]);
   b.c.push(c.r,c.g,c.b)
  }
  g.dispose()
 }
 function box(i,col,x,y,z,w,h,d,r=0,a=0){
  const n=r?3:1,g=new T.BoxGeometry(w,h,d,n,n,n);
  if(r){
   const p=g.attributes.position,q=g.attributes.normal,v=new T.Vector3(),u=v.clone(),hi=new T.Vector3(w/2-r,h/2-r,d/2-r),lo=hi.clone().negate();
   for(let k=0;k<p.count;k++){
    v.fromBufferAttribute(p,k);u.copy(v).clamp(lo,hi);v.sub(u).normalize();q.setXYZ(k,v.x,v.y,v.z);u.addScaledVector(v,r);p.setXYZ(k,u.x,u.y,u.z)
   }
  }
  add(g,i,col,x,y,z,a)
 }
 const black=0x18191d,edge=0x29282a,gold=0xd49b4e;
 box(0,black,0,0,0,42,26,11,1.45);
 box(0,0x101013,0,12.75,0,39,.55,7);
 box(0,edge,0,6,5.4,41,13,1.6,.72);
 box(0,black,0,6.5,6.1,40,11.7,.9,.44);
 const path=new T.CatmullRomCurve3([[-9,13],[-8,20],[-5,21],[5,21],[8,20],[9,13]].map(([x,y])=>new T.Vector3(x,y,-3)));
 add(new T.TubeGeometry(path,18,1.15,8,false),0,black,0,0,0);
 for(const s of [-1,1]){
  box(1,gold,s*9,13,-3,4,2,3,.45);
  box(0,edge,s*13,0,6.54,4,25.4,1,.42);
  box(1,gold,s*13,0,7.1,5.3,5,.9,.38);
  box(1,0x49311d,s*13,0,7.6,3.8,3.4,.3);
  box(1,0xf0bd74,s*13,.4,7.92,2.35,3.95,.5,.2);
  box(1,gold,s*18,-11,5.45,5.4,3.6,.8,.35);
  for(let k=-10;k<11;k+=1.6)box(2,0xad9065,s*14.45,k,7.08,.14,.82,.1);
 }
 for(let j=-10;j<=10;j++)box(2,0xa68658,j,1.33,6.59,.59,.12,.08);
 box(1,gold,0,6.4,6.7,7,3,.5,.22);
 box(1,0x231912,0,6.4,7,5.9,2.1,.2);
 for(const side of [-1,1]){box(1,gold,0,6.4+side*.78,7.16,2.25,.19,.2);box(1,gold,0,6.4,7.16,.21,2.36,.2,0,side*.85)}
 box(2,0xb2905f,7,15,0,18,13,.35,0,-.22);
 box(2,0xf9e9c5,6,16,.55,16,13,.25,0,-.13);
 box(2,0xe4c78c,-6,15,1,19,12,.25,0,.16);
 box(2,0xffedc7,-5,15,1.4,18,11,.25,0,.12);
 for(let i=0;i<4;i++)box(2,0x82603d,-8+i*.1,18.3-i,1.61,i===0?6:8,.25,.1,0,.12);
 add(new T.CylinderGeometry(2,2,.45,16).rotateX(Math.PI/2),2,0x9f2018,.5,17,1.9);
 add(new T.TorusGeometry(1.5,.14,5,16),2,0xde5936,.5,17,2.15);
 bins.forEach((b,i)=>{
  const g=new T.BufferGeometry();
  for(const [name,arr,size] of [['position',b.p,3],['normal',b.n,3],['color',b.c,3],['uv',b.uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(arr,size));
  g.computeBoundingSphere();
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:[.53,.32,.84][i],metalness:i===1?.7:0});
  if(!i){
   const bytes=new Uint8Array(64*64);let seed=17;
   for(let j=0;j<bytes.length;j++){seed=Math.imul(seed,1664525)+1013904223|0;bytes[j]=seed>>>24}
   const tex=new T.DataTexture(bytes,64,64,T.LuminanceFormat);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(4,3);tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;m.bumpMap=tex;m.bumpScale=.035
  }
  const mesh=new T.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)
 });
 return root
}
function archive70Release(o){
 const fx=o.userData.fx;
 for(const a of [fx.beam,fx.ring,fx.mark,fx.glow,o.userData.lab,...fx.sparks]){a.material.dispose();if(!a.isSprite)a.geometry.dispose()}
 for(const other of V3.dyn.values())if(other.userData.archive70)return;
 if(V3.archive70)for(const m of V3.archive70.children){m.geometry.dispose();if(m.material.bumpMap)m.material.bumpMap.dispose();m.material.dispose()}
 V3.archive70=null
}
function archive70Icon(c){
 c.save();c.lineWidth=3;c.strokeStyle='#17161a';c.strokeRect(-6,-15,12,7);
 c.fillStyle='#efd39a';c.fillRect(-12,-14,19,8);c.fillStyle='#fff4da';c.fillRect(-3,-16,13,10);
 c.fillStyle='#ae2c21';c.fillRect(1,-14,3,3);
 c.fillStyle='#101116';c.fillRect(-16,-9,32,20);c.fillStyle='#38383b';c.fillRect(-15,-8,30,8);
 c.strokeStyle='#b28f5b';c.lineWidth=1;c.strokeRect(-16,-9,32,20);
 for(const x of [-10,10]){c.fillStyle='#171617';c.fillRect(x-2,-8,4,18);c.fillStyle='#ffcf78';c.fillRect(x-2,-2,4,5)}
 c.restore()
}
