// 69.0 real cities: every city has a complete kit, the style lists that feed the seeded layout kept their lengths, monuments and districts are never restyled.
const fs=require('fs'),assert=require('assert');
const D=__dirname+'/../src/sections/',S=f=>fs.readFileSync(D+fs.readdirSync(D).find(x=>x.startsWith(f)),'utf8'),src=S('93-'),city=S('33-');
const G700=(l,g,k,c,s,o)=>Object.assign({lift:l,gamma:g,gain:k,con:c,sat:s},o);
const CITY690=new Function('G700',src.slice(src.indexOf('const CITY690='),src.indexOf('/* colours and materials only'))+';return CITY690')(G700);
const keys=t=>new Set([...src.slice(src.indexOf('const '+t+'={'),src.indexOf('};',src.indexOf('const '+t+'={'))).matchAll(/(?:^|[ ,{])(\w+):\(\)=>/gm)].map(m=>m[1]));
const FIX=keys('FIX69'),ROOF=keys('ROOF69'),CAR=keys('CAR69'),SET=new Function('return '+src.match(/const SET69=(\{.*?\});/)[1])();
const walls=new Set([...src.slice(src.indexOf('const WALL69={'),src.indexOf('const GAIN69')).matchAll(/^ (\w+):`/gm)].map(m=>m[1]));
for(const[k,c]of Object.entries(CITY690)){assert(walls.has(c.wall),k+' wall');assert(SET[c.win],k+' windows');for(const q of SET[c.win].slice(0,3))if(q)assert(FIX.has(q),k+' '+q);for(const q of c.roof)assert(ROOF.has(q)||/^(dish|tank)$/.test(q),k+' roof '+q);if(c.car)assert(CAR.has(c.car[0]),k+' car');assert.equal(c.words.length,8,k+' signs');for(const v of[...c.fx.gamma,...c.fx.gain])assert(v>.8&&v<1.5,k+' grade')}
// the layout random stream reads only fac.length, fl, win and shop: the restyle may change colours, nothing else
const p=src.slice(src.indexOf('(function(){const P='),src.indexOf('function city690'));assert(!/\b(fac|fl|win|shop|lm|cars|clean|paved)\s*:/.test(p),'layout inputs must not change');
assert(/if\(!st\|\|st\.d7/.test(src),'districts keep their own kits');assert(!/cityLandmark\s*=/.test(src),'monuments are not replaced');
console.log('PASS 69.0 cities',Object.keys(CITY690).length);
