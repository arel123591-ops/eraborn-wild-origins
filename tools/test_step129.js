const fs=require('fs');
const prefix=fs.readFileSync('tools/test_graffiti151.js','utf8').split('function inspect88(')[0].replace('window.cap88=', 'window.u108={impact129,beat129};window.cap88=');
new Function('require','process',prefix+`
const f=c.u108;
const panel=x=>({x,y:15,hw:4,infill108:true,hp108:4});
const near=panel(10),far=panel(400),wall={x:10,y:15,hp108:4};
const g={v3:true,t:2,L:{urb:{gallery100:{parts:[far,wall,near]}},decks:[near,far,wall]}};
const boss={type:'hammer',hp:12,x:12,y:15};
f.impact129(g,boss,2);assert(near.broken100);assert.deepEqual(g.L.decks,[far,wall]);
g.t+=.2;assert(f.beat129(g)>0);g.t+=.4;assert(f.beat129(g)<0);g.t++;assert.equal(f.beat129(g),0);
g.failT=1;boss.x=400;f.impact129(g,boss,3);assert.equal(far.hp108,4);
console.log('PASS 129 proximity, collapse, camera decay and fail guard')
`)(require,process)
