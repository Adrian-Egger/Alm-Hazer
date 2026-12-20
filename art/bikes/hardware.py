"""Shared fasteners and CNC parts, heat-shielded muffler, trim."""
from workshop import *

weave=texture('2x2 • Carbon composite',carbon,'weave.png')
badge=texture('FMF 4.1 RCT • enamel',white,'fmf.png')
bsdf(badge).inputs['Coat Weight'].default_value=.45
bsdf(badge).inputs['Coat Roughness'].default_value=.14
def spring(a,b,r=3.1,n=13):
 a,b=V(a),V(b);u,v,d=basis(b-a)
 P=[a,a+d*5-u*3.1,a+d*7]
 turns=12 if HERO else 5
 for i in range(turns*n+1):
  t=i/(turns*n)
  P.append((a+d*8).lerp(b-d*8,t)+r*(u*cos(t*T*n)+v*sin(t*T*n)))
 P.extend([b-d*6,b-d*4-u*3,b])
 tube(P,1.02,steel,7,1)
def fmf():
 start('09B | Factory 4.1 RCT • silencer',chassis)
 a=V((-551,-59,699));b=V((-973,-75,912))
 v=b-a;d=v.normalized();l=v.length
 up=V((d.z,0,-d.x)).normalized();side=d.cross(up).normalized()
 def at(t):return a+d*t
 def surf(t,r,theta,oval=1.14):
  return at(t)+side*(r*cos(theta))+up*(oval*r*sin(theta))
 def can(profile,m,oval=1.14,flared=False):
  n=76 if HERO else 26
  if flared:
   verts=[];uv=[];fs=[]
   for j,(t,r) in enumerate(profile):
    for i in range(n+1):
     th=T*i/n
     verts.append(surf(t,r,th,1.14-.13*(j/len(profile))))
     uv.append((i/n*17.,(t-l)*.058))
     if i and j:
      k=len(verts)-1
      fs.append((k-n-2,k-n-1,k,k-1))
   mesh(verts,fs,m,True,uv)
  else:joinrings([[surf(t,r,T*i/n,oval) for i in range(n)] for t,r in profile],m,True,False,True)
 can([(0,23),(24,24),(41,30),(57,39),(68,43),(83,46),(89,46)],brushed)
 can([(75,46),(81,47),(l-74,47),(l-65,45)],champblue)
 can([(l-70,45),(l-60,46),(l-48,45.4),(l-37,43),(l-19,36),(l-7,30),(l-3,28),(l,27),(l+1,24.5)],weave,flared=True)
 for t,r,h,m in [(17,25,5,bronze),(73,47,10,steel),(81,48,6,chrome),(87,47.6,2.4,ice),(l-87,47.4,3,ice),(l-82,48,12,brushed),(l-70,49,3,chrome),(l-67,47,5,anod),(l-56,46.6,3,dark)]:
  can([(t,r-.86),(t+.58,r),(t+h-.58,r),(t+h,r-.86)],m)
 for t in (78,l-76):
  for i in range(10):
   th=T*(i+.33)/10
   cyl(surf(t,47,th),surf(t,50,th),3.12,chrome,10,bev=.45)
   cyl(surf(t,49.94,th),surf(t,50.2,th),1.2,dark,8)
 # Machined spigot, true hollow exit and a recessed perforated baffle.
 lathe(b,v,[(-15,26),(4,26.8),(9,27),(10,26),(10,22.9),(8,22),(0,21.5),(-40,21.5),(-40,23)],brushed,32,True)
 cyl(at(l-38),at(l-36.5),22,ink,26)
 if HERO:
  for i in range(24):
   th=T*i/24
   cyl(surf(l-37,20,th,1),surf(l-11,20,th,1),.8,gun,6)
 # Conformal elliptical label, no flat card standing away from the can.
 n,k=(100,16) if HERO else (40,6)
 uv=[(.5,.5)];vv=[surf(l-169,47.36,pi)];faces=[]
 for j in range(1,k+1):
  for i in range(n):
   u=j/k*cos(i*T/n);w=j/k*sin(i*T/n)
   vv.append(surf(l-169-u*81,47.36,pi-.691*w))
   uv.append((.5+.499*u,.5+.499*w))
   u0=(j-1)*n+i+1;u1=(j-1)*n+(i+1)%n+1
   faces.append((0,u0,u1) if j==1 else (u0-n,u0,u1,u1-n))
 mesh(vv,faces,badge,True,uv)
 for t in [163,167,191,195]:
  can([(t,47.24),(t+2,48.1)],gun)
 can([(166,48.4),(168,49.6),(192,49.6),(194,48.4)],brushed)
 can([(171,49.65),(189,49.65)],steel)
 mount=surf(179,49,pi/2)
 if MODEL=='yz':
  tube([mount,mount+V((9,-5,13)),(-635,-89,847),(-588,-94,862)],8,brushed)
  bolt(-588,-102,862,7)
 else:
  tube([mount,mount+V((9,-5,18)),(-644,-85,860),(-603,-91,896)],9,brushed)
  bolt(-603,-101,896,7)
 for t in (162,193):
  cyl(surf(t,47,2.25),surf(t,51,2.25),4,chrome,10)
 for s in (-1,1):
  p=at(64)+side*(41*s)
  q=at(-19)+side*(25*s)
  tube([p,p+V((3,4*s,0)),p+d*11],1.9,brushed,7)
  tube([q,q+V((5,5*s,0)),q+d*12],1.9,brushed,7)
  spring(p+V((4,4*s,0)),q+V((5,5*s,0)),3.1,14)
 finish(0)
