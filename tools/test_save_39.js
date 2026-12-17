const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync('src/sections/05-save.js','utf8').split('const SAVE_HAD=')[0];
let raw;const ctx={ECON:{upg:{},gun:{}},reduceMotion:false,DIFF:[{}, {}, {}],ALLIES:[],localStorage:{getItem:()=>raw}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('src/sections/52-retention.js','utf8'),ctx);vm.runInContext(src,ctx);
function load(v){raw=JSON.stringify(v);return vm.runInContext('load()',ctx)}
let s=load({v:3,cash:123,cleared:{m1:true},set:{res:2,fcap:60,sound:false,gq:9,batt:true}});assert.equal(s.cash,123);assert.equal(s.cleared.m1,true);assert.equal(s.set.res,2);assert.equal(s.set.fcap,60);assert.equal(s.set.sound,false);assert.equal(s.set.gq,9);assert.equal(s.set.batt,true);
s=load({set:{res:999,fcap:-5,sound:'false',batt:'yes',gq:99,view:123}});assert.equal(s.set.res,1);assert.equal(s.set.fcap,0);assert.equal(s.set.sound,true);assert.equal(s.set.batt,undefined);assert.equal(s.set.gq,undefined);assert.equal(s.set.view,undefined);
raw='{broken';assert.equal(vm.runInContext('load().cash',ctx),0);console.log('14 save assertions passed');
