"""Parametric print sheets for the hard-surface models. Run with Python + Pillow."""
from PIL import Image,ImageFont,ImageDraw
from pathlib import Path
import math
out=Path(__file__).parent/'textures'
out.mkdir(exist_ok=True)
FONT='C:/Windows/Fonts/arialbd.ttf'
FAT='C:/Windows/Fonts/ariblk.ttf'
def letters(im,word,x,y,w,h,fill,font=FAT,skew=.22,tilt=0):
 f=ImageFont.truetype(font if Path(font).exists() else FONT,220)
 a,b,c,d=f.getbbox(word)
 mask=Image.new('L',(c-a,d-b))
 ImageDraw.Draw(mask).text((-a,-b),word,font=f,fill=255)
 mask=mask.resize((round(w-abs(skew*h)),h),Image.Resampling.LANCZOS)
 mask=mask.transform((w,h),Image.Transform.AFFINE,(1,skew,-max(0,skew*h),0,1,0),Image.Resampling.BICUBIC)
 if tilt:mask=mask.rotate(tilt,Image.Resampling.BICUBIC,expand=True)
 im.paste(fill,(round(x-mask.width/2),round(y-mask.height/2),round(x-mask.width/2)+mask.width,round(y-mask.height/2)+mask.height),mask)
def save(im,n,scale=1):
 if scale!=1:im=im.resize((int(im.width*scale),int(im.height*scale)),Image.Resampling.LANCZOS)
 im.save(out/(n+'.png'),optimize=True)

org='#ff5004';blk='#101117';shadow='#393b40';grey='#94989f';bone='#e8e9e9';ice='#fafbfd'
# Each graphic is in panel millimetres. Mapping the polygon coordinates directly
# maintains the same proportions on both sides, including the lettering.
def shroud(rear,left):
 bounds=(-900,550,-140,1020) if rear else (-250,718,520,940)
 xmin,zmin,xmax,zmax=bounds
 im=Image.new('RGB',(4096,2560 if rear else 1280),org)
 g=ImageDraw.Draw(im)
 def uv(x,z):
  return (round((x-xmin)/(xmax-xmin)*im.width),round((zmax-z)/(zmax-zmin)*im.height))
 def poly(col,*v):g.polygon([uv(x,z) for x,z in zip(v[::2],v[1::2])],fill=col)
 def word(st,x,z,w,h,col,ang=0):
  a,b=uv(x,z)
  letters(im,st,a,b,round(w*im.width/(xmax-xmin)),round(h*im.height/(zmax-zmin)),col,tilt=ang)
 if rear:
  poly(blk,-905,1023,-770,978,-543,868,-300,822,-595,789,-676,839)
  poly(grey,-905,1012,-702,916,-443,839,-490,865,-712,955)
  poly('#d63900',-832,945,-547,763,-538,588,-672,675)
  poly(blk,-801,960,-534,801,-373,800,-451,753,-566,767,-609,811,-541,633,-664,702)
  poly(shadow,-604,804,-546,763,-548,674)
  poly('#ff7207',-878,1019,-582,910,-352,861,-424,825,-584,871)
  poly(bone,-856,1008,-584,881,-471,844,-624,878)
  poly(blk,-300,891,-193,862,-296,785,-415,758,-499,608,-486,723,-426,783)
  poly(shadow,-491,689,-404,772,-435,741)
  for j in range(13):
   x=-662+10*j;z=887-(j*3.1)
   poly(org,x,z,x+5,z+4,x-2,z+20,x-8,z+16)
  if left:im=im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
  def mirror(x):return xmax+xmin-x if left else x
  word('EXC',mirror(-555),821,131,39,ice,16 if left else -16)
  word('500',mirror(-453),789,56,20,ice,16 if left else -16)
  word('MOTOREX',mirror(-545),731,83,12,ice,-25 if left else 25)
 else:
  poly('#e64203',-263,842,18,852,253,920,522,729,337,728,97,777,-148,790)
  poly(blk,-249,855,-112,842,134,912,259,931,450,773,259,841,137,797,-65,778,-201,806)
  poly(shadow,-247,855,-77,848,112,890,309,884,457,766,202,842,38,800,-178,806)
  poly(grey,-211,852,-31,839,167,913,259,924,93,851,-61,812,-155,822)
  poly(org,-257,853,-60,816,147,919,171,923,83,868,-52,809)
  poly('#ff7808',-231,819,8,798,138,818,47,780,-100,787)
  poly(blk,-207,814,51,841,173,896,236,886,154,817,27,794,-106,788)
  poly(blk,208,925,285,926,503,737,251,810,355,809,276,858)
  poly(grey,293,878,352,839,444,772,389,806)
  poly(org,83,803,315,845,258,816,162,804)
  poly(blk,84,784,247,819,329,807,509,733,337,732)
  poly(shadow,281,777,335,793,463,749,353,752)
  poly(bone,299,766,387,771,450,746,362,752)
  for i in range(11):
   x=248+8*i;z=848-i*2.8
   poly(blk,x,z,x+4,z+1,x+20,z+16,x+12,z+14)
  if left:im=im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
  g=ImageDraw.Draw(im)
  # Angular continuous KTM lettering, three independent vector outlines.
  def badge(seq):
   ox=150 if left else 118
   ang=math.radians(-7 if left else 7)
   pts=[]
   for x,z in zip(seq[::2],seq[1::2]):
    u=(x-150)*.895+.31*(z-31);v=(z-31)*.92
    pts.extend([ox+u*math.cos(ang)-v*math.sin(ang),850+v*math.cos(ang)+u*math.sin(ang)])
   poly(ice,*pts)
  badge([0,0,0,62,28,62,28,40,58,62,98,62,53,31,96,0,56,0,28,22,28,0])
  badge([84,62,184,62,184,42,151,42,151,0,119,0,119,42,86,42])
  badge([161,0,161,39,189,39,189,62,222,62,242,31,264,62,300,62,300,0,269,0,269,32,248,0,231,0,209,32,209,0])
  word('RACING',83 if left else 208,816,83,10,org,-7 if left else 7)
 save(im,('tail' if rear else 'tank')+('_l' if left else '_r'),.625 if rear else .75)

