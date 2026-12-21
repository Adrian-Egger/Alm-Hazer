import { installFleet } from './fleet.js';
import { Works } from './works.js';
import { WheeliePose } from './wheelie.js';
import { addAngelEye } from './angel-eye.js';
import { engine, ignition, thrust } from './engine.js';
import * as THREE from 'three';
import { clamp, lerp, sstep, HALF } from './world.js';

const G = 9.81, LU = .2545, LF = .262, LT = .43, LS = .437, V3 = THREE.Vector3;
// Die Motor- und Getriebedaten kommen für alle Modelle aus engine.js.
export const SPECS = {
  gelse:   { name: 'Gelse', typ: 'Moped', txt: 'Zwei Gänge, schaltet von selber. Serie fährt sie 45 km/h. Mit dem Sportzylinder zieht sie kräftiger an.', pop: 12.5, two: true, s: .795, auto: true, r: .268, sit: [-.185, .24, .16], ft: [.135, .345, -.08], grip: [.300, 1.020, -.155], tail: [[-.325, .134], [-.322, .19], [-.20, .50]], tune: [.4, .4, .9] },
  gams:    { name: 'Gams 125', typ: 'Viertakt', txt: 'Leicht und gutmütig. Fürn Wheelie musst ordentlich am Lenker reißen.', pop: 8.2, two: false, s: .97, tune: [.38, .42, .95] },
  krampus: { name: 'Krampus 300', typ: 'Zweitakt', txt: 'Unten rum brav, dann reißt das Powerband an und hört nimmer auf. Nix für Nervöse.', pop: 6.6, two: true, pb: [.32, .46, .62, 1.22, .93], s: 1, tune: [.86, .82, .78] },
  hornisse: { name: 'Hornisse 125', typ: 'Zweitakt', txt: 'Unten schlaft sie. Ab 7.500 Touren kommt das Powerband, dann musst di festhalten.', pop: 7.4, two: true, pb: [.30, .60, .73, 1.20, .95], s: .97, slip: .535, tune: [.9, .8, .9] },
  lawine:  { name: 'Lawine 450', typ: 'Viertakt', txt: 'Druck aus jeder Drehzahl. Geht im Zweiten no von allein aufs Hinterrad.', pop: 5.6, two: false, s: 1, tune: [1, 1, .6] },
  foehn:   { name: 'Föhn 500', pro: true, typ: 'Viertakt', txt: 'Brutaler Druck von ganz unten. Die Nachbarn kennen di beim Vornamen.', pop: 5.4, two: false, s: 1, qs: .085 },
};
installFleet(SPECS);
for(const [id,spec] of Object.entries(SPECS))Object.assign(spec,engine(id,{kit:'S'},1));
const PHI0 = .80, K2 = 1.32;
// Befestigung des Hecks am Rahmen, relativ zur Hinterachse (vor, hoch) in Metern.
export function tailPivot(S) {
  const pts = S.tail || [[-.285 * S.s, .49 * S.s], [-.237 * S.s, .655 * S.s]];
  return [Math.min(...pts.map(p => p[0])) + .42, .5];
}
export const TIPPING_ANGLE = Math.PI / 2 - PHI0, LOOP_MARGIN = .34;

// Der Schwerpunkt über der Hinterachse ist ein instabiles Gleichgewicht.
// Vor dem Kipppunkt zieht die Schwerkraft die Front runter, dahinter steigt
// sie weiter. Gedämpft wird nur die Drehgeschwindigkeit.
function wheelieAcceleration(th, om, speed, throttle, body, rear, scrape, pullTime, brakeTime, calm = scrape) {
  // V übernimmt den Zug erst im laufenden Wheelie. Nach vorne lehnen
  // oder die Hinterbremse betätigen hat immer Vorrang vor der Hilfe.
  const assist = scrape && body >= 0 ? sstep(.34, .57, th) * sstep(1.2, 2.8, speed) : 0;
  const pull = Math.max(assist * .98, body, 0) * sstep(.15, .85, speed);
  // Der Zug am Lenker dauert nur so lange wie der erste Lastwechsel.
  // Gas und Bremse haben danach über den gesamten Winkel denselben Hebel.
  const stroke = 1 - sstep(.14, 0.46, pullTime);
  const torque = throttle * (1.08 + 11.8 * stroke * pull) * (1 - rear);
  const guide = assist * (1 - rear);
  const weight = guide * (2.16 - .5 * sstep(1, 1.4, th)) * pull - 3.15 * (1 - pull) + 2.4 * Math.min(0, body);
  const brake = rear * (3.15 + 6.9 * sstep(.15, .38, brakeTime));
  const gravity = 1.85 * Math.sin(th - TIPPING_ANGLE);
  // Deutlich hinter dem Kipppunkt hält den Fahrer nichts mehr: die Front kommt
  // schnell und ungebremst. Schleifen (V oder Heck am Boden) und die Hinterbremse
  // fangen das Bike weiterhin ab.
  const over = calm ? 0 : Math.max(0, th - TIPPING_ANGLE - LOOP_MARGIN) * (1 - rear);
  // progressiv: knapp drüber kippt es langsam weiter und bleibt rettbar, weit drüber ist es vorbei
  // Am Heck nur die Aufwärtsbewegung dämpfen. Ein verspäteter Druck
  // auf V kann etwas Schwung abfangen, aber keinen Überschlag zurücksetzen.
  const damp = guide * sstep(1, 1.38, th) * Math.max(0, om) * (1.1 + 6 * sstep(.72, 1.8, om));
  return gravity - damp + over * 14 + over * over * 60 + torque + weight - brake - (4 + 3.3 * Math.abs(om)) * om / (1 + 7 * over);
}
// Fahrwerk, alles je kg Masse: Radstand -XR..XF um den Schwerpunkt, Hoehe HC, statisch SAG eingefedert, Federweg CM
const XR = .70, HC = .64, RW = .305, SAG = .10, CM = .27, HY = HC - RW, EXT = HY + SAG, KI = .30, KR = 52, KF = 46;
const MU = { asphalt: 1, gravel: .66, dirt: .74, grass: .56, mud: .42 };

export class Bike {
  constructor(world) { this.w = world; this.ev = []; this.spec = SPECS.gams; this.reset(-12, 154, -1.35); }
  reset(x, z, yaw) {
    this.stunt = new WheeliePose();
    this.why = '';
    this.rearHold = 0;
    this.pullTime = 0;
    this.scrHit = undefined; this.overrev = 0; this.missT = 0;
    Object.assign(this, { x, z, yaw, vx: 0, vz: 0, P: 0, om: 0, stop: 0, som: 0, lean: 0, st: 0, thr: 0, gear: 0, rpm: .16, air: false, airT: 0, vy: 0, crash: 0, beta: 0, spin: 0, spinF: 0, cutTimer:0, cutCount:0, cut:false, limiterHold:0, flip: 0, rot: 0, yawV: 0, surf: 'asphalt', shift: 0, pose: 0, poseK: '', slideV: 0, lrV: 0, bail: null, cr: SAG, cf: SAG, Fr: 5, Ff: 5, off: 0, fT: 0, acc: 0, wh: false, scr: 0, press: 0, hitOm: 0 });
    this.L = 1.485 * this.spec.s; this.XF = this.L - XR; this.y = this.gh(x, z); const f = this.fwd(); this.Pg = this.Ps = this.P = Math.atan2(this.gh(x + f.x * this.L, z + f.z * this.L) - this.y, this.L);
    const c = Math.cos(this.P), s = Math.sin(this.P); this.cx = x + f.x * (XR * c - HY * s); this.cz = z + f.z * (XR * c - HY * s); this.Y = this.y + RW + XR * s + HY * c; this.place();
  }
  // Ruhelage der Hinterachse im Rahmen, daran haengt das sichtbare Modell
  place() { const f = this.fwd(), c = Math.cos(this.P), s = Math.sin(this.P), o = XR * c - HY * s; this.hx = this.cx - f.x * o; this.hz = this.cz - f.z * o; this.hy = this.Y - XR * s - HY * c; const e = this.cr - SAG; this.x = this.hx - f.x * s * e; this.z = this.hz - f.z * s * e; this.y = this.hy + c * e - RW; }
  emit(n, d) { this.ev.push([n, d]); }
  gh(x, z) { return this.w.ground(x, z).h; }
  slope() { const f = this.fwd(); return Math.atan2(this.gh(this.x + f.x * this.L, this.z + f.z * this.L) - this.y, this.L); }
  fwd() { return { x: -Math.sin(this.yaw), z: -Math.cos(this.yaw) }; }
  get speed() { return Math.hypot(this.vx, this.vz); }

