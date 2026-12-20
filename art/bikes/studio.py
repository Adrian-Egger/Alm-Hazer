"""Octagonal light stage with acyclic camera animation, all lengths in metres."""
from workshop import *

def put(o):
 groups[8].objects.link(o)
 o.hide_select=True
 return o
def target(o,point):
 o.rotation_euler=(V(point)-o.location).to_track_quat('-Z','Y').to_euler()
def soft(n,p,power,size,h,shade,t=(0,0,.62)):
 d=bpy.data.lights.new(n,'AREA');d.shape='RECTANGLE';d.energy=power
 d.size=size;d.size_y=h;d.color=shade
 o=put(bpy.data.objects.new(n,d));o.location=p;target(o,t)
 o.visible_camera=False
 return o
def rig():
 sc.render.engine='CYCLES'
 prefs=bpy.context.preferences.addons['cycles'].preferences
 for typ in ('OPTIX','CUDA','HIP','METAL','ONEAPI'):
  try:
   prefs.compute_device_type=typ;prefs.get_devices()
   if any(d.type==typ for d in prefs.devices):
    for d in prefs.devices:d.use=d.type==typ
    sc.cycles.device='GPU';print('RENDERER',typ,flush=True);break
  except (TypeError,RuntimeError):pass
 sc.cycles.use_denoising=True
 if sc.cycles.device=='GPU' and hasattr(sc.cycles,'denoising_use_gpu'):sc.cycles.denoising_use_gpu=True
 if sc.cycles.device=='GPU' and args.quality=='preview' and typ=='OPTIX':
  sc.cycles.denoiser='OPTIX'
  sc.render.threads_mode='FIXED'
  sc.render.threads=5
 sc.cycles.max_bounces=5;sc.cycles.diffuse_bounces=2;sc.cycles.glossy_bounces=3;sc.cycles.transparent_max_bounces=6
 sc.cycles.use_adaptive_sampling=True
 sc.cycles.adaptive_threshold=.03
 sc.render.use_persistent_data=True
 sc.render.image_settings.file_format='PNG'
 sc.render.image_settings.color_mode='RGB'
 sc.render.resolution_percentage=100
 sc.view_settings.view_transform='Khronos PBR Neutral'
 try:sc.view_settings.look='None'
 except:pass
 sc.view_settings.exposure=-.84
 world=bpy.data.worlds.new('Studio | skylight')
 world.use_nodes=True;sc.world=world
 bg=next(n for n in world.node_tree.nodes if n.type=='BACKGROUND')
 bg.inputs[0].default_value=(.63,.69,.8,1);bg.inputs[1].default_value=.51
 # Shallow matte cyclorama, large enough for a low orbit without any horizon.
 d=bpy.data.meshes.new('Cyclorama')
 vs=[];fs=[]
 sections=[(0,-.0007),(3,-.0007),(6,-.0007)]
 for i in range(1,33):sections.append((6+2*sin(pi*i/64),1.9993-2*cos(pi*i/64)))
 sections.append((8,12))
 for j,(r,z) in enumerate(sections):
  for i in range(128):
   vs.append((r*cos(T*i/128),r*sin(T*i/128),z))
   k=128*j+i;n=128*j+(i+1)%128
   if j:fs.append((k-128,k,n,n-128))
 d.from_pydata(vs,[],fs)
 for p in d.polygons:p.use_smooth=True
 o=put(bpy.data.objects.new('Cove | smooth infinite background',d));o.hide_set(True);o.display_type='WIRE'
 fl=mat('Stage | mineral grey','828791',.05,.51)
 d.materials.append(fl)
 soft('Key | Silk box',(1.7,-2.05,3.8),212,3.2,1.9,(1.,.945,.879))
 soft('Fill | High north',(-.4,2.38,2.9),198,3.8,1.95,(.81,.893,1.))
 soft('Strip | back rim',(-2.87,-.47,2.26),159,.65,2.5,(1.,.931,.826))
 soft('Strip | forks',(3.3,.73,1.74),128,.56,2.9,(.794,.88,1.))
 soft('Bounce | wheel light',(-.12,-2.45,.65),47,4.,.55,(.88,.914,1.),(0,0,.41))
 soft('Roof | overhead',(-.3,0,4.7),185,4.4,1.1,(1.,.996,.98))
 soft('Cove pool',(0,.8,2.65),300,3.2,3,(.6,.749,1.),(0,5,.25))
 soft('Cove fill',(0,-.8,2.65),245,3.2,3,(.736,.85,1.),(0,-5,.25))
def camera(name,p,t,lens,ortho=0):
 d=bpy.data.cameras.new(name)
 d.lens=lens;d.clip_start=.01;d.clip_end=50;d.display_size=.08
 if ortho:d.type='ORTHO';d.ortho_scale=ortho
 cam=put(bpy.data.objects.new(name,d))
 cam.location=p;target(cam,t)
 return cam
