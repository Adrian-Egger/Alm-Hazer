import * as THREE from 'three';

const TAU = Math.PI * 2;
const X = new THREE.Vector3(1, 0, 0);

// The three detail models share the same 520 chain. The GLB contains the
// actual roller centres from the workshop, in the chassis YZ plane.
export class ChainDrive {
  constructor(root) {
    const { chainPath, rearTeeth, frontTeeth } = root.userData;
    this.base = new Float64Array(chainPath);
    this.count = this.base.length / 2;
    this.rearTeeth = rearTeeth;
    this.runs = root.userData.chainRuns || [43,50,94];
    this.ratio = rearTeeth / frontTeeth;
    this.path = new Float64Array(this.base.length);
    this.tangent = new Float64Array(this.path.length);
    this.rest = new Float64Array(this.path.length);
    this.sw = root.getObjectByName('swing');
    this.axle = root.getObjectByName('wheelR');
    this.pinion = root.getObjectByName('pinion');
    this.chassis = root.getObjectByName('chassis');
    this.buffers = [];
    this.makeTangents(this.base, this.rest);
    const group = root.getObjectByName('rollerChain');
    group.traverse(o => {
      if (!o.isMesh) return;
      const geo = o.geometry = o.geometry.clone();
      const p = geo.getAttribute('position'), n = geo.getAttribute('normal');
      const bind = new Float32Array(p.count * 4);
      const index = new Uint16Array(p.count);
      for (let j = 0; j < p.count; j++) {
        let distance = Infinity, k = 0;
        for (let i = 0; i < this.base.length; i += 2) {
          const d = (p.getY(j) - this.base[i]) ** 2 + (p.getZ(j) - this.base[i+1]) ** 2;
          if (d < distance) { k = i; distance = d; }
        }
        index[j] = k;
        const dy = p.getY(j) - this.base[k], dz = p.getZ(j) - this.base[k+1];
        const ty = this.rest[k], tz = this.rest[k+1];
        bind[4*j] = dy * ty + dz * tz;
        bind[4*j+1] = dz * ty - dy * tz;
        bind[4*j+2] = n.getY(j) * ty + n.getZ(j) * tz;
        bind[4*j+3] = n.getZ(j) * ty - n.getY(j) * tz;
      }
      p.setUsage(THREE.DynamicDrawUsage);
      n.setUsage(THREE.DynamicDrawUsage);
      geo.computeBoundingSphere();
      geo.boundingSphere.radius += .2;
      this.buffers.push({p,n,index,bind});
    });
    this.rear = this.axle.position.clone();
    this.zeroY = this.sw.position.y + this.rear.y - this.chassis.position.y - this.pinion.position.y;
    this.zeroZ = this.sw.position.z + this.rear.z - this.pinion.position.z;
  }
  makeTangents(path, dst) {
    for (let j=0; j<path.length; j+=2) {
      const a = j ? j-2 : path.length-2, b = (j+2) % path.length;
      const y = path[b] - path[a], z = path[b+1] - path[a+1];
      const inv = 1 / Math.hypot(y,z);
      dst[j] = y * inv;
      dst[j+1] = z * inv;
    }
  }
  // Periodic Catmull-Rom interpolation avoids the flat spots an angular
  // interpolation would put between successive teeth on the small sprocket.
  sample(i, f, coord) {
    const v = this.base, size = v.length;
    const k = 2*i + coord;
    const a=v[(k-2+size)%size], b=v[k], c=v[(k+2)%size], d=v[(k+4)%size];
    return b + .5*f*(c-a + f*(2*a-5*b+4*c-d + f*(3*(b-c)+d-a)));
  }
  update(rotation) {
    const swing = this.sw.rotation.x;
    if (rotation === this.last && swing === this.lastSwing) return;
    this.last = rotation;
    this.lastSwing = swing;
    // Rotate the tangent lines about the countershaft. The small change in
    // shaft distance is distributed over each straight chain run.
    const shaft = this.pinion.position;
    const r = this.rear.copy(this.axle.position).applyQuaternion(this.sw.quaternion).add(this.sw.position);
    const y = r.y - this.chassis.position.y - shaft.y, z = r.z - shaft.z;
    const angle = Math.atan2(this.zeroY*z-this.zeroZ*y, this.zeroY*y+this.zeroZ*z);
    const c = Math.cos(angle), s = Math.sin(angle);
    const dy = y - (this.zeroY*c-this.zeroZ*s), dz = z - (this.zeroZ*c+this.zeroY*s);
    const turn = rotation + swing - angle;
    this.pinion.rotation.x = angle + turn * this.ratio;
    const shift = -turn * this.rearTeeth / TAU;
    const [driveEnd,returnStart,returnEnd] = this.runs;
    for (let i=0; i<this.count; i++) {
      const t = ((i+shift) % this.count + this.count) % this.count;
      const j = Math.floor(t), f = t-j;
      const a = this.sample(j,f,0) - shaft.y, b = this.sample(j,f,1) - shaft.z;
      const w = t<driveEnd ? 1-t/driveEnd : Math.min(1, Math.max(0, (t-returnStart)/(returnEnd-returnStart)));
      this.path[2*i] = shaft.y + a*c - b*s + dy*w;
      this.path[2*i+1] = shaft.z + a*s + b*c + dz*w;
    }
    this.makeTangents(this.path, this.tangent);
    for (const {p,n,index,bind} of this.buffers) {
      for (let j=0, b=0; j<index.length; j++, b+=4) {
        const k=index[j], a=this.tangent[k], z=this.tangent[k+1];
        p.setY(j, this.path[k]+a*bind[b]-z*bind[b+1]);
        p.setZ(j, this.path[k+1]+z*bind[b]+a*bind[b+1]);
        n.setY(j, a*bind[b+2]-z*bind[b+3]);
        n.setZ(j, z*bind[b+2]+a*bind[b+3]);
      }
      p.needsUpdate = n.needsUpdate = true;
    }
  }
}

