/* 5.1: bounded ammo and fresh, same-weapon visual muzzle. */
function combatAmmo51(n,max){return Number.isFinite(n)&&Number.isFinite(max)?Math.max(0,Math.min(Math.floor(max),Math.floor(n))):0}
function combatVisualMuzzle51(g,P){if(!g.v3||viewMode()==='fp')return null;const h=V3.hero,s=h&&h.visible&&h.userData.sold,m=s&&s.muz;if(!m||s.muzKey!==P.weapon||s.muzGame!==g||!Number.isFinite(g.t)||!Number.isFinite(s.muzT)||Math.abs(g.t-s.muzT)>.12)return null;return [m.x,m.y,m.z].every(Number.isFinite)&&Math.hypot(m.x-P.x,m.z-P.y)<120?m:null}

/* 5.7.2: visual-only origin; never alter collision trajectory. */
function combatMuzzle572(g,P){if(!g.v3)return null;if(viewMode()!=='fp')return combatVisualMuzzle51(g,P);const m=V3.fpMuzzle,p=m&&m.point;return m&&m.game===g&&m.key===P.weapon&&Number.isFinite(g.t)&&Number.isFinite(m.t)&&Math.abs(g.t-m.t)<=.12&&p&&[p.x,p.y,p.z].every(Number.isFinite)?p:null}
function tracerLength572(b,spd,len){if(!b.visualStart)return len;return Math.max(.01,Math.min(len,Math.max(0,((b.l0??b.life)-b.life)*spd)))}

/* 5.7.4: the tracer is drawn on the path the round visibly takes: from the barrel tip straight to the aim point
   (the offset to the true line fades over the whole distance to the target, b.cd, not in the first 110 units),
   and on the first frame the streak starts at the barrel so the shot never seems to come from behind the gun */
function tracerSeg573(P,b,spd,ang,len){const tr=Math.max(0,((b.l0||b.life)-b.life)*spd);prjPos(P.p,b,spd,tr);
 if(!b.visualStart){P.q.setFromAxisAngle(P.y,-ang);return len}
 const t0=b.vd?Math.max(0,tr-len):0;b.vd=1;const tl=P.tl||(P.tl=new THREE.Vector3()),dv=P.dv||(P.dv=new THREE.Vector3()),ax=P.ax||(P.ax=new THREE.Vector3(1,0,0));
 prjPos(tl,b,spd,t0);dv.subVectors(P.p,tl);const d=dv.length();
 if(!(d>.01)||!Number.isFinite(d)){P.q.setFromAxisAngle(P.y,-ang);return .01}
 P.q.setFromUnitVectors(ax,dv.multiplyScalar(1/d));return d}
function tracerConverge573(b){const sp=Math.hypot(b.vx,b.vy),rng=(b.l0||b.life)*sp;return Math.max(110,Math.min(b.hd||rng,rng||110))}
