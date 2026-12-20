"""Game rig. The exported glTF uses +Y up, -Z forward and +X across both axles."""
from workshop import *

def glb(objects):
 bpy.context.view_layer.update()
 turn=Matrix.Rotation(pi/2,4,'Z')
 pts=[turn@ob.matrix_world.translation for ob in (arm,steer,fw,rw)]
 pivots={}
 def pivot(n,p=(0,0,0),parent=None,angle=0):
  o=bpy.data.objects.new(n,None)
  sc.collection.objects.link(o)
  o.parent=parent
  o.location=parent.matrix_world.inverted()@V(p) if parent else V(p)
  o.rotation_euler.x=angle
  bpy.context.view_layer.update()
  pivots[n]=o
  return o
 angle=math.atan(.438)
 root=pivot('bike')
 ch=pivot('chassis',(0,0,.45),root)
 sw=pivot('swing',pts[0],root)
 head=pivot('steer',pts[1],root,angle)
 fork=pivot('fork',pts[2],head,-angle)
 front=pivot('wheelF',pts[2],fork)
 rear=pivot('wheelR',pts[3],sw)
 x,z=DRIVE.b
 pivot('pinion',(-.001*CHAIN_Y,.001*x,.001*z),ch)
 root['model']=ID
 root['wheelbase']=BASE*.001
 root['axle']='X'
 # Each contact point stores its height and fore-aft offset relative to chassis.
 root['chainPath']=[round(t,7) for px,pz in DRIVE.points for t in (pz*.001-.45,-px*.001)]
 root['shockTop']=[0,.725,.137];root['shockBase']=[0,.417 if MODEL=='ktm' else .339,.313]
 root['rearTeeth']=42;root['frontTeeth']=15
 buckets=defaultdict(list)
 for ob in objects:
  rig=ob['rig']
  if ob.name.startswith('04 | Countershaft'):rig='pinion'
  parent=pivots[rig]
  ob.data.transform(parent.matrix_world.inverted()@turn@ob.matrix_world)
  ob.parent=parent
  ob.matrix_parent_inverse=Matrix.Identity(4)
  ob.matrix_basis=Matrix.Identity(4)
  ob.data.update()
  layer=rig+'Parts'
  if ob.name.startswith('04 | 520'):layer='rollerChain'
  elif ob.name.startswith('09A'):layer='09A-header'
  elif ob.name.startswith('09B'):layer='09B-silencer'
  elif ob.name.startswith(('11','12','13','15','16')):layer='13-'+rig+'Trim'
  elif ob.name.startswith('17'):layer='17-bars'
  elif ob.name.startswith('05 | Rear damper'):layer='rearShock'
  elif ob.name.startswith('02 | Flexible'):layer='hose'
  elif ob.name.startswith('19'):layer='standFolded'
  buckets[(rig,layer)].append(ob)
 bpy.context.view_layer.update()
 nodes=list(pivots.values())
 for (rig,label),batch in buckets.items():
  ob=batch[0]
  if len(batch)>1:
   bpy.ops.object.select_all(action='DESELECT')
   for part in batch:part.select_set(True)
   bpy.context.view_layer.objects.active=ob
   assert bpy.ops.object.join()=={'FINISHED'}
  ob.name=ob.data.name=label
  ob['rig']=rig
  assert ob.matrix_basis.is_identity
  nodes.append(ob)
 bpy.context.view_layer.update()
 bpy.ops.object.select_all(action='DESELECT')
 for ob in nodes:ob.select_set(True)
 for w in [front,rear]:
  r=max(math.hypot(v.co.y,v.co.z) for child in w.children for v in child.data.vertices)
  print('AXLE',w.name,round(r,4),tuple(round(v,4) for v in w.matrix_world.translation),flush=True)
  assert abs(r-w.matrix_world.translation.z)<.001 and abs(w.matrix_world.to_quaternion().angle)<.0001
  w['radius']=round(w.matrix_world.translation.z,4)
  w['spinAxis']='X'
 dest=DIR/(ID+'.glb')
 assert bpy.ops.export_scene.gltf(filepath=str(dest),export_format='GLB',use_selection=True,use_active_scene=True,export_extras=True,export_animations=False,export_lights=False,export_cameras=False,export_materials='EXPORT',export_yup=True)=={'FINISHED'}
 print('EXPORTED',dest,dest.stat().st_size,flush=True)
