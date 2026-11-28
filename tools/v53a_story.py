#!/usr/bin/env python3
"""v53a: remove the Spider Walker story mission (m5) and General Kane. Koko the Fox speaks wherever Kane did (radio /
screens, he is still met in person only in the final mission); the gunship is flown by Commander Vex, Koko's commander."""
import sys, re
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def rep(a, b, n=1):
    global s
    c = s.count(a); assert c == n, (c, a[:110]); s = s.replace(a, b)

# ---- 1. remove the Spider Walker mission; FRENZY now unlocks on Jammer Towers (same point in the story)
i = s.find(" {id:'m5',act:1,name:'Spider Walker'"); j = s.find(" {id:'m6'", i); assert i > 0 and j > i
s = s[:i] + s[j:]
rep("{id:'m4',act:1,name:'Jammer Towers',kind:'Mission',w:2600,h:1700,seed:606,reward:240,secret:'i14',",
    "{id:'m4',act:1,name:'Jammer Towers',kind:'Mission',w:2600,h:1700,seed:606,reward:260,secret:'i14',unlock:'frenzy',")
rep('win:[["MIRA","The storm grid just lost a third of its power. Kane will not like that."]]}},',
    'win:[["MIRA","The storm grid just lost a third of its power. And the towers\' power cell unlocks FRENZY MODE."],["KOKO","You broke my towers, little fish. Enjoy it while it lasts."]]}},')
rep("crab:{r:62,hp:280,spd:0,dmg:18,scrap:[0,0],boss:'SPIDER WALKER'}", "crab:{r:62,hp:280,spd:0,dmg:18,scrap:[0,0],boss:'SIEGE WALKER'}")

# ---- 2. story cutscenes follow mission order: merge the old post3/post4, then shift every later key down by one
rep("post3:{shots:[{bg:'command',lines:[['KANE','He broke my towers? Send the Walker. And move Dr. Navon to the Frozen Pass.']]}]},\n post4:{shots:[{bg:'canyon',lines:[['MIRA','The prisoner list. Lena was moved north, to the Frozen Pass.'],['ARI','Then I am going north.']]}]},",
    "post3:{shots:[{bg:'command',lines:[['KOKO','He broke my towers? Then move Dr. Navon to the Frozen Pass. Tonight.']]},{bg:'canyon',lines:[['MIRA','The prisoner list. Lena was moved north, to the Frozen Pass.'],['ARI','Then I am going north.']]}]},")
a = s.find("const CUTS="); b = s.find("\n", s.find("const CUT_NAMES")); seg = s[a:b]
ren = {'pre5': 'pre4', 'post5': 'post4', 'pre6': 'pre5', 'post6': 'post5', 'pre7': 'pre6', 'pre8': 'pre7', 'post8': 'post7'}
seg = re.sub(r"\b(pre5|post5|pre6|post6|pre7|pre8|post8)\b", lambda m: ren[m.group(1)], seg)
seg = seg.replace("['Chapter 2 · Red Canyon',['pre2','post2','post3','post4']]", "['Chapter 2 · Red Canyon',['pre2','post2','post3']]")
seg = seg.replace("post3:'Kane Strikes Back',post4:'Go North',", "post3:'Go North',")
seg = seg.replace("pre5:'The General'", "pre5:'The Commander'")
s = s[:a] + seg + s[b:]
rep('data-cut="post8">Watch the ending', 'data-cut="post7">Watch the ending')
rep("'Continue story · Chapter '+(['1','1','2','2','2','3','3','4','4'][nx])", "'Continue story · Chapter '+(['1','1','2','2','3','3','4','4'][nx])")

# ---- 3. Kane -> Koko (voice) / Commander Vex (gunship pilot)
pairs = [
 ("Built as a weapon in General Kane's lab, NerfShark broke out with the help of the scientist who made him. Now the walking shark commando must stop Kane's storm machine before it drowns the valley.",
  "Built as a weapon in Koko the Fox's secret lab, NerfShark broke out with the help of the scientist who made him. Now the walking shark commando must stop Koko's storm machine before it drowns the valley."),
 ("Built as a weapon in General Kane's lab, NerfShark escaped with the help of Dr. Lena Navon. Now the walking shark commando must stop Kane's Thunderhead storm machine and bring Lena home.",
  "Built as a weapon in Koko the Fox's secret lab, NerfShark escaped with the help of Dr. Lena Navon. Now the walking shark commando must stop Koko's Thunderhead storm machine and bring Lena home."),
 ("Iron Fang is run by General Kane for a boss nobody has ever seen.", "Iron Fang answers to Koko the Fox, a boss nobody has ever seen in person."),
 ("General Kane sent his Ram Tank", "Koko sent his Ram Tank"),
 ('["MIRA","And I hear rotors. Kane is coming in person."]', '["MIRA","And I hear rotors. Koko\'s commander, Vex, is coming in person."]'),
 ("{id:'m7',act:2,name:'General Kane',kind:'Boss'", "{id:'m7',act:2,name:'Commander Vex',kind:'Boss'"),
 ("General Kane flies his own gunship", "Commander Vex, Koko's right hand, flies the gunship"),
 ('label:"Ground Kane\'s gunship"', 'label:"Ground Vex\'s gunship"'),
 ("boss:'GENERAL KANE · GUNSHIP'", "boss:'COMMANDER VEX · GUNSHIP'"),
 ("['MIRA','Kane is grounded, and Lena is inside the Thunderhead. It is now or never.']", "['MIRA','Vex is grounded, and Lena is inside the Thunderhead. It is now or never.']"),
 ("Kane is in custody. His boss, Koko the Fox, is not.", "Commander Vex is in custody. Koko the Fox is not."),
 ('["MIRA","Kane is in custody. But every order he gave was signed', '["MIRA","Commander Vex is in custody. But every order he carried out was signed'),
 ("General Kane is in custody, but his boss, Koko the Fox, got away.", "Commander Vex is in custody, but Koko the Fox got away."),
 ("brief:'Kane\\'s gunship is flying stolen storm parts", "brief:'Vex\\'s gunship is flying stolen storm parts"),
 ("'KANE\\'S HEAVY UNIT'", "'KOKO\\'S HEAVY UNIT'"),
 ("['LENA','You will drown the whole valley, Kane.']", "['LENA','You will drown the whole valley, Koko.']"),
]
for a2, b2 in pairs:
    rep(a2, b2)
# remaining narration: Kane's X -> Koko's X, then every KANE speaker -> KOKO
s = s.replace("General Kane", "Koko the Fox")
s = re.sub(r"\bKane\\'s\b", "Koko\\'s", s)
s = re.sub(r"\bKane's\b", "Koko's", s)
s = re.sub(r"(\[\s*[\"'])KANE([\"'])", r"\1KOKO\2", s)
s = re.sub(r"\bKane\b", "Koko", s)
rep("KANE:{n:'Koko the Fox',col:'#ff3d6e',p:'vex',pitch:130},", "")
rep("KANE:'#ff3d6e',", "VEX:'#ff3d6e',", 1) if s.count("KANE:'#ff3d6e',") == 1 and s.count("VEX:'#ff3d6e'") == 0 else None
s = s.replace("KANE:'#ff3d6e',", "")
left = [m.start() for m in re.finditer(r"(?i)\bkane\b", s)]
assert not left, [s[x-60:x+60] for x in left[:5]]
open(p, 'w', encoding='utf-8').write(s); print('v53a ok')
