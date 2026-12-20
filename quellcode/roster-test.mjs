import assert from 'node:assert/strict';
import { FLEET, ORIGINAL } from './src/fleet.js';
import { SPECS } from './src/bike.js';
import { grantPart, locked, systemFor } from './src/credits.js';
import { fitOf, owns, specOf, price, slotsOf, toneOf } from './src/tuning.js';
import { REPLACED, migrateBikes } from './src/roster.js';
import { engine } from './src/engine.js';

const ids=[...Object.keys(FLEET),...ORIGINAL];
assert.equal(ids.length,16);
assert.deepEqual(new Set(Object.keys(SPECS)),new Set(ids));
for(const [id,name] of [['yzworks','Yamaha YZ450F'],['violet','KTM 500 EXC'],['rrworks','Beta RR 125 2T']])
  assert.deepEqual(ids.filter(k=>SPECS[k].name===name),[id]);
const clone=structuredClone;
const profile={
  bike:'rr555',coins:206,rec:{w:610},done:['flip'],bells:[1],
  fit:{rr555:{pops:'A'}, ruby:{kit:'A'}, classic:{hard:'A'}, yz429:{map:'A'}},
  own:{rr555:['popsA'],rrworks:['mapA'],ruby:['kitA'],classic:['hardA','kitA'],yz429:['mapA'],yzfmf:['popsA']},
  paint:{classic:{main:'#c12a51'},midnight:{main:'#001aff'},rr555:{rim:'#f7f7f7'}},
  quests:{stats:{fleet:3},done:['left-1'],pin:'other',bikes:{rr555:234,yz429:112,yzfmf:81,ruby:5},catBikes:['rr555','yz429']},
  exhausts:{dbr:true,yzfmf:true,radical:true}
};
for(const [old,id] of Object.entries(REPLACED)){
  assert(!ids.includes(old));
  const saved=migrateBikes({...clone(profile),bike:old});
  assert.equal(saved.bike,id);
  for(const key of ['coins','exhausts','rec','done','bells'])assert.deepEqual(saved[key],profile[key]);
  for(const key of ['stats','pin','done'])assert.deepEqual(saved.quests[key],profile.quests[key]);
  assert.equal(saved.quests.bikes.rrworks,234);
  assert.equal(saved.quests.bikes.yzworks,112);
  assert.deepEqual(saved.quests.catBikes,['rrworks','yzworks']);
  assert.deepEqual(saved.own.violet,['hardA','kitA']);
  assert.deepEqual(saved.own.rrworks,['mapA','popsA']);
  assert.deepEqual(saved.own.yzworks,['mapA','popsA']);
  assert.equal(saved.fit.violet.hard,'A');
  assert.equal(saved.fit.violet.kit,'A');
  assert.equal(saved.fit.rrworks.pops,'A');
  assert.equal(saved.paint.rrworks.rim,'#f7f7f7');
  if(profile.paint[old])assert.deepEqual(saved.paint[id],profile.paint[old]);
  if(systemFor(id))assert.equal(fitOf(saved,id).esd,old==='yz429'?'S':'A');
  assert.deepEqual(migrateBikes(clone(saved)),saved);
  saved.paint[id]={};
  assert.deepEqual(migrateBikes(clone(saved)).paint[id],{});
}
for(const [id,key,cost,motor,trim] of [['violet','dbr',1350,'exc',1.055],['yzworks','yzfmf',1150,'yz429',1.035]]){
  const save={own:{},fit:{}};
  assert.equal(locked(save,id),null);
  const a=fitOf(save,id),b=fitOf(save,id,{esd:'A'});
  assert.equal(a.esd,'S');
  assert.equal(price(id,'esd','A'),cost);
  assert.equal(slotsOf(id).filter(([k])=>k==='esd').length,1);
  assert.equal(owns(save,id,'esd','A'),false);
  assert.deepEqual(specOf(id,a).curve,engine(motor,{},1).curve);
  assert.deepEqual(specOf(id,b).curve,engine(motor,{},trim).curve);
  assert(toneOf(id,b).vol>toneOf(id,a).vol);
  grantPart(save,id,'esd','A');
  grantPart(save,id,'esd','A');
  assert.deepEqual(save.exhausts,{[key]:true});
  assert(owns(save,id,'esd','A'));
  assert.equal(fitOf(save,id).esd,'A');
  save.fit[id]={esd:'S'};
  assert.equal(fitOf(save,id).esd,'S');
  assert(owns(save,id,'esd','A'));
}
console.log('16 entries, 7 saved bike IDs, 2 interchangeable systems');
