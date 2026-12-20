import bpy,bmesh,math,sys,os
from math import sin,cos,pi,sqrt,radians
from mathutils import Vector as V, Matrix
from collections import defaultdict
T=2*pi
from pathlib import Path
import argparse
args=argparse.ArgumentParser(description='Alm Hazer | Motorcycle studio')
args.add_argument('model',choices=['ktm','yz','beta'])
args.add_argument('--reference',type=Path,help='Optional supplied EXC-F .blend, loaded as geometry only')
args.add_argument('--out',type=Path,required=True)
args.add_argument('--game',action='store_true')
args.add_argument('--stage',choices=['rolling','drive','full'],default='full')
args.add_argument('--save',action='store_true')
args.add_argument('--shots',default='')
args.add_argument('--width',type=int,default=760)
args.add_argument('--samples',type=int,default=4)
args.add_argument('--animate',type=int,default=0)
args.add_argument('--review',action='store_true')
args.add_argument('--quality',choices=['preview','final'],default='preview')
args=args.parse_args(sys.argv[sys.argv.index('--')+1:])
MODEL=args.model
GAME=args.game
HERO=not GAME
OUT=args.out.resolve()
HERE=Path(__file__).parent
ART=HERE/'textures'
ID={'ktm':'KTM-500-EXC-Violet','yz':'YZ450F-429-Works','beta':'Beta-RR-125-555-Works'}[MODEL]
DIR=OUT/ID
DIR.mkdir(exist_ok=True,parents=True)
BASE={'ktm':1488 if args.reference else 1489,'yz':1481,'beta':1477}[MODEL]
FX=BASE/2
RX=-FX
FZ=300
RZ=312
from chain_path import Drive
DRIVE=Drive(RX,RZ)
CHAIN_Y=119.
# Existing frame drawings are in millimetres. Axles are independently surveyed.
X_OFFSET=FX-744.5
print('Building',ID,'stage',args.stage,'GLB' if GAME else 'studio',flush=True)
GROUP_NAMES=['01_Frame_Subframe','02_Bodywork_Seat','03_Wheels_Tires_Brakes','04_Suspension_Steering','05_Engine_Exhaust','06_Drivetrain_Controls','07_Lighting_Details','08_Studio_Cameras']
sc=bpy.context.scene
sc.name=ID
sc.unit_settings.system='METRIC'
sc.unit_settings.scale_length=1
sc.unit_settings.length_unit='METERS'
sc.render.fps=24
sc['Wheelbase_mm']=BASE
sc['Edition']='Alm Hazer • Supermoto'
sc['Axles']='Y local / unit scale / metres'
sc['Tyres']='120/70 R17 | 160/60 R17'
sc['Build']='Realtime' if GAME else 'Studio'
groups={}
for i,title in enumerate(GROUP_NAMES):
 groups[i+1]=bpy.data.collections.new(title)
 sc.collection.children.link(groups[i+1])
C=groups[1]
def empty(n,p,parent=None,col=1):
 o=bpy.data.objects.new(n,None)
 groups[col].objects.link(o)
 o.empty_display_size=.042
 o.location=V(p)*.001
 if parent:
  o.parent=parent
  o.matrix_parent_inverse=parent.matrix_world.inverted()
 bpy.context.view_layer.update()
 return o
chassis=empty('Chassis | '+ID,(0,0,0))
RAKE=.474 if args.reference else .438
arm=empty('Swingarm | Y',(RX+536,0,435) if args.reference else (-148,0,407),chassis)
steer=empty('Steering | local Z',(FX-385,0,989) if args.reference else (414+X_OFFSET,0,987),chassis,4)
steer.rotation_euler.y=-math.atan(RAKE)
bpy.context.view_layer.update()
fw=empty('Front wheel | Y',(FX,0,FZ),steer,3)
rw=empty('Rear wheel | Y',(RX,0,RZ),arm,3)
def start(n,parent=None,group=None,rig=None,offset=(0,0,0)):
 global B,name,par,current_group,rig_name,off
 name=n;par=parent or chassis
 current_group=group or {1:3,2:3,3:1,4:6,5:4,6:1,7:5,8:5,9:5,10:2,11:2,12:2,13:2,14:4,15:2,16:7,17:6,18:1,19:1}.get(int(n[:2]),7)
 rig_name=rig or {chassis:'chassis',arm:'swing',steer:'steer',fw:'wheelF',rw:'wheelR'}[par]
 off=V(offset)
 B=defaultdict(lambda:[[],[],[],[]])

