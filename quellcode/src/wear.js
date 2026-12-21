// Verschleiß je Bike: Heck/Kotflügel, Dreck, Krümmerhitze und Motorschaden.
// Alle Werte bleiben im Spielstand unter save.wear[id] und werden in der
// Werkstatt (repair.js) zurückgesetzt. Die Zahlen sind an echte Werkstoffe
// und Motoren angelehnt, aber fürs Spiel gestaucht.
import { profile } from './fleet.js';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// Heck und Kotflügel. elastic: federt bis zu diesem Winkel (rad) zurück.
// rate: wie schnell sich das Teil darüber hinaus bleibend verbiegt.
// breakAt: bleibende Biegung, bei der es reißt. hit: Aufprall-Drehrate, die
// es sofort bricht. Stahl reißt nie, Carbon biegt kaum und bricht spröde.
export const FENDERS = {
  pp:     { name: 'Polypropylen', elastic: .10, rate: 1.0, max: .72, breakAt: .62, hit: 2.6, spring: .75 },
  ktm:    { name: 'Polypropylen, sehr flexibel', elastic: .16, rate: .75, max: .85, breakAt: .78, hit: 3.2, spring: .85 },
  yz:     { name: 'Polypropylen, steif', elastic: .07, rate: .8, max: .6, breakAt: .48, hit: 2.1, spring: .6 },
  plate:  { name: 'Langer Kennzeichenträger', elastic: .12, rate: 1.55, max: .7, breakAt: .5, hit: 2.3, spring: .7 },
  carbon: { name: 'Carbon', elastic: .05, rate: .12, max: .2, breakAt: .14, hit: 1.25, spring: .97 },
  steel:  { name: 'Stahlblech verchromt', elastic: .02, rate: 1.2, max: .62, breakAt: 9, hit: 99, spring: .1 },
};
export function fenderOf(id) {
  if (id === 'rrworks') return 'carbon';
  const b = profile(id);
  if (b === 'gelse') return 'steel';
  if (id === 'violet' || b === 'foehn') return 'ktm';
  if (id === 'yzworks' || b === 'lawine') return 'yz';
  if (/^(rr50|radical|voca|rr125|rr125fmf)$/.test(id)) return 'plate';
  return 'pp';
}

// Motoren wie im echten Vorbild. Der Föhn ist eine 500 EXC, die Lawine eine
// YZ450F, die Gams eine RR 125 4T, Hornisse und Krampus Beta-Zweitakter.
const E = (name, two, ccm, bore, stroke, cool, extra = {}) => ({ name, two, ccm, bore, stroke, cool, ...extra });
export const ENGINES = {
  rr50:    E('Minarelli AM6, 50 ccm', true, 49.7, 40.3, 39, 'Wasser', { rate: 1 / 45 }),
  radical: E('Minarelli AM6 mit Rennzylinder', true, 49.7, 40.3, 39, 'Wasser', { rate: 1 / 38 }),
  voca:    E('Minarelli AM6 mit Rennzylinder', true, 49.7, 40.3, 39, 'Wasser', { rate: 1 / 38 }),
  rr125:   E('Beta RR 125 LC, 4 Ventile, SOHC', false, 124.2, 52, 58.6, 'Wasser', { valves: 4, ti: false, ein: [.10, .15], aus: [.20, .25], rate: 1 / 150 }),
  rrworks: E('Beta 125 2T, Auslasssteuerung', true, 124.8, 54, 54.5, 'Wasser', { rate: 1 / 55 }),
  puch:    E('Puch E50, luftgekühlt', true, 49, 38, 43, 'Luft', { rate: 1 / 40 }),
  puchti:  E('Puch E50 mit 70-ccm-Sportzylinder', true, 69.7, 45, 43.8, 'Luft', { rate: 1 / 34 }),
  violet:  E('KTM 500 EXC-F, 4 Ventile, SOHC, Schlepphebel', false, 510.9, 95, 72, 'Wasser', { valves: 4, ti: true, ein: [.10, .15], aus: [.12, .17], rate: 1 / 240 }),
  yzworks: E('Yamaha YZ450F, 4 Ventile, DOHC', false, 449.7, 97, 60.8, 'Wasser', { valves: 4, ti: true, ein: [.10, .15], aus: [.17, .22], rate: 1 / 220 }),
  krampus: E('Zweitakt 300 ccm, Membraneinlass', true, 293.1, 72, 72, 'Wasser', { rate: 1 / 80 }),
};
const ALIAS = { rr125fmf: 'rr125', gams: 'rr125', hornisse: 'rrworks', gelse: 'puch', foehn: 'violet', lawine: 'yzworks' };
export const engineOf = id => ENGINES[id] || ENGINES[ALIAS[id]] || ENGINES[ALIAS[profile(id)]] || ENGINES.rr125;

