#!/usr/bin/env python3
"""v44 story pass: Koko the Fox replaces General Kane; every mission gets its own beat, objective wording and a
real piece of its continent's history, and each continent boss yields a Crown Key on the road to Koko."""
import json,re,sys
p=sys.argv[1];s=open(p,encoding='utf-8').read()

def lit_end(s,i):
    q=s[i];j=i+1
    while True:
        if s[j]=='\\':j+=2;continue
        if s[j]==q:return j+1
        j+=1
def obj_end(s,i):
    d=0;j=i
    while True:
        c=s[j]
        if c in "'\"`":j=lit_end(s,j);continue
        if c=='{':d+=1
        elif c=='}':
            d-=1
            if d==0:return j+1
        j+=1
J=lambda t:json.dumps(t,ensure_ascii=False)
def R(d):return '{'+','.join(f"{k}:[{','.join('['+J(a)+','+J(b)+']' for a,b in v)}]" for k,v in d.items())+'}'

S={
'm1':dict(brief="You woke up in a cracked tank inside an Iron Fang lab buried under the hot springs of Yellowstone. Iron Fang is run by General Kane for a boss nobody has ever seen. Grab the Project Fang files, free the tortoise Kane was testing on, and run for the forest clearing. Your foam darts stun. They never hurt.",
 labels=["Steal the Project Fang files","Free the test tortoise","Reach the geyser clearing"],
 radio={'start':[('MIRA',"Can you hear me? This is Mira, Yellowstone rangers. Lena said you would wake up confused."),('ARI',"I am a shark. With legs."),('MIRA',"And a foam blaster. Kane's drones are sweeping the woods. Move!")],
        's1':[('MIRA',"Files secured. Fun fact for a lab rat: in 1872 Yellowstone became the first national park in the world. Kane dug his lab under it anyway.")],
        'win':[('ARI',"Lena set me free. Now I set her free.")]}),
'm2':dict(brief="General Kane sent his Ram Tank to flatten the ranger camp near Old Faithful. It charges in straight lines. Sidestep it, and when it slams into a boulder or a tree it is dazed and takes double damage.",
 labels=["Stop the Ram Tank"],
 radio={'start':[('MIRA',"That tank is headed straight for our camp!"),('ARI',"Then it goes through me first.")],'p2':[('MIRA',"It is calling in drones!")],
        'win':[('MIRA',"You stopped a tank with foam darts. Rangers have guarded Yellowstone since the army rode in back in 1886. Tonight it was you."),('MIRA',"Its shock core fits your blaster. Press E or PULSE to stun everything nearby.")]}),
'm3':dict(brief="Kane hid the Thunderhead plans in an outpost on the cliffs of the Grand Canyon, the gorge John Wesley Powell first ran by boat in 1869. Steal both halves of the plans and free the black panther locked in Kane's kennels. Assault bots lock on, then ram in a straight line.",
 labels=["Steal both halves of the plans","Free the panther","Escape down the river trail"],
 radio={'start':[('MIRA',"Assault bots. When their light turns yellow, they ram. Step aside."),('ARI',"Robots never liked me.")],
        's1':[('MIRA',"Plans copied. Powell's crew rode this river in wooden boats. You get the trail. Go!")],
        'win':[('INK',"You opened my cage. I move like a shadow. Let me cover you.")]}),
'm4':dict(brief="Kane's jammer towers stand on the old Pony Express route and black out every ranger radio in the valley. In 1861 the first telegraph line across the continent put the Pony Express out of business within days. Bring the towers down and free the fawns penned in Kane's camp.",
 labels=["Topple the jammer towers","Free the penned fawns","Reach the relay station"],
 radio={'start':[('MIRA',"While those towers stand, nobody in the valley can call for help."),('INK',"I will keep the bots busy.")],'s1':[('MIRA',"Radios are back! The whole valley can hear us now.")],
        'win':[('MIRA',"The storm grid just lost a third of its power. Kane will not like that.")]}),
'm5':dict(brief="Kane's Spider Walker guards the canyon pass in Monument Valley, where the red rock towers stand up to 300 m tall. Its claws fire volleys, and its mortars burst into smaller shots. Keep moving.",
 labels=["Defeat the Spider Walker"],
 radio={'start':[('KANE',"So Lena's pet learned to walk. My Walker eats tanks for breakfast."),('ARI',"Good thing I am not a tank.")],'p2':[('MIRA',"It is calling reinforcements!")],
        'win':[('MIRA',"The Walker is scrap. Its power cell unlocks FRENZY MODE.")]}),
'm6':dict(brief="Kane moved Lena to his snow camp on the Chilkoot Pass, the steep trail tens of thousands of gold seekers climbed in the Klondike Gold Rush of 1897–98. Find Kane's orders, free the falcons trapped in the camp, and crack the concrete bunkers. Darts bounce off concrete, so switch to the rifle (R or SCOPE).",
 labels=["Find Kane's transfer orders","Free the trapped falcons","Crack the bunkers with the rifle","Reach the mountain road"],
 radio={'start':[('MIRA',"The long rifle is mounted. Use it on anything armored."),('LENA',"Fang, if you get this: the bunkers are concrete. Darts will not work. Be patient and aim true.")],
        's1':[('ARI',"Lena left me half of the shutdown code."),('MIRA',"And I hear rotors. Kane is coming in person.")],
        'win':[('VOLT',"You freed my flock. My eyes are yours, Fang.")]}),
'm7':dict(brief="General Kane flies his own gunship over the Chilkoot Pass. It fires spirals and homing rockets, and it can vanish into a smoke screen. Shoot the rockets down before they reach you.",
 labels=["Ground Kane's gunship"],
 radio={'start':[('KANE',"I paid for you, shark. I can unmake you."),('ARI',"Lena made me. You only paid for the tank.")],'p2':[('KANE',"The storm is coming whether you like it or not!"),('ARI',"Not today.")],
        'win':[('KANE',"Go, then. The Thunderhead is already charging. You are too late."),('MIRA',"He crashed in the snow, but he will live. Fang, the storm is building over the mountain.")]}),
'm8':dict(brief="The Thunderhead fortress hides behind a wall of storms over the Great Plains, where the dust storms of the 1930s turned day into night. Three storm relays hold the gate shut, and captured ranger scout drones are chained beside them. Destroy the relays, then hold on while the gate grinds open.",
 labels=["Blow the storm relays","Free the scout drones","Hold while the gate opens","Charge through the gate"],
 radio={'start':[('MIRA',"Rain, lightning, and Kane's whole army. Perfect."),('KIP',"Slow and steady, Fang. We are right behind you.")],'s1':[('MIRA',"The gate is opening. Here they come!")],'s2':[('MIRA',"It is open. Go, go, go!")],
        'win':[('ECHO',"Scout drone Echo, back online. Targeting your enemies, Fang.")]}),
'm9':dict(brief="The Thunderhead core is buried inside Mount Washington, where a gust of 372 km/h was measured in 1934, the fastest wind ever recorded at the time. Four orbiting shield nodes protect it. Destroy the nodes to expose the core, then strike before the shields rebuild.",
 labels=["Shut down the Thunderhead"],
 radio={'start':[('LENA',"Fang! I am in the control room. The core only accepts my code while its shields are down."),('ARI',"Then I will break them."),('MIRA',"Knock out the nodes, then hit the core!")],
        'p2':[('ARI',"Tank, Shadow, Bolt, Echo, now!"),('KIP',"We are with you!")],
        'win':[('LENA',"Shutdown code accepted. The storm is over."),('MIRA',"Kane is in custody. But every order he gave was signed with a little gold crown: Koko the Fox, the boss behind Iron Fang. And Koko has already left the country.")]}),
'sa1':dict(brief="Koko the Fox fled south. His barges are smuggling stolen artifacts up the Amazon to pay for his next machine, the Frost Crown. Cross at the old bridge, recover the history files, free the jaguars caught in his traps, then seize the smugglers' dock.",
 labels=["Recover the history files","Free the trapped jaguars","Seize the smugglers' dock"],
 radio={'start':[('LENA',"Fang, it's Lena. Koko is looting famous historic sites on every continent to pay for the Frost Crown. I'll send you the history of every place you visit."),('MIRA',"First stop, the Amazon. Use the bridge. The river is far too deep to cross.")],
        's1':[('MIRA',"Their ledger says the next shipment lands at Nazca. Take the dock!")],
        'win':[('LENA',"Orellana needed months to sail this river in 1542. You crossed it in one afternoon.")]}),
'sa2':dict(brief="Koko's ledger led here. His trucks are laying a landing strip across the Nazca Lines for his cargo planes, and every tire track scars drawings that have survived for 2,000 years. Wreck the strip-building rigs, recover the files, and find out what the planes carry.",
 labels=["Wreck the strip-building rigs","Recover the history files","Hijack the airstrip"],
 radio={'start':[('LENA',"Try not to walk on the lines. They're more fragile than they look."),('ARI',"I'll tiptoe. Like a shark.")],
        's1':[('MIRA',"Rigs down. Cargo manifest: one crusher tank, delivered to Machu Picchu. Get to the airstrip.")],
        'win':[('LENA',"The drawings are safe. The hummingbird keeps flying.")]}),
'sa3':dict(brief="Koko flew a crusher tank into the Andes to dig for Inca gold under Machu Picchu. Stop it before it reaches the terraces. Lure it into the boulders: every crash leaves it dazed. Its control chip holds the first Crown Key.",
 labels=["Stop the Andes Crusher"],
 radio={'start':[('MIRA',"That crusher will flatten six hundred years of history."),('ARI',"Not on my watch.")],'p2':[('MIRA',"It's calling drones!")],
        'win':[('LENA',"The Inca built this city around 1450 to last. Today it did."),('MIRA',"Crown Key one of five. Koko's next shipment is heading for Egypt.")]}),
'af1':dict(brief="Koko's diggers are tunneling under the Giza plateau, sure the pharaohs buried a treasure nobody found. Recover the files, free the camels taken from a caravan, then collapse the tunnel drills. The pyramids are solid stone, so use them as cover.",
 labels=["Recover the history files","Free the caravan camels","Collapse the tunnel drills","Reach the desert road"],
 radio={'start':[('LENA',"Four and a half thousand years old, Fang. Please don't scratch them."),('ARI',"I'll be gentle.")],'s1':[('MIRA',"Drills spotted near the pyramids.")],
        's2':[('MIRA',"Tunnels sealed. A driver's log mentions the Serengeti. Run for the road.")],
        'win':[('LENA',"Khufu's pyramid has stood for 4,500 years. It will outlast Koko too.")]}),
'af2':dict(brief="Koko's poachers are trapping animals along the route of the Great Migration to sell them to private zoos. Free the zebra foals, silence the poachers' jammers and recover the files. Let the herd pass.",
 labels=["Free the zebra foals","Silence the poacher jammers","Recover the history files","Reach the ranger jeep"],
 radio={'start':[('MIRA',"That herd stretches to the horizon. Don't spook them."),('ARI',"I'm a shark on land. They're spooked already.")],
        's1':[('MIRA',"Rangers are on the way. The poachers' radio says a walker is marching on Timbuktu. Get to the jeep.")],
        'win':[('LENA',"About 1.5 million wildebeest make this journey every year. The migration goes on.")]}),
'af3':dict(brief="Koko's Sand Strider is marching on Timbuktu to steal its ancient manuscripts and sell them to collectors. Keep it away from the old mud-brick mosque. Its claws fire volleys and its mortars split into smaller shots. It carries the second Crown Key.",
 labels=["Stop the Sand Strider"],
 radio={'start':[('LENA',"Those manuscripts hold centuries of science, poetry and law."),('ARI',"Then nobody is stealing them.")],'p2':[('MIRA',"Reinforcements incoming!")],
        'win':[('LENA',"Mansa Musa made Timbuktu famous across the world in the 1300s. Its books are safe."),('MIRA',"Crown Key two of five. The Strider's orders were sent from England.")]}),
'eu1':dict(brief="Koko believes 'storm stones' are buried under Stonehenge and could power his Frost Crown. Recover the files, free the sheep from his diggers' pens, then wreck the digging rigs on the plain.",
 labels=["Recover the history files","Free the penned sheep","Wreck the digging rigs","Reach the old road"],
 radio={'start':[('LENA',"Five thousand years old, and still nobody is sure exactly why it was built."),('ARI',"Maybe for sharks."),('LENA',"Definitely not for sharks.")],'s1':[('MIRA',"Rigs located. Take them down.")],
        's2':[('MIRA',"Plain is clear. Their dig maps point to Rome. Head for the road.")],
        'win':[('LENA',"The stones are safe for the next midsummer sunrise.")]}),
'eu2':dict(brief="Koko turned the Colosseum into a depot for his storm cannons. Get in through the arches, destroy the cannons and recover the files. The thick stone walls block your darts.",
 labels=["Destroy the storm cannons","Recover the history files","Free the Colosseum cats","Reach the Arch of Constantine"],
 radio={'start':[('LENA',"Two thousand years of history, and Koko is using it as a garage."),('ARI',"Rude.")],'s1':[('MIRA',"Cannons down. Some cats got locked in their crates.")],
        's2':[('MIRA',"Cats are free. A shipping order says: one gunship, Normandy. Go!")],
        'win':[('LENA',"The Colosseum opened in 80 CE for about 50,000 spectators. Even the emperors never had a show like that.")]}),
'eu3':dict(brief="Koko parked his storm gunship over Omaha Beach, where Allied soldiers landed on D-Day. Shoot down its rockets and ground it. The steel beach obstacles make good cover. Its pilot holds the third Crown Key.",
 labels=["Ground the Storm Gunship"],
 radio={'start':[('LENA',"Many brave people gave their lives here on 6 June 1944. Let's keep it peaceful."),('ARI',"Understood. Darts only.")],'p2':[('MIRA',"It's firing rockets. Shoot them down!")],
        'win':[('LENA',"Thank you, Fang. This beach has seen enough war."),('MIRA',"Crown Key three of five. The gunship's last call was to China.")]}),
'as1':dict(brief="Koko's jammers line the Great Wall to hide his convoys heading west. The wall blocks your way, so cross through the gates under the watchtowers. Recover the files and free the horses his men stole.",
 labels=["Recover the history files","Knock out the jammers","Free the stolen horses","Reach the mountain gate"],
 radio={'start':[('LENA',"Soldiers once lit fires on these towers to send warnings for hundreds of kilometers."),('MIRA',"Use the tower gates to get through the wall.")],'s1':[('MIRA',"Jammers down. Horses spotted on the far side.")],
        's2':[('MIRA',"Got them. The convoy was bound for Xi'an. Head for the gate.")],
        'win':[('LENA',"Most of the wall you see here was built by the Ming dynasty. Its builders would thank you.")]}),
'as2':dict(brief="Koko's looters want to dig up the Terracotta Army and sell the warriors one by one. Destroy their looting rigs and recover the files, then guard the pits until the museum guards arrive.",
 labels=["Recover the history files","Destroy the looting rigs","Guard the pits","Reach the museum gate"],
 radio={'start':[('LENA',"Eight thousand soldiers, and every one of them has a different face."),('ARI',"And not one of them can help me.")],'s1':[('MIRA',"Rigs down. Hold the pits until the guards get here!")],
        's2':[('MIRA',"Guards are here. The looters' boss fled to Cambodia. Move out.")],
        'win':[('LENA',"The first emperor's army keeps its watch, as it has since 210 BCE.")]}),
'as3':dict(brief="Koko's ram tank is trying to smash its way into Angkor Wat, where he thinks the Khmer kings hid a vault. Dodge its charges and make it crash into the stone walls. When it's dazed, hit it hard. It carries the fourth Crown Key.",
 labels=["Stop the Temple Breaker"],
 radio={'start':[('LENA',"The Khmer built this temple without iron machines. Let's not let one destroy it."),('ARI',"Bring it on, tank.")],'p2':[('MIRA',"It's angry now!")],
        'win':[('LENA',"Angkor Wat stands, as it has for nine hundred years."),('MIRA',"Crown Key four of five. Koko's drills have moved to the Australian outback.")]}),
'oc1':dict(brief="Koko's drilling teams entered Uluru-Kata Tjuta National Park, hunting for minerals to cool the Frost Crown. Pull out the drills, free the kangaroos caught in their fences and recover the files. Don't climb the rock: it's sacred.",
 labels=["Pull out the drills","Free the trapped kangaroos","Recover the history files","Reach the airstrip"],
 radio={'start':[('LENA',"The Aṉangu ask visitors not to climb Uluru. We respect that."),('ARI',"I walk around. Got it.")],
        's1':[('MIRA',"Park is clear. A cargo plane just left for Easter Island. Get to the airstrip.")],
        'win':[('LENA',"The rock glows red at sunset. Stay a minute and watch.")]}),
'oc2':dict(brief="Koko's cranes are lifting moai statues onto his ships to sell to collectors. Destroy the cranes and recover Lena's files before anything is stolen.",
 labels=["Topple the cranes","Recover the history files","Reach the landing beach"],
 radio={'start':[('LENA',"Each moai is believed to represent an honored ancestor."),('ARI',"Then nobody is taking them anywhere.")],
        's1':[('MIRA',"Cranes down. His ships are sailing for Ballarat. Go to the beach.")],
        'win':[('LENA',"The moai keep watching over their island.")]}),
'oc3':dict(brief="Koko's Gold Digger walker is tearing up the old goldfields of Ballarat to pay for the Frost Crown. Stop it before it reaches the Eureka Stockade. It carries the last Crown Key.",
 labels=["Stop the Gold Digger"],
 radio={'start':[('MIRA',"That machine digs faster than ten thousand miners."),('ARI',"Time to fill in its hole.")],'p2':[('MIRA',"More drones!")],
        'win':[('LENA',"The goldfields are quiet again."),('MIRA',"Crown Key five of five. Every trail now points to Antarctica.")]}),
'an1':dict(brief="Koko is planting storm beacons around the South Pole to aim the Frost Crown. Cross the ice, topple the beacons and recover the history files.",
 labels=["Topple the storm beacons","Recover the history files","Reach the ski plane"],
 radio={'start':[('MIRA',"It's minus 30 out there, Fang."),('ARI',"Good thing sharks like cold water."),('LENA',"This isn't water.")],
        's1':[('MIRA',"Beacons down. The plane is waiting.")],
        'win':[('LENA',"Amundsen's team reached the Pole on 14 December 1911. You planted peace.")]}),
'an2':dict(brief="Koko dragged the wreck of Shackleton's ship Endurance onto the sea ice to sell it, and caught penguins in his salvage nets. Free the penguins, recover the files and destroy the salvage rigs.",
 labels=["Free the penguins","Recover the history files","Destroy the salvage rigs","Reach the icebreaker"],
 radio={'start':[('LENA',"That wreck belongs at the bottom of the sea, where Shackleton's men left it in 1915."),('ARI',"Then let's send it home.")],
        's1':[('MIRA',"Salvage rigs are on the far side of the wreck.")],
        's2':[('MIRA',"Rigs down. The icebreaker can take you to Vostok. Koko is waiting.")],
        'win':[('LENA',"Shackleton's motto was 'By endurance we conquer.' Fitting.")]}),

}

