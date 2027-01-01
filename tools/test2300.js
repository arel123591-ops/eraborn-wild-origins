/* 223 to 230: scores, medals, stars, the light bar, sand board and stories */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),root=path.join(__dirname,'..'),R=f=>fs.readFileSync(path.join(root,f),'utf8'),s=R('src/sections/116-camp2300.js');
const pick=n=>{const i=s.indexOf(n);assert(i>=0,n);return s.slice(i,s.indexOf('\n',i)).replace(/^const /,'var ')};
const c={SN:8,S:{cleared:{},stats:{},best:{},scrap:0},M:Array.from({length:8},(_,i)=>({id:'c'+(i+1)})),toast(){},checkMedals(){},persist(){},Math};vm.createContext(c);
{const i=s.indexOf('const CAMP2300='),j=s.indexOf('\n/* one camp exercise');vm.runInContext(s.slice(i,j).replace(/const /g,'var ').replace('var i=v>0','const i=v>0').replace('{var i=a','{const i=a'),c)}
for(const n of['const BOARD223=','const boardPts223=','const barHit224=','const stars226=','const stars226All=','function starGift226'])vm.runInContext(pick(n),c);
const C=c.CAMP2300;assert.equal(c.medalUp223(C.RANGE.MEDAL[0],C.RANGE.MEDAL),'Gold');assert.equal(c.medalUp223(0,C.RANGE.MEDAL),'');assert.equal(c.medalDown223(C.RUN.MEDAL[2],C.RUN.MEDAL),'Bronze');assert.equal(c.medalDown223(undefined,C.RUN.MEDAL),'');
/* points: farther is more, gold is most, the multiplier stops at four */
assert(c.boardPts223(0,600,0)>c.boardPts223(0,100,0)&&c.boardPts223(2,100,0)>c.boardPts223(1,100,0));assert.equal(c.boardPts223(0,100,5),2*c.boardPts223(0,100,0));assert.equal(c.boardPts223(0,100,500),4*c.boardPts223(0,100,0));
/* the bar hits a hero who stands in it, never one who jumps or stands outside its reach */
const q={x:0,y:0,a:0};assert(c.barHit224({x:60,y:0,z:0},q,0)&&!c.barHit224({x:60,y:0,z:30},q,0)&&!c.barHit224({x:60,y:40,z:0},q,0)&&!c.barHit224({x:400,y:0,z:0},q,0));
/* stars and gifts: each gift once */
assert.equal(c.stars226All(),0);for(const m of c.M){c.S.cleared[m.id]=true;c.S.best[m.id]=1;c.S.stats['grade_'+m.id]=4;assert(C.PAR[m.id]>60)}assert.equal(c.stars226All(),24);c.starGift226();const got=c.S.scrap;assert.equal(got,C.GIFT.reduce((a,b)=>a+b));c.starGift226();assert.equal(c.S.scrap,got);
assert(R('src/game.js').includes('sections/116-camp2300.js'));const H=R('src/sections/29-v76-home-screen-cinematic-key-art.js');for(const k of['campHTML223','starRow226','if(G.camp){restart223()'])assert(H.includes(k),k);assert(R('src/sections/14-main-update.js').includes('campFrame2300(g)'));
/* Open World */
const{TRAIL}=require(path.join(root,'assets/openworld/trail.js'));let v=2;for(let i=0;i<300;i++)v=TRAIL.speed(v,.35,1/30);assert(v>8&&v<27);for(let i=0;i<600;i++)v=TRAIL.speed(v,0,1/30);assert.equal(v,0);assert.equal(TRAIL.speed(26.9,2,1,false),27);assert(TRAIL.speed(10,.3,.1,true)<TRAIL.speed(10,.3,.1,false));assert.equal(TRAIL.pay(1e5),60);assert.equal(TRAIL.pay(-5),0);
assert.equal(TRAIL.TALES.length,9);assert(TRAIL.TALES.every(t=>t[1].length===3));let m=0;for(let e=0;e<3;e++)for(let i=0;i<3;i++){const t=TRAIL.tale(m,e,.5);assert(t>=e*3&&t<e*3+3&&!(m>>t&1));m|=1<<t}assert.equal(m,511);assert(TRAIL.tale(511,2,.99)===8);
assert.equal(TRAIL.compass(0,-1),'north');assert.equal(TRAIL.compass(1,0),'east');assert.equal(TRAIL.compass(0,1),'south');assert.equal(TRAIL.compass(-1,0),'west');
const I=R('assets/openworld/index.html');assert(I.indexOf('trail.js')<I.indexOf('"game.js"')&&R('assets/openworld/game.js').includes('TR=makeTrail('));assert(!/https?:/.test(R('assets/openworld/trail.js')));
{const k={window:{},S:{stats:{}},persist(){},clamp:(v,a,b)=>Math.max(a,Math.min(b,v))},z=R('src/sections/88-openworld680.js');vm.createContext(k);for(const f of['const OW189','function ow189Save','function ow160Best']){const i=z.indexOf(f);vm.runInContext(z.slice(i,z.indexOf('\n',i)),k)}const t=(f,a,b)=>assert.equal(k[f]('eraborn-world-'+a),b,a);t('ow160Best','sand:70',true);t('ow160Best','sand:60',false);t('ow189Save','tales:8',true);t('ow189Save','tales:1',true);assert.equal(k.S.stats.tale229,9);t('ow189Save','tales:512',false);assert.equal(k.S.stats.sand228,70)}
console.log('223 to 230 OK');
