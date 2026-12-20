"""Layered print drawings. Dimensions are millimetres on a side / plan projection."""
from artwork import *
from math import sin,cos,pi,radians
W='#fbfcff';S='#b7c1d3';B='#090b11';C='#1d222d';G='#49505f';A='#2c5cef'
D='#070f40';Y='#142cbb';U='#203deb';E='#4572ff';R='#ed0c21';H='#830219'
F='#ff4042';DARK='#292a31';K='#08090c';GLASS='#8093ae'
class Film:
 def __init__(self,bounds,scale,bg=B,mirror=False):
  self.x0,self.z0,self.x1,self.z1=bounds;self.s=scale
  self.im=Image.new('RGBA' if isinstance(bg,tuple) else 'RGB',(round((self.x1-self.x0)*scale),round((self.z1-self.z0)*scale)),bg)
  self.d=ImageDraw.Draw(self.im);self.mirror=mirror
 def p(self,x,z):
  return (round((self.x1-x if self.mirror else x-self.x0)*self.s),round((self.z1-z)*self.s))
 def shape(self,c,*p):
  self.d.polygon([self.p(x,z) for x,z in zip(*[iter(p)]*2)],c)
 def line(self,c,w,*p):
  self.d.line([self.p(x,z) for x,z in zip(*[iter(p)]*2)],c,max(1,round(w*self.s)),joint='curve')
 def dot(self,c,x,z,r):
  u,v=self.p(x,z);e=r*self.s;self.d.ellipse((u-e,v-e,u+e,v+e),c)
 def label(self,word,x,z,w,h,c=W,ang=0,shear=.24,font=FAT):
  a,b=self.p(x,z)
  letters(self.im,word,a,b,round(w*self.s),round(h*self.s),c,font,shear,(-1 if self.mirror else 1)*ang)
 def finish(self,name,down=1):
  save(self.im,name,1/down)
 def badge(self,x,z,d,fg=W,bg=B):
  self.dot(fg,x,z,d);self.dot(bg,x,z,d*.92)
  for i in range(3):
   a=2*pi/3*i;co=cos(a);si=sin(a)
   def p(u,v):return [x+d*(u*co-v*si),z+d*(u*si+v*co)]
   self.line(fg,d*.093,*p(0,-.8),*p(0,.39))
   for k in (-1,1):
    self.line(fg,d*.102,*p(0,.36),*p(k*.155,.54),*p(k*.155,.77))
   self.shape(fg,*p(-.086,-.71),*p(0,-.93),*p(.086,-.71))
 def race(self,seq,x,z,w,h,a=0,ink=K,bg=W,outline=None,edge=1.6,shear=.24):
  digits={'4':[[45,100,84,100,84,37,94,37,94,16,84,16,84,0,55,0,55,16,0,16,0,39],[27,37,55,71,55,37]],
   '2':[[0,86,14,100,79,100,92,86,92,57,79,44,30,34,30,23,92,23,92,0,0,0,0,45,12,55,63,66,63,78,30,78,30,69,0,69]],
   '9':[[0,86,15,100,78,100,92,86,92,14,78,0,4,0,4,22,63,22,63,38,12,38,0,51],[30,78,63,78,63,60,30,60]],
   '5':[[0,100,91,100,91,78,29,78,29,63,78,63,92,49,92,14,78,0,14,0,0,14,0,32,28,32,28,22,64,22,64,42,0,42]]}
  co=cos(radians(a));si=sin(radians(a));forms=[]
  for i,d in enumerate(seq):
   for j,pp in enumerate(digits[d]):
    pts=[]
    for u,v in zip(*[iter(pp)]*2):
     u=(u+(i-1)*98-46+shear*(v-50))*w/289*(-1 if self.mirror else 1);v=(v-50)*h/100
     pts.extend((x+u*co-v*si,z+v*co+u*si))
    forms.append((bg if j else ink,pts))
  if outline:
   for c,p in forms:self.line(outline,edge*2,*p,*p[:2])
  for c,p in forms:self.shape(c,*p)
