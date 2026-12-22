// Cosmetic geometry is scoped to its parent and never registered as collision.
function arch104(B,x,z){
 const stone={col:'#c5ad88'},ivory={col:'#efe2c3'},gold={col:'#bb893f'};
 for(const side of [-1,1]){
  const front=z+side*128;
  for(let i=-12;i<=12;i++)B.box(12,13,12,x+i*24,457,front,ivory);
  for(const sign of [-1,1]){
   const px=x+sign*247;
   B.box(48,134,12,px,522,front-side*16,stone);
   B.box(36,119,12,px,530,front-side*11,ivory);
   B.box(19,19,7,px,580,front-side*3,{col:gold.col,rz:Math.PI/4});
   for(let i=0;i<5;i++)B.box(31,6,11,px,364+i*13,front-side*18,stone)
  }
  for(let i=0;i<15;i++){
   const a=(i+.5)*Math.PI/15;
   B.box(26,23,10,x+135*Math.cos(a),253.5+135*Math.sin(a),z+side*111,{center:true,rz:a-Math.PI/2,col:i%2?stone.col:ivory.col})
  }
 }
}
function lintel104(B,x,z){
 for(const side of [-1,1]){
  for(let i=0;i<6;i++)B.box(40,24,22,x+side*82,i*25,z-10,{col:i%2?'#bb9668':'#d7b989'});
  B.box(124,23,22,x+side*53,183,z-10,{center:true,rz:-side*.46,col:'#dcc59b'})
 }
 B.box(204,12,23,x,150,z-10,{col:'#ae8a62'})
}
// Dash contact samples the actual travelled segment, before portal relocation.
// One short stagger per dash. Never bypass cover or deal damage.
function dash108(g,x,y){
 const p=g.P;
 if(p.contact108||p.hp<=0||p.climb||p.z>8||g.demo||g.m.nofire||g.m.omr||g.fv||g.mini||g.snipe||g.inStealth||g.tf?.t>=0||g.winT>0||g.failT>0)return;
 const dx=p.x-x,dy=p.y-y,len=dx*dx+dy*dy;
 if(len<.01||len>10000)return;
 let target=null,best=Infinity;
 for(const e of g.en){
  if(e.type!=='trooper'||e.dead||e.hp<=0||e.friend||e.ally||e.stat||e.obj||e.boss||e.shieldUp||e.hull||e.intro>0||e.stun>0||e.z>8)continue;
  const forward=((e.x-x)*dx+(e.y-y)*dy)/len;
  if(forward<0||forward>=best)continue;
  const t=Math.min(1,forward),r=(p.r||18)+(e.r||16)+4;
  if((e.x-x-dx*t)**2+(e.y-y-dy*t)**2>r*r)continue;
  if(!losSee(g,e.x,e.y,p))continue;
  let closed=false;
  for(let j=1;j<6;j++)if(cageHit(e.x+(p.x-e.x)*j/6,e.y+(p.y-e.y)*j/6,3)||coverAt(g.L,e.x+(p.x-e.x)*j/6,e.y+(p.y-e.y)*j/6,3,22)){closed=true;break}
  if(!closed){best=forward;target=e}
 }
 if(!target)return;
 p.contact108=true;counter131(g,p,target);target.stun=.48;target.aggro=true;target.cd=Math.max(.35,target.cd||0);
 phys65Impulse(g,target,x,y,90);
 ring(g,target.x,target.y,36,'#91e6f5',.23);g.contact108=g.t+.48
}
// Project a nearby free point onto a surviving breakable cover face.
// A destroyed prop cancels the AI reservation on the next update.
function choose108(g,e,p,rock){
 const state=g.physics65;if(!state)return rock;
 let best=rock,score=rock?Math.hypot(e.x-rock.x,e.y-rock.y):340;
 for(const d of state.props){
  if(d.dead65||d.hp65<2||d.top<50)continue;
  const dx=d.x-p.x,dy=d.y-p.y,l=Math.hypot(dx,dy);if(l<145)continue;
  const a=dx*d.c+dy*d.s,b=dy*d.c-dx*d.s;
  const extent=Math.min(d.hw*l/Math.max(.001,Math.abs(a)),d.hd*l/Math.max(.001,Math.abs(b)));
  const r=e.r||16,k=(extent+r+8)/l,x=d.x+dx*k,y=d.y+dy*k;
  const dist=Math.hypot(e.x-x,e.y-y);
  if(dist>=score||x<r||x>g.L.w-r||y<r||y>g.L.h-r||solidHit(g.L,x,y,r))continue;
  if(g.en.some(o=>o!==e&&!o.dead&&o.ai==='cover'&&o.cov?.prop108===d))continue;
  score=dist;best={x,y,prop108:d}
 }
 return best
}
function cover108(g){
 const p=g.P;if(!g.v3||!p.crouchOn||p.peekT>0||!g.physics65||p.z>3)return '';
 for(const d of g.physics65.props){
  if(d.dead65)continue;
  const dx=p.x-d.x,dy=p.y-d.y;
  const a=Math.max(0,Math.abs(dx*d.c+dy*d.s)-d.hw),b=Math.max(0,Math.abs(dy*d.c-dx*d.s)-d.hd);
  if(a*a+b*b<38*38)return d.hp65<=2?'Cover damaged':'At cover'
 }
 return ''
}
if(window.__QA)window.__EXP110={cine62Event,cine62Snapshot,arch104,lintel104,dash108,choose108,cover108,v3ArchTitus,v3Batch,phys65FragmentStep,walk90,sky95};
