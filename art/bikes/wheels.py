"""Spoked 17-inch wheelset, cut tyre tread and floating brakes. Dimensions in mm."""
from workshop import *

writing=texture('Lip | '+MODEL.upper(),rimpaint,'rim_'+MODEL+'.png')
def tyre(front):
 x,z,r,w=(FX,FZ,300,60) if front else (RX,RZ,312,80)
 start('01 | '+('120-70 ZR17' if front else '160-60 ZR17')+' • radial',fw if front else rw,3)
 # The angular grid follows the sipes. A flat bottom and two shoulders cut
 # into the tread. The middle of the crown forms a continuous running strip.
 sectors=19 if front else 21
 strips=[0,.011,.021,.036,.049,.090,.16,.28,.40,.48,.52,.54,.56,.58,.67,.81,.92,.973,.983,.990] if HERO else [0,.03,.10,.39,.66,.94,.982]
 loops=len(strips)*sectors
 profile=[(.78,215),(.87,219),(.91,225),(.95,231),(.991,r-50),(1,r-43),(.993,r-38),(.957,r-31),(.904,r-25),(.851,r-20),(.75,r-14),(.636,r-9),(.495,r-5),(.34,r-2),(.215,r-.75),(.116,r-.19),(0,r)]
 if GAME:profile=profile[::2]
 for s in [-1,1]:
  grid=[]
  for j,(f,R) in enumerate(profile):
   row=[]
   u=1-f
   for i in range(sectors):
    for t in strips:
     radial=sqrt(max(0,1-(2*u-1)**2))
     turn=.09*u+.56*u**2
     fade=min(1,max(0,(.907-f)/.14),max(0,(f-.115)/.15))
     if t>.35 and t<.73:
      g=max(0,1-abs(t-.542)/.026)*max(0,min(1,(f-.56)*6))
     else:g=max(0,min(1,(.035-min(t,1-t))/.023))
     depth=(3.55 if front else 3.98)*g*fade
     ang=(i+t+turn+.255*s)*T/sectors
     rr=R-depth*(1-.52*f)
     row.append((x+cos(ang)*rr,s*(w*f-depth*f*.69),z+sin(ang)*rr))
   grid.append(row)
  # Uniform centre seam and bead. The two sides have staggered grooves.
  grid[-1]=[(x+cos((i+t+.65)*T/sectors)*r,0,z+sin((i+t+.65)*T/sectors)*r) for i in range(sectors) for t in strips]
  if s==1:
   # Rotate the indexing across the crown to connect nearest points.
   shift=len(strips)//4
   grid[-1]=grid[-1][shift:]+grid[-1][:shift]
  elif s==-1:
   shift=len(strips)//4
   grid[-1]=grid[-1][-shift:]+grid[-1][:-shift]
  joinrings(grid,rub,False,False,True)
  for R in [226,230,r-54]:
   D=w*(.908 if R==226 else .942 if R==230 else .986)
   lathe((x,0,z),(0,1,0),[(s*(D-.7),R-1),(s*(D+.4),R-.8),(s*(D+.7),R+.4),(s*(D-1),R+1.1)],rub,96 if HERO else 60,True)
  if HERO:
   for j in range(84):
    a=j*T/84
    rr=234
    p=V((x+rr*cos(a),s*w*.954,z+rr*sin(a)))
    d=V((cos(a),0,sin(a)))
    cyl(p-d,p+d*4,.44,tireink,6)
  def curved_label(label,ang,size,h,m,dst):
   # Each glyph tangent is perpendicular to the local tyre normal.
   for i,glyph in enumerate(label):
    a=ang+s*(i-(len(label)-1)*.5)*size/dst
    if glyph!=' ':
     width=size*(.35 if glyph in '1I' else .79)
     txt(glyph,(x+dst*cos(a),s*(w*.999+.57),z+dst*sin(a)),(-s*sin(a),0,s*cos(a)),(cos(a),0,sin(a)),width,h,m,.09)
  # Outward face, left and right wheels.
  curved_label('DUNLOP' if MODEL=='yz' else 'DIABLO',1.62,18 if MODEL=='yz' else 14,14 if MODEL=='yz' else 12,banana if MODEL=='yz' else tireink,r-43)
  curved_label('120/70 ZR17' if front else '160/60 ZR17',4.88,7,6,tireink,r-43)
 finish(0,merge=True)