def hardware():
 for m in ['yz','beta']:
  yz=m=='yz';accent=U if yz else R
  tr=(8,9,13,0)
  f=Film((0,0,140,42),10,tr)
  if yz:
   f.badge(18,21,14,W,B);f.label('YAMAHA',84,21,104,19,W,0,0)
  else:
   f.label('Beta',70,21,110,32,W,0,.37)
   f.line(R,2.1,13,5,121,5,134,16)
  f.finish(m+'_pad')
  f=Film((0,0,200,30),9,tr)
  if yz:
   f.shape('#ffdc14',6,15,22,28,34,28,34,2,22,2)
   f.dot(B,26,15,10.5);f.label('D',26,15,13,12,'#ffdc14',0,.1)
   f.label('DUNLOP',116,15,148,19,'#ffda14',0,.18)
  else:
   f.label('DIABLO',100,15,112,14,'#55565b',0,.25)
  f.finish(m+'_tyre')
  f=Film((0,0,320,155),10,B)
  if yz:
   f.shape(C,0,118,55,151,274,151,314,117,185,128)
   f.shape(G,0,145,176,145,107,153,314,153,272,155,0,155)
   f.shape(U,5,148,81,153,11,153)
   f.line(W,1,25,142,146,138,238,140,308,150)
   f.badge(77,106,11)
   f.label('DUNLOP',194,106,192,22,W,0,.18)
   f.line(G,1.3,44,88,228,88,316,106)
   f.shape(W,40,89,116,85,80,85)
   f.label('GYTR',278,81,39,9,W,0,.24)
   f.shape(C,0,62,70,53,191,4,80,0)
  else:
   f.shape(C,25,155,39,89,176,64,242,96,287,100,320,65,58,51)
   f.shape(R,34,137,38,133,250,138,299,147,180,142)
   f.shape(H,46,87,95,98,165,83,311,121,250,90,116,64)
   f.shape(S,47,98,201,97,128,95)
   f.shape(GLASS,53,116,217,115,262,123,137,122)
   f.shape(W,46,115,132,115,78,119,51,119)
   f.shape(R,76,108,151,112,169,121,240,136,135,118)
   f.shape(K,58,109,153,124,190,118,159,115)
   f.shape(W,99,124,204,121,252,131,271,131,227,119)
   f.shape(R,0,85,85,76,245,80,291,60,170,72)
   f.label('RACING',115,135,116,8,W,0,.29)
   f.label('MOTUL',211,85,71,10,W,2,.26)
  f.finish(m+'_guard',1.25)
  f=Film((0,0,190,47),9,tr)
  f.label('KYB',95,23,169,36,W,0,.28)
  f.label('KYB',95,23,154,31,'#df0920',0,.28)
  f.finish(m+'_kyb')
  f=Film((0,0,274,28),7,tr)
  f.label('KASHIMA COAT' if yz else 'FACTORY',137,13,238,15,W,0,.1)
  f.finish(m+'_forktext')
  f=Film((0,0,434,95),6,B if yz else '#c2c7ca')
  if yz:
   f.shape(Y,0,70,260,66,421,31,423,26,223,46)
   f.shape(B,0,76,183,82,386,45,418,34,307,45,205,60,90,62)
   f.shape(W,210,63,247,62,350,42)
   f.shape(U,25,10,306,25,277,3)
   f.shape(G,0,77,239,77,151,68,59,68)
   f.label('lets h i n e',148,45,124,25,W,-3,0,FONT)
   f.label('YAMALUBE',314,36,82,13,W,-4,.25)
   f.label('RACING',305,21,67,7,S,-4,.2)
  else:
   f.shape('#909399',0,36,225,65,341,59,212,51)
   f.shape(K,13,45,95,46,302,47,380,54,200,52)
   f.shape(R,7,48,60,54,168,53,125,49)
  f.finish(m+'_arm')
if __name__=='__main__':hardware()