  // Verbogenes oder abgerissenes Heck verschiebt den Schleifpunkt.
  tailPoint(a, b) {
    const [pa, pb] = tailPivot(this.spec), t = this.tailBend || 0, cut = this.tailCut ? .38 : 1;
    const da = (a - pa) * cut, db = (b - pb) * cut, c = Math.cos(t), s = Math.sin(t);
    return [pa + da * c + db * s, pb - da * s + db * c];
  }
  rollMiss(dt) {
    if (!this.missRate || this.dead) { this.missT = 0; return; }
    this.missT = Math.max(0, (this.missT || 0) - dt);
    if (!this.missT && Math.random() < this.missRate * dt) this.missT = .07 + Math.random() * .08;
  }
  step(dt, I) {
    const S = this.spec, w = this.w; if (S.auto) this.man = false; if (this.gear >= S.g.length) this.gear = S.g.length - 1;
    if (this.crash) { this.stepCrash(dt); return; }
    let f = this.fwd(), r = { x: -f.z, z: f.x };
    let vf = this.vx * f.x + this.vz * f.z, vs = this.vx * r.x + this.vz * r.z; const v = Math.hypot(vf, vs);
    this.st += clamp(I.steer - this.st, -dt * 5.5, dt * 5.5); this.thr += clamp(I.gas - this.thr, -dt * 9, dt * 5); if (this.dead) this.thr = 0;
    const G0 = w.ground(this.x, this.z); this.surf = G0.type;
    const mu = MU[G0.type] * (S.mu ? S.mu[G0.type] || 1 : 1);
    // Getriebe, automatisch
    const gs = S.g; if (this.shift > 0) this.shift -= dt; else if (this.man) { // selber schalten
      const w = Math.sign(this.want || 0); this.want = (this.want || 0) - w; if (w > 0 && this.gear < gs.length - 1) { this.gear++; this.shift = S.qs || .12; this.emit('shift'); } else if (w < 0 && this.gear) { this.gear--; this.shift = .07; const o = vf / gs[this.gear] - 1; if (o > .04 && !this.air) { this.emit('ueberdreht', o); this.overrev = Math.max(this.overrev || 0, o); this.kick = (Math.abs(this.st) > .15 ? Math.sign(this.st) : Math.abs(this.lean) > .08 ? Math.sign(this.lean) : Math.random() < .5 ? 1 : -1) * Math.min(1, .45 + o * 1.1); } this.emit('down'); }
    } else {
      // Bei Vollgas einen kurzen Zündaussetzer abwarten, dann schalten.
      const hardShift=S.hard && this.thr>.88 && !this.air && this.gear<gs.length-1;
      if(!hardShift)this.limiterHold=0;
      else if(vf>=gs[this.gear]*.984 || this.limiterHold>0)this.limiterHold+=dt;
      if ((hardShift ? this.limiterHold>=.075 : vf>gs[this.gear]*.97) && this.gear<gs.length-1 && !this.air) { this.limiterHold=0; this.gear++; this.shift = S.qs || .16; this.emit('shift'); } else if (this.gear && vf < gs[this.gear - 1] * (S.pb && this.thr > .8 ? S.pb[2] + .03 : .62)) { this.gear--; this.shift = S.qs || .1; this.emit('down'); } }
    let tr = Math.max(S.idle, vf / gs[this.gear]); if (tr < (S.slip && !this.gear ? .72 : .5)) tr = Math.max(tr, S.idle + this.thr * (S.slip && !this.gear ? S.slip : S.pb ? .39 : .42)); if (this.air) tr = Math.max(tr, .25 + this.thr * .75);
    else { const sl = clamp((this.slideV - 1.5) / 5, 0, 1) * this.thr; tr += Math.max(0, .93 - tr) * sl; if (Math.abs(this.lean) > .1 || sl > 0) tr = Math.min(tr, this.man ? Math.max(.965, vf / gs[this.gear]) : .965); } // Schraeglage: nur ein echter Drift hebt die Drehzahl, nie bis in den Begrenzer
    if (this.hitT > 0 && tr < .9) tr = Math.min(.93, tr + .10 * this.hitT / .5 * (this.hs || 0)); // Hinterrad schlupft kurz, Drehzahl schnalzt hoch
    const free = !this.air && I.brake > .5 && vf < 1.5 && this.thr > .1 && !this.wh; if (free) tr = Math.max(tr, S.idle + this.thr * (1.04 - S.idle)); // Bremse und Gas im Stand: Kupplung gezogen, dreht frei
    this.rpm += (Math.min(tr, this.man && !this.air ? 1.42 : 1.03) - this.rpm) * Math.min(1, dt * (this.air ? 6 : 14));
    if (this.dead) this.rpm = 0;
    const n = this.rpm;
    ignition(this,dt,S.hard, !this.air && (this.limiterHold>0 || vf/gs[this.gear]>=.984));
    if (S.pb && this.shift > 0 && this.inBand) { this.inBand = false; this.re = 1; } this.hitT = Math.max(0, (this.hitT || 0) - dt); const hk = this.hitT / .5 * (this.hs || 0);
    this.band = S.pb ? sstep(S.pb[1], S.pb[2], n) * (n < 1.01 ? 1 : .6) * this.thr : 0; if (this.band > .75 && !this.inBand && !free && this.shift <= 0) { const k = this.re ? .45 : 1; this.re = 0; this.hitT = .5; this.hs = k; this.emit('band', k); if (!this.wh && !this.air && Math.abs(this.lean) < .35 && this.gear < 3) this.om += .75 * k; } // der Schlag: Vorderrad wird leicht
    if (this.band < .3 && this.shift <= 0) this.re = 0; this.inBand = this.band > (this.inBand ? .4 : .75);
    const shaftRPM = S.limit * Math.min(1,Math.max(S.idle,vf/gs[this.gear]));
    const engagedRPM = this.gear===0 ? Math.max(shaftRPM,Math.min(n,.79)*S.limit) : shaftRPM;
    const driveForce = thrust(S,this.gear,engagedRPM);
    let acc = this.shift > 0 || free || this.cut || vf >= gs[this.gear] ? 0 :
      this.thr * Math.min(11.5,driveForce) * (this.health ?? 1);
    // Zündaussetzer bei kaputtem Kolben oder undichten Ventilen
    this.rollMiss(dt);
    if (this.missT > 0) acc = 0;
    // Motor aus: Bike im Schritttempo schieben
    if (this.dead) acc = !this.air && I.gas > .1 && vf < 2.2 ? 1.6 : 0;

    if (this.man) { this.limiterHold=0; const q = vf / gs[this.gear]; if (this.gear) acc *= lerp(.36, 1, sstep(.12, .52, q)) * (q > .5 ? 1 : Math.min(1, 2.4 * gs[0] / gs[this.gear])); if (q > 1) { acc = 0; vf -= Math.min(2.5 + 6.5 * clamp((q - 1) / .5, 0, 1), (q - 1) * 60) * (this.air ? 0 : mu) * dt; } else if (this.thr < .05 && vf > 2) vf -= q * q * 1.6 * dt; } // falscher Gang: zu hoch zieht er schlecht, zu niedrig steht er im Begrenzer
    // zu kleiner Gang: der Motor bremst das Hinterrad zum Stempeln, es verliert Haftung und kommt quer
    const ov = this.ov = this.man && !this.air && v > 5 ? clamp((vf / gs[this.gear] - 1.02) / .42, 0, 1) : 0; this.ot = ov ? (this.ot || 0) + dt : 0;
    if (this.kick && ov && !this.wh) vs -= this.kick * Math.min(.7, v * .03); this.kick = 0; // nur ein kleiner Zucker, das Bike bleibt gerade
    const fr = this.air ? 0 : I.brake, rb = this.air ? 0 : Math.max(I.rear, this.lockT > 0 ? 1 : 0), wheelie = this.wh, stoppie = this.stop > .02, drifting = !this.air && Math.abs(vs) > 2 && v > 5, load = clamp((this.Fr + this.Ff) / G, .25, 1.5);
    this.rearHold = wheelie && rb > .05 ? this.rearHold + dt : 0;
    const rearForce = wheelie ? rb * lerp(.48, 1, sstep(.15, .38, this.rearHold)) : rb;
    // ---------------- Reifen quer, Lenken
    let want = 0, dec = 0;
    if (!this.air) {
      let grip = 12.5 * mu * load; if (rb && v > 3) grip *= .34; else if (ov > .05) grip *= lerp(.95, .72, ov); else if (drifting && this.thr > .35) grip *= .46; else if (drifting) grip *= .72;
      if (this.thr > .8 && S.a > 8 && Math.abs(this.st) > .75 && v < 17 && v > 5 && !wheelie) grip *= .72; if (this.hitT > 0) grip *= 1 - .22 * this.hitT / .5 * (this.hs || 0);
      const cs = (w.ground(this.x + r.x * .5, this.z + r.z * .5).h - w.ground(this.x - r.x * .5, this.z - r.z * .5).h); if (G0.type !== 'asphalt' && Math.abs(cs) < 1.2) vs -= G * cs * .55 * dt;      // Hangabtrieb
      const before = Math.hypot(vf, vs); vs += clamp(-vs * 9, -grip, grip) * dt; if (drifting) vf += (before - Math.hypot(vf, vs)) * .62 * Math.sign(vf);
      if (this.scr > .05) vf -= Math.sign(vf) * Math.min(Math.abs(vf), 1) * (2.3 + (G0.type === 'asphalt' ? 0 : 2.5)) * dt;
      let roll = S.rolling + (this.thr < .05 && vf > 1 ? (S.two ? .55 : 1.04) * (.6+this.rpm) : 0); { const k = S.knob ? .5 : 1; if (G0.type === 'mud') roll += (1.8 + Math.abs(vf) * .07) * k; else if (G0.type === 'grass') roll += (1.1 + Math.abs(vf) * .085) * k; else if (G0.type === 'gravel') roll += .6 * k; else if (G0.type === 'dirt') roll += (.5 + Math.abs(vf) * .02) * k; else if (S.knob) roll += .25; }
      vf -= (Math.sign(vf) * Math.min(Math.abs(vf), 1) * roll + S.c * vf * Math.abs(vf)) * dt;
      const A = (wheelie ? 5.5 : stoppie ? 3 : 10.8) * lerp(1, mu, .8) * Math.min(1, load + .15), wmax = Math.min(Math.abs(vf) * .36, A / Math.max(v, 1)); want = -this.st * wmax * Math.sign(vf || 1);
      if (rb && v > 4 && !wheelie) want -= this.st * 1.5; else if (ov > .05 && !wheelie) want += Math.sin(this.ot * 21) * .16 * ov * Math.exp(-this.ot * 1.6); if (drifting) { want += clamp(-vs / v, -1, 1) * 1.35; want -= this.st * .72 * this.thr; }
      if (wheelie) { // nur ein Rad am Boden: Fahrer verlagert das Gewicht, das Bike kippt weich, daraus entsteht die Kurve
        const L = this.st * lerp(.10, .36, sstep(2, 9, v)); this.lrV += ((L - this.lean) * 16 - this.lrV * 7.5) * dt; this.lean += this.lrV * dt; this.yawV += (-G * Math.tan(this.lean) / Math.max(v, 5.5) * Math.sign(vf || 1) - this.yawV) * Math.min(1, dt * 7);
      } else { this.lrV = 0; this.yawV += (want - this.yawV) * Math.min(1, dt * 9 * Math.min(1, load + .2)); }
      this.yaw += this.yawV * dt; this.beta = v > 4 ? Math.atan2(vs, Math.abs(vf)) : 0; this.slideV = Math.abs(vs);
      const tl = clamp(-Math.atan(v * this.yawV / G) * .95, -.92, .92); if (!wheelie) this.lean += (tl - this.lean) * Math.min(1, dt * 8); if (Math.abs(this.beta) > 1.32 && v > 9) return this.doCrash('Lowside');
    } else { // Luft: Drehen und Whip
      this.yawV += (-I.steer * (I.rear ? 5.2 : 1.1) - this.yawV) * Math.min(1, dt * 4); this.yaw += this.yawV * dt; this.rot += this.yawV * dt; this.lean += (I.steer * (I.rear ? .35 : .75) - this.lean) * Math.min(1, dt * 5); if (!I.rear && !I.steer && Math.abs(this.rot) < 1.2) { const c = -this.rot * 3.2 * dt; this.yaw += c; this.rot += c; }
    }
    if (fr && vf < .6 && this.thr < .05) vf = Math.max(vf - 3 * dt, -2);
    // ---------------- Fahrwerk: ein Koerper in der Laengsebene, zwei gefederte Raeder
    const vf0 = vf, wx = this.air ? this.vx : f.x * vf + r.x * vs, wz = this.air ? this.vz : f.z * vf + r.z * vs; this.cx += wx * dt; this.cz += wz * dt;
    const F = this.fwd(), XF = this.XF, body = I.body, sh = .10 * body, gnd = (xw, c) => { const C = Math.cos(this.P), s = Math.sin(this.P), o = xw * C + (EXT - c) * s, x = this.cx + F.x * o, z = this.cz + F.z * o, h = this.gh(x, z), h2 = this.gh(x + F.x * .22, z + F.z * .22), h0 = this.gh(x - F.x * .22, z - F.z * .22); const up = h2 - h > .6 || h - h0 > .6; return { h, s: up ? 0 : Math.atan2(h2 - h0, .44) }; };
    const gr = gnd(-XR, this.cr), gf = gnd(XF, this.cf), C0 = Math.cos(this.P); this.Pg = C0 < .45 && !this.air ? gr.s : Math.atan2(gf.h - gr.h, Math.max(this.L * Math.abs(C0), .6)); this.Ps += clamp(this.Pg - this.Ps, -1.1 * dt, 9 * dt); const th = this.P - this.Ps;
    // Ab dem zweiten Gang begrenzt die Zugkraft am Hinterrad den ersten
    // Lenkerimpuls. Ein schon balancierter Wheelie bleibt beim Schalten frei.
    const lift = this.dead ? 0 : this.gear === 0 ? 1 :
      lerp(sstep(3.2, 8.6, driveForce * (this.health ?? 1)), 1, sstep(.15, .35, th));
    const N = 4, h = dt / N; let ax = 0, land = 0, FR = 0, FF = 0; const drive = acc * lerp(1, mu, .25);
    for (let k = 0; k < N; k++) {
      const C = Math.cos(this.P), s = Math.sin(this.P); let fy = -G, tq = 0; const W = [];
      for (const [xw, g, key, K] of [[-XR, gr, 'cr', KR], [XF, gf, 'cf', KF]]) {
        if (key === 'cr' && this.wh && !this.air && s > .8) { // fast senkrecht: Federbein liegt flach, Hinterrad traegt direkt
          const c = this.cr + (.05 + SAG * .9 * C - this.cr) * Math.min(1, h * 8), Yt = g.h + RW + XR * s + (EXT - c) * C; if (Yt > this.Y - .12) { this.cr = c; this.Y = Yt; this.vy = Math.tan(g.s) * vf; W.push([key, g, -XR * C + (EXT - c) * s, -XR * s - (EXT - c) * C - RW, -Math.sin(g.s), Math.cos(g.s), G]); FR += G / N; continue; }
        }
        if (key === 'cf' && this.wh && s > .8) { this.cf = 0; continue; }
        const c0 = this[key]; let c = C > .3 ? EXT - (this.Y + xw * s - g.h - RW) / C : this.Y - g.h < .55 ? 9 : -1; if (c <= 0) { this[key] = Math.max(0, c0 - 2.2 * h); continue; }
        if (c > CM + .30) { if (this.air || v < 8) { if (!this.air && v < 8) { this.vx *= -.3; this.vz *= -.3; this.cx -= wx * dt * 2; this.cz -= wz * dt * 2; this.place(); return; } } if (this.air && C < .3 || !this.air || c > 1.2) return this.doCrash(this.air ? 'Verlandet' : 'Wand'); }
        // Geschwindigkeit des Kontaktpunkts senkrecht zum Boden
        const rx = xw * C + (EXT - Math.min(c, CM)) * s, ry = xw * s - (EXT - Math.min(c, CM)) * C - RW, nx = -Math.sin(g.s), ny = Math.cos(g.s), vn = (vf - this.om * ry) * nx + (this.vy + this.om * rx) * ny; if (this.air) land = Math.max(land, -vn);
        let Fn = K * c - vn * (vn < 0 ? 5 : 7) + (c > .2 ? 420 * (c - .2) : 0); Fn = clamp(Fn, 0, 130);
        if (c > CM) { const j = vn < 0 ? -vn / (1 + (rx * ny - ry * nx) ** 2 / KI) : 0; this.vy += j * ny; vf += j * nx * .35; this.om += j * (rx * ny - ry * nx) / KI * .55; this.Y += (c - CM) * .5; c = CM; }
        this[key] = c; W.push([key, g, rx, ry, nx, ny, Fn]); if (key === 'cr') FR += Fn / N; else FF += Fn / N;
      }
      const R_ = W.find(q => q[0] === 'cr'), F_ = W.find(q => q[0] === 'cf'); let al = 0;
      for (const [key, g, rx, ry, nx, ny, Fn] of W) {
        const m = mu * 1.55 * Math.max(Fn, 1.5); let t = 0; const mv = Math.sign(vf) * Math.min(1, Math.abs(vf) * 2);
        if (key === 'cr') { t += clamp(drive, -m, m); t -= mv * Math.min(m * .9, (drifting ? 2.6 : 4.2) * mu * rearForce); } else t -= mv * Math.min(m, 7.6 * mu * fr * (wheelie ? 0 : 1)); if (key === 'cr' && fr && !wheelie) t -= mv * Math.min(m * .5, 1.9 * mu * fr);
        const fx = t * ny + Fn * nx * .9, f_ = Fn * ny - t * nx; ax += fx / N; fy += f_; const sx = rx + sh; tq += (sx * f_ - ry * t * ny - ry * Fn * nx * .4) / KI; vf += fx * h;
      }
      const rearOnly = R_ && !F_, frontOnly = F_ && !R_;
      if (rearOnly && !this.air && (C > .2 || this.wh)) { // Wheelie: Balance um die Hinterachse
        al = wheelieAcceleration(th, this.om, v, this.thr * lift, body, rb, I.scrape && !this.dead, this.pullTime, this.rearHold, I.scrape || this.scr > 0);
        if ((body > 0 || I.scrape) && this.thr > 0) this.pullTime += h;
        this.vy += al * .62 * Math.max(0, C) * h;
      } else if (frontOnly && !this.air && (this.stop > .015 || fr) && v > .5) { // Stoppie: Balance um die Vorderachse
        const q = Math.max(0, -th); let sa = -G * .62 / K2 * Math.cos(q) * 1.2; if (fr && v > 1.2) sa += (9.2 * mu * fr * .60 + Math.max(0, -body) * 5.2) / K2 - Math.max(0, body) * 5; if (q > .4) sa -= (q - .4) * 7; al = -sa; this.om *= 1 - 2 * h; this.vy += sa * .70 * h;
      } else { al = tq; if (!this.air && W.length) {
        if (body > 0 && this.thr > .15 && !fr && !rb) al += lift * body * (S.pop + 12) * this.thr * sstep(.15, .81, vf);
        if (body < 0 && fr) al += body * 7;
        if (body > 0 && !fr && !rb && v > 4) al += lift * body * 2.2;
      } this.om *= 1 - (W.length ? 3.2 : 0) * h; }
      if (!W.length && this.air) { // Flug: Koerpereinsatz dreht, sonst richtet sich das Bike zur Flugbahn aus
        const path = Math.atan2(this.vy, Math.max(v, 3)) * (this.vy < 0 ? .8 : .55), turn = Math.abs(this.flip) > 2.2;
        if (Math.abs(body) > .1) al = clamp(body * 6.2 - this.om * 1.05, -9, 9) * 1.15; else { const e = Math.atan2(Math.sin(path - this.P), Math.cos(path - this.P)); al = (turn && Math.abs(e) > 1 ? 0 : clamp(e, -.8, .8) * 7) - this.om * 2.6; }
      }
      this.om = clamp(this.om + al * h, -9, 9); this.vy += fy * h; this.P += this.om * h; this.Y += this.vy * h; if (this.air) this.flip += this.om * h;
    }
    this.Fr += (FR - this.Fr) * Math.min(1, dt * 20); this.Ff += (FF - this.Ff) * Math.min(1, dt * 20); this.acc = ax;
    if (this.air) { const k = vf - vf0; this.vx += f.x * k; this.vz += f.z * k; } else { if (Math.abs(vf) < .3 && !this.thr && !fr && Math.abs(Math.sin(this.Pg)) < .12) vf *= 1 - 4 * dt; this.vx = f.x * vf + r.x * vs; this.vz = f.z * vf + r.z * vs; }
    const rearOn = FR > 0, frontOn = FF > 0; this.wh = !this.air && rearOn && !frontOn && th > .05; this.fT = frontOn && !rearOn && !this.air ? this.fT + dt : 0; this.stop = this.fT > .03 && (fr || this.stop > .02) ? Math.max(0, this.Ps - this.P) : 0; if (this.stop > 1.1) return this.doCrash('Überschlag'); if (this.wh && th > 2) return this.doCrash('Hintn obi'); if (!this.air && !this.wh && C0 < .25 && Math.abs(th) > 1.25) return this.doCrash('Hintn obi');
    if (frontOn) this.pullTime = 0;
    this.place();
    // Schleifen: Kennzeichenhalter oder Heck setzt am Boden auf
    let sc = false; if (this.wh && th > 1) { const f2 = this.fwd(); for (const [a0, b0] of S.tail || [[-.285, .49], [-.237, .655]]) { const q = S.tail ? 1 : S.s, [a, b] = this.tailPoint(a0 * q, b0 * q), C = Math.cos(this.P), s = Math.sin(this.P), o = a * C - b * s, hh = this.hy + a * s + b * C - this.gh(this.hx + f2.x * o, this.hz + f2.z * o); if (hh < .006) { sc = true; this.tx = this.hx + f2.x * o; this.tz = this.hz + f2.z * o; this.ty = this.hy + a * s + b * C - hh; if (hh < 0) this.P += clamp(hh / Math.max(.3, b * s - a * C), -.08, 0); } } }
    if (sc) {
      if (!this.scr) { this.hitOm = this.scrHit = this.om; this.emit('scrape', this.om); if (this.om > 1.95) return this.doCrash('Hintn obi'); }
      this.om = Math.min(this.om, 0);
      this.scr = .12;
      // Das Heck verträgt kurzen Bodenkontakt. Zum Entlasten hinten anbremsen.
      const stress = (.15 + .45 * this.thr + .03 * drive + (I.scrape ? .12 : 0)) * (I.scrape ? .76 : 1) - 2.5 * rb;
      this.press = clamp(this.press + stress * dt, 0, 1);
      if (this.press >= 1) return this.doCrash('Hintn obi');
      if (v < 2) this.om -= .9;
      this.place();
    } else {
      this.scr = Math.max(0, this.scr - dt);
      // Kurz federnde Kennzeichenträger sollen den Druck nicht auf null setzen.
      if (!this.scr) this.press = this.wh ? Math.max(0, this.press - (.9 + 2.5 * rb) * dt) : 0;
    }
    if (!rearOn && !frontOn) { this.off += dt; if (!this.air && this.off > .05) { this.air = true; this.airT = this.off; this.flip = 0; this.rot = 0; this.yawV *= .3; this.stop = 0; this.wh = false; this.om = clamp(this.om, -1.2, 1.6); this.x0 = this.x; this.z0 = this.z; this.emit('jump'); } if (this.air) this.airT += dt; }
    else {
      this.off = 0; if (this.air) {
        const sl = rearOn && frontOn ? this.Pg : rearOn ? gr.s : gf.s, d = Math.atan2(Math.sin(this.P - this.Pg), Math.cos(this.P - this.Pg)), F2 = this.fwd(), al = this.vx * F2.x + this.vz * F2.z, side = Math.abs(Math.atan2(this.vx * -F2.z + this.vz * F2.x, al)), vn = land;
        if (d > 1.0 || d < -.75 || vn > 21 || this.pose > .55 && this.airT > .25) return this.doCrash(this.pose > .55 ? 'Haxn no oben' : 'Verlandet'); if (side > 1.0 && v > 4 && side < 2.3) return this.doCrash('Quer aufkemma');
        this.air = false; this.Ps = this.Pg; this.P = this.Pg + d; this.om = clamp(this.om * .35, -3, body > .1 ? 1 : .2); if (side > 2.3) { this.yaw += Math.PI; this.P = -this.P; const F3 = this.fwd(); this.cx = this.x - F3.x * 0; this.cz = this.z; this.Pg = this.Ps = -this.Pg; this.place(); }
        this.emit('land', { t: this.airT, vn, flips: Math.round(Math.abs(this.flip) / 6.283 + (Math.abs(this.flip) > 4.6 ? .12 : -.2)), back: this.flip > 0, spin: Math.round(Math.abs(this.rot) / Math.PI) * 180, dist: Math.hypot(this.x - this.x0, this.z - this.z0), clean: Math.abs(d) < .25 }); this.airT = 0;
      }
    }
    if (Math.abs(this.x) > HALF - 12 || Math.abs(this.z) > HALF - 12) { this.vx *= -.4; this.vz *= -.4; this.x = clamp(this.x, 13 - HALF, HALF - 13); this.cx = clamp(this.cx, 13 - HALF, HALF - 13); this.cz = clamp(this.cz, 13 - HALF, HALF - 13); this.place(); }
    const tv = this.air ? this.spin : vf / .305 + (this.slideV > 2 ? this.thr * 14 : 0); this.spin = this.air ? lerp(this.spin, vf / .305 + this.thr * 30, dt * 3) : I.rear && v > 3 ? this.spin * (1 - 8 * dt) : tv; this.spinF = this.Ff < .05 || this.air ? this.spinF * (1 - .5 * dt) : vf / .3;
    this.collide();
    this.stunt.update(dt, this);
  }

