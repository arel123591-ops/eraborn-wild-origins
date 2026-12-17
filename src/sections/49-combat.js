/* 5.1: bounded ammo and fresh, same-weapon visual muzzle. */
function combatAmmo51(n,max){return Number.isFinite(n)&&Number.isFinite(max)?Math.max(0,Math.min(Math.floor(max),Math.floor(n))):0}
function combatVisualMuzzle51(g,P){if(!g.v3||viewMode()==='fp')return null;const h=V3.hero,s=h&&h.visible&&h.userData.sold,m=s&&s.muz;if(!m||s.muzKey!==P.weapon||s.muzGame!==g||!Number.isFinite(g.t)||!Number.isFinite(s.muzT)||Math.abs(g.t-s.muzT)>.12)return null;return [m.x,m.y,m.z].every(Number.isFinite)&&Math.hypot(m.x-P.x,m.z-P.y)<120?m:null}

/* 5.7.2: visual-only origin; never alter collision trajectory. */
function combatMuzzle572(g,P){if(!g.v3)return null;if(viewMode()!=='fp')return combatVisualMuzzle51(g,P);const m=V3.fpMuzzle,p=m&&m.point;return m&&m.game===g&&m.key===P.weapon&&Number.isFinite(g.t)&&Number.isFinite(m.t)&&Math.abs(g.t-m.t)<=.12&&p&&[p.x,p.y,p.z].every(Number.isFinite)?p:null}
function tracerLength572(b,spd,len){if(!b.visualStart)return len;return Math.max(.01,Math.min(len,Math.max(0,((b.l0??b.life)-b.life)*spd)))}
