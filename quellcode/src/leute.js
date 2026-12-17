import * as THREE from 'three';
import { clamp, lerp, sstep, rng, PARK } from './world.js';
import { limb } from './bike.js';
// Rentner am Strassenrand, in Fenstern und auf Balkonen. Friedlich, solange man leise und gemuetlich vorbeifaehrt.
const V = (x, y, z) => new THREE.Vector3(x, y, z), BN = ['leg', 'torso', 'head', 'ua0', 'fa0', 'ua1', 'fa1', 'prop', 'th0', 'sh0', 'th1', 'sh1'];
export const SAY = {
  laut: ['Ruhe do, es Rotzbuam!', 'Geh ham mit dera Krachn!', 'I hob Mittagsruh!', 'Bist deppert, so laut!', 'Mei Hörgerät pfeift scho!', 'Do foit ma jo der Kaffee oba!', 'I ruaf de Polizei!', 'Dreh des Glumpat o!'],
  schnell: ['Do is a Dreißger!', 'Langsaumer, du Wüda!', 'Is des a Rennbahn, oda wos?', 'I hob dei Nummer aufgschriem!', 'Do spün Kinder!', 'Zu meiner Zeit hätt\'s des ned gebn!', 'Den Führerschein ghört da gnumma!'],
  knall: ['Jessas Maria, wer schiaßt do?', 'Is scho Silvester?', 'Mei Herz! Mei Herz!', 'Des Trumm is hi, hearst!'],
  wheelie: ['A Radl is vorn a no dran!', 'Mit zwoa Radl foahrt ma!', 'Der bricht si no\'s Gnack!'],
  sturz: ['Des host davon!', 'I hob\'s da jo gsogt!', 'Recht gschiachts da!'],
  hallo: ['Griaß di!', 'Servas, Bua!', 'Schens Wetta heit, gö?', 'Brav foahrst!', 'Moizeit!', 'Schene Maschin!', 'So is recht, schee langsam.'],
  ruhig: ['Na oiso, geht jo.', 'So, jetzt is wieda a Ruah.', 'De Jugend vo heit...'],
};
let DATA; export async function loadLeute() {
  const s = atob((await (await fetch('models/leute.json')).json()).base64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  DATA = JSON.parse(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
}
const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .82, side: THREE.DoubleSide });
const frame = (f, t, pole) => { const y = f.clone().sub(t).normalize(), z = pole.clone().negate(); z.addScaledVector(y, -z.dot(y)).normalize(); return new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z).setPosition(f); };
function model(d) {
  if (d.geo) return d; const B = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); }, g = d.geo = new THREE.BufferGeometry(), F = (a, k) => Float32Array.from(a, v => v * k);
  const col = B(d.col, Uint8Array), c = Float32Array.from(col, v => (v / 255) ** 2); g.setAttribute('position', new THREE.BufferAttribute(F(B(d.pos, Int16Array), 2.2 / 32767), 3)); g.setAttribute('normal', new THREE.BufferAttribute(F(B(d.nor, Int8Array), 1 / 127), 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(new THREE.BufferAttribute(B(d.idx, Uint16Array), 1));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(B(d.si, Uint8Array), 4)); const w = B(d.sw, Uint8Array), sw = new Float32Array(w.length); for (let i = 0; i < w.length; i += 4) { const t = w[i] + w[i + 1] + w[i + 2] + w[i + 3]; for (let k = 0; k < 4; k++) sw[i + k] = w[i + k] / t; } g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
  g.morphTargetsRelative = true; g.morphAttributes.position = [new THREE.BufferAttribute(F(B(d.dp, Int16Array), .08 / 32767), 3)]; g.morphAttributes.normal = [new THREE.BufferAttribute(F(B(d.dn, Int8Array), 1 / 63), 3)]; g.morphAttributes.color = [new THREE.BufferAttribute(F(B(d.dc, Int8Array), 1 / 127), 3)];
  g.boundingSphere = new THREE.Sphere(V(0, 1, 0), 1.5); const j = {}; for (const k in d.j) j[k] = Array.isArray(d.j[k][0]) ? d.j[k].map(a => V(...a)) : V(...d.j[k]); d.J = j;
  d.arm = ['ru', 'lu'].map(k => { const [a, b, c] = j[k], u = c.clone().sub(a).normalize(), p = b.clone().sub(a); p.addScaledVector(u, -p.dot(u)).normalize(); return { s: a, l1: a.distanceTo(b), l2: b.distanceTo(c), m: [frame(a, b, p), frame(b, c, p)] }; });
  d.leg = ['rl', 'll'].map(k => { const [a, b, c] = j[k], p = V(0, 0, -1); return { s: a, f: c, l1: a.distanceTo(b), l2: b.distanceTo(c), m: [frame(a, b, p), frame(b, c, p)] }; });
  d.gl = j.grip.clone().applyMatrix4(d.arm[0].m[1].clone().invert()); return d;
}
const E = new THREE.Euler(), M = new THREE.Matrix4(), T = new THREE.Vector3(), Q = new THREE.Quaternion(), P0 = new THREE.Vector3();
class Person {
  constructor(d, zone, scene, R, roll) {
    this.d = model(d); this.zone = zone; this.ph = R() * 9; this.k = .97 + R() * .06; this.look = [0, 0]; this.root = new THREE.Group(); this.root.scale.setScalar(this.k); this.root.visible = false; Object.assign(this, { x: 0, y: -99, z: 0, yaw: 0, g: 0, up: 0, wave: 0, cool: 0, wt: 0, dd: 999, wk: 0, st: 0, in: 0, state: 'weg', wait: 0, at: '', hold: '' });
    this.b = BN.map(() => new THREE.Bone()); const inv = BN.map((n, i) => i === 7 ? new THREE.Matrix4().makeTranslation(d.J.grip).invert() : i > 7 ? d.leg[i > 9 ? 1 : 0].m[i % 2].clone().invert() : i > 2 ? d.arm[i > 4 ? 1 : 0].m[(i - 3) % 2].clone().invert() : new THREE.Matrix4()); const me = this.me = new THREE.SkinnedMesh(d.geo, mat); me.castShadow = me.receiveShadow = true; this.b.forEach(b => this.root.add(b)); this.root.add(me); this.root.updateMatrixWorld(true); me.bind(new THREE.Skeleton(this.b, inv), new THREE.Matrix4()); me.boundingSphere = d.geo.boundingSphere; if (roll) { this.roll = new THREE.Mesh(roll, mat); this.roll.castShadow = true; this.root.add(this.roll); } scene.add(this.root);
    this.c = { x: 0, z: 0, r: .34, h: -99, kind: 'rentner' };
  }
  get head() { return T.copy(this.d.J.eye).add(P0.set(0, .28, 0)).multiplyScalar(this.k).applyAxisAngle(P0.set(0, 1, 0), this.yaw).add(this.root.position); }
  pose(dt, t, B, d) {
    const D = this.d, J = D.J, b = this.b, w = t + this.ph, g = this.g, u = this.up, win = this.at !== 'weg', wk = this.wk;
    const dx = B.x - this.x, dz = B.z - this.z, c = Math.cos(this.yaw), s = Math.sin(this.yaw), lx = dx * c - dz * s, lz = dx * s + dz * c, see = d < 34 ? 1 : 0, ly = clamp(Math.atan2(-lx, -lz), -1.5, 1.5) * see * (Math.abs(Math.atan2(-lx, -lz)) < 2.3 ? 1 : 0), lp = see * clamp(Math.atan2(B.y + 1.2 - this.y - 1.5, Math.max(d, 2)), -.7, .4); this.look[0] += (ly - this.look[0]) * Math.min(1, dt * 5); this.look[1] += (lp - this.look[1]) * Math.min(1, dt * 4);
    const bend = (win ? .30 : .14) + u * .10 + Math.sin(w * 1.3) * .010, tw = this.look[0] * (win ? .25 : .42) + u * Math.sin(w * 9) * .05; const tr = b[1]; tr.quaternion.setFromEuler(E.set(-bend, tw, Math.sin(w * .7) * .012, 'YXZ')); tr.position.copy(J.spine).sub(T.copy(J.spine).applyQuaternion(tr.quaternion)); tr.position.y += Math.sin(w * 1.5) * .003 + (u > .5 ? Math.abs(Math.sin(w * 9)) * .006 : 0);
    const at = (p, o = new THREE.Vector3()) => o.copy(p).applyQuaternion(tr.quaternion).add(tr.position), h = b[2]; h.quaternion.setFromEuler(E.set(this.look[1] * .8 + (win ? .02 : 0) - u * .04 + Math.sin(w * .9) * .02, tw + (this.look[0] - tw) * .85 + u * Math.sin(w * 7.3) * .10 + (g > .3 && u < .4 ? Math.sin(w * 4) * .12 : 0), Math.sin(w * 1.1) * .03, 'YXZ')); h.position.copy(at(J.neck)).sub(T.copy(J.neck).applyQuaternion(h.quaternion));
    // Haende: friedlich am Stock, am Gelaender oder am Rollator, grantig hoch mit Faust, Stock oder Nudelwalker
    for (const i of [0, 1]) {
      const q = i ? -1 : 1, A = D.arm[i], sh = at(A.s), rest = this.hold === 'rail' ? T.set(q * .27, this.rail, this.at === 'fenster' ? -.20 : -.36) : this.hold === 'stick' && !i ? T.set(.27, .98, -.22 - Math.sin(this.st * 6.283) * .10 * wk) : this.hold === 'roll' ? T.set(q * .245, .955, -.285) : T.set(q * (Math.abs(A.s.x) + .10), .83 + (i ? 0 : .02), -.05 + Math.sin(this.st * 6.283) * q * .13 * wk), to = V(0, 0, 0).copy(rest);
      if (!i) { const f = V(.26 + Math.sin(w * 11) * .05, 1.66 + Math.sin(w * 11 + .6) * .085, -.30 + Math.cos(w * 11) * .07); to.lerp(f, sstep(0, 1, u)); const wa = V(.36 + Math.sin(w * 7) * .09, 1.60, -.22); to.lerp(wa, sstep(0, 1, this.wave) * (1 - u)); }
      else if (!win && this.hold !== 'roll') to.lerp(V(-.27, .98, -.04), u);          // linke Faust in die Huefte
      limb(b[3 + i * 2], b[4 + i * 2], sh, to, A.l1, A.l2, V(q * (i && !win ? 1.4 : .8), -.5 - (1 - u) * .4, .75));
    }
    // Beine: im Fenster versteckt, sonst stehen oder kleine Schritte
    for (const i of [0, 1]) {
      const A = D.leg[i], x = b[8 + i * 2], y = b[9 + i * 2]; if (this.at === 'fenster') { for (const o of [x, y]) { o.scale.setScalar(.001); o.position.set(0, 1, .45); } continue; } x.scale.setScalar(1); y.scale.setScalar(1);
      const c = (this.st + i * .5) % 1, a = this.hold === 'roll' ? .13 : .18, st = c < .6, z = st ? -a + 2 * a * c / .6 : a - 2 * a * sstep(0, 1, (c - .6) / .4), up = st ? 0 : Math.sin((c - .6) / .4 * Math.PI) * .055; limb(x, y, V(0, -.012 * wk, 0).add(A.s), V(A.f.x * .72, A.f.y + up * wk, A.f.z + z * wk), A.l1, A.l2, V(0, 0, -1));
    }
    const L0 = b[0]; if (this.at === 'fenster') { L0.scale.setScalar(.001); L0.position.set(0, 1, .45); } else { L0.scale.setScalar(1); L0.position.set(0, -.012 * wk, 0); } if (this.roll) this.roll.visible = this.hold === 'roll';
    const p = b[7], f = b[4]; p.position.copy(D.gl).applyQuaternion(f.quaternion).add(f.position); p.quaternion.setFromEuler(E.set(0, 0, 0)); if (this.d.name === 'hut') { Q.setFromEuler(E.set(-2.2 + Math.sin(w * 11) * .35, 0, -.25)); p.quaternion.slerp(Q, sstep(0, 1, Math.max(u, 0))); } else { p.quaternion.setFromEuler(E.set(lerp(2.7, -.35 + Math.sin(w * 11) * .4, sstep(0, 1, u)), 0, -.2)); }
    this.me.morphTargetInfluences[0] = clamp(g * .42 + u * (.38 + .30 * Math.sin(w * 13) * Math.sin(w * 5.1)), 0, 1);
  }
}
// Offenes Fenster mit Polster und der Rollator aus einfachen Teilen
function parts(list) { const P = [], N = [], C = [], I = [], col = new THREE.Color(); for (const [g, c, x, y, z, rx = 0, ry = 0] of list) { g.applyMatrix4(M.makeRotationFromEuler(E.set(rx, ry, 0, 'YXZ')).setPosition(x, y, z)); col.set(c); const o = P.length / 3, p = g.attributes.position; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(g.attributes.normal.getX(i), g.attributes.normal.getY(i), g.attributes.normal.getZ(i)); C.push(col.r, col.g, col.b); } for (const k of g.index.array) I.push(k + o); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g; }
const box = (x, y, z) => new THREE.BoxGeometry(x, y, z), tube = (r, l) => new THREE.CylinderGeometry(r, r, l, 8);
const winGeo = h => { const L = [[box(.98, h - .02, .012), '#17130f', 0, 0, -.083]]; for (const s of [1, -1]) { const a = s * 1.25, cx = s * (.5 + Math.cos(1.25) * .23), cz = -.09 - Math.sin(1.25) * .23; for (const [w, hh, ox, oy] of [[.05, h, -.205, 0], [.05, h, .205, 0], [.46, .05, 0, h / 2 - .025], [.46, .05, 0, -h / 2 + .025], [.40, .03, 0, .1]]) L.push([box(w, hh, .035), '#f1ede4', cx + Math.cos(1.25) * ox * s, oy, cz - Math.sin(1.25) * ox, 0, a]); } const p = new THREE.CapsuleGeometry(.085, .72, 6, 12).rotateZ(Math.PI / 2).scale(1, .62, 1.25); L.push([p, '#b9444a', 0, -h / 2 + .045, -.15], [box(1.12, .05, .24), '#e9e4d8', 0, -h / 2 - .025, -.13]); return parts(L); };
const rollGeo = () => { const L = []; for (const s of [1, -1]) { const x = s * .25; L.push([tube(.013, .84), '#8f1f2a', x, .50, -.40, .16], [tube(.013, .62), '#8f1f2a', x, .40, -.62, -.38], [tube(.019, .13), '#17181a', x, .925, -.36, Math.PI / 2], [new THREE.TorusGeometry(.085, .018, 8, 18).rotateY(Math.PI / 2), '#1c1d20', x, .10, -.33], [new THREE.TorusGeometry(.085, .018, 8, 18).rotateY(Math.PI / 2), '#1c1d20', x, .10, -.74]); } L.push([box(.44, .03, .24), '#22242a', 0, .60, -.50], [box(.40, .20, .20), '#6b5a48', 0, .46, -.56], [tube(.011, .5).rotateZ(Math.PI / 2), '#8f1f2a', 0, .78, -.44]); return parts(L); };
const DIM = { houseA: [9, 11, 3.0, 2.7], houseB: [10.5, 13, 3.1, 2.8], houseC: [8, 9.5, 2.9, 2.5], gasthaus: [13, 19, 3.5, 3.2] };
export class Leute {
  constructor(world, scene, q) {
    const R = this.R = rng(41), by = Object.fromEntries(DATA.map(d => [d.name, d])); this.w = world; this.mute = 0; this.t = 0; DATA.forEach(model); this.bub = [0, 1].map(() => { const e = document.createElement('div'); e.className = 'sag'; document.body.appendChild(e); return { e, t: 0, p: null }; });
    const roads = id => world.roads.find(r => r.id === id), near = (x, z, skip) => { let d = 1e9, b; for (const r of world.roads) if (r !== skip && r.id !== 'kart' && r.id !== 'cross') r.s.forEach((s, i) => { const q = Math.hypot(s.x - x, s.z - z) - r.w / 2; if (q < d) { d = q; b = [r.id, i / r.s.length]; } }); return [d, b]; }, town = ([id, f]) => id === 'gasse' || id === 'dorf' || id === 'ring' || id === 'tal' && (f < .125 || f > .885);
    // Plaetze an Haeusern: Balkon, Fenster unten vorne, Fenster oben an der Seite
    const S = this.spots = [], loc = (h, x, z) => ({ x: h.x + x * Math.cos(h.yaw) + z * Math.sin(h.yaw), z: h.z - x * Math.sin(h.yaw) + z * Math.cos(h.yaw) }), wl = [[], []];
    for (const h of world.houses) {
      if (!DIM[h.n]) continue; const [w, l, h1, h2] = DIM[h.n], nr = near(h.x, h.z); if (nr[0] > 30) continue; const zone = town(nr[1]) ? 'ort' : 'land';
      for (const s of [1, -1]) {
        S.push({ zone, at: 'balkon', ...loc(h, s * w * .24, -(l / 2 + .88)), y: h.y + h1 + .19, yaw: h.yaw, rail: 1.02 }); const sill = h.y + h1 * .55 - .625, a = { zone, at: 'fenster', ...loc(h, s * w * .3, -(l / 2 + .10)), y: sill - .95, yaw: h.yaw, rail: 1.07, w: [0, wl[0].length] }; S.push(a); wl[0].push({ ...loc(h, s * w * .3, -l / 2), y: h.y + h1 * .55, yaw: h.yaw });
        const n = Math.max(2, l / 3.2 | 0); for (let i = 0; i < n; i++) { const y = (i - (n - 1) / 2) * l / n, yaw = h.yaw - s * Math.PI / 2, cy = h1 + h2 * .5; S.push({ zone, at: 'fenster', ...loc(h, s * (w / 2 + .16), -y), y: h.y + cy - 1.475, yaw, rail: 1.07, w: [1, wl[1].length] }); wl[1].push({ ...loc(h, s * (w / 2 + .06), -y), y: h.y + cy, yaw }); }
      }
    }
    this.win = wl.map((l, k) => { const im = new THREE.InstancedMesh(winGeo(k ? 1.05 : 1.25), mat, l.length), o = new THREE.Object3D(); l.forEach((q, i) => { o.position.set(q.x, q.y, q.z); o.rotation.y = q.yaw; o.updateMatrix(); q.m = o.matrix.clone(); im.setMatrixAt(i, q.m); }); im.computeBoundingSphere(); const z = new THREE.Matrix4().makeScale(0, 0, 0); l.forEach((q, i) => im.setMatrixAt(i, z)); im.castShadow = im.receiveShadow = true; scene.add(im); return { im, l, z }; });
    // Gehwege: zusammenhaengende freie Stuecke neben der Strasse
    this.ways = []; for (const [id, f0, f1, off] of [['gasse', .05, .95, .95], ['tal', 0, .115, .95], ['tal', .895, .995, .95], ['tal', .2, .5, .8], ['tal', .55, .85, .8], ['pass', .04, .34, .75], ['pass', .85, .97, .75], ['seeweg', .1, .9, .8], ['dorf', .05, .95, .95], ['ring', .85, .99, .85], ['ring', .01, .33, .85]]) { const r = roads(id), n = r.s.length; for (const sd of [1, -1]) { let run = []; const end = () => { if (run.length * r.step > 14) this.ways.push({ p: run, step: r.step, zone: town([id, f0]) ? 'ort' : 'land' }); run = []; }; for (let i = f0 * n | 0; i < f1 * n; i++) { const q = r.s[Math.min(i, n - 1)], o = r.w / 2 + off, x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd; let ok = near(x, z, r)[0] > .5 && world.boxes.every(b => Math.hypot(b.x - x, b.z - z) > Math.min(b.r, Math.max(b.hw, b.hd) + .4) + .2); world.near(x, z, c => { if (Math.hypot(c.x - x, c.z - z) < c.r + .42) ok = false; }); if (ok) run.push({ x, z }); else end(); } end(); } }
    // Fuenf im Ort, drei draussen. Jeder wechselt immer wieder seinen Platz
    const roll = rollGeo(); this.all = [['hut', 'ort'], ['dutt', 'ort', 1], ['tuch', 'ort'], ['kappe', 'ort'], ['leiberl', 'ort'], ['hut', 'land'], ['tuch', 'land'], ['kappe', 'land']].map(([n, z, r]) => new Person(by[n], z, scene, R, r && roll)); this.all.forEach((p, i) => p.wait = i % 4 * .5); world.movers = this.all.map(p => p.c); this.far = [70, 95, 125][q]; this.bang = 0;
  }
  openWin(s, on) { if (!s?.w) return; const W = this.win[s.w[0]]; W.im.setMatrixAt(s.w[1], on ? W.l[s.w[1]].m : W.z); W.im.instanceMatrix.needsUpdate = true; }
  seen(x, y, z, cam) { const d = Math.hypot(x - cam.position.x, z - cam.position.z); if (d > this.far) return false; T.set(x, y + 1, z).project(cam); return T.z < 1 && Math.abs(T.x) < 1.15 && Math.abs(T.y) < 1.3; }
  place(p, B, cam, first, haus) { // neuen Platz suchen: in der Naehe, nicht wo gerade wer ist, und nie vor der Nase auftauchen
    const walk = !haus && p.d.name !== 'leiberl' && Math.random() < (p.zone === 'ort' ? .5 : .7), frei = (x, z) => this.all.every(o => o === p || o.state === 'weg' || Math.hypot(o.x - x, o.z - z) > 14), want = d => d > 230 ? 1e8 : Math.abs(d - 38) + Math.random() * (p.zone === 'ort' ? 90 : 160); let best = 1e9, b = null;
    if (walk) for (const w of this.ways) { if (w.zone !== p.zone) continue; for (let k = 0; k < 4; k++) { const i = Math.random() * (w.p.length - 1) | 0, q = w.p[i], d = Math.hypot(q.x - B.x, q.z - B.z); if (!frei(q.x, q.z) || d < 14 || !first && d < 75 && this.seen(q.x, B.y, q.z, cam)) continue; const c = want(d); if (c < best) { best = c; b = { w, i }; } } }
    else for (const s of this.spots) { if (s.zone !== p.zone || s === p.last || !frei(s.x, s.z)) continue; const c = want(Math.hypot(s.x - B.x, s.z - B.z)) + (s.at === 'balkon' ? -8 : 0); if (c < best) { best = c; b = { s }; } }
    if (!b) return walk ? this.place(p, B, cam, first, true) : false; Object.assign(p, { g: 0, up: 0, mad: false, wave: 0, wt: 0, hi: 0, wk: 0, st: 0, stay: 16 + Math.random() * 26 }); p.ph = Math.random() * 9;
    if (b.s) { const s = b.s; Object.assign(p, { spot: s, way: null, at: s.at, hold: 'rail', rail: s.rail, x: s.x, y: s.y, z: s.z, yaw: s.yaw, yaw0: s.yaw, state: 'kommt', in: 1 }); p.c.h = -99; this.openWin(s, true); }
    else { const q = b.w.p[b.i]; Object.assign(p, { spot: null, way: b.w, u: b.i, dir: Math.random() < .5 ? 1 : -1, at: 'weg', hold: p.roll ? 'roll' : p.d.name === 'hut' ? 'stick' : '', x: q.x, z: q.z, y: this.w.ground(q.x, q.z, true).h, state: 'da', in: 0, pause: 0, stay: 45 + Math.random() * 40 }); p.yaw = this.heading(p); p.c.h = p.y + 1.8; }
    p.last = p.spot; return true;
  }
  heading(p) { const P = p.way.p, i = clamp(Math.floor(p.u), 0, P.length - 2), a = P[i], b = P[i + 1]; return Math.atan2(-(b.x - a.x) * p.dir, -(b.z - a.z) * p.dir); }
  live(p, dt, B, cam) { // Platzwechsel und Gehen
    if (p.state === 'weg') { if ((p.wait -= dt) < 0 && !this.place(p, B, cam, this.t < 3)) p.wait = 1.5; return; } const weit = Math.hypot(p.x - B.x, p.z - B.z) > 260; if (weit) { if (p.spot) this.openWin(p.spot, false); p.state = 'weg'; p.y = -99; p.c.h = -99; p.wait = Math.random() * 2; return; }
    p.stay -= dt; if (p.stay < 0 && p.state === 'da' && p.zone === 'ort' && this.all.filter(o => o.zone === 'ort' && o.state === 'da').length < 4) p.stay = 4 + Math.random() * 6; const busy = p.mad || p.g > .25 || this.bub.some(b => b.p === p && b.t > 0);
    if (p.spot) {
      if (p.state === 'kommt') { p.in = Math.max(0, p.in - dt / 1.3); if (!p.in) p.state = 'da'; } else if (p.state === 'da') { if (p.stay < 0 && !busy) p.state = 'geht'; } else { p.in += dt / 1.5; if (p.in >= 1) { this.openWin(p.spot, false); p.state = 'weg'; p.y = -99; p.wait = 1 + Math.random() * 4; return; } }
      const s = p.spot, k = sstep(0, 1, p.in) * (s.at === 'balkon' ? 1.25 : .85); p.x = s.x + Math.sin(s.yaw) * k; p.z = s.z + Math.cos(s.yaw) * k;
    } else {
      const d = Math.hypot(p.x - B.x, p.z - B.z); if (p.stay < 0 && !busy && d > 25 && !this.seen(p.x, p.y, p.z, cam)) { p.state = 'weg'; p.y = -99; p.c.h = -99; p.wait = 1 + Math.random() * 3; return; }
      const stop = busy || p.wt > 0 || (p.pause -= dt) > 0; if (!stop && Math.random() < dt * .05) p.pause = 2 + Math.random() * 4; p.wk += ((stop ? 0 : 1) - p.wk) * Math.min(1, dt * 5); const v = (p.hold === 'roll' ? .42 : p.hold === 'stick' ? .55 : .68) * p.wk;
      p.u += p.dir * v * dt / p.way.step; const n = p.way.p.length - 1; if (p.u <= .02 || p.u >= n - .02) { p.u = clamp(p.u, .03, n - .03); p.dir *= -1; } p.st = (p.st + v * dt * .6 / (p.hold === 'roll' ? .26 : .36)) % 1; const i = Math.floor(p.u), f = p.u - i, a = p.way.p[i], b = p.way.p[i + 1]; p.x = lerp(a.x, b.x, f); p.z = lerp(a.z, b.z, f); p.y = this.w.ground(p.x, p.z, true).h;
      const to = (p.mad || p.wt > 0) && d < 50 ? Math.atan2(-(B.x - p.x), -(B.z - p.z)) : this.heading(p), e = Math.atan2(Math.sin(to - p.yaw), Math.cos(to - p.yaw)); p.yaw += clamp(e, -dt * 3.2, dt * 3.2); p.c.x = p.x; p.c.z = p.z; p.c.h = p.y + 1.8;
    }
    p.root.position.set(p.x, p.y, p.z); p.root.rotation.y = p.yaw;
  }
  say(p, kind, sound) { const l = SAY[kind]; let s; do s = l[Math.random() * l.length | 0]; while (s === this.last); this.last = s; const b = this.bub.find(b => b.t <= 0) || this.bub.find(b => b.p !== p) || this.bub[0]; b.t = 3.2 + s.length * .05; b.p = p; b.e.textContent = s; b.e.className = 'sag on' + (kind === 'hallo' || kind === 'ruhig' ? ' nett' : ''); p.cool = b.t + 1.5; this.mute = .9; sound.rede(s, p.d.name === 'dutt' || p.d.name === 'tuch', kind !== 'hallo' && kind !== 'ruhig', p.dd, p.me.id); }
  // laut: 0..1+ Motorlaerm am Auspuff
  update(dt, B, play, laut, cam, sound) {
    this.t += dt; this.mute -= dt; this.bang *= Math.exp(-dt * 1.6); const kmh = B.speed * 3.6;
    for (const p of this.all) {
      this.live(p, dt, B, cam); if (p.state === 'weg') { p.root.visible = false; p.dd = 999; continue; }
      const dc = Math.hypot(p.x - cam.position.x, p.z - cam.position.z); p.root.visible = dc < this.far; const d = p.dd = Math.hypot(p.x - B.x, p.z - B.z, (p.y - B.y) * .6); p.cool -= dt; if (d > 60 && dc > this.far) { p.g = Math.max(0, p.g - dt * .12); p.up = 0; continue; }
      const n = play ? laut * clamp(11 / (d + 4), 0, 1) : 0, fast = play && d < 24 + B.speed * .9 ? clamp((kmh - 48) / 22, 0, 1.6) : 0, kn = play && d < 34 ? this.bang : 0, wh = play && d < 22 && B.wh && B.P - B.Ps > .35 ? .5 : 0, cr = B.crash && d < 30 ? 1 : 0;
      const add = Math.max(0, n - .34) * 3.2 + fast * 3.4 + kn * 1.5 + wh, g0 = p.g; p.g = clamp(p.g + add * dt - (add < .02 ? dt * .11 : 0), 0, 1); if (add > .02) p.why = cr ? 'sturz' : kn * 1.5 > Math.max(fast * 3.4, .5) ? 'knall' : fast * 3.4 > Math.max(0, n - .34) * 3.2 && fast * 3.4 > wh ? 'schnell' : wh > Math.max(0, n - .34) * 3.2 ? 'wheelie' : 'laut';
      if (cr && !p.cr && p.cool < 1) { p.cr = 1; if (this.mute < 0) this.say(p, 'sturz', sound); p.g = Math.max(p.g, .4); } if (!B.crash) p.cr = 0;
      const mad = p.g > .5 && d < 55; p.mad = mad || p.mad && p.g > .28 && d < 60; p.up += ((p.mad ? 1 : 0) - p.up) * Math.min(1, dt * (p.mad ? 7 : 2.5));
      if (p.mad && d < 46 && p.cool < 0 && this.mute < 0 && add > .02) this.say(p, p.why || 'laut', sound); if (g0 > .15 && p.g <= .15 && d < 20 && p.cool < 0 && this.mute < 0 && play) this.say(p, 'ruhig', sound);
      const nice = play && !B.crash && p.g < .1 && d < 13; if (nice && !p.hi && p.cool < 0 && kmh > 2) { p.hi = 1; p.wt = 2.6; if (this.mute < 0) this.say(p, 'hallo', sound); } if (d > 30) p.hi = 0; p.wt = Math.max(0, (p.wt || 0) - dt); p.wave += ((p.wt > 0 && !p.mad ? 1 : 0) - p.wave) * Math.min(1, dt * 6);
      if (p.root.visible) p.pose(dt, this.t, B, d);
    }
    for (const b of this.bub) { b.t -= dt; if (b.t <= 0 || !play || !b.p) { b.e.classList.remove('on'); continue; } const v = b.p.head.clone().project(cam), ok = v.z < 1 && b.p.dd < 65; const x = clamp((v.x * .5 + .5) * innerWidth, 110, innerWidth - 110), y = clamp((-v.y * .5 + .5) * innerHeight, 90, innerHeight - 60); b.e.style.visibility = ok ? 'visible' : 'hidden'; b.e.style.transform = `translate(${x | 0}px,${y | 0}px) translate(-50%,-100%)`; }
  }
}
