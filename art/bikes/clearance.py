"""Fitting operations in the supplied drawing coordinate system (mm).
Maintain the individual TIG rings, hooks and hardware as the tubes move.
"""
from workshop import *
from mathutils import kdtree

def clamp01(t):return max(0,min(1,t))
def ease(a,b,x):
 t=clamp01((x-a)/(b-a));return t*t*(3-2*t)
def smooth(table,t):
 i=next((k for k in range(len(table)-1) if table[k+1][0]>t),len(table)-2)
 t0,a=table[i];t1,b=table[i+1];x=clamp01((t-t0)/(t1-t0))
 t2,c=table[max(i-1,0)];t3,d=table[min(i+2,len(table)-1)]
 return a+(b-a)*((3-2*x)*x*x)+(t1-t0)*x*(1-x)*((b-c)*(1-x)/(t1-t2)-(d-a)*x/(t3-t0))
def items(prefix):return [o for o in sc.objects if o.type=='MESH' and o.name.startswith(prefix)]
def pick(prefix):return next(o for o in sc.objects if o.name.startswith(prefix))
def category(k):return [o for c in bpy.data.collections if c.name.startswith(k) and '  /  ' in c.name for o in c.objects if o.type=='MESH']
def allpoints(o):
 m=o.matrix_world.copy()
 return [1000*(m@v.co) for v in o.data.vertices]
def draw(o,points):
 if o.data.users>1:o.data=o.data.copy()
 m=o.matrix_world.inverted()
 for v,p in zip(o.data.vertices,points):v.co=m@(p*.001)
 o.data.update()
def move(o,d):
 m=o.matrix_world.copy()
 m.translation+=.001*V(d)
 o.matrix_world=m
def bend(o,fn):
 draw(o,[V(fn(*p)) for p in allpoints(o)])
def rows(o,n):
 v=allpoints(o)
 assert len(v)%n==0
 return [sum(v[i:i+n],V())/n for i in range(0,len(v),n)]
def along(old,new):
 tree=kdtree.KDTree(len(old))
 qs=[]
 for i,p in enumerate(old):
  tree.insert(p,i)
  a=max(0,i-1);b=min(len(old)-1,i+1)
  qs.append((old[b]-old[a]).rotation_difference(new[b]-new[a]))
 tree.balance()
 def project(p):
  _,i,_=tree.find(p)
  if i and (i+1==len(old) or (old[i+1]-old[i-1]).dot(p-old[i])<0):i-=1
  d=old[i+1]-old[i]
  return i,clamp01((p-old[i]).dot(d)/d.length_squared)
 def at(p,k=None):
  i,u=k or project(p)
  return new[i].lerp(new[i+1],u)+qs[i].slerp(qs[i+1],u)@(p-old[i].lerp(old[i+1],u))
 def sweep(o,n):
  v=allpoints(o)
  assert len(v)%n==0
  pp=[]
  for j in range(0,len(v),n):
   sec=v[j:j+n]
   k=project(sum(sec,V())/len(sec))
   pp.extend(at(p,k) for p in sec)
  draw(o,pp)
 return sweep,at,project

def header():
 # Port is on the centre plane. Use the window between the split lower
 # frame spars and run outboard of the cooler elbow and RH guard.
 o=pick('Header • TIG sections')
 old=rows(o,56)
 table=[(t,V(p)) for t,p in [
  (0,(866,0,655)),(10,(905,0,647)),(20,(922,0,623)),(30,(932,0,579)),
  (40,(973,0,524)),(50,(1011,0,478)),(60,(1022,-5,441)),
  (70,(1019,-21,420)),(80,(1005,-52,416)),(90,(989,-89,429)),
  (100,(970,-120,461)),(110,(954,-138,511)),(120,(933,-146,557)),
  (130,(908,-150,578)),(140,(857,-150,596)),(150,(755,-150,625)),
  (160,(687,-154,645)),(170,(646,-154,646)),(180,(615,-154,630)),
  (190,(592,-154,603)),(200,(563,-154,576)),(210,(525,-154,562)),
  (220,(474,-153,570)),(230,(419,-148,601)),(240,(374,-140,632)),(250,old[-1])]]
 new=[smooth(table,t) for t in range(len(old))]
 sweep,at,project=along(old,new)
 for obj in category('05.05'):
  if obj==o:sweep(o,56)
  elif obj.name.startswith(('Header • TIG line','Heat affected zone')):
   n=obj.data.polygons[0].vertices[-1]
   if len(obj.data.vertices)%n==0:sweep(obj,n)
   else:draw(obj,[at(p) for p in allpoints(obj)])
  else:
   v=allpoints(obj)
   k=project(sum(v,V())/len(v))
   draw(obj,[at(p,k) for p in v])