def controls():
 start('06 | Enduro CNC • footrests',chassis,6)
 for s in (-1,1):
  tx=-141;tz=338
  mount=brushed if MODEL!='ktm' else gun
  # Hinged centre bridge, open lattice, 22 raised teeth.
  panel([(-179,353),(-145,379),(-103,369),(-121,320),(-159,325)],s*89,23,mount)
  bolt(-154,s*102,342,11)
  cyl((-173,108*s,tz),(-105,108*s,tz),8,chrome,12,bev=1.2)
  box((tx,s*111,tz),(57,21,13),mount,3)
  bars=[(tx-31,116),(tx-32,185),(tx-23,205),(tx+21,205),(tx+32,188),(tx+31,116)]
  for i in range(len(bars)):
   x,y=bars[i];u,v=bars[(i+1)%len(bars)]
   mid=V((u-x,s*(v-y),0))
   side=mid.cross(V((0,0,1))).normalized()*3.7
   A=V((x,y*s,tz-7));B=A+mid
   slab([A-side,A+side,B+side,B-side],(0,0,14),mount)
   teeth=round(mid.length/11)
   if i==len(bars)-1:continue
   for j in range(teeth):
    center=A.lerp(B,(j+.5)/teeth)
    cyl(center+V((0,0,12)),center+V((0,0,20)),3.92,alu,6,2.35,.45)
  for y in [145,174]:box((tx,y*s,tz-3),(60,8,11),mount,3)
  box((tx,s*158,tz-2),(9,82,12),mount,3)
  if s<0:
   panel([(-150,336),(-123,341),(-71,339),(25,370),(41,388),(44,364),(-43,333),(-124,324)],-142,13,brushed)
   box((29,-163,379),(38,40,9),rimpaint,4)
   for i in (-1,0,1):
    for j in (-1,0,1):cyl((30+i*12,-162+j*14,382),(30+i*12,-162+j*14,387),3,alu,6,2)
   cyl((-130,-116,411),(-132,-116,468),10,brushed,12,bev=2)
   cyl((-131,-116,406),(-140,-136,337),4,steel,12)
   cyl((-132,-116,457),(-137,-116,483),13,black,16,bev=2)
  else:
   tube([(-81,132,425),(-60,142,402),(-55,148,384),(26,157,383)],7.1,brushed)
   cyl((31,139,383),(31,190,383),10,rub,14,bev=2)
   for j in range(5):disc(31,146+j*9,383,10.48,2,coal,14,.5)
   bolt(-81,138,425,8)
 finish(.45)
 start('17 | Controls • throttle, start and kill',steer,6,offset=(X_OFFSET,0,0))
 for s in [-1,1]:
  y=s*250
  if MODEL=='beta':y=s*248
  box((304,y,1159),(56,21,54),dark,6)
  box((286,y,1171),(30,22,32),black,5)
  box((280,y,1177),(14,18,23),red if s==1 else gun,4)
  cyl((266,y,1174),(275,y,1174),7,anod if s<0 else red,16,bev=1.15)
  cyl((281,y,1141),(284,y,1141),4.6,steel,10,bev=.65)
  cyl((271,y,1163),(280,y,1163),4.1,chrome,10,bev=.75)
  cyl((280,y,1187),(280,y,1188.5),4,dark,14,bev=.36)
  cyl((280,y,1188.5),(280,y,1188.65),1.75,white,8)
  bolt(328,y+s*10,1155,4)
  tube([(315,y,1164),(374,s*149,1193),(406,s*80,1103),(383,s*51,969),(307,s*42,897)],3.51,black,9)
  if HERO:
   for j in range(9):
    u=281+j*14
    p=V((305-(u-254)*.105,s*u,1158))
    # Moulded grip tread at the outside of each palm.
    cyl(p,p+V((-.24,s*1.6,0)),19.54,dark,20,bev=.47)
 finish(.55)

