"""Reopen the delivered files in an empty Blender and validate portability."""

import json
import sys
from pathlib import Path
import math
import bpy
import numpy as np
from mathutils import Vector

def audit(file):
 bpy.ops.wm.open_mainfile(filepath=str(file), load_ui=False, use_scripts=False)
 sc=bpy.context.scene
 collections=[c.name for c in sc.collection.children]
 assert len(collections)==8 and all(c.startswith(f"{i:02d}_") for i,c in enumerate(sorted(collections),1))
 assert sc.unit_settings.system=='METRIC' and sc.unit_settings.scale_length==1
 assert sc.camera.name=='rear'
 assert sc.render.fps==24 and sc.frame_start==1 and sc.frame_end==192
 assert not len(bpy.data.libraries)
 cams=[o.name for o in sc.objects if o.type=='CAMERA']
 orbit=sc.objects['360 | Studio orbit']
 assert orbit.animation_data and orbit.animation_data.action
 points=[]
 for f in (1,49,97,145):
  sc.frame_set(f)
  points.append(orbit.matrix_world.translation.copy())
 assert min((a-b).length for i,a in enumerate(points) for b in points[i+1:])>4
 sc.frame_set(1)
 wheels=[sc.objects[name+' wheel | Y'] for name in ('Front','Rear')]
 axles=[o.matrix_world.translation for o in wheels]
 base=round(1000*(axles[0].x-axles[1].x))
 assert base==sc['Wheelbase_mm']
 for o in wheels:
  assert (o.matrix_world.to_quaternion()@Vector((0,1,0))-Vector((0,1,0))).length<.00001
 # Read hidden service parts in their actual mounting position.
 concealed=[c for c in bpy.data.collections if c.name.startswith("04.04") and c.hide_render]
 for c in concealed:c.hide_viewport=False
 bpy.context.view_layer.update()
 for c in concealed:assert all(o.matrix_world.translation.z>.28 for o in c.objects)
 meshes=[o for c in sc.collection.children if not c.name.startswith('08_') for o in c.all_objects if o.type=='MESH']
 images=[i for i in bpy.data.images if i.users and i.source=='FILE']
 missing=[i.name for i in images if not i.packed_file or not i.size[0]]
 scaled=[o.name for o in meshes if max(abs(k-1) for k in o.scale)>.00001]
 bounds=[1e6,1e6,1e6,-1e6,-1e6,-1e6]
 tris=0
 for o in meshes:
  if o.hide_render or any(c in concealed for c in o.users_collection):continue
  v=np.empty(len(o.data.vertices)*3,dtype=np.float32)
  o.data.vertices.foreach_get('co',v)
  assert np.all(np.isfinite(v)),o.name
  tris+=len(o.data.loop_triangles)
  m=np.array(o.matrix_world)
  pos=v.reshape(-1,3)@m[:3,:3].T+m[:3,3]
  if len(pos):
   for j in range(3):
    bounds[j]=min(bounds[j],float(pos[:,j].min()))
    bounds[j+3]=max(bounds[j+3],float(pos[:,j].max()))
 assert abs(bounds[2])<.0005
 result=dict(name=file.stem,collections=collections,wheelbase_mm=base,axles_mm=[[round(1000*x,2) for x in p] for p in axles],size_mm=[round((bounds[j+3]-bounds[j])*1000,1) for j in range(3)],min_z_mm=round(bounds[2]*1000,2),mesh_objects=len(meshes),triangles=tris,images=len(images),cameras=len(cams),missing=missing,scaled=scaled)
 print('CHECK',file.stem,'missing',missing,'scaled',len(scaled),scaled[:3],'bounds',bounds,flush=True)
 return result

if __name__=='__main__':
 root,out=map(Path,sys.argv[sys.argv.index('--')+1:])
 files=sorted(p for p in root.glob('*/*.blend') if p.stem==p.parent.name)
 assert len(files)==3
 report=[audit(file.resolve()) for file in files]
 out.write_text(json.dumps(report,indent=2,ensure_ascii=False),encoding='utf-8')
 assert all(not r["missing"] and not r["scaled"] for r in report)
 print("Blender audit passed")