def mesh(v,f,m,s=False,uv=None):
 if m is carbon and uv is None and MODEL!='ktm':
  # Side-oriented cut sheets for the carbon frame guards and shrouds.
  uv=[((p[0]+p[1]*.32)*.043,p[2]*.043) for p in v]
 verts,faces,smo,tex=B[m]
 k=len(verts)
 verts.extend(v)
 faces.extend([tuple(i+k for i in a) for a in f])
 smo.extend([s]*len(f))
 if uv is not None:assert len(uv)==len(v)
 tex.extend(uv or [None]*len(v))
def finish(bevel=None,merge=False,sharp=.85):
 if not B:return None
 vs=[];fs=[];mi=[];ss=[];uv=[]
 for j,(m,(v,f,s,t)) in enumerate(B.items()):
  assert len(s)==len(f) and len(v)==len(t), (name,m.name)
  k=len(vs);vs.extend([(V(p)+off)*.001 for p in v])
  fs.extend([tuple(i+k for i in a) for a in f])
  mi.extend([j]*len(f));ss.extend(s);uv.extend(t)
 d=bpy.data.meshes.new(name)
 d.from_pydata(vs,[],fs)
 for m in B:d.materials.append(m)
 d.polygons.foreach_set('material_index',mi);d.polygons.foreach_set('use_smooth',ss)
 if any(p is not None for p in uv):
  layer=d.uv_layers.new(name='Surface')
  for l in d.loops:
   t=uv[l.vertex_index]
   if t is not None:layer.data[l.index].uv=t
 bm=bmesh.new();bm.from_mesh(d)
 if merge:bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.000002)
 bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
 for e in bm.edges:
  if e.is_manifold and e.calc_face_angle(0)>sharp:e.smooth=False
 bm.to_mesh(d);bm.free();d.update()
 o=bpy.data.objects.new(name,d);groups[current_group].objects.link(o)
 o.parent=par
 d.transform(par.matrix_world.inverted())
 o['rig']=rig_name
 if bevel is None:bevel={6:.6,7:.7,8:.55,9:.4,10:.7,11:.8,13:.88,14:.6,16:.5,17:.7,18:.5}.get(int(name[:2]),0)
 if bevel and HERO:
  mod=o.modifiers.new('Machined edge','BEVEL')
  mod.width=bevel*.001;mod.segments=3;mod.limit_method='ANGLE';mod.angle_limit=.62
  mod.harden_normals=True
  wn=o.modifiers.new('Face area','WEIGHTED_NORMAL');wn.keep_sharp=True
 return o

