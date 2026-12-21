const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context={G:{P:{x:0,y:0},v3:true,yaw:0},S:{set:{sound:true}},Math,Number};
vm.createContext(context);vm.runInContext(fs.readFileSync('src/sections/06-audio.js','utf8')+'\n'+fs.readFileSync('src/sections/62-audio-director.js','utf8')+'\nthis.audio=A;',context);
const a=context.audio;a.ctx={currentTime:1};a.fxBus={};a.spatial=[{g:{gain:{}},p:{pan:{}},until:0},{g:{gain:{}},p:{pan:{}},until:0}];
assert.strictEqual(a.spatialBus(0,420),a.spatial[0].g);assert.strictEqual(a.spatial[0].p.pan.value,1);assert.strictEqual(a.spatial[0].g.gain.value,.5);a.spatialBus(0,-420);assert.strictEqual(a.spatial[1].p.pan.value,-1);assert.strictEqual(a.spatialBus(0,0),null);assert.strictEqual(a.spatialBus(undefined,0),a.fxBus);console.log('PASS 3.8 spatial regression: original panning/attenuation, 6.9 saturation safely drops instead of loud centered playback');
