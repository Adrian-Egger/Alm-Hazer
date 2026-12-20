import assert from 'node:assert/strict';
import { FLEET, ORIGINAL } from './src/fleet.js';
import { SPECS } from './src/bike.js';
import { grantPart, locked, systemFor, unlock } from './src/credits.js';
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

// A player may own a different tuning part on each of the seven retired IDs.
// Exercise every subset with both switchable systems and a second load from JSON.
const gifts={rr555:'popsA',yz429:'hardA',yzfmf:'mapA',ruby:'luftA',midnight:'ritzK',factory:'reifA',classic:'kitA'};
const previous=Object.keys(gifts);
assert.deepEqual(new Set(previous),new Set(Object.keys(REPLACED)));
const current=[...new Set(Object.values(REPLACED))];
let migrations=0;
for(const bike of [...previous,'rr50',...current]){
  for(let rights=0;rights<4;rights++)for(let mask=0;mask<2**previous.length;mask++){
    const save={bike,coins:1111,gschenk:1,exhausts:{},own:{},paint:{},fit:{},
      quests:{stats:{fleet:4,catFleet:2},done:['catTime-2','left-1'],pin:'zone-1',bikes:{},catBikes:[]}};
    if(rights&1)save.exhausts.dbr=true;
    if(rights&2)save.exhausts.yzfmf=true;
    for(const [i,id] of previous.entries()){
      if(!(mask & (1<<i)))continue;
      const code=gifts[id];
      save.own[id]=[code];
      save.fit[id]={[code.slice(0,-1)]:code.at(-1)};
      save.paint[id]={main:'#00aa0'+i};
      save.quests.bikes[id]=i*81+1;
      save.quests.catBikes.push(id);
    }
    const next=migrateBikes(clone(save));
    assert.deepEqual(next,migrateBikes(JSON.parse(JSON.stringify(next))));
    assert.equal(next.coins,save.coins);
    assert.deepEqual(next.exhausts,save.exhausts);
    for(const k of ['stats','done','pin'])assert.deepEqual(next.quests[k],save.quests[k]);
    assert.equal(next.bike,REPLACED[bike]||bike);
    assert.equal(owns(next,'violet','esd','A'),!!(rights&1));
    assert.equal(owns(next,'yzworks','esd','A'),!!(rights&2));
    if(bike==='yz429')assert.equal(fitOf(next,'yzworks').esd,'S');
    for(const [i,key] of previous.entries()){
      const id=REPLACED[key],code=gifts[key];
      assert.equal(owns(next,id,code.slice(0,-1),code.at(-1)),!!(mask & (1<<i)));
      if(key===bike && save.paint[key])assert.equal(next.paint[id].main,save.paint[key].main);
    }
    for(const id of current){
      assert(!locked(next,id));
      const distance=previous.filter(k=>REPLACED[k]===id).map(k=>save.quests.bikes[k]||0);
      assert.equal(next.quests.bikes[id]||0,Math.max(...distance));
    }
    migrations++;
  }
}
let purchases=0;
for(const [id,cost] of [['radical',450],['voca',650],['rr125fmf',850],['puchti',350]]){
  for(let coins=0;coins<=2*cost;coins++){
    const save={coins};
    assert.equal(unlock(save,id),coins>=cost);
    assert.equal(unlock(save,id),false);
    assert.equal(save.coins,coins>=cost?coins-cost:coins);
    purchases++;
  }
}
console.log(migrations,'legacy profile combinations,',purchases,'repeated purchases checked');
