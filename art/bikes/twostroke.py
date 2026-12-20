"""RR 125 • water-cooled 2T, reed intake, powervalve and resonator."""
from race import *
from pipes import form,spring
def lower_case():
 # The shorter premix engine has no cam drive, no external oil filter
 # and a narrower clutch case. Retain the machined bearing and shaft positions.
 for o in category(('05.01','05.02')):
  if o.name.startswith(('Ignition •','Case • oil plug','Case • plug')):continue
  if o.name.startswith('05.02 | CNC'):
   bend(o,lambda x,y,z:(695-FX+(x+FX-695)*.912,y*.911,476+(z-481)*.916) if y<0 else (x,y,z))
  elif o.name.startswith(('Clutch • cast drum','Clutch • gasket','Clutch • machined','Clutch • stud','Clutch • screw','Clutch • impact','Protector • primary','Protector • insert')):
   bend(o,lambda x,y,z:(695+(x-695)*.912,y*.911,476+(z-481)*.916))
  elif o.name.startswith('Oil •'):
   bend(o,lambda x,y,z:(x-9,y*.911,z-13))
  elif o.name.startswith(('Crankcase •','Stator • cast','Stator • silver','Clutch side •')):
   bend(o,lambda x,y,z:(x-12*ease(790,881,x),y,z-17*ease(490,570,z)))
  else:continue
  if o.name.startswith(('Crankcase','Clutch • cast drum','Clutch side •','Stator • cast','Stator • silver')):assign(o,coal)
 paint(('Water pump • volute','Coolant • cast passage','Case • tapered web'),cast)
 paint(('Clutch • impact protector','Clutch • machined','Protector • primary bead'),silk)
 for o in items(('Skid • impact shell','Skid • ventilation slot')):
  bend(o,lambda x,y,z:(x-16*ease(857,933,x),y,z-81*ease(754,925,x)*ease(329,473,z)))
 discard(('Engine • head stay','Head stay • M8'))
 for o in items('Ignition • loom'):
  bend(o,lambda x,y,z:(x+68*ease(740,601,z),y,z-26*ease(711,601,z)))
 for o in items('Coolant • upper hose'):
  bend(o,lambda x,y,z:(x-48*ease(1013,914,x),y*.87,z-20*ease(811,707,z)))
def cylinder():
 component('05.03','Cylinder • water jacket and exhaust port')
 def layer(z,h,d,w,m,dx=0):
  a=771+.38*(z-500)+dx
  profile=[(1,-.60),(1,.60),(.86,.92),(.5,1),(-.39,1),(-.88,.89),(-1,.50),(-1,-.50),(-.88,-.89),(-.39,-1),(.5,-1),(.86,-.92)]
  slab([(a+w*x,d*y,z-.205*x*w) for x,y in profile],(.38*h,0,h),m)
 for a in [(503,36,64,78,cast),(532,8,74,85,alu),(540,2.4,73,84,rub),(542,10,75,84,cast),(549,77,64,69,cast),(568,20,69,73,cast),(612,7,70,72,alu),(619,2.3,69,71,steel),(621,24,71,78,cast),(643,6,74,80,brushed),(649,2,70,75,rub),(651,13,72,77,cast)]:layer(*a)
 u=V((.349,0,.936)).normalized();b=V((834,0,656))
 lathe(b,u,[(-12,64),(-3,72),(3,72),(9,64),(15,59),(26,45),(30,28),(31,19)],cast,46)
 lathe(b,u,[(29,22),(35,22),(37,14),(51,11),(54,8)],alu,28)
 lathe(b,u,[(43,13),(65,13),(69,10)],rub,24)
 tube([b+u*59,b+u*76,(857,9,759),(812,18,786),(705,34,791),(634,28,812)],6,rub,14)
 for j in range(6):
  v=V((u.z*cos(T*j/6),sin(T*j/6),-u.x*cos(T*j/6)))
  p=b+v*54
  cyl(p,p+u*19,9,steel,20,bev=.9)
  cyl(p+u*18,p+u*25,7,alu,6,bev=.8)
 for s in (-1,1):
  for i in [-1,1]:
   p=V((786+i*52,54*s,528-12*i));v=u*123
   cyl(p,p+v,8.5,cast,16)
   cyl(p+v,p+v+u*8,9.25,steel,6,bev=1)
  panel([(747,574),(790,568),(831,577),(854,615),(837,648),(789,652),(760,637)],s*68,10,alu)
  for j in [0,1,2]:tube([(761,74*s,589+11*j),(788,74*s,584+11*j),(836,74*s,599+12*j)],2.3,cast,10,2)
  for x,z in [(763,583),(823,590),(835,633),(775,638)]:bolt(x,s*74,z,5)
  # Triangular head stays under the centre bridge.
  panel([(649,794),(669,812),(788,680),(813,664),(798,641),(762,649)],s*61,10,gun)
  bolt(671,66*s,788,7);bolt(791,66*s,659,8)
 # Ridged forward flange, centred exactly on the chamber's spigot.
 base=V((848,0,560));d=V((.97,0,-.243)).normalized()
 lathe(base,d,[(-24,39),(-8,34),(8,34),(20,28),(36,27),(40,22)],cast,36)
 for s in (-1,1):
  p=base+V((17,s*33,0));cyl(p-d*25,p+d*8,6,steel,6,bev=.8)
 complete('05.03',.9)
 component('05.03','Powervalve • cover and linkage')
 disc(822,-80,600,26,10,gun,32,1.3);disc(822,-86,600,19,6,alu,22,.95)
 bolt(822,-90,600,7)
 tube([(827,-90,594),(841,-99,576),(858,-112,546),(861,-119,511)],4,chrome,12,4)
 tube([(850,-107,561),(858,-112,546),(861,-119,511)],6.5,rub,10,3)
 disc(863,-119,510,10,8,brushed,16,1.1);bolt(863,-124,510,6)
 complete('05.03',.56)
