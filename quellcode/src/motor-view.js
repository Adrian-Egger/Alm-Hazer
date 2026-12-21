import * as T from 'three';
import {V,tau,disposeScene} from './machine.js';
import {buildEngine} from './engine-model.js';
import {fastener,ratchet,sizes} from './motor-tools.js';
import {motorStage,bikeStage} from './motor-stage.js';
import {cutEngine} from './engine-shell.js';

const clamp=T.MathUtils.clamp,smooth=t=>t*t*(3-2*t);
const up=V(0,1,0),temp=V(),temp2=V(),rot=new T.Quaternion(),tmpBox=new T.Box3();
const axisFor=(s)=>['coverL','rotor','stator','chain'].includes(s)?-1:1;
const blockedInSlice=new Set(['caseR','primary','basket','clutch','coverR','pvcover']);
const sections=new Set(['head','cyl','vcover','caseL','bridge']);
const sideKeys=new Set(['kdeckel','kupplung','korb','primaer','gehaeuse','polrad','stator','zdeckel','kette','clips','pv','kurbel']);
const topKeys=new Set(['kopf','vdeckel','bruecke','nocken','ventile']);
const pieceKeys=s=>s.key==='kurbel'?['crank','rod']:s.key==='ot'?['crank','rod','piston']:[s.part];
const sizeBox=(objs)=>{
  const box=new T.Box3();
  for(const g of objs){
    g.updateWorldMatrix(true,true);
    g.traverseVisible(o=>{
      if(!o.isMesh||o.userData.noBounds)return;
      if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
      box.union(tmpBox.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld));
    });
  }
  return box;
};
function hardware(step,b,a,materials,isBike=false){
  const length=a.length||18;
  const mesh=a.self||fastener(materials,step.kind,step.tool,length,a.radius);
  if(!a.self){
    a.parent.add(mesh);
    mesh.position.copy(a.pos);
    mesh.quaternion.setFromUnitVectors(up,a.dir);
    if(isBike)mesh.scale.setScalar(.001);
  }
  mesh.name=step.key+' • '+(b.i+1);
  const tip=a.tip??(a.radius||sizes[step.tool]||5)*.8+1.6;
  return {mesh,step,dir:a.dir,home:a.pos.clone(),quat:mesh.quaternion.clone(),
    tip:tip*.001,len:length*(isBike?.001:1),isBike,b};
}

// Das fahrbare Bike wird nie umgehängt oder zerschnitten. Die Bühne benutzt
// eigene Knoten und leiht sich nur unveränderte Materialien und Geometrien.
function liftBike(source,order,keep,env,q,mats,mounts){
  const before=[],after=[],map=new Map();
  source.root.traverse(o=>{
    before.push(o);keep.add(o.geometry);
    for(const m of Array.isArray(o.material)?o.material:[o.material])keep.add(m);
  });
  const root=source.root.clone(true);
  root.traverse(o=>after.push(o));
  before.forEach((o,i)=>map.set(o,after[i]));
  const get=key=>map.get(source[key]);
  get('r').visible=false;
  root.position.set(0,0,0);root.rotation.set(0,0,0);root.updateMatrixWorld(true);
  const R=get('wheelR'),F=get('wheelF'),low=sizeBox([R]).min.y;
  root.position.set(0,.07-low,-(R.getWorldPosition(V()).z+F.getWorldPosition(V()).z)/2);
  root.updateMatrixWorld(true);
  const rear=R.getWorldPosition(V()),front=F.getWorldPosition(V()),length=rear.z-front.z,sc=Math.abs(length)/1.45;
  const chassis=get('chassis');
  const box=new T.Box3(V(-.2*sc,rear.y-.25*sc,rear.z-length*.75),V(.2*sc,rear.y+.42*sc,rear.z-length*.36));
  const engine=cutEngine(chassis,box),taken=new Set(engine);
  const scene=bikeStage(root,env,q,mats);
  for(const st of order.bike){
    const objs=st.key==='motor'?[...engine]:[];
    const take=o=>{if(o&&!taken.has(o)){objs.push(o);o.traverse(c=>taken.add(c))}};
    if(typeof st.node==='string')take(get(st.node));
    else chassis.traverse(o=>{
      if(!o.isMesh||taken.has(o))return;
      let hit=st.mat?.test(o.material?.name||'');
      for(let j=o;!hit&&j&&j!==chassis;j=j.parent)hit=st.node.test(j.name);
      if(hit)take(o);
    });
    st.anchors=st.pts.map(([t,h,x,d])=>({
      parent:scene,pos:V(x*sc,rear.y+h*sc,rear.z-length*t),
      dir:d==='x'?V(Math.sign(x)||1,0,0):d==='y'?up.clone():V(0,0,-1),
      length:st.len*sc*1000
    }));
    st.homes=objs.map(o=>({o,p:o.position.clone(),visible:o.visible}));
    st.bolts.forEach((b,i)=>mounts.set(b,hardware(st,b,st.anchors[i],mats,true)));
    objs.forEach(o=>o.traverse(t=>{if(t.isMesh)t.userData.operation=st.key}));
  }
  return {scene,root,sc};
}