def common():
 # Clear the 120 section front tread and protect the braid at full lock.
 for o in items(('Fork protector • fluted','Fork guard • edge seam')):
  bend(o,lambda x,y,z:(x,y+math.copysign(12*ease(97,55,abs(y)),y),z))
 for o in items('Front brake • braided line'):
  bend(o,lambda x,y,z:(x,y+15*ease(406,460,z)*ease(987,875,z),z))
 for o in items('Line •'):
  dy=15*ease(406,460,1000*o.location.z)*ease(987,875,1000*o.location.z)
  if 'bracket' in o.name:
   bend(o,lambda x,y,z:(x,y+dy*ease(110,132,y),z))
  else:move(o,(0,dy,0))

 # Chain tunnel inside the LH pivot guard. The original 520 centreline,
 # sprocket teeth, axles and pitch are preserved.
 for o in items(('Frame • descending spar · L','Frame • pivot lug · L','Frame • lower engine rail · L')):
  bend(o,lambda x,y,z:(x,y-42*ease(53,122,y)*ease(615,512,z),z))
 for o in items('Cradle • through bolt'):
  if o.location.x<.61 and o.location.y>0:move(o,(0,-11,0))
 for o in category('06.06'):
  if o.location.y>0:
   bend(o,lambda x,y,z:(x,y+21*ease(183,94,y),z))
 move(pick('Return • chain slider.001'),(0,0,-10))
 # Recess the underside of the air box around the piggyback reservoir.
 bend(pick('Airbox • moulded core'),lambda x,y,z:(x,y,z+max(0,813-z)*ease(345,432,x)))
 bend(pick('Intake boot'),lambda x,y,z:(x,y+34*ease(415,510,x)*ease(659,572,x),z))
 if MODEL!='beta':
  for o in category('05.06'):
   if o.name.startswith(('Silencer • hanger boss','Hanger •')):continue
   move(o,(0,-5,0))
 # The hanger is bolted to a boss on the subframe, through a local
 # relief in the rear inner guard.
 for o in items(('Tail • rear inner mudguard',)):
  bend(o,lambda x,y,z:(x,y+min(62,max(0,-y-(50 if MODEL=='beta' else 63)))*ease(50,130,x)*ease(350,290,x),z))
 if MODEL=='ktm':
  header()
  for o in category('02.06'):
   if '• R' not in o.users_collection[0].name:continue
   bend(o,lambda x,y,z:(x,y-10*ease(192,271,x)*ease(480,377,x)*ease(853,755,z),z+12*ease(361,479,x)*ease(750,673,z)))
  for o in category('02.05'):
   bend(o,lambda x,y,z:(x,y+math.copysign(16*ease(865,975,x)*ease(818,690,z),y),z))
  for o in items(('Radiator • air scoop baffle','Shroud • leading lip')):
   bend(o,lambda x,y,z:(x,y+math.copysign(max(0,164-abs(y))*ease(815,900,x)*ease(937,853,z),y),z))
 bpy.context.view_layer.update()
def carrier():
 start('06 • LH mount | chain tunnel',chassis,6,offset=(RX,0,0))
 # Boxed bridge above the lower chain run.
 box((534,88,404),(47,64,15),gun,5)
 panel([(509,397),(517,414),(551,414),(568,397),(558,387),(525,381)],118,11,black)
 for x in [520,548]:disc(x,90,404,7.8,64,steel,28,1)
 o=finish(1.7)
 o['source_group']='06.06'
