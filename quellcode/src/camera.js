import { Vector3, MathUtils } from 'three';

export const CAMERAS = [
  ['chase', 'Verfolger'], ['wide', 'Weit'], ['helmet', 'Helm'],
  ['bars', 'Lenker'], ['right', 'Stunt rechts'], ['left', 'Stunt links'],
  ['reverse', 'Rückblick'],
];
const { clamp, lerp, smoothstep } = MathUtils;
const tau = 2*Math.PI;
const ease = (rate,dt)=>1-Math.exp(-rate*dt);

// Intersect the actual rider-to-eye segment with the near side of a rotated
// building or car. This also handles thin fences between both endpoints.
export function boxLimit(a,b,h) {
  const x = a.x-h.x, z = a.z-h.z, dx = b.x-a.x, dz = b.z-a.z;
  if (Math.abs(x)>h.r+Math.abs(dx)+.3 || Math.abs(z)>h.r+Math.abs(dz)+.3) return 1;
  let lo=0, hi=1;
  const u=x*h.c-z*h.s,v=x*h.s+z*h.c,du=dx*h.c-dz*h.s,dv=dx*h.s+dz*h.c;
  for(let i=0;i<2;i++){
    const p=i?v:u, d=i?dv:du, extent=(i?h.hd:h.hw)+.24;
    if(Math.abs(d)<1e-6) { if(Math.abs(p)>extent)return 1; continue; }
    const t0=(-extent-p)/d, t1=(extent-p)/d;
    lo=Math.max(lo,Math.min(t0,t1));
    hi=Math.min(hi,Math.max(t0,t1));
    if(lo>hi)return 1;
  }
  if(lo<.01 || lerp(a.y,b.y,lo)>h.top+.18)return 1;
  return lo;
}

export function padStep(value, pad) {
  if(Math.abs(value)<.32) pad.cameraHeld=false;
  if(Math.abs(value)<.78 || pad.cameraHeld)return 0;
  pad.cameraHeld=true;
  return Math.sign(value);
}

