import assert from 'node:assert/strict';
import {locked, unlock, earnDistance} from './src/credits.js';
import {ExhaustFX} from './src/fire.js';
import {torqueAt} from './src/engine.js';
import {Bike,SPECS} from './src/bike.js';
import {fitOf,specOf} from './src/tuning.js';
const surf={type:'asphalt',h:0};
const flat={ground:()=>surf,near:()=>{},boxes:[]};
const input={gas:1,body:0,steer:0,brake:0,rear:0,pose:''};
const save={coins:500};
assert.equal(unlock(save,'voca'),false);
assert.equal(unlock(save,'radical'),true);
assert.equal(unlock(save,'radical'),false);
assert.equal(save.coins,50);
assert.equal(earnDistance(save,249),0);
assert.equal(earnDistance(save,2),10);
save.coins=1350;
assert.equal(locked(save,'violet'),null);
assert.equal(locked(save,'yzworks'),null);
assert.equal(SPECS.rrworks.base,'hornisse');
assert.equal(SPECS.rrworks.name,'Beta RR 125 2T');
assert.equal(Object.keys(SPECS).length,16);
console.log('Modell | Nm | PS | Vmax Garage / Fahrt | 0–50 / 0–100 in s');
for(const [id,esd] of [...Object.keys(SPECS).map(id=>[id,'S']),['violet','A'],['yzworks','A']]) {
 const b=new Bike(flat),s=b.spec=specOf(id,fitOf({},id,{esd}));
 b.reset(0,0,0);
 let speed=0,max=0,fifty, hundred;
 for(let i=0;i<120*65;i++){
  b.step(1/120,input);
  // Endlose Testgerade, ohne die Weltgrenze auszulösen.
  b.cx=b.x=b.z=b.cz=0;
  if(b.crash||!Number.isFinite(b.speed))break;
  speed=3.6*b.speed;max=Math.max(max,speed);
  if(speed>=50&&!fifty)fifty=(i/120).toFixed(1);
  if(speed>=100&&!hundred)hundred=(i/120).toFixed(1);
 }
 assert.equal(b.crash,0,id);
 assert.ok(Math.abs(speed-s.vmax)<1.1,id+' Vmax '+speed+' statt '+s.vmax);
 assert.equal(torqueAt(s,s.rpmPeak),s.torque);
 assert.ok(max>35 && max<190);
 console.log(id+(esd==='A'?' FMF':''),s.torque.toFixed(1),s.ps,s.vmax,speed.toFixed(1),fifty||'-',hundred||'-');
 b.spec=specOf(id,fitOf({},id,{esd,hard:'A',pops:'A'}));
 b.reset(0,0,0);
 const fx=new ExhaustFX();
 let cuts=0,pops=0;
 for(let i=0;i<120*15;i++){
   b.step(1/120,input);
   cuts+=fx.step(1/120,b,true).length;
   if(cuts && b.gear>0 && b.rpm>.7 && b.shift<=0)break;
 }
 assert.ok(cuts>0,id+' Hardcut');
 for(let i=0;i<100;i++){
   b.step(1/120,{...input,gas:0});
   pops+=fx.step(1/120,b,true).length;
 }
 assert.ok(pops>=2,id+' Pops');
}
