const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');process.chdir(root);
const cap=path.join(root,'node_modules','@capacitor','cli','bin','capacitor');
function run(cmd,args){const r=spawnSync(cmd,args,{stdio:'inherit'});if(r.error)throw r.error;if(r.status!==0)process.exit(r.status||1);}
const action=process.argv[2],platforms=process.argv.slice(3);
if(!['init','sync'].includes(action)||platforms.some(p=>!['android','ios'].includes(p)))throw Error('Usage: native_40.cjs init|sync [android|ios]');
if(!fs.existsSync(cap))throw Error('Run npm install first');
const targets=platforms.length?platforms:process.platform==='darwin'?['android','ios']:['android'];
if(targets.includes('ios')&&process.platform!=='darwin')throw Error('iOS requires macOS and Xcode');
run('python3',['tools/build_web.py']);run('python3',['tools/package_web_39.py']);
for(const p of targets){if(!fs.existsSync(p)){if(action!=='init')throw Error('Run native:init first');run(process.execPath,[cap,'add',p]);}run(process.execPath,[cap,'sync',p]);}
