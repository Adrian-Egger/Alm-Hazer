import assert from 'node:assert/strict';
import { Bike, SPECS, TIPPING_ANGLE } from './src/bike.js';
import { fitOf, specOf } from './src/tuning.js';
import { isWheelie } from './src/wheelie.js';

const flat = { ground: () => ({ type: 'asphalt', h: 0 }), near() {}, boxes: [] };
const dt = 1 / 120;
const pull = { gas: 1, body: 1, brake: 0, rear: 0, steer: 0, pose: '' };
function bike(id = 'rrworks') {
  const b = new Bike(flat);
  b.spec = specOf(id, fitOf({}, id));
  b.reset(0, 0, 0);
  return b;
}
const angle = b => b.P - b.Ps;
function ride(b, seconds, extra = {}) {
  const input = { ...pull, ...extra };
  for (let i = 0; i < Math.round(seconds / dt); i++) {
    b.step(dt, input);
    assert.ok(!b.crash && Number.isFinite(b.P), b.spec.id + ' ' + b.why);
  }
}
for (const id of Object.keys(SPECS)) {
  // Ohne Korrektur überzieht jedes Bike bei Dauervollgas.
  const uncorrected = bike(id);
  for (let i = 0; i < 10 / dt && !uncorrected.crash; i++) uncorrected.step(dt, pull);
  assert.ok(uncorrected.crash && angle(uncorrected) > 1, id);

  const b = bike(id);
  assert.equal(!!b.spec.angelEye, id === 'rrworks');
  ride(b, .25, {body: 0, gas: 0});
  b.stunt.toggle(3, b);
  assert.equal(b.stunt.selected, 0);
  assert.equal(b.stunt.key, 0);
  // Simulierte Tastendrücke im 100-ms-Takt, auch während aller vier Tricks.
  for (let i = 0; i < 18 && angle(b) < .72; i++) ride(b, .1);
  assert.ok(isWheelie(b) && angle(b) >= .72, id);
  for (const stunt of [1, 2, 3, 4]) {
    b.stunt.toggle(stunt, b);
    for (let i = 0; i < 30; i++) {
      const gas = Number(angle(b) < .76 || b.speed < 6);
      const rear = Number(angle(b) > .85 && b.om > -.23);
      ride(b, .1, {gas, rear, steer: stunt % 2 ? .4 : -.4});
      assert.ok(isWheelie(b) && angle(b) > .54 && angle(b) < .95 && !b.scr, id);
    }
    assert.equal(b.stunt.key, stunt, id);
    assert.ok(b.stunt.age >= 2.99, id);
    assert.ok(b.stunt.weights[stunt] > .99, id);
  }
  ride(b, 1.4, {gas: 0, rear: 1});
  assert.equal(b.stunt.selected, 4);
  assert.equal(b.stunt.key, 0);
  assert.ok(!isWheelie(b) && angle(b) < .16, id);
  b.stunt.toggle(4, b);
  assert.equal(b.stunt.selected, 0);
  // Bei bereits fahrendem Motorrad muss der Lenkerzug ebenfalls funktionieren.
  const rolling = bike(id);
  ride(rolling, 1.2, {body: 0});
  assert.ok(!isWheelie(rolling));
  for (let i = 0; i < 17 && angle(rolling) < .72; i++) ride(rolling, .1);
  assert.ok(isWheelie(rolling) && angle(rolling) >= .72, id);
}

// Ein Trick ändert nur die Pose. Auch beim Abbremsen darf er weder den
// Kipppunkt verschieben noch die Nickbewegung stabilisieren.
const seated = bike(), posing = bike();
for (const b of [seated, posing]) ride(b, .9);
assert.ok(angle(seated) > .67 && angle(seated) < TIPPING_ANGLE);
for (const key of [1, 2, 3, 4]) {
  posing.stunt.toggle(key, posing);
  for (const [seconds, gas, rear] of [[.22, 1, 0], [.08, 0, 1], [.25, 0, 0]]) {
    for (const b of [seated, posing]) ride(b, seconds, {gas, rear});
    assert.equal(posing.stunt.key, key);
    assert.deepEqual([posing.P, posing.om, posing.speed], [seated.P, seated.om, seated.speed]);
  }
}

// Die gleiche Eingabe (nur Shift) wirkt auf den zwei Seiten des Kipppunkts unterschiedlich.
const low = bike();
ride(low, .50);
ride(low, .65, {gas: 0});
const below = angle(low);
ride(low, 1, {gas: 0});
assert.ok(below < TIPPING_ANGLE && angle(low) < below - .05 && low.om < 0);
ride(low, .6);
assert.ok(low.om > 0);

const high = bike();
ride(high, 1.10);
const above = angle(high);
ride(high, .5, {gas: 0});
assert.ok(above > TIPPING_ANGLE && angle(high) > above + .04);
const peak = angle(high);
ride(high, .12, {gas: 0, rear: 1});
ride(high, .35, {gas: 0});
assert.ok(isWheelie(high) && angle(high) < peak - .03);
high.stunt.toggle(1, high);
ride(high, 1, {gas: 0});
assert.equal(high.stunt.key, 1);
high.stunt.toggle(1, high);
assert.equal(high.stunt.key, 0);
high.stunt.toggle(2, high);
ride(high, 2.1, {body: 0, gas: 0});
assert.ok(!high.wh && high.stunt.key === 0 && high.stunt.selected === 2);
ride(high, .8);
assert.ok(isWheelie(high) && high.stunt.key === 2);
high.doCrash('Test');
assert.equal(high.stunt.selected, 0);
high.reset(0, 0, 0);
assert.ok(high.stunt.weights.every(x => x === 0) && high.rearHold === 0 && high.pullTime === 0);

const scrape = bike();
ride(scrape, 1.8);
ride(scrape, 1.3, {scrape:true});
assert.ok(scrape.scr > 0);
ride(scrape, .48, {gas: 0, rear: 1});
assert.ok(scrape.om < 0 && !scrape.scr);
// Weit hinter dem Kipppunkt überschlägt es das Bike rasch, mit V wird geschliffen.
for (const v of [false, true]) {
  const b = bike();
  let t = 0, crossed = -1;
  for (; t < 6 && !b.crash; t += dt) {
    const gas = Number(angle(b) < TIPPING_ANGLE + .25);
    b.step(dt, {...pull, gas, scrape: v});
    if (crossed < 0 && angle(b) > TIPPING_ANGLE + .25) crossed = t;
  }
  if (v) assert.ok(!b.crash || b.why !== 'Hintn obi' || t - crossed > 2, 'scrape');
  else assert.ok(b.crash && b.why === 'Hintn obi' && t - crossed > .9 && t - crossed < 3, 'loop ' + (t - crossed));
  if (!v) console.log('Überschlag nach', (t - crossed).toFixed(2), 's');
}
console.log('Manuelle Balance, Hinterbremse, Schleifen, Überschlag und Tricks geprüft.');
