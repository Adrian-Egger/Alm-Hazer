import assert from 'node:assert/strict';
import { World, PARK } from './src/world.js';

const world = new World();
const road = name => world.roads.find(r=>r.id===name).s;
const start = road('suedberg')[0];
assert.ok(road('suedring').some(p=>Math.hypot(p.x-start.x,p.z-start.z)<.1),'Südtal junction');
const end = road('zufahrt').at(-1);
assert.ok(Math.abs(end.z-PARK.z)<=PARK.d/2 && Math.abs(end.h-world.parkH)<.01,'Park entrance');
for(const x of [-92,-58,58]) for(const z of [480,490,498]){
  assert.ok(world.terrain(x,z) <= world.feldH);
  assert.equal(world.ground(x,z).h,world.feldH);
}
const crossing = road('wald').filter(q=>q.cross);
assert.ok(crossing.length>=3,'Forest/pass crossing');
for(const q of crossing) {
  const b=q.cross;
  const plane=b.h + b.sl*((q.x-b.x)*b.dx+(q.z-b.z)*b.dz);
  assert.ok(Math.abs(q.h-plane)<.1,'Shared road surface at crossing');
}
let samples=0;
for(const r of world.roads) {
  // Probe road centres between spline samples, including junctions and tunnel portals.
  let prev;
  for(let i=0;i<r.s.length-(r.closed?0:1);i++){
    const a=r.s[i], b=r.s[(i+1)%r.s.length];
    for(let n=0;n<6;n++){
      const x=a.x+(b.x-a.x)*n/6, z=a.z+(b.z-a.z)*n/6;
      const {h}=world.ground(x,z,true);
      assert.ok(Number.isFinite(h));
      const limit = ['zufahrt','suedberg','wald'].includes(r.id) ? .15 : .32;
      if(prev!==undefined) assert.ok(Math.abs(h-prev)<limit,r.id+' height jump at '+x+', '+z);
      prev=h;
      samples++;
    }
  }
}
console.log(world.roads.length+' roads and '+samples+' ground samples passed');
