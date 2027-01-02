/* ERABORN open world 189: coins and the garage. Coins come from races, parcels, stunts, shards and time capsules. Parts help outside races only, so race times stay comparable. */
const GARAGE={
 PAINT:[['Rust red','#a5301c',0],['Sand','#c8a468',60],['Night blue','#1d3a63',60],['Forest','#2f5a3c',60],['Bone white','#d9d2c0',80],['Coal','#1b1d20',80],['Signal orange','#d8611a',100],['Time violet','#5b3a86',150]],
 RIM:[['Brass','#8c7a52',0],['Steel','#a9adb0',50],['Black','#17181a',50],['Ruby','#8f1f2a',90]],
 UP:[['Engine','Faster, pulls harder',[120,260,450]],['Tyres','More grip on road and sand',[100,220,400]],['Boost tank','The boost lasts longer',[90,200,360]]],
 /* one whole number holds everything: paint 3 bits, rims 2, three parts 2 each, owned paints 8, owned rims 4, the gold of the last Explorer rank 1 */
 pack:s=>s.p|s.r<<3|s.u[0]<<5|s.u[1]<<7|s.u[2]<<9|s.op<<11|s.or<<19|(s.g?1<<23:0),
 open:n=>{n=Number.isInteger(n)&&n>0&&n<16777216?n:0;const s={p:n&7,r:n>>3&3,u:[n>>5&3,n>>7&3,n>>9&3],op:n>>11&255|1,or:n>>19&15|1,g:n>>23&1};if(!(s.op>>s.p&1))s.p=0;if(!(s.or>>s.r&1))s.r=0;return s},
 race:(medal,first)=>({Gold:120,Silver:80,Bronze:50}[medal]||20)+(first?40:0),stunt:w=>Math.min(60,Math.floor(w/100)),parcel:n=>12+Math.min(18,n*2)};
function makeGarage(X){
 const{T,body,wheels,P,say,OPT}=X,$=id=>document.getElementById(id),s=GARAGE.open(OPT.gar),M={s,coins:Math.min(99999,OPT.coin||0),on:false};
 /* the vertices that carry the factory colour are the ones that get painted */
 const find=(geo,hex)=>{const a=geo.attributes.color.array,c=new T.Color(hex).convertSRGBToLinear(),l=[];for(let i=0;i<a.length;i+=3)if(Math.abs(a[i]-c.r)+Math.abs(a[i+1]-c.g)+Math.abs(a[i+2]-c.b)<.004)l.push(i);return l},wg=wheels[0].w.geometry,vb=find(body.geometry,GARAGE.PAINT[0][1]),vr=find(wg,GARAGE.RIM[0][1]);
 const dye=(geo,l,hex)=>{const a=geo.attributes.color,c=new T.Color(hex).convertSRGBToLinear();for(const i of l){a.array[i]=c.r;a.array[i+1]=c.g;a.array[i+2]=c.b}a.needsUpdate=true};
 M.look=()=>{M.hex=s.g?'#e3a21c':GARAGE.PAINT[s.p][1];dye(body.geometry,vb,M.hex);dye(wg,vr,GARAGE.RIM[s.r][1])};M.n=[vb.length,vr.length];
 const k=i=>X.racing()||X.taken()?0:s.u[i];M.acc=()=>1+k(0)*.09;M.top=()=>1+k(0)*.045;M.grip=()=>1+k(1)*.07;M.tank=()=>1/(1+k(2)*.35);
 M.earn=n=>{n=Math.max(0,Math.round(n));if(!n)return;M.coins=Math.min(99999,M.coins+n);X.post('coin',M.coins);M.flash=n;M.ft=2.4};
 M.pay=n=>{if(M.coins<n)return false;M.coins-=n;X.post('coin',M.coins);return true};
 const buy=(own,price,set)=>{if(!own){if(M.coins<price){M.note=`You need ${price-M.coins} more coins.`;return draw()}M.coins-=price;X.post('coin',M.coins);X.hear('gate',P.x,P.z,1)}M.note='';set();M.look();X.post('gar',GARAGE.pack(s));draw()};
 const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function draw(){const was=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.g:null,sw=(l,cur,own,t)=>l.map(([n,hex,pr],i)=>`<button class="sw" data-g="${t}${i}" aria-pressed="${cur===i}"><i style="background:${hex}"></i><span>${esc(n)}<small>${cur===i?'On the buggy':own>>i&1?'Yours':pr+' coins'}</small></span></button>`).join('');
  $('gBody').innerHTML=`<p id="gCoin"><b>${M.coins}</b> coins<span role="status">${esc(M.note||'')}</span></p><section><h2>Paint</h2><div class="sws">${sw(GARAGE.PAINT,s.g?-1:s.p,s.op,'p')}${M.gold||s.g?`<button class="sw" data-g="z0" aria-pressed="${!!s.g}"><i style="background:#e3a21c"></i><span>Legend gold<small>${s.g?'On the buggy':'Explorer rank 10'}</small></span></button>`:''}</div></section><section><h2>Rims</h2><div class="sws">${sw(GARAGE.RIM,s.r,s.or,'r')}</div></section><section><h2>Parts</h2>${GARAGE.UP.map(([n,d,pr],i)=>`<div class="part"><div><b>${n}</b> ${'●'.repeat(s.u[i])}${'○'.repeat(3-s.u[i])}<small>${d}</small></div><button data-g="u${i}" ${s.u[i]>2?'disabled':''}>${s.u[i]>2?'Complete':pr[s.u[i]]+' coins'}</button></div>`).join('')}<p>Parts work outside races only, so your race times stay fair. Coins come from races, parcels, stunts, shards and time capsules.</p></section>`;
  if(was){const b=$('gBody').querySelector(`[data-g="${was}"]`);if(b)b.focus()}}
 $('gBody').onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.g[0],i=+b.dataset.g.slice(1);if(t==='z')buy(true,0,()=>{s.g=1});else if(t==='p')buy(s.op>>i&1,GARAGE.PAINT[i][2],()=>{s.p=i;s.g=0;s.op|=1<<i});else if(t==='r')buy(s.or>>i&1,GARAGE.RIM[i][2],()=>{s.r=i;s.or|=1<<i});else if(s.u[i]<3)buy(false,GARAGE.UP[i][2][s.u[i]],()=>{s.u[i]++})};
 M.show=v=>{M.on=v;$('garage').hidden=!v;if(v){M.note='';draw();$('gGo').focus()}};
 M.step=dt=>{if(M.ft>0)M.ft-=dt};M.hud=()=>{const e=$('coin'),t=M.coins?M.coins+' coins'+(M.ft>0?'  +'+M.flash:''):'';if(M.txt!==t){M.txt=t;e.textContent=t}};M.look();return M}
if(typeof module!=='undefined')module.exports={GARAGE};
