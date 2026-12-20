"""Race steering neck, forged spars, castings and rising-rate pivots."""
from race import *
from clearance import rows,along
def shock():
 # Replace the direct mount with a rocker and a hollow rear crossmember.
 # Ball centres, eye diameters and spring wire gauge remain fixed.
 discard(('PDS • clevis seat','PDS • clevis pin','Cast bridge • shock platform'))
 top=V((596,0,772));low=V((369,0,449));rock=V((369,0,377))
 old=(low-top).normalized();new=(rock-top).normalized();rot=old.rotation_difference(new)
 extra=(rock-top).length-(low-top).length
 def adjust(p):
  return top+rot@(p-top)+new*(extra*ease(192,339,(p-top).dot(old)))
 for o in category('04.03'):
  if o.name.startswith(('Upper shock','Upper mount')):continue
  draw(o,[adjust(p) for p in allpoints(o)])
  if 'PDS' in o.name:o.name=o.name.replace('PDS','KYB')
  if 'White progressive' in o.name:o.name='KYB • coil  /  8.25 turns'
 for o in category('04.04'):o.hide_set(False);o.hide_render=False;o.hide_viewport=False
 component('01.03','Rocker bridge','swing')
 m=brushed if not Y else gun
 panel([(464,432),(453,402),(486,397),(496,440),(486,455),(466,448)],0,167,m)
 for s in (-1,1):
  panel([(433,415),(437,386),(451,374),(469,384),(481,430)],s*49,15,m)
  disc(453,s*54,389,12,10,alu,24,.9)
  bolt(453,s*59,389,7)
  tube([(437,s*87,439),(450,s*71,445),(471,s*57,447)],3,m,10,4)
 complete('01.03',2.4)
 sc['shockTop']=[.596,0,.772];sc['shockBase']=[.369,0,.377]
