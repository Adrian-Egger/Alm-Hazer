"""YZ & RR race conversion. Reusable hardware, in mm in the EXC master jig."""
from workshop import *
from clearance import items,pick,move,category,bend,ease,allpoints,draw,smooth
import functools
Y=MODEL=='yz'
BRAND='YZ450F' if Y else 'RR 125'
offset=BASE-1488
START='  /  '
GY=mat('KYB • Kashima','d49f50',.73,.218)
rib_blue=mat('Yamaha • gripper blue','1236bb',.03,.53)
saddle=mat(BRAND+' • Alcantara','13141a',.01,.50)
rub_red=mat('Beta • grip','9f151e',.05,.48)
for m in (rib_blue,saddle,rub_red):micro(m,924,.61,.00048)
for m in (GY,clamp):micro(m,1412,.031,.000037,.38)
def delete(items):
 if items:bpy.data.batch_remove(ids=set(items))
def discard(names):delete(items(names))
def assign(o,m,idx=0):
 if o.data.users>1:o.data=o.data.copy()
 if len(o.data.materials)>idx:o.data.materials[idx]=m
 else:o.data.materials.append(m)
def paint(prefix,m):
 for o in items(prefix):assign(o,m)
@functools.lru_cache(None)
def film(key,base=black,alpha=False):
 m=texture(BRAND+'  /  '+key,base,MODEL+'_'+key+'.png')
 nt=m.node_tree;t=next(n for n in nt.nodes if n.type=='TEX_IMAGE' and n.image.name.startswith(MODEL+'_'))
 if MODEL=='beta' and key.startswith(('front_','rear_')) and HERO:
  # Selective nickel foil. Dielectric stripes and metallised lettering
  # share the same UV registration.
  mask=nt.nodes.new('ShaderNodeSeparateColor')
  mask.location=(-320,575)
  nt.links.new(t.outputs['Color'],mask.inputs[0])
  rng=nt.nodes.new('ShaderNodeMapRange');rng.location=(-110,590)
  rng.inputs['From Min'].default_value=.18;rng.inputs['From Max'].default_value=.67
  rng.inputs['To Min'].default_value=.16;rng.inputs['To Max'].default_value=.69
  nt.links.new(mask.outputs[1],rng.inputs['Value'])
  nt.links.new(rng.outputs[0],bsdf(m).inputs['Metallic'])
  bsdf(m).inputs['Coat Weight'].default_value=.36
 elif key=='plate':
  m.roughness=.365
  bsdf(m).inputs['Specular IOR Level'].default_value=.22
  bsdf(m).inputs['Coat Weight'].default_value=.08
 if alpha:
  nt.links.new(t.outputs['Alpha'],bsdf(m).inputs['Alpha'])
  m.surface_render_method='DITHERED'
  m['decal']=1
  t.extension='CLIP'
 else:t.extension='EXTEND'
 return m
def mapping(o,fn):
 d=o.data;v=allpoints(o)
 t=d.uv_layers.active or d.uv_layers.new(name='Screenprint')
 uvs=[fn(*p) for p in v]
 for l in d.loops:t.data[l.index].uv=uvs[l.vertex_index]
def decal(o,m,fn):assign(o,m);mapping(o,fn)

@functools.lru_cache(None)
def section(g):
 cat=bpy.data.collections.new(g+START+BRAND)
 groups[int(g[:2])].children.link(cat)
 return cat
def component(g,name,rig='chassis'):
 par=dict(chassis=chassis,steer=steer,swing=arm,wheelR=rw,wheelF=fw,fork=steer)[rig]
 start(g+' | '+name,par,int(g[:2]),rig,(RX+(offset if rig in ('steer','wheelF','fork') else 0),0,0))
def complete(g,b=0,merge=False,sharp=.85):
 ob=finish(b,merge,sharp=sharp)
 if ob:
  ob['source_group']=g
  groups[int(g[:2])].objects.unlink(ob)
  section(g).objects.link(ob)
 return ob