if __name__=='__main__':
 for a in [False,True]:
  for b in [False,True]:shroud(a,b)
 im=Image.new('RGB',(3072,1408),'#10141f')
 d=ImageDraw.Draw(im)
 for k,c in [(4,'#e5e9f2'),(32,'#080c18'),(67,'#d1181f'),(110,'#ffec00'),(130,'#131019'),(146,'#ffda00')]:
  d.ellipse((k,k,3071-k,1407-k),fill=c)
 for x,y,w,h,c in [(1507,739,2220,600,'#340b0b'),(1544,702,2200,583,'#ffffff'),(1546,702,2140,551,'#100d15'),(1561,693,2047,477,'#ec1515')]:
  letters(im,'FMF',x,y,w,h,c,skew=.47)
 letters(im,'FACTORY 4.1 RCT',1536,1096,1160,91,blk,FONT,.26)
 letters(im,'FLYING MACHINE FACTORY',1552,316,1100,58,blk,FONT,.28)
 save(im,'fmf',.5)
 for key,color,label in [('ktm','#a629cf','EXCEL   TAKASAGO'),('yz','#173ce0','EXCEL   TAKASAGO'),('beta','#e51c29','SUPERMOTO    17"')]:
  im=Image.new('RGB',(4096,304),color)
  d=ImageDraw.Draw(im)
  for i in range(3):
   x=80+101*i
   for a in [x,3620+x]:
    d.polygon([(a,255),(a+63,255),(a+156,48),(a+92,48)],fill=ice)
  letters(im,label,2048,151,3070,165,ice,FAT,.27)
  save(im,'rim_'+key,.5)
 # Tiled 2x2 twill, with alternating light response along each fibre.
 im=Image.new('RGB',(256,256));pixels=im.load()
 for y in range(256):
  for x in range(256):
   i=x//32;j=y//32;alt=(i-j)%4<2
   a,b=(x,y) if alt else (y,x)
   value=(21 if alt else 13)+(39 if alt else 20)*math.sin(math.pi*(a%32)/32)+math.cos(a*2.35)*5+math.sin((b%32)*math.pi/32)*4
   k=round(value)
   pixels[x,y]=(k,k+2,k+6)
 save(im,'weave')
 print('Studio decal atlas complete')