def cameras():
 views={
 'front':((2.85,-4.41,1.69),(.062,0,.624),79),
 'rear':((-3.25,-3.96,1.53),(-.088,-.032,.612),78),
 'left':((0,6,.878),(0,0,.623),85,2.42),
 'right':((0,-6,.878),(0,0,.623),85,2.42),
 'top':((0,0,5),(0,0,0),75,2.40),
 'nose':((5,0,.853),(0,0,.617),86,2.21),
 'back':((-5,0,.853),(0,0,.617),86,2.21),
 'engine':((.854,-1.69,.738),(.064,-.074,.551),92),
 'pipe':((.934,-.887,.502),(.166,-.115,.553),68),
 'muffler':((-1.384,-1.289,1.207),(-.711,-.089,.823),79),
 'frontwheel':((1.419,1.675,.503),(.732,.036,.306),67),
 'backwheel':((-1.574,1.746,.618),(-.695,.047,.328),68),
 'chain':((-.203,1.675,.435),(-.428,0,.39),66),
 'dash':((-.384,-.289,1.582),(.348,0,1.117),33),
 'face':((1.898,-.676,1.356),(.484,0,.962),74),
 'seat':((-.728,-1.095,1.879),(-.303,0,.92),51),
 'brake':((1.13,.91,.459),(.722,.067,.306),58),
 'rolling':((1.22,-4.65,.96),(.02,0,.315),76),
 'paddock':((2.3,-3.50,1.66),(.07,0,.625),64),
 'grid':((2.61,3.98,1.346),(.038,0,.612),72),
 'port':((1.03,-.57,.356),(.196,-.052,.517),67),
 'wire':((2.85,-4.41,1.69),(.062,0,.624),79),
 }
 out={key:camera(key,*value) for key,value in views.items()}
 out['top'].rotation_euler=(0,0,0)
 return out
def orbit():
 cam=camera('360 | Studio orbit',(0,-5,1.59),(0,0,.622),72)
 cam.rotation_mode='QUATERNION'
 prev=None
 sc.frame_start=1;sc.frame_end=192
 for j in range(193):
  a=T*j/192
  cam.location=(5.02*sin(a),-5.02*cos(a),1.58+.21*sin(a*2))
  q=(V((0,0,.614))-cam.location).to_track_quat('-Z','Y')
  if prev is not None and q.dot(prev)<0:q.negate()
  cam.rotation_quaternion=q;prev=q
  cam.keyframe_insert('location',frame=1+j);cam.keyframe_insert('rotation_quaternion',frame=1+j)
 sc.frame_set(1)
 return cam
def wire():
 m=mat('Studio | Topology','e2e5e9',0,.55)
 nt=m.node_tree;w=nt.nodes.new('ShaderNodeWireframe');w.use_pixel_size=True;w.inputs[0].default_value=.66
 mix=nt.nodes.new('ShaderNodeMixRGB');mix.inputs[1].default_value=(.75,.79,.84,1);mix.inputs[2].default_value=(.008,.01,.024,1)
 nt.links.new(w.outputs[0],mix.inputs[0]);nt.links.new(mix.outputs[0],bsdf(m).inputs[0])
 return m
def shoot(views,orbit_cam):
 path=DIR/('Studio' if args.quality=='final' else 'Review')
 path.mkdir(exist_ok=True)
 sc.render.resolution_x=args.width
 sc.render.resolution_y=round(args.width*.666667/2)*2
 sc.cycles.samples=args.samples
 if args.shots:
  for key in args.shots.split(','):
   sc.camera=views[key]
   sc.render.filepath=str(path/(key+'.png'))
   if key=='wire':
    topology=wire();slots=[(ob,i,m) for ob in sc.objects if 'rig' in ob and ob.type=='MESH' for i,m in enumerate(ob.data.materials)]
    for ob,i,m in slots:ob.data.materials[i]=topology
   print('SHOT',key,flush=True)
   bpy.ops.render.render(write_still=True)
   if key=='wire':
    for ob,i,m in slots:ob.data.materials[i]=m
 if args.animate:
  path=DIR/'Frames';path.mkdir(exist_ok=True)
  motion_width=1920 if args.shots else args.width
  sc.render.resolution_x=motion_width
  sc.render.resolution_y=round(motion_width*9/32)*2
  if args.shots:sc.cycles.samples=min(12,args.samples)
  sc.camera=orbit_cam
  for i in range(args.animate):
   sc.frame_set(1+round(i*192/args.animate))
   target=path/f'{i:04d}.png'
   if not target.is_file():
    sc.render.filepath=str(target)
    bpy.ops.render.render(write_still=True)
