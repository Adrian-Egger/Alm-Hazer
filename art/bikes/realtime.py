"""One draw per moving part and finish. A metrically identical +Y-up glTF rig."""
from workshop import *
import struct,json,re,io
import numpy as np
from collections import Counter
import zlib

def idle_display():
 # A parked display for GLB viewers. In-game the same UV receives the live
 # speed, gear and tachometer canvas from Works.instrument().
 pixels=np.full((136,352,3),[255,180,82],dtype=np.uint8)
 def box(x,y,w,h,ink=(40,34,27)):
  pixels[y:y+h,x:x+w]=ink
 for x in (93,157):box(x,20,12,82)
 for y in (16,95):box(99,y,64,11)
 for x in (269,311):box(x,39,9,65)
 for i in range(43):box(269+i,39+int(i*1.28),9,10)
 for i in range(14):box(13+i*23,120-i//2,19,7+i//2,(40,34,27) if i<2 else (207,140,61))
 def chunk(key,data):
  return struct.pack('>I',len(data))+key+data+struct.pack('>I',zlib.crc32(key+data))
 return b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',352,136,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(b''.join(b'\0'+row.tobytes() for row in pixels)))+chunk(b'IEND',b'')
def extras():
 # These are the exact roller centres used by the full-quality chain,
 # before the origin change at the midpoint between the wheels.
 pts=np.array(list(sc['drivePins'])).reshape(-1,3)
 pts[:,0]+=RX*.001
 start('04 | 520 • roller chain',chassis)
 for i,a in enumerate(pts):
  b=pts[(i+1)%len(pts)]
  p=V(a*1000);q=V(b*1000)
  t=(q-p).normalized()
  u=V((-t.z,0,t.x))
  for side in (-1,1):
   d=V((0,side*(5.2+1.9*(i%2)),0))
   v=[p+u*5+d,q+u*5+d,q-u*5+d,p-u*5+d]
   mesh(v,[(0,1,2,3)],pin if i%2 else (gold if MODEL=='yz' else steel))
  disc(*p,2.52,18.75,gun,5)
  disc(*p,5,9.3,dark,6)
 ob=finish(0)
 ob['source_group']='rollerChain'
 # Cockpit screen faces the rider. The game draws onto this quad in real time.
 # Raise the factory instrument on its two original mounting stays for
 # legibility above the pad in the game's onboard view.
 for item in sc.objects:
  if item.name.startswith(('Speedometer •','LCD •','Trip meter •','Telltale')):
   item.location.z+=.084
   item.location.x-=.012
  if item.name.startswith('Instrument • stay'):
   transform=item.matrix_world.copy()
   inv=transform.inverted()
   for vert in item.data.vertices:
    p=transform@vert.co
    if p.z>1.115:
     p.z+=.084
     p.x-=.012
     vert.co=inv@p
  if item.name.startswith('Bar pad •') and 'piping' not in item.name:
   if item.matrix_world.translation.z>1.19:item.location.z+=.0015
   else:item.location.x-=.0015
 start('17 | LCD • active',steer)
 lcd=mat('AH-LCD','deedff',0,.47)
 x0=RX+BASE-1488
 v=[(x+x0-12.5,y,z+84.6) for x,y,z in [(1087.04,38,1152.32),(1087.04,-38,1152.32),(1110.94,-38,1171.31),(1110.94,38,1171.31)]]
 mesh(v,[(0,1,2,3)],lcd,False,[(0,0),(1,0),(1,1),(0,1)])
 screen=finish(0)
 screen['source_group']='06.03'
 return [ob,screen]

def layer(o):
 n=o.name
 g=o.get('source_group','')
 r=o.get('rig','chassis')
 if g=='rollerChain':return r,'rollerChain'
 if g=='04.03' and not n.startswith(('Upper shock','Upper mount','04.03 | Remote')):return r,'rearShock'
 if g=='04.04':return 'swing','bellCrank'
 if n=='Front brake • braided line':return 'fork','hose'
 if n.startswith(('05.05 |','05.06 |')) or g in ('05.05','05.06'):return r,'09A-header' if g=='05.05' else '09B-silencer'
 if g=='01.04':return r,'standFolded'
 if g.startswith(('02','07')):return r,'13-'+r+'Trim'
 if g in ('06.03','06.04','04.05'):return r,'17-bars'
 return r,r+'Parts'

def allowance(o,count):
 n=o.name
 g=o.get('source_group','')
 if g in ('06.02',) or n.startswith(('Bead mould','Grip • diamond','Grip • wire relief','Grip • safety wire','Grip • end knurl','Starter • positive','Reservoir • diaphragm','Case • seat','Piston • circular land','TIG • ripple','Mould split •','Boot guard • grip','Axle • block washer','Nipple • thrust','Nipple • black','Spokes • swaged','Straight spokes • heel','Matrix • folded alloy','Cooler • flat tube','Head • torque nut','Collar • index','Adjuster • rib','Cylinder • buttress','Cable • wire','Harness • tie','Spring • guide','Pressure cap • seat','Grip • ribbed','Seat • panel stitch','Protector • primary bead','PDS • adjuster threads','KYB • adjuster threads','OEM','Barrel • gasket','Shock • shim','Skid • ventilation slot','Band • formed recess','Oil • knurl','Telltale','Piston • casting ring','Caliper • fin','FMF • mandrel','Brake stay • M8','Exhaust • retaining hook','Spring • thread','Case • outer gasket','Moulded • sunken socket','Protector • boss','Pinch screw','Filler • carbon support','M8 ×','Axle • locknut · threaded','Guide • barrel','Pivot • countersink','Pedal • axle washer','Bearing • seal','Sprocket • countersink','Hardware •','Seat • pan edge','Fuel cap • knurl','CNC turning line','Fork guard • edge seam','TIG • stamp','Seat • lower welt','Seat base • intake recess','Carbon • ridge','Hanger • triangular gusset','Grip • safety','Footrest • split ring','Footrest • torsion spring','Front brake • braided line ·','Valve •','Spoke nipple','Coolant • clamp band','Clamp • saddle','Lamp  /  Inner','Lens  /  Return','Lens  /  Side cut','Lens  /  Lower','Projector  /  Optical stop','Projector  /  Die-cast','Projector  /  Fluted ring','Projector  /  Dichroic','Projector  /  Collimator','Projector  /  Convex cell','Lighting • weatherproof','Speedo •','Bar clamp • ear','Subframe • M8','Cooling fan •','Reservoir • adjuster.','Case saver • spacer','Clamp • screw','Oil • grip','Stator • seat','Front brake • upper loop ·','Handlebar • cross','Thorax','Intake • side aperture')):return 0
 if g=='rollerChain' or n.startswith(('17 | LCD','Bar pad • KTM','Bar pad • RR','Bar pad • YZ','Bar pad • Beta','Bar pad • Yamaha','Crossbar • energy')):return count
 if n.startswith(('Front brake • braided line',)):return 450
 if n.startswith(('120/70','160/60')):return 7200
 if 'drop centre rim' in n:return 2150
 if n.startswith(('Turned lip',)):return 520
 if n.startswith(('Rear track','Front swept track')):return 2600 if n.startswith('Rear') else 3600
 if n.startswith('Front carrier'):return 1110
 if n.startswith('Rear sprocket'):return 2130
 if n.startswith('Countershaft  /'):return 550
 if n.startswith('Hub • milled'):return 550
 if n.startswith(('Cross-lace','Billet hub')):return 420
 if n.startswith(('SM Pro PLATINUM','Bar pad • KTM','Bar pad • RR','Bar pad • YZ','WP • red','500 • fender','Mask  /  KTM','17 | LCD')):return 160
 if n.startswith('FMF • Factory 4'):return 735
 if n.startswith(('KYB • coil','White progressive coil')):return 1750
 if n.startswith(('Frame • descending','Frame • lower engine')):return 475
 if n.startswith(('Silencer • carbon','Silencer • anodised','Silencer • formed')):return 620
 if n.startswith('Header • TIG sections'):return 2240
 if n.startswith(('Header • TIG line','Heat affected zone')):return 80 if n.startswith('Header') else 0
 if n.startswith(('Radiator • flying','Airbox • swept','Mask  /  V-brow','Seat • sculpted','Tail • twin-crease','SM • creased')):return 1730
 if n.startswith(('Closed cartridge','48 mm','Fork protector','Handlebar • 28','Clutch • cast drum','Cast aluminium blade','Brake • axle lug','Piggyback • reservoir','Crankcase • crank','Water pump • volute','Clutch • impact')):return 450
 if n.startswith('Mask  /  Fork strap'):return 66
 if n.startswith(('Boot guard','Lower yoke','Top bridge','Skid • impact','Front down tube','Clutch side • outer casting','Stator • cast inner','Flywheel • casing','Lock-on grip','Crossbar • energy','Tank • black','Filler • carbon','Airbox • moulded')):return 296
 if n.startswith('Glass  /'):return count
 if n.startswith('Grip • rib'):return 78
 if ' | ' in n:
  if n.startswith('05.05 |'):return 4900
  if n.startswith('05.06 | Short'):return 1450
  if n.startswith('05.02 | CNC'):return 1250
  if n.startswith('04.01 | KYB'):return count
  if n.startswith('03.01 |'):return count
  if n.startswith(('02.05 |','02.06 |','02.07 | Competition')):return 1100
  if n.startswith('01.01 | Carbon'):return 655
  if n.startswith('05.03 |'):return 880
  return min(324,count)
 extent=max(o.dimensions)
 if extent<.012:return 0
 if extent<.023:return 18
 if extent<.043:return 35
 if extent<.101:return 63
 if extent<.194:return 114
 if n.startswith(('Subframe','CNC • open','Tank • vent hose','Rear pedal','Rotor flange','Clutch • hydraulic','Front brake • upper','Throttle •','Controls •','Shock •','Brake • line')):return 147
 return min(210,count)

def prepare(objects):
 kept=[];budget=Counter()
 # Decimate after local remodelling, before batching. A strand, UV seam, rivet,
 # or wheel must never collapse onto an unrelated piece of geometry.
 for o in objects+extras():
  if o.hide_render or not o.get('rig') or (MODEL=='ktm' and o.get('source_group')=='04.04'):continue
  t=len(o.data.loops)-2*len(o.data.polygons)
  limit=allowance(o,t)
  if limit<1:continue
  for mod in list(o.modifiers):
   if mod.type=='SOLIDIFY' and o.name.startswith(('Fork protector','02.05 |','02.06 |','02.07 |')):t=t*2+32
   else:o.modifiers.remove(mod)
  if limit<t*.965 and t>20:
   d=o.modifiers.new('Local silhouette','DECIMATE');d.ratio=max(.001,limit/t)
   d.use_collapse_triangulate=True
  kept.append(o)
  budget[o.get('source_group','?')]+=min(t,limit)
 print('LOD',len(kept),'requested',sum(budget.values()),flush=True)
 bpy.context.view_layer.update()
 return kept

def glb(objects):
 kept=prepare(objects)
 dg=bpy.context.evaluated_depsgraph_get();b=Counter();c=Counter()
 for o in kept:
  me=o.evaluated_get(dg).data
  t=len(me.loops)-2*len(me.polygons)
  b[o.get('source_group','-')]+=t
  c[o.name.split('.')[0][:29]]+=t
 print('BUDGET',sum(b.values()),dict(b),flush=True)
 print('HOT',c.most_common(26),flush=True)
 writer=Writer()
 writer.write(kept,dg)

def vec(p):
 x,y,z=p
 return [-y,z,-x]
def flip(p):
 return [-p[1],p[2],FX*.001-p[0]]
def triple(a):
 return [round(float(x),8) for x in a]

class Writer:
 def __init__(self):
  self.doc={'asset':{'version':'2.0','generator':'Alm Hazer / Workshop'},'scenes':[{'nodes':[0]}],'scene':0}
  for k in ['nodes','meshes','bufferViews','accessors','materials','images','textures']:self.doc[k]=[]
  self.doc['samplers']=[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497},{'magFilter':9729,'minFilter':9987,'wrapS':33071,'wrapT':33071}]
  self.buf=bytearray()
  self.rigs={};self.paint={};self.loaded={};self.finish={}
  self.grouped=defaultdict(list)
  self.init_rig()
 def add(self,k,obj):
  i=len(self.doc[k]);self.doc[k].append(obj);return i
 def node(self,key,name,p=(0,0,0),parent='bike',theta=0,extras=None):
  node={'name':name}
  W=Matrix.Translation(V(p))@Matrix.Rotation(theta,4,'X')
  if extras:node['extras']=extras
  i=self.add('nodes',node)
  if parent:
   par,inv=self.rigs[parent]
   local=inv@W
   node['translation']=triple(local.translation)
   q=local.to_quaternion().normalized()
   if abs(q.angle)>1e-5:node['rotation']=[q.x,q.y,q.z,q.w]
   self.doc['nodes'][par].setdefault('children',[]).append(i)
  self.rigs[key]=(i,W.inverted())
 def init_rig(self):
  p=np.array(sc['drivePins']).reshape(-1,3)
  info=dict(model=ID,wheelbase=BASE*.001,axle='X',
   chainPath=[round(float(t),7) for x,y,z in p for t in (z-.45,FX*.001-x)],
   chainRuns=list(sc['chainRuns']),rearTeeth=50,frontTeeth=14,
   shockTop=triple(flip(sc.get('shockTop',[.596,0,.772]))),
   shockBase=triple(flip(sc.get('shockBase',[.369,0,.449]))))
  self.node('bike','bike',parent=None,extras=info)
  self.node('chassis','chassis',(0,.45,0))
  self.node('swing','swing',vec(arm.matrix_world.translation))
  self.node('steer','steer',vec(steer.matrix_world.translation),theta=math.atan(RAKE))
  self.node('fork','fork',vec(fw.matrix_world.translation),'steer')
  for o,name,parent in [(fw,'wheelF','fork'),(rw,'wheelR','swing')]:
   self.node(name,name,vec(o.matrix_world.translation),parent,extras={'radius':round(o.matrix_world.translation.z,4),'spinAxis':'X'})
  self.node('pinion','pinion',flip(sc['shaftXYZ']),'chassis')
 def view(self,data,target=0):
  offset=(len(self.buf)+3)&~3
  self.buf.extend(bytes(offset-len(self.buf)))
  self.buf.extend(data)
  obj={'buffer':0,'byteOffset':offset,'byteLength':len(data)}
  if target:obj['target']=target
  return self.add('bufferViews',obj)
 def attr(self,data,semantic):
  obj={'bufferView':self.view(data.tobytes(),34963 if semantic=='INDEX' else 34962),
   'count':len(data),'componentType':{'f':5126,'H':5123,'I':5125,'B':5121}[data.dtype.char],
   'type':'SCALAR' if data.ndim==1 else 'VEC'+str(data.shape[1])}
  if semantic=='POSITION':
   obj.update(min=data.min(axis=0).tolist(),max=data.max(axis=0).tolist())
  if semantic=='COLOR_0':obj['normalized']=True
  return self.add('accessors',obj)
 def tex(self,im):
  if im.name not in self.loaded:
   packed=im.packed_file
   if not packed:raise ValueError('Missing image '+im.name)
   data=packed.data
   if data[:4]!=b'\x89PNG':raise ValueError('Unexpected image format '+im.name)
   v=self.view(data)
   src=self.add('images',dict(name=im.name,bufferView=v,mimeType='image/png'))
   self.loaded[im.name]=self.add('textures',{'source':src,'sampler':0 if 'twill' in im.name or 'weave' in im.name else 1})
  return self.loaded[im.name]
 def surface(self,m):
  if m.name in self.finish:return self.finish[m.name]
  nodes=list(m.node_tree.nodes) if m.node_tree else []
  tex=[n.image for n in nodes if n.type=='TEX_IMAGE' and n.image and not n.image.name.startswith('Solid -')]
  name=m.name
  # The print layer has a dedicated material; base plastics and metals use
  # linear vertex colours grouped by lobe and by garage colour channel.
  col=list(m.diffuse_color[:3]);mc=m.metallic;rough=m.roughness
  key=None;alpha='OPAQUE';emission=None;image=tex[0] if tex else None
  if image:
   label=image.name
   key='Print '+label
   if 'front_' in label or 'rear_' in label or 'shroud' in label or 'fender' in label or 'plate' in label or '_tail' in label:
    key='MainFoil '+label
   if label in ['fmf.png','ktm_orange.png','rim.png','tail.png','wp.png'] or m.get('decal'):alpha='MASK'
   if label=='fmf.png':mc=.08;rough=.29
   if 'twill' in label or 'weave' in label:mc=.36;rough=.34
  elif 'Smoked polycarbonate' in name or 'Projector glass' in name:
   key='Projector smoke';alpha='BLEND';col=[.22,.25,.31];mc=.18;rough=.147
  elif 'emitter' in name.lower() or 'LED' in name or 'Running light' in name or 'DRL' in name or 'Ruby tail' in name:
   key='Light '+name
   emission=[min(1,x*1.35) for x in col]
  elif name=='AH-LCD':
   key=name
  else:
   if any(x in name for x in ['Gripper','Saddle welt','Alcantara','Sella','gripper blue']):key='SeatFinish'
   elif any(x in name for x in ['Purple anodised','Felge |','Naben • Blau']):key='WheelFinish'
   elif any(x in name for x in ['Traffic orange','lip • orange','signal orange','Orange • inner','Yamaha • Racing Blue','Piano black']):key='MainFinish'
   elif any(x in name for x in ['Signalrot','Beta • grip','Powder coat, black chrome','Anodised adjuster','Candy •','Rosso corsa','Alu • Ruby','Rahmen •','Gabelbrücke']):key='AccentFinish'
   if not key:
    key='Polished' if mc>.72 and rough<.226 else 'Alloy' if mc>.57 else 'Soft' if rough>.45 else 'Nylon'
    if key=='Polished':mc=.84;rough=.196
    if key=='Alloy':mc=.665;rough=.311
    if key=='Soft':mc=.02;rough=.582
    if key=='Nylon':mc=.19;rough=.36
  vertex=not image and not emission and key not in ('AH-LCD','Projector smoke')
  if key not in self.paint:
   pbr={'metallicFactor':round(mc,4),'roughnessFactor':round(rough,4)}
   if key=='AH-LCD':
    data=self.view(idle_display())
    src=self.add('images',dict(name='Display.png',bufferView=data,mimeType='image/png'))
    pbr['baseColorTexture']={'index':self.add('textures',{'source':src,'sampler':1})}
   elif image:pbr['baseColorTexture']={'index':self.tex(image)}
   if not vertex and not image and key!='AH-LCD':pbr['baseColorFactor']=col+[.245 if alpha=='BLEND' else 1.]
   mat={'name':key,'pbrMetallicRoughness':pbr,'doubleSided':True}
   if alpha!='OPAQUE':mat['alphaMode']=alpha
   if alpha=='MASK':mat['alphaCutoff']=.46
   if emission:mat['emissiveFactor']=emission
   self.paint[key]=self.add('materials',mat)
  result=(self.paint[key],bool(image) or key=='AH-LCD',col if vertex else None)
  self.finish[m.name]=result
  return result
 def obj(self,o,dg):
  ob=o.evaluated_get(dg);d=ob.data
  rig,label=layer(o)
  if not d.polygons:return
  inv=self.rigs[rig][1]
  mat=inv@Matrix(((0,-1,0,0),(0,0,1,0),(-1,0,0,0),(0,0,0,1)))@ob.matrix_world
  def read(col,prop,n=1,fmt=np.float32):
   r=np.empty(len(col)*n,dtype=fmt)
   col.foreach_get(prop,r)
   return r.reshape(-1,n) if n!=1 else r
  d.calc_loop_triangles()
  idx=read(d.loops,'vertex_index',1,np.int32)
  loc=read(d.vertices,'co',3)[idx]
  pos=(loc@np.asarray(mat.to_3x3()).T)+np.asarray(mat.translation)
  nl=read(d.corner_normals,'vector',3)@np.asarray(mat.to_3x3().inverted().transposed()).T
  lens=np.linalg.norm(nl,axis=1)
  nl[lens<1e-5]=[0.,1.,0.]
  nl/=np.linalg.norm(nl,axis=1)[:,None]
  tris=read(d.loop_triangles,'loops',3,np.int32)
  mids=read(d.loop_triangles,'material_index',1,np.int32)
  uv=None
  for mi in np.unique(mids):
   mid,needuv,col=self.surface(d.materials[mi])
   ix=tris[mids==mi].reshape(-1)
   streams=[pos[ix],nl[ix]]
   if needuv:
    if uv is None:
     if d.uv_layers.active:
      uv=read(d.uv_layers.active.data,'uv',2);uv[:,1]=1-uv[:,1]
     else:
      uv=pos[:,[2,1]]*26
    streams.append(uv[ix])
   elif col is not None:streams.append(np.tile(col,(len(ix),1)))
   self.grouped[rig,label,mid].append(np.column_stack(streams))
 def primitive(self,mid,streams):
  v=np.vstack(streams)
  assert np.isfinite(v).all()
  v[:,:3]=np.round(v[:,:3],6)
  v[:,3:6]=np.round(v[:,3:6],4)
  v[:,6:]=np.round(v[:,6:],5)
  a,b,c=np.split(v[:,:3].reshape(-1,3,3),3,axis=1)
  nz=np.linalg.norm(np.cross((b-a)[:,0,:],(c-a)[:,0,:]),axis=1)>1e-13
  v=v[np.repeat(nz,3)]
  if not len(v):return None
  v,indices=np.unique(v.astype(np.float32),axis=0,return_inverse=True)
  indices=indices.astype(np.uint32 if len(v)>65534 else np.uint16).reshape(-1)
  pos=v[:,:3];nl=v[:,3:6]
  nl/=np.linalg.norm(nl,axis=1)[:,None]
  attrs={'POSITION':self.attr(pos,'POSITION'),'NORMAL':self.attr(nl,'NORMAL')}
  if v.shape[1]==8:
   attrs['TEXCOORD_0']=self.attr(v[:,6:8],'TEXCOORD_0')
  elif v.shape[1]==9:
   color=np.column_stack((v[:,6:9],np.ones(len(v))))
   attrs['COLOR_0']=self.attr(np.rint(np.clip(color,0,1)*65535).astype(np.uint16),'COLOR_0')
  return dict(attributes=attrs,indices=self.attr(indices,'INDEX'),material=mid)
 def write(self,kept,dg):
  for o in kept:self.obj(o,dg)
  batches=defaultdict(list)
  for (rig,label,mid),a in sorted(self.grouped.items()):
   primitive=self.primitive(mid,a)
   if primitive:batches[rig,label].append(primitive)
  for (rig,n),prims in batches.items():
   j=self.add('meshes',dict(name=n,primitives=prims))
   idx=self.add('nodes',dict(name=n,mesh=j,extras=dict(rig=rig)))
   self.doc['nodes'][self.rigs[rig][0]].setdefault('children',[]).append(idx)
  while len(self.buf)%4:self.buf.append(0)
  self.doc['buffers']=[dict(byteLength=len(self.buf))]
  scene=json.dumps(self.doc,ensure_ascii=False,separators=(',',':'),allow_nan=False).encode()
  scene+=b' '*((-len(scene))%4)
  dest=DIR/(ID+'.glb')
  with dest.open('wb') as f:
   f.write(struct.pack('<4sIIII',b'glTF',2,len(scene)+len(self.buf)+28,len(scene),0x4E4F534A))
   f.write(scene)
   f.write(struct.pack('<2I',len(self.buf),0x004E4942));f.write(self.buf)
  print('EXPORTED',dest,dest.stat().st_size,len(self.grouped),'primitives',flush=True)