def rotor(x,y,z,front):
 # Build full-depth holes in an annular grid. Adjacent boundaries are welded,
 # leaving only the real holes and the petal contour, including a cut back.
 s=1 if y>0 else -1
 R=160 if front else 110
 W=5 if front else 4
 base=R-(27 if front else 23)
 petals=10 if front else 8
 per=4 if front else 3
 count=petals*per
 N=16 if HERO else 8
 def edge(t,h):
  return base+(R-base-(.5-.5*cos(t*petals))*6.85)*h
 def pt(t,r,l):return V((x+r*cos(t),y+l*W/2,z+r*sin(t)))
 for j in range(count):
  for row in range(2):
   outer=[];inner=[]
   a=T*(j+.5)/count
   rad=2.72 if front else 2.45
   for k in range(N):
    phi=T*k/N+pi/4
    u=cos(phi);v=sin(phi);scale=max(abs(u),abs(v))
    angle=a+T/count*.5*u/scale
    h=(row+.5+v/scale*.5)/2
    rr=edge(a,(row+.5)/2)
    outer.append((angle,edge(angle,h)))
    inner.append((a+u*rad/rr,rr+v*rad))
   for side in (-1,1):
    ring1=[pt(a0,r0,side) for a0,r0 in outer]
    ring2=[pt(a0,r0,side) for a0,r0 in inner]
    joinrings([ring1,ring2],alu,False,False,False)
   joinrings([[pt(aa,rr,q) for aa,rr in inner] for q in (-1,1)],steel,False,False,True)
   for k in range(N):
    kk=(k+1)%N
    if (row==1 and k<N//4) or (row==0 and N//2<=k<3*N//4):
     mesh([pt(*outer[i],q) for i,q in [(k,-1),(kk,-1),(kk,1),(k,1)]],[(0,1,2,3)],steel)
 mat=gun if front else steel
 ring(x,y,z,base+1,W-1,8,mat,84)
 ring(x,y,z,53,W,12,mat,52)
 for i in range(petals):
  a=T*i/petals
  def fan(rad,t):return (x+cos(a+t)*rad,z+sin(a+t)*rad)
  panel([fan(rr,t) for rr,t in [(47,-.22),(base-3,-.05),(base,.08),(base*.74,.035),(51,.28)]],y,W-1,mat)
  if front:
   bx,bz=fan(base-3,0)
   disc(bx,y,bz,8.35,6.3,gun,14,.72)
   ring(bx,y+3.1*s,bz,7.23,1.4,2.38,bronze,14)
   disc(bx,y+3.7*s,bz,3.8,.72,ink,12)
 for j in range(6):
  a=T*j/6
  bolt(x+47*cos(a),y+s*3,z+47*sin(a),4.6)
def sprocket(x,z):
 y=CHAIN_Y
 ring(x,y,z,100.95,5.6,11,steel,88)
 ring(x,y,z,97,5.85,4,pin,96)
 ring(x,y,z,54,6.5,15,gun)
 for k in range(42):
  a=DRIVE.ra+(k+.5)*T/42
  panel([(x+r*cos(t+a),z+r*sin(t+a)) for t,r in [(-.052,100),(-.027,103.3),(-.022,108),(-.012,111.7),(.012,111.7),(.022,108),(.027,103.3),(.052,100)]],y,5,steel)
 for i in range(6):
  a=T*i/6
  for s in (-1,1):
   panel([(x+r*cos(a+t*s),z+r*sin(a+t*s)) for r,t in [(43,-.21),(50,.08),(93,.376),(95,.24)]],y,6,gun)
  bolt(x+48*cos(a),y+4,z+48*sin(a),6)
def wheel(front):
 tyre(front)
 parent=fw if front else rw
 x,z=(FX,FZ) if front else (RX,RZ)
 w=47 if front else 64
 name='Front' if front else 'Rear'
 start('01 | '+name+' • 17 inch stepped rim',parent,3)
 rimcolour=rimpaint if MODEL=='ktm' else rim
 well=plum if MODEL=='ktm' else rim
 # Drop-centre with external bead seat, safety shoulders and curved flange.
 cross=[(0,191),(10,192),(16,196),(21,202),(w-9,206),(w-6,205),(w-3,201),(w-.6,201),(w+1,202),(w+2,205),(w+2,216),(w+1.6,218.8),(w-.3,220),(w-3,219),(w-4,216),(w-4,211),(w-21,211),(10,204),(0,203)]
 lathe((x,0,z),(0,1,0),cross+[(-y,r) for y,r in cross[-2:0:-1]],rimcolour,112 if HERO else 72,True)
 ring(x,0,z,193,21,2.5,well,96)
 for s in (-1,1):
  ring(x,s*(w+1.62),z,218,1.5,2.2,rimpaint if MODEL=='ktm' else gun,88)
  if MODEL!='ktm':
   # Contrasting colour sectors like the reference split rims.
   for a in ((.05,pi+.035) if MODEL=='beta' else (.04,pi+.04)):
    span=(1.64 if MODEL=='beta' else 2.37)
    vv=[]
    for j in range(41):
     t=a+span*j/40
     for r in (202,217):vv.append((x+r*cos(t),s*(w+2.48),z+r*sin(t)))
    mesh(vv,[(j,j+2,j+3,j+1) for j in range(0,80,2)],rimpaint)
  for angle in (.23,pi+.23):
   vv=[];uv=[]
   for j in range(29):
    t=j/28;theta=angle+s*(t-.5)*.735
    for radius,q in [(205,0),(216,1)]:
     vv.append((x+radius*cos(theta),s*(w+2.85),z+radius*sin(theta)))
     uv.append((t,q))
   mesh(vv,[(j,j+1,j+3,j+2) for j in range(0,len(vv)-2,2)],writing,False,uv)
 # A valve body, retaining nut, stem and eccentric cap
 a=2.45;v=V((cos(a),0,sin(a)));p=V((x,0,z))+v*192
 for low,high,r,m,n in [(0,6,6,steel,6),(6,19,3.6,chrome,10),(19,26,4.6,black,8)]:
  cyl(p-low*v,p-high*v,r,m,n,bev=.65)
 finish(0)
 start('01 | '+name+' • forged hub and bearings',parent,3)
 lathe((x,0,z),(0,1,0),[(-53,25),(-51,33),(-44,36),(-42,45),(-37,46),(-32,42),(-29,30),(-24,27),(-10,25),(10,25),(24,27),(29,30),(32,42),(37,46),(42,45),(44,36),(51,33),(53,25)],rimpaint,44)
 for s in [-1,1]:
  disc(x,s*53,z,23,9,steel,24,1.2)
  ring(x,s*58,z,20,3.2,5,chrome,28)
  ring(x,s*58.5,z,16,3,3,black,28)
  disc(x,s*69,z,14,21,alu,24,1.1)
  brake=(front and s>0) or not front
  if brake:
   loc=(68 if front else (CHAIN_Y if s>0 else 76))
   for k in range(6):
    a=T*k/6;h=x+47*cos(a);j=z+47*sin(a)
    cyl((x+35*cos(a),s*36,z+35*sin(a)),(h,s*(loc-7),j),9.5,rimpaint,12,8.1,1.2)
    disc(h,s*(loc-5),j,9,5,alu,12,.9)
 finish(0)
 start('01 | '+name+' • 36 crossed spokes and nipples',parent,3)
 for s in (-1,1):
  for j in range(18):
   lean=1 if j%2 else -1
   u=T*(j+(0 if s==1 else .5))/18
   t=u+lean*T*2/18
   h=V((x+41*cos(t),s*(37+lean*3.1),z+41*sin(t)))
   p=V((x+193*cos(u),s*6,z+193*sin(u)))
   d=(p-h).normalized()
   cyl(h,p-10*d,1.62,chrome if MODEL=='beta' or j%3==0 else dark,8 if HERO else 5)
   cyl(p-15*d,p,2.94,chrome if MODEL!='yz' else alloy,6,3.4,.51)
   if HERO:cyl(p-6*d,p+1*d,4.2,steel,8,bev=.55)
   if HERO:
    cyl(h-V((0,5*s,0)),h+V((0,5*s,0)),2.35,chrome,8,bev=.6)
    cyl(h,h+9*d,2.12,steel,8,1.73,.4)
 finish(0)
 start('01 | '+name+' • '+('320 mm floating' if front else '220 mm wave'),parent,3)
 rotor(x,68 if front else -76,z,front)
 finish(.16,merge=True)
 if not front:
  start('01 | 42T • rear sprocket',rw,6)
  sprocket(x,z)
  finish(.35)
 caliper(front)
def caliper(front):
 x,z=(FX,FZ) if front else (RX,RZ)
 s=1 if front else -1
 a=2.81 if front else .86
 r=147 if front else 100
 y=68 if front else -76
 start('02 | '+('Front four-piston' if front else 'Rear two-piston')+' • hydraulic brake',steer if front else arm,3,'fork' if front else 'swing')
 def local(u,t):
  return x+(r+u)*cos(a)-t*sin(a),z+(r+u)*sin(a)+t*cos(a)
 def bolt_at(u,t,Y,R):bolt(local(u,t)[0],Y,local(u,t)[1],R)
 side=102 if front else 112
 panel([local(i,j) for i,j in [(-r,9),(-r+8,-14),(-41,-21),(-16,-42),(-6,-33),(-22,3),(-7,35),(-15,42),(-39,18),(-r+12,17)]],side*s,10,gun)
 for j in [-1,1]:
  xc,zc=local(-13,j*35)
  disc(xc,s*96,zc,8.5,23,gun,14,.9)
  bolt(xc,s*107,zc,5.3)
 for k in (-1,1):
  Y=y+k*11
  panel([local(i,j) for i,j in [(-15,-38),(-8,-48),(18,-45),(27,-29),(27,27),(18,43),(-10,44),(-17,32)]],Y,12,cast)
  panel([local(i,j) for i,j in [(-11,-37),(11,-35),(10,35),(-11,37)]],y+k*4,2.2,ball)
 for j in (-28,23):
  xx,zz=local(22,j)
  disc(xx,y,zz,10.5,36,cast,16,2)
  xx,zz=local(3,j*.68)
  disc(xx,y+s*18,zz,15,9,cast,18,2)
  disc(xx,y+s*21,zz,10,6,gun,14,1)
  bolt_at(4,j*.7,y+s*25,4)
  bolt_at(19,j,y+s*19,4)
 xx,zz=local(4,0)
 panel([local(i,j) for i,j in [(-3,-25),(-3,25),(11,25),(11,-25)]],y+23*s,5,alu)
 sideprint('brembo',xx,y+s*27,zz,45,9,red,math.degrees(a)-90,.04)
 xx,zz=local(20,-32)
 disc(xx,y+s*22,zz,7,15,bronze,12,1)
 bolt(xx,y+s*31,zz,5.5)
 if front:
  p=V((xx,y+s*24,zz));q=V((640+X_OFFSET,92,477))
  cyl(p,p+V((5,0,13)),6.4,alu,8,bev=1)
  if GAME:
   finish(.65)
   start('02 | Flexible line',steer,3,'fork')
  tube([p,p+V((8,0,20)),q,(614+X_OFFSET,83,584),(541,85,781),(505,113,1027),(510,93,1122),(477,44,1170),(395,-172,1187),(341,-229,1171)],4.36,braid)
 else:
  tube([(xx,y+s*24,zz),(-630,-110,419),(-590,-119,383),(-405,-128,409),(-265,-132,436),(-172,-123,439),(-134,-117,450)],4,braid)
  for xx in (-535,-337,-235):box((xx,-124,380+(xx+590)*.16),(17,19,15),black,3)
 finish(.65)
 start('02 | Axle • bobbins '+('front' if front else 'rear'),steer if front else arm,3,'fork' if front else 'swing')
 for s in (-1,1):
  t=126 if front else (168 if s>0 else 143)
  for y1,y2,r1,r2,m in [(0,t,12,12,alu),(t,t+6,21,21,gun),(t+5,t+10,19,19,rimpaint),(t+10,t+27,21,18,black),(t+27,t+29,11,11,dark)]:
   cyl((x,s*y1,z),(x,s*y2,z),r1,m,20,r2,1.3)
  bolt(x,(t+29)*s,z,7)
 finish(0)
