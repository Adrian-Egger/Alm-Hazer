import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { Vector3, Quaternion } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FLEET, EDITIONS, palette, paintModel } from './src/fleet.js';
import { Works } from './src/works.js';
import { SPECS } from './src/bike.js';
import { fitExhaust } from './src/exhaust-kit.js';

// Load the real GLBs with the game loader in Node. Texture dimensions come
// from the embedded PNG. Actual pixel decoding is tested in the running game.
globalThis.self ??= globalThis;
globalThis.createImageBitmap ??= async blob => {
  const b = Buffer.from(await blob.arrayBuffer());
  assert.equal(b.readUInt32BE(0),0x89504e47);
  return {width:b.readUInt32BE(16),height:b.readUInt32BE(20),close(){}};
};
const loader = new GLTFLoader();
const near = (a,b,eps=1e-5) => assert(Math.abs(a-b) < eps, `${a} vs ${b}`);
const axis = new Vector3(1,0,0);
const center=o=>o.getWorldPosition(new Vector3());
const q=o=>o.getWorldQuaternion(new Quaternion());
const measured = (o,a) => a.clone().applyQuaternion(q(o));
const check = v => assert(Number.isFinite(v.x+v.y+v.z));
const m = (a,b) => a.distanceTo(b);
const ids=Object.keys(FLEET);
assert.equal(Object.keys(EDITIONS).length,3);
for(const id of Object.keys(EDITIONS)) assert(ids.includes(id), 'Missing edition '+id);
for (const id of ids) {
  const path = new URL('./assets/'+FLEET[id][2]+'.glb',import.meta.url);
  const bytes = await fs.readFile(path);
  const gltf=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
  const root=gltf.scene.getObjectByName('bike');
  const [chassis,steer,swing,fork,F,R]=['chassis','steer','swing','fork','wheelF','wheelR'].map(n=>root.getObjectByName(n));
  assert.equal(F.parent,fork);
  assert.equal(R.parent,swing);
  assert.equal(fork.parent,steer);
  root.updateMatrixWorld(true);
  for(const wheel of [F,R]) {
    assert.equal(wheel.userData.spinAxis,'X');
    const r=wheel.userData.radius, c=center(wheel);
    near(c.y,r,.001);
    near(m(measured(wheel,axis),axis),0);
    wheel.rotation.x=-Math.PI*.5;
    near(m(center(wheel),c),0);
    // The bottom of the tread travels backwards (+Z) with forward ground speed.
    near(m(measured(wheel,new Vector3(0,-r,0)),new Vector3(0,0,r)),0);
    wheel.rotation.x=0;
  }
  if(!EDITIONS[id]) continue;
  const S=SPECS[id];
  near(center(R).z-center(F).z,1.485*S.s);
  near(center(F).y,S.rf);near(center(R).y,S.r);
  assert.equal(root.userData.chainPath.length,232);
  const view={swing,fork,fy:fork.position.y,q0:steer.quaternion.clone(),wr:0};
  const works=new Works(root);
  let speedometer=0,triangles=0;
  root.traverse(o=>{
    if(!o.isMesh)return;
    if(o.material.name==='AH-LCD') {
      speedometer++;
      assert(o.material.map);
      const uv=o.geometry.attributes.uv;
      assert.deepEqual([...uv.array].sort(),[0,0,0,0,1,1,1,1]);
    }
    triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;
    assert(o.geometry.attributes.normal);
  });
  assert.equal(speedometer,1);
  assert(triangles<145000,triangles);
  if(id==='rrworks'){
    let lights=0;
    root.traverse(o=>{if(o.material?.name.includes('Scarlet DRL'))lights++;});
    assert(lights>0,'Missing integrated Angel Eye');
  }else{
    const kit={m:root};
    const parts=[];
    for(const n of ['09A-header','09B-silencer'])root.getObjectByName(n).traverse(m=>{
      if(m.isMesh)parts.push([m,m.material,m.geometry]);
    });
    const badge=parts.find(([,m])=>m.name==='Print fmf.png')[0];
    for(let i=0;i<3;i++){
      fitExhaust(kit,false);assert(!badge.visible);
      assert(parts.some(([o])=>o.material.name==='Serie / Alu'));
      assert(parts.some(([o])=>o.material.name==='Serie / Stahl'));
      fitExhaust(kit,true);assert(badge.visible);
      for(const [mesh,mat,geo] of parts){
        assert.equal(mesh.material,mat);assert.equal(mesh.geometry,geo);
      }
    }
  }
  const showroom={m:root},stock=palette(id);
  paintModel(showroom,stock,{...stock,main:'#36969f',acc:'#568333',seat:'#ffad81',rim:'#879ca1'},true);
  assert.deepEqual([...new Set(showroom.trim.map(p=>p.area))].sort(),['acc','main','rim','seat']);
  assert(showroom.trim.every(p=>!p.m.vertexColors));
  paintModel(showroom,stock,stock,true);
  assert(showroom.trim.every(p=>p.m.vertexColors===p.vertices&&p.m.color.equals(p.color)));
  const rest=works.drive.base;
  const pin=works.drive.pinion;
  const lower=works.lower.clone().sub(chassis.position);
  const mount=works.head.clone().sub(chassis.position);
  const hose=works.points;
  const sample=i=>new Vector3().fromBufferAttribute(hose,i);
  const orig=Array.from({length:hose.count},(_,i)=>sample(i));
  const top=orig.reduce((a,p,i)=>p.y>orig[a].y?i:a,0);
  const bottom=orig.reduce((a,p,i)=>p.y<orig[a].y?i:a,0);
  let min=Infinity,max=0;
  for(let step=0;step<121;step++) {
    const t=step*Math.PI/30;
    view.wr=R.rotation.x=-t;
    F.rotation.x=-t*S.r/S.rf;
    swing.rotation.x=-Math.sin(t)*.12;
    fork.position.y=view.fy+.12*Math.sin(t);
    steer.quaternion.copy(view.q0).multiply(new Quaternion().setFromAxisAngle(new Vector3(0,1,0),.5*Math.sin(t)));
    works.update(view,{speed:step/3,rpm:.5});
    root.updateMatrixWorld(true);
    const path=works.drive.path;
    if(step===0)for(let k=0;k<path.length;k++)near(path[k],rest[k]);
    near(m(mount.clone().applyMatrix4(works.spring.matrix),mount),0);
    const anchor=works.lower.clone().sub(swing.position).applyQuaternion(swing.quaternion).add(swing.position).sub(chassis.position);
    near(m(lower.clone().applyMatrix4(works.spring.matrix),anchor),0);
    near(m(sample(bottom),orig[bottom]),0);
    const fixed=orig[top].clone().applyQuaternion(fork.quaternion).add(new Vector3(fork.position.x,view.fy,fork.position.z));
    near(m(fixed,sample(top).applyQuaternion(fork.quaternion).add(fork.position)),0);
    near(m(measured(F,axis),measured(fork,axis)),0);
    near(m(measured(R,axis),measured(swing,axis)),0);
    check(center(pin));
    if(step===30){
      // Half a turn advances exactly 25 pitches along the drive path.
      near(works.drive.pinion.rotation.x,-Math.PI*50/14);
      near(works.drive.path[0],rest[50]);
      near(works.drive.path[1],rest[51]);
    }
    for(let i=0;i<path.length;i+=2){
      const j=(i+2)%path.length, d=Math.hypot(path[j]-path[i],path[j+1]-path[i+1]);
      min=Math.min(min,d);max=Math.max(max,d);
      near(d,.015875,.00039);
    }
    for(const {p,n} of works.drive.buffers){
      check(new Vector3().fromBufferAttribute(p,0));
      near(new Vector3().fromBufferAttribute(n,p.count-1).length(),1,.001);
    }
  }
  console.log(id, Math.round(triangles),'triangles, chain pitch', (1000*min).toFixed(2), (1000*max).toFixed(2),'mm');
}
console.log(ids.length,'GLB rigs passed');
