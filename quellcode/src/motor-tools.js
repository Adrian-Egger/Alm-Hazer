import {group,mesh,box,cyl,disk,torus,spiral,line,pipe,plate,oval,batch} from './machine.js';
import * as T from 'three';

export const sizes={'Nuss 8':4.62,'Nuss 10':5.77,'Nuss 12':6.93,'Nuss 13':7.5,'Nuss 14':8,'Nuss 17':9.8,
  'Nuss 19':11,'Nuss 22':12.7,'Nuss 27':15.59,'Inbus 4':4.4,'Inbus 5':5.2,'Inbus 6':6.2,'Schlitz':4,'Kerzenschlüssel':10};

// Schraube entlang +Y. Die Unterseite der Scheibe ist die Montagefläche.
export function fastener(m,kind,tool,len,radius){
  const g=new T.Group(),r=radius||sizes[tool]||4.65;
  if(kind==='clip'){
    torus(g,m.steel,'y',0,0,0,r,.63,38,5.51);
    for(const a of [0,5.51])disk(g,m.cut,'y',(r-1.6)*Math.cos(a),0,-(r-1.6)*Math.sin(a),1.43,1.3,.24,.63,12);
  }else if(kind==='spring'){
    disk(g,m.steel,'y',0,1.56,0,r,3.2,.43,1.7,10);
    box(g,m.inside,0,3.17,0,.51,.23,r*2);
  }else{
    const nut=kind==='nut',socket=tool.startsWith('Inbus')||tool.includes('schlitz')||tool==='Schlitz';
    disk(g,m.steel,'y',0,.47,0,r*1.27,1.18,.27,0,22);
    disk(g,m.light,'y',0,1.06,0,r*1.14,.79,.19,0,22);
    const top=1.34+r*.79;
    disk(g,m.light,'y',0,1.34+r*.4,0,r,r*.79,.58,0,socket?24:6);
    if(socket){
      if(tool.startsWith('Inbus')){
        disk(g,m.dark,'y',0,top,0,r*.56,.36,.15,0,6);
        disk(g,m.inside,'y',0,top+.19,0,r*.43,.22,.07,0,6);
      }else{
        box(g,m.inside,0,top+.02,0,1,.24,1.5*r);
        if(tool!=='Schlitz')box(g,m.inside,0,top+.03,0,1.5*r,.26,1);
      }
    }else if(nut){
      disk(g,m.dark,'y',0,top,0,r*.61,.37,.11,0,18);
      disk(g,m.titan,'y',0,top+.85,0,r*.48,2,.29,0,16);
    }else{
      disk(g,m.steel,'y',0,top+.04,0,r*.57,.32,.11,0,14);
      for(let j=0;j<3;j++){
        const a=j*Math.PI*2/3;
        box(g,m.chrome,Math.cos(a)*r*.39,top+.25,Math.sin(a)*r*.39,r*.32,.12,r*.09).rotation.y=-a;
      }
    }
    if(!nut){
      cyl(g,m.steel,'y',0,-len*.5,0,r*.5,len,14);
      const n=Math.min(11,Math.floor(len/1.26));
      // Eine feine Gewindekontur ist auch beim Herausdrehen sichtbar.
      for(let j=0;j<n;j++)cyl(g,m.light,'y',0,-len+.56+1.23*j,0,r*.55,.72,12,r*.48);
    }
  }
  g.userData.radius=r;
  return batch(g);
}

export function ratchet(m,tool='Nuss 10',kind='bolt'){
  const g=new T.Group(),r=sizes[tool]||5;
  if(kind==='clip'||kind==='spring'){
    for(const s of [-1,1]){
      const arm=group(g);
      pipe(arm,m.steel,2,[[s*3,0,0],[s*4,11,0],[s*6,28,0],[0,40,0],[-s*9,55,0]]);
      pipe(arm,m.black,5,[[-s*8,49,0],[-s*14,71,0],[-s*15,109,0]]);
      pipe(arm,m.accent,5.3,[[-s*13,66,0],[-s*15,84,0],[-s*15,107,0]]);
    }
    disk(g,m.chrome,'z',0,40,0,6,9,1);
  }else if(/schlitz/i.test(tool)){
    cyl(g,m.chrome,'y',0,36,0,2.1,70);
    disk(g,m.black,'y',0,109,0,10,81,3,0,10);
    disk(g,m.accent,'y',0,110,0,10.5,50,3,0,10);
  }else{
    const inset=tool.startsWith('Inbus'),h=kind==='plug'?72:41;
    if(inset)disk(g,m.titan,'y',0,13,0,r*.51,23,.4,0,6);
    const w=inset?7.2:r+2.2;
    disk(g,m.chrome,'y',0,inset?26:h/2+1,0,w,inset?14:h-.9,1);
    for(const y of [h-14,h-11,h-9])torus(g,m.dark,'y',0,y,0,w,.45);
    disk(g,m.steel,'y',0,h-4,0,6.1,12,.76);
    disk(g,m.chrome,'y',0,h+7,0,13,13,2);
    disk(g,m.dark,'y',0,h+14,0,9.3,1.8);
    disk(g,m.cut,'y',0,h+15,0,4.2,3);
    box(g,m.chrome,0,h+7,53,14,9,99,3);
    box(g,m.dark,0,h+7,15,12,16,10,2.1);
    box(g,m.black,0,h+7,133,19,17,89,6);
    for(const s of [-1,1])box(g,m.accent,0,h+7+7.82*s,132,11,2,79,1);
    for(let i=0;i<6;i++)box(g,m.graphite,0,h+7,103+i*10,19.65,17.4,4,1.9);
  }
  return batch(g);
}
