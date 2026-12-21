// Prüft die Zerlegepläne: jedes kaputte Teil ist erreichbar, keine Kreise, Schrauben passen zum Modell.
import assert from 'node:assert/strict';
import { planOf, crossOrder, tightOrder, stepFor, kindOf } from './src/engine-plan.js';
import { diagnose, ENGINES } from './src/wear.js';
import { OUTER_KEYS } from './src/repair.js';
for (const id of Object.keys(ENGINES)) {
  const p = planOf(id), keys = new Set(p.steps.map(s => s.k));
  for (const k of OUTER_KEYS) assert.ok(!keys.has(k), id + ': Schritt ' + k + ' gibt es außen und im Motor');
  for (const s of p.steps) for (const k of s.need) assert.ok(keys.has(k), id + ' ' + s.k + ' braucht ' + k);
  // ohne Kreise: jeder Schritt muss irgendwann abbaubar sein
  const out = new Set(); for (let pass = 0; pass < p.steps.length; pass++) for (const s of p.steps) if (s.need.every(k => out.has(k))) out.add(s.k);
  assert.equal(out.size, p.steps.length, id + ' hat einen Kreis');
  const w = { piston: p.e.two ? 1 : 0, valve: p.e.two ? 0 : 1, contact: p.e.two ? 0 : 1, crank: 1, fail: p.e.two ? 'kolben' : 'ventil', bend: 0 };
  for (const [k] of diagnose(id, w)) if (k !== 'heck') assert.ok(stepFor(p, k), id + ' erreicht ' + k + ' nicht');
  for (const s of p.steps.filter(s => s.cross)) { const o = crossOrder(s.n, s.first || 0); assert.equal(new Set(o).size, s.n, id + ' ' + s.k); assert.equal(new Set(tightOrder(s.n, s.first || 0)).size, s.n); }
}
assert.deepEqual(crossOrder(4), [0, 2, 1, 3]);
assert.equal(kindOf('violet'), 'ktm500'); assert.equal(kindOf('rr50'), 'am6');
console.log('Zerlegepläne geprüft:', Object.keys(ENGINES).map(id => kindOf(id) + ' ' + planOf(id).steps.length).join(', '));
