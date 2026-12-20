"""Parametric pressed skins and seat. All artwork follows the mesh in UV space."""
from race import *
BACK=(-100,550,650,1020)
FRONT=(520,520,1260,1040)
MASK=(-164,880,164,1240)
FENDER=(1040,-135,1810,135)
TAIL=(-346,-148,420,148)
def coords(bounds,x,z,l=False):
 x0,z0,x1,z1=bounds
 return ((x1-x if l else x-x0)/(x1-x0),(z-z0)/(z1-z0))
def refine(ob,mm,back=black,levels=1,material_col=1):
 if HERO and levels:
  s=ob.modifiers.new('Form tool','SUBSURF')
  s.levels=levels;s.render_levels=levels;s.uv_smooth='PRESERVE_BOUNDARIES'
 ob.data.materials.append(back)
 so=ob.modifiers.new('Wall • %.1f mm'%mm,'SOLIDIFY')
 so.thickness=mm*.001;so.offset=-1;so.material_offset=material_col;so.material_offset_rim=material_col
 if HERO:
  edge=ob.modifiers.new('Rolled return','BEVEL');edge.width=min(mm*.345,1.3)*.001;edge.segments=3;edge.limit_method='ANGLE';edge.angle_limit=.74
  edge.harden_normals=True
 return ob
def side(g,name,s,stations,kit,bounds,bolts=(),ridge=.43,wall=4,base=black):
 # Interpolate bottom/top heights, bottom/top widths and crown independently
 # with a tensioned cubic. Keep exact support loops at the signature creases.
 cols=[[(row[0],row[i]) for row in stations] for i in range(1,6)]
 def evaluate(x,z=None,t=0):
  lo,hi,b,a,k=[smooth(c,x) for c in cols]
  if z is None:z=lo+(hi-lo)*t
  else:t=(z-lo)/max(1.,hi-lo)
  y=b+(a-b)*t+k*(t/ridge if t<ridge else (1-t)/(1-ridge))
  y+=sin(t*pi)*2.6
  for u,v in bolts:
   d=math.hypot(u-x,v-z)
   y-=3.9*ease(23,9,d)
  return V((x,s*y,z))
 printmat=film(kit+('_l' if s>0 else '_r'),base)
 component(g,name+(' • L' if s>0 else ' • R'))
 v=[];uv=[];fs=[]
 ts=sorted(set([0,.019,.1,ridge-.025,ridge,ridge+.025,.85,.981,1]+[i/19 for i in range(1,19)] if HERO else [0,.19,ridge-.02,ridge+.02,.8,1]))
 n=len(ts)
 xs=[]
 for row,nxt in zip(stations,stations[1:]):
  a=row[0];b=nxt[0];count=max(1,round((b-a)/(7 if HERO else 26)))
  xs.extend(a+(b-a)*t/count for t in range(count))
 xs.append(stations[-1][0])
 for i,x in enumerate(xs):
  for j,t in enumerate(ts):
   point=evaluate(x,None,t);v.append(point)
   uv.append(coords(bounds,x,point.z,s>0))
   if i and j:
    a=i*n+j;f=(a-n-1,a-1,a,a-n)
    fs.append(f if s<0 else f[::-1])
 mesh(v,fs,printmat,True,uv)
 ob=refine(complete(g,0,False,1.15),wall)
 # Cylindrical grommets give the fairing a support shelf behind each insert.
 if bolts:
  component(g,name+' • recessed fasteners '+str(s))
  for x,z in bolts:
   p=evaluate(x,z);vx=evaluate(x+1,z)-p;vz=evaluate(x,z+1)-p
   norm=vx.cross(vz).normalized()*(-s)
   lathe(p,norm,[(-12,10),(-1,11.8),(2.2,11.8),(2.6,9.3),(.8,8.5),(.7,3.8)],rub,25)
   lathe(p,norm,[(.75,8),(2.2,8.5),(2.85,7.85),(2.85,4)],steel,24)
   cyl(p+1.9*norm,p+3.46*norm,5.75,alu,12,bev=.35)
   cyl(p+3.46*norm,p+3.6*norm,2.77,ink,6)
   # Rear stand-offs are indexed to the subframe or radiator mounting tabs.
   if g=='02.06':
    cyl((x,s*96,z),p,7,matte,14)
  complete(g)
 return evaluate
