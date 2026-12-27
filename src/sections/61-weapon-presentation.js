/* 6.8: mission-local presentation clock. No weapon balance, hit geometry or aim changes.
   All profile numbers are fictional animation units, not physical specifications. */
const HAND68=Object.freeze({
 darts:{kick:.77,settle:12,flash:.075,equip:.24,style:'compact',fx:true},
 smg:{kick:.46,settle:16,flash:.065,equip:.22,style:'compact',fx:true},
 shotgun:{kick:1.12,settle:10,flash:.09,equip:.30,style:'broad',fx:true},
 launcher:{kick:1.18,settle:9,flash:.10,equip:.34,style:'arc',fx:false},
 sniper:{kick:1.03,settle:10,flash:.085,equip:.32,style:'long',fx:true},
 sunbow:{kick:.28,settle:10,flash:.06,equip:.25,style:'relic',fx:false},
 qinbow:{kick:.40,settle:12,flash:.07,equip:.27,style:'relic',fx:false},
 blowgun:{kick:.15,settle:18,flash:.045,equip:.20,style:'relic',fx:false},
 pilum:{kick:.38,settle:10,flash:.06,equip:.28,style:'relic',fx:false}
});
function handling68Profile(key){return Object.prototype.hasOwnProperty.call(HAND68,key)?HAND68[key]:HAND68.darts}
const handling68Num=(v,d=0)=>Number.isFinite(v)?v:d;
const handling68Unit=v=>Math.max(0,Math.min(1,handling68Num(v)));
function handling68Smooth(v){v=handling68Unit(v);return v*v*(3-2*v)}
function handling68ReloadPose(p){p=handling68Unit(p);return p<.24?handling68Smooth(p/.24):p<.68?1:handling68Smooth((1-p)/.32)}
function handling68Active(g){return !!(g&&g.P&&g.P.hp>0&&!g.snipe&&!g.mini&&!(g.winT>0)&&!(g.failT>0))}
function handling68Advance(g,P){
 const now=handling68Num(g.t),key=P.weapon,era=g.tf?.era??null;
 let s=P.handling68;
 if(!s||s.key!==key||now<s.t){
  const swapped=!!(s&&s.key!==key&&now>=s.t);
  s=P.handling68={key,era,t:now,kick:0,flashUntil:-1,shot:-1,seq:0,shown:0,swap:swapped?now:-1,progress:0,reloadPose:0,equipPose:0,loading:false,hit:'',hitUntil:-1,flash:false};
 }
 if(s.era!==era){s.era=era;s.kick=0;s.flashUntil=-1;s.shot=-1;s.prev56=-1;s.shown=s.seq;s.hit='';s.hitUntil=-1;s.swap=-1}
 const prof=handling68Profile(key),elapsed=Math.max(0,now-s.t);
 s.kick*=Math.exp(-prof.settle*elapsed);if(s.kick<.002)s.kick=0;s.t=now;
 return s
}
function handling68Tick(g){
 if(!g||!g.P)return null;
 const P=g.P,s=handling68Advance(g,P),now=s.t,prof=handling68Profile(s.key);
 const active=handling68Active(g),duration=curW(P).rl;
 s.loading=!!(active&&P.reloadT>0&&duration>0&&! (P.frenzy>0));
 if(!active||s.loading)s.prev56=-1;
 s.progress=s.loading?handling68Unit(1-P.reloadT/duration):0;
 s.reloadPose=s.loading?handling68ReloadPose(s.progress):0;
 s.equipPose=active&&s.swap>=0?1-handling68Smooth((now-s.swap)/prof.equip):0;
 s.flash=active&&now<s.flashUntil;
 if(!active){s.kick=0;s.flashUntil=-1;s.hit='';s.hitUntil=-1;s.swap=-1;s.shown=s.seq}
 if(now>=s.hitUntil)s.hit='';
 if(g.v3&&!g.snipe&&typeof V3!=='undefined')V3.recoil=s.kick;
 return s
}
function handling68Shot(g,P){
 if(!handling68Active(g)||g.P!==P)return;
 const s=handling68Advance(g,P),p=handling68Profile(s.key);
 s.kick=Math.min(1.4,Math.max(s.kick,p.kick)+Math.min(.18,s.kick*.14));
 s.prev56=s.shot>=0&&s.t>s.shot&&s.t-s.shot<.345?s.shot:-1;
 s.shot=s.t;s.seq++;s.flashUntil=s.t+p.flash;s.flash=true;return s
}
function handling68Switch(g,P){
 if(!g||g.P!==P)return;
 handling68Tick(g);
 // Invalidate legacy cached recoil when switching before the next simulation/render.
 if(typeof WS!=='undefined'){WS.rc=0;WS.rv=0}
}
function handling68View(g){
 const s=g?.P?.handling68;
 return handling68Active(g)&&s&&s.key===g.P.weapon&&s.era===(g.tf?.era??null)?s:null
}
function handling68Effect(s,now){
 // Consume at most once per shot. A slow render skips old effects rather than replaying a backlog.
 if(!s||s.seq===s.shown)return false;
 s.shown=s.seq;
 return now>=s.shot&&now<s.flashUntil
}
function handling68Impact(g,kind){
 const s=handling68View(g);
 if(!s||!['hit','blocked','defeated'].includes(kind))return;
 // A multi-target effect must not replace a confirmed defeat with a weaker marker during its brief display interval.
 if(s.hit==='defeated'&&s.hitUntil>g.t&&kind!=='defeated')return;
 if(s.hit==='hit'&&s.hitUntil>g.t&&kind==='blocked')return;
 s.hit=kind;s.hitUntil=g.t+.32;
}
function handling68Label(g){
 const s=handling68View(g);
 if(!s)return '';
 if(s.loading)return 'RELOADING '+Math.min(90,Math.floor(s.progress*10)*10)+'%';
 return s.hit==='blocked'?'BLOCKED':s.hit==='defeated'?'TARGET DOWN':s.hit==='hit'?'HIT':''
}
function handling68Stats(g){
 const s=handling68View(g);return s?{weapon:s.key,shots:s.seq,loading:s.loading,progress:Math.round(s.progress*100),pose:Math.round(s.reloadPose*100),flash:s.flash,impact:s.hit}:null
}
if(window.__QA)window.__WEAPON68={profile:handling68Profile,pose:handling68ReloadPose,tick:handling68Tick,view:handling68View,shot:handling68Shot,sw:handling68Switch,consume:handling68Effect,hit:handling68Impact,label:handling68Label,stats:handling68Stats,reload:typeof doReload==='function'?doReload:null,select:typeof selectWeapon==='function'?selectWeapon:null,fire:typeof fireWeapon==='function'?fireWeapon:null,muzzle:typeof combatMuzzle572==='function'?combatMuzzle572:null,photo:typeof pvmFrame==='function'?pvmFrame:null,overlay:typeof drawFPWeapon==='function'?drawFPWeapon:null,photoAsset:(key,im)=>{FPW[key].img=im},photoState:()=>({on:PVM.on,shells:PVM.shells?.list.length||0,smoke:PVM.smoke?.filter(s=>s.t<1.2).length||0,flash:!!PVM.flash?.visible,muzzle:V3.fpMuzzle?.point})};
