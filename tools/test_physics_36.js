const fs=require('fs'),assert=require('assert'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'../src/sections');
const read=p=>fs.readFileSync(path.join(root,fs.readdirSync(root).find(x=>x.startsWith(p))),'utf8');
const ctx={hyp:Math.hypot,Math,ICE_T:5,pPush(g,p){if(p.x>10&&p.x<20){p.x=10;p.vx=0}},edgeStop(){}};vm.createContext(ctx);
vm.runInContext(read('12-').match(/function movePlayerPhysics[^\n]+/)[0],ctx);
let p={x:0,y:0,vx:780,vy:0,r:10};ctx.movePlayerPhysics({v3:true,m:{},en:[]},p,.05);assert(p.x<=10);assert.equal(p.vx,0);
p={x:0,y:0,vx:100,vy:20,r:10};ctx.movePlayerPhysics({v3:false,m:{},en:[]},p,.05);assert(Math.abs(p.x-5)<1e-9);assert(Math.abs(p.y-1)<1e-9);
const src=read('09-');const fn=src.slice(src.indexOf('function pushOut('),src.indexOf('return hit}',src.indexOf('function pushOut('))+11);ctx.cageFix=()=>false;vm.runInContext(fn,ctx);p={x:50,y:50,vx:0,vy:0};ctx.pushOut({w:200,h:200,rocks:[{x:50,y:50,cr:10}]},p,5);assert.equal(p.x,65);assert.equal(p.y,50);
console.log('3 physics regression tests passed (mocked collision and real pushOut)');