S['an3']=dict(name="The Fox in the Ice",brief="Koko the Fox is finally in sight. His den stands beside Vostok Station, where −89.2 °C, the coldest temperature ever measured on Earth, was recorded in 1983. The five Crown Keys opened the outer gate. Now breach the ice walls while you take down the heavy guard at the pass, recover the lost history files he stole from every continent, and reach Koko.",
 labels=["Breach the ice walls","Take down the heavy guard","Recover the lost history files","Reach Koko the Fox"],
 radio={'start':[('KOKO',"So the shark brought me my history homework. Come and hand it in, if you can get through the ice."),('LENA',"His den is behind walls of ice and his heaviest guards. Break through, Fang."),('ARI',"Ice melts. Sharks don't.")],
        's1':[('MIRA',"The walls are down! His stolen archive is scattered all over the camp: lost history from every continent. Grab every file.")],
        's2':[('LENA',"That's every file. Now go and get him."),('KOKO',"Bring them to me, little fish.")],
        'win':[('KOKO',"You... with foam darts?"),('ARI',"Foam darts. Every time."),('MIRA',"Koko the Fox is in a cage. The world's history goes home."),('LENA',"Every continent is safe, Fang. Come home, hero.")]})

for mid,d in S.items():
    i=s.find("{id:'%s'"%mid);assert i>=0,mid;e=obj_end(s,i);blk=s[i:e]
    # brief
    b=blk.find('brief:');q=b+6;qe=lit_end(blk,q);blk=blk[:q]+J(d['brief'])+blk[qe:]
    # name
    if 'name' in d:
        n=blk.find('name:');q=n+5;qe=lit_end(blk,q);blk=blk[:q]+J(d['name'])+blk[qe:]
    # radio object
    r=blk.find('radio:{');q=r+6;qe=obj_end(blk,q);blk=blk[:q]+R(d['radio'])+blk[qe:]
    # stage labels, in order
    st=blk.find('stages:[');labs=d['labels'];k=0;pos=st
    while True:
        L=blk.find('label:',pos)
        if L<0 or (blk.find('radio:',st)<L and blk.find('radio:',st)>0):break
        q=L+6;qe=lit_end(blk,q)
        if k>=len(labs):raise SystemExit(f'{mid}: more labels than given')
        rep=J(labs[k]);blk=blk[:q]+rep+blk[qe:];pos=q+len(rep);k+=1
    assert k==len(labs),(mid,k,len(labs))
    s=s[:i]+blk+s[e:]

# global villain rename (dialogue keys, names, notes, cut-scenes, UI)
reps=[("KANE:{n:'General Kane',col:'#ff3d6e',p:'vex',pitch:130},","KANE:{n:'General Kane',col:'#ff3d6e',p:'vex',pitch:130},KOKO:{n:'Koko the Fox',col:'#ff7a1f',p:'fox',pitch:150},"),
 ("KANE:'#ff3d6e',","KANE:'#ff3d6e',KOKO:'#ff7a1f',"),
 ("General Kane is in custody. Iron Fang's last teams have fled to every corner of the world.","General Kane is in custody, but his boss, Koko the Fox, got away. Iron Fang's teams are looting history on every continent."),
 ("Kane is in custody.']","Kane is in custody. His boss, Koko the Fox, is not.']")]
for a,b in reps:
    assert s.count(a)>=1,('rename not found',a[:60])
    s=s.replace(a,b)
print('KOKO speaker lines:',s.count("['KOKO',"))
open(p,'w',encoding='utf-8').write(s);print('story ok')
