"""Production checks for studio master or GLB build, using world-space BVHs."""
import bpy,math,json
from mathutils import Vector
from mathutils.bvhtree import BVHTree
def inspect(debug=False):
 sc=bpy.context.scene
 objects=[o for o in sc.objects if o.type=='MESH' and 'rig' in o]
 report={'file':sc.name,'checks':{},'touches':[]}
 assert len(sc.collection.children)==8
 assert sc.unit_settings.scale_length==1
 assert all(abs(s-1)<.00001 for o in objects for s in o.scale)
 report['objects']=len(objects)
 report['polys']=sum(len(p.vertices)-2 for o in objects for p in o.data.polygons)
 report['textures']=[i.name for i in bpy.data.images if i.packed_file]
 report['degenerate']={o.name:sum(p.area<1e-14 for p in o.data.polygons) for o in objects if any(p.area<1e-14 for p in o.data.polygons)}
 axes=[next(o for o in sc.objects if o.name.startswith(p)) for p in ('Front wheel','Rear wheel')]
 wb=round(1000*(axes[0].matrix_world.translation.x-axes[1].matrix_world.translation.x),2)
 report['checks']['wheelbase']=wb
 assert abs(wb-sc['Wheelbase_mm'])<.01
 for axle in axes:
  end=min((o.matrix_world@v.co).z for o in axle.children for v in o.data.vertices)
  report['checks'][axle.name]=round(end,6)
  assert abs(end)<.0005
 def tree(o):
  d=o.data
  return BVHTree.FromPolygons([o.matrix_world@v.co for v in d.vertices],[p.vertices[:] for p in d.polygons])
 shapes={o:tree(o) for o in objects}
 for o in objects:
  if not (o.name.startswith(('09A','09B','04 | 520')) or 'radial' in o.name):continue
  for other in objects:
   if other==o or other.parent==o.parent and 'radial' in o.name:continue
   hit=shapes[o].overlap(shapes[other])
   if not hit:continue
   pts=[o.matrix_world@o.data.polygons[i].center*1000 for i,j in hit]
   unit=[o.name[:10],other.name[:14],len(hit)]
   if debug:unit.append([list(map(round,c)) for c in pts[::max(1,len(hit)//4)][:4]])
   report['touches'].append(unit)
 return report
if __name__=='__main__':print(json.dumps(inspect(True),ensure_ascii=False))
