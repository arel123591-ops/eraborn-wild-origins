/* ERABORN open world 176 to 179: stunt points, the day that passes by itself, lightning and splashes, pause and help. No files, no outside address. */
const MORE={
 /* a chain is worth its points times the number of different tricks in it, up to five */
 worth:(p,n)=>Math.round(Math.max(0,p)*Math.min(5,Math.max(1,n))),
 DAY:[170,110,170],/* seconds of golden hour, night, daylight */
 KEYS:[['W A S D','Drive or walk'],['Mouse','Look round'],['Shift','Boost, or run'],['Space','Handbrake, or jump. In the air: glider'],['E','Get in, get out, take a street car, ride a camel or the balloon, dig, fish, call the buggy'],['R','Race. Again during the countdown: next race'],['C','Courier job'],['X','Taxi'],['N','Grand Tour'],['Z','Camel race'],['V','Camera. E or Space takes the picture'],['T','Change era'],['H','Time of day'],['Y','Weather'],['Q','Slow motion'],['F','Horn'],['M','Map and way point'],['B','Garage'],['G','Graphics'],['P or Esc','Pause']],
 PAD:[['R2 / L2','Gas / brake'],['Left stick','Steer or walk'],['Right stick','Look round'],['Cross','Boost, or jump. In the air: glider'],['Circle','Handbrake'],['Triangle','Get in or out'],['Cross pad down','Race'],['Cross pad right','Courier job'],['L1','Change era'],['Cross pad up','Time of day'],['Create','Weather'],['R1','Slow motion'],['R3','Horn'],['Options','Pause, map, garage, taxi, Grand Tour, camel race, camera']],
 TOUCH:[['Left half','Steer or walk'],['Right half','Look round'],['RUN / BOOST','Hold to run or boost'],['JUMP','Jump, or handbrake. In the air: glider'],['RIDE','Get in, get out, take a street car, call the buggy'],['RACE','Race. Again during the countdown: next race'],['JOB','Courier job'],['ERA','Change era'],['SUN, SKY','Time of day, weather'],['SLOW','Slow motion'],['HELP','Pause, map, garage, taxi, Grand Tour, camel race, camera']]};