  collide() {
    const f = this.fwd();
    for (const q of [.15, 1.35]) {
      const px = this.x + f.x * q, pz = this.z + f.z * q, py = this.y + (this.air ? Math.sin(this.P) * q : 0);
      const push = (nx, nz, d, kind) => {
        const vn = -(this.vx * nx + this.vz * nz); this.x += nx * d; this.z += nz * d; this.cx += nx * d; this.cz += nz * d; this.hx += nx * d; this.hz += nz * d;
        if (vn > 0) { const lim = kind === 'leit' ? 8.5 : kind === 'reifen' ? 9 : kind === 'zaun' || kind === 'tunnel' ? 8 : 6; if (vn > lim) { this.vx += nx * vn * 1.35; this.vz += nz * vn * 1.35; this.doCrash({ kuh: 'Muuuh!', baum: 'Baum', haus: 'Hauswand', auto: 'Blechschaden', heu: 'Heuballen', leit: 'Leitschiene', zaun: 'Weidezaun', mast: 'Mast', rentner: 'Hoit aus, Bua!', tunnel: 'Tunnelwand' }[kind] || 'Eini grennt'); return true; } this.vx += nx * vn * 1.15; this.vz += nz * vn * 1.15; if (vn > 2) this.emit('thump', vn / 8); }
      };
      let hit = false;
      this.w.near(px, pz, c => { if (hit || py > c.h) return; const dx = px - c.x, dz = pz - c.z, R = c.r + .28, d = Math.hypot(dx, dz); if (d < R && d > .001) hit = push(dx / d, dz / d, R - d, c.kind); });
      if (hit) return;
      for (const b of this.boxesNow || this.w.boxes) {
        const dx = px - b.x, dz = pz - b.z; if (Math.abs(dx) > b.r + 1 || Math.abs(dz) > b.r + 1 || py > b.top) continue;
        const lx = dx * b.c - dz * b.s, lz = dx * b.s + dz * b.c, ex = b.hw + .28 - Math.abs(lx), ez = b.hd + .28 - Math.abs(lz); if (ex <= 0 || ez <= 0) continue;
        const [nx, nz, d] = ex < ez ? [Math.sign(lx) * b.c, -Math.sign(lx) * b.s, ex] : [Math.sign(lz) * b.s, Math.sign(lz) * b.c, ez];
        if (b.kind === 'auto') { const k = this.vx * nx + this.vz * nz - (b.vx * nx + b.vz * nz); if (-k > 6) { this.vx = b.vx * .6 + nx * 3; this.vz = b.vz * .6 + nz * 3; this.x += nx * d; this.z += nz * d; return this.doCrash('Blechschaden'); } }
        if (push(nx, nz, d, b.kind)) return;
      }
    }
  }
  doCrash(why) {
    this.stunt = new WheeliePose();
    this.wh = false;
    if (this.crash) return; this.crash = .001; this.why = why; const v = this.speed; this.emit('crash', why); this.gy = this.y; this.slideSide = Math.sign(this.lean || this.beta || 1) || 1; this.cp = this.P; this.stop = 0; this.cvy = this.air ? this.vy : 1 + v * .05; this.air = false;
    this.bail = { p: new V3(this.x - Math.sin(this.yaw) * .6, this.y + 1.2, this.z - Math.cos(this.yaw) * .6), v: new V3(this.vx * .95, 2.6 + v * .10, this.vz * .95), r: new THREE.Euler(0, this.yaw, 0), w: new V3(-2 - v * .22, (Math.random() - .5) * 3, (Math.random() - .5) * 4), rest: 0 };
  }
  stepCrash(dt) {
    this.crash += dt; const B = this.bail; const nx = this.x + this.vx * dt, nz = this.z + this.vz * dt; let blocked = false;
    this.w.near(nx, nz, c => { if (this.y < c.h && Math.hypot(nx - c.x, nz - c.z) < c.r + .5) blocked = true; }); for (const b of this.w.boxes) { const dx = nx - b.x, dz = nz - b.z; if (Math.abs(dx * b.c - dz * b.s) < b.hw + .5 && Math.abs(dx * b.s + dz * b.c) < b.hd + .5 && this.y < b.top) blocked = true; }
    if (blocked) { this.vx *= -.25; this.vz *= -.25; } else { this.x = nx; this.z = nz; }
    const g = this.gh(this.x, this.z); this.cvy -= G * dt; this.y += this.cvy * dt; if (this.y < g) { if (this.cvy < -3) this.emit('thump', Math.min(1, -this.cvy / 10)); this.y = g; this.cvy = Math.max(0, -this.cvy * .25); const k = Math.max(0, 1 - 7.5 * dt / Math.max(this.speed, .1)); this.vx *= k; this.vz *= k; }
    const s = Math.atan2(Math.sin(this.cp), Math.cos(this.cp)); this.cp = s + (this.slope() - s) * Math.min(1, dt * 4); this.P = this.cp; this.lean += (this.slideSide * 1.42 - this.lean) * Math.min(1, dt * 5); this.yaw += this.slideSide * -.25 * this.speed * dt * .4; this.spin *= 1 - dt; this.spinF *= 1 - dt; this.thr = 0; this.rpm += (this.spec.idle - this.rpm) * dt * 3;
    B.v.y -= G * dt; const q = B.p.clone().addScaledVector(B.v, dt); let bl = false; for (const b of this.w.boxes) { const dx = q.x - b.x, dz = q.z - b.z; if (Math.abs(dx * b.c - dz * b.s) < b.hw + .4 && Math.abs(dx * b.s + dz * b.c) < b.hd + .4 && q.y < b.top) bl = true; } this.w.near(q.x, q.z, c => { if (q.y < c.h && Math.hypot(q.x - c.x, q.z - c.z) < c.r + .35) bl = true; });
    if (bl) { B.v.x *= -.3; B.v.z *= -.3; } else B.p.copy(q);
    const gb = this.gh(B.p.x, B.p.z) + .2; if (B.p.y < gb) { B.p.y = gb; if (B.v.y < -2) { this.emit('thump', Math.min(1, -B.v.y / 9)); } B.v.y = Math.abs(B.v.y) * .28; const k = Math.max(0, 1 - 9 * dt / Math.max(Math.hypot(B.v.x, B.v.z), .1)); B.v.x *= k; B.v.z *= k; B.w.multiplyScalar(1 - 5 * dt); B.rest = Math.min(1, B.rest + dt * 1.6); }
    B.r.x += B.w.x * dt; B.r.y += B.w.y * dt * .5; B.r.z += B.w.z * dt; if (B.rest > 0) { const t = Math.round((B.r.x - Math.PI / 2) / Math.PI) * Math.PI + Math.PI / 2; B.r.x += (t - B.r.x) * Math.min(1, dt * 6 * B.rest); B.r.z *= 1 - dt * 3; }
  }
}