def dress_wheels():
 # Keep the actual deep well and both bead seats. Front and rear caps are
 # independent, and the two pie colours turn with the rim.
 for o in category(('Front','Rear','06.01')):
  for i,m in enumerate(list(o.data.materials)):
   if 'Purple anodised' in m.name:
    if 'drop centre' in o.name or o.name.startswith('Turned lip'):
     assign(o,rim,i)
    else:assign(o,alloy if Y else anod,i)
   if 'Spoke,' in m.name:assign(o,dark if Y else chrome,i)
  if 'drop centre' in o.name or o.name.startswith('Turned lip'):
   me=o.data;mx=1488 if o.users_collection[0].name.startswith('Front') else 0
   mz=300 if mx else 312
   v=allpoints(o);me.materials.append(alloy if Y else anod)
   for poly in me.polygons:
    p=sum((v[i] for i in poly.vertices),V())/len(poly.vertices)
    r=math.hypot(p.x-mx,p.z-mz)
    if Y:
     if (r>222 and abs(p.y)>=(49 if mx else 66)) or (204<r<211 and abs(p.y)>(36 if mx else 52)):poly.material_index=len(me.materials)-1
    elif (math.atan2(p.z-mz,p.x-mx)+(.84 if mx else .44))%T<pi:
     poly.material_index=len(me.materials)-1
 if not Y:discard('SM Pro PLATINUM')
 for f in (True,False):
  x=1488 if f else 0;z=300 if f else 312
  component('03.01',('Front' if f else 'Rear')+' • vulcanised tyre wordmark','wheelF' if f else 'wheelR')
  for sign in (-1,1):
   for rot in ([1.42,pi+1.42] if Y else [1.73]):
    v=[];uv=[];fs=[];n=42 if HERO else 17
    for i in range(n+1):
     u=i/n
     a=rot+sign*(u-.5)*(.598 if Y else .685)
     for j in range(5):
      r=240+5*j+(0 if f else 2)
      y=([59.33,60,60,59.56,58.74] if f else [79.52,80,80,79.55,78.85])[j]
      v.append((x+r*cos(a),sign*(y+.68),z+r*sin(a)))
      uv.append((u,j/4))
      if i and j:
       k=5*i+j;face=(k-6,k-1,k,k-5)
       fs.append(face if sign==1 else face[::-1])
    mesh(v,fs,film('tyre',rub,True),True,uv)
  complete('03.01')

