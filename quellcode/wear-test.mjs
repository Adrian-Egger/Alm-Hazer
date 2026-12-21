import assert from 'node:assert/strict';
import { Bike } from './src/bike.js';
import { fitOf, specOf } from './src/tuning.js';
import { Wear, diagnose, wearOf } from './src/wear.js';

const dt = 1 / 120;
const world = type => ({ ground: () => ({ type, h: 0 }), near() {}, boxes: [] });
function rig(id, type = 'asphalt') {
  const save = {}, b = new Bike(world(type)), w = new Wear(save, () => {});
  b.spec = specOf(id, fitOf({}, id)); b.reset(0, 0, 0); w.bind(id, b);
  return { save, b, w, run(sec, I) { for (let i = 0; i < sec / dt; i++) { b.step(dt, I); w.step(dt, b, I, b.surf); } } };
}
// Im Stand am Begrenzer: Zweitakter frisst nach rund einer halben Minute, Viertakter hält viel länger.
const rev = { gas: 1, brake: 1, rear: 0, body: 0, steer: 0 };
function seize(id) { const r = rig(id); let t = 0; while (!r.w.w.fail && t < 900) { r.run(1, rev); t++; } return [t, r]; }
const [t2, two] = seize('rr50'), [t4, four] = seize('yzworks');
assert.equal(two.w.w.fail, 'kolben'); assert.ok(t2 > 15 && t2 < 90, 'Zweitakt ' + t2);
assert.equal(four.w.w.fail, 'ventil'); assert.ok(t4 > t2 * 3, 'Viertakt ' + t4);
assert.ok(two.b.dead && diagnose('rr50', two.w.w).some(d => d[0] === 'kolben'));
assert.ok(diagnose('yzworks', four.w.w).some(d => d[0] === 'ventile'));
// Toter Motor: nur schieben, kein Vollgas mehr.
two.run(3, { gas: 1, brake: 0, rear: 0, body: 0, steer: 0 });
assert.ok(two.b.speed < 2.4 && two.b.speed > .5, 'schieben ' + two.b.speed);
// Wiese macht dreckig, Asphalt kaum.
const grass = rig('gams', 'grass'), road = rig('gams');
for (const r of [grass, road]) r.run(20, { gas: .6, brake: 0, rear: 0, body: 0, steer: 0 });
assert.ok(grass.w.w.dirt > .1 && road.w.w.dirt === 0, 'Dreck ' + grass.w.w.dirt);
// Krümmer: der 450er Viertakter wird heißer als die 50er.
assert.ok(four.w.hmax > two.w.hmax + 200);
// Dauerschleifen: das lange Kennzeichen der RR 50 bricht vor der flexiblen KTM.
function scrape(id) { const r = rig(id); r.run(1.8, { gas: 1, body: 1, brake: 0, rear: 0, steer: 0 }); let t = 0; while (!r.w.w.broken && t < 60 && !r.b.crash) { r.run(.1, { gas: 1, body: 1, brake: 0, rear: 0, steer: 0, scrape: true }); t += .1; } return [t, r]; }
const [tb, beta] = scrape('rr50'), [tk, ktm] = scrape('violet');
assert.ok(beta.w.w.bend > 0 || beta.w.w.broken, 'biegt');
assert.ok(tb < tk || !ktm.w.w.broken, `RR50 ${tb} KTM ${tk}`);
assert.ok(wearOf({}, 'x').bend === 0);
console.log(`Verschleiß geprüft: Kolbenreiber nach ${t2} s, Ventil nach ${t4} s, Heck RR50 ${tb.toFixed(1)} s / KTM ${tk.toFixed(1)} s.`);
