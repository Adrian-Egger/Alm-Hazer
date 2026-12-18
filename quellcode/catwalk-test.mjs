import assert from 'node:assert/strict';
import { WheeliePose } from './src/wheelie.js';

function sample(fps,key) {
  const rider=new WheeliePose();
  const b={P:Math.PI/3,Ps:0,wh:true,speed:14,acc:0,om:0,lean:0};
  rider.toggle(key,b);
  const all=['pitch','thigh','knee','sway','ankle','balance'];
  const values=Object.fromEntries(all.map(k=>[k,[]]));
  for(let i=0;i<fps*5;i++){
    if(i===2*fps) Object.assign(b,{acc:5,om:.9,lean:.36});
    rider.update(1/fps,b);
    if(i>=fps) for(const k of all) values[k].push(rider.cat[k].value);
  }
  for(const [k,v] of Object.entries(values)){
    assert.ok(v.every(n=>Number.isFinite(n) && Math.abs(n)<2),k+' stable');
    if(k!=='pitch') assert.ok(Math.max(...v)-Math.min(...v)>.1,k+' responds');
  }
  assert.equal(rider.weights[key],1);
  rider.toggle(3-key,b);
  for(let i=0;i<fps;i++){
    rider.update(1/fps,b);
    assert.ok(rider.weights[1]+rider.weights[2]<=1.002);
  }
  assert.equal(rider.weights[3-key],1);
  b.wh=false;
  for(let i=0;i<fps;i++) rider.update(1/fps,b);
  assert.equal(rider.key,0);
  assert.equal(rider.weights[3-key],0);
  return Object.values(values).map(v=>v.at(-1));
}
const normal=sample(60,1);
for(const fps of [20,30,60,120,144]) {
  const result=sample(fps,2);
  assert.ok(normal.every((n,i)=>Math.abs(n-result[i])<.025),'Catwalk frame rate '+fps);
}
console.log('Catwalk spring, side swap and touchdown tests passed');
