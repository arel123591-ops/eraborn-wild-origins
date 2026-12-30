"""Rebuild the local shop lettering with ImageMagick and DejaVu fonts."""
from subprocess import run
labels={
 1:('133e43','e6af5c','PIONEER SQ','DOCK  09','COFFEE','IRON WORKS'),
 2:('1c2938','ff883e','WEST LOOP','FULTON ST','TRANSIT','FREIGHT'),
 3:('953724','ffd38e','ROOSEVELT','PHOENIX','MOTEL','AUTO SHOP'),
 4:('096557','ffcb62','CENTRO','PLAZA SUR','MERCADO','PANADERÍA'),
 6:('233952','e4e3ca','VIEUX-PORT','MONTRÉAL','CAFÉ','LE MARCHÉ'),
 7:('193340','63caec','KING ST','TORONTO','EXCHANGE','GALLERIA'),
 8:('006570','ffa5bc','SOUTH BEACH','OCEAN DR','HOTEL','PALM CAFÉ'),
 9:('24232b','fec647','MIDTOWN','7TH AVE','DELI','SUBWAY')}
for n,(bg,accent,*lines) in labels.items():
 cmd=['convert','-size','512x512','xc:#'+bg,'-font','/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf']
 for j,line in enumerate(lines):
  y=128*j
  cmd+=['-fill','#'+accent,'-draw',f'rectangle 14,{y+10} 497,{y+14} rectangle 14,{y+113} 497,{y+117}',
        '-gravity','Center','-pointsize',str(min(72,600//len(line))),'-fill','#fff6dc' if j<2 else '#'+accent,'-annotate',f'+0{y-194:+}',line]
 run(cmd+['-quality','94',f'assets/u_sign99_m{n}.webp'],check=True)
