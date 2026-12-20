// Developer-only export. The Windows application reads only catalog.json.
// Transfer source curves, not rounded UI values. Rust builds each engine.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { FLEET, ORIGINAL } from '../../../quellcode/src/fleet.js';
import { systemFor } from '../../../quellcode/src/credits.js';
import { motors, driveOf } from '../../../quellcode/src/engine.js';
import { SPECS } from '../../../quellcode/src/bike.js';
import { fitOf, specOf } from '../../../quellcode/src/tuning.js';

const path=new URL('../assets/catalog.json',import.meta.url);
const ids=[...Object.keys(FLEET),...ORIGINAL];
assert.equal(ids.length,16);
assert.deepEqual(new Set(ids),new Set(Object.keys(SPECS)));
const systems=[];
const catalog=ids.map(id=>{
  const fit=fitOf({},id), spec=specOf(id,fit);
  const [motor,trim]=driveOf(id,fit);
  const kit=systemFor(id);
  if(kit)systems.push({bike:id, id:id+'-fmf', variant:kit.name, trim:driveOf(id,{...fit,esd:'A'})[1]});
  assert(motors[motor]);
  const {name,variant='Original',typ,two,pop,s,slip=0,qs=0,pb,auto=false}=spec;
  return {id,name,variant,typ,motor,trim,two,pop,wheelbase:1.485*s,slip,qs,
    band:pb?[pb[1],pb[2]]:[0,0],auto,
    tail:spec.tail || [[-.285*s,.49*s],[-.237*s,.655*s]]};
});
const out=JSON.stringify({motors,bikes:catalog,systems},null,2)+'\n';
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(path,'utf8').replaceAll('\r',''),out);
else {
  fs.mkdirSync(new URL('../assets/',import.meta.url),{recursive:true});
  fs.writeFileSync(path,out);
}
console.log(catalog.length,'models,',Object.keys(motors).length,'base engines');
