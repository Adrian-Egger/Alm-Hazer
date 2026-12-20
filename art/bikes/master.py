"""Source-based studio generation. Reference always remains read-only.
Internal drawings use mm from the rear axle, ground plane Z=0.
"""
from workshop import *

def library():
 # Append a private copy. Exclude source scripts and world settings.
 with bpy.data.libraries.load(str(args.reference.resolve()),link=False) as (src,dst):
  dst.collections=[n for n in src.collections if '  /  ' in n]
 cats=[c for c in dst.collections if c]
 if len(cats)<36:
  raise ValueError('This option requires the supplied KTM_500_EXC-F_SM17.blend')
 return cats

def group_index(title):
 return 3 if title.startswith(('Rear','Front')) else int(title[:2])

def classify(cat,name):
 if cat.startswith('01.03'):return 'swing'
 if cat.startswith(('02.04','02.07','04.02','04.05','06.03','06.04','07.01')):return 'steer'
 if cat.startswith(('Rear','Front')):
  f=cat.startswith('Front')
  fixed='fork' if f else 'swing'
  if 'hub, spokes' in cat and name.startswith(('Hollow axle','Spindle','Axle protector','Slider','Axle spacer')):return fixed
  if 'Ø' in cat and not name.startswith(('Hub','Disc','Rotor','Front carrier','Front swept','Rear track')):return fixed
  return 'wheelF' if f else 'wheelR'
 if cat.startswith('04.01'):
  return 'fork' if name.startswith(('48 mm','Axle','Brake','Carrier','Fork protector','Fork guard','WP','Protector')) else 'steer'
 if cat.startswith('06.01'):
  if name.startswith(('Hub','Rear sprocket','Sprocket','Tooth ring')):return 'wheelR'
  if name.startswith(('Rear chain','Guide','Return','Upper chain','Chain slider')):return 'swing'
  if name.startswith(('Countershaft  /','Countershaft • lock','Countershaft • hex')):return 'pinion'
 if cat.startswith('06.05'):
  if name.startswith(('Front brake • braided','Line •')):return 'fork'
  if name.startswith(('Front brake • upper','Controls')):return 'steer'
 return 'chassis'

def fix_badge(o):
 # The label in the reference wraps onto the carbon end cap. Reproject it
 # on the surface of the blue shell, inset from the stainless outlet band.
 sleeve=next(v for v in sc.objects if v.name.startswith('Silencer • anodised'))
 shell=world_vertices(sleeve)
 rows=[shell[i:i+116] for i in range(0,len(shell),116)]
 centres=[sum(row,V())/len(row) for row in rows]
 axis=(centres[-1]-centres[0]).normalized()
 side=(V((0,-1,0))-axis*axis.dot(V((0,-1,0)))).normalized()
 up=side.cross(axis)
 if up.z<0:up.negate()
 # Preserve the continuous UV layout; profile is interpolated from the actual
 # two adjacent sections, including the oval crown near the welded lips.
 run=[(p-centres[0]).dot(axis) for p in centres]
 inv=o.matrix_world.inverted()
 points=world_vertices(o)
 for point,vertex in zip(points,o.data.vertices):
  rel=point-centres[0];t=rel.dot(axis)*.94+.062
  d=rel-axis*rel.dot(axis)
  j=next((k for k in range(1,len(rows)) if run[k]>=t),len(rows)-1)
  f=(t-run[j-1])/(run[j]-run[j-1])
  mid=centres[j-1].lerp(centres[j],f)
  d.normalize()
  # Ray intersection in the actual 116-sided cross-section.
  other=d.cross(axis)
  radii=[]
  for k in [j-1,j]:
   sec=[v-centres[k] for v in rows[k]]
   for a,b in zip(sec,sec[1:]+sec[:1]):
    u=a.dot(other);v=b.dot(other)
    if u*v>0 or a.dot(d)<0 or abs(u-v)<1e-10:continue
    radii.append(a.lerp(b,u/(u-v)).dot(d))
    break
  assert len(radii)==2
  vertex.co=inv@(mid+d*(radii[0]*(1-f)+radii[1]*f+.00054))
 o.data.update()

def world_vertices(o):
 m=o.matrix_world.copy()
 return [m@p.co for p in o.data.vertices]
def read_drive():
 pins=world_vertices(next(o for o in sc.objects if o.name.startswith("520 • pins")))
 shaft=next(o for o in sc.objects if o.name.startswith("Countershaft  /")).matrix_world.translation
 pts=[sum(pins[i:i+24],V())/24 for i in range(0,len(pins),24)]
 assert len(pts)==116 and max(abs((p-pts[i-1]).length-.015875) for i,p in enumerate(pts))<.00005
 sc['drivePins']=[a for v in pts for a in v]
 sc['shaftXYZ']=list(shaft)
 sc['chainRuns']=[41,48,89]
 sc['gearing']=[14,50]
 return pts,shaft

def build():
 cats=library()
 for c in cats:
  # Evaluate the optional linkage once before reparenting. Blender leaves the
  # world matrices of viewport-disabled collections at identity until shown.
  if c.name.startswith('04.04'):c.hide_viewport=False
  groups[group_index(c.name)].children.link(c)
 bpy.context.view_layer.update()
 pins,shaft=read_drive()
 if MODEL!='beta':fix_badge(next(o for o in sc.objects if o.name.startswith('FMF • Factory 4')))
 import clearance
 clearance.common()
 if MODEL!='ktm':
  import race
  cats=race.prepare(cats)
  race.finish_race()
  bpy.context.view_layer.update()
 pinion=empty('Countershaft | Y',(shaft.x*1000-FX,shaft.y*1000,shaft.z*1000),chassis,6)
 rigs=dict(chassis=chassis,steer=steer,swing=arm,wheelR=rw,wheelF=fw,fork=steer,pinion=pinion)
 inverses={k:v.matrix_world.inverted() for k,v in rigs.items()}
 for c in cats:
  for ob in c.objects:
   label=classify(c.name,ob.name)
   mat=ob.matrix_world.copy()
   mat.translation.x-=.744
   if label in ('wheelF','fork','steer'):mat.translation.x+=(BASE-1488)/1000
   mat.translation.x+=(1488-BASE)/2000
   ob.parent=rigs[label]
   ob.matrix_parent_inverse=inverses[label]
   ob.matrix_basis=mat
   ob['rig']=label
   ob['source_group']=c.name.split('  /  ')[0]
 bpy.context.view_layer.update()
 if MODEL=='ktm':
  for c in cats:
   if c.name.startswith('04.04'):c.hide_viewport=c.hide_render=True
 if args.stage!='rolling':clearance.carrier()
 bpy.context.view_layer.update()
 for g in groups.values():
  for c in list(g.children):
   if not c.objects and not c.children:g.children.unlink(c)
