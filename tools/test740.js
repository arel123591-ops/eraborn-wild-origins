// 74.0: roads, rivers and places round the districts always solve, stay outside the playable area, and stay off in protected levels.
const fs=require('fs'),assert=require('assert'),S=__dirname+'/../src/sections/',a=fs.readFileSync(S+'96-horizon730.js','utf8'),b=fs.readFileSync(S+'97-settlements740.js','utf8');
const cut=(s,n)=>{const i=s.indexOf('function '+n+'(');assert(i>=0,n);let d=0,j=s.indexOf('{',s.indexOf(')',i));for(;j<s.length;j++){if(s[j]==='{')d++;if(s[j]==='}'&&!--d)break}return s.slice(i,j+1)};
assert(!/https?:\/\//.test(b));assert(b.split('\n').filter(l=>/window\.__/.test(l)).every(l=>l.startsWith('if(window.__QA)')),'QA hook is gated');
const o=b.indexOf('const OUT74='),K=new Function('TAU',b.match(/const SIDE74=[\s\S]*?\};/)[0]+b.slice(o,b.indexOf('})();',o)+5)+cut(a,'wfc73')+cut(a,'town73')+cut(b,'grid74')+cut(b,'plan74')+'return{SIDE74,OUT74,town73,grid74,plan74}')(Math.PI*2);
const mul=q=>()=>{q|=0;q=q+0x6D2B79F5|0;let t=Math.imul(q^q>>>15,1|q);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
assert(K.OUT74.length<=30);assert.deepEqual(Object.keys(K.SIDE74),['c1','c2','c3','c4','c5','c6','c7','c8']);const kinds=new Set(Object.values(K.SIDE74).flat());assert.deepEqual([...kinds].sort(),['city','town','village']);
const DX=[0,1,0,-1],DY=[-1,0,1,0];let n=0,rivers=0;
for(const id in K.SIDE74)for(const[nc,nr]of[[3,2],[3,3]])for(const ring of[6,9])for(let s=0;s<3;s++){const L={w:3000,h:2300,urb:{M0:60,BW:700,BH:640,ST:300,nc,nr}},t=K.town73(L),q=K.grid74(L,t,ring),R=K.plan74(q,K.SIDE74[id],mul(s*41+740));assert(R,id+' '+nc+'x'+nr+' '+s);
 for(let y=0;y<q.H;y++)for(let x=0;x<q.W;x++){const e=K.OUT74[R.M[y*q.W+x]];if(e.k==='river')rivers++;for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=q.W||Y>=q.H)continue;assert.equal(e.e[d],K.OUT74[R.M[Y*q.W+X]].e[(d+2)%4],'roads meet roads and rivers meet rivers')}
  /* nothing but the district itself inside the district */const cx=q.x0+(x+.5)*q.cx,cz=q.z0+(y+.5)*q.cz;if(cx>0&&cx<L.w&&cz>0&&cz<L.h)assert.equal(e.k,'town')}n++}
assert(rivers>0);const frame=cut(a,'horizon73Frame');assert(/want=!!\(p&&/.test(frame)&&/p=terr73\(g\)/.test(frame),'only districts');assert(/urban700\(g\)\?TERR73/.test(cut(a,'terr73')));
// grade: the split tone does not move the exposure by more than a hair; blur of fast things has a hard cap
const g=fs.readFileSync(S+'92-urban-fx700.js','utf8').match(/t7=D\.split.*?\?\[(-[^\]]*)\]:\[(-[^\]]*)\]/);for(const v of[g[1],g[2]]){const c=v.split(',').map(Number);assert(Math.abs(c[0]*.2126+c[1]*.7152+c[2]*.0722)<.004)}assert(/o\.length<4/.test(b));
console.log('PASS 74.0 settlements',n,'plans');
