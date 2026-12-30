const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={ruins260,ruinFrame260,reduceMotion};window.cap88=');
for(const quiet of [true,false])new Function('require','process',prefix.replace('matchMedia:()=>({matches:false',"matchMedia:q=>({matches:q.includes('reduced-motion')&&"+quiet)+`
const f=c.u108;
const s={gw:220,ax:500,y0:620,era:[[],[]]},g={tf:{s,site:'rome',t:-1,era:1,wave:{x:400,y:510,t:.27}},m:{seed:7}};
const mesh=f.ruins260(g),geo=mesh.geometry,un=mesh.material.uniforms;
ns.S.set.batt=false;
const render=()=>f.ruinFrame260(g,()=>mesh,1,false);
assert.equal(f.reduceMotion,${quiet});render();if(!f.reduceMotion){assert.equal(geo.drawRange.count,geo.index.count);
assert.equal(un.wave26.value.w,1);assert(un.wave26.value.z<1e6);
}else{assert.equal(geo.drawRange.count,mesh.userData.primary);
assert.equal(un.wave26.value.w,0);assert.equal(un.wave26.value.z,1e6);
}if(!f.reduceMotion){g.tf.era=0;g.tf.wave=null;render();
assert.equal(un.clock26.value.y,0);assert.equal(geo.drawRange.count,mesh.userData.resting);
}
console.log('PASS 133 active, reduced, resting index counts',geo.index.count,mesh.userData.primary,mesh.userData.resting)
`)(require,process)
