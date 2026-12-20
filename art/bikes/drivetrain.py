"""520 final drive, shock, carrier, slack and adjusters."""
from workshop import *

def swing():
 shell=brushed if MODEL=='beta' else black
 for s in (-1,1):
  start("03 | Monobloc • "+("L" if s>0 else "R"),arm,offset=(0,30 if s>0 else 0,0))
  # Boxed section transitions from axle slot to pivot casting.
  ring_data=[]
  for x,z,w,h,b in [(RX+42,317,12,23,4),(-633,328,14,26,4),(-513,345,15,34,6),(-405,359,16,41,7),(-303,380,19,49,9),(-239,393,21,53,9),(-171,402,20,55,9),(-135,404,17,45,7),(-110,407,15,29,6)]:
   ring_data.append([(x,s*(121+u),z+v) for u,v in [(-w,-h+b),(-w+b,-h),(w-b,-h),(w,-h+b),(w,h-b),(w-b,h),(-w+b,h),(-w,h-b)]])
  joinrings(ring_data,shell,True,False,False)
  for off in (-1,1):
   panel([(RX-30,312+22*off),(RX+43,319+23*off),(RX+64,320+15*off),(RX+31,315+11*off),(RX-29,310+12*off)],121*s,24,shell)
  box((RX-26,s*121,312),(11,24,44),shell,4)
  box((RX+38,s*121,317),(12,26,43),shell,4)
  box((RX+5,s*122,312),(51,25,26),alu,6)
  box((RX+5,s*135,312),(52,6,36),brushed,5)
  for i in range(7):
   box((RX+21+i*4,s*134,332+i*.13),(1,3,7 if i%2 else 4),dark)
  cyl((RX+27,s*122,313),(RX+88,s*122,322),4,chrome,10)
  for x in [RX+50,RX+59]:
   cyl((x,s*122,317),(x+8,s*122,318),7,steel,6,bev=.75)
  # Cast-in web and milled top face.
  panel([(-674,336),(-543,364),(-390,393),(-237,424),(-268,390),(-492,341)],s*137,4,gun if MODEL!='beta' else alu)
  panel([(-666,332),(-405,371),(-230,420),(-262,372),(-421,343)],s*140,2,ink if MODEL!='beta' else brushed)
  if MODEL!='beta':
   panel([(-655,334),(-395,365),(-220,424),(-276,378),(-429,351)],s*142,1,cobalt if MODEL=='yz' else coal)
   panel([(-490,345),(-261,378),(-296,360),(-466,342)],s*142,1,white)
   sideprint('letshine' if MODEL=='yz' else 'EXC   /   RACING',-436,144*s,366,140,13,white,9,.21)
  for i in range(4):
   x=-326+18*i
   panel([(x,411+i*4),(x+10,413+i*4),(x+19,421+i*4),(x+9,420+i*4)],s*143,1,accent)
  disc(-148,s*130,407,36,23,shell,24,3)
  bolt(-148,s*145,407,17)
  if HERO:
   for j in range(13):
    p=V((-306+1.9*j,s*138,336+j*7.33))
    cyl(p,p+V((4,0,-1)),3,steel,8,2,.56)
  finish(1.15)
 start("03 | Pivot and yoke",arm)
 cyl((-148,-129,407),(-148,155,407),19,brushed,24,bev=3)
 box((-295,14,380),(94,249,57),shell,11)
 for s in [-1,1]:
  tube([(-320,131 if s>0 else -114,366),(-303,s*56,372),(-236,s*83,382),(-151,s*90,402)],15,shell)
 finish(1.15)
 start('03 | Polyamide guides',arm)
 panel([(-559,401),(-295,440),(-187,448),(-181,453),(-303,450),(-543,424)],145,27,dark)
 for x,z in [(-510,402),(-267,440)]:bolt(x,160,z,5)
 y=CHAIN_Y
 for s in [-1,1]:
  panel([(-656,215),(-632,206),(-563,225),(-543,259),(-556,272),(-650,247)],y+s*16,6,black)
  panel([(-648,237),(-641,234),(-572,251),(-559,265),(-573,264)],y+19.2*s,1.4,gun)
 panel([(-647,209),(-638,203),(-570,220),(-562,233),(-580,231)],y,32,black)
 panel([(-618,247),(-601,315),(-557,324),(-580,245)],141,9,shell)
 bolt(-613,145,246,6);bolt(-593,158,305,5)
 finish(1.1)