def grip_ribs():
 from mathutils.bvhtree import BVHTree
 bpy.context.view_layer.update()
 surface=pick('Seat • sculpted')
 ev=surface.evaluated_get(bpy.context.evaluated_depsgraph_get())
 pts=[(ev.matrix_world@p.co)*1000 for p in ev.data.vertices]
 bvh=BVHTree.FromPolygons(pts,[tuple(f.vertices) for f in ev.data.polygons])
 for j in range(10 if Y else 7):
  comp_x=(31+57*j if Y else 115+69*j)
  half=66+10*sin(j*.33)
  component('02.02','Grip band %02d'%(j+1))
  rings=[]
  # Closed, millimetre-scale ribs follow the final subdivision surface.
  count=44 if HERO else 14
  for i in range(count+1):
   t=2*i/count-1
   y=half*t
   zscale=1-.56*ease(.88,1,abs(t))
   xscale=1-.25*ease(.86,1,abs(t))
   sec=[]
   for dx,dz in [(-9,-1.7),(-8.6,1.3),(-7,2.52),(-3.2,3.34),(3.2,3.34),(7,2.52),(8.6,1.3),(9,-1.7)] if HERO else [(-9,-1),(-7,3.6),(7,3.6),(9,-1)]:
    x=comp_x+4.0*t*t+dx*xscale*(1 if Y else .74)
    p,normal,_,_=bvh.ray_cast(V((x,y,1110)),V((0,0,-1)))
    assert p is not None, (x,y)
    sec.append((x,y,p.z+dz*zscale))
   rings.append(sec)
  joinrings(rings,rib_blue if Y else rub_red)
  complete('02.02')
def seat():
 # Keep the new rib spacing and the welded bead on the edges of the seat.
 discard('Grip • rib')
 for o in category('02.02'):
  if o.name.startswith('Seat •'):
   def shape(x,y,z):
    dx=(x-836)*(.071 if Y else .089)
    h=(14*ease(270,32,x)-3*ease(564,816,x)) if Y else (8*ease(330,40,x)-12*ease(636,825,x))
    expand=(1.174 if Y else 1.124)
    return (x+dx,y*expand,z+h-9)
   bend(o,shape)
   if o.name.startswith('Seat • sculpted'):
    assign(o,saddle)
    me=o.data;me.materials.append(rib_blue if Y else silk)
    for p in me.polygons:
     # Blue boxing and a darker, textured riding surface.
     if abs(p.normal.y)>.83:p.material_index=1
   elif 'welt' in o.name or 'stitch' in o.name:assign(o,cobalt if Y else rub_red)
 if Y:grip_ribs()
 for o in category('02.01')+category('07.02'):
  bend(o,lambda x,y,z:(x-16*ease(120,-240,x),y*(1-.067*ease(86,-222,x)),z+(13 if Y else 7)*ease(154,-115,x)))
  if o.name.startswith(('Tail • twin-crease','Tail • undercut')):
   bend(o,lambda x,y,z:(x,y,z-(28 if Y else 23)*ease(-128,6,x)*ease(354,123,x)*ease(113,64,abs(y))))
  if o.name.startswith('Tail • twin-crease'):decal(o,film('tail',piano),lambda x,y,z:coords(TAIL,x,y))
  if o.name.startswith(('Tail • undercut','Tail • rear inner mudguard')):assign(o,black)
 for o in category('02.04'):
  if o.name.startswith(('SM • creased','Fender • trailing')):
   def fender(x,y,z):
    u=ease(1260,1670,x)
    return (x+(24 if Y else 32)*u-abs(y)*u*.27,y*(1-.19*u),z+(19 if Y else -6)*u-(.095 if Y else .173)*abs(y)*u)
   bend(o,fender)
   if o.name.startswith('SM • creased'):decal(o,film('fender',piano),lambda x,y,z:coords(FENDER,x,y))
   else:assign(o,black)
 for o in items('Tank • black moulding'):
  bend(o,lambda x,y,z:(x,y,z-15*ease(818,966,z)))
  assign(o,matte)