function makeMore(X){
 const{T,S,P,car,RD,RACE,LF,U,say,height,cityMask,hear,TOUCH,cam,GFX,OPT}=X,SP=RD.SP,$=id=>document.getElementById(id),M={st:{p:0,t:0,set:new Set(),last:'',best:OPT.stunt||0,air:0,imp:0},day:MORE.DAY[0],L:{t:6,f:0,a:0,n:0},paused:false};
 /* ---------- 176 stunts ---------- */
 const Q=M.st,add=(n,p)=>{Q.p+=p;Q.set.add(n);Q.last=n;Q.t=2.4},drop=()=>{Q.p=0;Q.t=0;Q.set.clear()};
 M.bank=()=>{const w=MORE.worth(Q.p,Q.set.size);drop();if(w<150)return 0;LF.B.e=Math.min(1,LF.B.e+Math.min(.45,w/3000));const r=w>Q.best;if(r){Q.best=w;X.post('stunt',w)}X.stunt?.(w);say(`${w} stunt points${r?' · New record':''}`,1.8);return w};
 function stunts(dt){if(!P.ride||RACE.lock>0){if(Q.p)M.bank();Q.air=0;return}
  if(RD.imp!==Q.imp){Q.imp=RD.imp;if(Q.p>=150)say('Crash. Stunt points lost',1.4);drop();for(const c of RD.TR)c.near176=0;Q.air=0;return}
  const v=Math.abs(P.csp),on=SP.on.reduce((a,b)=>a+b,0);if(on&&SP.slip>2.4&&v>8)add('Drift',dt*(55+v*3));
  if(!on)Q.air=SP.air;else if(Q.air>0){if(Q.air>.6)add('Jump',Math.min(600,Q.air*220));Q.air=0}
  for(const c of RD.TR){if(!c.on||c.w){c.near176=0;continue}const d=Math.hypot(c.x-car.position.x,c.z-car.position.z);if(d<3.3&&v>12)c.near176=1;else if(d>5&&c.near176){c.near176=0;add('Near miss',110)}}
  if(Q.p){Q.t-=dt;if(Q.t<=0)M.bank()}}
 /* ---------- 177 the time of day goes on by itself: dusk, night, day. H still changes it at once ---------- */
 function days(dt){if(!X.playing())return;if(!(RACE.on))M.day-=dt;if(M.day>0)return;LF.rate=.16;X.look((LF.look+1)%3);M.day=MORE.DAY[LF.look]}
 M.byHand=()=>{LF.rate=1.5;M.day=MORE.DAY[LF.look]*1.5};
 /* ---------- 178 lightning, thunder, rings where the drops land ---------- */
 const N=TOUCH?110:380,g=new T.BufferGeometry(),a=new Float32Array(N*3);for(let i=0;i<a.length;i++)a[i]=Math.random();g.setAttribute('position',new T.BufferAttribute(a,3));
 const ru={t:{value:0},o:{value:new T.Vector3()},y:{value:0},k:{value:0},h:{value:600},q:{value:.4}},rings=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:ru,vertexShader:'uniform vec3 o;uniform float t,y,h;varying float a;float r(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}void main(){float c=t*2.4+position.z*9.,n=floor(c);a=c-n;vec2 b=vec2(26.),p=vec2(r(vec2(n,position.x)),r(vec2(position.y,n)))*b;p=mod(p-o.xz,b)-b*.5+o.xz;vec4 v=viewMatrix*vec4(p.x,y+.03,p.y,1.);v.xyz*=1.-.45/max(1.,length(v.xyz));/* in front of the road, or its near half would be hidden */gl_Position=projectionMatrix*v;gl_PointSize=clamp(.34*h/max(1.,-v.z),2.,40.);}',fragmentShader:'uniform float k,q;varying float a;void main(){vec2 p=gl_PointCoord*2.-1.;p.y/=q;float l=length(p),e=.25+.7*a;float w=smoothstep(.22,.0,abs(l-e))*(1.-a);if(l>1.2)discard;gl_FragColor=vec4(vec3(.72,.8,.88),w*k);}'}));rings.frustumCulled=false;rings.visible=false;rings.renderOrder=3;S.add(rings);GFX.hide.push(rings);
 const calm=OPT.calm||matchMedia('(prefers-reduced-motion:reduce)').matches,L=M.L;M.strike=()=>{L.f=calm?0:1;L.a=0;L.n++;L.boom=.5+Math.random()*2.2;L.d=Math.random()};
 function storm(dt){const r=LF.W.rain;if(r>.7){L.t-=dt;if(L.t<=0){L.t=7+Math.random()*13;M.strike()}}if(L.boom>0&&(L.boom-=dt)<=0){hear('thunder',P.x,P.z,.55+.45*L.d)}
  if(L.f>0){L.a+=dt;/* one bright beat and a weaker echo: two in half a second, never a flicker */L.f=L.a<.5?Math.max(Math.exp(-L.a*16),L.a>.2?.45*Math.exp(-(L.a-.2)*12):0):0}
  const k=r*cityMask(P.x,P.z);rings.visible=k>.05;if(rings.visible){ru.t.value=(ru.t.value+dt)%900;ru.o.value.copy(cam.position);ru.y.value=height(P.x,P.z);ru.k.value=k*(LF.night>.5?.3:.5);ru.h.value=X.R.domElement.height;ru.q.value=Math.max(.22,Math.min(1,(cam.position.y-ru.y.value)/7))}}
 const tc=new T.Color();M.light=(su,sun,hemi)=>{if(!(L.f>.01))return;const f=L.f;sun.intensity+=f*1.5;hemi.intensity+=f*.8;for(const k of['a','b','f'])su[k].value.lerp(tc.set('#b9c6f2').convertSRGBToLinear(),f*.5)};
 /* ---------- 179 pause, controls, records ---------- */
 const el=$('pause'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),dl=l=>'<dl>'+l.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')+'</dl>';
 M.records=()=>[...RACE160.COURSE.map((c,i)=>{const b=RACE.bests[i];return[c.n,b?RACE160.fmt(b)+(RACE160.medal(b,i)?' · '+RACE160.medal(b,i):''):`Gold: ${RACE160.fmt(c.m[0])}`]}),['Courier',LF.J.best?LF.J.best+(LF.J.best===1?' delivery':' deliveries'):'No shift yet'],...(X.sky?[['Sky rings',X.sky()||'Gold: 27.0 s']]:[]),...(X.town?.()?X.town().records():[]),...(X.wild?.()?X.wild().records():[]),['Stunts',Q.best?Q.best+' points':'No points yet']];
 M.pause=(v,page)=>{v=v===undefined?!M.paused:!!v;if(v===M.paused||v&&!X.playing())return;M.paused=v;X.hush(v);for(const p of X.pages?.()||[])if(p.on)p.show(false);if(v&&page){page.show(true);return}if(v){const pad=X.padOn();$('pBody').innerHTML=(X.town?.().list()?'<section><h2>Grand Tour</h2>'+dl(X.town().list())+'</section>':'')+(X.wild?.()?(w=>'<section><h2>'+esc(w.t)+'</h2>'+dl(w.l)+'</section>')(X.wild().rankList()):'')+'<section><h2>Your records</h2>'+dl(M.records())+'</section><section><h2>Controls</h2>'+dl(pad?MORE.PAD:TOUCH?MORE.TOUCH:MORE.KEYS)+'</section>'}el.hidden=!v;if(v)$('pGo').focus();else X.canvas.focus?.()};
 M.page=p=>{if(M.paused){el.hidden=true;for(const q of X.pages())if(q.on)q.show(false);p.show(true)}else M.pause(true,p)};$('pGo').onclick=$('gGo').onclick=$('aGo').onclick=()=>M.pause(false);$('pOut').onclick=()=>X.leave();
 M.step=dt=>{stunts(dt);days(dt);storm(dt)};
 let said=0;M.hud=()=>{const w=Q.p>=60?MORE.worth(Q.p,Q.set.size):0;$('stunt').textContent=w?`${Q.last}   ${w}${Q.set.size>1?'   x'+Math.min(5,Q.set.size):''}`:'';if(!P.ride&&!TOUCH&&said<3&&!M.hint&&RD.near(P.x,P.z)){said++;M.hint=1;say('E: take this one',1.6)}else if(M.hint&&!RD.near(P.x,P.z))M.hint=0};
 return M}
if(typeof module!=='undefined')module.exports={MORE};