def frame_fit():
 dy=BASE-1488
 for o in items(('Top tube','Steering head • bearing tube','Steering head • fillet','Steering • gusset','Front down tube','Frame • descending spar','Tank • vent hose')):
  bend(o,lambda x,y,z:(x+dy*ease(764,1010,x),y,z))
 if Y:
  discard(('Engine • head stay','Head stay • M8','Top tube • central spine'))
  paint(('Frame • lower engine rail','Front down tube','Steering head • bearing tube','Steering head • fillet','Frame • pivot lug','Steering • gusset','Cradle • brace','Subframe •'),brushed)
  for o in items('Frame • descending spar'):
   # Wider extruded twin spars taper into the forged swing pivot. An outer
   # carbon shoe protects the rider contact area.
   p=rows(o,32)
   vs=allpoints(o);s=1 if p[0].y>0 else -1
   def scale(c,v):
    fac=ease(1040,825,c.x)*ease(500,602,c.z)
    a=1+.8*fac
    q=v-c
    side=abs(c.y)+fac*(43+6*ease(820,680,c.z))
    return V((c.x+q.x*a-.035*fac*(c.x-544),s*side+q.y*1.03,c.z+q.z*a))
   draw(o,[scale(p[i//32],v) for i,v in enumerate(vs)])
   assign(o,brushed)
   component('01.01','Carbon spar shield '+str(s))
   rings=[];vlist=allpoints(o)
   for i in range(13,54):
    ring=vlist[i*32:(i+1)*32];c=sum(ring,V())/len(ring)
    f=min(1.,.04+min(i-13,53-i)*.30)
    rings.append([v+(v-c).normalized()*(3.25*f) for v in ring])
   joinrings(rings,carbon,False)
   for j in [1,39]:
    ring=rings[j];c=sum(ring,V())/32
    joinrings([[v+(v-c).normalized()*f for v in r] for r,f in [(rings[j-1],0),(rings[j],1.3),(rings[j+1],0)]],dark,False)
   complete('01.01')
   component('01.01','Head stay '+str(s))
   panel([(670,759),(690,793),(770,740),(751,693),(697,702)],s*84,12,gun)
   for x,z in [(695,751),(744,721)]:bolt(x,s*92,z,8)
   complete('01.01',1.8)
  for o in items('Pivot guard • PA6'):assign(o,gun)
 else:
  paint(('Frame • lower engine rail','Frame • descending spar','Front down tube','Steering head • bearing tube','Steering head • fillet','Frame • pivot lug','Top tube','Steering • gusset','Cradle • brace','Rear rails • member'),powder)
  for o in items('Frame • descending spar'):
   bend(o,lambda x,y,z:(x+17*ease(499,595,z)*ease(839,684,z),y,z))
  paint(('Intake • side aperture','Frame • pivot lug'),black)
 paint(('Skid • impact shell','Skid • slider'),silk)
 # The upper run of each of the two chain guards follows its own casting.
 for o in items(('Peg • powder-coated hanger','Peg • ear','Stand • clevis')):
  assign(o,steel if Y else powder)
def clutch():
 discard(('Clutch • diagonal','Clutch • turquoise','Service • index'))
 paint('Protector • insert',dark)
 paint(('Clutch • impact protector','Flywheel • casing'),silk)
 component('05.02','CNC clutch cover and service plug')
 for s,x,z,y,r in [(-1,695,481,-157,72),(1,784,459,126,60)]:
  disc(x,y,z,r,7,gun if Y else black,60,1.66)
  ring(x,y+3.4*s,z,r-1,2.4,1.3,steel,66)
  disc(x,y+4.0*s,z,r-4,2.6,coal if Y else silk,60,.74)
  if Y:
   sideprint('GYTR',x,y+5.73*s,z+1,1.45*r,.294*r,alu,0,.29)
   sideprint('Y A M A H A',x,y+5.74*s,z-16,.96*r,.069*r,alu,0,.02)
  else:
   sideprint('Beta',x,y+5.75*s,z+1,1.29*r,.33*r,gray,0,.35)
   sideprint('MOTOR',x,y+5.76*s,z-17,.67*r,.085*r,gray,0,.12)
  for i in range(6):
   a=(i+.28)*T/6
   disc(x+(r-9)*cos(a),y+5.49*s,z+(r-9)*sin(a),2.16,.83,cast,9,.12)
 complete('05.02',.35)
def build():
 shock()
 frame_fit()
 clutch()
def reverse():
 discard(('Tank wing •','Head • valve adjuster','Cam chest • breather'))
 def change(x,y,z):
  return (790+(x-790)*.90-.318*(z-514)+5,y*.876,z-10*ease(542,763,z))
 for o in category('05.03'):
  bend(o,change)
  if o.name.startswith('SOHC'):o.name='DOHC • ported head'
 for o in items(('Frame • lower engine rail','Front down tube','Skid • impact shell','Skid • slider','Skid • ventilation slot')):
  bend(o,lambda x,y,z:(x+29*ease(857,923,x)*ease(440,525,z)*ease(732,650,z),y,z))
 for o in items('Coolant • lower elbow'):
  bend(o,lambda x,y,z:(x-25*ease(974,854,x),y,z+29*ease(970,877,x)))
 for o in items('Coolant • cast passage'):
  bend(o,lambda x,y,z:(x-28*ease(514,570,z),y,z+30*ease(513,567,z)))
 for o in items('Clutch • hydraulic'):
  bend(o,lambda x,y,z:(x,y-51*ease(683,635,z)*ease(561,595,z),z))
 for o in items('Ignition • loom'):
  bend(o,lambda x,y,z:(x+20*ease(707,620,z),y-64*ease(734,648,z),z-14*ease(730,611,z)))
 for o in items('Coolant • upper hose'):
  bend(o,lambda x,y,z:(x-86*ease(991,910,x),y,z))
 for o in items(('Throttle • return','Throttle • push')):
  bend(o,lambda x,y,z:(x+229*ease(905,676,x),y,z+49*ease(819,690,z)))
 component('05.03','Twin cam carrier')
 for s in (-1,1):
  for i in [697,782]:
   disc(i,82*s,703,35,16,cast,30,1.9)
   ring(i,91*s,703,31,2,2,steel,28)
   disc(i,91*s,703,21,4,brushed,24,.9)
   bolt(i,95*s,703,9,alu)
  for j in range(3):
   x=698+36*j
   tube([(x+20,72*s,574),(x+12,78*s,611),(x-2,s*83,654)],2,alu,9)
  tube([(779,55*s,742),(747,61*s,772),(676,68*s,771),(658,79*s,799)],6,rub,10,4)
  tube([(620,47*s,555),(633,72*s,594),(704,84*s,603),(755,85*s,617)],4,rub)
 complete('05.03',.45)
 component('05.03','Front intake • injector')
 tube([(795,0,657),(849,0,689),(893,0,730),(918,0,796),(913,0,847)],32,rub,22,6)
 cyl((856,0,696),(907,0,763),40,cast,32,bev=4)
 for t in (0,.18,.82,.97):
  x=856+51*t;z=696+67*t
  cyl((x-2,0,z-2.6),(x+2,0,z+2.6),42,chrome,32,bev=1)
 for sign in (-1,1):
  disc(880,42*sign,734,23,21,dark,26,.8)
  for j in [-1,1]:
   bolt(880+j*13,53*sign,734,4.2,alu)
  tube([(847,19*sign,692),(847,45*sign,718),(867,46*sign,758),(888,38*sign,775)],4,steel,8,2)
 box((909,0,774),(39,92,32),dark,6)
 complete('05.03',.73)
 import pipes
 pipes.yzpipe()
