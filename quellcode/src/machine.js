// Kleine Dreh- und Frästeile. Alle lokalen Längen sind in mm. Nur die
// Wurzel der Baugruppe rechnet in das Meter-Koordinatensystem der Szene um.
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const tau = 2 * Math.PI;
export const V = (x=0,y=0,z=0) => new T.Vector3(x,y,z);
export function place(g,o,x=0,y=0,z=0){
  o.position.set(x,y,z); g.add(o); return o;
}
export function group(g,x,y,z){return place(g,new T.Group(),x,y,z)}
export function mesh(g, geo, mat, x, y, z) {
  const o = new T.Mesh(geo,mat);
  o.castShadow = o.receiveShadow = true;
  return place(g,o,x,y,z);
}
export function box(g,m,x,y,z,w,h,d,b=0){
  return mesh(g,b ? new RoundedBoxGeometry(w,h,d,2,Math.min(w/2,h/2,d/2,b)) : new T.BoxGeometry(w,h,d),m,x,y,z);
}
export function axis(o,a){
  if(a==='x')o.rotation.z = -Math.PI/2;
  if(a==='z')o.rotation.x = Math.PI/2;
  return o;
}
export function cyl(g,m,a,x,y,z,r,h,n=36,top=r,open=false){
  return axis(mesh(g,new T.CylinderGeometry(top,r,h,n,1,open),m,x,y,z),a);
}
export function turn(g,m,a,x,y,z,profile,n=56){
  return axis(mesh(g,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n),m,x,y,z),a);
}
export function disk(g,m,a,x,y,z,r,h,b=.65,bore=0,n=48){
  const u=Math.min(b,h*.45,(r-bore)*.35), d=h/2;
  const p=[[bore,-d],[r-u,-d],[r,-d+u],[r,d-u],[r-u,d],[bore,d]];
  if(bore) p.push([bore,-d]);
  return turn(g,m,a,x,y,z,p,n);
}
export function torus(g,m,a,x,y,z,r,t,n=48,arc=tau){
  const o=mesh(g,new T.TorusGeometry(r,t,8,n,arc),m,x,y,z);
  if(a==='x')o.rotation.y=Math.PI/2;
  if(a==='y')o.rotation.x=-Math.PI/2;
  return o;
}
export function pipe(g,m,r,points,n=8){
  const path=new T.CatmullRomCurve3(points.map(p=>V(...p)));
  return mesh(g,new T.TubeGeometry(path,Math.max(10,points.length*2),r,n,false),m);
}
export function line(g,m,p,q,r,n=10){
  const a=V(...p),b=V(...q),c=a.clone().lerp(b,.5);
  const o=cyl(g,m,'y',c.x,c.y,c.z,r,a.distanceTo(b),n);
  o.quaternion.setFromUnitVectors(V(0,1,0),b.sub(a).normalize());return o;
}
export function spiral(g,m,x,y,z,r,h,loops,t){
  const pts=[],n=Math.ceil(loops*12);
  for(let i=0;i<=n;i++){const a=i/n*loops*tau;pts.push([x+r*Math.cos(a),y+i/n*h,z+r*Math.sin(a)])}
  return pipe(g,m,t,pts);
}
export function circle(x,y,r,n=36,phase=0){
  return Array.from({length:n},(_,i)=>{const a=phase+i*tau/n;return [x+r*Math.cos(a),y+r*Math.sin(a)]});
}
export function oval(x,y,w,h,r=3){
  const p=[];
  for(const [i,s,t] of [[0,1,1],[1,-1,1],[2,-1,-1],[3,1,-1]]){
    for(let j=0;j<=5;j++){
      const a=(i+j/5)*Math.PI/2;
      p.push([x+s*(w/2-r)+r*Math.cos(a),y+t*(h/2-r)+r*Math.sin(a)]);
    }
  }
  return p;
}
export function hull(pts){
  pts=[...pts].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  const half=arr=>{const out=[]; for(const p of arr){
    while(out.length>1&&cross(out.at(-2),out.at(-1),p)<=0)out.pop();
    out.push(p);
  }out.pop();return out};
  return [...half(pts),...half(pts.reverse())];
}
// Außen- und Innenecken am Gehäuse abrunden.
export function fillet(poly,r){
  const out=[], len=poly.length;
  for(let i=0;i<len;i++){
    const p=poly[i],near=q=>{
      const dx=q[0]-p[0],dy=q[1]-p[1],t=Math.min(.46,r/(Math.hypot(dx,dy)||1));
      return [p[0]+t*dx,p[1]+t*dy];
    }, u=near(poly[(i+len-1)%len]),v=near(poly[(i+1)%len]);
    for(let j=0;j<5;j++){
      const t=j/4,a=(1-t)**2,b=2*(1-t)*t;
      out.push([a*u[0]+b*p[0]+t*t*v[0],a*u[1]+b*p[1]+t*t*v[1]]);
    }
  }
  return out;
}
// Umrisse sind in z/y, x/z oder x/y angegeben. Ein Außenradius an den
// Gusskanten fängt das Streiflicht. Bohrungen gehen durch die gesamte Tiefe.
export function plate(g,m,a,poly,lo,hi,holes=[],b=.65){
  const shape=new T.Shape(poly.map(p=>new T.Vector2(...p)));
  shape.holes=holes.map(h=>new T.Path(h.map(p=>new T.Vector2(...p))));
  const min=Math.min(lo,hi),max=Math.max(lo,hi),d=max-min,e=Math.min(d*.43,b);
  const geo=new T.ExtrudeGeometry(shape,{depth:d-2*e,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,steps:1});
  if(a==='x')geo.rotateY(-Math.PI/2).translate(max-e,0,0);
  else if(a==='y')geo.rotateX(Math.PI/2).translate(0,max-e,0);
  else geo.translate(0,0,min+e);
  const uv=geo.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/72,uv.getY(i)/72);
  return mesh(g,geo,m);
}
export function gear(g,m,x,y,z,r,w,n,hub,vents=0){
  const rim=[],holes=[circle(z,y,hub,30)];
  for(let i=0;i<n;i++)for(const [f,d] of [[0,-1.7],[.22,-1.7],[.42,1.3],[.77,1.3]]){
    const t=(i+f)*tau/n;rim.push([z+(r+d)*Math.cos(t),y+(r+d)*Math.sin(t)]);
  }
  for(const [a,b] of circle(z,y,(r+hub)/2,vents))holes.push(circle(a,b,(r-hub)*.24,15));
  return plate(g,m,'x',rim,x-w/2,x+w/2,holes,.21);
}

