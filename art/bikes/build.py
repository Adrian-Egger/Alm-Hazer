"""Blender entry point. Run only on an isolated, empty factory scene."""
import bpy,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
if bpy.data.filepath or not bpy.app.background:
 raise RuntimeError('Use Blender --background --factory-startup for this generator')
bpy.ops.wm.read_factory_settings(use_empty=True)
from workshop import *
if args.reference:
 import master
 master.build()
else:
 import wheels
 wheels.wheel(True);wheels.wheel(False)
 if args.stage!='rolling':
  import drivetrain
  drivetrain.build()
 if args.stage=='full':
  import importlib
  model=importlib.import_module(MODEL)
  model.build()
bpy.context.view_layer.update()
objects=[o for o in sc.objects if o.type=='MESH']
triangles=sum(len(p.vertices)-2 for o in objects for p in o.data.polygons)
print('GEOMETRY',MODEL,len(objects),triangles,flush=True)
if args.reference and args.review:
 import fit
 fit.inspect()
if GAME:
 if args.reference:import realtime as export
 else:import export
 export.glb(objects)
else:
 import studio
 studio.rig()
 views=studio.cameras()
 turn=studio.orbit()
 sc.camera=views['rear']
 sc.render.resolution_x=2400;sc.render.resolution_y=1600
 sc.render.filepath='//Studio/';sc.cycles.samples=64
 bpy.context.preferences.filepaths.save_version=0
 for screen in bpy.data.screens:
  for area in screen.areas:
   if area.type=='VIEW_3D':
    v=area.spaces.active;v.overlay.show_overlays=False;v.clip_start=.005
    v.region_3d.view_distance=3.0;v.region_3d.view_location=(0,0,.6)
    v.region_3d.view_rotation=V((-2,4.55,-1.23)).to_track_quat('-Z','Y')
    v.region_3d.view_perspective='PERSP';v.lens=54
    sh=v.shading;sh.type='SOLID';sh.color_type='TEXTURE';sh.light='STUDIO'
    sh.show_cavity=True;sh.cavity_type='WORLD';sh.curvature_ridge_factor=1.2
    sh.show_specular_highlight=True;sh.background_type='WORLD'
 if args.save:
  sc['Render camera']='Rear view. Select 360 | Studio orbit as scene camera for the 8 second turntable.'
  bpy.ops.wm.save_as_mainfile(filepath=str(DIR/(ID+'.blend')),compress=True)
 studio.shoot(views,turn)
print('STUDIO DONE',flush=True)
