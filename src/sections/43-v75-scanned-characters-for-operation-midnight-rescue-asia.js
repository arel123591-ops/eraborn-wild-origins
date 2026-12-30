/* ================= v75: scanned characters for Operation Midnight Rescue + Asia ================
   Two mercenary variants (helmet, red beret) replace the stock scanned trooper in OMR and Asia missions,
   Everett Sterling gets a scanned body with a hand-held portal scanner, and the Midnight Tactical hero skin
   is granted by Asia completion (see HSKINS). All three scans use the same 24-joint rig as the stock
   soldier, so they ride the existing procedural rig through soldAttach; if a scan fails to load the old
   look stays. Stats, hitboxes and AI are untouched: this is visual only. */
const MERC_V=['merc_helm','merc_beret'];
/* low tier: phones on the Performance resolution setting keep the 6k-triangle stock trooper (each merc scan is 20k) */
function mercLow(){try{return !!(MOB&&resMode()===0)}catch(_){return false}}
function mercOn(){const m=(typeof G!=='undefined'&&G&&G.m)?G.m:null;return !!(m&&(m.omr||m.cont==='as'||m.setup==='city'))&&!mercLow()}
function mercPreload(){if(!mercOn())return;for(const k of MERC_V)scanLoad(k);if(G.m.omr)scanLoad('everett')}
let mercN=0;
function mercAttach(h,e){if(!mercOn()||h.userData.sold)return false;
 if(e&&e.rank!==undefined&&e.rank<2)return false;/* v81 sniper cities: privates and corporals keep the stock trooper, NCOs the helmet scan, officers the beret scan */
 const k=e&&e.rank!==undefined?(e.rank>=4?'merc_beret':'merc_helm'):MERC_V[(e&&Number.isFinite(e.id)?e.id:mercN++)&1];const S0=scanLoad(k);if(!S0.src)return false;
 if(!soldAttach(h,e,{src:S0.src,skin:root=>heroSkin(root,k==='merc_helm'?'field97':'officer97'),fail:()=>{S0.fail=true},hScale:1.0}))return false;
 const u=h.userData.sold;u.hero=false;u.keepArms=false;u.e=e;u.merc=k;
 try{soldRifle(u.gun)}catch(err){console.warn('mercRifle',err)}return true}
/* portal scanner: a grey handset with a glowing blue ring, held in Everett's right hand (a prop, not baked in) */
function omrScanner(s){const T=THREE,g=new T.Group(),body=v3S('#5b6068',{rough:.45,metal:.55}),dark=v3S('#22252a',{rough:.6});
 v3M(g,'box',dark,1.6*s,4.4*s,1.4*s,0,-1.6*s,0);v3M(g,'box',body,4.2*s,2.6*s,2.2*s,1.4*s,-4.4*s,0);
 const ring=new T.Mesh(new T.TorusGeometry(1.3*s,.32*s,8,20),new T.MeshBasicMaterial({color:0x4fc8ff,toneMapped:false}));ring.position.set(3.6*s,-4.4*s,0);ring.rotation.y=Math.PI/2;g.add(ring);
 const core=new T.Mesh(new T.SphereGeometry(.7*s,10,8),new T.MeshBasicMaterial({color:0xbff0ff,toneMapped:false}));core.position.copy(ring.position);g.add(core);g.userData.ring=ring;return g}
function omrScannerOn(o){const ud=o.userData,u=ud.u;if(ud.scanner||!u||!u.arms)return;
 const side=a=>{a[0].getWorldPosition(_v1);ud.h.worldToLocal(_v1);return _v1.z};const arm=side(u.arms[0])>side(u.arms[1])?u.arms[0]:u.arms[1];
 const sc=omrScanner(.98);(arm[2]||arm[1]).add(sc);ud.scanner=sc}
/* swap Everett's procedural body for the scan once it has loaded; the procedural rig keeps driving the walk */
function omrEvScan(o){const ud=o.userData;if(ud.evDone)return;const S0=SCANV.everett||scanLoad('everett');if(S0.fail){ud.evDone=1;return}if(!S0.src)return;ud.evDone=1;
 try{if(soldAttach(ud.h,null,{src:S0.src,skin:heroSkin,fail:()=>{S0.fail=true},hScale:1.0})){const u=ud.h.userData.sold;u.hero=false;u.keepArms=false;u.e={flash:0};
  if(ud.scanner)ud.scanner.traverse(x=>{if(x.isMesh)x.visible=true});if(ud.u.rope)ud.u.rope.traverse(x=>{if(x.isMesh)x.visible=true})}}catch(err){S0.fail=true;console.warn('everett',err)}}
/* existing saves that already meet a skin's goal get it once, with a notice, on the next boot */
setTimeout(()=>{try{const n=hskinsNew();if(n.length){persist();for(const sk of n)toast('New hero skin: '+sk.name,'Equip it in the Armory · Hero skins')}}catch(_){}},1800);
/* QA hook (only under window.__QA, like __NS) */
let TF_DIRTY=0;