// Statische Kleinteile derselben Baugruppe nach Material bündeln, bewegliche
// Teile separat lassen. Das hält die Zahl der Zeichenaufrufe beim Zoomen klein.
export function batch(g){
  const sets=new Map();
  for(const o of g.children){
    if(!o.isMesh||o.userData.keep||o.material.transparent||o.material.map?.isVideoTexture)continue;
    if(!sets.has(o.material))sets.set(o.material,[]);
    sets.get(o.material).push(o);
  }
  for(const [m,list] of sets){
    if(list.length<2)continue;
    const geos=list.map(o=>{
      o.updateMatrix();
      const p=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
      p.applyMatrix4(o.matrix);o.removeFromParent();o.geometry.dispose();return p;
    });
    const combined=mergeGeometries(geos);geos.forEach(t=>t.dispose());
    mesh(g,combined,m);
  }
  return g;
}
export function canvasMap(w,h,draw,colors=true){
  if(typeof document==='undefined')return null;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const ctx=c.getContext('2d');draw(ctx,w,h);
  const t=new T.CanvasTexture(c);t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;
  if(colors)t.colorSpace=T.SRGBColorSpace;
  return t;
}
export function randomStream(seed=21){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
export const standard=(color,roughness=.4,metalness=.7,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});

export function finishes(kind){
  const rand=randomStream(95);
  const grain=canvasMap(256,256,(c,w,h)=>{
    const im=c.createImageData(w,h);
    for(let i=0;i<im.data.length;i+=4){
      const k=155+rand()*96;im.data.set([k,k,k,255],i);
    } c.putImageData(im,0,0);
  },false);
  const spun=canvasMap(512,256,(c,w,h)=>{
    for(let y=0;y<h;y++){
      const n=155+rand()*90;
      c.fillStyle='rgb('+n+','+n+','+n+')';c.fillRect(0,y,w,1);
    }
    for(let i=0;i<725;i++){c.fillStyle='rgba(81,81,81,.26)';c.fillRect(w*rand(),h*rand(),rand()*184,1)}
  },false);
  const cast=(c,r=.54,b=.64)=>standard(c,r,b,{roughnessMap:grain,bumpMap:grain,bumpScale:.0013});
  const polish=(c,r=.31,b=.91)=>standard(c,r,b,{roughnessMap:spun});
  const colors={
    ktm500:['#bc805d','#ff7318','#453c36'],yz450:['#928883','#425ffa','#474b52'],
    beta2t:['#8e9299','#ee2937','#292932'],big2t:['#878a91','#ec4133','#414249'],
    beta4t:['#a1a4a8','#ec3234','#282d36'],am6:['#a8acb3','#e4322c','#35383d'],
    puch:['#c2b9a2','#cf1b23','#898982'],
  };
  const [cap,accent,enamel]=colors[kind];
  return {cast:cast('#aeb5ba'),alloy:cast('#c5c6c6',.43),case:cast('#777f85'),lid:cast(enamel,.44,.55),
    cap:cast(cap,.43),black:standard('#11151a',.6,.18),seal:standard('#232627',.76,.08),
    accent:standard(accent,.24,.31),paint:standard(enamel,.29,.51),graphite:cast('#363d42'),
    steel:polish('#87919c',.4),titan:polish('#777069',.4),light:polish('#e4e6ed',.31),
    chrome:polish('#f2f1e9',.23,.96),cut:polish('#d6d7d4',.36,.81),blue:polish('#39418a',.32),
    dark:polish('#393f4b',.34,.83),gold:polish('#c8a572',.36,.8),copper:polish('#c17044',.38,.8),
    white:standard('#f7f4e9',.18,.06),paper:standard('#915f38',.85,.06),
    gasket:standard('#36867c',.57,.12),inside:standard('#13141b',.71,.15),
    oil:standard('#362714',.27,.55),rust:cast('#884d22',.69,.55)};
}

export function disposeScene(root,keep=new Set(),extra=[]){
  const used=new Set(),dispose=o=>{
    if(!o||keep.has(o)||used.has(o))return;used.add(o);
    if(o.isMaterial)for(const v of Object.values(o))if(v?.isTexture)dispose(v);
    o.dispose?.();
  };
  root.traverse(o=>{
    dispose(o.geometry);dispose(o.shadow);
    for(const m of Array.isArray(o.material)?o.material:[o.material])dispose(m);
  });
  extra.forEach(dispose);
}