def computer():
 # Backlit enduro computer, mounted on the top yoke. Display pitched up to rider.
 p=V((433,0,1145))
 u=V((0,-1,0));v=V((.885,0,.465)).normalized();n=u.cross(v)
 def pt(x,y,h):return p+x*u+y*v+h*n
 def rect(w,h,r,z,d,m,x=0,y=0):
  outline=[]
  for i in range(4):
   for j in range(5):
    a=pi*.5*(i+j/4)
    outline.append(pt(x+(1 if i in (0,3) else -1)*(w*.5-r)+r*cos(a),y+(1 if i<2 else -1)*(h*.5-r)+r*sin(a),z))
  slab(outline,n*d,m)
 for s in [-1,1]:
  tube([(395,37*s,1050),(412,s*37,1075),pt(38*s,0,-12)],7,gun)
 rect(128,57,9,-21,17,black)
 rect(126,55,8,-4,4,steel)
 rect(124,53,7,0,1,black)
 rect(91,38,4,1,.6,alu,-3,-1)
 lcd=mat('Display | amber LCD','f49d3d',.02,.29,.21)
 rect(89,36,3.8,1.6,.6,lcd,-3,-1)
 for i,c in enumerate([ruby,mat('Neutral lamp','50ef68',.07,.15,1.5),alloy]):
  q=pt(52,12-12*i,1)
  cyl(q,q+n*1.6,4.4,steel,14,bev=.52)
  cyl(q+n*1.5,q+n*2.8,3.1,c,12,bev=.36)
 for i in [-1,1]:
  q=pt(-55,i*9,1)
  cyl(q,q+n*2,4.4,rub,14,bev=.77)
  txt('+' if i>0 else '–',q+n*2.3,u,v,3,2,white,0)
 if GAME:
  # The game uploads speed and gear only when either one changes.
  mesh([pt(-3+x,-1+y,2.45) for x,y in [(-44,-17),(44,-17),(44,17),(-44,17)]],[(0,1,2,3)],mat('AH-LCD','f49d3d',0,.33),False,[(0,0),(1,0),(1,1),(0,1)])
  return
 txt('0',pt(-26,-1,2.4),u,v,16,26,ink,.05)
 txt('km/h',pt(-5,-10,2.4),u,v,17,4,ink,0)
 txt('TRIP  0.0',pt(20,8,2.4),u,v,28,5,ink,0)
 txt('N',pt(25,-8,2.4),u,v,8,8,ink,0)
 for j in range(9):rect(3,3+j*.38,.44,2.3,.12,ink,-10+4*j,0)
def extra_engine():
 start('08 | Engine service • pump, stator and breather',chassis,5)
 if MODEL=='ktm':
  panel([(112,442),(142,455),(151,489),(177,500),(201,472),(191,415),(155,403)],-104,22,cast)
  disc(159,-118,448,33,18,brushed,26,4)
  disc(159,-130,448,27,9,cast,24,3)
  disc(159,-136,448,15,7,steel,20,2)
  for a in range(5):bolt(159+30*cos(T*a/5),-132,448+30*sin(T*a/5),4)
  tube([(176,-115,463),(188,-113,493),(195,-105,529),(232,-97,572),(265,-102,607)],10.2,rub)
  for p0,p1 in [((182,-114,474),(186,-113,484)),((248,-100,590),(256,-101,599))]:
   cyl(p0,p1,12.1,alu,12,bev=1)
  tube([(108,-82,659),(75,-103,612),(39,-94,580),(-12,-99,581),(-58,-86,628),(-104,-71,672)],6.5,rub)
  cyl((56,-113,525),(63,-145,533),12,brushed,16,bev=2)
  cyl((63,-139,532),(66,-154,536),14,rimpaint,14,bev=2)
  bolt(66,-154,536,7)
  for j in range(6):
   a=j*T/6
   bolt(31+79*cos(a),-139,452+79*sin(a),5)
  for j in (0,1):
   ring(31,-152.1,452,56+j*3,1.3,1.1,gun,56)
  # Radiator core and stamped horizontal louvers.
  for s in (-1,1):
   for j in range(42 if HERO else 20):
    h=(j+.5)*242/(42 if HERO else 20)
    slab([(306+h*.342,54*s,589+h),(306+h*.342,135*s,589+h),(310+h*.342,135*s,591+h),(310+h*.342,54*s,591+h)],(0,0,.78),cast)
   for h in (591,833):
    tube([(305+(h-591)*.342,s*55,h),(312+(h-591)*.342,s*98,h),(310+(h-591)*.342,s*136,h)],5,brushed)
  for x,y,z in [(227,-13,614),(281,-12,573)]:
   cyl((x,y,z),(x+6,y-18,z-7),3,steel,10)
  spring((233,-31,607),(287,-30,566),2.66,11)
 else:
  tube([(94,-64,660),(59,-67,609),(38,-62,585),(-8,-64,606),(-67,-64,663)],5.4,rub)
  for j in range(8):
   xx=99+j*9
   box((xx,-81,519-j*2),(4,9,16),brushed,2)
 finish(.52)
