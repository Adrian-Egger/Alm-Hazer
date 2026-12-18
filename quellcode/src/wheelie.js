// Die Ziffer entspricht der Pose. Sprungtricks haben einen eigenen Zustand.
export const WHEELIE_TRICKS = [
  null, ['Catwalk links', 450], ['Catwalk rechts', 450], ['Side Kick', 500], ['Seat Stand', 550]
];

// Auch die 50er kommen schon bei Schrittgeschwindigkeit aufs Hinterrad.
export function isWheelie(b) {
  return b.wh && !b.crash && !b.air && b.P - b.Ps > .22 && b.speed > 1;
}

// Gedämpfte Winkel-Federn. Ein Impuls wandert vom Becken über den
// Oberschenkel zum Stiefel. Die Kräfte bleiben im Fahrer-Rig.
class Spring {
  constructor(frequency, damping, rest = 0) {
    this.omega = 2 * Math.PI * frequency;
    this.drag = 2 * damping * this.omega;
    this.value = rest;
    this.velocity = 0;
  }
  step(dt, target) {
    this.velocity += dt * ((target - this.value) * this.omega ** 2 - this.drag * this.velocity);
    this.value += dt * this.velocity;
  }
}

const limit = x => Math.max(-1, Math.min(1, x));
class Catwalk {
  phase = 0;
  balance = new Spring(2.4, .75);
  thigh = new Spring(1.7, .56);
  knee = new Spring(2.1, .52);
  sway = new Spring(1.5, .58);
  ankle = new Spring(2.7, .46);
  pitch = new Spring(3.2, .8, .8);

  update(dt, b) {
    if (dt <= 0) return;
    const drive = limit((b.acc || 0) / 7);
    const lift = limit((b.om || 0) / 1.8);
    const turn = limit((b.lean || 0) * 1.7 + (b.lrV || 0) * .5 + (b.st || 0) * .28);
    const pitch = Math.max(.35, Math.min(1.35, b.P));
    // Kleine Integrationsschritte halten die Federn auch bei wenig FPS stabil.
    const count = Math.ceil(Math.min(dt, .1) * 120);
    const h = Math.min(dt, .1) / count;
    for (let i = 0; i < count; i++) {
      this.phase += h * (4.4 + Math.min(30, b.speed) * .055);
      const step = Math.sin(this.phase);
      this.pitch.step(h, pitch);
      this.balance.step(h, .45 * drive + .55 * lift + .20 * step);
      this.thigh.step(h, .15 * step + .18 * drive - .22 * lift);
      this.knee.step(h, .15 * Math.cos(this.phase) - this.thigh.value * .54 + .16 * lift);
      this.sway.step(h, .11 * Math.sin(this.phase * .75) - .22 * turn);
      this.ankle.step(h, this.knee.value + this.thigh.value - .07 * this.knee.velocity);
    }
  }
}

export class WheeliePose {
  selected = 0;
  key = 0;
  age = 0;
  weights = [0, 0, 0, 0, 0];
  targets = [0, 0, 0, 0, 0];
  cat = new Catwalk();

  toggle(key, bike) {
    const active = isWheelie(bike);
    if (this.selected === key) this.selected = 0;
    else if (WHEELIE_TRICKS[key] && active) this.selected = key;
    this.start(active ? this.selected : 0);
  }

  start(key) {
    if (key !== this.key) {
      this.key = key;
      this.age = 0;
    }
  }

  update(dt, bike) {
    // Die Auswahl bleibt nach dem Absetzen erhalten. Nur die aktive Zeit
    // im Wheelie zählt zur Combo. Beide Füße gehen sonst auf die Rasten.
    const active = isWheelie(bike);
    this.start(active ? this.selected : 0);
    if (this.key) this.age += dt;
    // Zwei gekoppelte Filter, exakt integriert: kein Ruck im ersten Frame,
    // auch bei einem direkten Wechsel von links nach rechts.
    const t = dt * (active ? 12 : 23);
    const decay = Math.exp(-t);
    for (let i = 1; i < this.weights.length; i++) {
      const target = this.key === i ? 1 : 0;
      this.weights[i] = target + (this.weights[i] - target + t * (this.targets[i] - target)) * decay;
      this.targets[i] = target + (this.targets[i] - target) * decay;
      if (Math.abs(target - this.weights[i]) < .001 && Math.abs(target - this.targets[i]) < .001) {
        this.weights[i] = this.targets[i] = target;
      }
    }
    if (this.weights[1] + this.weights[2] > 0) this.cat.update(dt, bike);
  }
}
