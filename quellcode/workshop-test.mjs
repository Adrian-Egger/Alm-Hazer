import assert from 'node:assert/strict';
import {WorkOrder} from './src/work-order.js';
import {engineOf,wearOf} from './src/wear.js';
import {SPECS} from './src/bike.js';
import {buildEngine} from './src/engine-model.js';
import {disposeScene} from './src/machine.js';
import * as T from 'three';

function complete(o,group,fit){
  const count=group.length;
  for(let n=0;n<550;n++){
    const s=o.active(group,fit);
    if(!s){
      assert.ok(group.every(s=>fit?o.fixed(s):s.phase==='out'),o.id+' unvollständig');
      return n;
    }
    const a=o.action(s,fit);
    assert.ok(a && a.kind!=='locked',o.id+' blockiert '+s.k+' '+a.label);
    if(a.kind==='ask'){
      assert.ok(!o.answer(s,'Falsch'));
      assert.ok(o.answer(s,o.questions[s.ask][1]));continue;
    }
    if(a.kind==='loosen'){
      const prev=a.b.state;
      assert.ok(!o.apply({...a,b:s.bolts[(a.b.i+1)%s.n]}));
      assert.equal(a.b.state,prev);
    }
    assert.ok(o.apply(a),o.id+' '+s.k+' '+a.kind);
    assert.ok(!o.apply(a),o.id+' doppelt '+s.k+' '+a.kind);
  }
  assert.fail('Werkstatt kommt nicht weiter, '+count+' Schritte');
}

let ops=0;
for(const id of Object.keys(SPECS)){
  const save={coins:9999},w=wearOf(save,id),two=engineOf(id).two;
  Object.assign(w,{fail:two?'kolben':'ventil',piston:+two,valve:+!two,crank:1,broken:1});
  const old=JSON.stringify(save);
  const training=new WorkOrder(id,w,true);
  ops+=complete(training,training.engine,false);
  ops+=complete(training,training.engine,true);
  assert.equal(training.settle(save),0);
  assert.equal(JSON.stringify(save),old);
  const shortcut=new WorkOrder(id,w);
  assert.ok(shortcut.quickLift()&&!shortcut.quickLift());
  ops+=complete(shortcut,shortcut.engine,false);
  assert.ok(!shortcut.quickFit());
  ops+=complete(shortcut,shortcut.engine,true);
  assert.ok(shortcut.quickFit()&&shortcut.done);
  assert.equal(JSON.stringify(save),old);
  const o=new WorkOrder(id,w);
  ops+=complete(o,o.bike,false);
  ops+=complete(o,o.engine,false);
  assert.equal(o.settle(save),0);
  assert.equal(JSON.stringify(save),old);
  ops+=complete(o,o.engine,true);
  ops+=complete(o,o.bike,true);
  assert.ok(o.done);
  const due=o.quote;
  assert.ok(due>0);
  assert.equal(o.settle(save),due);
  assert.equal(o.settle(save),0);
  assert.equal(save.coins,9999-due);
  assert.ok(!w.fail && !w.broken && !w.crank);
  const partial=new WorkOrder(id,w,true),s=partial.byKey.kdeckel;
  assert.ok(partial.apply(partial.action(s)));
  assert.ok(!partial.done);
  assert.ok(partial.apply(partial.action(s,true)));
  assert.ok(partial.apply(partial.action(s,true)));
  assert.ok(partial.done);
}

for(const id of ['rrworks','krampus','rr50','rr125','violet','yzworks','puch','puchti']){
  const m=buildEngine(id),{P,plan,A,root}=m;
  for(const s of plan.steps){
    assert.equal(A[s.k]?.length||0,s.n);
    for(const a of A[s.k]||[]){
      assert.ok(root.getObjectById(a.parent.id));
      assert.ok(Math.abs(a.dir.length()-1)<1e-8);
    }
    assert.ok(P[s.part]);
  }
  const span=new T.Box3().setFromObject(root).getSize(new T.Vector3());
  assert.ok(span.x>.14&&span.y>.17&&span.z>.16&&span.length()<.8);
  m.damage(['kolben','ringe','kurbel','ventile','kette']);
  m.setCrank(0);
  const top=P.piston.position.y;
  m.setCrank(Math.PI);
  assert.ok(Math.abs(top-P.piston.position.y-plan.e.stroke)<1e-8);
  m.damage([]);
  m.setCrank(4*Math.PI);
  assert.ok(Math.abs(top-P.piston.position.y)<1e-8);
  disposeScene(root,new Set(),Object.values(m.mats));
}
console.log('Werkstatt auf 16 Bikes komplett zerlegt und montiert, '+ops+' Aktionen, 8 Bauvarianten vermessen.');
