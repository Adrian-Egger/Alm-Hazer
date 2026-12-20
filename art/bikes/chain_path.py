"""520 chain, 42/15. Units mm, angles CCW in the XZ plane.

Both pitch polygons have a fixed number of loaded rollers. Solve for shaft
distance and sprocket clocking so the two catenaries take up exactly the
remaining links. Each free roller is positioned by its distance to its
predecessor, not an interpolation of the angle or the X coordinate.
"""
from math import sin, cos, cosh, acos, atan2, dist, hypot, pi, tau

class Drive:
 pitch=15.875
 rear=pitch/(2*sin(pi/42))
 front=pitch/(2*sin(pi/15))
 def __init__(self,x,z=312,h=445):
  self.a=(x,z)
  self.h=h
  dx=678.
  angle=0.
  for _ in range(6):
   e,f=self.layout(dx,angle)
   if max(abs(e),abs(f))<1e-6: break
   da,db=self.layout(dx+.001,angle)
   pa,pb=self.layout(dx,angle+.00001)
   a,b,c,d=(da-e)*1000,(pa-e)*1e5,(db-f)*1000,(pb-f)*1e5
   dx-=(e*d-f*b)/(a*d-b*c)
   angle-=(f*a-e*c)/(a*d-b*c)
  self.layout(dx,angle)
  self.error=max(abs(dist(p,q)-self.pitch) for p,q in zip(self.points,self.points[1:]+self.points[:1]))
  assert self.error<.0001 and len(self.points)==116
 def run(self,a,b,sag,n):
  length=dist(a,b)
  c=length**2/(8*sag)
  center=cosh(.5*length/c)
  def pos(t):
   return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+c*(cosh((t-.5)*length/c)-center))
  pts=[a]
  last=0.
  for _ in range(1,n):
   lo=last
   hi=lo+2/n
   for j in range(32):
    mid=(hi+lo)/2
    if dist(pos(mid),pts[-1])<self.pitch:lo=mid
    else:hi=mid
   pts.append(pos(mid))
   last=mid
  return pts,dist(pts[-1],b)-self.pitch
 def layout(self,dx,angle):
  self.b=(self.a[0]+dx,self.h)
  dz=self.h-self.a[1]
  top=atan2(dz,dx)+acos((self.rear-self.front)/hypot(dx,dz))
  self.ra=top+angle
  self.fa=top-angle*self.rear/self.front
  def arc(p,r,a,t,n):
   return [(p[0]+r*cos(a+i*t),p[1]+r*sin(a+i*t)) for i in range(n+1)]
  rear=arc(self.a,self.rear,self.ra,tau/42,22)
  front=arc(self.b,self.front,self.fa,-tau/15,7)
  upper,u=self.run(rear[0],front[0],1.6,43)
  lower,l=self.run(front[-1],rear[-1],12,44)
  self.points=upper+front[:-1]+lower+rear[:0:-1]
  return u,l

if __name__=='__main__':
 for base in (1489,1481,1477):
  d=Drive(-base/2)
  print(base, d.b, d.error,[tuple(round(v,1) for v in p) for p in d.points[50:94:4]])
