// Additional entrances use the original building wall and collision generator.
function alley121(U,b,ext,spans){
 if(!['pripyat','hashima','kolman','humber'].includes(U.style))return;
 const list=U.routes121||(U.routes121=[]);
 if(list.length>=4)return;
 for(const w of ext)for(const [a,z] of spans(w)){
  const c=(a+z)/2;
  const block=U.blocks[U.blocks.length-1];if(w.v&&Math.min(Math.abs(w.c-block.x0),Math.abs(w.c-block.x1))>65)continue;
  if(z-a<195||w.gaps.some(([lo,hi])=>lo<c+76&&hi>c-76))continue;
  w.gaps.push([c-52,c+52]);
  list.push({x:w.v?w.c:c,y:w.v?c:w.c,nx:w.nx,ny:w.ny,building:b});return
 }
}
function district121(g,dt){
 const s=g.L.urb?.routes121;
 if(!s?.length||g.demo||g.snipe||g.P.hp<=0||g.winT>0||g.failT>0)return;
 const id='district:'+g.m.id;
 if(S.seen[id])return;
 const u=g.district121||(g.district121={i:0,hold:0,line:''});
 const p=s[u.i];if(!p)return;
 const d=Math.hypot(g.P.x-p.x,g.P.y-p.y);
 u.hold=d<42&&!g.P.fireHeld59&&Math.hypot(g.P.vx,g.P.vy)<30?u.hold+Math.min(dt,.1):0;
 u.line='Courier trail '+(u.i+1)+'/'+s.length+' · '+(d<42?'Hold '+Math.floor(100*u.hold)+'%':bearing101(g,p));
 if(u.hold<1)return;
 u.hold=0;u.i++;
 if(u.i===s.length){
  S.seen[id]=1;const ok=persist();
  u.line='';g.banner=ok?'COURIER TRAIL ARCHIVED':'COURIER TRAIL · SAVE PENDING';g.bannerT=2.8
 }else{g.banner='ROUTE '+u.i+' · FOLLOW THE NEXT BLUE FRAME';g.bannerT=1.6}
}
function routeFrames121(g,sc){
 const routes=g.L.urb?.routes121;if(!routes?.length)return;
 const B=v3Batch();
 for(const p of routes){
  const vertical=!!p.nx;
  for(const i of [-1,1])B.box(vertical?9:7,104,vertical?7:9,p.x+p.nx*11+i*56*p.ny,0,p.y+p.ny*11+i*56*p.nx,{col:'#218bac'});
  B.box(vertical?18:122,10,vertical?122:18,p.x+p.nx*14,104,p.y+p.ny*14,{col:'#60dce8'});
  if(gfxLevel()>=2&&!S.set.batt){
   // Keep ornaments outside the 104-unit doorway. Use the existing box batch.
   const trim=(along,out,y,w,h,d,col)=>B.box(vertical?d:w,h,vertical?w:d,p.x+p.nx*out+p.ny*along,y,p.y+p.ny*out+p.nx*along,{col});
   const stone={pripyat:'#818988',hashima:'#63564d',kolman:'#bb8760',humber:'#a87048'}[g.L.urb.style]||'#957659';
   for(const i of [-1,1]){
    trim(i*64,12,0,19,14,20,stone);
    trim(i*64,12,95,19,9,19,stone);
    trim(i*61,16,14,4,81,5,'#c5934f')
   }
   trim(0,13,114,140,4,26,stone);
   trim(0,59,108,44,13,4,'#143345');
   const number=routes.indexOf(p)+1;
   for(let j=0;j<number;j++)trim((j-(number-1)*.5)*7,62,110,3,9,2,'#ffda81');

   for(let j=-3;j<=3;j++)B.box(vertical?54:19,4,vertical?19:54,p.x+p.nx*31+p.ny*j*19,118,p.y+p.ny*31+p.nx*j*19,{col:j%2?'#efe1c2':'#236280'})
  }
 }
 B.build(sc)
}
// The optional echo opens the stone side permanently after the full sequence.
// The future gate still follows the original alignment and replay rules.
function open134(g,q){
 const t=g.tf;if(!q||!t?.s?.era||!S.seen['echo96:'+g.m.id])return false;
 const past=t.s.era[0],i=past.indexOf(q.stone);if(i<0)return false;
 past.splice(i,1);q.unsealed134=true;
 if(t.era===0)tfApplyDecks(g);
 return true
}
// Close defence after a dash. A confirmed stagger grants one small cooldown
// refund, without damage, ammunition, score or currency.
function counter131(g,p,e){
 if(!Number.isFinite(p.dashCd)||!Number.isFinite(p.st?.dashCd)||p.dashCd<=0)return;
 p.dashCd=Math.min(p.dashCd,Math.max(.35,p.dashCd*.82));
 e.recover131=g.t+.85
}
function pressure132(g,e,vision){
 if(!vision.seen||!e.habit97||e.habit97.still<1.5||g.t<(e.plan132||0))return;
 e.plan132=g.t+1.25;
 let left=0,right=0;
 for(const o of g.en){
  if(o===e||o.type!=='trooper'||o.dead||o.ally||o.friend||!o.aggro||Math.hypot(o.x-e.x,o.y-e.y)>270)continue;
  if((o.x-e.x)*(vision.y-e.y)-(o.y-e.y)*(vision.x-e.x)>0)right++;else left++
 }
 if(left!==right)e.sd=left>right?-1:1
}
// Two opposite dodge corridors. Alternate the axis after each pulse.
function pulse133(e){
 const base=e.axis133??e.ang;
 for(let i=0;i<16;i++){
  if(i===0||i===8)continue;
  eShot(e,base+i*TAU/16,190,8,{col:'#ffb020',r:7})
 }
 e.axis133=base+Math.PI/2;e.recover63=.65
}
function weather125(g){
 const s=g.living60;if(!s||s.inside||!s.weather)return 0;
 return unit77(((s.weather.fog||1)-1.08)*6)
}
// Decode one short local mono radio take on demand. Three clips maximum.
const radio135={clips:new Map(),active:null};
function stop135(){
 const v=radio135.active;radio135.active=null;
 if(v&&!v.entry.done){try{v.entry.source.stop()}catch(_){}v.entry.cleanup()}
}
function play135(key){
 stop135();
 if(S.set.voice135===false||!Object.prototype.hasOwnProperty.call(VOICE135,key)||!A.ctx||!audio69CanVoice(A,'fx',2)||!A.master)return;
 const c=A.ctx;
 let clip=radio135.clips.get(key);
 if(!clip||clip.c!==c){
  const raw=atob(VOICE135[key]),buf=c.createBuffer(1,raw.length,12000),data=buf.getChannelData(0);
  const level=new Float32Array(Math.ceil(data.length/300));
  for(let i=0;i<data.length;i++){
   data[i]=(raw.charCodeAt(i)-128)/128;
   level[Math.floor(i/300)]+=Math.abs(data[i])/300
  }
  clip={c,buf,level};radio135.clips.set(key,clip)
 }
 const src=c.createBufferSource(),gain=c.createGain();
 gain.gain.value=.85;src.buffer=clip.buf;src.connect(gain);gain.connect(A.master);
 const entry=audio69TrackVoice(A,src,[src,gain],'fx');
 radio135.active={entry,start:c.currentTime,clip,key};
 audio69Start(entry,c.currentTime)
}
function jaw135(){
 const v=radio135.active;if(!v||v.entry.done||v.key==='boss')return 0;
 const i=Math.floor((v.clip.c.currentTime-v.start)*40);
 return Math.min(.8,(v.clip.level[i]||0)*4.2)
}
if(window.__QA)window.__CROSS140={alley121,district121,open134,counter131,pressure132,pulse133,weather125,routeFrames121,play135,stop135,jaw135,radio135,A,VOICE135};
