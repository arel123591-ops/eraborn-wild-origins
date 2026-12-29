// 73.0: land, outskirts, rooms and jets stay inside the districts/cities; wave function collapse gives valid patterns; the baked land is sane.
const fs=require('fs'),assert=require('assert'),zlib=require('zlib'),R=__dirname+'/../',S=R+'src/sections/',src=fs.readFileSync(S+'96-horizon730.js','utf8');
const cut=n=>{const i=src.indexOf('function '+n+'(');assert(i>=0,n);let d=0,j=src.indexOf('{',i);for(;j<src.length;j++){if(src[j]==='{')d++;if(src[j]==='}'&&!--d)break}return src.slice(i,j+1)},line=n=>{const i=src.indexOf('const '+n+'=');assert(i>=0,n);return src.slice(i,src.indexOf('})();',i)+5)};
assert(!/https?:\/\//.test(src),'no external address');assert(src.split('\n').filter(l=>/window\.__/.test(l)).every(l=>l.startsWith('if(window.__QA)')),'QA hook is gated');
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const W=new Function(cut('wfc73')+line('OUT73')+line('ROOM73')+'return{wfc73,OUT73,ROOM73}')(),DX=[0,1,0,-1],DY=[-1,0,1,0];
const valid=(M,w,h,T)=>{for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let d=0;d<4;d++){const X=x+DX[d],Y=y+DY[d];if(X<0||Y<0||X>=w||Y>=h)continue;assert.equal(T[M[y*w+x]].e[d],T[M[Y*w+X]].e[(d+2)%4],'edges fit')}};
// rooms: furniture is whole and stands on the floor
let kinds=new Set;const floor=W.ROOM73.flatMap((t,i)=>t.e[2]==='f'?[i]:[]),up=W.ROOM73.flatMap((t,i)=>t.e[2]!=='f'?[i]:[]),top=up.filter(i=>W.ROOM73[i].e[0]==='a');
for(let s=0;s<200;s++){const M=W.wfc73(8,4,W.ROOM73,mul(s+1),(i,j)=>j===3?floor:j===0?top:up,20);assert(M,'room '+s);valid(M,8,4,W.ROOM73);M.forEach(k=>kinds.add(W.ROOM73[k].k))}assert.equal(kinds.size,W.ROOM73.length,'every piece is used');
// outskirts for the eight district sizes: solved, valid, every city gate continues as a road
const open=[];W.OUT73.forEach((t,i)=>{if(t.w>0)open.push(i)});const town=W.OUT73.findIndex(t=>t.k==='town'),gate=W.OUT73.findIndex(t=>t.k==='gate');
for(const[nc,nr]of[[3,2],[3,3]])for(let s=0;s<12;s++){const ring=s%2?8:5,nx=(nc+4)*4+1,nz=(nr+4)*4+1,w=nx+ring*2,h=nz+ring*2,fix=(i,j)=>{const a=i-ring,c=j-ring;if(a<0||c<0||a>=nx||c>=nz)return open;const N=c===0,Z=c===nz-1,E=a===nx-1,Q=a===0;if((N||Z)&&!(E||Q)&&a%8===4)return[gate+(N?0:2)];if((E||Q)&&!(N||Z)&&c%8===4)return[gate+(E?1:3)];return[town]};
 const t=Date.now(),M=W.wfc73(w,h,W.OUT73,mul(s*41+730),fix,10);assert(M,'outskirts '+nc+'x'+nr+' '+s);valid(M,w,h,W.OUT73);assert(Date.now()-t<3000)}
assert.equal(W.wfc73(2,1,[{e:'aaaa',w:1},{e:'abab',w:1}],mul(1),i=>i?[1]:[0],3),null,'an impossible pattern returns null');
// protected levels: no land, and every strength is zero
const gate73=new Function('urban700','TERR73',cut('terr73')+'return terr73');assert.equal(gate73(()=>false,{eu2:1})({m:{id:'eu2'}}),null);assert.deepEqual([...src.match(/const TERR73=\{[\s\S]*?\}\};/)[0].matchAll(/\n (\w+):\{/g)].map(m=>m[1]),['c1','c2','c3','c4','c5','c6','c7','c8']);
const fr=cut('horizon73Frame');for(const k of['ray','sky','cloud','room'])assert(new RegExp('H73\\.'+k+'\\.value=D&&').test(fr),k+' is zero outside the cities');assert(fr.indexOf('if(!D)return')<fr.indexOf('landBuild73'),'no land outside the cities');
for(const f of['SKY73','CLOUD73'])assert(/uSky73>\.01|uCl73/.test(src));assert(/if\(uCl73>\.01\)dust\*=/.test(fs.readFileSync(S+'92-urban-fx700.js','utf8')));
// baked land: 1024x1024, 8-bit RGB, varied, no runaway at the rim
const b=fs.readFileSync(R+'assets/terrain73.png');assert.equal(b.readUInt32BE(16),1024);assert.equal(b[25],2);let p=8,z=[];while(p<b.length){const n=b.readUInt32BE(p),t=b.toString('latin1',p+4,p+8);if(t==='IDAT')z.push(b.subarray(p+8,p+8+n));p+=12+n}const raw=zlib.inflateSync(Buffer.concat(z)),w=3073,H=[];for(let y=0;y<1024;y++){for(let k=1;k<w;k++)if(y&&raw[y*w]===2)raw[y*w+k]=(raw[y*w+k]+raw[(y-1)*w+k])&255;for(let x=0;x<1024;x+=4)H.push((raw[y*w+1+x*3]*256+raw[y*w+2+x*3])/65535)}
H.sort((a,b)=>a-b);const q=t=>H[Math.floor(t*(H.length-1))];assert(q(.05)<.2&&q(.5)>.15&&q(.5)<.5&&q(.95)>.45&&q(.95)<.85,'height spread');
// save defaults for the new switches
const save=fs.readFileSync(S+'05-save.js','utf8');for(const[,k]of src.match(/const FX73_LIST=[\s\S]*?;\n/)[0].matchAll(/\['(\w+)'/g))assert(save.includes(k+':true')&&save.includes("'"+k+"'"),k);
console.log('PASS 73.0 land, rooms and sky');