// ---------------------------------------------------------------- Sichtbares Modell mit IK-Fahrer
const Q = new THREE.Quaternion(), M4 = new THREE.Matrix4(), X = new V3(), Y = new V3(), Z = new V3(), T1 = new V3(), T2 = new V3();
function orient(o, from, to, fwd) { Y.subVectors(from, to).normalize(); Z.copy(fwd).negate(); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); X.crossVectors(Y, Z); M4.makeBasis(X, Y, Z); o.quaternion.setFromRotationMatrix(M4); o.position.copy(from); }
export function limb(a, b, root, target, l1, l2, pole) {
  T1.subVectors(target, root); let d = T1.length(); const t = target.clone(); if (d > (l1 + l2) * .999) { d = (l1 + l2) * .999; t.copy(root).addScaledVector(T1.normalize(), d); } T1.subVectors(t, root).normalize();
  const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), s = Math.sqrt(1 - c * c); T2.copy(pole).addScaledVector(T1, -pole.dot(T1)).normalize(); const j = root.clone().addScaledVector(T1, l1 * c).addScaledVector(T2, l1 * s);
  const p2 = T2.clone(); orient(a, root, j, p2); orient(b, j, t, p2);
}
const Q2 = new THREE.Quaternion(), E = new THREE.Euler(), V = (v, s) => new V3(v.x * s, v.y, v.z);
const geoCache = new WeakMap();
function suitGeo(m) { // Gewichte aus Blender (9 Werte) auf die vier staerksten je Punkt kuerzen
  if (geoCache.has(m.geometry)) return geoCache.get(m.geometry); const s = m.geometry, n = s.attributes.position.count, g = new THREE.BufferGeometry(), P = new Float32Array(n * 3), si = new Uint8Array(n * 4), sw = new Float32Array(n * 4), v = new V3(), W = [0, 1, 2].map(q => s.attributes['_w' + q]);
  for (let i = 0; i < n; i++) { v.fromBufferAttribute(s.attributes.position, i).applyMatrix4(m.matrixWorld).toArray(P, i * 3); const a = []; W.forEach((w, q) => a.push([w.getX(i), q * 3], [w.getY(i), q * 3 + 1], [w.getZ(i), q * 3 + 2])); a.sort((x, y) => y[0] - x[0]); const t = a[0][0] + a[1][0] + a[2][0] + a[3][0] || 1; for (let k = 0; k < 4; k++) { si[i * 4 + k] = a[k][1]; sw[i * 4 + k] = a[k][0] / t; } }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); for (const k of ['normal', 'uv', 'color']) if (s.attributes[k]) g.setAttribute(k, s.attributes[k]); g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); g.setIndex(s.index); geoCache.set(m.geometry, g); return g;
}
// Oberkante der Sitzbank 40 cm hinter dem Modellursprung und Steigung nach hinten.
function saddle(S) {
  if (S.saddle) return S.saddle;
  if (S.auto || S.cc) return {y: .787, slope: .045};
  if (S.angelEye) return {y: .941, slope: .16};
  if (S.base === 'foehn') return {y: .980, slope: .17};
  if (S.base === 'lawine') return {y: .940, slope: .17};
  if (S.base) return {y: .933, slope: .15};
  return S.pro ? {y: .957, slope: .11} : {y: .937, slope: .09};
}