// Höchste Oberflächentemperatur am Krümmer unter Volllast im Stand (°C).
function headerMax(id) {
  const e = engineOf(id);
  if (!e.two) return e.ccm > 300 ? 760 : 640;
  return e.cool === 'Luft' ? 420 : e.ccm > 200 ? 560 : e.ccm > 100 ? 520 : 460;
}

export function wearOf(save, id) {
  save.wear ??= {};
  return save.wear[id] ??= { bend: 0, side: 0, broken: 0, crack: 0, dirt: 0, tint: 0, piston: 0, valve: 0, contact: 0, crank: 0, fail: '' };
}

export class Wear {
  constructor(save, store) {
    this.save = save; this.store = store; this.temp = 60; this.heat = .3; this.hdr = 80; this.msg = []; this.saveT = 0; this.lockT = 0; this.elastic = 0;
  }
  bind(id, B) {
    // Keine Temperatur, Aussetzer oder Hinterradsperre vom letzten Bike übernehmen.
    this.lockT = this.elastic = B.lockT = B.missT = 0;
    this.warned = 0; this.heat = .3; this.temp = 60; this.hdr = 80;
    this.id = id; this.w = wearOf(this.save, id); this.f = FENDERS[fenderOf(id)]; this.e = engineOf(id); this.hmax = headerMax(id);
    this.apply(B);
  }
  // Physik-Werte zurück ans Bike geben.
  apply(B) {
    const w = this.w;
    B.tailBend = w.broken ? 0 : w.bend + this.elastic;
    B.tailSide = w.side;
    B.tailCut = w.broken ? 1 : 0;
    B.dead = !!w.fail;
    const sick = this.e.two ? clamp((w.piston - .7) / .3, 0, 1) : clamp((w.valve - .55) / .45, 0, 1);
    B.health = 1 - .32 * sick;
    B.missRate = sick * (this.e.two ? 2.5 : 4);
  }
  say(t) { this.msg.push(t); }
  step(dt, B, I, ground) {
    const w = this.w, f = this.f, e = this.e, v = B.speed;
    // ------------------------------------------------ Heck und Kotflügel
    if (B.scrHit !== undefined) { // erster Bodenkontakt in diesem Schritt
      const om = B.scrHit; B.scrHit = undefined;
      if (!w.broken && om > f.hit && v > 2) this.snap(B, 'Beim Aufsetzen abgerissen');
      else if (!w.broken) { w.bend = Math.min(f.max, w.bend + Math.max(0, om - .3) * .06 * f.rate); w.crack += Math.max(0, om - .5) * (f === FENDERS.carbon ? .35 : .05); }
    }
    if (B.scr > .1 && !w.broken) {
      // Belastung: Bodendruck, Tempo und Untergrund. Asphalt hält am meisten fest.
      const load = (.25 + B.press * .9 + Math.min(1, v / 14) * .5) * (ground === 'asphalt' ? 1 : ground === 'gravel' ? .8 : .45);
      const target = f.elastic * clamp(load, 0, 1.4);
      this.elastic += (target - this.elastic) * Math.min(1, dt * 10);
      if (load > .55) w.bend = Math.min(f.max, w.bend + (load - .55) * f.rate * .09 * dt * (1 + w.bend * 2));
      w.side = clamp(w.side + (B.lean || 0) * load * f.rate * .02 * dt, -.25, .25);
      w.crack += load * dt * (f === FENDERS.carbon ? .03 : .008);
      if (w.bend >= f.breakAt || w.crack >= 1) this.snap(B, f === FENDERS.carbon ? 'Carbonheck gebrochen' : 'Kennzeichenträger abgerissen');
    } else this.elastic *= Math.max(0, 1 - dt * 8 * f.spring);
    // ------------------------------------------------ Dreck
    if (!B.air && !B.crash && v > 1) {
      const k = { grass: .010, dirt: .018, gravel: .004, mud: .14 }[ground] || 0;
      if (k) w.dirt = Math.min(1, w.dirt + k * dt * Math.min(2, .3 + v / 10) * (1.1 - w.dirt * .6));
      else if (B.wet) w.dirt = Math.max(0, w.dirt - .09 * dt * Math.min(2, v / 6));
      else w.dirt = Math.max(w.dirt * .985, w.dirt - .0012 * dt * Math.min(3, v / 10)); // trockener Gatsch fällt nur langsam ab
    }
    // ------------------------------------------------ Krümmer
    const run = !w.fail && !B.crash;
    const load = run ? Math.max(.08, B.rpm ** 1.6 * (.25 + .75 * B.thr)) : 0;
    const want = 25 + (this.hmax - 25) * load * (B.cut ? .9 : 1);
    const tau = want > this.hdr ? 5 : 18 / (1 + v / 9);
    this.hdr += (want - this.hdr) * Math.min(1, dt / tau);
    if (this.hdr > 330) w.tint = Math.min(1, w.tint + dt * (this.hdr - 330) / 420 * .0035);
    // ------------------------------------------------ Motor
    const red = run && B.rpm > .955 && B.thr > .5;
    const cool = (e.cool === 'Luft' ? .35 : .55) + Math.min(.9, v / 28);
    this.heat += ((run ? .25 + B.rpm * B.rpm * B.thr * (red ? 1.55 : .85) : 0) - cool * this.heat * .9) * dt / 9;
    this.heat = clamp(this.heat, 0, 1.8);
    this.temp = e.cool === 'Luft' ? 40 + this.heat * 150 : 25 + this.heat * 80;
    if (red) {
      const hot = .35 + Math.max(0, this.heat - .7) * 1.6;
      if (e.two) w.piston += dt * e.rate * hot;
      else w.valve += dt * e.rate * hot;
    }
    if (B.overrev) { // falsch runtergeschaltet: Ventile berühren den Kolben
      const o = B.overrev; B.overrev = 0;
      if (!e.two && o > .25) { w.valve += o * .5; if (o > .55) w.contact = 1; this.say('Motor überdreht!'); }
      else if (e.two) w.piston += o * .08;
    }
    if (!w.fail) {
      if (e.two && w.piston >= 1) this.fail(B, 'kolben', 'Kolbenreiber! Der Motor ist fest.');
      else if (!e.two && w.valve >= 1) this.fail(B, 'ventil', w.contact ? 'Ventil hat den Kolben geküsst. Motor aus.' : 'Auslassventil abgerissen. Motor aus.');
      else if (red && (e.two ? w.piston : w.valve) > .6 && !this.warned) { this.warned = 1; this.say(e.two ? 'Motor wird heiß und klingelt!' : 'Motor klappert, Ventile machen Probleme!'); }
    }
    this.lockT = Math.max(0, this.lockT - dt);
    this.apply(B);
    this.saveT += dt; if (this.saveT > 4) { this.saveT = 0; this.store(); }
  }
  snap(B, why) {
    const w = this.w; if (w.broken) return;
    w.broken = 1; this.elastic = 0; this.say(why + '!'); this.broke = { x: B.tx ?? B.x, y: B.ty ?? B.y, z: B.tz ?? B.z, vx: B.vx, vz: B.vz };
  }
  fail(B, kind, text) {
    const w = this.w; w.fail = kind;
    // Beim Reiber reißt es oft auch das untere Pleuellager oder verzieht die Kurbelwelle.
    // 2T: Kolben blockiert schlagartig bei Drehzahl. 4T: Ventilteile fallen in den Brennraum.
    const p = this.e.two ? .35 : (w.contact ? .3 : .15);
    if (Math.random() < p) { w.crank = 1; text += this.e.two ? ' Es hat auch laut im Kurbelgehäuse gekracht.' : ' Unten im Motor klopft es.'; }
    this.lockT = kind === 'kolben' ? .9 : .35; this.say(text + ' Schieb (W) zur nächsten Werkstatt oder B zum Abschleppen.'); this.store();
  }
  get broken() { return !!this.w.fail; }
}