def induction():
 # Carburettor bowl, slide cap, reed boot and return hoses.
 for o in items('Intake boot'):
  bend(o,lambda x,y,z:(x-16*ease(542,650,x),y-13*ease(586,650,x),z-53*ease(560,662,x)))
 component('05.03','38 mm carburettor • reed block')
 a=V((642,11,626));b=V((745,0,578));d=(b-a).normalized()
 lathe(a,d,[(-15,34),(-4,34),(3,39),(10,39),(13,31),(70,31),(76,37),(86,37),(99,32),(117,31)],cast,32)
 for t in (0,15,66,79):
  cyl(a+d*t,a+d*(t+5),38,brushed,32,bev=1)
 cyl(a+d*88,b+d*11,35,rub,26,bev=2)
 box((727,0,578),(17,80,74),gun,8)
 box((687,4,557),(58,74,45),cast,10)
 box((687,4,578),(62,79,6),brushed,4)
 cyl((685,5,583),(672,5,671),22,alu,24,bev=2)
 cyl((672,5,667),(670,5,682),25,gun,22,bev=2)
 for s in (-1,1):
  bolt(687,38*s+4,568,4.2)
  disc(685,s*36+4,607,11,8,gold,9,.4)
  tube([(680,s*38,603),(678,s*53,564),(624,s*70,535),(614,s*70,484),(599,s*60,425),(591,s*43,350)],3.3,amber if s>0 else rub,8)
 tube([(672,5,678),(667,2,704),(655,-34,711),(652,-58,695)],4.5,rub,10,5)
 tube([(677,-29,602),(655,-38,642),(657,-55,702),(670,-61,730),(681,-37,780)],5,rub,10,4)
 complete('05.03',.9)

def chamber():
 component('05.05','2T • twill shield and expansion chamber')
 # Spigot at the middle of the forward exhaust port, rolling down
 # between the lower spars into a pressed expansion volume and stinger.
 p=[(873,0,554,19),(908,0,543,20),(928,0,507,21),(964,-1,470,22),
 (1009,-12,426,24),(1033,-48,401,27),(1029,-108,389,29),
 (1016,-154,402,36),(1003,-177,446,45),(984,-185,506,57),(957,-199,561,66),
 (910,-209,606,70),(849,-212,629,63),(785,-212,636,51),(718,-214,632,39),
 (663,-208,618,26),(617,-193,604,19),(569,-168,588,16.3),
 (522,-152,574,16.3),(468,-142,578,16),(414,-136,601,15.7),(345,-139,639,15.7),(286,-144,673,15.7)]
 form(p,[(0,7,brushed),(7,16,carbon),(16,22,steel)],[2,4,6,7,8,12,15,16,18,21])
 cyl((873,0,554),(897,0,549),23,steel,28,bev=1.6)
 for k in (-1,1):spring((864,25*k,558),(913,25*k,537),(0,k,0))
 spring((333,-157,646),(379,-158,619),(0,-1,0))
 complete('05.05')
def silencer():
 component('05.06','Short silencer • Black Edition')
 a=V((320,-142,655));b=V((14,-162,826));d=(b-a).normalized();L=(b-a).length
 v,w,_=basis(d)
 def at(t):return a+d*t
 lathe(a,d,[(-10,16.4),(14,16.4),(21,19.5),(25,32),(28,36),(30,40),(36,43),(42,44),(L-53,44),(L-46,43.6),(L-43,42),(L-41,42)],silk,42)
 lathe(a,d,[(L-46,43),(L-42,43.4),(L-37,42),(L-8,29),(L-4,25),(L,22),(L,18),(L-14,18)],gun,42)
 lathe(a,d,[(L-14,19),(L+1,19),(L+3,18),(L+3,15.4),(L-38,15.4),(L-38,19)],brushed,42,True)
 cyl(at(L-34),at(L-33),16,ink,28)
 for t in [37,L-53]:
  lathe(at(t),d,[(-6.3,44),(-6,44.9),(-5,45.2),(5,45.2),(6,44.9),(6.3,44)],dark,42)
  for j in range(10):
   u=cos(T*j/10)*v+sin(T*j/10)*w
   p=at(t)
   cyl(p+u*44,p+u*46.1,2.77,alu,12,bev=.48)
   cyl(p+u*46.1,p+u*46.3,1.25,steel,9)
 for t in [L*.406,L*.457]:
  lathe(at(t),d,[(-5,43.5),(-4,46),(-3,46.6),(4,46.6),(5,46),(5,43.5)],brushed,38,True)
 lathe(at(L*.433),d,[(-4.3,44.3),(-4.1,45.5),(4.1,45.5),(4.3,44.3)],rub,42)
 complete('05.06')
 component('05.06','Silencer • band stay')
 panel([(171,733),(189,783),(236,767),(215,715)],-114,8,brushed)
 cyl((192,-122,765),(192,-74,765),10,steel,16,bev=1)
 panel([(177,772),(181,822),(198,820),(213,763)],-79,13,gun)
 cyl((192,-108,807),(192,-61,807),9,alu,18,bev=1.1)
 bolt(192,-108,807,6)
 bolt(192,-124,765,6)
 complete('05.06',.95)
def build():
 lower_case()
 cylinder()
 induction()
 chamber()
 silencer()