def chain():
 start('04 | 520 • roller chain',chassis)
 m=gold if MODEL in ['ktm','yz'] else steel
 pts=[V((x,0,z)) for x,z in DRIVE.points]
 n=len(pts)
 for j,p in enumerate(pts):
  q=pts[(j+1)%n]
  v=(q-p).normalized()
  u=V((-v.z,0,v.x))
  mid=(p+q)*.5
  for s in (-1,1):
   ofs=V((0,CHAIN_Y+s*(5.6+1.75*(j%2)),0))
   if HERO:
    shape=[p+u*5,mid+u*3.85,q+u*5]
    shape.extend([q+(u*cos(a*pi/7)+v*sin(a*pi/7))*5 for a in range(1,8)])
    shape.extend([mid-u*3.85,p-u*5])
    shape.extend([p+(-u*cos(a*pi/7)-v*sin(a*pi/7))*5 for a in range(1,7)])
    slab([h+ofs for h in shape],(0,s*1.35,0),m if j%2 else pin)
   else:mesh([p+u*5+ofs,q+u*5+ofs,q-u*5+ofs,p-u*5+ofs],[(0,1,2,3)],m if j%2 else pin)
  disc(p.x,CHAIN_Y,p.z,2.52,18.3,steel,8 if HERO else 5,.24 if HERO else 0)
  if HERO:
   disc(p.x,CHAIN_Y,p.z,5.04,9.3,dark,12,.45)
   for s in [-1,1]:
    disc(p.x,CHAIN_Y+9.4*s,p.z,2.7,.7,chrome,8,.22)
    disc(p.x,CHAIN_Y+9.8*s,p.z,.96,.2,gun,8)
 o=finish(.18)
 o['links']=n;o['pitch_mm']=DRIVE.pitch
 start('04 | Countershaft pinion',chassis)
 x,z=DRIVE.b;y=CHAIN_Y
 disc(x,y-23,z,16,50,alu,26,2)
 disc(x,y,z,32,7,steel,38,1.3)
 disc(x,y+6,z,25,9,gun,24,1.5)
 for j in range(15):
  a=DRIVE.fa+T*(j+.5)/15
  panel([(x+r*cos(t+a),z+r*sin(t+a)) for t,r in [(-.14,31),(-.078,34),(-.061,40),(-.032,42),(.032,42),(.061,40),(.078,34),(.14,31)]],y,5,steel)
 bolt(x,y+11,z,12)
 for angle in [0,pi/2,pi,3*pi/2]:bolt(x+19*cos(angle),y+11,z+19*sin(angle),4)
 finish(.44)
def shock():
 start('05 | Rear damper • '+('PDS' if MODEL=='ktm' else 'Linkage'),chassis)
 a=V((-313,0,417) if MODEL=='ktm' else (-313,0,339))
 b=V((-137,0,725))
 u,v,d=basis(b-a)
 def shaft(t,h,r,m,n=24):cyl(a.lerp(b,t),a.lerp(b,h),r,m,n,bev=1.5)
 shaft(.035,.95,13.4,chrome)
 shaft(.43,.92,32,brushed)
 shaft(.415,.47,33,steel)
 for t in [.125,.148,.796,.828,.857]:shaft(t,t+.025,51,gun if t<.84 else anod)
 for t in range(12):shaft(.63+.019*t,.634+.019*t,33.6,steel)
 for i in range(6):shaft(.19+.032*i,.212+.032*i,24,ball)
 count=324 if HERO else 116
 pts=[]
 for i in range(count+1):
  t=i/count; k=t*T*7.85
  pts.append(a.lerp(b,.186+.592*t)+44*(u*cos(k)+v*sin(k)))
 tube(pts,8.35,{'ktm':white,'yz':cobalt,'beta':ruby}[MODEL],12,1)
 if GAME:
  finish(.65)
  start("05 | Pivots and reservoir",chassis)
 for pp in [a,b]:
  disc(pp.x,0,pp.z,20,57,alu,24,3)
  disc(pp.x,0,pp.z,13,70,dark,14,1)
  for s in (-1,1):
   bolt(pp.x,s*36,pp.z,9)
   tube([pp+V((0,29*s,0)),pp+V((21,41*s,7)),pp+V((42,65*s,15))],9,gun)
 aa=V((-215,51,580));bb=V((-163,51,715))
 if MODEL=='beta':aa=V((-275,-115,605));bb=V((-228,-115,783))
 rr=29 if MODEL=='beta' else 24
 cyl(aa,bb,rr,brushed if MODEL!='yz' else gold,24,bev=4)
 for f in (0,.12,.87):
  cyl(aa.lerp(bb,f),aa.lerp(bb,f+.102),rr+1.3,black,20,bev=2)
 cyl(bb,bb+V((4,0,11)),10,anod,12,bev=1.2)
 tube([bb,bb+V((14,0,5)),b+V((0,0,-30))],6,dark)
 if MODEL!='ktm':
  for s in (-1,1):
   panel([(-332,338),(-328,377),(-290,385),(-246,324),(-245,303),(-278,296)],s*36,9,gun)
   tube([(-259,s*40,310),(-194,s*47,333),(-153,s*48,354)],10,brushed)
   for x,z in [(-315,372),(-259,310),(-155,353)]:bolt(x,s*50,z,9)
 else:
  for s in (-1,1):panel([(-342,382),(-328,428),(-308,436),(-262,394)],s*27,12,gun)
 finish(.65)
def build():
 swing()
 chain()
 shock()
