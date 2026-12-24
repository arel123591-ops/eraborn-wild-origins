// Build locally when remote geometry is unavailable. One triangle batch per relic.
const fs=require('fs'),T=require('../assets/vendor/three/three.min.js'),dir='assets/era38/';
const gold=0xd59b51,dark=0x242435,blue=0x2cd9cd,stone=0xd8b784,red=0x954337;
let p=[],n=[],c=[];
function add(g,col,x=0,y=0,z=0,a=0){
 if(g.index)g=g.toNonIndexed();g.rotateZ(a);g.translate(x,y,z);
 const v=g.attributes;p.push(...v.position.array);n.push(...v.normal.array);
 if(v.color)c.push(...v.color.array);else{const q=new T.Color(col).convertSRGBToLinear();for(let i=0;i<v.position.count;i++)c.push(q.r,q.g,q.b)}
}
const box=(col,x,y,z,w,h,d,a)=>add(new T.BoxGeometry(w,h,d),col,x,y,z,a),
 ring=(col,x,y,z,r,t)=>add(new T.TorusGeometry(r,t,8,40),col,x,y,z),
 disc=(col,x,y,z,r,d)=>add(new T.CylinderGeometry(r,r,d,36).rotateX(Math.PI/2),col,x,y,z);
function write(name){
 const f=name+'.glb',data=Buffer.from(new Float32Array([...p,...n,...c]).buffer);
 const q=new T.Box3().setFromArray(p),l=p.length*4;
 const gl={asset:{version:'2.0',generator:'ERABORN local'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,NORMAL:1,COLOR_0:2},material:0}]}],materials:[{pbrMetallicRoughness:{metallicFactor:.25,roughnessFactor:.58}}],buffers:[{byteLength:data.length}],bufferViews:[0,1,2].map(i=>({buffer:0,byteOffset:i*l,byteLength:l})),accessors:[0,1,2].map(i=>({bufferView:i,componentType:5126,count:p.length/3,type:'VEC3'}))};
 Object.assign(gl.accessors[0],{min:q.min.toArray(),max:q.max.toArray()});
 let s=JSON.stringify(gl);while(s.length%4)s+=' ';
 const words=(...a)=>Buffer.from(new Uint32Array(a).buffer);
 if(!fs.existsSync('production/results/'+f))fs.writeFileSync(dir+f,Buffer.concat([words(0x46546c67,2,28+s.length+data.length,s.length,0x4e4f534a),Buffer.from(s),words(data.length,0x004e4942),data]));
 p=[];n=[];c=[];
}
const bag=new Function('THREE',fs.readFileSync('src/sections/64-archive70.js','utf8').split('function archive70Release')[0]+';return archive70Model(THREE)')(T);
bag.children.forEach(m=>add(m.geometry));write('bag');
for(let i=0;i<6;i++)add(new T.CylinderGeometry(.85-i*.025,.87-i*.025,.985,24),i%2?stone:0xc7a276,0,i);
for(const s of [-1,1]){
 box(stone,0,2.5+s*3.4,0,2.4,.35,2.4);
 for(let i=0;i<3;i++)add(new T.CylinderGeometry(.92+.08*i,.9+.08*i,.15,24),i===1?gold:stone,0,2.5+s*(3+i*.13))
}
write('column');
for(const s of [-1,1]){
 add(new T.CylinderGeometry(1,1.4,6,4).rotateY(Math.PI/4),stone,3*s);
 for(let i=-2;i<=2;i++){box(red,3*s,i,.89,.51,.51,.12,.785);disc(gold,3*s,i,1,.15,.1)}
 for(let i=0;i<7;i++)box(i%2?gold:blue,s*(.68+i*.31),2.52+i*.05,1,.28,.65-.06*i,.14,-s*.21)
}
box(stone,0,2.7,0,7.7,1,1.8);box(gold,0,3.29,0,8,.22,2);disc(red,0,2.66,1,.56,.25);ring(gold,0,2.66,1.13,.52,.07);write('gate');
for(const side of [-1,1]){
 box(0x503323,0,side*2.85,-.18,1.88,2.52,.32);
 for(let i=0;i<5;i++)for(const e of [-1,1])box(stone,e*.76,side*(2.23+.37*i),0,.055,.18,.04);
 disc(gold,side*1.9,.85,0,.27,.45)
}
disc(gold,0,0,0,2,.55);disc(dark,0,0,.3,1.84,.1);ring(gold,0,0,.36,1.87,.1);ring(blue,0,0,.38,1.44,.03);
for(let i=0;i<60;i++){let a=i*Math.PI/30;box(i%5?stone:gold,1.64*Math.sin(a),1.64*Math.cos(a),.4,.05,i%5?.1:.3,.06,-a)}
box(gold,.49,.49,.46,.11,1.47,.1,-.785);box(blue,-.32,.27,.52,.1,.93,.1,.87);disc(gold,0,0,.6,.16,.1);ring(gold,0,2.21,0,.38,.09);write('watch');
ring(gold,0,2,0,1,.22);box(gold,0,-.68,0,.32,3.6,.35);box(gold,0,2,0,1,1,.28,.785);disc(red,0,2,.2,.5,.18);
for(const s of [-1,1]){
 box(gold,0,2,.32,.064,.83,.07,s*.62);box(gold,0,2+s*.35,.32,.55,.06,.07);
 for(let i=0;i<4;i++){const a=i*.45-.6;box(gold,s*1.23*Math.cos(a),1.94+1.23*Math.sin(a),.09,.19,.45,.15,s*(a-.6))}
}
for(let i=0;i<3;i++)box(gold,.39,-2.32+i*.41,0,i===1?.5:1,.23,.34);write('key');
add(new T.SphereGeometry(1,24,14).scale(1,1.38,.62),gold);
for(const s of [-1,1]){
 add(new T.SphereGeometry(1,24,16).scale(.49,1,.54),0x157577,s*.49,-.31,.25,-s*.14);
 for(let i=-1;i<=1;i++){box(gold,s*1.2,i*.74,0,.99,.13,.19,s*i*.58);box(gold,s*1.66,i*.94,0,.12,.55,.15,s*.3)}
}
disc(dark,0,1,.38,.51,.3);disc(blue,0,1,.58,.32,.16);write('scarab');
box(dark,-1,-1,0,.86,2.3,.63,-.32);box(gold,0,.21,0,3.7,.95,.75);
box(dark,.24,.27,.39,2.5,.64,.08);box(blue,.24,.27,.45,1.9,.38,.12);
for(const x of [-.68,1.14])box(gold,x,.27,.52,.14,.6,.12);
disc(dark,-1.39,.19,.39,.5,.12);ring(gold,-1.39,.19,.51,.36,.055);
box(dark,2.03,.24,0,.52,.66,.65);box(blue,2.34,.24,0,.12,.5,.52);
ring(gold,-.08,-.48,0,.46,.08);
for(let i=0;i<4;i++)box(red,-.94-.1*i,-.85-i*.28,.32,.68,.09,.05,-.32);
write('darts');
for(const bow of [false,true]){
 box(dark,0,0,0,4,.82,.64);box(red,-2.44,-.21,0,1.6,.78,.56,.2);box(dark,-1,-.79,0,.48,1.1,.46,-.28);
 box(gold,.8,0,.34,2,.27,.08);box(dark,2.6,.1,0,2,.34,.31);
 for(let i=0;i<5;i++)box(bow?blue:0xff9b27,i*.3,0,.4,.12,.13,.08);
 if(bow){for(const s of [-1,1]){
 box(gold,1.54,s*1.35,0,.21,3,.33,s*.44);box(stone,.02,s*1.35,0,.035,3.3,.05,-s*.57)
 }}else{box(dark,.62,-.85,0,.65,1.1,.45,.22);box(gold,-.44,.6,0,1.46,.34,.4);box(dark,3.36,.1,0,.48,.51,.47)}
 write(bow?'crossbow':'carbine')
}
fs.writeFileSync(dir+'files.js','const FILES380='+JSON.stringify(fs.readdirSync(dir).filter(x=>/\.(glb|mp4)$/.test(x)))+';\n')
