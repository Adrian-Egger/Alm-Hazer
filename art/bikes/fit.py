"""Inter-assembly contact report from evaluated geometry (metres)."""
from workshop import *
import json,itertools
from mathutils.bvhtree import BVHTree

def inspect():
 graph=bpy.context.evaluated_depsgraph_get()
 meshes=[o for o in sc.objects if o.type=='MESH' and not o.hide_render and not any(c.hide_render for c in o.users_collection)]
 assert all(max(abs(k-1) for k in o.scale)<.00001 for o in meshes)
 assert abs(fw.matrix_world.translation.x-rw.matrix_world.translation.x-BASE/1000)<.000001
 boxes={}
 for o in meshes:
  ev=o.evaluated_get(graph)
  bb=list(zip(*(ev.matrix_world@V(v) for v in ev.bound_box)))
  boxes[o]=tuple((min(p),max(p)) for p in bb)
 def group(g):return [o for o in meshes if o.get('source_group','').startswith(g)]
 def names(*s):return [o for o in meshes if o.name.startswith(s)]
 def rig(s):return [o for o in meshes if o.get('rig')==s]
 def nearby(a,b):return all(x[0]<y[1] and x[1]>y[0] for x,y in zip(boxes[a],boxes[b]))
 def tree(o):
  if o not in cache:
   ev=o.evaluated_get(graph)
   m=ev.matrix_world
   verts=[m@p.co for p in ev.data.vertices]
   faces=[tuple(f.vertices) for f in ev.data.polygons]
   cache[o]=(BVHTree.FromPolygons(verts,faces),verts,faces)
  return cache[o]
 def contact(a,b):
  if a==b or not nearby(a,b):return None
  A,verts,faces=tree(a);B,_,_=tree(b)
  overlaps=A.overlap(B)
  if not overlaps:return None
  p=[verts[faces[i][0]] for i,j in overlaps]
  center=sum(p,V())/len(p)
  return [a.name,b.name,len(overlaps),[round(e,2) for e in ((center+V((FX/1000,0,0)))*1000)]]
 cache={}
 out={}
 def check(tag,red,blue):
  out[tag]=[c for a,b in itertools.product(red,blue) if (c:=contact(a,b))]
  print('FIT',tag,len(red),len(blue),len(out[tag]),flush=True)
 header=group('05.05')
 can=group('05.06')
 rim=names('120/70','160/60')
 frame=group(('01.01','01.02'))
 plastic=group(('02.05','02.06','02.01','02.02'))
 check('header/frame',header,frame)
 check('header/fairings',header,plastic)
 check('header/shock',header,group('04.03'))
 check('header/cooler',header,group('05.04'))
 check('header/engine',header,group(('05.01','05.02','05.03')))
 check('header/brake',header,group(('06.07','06.06')))
 check('can/header',can,header)
 check('header/chain',header,group('06.02'))
 check('header/cables',header,group('06.05'))
 check('can/frame',can,frame)
 check('can/plastic',can,plastic)
 check('tyre/structure',rim,frame+plastic+group(('04.01','01.03','06.05'))+can+header+group('06.02'))
 check('chain/structure',group('06.02'),group(('01.01','01.03','06.06'))+names('Countershaft guard','Return • chain slider','Upper chain • rubbing block','Rear chain • lower guide'))
 check('disc/caliper',names('Rear track','Front swept track','Front carrier','Rotor float'),names('Caliper','Sintered brake','Piston','Pad • shim'))
 check('shock/bridge',group('04.03'),names('01.03 | Rocker bridge'))
 check('shock/airbox',group('04.03'),names('Airbox','Intake boot'))
 check('tank/seat',group('02.03'),names('Seat • sculpted','Seat • main'))
 check('seat/plastic',names('Seat • sculpted','Seat • main'),plastic)
 check('shroud/wing',group('02.05'),group('02.06'))
 check('shroud/radiator',group('02.05'),group('05.04'))
 check('rim/fixed',names('Cross-lace','Turned lip','Front 3.50','Rear 5.00'),rig('fork')+rig('swing'))
 check('optics/fender',group(('02.07','07.01')),group('02.04'))
 check('triple/fairing',group(('04.01','04.02')),group('02.05'))
 check('fork/brakeline',group('04.01'),names('Front brake • braided line','Front brake • upper loop'))
 grounds={o.name:round(boxes[o][2][0]*1000,3) for o in rim}
 info={'summary':dict(model=ID,wheelbase=BASE,ground_mm=grounds,objects=len(meshes),faces=sum(len(o.data.polygons) for o in meshes),triangles=sum(len(o.data.loops)-2*len(o.data.polygons) for o in meshes)),'contacts':out}
 (DIR/'fit.json').write_text(json.dumps(info,ensure_ascii=False,indent=1),encoding='utf8')
 print('FIT',info['summary'],flush=True)
