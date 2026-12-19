/* Integration-oriented regression tests against real game source, with deterministic geometry and UI mocks. */
const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict');
const read=n=>fs.readFileSync('src/sections/'+fs.readdirSync('src/sections').find(x=>x.startsWith(n+'-')),'utf8');
let checks=0;const eq=(x,y)=>{a.equal(x,y);checks++},ok=x=>{a.ok(x);checks++},near=(x,y)=>ok(Math.abs(x-y)<1e-7);
const seg=read('09').match(/function segT\([^\n]+/)[0],helpers=read('49');
const mock={hyp:Math.hypot,TAU:2*Math.PI,curRifle:false,V3:{},A:{sfx(){}},guard:(k,f)=>f(),pStance:()=>false,burst(){},bubbles(){},ring(){},eVert:e=>e.vert||null,hsIsHead:()=>false,kcStart(){},shotBlock:()=>false};
let damage=[],playerHits=[],blasts=[];
mock.hitEnemy=(e,d,w)=>{damage.push({id:e.id,d,w});if(e.immune)return false;e.hp-=d;if(e.hp<=0)e.dead=true;return true};
mock.hurtPlayer=(d,source)=>playerHits.push({d,source});
mock.pBlast=(g,x,y,r,d,w)=>blasts.push({x,y,r,d,w});
const c=vm.createContext(mock);vm.runInContext(helpers+'\n'+seg+'\n'+read('14'),c);
const E=(id,x,extra={})=>({id,x,y:0,r:1,hp:10,dead:false,...extra});
const B=(extra={})=>({x:0,y:0,vx:100,vy:0,life:1,l0:1,r:1,dmg:2,f:true,h:0,weapon:'sunbow',...extra});
const set=(b,en=[],extra={})=>{damage=[];playerHits=[];blasts=[];c.shotBlock=()=>false;mock.hsIsHead=()=>false;c.G={bl:[b],en,cages:[],parts:[],P:{x:500,y:500,hp:100,r:10},L:{w:500,h:500},v3:false,...extra};return c.G};
let b=B({hv1:100,hd:100}),e=E('height',30,{vert:[26,31]});let g=set(b,[e],{v3:true});
c.updBullets(.5);eq(damage.length,1);near(b.td,28);eq(g.bl.length,0);
b=B({pierce:2});g=set(b,[E('third',40),E('first',10),E('second',25)]);
c.updBullets(.5);eq(damage.map(x=>x.id).join(','),'first,second,third');eq(g.bl.length,0);near(b.x,38);near(b.td,38);
b=B({pierce:2});g=set(b,[E('first',10),E('second',20)]);c.updBullets(.3);eq(damage.length,2);eq(g.bl.length,1);near(b.x,30);near(b.td,30);eq(b.pierce,0);c.updBullets(.1);eq(damage.length,2);near(b.x,40);
b=B({pierce:1});g=set(b,[E('before',10),E('behind',40)]);c.shotBlock=(g,x)=>x>=22;c.updBullets(.5);eq(damage.length,1);eq(damage[0].id,'before');eq(g.bl.length,0);ok(b.x>=22&&b.x<40);
b=B({x:95});g=set(b,[E('edge',105)],{L:{w:100,h:100}});c.updBullets(.5);eq(damage[0].id,'edge');near(b.x,103);
b=B({life:.2});g=set(b,[E('outofrange',35)]);c.updBullets(.5);eq(damage.length,0);near(b.x,20);eq(g.bl.length,0);
b=B({life:0,gren:10});g=set(b,[E('cleared',0)]);c.updBullets(.1);eq(damage.length,0);eq(blasts.length,0);eq(g.bl.length,0);
b=B({vx:NaN});g=set(b);c.updBullets(.1);eq(g.bl.length,0);
b=B();g=set(b,[E('ally',10,{ally:true}),E('friend',20,{friend:true}),E('foe',30)]);c.updBullets(.5);eq(damage.map(x=>x.id).join(','),'foe');
b=B();g=set(b,[E('foe',75)],{cages:[{x:45,y:0,hp:2,open:false}]});c.updBullets(1);eq(g.cages[0].open,true);eq(damage.length,0);
b=B({stun:3,hv1:50,hd:100,rifle:true});e=E('shield',10,{immune:true});g=set(b,[e],{v3:true});c.hsIsHead=()=>true;c.updBullets(.2);eq(e.stun,undefined);eq(g.parts.some(p=>p.txt==='HEADSHOT'),false);eq(c.curRifle,false);eq(damage[0].w,'sunbow');
b=B({f:false,source:{x:5,y:9},h:40});g=set(b,[],{P:{x:35,y:0,r:10,hp:100,z:0}});c.updBullets(.5);eq(playerHits.length,1);eq(playerHits[0].source.x,5);
b=B({gren:95,life:.1,weapon:'launcher'});g=set(b);c.updBullets(.5);eq(blasts.length,1);near(blasts[0].x,10);eq(blasts[0].w,'launcher');
b=B({f:false,split:4,life:.1});g=set(b);c.updBullets(.5);eq(g.bl.length,4);eq(g.bl.every(x=>x.source.x===10),true);
eq(c.combatTarget59({friend:true}),false);eq(c.combatAimTarget59({type:'mine'}),false);eq(c.combatAimTarget59({cloak:true}),false);
near(c.combatHeight59({h:10,hv1:50,hd:100},20,10,.5),20);near(c.combatCarry59(true,.01,.03,.2),.18);near(c.combatCarry59(false,.01,.03,.2),.2);near(c.combatCarry59(true,0,.03,.2),.2);
eq(c.bossCue59({type:'hammer',st:'wind'}),'ATTACK INCOMING');eq(c.bossCue59({type:'crown',st:'open'}),'CORE EXPOSED');eq(c.bossCue59({type:'crown',st:'shielded'}),'SHIELD ACTIVE · BREAK THE NODES');eq(c.bossCue59({type:'koko',st:'wind',dead:true}),'');
// Real damage and hit marker (not the projectile-test mock).
let time=0,animations=0,cancels=0,vibrations=0,dir;
const el={className:'',style:{},animate(){animations++;return{cancel(){cancels++}}},offsetWidth:1};
const d=vm.createContext({document:{getElementById:()=>el},performance:{now:()=>time},I:{touch:true},reduceMotion:false,
 S:{set:{vib:false,shake:false},stats:{}},ET:{trooper:{}},rnd:()=>0,A:{sfx(){}},hyp:Math.hypot,
 hasFrenzy:()=>false,hasRifle:()=>false,guard:(k,f)=>f(),vib:()=>vibrations++,dmgDir:(g,p,s)=>dir=s,
 fpFlinchKick(){},fxBoom(){},txt(){},G:{v3:true,snipe:false,t:1,P:{hp:10,inv:0,dash:0,shield:1,pw:{},r:10,x:0,y:0},parts:[],streak:4,dmgTaken:0,winT:0,failT:0,shake:0},TAU:2*Math.PI});
vm.runInContext(helpers+'\n'+read('11'),d);
d.hitMark(false);time=20;d.hitMark(false);eq(animations,1);d.hitMark(true);eq(animations,2);eq(cancels,1);time=80;d.hitMark(false);eq(animations,2);eq(vibrations,1);time=500;d.hitMark(false);eq(animations,3);
const shielded={type:'trooper',hp:5,shieldUp:true};eq(d.hitEnemy(shielded,1),false);eq(shielded.hp,5);
const friendly={type:'trooper',hp:5,friend:true};eq(d.hitEnemy(friendly,1),false);
d.hurtPlayer(8,{x:1,y:2});eq(d.G.streak,4);eq(d.G.P.hp,10);eq(dir.y,2);d.G.P.inv=0;d.hurtPlayer(50,{x:3,y:4});eq(d.G.P.hp,0);eq(d.G.dmgTaken,10);eq(d.G.streak,0);
// Real ammo and reload helpers, no geometry/graphics needed.
const block=read('30').slice(read('30').indexOf('const WPN='),read('30').indexOf('function pBlast('));
const m=vm.createContext({S:{relics:{}},hasRifle:()=>true,mode:'play',A:{sfx(){}},vib(){},txt(){},hudCache:{},G:{P:{weapon:'darts',hp:100,mags:{darts:0},res:{darts:7},reloadT:0},bannerT:0},I:{touch:false}});
vm.runInContext(helpers+'\n'+block+'\nfunction wmodW(k){return WPN[k]}',m);
let P=m.G.P;m.doReloadFill(P);eq(P.mags.darts,7);eq(P.res.darts,0);P.mags.darts=Infinity;eq(m.magOf(P,'darts'),0);P.res.darts=9999;eq(m.wpnRes(P,'darts'),144);
P.res.darts=0;eq(m.pickAmmo(m.G,P,{w:'darts',val:NaN}),false);eq(m.pickAmmo(m.G,P,{w:'darts',val:.1}),false);eq(m.pickAmmo(m.G,P,{w:'darts',val:5}),true);eq(P.res.darts,5);ok(P.reloadT>0);
P.fireHeld59=true;m.selectWeapon('smg');eq(P.weapon,'smg');eq(P.reloadT,0);eq(P.fireHeld59,false);
eq(m.pickAmmo(m.G,P,{w:'smg',val:0}),false);
// If the lowest total-ammo weapon has a full reserve, redirect to another eligible reserve.
for(const k of ['darts','smg','shotgun','launcher','sniper']){P.res[k]=m.resMax(k);P.mags[k]=m.magOf(P,k)}
P.mags.darts=0;P.res.smg=m.resMax('smg')-1;P.weapon='darts';
eq(m.ammoNeed(P,true),'smg');eq(m.pickAmmo(m.G,P,{w:'darts',val:6}),true);eq(P.res.smg,m.resMax('smg'));eq(m.ammoNeed(P,true),null);eq(m.pickAmmo(m.G,P,{w:'darts',val:6}),false);
// Actual directional HUD uses the projectile source, not a closer unrelated enemy.
let arrow;
const dirBox={appendChild:i=>arrow=i,children:[]};
const dc=vm.createContext({hyp:Math.hypot,document:{createElement:()=>({style:{},remove(){}})},$:()=>dirBox,setTimeout(){}});
vm.runInContext(helpers+'\n'+read('12').slice(read('12').indexOf('function dmgDir('),read('12').indexOf('function objTarget(')),dc);
const dg={v3:true,yaw:0,en:[{x:1,y:0}]};dc.dmgDir(dg,{x:0,y:0},{x:0,y:50});near(dg.lastHitRel,Math.PI/2);eq(arrow.style.transform,'rotate('+Math.PI/2+'rad)');
// Actual enemy update: test contact at the *new* position, not only the beginning of the frame.
let contacts=0;
const ec=vm.createContext({hyp:Math.hypot,TAU:2*Math.PI,ET:{drone:{dmg:3}},S:{set:{diff:0}},DIFF:[{dmg:1}],pStance:()=>false,losSee:()=>true,window:{},flyBounds:()=>false,pushOut:()=>false,hurtPlayer:()=>contacts++,G:{P:{x:30,y:0,hp:100,r:10},L:{},en:[]}});
vm.runInContext(helpers+'\n'+read('56')+'\n'+read('13'),ec);
const drone=(x,v)=>({type:'drone',x,y:0,r:10,aggro:true,stat:false,t:0,flash:0,stun:0,vx:v,vy:0,ang:0});
ec.droneFly=(e)=>{e.vy=0};let de=drone(0,100);ec.G.en=[de];ec.updEnemy(de,.2);eq(contacts,1);near(de.x,20);
de=drone(22,-100);ec.G.en=[de];ec.updEnemy(de,.2);eq(contacts,1);near(de.x,2);
// Cadence preserves fractional time under continuous input, never banks idle time.
const count=hz=>{const dt=1/hz;let n=0,cd=0,held=false;for(let i=0;i<hz*5;i++){const prior=cd;cd=Math.max(0,cd-dt);if(cd<=1e-9){cd=c.combatCarry59(held,prior,dt,.084);n++}held=true}return n};
ok(Math.abs(count(30)-count(60))<=1);
const native=read('38').match(/const _persist=persist;persist=function\(\)\{[^\n]+?\};/)[0];
let mirrors=0;const pc=vm.createContext({persist:()=>false,mirror:()=>mirrors++});vm.runInContext(native,pc);eq(pc.persist(),false);eq(mirrors,0);const pc2=vm.createContext({persist:()=>true,mirror:()=>mirrors++});vm.runInContext(native,pc2);eq(pc2.persist(),true);eq(mirrors,1);
// Existing boss HUD uses the helper and the QA API labels are in sync.
ok(read('24').includes('bossCue59(b)'));ok(fs.readFileSync('src/index.template.html','utf8').includes('id="bossCue59"'));
console.log('PASS 5.9: '+checks+' assertions (sweep/height, pierce, bounds, friendly filtering, expiration, source feedback, blocked hits, shield, ammo, cadence, boss cues)');