def mat(name,c,m=0,r=.32,emit=0):
 a=bpy.data.materials.new(name); a.use_nodes=True
 p=next(n for n in a.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
 col=tuple((int(c[i:i+2],16)/255)**2.2 for i in [0,2,4])+(1,)
 a.diffuse_color=col; a.metallic=m;a.roughness=r
 for k,v in [('Base Color',col),('Metallic',m),('Roughness',r)]:p.inputs[k].default_value=v
 if emit:p.inputs['Emission Color'].default_value=col;p.inputs['Emission Strength'].default_value=emit
 return a
black=mat('Onyx | ABS','13161b',.13,.29);coal=mat('Graphit','272a32',.45);rub=mat('Slick | Gummi','19191c',0,.6);groove=mat('Profil','09090a',0,.85)
steel=mat('CrMo','54565d',.84,.26);alu=mat('Aluminium','a5a9ae',.84,.25);chrome=mat('Chrom','e7eaef',.94,.145)
rim=mat('Felge | Schwarz','14161b',.67,.22);dark=mat('DLC','22252d',.8,.26)
cast=mat('Guss','787978',.7,.39);bronze=mat('Titan | angelaufen','946f59',.77,.29);gold=mat('Messing','c29e5c',.76)
red=mat('Signalrot','df2420',.32);white=mat('Folie | Weiss','f9faff',.06);orange=mat('KTM | Racing Orange','ff5701',.08,.245)
copper=mat('Eloxal | Orange','ff5e0c',.63,.24);ink=mat('Folie | Schwarz','0d1017',.18);navy=mat('Midnight','161f35',.4,.225);blue=mat('Sattel | Royal','203779',0,.58)
leather=mat('Sattel | Grip','1c1c22',0,.6);gray=mat('Silberfolie','969eab',.45);tank=mat('PE | Natur','edead7',0,.38)
lens=mat('LED | Reflektor','ccedff',.45,.16,.28);led=mat('LED | Tagfahrlicht','dff4ff',.15,.2,2.4);tail=mat('Ruecklicht','c20602',.18,.19,.4)
ceramic=mat('DBR • Poliertes Titan','c7c9ce',.97,.145)
heat1=mat('Ti • Strohgold','d7ad72',.94,.19)
heat2=mat('Ti • Violett','8465ae',.91,.185)
heat3=mat('Ti • Kobaltblau','3963b5',.89,.18)
heat4=mat('Ti • Eisblau','75accb',.94,.19)
weld=mat('DBR • WIG','e5d6bd',.94,.22)
ruby=mat('Candy • Racing Red','fa0920',.32,.19)
blood=mat('Candy • Oxblood','850015',.54,.24)
anod=mat('Alu • Ruby','f70a20',.68,.22)
piano=mat('Piano black','101016',.48,.21)
chromefoil=mat('Spiegelfolie','f1f1f8',.67,.2,.16)
banana=mat('FMF • Yellow','ffda0b',.08,.29)
titan=mat('FMF • Blue Titanium','334169',.78,.27)
matte=mat('Nylon • Kasten','242428',.05,.48)
maskink=mat('Nummerntafel','101015',.05,.57)
for m in [ruby,blood,piano]:
 bs=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED');bs.inputs['Coat Weight'].default_value=.38;bs.inputs['Coat Roughness'].default_value=.14
numeral=mat('Startnummer • Schwarz','0b0c13',0,.52)
next(n for n in numeral.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs['Specular IOR Level'].default_value=.08
foil=mat('Spiegelfolie','f1f1f8',.67,.2,.16)
cobalt=mat('Yamaha • Racing Blue','1836d7',.23,.215)
deep=mat('Bleu nuit','101951',.42,.24)
alloy=mat('Naben • Blau eloxiert','2447eb',.78,.22)
foil=mat('Hologramm • Platin','cdd2db',.65,.21)
forkgold=mat('KYB • Gold','e6aa56',.76,.225)
clamp=mat('Gabelbrücke • Rot eloxiert','922321',.74,.22)
ti=mat('Auspuff • Titan','c6ccd8',.97,.145)
stock=mat('Auspuff • Edelstahl','af916d',.8,.32)
carbon=mat('Carbon • Klarlack','212329',.49,.28)
amber=mat('Bremsflüssigkeit','d88921',.12,.28)
graph=mat('Graphit matt','37393f',.57,.34)

snow=mat('Beta • Weiß','f7f8fb',.04,.235)
stripe=mat('Rosso corsa','f40c1b',.09,.255)
powder=mat('Rahmen • Pulverlack','ee101d',.29,.226)
seatred=mat('Sella • Rosso','e91121',.015,.56)
brushed=mat('Schwinge • Alu','bfc0bd',.65,.34)
silk=mat('Satin','181a1f',.26,.32)
lamp=mat('LED • Kaltweiß','e4f1ff',.23,.19,2.4)

purple=mat('EXC | Amethyst • Eloxal','900bcc',.81,.205)
plum=mat('EXC | Purple undercut','420069',.8,.22)
champ=mat('WP | Champagne','cdc8b8',.78,.235)
orangegrip=mat('KTM | Gripper orange','ee5001',.012,.56)
darkgrip=mat('KTM | Gripper shadow','d24201',.015,.5)
ball=mat('Ceramic pads','383435',.15,.58)
pin=mat('Chain | Nickel','b8afa6',.81,.3)
gun=mat('Rotor carrier | gunmetal','373943',.72,.32)
champblue=mat('FMF | Blue anodised','194fe5',.77,.212)
ice=mat('FMF | Edge','4397ff',.82,.285)
vinyl=mat('KTM | Foil','f24601',.07,.2)
tireink=mat('Tire | raised print','343438',0,.52)
bluing=mat('Burnished edge','4f4943',.78,.34)
braid=mat('Line | stainless braid','686e76',.8,.33)
bodymat={'ktm':orange,'yz':piano,'beta':piano}[MODEL]
metal={'ktm':alu,'yz':alloy,'beta':brushed}[MODEL]
frame={'ktm':black,'yz':carbon,'beta':powder}[MODEL]
accent={'ktm':orange,'yz':cobalt,'beta':stripe}[MODEL]
rimpaint={'ktm':purple,'yz':alloy,'beta':anod}[MODEL]
ver={'ktm':2,'yz':2,'beta':4}[MODEL]
small=MODEL=='beta'
font=bpy.data.fonts.load('C:/Windows/Fonts/arialbd.ttf')
def bsdf(m):return next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED')
def micro(m,scale,amount,dist=.00013,anisotropy=0):
 if GAME:return
 bs=bsdf(m);nt=m.node_tree;nodes=nt.nodes
 n=nodes.new('ShaderNodeTexNoise');n.location=(-590,0)
 n.inputs['Scale'].default_value=scale;n.inputs['Detail'].default_value=2.2
 b=nodes.new('ShaderNodeBump');b.location=(-160,-85)
 b.inputs['Strength'].default_value=amount;b.inputs['Distance'].default_value=dist
 obj=nodes.new('ShaderNodeTexCoord');obj.location=(-850,0)
 nt.links.new(obj.outputs['Object'],n.inputs['Vector']);nt.links.new(n.outputs['Fac'],b.inputs['Height']);nt.links.new(b.outputs['Normal'],bs.inputs['Normal'])
 rough=nodes.new('ShaderNodeMapRange');rough.location=(-380,270)
 rough.inputs['To Min'].default_value=m.roughness*.89;rough.inputs['To Max'].default_value=m.roughness*1.11
 nt.links.new(n.outputs['Fac'],rough.inputs['Value']);nt.links.new(rough.outputs['Result'],bs.inputs['Roughness'])
 if anisotropy and bs.inputs.get('Anisotropic IOR Level'):bs.inputs['Anisotropic IOR Level'].default_value=anisotropy
for m in [orange,cobalt,champblue,ice,vinyl,anod,purple,plum,carbon,frame]:
 bs=bsdf(m);bs.inputs['Coat Weight'].default_value=.31;bs.inputs['Coat Roughness'].default_value=.145
for m in [champ,alu,brushed,steel,chrome,purple,plum,anod,alloy,champblue,ceramic]:
 micro(m,1600,.054,.000048,.34)
for m in [orange,cobalt,vinyl,piano,black,powder]:micro(m,412,.062,.000063)
for m in [orangegrip,darkgrip,blue,leather,seatred]:micro(m,884,.51,.00042)
for m in [coal,cast]:micro(m,982,.28,.00024)
micro(rub,1100,.29,.000129)
def texture(name,base,filename):
 m=base.copy();m.name=name
 image=bpy.data.images.load(str(ART/filename),check_existing=True)
 if not image.packed_file:image.pack()
 tex=m.node_tree.nodes.new('ShaderNodeTexImage');tex.image=image;tex.location=(-535,550)
 m.node_tree.links.new(tex.outputs['Color'],bsdf(m).inputs['Base Color'])
 return m
if MODEL!='ktm':
 carbon=texture('Prepreg | 2x2 diagonal',carbon,'weave.png')
 if MODEL=='yz':frame=carbon
def basis(v):
 z=V(v).normalized();x=z.orthogonal().normalized();return x,z.cross(x).normalized(),z
def joinrings(rings,m,cap=True,loop=False,smooth=True):
 n=len(rings[0]);l=len(rings);f=[]
 for j in range(l if loop else l-1):
  a=j*n;b=(j+1)%l*n
  for i in range(n):
   h=(i+1)%n;f.append((a+i,a+h,b+h,b+i))
 if cap and not loop:
  f.append(tuple(range(n-1,-1,-1)));f.append(tuple(range((l-1)*n,l*n)))
 # Closed loops are one continuous mesh. Caps always shade flat.
 mesh([p for ring in rings for p in ring],f,m,smooth)
 if cap and not loop:B[m][2][-2:]=[False,False]
def lathe(p,axis,profile,m,n=24,loop=False):
 if HERO and n>=10:n=max(20,min(128,2*n))
 if GAME and 14<=n<=40:n=max(12,round(n*.72))
 x,y,z=basis(axis);p=V(p);dirs=[x*cos(i*T/n)+y*sin(i*T/n) for i in range(n)]
 joinrings([[p+z*t+u*r for u in dirs] for t,r in profile],m,not loop,loop,n>8)
def cyl(a,b,r,m,n=12,r2=None,bev=0):
 v=V(b)-V(a);l=v.length
 if l<.01:return
 R=r2 or r;d=min(bev,l*.38,r*.45,R*.45)
 if GAME:
  if r<=12 or d<=.8:d=0
  if r<6:n=min(n,6)
  elif r<=12:n=min(n,9)
 lathe(a,v,[(0,r-d),(d,r),(l-d,R),(l,R-d)] if d else [(0,r),(l,R)],m,n)
def disc(x,y,z,r,w,m,n=24,b=0):
 cyl((x,y-w/2,z),(x,y+w/2,z),r,m,n,bev=b)
def ring(x,y,z,r,w,t,m,n=48):
 lathe((x,y,z),(0,1,0),[(-w/2,r-t),(-w/2,r),(w/2,r),(w/2,r-t)],m,n,True)
def tube(P,r,m,n=10,s=3):
 if HERO:
  n=max(n,16 if r<=6 else 28 if r<15 else 48)
  if s>1:s*=2
 elif GAME:
  n=min(n,5 if r<=4.2 else 7 if r<11 else 14)
  if r<=10:s=min(s,2)
 P=list(map(V,P));q=[]
 for i in range(len(P)-1):
  a,b,c,d=P[max(0,i-1)],P[i],P[i+1],P[min(i+2,len(P)-1)]
  for j in range(s):
   t=j/s;q.append(b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a))))
 q.append(P[-1]);rings=[];x=basis(q[1]-q[0])[0]
 for i,p in enumerate(q):
  z=(q[min(i+1,len(q)-1)]-q[max(i-1,0)]).normalized();y=z.cross(x).normalized();x=y.cross(z).normalized()
  rings.append([p+r*(x*cos(j*T/n)+y*sin(j*T/n)) for j in range(n)])
 joinrings(rings,m)