function instrument(root) {
  let screen;
  root.traverse(o => { if (o.material?.name === 'AH-LCD') screen = o; });
  if (!screen || typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 352; canvas.height = 136;
  const ctx=canvas.getContext('2d');
  const map=new THREE.CanvasTexture(canvas);
  map.flipY=false;
  map.colorSpace=THREE.SRGBColorSpace;
  map.anisotropy=4;
  screen.material = new THREE.MeshBasicMaterial({map, side:THREE.DoubleSide, toneMapped:false});
  let last;
  const update = bike => {
    const kmh = Math.max(0, Math.round((bike.speed || 0)*3.6));
    const gear = !kmh && !(bike.thr>0) ? 'N' : String(1+(bike.gear||0));
    const rpm = Math.max(0,Math.min(14,Math.round((bike.rpm || 0)*14)));
    const state = kmh+' '+gear+' '+rpm;
    if (state===last) return;
    last = state;
    ctx.fillStyle = '#ffb452'; ctx.fillRect(0,0,352,136);
    ctx.fillStyle = '#28221b'; ctx.textAlign = 'right';
    ctx.font = 'italic bold 102px Arial'; ctx.fillText(kmh,187,101);
    ctx.font = 'bold 22px Arial'; ctx.fillText('km/h',253,100);
    ctx.fillText('GANG',334,30);
    ctx.font = 'bold 65px Arial'; ctx.fillText(gear,332,96);
    for(let i=0;i<14;i++){
      ctx.fillStyle=i<rpm ? (i>11?'#b41610':'#31261c') : '#cf8c3d';
      ctx.fillRect(13+i*23,120-i*.48,19,7+i*.48);
    }
    map.needsUpdate = true;
  };
  update({});
  return update;
}

export class Works {
  constructor(root) {
    this.drive = new ChainDrive(root);
    this.display = instrument(root);
    this.spring = root.getObjectByName('rearShock');
    this.hose = root.getObjectByName('hose');
    this.head = new THREE.Vector3().fromArray(root.userData.shockTop);
    this.lower = new THREE.Vector3().fromArray(root.userData.shockBase);
    this.axis = this.lower.clone().sub(this.head);
    this.travel = new THREE.Vector3();
    this.length = this.axis.length();
    this.base = this.head.clone().sub(this.drive.chassis.position);
    this.toLocal = new THREE.Quaternion().setFromUnitVectors(X, this.axis.normalize()).invert();
    this.q = new THREE.Quaternion();
    this.temp = new THREE.Matrix4();
    this.spring.matrixAutoUpdate=false;
    const cable = this.hose.geometry = this.hose.geometry.clone();
    this.points = cable.getAttribute('position');
    this.points.setUsage(THREE.DynamicDrawUsage);
    this.rest = this.points.array.slice();
  }
  update(view, bike) {
    this.drive.update(view.wr);
    this.display?.(bike);
    const sw = view.swing;
    if (this.lastRear !== sw.rotation.x) {
      this.lastRear = sw.rotation.x;
      const travel = this.travel.copy(this.lower).sub(sw.position).applyQuaternion(sw.quaternion).add(sw.position).sub(this.head);
      const ratio = travel.length()/this.length;
      this.q.setFromUnitVectors(X,travel.normalize());
      const b = this.base;
      this.spring.matrix.makeTranslation(b.x,b.y,b.z)
        .multiply(this.temp.makeRotationFromQuaternion(this.q))
        .multiply(this.temp.makeScale(ratio,1,1))
        .multiply(this.temp.makeRotationFromQuaternion(this.toLocal))
        .multiply(this.temp.makeTranslation(-b.x,-b.y,-b.z));
      this.spring.matrixWorldNeedsUpdate = true;
    }
    const stroke = view.fork.position.y - view.fy;
    if (stroke === this.lastFront) return;
    this.lastFront = stroke;
    const rake = view.q0;
    const y = 1-2*rake.x*rake.x, z = 2*rake.x*rake.w;
    for (let i=0; i<this.points.count; i++) {
      const k=i*3, t=THREE.MathUtils.smoothstep(this.rest[k+1],.18,.64);
      this.points.setY(i,this.rest[k+1]-y*t*stroke);
      this.points.setZ(i,this.rest[k+2]-z*t*stroke);
    }
    this.points.needsUpdate=true;
  }
}
