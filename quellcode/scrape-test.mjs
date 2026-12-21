// Gleiche Fahrmanöver im Browser und im Rust/WASM-Spiel. Werte in Sekunden bzw. Radiant.
import assert from 'node:assert/strict';
import {Bike, SPECS} from './src/bike.js';
import {fitOf, specOf} from './src/tuning.js';
import {Wear} from './src/wear.js';

const dt=1/120;
function rig(id, type='asphalt'){
  const b=new Bike({ground:()=>({type,h:0}),near(){},boxes:[]});
  b.spec=specOf(id,fitOf({},id));
  b.reset(0,0,0);
  const w=new Wear({},()=>{});
  w.bind(id,b);
  return {b,w,step(input){
    b.lockT=w.lockT;
    b.step(dt,{steer:0,gas:1,body:1,rear:0,brake:0,pose:'',...input});
    w.step(dt,b,input,b.surf);
    assert.ok(Number.isFinite(b.P) && Number.isFinite(b.speed),id);
  }};
}

for(const id of Object.keys(SPECS)){
  const {b,w,step}=rig(id);
  // W + Shift, danach nur W + V. 0,7 s Zeit zum Bremsen lassen.
  for(let n=0;n<156;n++)step({});
  assert.ok(b.wh && !b.crash, id + ' Wheelie');
  for(let n=0;n<390&&!b.scr&&!b.crash;n++)step({body:0,scrape:true});
  assert.ok(b.scr>0 && b.hitOm>0 && b.hitOm<1.1 && !w.w.broken,id+' Aufsetzen');
  for(let n=0;n<84;n++)step({body:0,scrape:true});
  assert.ok(!b.crash && b.press<.8 && w.w.bend>0,id+' Spielraum');
  for(let n=0;n<270;n++)step({gas:0,body:0,rear:1});
  assert.ok(!b.crash && !b.scr && b.P-b.Ps<.15 && !w.w.broken,id+' abfangen');
  // Leistungsstarke Bikes dürfen das Rad beim Anfahren kurz entlasten.
  // V allein darf Winkel oder Drehgeschwindigkeit dabei nicht beeinflussen.
  const a=rig(id),z=rig(id);
  for(let n=0;n<240;n++){
    a.step({body:0,scrape:true});z.step({body:0});
    assert.ok(a.b.P===z.b.P && a.b.om===z.b.om && !a.b.scr,id+' kein Autowheelie');
  }
}

for(const id of ['rr50','radical','voca','rr125','rrworks']){
  for(const fraction of [.15,.3,.45,.6,.75,.9]){
    const {b,step}=rig(id);
    b.man=true; b.gear=5;
    b.vz=-b.spec.g[5]*fraction;
    for(let n=0;n<280;n++){
      step({body:n>28?1:0,gas:n>28?1:.2,scrape:true});
      assert.ok(b.P-b.Ps<.18 && !b.scr && !b.crash,id+' darf im 6. Gang nicht hochziehen');
    }
  }
}

const hard=rig('rrworks');
for(let n=0;n<720&&!hard.b.crash;n++)hard.step({scrape:n>=156});
assert.ok(hard.b.crash && hard.b.why==='Hintn obi','Ohne Abfangen muss ein Überschlag möglich bleiben');
const down=rig('violet');
down.b.man=true; down.b.gear=1; down.b.vz=-down.b.spec.g[0]*1.65; down.b.want=-1;
down.step({body:0,gas:0});
assert.ok(down.w.w.contact && down.w.w.valve>.3,'Ventilkontakt nach zu frühem Runterschalten');
const mud=rig('gams','mud'),road=rig('gams');
for(let n=0;n<165;n++)for(const r of [mud,road])r.step({body:0});
assert.ok(mud.b.speed<road.b.speed && mud.w.w.dirt>0,'Weniger Grip im Gatsch');
console.log('Scrape mit V und Hinterbremse auf 16 Bikes, 30 Anfahrten im sechsten Gang, Verschleiß und Gatsch geprüft.');
