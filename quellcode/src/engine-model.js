// Werkbankmotor. Lokale Achsen: X Kurbelwelle, Y Hub, -Z Auslass.
// Die Maße von Kolben und Hub folgen der Motorvariante. Außenkonturen,
// Gussdetails und Befestigungen sind für das Spiel modelliert.
import * as T from 'three';
import {V,tau,group,mesh,box,cyl,disk,turn,torus,pipe,line,spiral,circle,oval,hull,fillet,
        plate,gear,batch,canvasMap,randomStream,finishes,standard} from './machine.js';
import {planOf} from './engine-plan.js';

const clamp=T.MathUtils.clamp;
function along(poly,n,phase=.5){
  const ds=poly.map(([x,y],i)=>{const [u,v]=poly[(i+1)%poly.length];return Math.hypot(u-x,v-y)});
  const length=ds.reduce((a,b)=>a+b,0);
  return Array.from({length:n},(_,i)=>{
    let d=length*(i+phase)/n,k=0;while(d>ds[k]){d-=ds[k];k++}
    const [x,y]=poly[k],[u,v]=poly[(k+1)%poly.length];
    return [x+(u-x)*d/ds[k],y+(v-y)*d/ds[k]];
  });
}
function stamp(g,x,y,z,w,h,write,side=1){
  const t=canvasMap(1024,256,write);
  if(!t)return;
  const mat=standard('#ffffff',.43,.32,{map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
  const o=mesh(g,new T.PlaneGeometry(w,h),mat,x,y,z);
  o.rotation.y=side*Math.PI/2;o.castShadow=false;return o;
}
function lettering(text,color,sub=''){
  return (g,w,h)=>{
    g.textAlign='center';g.fillStyle=color;
    g.font='italic 1000 193px "Barlow Condensed",Arial,sans-serif';
    g.fillText(text,w/2,sub?184:198,925);
    if(sub){g.font='bold 46px Arial';g.fillText(sub,w/2,244,785)}
  };
}

export function buildEngine(id){
  const plan=planOf(id),{kind,e}=plan,two=e.two,air=kind==='puch',dohc=kind==='yz450';
  const brand={beta2t:'Beta',beta4t:'Beta',big2t:'300',ktm500:'KTM',am6:'AM6',puch:'PUCH',yz450:'YAMAHA'}[kind];
  const m=finishes(kind),root=new T.Group(),P={},layers={},A={},joints=[],gaskets={};
  root.name=e.name;root.scale.setScalar(.001);
  const count=key=>plan.steps.find(s=>s.k===key)?.n||0;
  function part(key,dx=0,dy=0,dz=0,outer=false){
    const mount=layers[key]=group(root), o=P[key]=group(mount);
    mount.name=key+' • Führung';mount.userData={offset:V(dx,dy,dz),outer};
    o.name=key;return o;
  }
  function anchor(k,g,x,y,z,dx,dy,dz,opts={}){
    (A[k] ||= []).push({parent:g,pos:V(x,y,z),dir:V(dx,dy,dz).normalize(),...opts});
  }
  const r=e.stroke/2,R=e.bore/2,k=clamp(.65+e.bore/152,.88,1.3);
  const L=e.stroke*(two?1.86:1.75),rw=1.48*r+7,C=rw+12*k;
  const G=(air?33:two?42:51)*k,Z=Math.max(C*.62+G*.80,rw+G*.42+7),gy=air?-5:-9*k;
  const W=(air?35:two?46:50)*k,X=W+5*k,half=R+(air?8:16)*k;
  const crown=R*(two?.64:.48),yd=.75*C,yt=L+r+crown+1.25;
  const yh=yt+(air?23*k:two?27*k:53*k);
  const dx=1.22*G;
  const logo=(key,x,y,z,w,h,label,side=1)=>stamp(P[key],x,y,z,w,h,label,side);
  function seal(g,key,a,outline,at,holes,metal=false){
    const old=(metal?m.copper:m.paper).clone();
    const o=plate(g,old,a,outline,at-.48,at+.48,holes,.025);
    o.userData.keep=true;o.userData.gasket=key;o.name='Dichtung · '+key;
    gaskets[key]={o,metal,old,fresh:metal?m.gold:m.gasket};
    return o;
  }
  function bearing(g,x,y,z,rad,width,inside){
    disk(g,m.dark,'x',x,y,z,rad+1.4,width*.78,.4,inside);
    disk(g,m.cut,'x',x,y,z,rad,width,.4,rad-2);
    disk(g,m.light,'x',x,y,z,inside+2.4,width+.5,.4,inside);
    const count=Math.floor(tau*(rad+inside)/2/(rad-inside-2));
    for(const [a,b] of circle(z,y,(rad+inside)/2,count)){
      mesh(g,new T.SphereGeometry((rad-inside)*.298,10,8),m.chrome,x+Math.sign(x)*width*.36,b,a);
    }
    torus(g,m.titan,'x',x+Math.sign(x)*width*.5,y,z,(rad+inside)/2,.64);
  }
  function rib(g,x,y,z,n,len,h=2){
    for(let i=0;i<n;i++){
      const a=i*tau/n,rad=len*.78;
      box(g,m.case,x,y+Math.sin(a)*rad,z+Math.cos(a)*rad,4,h,len*.42,.65).rotation.x=-a;
    }
  }

  // Getriebegehäuse: zwei Hälften mit eingefrästen Sitzflächen, Lager, Wellen,
  // Passhülsen und befestigtem Gehäusedichtring.
  const caseL=part('caseL',-dx*.42,0,0,true),caseR=part('caseR',dx*.76,0,0,true);
  const start=-C-5,back=Z+G*1.52;
  const profile=fillet([
    [start,-C*.25],[start,C*.48],[-half,yd-4],[-half,yd-1],[half,yd-1],
    [half+13,yd-9],[Z,gy+G+7],[Z+G*.81,gy+G*.8+6],[back-2,gy+G*.42],
    [back,gy-G*.32],[back-11,gy-G*.52],[Z+G*.78,gy-G*.75],
    [Z+G*.24,gy-G-9],[Z-G*.51,gy-G-7],[-C*.62,-C-3],[-C*.91,-C*.66]
  ],9*k);
  const seat=rw+2,gearWell=G*.80,sideHole=circle(Z+G*.39,gy,gearWell,48);
  const caseBolts=along(profile,count('gehaeuse'),.2);
  for(const s of [-1,1]){
    const g=s>0?caseR:caseL;
    // Kurbelkammer mit offener Oberseite. Die Außenwände tragen die Lager.
    const neck=Math.min(seat*.88,Math.max(R*.83,Math.sqrt(Math.max(0,seat*seat-(yd-5)**2)))), y0=Math.sqrt(seat*seat-neck*neck);
    const open=profile.filter(([z,y])=>!(Math.abs(z)<neck&&y>y0-1));
    const i=open.findIndex(([z,y])=>z>0 && y>0);
    const aa=Math.acos(neck/seat);
    const throat=Array.from({length:53},(_,t)=>{
      const a=Math.PI-aa+(Math.PI+2*aa)*t/52;return [seat*Math.cos(a),seat*Math.sin(a)];
    });
    const good=y0<yd-4;
    if(good&&i>=0)open.splice(i,0,[-neck,yd-1],...throat,[neck,yd-1]);
    plate(g,m.case,'x',good?open:profile,s*.58,s*W*.69,[sideHole],.67);
    plate(g,m.cast,'x',profile,s*W*.68,s*W,[circle(0,0,15*k),circle(Z,gy,12*k)],.97);
    plate(g,m.cut,'x',profile,s*(W-.15),s*(W+1.1),[circle(0,0,15*k),circle(Z,gy,12*k)],.18);
    // Auflager der Schwingenachse und zwei rahmenseitige Laschen.
    for(const [z,y,a] of [[back-4,gy+G*.36,11],[-C*.96,-C*.48,9],[Z*.62,gy-G-8,8]]){
      const holes=[circle(z,y,a*.61*k)];
      plate(g,m.cast,'x',hull([...circle(z,y,a*k+3),...circle(z*.87,y*.75,7*k)]),s*W*.46,s*(W+3),holes,.85);
      disk(g,m.titan,'x',s*(W+3.45),y,z,a*k+1,1.6,.33,a*k*.61,30);
      cyl(g,m.inside,'x',s*W*.68,y,z,a*.6*k,1);
    }
    // Verstärkungsrippen im vorderen Guss sowie sichtbare Gussnaht
    for(const a of [-.7,-.34,.04,.42]){
      const y=C*Math.sin(a),z=-C-3+Math.max(0,-a-.25)*13;
      line(g,m.steel,[s*W*.09,y*.56,start-1],[s*W*.93,y,z],1.86*k);
    }
    for(const [z,y] of caseBolts){
      disk(g,m.cast,'x',s*(W*.55+1.6*k),y,z,7.2*k,W*.94+3.3*k,1,3.55*k,20);
      disk(g,m.inside,'x',s*(W+1.1*k),y,z,3.45*k,1.1);
      if(s>0)anchor('gehaeuse',g,s*(W*1.02+3.26*k),y,z,1,0,0,{length:W*1.67});
    }
    bearing(g,s*(W+2),0,0,16.3*k,7*k,8.1*k);
    bearing(g,s*(W+1),gy,Z,13.3*k,7*k,6.1*k);
    rib(g,s*(W+1),0,0,9,C*.96,3);
    for(const side of [-1,1]){
      const z=side*half*.91;
      box(g,m.cast,s*W*.7,yd-6,z,W*.48,12,14,2);
    }
  }
  // Im Leerlauf folgen die Losräder der Eingangswelle, mit umgekehrter
  // Drehrichtung und ihrer jeweiligen Zähnezahl.
  const teeth=[],drive=group(caseL,0,gy+G*.27,Z+G*.37);
  for(let i=0;i<(air?1:4);i++){
    const x=(i-1.6)*11*k,n=16+i*2,N=37-n,rr=G*.61*n/37,sec=.61*G-rr;
    const driven=group(caseL,0,gy-G*.34,Z+G*.37);
    gear(drive,i%2?m.steel:m.titan,x,0,0,rr,8*k,n,4.6);
    gear(driven,i%2?m.titan:m.steel,x,0,0,sec,8*k,N,4.6);
    teeth.push({driven,ratio:n/N,phase:(i%2?.25:-.25)*tau/N});
  }
  for(const y of [gy+G*.27,gy-G*.34])disk(caseL,m.steel,'x',0,y,Z+G*.37,5.1,W*1.84);
  seal(caseL,'gehaeuse','x',profile,0,[sideHole,circle(0,0,seat*.87)]);
  disk(caseL,m.dark,'x',-W-9,gy,Z,17*k,12,1,6*k);
  disk(caseL,m.steel,'x',-W-17,gy,Z,10*k,28,.8,4*k);
  gear(caseL,m.titan,-W-18,gy,Z,24*k,6,14,10*k,6);
  disk(caseL,m.chrome,'x',-W-32,gy,Z,9*k,3,.8,4*k,6);

  // Kurbeltrieb mit axial versetzten Wangen, Exzenterzapfen, Anlaufscheiben
  // und gefrästem I-Profil am Pleuel. Gelenke bleiben einzeln beweglich.
  const crank=part('crank',0,0,0),rod=part('rod',0,0,0);
  const cheek=group(crank);
  const pin=R*.23+2.6,ck=pin*1.24,thick=W*.46;
  for(const s of [-1,1]){
    const x=s*W*.41,side=s>0?cheek:crank;
    disk(side,m.steel,'x',x,0,0,rw,thick,1.42,0,64);
    disk(side,m.titan,'x',x+s*thick/2,0,0,rw*.94,2,.5);
    for(const z of [-1,1]){
      disk(side,m.dark,'x',x+s*(thick/2+1),r*.69,z*rw*.54,rw*.19,2,.2);
      torus(side,m.cut,'x',x+s*(thick/2+2),r*.69,z*rw*.54,rw*.19,.68,26);
    }
    disk(side,m.cut,'x',x+s*thick/2,r,0,ck*1.2,3.8,.7);
    disk(side,m.titan,'x',s*W*.2,r,0,ck+5,2,.6,ck);
  }
  disk(crank,m.cut,'x',0,0,0,8*k,W*2+37*k,.7,2.1*k);
  const journal=disk(crank,m.chrome,'x',0,r,0,ck,W*1.19,1);journal.userData.keep=true;
  const eye=pin+4*k,big=ck+6*k;
  const beam=hull([...circle(0,-L/2,big),...circle(0,L/2,eye)]);
  plate(rod,m.titan,'x',beam,-5*k,5*k,[circle(0,L/2,pin+.5),circle(0,-L/2,ck+.4)],.7);
  for(const side of [-1,1]){
    const relief=fillet([[-big*.58,-L/2+big+3],[big*.58,-L/2+big+3],[eye*.6,L/2-eye-3],[-eye*.6,L/2-eye-3]],3);
    plate(rod,m.dark,'x',relief,side*5*k,side*(5*k+.6),[],.32);
    disk(rod,m.cut,'x',side*6*k,L/2,0,eye,5*k,.6,pin);
    disk(rod,m.gold,'x',side*7*k,L/2,0,pin+1,3.4*k,.25,pin-.65);
    disk(rod,m.steel,'x',side*6*k,-L/2,0,big,5*k,.6,ck);
  }

  const piston=part('piston',0,46*k,air?-21:0);
  const low=-R*(two?.85:.6),pR=R-.25;
  const skirt=turn(piston,m.cut,'y',0,0,0,[[pR-3,low],[pR-.9,low],[pR,low+1.1],
    [pR,crown-9],[pR-.42,crown-8.6],[pR-.42,crown-1],[pR-1,crown],[0,crown],
    [0,crown-3],[pR-3,crown-3],[pR-3,low]],68);
  skirt.userData.keep=true;
  const rings=[];
  for(let i=0;i<(two?2:3);i++){
    const y=crown-3-i*2.35;
    disk(piston,m.black,'y',0,y,0,pR-.02,1.86,.18,pR-1.6);
    const ring=disk(piston,i===2?m.titan:m.steel,'y',0,y+.12,0,R-.06,1.07,.15,pR-1.3);
    ring.userData.keep=true;rings.push(ring);
  }
  for(const s of [-1,1]){
    disk(piston,m.cut,'x',s*(R-2.85),0,0,pin+2,6,.45);
    disk(piston,m.dark,'x',s*(R+.16),0,0,pin,.7,.2);
    disk(piston,m.chrome,'x',s*(R+.51),0,0,pin-.57,.6,.15,pin*.63);
    anchor('clips',piston,s*(R+1.02),0,0,s,0,0,{radius:pin*.86,length:2.1});
    if(!two)for(const d of [-1,1]){
      const x=d*R*.43,z=s*R*.46;
      disk(piston,m.titan,'y',x,crown+.04,z,R*.274,.36,.15);
      torus(piston,m.cut,'y',x,crown+.12,z,R*.27,.26);
    }
  }
  disk(piston,m.steel,'x',0,0,0,pin-.8,2*pR,.7,pin*.62);
  for(let i=0;i<5;i++)torus(piston,m.light,'y',0,crown-.03,0,R*(.61+i*.067),.103);
  plate(piston,m.dark,'y',[[-.7,3],[.7,3],[.7,-2],[2,-1],[0,-5],[-2,-1],[-.7,-2]],crown+.04,crown+.26,[],0);
  const scarMat=standard('#594136',.66,.48);
  const scars=group(piston);const rand=randomStream(602);
  for(let i=0;i<34;i++){
    const a=rand()*.82-.41,h=(.36+.56*rand())*Math.abs(low);
    const mark=box(scars,rand()>.42?scarMat:m.oil,(pR+.05)*Math.sin(a),low+h*.56+1,-(pR+.05)*Math.cos(a),
      .18+rand()*.82,h,.15);mark.rotation.y=-a;
  }
  batch(scars);

  // Laufbuchse, Überströmer, Rippen, Stehbolzen und getrennte Dichtflächen.
  const cylG=part('cyl',0,132*k,0,true),head=part('head',0,225*k,0,true);
  const studs=count('kopf'),baseN=count('zylinder'),ringRadius=R+10*k;
  const topPts=circle(0,0,ringRadius,studs,studs===4||studs===6?Math.PI/studs:Math.PI*.2);
  if(kind==='ktm500')topPts.splice(0,5,[-half-6,0],...circle(0,0,ringRadius,4,Math.PI/4));
  const bases=circle(0,0,half*.99,baseN,Math.PI*.25);
  const hi=two?yt-4:yt-6;
  const cylPoly=hull([...circle(0,0,R+9*k,44),...topPts.flatMap(([x,z])=>circle(x,z,7.3*k,14))]);
  const footPoly=hull([...oval(0,0,half*1.96,half*1.95,9*k),...bases.flatMap(([x,z])=>circle(x,z,8*k,13))]);
  const topH=topPts.map(([x,z])=>circle(x,z,3.65*k,16)),baseH=bases.map(([x,z])=>circle(x,z,3.9*k,18));
  const linerMat=m.steel.clone();linerMat.side=T.DoubleSide;
  const liner=cyl(cylG,linerMat,'y',0,(yd+yt)*.5-2,0,R,yt-yd+3,64,R,true);liner.userData.keep=true;
  const barrel=circle(0,0,R+.8,64);
  plate(cylG,m.cast,'y',footPoly,yd+.6,yd+8,[barrel,...baseH],.68);
  plate(cylG,air?m.graphite:m.case,'y',cylPoly,yd+7,hi+1,[barrel,...topH],.65);
  plate(cylG,m.cut,'y',cylPoly,hi,yt-.54,[barrel,...topH],.36);
  disk(cylG,m.light,'y',0,yt-.79,0,R+4.1,1.4,.21,R+.04,64);
  torus(cylG,m.dark,'y',0,yt-.15,0,R+3,.44);
  seal(caseL,'zylinder','y',footPoly,yd,[circle(0,0,R+2),...baseH]);
  seal(cylG,'kopf','y',cylPoly,yt+.38,[barrel,...topH],true);
  for(const [x,z] of topPts){
    disk(cylG,m.alloy,'y',x,(yt+yd)/2,z,7.6*k,yt-yd-3,.9,3.5*k,24);
    if(two&&!baseN)disk(caseL,m.steel,'y',x,(yd+yh)/2+4,z,2.84*k,yh-yd+9,.7,0,18);
  }
  for(const [x,z] of bases){
    const y=yd+10;
    disk(cylG,m.alloy,'y',x,y-4,z,8*k,8,.6,3.9*k,24);
    anchor('zylinder',cylG,x,y,z,0,1,0,{length:8});
  }
  const fins=air?8:two?4:5;
  for(let i=0;i<fins;i++){
    const y=yd+11+(hi-yd-16)*i/(fins-1);
    const size=R*2+(air?54:two?26:24)*k;
    const q=1+(two?.102:.076)*Math.sin((.7+i)*Math.PI/(fins+.8));
    const poly=air?oval(0,0,size-3*Math.abs(3-i),size-6,7):cylPoly.map(([a,b])=>[a*q,b*q]);
    plate(cylG,air?m.graphite:m.alloy,'y',poly,y,y+(air?3:2.4),[barrel,...topH],.65);
    if(air)plate(cylG,m.steel,'y',poly,y+1.3,y+1.87,[barrel,...topH],.23);
  }
  for(const sign of [-1,1])for(const pos of [-.36,.3]){
    if(air)continue;
    const z=pos*R*1.72;
    const x=sign*(half-4*k);
    disk(cylG,m.cast,'y',x,(yt+yd)*.5,z,6*k,yt-yd-4,2,0,24);
    box(cylG,m.cast,x-sign*5,(yt+yd)*.5,z,12*k,yt-yd-14,11*k,1.5);
    disk(cylG,m.cut,'y',x,yt-6,z,6.6*k,4*k,.85);
    for(const y of [yt-11*k,yd+12*k])torus(cylG,m.steel,'y',x,y,z,6*k,.57);
  }
  const exhaust=two?cylG:head,ey=two?yd+(yt-yd)*.48:yt+(yh-yt)*.38;
  const port=R*(two?.6:.5),face=half+11*k,dir=dohc?1:-1;
  for(const s of [1,-1]){
    const q=s*dir, y=ey+(s===-1?6*k:0),z=q*face;
    const shape=hull([...circle(0,y,port+6*k,33),...[-1,1].flatMap(a=>circle((port+7)*a,y-a*4,5.6,13))]);
    const holes=[circle(0,y,port),...[-1,1].map(a=>circle((port+7)*a,y-a*4,2.9,12))];
    disk(exhaust,s===1?m.cast:m.black,'z',0,y,q*(R+13*k),port+5*k,27*k,2,port,37);
    plate(exhaust,m.cast,'z',shape,z-3,z+3,holes,.56);
    disk(exhaust,s===1?m.titan:m.black,'z',0,y,z,port+2.8,14,1,port);
    disk(exhaust,m.inside,'z',0,y,z-q*3,port,1,.21);
    torus(exhaust,s===1?m.copper:m.steel,'z',0,y,z+q*7,port+1,.78);
    for(const a of [-1,1])disk(exhaust,m.chrome,'z',(port+7)*a,y-a*4,z+q*2,2.4,19,.3,0,16);
  }
  if(!air){
    const cy=yd+(yt-yd)*.80;
    const w=half+4*k;
    for(const s of [-1,1]){
      const ch=two?cy:yt+(yh-yt)*.41;
      box(two?cylG:head,m.cast,s*(w-8*k),ch,0,19*k,15*k,36*k,2);
      stamp(two?cylG:head,s*(w+1.6*k),ch,0,32*k,11*k,lettering(Math.round(e.ccm)+' cc','#414449'),s);
      for(const q of [-1,1]){
        const x=s*(half-4),y=two?yt+10:yt+18*k,z=q*(R*.68);
        disk(head,m.alloy,'y',x,y,z,7*k,two?19:31*k,1.82);
        if(!two){
          box(head,m.cast,s*(half-1),y,z,11*k,33*k,9*k,1.6);
          disk(head,m.cut,'x',s*(half+4*k),y+5*k,z,6*k,5,.9);
          disk(head,m.dark,'x',s*(half+7*k),y+5*k,z,3.8*k,3,.6,1.79,6);
        }
      }
    }
    const bx=-half-4*k, by=yd+22*k;
    box(cylG,m.cast,bx+10,by,0,26,23*k,22*k,3);
    pipe(cylG,m.alloy,8*k,[[bx,by,0],[bx-13,by,0],[bx-21,by+9,0],[bx-21,by+22,-6]]);
    for(const y of [by+13,by+18])torus(cylG,m.steel,'y',bx-21,y,-4.5,8*k,.87);
    disk(cylG,m.black,'y',bx-21,by+22.5,-6,6*k,1);
  }
  if(count('pv')){
    const cap=part('pvcover',82*k,138*k,-4);
    const x=half+1,y=ey+4*k;
    const outline=fillet([[-21*k,y-13*k],[16*k,y-13*k],[23*k,y+3*k],[12*k,y+16*k],[-18*k,y+13*k]],4);
    plate(cylG,m.cast,'x',outline,x-14,x-1,[],1);
    plate(cylG,m.dark,'x',outline,x-1,x,[],.22);
    plate(cap,m.lid,'x',outline,x,x+6,[],1.05);
    disk(cap,m.paint,'x',x+6,y,0,10*k,4,1);
    disk(cap,m.accent,'x',x+8,y,0,7*k,1.2);
    disk(cap,m.dark,'x',x+9,y,0,4.4*k,3,.4,0,6);
    for(const v of [-1,1])anchor('pv',cap,x+6,y+v*5*k,v*14*k,1,0,0);
  }

  // Obere Baugruppen. Der Viertakter trägt Ventile und Lagerbrücke unter
  // einem separaten Deckel. Beim Zweitakter bleibt der Wassermantel sichtbar.
  const headPoly=two?cylPoly:hull([...oval(-5*k,0,2*half+15*k,2*half+3*k,14*k),...cylPoly]);
  const plugTop=two?yh+4:yh+28*k;
  const fire=7.6*k;
  plate(head,m.cut,'y',headPoly,yt+1,yt+6,[...topH,circle(0,0,R*.8)],.34);
  plate(head,m.alloy,'y',headPoly,yt+5,yh-7,[...topH,circle(0,0,fire)],1);
  if(two){
    if(air){
      for(let j=0;j<4;j++)plate(head,m.cast,'y',oval(0,0,R*2+46-j*2,R*2+43,6),
        yt+4+j*5.2,yt+6.6+j*5.2,[...topH,circle(0,0,fire)],.64);
      for(const s of [-1,1])for(let i=0;i<5;i++){
        box(head,m.alloy,s*(14+i*5.2),yh-2,0,2,18-i*1.35,R*2+33,1);
      }
    }
    const crownPoly=hull([...circle(0,0,R+6*k),...topPts.flatMap(([x,z])=>circle(x,z,7*k,16))]);
    plate(head,air?m.cast:m.cap,'y',crownPoly,yh-8,yh,[...topH,circle(0,0,fire)],1.42);
    disk(head,m.alloy,'y',0,yh-1,0,R*.84,8,2,fire,53);
    for(const [x,z] of topPts){
      disk(head,m.cast,'y',x,yh-5,z,8*k,13,1.15,3.8*k,24);
      disk(head,m.cut,'y',x,yh+1.4,z,7.3*k,1.65,.31,3.5*k);
      anchor('kopf',head,x,yh+2.25,z,0,1,0,{length:two&&baseN?28:8});
    }
    if(!air){
      const offset=R*.46;
      pipe(head,m.alloy,8*k,[[offset,yh-4,10],[offset,yh+4,18],[offset,yh+7,half-5],[offset,yh+7,half+8]]);
      for(const n of [0,6])torus(head,m.cut,'z',offset,yh+7,half+n,8*k,.93);
      disk(head,m.inside,'z',offset,yh+7,half+8.08,6.1*k,.24);
      disk(head,m.gold,'y',-R*.61,yh+1,0,5*k,12,1,0,6);
      disk(head,m.black,'y',-R*.61,yh+7,0,3.05*k,8,.6);
    }
  }else{
    const ch=24*k, cy=yh-2*k, ends=dohc?[-R*.59,R*.59]:[0];
    const vcover=part('vcover',0,386*k,0,true), valves=part('valves',116*k,212*k,0),
      bridge=part('bridge',0,331*k,0),cams=part('cams',0,283*k,0);
    const chain=part('chain',-dx*2.35,0,0,true),tens=part('tens',0,139*k,112*k);
    const vPoly=oval(-5*k,0,half*2+15*k,half*2+3*k,14*k);
    const valveLoop=oval(-3*k,0,2*half-6*k,half*2-12*k,9*k);
    plate(head,m.cast,'y',vPoly,yh-12,yh+2,[valveLoop],.8);
    plate(head,m.dark,'y',valveLoop,yh-7.5,yh-6.7,[circle(0,0,fire)],.14);
    for(const [x,z] of topPts){
      disk(head,m.alloy,'y',x,yh-6,z,7*k,11,.7,3.7*k,26);
      anchor('kopf',head,x,yh-.5,z,0,1,0,{length:yh-yt+9});
    }
    const cp=count('vdeckel')===2?[[-half+7*k,0],[half-8*k,0]]:circle(-3*k,0,half*1.02,4,Math.PI/4);
    seal(head,'vdeckel','y',vPoly,yh+2.48,[valveLoop]);
    plate(vcover,m.lid,'y',vPoly,yh+3,yh+9,[valveLoop],.84);
    plate(vcover,m.lid,'y',vPoly,yh+8,yh+ch-3,[circle(0,0,fire)],2.3);
    plate(vcover,kind==='ktm500'?m.cap:m.paint,'y',oval(-6*k,0,half*2+4*k,half*2-9*k,13*k),yh+ch-4,yh+ch,[circle(0,0,fire)],1.5);
    if(dohc)for(const z of ends){
      const o=cyl(vcover,m.paint,'x',-5*k,yh+ch-8*k,z,15*k,2*half+7*k,36);
      for(const s of [-1,1])disk(vcover,m.lid,'x',s*(half+4)*1.01-5*k,yh+ch-8*k,z,15*k,5*k,1.36);
    }
    for(let i=0;i<4;i++){
      const z=half*(i<2?-1:1)*(.44+.15*(i%2));
      box(vcover,m.cap,-5*k,yh+ch,z,half*1.66,3*k,2.4*k,1);
    }
    for(const [x,z] of cp){
      disk(vcover,m.black,'y',x,yh+ch,z,9*k,4,.9,3.7*k);
      disk(vcover,m.cut,'y',x,yh+ch+2,z,7*k,1,.32,3.4*k);
      anchor('vdeckel',vcover,x,yh+ch+2.5,z,0,1,0,{length:ch+6});
    }
    const valX=R*.46,valZ=R*.44;
    for(const s of [-1,1])for(const a of [-1,1]){
      const x=a*valX,z=s*valZ;
      const v=group(valves,x,yt+2.1,z);v.rotation.x=s*.147;
      const h=yh-yt-4.5;
      disk(v,s<0?m.titan:m.light,'y',0,0,0,R*(s<0?.29:.33),3,.71);
      cyl(v,m.chrome,'y',0,h*.5,0,2.51*k,h,18);
      disk(v,m.gold,'y',0,h-22,0,5*k,12);
      spiral(v,m.steel,0,h-22,0,R*.217,20,5,1.38);
      disk(v,m.cut,'y',0,h,0,R*.25,2.81,.4,2.3);
      disk(v,m.dark,'y',0,h+1.4,0,4.52*k,1.25);
      anchor('ventile',v,0,h+2,0,0,1,0,{length:3,radius:3});
      joints.push({v,y:v.position.y,s,rot:v.rotation.x});
    }
    for(const z of ends){
      const o=group(cams,0,cy+6*k,z);
      disk(o,m.steel,'x',-6*k,0,0,6.7*k,2*half+13*k,1,2.7*k);
      for(const s of [-1,1]){
        disk(o,m.chrome,'x',s*half*.57,0,0,9*k,10*k,.65);
        const x=s*half*.31;
        plate(o,m.titan,'x',hull([...circle(0,0,8*k),...circle(4*k,8*k,5*k)]),x-5*k,x+5*k,[],.87);
      }
      const xx=-X+1;
      gear(o,m.titan,xx,0,0,17*k,5*k,24,4*k,5);
      disk(o,m.chrome,'x',xx-5*k,0,0,7*k,6*k,.6,2.21*k,6);
      box(o,m.accent,xx-3*k,0,13*k,1.35*k,2.4*k,6*k,.45);
      joints.push({cam:o,offset:z>0?Math.PI*.67:0});
    }
    const rails=count('bruecke')===10?5:count('bruecke')/2;
    for(let i=0;i<rails;i++){
      const x=(i-(rails-1)/2)*(half*1.39/(rails-1));
      box(bridge,m.alloy,x,cy+12*k,0,9*k,9*k,half*1.38,1.7);
      for(const s of [-1,1]){
        const z=s*half*.67;
        disk(bridge,m.cut,'y',x,cy+9*k,z,6*k,16*k,1.1,3.1);
        anchor('bruecke',bridge,x,cy+17*k,z,0,1,0,{length:26});
      }
    }
    for(const side of [-1,1]){
      const p=[-X,cy+8*k,ends.at(side<0?0:-1)+side*17*k],q=[-X,0,side*12*k];
      line(chain,m.black,p,q,4,12);
      for(let j=0;j<33;j++){
        const a=j/32,y=p[1]*(1-a),z=p[2]*(1-a)+q[2]*a;
        box(chain,j%2?m.gold:m.titan,-X-2,y,z,4.6*k,7*k,6*k,.65);
        cyl(chain,m.cut,'x',-X-5*k,y,z,1.37*k,1.9*k,9);
      }
      anchor('kette',chain,-X-6*k,p[1]*.32,q[2]*.68+p[2]*.32,-1,0,0);
    }
    const tx=-.57*half,ty=yt-16*k;
    box(tens,m.cast,tx,ty,half,17*k,27*k,12*k,3);
    disk(tens,m.titan,'z',tx,ty,half+9*k,7*k,19*k,.8,0,6);
    for(let i=0;i<count('spanner');i++)anchor('spanner',tens,tx,ty+(i?10:-10)*k,half+6*k,0,0,1);
  }
  const plug=part('plug',0,two?315*k:467*k,0);
  plug.position.set(0,plugTop,0);
  disk(two?head:P.vcover,m.cut,'y',0,plugTop-2,0,11*k,5*k,.6,7.3*k);
  disk(two?head:P.vcover,m.inside,'y',0,plugTop-4,0,7.4*k,1);
  disk(plug,m.chrome,'y',0,-8,0,6.7,16,.55);
  spiral(plug,m.steel,0,-15,0,6.53,14,10,.51);
  disk(plug,m.copper,'y',0,1,0,9.1,1.62,.28);
  disk(plug,m.light,'y',0,4.1,0,9.3,5,.57);
  disk(plug,m.light,'y',0,10,0,10.05,8,.69,0,6);
  disk(plug,m.white,'y',0,24,0,5.25,24,.6);
  for(let i=0;i<5;i++)torus(plug,m.white,'y',0,24+i*2.35,0,5.07,1.16);
  for(let i=0;i<2;i++)torus(plug,m.blue,'y',0,17+i*2,0,5.22,.42);
  disk(plug,m.chrome,'y',0,39.6,0,3.4,10,.59);
  disk(plug,m.white,'y',0,-17,0,3.2,4);
  pipe(plug,m.titan,1,[[5,-16,0],[5,-20,0],[3,-21,0],[0,-21,0]]);
  anchor('kerze',layers.plug,0,plugTop,0,0,1,0,{self:plug,length:19,tip:15});

  // Kupplung und Primärtrieb. Lamellen und Korb bleiben als zwei separate
  // Arbeitsschritte zugänglich. Die E50 hat eine Fliehkraftkupplung.
  const primary=part('primary',dx*1.67,0,-12);
  const basket=air?null:part('basket',dx*2.15,0,0), clutch=part('clutch',dx*3.1,0,0);
  const px=X+8*k,ox=X+35*k;
  const primaryRadius=Z-G*.94;
  gear(primary,m.steel,px,0,0,primaryRadius,11*k,25,8*k,5);
  disk(primary,m.titan,'x',px+5,0,0,primaryRadius*.61,6,.58,8*k);
  disk(primary,m.gold,'x',px+7,0,0,13*k,3,.6,6*k);
  if(!air)anchor('primaer',primary,px+9,0,0,1,0,0,{length:8});
  const hub=basket||clutch;
  gear(hub,m.steel,px,gy,Z,Z-primaryRadius,11*k,55,7*k,10);
  disk(hub,m.titan,'x',px+5,gy,Z,G*.92,8*k,1.3,7*k);
  disk(hub,m.dark,'x',px+15*k,gy,Z,G*.49,18*k,1.2,6*k);
  for(const [z,y] of circle(Z,gy,G*.88,14)){
    const o=box(hub,m.cut,X+25*k,y,z,24*k,11*k,6*k,.8);
    o.rotation.x=-Math.atan2(y-gy,z-Z);
  }
  if(air){
    for(let i=0;i<3;i++){
      const a=i/3*tau;
      const shoe=group(clutch,0,gy,Z);shoe.rotation.x=a;
      const pad=[];
      for(let j=0;j<=16;j++){const h=j*.108;pad.push([Math.cos(h)*G*.81,Math.sin(h)*G*.81])}
      for(let j=16;j>=0;j--){const h=j*.108;pad.push([Math.cos(h)*G*.45,Math.sin(h)*G*.45])}
      plate(shoe,m.titan,'x',pad,X+15,X+36,[],.65);
      disk(shoe,m.cut,'x',X+36,G*.19,G*.6,4.2,3.8,.34,1.2);
      line(shoe,m.gold,[X+37,G*.18,G*.51],[X+37,G*.5,G*.19],1.3);
    }
    anchor('kupplung',clutch,ox,gy,Z,1,0,0);
  }else{
    for(let i=0;i<7;i++){
      const x=X+(16+i*2.55)*k;
      disk(clutch,m.gold,'x',x,gy,Z,G*.821,1.45*k,.22,G*.57,45);
      disk(clutch,m.cut,'x',x+k,gy,Z,G*.85,.79*k,.12,G*.65,45);
    }
    disk(clutch,m.steel,'x',ox,gy,Z,G*.77,4*k,1,G*.29);
    disk(clutch,m.cut,'x',ox+2,gy,Z,G*.38,6*k,.86,G*.27);
    disk(clutch,m.graphite,'x',ox+2,gy,Z,10*k,6*k,1.2);
    disk(clutch,m.light,'x',ox+5,gy,Z,6*k,4*k,.6,1.7);
    for(const [z,y] of circle(Z,gy,G*.546,count('kupplung'),Math.PI*.5)){
      disk(clutch,m.dark,'x',ox+2*k,y,z,8*k,3*k,.5);
      const spring=group(clutch,ox+3*k,y,z);spring.rotation.z=-Math.PI*.5;
      spiral(spring,m.titan,0,0,0,5.75*k,8*k,3.4,1.1*k);
      disk(clutch,m.cut,'x',ox+12*k,y,z,7*k,1.6*k,.47,2.7*k);
      anchor('kupplung',clutch,ox+13*k,y,z,1,0,0,{length:22*k});
    }
    anchor('korb',basket,X+25*k,gy,Z,1,0,0,{length:11});
  }
  // Lichtmaschine, Kupferwicklungen, Polrad mit OT-Markierung.
  const stator=part('stator',-dx*1.1,0,0),rotor=part('rotor',-dx*1.96,0,0);
  const rs=C*.71,rx=-X-25*k;
  disk(stator,m.cast,'x',-X-1,0,0,rs+6,3,.54,9*k);
  disk(stator,m.titan,'x',-X-4,0,0,rs*.51,7,.6,9*k);
  for(let i=0;i<(air?6:12);i++){
    const a=i*tau/(air?6:12),g=group(stator,-X-9*k,0,0);g.rotation.x=a;
    box(g,m.steel,0,0,rs*.66,11*k,7*k,rs*.47,1);
    box(g,m.dark,0,0,rs*.89,11*k,rs*.29,4*k,.8);
    for(let j=0;j<6;j++)torus(g,m.copper,'z',0,0,rs*(.47+j*.063),rs*.143,.86*k,19);
    batch(g);
  }
  for(const [z,y] of circle(0,0,rs+3,count('stator'),Math.PI/6)){
    disk(stator,m.cast,'x',-X-3,y,z,6*k,6,.57,2.6);
    anchor('stator',stator,-X-6,y,z,-1,0,0);
  }
  disk(rotor,m.titan,'x',rx,0,0,rs+5,10*k,.89,8*k);
  disk(rotor,m.steel,'x',rx+9*k,0,0,rs+5,16*k,1,rs+1.6);
  disk(rotor,m.cut,'x',rx-4*k,0,0,rs*.84,6*k,1.2,7*k);
  disk(rotor,m.gold,'x',rx-7*k,0,0,rs*.43,3*k,.46,7*k);
  for(const [z,y] of circle(0,0,rs*.66,6)){
    disk(rotor,m.inside,'x',rx-7*k,y,z,4.56*k,1,.26);
    torus(rotor,m.chrome,'x',rx-7*k-.37,y,z,4.4*k,.4,24);
  }
  box(rotor,m.accent,rx-5*k,rs+1,0,5*k,9*k,2.41*k,.45);
  anchor('polrad',rotor,rx-8.5*k,0,0,-1,0,0,{length:9});

  // Gussdeckel mit erhabener Dichtkante, umlaufenden Augen für jede
  // Befestigung, Inspektionsdeckel, Schauloch und Öleinfüllstutzen.
  for(const s of [-1,1]){
    const right=s>0, name=right?'coverR':'coverL',id=right?'kdeckel':'zdeckel';
    const g=part(name,right?dx*4.3:-dx*3.22,0,0,true),mat=m.lid;
    const cy=right?gy:0, cz=right?Z:0, rad=right?G+4:rs+8*k,depth=right?(air?46:58)*k:48*k;
    const x=s*(X+depth);
    const flange=right?hull([...circle(Z,gy,rad,56),...circle(0,0,primaryRadius+13*k,40)])
      :hull([...circle(0,0,rad,56),...circle(-rs*.41,rs*.7,15*k)]);
    const outline=along(flange,count(id),.58);
    const bosses=outline.flatMap(([z,y])=>circle(z,y,7.35*k,14));
    const rim=hull([...flange,...bosses]);
    const holes=outline.map(([z,y])=>circle(z,y,3.25*k,16));
    const centerHole=circle(cz,cy,rad-9*k,52);
    seal(right?caseR:caseL,id,'x',rim,s*(X-.41),[...holes,centerHole]);
    plate(g,m.graphite,'x',rim,s*X,s*(X+5*k),[...holes,centerHole],.67);
    plate(g,mat,'x',flange,s*(X+4*k),s*(X+depth*.46),[centerHole],1.68);
    const inner=rad-2.8*k;
    disk(g,mat,'x',s*(X+depth*.55),cy,cz,rad,depth*.67,2.8*k,inner,64);
    disk(g,mat,'x',x-s*depth*.14,cy,cz,rad-1.6*k,depth*.18,1.9*k,0,68);
    disk(g,m.black,'x',x-s*depth*.06,cy,cz,rad-3.4*k,3*k,.67);
    disk(g,m.paint,'x',x-s*1.8*k,cy,cz,rad-4*k,5*k,1.88*k,0,72);
    torus(g,m.steel,'x',x+s*.43*k,cy,cz,rad-7.5*k,.58*k,65);
    const end=s*(X+17*k);
    for(const [z,y] of outline){
      disk(g,mat,'x',s*(X+9*k),y,z,7.57*k,16*k,1,3.15*k,26);
      disk(g,m.cut,'x',end,y,z,5.9*k,1,.28,3.2*k,24);
      anchor(id,g,end+s*.52,y,z,s,0,0,{length:26*k});
    }
    if(right){
      for(const [z,y] of circle(cz,cy,rad-2*k,10)){
        const o=box(g,m.lid,X+depth*.5,y,z,depth*.79,5.6*k,9*k,1.6);
        o.rotation.x=-Math.atan2(y-cy,z-cz);
      }
      disk(g,mat,'x',s*(X+19*k),0,0,primaryRadius+8*k,19*k,3);
      disk(g,m.black,'x',X+29*k,-primaryRadius*.35,-primaryRadius*.21,11*k,5*k,.71);
      disk(g,m.gold,'x',X+32*k,-primaryRadius*.35,-primaryRadius*.21,8.7*k,2,.61);
      disk(g,m.oil,'x',X+33*k,-primaryRadius*.35,-primaryRadius*.21,7*k,2.1,.54);
      for(const [a,b] of circle(0,0,primaryRadius*.86,5)){
        disk(g,m.graphite,'x',X+26*k,b,a,4.7*k,7.6*k,1.26);
        disk(g,m.light,'x',X+30*k,b,a,3.4*k,1.8*k,.5,1.5,6);
      }
      for(let j=0;j<4;j++)box(g,mat,X+27*k,primaryRadius*.44+j*3*k,primaryRadius*.42,4,1.34*k,primaryRadius*1.4,.65);
      for(const [z,y] of circle(cz,cy,rad-11*k,6,Math.PI/6)){
        disk(g,m.dark,'x',x+1,y,z,3.9*k,1,.4);
        disk(g,m.steel,'x',x+1.88,y,z,3.2*k,1.06,.3,1.51*k,6);
      }
      const filler=group(g,X+15*k,cy+rad*.77,cz+rad*.6);filler.rotation.x=.45;
      disk(filler,m.lid,'y',0,0,0,10*k,16*k,1.5);
      disk(filler,m.black,'y',0,8*k,0,11*k,4*k);
      disk(filler,m.accent,'y',0,12*k,0,11.3*k,6.6*k,1.1,0,12);
      box(filler,m.accent,0,16*k,0,16*k,4.5*k,5*k,1.5);
      const txt=air?'E50':two?'2T  /  RACING':dohc?'DOHC  /  4V':'SOHC  /  4V';
      logo(name,x+1*k,cy,cz,rad*1.47,rad*.53,lettering(brand,'#dcdedf',txt));
    }else{
      disk(g,m.graphite,'x',x-1.88*k,0,0,14*k,7,.72);
      disk(g,m.dark,'x',x-5*k,0,0,11.83*k,4,.78,3.5*k,12);
      disk(g,m.black,'x',x-5*k,0,0,4.25*k,3,.21,0,6);
      logo(name,x-.96*k,rad*.47,0,rad*.97,rad*.33,lettering(brand,'#d0d2cf'),-1);
      pipe(g,m.seal,2.8*k,[[-X-5*k,rs*.65,rs*.69],[-X-8*k,rs+12*k,rs*.83],[-W,rs+26*k,rs*1.28],[-W+9,rs+29*k,rs*1.67]]);
      box(g,m.black,-W+10,rs+29*k,rs*1.68,12*k,9*k,14*k,2);
    }
  }

  // Montageposition und Animation teilen sich die gleiche Kinematik.
  // Im Schnitt zeigt das farbige Volumen den Raum über dem Kolbenboden.
  // Es folgt dem echten Hub. Keine starre Animation über dem Modell.
  const charge=mesh(root,new T.CylinderGeometry(R-.42,R-.42,1,48),
    new T.MeshBasicMaterial({transparent:true,opacity:.35,depthWrite:false,toneMapped:false}));
  charge.userData.noBounds=true;
  charge.visible=charge.castShadow=charge.receiveShadow=false;
  const intake=new T.Color('#4dcaff'),spark=new T.Color('#ffdfa0'),work=new T.Color('#ff7529'),spent=new T.Color('#bd9c8b');
  function setSection(on){cheek.visible=!on;charge.visible=on}
  const state={th:0},marks=new Set();
  for(const g of Object.values(P))batch(g);
  const pivot=(o,th)=>{
    if(!o)return;
    const c=Math.cos(th),s=Math.sin(th);
    o.position.set(0,gy*(1-c)+Z*s,Z*(1-c)-gy*s);
    o.rotation.x=th;
  };
  function setCrank(th){
    state.th=th;
    crank.rotation.x=rotor.rotation.x=primary.rotation.x=th;
    pivot(clutch,-th*25/55);pivot(basket,-th*25/55);
    const y=r*Math.cos(th),z=r*Math.sin(th),yp=y+Math.sqrt(L*L-z*z);
    rod.position.set(0,(yp+y)/2,z/2);rod.rotation.x=Math.atan2(-z,yp-y);
    piston.position.y=yp;
    drive.rotation.x=-th*25/55;
    for(const {driven,ratio,phase} of teeth)driven.rotation.x=phase-drive.rotation.x*ratio;
    const gap=Math.max(.5,yt-yp-crown);
    charge.scale.y=gap;charge.position.y=yt-gap*.5;
    const cycle=two?tau:2*tau,phase=((th%cycle)+cycle)%cycle/Math.PI;
    const burn=phase<1;
    charge.material.color.copy(burn?spark:!two&&phase<2?spent:intake);
    if(burn)charge.material.color.lerp(work,Math.min(1,phase*3));
    charge.material.opacity=burn?.21+.55*(1-phase):.15+.32*(1-gap/(e.stroke+2));
    for(const j of joints){
      if(j.cam){j.cam.rotation.x=th*.5+j.offset;continue}
      const lift=Math.max(0,Math.cos(th*.5-(j.s<0?2.45:3.88))-.57);
      j.v.position.y=j.y-19*lift;
    }
  }
  function damage(keys){
    marks.clear();keys.forEach(n=>marks.add(n));
    const has=key=>marks.has(key);
    scars.visible=has('kolben');
    rings.forEach(o=>o.material=has('ringe')?m.rust:m.steel);
    linerMat.color.set(has('zylinder')?'#8a644c':'#92969d');
    journal.material=has('kurbel')?m.blue:m.chrome;
    rod.rotation.z=has('kurbel')?.032:0;
    for(const j of joints)if(j.v){
      j.v.rotation.z=has(j.s===1?'einlass':'ventile')?.28:0;
    }
    if(P.chain)P.chain.traverse(o=>{
      if(!o.isMesh)return;
      o.userData.clean ||= o.material;
      o.material=has('kette')?m.rust:o.userData.clean;
    });
  }
  setCrank(two?0:1.55);damage([]);
  for(const s of plan.steps){
    if(!P[s.part] || (A[s.k]?.length||0)!==s.n)throw Error(kind+' / '+s.k+' / Befestigungen');
  }
  // Luftgekühlter E50 mit liegendem Zylinder.
  if(air)root.rotation.x=-1.24;
  root.updateMatrixWorld(true);
  return {root,plan,P,layers,A,damage,setCrank,setSection,state,gaskets,mats:m,
    dims:{k,W,R,r,L,yd,yt,yh,C,G,Z,gy,crown},brand};
}
