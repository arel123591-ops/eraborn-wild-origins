/* gives the three.js loader in a test the game's own unpacking of 16-bit models (src/sections/47-assets.js) */
const fs=require('fs'),path=require('path');
module.exports=T=>{const s=fs.readFileSync(path.join(__dirname,'../src/sections/47-assets.js'),'utf8'),i=s.indexOf('function unpack182');const f=new Function(s.slice(i)+';return{unpack182,glb182,loader182}')();if(T)f.loader182(T);return f};
