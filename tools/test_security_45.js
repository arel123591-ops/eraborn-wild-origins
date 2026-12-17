const fs=require('fs'),vm=require('vm'),assert=require('assert');
const store=new Map(),ctx={reduceMotion:false,DIFF:[{}, {}, {}],ALLIES:[],ECON:{upg:{dash:[1,2,3,4]},gun:{heavy:[1,2,3]}},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('src/sections/52-retention.js','utf8'),ctx);vm.runInContext(fs.readFileSync('src/sections/05-save.js','utf8').split('const SAVE_HAD=')[0]+'\nlet S=load();',ctx);
const key='nerfshark-deepstrike-v1', backup=key+'-backup';const run=s=>vm.runInContext(s,ctx);
store.set(key,JSON.stringify({v:3,cash:120,scrap:50,up:{dash:999,unknown:10},gun:{heavy:2.8}}));let s=run('load()');assert.equal(s.up.dash,4);assert.equal(s.up.unknown,undefined);assert.equal(s.gun.heavy,2);
run('S=load(); S.cash=200; saveLocalRecord()');assert.equal(JSON.parse(store.get(backup)).cash,120);assert.equal(JSON.parse(store.get(key)).cash,200);
store.set(key,'{broken');assert.equal(run('load().cash'),120);store.set(key,'x'.repeat(400001));assert.equal(run('load().cash'),120);store.set(key,'[]');assert.equal(run('load().cash'),120);
run('S.cash=-5; S.scrap=Infinity; sanitizeSave(S)');assert.equal(run('S.cash'),0);assert.equal(run('S.scrap'),0);
console.log('PASS: 10 security assertions (caps, unknown upgrades, backup, malformed/oversized records, balances)');
