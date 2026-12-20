import assert from 'node:assert/strict';
import { Group, PerspectiveCamera, Vector3 } from 'three';
import { CAMERAS, RideCamera, boxLimit, padStep } from './src/camera.js';

const pad={};
assert.deepEqual([.2,.95,.9,.57,-.87,0,-.8,-1,.3,1].map(x=>padStep(x,pad)),
  [0,1,0,0,0,0,-1,0,0,1]);
assert.equal(new RideCamera('obsolete').id,'chase');
const rig=new RideCamera('chase');
assert.equal(new Set(CAMERAS.map(c=>c[0])).size,7);
rig.change(-1);assert.equal(rig.id,'reverse');rig.change(1);
const wall={x:0,z:2,c:1,s:0,hw:3,hd:.06,top:4,r:3.1};
const a=new Vector3(0,1,0),b=new Vector3(0,2,4);
const hit=boxLimit(a,b,wall);
assert(hit>.41&&hit<.43);
assert.equal(boxLimit(a,b,{...wall,top:.6}),1);
assert.equal(boxLimit(a,b,{...wall,x:4}),1);
assert.equal(boxLimit(a,b,{...wall,z:-1}),1);
assert.equal(boxLimit(a,b,{...wall,z:5}),1);
assert(Math.abs(boxLimit(a,b,{...wall,c:0,s:1,hw:wall.hd,hd:wall.hw})-hit)<1e-8);
const world={boxes:[],ground(){return {h:0}},near(){},tunnelAt(){return null}};
const bike={x:0,y:0,z:0,P:0,Ps:0,yaw:0,speed:14,lean:0,crash:0};
const head=new Group(),body=new Group();
body.add(head);head.position.set(0,1.56,-.11);
const view={part:{head},b:body,S:{grip:[.338,1.189,-.263]},cockpit(v){this.active=v},cockpitArms(cam){assert(this.active)}};
const camera=new PerspectiveCamera(55,16/9,.1,1200);
let poses=0;
function follow(){
  rig.follow(1/60,camera,world,bike,view);
  camera.updateMatrixWorld();
  const first=['bars','helmet'].includes(rig.current);
  assert.equal(!head.visible,first);
  assert.equal(!!view.active,first);
  assert(camera.near>0 && camera.position.y>=.28);
  assert(camera.fov>=40 && camera.fov<=102);
  assert([...camera.matrixWorld.elements,...camera.projectionMatrix.elements].every(Number.isFinite));
  poses++;
}
for(const [id] of CAMERAS){
  assert.equal(rig.id,id);
  for(const aspect of [9/16,4/3,16/9,21/9]){
    camera.aspect=aspect;
    for(let i=0;i<120;i++){
      const t=i*Math.PI/59;
      Object.assign(bike,{lean:Math.sin(t)*.67,Ps:.21*Math.sin(t),P:1.55*Math.sin(t/2),speed:i*.48,yaw:t>Math.PI?t-2*Math.PI:t});
      body.rotation.set(bike.P,bike.yaw,-bike.lean,'YXZ');
      follow();
    }
  }
  bike.crash=1;bike.bail={p:{x:1,y:.3,z:-2}};
  follow();assert.equal(rig.current,'chase');
  bike.crash=0;bike.bail=null;follow();assert.equal(rig.current,id);
  rig.change();assert(head.visible&&!view.active);
}
Object.assign(bike,{x:0,y:0,z:0,lean:0,yaw:0,P:0,Ps:0,speed:0});
camera.aspect=1.6;
world.boxes=[wall];follow();assert(camera.position.z<wall.z-.24);
world.boxes=[];follow();assert(camera.position.z<2.1);
for(let i=0;i<65;i++)follow();
assert(camera.position.z>4);
world.near=(_x,_z,check)=>check({x:.03,z:1.91,r:.15,h:3});
follow();assert(camera.position.z<1.6);
world.near=()=>{};
world.tunnelAt=(_x,z)=>({q:{x:0,z,h:0,dx:0,dz:-1},w:3});
for(let i=0;i<CAMERAS.length;i++){
  follow();assert(bike.tun);
  assert(Math.abs(camera.position.x)<=2.37 && camera.position.y<4.55);
  rig.change();
}
console.log('Camera OK',poses,'poses, pad, crash, occlusion, tunnel');