export class MotorView {
  constructor(order,{view,env,quality,renderer}){
    this.order=order;this.renderer=renderer;this.wasLocal=renderer.localClippingEnabled;
    this.keep=new Set([env]);this.mounts=new Map();this.tools=new Map();
    const m=this.model=buildEngine(order.id);
    for(const [k,g] of Object.entries(m.P)){
      g.traverse(t=>{if(t.isMesh)t.userData.component=k});
    }
    for(const s of order.engine)s.bolts.forEach((b,i)=>{
      const x=hardware(s,b,m.A[s.key][i],m.mats);
      x.mesh.traverse(t=>{if(t.isMesh)t.userData.operation=s.key});
      this.mounts.set(b,x);
    });
    this.table=motorStage(m,env,quality);
    if(!order.training)this.lift=liftBike(view,order,this.keep,env,quality,m.mats,this.mounts);
    this.bodyBox=sizeBox([m.root]);
    // Größerer, axialer Abstand zwischen dicken Baugruppen auf der
    // Explosionszeichnung. Genug Platz zum Lesen der einzelnen Stapel.
    const spacing={
      caseL:-108,caseR:108,stator:-228,rotor:-310,coverL:-448,
      primary:221,basket:304,clutch:396,coverR:516,chain:-445,pvcover:166,
    };
    for(const [key,v] of Object.entries(spacing))if(m.layers[key])m.layers[key].userData.offset.x=v*m.dims.k;
    if(m.layers.cyl)m.layers.cyl.userData.offset.y=155*m.dims.k;
    this.axis=V();this.goal=V();this.focusPoint=V();this.hoverPoint=V();
    this.pitch=this.gPitch=.39;this.yaw=this.gYaw=2.21;
    this.dist=this.gDist=.72;this.expand=1;this.speed=1;this.playing=true;
    this.mode='';this.sectionMats=new Map();this.patches=new Map();
    this.tray=new Map();this.cam=null;this.rect=null;
    this.sync();
  }
  get studio(){return ['slice','explode','piece'].includes(this.mode)}
  get scene(){return this.mode==='bike'?this.lift.scene:this.studio?this.table.studio:this.table.scene}
  get hardware(){return this.action?.b?this.mounts.get(this.action.b):null}
  outlines(enable){
    // Nur an Gehäuse und Zylinder schneiden. Alle gemeinsam genutzten
    // Materialien bleiben beim Zurückschalten unangetastet.
    this.renderer.localClippingEnabled=enable||this.wasLocal;
    if(enable){
      const plane=new T.Plane(V(-1,0,0),this.model.root.position.x+.0002);
      for(const key of sections)this.model.P[key]?.traverse(o=>{
        if(!o.isMesh)return;
        const mat=o.material;this.patches.set(o,mat);
        if(!this.sectionMats.has(mat)){
          const cl=mat.clone();cl.clippingPlanes=[plane];cl.clipShadows=true;cl.side=T.DoubleSide;
          this.sectionMats.set(mat,cl);
        }
        o.material=this.sectionMats.get(mat);
      });
    }else{
      for(const [o,m] of this.patches)o.material=m;
      this.patches.clear();
    }
  }
  // Die Schale bleibt Teil der Werkbank. Beim Zusammenbau verschwindet
  // genau die passende Schraube. Klone teilen Mesh und Material mit dem Original.
  fillTray(){
    for(const g of this.tray.values())g.visible=false;
    let i=0;
    for(const [b,h] of this.mounts){
      if(h.isBike||b.state!=='out'||h.step.phase==='placed')continue;
      if(i===21)break;
      if(!this.tray.has(b)){
        const part=h.mesh.clone(true);
        this.table.bowl.add(part);this.tray.set(b,part);
      }
      const part=this.tray.get(b),plug=h.step.kind==='plug';
      part.visible=true;
      const slot=i-1,row=Math.max(0,Math.floor(slot/5));
      const x=plug?-37:-20+row*18,z=plug?-9:(slot%5-2)*18;
      const radius=plug?10:Math.min(11,h.mesh.userData.radius||6);
      part.position.set(x,14+radius+2*(i%2),z);
      part.rotation.set(plug?1.57:0,plug?0:(i%4-.9)*.35,plug?0:Math.PI*.52,'YXZ');
      if(!plug&&h.len>32){
        part.rotation.y=1.57;part.position.z=-Math.min(34,h.len*.5);
      }
      i++;
    }
  }
  sync(){
    const m=this.model,o=this.order;
    m.setSection(this.mode==='slice');
    m.damage(o.diag.map(([key])=>key).filter(k=>!o.paid.has(k)));
    for(const [key,gasket] of Object.entries(m.gaskets)){
      const s=o.byKey[key];
      gasket.o.visible=this.mode!=='slice'&&(this.studio||s.phase!=='out'||!s.clean);
      gasket.o.material=!this.studio&&s.phase==='out'?gasket.old:gasket.fresh;
    }
    for(const st of o.bike)for(const {o,p,visible} of st.homes){
      o.position.copy(p);o.visible=visible&&st.phase!=='out';
    }
    const removed=new Set();
    for(const s of o.engine){
      if(s.phase!=='out'||s.act==='turn'||s.act==='none')continue;
      for(const k of pieceKeys(s))removed.add(k);
    }
    for(const [key,g] of Object.entries(m.layers)){
      g.position.set(0,0,0);
      if(this.mode==='explode'){
        g.visible=true;g.position.copy(g.userData.offset).multiplyScalar(this.expand);
      }else if(this.mode==='slice')g.visible=!blockedInSlice.has(key);
      else if(this.mode==='piece')g.visible=pieceKeys(this.sel).includes(key);
      else g.visible=!removed.has(key);
    }
    // Nach Abheben des Kopfes bleiben die Ventile im abgenommenen Kopf.
    // Beim Schritt Ventile kommt dieser separat zurück ins Arbeitsfeld.
    if(!this.studio&&m.P.valves&&removed.has('head')){
      const show=this.sel?.key==='ventile'&&!removed.has('valves');
      m.layers.valves.visible=m.layers.head.visible=show;
      if(show){
        const off=V(0,58*m.dims.k,0);
        m.layers.head.position.copy(off);m.layers.valves.position.copy(off);
      }
    }
    for(const [b,h] of this.mounts){
      const active=h.step.phase==='placed'&&b.state==='out';
      h.mesh.visible=this.studio&&!h.isBike?this.mode!=='slice'||h.step.kind==='plug':active||b.state!=='out';
      h.mesh.position.copy(h.home);h.mesh.quaternion.copy(h.quat);
      if(!this.studio&&active)h.mesh.position.addScaledVector(h.dir,Math.min(h.len,h.isBike?.038:17));
    }
    if(this.mode==='slice'&&!this.patches.size)this.outlines(true);
    if(this.mode==='bench')this.fillTray();
    this.cachedCenter=null;
    this.scene.updateMatrixWorld(true);
  }
  // Ein Bezugspunkt im lokalen Raum der Baugruppe bewegt sich beim Drehen
  // oder Auffächern mit. Die UI projiziert ihn auf den Bildschirm.
  guide(part,point){
    const g=this.model.P[part];
    if(!g)return null;
    const pos=point?V(...point):g.worldToLocal(sizeBox([g]).getCenter(V()));
    return ()=>{
      if(!this.cam||!g.visible)return null;
      const v=g.localToWorld(temp2.copy(pos)).project(this.cam);
      if(v.z< -1||v.z>1)return null;
      return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2];
    };
  }
  show(mode,s,action,snap=false){
    if(this.mode==='slice')this.outlines(false);
    if(this.studio&&!['slice','piece','explode'].includes(mode))this.model.setCrank(this.savedAngle);
    if(!this.studio&&['slice','piece','explode'].includes(mode))this.savedAngle=this.model.state.th;
    const change=this.mode!==mode;
    this.mode=mode;this.sel=s;this.action=action;
    const {stage,studio,scene}=this.table;
    if(mode!=='bike')(this.studio?studio:scene).add(stage);
    this.sync();
    if(change||snap)this.frame(true);
  }
  subject(){
    const m=this.model,s=this.sel;
    if(this.mode==='bike')return this.lift.root;
    if(!s||this.studio)return m.root;
    if(this.action?.kind==='clean')return m.gaskets[s.key]?.o;
    return m.P[s.key==='ot'?'coverL':s.part]||m.root;
  }
  point(out=V()){
    const h=this.hardware;
    if(h){
      const dir=up.clone().applyQuaternion(h.mesh.getWorldQuaternion(rot));
      return h.mesh.getWorldPosition(out).addScaledVector(dir,h.tip);
    }
    const subject=this.subject();
    if(!subject)return out.copy(this.goal);
    if(!this.cachedCenter){
      const box=sizeBox([subject]);
      if(box.isEmpty())return out.copy(this.goal);
      this.cachedCenter=box.getCenter(V());
    }
    return out.copy(this.cachedCenter);
  }
  frame(instant=false){
    const mode=this.mode;
    const box=mode==='bench'?this.bodyBox:mode==='bike'?
      new T.Box3(V(-.25,.04,-1.06),V(.25,1.35,1.06)):sizeBox([this.model.root]);
    const yaw={bike:1.98,slice:1.64,explode:.57,piece:2.18,bench:2.21}[mode];
    this.gPitch={bike:.22,slice:.10,explode:.16,piece:.46,bench:.38}[mode];
    this.rotateTo(yaw);
    this.goal.copy(box.getCenter(V()));
    if(mode==='bench')this.goal.y-=.01;
    const fill=mode==='explode'?.93:mode==='piece'?.74:.93;
    this.gDist=this.distance(box,fill);
    if(mode==='explode')this.gDist*=.94;
    this.baseDist=this.gDist;
    if(instant)this.snap();
    this.overview=true;
  }
  distance(box,fill){
    const r=this.rect||{width:innerWidth*.7,height:innerHeight*.72};
    const c=box.getCenter(V());
    const h=this.gPitch,a=this.gYaw;
    const dir=V(Math.sin(a)*Math.cos(h),Math.sin(h),Math.cos(a)*Math.cos(h));
    const right=V(Math.cos(a),0,-Math.sin(a)),vert=dir.clone().cross(right);
    const fy=.315*r.height/innerHeight*fill,fx=.315*r.width/innerHeight*fill;
    let dist=0;
    for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
      temp.set(x,y,z).sub(c);
      dist=Math.max(dist,temp.dot(dir)+Math.max(Math.abs(temp.dot(right))/fx,Math.abs(temp.dot(vert))/fy));
    }
    return Math.max(.095,dist*.92);
  }
  snap(){
    this.axis.copy(this.goal);this.dist=this.gDist;this.pitch=this.gPitch;this.yaw=this.gYaw;
  }
  rotateTo(yaw){
    this.gYaw=this.yaw+Math.atan2(Math.sin(yaw-this.yaw),Math.cos(yaw-this.yaw));
  }
  focus(tight=false){
    const s=this.sel,m=this.model;
    if(!s||this.studio)return this.frame();
    const h=this.hardware,part=this.subject(),onBike=this.mode==='bike';
    const dir=h?up.clone().applyQuaternion(h.mesh.getWorldQuaternion(rot)):null;
    const k=onBike?this.lift.sc:m.dims.k;
    if(onBike){
      if(dir)this.rotateTo(Math.atan2(dir.x,dir.z)+.24);
      this.gPitch=dir?.y>.8?.93:.3;
    }else if(sideKeys.has(s.key)||s.key==='ot'){
      const side=s.key==='ot'?-1:dir?.x||axisFor(s.part);
      this.rotateTo((side>0?1:-1)*1.92);
      this.gPitch=.31;
    }else if(s.key==='spanner'){
      this.rotateTo(-.56);this.gPitch=.49;
    }else{
      const vertical=V(0,1,0).applyQuaternion(m.root.quaternion);
      this.rotateTo(vertical.z<-.6?2.77:2.18);
      this.gPitch=vertical.z<-.6?.47:topKeys.has(s.key)||s.key==='kerze'?1.04:.56;
    }
    let box=onBike&&h?new T.Box3().setFromCenterAndSize(this.point(),V(.41,.37,.31)):sizeBox([part]);
    if(box.isEmpty()||!Number.isFinite(box.min.x))return this.frame();
    this.goal.copy(box.getCenter(V()));
    if(h)this.goal.lerp(this.point(),tight?1:onBike?.65:.12);
    if(!onBike&&s.key==='ot'){
      this.goal.lerp(this.bodyBox.getCenter(V()),.6);
      this.gDist=this.baseDist*.84;
    }else{
      const min=onBike?1.04:.30*k;
      this.gDist=tight?(onBike?.53:.159*k):clamp(this.distance(box,.78),min,this.baseDist*.93);
    }
    this.overview=false;
  }
  drag(dx,dy){this.gYaw-=dx*.006;this.gPitch=clamp(this.gPitch+dy*.005,this.studio?-1.42:.04,1.505);this.overview=false}
  zoom(factor){this.gDist=clamp(this.gDist*factor,this.mode==='bike'?.39:.085,this.baseDist*1.52);this.overview=false}
  camera(cam,dt,rect){
    if(!this.cam){
      this.projection={fov:cam.fov,near:cam.near,far:cam.far};
      if(cam.view?.enabled)cam.clearViewOffset();
      cam.up.copy(up);
    }
    this.cam=cam;
    if(!this.rect||this.rect.width!==rect.width||this.rect.height!==rect.height){
      this.rect=rect;
      if(this.overview)this.frame(true);
    }
    const mix=1-Math.exp(-dt*9.3);
    this.axis.lerp(this.goal,mix);this.dist=T.MathUtils.lerp(this.dist,this.gDist,mix);
    this.yaw=T.MathUtils.lerp(this.yaw,this.gYaw,mix);this.pitch=T.MathUtils.lerp(this.pitch,this.gPitch,mix);
    const h=this.dist*Math.cos(this.pitch);
    cam.position.set(h*Math.sin(this.yaw),this.dist*Math.sin(this.pitch),h*Math.cos(this.yaw)).add(this.axis);
    if(!this.studio)cam.position.y=Math.max(this.mode==='bike'?.06:this.table.floor+.03,cam.position.y);
    cam.lookAt(this.axis);
    cam.fov=35;cam.near=.004;cam.far=30;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
    // Frustum so verschieben, dass der Arbeitsbereich zwischen Plan und
    // Aktionsleiste auch bei 4:3 und auf dem Handy genau das Bildzentrum ist.
    const mat=cam.projectionMatrix;
    mat.elements[8]=1-(2*rect.left+rect.width)/innerWidth;
    mat.elements[9]=(2*rect.top+rect.height)/innerHeight-1;
    cam.projectionMatrixInverse.copy(mat).invert();cam.updateMatrixWorld();
  }

  target(){
    if(!this.cam||!this.action||this.studio)return null;
    const h=this.hardware;
    const v=this.point(temp2);
    if(h){
      const normal=up.clone().applyQuaternion(h.mesh.getWorldQuaternion(rot));
      this.away=normal.dot(temp.copy(this.cam.position).sub(v).normalize())<.05;
    }else this.away=false;
    v.project(this.cam);
    if(v.z>1||v.z< -1)return null;
    return {x:(1+v.x)*innerWidth/2,y:(1-v.y)*innerHeight/2};
  }
  pick(x,y){
    if(!this.cam)return;
    const ray=new T.Raycaster();
    ray.setFromCamera(new T.Vector2(2*x/innerWidth-1,1-2*y/innerHeight),this.cam);
    const all=[];
    (this.mode==='bike'?this.lift.scene:this.model.root).traverseVisible(o=>{
      if(o.isMesh&&(o.userData.component||o.userData.operation||o.userData.gasket))all.push(o);
    });
    const h=ray.intersectObjects(all,false).find(hit=>!hit.object.material.clippingPlanes||
      hit.object.material.clippingPlanes.every(p=>p.distanceToPoint(hit.point)>=0));
    if(!h)return null;
    const d=h.object.userData,k=d.component;
    if(d.operation)return this.order.byKey[d.operation];
    if(d.gasket&&this.order.byKey[d.gasket]?.phase==='out')return this.order.byKey[d.gasket];
    if(k==='caseL')return this.order.byKey.gehaeuse;
    const list=this.order.engine.filter(s=>pieceKeys(s).includes(k));
    return list.find(s=>s===this.sel)||list.find(s=>s.phase!=='out'&&!this.order.blockers(s,false).length)||list.at(-1);
  }
  tool(a,h,t){
    const materials=this.model.mats,name=a.s.tool;
    const id=name+a.s.kind;
    if(!this.tools.has(id)){
      const g=ratchet(materials,name,a.s.kind);
      g.scale.setScalar(.001);this.tools.set(id,g);
    }
    const tool=this.tools.get(id);
    if(tool.parent!==this.scene)this.scene.add(tool);
    const swing=Math.sin(t*tau*2.7)*.61;
    tool.visible=t<.86;
    h.mesh.getWorldPosition(tool.position);
    h.mesh.parent.getWorldQuaternion(tool.quaternion);
    tool.quaternion.multiply(h.quat).multiply(rot.setFromAxisAngle(up,swing));
    tool.position.addScaledVector(up.clone().applyQuaternion(tool.quaternion),.036*(1-smooth(clamp(t*6,0,1))));
  }
  animate(a,p,start){
    const m=this.model,s=a.s,st=clamp(p,0,1),t=smooth(st);
    if(a.b){
      const h=this.mounts.get(a.b),o=h.mesh;
      const back=a.kind==='thread'||a.kind==='torque',short=a.kind==='loosen'||a.kind==='torque';
      const travel=smooth(clamp((p-.07)/.7,0,1));
      const twist=(back?-1:1)*travel*(short?1.14:tau*2.9);
      const n=back?(1-travel)*Math.min(h.len,h.isBike?.038:17):travel*h.len;
      o.position.copy(h.home);
      if(!short)o.position.addScaledVector(h.dir,n);
      o.quaternion.copy(h.quat);
      if(!['clip','spring'].includes(s.kind))o.quaternion.multiply(rot.setFromAxisAngle(up,twist));
      this.tool(a,h,t);
      if(!back&&!short&&p>.76){
        const q=smooth((p-.76)/.24),bowl=this.table.bowl.getWorldPosition(V());
        if(h.isBike)bowl.set(.6,.05,-1.16);
        const dst=o.parent.worldToLocal(bowl);
        o.position.lerp(dst,q);
        o.position.y+=Math.sin(Math.PI*q)*(h.isBike?.17:113);
      }
    }else if(a.kind==='turn'){
      const end=(Math.floor(start/(tau*2))+1)*tau*2;
      m.setCrank(start+(end-start)*t);
    }else if(a.kind==='clean'){
      const g=m.gaskets[s.key]?.o;
      if(g){
        const origin=m.gaskets[s.key].metal?m.mats.copper:m.mats.paper;
        g.material.color.copy(origin.color).lerp(m.gaskets[s.key].fresh.color,t);
      }
    }else if(a.kind==='lift'||a.kind==='place'){
      const f=a.kind==='place'?1-t:t;
      if(s.group==='bike'){
        for(const {o,p,visible} of s.homes){
          o.visible=visible;o.position.copy(p);
          const d=o.parent.getWorldScale(V());
          o.position.y+=.31*f/d.y;o.position.x+=1.42*f*f/d.x;
        }
      }else if(s.act!=='turn'&&s.act!=='none'&&s.kind!=='plug'){
        for(const key of pieceKeys(s)){
          const layer=m.layers[key];layer.visible=true;
          let dir=V(0,1,0);
          if(sideKeys.has(s.key))dir=V(axisFor(s.part),.11,0);
          if(s.key==='spanner')dir=V(0,0,1);
          const v=f<.6?f/.6:1,transit=smooth(clamp((f-.52)/.48,0,1));
          layer.position.copy(dir).multiplyScalar((s.key==='zylinder'?153:90)*m.dims.k*v);
          if(key==='valves')layer.position.y+=58*m.dims.k;
          layer.position.x+=transit*510*axisFor(s.part);
          layer.position.y+=59*Math.sin(f*Math.PI);
        }
      }
    }
  }
  update(dt){
    if(this.mode==='slice'&&this.playing){
      const th=this.model.state.th+dt*2.25*this.speed;
      this.model.setCrank(th);
    }
  }
  resetMotion(){
    for(const g of this.tools.values())g.visible=false;
    for(const {o,old,metal} of Object.values(this.model.gaskets)){
      if(o.material===old)old.color.copy(metal?this.model.mats.copper.color:this.model.mats.paper.color);
    }
  }
  dispose(){
    this.outlines(false);
    const materials=[...this.sectionMats.values(),...Object.values(this.model.mats),...Object.values(this.model.gaskets).map(g=>g.old)];
    const all=new T.Group();
    all.add(this.table.scene,this.table.studio);
    if(this.lift)all.add(this.lift.scene);
    for(const t of this.tools.values())all.add(t);
    disposeScene(all,this.keep,materials);
    if(this.cam){
      Object.assign(this.cam,this.projection);
      this.cam.updateProjectionMatrix();
    }
  }
}
