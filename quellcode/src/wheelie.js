// Die Ziffer entspricht der Pose. Sprungtricks haben einen eigenen Zustand.
export const WHEELIE_TRICKS = [
  null, ['Fuß links', 450], ['Fuß rechts', 450], ['Side Kick', 500], ['Seat Stand', 550]
];

// Auch die 50er kommen schon bei Schrittgeschwindigkeit aufs Hinterrad.
export function isWheelie(b) {
  return b.wh && !b.crash && !b.air && b.P - b.Ps > .22 && b.speed > 1;
}

export class WheeliePose {
  selected = 0;
  key = 0;
  age = 0;
  weights = [0, 0, 0, 0, 0];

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
    const mix = 1 - Math.exp(-dt * (active ? 9 : 20));
    for (let i = 1; i < this.weights.length; i++) {
      const target = this.key === i ? 1 : 0;
      this.weights[i] += (target - this.weights[i]) * mix;
      if (Math.abs(target - this.weights[i]) < .001) this.weights[i] = target;
    }
  }
}
