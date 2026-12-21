// Run with node quest-test.mjs. No DOM, WebGL or writable profile required.
import assert from 'node:assert/strict';
import { migrateBikes } from './src/roster.js';
import { QuestBook } from './src/quests.js';

const goals = [['w50','Wheelie über 50 m'],['bell','Alle Glocken'],['kart','Kartbahn unter 38 Sekunden']];
let save = {rec:{wheelie:25},done:['kart'],bells:[1,2],best:0};
const rewards = new Map();
let stored;
const store = () => { stored = JSON.stringify(save); };
function open() {
  return new QuestBook(save,goals,store,q => {
    assert.equal(q.done,true);
    assert.ok(q.reward > 0);
    assert.ok(!rewards.has(q.id),'double reward for ' + q.id);
    rewards.set(q.id,q.reward);
    store();
  });
}
let book = open();
const item = id => book.list().find(q => q.id===id);
const counts = book.list().filter(q => !q.legacy).length;
assert.equal(counts,93);
assert.equal(new Set(book.list().map(q => q.id)).size,counts+goals.length);
assert.equal(item('kart').done,true);
assert.equal(item('w50').ratio,.5);
assert.equal(item('bell').value,2);
assert.equal(rewards.size,0);

const bike = {speed:10,surf:'asphalt',x:0,z:100,lean:0,thr:1,spec:{id:'rrworks',two:true},stunt:{key:0,age:0}};
const tricks = {act:{}};
const step = (n=1) => { for(let i=0;i<n;i++) book.step(.05,bike,tricks); };
book.pin('road-500');
step(400);
book.flush();
save = JSON.parse(stored);
book = open();
assert.equal(book.pinned().value,200);
book.pin('road-500');
assert.equal(book.pinned(),null);
book.pin('road-500');
step(600);
assert.equal(book.pinned(),null);
assert.equal(rewards.get('road-500'),50);
step(1000);
bike.crash = 1;
step();
bike.crash = 0;
step(1000);
assert.equal(item('safe-1500').done,false);
assert.deepEqual(save.done,['kart']);
assert.equal(book.pin('kart'),null);
book.pin('bell');
save.done.push('bell');
assert.equal(book.pinned(),null);

// Broken-up catwalks may total 60 m without counting as one 35 m hold.
const wheelie = d => tricks.act.w = {d,tricks:new Set([1,2])};
const hold = (side,age,frames) => { bike.stunt={key:side,age}; step(frames); };
wheelie(60);
hold(1,3,60);
hold(2,3,60);
book.trick('w',tricks.act.w);
assert.equal(item('switch-1').done,true);
assert.equal(item('catBest-35').value,30);
assert.equal(item('catTotal-250').value,60);
assert.equal(item('catTime-6').done,false);
wheelie(3);
book.trick('w',tricks.act.w);
assert.equal(item('catCount-5').value,1);

for (const id of ['rrworks','rr50','rr125','yzworks','puch']) {
  bike.spec.id = id;
  wheelie(100);
  tricks.act.w.tricks.add(3).add(4);
  hold(1,10,200);
  book.trick('w',tricks.act.w);
}
delete tricks.act.w;
for (let i=0;i<60;i++) for (const key of ['w','k','s','d']) book.trick(key,{d:90});

book.land({t:.4,clean:true,dist:4},{super:1});
assert.equal(item('jump-3').value,0);
for (let i=0;i<50;i++) {
  bike.x = i ? -165 : 905;
  bike.z = i ? 222 : -32;
  book.land({t:2,clean:true,flips:1,back:false,dist:20},{[['super','nohand','heel','nacnac'][i%4]]:1.2},bike);
}
for (const q of book.list().filter(q=>q.location)) {
  bike.x=q.location.x;
  bike.z=q.location.z;
  step();
}
for (const id of ['kart','drag','cross']) {
  for (let i=0;i<5;i++) {
    book.race(id,100-i);
    save.rec[id] = 100-i;
    book.combo(20000,8);
  }
}
Object.assign(bike,{x:0,z:458,man:true,tun:true,speed:40,surf:'gravel',lean:.5,thr:0});
step(3500);
Object.assign(bike,{surf:'dirt',tun:false});
bike.spec.two=false;
for (const id of ['rrworks','rr50','rr125','yzworks','puch','radical','voca','rr125fmf','puchti','violet','gelse','gams','hornisse','krampus','lawine','foehn']) {
  bike.spec.id = id;
  step(3500);
}
assert.deepEqual(book.list().filter(q=>!q.legacy && !q.done).map(q=>q.title),[]);
assert.equal(rewards.size,counts);
book.flush();
save = JSON.parse(stored);
book = open();
book.combo(1000000,12);
step(500);
assert.equal(rewards.size,counts);
assert.equal(book.list().filter(q=>q.done && !q.legacy).length,counts);
// Distinct completed Catwalks from 0.2 may now belong to one garage entry.
// Reusing that bike adds nothing. Landing on a new one must still give 3/3.
for(const [a,b,current] of [['yz429','yzfmf','yzworks'],['ruby','factory','violet']]){
  const old={bike:a,coins:0,rec:{},fit:{},own:{},paint:{},done:[],bells:[],
    quests:{stats:{catFleet:2},done:[],pin:'catFleet-3',bikes:{},catBikes:[a,b]}};
  const reward=q=>{if(q.id==='catFleet-3')old.coins+=q.reward;};
  const load=data=>new QuestBook(migrateBikes(data),goals,()=>{},reward);
  const land=(book,id)=>{
    book.bike={spec:{id}};
    book.trick('w',{d:10,catBest:10,catTotal:10,catTime:1,tricks:new Set([1])});
  };
  const migrated=load(old);
  assert.deepEqual(old.quests.catBikes,[current]);
  land(migrated,current);
  assert.equal(migrated.pinned().value,2);
  assert.equal(old.coins,0);
  land(migrated,'rrworks');
  assert.equal(old.quests.stats.catFleet,3);
  assert.equal(migrated.pinned(),null);
  assert.equal(old.coins,240);
  const reopened=load(JSON.parse(JSON.stringify(old)));
  land(reopened,'rr50');
  assert.equal(old.coins,240);
}
console.log(counts + ' quests passed, including rewards, pins, resets, legacy and persistence.');
