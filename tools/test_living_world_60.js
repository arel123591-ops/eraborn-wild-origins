/* 6.0 functional tests: actual feature module + prior weather integration; mocked collision/save/DOM. */
'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=n=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(f=>f.startsWith(n+'-')),'utf8');
let checks=0,saves=0,toasts=0,blocked=false,staticBlocked=false,probeCount=0,inside=false,failSave=false;
const ok=(x,m)=>{assert.ok(x,m);checks++},eq=(a,b,m)=>{assert.deepEqual(a,b,m);checks++};
const S={seen:{},scrap:55,cash:12,intel:[],retention:{},cleared:{}};
const ctx=vm.createContext({S,ACTS:[{base:0},{base:1},{base:2},{base:3}],M:[],
 TAU:Math.PI*2,esc:s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;'),
 carveOK:()=>true,rockHit:()=>{probeCount++;return staticBlocked},solidHit:()=>blocked,
 carveRoomAt:()=>inside,urbIn:()=>inside,persist:()=>{saves++;return !failSave},toast:()=>toasts++,
 tfEra531:(_g,e)=>({yr:e?'2380 CE':'1542'})});
vm.runInContext(read('53')+read('50')+read('51'),ctx);
const run=fn=>ctx[fn];
const make=(m={})=>({m:{id:'sa1',kind:'Mission',site:'Amazon',era:'1542',act:0,seed:3101,...m},L:{w:2400,h:1800,start:{x:700,y:900}},P:{hp:100,x:700,y:900,vx:0,vy:0,z:0},t:0,objs:[{have:1,n:3}],scrap:20});
const advance=(g,n=1,dt=.05)=>{for(let i=0;i<n;i++){g.t+=dt;run('livingTick60')(g,dt)}};
for(let b=0;b<4;b++){
 const names=new Set();for(let t=0;t<160;t+=3){const w=run('lw60Weather')(b,3101,t,0);names.add(w.name);ok(w.fog>=1&&w.fog<1.3&&w.sun>=.85&&w.sun<=1&&w.cloud>=.6&&w.cloud<=1);}
 ok(names.size>=3);eq(run('lw60Weather')(b,3101,20,0),run('lw60Weather')(b,3101,20,0));
}
for(const t of [NaN,Infinity,-1])ok(Number.isFinite(run('lw60Weather')(0,1,t).fog));
for(const [k,v] of [['demo',true],['arena',true],['snipe',true],['fv',{}],['mini',true]]){
 const g=make();g[k]=v;advance(g);eq(g.living60,undefined)
}
for(const m of [{kind:'Boss'},{omr:true},{nofire:true}]){const g=make(m);advance(g);eq(g.living60,undefined)}
const nohist=make({site:undefined});advance(nohist);eq(nohist.living60.points.length,0);ok(!!nohist.living60.weather);
const invalid=make({id:'__proto__:<script>'});advance(invalid);eq(invalid.living60.points.length,0);
const g=make();probeCount=0;advance(g);ok(probeCount<=242);eq(g.living60.points.length,2);
const pp=g.living60.points;for(const p of pp){ok(p.x>56&&p.y>56&&p.x<g.L.w-56&&p.y<g.L.h-56);ok(p.key.length<=64);ok(!p.done);}
ok(Math.hypot(pp[0].x-pp[1].x,pp[0].y-pp[1].y)>180);
const g2=make();advance(g2);eq(JSON.stringify(g2.living60.points),JSON.stringify(pp));
staticBlocked=true;const impossible=make();advance(impossible);eq(impossible.living60.points.length,0);staticBlocked=false;
const money=JSON.stringify([S.scrap,S.cash,S.intel,S.retention,S.cleared,g.objs,g.scrap]);
g.P.x=pp[0].x;g.P.y=pp[0].y;advance(g,15);ok(!pp[0].done);ok(g.living60.hold>0);
g.P.fireHeld59=true;advance(g,40);eq(g.living60.hold,0);ok(!pp[0].done);g.P.fireHeld59=false;
g.P.z=25;advance(g,40);ok(!pp[0].done);g.P.z=0;
g.P.vx=50;advance(g,40);ok(!pp[0].done);g.P.vx=0;
blocked=true;advance(g,40);ok(!pp[0].done);ok(pp[0].blocked);blocked=false;
advance(g,40);ok(pp[0].done);eq(S.seen[pp[0].key],1);eq(saves,1);eq(toasts,1);ok(run('lw60Hud')(g).includes('Survey recorded'));
advance(g,80);eq(saves,1);eq(JSON.stringify([S.scrap,S.cash,S.intel,S.retention,S.cleared,g.objs,g.scrap]),money);
const replay=make();advance(replay);ok(replay.living60.points[0].done);eq(replay.living60.points[0].key,pp[0].key);
ok(run('lw60JournalHTML')(replay).includes('Field observation recorded'));ctx.M.push(g.m);ok(run('lw60ArchiveHTML')().includes('1 field observation'));
const tf=make({id:'sa2',tf:'nazca'});tf.tf={era:0,t:-1,eraTime:[0,0],site:'nazca'};advance(tf);
const old=tf.living60.points;tf.P.x=old[0].x;tf.P.y=old[0].y;advance(tf,15);ok(tf.living60.hold>0);
tf.tf.t=.2;advance(tf);eq(tf.living60.hold,0);eq(run('lw60Points')(tf).length,0);tf.tf.era=1;tf.tf.t=-1;advance(tf);
ok(tf.living60.points[0].key.includes(':1:'));ok(tf.living60.points!==old);ok(run('lw60JournalHTML')(tf).includes('2380 CE'));
tf.tf.era=0;advance(tf);eq(tf.living60.points,old);ok(!old[0].done);
tf.winT=1;const before=tf.living60.hold;advance(tf,40);eq(tf.living60.hold,before);eq(run('lw60Hud')(tf),'');
const interior=make();interior.L.urb={};inside=true;advance(interior);eq(run('lw60Atmosphere')(interior),null);ok(run('lw60Hud')(interior).includes('Sheltered'));inside=false;
advance(interior,6);ok(!!run('lw60Atmosphere')(interior));
const v={scene:{fog:{density:.001}},sun:{intensity:2},clouds:{material:{}}};run('worldTick52')(interior,v,{base:0});
ok(v.scene.fog.density>=.001&&v.scene.fog.density<.0014);ok(v.sun.intensity<=2&&v.sun.intensity>1.6);
const vd={scene:{},wx:{geometry:{attributes:{position:{count:1400}},setDrawRange:(_i,n)=>vd.n=n},material:{},userData:{snow:true}}};
run('worldDetailTick521')(interior,vd,0);eq(vd.n,240);ok(vd.wx.material.opacity<=.9);
inside=true;advance(interior,8);run('worldDetailTick521')(interior,vd,0);eq(vd.n,0);eq(vd.wx.visible,false);inside=false;
const herd=make();herd.L.herd=[{ox:550,oy:30,ph:0}];const h=herd.L.herd[0],p=run('lw60HerdPos')(herd.L,h,0);herd.P.x=p.x;herd.P.y=p.y;
for(let i=0;i<20;i++)run('lw60HerdTick')(herd,.05);ok(h.lw60.alert>.9);ok(h.lw60.extra>0);herd.P.x=2000;herd.P.y=1600;
for(let i=0;i<100;i++)run('lw60HerdTick')(herd,.05);ok(h.lw60.alert<.01);ok(h.lw60.extra<herd.L.w+800);ok(Number.isFinite(run('lw60HerdPos')(herd.L,h,3).x));
const nonpersist=make({id:'sa3'});advance(nonpersist);const n=nonpersist.living60.points[0];failSave=true;nonpersist.P.x=n.x;nonpersist.P.y=n.y;advance(nonpersist,40);ok(n.done);ok(run('lw60Hud')(nonpersist).includes('not yet saved'));eq(toasts,1);failSave=false;
// Wiring across both views, map, archive and actual loop; no new remote assets.
for(const [f,needle] of [['14','livingTick60(g,dt)'],['18','lw60DrawGround(g,cx,vis)'],['18',"k:'survey'"],['18','lw60JournalHTML(g)'],['24',"$('#living60')"],['29','lw60ArchiveHTML()'],['38','lw60Points(g)'],['38','lw60HerdPos(L,h,t)'],['30','else V3.herd=null;'],['50','lw60Atmosphere(g)'],['51','lw60Atmosphere(g)']])ok(read(f).includes(needle),f+' '+needle);
ok(fs.readFileSync('src/index.template.html','utf8').includes('id="living60" hidden'));
ok(fs.readFileSync('src/game.js','utf8').includes('53-living-world.js'));
console.log('PASS 6.0: '+checks+' assertions (biome profiles, eligibility, bounded safe survey layout, hold and abort, save/replay, no rewards, temporal separation, atmosphere/weather caps, herd response, integration wiring)');
