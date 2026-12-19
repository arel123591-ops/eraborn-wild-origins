'use strict';
const fs=require('fs'),vm=require('vm'),a=require('node:assert/strict');
const nodes=new Map(),classes=new Set(),listeners={};
function node(id){if(!nodes.has(id))nodes.set(id,{hidden:true,dataset:{},textContent:''});return nodes.get(id)}
const c=vm.createContext({S:{set:{cine62:true,post:true,shake:true}},mode:'play',reduceMotion:false,FXLOW:false,
 ACTS:[{name:'Yellowstone'}],CONT:{na:{name:'North America'}},ET:{hammer:{boss:'The Ram'}},
 tfEra531:(_g,e)=>e?{yr:'2380',name:'Future Rome'}:{yr:'80 CE',name:'Ancient Rome'},
 KC:{on:false},DV:{on:false},window:{__QA:true},$:'',document:{hidden:false,body:{classList:{contains:x=>classes.has(x)}},addEventListener:(k,f)=>listeners[k]=f},
 clamp:(x,l,h)=>Math.max(l,Math.min(h,x)),rnd:(x,y)=>(x+y)/2});
c.$=node;vm.runInContext(fs.readFileSync('src/sections/55-cinematic.js','utf8'),c);
const q=c.window.__CINE62;let checks=0;
function eq(x,y){a.equal(x,y);checks++}function ok(x){a.ok(x);checks++}
const world=()=>({m:{name:'Mission A',act:0,site:'Rome',cont:'na'},P:{hp:100},stage:0,objs:[{label:'Collect intel'}],t:0,winT:0,failT:0,shake:7});
const tones=[];c.A={ctx:{state:'running'},tone:(...args)=>tones.push(args)};c.S.set.sound=true;c.S.set.music=true;
let g=world();function tick(n=1,dt=.05,hold=false){for(let i=0;i<n;i++)q.tick(g,dt,hold)}
tick();eq(q.state().kind,'deploy');eq(node('#cine62Title').textContent,'Mission A');eq(node('#cine62Sub').textContent,'Rome · North America');eq(q.state().fx,true);eq(q.mix(),.9);eq(tones.length,2);
const before=JSON.stringify(g);tick(70);eq(q.state().kind,null);eq(node('#cine62Card').hidden,true);eq(node('#cine62FX').hidden,true);eq(q.mix(),1);eq(JSON.stringify(g),before);eq(tones.length,2);
g.stage=1;g.objs=[{t:'extract',label:'Reach the exit'}];tick();eq(q.state().kind,'stage');eq(node('#cine62Title').textContent,'Extraction route open');eq(node('#cine62Sub').textContent,'Reach the exit');
g.tf={successful:0,era:0,revolution:{relay:{complete:false}}};tick();eq(q.state().kind,'stage'); // merely initializing the watch is not a shift
g.tf.successful=1;g.tf.era=1;tick();eq(q.state().kind,'shift');eq(node('#cine62Title').textContent,'2380');eq(q.mix(),.76);eq(c.cine62AudioFactor(true),.65);
g.stage=2;tick();eq(q.state().kind,'shift'); // don't interrupt a higher-priority event
c.S.set.batt=true;tick();eq(q.state().fx,false);eq(q.state().visible,true);
c.S.set.batt=false;c.FXLOW=true;tick();eq(q.state().fx,false);c.FXLOW=false;c.reduceMotion=true;tick();eq(q.state().fx,false);
c.reduceMotion=false;c.S.set.post=false;tick();eq(q.state().fx,false);c.S.set.post=true;tick();eq(q.state().fx,true);
g.tf.revolution.relay.complete=true;tick();eq(q.state().kind,'relay');eq(node('#cine62Title').textContent,'Resonance restored');
g.winT=2;tick();eq(q.state().kind,'complete');eq(node('#cine62Title').textContent,'Mission complete');eq(q.mix(),.84);
c.mode='pause';tick();eq(q.state().visible,false);eq(q.mix(),1);c.mode='play';tick();eq(q.state().kind,null);
g=world();tick(1,.05,true);eq(q.state().kind,null);tick();eq(q.state().kind,'deploy');
c.document.hidden=true;listeners.visibilitychange();eq(q.state().visible,false);eq(q.state().fx,false);eq(q.mix(),1);c.document.hidden=false;tick();eq(q.state().kind,null);eq(node('#cine62Card').dataset.motion,'off');
g=world();g.boss={type:'hammer',intro:1,dead:false};tick();eq(q.state().kind,null);g.boss.intro=0;tick();eq(q.state().kind,'boss');eq(node('#cine62Title').textContent,'The Ram');
c.KC.on=true;tick();eq(q.state().kind,null);c.KC.on=false;c.DV.on=true;tick();eq(q.state().kind,null);c.DV.on=false;
g.boss.dead=true;tick();eq(q.state().kind,'complete');eq(node('#cine62Title').textContent,'Boss defeated');
g.P.hp=0;tick();eq(q.state().kind,null);
g=world();tick();c.S.set.cine62=false;tick();eq(q.state().kind,null);eq(q.mix(),1);c.S.set.cine62=true;tick();eq(q.state().kind,null);g=world();c.S.set.cine62=false;tick();c.S.set.cine62=true;tick();eq(q.state().kind,null);
for(const k of ['snipe','mini','hunt','arena','demo']){g=world();g[k]=true;tick();eq(q.state().kind,null)}
g=null;tick();eq(q.state().kind,null);const toneCount=tones.length;c.S.set.sound=false;g=world();tick();eq(tones.length,toneCount);c.S.set.sound=true;c.A.ctx.state='suspended';g=world();tick();eq(tones.length,toneCount);c.A.ctx.state='running';
c.mode='cut';for(const o of [{},{close:true},{alarm:true}]){let z=0;for(let t=0;t<=30;t+=.25){const p=q.plate(o,t);ok(p.zoom>=z);ok(p.zoom>=1.06&&p.zoom<=1.25+1e-9);ok(p.travel>=0&&p.travel<=24);z=p.zoom}}
c.reduceMotion=true;eq(q.plate({close:true},24).zoom,1.06);eq(q.plate({},24).travel,0);
g=world();eq(q.shake(g).x,0);c.reduceMotion=false;c.S.set.shake=false;eq(q.shake(g).y,0);c.S.set.shake=true;
for(let t=0;t<10;t+=.01){g.t=t;const p=q.shake(g);ok(Math.abs(p.x)<=g.shake+1e-9);ok(Math.abs(p.y)<=g.shake+1e-9);eq(q.shake(g).x,p.x);eq(q.shake(g).y,p.y)}
g.shake=NaN;eq(q.shake(g).x,0);
const css=fs.readFileSync('src/styles/cinematic-6.2.css','utf8');ok(css.includes('pointer-events:none'));ok(css.includes('prefers-reduced-motion'));ok(!css.includes('backdrop-filter'));ok(!css.includes('transition:'));
const html=fs.readFileSync('index.html','utf8');for(const id of ['cine62Card','cine62FX','cine62Title','cine62Sub'])eq((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
console.log('PASS 6.2: '+checks+' assertions — event priority/deduplication, mission/boss, timeline, pause/hidden/gate, low power/reduced motion, audio mix, steady shot / shake bounds, UI integration');
