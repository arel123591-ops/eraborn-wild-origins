const fs=require('fs'),vm=require('vm'),assert=require('assert');
const read=n=>fs.readFileSync(fs.readdirSync('src/sections').filter(f=>f.startsWith(n+'-')).map(f=>'src/sections/'+f)[0],'utf8');
const c={};vm.createContext(c);const run=s=>vm.runInContext(s,c);
run(read('02').split('const ACTS=')[0]);run(read('04').split('const ECON=')[0]);run(read('21').match(/function arenaEnemyCount[\s\S]*?(?=function beginWave)/)[0]);
assert.equal(run('arenaEnemyCount(5)'),11);assert.equal(run('arenaEnemyCount(20)'),35);assert.equal(run('arenaEnemyCount(10000)'),51);assert.equal(run('arenaHealthScale(5)'),1.4);assert.equal(run('arenaHealthScale(10000)'),3.6);
assert(run('DIFF[0].dmg<DIFF[1].dmg && DIFF[1].dmg<DIFF[2].dmg'));assert.equal(run('DIFF[2].scrap'),1.25);
for(const v of ['NaN','Infinity','-1'])assert.equal(run(`rewardAmount(${v})`),0);assert.equal(run('rewardAmount(100,.5)'),50);assert.equal(run('rewardAmount(100,1.25)'),125);assert.equal(run('rewardAmount(1e20)'),1e9);
for(const n of ['19','20','21']){const s=read(n);assert(s.includes('if(g.payoutPosted)return')||s.includes('if(!g||g.payoutPosted)return'));}
console.log('PASS: 16 balance assertions (arena caps, difficulty, payout validation, guard presence)');