def lower():
 discard('WP • red fork mark')
 for o in items('Fork protector • fluted PA'):
  # Unroll the guard around each fork. U follows the leg; V crosses its outer shoulder.
  n=25
  t=o.data.uv_layers.active or o.data.uv_layers.new(name='Guard')
  pts=allpoints(o);s=-1 if '· R' in o.name else 1
  for l in o.data.loops:
   i=l.vertex_index;p=pts[i];q=pts[n*(i//n)+12]
   u=(q.z-303)/325
   v=((i%n)-.35)/23.3
   t.data[l.index].uv=(u,v if s<0 else 1.35-v)
  assign(o,film('guard',black))
 paint('Closed cartridge',GY if Y else brushed)
 paint(('Lower yoke','Top bridge','Bridge • clamping tab'),clamp if Y else black)
 paint('White progressive coil',ruby if not Y else matte)
 paint('Seals & collars',clamp if Y else rim)
 paint('Piggyback • reservoir',alu)
 paint(('Upper shock • mount','Upper mount • flange'),alu if Y else powder)
 if not Y:paint(('Lock-on grip','Bar end • cap','Grip • end knurl'),rub_red)
 for o in items('Bar pad • KTM'):
  assign(o,film('pad',black,True));o.name='Bar pad • '+BRAND
 # KYB factory stripe, wrapped on the machined upper sleeve.
 for s in (-1,1):
  component('04.01','KYB coating '+str(s),'steer')
  # Capsule centre at each height is inferred from the source sleeve.
  o=pick('Closed cartridge • alloy outer · '+('L' if s>0 else 'R'))
  pts=allpoints(o);k=o.data.polygons[0].vertices[-1]
  cs=[sum(pts[i:i+k],V())/k for i in range(0,len(pts)-k+1,k)]
  cs=sorted(cs,key=lambda p:p.z)
  lower=cs[0];axis=(cs[-1]-lower).normalized()
  front=V((axis.z,0,-axis.x)).normalized()
  for key,mid,w,h,ang in [('kyb',700,142,36,.63),('forktext',714,147,14,1.56)]:
   v=[];uv=[];fa=[];m=20 if HERO else 9
   for i in range(m+1):
    r=(i/m-.5)*h/32
    u=ang+r*(-1 if s<0 else 1)
    vdir=cos(u)*front+V((0,s*sin(u),0))
    for j in range(2):
     p=lower+axis*((mid-lower.z)/axis.z+(j-.5)*w)
     v.append(p+vdir*(30.80-.00265*(p.z-632)));uv.append((j,i/m))
    if i:fa.append((2*i-2,2*i-1,2*i+1,2*i))
   mesh(v,fa,film(key,white,True),True,uv)
  complete('04.01')
 if Y:
  component('06.03','Remote brake fluid pots','steer')
  for s in (-1,1):
   x=1064;y=231*s
   cyl((x,y,1222),(x,y,1232),13.5,coal,26,bev=1.5)
   cyl((x,y,1229),(x,y,1260),17,amber,32,bev=2)
   cyl((x,y,1256),(x,y,1265),19,black,32,bev=1.8)
   for z in [1232,1254]:
    cyl((x,y,z),(x,y,z+1.8),17.6,gold,32)
   for j in range(32):
    a=j*T/32;p=V((x+18.9*cos(a),y+18.9*sin(a),1258))
    cyl(p,p+V((0,0,5)),.58,rub,6)
  complete('06.03')
 if not Y:paint(('Cast aluminium blade','Axle end • machined slot','Mould split • shoulder','Mould split • bottom','Cast bridge • shock platform','Blade • joined seam','Swing pivot • knuckle'),brushed)
 for o in items('Cast aluminium blade'):
  left='· L' in o.name
  # The decal follows the swingarm's taper, independent of the rear wheel.
  decal(o,film('arm',dark if Y else brushed),lambda x,y,z:((1-(x-55)/434) if left else (x-55)/434,(z-265-.22*x)/95))
def rollover():
 dress_wheels()
 lower()
def prepare(cats):
 # Remove the model-specific parts before fitting the new skins and motor.
 def remove_groups(prefixes):
  delete([o for c in cats if c.name.startswith(prefixes) for o in c.objects])
 remove_groups(('02.05','02.06','05.05'))
 discard(('500 •','Mask  /  KTM','Mask  /  Black signature'))
 if Y:
  remove_groups(('02.07','07.01'))
  discard(('Fuel cap','Tank • vent hose','Filler •','Intake boot','Throttle • cast body','Manifold • clamp','Injection •','Throttle • position sensor','Throttle • stud','Fuel feed'))
 else:
  remove_groups(('05.03','05.06'))
  discard(('Oil filter','Filter •','Electric starter','Starter •'))
 if args.stage=='drive' and not Y:remove_groups(('02.01','02.02','02.04','02.07','07.01','07.02'))
 if args.stage=='rolling':
  remove_groups(('02.','07.','01.01','01.02','01.04','05.','06.06','06.07','06.08'))
 for c in cats:
  if c.name.startswith('04.01'):c.name=c.name.replace('WP','KYB')
  if c.name.startswith('04.03'):c.name=c.name.replace('WP','KYB')
  if c.name.startswith('05.03'):c.name='05.03  /  DOHC • reverse head'
  if c.name.startswith('01.01') and Y:c.name='01.01  /  Bilateral aluminium frame'
  if c.name.startswith('04.04'):
   c.hide_render=False;c.hide_viewport=False
   c.name='04.04  /  Rising rate • bell crank'
 bpy.context.view_layer.update()
 return [c for c in cats if len(c.objects)]
def finish_race():
 rollover()
 if args.stage!='rolling':
  import underframe
  underframe.build()
  if Y:underframe.reverse()
  else:
   import twostroke
   twostroke.build()
  if args.stage=='full':
   import skins
   skins.build()