def yz_flanks():
 # The RHS wing stands proud of the 4.1 shell. Left contour is tucked
 # against the air box. Root and top line share the same printed template.
 for s in (-1,1):
  right=s<0
  back=[(-71,979,984,99,97,1),(-53,958,986,119,99,3),(12,908,978,159,103,7),(70,876,969,214,106,9),(155,815,955,227,108,10),(270,755,928,228,113,9),(365,685,898,210,120,7),(450,635,871,176,123,9),(492,611,861,161,122,10),(509,606,857,152,122,10),(522,619,853,147,123,8),(553,756,850,132,126,6),(605,812,845,122,121,3),(645,838,842,118,116,1)]
  if not right:back=[(x,z,b,min(147,c),d,e) for x,z,b,c,d,e in back]
  side('02.06','Number panel 429',s,back,'rear',BACK,[(486,645),(405,822),(63,939)],.42,4.6,piano)
  # Cutaway blue upper blade and the separate folded return under the cooler.
  blades=[(566,844,848,147,145,1),(616,824,858,151,143,4),(710,802,883,156,111,12),(823,794,924,170,113,18),(921,771,971,174,108,24),(984,756,989,182,106,28),(1018,746,988,193,101,25),(1060,737,958,210,123,20),(1120,721,860,212,159,9),(1177,706,774,202,180,4),(1218,701,711,197,196,1),(1223,704,706,197,197,0)]
  port=side('02.05','Airbox blade',s,blades,'front',FRONT,[(808,823),(1061,841)],.49,4.2,cobalt)
  fair=[(897,777,780,178,180,1),(922,726,774,174,177,6),(944,643,770,172,179,12),(955,573,768,173,179,16),(962,557,766,175,180,16),(1008,553,760,175,183,17),(1022,563,758,174,186,15),(1030,629,755,173,184,15),(1056,661,746,171,184,16),(1120,702,728,181,198,7),(1173,706,708,197,197,0)]
  side('02.05','Radiator kick',s,fair,'front',FRONT,[(1009,567)],.73,3.5,black)
  component('02.05','Ram air intakes '+str(s))
  for j in range(4):
   x=913+31*j;z=934+9*j-4*j*j
   q=port(x,z)
   normal=(port(x+1,z)-q).cross(port(x,z+1)-q).normalized()*(-s)
   lathe(q,normal,[(-3,10),(.1,10.1),(1.3,9),(2,8.1),(.4,6.8),(.2,6)],deep,18)
   cyl(q,q+.57*normal,7,ink,20)
  complete('02.05')
 component('02.03','Blue intake bonnet')
 loft([(787,929,61,24),(805,940,74,45),(866,951,97,58),(920,960,103,69),(972,973,105,66),(1008,978,87,56),(1040,971,51,36),(1055,958,32,14)],cobalt)
 for s in (-1,1):
  tube([(834,65*s,953),(902,78*s,970),(991,66*s,991),(1034,49*s,983)],3,deep,8,5)
  panel([(845,918),(896,930),(992,953),(1043,945),(1064,897),(938,854),(832,859)],96*s,19,black)
 complete('02.03',1)
def y_plate():
 # A shallow front bow, a stiffer central rib and radiused side return.
 component('02.07','Competition plate • 429','steer')
 v=[];f=[];uv=[]
 for i,(z,w,d) in enumerate([(923,89,6),(924,108,5),(929,116,3),(940,120,1),(980,127,0),(1043,143,0),(1118,150,0),(1170,146,0),(1193,141,1),(1202,137,3),(1207,126,6),(1208,115,8)]):
  for j,q in enumerate([-1,-.988,-.95,-.89,-.82,-.79,-.56,-.24,-.08,0,.08,.24,.56,.79,.82,.89,.95,.988,1]):
   x=1284-(z-922)*.465-q*q*21-44*max(0,abs(q)-.79)-d
   y=q*w;v.append((x,y,z));uv.append(coords(MASK,y,z))
   if i and j:
    k=len(v)-1;f.append((k-20,k-19,k,k-1))
 mesh(v,f,film('plate',piano),True,uv)
 refine(complete('02.07'),4.6,black,2)
 component('02.07','Plate carrier • EPDM straps','steer')
 for s in (-1,1):
  for z in [958,1080]:
   x=1284-(z-922)*.465-13
   c=1459-.472*(z-286)
   cyl((c,s*94,z),(x,s*94,z),10,matte,16,bev=2)
   cyl((x-8,s*94,z),(x+3,s*94,z),12.35,rub,18,bev=1.5)
   cyl((x,s*94,z),(x+4,s*94,z),6.5,gun,8)
   axis=V((-.427,0,.904))
   lathe((c,s*96,z),axis,[(-9,29),(-9,32.4),(-7,33.4),(7,33.4),(9,32.4),(9,29)],rub,32,True)
  tube([(1178,48*s,916),(1216,49*s,921),(1259,56*s,936)],7,matte)
 complete('02.07',.5)
def build():
 seat()
 if Y:
  yz_flanks()
  y_plate()
 else:beta_flanks()