def slab(points,vec,m):
 v=list(map(V,points));joinrings([v,[p+V(vec) for p in v]],m,smooth=False)
def panel(P,y,w,m):
 slab([(x,y-w/2,z) for x,z in P],(0,w,0),m)
def box(p,d,m,b=0):
 x,y,z=p;a,h,c=[k/2 for k in d];b=min(a*.92,c*.92,b)
 prof=[(-a+b,-c),(a-b,-c),(a,-c+b),(a,c-b),(a-b,c),(-a+b,c),(-a,c-b),(-a,-c+b)] if b else [(-a,-c),(a,-c),(a,c),(-a,c)]
 panel([(x+i,z+j) for i,j in prof],y,2*h,m)
def bolt(x,y,z,r=6,m=alu):
 s=1 if y>0 else -1
 if HERO or r>7:disc(x,y,z,r*1.35,2,steel,12,.5)
 disc(x,y+3*s,z,r,5,m,6,1 if HERO else 0)
 if HERO:
  lathe((x,y+s*5.45,z),(0,s,0),[(0,r*.52),(.75,r*.46),(.75,r*.68),(0,r*.74)],m,12,True)
 if HERO or r>=6:disc(x,y+5.54*s,z,r*.49,.15,dark,6)
def txt(string,p,U,W,width,height,m,slant=.12):
 u=V(U).normalized();w=V(W).normalized()
 d=bpy.data.curves.new('Print','FONT');d.body=string;d.font=font;d.align_x='CENTER';d.align_y='CENTER';d.resolution_u=7 if HERO else 2;d.shear=slant
 ob=bpy.data.objects.new('Print',d);C.objects.link(ob)
 ev=ob.evaluated_get(bpy.context.evaluated_depsgraph_get());me=ev.to_mesh();me.calc_loop_triangles()
 v=[a.co for a in me.vertices]
 if v:
  l=min(a.x for a in v);r=max(a.x for a in v);b=min(a.y for a in v);t=max(a.y for a in v)
  mesh([V(p)+u*((a.x-(l+r)/2)*width/(r-l))+w*((a.y-(b+t)/2)*height/(t-b)) for a in v],[tuple(f.vertices) for f in me.loop_triangles],m)
 ev.to_mesh_clear();bpy.data.objects.remove(ob,do_unlink=True);bpy.data.curves.remove(d)