export class RideCamera {
  constructor(selection) {
    this.index = Math.max(0,CAMERAS.findIndex(([id])=>id===selection));
    this.eye = new Vector3();
    this.aim = new Vector3();
    this.hub = new Vector3();
    this.bar = new Vector3();
    this.up = new Vector3(0,1,0);
    this.reset();
  }
  get id(){return CAMERAS[this.index][0]}
  get label(){return CAMERAS[this.index][1]}
  change(step=1) {
    this.index=(this.index+step+CAMERAS.length)%CAMERAS.length;
    this.reset();
  }
  reset() {
    this.releaseHead();
    this.snap=true;
    this.block=1;
  }
  releaseHead(){
    if(this.hidden){this.hidden.visible=true;this.hidden=null;}
    this.rider?.cockpit(false);
    this.rider=null;
  }
  follow(dt,cam,world,bike,view){
    const mode=bike.crash?'chase':this.id;
    const target=bike.crash&&bike.bail?bike.bail.p:bike;
    const snap=this.snap||mode!==this.current||Math.hypot(target.x-this.x,target.z-this.z)>13;
    this.current=mode;this.snap=false;this.x=target.x;this.z=target.z;
    const face=bike.crash&&!snap?this.yaw:bike.yaw;
    if(snap)this.yaw=face;
    const delta=face-this.yaw;
    this.yaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*ease(mode==='wide'?6.5:11,dt);
    if(Math.abs(this.yaw)>tau)this.yaw%=tau;
    const yaw=mode==='bars'||mode==='helmet'?bike.yaw:this.yaw;
    const fx=-Math.sin(yaw),fz=-Math.cos(yaw);
    const speed=smoothstep(Math.abs(bike.speed),4,46);
    const wheelie=smoothstep(bike.P-bike.Ps,.14,1.05);
    const slope=clamp(bike.Ps,-.45,.45);
    const lean=clamp(bike.lean,-1,1);
    const first=mode==='helmet'||mode==='bars';
    const side=mode==='right'||mode==='left';
    const {eye,aim,hub}=this;
    const isTunnel=world.tunnelAt(bike.x,bike.z);
    bike.tun=!!isTunnel;
    if (!first || this.rider!==view) this.releaseHead();
    let fov=60, roll=0;
    if(first){
      const helmet=mode==='helmet';
      this.hidden=view.part.head;
      this.hidden.visible=false;
      this.rider=view;
      view.cockpit(true);
      const grip=view.S.grip || [.338,1.128,-.291];
      const bar=view.b.localToWorld(this.bar.set(0,grip[1],grip[2]));
      if(helmet) {
        this.hidden.getWorldPosition(eye);
        eye.x-=fx*.158;
        eye.z-=fz*.158;
        eye.y=Math.max(eye.y+.052,bar.y+.163);
        const reach=(bar.x-eye.x)*fx+(bar.z-eye.z)*fz;
        const adjust=reach-clamp(reach,.333,.468);
        eye.x+=adjust*fx;eye.z+=adjust*fz;
      } else {
        // Mount the eye relative to the handlebar rise, with a horizon-
        // stabilised setback so that a wheelie cannot push it into an arm.
        eye.copy(bar);
        eye.x-=fx*.293;eye.z-=fz*.293;
        eye.y+=.215-.115*wheelie;
      }
      const offset=wheelie*(helmet?.185:.124);
      eye.x-=fz*offset;eye.z+=fx*offset;
      eye.y=Math.max(world.ground(eye.x,eye.z).h+.42,eye.y);
      const pitch=slope*(helmet?.6:.84)+(helmet?-.305:-.228)+wheelie*(helmet?.32:.315);
      aim.set(eye.x+fx*9,eye.y+9*Math.tan(pitch),eye.z+fz*9);
      fov=(helmet?89:83)+speed*6;
      roll=-lean*(helmet?.29:.74);
    } else {
      const wide=mode==='wide',reverse=mode==='reverse';
      const portrait=Math.min(1,cam.aspect);
      const stretch=1/Math.max(.63,portrait);
      const dist=(wide?6.55:reverse?4.65:side?1.38:4.08)+speed*(wide?1.08:.56);
      const lateral=side?(mode==='right'?1:-1)*3.76*stretch:0;
      const back=reverse?-dist:dist*(side?1:stretch);
      const k=side?.65-.58*wheelie:reverse?.45:0;
      const height=bike.crash?2.45:side?1.19+.45*wheelie:reverse?1.47:wide?3.12:2.16;
      const look=side?.69-.58*wheelie:reverse?.15:wide?2.68:2.4;
      const base=target.y+height-.6*slope*back;
      this.height=snap?base:lerp(this.height,base,ease(13,dt));
      eye.set(target.x+fx*(k-back)-fz*lateral,this.height,target.z+fz*(k-back)+fx*lateral);
      aim.set(target.x+fx*look,target.y+(side?.88+.39*wheelie:reverse?1.08:1.24+.17*wheelie)+slope*look,target.z+fz*look);
      fov=(side?43:wide?63:reverse?51:58)+speed*(side?2:6);
      if(!reverse&&!wide&&!side)roll=-lean*.045;
      if(isTunnel){
        const {q,w}=world.tunnelAt(eye.x,eye.z)||isTunnel;
        const lateral=(eye.x-q.x)*-q.dz+(eye.z-q.z)*q.dx;
        const offset=clamp(lateral,.64-w,w-.64);
        eye.x-=q.dz*(offset-lateral);
        eye.z+=q.dx*(offset-lateral);
        eye.y=Math.min(eye.y,q.h+4.54-Math.abs(offset)*.35);
      }
      hub.set(target.x+fx*.45,target.y+1.12,target.z+fz*.45);
      eye.y=Math.max(eye.y,world.ground(eye.x,eye.z).h+.43);
      let limit=1;
      for(const h of bike.boxesNow||world.boxes)limit=Math.min(limit,boxLimit(hub,eye,h));
      const dx=eye.x-hub.x,dz=eye.z-hub.z,len=dx*dx+dz*dz;
      if(len>.1)world.near(hub.x,hub.z,h=>{
        const x=h.x-hub.x,z=h.z-hub.z,t=(x*dx+z*dz)/len;
        const d=(x-t*dx)**2+(z-t*dz)**2,r=h.r+.22;
        if(t<=0||t>1+r/Math.sqrt(len)||d>r*r||lerp(hub.y,eye.y,t)>h.h+.18)return;
        limit=Math.min(limit,t-Math.sqrt((r*r-d)/len));
      });
      this.block=Math.max(.08,Math.min(limit,lerp(this.block,1,ease(5,dt))));
      if(this.block<.999){
        eye.lerp(hub,1-this.block);
        eye.y+=Math.min(.88,(1-this.block)*1.3);
        eye.y=Math.max(eye.y,world.ground(eye.x,eye.z).h+.28);
        if(side||reverse)aim.lerp(hub,1-this.block);
        fov+=14*(1-this.block);
      }
    }
    if(cam.view?.enabled)cam.clearViewOffset();
    cam.near=first?.036:.105;
    cam.fov=fov;
    cam.updateProjectionMatrix();
    cam.position.copy(eye);
    cam.up.copy(this.up);
    cam.lookAt(aim);
    if(roll)cam.rotateZ(roll);
    if(first){cam.updateMatrixWorld();view.cockpitArms(cam);}
  }
}
