/* ================= v71 economy: one table for every price and payout =================
   Scrap (Armory upgrades, weapon workshop) and hunting cash (gun shop, permits) are read from here by the shop
   screens, the purchase handlers and the debriefs, so a price shown is always the price charged.
   Pacing (Commando, measured with the QA bot): a story mission pays ~470-720 scrap incl. pickups, a world mission ~650.
   First Armory level ~2 missions in, mid levels ~2-3 missions of saving, final levels ~4-5; the whole tree ~2x a
   first campaign's income. A Green Meadow hunt pays ~$170k, Savanna ~$360k, Frozen North ~$400k. */
function rewardAmount(value,mult=1){return Number.isFinite(value)&&value>=0&&Number.isFinite(mult)&&mult>=0?Math.min(1000000000,Math.round(value*mult)):0}
const ECON={
 upg:{dmg:[450,800,1300,2000,3000],rate:[450,800,1300,2000,3000],armor:[400,700,1150,1800,2700],
  speed:[400,650,1000,1500],dash:[400,650,1000,1500],sonar:[600,1100,1800]},
 wmod:{p:[400,650,1000],c:[350,600],h:[350,550,850]},
 gun:{heavy:[400000,1000000,3000000],mag:[300000,750000,2200000],stab:[350000,850000,2600000],bolt:[300000,750000,2400000],
  zoom:[450000,1200000],time:[400000,1000000],spot:[600000]},
 permit:{h1:0,h2:900000,h3:2500000},
 exchange:{cash:250000,scrap:100},     // hunting cash -> scrap (was $50k -> 250, which let one 2-minute hunt out-earn a mission)
 replayReward:.4,                      // share of the mission reward paid on a repeat clear
 replayCollected:.5,                   // share of picked-up scrap kept on a repeat clear (farming guard)
 failCollected:.5,                     // share of picked-up scrap kept when a mission fails
 marksman:.25};                        // sniper 3-star bonus, paid the first time a mission reaches 3 stars
const UPG=[
 {id:'dmg',name:'Dart Payload',desc:'+20% dart damage per level.',max:5},
 {id:'rate',name:'Rapid Loader',desc:'+12% fire rate per level.',max:5},
 {id:'armor',name:'Body Armor',desc:'+20 max armor per level.',max:5},
 {id:'speed',name:'Sprint Boots',desc:'+8% run speed per level.',max:4},
 {id:'dash',name:'Dash Boots',desc:'Dash recharges 0.4 s faster per level.',max:4},
 {id:'sonar',name:'Shock Pulse',desc:'Bigger shock pulse, recharges 1.5 s faster.',max:3,req:'m2'}];
const ET={
 drone:{r:15,hp:3,spd:120,dmg:10,scrap:[2,3]},
 trooper:{r:17,hp:6,spd:95,dmg:8,scrap:[2,4]},
 eel:{r:13,hp:4,spd:105,dmg:14,scrap:[2,4]},
 turret:{r:22,hp:12,spd:0,dmg:8,scrap:[3,5],stat:true},
 mine:{r:13,hp:1,spd:0,dmg:28,scrap:[0,0],stat:true},
 pylon:{r:30,hp:12,spd:0,dmg:0,scrap:[6,8],stat:true,obj:true},
 relay:{r:32,hp:12,spd:0,dmg:0,scrap:[6,8],stat:true,obj:true},
 node:{r:20,hp:22,spd:0,dmg:8,scrap:[1,2],stat:true},
 torpedo:{r:10,hp:2,spd:165,dmg:16,scrap:[0,0]},
 sentinel:{r:26,hp:22,spd:0,dmg:9,scrap:[6,9],stat:true,obj:true,armored:true},
 hammer:{r:46,hp:170,spd:0,dmg:18,scrap:[0,0],boss:'RAM TANK'},
 crab:{r:62,hp:280,spd:0,dmg:18,scrap:[0,0],boss:'SIEGE WALKER'},
 vex:{r:52,hp:360,spd:0,dmg:18,scrap:[0,0],boss:'COMMANDER VEX · GUNSHIP'},
 crown:{r:72,hp:460,spd:0,dmg:20,scrap:[0,0],boss:'THUNDERHEAD CORE'}};
ET.icewall={r:78,hp:46,spd:0,dmg:0,scrap:[4,6],stat:true,obj:true};ET.seal={r:34,hp:14,spd:0,dmg:0,scrap:[3,5],stat:true,obj:true};ET.koko={r:30,hp:420,spd:0,dmg:14,scrap:[0,0],boss:'KOKO THE FOX'};
const KILLABLE={drone:1,trooper:1,eel:1,turret:1};

