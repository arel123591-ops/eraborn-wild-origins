/* ================= level generation ================= */
function genLevel(m){
 const rng=mulberry(m.seed),boss=m.kind==='Boss';
 const L={w:m.w,h:m.h,rocks:[],kelp:[],coral:[],motes:[],start:{x:boss?260:200,y:m.h/2},act:m.act};
 const want=boss?6:Math.round(m.w*m.h/95000*(m.dense||1));let tries=0;
 while(L.rocks.length<want&&tries++<(m.dense?3000:900)){
  const r=boss?40+rng()*40:42+rng()*78;
  const x=r+30+rng()*(m.w-2*r-60),y=r+30+rng()*(m.h-2*r-60);
  if(hyp(x-L.start.x,y-L.start.y)<r+220)continue;
  if(boss&&hyp(x-m.w/2,y-m.h/2)<Math.min(m.w,m.h)*.36)continue;
  if(L.rocks.some(o=>hyp(o.x-x,o.y-y)<o.r+r+(m.dense?22:95)))continue;
  const pts=[];for(let i=0;i<11;i++)pts.push(.82+rng()*.28);
  L.rocks.push({x,y,r,cr:r*.9,pts,rot:rng()*TAU});
 }
 if(m.jungle){const N=Math.round(m.w*m.h/(m.jungle.per||9000));let t2=0,n2=0;while(n2<N&&t2++<N*6){const x=60+rng()*(m.w-120),y=60+rng()*(m.h-120),r=70+rng()*80;if(L.start&&hyp(x-L.start.x,y-L.start.y)<220)continue;if(L.rocks.some(o=>hyp(o.x-x,o.y-y)<o.cr+r*.18+46))continue;L.rocks.push({x,y,r,cr:r*.17,jt:1,pts:[1,1,1,1,1,1,1,1,1,1,1],rot:rng()*TAU});n2++}}
 for(const k of L.rocks){
  const nk=Math.floor(rng()*(k.jt?3:m.dense?9:4));
  for(let i=0;i<nk;i++){const a=-Math.PI/2+(rng()-.5)*1.5;L.kelp.push({x:k.x+Math.cos(a)*k.r*.85,y:k.y+Math.sin(a)*k.r*.85,len:40+rng()*90,ph:rng()*TAU})}
  const nc=1+Math.floor(rng()*3);
  for(let i=0;i<nc;i++){const a=rng()*TAU;L.coral.push({x:k.x+Math.cos(a)*k.r*.95,y:k.y+Math.sin(a)*k.r*.95,s:6+rng()*10,c:Math.floor(rng()*3),a})}
 }
 for(let i=0;i<Math.round(m.w*m.h/50000);i++)L.motes.push({x:rng()*m.w,y:rng()*m.h,s:.8+rng()*2,ph:rng()*TAU});
 L.schools=[];const ns=boss?2:Math.max(3,Math.round(m.w*m.h/900000));for(let i=0;i<ns;i++){const fish=[];const n=8+Math.floor(rng()*8);for(let k=0;k<n;k++)fish.push({ox:(rng()-.5)*70,oy:(rng()-.5)*50,ph:rng()*TAU,s:.7+rng()*.5});L.schools.push({x:200+rng()*(m.w-400),y:200+rng()*(m.h-400),ang:rng()*TAU,spd:55,seed:rng()*10,fish,col:Math.floor(rng()*3)})}
 L.jellies=[];const nj=boss?2:4+Math.floor(rng()*3),jc=['#9ad8ff','#c7a2ff','#ff9ad5'];for(let i=0;i<nj;i++)L.jellies.push({x:rng()*m.w,y:rng()*m.h,ph:rng()*TAU,s:.8+rng()*.7,col:jc[Math.floor(rng()*3)]});
 if(m.lm)placeLandmark(L,m,rng);if(m.interior)carveSetup(L,m);if(m.urban)urbSetup(L,m);
 L.far=[];const fw=m.w*.6+800,fh=m.h*.6+800;for(let i=0;i<Math.round(fw*fh/110000);i++){const pts=[];for(let k=0;k<9;k++)pts.push(.75+rng()*.4);L.far.push({x:-400+rng()*fw,y:-400+rng()*fh,r:80+rng()*160,pts,rot:rng()*TAU})}
 return L;
}