// Das freie Bein pendelt im Schwerefeld. Aus beiden Segmentrichtungen
// entstehen Fußziel und Knieebene für denselben IK-Löser wie im Sitzen.
function catwalkLeg(cat, s, hip, foot, knee, weight) {
  const a = cat.pitch.value - .19 + cat.thigh.value;
  const b = a + clamp(1.34 + cat.knee.value, .75, 1.85);
  const out = s * .29 + cat.sway.value * .62;
  const heel = s * .12 + cat.sway.value;
  const upper = new V3(Math.sin(out), -Math.cos(out) * Math.cos(a), Math.cos(out) * Math.sin(a));
  const lower = new V3(Math.sin(heel), -Math.cos(heel) * Math.cos(b), Math.cos(heel) * Math.sin(b));
  foot.addScaledVector(hip, weight).addScaledVector(upper, LT * weight).addScaledVector(lower, LS * weight);
  knee.lerp(upper.sub(lower).normalize(), weight);
}

export class BikeView {
  constructor(gltf, rider, skin = m => m, S = {}) { this.S = S; this.r0 = S.r || .305;
    this.root = new THREE.Group(); this.root.rotation.order = 'YXZ'; this.tilt = new THREE.Group(); this.root.add(this.tilt);
    const m = this.m = gltf; this.tilt.add(m); const s = m.getObjectByName('bike').scale.x; this.s = s; m.position.set(0, -this.r0 * s, S.base ? -S.s * 1.485 / 2 : -.72 * s);
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material.map) o.material.map.anisotropy = 8; if (o.material.normalMap) o.material.normalMap.anisotropy = 4; if (o.material.name === 'drl') o.material.emissiveIntensity = 2.2; } });
    for (const n of ['chassis', 'swing', 'steer', 'fork', 'wheelF', 'wheelR']) { this[n] = m.getObjectByName(n); } this.b = m.getObjectByName('bike');
    if (this.b.userData.chainPath) this.works = new Works(this.b);
    // The new 555 already has the red hexagon built into its mask.
    if (S.angelEye && !S.edition) addAngelEye(this.steer);
    // Seitenstaender der 500 EXC hochklappen: um den Drehpunkt am Rahmen nach hinten schwenken
    if (S.base === 'foehn') m.traverse(o => { if (!/Seitenst/.test(o.name) || /Seitenst/.test(o.parent?.name || '')) return; const py = -.11, pz = .205, a = -1.48, c = Math.cos(a), s = Math.sin(a); o.rotation.x = a; o.position.set(0, py - (py * c - pz * s), pz - (py * s + pz * c)); });
    this.frontRadius = this.wheelF.userData.radius || S.rf || S.r || .30;
    this.rearRadius = this.wheelR.userData.radius || this.r0;
    this.armLength = Math.abs(this.wheelR.position.z) || .55;
    this.q0 = this.steer.quaternion.clone(); this.sw0 = this.swing.quaternion.clone(); this.fy = this.fork.position.y; this.b.updateMatrixWorld(true); this.by = this.b.position.y; this.ch0 = this.chassis.position.y; this.st0 = this.steer.position.y; this.sy0 = this.swing.position.y;
    this.grip = [1, -1].map(q => this.steer.worldToLocal(this.b.localToWorld(S.grip ? new V3(q * S.grip[0], S.grip[1], S.grip[2]) : new V3(q * .338, 1.128, -.291)))); this.wf = 0; this.wr = 0;
    this.r = new THREE.Group(); this.b.add(this.r); this.part = {}; const p = this.part;
    const rig = rider.getObjectByName('rig'), bind = JSON.parse(rig.userData.bind), src = rider.getObjectByName('suit'); this.wrist = new V3(...JSON.parse(rig.userData.wrist));
    const shade = o => o.traverse(q => { if (q.isMesh) { q.castShadow = q.receiveShadow = true; q.material = skin(q.material); } });
    const get = (n, k, par, mir) => { const o = rider.getObjectByName(n).clone(true); shade(o); (par || this.r).add(o); o.position.set(0, 0, 0); if (mir) o.scale.x *= -1; if (k) p[k] = o; return o; };
    // Gewand: ein durchgehendes Mesh an neun Knochen
    const names = Object.keys(bind), bones = [], inv = []; this.bq = {}; for (const n of names) { const b = new THREE.Bone(), m = new THREE.Matrix4().fromArray(bind[n]); this.r.add(b); p[n] = b; bones.push(b); inv.push(m.clone().invert()); this.bq[n] = new THREE.Quaternion().setFromRotationMatrix(m).invert(); }
    src.updateWorldMatrix(true, true); const skel = new THREE.Skeleton(bones, inv);
    src.traverse(q => {
      if (!q.isMesh) return; const g = suitGeo(q), me = new THREE.SkinnedMesh(g, skin(q.material)); me.frustumCulled = false; me.castShadow = me.receiveShadow = true; this.r.add(me); me.bind(skel, new THREE.Matrix4()); (this.suit ||= []).push(me);
    });
    get('head', 'head'); for (const i of [0, 1]) { get('hand', 'hand' + i, null, i); get('foot', 'foot' + i, null, i); get('shaft', null, p['sh' + i], i); }
    this.rot0 = new THREE.Quaternion().setFromRotationMatrix(this.b.matrixWorld.clone().invert().multiply(this.steer.matrixWorld)).invert();
    this.seat = saddle(S);
    this.hip = new V3(0, .995, .13); this.pitchT = -.42; this.twist = 0; this.foot = [0, 0]; this.p = {};
  }
  // Cockpit views retain the skinned sleeves and gloves. Reuse the same
  // bones and vertex buffers, with a second index buffer for arms.
  cockpit(active) {
    if (!!this.inCockpit === active) return;
    this.inCockpit = active;
    for (let i=0;i<2;i++) {
      this.part["foot"+i].visible=!active;
      this.part["sh"+i].visible=!active;
    }
    for (const me of this.suit) {
      if (!me.outer) {
        const g=me.outer=me.geometry, ix=g.index, skin=g.attributes.skinIndex;
        const bones=me.skeleton.bones;
        const sleeve=i=>{const b=bones[skin.getX(i)];return b===this.part.fa0||b===this.part.fa1||b===this.part.ua0||b===this.part.ua1;};
        const indices=[];
        for (let j=0;j<(ix?.count ?? skin.count);j+=3) {
          const a=ix?ix.getX(j):j,b=ix?ix.getX(j+1):j+1,c=ix?ix.getX(j+2):j+2;
          if(sleeve(a)||sleeve(b)||sleeve(c))indices.push(a,b,c);
        }
        if(indices.length) {
          me.inner=new THREE.BufferGeometry();
          for(const [name,attr] of Object.entries(g.attributes))me.inner.setAttribute(name,attr);
          me.inner.setIndex(indices);
        }
      }
      me.visible=!active||!!me.inner;
      me.geometry=active&&me.inner?me.inner:me.outer;
    }
  }
  // Match the projected shoulders to the eye relief of the selected lens.
  // The target stays on the actual grip even in a tight turn.
  cockpitArms(cam) {
    const p=this.part;
    const local=M4.copy(this.b.matrixWorld).invert().multiply(cam.matrixWorld).clone();
    for(let i=0;i<2;i++) {
      const s=i?-1:1,hand=p['hand'+i];
      const wrist=V(this.wrist,s).applyQuaternion(hand.quaternion).add(hand.position);
      const shoulder=new V3(.205*s,-.155,.10).applyMatrix4(local);
      const pole=new V3(s*.82,-.82,.29).transformDirection(local);
      if(shoulder.distanceTo(wrist)>LU+LF-.001)
        shoulder.sub(wrist).setLength(LU+LF-.001).add(wrist);
      limb(p['ua'+i],p['fa'+i],shoulder,wrist,LU,LF,pole);
    }
  }
  update(dt, B, I, idle) {
    const L = this, k = Math.min(1, dt * 9), f = B.fwd(), r = L.r0, S = L.S, sit = S.sit || [0, 0, 0];
    if (B.crash) { L.root.position.set(B.x, B.y + r, B.z); B.comp = 0; } else { L.root.position.set(B.hx, B.hy - .305 + r, B.hz); B.comp = SAG - (B.cr + B.cf) / 2; } // Steigung zuerst, dann Schraeglage, dann erst der Wheelie: so kippt das Bike zur Fahrbahn und dreht sich nicht um die eigene Achse
    L.ww = B.crash ? 0 : clamp((L.ww || 0) + (B.wh ? dt * 8 : -dt * 4), 0, 1); const up = L.ww * Math.atan2(Math.sin(B.P - B.Ps), Math.cos(B.P - B.Ps)); L.root.rotation.set(B.P - up, B.yaw, 0);
    // Schraeglage um die Aufstandslinie
    const le = B.lean; L.tilt.quaternion.setFromAxisAngle(Z.set(0, 0, 1), -le).multiply(Q.setFromAxisAngle(X.set(1, 0, 0), up)); L.tilt.position.set(Math.sin(le) * -r * 0 + (B.air ? 0 : -r * Math.sin(-le) * 0), 0, 0); if (!B.air) { L.tilt.position.y = -r + r * Math.cos(le) + (B.crash ? Math.abs(Math.sin(le)) * .12 : 0); L.tilt.position.x = r * Math.sin(le); }
    const sr = B.crash ? 0 : B.cr - SAG, sf = B.crash ? 0 : B.cf - SAG; L.swing.quaternion.copy(L.sw0).premultiply(Q.setFromAxisAngle(X.set(1, 0, 0), -sr / L.armLength)); L.fork.position.y = L.fy + clamp(sf, -.10, .14);
    // Spin kommt aus der Physik in rad/s für 305 mm hinten und 300 mm vorne.
    // Umrechnen auf den tatsächlichen Abrollradius. Gabel und Schwinge bleiben unabhängig.
    // A 50/14 sprocket pair and a 116-link chain return to phase after
    // 406 rear wheel turns. Wrapping at one turn makes the pinion jump.
    L.wr = (L.wr - B.spin * dt * .305 / L.rearRadius) % (2 * Math.PI * (L.works ? 406 : 1));
    L.wf = (L.wf - B.spinF * dt * .300 / L.frontRadius) % (2 * Math.PI);
    L.wheelR.rotation.set(L.wr, 0, 0);
    L.wheelF.rotation.set(L.wf, 0, 0);
    L.works?.update(L,B);
    const sa = B.crash ? .5 : clamp(-B.beta * .85, -.6, .6) * (B.air ? 0 : 1) - B.st * clamp(1 - B.speed / 12, .05, 1) * .5 + (B.air ? B.lean * .5 : 0) + (B.wh ? B.st * .5 * clamp(1 - B.speed / 12, .05, 1) - B.lean * .22 : 0); L.sa = lerp(L.sa || 0, sa, k); L.steer.quaternion.copy(L.q0).multiply(Q.setFromAxisAngle(Y.set(0, 1, 0), L.sa));
    if (B.crash && B.bail) return this.ragdoll(dt, B);
    // Fahrerhaltung
    if (L.r.parent !== L.b) { L.b.add(L.r); L.r.position.set(0, 0, 0); L.r.rotation.set(0, 0, 0); }
    const wh = clamp((B.P - B.Ps) * 2.2, 0, 1), air = B.air ? 1 : 0, rough = B.surf !== 'asphalt' && B.speed > 5 ? 1 : 0, stand = B.wh ? 0 : Math.max(air, rough * .8, B.stop * 2 > 1 ? 1 : B.stop * 2), dr = clamp(Math.abs(B.beta) * 2.2 - .25, 0, 1) * (1 - air), hard = clamp(Math.abs(B.lean) * 1.8 - .75, 0, 1) * (1 - air) * (1 - wh), body = I.body;
    let hy = .995 + stand * .16 - wh * .02, hz = .13 + wh * .07 + stand * .10 + Math.max(0, -body) * -.1 + Math.max(0, body) * (.04 + air * .08) + B.stop * .25, hx = (B.lean * .13 + wh * (B.st * .07 + B.lean * .10)) * (1 - air), tp = -.40 - stand * .38 + wh * .13 + Math.max(0, body) * .08 - Math.max(0, -body) * .25 + B.stop * .35;
    const [, left, right, side, both] = B.stunt.weights;
    const cat = B.stunt.cat, walk = left + right, seat = L.seat;
    const trick = walk + side + both, supportZ = S.auto ? .44 : .57;
    const supportY = seat.y + .09 + (supportZ - .40) * seat.slope;
    const seated = B.wh || (!air && wh > .65);
    const back = seated ? sstep(.10, .65, B.P - B.Ps) : 0;
    const vt = seated ? sstep(1.0, 1.45, B.P - B.Ps) : 0;
    const ps = B.pose, pk = B.poseK; if (ps > 0) { if (pk === 'super') { hy = lerp(hy, 1.42, ps); hz = lerp(hz, .62, ps); tp = lerp(tp, -1.38, ps); } if (pk === 'nohand') { tp = lerp(tp, .22, ps); hy = lerp(hy, 1.04, ps); hz = lerp(hz, .16, ps); } if (pk === 'nacnac') { hy = lerp(hy, 1.2, ps); hx = lerp(hx, -.16, ps); } if (pk === 'heel') { hy = lerp(hy, 1.22, ps); } }
    hy += sit[0]; hz += sit[1]; tp += sit[2];
    // Auch beim Schleifen bleiben Hüfte und Stiefel unten. Nur bei einem
    // gewählten Trick wechselt der Fahrer von den Rasten auf die Bank.
    if (seated) {
      hx *= .16;
      hz = .19 + .08 * back;
      hy = seat.y + (hz - .40) * seat.slope + .063;
      tp = -.31 + .34 * back - .18 * vt;
    }
    if (trick) {
      // Das Standbein trägt die Hüfte über dem hinteren Sitzende.
      // Beim Aufstellen wandert die Hüfte nach vorn, der Blick bleibt oben.
      const balance = cat.balance.value;
      const angle = .68 + .47 * (cat.pitch.value - .8) - .07 * balance;
      const height = .803 - .028 * Math.abs(balance);
      hx = hx * (1 - trick) + .034 * (right - left) - cat.sway.value * .11 * walk;
      hz = hz * (1 - trick) + .40 * (side + both) + (supportZ - height * Math.sin(angle)) * walk;
      hy = hy * (1 - trick) + (seat.y + .405) * (side + both) + .043 * both + (supportY + height * Math.cos(angle)) * walk;
      tp = tp * (1 - trick) - .98 * side - 1.07 * both - (1.55 + .36 * (cat.pitch.value - .8) + .09 * balance) * walk;
    }
    if (idle) { hx -= .075; hy -= .022; hy += Math.sin(performance.now() / 900) * .004; }
    L.hip.x += (hx - L.hip.x) * k; L.hip.y += (hy - (seated ? 0 : B.comp * .5) - L.hip.y) * k; L.hip.z += (hz - L.hip.z) * k; L.pitchT += (tp - L.pitchT) * k; L.twist += (clamp(L.sa * .5 + B.st * -.1, -.4, .4) - L.twist) * k;
    const p = L.part, qT = new THREE.Quaternion().setFromEuler(new THREE.Euler(L.pitchT, L.twist, (B.lean * (.28 - .16 * wh) - (L.sl = lerp(L.sl || 0, B.st * wh, k * .6)) * .13) * (1 - air), 'YXZ')); p.torso.position.copy(L.hip); p.torso.quaternion.copy(qT);
    const at = (x, y, z) => new V3(x, y, z).applyQuaternion(qT).add(L.hip);
    L.b.updateWorldMatrix(false, true); const inv = L.b.matrixWorld.clone().invert(), toB = inv.multiply(L.steer.matrixWorld);
    const gq = new THREE.Quaternion().setFromRotationMatrix(toB).multiply(L.rot0);
    const wrists = L.grip.map((g, i) => g.clone().applyMatrix4(toB).add(V(L.wrist, i ? -1 : 1).applyQuaternion(gq)));
    // Unterschiedliche Lenkerhöhen und Sitzbänke: beim Zurücklehnen nur so
    // weit nach hinten rutschen, wie es die Arme am jeweiligen Griff erlauben.
    if (walk && !ps) {
      // Beim Aufstehen beide Hände fest am Lenker halten, auch beim Einlenken.
      for (let i = 0; i < 2; i++) {
        const offset = at(i ? -.188 : .188, .467, -.025).sub(wrists[i]);
        const reach = LU + LF - .006;
        if (offset.lengthSq() > reach * reach) L.hip.addScaledVector(offset, reach / offset.length() - 1);
      }
      p.torso.position.copy(L.hip);
    } else if (back && !ps) {
      for (let i = 0; i < 2; i++) {
        const shoulder = at(i ? -.188 : .188, .467, -.025).sub(wrists[i]);
        const reach = Math.sqrt(Math.max(0, (LU + LF - .003) ** 2 - shoulder.x ** 2 - shoulder.y ** 2));
        L.hip.z -= Math.max(0, shoulder.z - reach) * back;
      }
      p.torso.position.copy(L.hip);
    }
    const gaze = lerp(clamp(-(B.P - B.Ps) * .55 - .05 - vt * .25, -.75 - vt * .4, .3), -cat.pitch.value - .09, walk);
    p.head.position.copy(at(0, .60, -.02)); p.head.quaternion.setFromEuler(new THREE.Euler(gaze + (ps > 0 && pk === 'super' ? .3 * ps : 0), L.twist + clamp(-B.st * .3 + B.beta * -.5, -.6, .6), B.lean * .55 * (1 - air), 'YXZ'));
    for (const i of [0, 1]) {
      const s = i ? -1 : 1, h = wrists[i];
      const free = ps > 0 && pk === 'nohand' ? sstep(0, 1, ps) : 0;
      if (free) h.lerp(at(s * .66, .70, .05), free);
      limb(p['ua' + i], p['fa' + i], at(s * .188, .467, -.025), h, LU, LF, T1.set(s * .9, .30 + B.lean * -s * .3, .35).clone()); L.setHand(i, gq, free, s);
      const on = !seated && B.slideV > 0 && (dr > .05 || hard > .05) && Math.sign(B.lean || -B.beta) === s ? Math.max(dr, hard) : 0; L.foot[i] += ((on > .2 ? 1 : 0) - L.foot[i]) * Math.min(1, dt * 7);
      const ft = S.ft ? new V3(s * S.ft[0], S.ft[1], S.ft[2]) : new V3(s * .172, .468, .150), o = L.foot[i]; ft.lerp(T1.set(s * .50, .40 + .0, -.42), o); const knee = new V3(s * (.24 + o * .5 + Math.max(0, L.sl * s) * .75), .35, -1); // im Wheelie geht das kurveninnere Knie auf
      if (idle && i) { ft.set(-.235, .104, .075); knee.set(-.35, .2, -1); }
      let loose = o * .6; if (ps > 0) { const e = sstep(0, 1, ps); if (pk !== 'nohand' && !(pk === 'nacnac' && i)) loose = e; if (pk === 'super') { ft.lerp(T1.set(s * .13, 1.35, 1.42), e); knee.set(s * .2, -1, 0); } if (pk === 'nacnac' && !i) { ft.lerp(T1.set(-.62, 1.02, .62), e); } if (pk === 'heel') { ft.lerp(T1.set(s * .10, 1.30, -.62), e); knee.set(s * 1, .3, 0); } }
      const leg = at(s * .11, 0, 0);
      const planted = i ? right : left, trail = i ? left : right, kick = i ? 0 : side;
      const bank = planted + (i ? side : 0) + both;
      if (trick) {
        // Beim Umsteigen den Fuß im Bogen über die Kante führen. Die drei
        // Zielpunkte werden auch beim direkten Seitenwechsel gemischt.
        const arc = 4 * bank * (1 - bank);
        const z = .40 + s * .06 * both;
        ft.multiplyScalar(1 - trick);
        ft.addScaledVector(T1.set(s * (.025 + .04 * both), seat.y + .090 + (z - .40) * seat.slope, z), bank - planted);
        ft.addScaledVector(T1.set(s * .025, supportY, supportZ), planted);
        ft.addScaledVector(T1.set(s * .90, seat.y + .22, .61), kick);
        if (trail) catwalkLeg(cat, s, leg, ft, knee, trail);
        ft.x += s * .23 * arc;
        ft.y += .14 * arc;
        knee.lerp(T1.set(s * .68, .25, -1), bank - planted);
        knee.lerp(T1.set(s * .52, -Math.sin(cat.pitch.value), -Math.cos(cat.pitch.value)), planted);
        loose = lerp(loose, .95, trail + kick);
      }
      limb(p['th' + i], p['sh' + i], leg, ft, LT, LS, knee); L.setFoot(i, s, loose);
      if (bank) p['foot' + i].quaternion.slerp(Q.setFromEuler(E.set(-Math.atan(seat.slope), -s * .06, 0, 'YXZ')), bank);
      if (trail) p['foot' + i].quaternion.slerp(Q.setFromEuler(E.set(-cat.pitch.value - 1.15 - cat.ankle.value, -s * .21, -.18 * s - cat.sway.value, 'YXZ')), trail);
    }
  }
  setHand(i, gq, free, s) { // Hand bleibt am Griff oder folgt dem Unterarm
    const p = this.part, fa = p['fa' + i], h = p['hand' + i], q = fa.quaternion.clone().multiply(this.bq['fa' + i]); h.quaternion.copy(gq).slerp(q, free); h.position.set(0, -LF, 0).applyQuaternion(fa.quaternion).add(fa.position).sub(V(this.wrist, s).applyQuaternion(h.quaternion));
  }
  setFoot(i, s, loose) { const p = this.part, sh = p['sh' + i], f = p['foot' + i]; f.quaternion.setFromEuler(E.set(-.14, -s * .10, 0, 'YXZ')); Q.copy(sh.quaternion).multiply(Q2.setFromAxisAngle(X.set(1, 0, 0), -.42)); f.quaternion.slerp(Q, loose); f.position.set(0, -LS, 0).applyQuaternion(sh.quaternion).add(sh.position); }
  ragdoll(dt, B) {
    const L = this, b = B.bail, p = L.part, sc = L.root.parent; if (L.r.parent !== sc) sc.add(L.r); L.r.position.copy(b.p); L.r.rotation.copy(b.r);
    const fl = (1 - b.rest) * 1, t = B.crash * 9; p.torso.position.set(0, 0, 0); p.torso.rotation.set(0, 0, 0); p.head.position.set(0, .60, -.02); p.head.rotation.set(Math.sin(t) * .25 * fl, 0, 0);
    for (const i of [0, 1]) { const s = i ? -1 : 1; limb(p['ua' + i], p['fa' + i], new V3(s * .188, .467, -.025), new V3(s * (.50 + .1 * Math.sin(t + i)), .55 + Math.sin(t * 1.1 + i * 2) * .35 * fl, -.22 * fl), LU, LF, new V3(s, -.5, .4)); L.setHand(i, Q2.identity(), 1, s); limb(p['th' + i], p['sh' + i], new V3(s * .11, 0, 0), new V3(s * .26, -.78 + .2 * fl, (Math.sin(t + i * 3) * .4 - .1) * fl), LT, LS, new V3(s * .2, 0, -1)); L.setFoot(i, s, 1); }
  }
}
