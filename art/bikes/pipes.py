"""Formed stainless, rolled cones and TIG beads with a transported tube frame."""
from race import *
from mathutils import Quaternion
def form(path,material,beads=(),arc=(),twist=False):
 raw=[V(v) for v in path]
 table=[(float(i),p) for i,p in enumerate(raw)]
 N=(72 if HERO else 14);sub=10 if HERO else 3
 v=[];sts=[];fs=[];ax=[];length=0;rings=[]
 q=[smooth(table,i/sub) for i in range((len(table)-1)*sub+1)]
 p=[V(v[:3]) for v in q]
 for i,c in enumerate(p):
  z=(p[min(i+1,len(p)-1)]-p[max(i-1,0)]).normalized()
  if i:
   x=ax[-1][2].rotation_difference(z)@ax[-1][0]
   length+=(c-p[i-1]).length
  else:x=z.orthogonal().normalized()
  y=z.cross(x).normalized();x=y.cross(z).normalized()
  ax.append((x,y,z))
  ring=[]
  for j in range(N+1):
   a=j*T/N;d=x*cos(a)+y*sin(a)
   ring.append(c+d*q[i].w)
   v.append(ring[-1]);sts.append((j/N*17,length*.041))
   k=len(v)-1
   if i and j:fs.append((k-N-2,k-N-1,k,k-1))
  rings.append(ring[:-1])
 if isinstance(material,list):
  # All cones meet on exactly the same section and share the same tangent,
  # including the ends of the removable carbon shield.
  for a,b,mat in material:
   start=a*sub*(N+1);end=(b*sub+1)*(N+1)
   mesh(v[start:end],[tuple(k-start for k in f) for f in fs[a*sub*N:b*sub*N]],mat,True,sts[start:end])
 else:mesh(v,fs,material,True,sts)
 def collar(i,t,r,relief=0):
  a=i if t==0 else i+(1 if t>0 else -1)
  frac=0 if a==i else min(1,abs(t)/max(.001,(p[a]-p[i]).length))
  b=p[i].lerp(p[a],frac)
  ring=[]
  for j,pt in enumerate(rings[i]):
   u=pt.lerp(rings[a][j],frac)
   sca=cos(17*T*j/N+t*1.35)
   ring.append(u+(u-b).normalized()*(r+relief*.15*sca)+ax[i][2]*(relief*.21*sca))
  return ring
 for it in beads:
  i=it*sub
  for s in (-1,1):
   if HERO:
    prev=collar(i,0,1.14,1)
    for t,r,mm,relief in [(.57,1.13,weld,1),(1.05,.84,steel,.8),(1.4,.51,weld,.5),(1.65,.43,dark,.24),(2.05,.26,heat2 if twist else alu,.15)]:
     row=collar(i,t*s,r,relief)
     joinrings([prev,row],mm,False)
     prev=row
   else:joinrings([collar(i,0,1.55),collar(i,s*1.75,.58)],alu,False)
   if twist:
    # Thin heat bands run with the actual curved tube rather than intersecting
    # a chain of independent cylinders at shallow angles.
    a=1.97
    for b,col in [(3.5,heat3),(5.25,heat2),(7.5,heat1),(10,heat4)]:
     profiles=[]
     for dist in [a,b]:
      n=i;u=dist
      while 0<n+s<len(rings) and u>(delta:=(p[n]-p[n+s]).length):
       n+=s;u-=delta
      profiles.append(collar(n,min(u,.01 if n+s>=len(rings) or n+s<0 else u)*s,.275))
     joinrings(profiles,col,False);a=b
 for i,j in arc:
  # Lower slip-joint bosses.
  a=i*sub
  for k in range(a,j*sub):
   joinrings([collar(k,0,1.82),collar(k+1,0,1.82)],brushed,False)
  for k in [a,j*sub]:
   joinrings([collar(k,-1.7,1.85),collar(k,0,2.77),collar(k,1.7,1.85)],steel,False)
 return p,ax
def spring(a,b,normal):
 a=V(a);b=V(b);u=(b-a).normalized();h=V(normal).normalized()
 x=h.cross(u).normalized();y=u.cross(x).normalized()
 span=(b-a).length;lead=span*.19;P=[]
 for i in range(2):
  p=a if not i else b
  d=u if not i else -u
  cyl(p-h*7,p+h*2,2.6,steel,12,bev=.45)
  tube([p+d*lead,p+d*3+y*1.86,p-d*2+y*2.7,p-d*4,p-d*2-y*2.36,p+d*2-y*2.84],.78,alu,10,3)
 if HERO:
  for i in range(246):
   t=i/245;a1=14*T*t
   P.append(a+u*(lead+(span-2*lead)*t)+2.96*(x*sin(a1)+y*cos(a1)))
  tube(P,.77,chrome,10,1)
 else:cyl(a+u*lead,b-u*lead,3.8,steel,10)
def yzpipe():
 # Rear outlet; the primary wraps to the left of the reverse cylinder
 # before passing across the front of the block into the right mid-pipe.
 component('05.05','Reverse header • pie cuts')
 data=[
 (665,0,674,19),(634,0,667,19),(610,14,658,19.1),(603,53,642,19.2),(621,107,624,19.4),
 (676,142,608,19.8),(762,150,590,20),(843,148,570,20.2),(879,139,560,20.4),
 (908,98,552,20.6),(910,52,542,20.9),(910,0,542,21),(910,-52,543,21),
 (908,-96,549,21),(890,-144,565,21.2),(841,-153,596,21.3),
 (758,-152,623,21.4),(688,-155,647,21.7),(629,-183,641,22),(595,-196,606,22.3),
 (566,-197,578,22.5),(526,-194,562,22.9),(472,-173,571,23.2),(415,-149,606,23.4),(373,-144,632,23.5),(345,-144,647,23.5)]
 p,ax=form(data,ti,[1,3,5,7,9,11,13,15,16,17,19,21,23],[(6,7),(17,18),(22,23)],True)
 cyl((665,0,674),(640,0,670),27,cast,30,bev=2)
 for y in [-28,28]:
  cyl((640,y,670),(664,y,674),7,steel,8,bev=1)
 spring((630,-207,641),(683,-182,646),(0,-1,0))
 spring((419,-175,607),(476,-199,573),(0,-1,0))
 complete('05.05',0)