// Befund für die Werkstatt: welche Teile sind hin.
export function diagnose(id, w) {
  const e = engineOf(id), out = [];
  if (w.fail === 'kolben' || w.piston > .45) {
    const bad = w.piston >= 1;
    out.push(['kolben', 'Kolben', bad ? 'Fressspuren an der Auslassseite, Kolben ist fest' : 'Leichte Riefen am Kolbenhemd']);
    out.push(['ringe', 'Kolbenringe', bad ? 'Ringe stecken in der Nut' : 'Ringe eingelaufen']);
    if (bad) out.push(['zylinder', 'Zylinder', 'Riefen in der Laufbahn, Nikasil beschädigt']);
    out.push(['lager', 'Nadellager Kolbenbolzen', 'Blau angelaufen']);
  }
  if (w.fail === 'ventil' || w.valve > .45) {
    const bad = w.valve >= 1;
    out.push(['ventile', 'Auslassventile (2)', bad ? 'Ein Ventil abgerissen, das zweite verbogen' : 'Ventilsitz eingeschlagen, Ventilspiel zu klein']);
    if (bad || w.contact) out.push(['einlass', e.ti ? 'Einlassventile Titan (2)' : 'Einlassventile (2)', 'Ventilteller verbogen']);
    out.push(['federn', 'Ventilfedern (4)', 'Federkraft zu gering']);
    out.push(['shims', 'Ventilplättchen', 'Spiel außerhalb der Toleranz']);
    if (bad || w.contact) out.push(['kolben', 'Kolben', 'Ventiltaschen eingedrückt']);
    if (bad) out.push(['kette', 'Steuerkette und Spanner', 'Gelängt']);
  }
  if (w.crank) {
    out.push(['kurbel', 'Kurbelwelle', e.two ? 'Pleuel hat Spiel am Hubzapfen, Wangen verdreht' : 'Pleuellager unten eingelaufen, Hubzapfen blau']);
    out.push(['hauptlager', 'Kurbelwellen-Hauptlager (2)', 'Rau und mit Spiel']);
    if (e.two) out.push(['simmerringe', 'Simmerringe Kurbelwelle (2)', 'Undicht, Motor zieht Nebenluft']);
  }
  if (w.broken || w.bend > .12) out.push(['heck', 'Heck / Kotflügel', w.broken ? 'Abgerissen' : 'Verbogen um ' + Math.round(w.bend * 57) + '°']);
  return out;
}
// Ersatzteilpreise in Credits, grob nach Listenpreis.
export function partPrice(id, key) {
  const e = engineOf(id), big = e.ccm > 300 ? 2 : e.ccm > 100 ? 1.4 : 1;
  const P = { kolben: 160, ringe: 40, zylinder: 520, lager: 30, ventile: 180, einlass: e.ti ? 320 : 160, federn: 90, shims: 25, kette: 110, heck: 120, dichtung: 35, kurbel: e.two ? 260 : 420, hauptlager: 70, simmerringe: 25, gehaeuse: 30 };
  return Math.round((P[key] || 50) * (key === 'heck' ? 1 : big) / 5) * 5;
}