def beta_flanks():
 for s in (-1,1):
  back=[(-70,981,986,89,85,1),(-31,950,982,106,94,5),(21,909,971,127,99,7),(99,861,963,158,103,10),(216,794,942,171,103,11),(318,736,913,167,108,14),(388,699,891,162,112,11),(422,697,879,154,115,8),(458,708,866,149,120,7),(465,754,864,144,122,6),(498,792,856,133,122,5),(577,823,848,123,117,1),(616,840,843,120,118,0)]
  side('02.06','Airbox cover • 555',s,back,'rear',BACK,[(404,729),(73,931)],.36,3.8,black)
  fin=[(530,837,840,147,146,1),(590,819,863,151,143,5),(670,794,883,152,127,11),(731,770,910,156,111,12),(817,731,946,163,105,19),(908,720,967,170,102,24),(1016,747,964,182,117,29),(1091,766,944,191,139,23),(1136,779,911,197,158,18),(1175,801,866,201,180,13),(1223,824,837,198,193,2),(1231,829,833,196,195,1)]
  side('02.05','Scoop • chrome face',s,fin,'front',FRONT,[(735,833),(1061,917)],.38,4.2,black)
  skirt=[(892,726,729,162,163,1),(927,712,734,173,170,6),(961,692,743,179,174,7),(987,645,750,183,181,9),(1008,614,756,179,184,9),(1037,596,761,178,188,12),(1053,597,765,179,189,12),(1063,612,767,176,191,10),(1074,692,770,177,193,9),(1095,735,773,179,195,7),(1162,792,795,187,190,1)]
  side('02.05','Lower air guide',s,skirt,'front',FRONT,[(1040,625)],.75,4.3,graph)
  component('02.05','Black radiator guide '+str(s))
  panel([(881,716),(782,790),(806,847),(914,855),(965,790),(947,737)],s*116,23,silk)
  panel([(847,734),(760,790),(803,843),(906,831),(945,812),(919,758)],s*131,7,carbon)
  complete('02.05',1.8)
  component('02.06','Twin-skin intake '+str(s))
  panel([(269,803),(389,719),(424,719),(470,788),(492,823),(339,854)],s*110,16,carbon)
  tube([(343,114*s,757),(426,116*s,694),(478,116*s,715)],5,black)
  complete('02.06',1.3)
 # Exposed reservoir, strap, anodised pressure valve and hose fitting.
 component('04.03','Remote nitrogen reservoir')
 a=V((440,-107,636));d=V((.28,.042,.96)).normalized()
 lathe(a,d,[(0,20),(3,24),(12,26),(98,26),(101,28),(107,27),(110,23),(113,16)],brushed,32)
 for z in [8,96]:lathe(a+d*z,d,[(-3,25),(-2,27),(1,27),(2,26)],steel,28)
 cyl(a+d*110,a+d*119,13,anod,12,bev=1.5)
 cyl(a+d*118,a+d*123,7,steel,6,bev=.56)
 tube([a+V((0,0,9)),(418,-96,633),(419,-64,673),(469,-16,712)],6,coal,10,5)
 box((458,-68,713),(24,75,14),steel,4)
 complete('04.03',.5)
 # A flatter crown and a narrower cowl around the compact projector.
 for o in category(('02.07','07.01')):
  if not o.name.startswith(('Mask  /  Fork strap','Mask  /  Mounting tongue','Mask  /  Upper carrier','Mask  /  Inner shoulder')):
   bend(o,lambda x,y,z:(x-9*ease(1062,1190,z)+11*ease(1020,923,z),y*.906,1015+.938*(z-1015)))
  if o.name.startswith('Mask  /  V-brow'):
   decal(o,film('plate',piano),lambda x,y,z:coords(MASK,y,1015+(z-1015)/.938))
  elif o.name.startswith(('Mask  /  Formed','Mask  /  Aperture')):assign(o,black)
 paint('DRL  /  Open white hexagon.001',anod)
 ledred=mat('RR • Scarlet DRL','ff0516',.06,.21,4.5)
 paint('DRL  /  Open white hexagon.002',ledred)
 paint('Projector  /  Emitter',mat('RR • smoked LED','b4c5d5',.43,.22,.21))
 for o in items('Projector  /  Rose convex'):
  m=o.data.materials[0].copy()
  for n in m.node_tree.nodes:
   if n.type=='BSDF_PRINCIPLED':n.inputs['Base Color'].default_value=(.24,.26,.33,1)
  assign(o,m)
 for o in items('Seat • sculpted'):
  # Contrast binding stitched into the edges of the suede cover.
  o.data.materials.append(rub_red)
  for face in o.data.polygons:
   if face.index//28 in range(2,17) and face.index%28 in [4,23]:face.material_index=len(o.data.materials)-1
 for o in items('Seat • panel stitch'):assign(o,stripe)
 for o in items('Filler • carbon'):
  bend(o,lambda x,y,z:(x,y,z-15-27*ease(897,816,x)))
 for o in items('Fuel cap'):move(o,(0,0,-15))
 for o in items('Tank • vent hose'):bend(o,lambda x,y,z:(x,y,z-15*ease(1020,908,x)))