def sideprint(string,x,y,z,width,height,m,angle=0,slant=.16):
 a=radians(angle);s=1 if y<0 else -1
 txt(string,(x,y,z),(s*cos(a),0,s*sin(a)),(-sin(a),0,cos(a)),width,height,m,slant)
def loft(rows,m,smooth=True):
 rings=[]
 for x,z,w,h,*extra in rows:
  k=extra[0] if extra else 0
  rings.append([(x,w*u,z+h*v+k*abs(u)) for u,v in [(-1,0),(-.95,.32),(-.76,.46),(-.45,.50),(0,.525),(.45,.5),(.76,.46),(.95,.32),(1,0),(.94,-.32),(.68,-.46),(0,-.5),(-.68,-.46),(-.94,-.32)]])
 joinrings(rings,m,smooth=smooth)
def wrap_label(caption,center,radius,length,height,colour):
 # Conform lettering to the curved crossbar pad.
 vs,fs,ss,uv=B[colour]
 before=len(vs);fi=len(fs)
 txt(caption,(0,0,0),(0,-1,0),(1,0,0),length,height,colour,.22)
 source=[[V(vs[i]) for i in f] for f in fs[fi:]]
 del vs[before:];del fs[fi:];del ss[fi:];del uv[before:]
 # Clip triangular font outlines at regular intervals before wrapping. Merely
 # moving the corners would bury the middle of the larger triangles in foam.
 def clip(poly,limit,d):
  result=[]
  for a,b in zip(poly,poly[1:]+poly[:1]):
   if (a.x-limit)*d>=0:result.append(a)
   if (a.x-limit)*(b.x-limit)<0:result.append(a.lerp(b,(limit-a.x)/(b.x-a.x)))
  return result
 for face in source:
  steps=9 if HERO else 5
  def project(q):
   phi=q.x/radius-.605
   return V(center)+V((radius*sin(phi),q.y,radius*cos(phi)))
  for k in range(steps):
   strip=clip(clip(face,(k/steps-.51)*height,1),((k+1)/steps-.51)*height if k<steps-1 else height,-1)
   if len(strip)<3:continue
   p=[project(q) for q in strip]
   if sum((a-p[0]).cross(b-p[0]).length for a,b in zip(p[1:],p[2:]))<.04:continue
   mesh(p,[tuple(range(len(p)))],colour)
