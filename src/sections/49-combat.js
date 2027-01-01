/* 5.1: bounded ammo and fresh, same-weapon visual muzzle. */
function combatAmmo51(n,max){return Number.isFinite(n)&&Number.isFinite(max)?Math.max(0,Math.min(Math.floor(max),Math.floor(n))):0}
function combatVisualMuzzle51(g,P){if(!g.v3||viewMode()==='fp')return null;const h=V3.hero,s=h&&h.visible&&h.userData.sold,m=s&&s.muz;if(!m||s.muzKey!==P.weapon||s.muzGame!==g||(s.muzEra??null)!==(g.tf?.era??null)||!Number.isFinite(g.t)||!Number.isFinite(s.muzT)||Math.abs(g.t-s.muzT)>.12)return null;return [m.x,m.y,m.z].every(Number.isFinite)&&Math.hypot(m.x-P.x,m.z-P.y)<120?m:null}

/* 5.7.2: visual-only origin; never alter collision trajectory. */
function combatMuzzle572(g,P){if(!g.v3||g.car170)return null;if(viewMode()!=='fp')return combatVisualMuzzle51(g,P);const m=V3.fpMuzzle,p=m&&m.point;return m&&m.game===g&&m.key===P.weapon&&(m.era??null)===(g.tf?.era??null)&&(!Number.isFinite(m.px)||!Number.isFinite(m.pz)||Math.hypot(m.px-P.x,m.pz-P.y)<120)&&Number.isFinite(g.t)&&Number.isFinite(m.t)&&Math.abs(g.t-m.t)<=.12&&p&&[p.x,p.y,p.z].every(Number.isFinite)?p:null}
function tracerLength572(b,spd,len){if(!b.visualStart)return len;return Math.max(.01,Math.min(len,Math.max(0,Number.isFinite(b.td)?b.td:((b.l0??b.life)-b.life)*spd)))}

/* 5.9: shared gameplay helpers. Preserve the existing visual muzzle and weapon balance. */
function combatTarget59(e){return !!e&&!e.dead&&!e.friend&&!e.ally}
function combatAimTarget59(e){return combatTarget59(e)&&!e.open&&!e.cloak&&e.type!=='mine'}
function combatHeight59(b,start,travel,f){
 if(!(Number.isFinite(b.hv1)&&Number.isFinite(b.hd)&&b.hd>0))return b.h;
 const h=Number.isFinite(b.h)?b.h:42,t=Math.max(0,Math.min(1.4,(start+travel*f)/b.hd));
 return h+(b.hv1-h)*t;
}
/* Exit fraction of a segment from the padded map. Infinity means no exit in this step. */
function combatExit59(L,x,y,dx,dy){
 const lo=-20,hiX=L.w+20,hiY=L.h+20;
 if(x<lo||y<lo||x>hiX||y>hiY)return 0;
 let t=Infinity;
 if(dx>0&&x+dx>hiX)t=Math.min(t,(hiX-x)/dx);
 if(dx<0&&x+dx<lo)t=Math.min(t,(lo-x)/dx);
 if(dy>0&&y+dy>hiY)t=Math.min(t,(hiY-y)/dy);
 if(dy<0&&y+dy<lo)t=Math.min(t,(lo-y)/dy);
 return t;
}
function combatCarry59(held,prior,dt,interval){return held&&prior>0&&prior<dt?Math.max(0,interval-Math.min(dt-prior,interval*.5)):interval}
function bossCue59(b){
 if(!b||b.dead||b.intro>0)return '';
 if(b.cloak)return 'CLOAKED · WAIT FOR REAPPEARANCE';
 if(b.shieldUp||b.st==='shielded')return b.type==='crown'?'SHIELD ACTIVE · BREAK THE NODES':'SHIELD ACTIVE';
 if(b.type==='hammer'&&b.st==='dazed')return 'RECOVERY WINDOW';
 if(b.type==='crown'&&b.st==='open')return 'CORE EXPOSED';
 if((b.type==='hammer'||b.type==='koko')&&b.st==='wind')return 'ATTACK INCOMING';
 if(b.type==='koko'&&b.st==='charge'||b.type==='hammer'&&b.st==='charge')return 'DODGE';
 if(b.type==='crab'&&(b.st==='claw'||b.st==='mortar'))return 'INCOMING VOLLEY';
 return '';
}
/* 5.7.4: the tracer is drawn on the path the round visibly takes: from the barrel tip straight to the aim point
   (the offset to the true line fades over the whole distance to the target, b.cd, not in the first 110 units),
   and on the first frame the streak starts at the barrel so the shot never seems to come from behind the gun */
function tracerSeg573(P,b,spd,ang,len){const tr=Number.isFinite(b.td)?b.td:Math.max(0,((b.l0||b.life)-b.life)*spd);prjPos(P.p,b,spd,tr);
 if(!b.visualStart){P.q.setFromAxisAngle(P.y,-ang);return len}
 /* 6.7.2: for the first ~50 ms the streak stays joined to the barrel (tail pinned at the muzzle), then it detaches smoothly and shrinks to its normal length, so the shot reads as leaving the gun on every frame rate */
 const age=Math.max(0,(b.l0||b.life)-b.life),t0=Math.max(0,tr-len-spd*Math.max(0,.07-age));b.vd=1;const tl=P.tl||(P.tl=new THREE.Vector3()),dv=P.dv||(P.dv=new THREE.Vector3()),ax=P.ax||(P.ax=new THREE.Vector3(1,0,0));
 prjPos(tl,b,spd,t0);dv.subVectors(P.p,tl);const d=dv.length();
 if(!(d>.01)||!Number.isFinite(d)){P.q.setFromAxisAngle(P.y,-ang);return .01}
 P.q.setFromUnitVectors(ax,dv.multiplyScalar(1/d));return d}
function tracerConverge573(b){const sp=Math.hypot(b.vx,b.vy),rng=(b.l0||b.life)*sp;return Math.max(110,Math.min(b.hd||rng,rng||110))}
