import { QuestBook } from './quests.js';
import { WorkshopStage } from './garage-scene.js';
import { createMenu } from './menu.js';
import { FLEET, ORIGINAL, profile, soundKey } from './fleet.js';
import { migrateBikes } from './roster.js';
import { exhaustFor, locked, unlock, earnDistance, systemFor, grantPart } from './credits.js';
import { ignition } from './engine.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { World, buildScene, loadTextures, makeSky, bake, vcMat, glossMat, clamp, lerp, sstep, rng, SIZE, HALF, CELL, WATER, PARK, LAKE2, FELD } from './world.js';
import { Bike, BikeView, SPECS, TIPPING_ANGLE } from './bike.js';
import { isWheelie, WHEELIE_TRICKS, WheeliePose } from './wheelie.js';
import { drawWorldMap } from './world-map.js';
import { RideCamera, padStep } from './camera.js';
import { setupRideFocus } from './ride-focus.js';
import SIZES from './sizes.js';
import { slotsOf, FARBEN, areaOf, AREAS, STOCK, SHINE, PAINT, price, fitOf, owns, psOf, specOf, toneOf, paintOf, coinsFor, paint, mount } from './tuning.js';
import { Leute, loadLeute } from './leute.js';
import { Sound, LAUT, loadSound } from './audio.js';
import { Bang, TwoPop, Flames, ExhaustFX, outlet } from './fire.js';
import { Wear, wearOf } from './wear.js';
import { BikeFX } from './bikefx.js';
import { Repair } from './repair.js';
import { buildExtras } from './scenery.js';

const $ = id => document.getElementById(id), fmt = n => Math.round(n).toLocaleString('de-AT');
const coarse = matchMedia('(pointer:coarse)').matches, low = coarse;
const QN = ['Niedrig', 'Mittel', 'Hoch'], QL = (() => { try { const v = localStorage.getItem('gatsch-q'); return v === null ? (coarse ? 0 : 2) : +v; } catch { return coarse ? 0 : 2; } })();
const IDS = [...Object.keys(FLEET), ...ORIGINAL];
const save = Object.assign({ bike: 'rrworks', pts: 0, best: 0, bells: [], done: [], rec: {}, coins: 0, own: {}, fit: {}, paint: {} }, (() => { try { return JSON.parse(localStorage.getItem('gatsch-v1')) || {}; } catch { return {}; } })());
migrateBikes(save);
if(!IDS.includes(save.bike)) save.bike = "rrworks";
const store = () => { try { localStorage.setItem('gatsch-v1', JSON.stringify(save)); } catch { } };
if (!save.gschenk) { save.coins += 500; save.gschenk = 1; store(); } // einmaliges Startgeld
const GOALS = [['w50', 'Wheelie über 50 m'], ['w200', 'Wheelie über 200 m'], ['sch', 'Wheelie 10 m schleifen'], ['sch50', 'Wheelie 50 m schleifen'], ['st', 'Stoppie über 8 m'], ['dr', 'Drift über 40 m'], ['j25', 'Sprung über 25 m'], ['air', '2,2 Sekunden in der Luft'], ['flip', 'Backflip landen'], ['sup', 'Superman landen'], ['spin', '360 landen'], ['c5', 'Combo mit 5.000 Punkten'], ['c20', 'Combo mit 20.000 Punkten'], ['alm', 'Rauf zur Alm'], ['v', '140 km/h fahren'], ['car', '5 Autos knapp überholen'], ['bell', 'Alle 21 Kuhglocken finden'], ['kart', 'Kartbahn unter 38 Sekunden'], ['cross', 'Crossstrecke unter 150 Sekunden'], ['drag', '400 Meter unter 13 Sekunden'], ['tun', 'Durch den langen Tunnel'], ['ok', 'Nach Oberkrach fahren'], ['j50', 'Sprung über 50 m']];

const quests = new QuestBook(save, GOALS, store, q => {
  coins(q.reward);
  toast(q.title+'  +'+q.reward+' CR');
});
addEventListener('pagehide', () => quests.flush());

let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: $('c'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { $('msg').textContent = 'Dein Browser kann kein WebGL. Probier Chrome oder Firefox.'; throw e; }
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .92;
let pr = Math.min(devicePixelRatio, [1.25, 1.5, 1.75][QL]); renderer.setPixelRatio(pr);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(58, 1, .12, 2600);
const size = () => { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }; addEventListener('resize', size); size();

// ---------------------------------------------------------------- Laden
try { window.createImageBitmap = undefined; } catch { } // Texturen als <img> laden, das ist ueberall erlaubt
const got = {}, bytes = {}, est = SIZES;
async function load(n) {
  const r = await fetch(`models/${IDS.includes(n) ? n + '-v4' : n}.json`); if (!r.ok) throw new Error(n + ' ' + r.status); const parts = []; let k = 0; const rd = r.body.getReader();
  for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); if (mode !== 'load') continue; bytes[n] = k += value.length; const s = Object.values(bytes).reduce((a, b) => a + b, 0), t = est.props + est.trees + est.rider + est[save.bike]; $('bar').style.width = Math.min(96, s / t * 96) + '%'; }
  const s = atob(JSON.parse(await new Blob(parts).text()).base64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
  const raw = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); got[n] = (await new GLTFLoader().parseAsync(raw, '')).scene;
}
const exhaustFX = new ExhaustFX();
const sound = new Sound(), bang = new Bang(), two = new TwoPop(), flames = new Flames(scene); let leute = null, world, workshop, B, V = {}, view, S, sun, cars = [], bells = [], mode = 'load', ready;
const I = { steer: 0, gas: 0, brake: 0, rear: 0, body: 0, scrape: false };
const wear = new Wear(save, store), shards = []; let repair = null, atShop = null;

ready = (async () => {
  await Promise.all([load('props'), load('rider'), load('trees'), loadLeute().catch(e => console.error(e)), loadTextures(), loadSound('fx').catch(() => { }), loadSound(soundKey(save.bike)).catch(() => { }), load(save.bike), document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(() => { })]); $('msg').textContent = 'Straßen werden asphaltiert';
  await new Promise(r => setTimeout(r, 30));
  sun = makeSky(scene, renderer, QL); world = new World(); S = buildScene(world, got.props, scene, QL, got.trees); buildExtras(world, scene, S.extra); try { leute = new Leute(world, scene, QL); } catch (e) { console.error(e); } B = new Bike(world);
  await getBike(save.bike);
  workshop = new WorkshopStage(renderer, QL);
  B.man = !!save.man; document.body.classList.toggle('man', B.man); makeCars(); makeBells(); makeMap(); select(save.bike, true); $('load').remove(); garage(); requestAnimationFrame(loop);
  for (const id of ORIGINAL) loadSound(soundKey(id)).catch(() => {});
})().catch(e => { console.error(e); $('msg').textContent = 'Laden hat nicht geklappt. Lad die Seite neu.'; });

// Gewand, Helm und Brille in der Farbe vom Bike
const skinMem = {}; function skin(id,draft) {
  const s0 = paintOf(save, id,draft).suit, col = s0 === STOCK.gams.suit ? null : s0; return m => {
    const k = id + m.uuid; if (skinMem[k]) return skinMem[k]; let n = m; if (['suit', 'helmet', 'strap', 'peak', 'baccent'].includes(m.name)) {
      n = m.clone(); n.name = m.name; n.userData = { src: m }; if (!col) ; else if (!m.map) n.color.set(col); else { const im = m.map.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, c.width, c.height), p = d.data, t = [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16)); for (let i = 0; i < p.length; i += 4) { const q = Math.max(0, Math.min(1.15, (p[i] - Math.max(p[i + 1], p[i + 2])) / 174)); if (q > .02) { p[i] += q * (t[0] - 200); p[i + 1] += q * (t[1] - 16); p[i + 2] += q * (t[2] - 26); } } g.putImageData(d, 0, 0); const x = new THREE.CanvasTexture(c); for (const a of ['colorSpace', 'flipY', 'wrapS', 'wrapT', 'channel']) x[a] = m.map[a]; x.offset.copy(m.map.offset); x.repeat.copy(m.map.repeat); n.map = x; }
    } if (n.map) n.map.anisotropy = 8; return skinMem[k] = n;
  };
}

const wait = {}; function getBike(id) { // Bikes werden nacheinander nachgeladen
  return wait[id] ||= (async () => { if (!got[id]) await load(id); const v = new BikeView(got[id], got.rider, skin(id), SPECS[id]); if (QL < 2) v.root.traverse(o => { if (o.material?.clearcoat) o.material.clearcoat = 0; }); V[id] = v; fitBike(id); return v; })().catch(e => { delete wait[id]; throw e; });
}

// ---------------------------------------------------------------- Verkehr
function makeCars() {
  const cols = ['#b3262c', '#e8e8e6', '#2c4f7c', '#1f2226', '#d9a520', '#6b7f74', '#f2f2f0', '#7c8790', '#4a5a3a', '#b3262c', '#d8d8d4', '#31506e', '#8a5a2c'];
  cols.forEach((c, i) => { const g = new THREE.Group(), [a, b] = bake(got.props.getObjectByName('auto'), c); for (const [q, m] of [[a, vcMat], [b, glossMat]]) if (q) { const me = new THREE.Mesh(q, m); me.castShadow = true; g.add(me); } scene.add(g); const ost = i > 8, r = world.roads.find(q => q.id === (ost ? 'ring' : 'tal')), n = r.s.length; cars.push({ g, r, u: ost ? (i - 8.5) / 4 * n : (i + .5) / 9 * n, dir: i % 2 ? 1 : -1, v: 12 + i % 3 * 1.5, sp: 12, box: { kind: 'auto', hw: .88, hd: 2.1, r: 2.3, vx: 0, vz: 0 }, near: 0 }); });
  B.boxesNow = null;
}
function stepCars(dt) {
  for (const c of cars) {
    const n = c.r.s.length, i = Math.floor(c.u), f = c.u - i, a = c.r.s[(i % n + n) % n], b = c.r.s[((i + 1) % n + n) % n], dx = lerp(a.dx, b.dx, f) * c.dir, dz = lerp(a.dz, b.dz, f) * c.dir, x = lerp(a.x, b.x, f) - dz * 2, z = lerp(a.z, b.z, f) + dx * 2, y = lerp(a.h, b.h, f);
    let t = c.v; const px = B.x - x, pz = B.z - z, fo = px * dx + pz * dz, si = Math.abs(px * -dz + pz * dx); if (fo > 0 && fo < 16 && si < 2.3) t = fo < 6 ? 0 : Math.min(t, B.speed * .9); for (const o of cars) if (o !== c && o.dir === c.dir && o.r === c.r) { let d = (o.u - c.u) * c.dir; d = ((d % n) + n) % n; if (d < 5) t = Math.min(t, o.sp * .7); }
    c.sp += clamp(t - c.sp, -9 * dt, 3 * dt); c.u = ((c.u + c.dir * c.sp / c.r.step * dt) % n + n) % n; const yaw = Math.atan2(-dx, -dz), a2 = c.r.s[((i + 1) % n + n) % n]; c.g.position.set(x, y, z); c.g.rotation.set(Math.atan2((a2.h - a.h) * c.dir, c.r.step), yaw, 0, 'YXZ');
    Object.assign(c.box, { x, z, c: Math.cos(yaw), s: Math.sin(yaw), top: y + 1.35, vx: dx * c.sp, vz: dz * c.sp });
    c.near = Math.max(0, c.near - dt); const D = Math.hypot(px, pz), rel = Math.hypot(B.vx - c.box.vx, B.vz - c.box.vz); if (mode === 'ride' && !c.near && !B.crash && si < 2.5 && Math.abs(fo) < 2 && rel > 7 && D < 3) { c.near = 4; T.add('Knapp vorbei', 250, 'car'); save.cars = (save.cars || 0) + 1; if (save.cars >= 5) goal('car'); }
  }
  B.boxesNow = B.boxesNow && B.boxesNow.length === world.boxes.length + cars.length ? B.boxesNow : [...world.boxes, ...cars.map(c => c.box)];
}

// ---------------------------------------------------------------- Kuhglocken
function makeBells() {
  const P = []; for (const r of world.ramps) if (r.t === 'L' && Math.hypot(r.x, r.z) < 1200) P.push([r.x + r.fx * 14, r.a + 4.6, r.z + r.fz * 14]); const road = (id, f) => { const r = world.roads.find(q => q.id === id), q = r.s[Math.floor(f * (r.s.length - 1))]; P.push([q.x, q.h + 1.1, q.z]); };
  road('pass', .5); road('pass', .72); road('pass', .28); road('schotter', .35); road('schotter', .75); road('seeweg', .5); road('gasse', .55); road('tal', .42); P.length = 15; road('westberg', .99); road('westberg', .55); road('westschotter', .5); road('suedberg', .99); road('suedberg', .5); road('suedgerade', .5);
  const pts = [[0, .42], [.05, .42], [.16, .36], [.2, .2], [.26, -.2], [.34, -.34], [.31, -.36], [.22, -.2], [0, -.2]].map(a => new THREE.Vector2(...a)), g = new THREE.LatheGeometry(pts, 18), m = new THREE.MeshStandardMaterial({ color: '#f0b428', metalness: .9, roughness: .22, emissive: '#7a4a00', emissiveIntensity: .5, side: THREE.DoubleSide });
  bells = P.map(([x, y, z], i) => { const o = new THREE.Mesh(g, m); o.scale.setScalar(1.5); o.position.set(x, y, z); o.castShadow = true; o.visible = !save.bells.includes(i); scene.add(o); return { o, i, y }; });
}

// ---------------------------------------------------------------- Tricks und Punkte
const POSE = { super: ['Superman', 900], nohand: ['No Hander', 450], heel: ['Heel Clicker', 600], nacnac: ['Nac Nac', 500] };
const T = {
  list: [], mult: 0, sum: 0, timer: 0, act: {}, pose: {},
  add(n, p, key) { this.sum += p; const l = this.list.find(q => q.n === n); if (l) l.k++; else this.list.push({ n, k: 1 }); this.mult = Math.min(12, this.mult + 1); this.timer = 2.6; this.draw(); },
  run(key, on, d, dt) { const a = this.act[key]; if (on) { if (!a) this.act[key] = { d, t: dt }; else { a.d += d; a.t += dt; a.off = 0; } this.timer = 2.6; return null; } if (a) { a.off = (a.off || 0) + dt; if (a.off > .18) { delete this.act[key]; return a; } } return null; },
  end(key, a) {
    quests.trick(key,a);
    if (key === 'w' && a.d > 5 && a.tricks) {
      for (const id of a.tricks) this.add(...WHEELIE_TRICKS[id]);
    }
    const m = Math.round(a.d); if (key === 'w') coins(coinsFor(a.d)); if (key === 'k') coins(Math.round(a.d / 3)); if (key === 'w' && a.d > 5) { this.add(`Wheelie ${m} m`, a.d * 9 + (a.d > 100 ? a.d * 6 : 0)); rec('wheelie', a.d); if (m >= 50) goal('w50'); if (m >= 200) goal('w200'); }
    if (key === 'k' && a.d > 1) { this.add(`Geschliffen ${m} m`, 200 + a.d * 32); rec('schliff', a.d); if (a.d >= 10) goal('sch'); if (a.d >= 50) goal('sch50'); }
    if (key === 's' && a.d > 1.5) { this.add(`Stoppie ${m} m`, a.d * 55); rec('stoppie', a.d); if (a.d >= 8) goal('st'); } if (key === 'd' && a.d > 6) { this.add(`Drift ${m} m`, a.d * 14); rec('drift', a.d); if (m >= 40) goal('dr'); }
  },
  step(dt) {
    if (B.crash) return; const v = B.speed, A = this.act;
    for (const [k, on] of [['w', isWheelie(B)], ['k', B.scr > 0 && v > 1.5], ['s', !B.air && B.stop > .13 && v > 1], ['d', !B.air && Math.abs(B.beta) > .2 && v > 6]]) { const e = this.run(k, on, v * dt, dt); if (e) this.end(k, e); }
    // Jede sauber gehaltene Figur zählt einmal pro Wheelie zur Combo.
    if (A.w && B.stunt.key && B.stunt.age >= .35) (A.w.tricks ??= new Set()).add(B.stunt.key);
    if (this.timer > 0 && !B.air && !A.w && !A.s && !A.d) { this.timer -= dt; if (this.timer <= 0) this.bank(); } this.draw();
  },
  land(L) {
    if (L.t < .55) { this.pose={}; return; }
    quests.land(L, this.pose, B); const n = []; let p = L.t * L.t * 130 + L.dist * 5; this.add(L.dist > 14 ? `Sprung ${Math.round(L.dist)} m` : 'Hupfer', p); rec('sprung', L.dist); if (L.dist >= 25) goal('j25'); if (L.dist >= 50) goal('j50'); if (L.t >= 2.2) goal('air');
    if (L.flips > 0) { this.add((L.flips > 1 ? { 2: 'Doppel-', 3: 'Dreifach-' }[L.flips] || 'Mega-' : '') + (L.back ? 'Backflip' : 'Frontflip'), 1500 * L.flips * L.flips); if (L.back) goal('flip'); } if (L.spin >= 360) { this.add(L.spin + '', L.spin * 4); goal('spin'); }
    for (const k in this.pose) { if (this.pose[k] > .25) { this.add(POSE[k][0], POSE[k][1] * Math.min(2.5, .6 + this.pose[k])); if (k === 'super') goal('sup'); } } this.pose = {}; if (L.clean) this.add('Saubere Landung', 120);
  },
  total() { let s = this.sum; const A = this.act; if (A.w) s += A.w.d * 9; if (A.k) s += 200 + A.k.d * 32; if (A.s) s += A.s.d * 55; if (A.d) s += A.d.d * 14; return s; },
  bank() { const p = Math.round(this.sum * this.mult); if (p > 0) { quests.combo(p,this.mult); coins(Math.floor(p/50)); save.pts += p; if (p > save.best) { save.best = p; if (p > 800) toast('Neue beste Combo: ' + fmt(p)); } if (p >= 5000) goal('c5'); if (p >= 20000) goal('c20'); store(); sound.bank(p); $('combo').classList.add('ok'); $('pts').textContent = fmt(save.pts); setTimeout(() => $('combo').classList.remove('ok', 'on'), 700); } this.clear(); },
  lose() { if (this.total() > 40) $('combo').classList.add('lost'); setTimeout(() => $('combo').classList.remove('lost', 'on'), 900); this.clear(); },
  clear() { this.list = []; this.mult = 0; this.sum = 0; this.timer = 0; this.act = {}; this.pose = {}; this.last = ''; },
  draw() {
    const A = this.act, live = A.k ? `Schleift ${A.k.d | 0} m` : A.w ? `Wheelie ${A.w.d | 0} m` : A.s ? `Stoppie ${A.s.d.toFixed(1).replace('.', ',')} m` : A.d ? `Drift ${A.d.d | 0} m` : B.air && B.airT > .45 ? (Math.abs(B.flip) > 4.2 ? (B.flip > 0 ? 'Backflip' : 'Frontflip') : B.pose > .3 ? POSE[B.poseK][0] : `Luft ${B.airT.toFixed(1).replace('.', ',')} s`) : ''; const s = this.total(); const el = $('combo'); if (!live && !this.sum) { if (!el.classList.contains('ok') && !el.classList.contains('lost')) el.classList.remove('on'); return; } if (A.w && A.w.d < 4 && !this.sum && !B.stunt.key) return; el.classList.add('on'); el.classList.remove('ok', 'lost');
    const trick = A.w && B.stunt.key ? WHEELIE_TRICKS[B.stunt.key][0] : '';
    $('cl').textContent = [...this.list.slice(-3).map(q => q.n + (q.k > 1 ? ` ×${q.k}` : '')), live, trick].filter(Boolean).join('  +  '); $('cp').textContent = fmt(s); $('cm').textContent = '×' + Math.max(1, this.mult + (live ? 1 : 0)); $('ct').style.width = clamp(this.timer / 2.6, 0, 1) * 100 + '%';
  }
};
// ---------------------------------------------------------------- Rundenzeit auf Kartbahn und Crossstrecke
const sec = t => t.toFixed(1).replace('.', ',') + ' s'; const LAP = { r: null, last: -1, acc: 0, t: 0, on: false, out: 0, msg: 0 };
function lap(dt) {
  const L = LAP; let best = 1e9, bi = -1, br = null; for (const r of world.roads) if (r.id === 'kart' || r.id === 'cross') for (let i = 0; i < r.s.length; i++) { const q = r.s[i], d = (q.x - B.x) ** 2 + (q.z - B.z) ** 2; if (d < best) { best = d; bi = i; br = r; } }
  const off = Math.sqrt(best) > br.w / 2 + 3.5; if (L.r !== br || off) { L.out += dt; if (L.r !== br && !off || L.out > 4) { Object.assign(L, { r: off ? null : br, last: bi, acc: 0, on: false, out: 0 }); } } else L.out = 0;
  if (L.r === br && !off && L.last >= 0) { const n = br.s.length; let d = bi - L.last; if (d > n / 2) d -= n; if (d < -n / 2) d += n; if (Math.abs(d) > n * .07) L.on = false; L.acc += d; if (L.last > n * .8 && bi < n * .2 && d > 0) { if (L.on && L.acc > n * .9) { const b = save.rec[br.id]; quests.race(br.id,L.t); save.pts += 1500; $('pts').textContent = fmt(save.pts); if (!b || L.t < b) { save.rec[br.id] = L.t; toast(`${br.name}: neue Bestzeit ${sec(L.t)}`); } else toast(`${br.name}: ${sec(L.t)}`); store(); sound.bank(3000); if (br.id === 'kart' && L.t < 38) goal('kart'); if (br.id === 'cross' && L.t < 150) goal('cross'); } L.on = true; L.t = 0; L.acc = 0; } L.last = bi; }
  if (L.on) L.t += dt; const e = $('lap'); e.classList.toggle('on', !!L.r); if (L.r) e.textContent = `${L.r.name}  ${L.on ? sec(L.t) : 'Über den Start fahren'}${save.rec[L.r.id] ? '  Best ' + sec(save.rec[L.r.id]) : ''}`;
}
// 400 Meter auf dem Flugplatz: stehend vor der Startlinie anstellen, dann laeuft die Zeit
const DR = { on: 0, t: 0, msg: 0 }; function drag400(dt) {
  const in_ = Math.abs(B.z - FELD.z) < 13 && B.x > -235 && B.x < 200, e = $('lap'); if (!in_ || B.crash) { DR.on = 0; return; } const st = B.x < -212;
  if (st && B.speed < .6) DR.on = 1; if (DR.on === 1 && B.x >= -212) { DR.on = 2; DR.t = 0; } if (DR.on === 2) { DR.t += dt; if (B.x < -216) DR.on = 0; if (B.x >= 188) { DR.on = 3; const b = save.rec.drag, k = Math.round(B.speed * 3.6); quests.race('drag',DR.t); save.pts += 1000; $('pts').textContent = fmt(save.pts); if (!b || DR.t < b) save.rec.drag = DR.t; store(); sound.bank(3000); DR.txt = `400 m: ${DR.t.toFixed(2).replace('.', ',')} s mit ${k} km/h`; toast((!b || DR.t < b ? 'Neue Bestzeit! ' : '') + DR.txt); if (DR.t < 13) goal('drag'); } }
  e.classList.add('on'); e.textContent = DR.on === 1 ? 'Bereit. Vollgas!' : DR.on === 2 ? `400 m  ${DR.t.toFixed(1).replace('.', ',')} s` : DR.on === 3 ? DR.txt : 'Vor der Startlinie stehen bleiben' + (save.rec.drag ? `  Best ${save.rec.drag.toFixed(2).replace('.', ',')} s` : '');
}
// Pylonen fliegen weg
const cM = new THREE.Matrix4(), cQ = new THREE.Quaternion(), cE = new THREE.Euler(), cS = new THREE.Vector3(1, 1, 1), cP = new THREE.Vector3(); function cones(dt) {
  let ch = false; world.cones.forEach((c, i) => { if (!c.v) { if (!B.crash && Math.hypot(c.x - B.x - B.fwd().x * .7, c.z - B.z - B.fwd().z * .7) < .75 && B.y < c.y + .5 && B.speed > 1.5) { c.v = [B.vx * 1.1 + (Math.random() - .5) * 3, 1.5 + B.speed * .18, B.vz * 1.1 + (Math.random() - .5) * 3]; c.r = [0, 0, 0]; c.w = [(Math.random() - .5) * 12, 3, (Math.random() - .5) * 12]; c.t = 0; sound.thump(.25); } else return; } if (c.t > 4) return; ch = true; c.t += dt; c.v[1] -= 9.8 * dt; c.x += c.v[0] * dt; c.z += c.v[2] * dt; c.y += c.v[1] * dt; const g = world.ground(c.x, c.z, true).h + .06; if (c.y < g) { c.y = g; c.v[1] = Math.abs(c.v[1]) * .35; for (const k of [0, 2]) c.v[k] *= 1 - 4 * dt; for (let k = 0; k < 3; k++) c.w[k] *= 1 - 5 * dt; } for (let k = 0; k < 3; k++) c.r[k] += c.w[k] * dt; cM.compose(cP.set(c.x, c.y, c.z), cQ.setFromEuler(cE.set(...c.r)), cS); for (const m of S.cones) m.setMatrixAt(i, cM); }); if (ch) for (const m of S.cones) m.instanceMatrix.needsUpdate = true;
}
function rec(k, v) { if (v > (save.rec[k] || 0)) { save.rec[k] = v; store(); } }
function goal(id) { if (save.done.includes(id)) return; save.done.push(id); coins(100); save.pts += 2500; store(); toast('Geschafft: ' + GOALS.find(g => g[0] === id)[1]); $('pts').textContent = fmt(save.pts); }
let tq = []; function toast(t) { tq.push(t); if (tq.length === 1) next(); } function next() { const e = $('toast'); if (!tq.length) return; e.textContent = tq[0]; e.classList.add('on'); setTimeout(() => { e.classList.remove('on'); setTimeout(() => { tq.shift(); next(); }, 250); }, 2300); }

// ---------------------------------------------------------------- Eingabe
const K = {}, touch = {};
const rideCam = new RideCamera((()=>{try{return localStorage.getItem('gatsch-camera') || save.camera;}catch{return save.camera;}})());
function cameraLabel() {
  $('cameraSetting').textContent = 'Kamera · '+rideCam.label;
  $('cameraB').title = 'Kamera wechseln (C) · '+rideCam.label;
  $('cameraB').setAttribute('aria-label',$('cameraB').title);
}
function changeCamera(step=1) {
  rideCam.change(step);
  try { localStorage.setItem('gatsch-camera',rideCam.id); } catch {}
  cameraLabel();
  if (mode!=='ride') return;
  const badge=$('cameraName');
  badge.textContent=rideCam.label;
  badge.classList.add('on');
  clearTimeout(changeCamera.timer);
  changeCamera.timer=setTimeout(()=>badge.classList.remove('on'),1450);
}
$('cameraSetting').onclick=$('cameraB').onclick=()=>changeCamera();
cameraLabel();
let drag = null, look = 0; // Nur für die Ansicht in Garage und Werkstatt.
const rideFocus = setupRideFocus({
  riding: () => mode === 'ride', garage, sound, toast,
  clearInput() {
    for (const k in K) K[k] = 0;
    for (const k in touch) touch[k] = 0;
    document.querySelectorAll('[data-t].dn').forEach(b => b.classList.remove('dn'));
    Object.assign(I, {steer:0, gas:0, brake:0, rear:0, body:0, scrape:false, pose:''});
    drag = null;
  },
  drawOverview() { const q = quests.pinned();
    $('mapQuest').hidden = !q?.location;
    $('mapQuest').textContent = q?.location ? '◆ '+q.title : '';
    drawWorldMap($('overview'), mapImg, B, bells, world, q); }
});
addEventListener('keydown', e => {
  if (mode === 'load' || rideFocus.handleKey(e)) return;
  if (mode === 'garage') {
    if(!e.altKey&&!e.ctrlKey&&!e.metaKey&&(e.code==='KeyA'||e.code==='KeyD'))K[e.code]=1;
    if(e.code==='KeyE'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!menu.open&&!shop.on)return enterRepair();
    return menu.keydown(e);
  }
  if (mode === 'repair') return repair.key(e);
  if (e.altKey || e.ctrlKey || e.metaKey || ['INPUT','SELECT'].includes(e.target.tagName)) return;
  const key = e.code, digit = /^(Digit|Numpad)[1-4]$/.test(key);
  if (mode === 'ride' && digit || ['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','KeyW','KeyA','KeyS','KeyD','Enter','NumpadEnter'].includes(key) && !(e.target.tagName === 'BUTTON' && mode !== 'ride')) e.preventDefault();
  if (e.repeat) return;
  K[key] = 1;
  if (mode !== 'ride') return;
  if (digit) B.stunt.toggle(Number(key.at(-1)), B);
  if (key === 'KeyR') respawn();
  if (key === 'KeyC') changeCamera();
  if (key === 'Enter' || key === 'NumpadEnter') gear(1);
  if (key === 'ShiftRight') gear(-1);
  if (key === 'KeyG') manual(!B.man);
  if (key === 'KeyT') snd();
  if (key === 'Escape' || key === 'KeyP') garage();
  if (key === 'KeyH') $('help').classList.toggle('on');
  if (key === 'KeyE' && atShop && !B.air) enterRepair(atShop);
  if (key === 'KeyB' && B.dead) serviceHere();
});
addEventListener('keyup', e => { K[e.code] = 0; });
$('c').addEventListener('pointerdown', e => {
  if (!(mode === 'garage' && !menu.open) || e.button !== 0) return;
  drag = { x: e.clientX, y: e.clientY, l: look };
});
addEventListener('pointermove', e => {
  if (drag && mode === 'garage') look = drag.l - (e.clientX - drag.x) * .006;
});
addEventListener('pointerup', e => {
  if (e.button !== 0) return;
  if (drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) pick(e);
  drag = null;
});
addEventListener('pointercancel', () => drag = null);
document.querySelectorAll('[data-t]').forEach(b => { const k = b.dataset.t, s = v => e => { e.preventDefault(); e.stopPropagation(); touch[k] = v; b.classList.toggle('dn', !!v); if (v) try { b.setPointerCapture(e.pointerId); } catch { } }; b.addEventListener('pointerdown', s(1)); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, s(0)); b.addEventListener('contextmenu', e => e.preventDefault()); });
document.querySelector('[data-t="trick"]')?.addEventListener('pointerdown', () => {
  if (mode === 'ride' && isWheelie(B)) B.stunt.toggle(1, B);
});
// Schalten: der erste Druck stellt auf Hand um, G holt die Automatik zurueck
function manual(on) {
  if (B.spec.auto) return toast(B.spec.name+' schaltet von selber');
  B.man = save.man = on;
  B.want = 0;
  store();
  document.body.classList.toggle('man', on);
  toast(on ? 'Selber schalten mit Enter und rechter Umschalttaste' : 'Automatik');
}
function gear(d) { if (B.spec.auto) return toast(B.spec.name+' schaltet von selber'); if (!B.man) manual(true); if (B.crash) return; B.want = clamp((B.want || 0) + d, -5, 5); }
// ---------------------------------------------------------------- Xbox-Controller
// Belegung (Standard im Browser): A 0, B 1, X 2, Y 3, LB 4, RB 5, LT 6, RT 7, View 8, Menue 9, L3 10, R3 11, Steuerkreuz 12-15
const PAD = { gp: null, prev: [], sx: 0, shown: false };
function rumble(strong, weak, ms) { try { PAD.gp?.vibrationActuator?.playEffect('dual-rumble', { duration: ms, strongMagnitude: clamp(strong, 0, 1), weakMagnitude: clamp(weak, 0, 1) }); } catch { } }
addEventListener('gamepadconnected', e => { if (e.gamepad.mapping !== 'standard' && e.gamepad.buttons.length < 16) return; toast('Controller verbunden: RT Gas, LT Bremse, RB/LB schalten'); });
function pollPad() { // Knoepfe einmal pro Bild, auch waehrend Pause und Karte
  let gp = null; for (const g of navigator.getGamepads?.() || []) if (g && g.connected && g.buttons.length >= 16) { gp = g; break; } PAD.gp = gp; if (!gp) {PAD.prev.length=0;if(repair?.padMode)repair.pad([],null);return;}
  const h = []; for (let i = 0; i < 17; i++) { const d = (gp.buttons[i]?.value || 0) > .5; h[i] = d && !PAD.prev[i]; PAD.prev[i] = d; }
  const key = code => rideFocus.handleKey({ code, repeat: false, altKey: false, ctrlKey: false, metaKey: false, target: document.body, preventDefault() { } });
  if (mode === 'garage') return menu.pad(h,gp);
  if (mode === 'repair') return repair.pad(h,gp);
  if (mode === 'ride' && h[3] && !B.air && !rideFocus.paused && (atShop || B.dead)) return serviceHere();
  if (mode !== 'ride') return;
  if ($('ridePause').open) { if (h[0]) $('continueRide').click(); if (h[1] || h[9]) garage(); return; }
  if ($('worldMap').open) { if (h[8] || h[1] || h[0]) key('KeyM'); if (h[9]) garage(); return; }
  if (h[8]) return key('KeyM');
  if (h[9]) return garage();
  const change=padStep(gp.axes[2]||0,PAD);
  if(change)changeCamera(change);
  if (h[5]) gear(1); if (h[4]) gear(-1); if (h[12]) respawn(); if (h[11]) manual(!B.man); if (h[14]) B.stunt.toggle(1, B); if (h[15]) B.stunt.toggle(2, B); if (h[10]) B.stunt.toggle(3, B);
}
function readInput() {
  const k = c => K[c] ? 1 : 0; let st = Math.max(k('KeyD'), k('ArrowRight'), touch.r || 0) - Math.max(k('KeyA'), k('ArrowLeft'), touch.l || 0), g = Math.max(k('KeyW'), touch.gas || 0), b = Math.max(k('KeyS'), touch.br || 0), r = Math.max(k('Space'), touch.rear || 0), bo = Math.max(k('ArrowDown'), k('ShiftLeft'), touch.back || 0) - Math.max(k('ArrowUp'), touch.fw || 0), p = k('KeyE') ? 'super' : k('KeyQ') ? 'nohand' : k('KeyF') ? 'heel' : k('KeyX') ? 'nacnac' : touch.trick ? 'super' : '';
  const gp = PAD.gp; if (gp && mode === 'ride') { const z = v => Math.abs(v) < .13 ? 0 : Math.sign(v) * (Math.abs(v) - .13) / .87, q = i => gp.buttons[i]?.value || 0, sx = z(gp.axes[0] || 0); if (Math.abs(sx) > Math.abs(st)) st = sx; bo = bo || z(gp.axes[3] || 0) || (B.air ? z(gp.axes[1] || 0) : 0); g = Math.max(g, q(7)); b = Math.max(b, q(6)); r = Math.max(r, q(0)); if (!p) p = q(2) > .5 ? 'super' : q(1) > .5 ? 'nohand' : q(3) > .5 ? 'heel' : q(13) > .5 && B.air ? 'nacnac' : ''; }
  I.scrape = !!(k('KeyV') || touch.scrape || (gp && mode === 'ride' && B.wh && !B.air && gp.buttons[13]?.value > .5));
  if (testIn) Object.assign(I, testIn); else { I.steer = st; I.gas = g; I.brake = b; I.rear = r; I.body = clamp(bo, -1, 1); I.pose = p; }
}
let testIn = null;

// ---------------------------------------------------------------- Partikel und Bremsspuren
const PN = 520, pg = new THREE.BufferGeometry(), pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 4), ps = new Float32Array(PN), pa = Array.from({ length: PN }, () => ({ t: 0, v: new THREE.Vector3() })); let pi = 0;
pg.setAttribute('position', new THREE.BufferAttribute(pp, 3)); pg.setAttribute('col', new THREE.BufferAttribute(pc, 4)); pg.setAttribute('sz', new THREE.BufferAttribute(ps, 1));
const pts = new THREE.Points(pg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { h: { value: 800 } }, vertexShader: 'attribute vec4 col;attribute float sz;varying vec4 c;uniform float h;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(sz*h/max(-p.z,.3),300.);}', fragmentShader: 'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.1,d)*c.a;if(a<.01)discard;gl_FragColor=vec4(c.rgb,a);\n#include <colorspace_fragment>\n}' })); pts.frustumCulled = false; scene.add(pts);
function puff(x, y, z, vx, vy, vz, c, a, s, life, grav = 0) { const q = pa[pi], i = pi; q.g = grav; pi = (pi + 1) % PN; q.t = q.l = life; q.a = a; q.s = s; q.v.set(vx, vy, vz); pp.set([x, y, z], i * 3); pc.set([...c, a], i * 4); }
function stepParts(dt) { for (let i = 0; i < PN; i++) { const q = pa[i]; if (q.t <= 0) { ps[i] = 0; continue; } q.t -= dt; const f = Math.max(0, q.t / q.l); q.v.multiplyScalar(1 - (q.g ? .4 : 1.6) * dt); q.v.y -= q.g * dt; pp[i * 3] += q.v.x * dt; pp[i * 3 + 1] += q.v.y * dt; pp[i * 3 + 2] += q.v.z * dt; pc[i * 4 + 3] = q.a * f; ps[i] = q.g ? q.s * (.4 + .6 * f) : q.s * (1 + (1 - f) * 2.6); } for (const k of ['position', 'col', 'sz']) pg.attributes[k].needsUpdate = true; pts.material.uniforms.h.value = renderer.domElement.height * .9; }
const SN = 700, sg = new THREE.BufferGeometry(), sp = new Float32Array(SN * 12), si = []; for (let i = 0; i < SN; i++) { const a = i * 4; si.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setIndex(si); const skm = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: '#111214', transparent: true, opacity: .42, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, side: THREE.DoubleSide })); skm.frustumCulled = false; scene.add(skm); let sk = 0, sl = null;
function skid(on) { if (!on) { sl = null; return; } const rx = Math.cos(B.yaw) * .055, rz = -Math.sin(B.yaw) * .055, y = B.y + .022, n = [B.x - rx, y, B.z - rz, B.x + rx, y, B.z + rz]; if (sl) { if (Math.hypot(sl[0] - n[0], sl[2] - n[2]) < .22) return; if (Math.hypot(sl[0] - n[0], sl[2] - n[2]) < 4) { sp.set([...sl, ...n], sk * 12); sk = (sk + 1) % SN; sg.attributes.position.needsUpdate = true; } } sl = n; }

// ---------------------------------------------------------------- Karte
let mapImg; function makeMap() {
  const c = mapImg = document.createElement('canvas'), s = c.width = c.height = 2048, g = c.getContext('2d'), im = g.createImageData(s, s), k = SIZE / s; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const x = i * k - HALF, z = j * k - HALF, h = world.terrain(x, z), d = h - world.terrain(x - 4, z - 4), f = world.forest(x, z) > .55 && h < 150, w = h < WATER || Math.hypot(x - LAKE2.x, z - LAKE2.z) < LAKE2.r * 1.5 && h < LAKE2.y, o = (j * s + i) * 4, l = clamp(1 + d * .10, .6, 1.35), q = w ? [92, 158, 188] : h > 165 ? [240, 243, 246] : h > 130 ? [176, 174, 168] : f ? [126, 160, 104] : [190, 208, 146]; for (let a = 0; a < 3; a++) im.data[o + a] = q[a] * (w ? 1 : l); im.data[o + 3] = 255; } g.putImageData(im, 0, 0);
  const P = q => [(q.x + HALF) / k, (q.z + HALF) / k]; g.fillStyle = g.strokeStyle = '#3d86b3'; g.lineCap = g.lineJoin = 'round'; for (const rv of world.rivers) { g.beginPath(); rv.s.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...P(q))); g.lineWidth = Math.max(2, rv.w / k); g.stroke(); } for (const l of world.lakes) { g.beginPath(); g.arc(...P(l), l.r * 1.05 / k, 0, 7); g.fill(); } for (const [w, col] of [[2.2, '#3b3f45'], [0, '#fff']]) for (const r of world.roads) { g.beginPath(); r.s.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...P(q))); if (r.closed) g.closePath(); g.lineWidth = r.w / k + 1 + w; g.strokeStyle = w ? col : r.type === 'gravel' ? '#e6cf9f' : r.type === 'dirt' ? '#b98450' : col; g.lineJoin = 'round'; g.stroke(); } g.fillStyle = '#6a6e74'; g.fillRect((PARK.x - PARK.w / 2 + HALF) / k, (PARK.z - PARK.d / 2 + HALF) / k, PARK.w / k, PARK.d / k); g.fillStyle = '#c4161d'; for (const r of world.ramps) { g.save(); g.translate(...P(r)); g.rotate(-r.yaw); g.beginPath(); g.moveTo(0, -5); g.lineTo(4, 4); g.lineTo(-4, 4); g.fill(); g.restore(); } g.fillStyle = '#7d3b2b'; for (const b of world.boxes) { g.fillRect((b.x + HALF) / k - 2.5, (b.z + HALF) / k - 2.5, 5, 5); }
  for (const q of world.shops) { const [x, y] = P(q); g.fillStyle = '#f2c318'; g.strokeStyle = '#14161b'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#14161b'; g.font = 'bold 15px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('W', x, y + 1); }
  g.fillStyle = '#4a3522'; for (const q of world.pud) { const [x, y] = P(q); g.beginPath(); g.arc(x, y, Math.max(1.5, q.a / k), 0, 7); g.fill(); }
}
function drawMap() { const c = $('map'), g = c.getContext('2d'), s = c.width, z = s / 360; g.save(); g.clearRect(0, 0, s, s); g.beginPath(); g.arc(s / 2, s / 2, s / 2 - 2, 0, 7); g.clip(); g.fillStyle = '#b0aea8'; g.fillRect(0, 0, s, s); g.translate(s / 2, s / 2); g.rotate(B.yaw); g.scale(z, z); g.translate(-B.x, -B.z); g.drawImage(mapImg, -HALF, -HALF, SIZE, SIZE); for (const b of bells) if (b.o.visible) { g.fillStyle = '#f0b428'; g.strokeStyle = '#3a2a00'; g.lineWidth = 1.5; g.beginPath(); g.arc(b.o.position.x, b.o.position.z, 5.5, 0, 7); g.fill(); g.stroke(); } g.fillStyle = '#1742c8'; for (const q of cars) g.fillRect(q.box.x - 3, q.box.z - 3, 6, 6); const target = B.dead ? nearestShop() : quests.pinned()?.location;
  if (target) {
    // Bleibt als Wegweiser am Rand, bis das Ziel auf der Minikarte liegt.
    const dx=target.x-B.x, dz=target.z-B.z, distance=Math.hypot(dx,dz);
    const scale=distance>158 ? 158/distance : 1;
    g.save();
    g.translate(B.x+dx*scale,B.z+dz*scale);
    g.rotate(Math.atan2(dx,-dz));
    g.fillStyle='#daff37'; g.strokeStyle='#080d11'; g.lineWidth=3.5;
    g.beginPath(); g.moveTo(0,-16); g.lineTo(11,2); g.lineTo(0,12); g.lineTo(-11,2); g.closePath();
    g.fill(); g.stroke(); g.restore();
  }
  g.restore(); g.fillStyle = '#e0141c'; g.strokeStyle = '#fff'; g.lineWidth = s / 70; g.beginPath(); g.moveTo(s / 2, s / 2 - s * .055); g.lineTo(s / 2 + s * .04, s / 2 + s * .045); g.lineTo(s / 2, s / 2 + s * .02); g.lineTo(s / 2 - s * .04, s / 2 + s * .045); g.closePath(); g.stroke(); g.fill(); }

// ---------------------------------------------------------------- Ablauf
function spawnAt(x, z, side = 1) { let best = 1e9, q; for (const r of world.roads) for (const s of r.s) { const d = Math.hypot(s.x - x, s.z - z); if (d < best) { best = d; q = s; } } return { x: q.x - q.dz * 1.8 * side, z: q.z + q.dx * 1.8 * side, yaw: Math.atan2(-q.dx, -q.dz) }; }
let rev = 0; const shop = { on: false, tab: 'teile', try: {}, draft: {}, area: 'main' };
let showRider = false, demo = null;
// Separater Vorschauzustand, damit die Garage weder Punkte noch Fortschritt erzeugt.
function previewPose(key) {
  demo = key ? Object.assign(Object.create(B),{
    stunt:new WheeliePose(), wh:true, P:Math.PI/3, vx:0, vz:-14
  }) : null;
  if (demo) demo.stunt.toggle(key,demo);
  $('walkPreview').setAttribute('aria-pressed',!!demo);
  $('trickNav').hidden=!demo;
  for(const button of $('trickNav').children)button.setAttribute('aria-pressed',Number(button.dataset.pose)===key);
  menu.mark();
  look=0;
  riderPreview();
}
$('walkPreview').onclick=()=>previewPose(demo ? 0 : 2);

function riderPreview() {
  $('riderSwitch').setAttribute('aria-pressed', showRider || !!demo);
  if(view && mode==='garage' && !shop.on) view.r.visible=showRider || !!demo;
}
$('riderSwitch').onclick=()=>{showRider=!(showRider || demo);previewPose(0);};
function togglePose(n){ previewPose(demo?.stunt.key === n ? 0 : n); }
for(const button of $('trickNav').children) button.onclick=()=>togglePose(Number(button.dataset.pose));
const menu = createMenu({save, quests, choose, bikeIds: IDS, specs: SPECS, store, fmt,
  inShop:()=>shop.on,workshop:shopOpen,pose:togglePose,ride,swap,
  preview(where) { drawWorldMap($('routesMap'), mapImg, spawn(where), [], world, quests.pinned()); }
});
function updatePicker(id) {
  $('bikeIndex').textContent = String(IDS.indexOf(id)+1).padStart(2,'0')+' / '+IDS.length;
  $('edition').textContent = FLEET[id]?.[1] || 'Original';
}
function access(id){
  const item=locked(save,id), pending=want!==save.bike || !V[id];
  const exhaust=exhaustFor(id) || (fitOf(save,id).esd==='A' && systemFor(id));
  $('shopB').disabled=pending||!!item;
  $('garage').classList.toggle('locked',!!item);
  $('garage').classList.toggle('pending',pending);
  $('exhaust').hidden=!item;
  $('owned').hidden=!exhaust||!!item;
  if(exhaust)$('owned').querySelector('span').textContent=exhaust.name+' · Ausgerüstet';
  $('c2').textContent=fmt(save.coins);
  $('go').disabled=pending||!!item;
  const why=pending?'Bike lädt':item?'Auspuff fehlt':'';
  $('go').title=why;
  $('go').querySelector('span').innerHTML='Losfahren'+(why?'<small>'+why+'</small>':'');
  if(!item)return;
  const missing=item.price-save.coins;
  $('exName').textContent=item.name;
  $('exCost').textContent=fmt(item.price)+' CR';
  $('exBuy').disabled=pending||missing>0;
  $('exBuy').textContent=missing>0?'Dir fehlen '+fmt(missing)+' CR':'Auspuff kaufen';
  $('exNote').textContent=missing>0?'Fahr 250 m für 10 CR. Tricks und Quests bringen extra Credits.':
    'Einmal kaufen und dauerhaft freischalten.';
}
$('exBuy').onclick=()=>{
  const id=save.bike,item=locked(save,id);
  if(!item||mode!=='garage'||want!==id||shop.on)return;
  menu.confirm(SPECS[id].name,[[item.name,item.price]],item.price,()=>{
    if(mode!=='garage'||want!==id||save.bike!==id||locked(save,id)!==item||!unlock(save,id))return;
    store();updatePicker(id);access(id);sound.bank(1800);
  });
};
function choose(id){
  if(!IDS.includes(id))return;
  updatePicker(id);
  select(id);
  B.reset(GP.x,GP.z,GP.yaw);
}
const sid = S => S.cc ? 'gelse' + Math.min(S.cc, 100) : profile(S.id);
let want = null; function select(id, quiet) { if(!IDS.includes(id))return;want = id; updatePicker(id); access(id); if (!V[id]) { $('shopB').disabled=true; $('bt').textContent = 'Bike wird geladen'; getBike(id).then(() => { if (want === id && mode === 'garage') select(id); }).catch(() => { if (want === id) { $('shopB').disabled=false;want=save.bike;updatePicker(save.bike);access(save.bike);$('bt').textContent='Laden hat nicht geklappt'; } }); return; } $('shopB').disabled=false; save.bike = id; access(id); store(); if (view) view.root.removeFromParent(); view = V[id]; view.b.userData.exhaustTip=outlet(id); view.r.visible=(showRider||!!demo)&&!shop.on; (mode==='ride'?scene:workshop.group).add(view.root); shop.try = {}; shop.draft = {}; rev = 0; B.spec = specOf(id, fitOf(save, id)); B.L = 1.485 * B.spec.s; B.XF=B.L-.70; wear.bind(id, B); sound.setBike(B.spec, sid(B.spec)); fitBike(id); $('bn').textContent = B.spec.name; $('bx').textContent = B.spec.txt; showBars(); if (shop.on) shopDraw(); document.querySelectorAll('[data-b]').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === id)); }
function showBars() {
  const s=B.spec;
  const dec=value=>value.toLocaleString('de-AT',{maximumFractionDigits:1});
  const [first, ...rest] = s.name.trim().split(' ');
  const second = document.createElement('em');
  second.textContent = rest.join(' ');
  $('bn').replaceChildren(first,second);
  $('shopName').textContent=s.name+' · '+$('edition').textContent;
  $('shopPS').textContent=dec(s.ps)+' PS · '+dec(s.torque)+' Nm';
  $('bn').classList.toggle('long',Math.max(first.length,second.textContent.length)>7);
  $('bt').textContent=s.typ;
  const stats=[['Leistung',s.ps,'PS',70],['Drehmoment',s.torque,'Nm',65],['Vmax',s.vmax,'km/h',200]];
  $('bars').innerHTML=stats.map(([label,value,unit,limit])=>
    '<li><span>'+label+'</span><i style="--progress:'+Math.min(100,100*value/limit)+'%"></i><strong>'+dec(value)+' <small>'+unit+'</small></strong></li>').join('');
  $('bars').title='Maximales Drehmoment bei '+fmt(s.rpmPeak)+' U/min · Vmax auf ebener Strecke';
}
function swap(d) { if(!shop.on) choose(IDS[(IDS.indexOf(want || save.bike) + d + IDS.length) % IDS.length]); }
const GP = {}; let gt = 0;
function garage() { rideCam.reset();$('cameraName').classList.remove('on'); rideFocus.stop(); B.man = !!save.man; if (mode === 'ride') { last = { x: B.x, z: B.z }; if (T.act.w?.off && !B.air) T.end('w', T.act.w); T.bank(); } shopOpen(false); $('c2').textContent = fmt(save.coins); mode = 'garage'; workshop.group.add(view.root); riderPreview();menu.close(false);access(save.bike); document.body.className = 'garage'; if (GP.x === undefined) { Object.assign(GP, spawnAt(34, 160)); } B.reset(GP.x, GP.z, GP.yaw); I.gas = I.steer = I.brake = I.rear = I.body = 0; quests.reset(); menu.updateCount(); const R = save.rec; const wq = wearOf(save, save.bike); if (wq.fail) toast('Motor kaputt: Fahr los und schieb zur Werkstatt oder lass abschleppen (B).'); $('rec').innerHTML = [['Punkte', fmt(save.pts)], ['Beste Combo', fmt(save.best)], ['Wheelie', fmt(R.wheelie || 0) + ' m'], ['Geschliffen', fmt(R.schliff || 0) + ' m'], ['Sprung', fmt(R.sprung || 0) + ' m'], ['Drift', fmt(R.drift || 0) + ' m'], ['Glocken', `${save.bells.length} von ${bells.length}`], ['Kartbahn', R.kart ? sec(R.kart) : 'offen'], ['Cross', R.cross ? sec(R.cross) : 'offen'], ['400 Meter', R.drag ? R.drag.toFixed(2).replace('.', ',') + ' s' : 'offen']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); }
function resetRun(){
  rideCam.reset();
  quests.reset();
  menu.track(0,B);
  Object.assign(LAP,{r:null,last:-1,acc:0,t:0,on:false,out:0});
  DR.on=0; TUN.d=0;
  $('lap').classList.remove('on');
}
function spawn(where) {
  if (where === 'park') return { x:PARK.x-52, z:PARK.z-26.5, yaw:-Math.PI/2 };
  if (where === 'kart' || where === 'cross') {
    const q = world.roads.find(r=>r.id===where).s.at(where==='kart'?-6:-11);
    return { x:q.x, z:q.z, yaw:Math.atan2(-q.dx,-q.dz) };
  }
  if (where === 'feld') return {x:-218,z:FELD.z+3,yaw:-Math.PI/2};
  const points = {ost:[960,-122], west:[-1080,150], sued:[250,1130], alm:[15,-350]};
  return spawnAt(...(points[where] || [-14,154]));
}
let last = null; function ride(where=menu.route) {
  if($('purchase').open || mode!=='garage')return;
  if(want!==save.bike) {const id=want; getBike(id).then(()=>{if(mode==='garage'&&want===id&&save.bike===id)ride(where);}).catch(()=>{});return;}
  if(locked(save,save.bike)){access(save.bike);return;}
  menu.close(false);
  shopOpen(false); scene.add(view.root); view.r.visible=true; $('coins').textContent = fmt(save.coins); sound.start(); if (sound.ready) sound.ready.then(() => sound.ignite()); resetRun();
  B.man = !!save.man && !B.spec.auto;
  const p = spawn(where);
  B.reset(p.x, p.z, p.yaw);
  mode = 'ride';
  document.body.className = 'ride';
  document.body.classList.toggle('man', B.man);
  drag = null; rideFocus.start(); look = 0; T.clear(); $('combo').classList.remove('on', 'ok', 'lost'); $('why').classList.remove('on'); $('pts').textContent = fmt(save.pts); $('bells').textContent = save.bells.length; $('help').classList.remove('on');
  if (!save.seen) {
    save.seen=1; store();
    toast(coarse?'Steuerung oben antippen':'W + Shift links für Wheelie   ·   H für Hilfe');
  } }
function respawn() { resetRun(); const p = Math.abs(B.x - PARK.x) < PARK.w / 2 && Math.abs(B.z - PARK.z) < PARK.d / 2 ? { x: PARK.x - 52, z: PARK.z - 26.5, yaw: -Math.PI / 2 } : spawnAt(B.x, B.z); T.lose(); B.reset(p.x, p.z, p.yaw); $('why').classList.remove('on'); }
function snd() { $('snd').textContent = sound.toggle() ? 'Ton aus' : 'Ton an'; }
$('go').onclick = () => ride(); $('ql').textContent = 'Grafik: ' + QN[QL]; $('ql').onclick = () => { try { localStorage.setItem('gatsch-q', (QL + 1) % 3); } catch { } $('ql').textContent = 'Wird neu geladen'; location.reload(); }; $('prev').onclick = () => swap(-1); $('next').onclick = () => swap(1); $('menu').onclick = garage; $('snd').onclick = snd; $('rst').onclick = respawn; $('hb').onclick = () => $('help').classList.toggle('on'); document.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { select(b.dataset.b); B.reset(GP.x, GP.z, GP.yaw); });

// ---------------------------------------------------------------- Verschleiß, Werkstätten und Abschleppen
const engEl=$('engHud'),thermometer=$('engTemp');
function serviceHere(){
  if(mode!=='ride'||rideFocus.paused||B.crash||B.air)return;
  if(atShop)enterRepair(atShop);
  else if(B.dead)tow();
}
engEl.onclick=serviceHere;
const nearestShop = () => { let b = null, d = 1e9; for (const q of world.shops) { const k = Math.hypot(q.x - B.x, q.z - B.z); if (k < d) { d = k; b = q; } } return b && { ...b, d }; };
function wearEvents(dt) {
  for (const t of wear.msg) toast(t); if (wear.msg.length) { rumble(.9, .6, 300); sound.thump(.8); } wear.msg.length = 0;
  if (wear.broke) { const g = view.fx?.shard(); if (g) { scene.add(g); shards.push({ g, v: new THREE.Vector3(B.vx * .8, 1.8, B.vz * .8), w: new THREE.Vector3(Math.random() * 6 - 3, Math.random() * 4 - 2, Math.random() * 6 - 3), t: 0 }); } wear.broke = null; sound.thump(.7); }
  const shop = nearestShop(); atShop = shop && shop.d < 4.5 && B.speed < 4 && !B.crash && !B.air ? shop : null;
  for (const q of world.shops) q.mark.material.opacity = .55 + .35 * Math.sin(performance.now() / 260);
  const w = wearOf(save, save.bike), hot = wear.temp > (wear.e.cool === 'Luft' ? 190 : 108);
  const temp=(wear.e.cool==='Luft'?'Zylinder ':'Kühlwasser ')+Math.round(wear.temp)+' °C';
  const display=B.dead?'Motorschaden':hot?'Heiß · '+temp:temp;
  if(thermometer.textContent!==display)thermometer.textContent=display;
  thermometer.classList.toggle('hot',B.dead||hot);
  engEl.hidden=!atShop&&(!B.dead||!shop||B.air||B.crash);
  if(!engEl.hidden){
    const key=PAD.gp?'Y  ·  ':coarse?'':atShop?'E  ·  ':'B  ·  ';
    const message=atShop?key+atShop.name+' betreten':
      (w.fail==='kolben'?'Kolbenreiber':'Ventilschaden')+'  ·  '+Math.round(shop.d)+' m\n'+
      key+'Abschleppen für '+Math.min(150,save.coins)+' CR';
    if(engEl.textContent!==message)engEl.textContent=message;
  }
}
function stepShards(dt) {
  for (const p of shards) { if (p.t > 25) continue; p.t += dt; const g = p.g; p.v.y -= 9.81 * dt; g.position.addScaledVector(p.v, dt); g.rotation.x += p.w.x * dt; g.rotation.y += p.w.y * dt; g.rotation.z += p.w.z * dt;
    const h = world.ground(g.position.x, g.position.z, true).h + .06; if (g.position.y < h) { g.position.y = h; p.v.y = Math.abs(p.v.y) * .25; p.v.x *= .7; p.v.z *= .7; p.w.multiplyScalar(.6); } }
  while (shards.length > 6) shards.shift().g.removeFromParent();
}
function tow() {
  const shop = nearestShop(); if (!shop) return; const c = Math.min(150, save.coins); save.coins -= c; store(); $('coins').textContent = fmt(save.coins);
  toast('Abschleppdienst: ' + shop.name + (c ? ' · ' + c + ' CR' : ''));
  B.reset(shop.x, shop.z, shop.yaw); enterRepair(shop);
}
$('motorB').onclick=()=>enterRepair();
function enterRepair(shopSpot=null) {
  const training=!shopSpot;
  if(training) {
    if(mode!=='garage'||$('purchase').open||want!==save.bike)return;
    menu.close(false);
    if(shop.on)shopOpen(false);
  } else {
    if(mode!=='ride')return;
    T.bank();rideFocus.stop();last={x:B.x,z:B.z};
    B.reset(shopSpot.x,shopSpot.z,shopSpot.yaw);
    for(let i=0;i<4;i++)view.update(.05,B,{steer:0,gas:0,brake:0,rear:0,body:0},true);
  }
  drag=null;rev=0;
  for(const k in K)K[k]=0;
  sound.start();
  const next=new Repair({
    training,save,store,renderer,name:B.spec.name,env:workshop.scene.environment,
    canvas:$('c'),quality:QL,audio:()=>sound.on?sound.ac:null,
    coins:()=>{$('coins').textContent=fmt(save.coins)},
    fx:()=>{if(view.fx)view.fx.key=''},
    leave:leaveRepair
  });
  const ratio=renderer.getPixelRatio();
  mode='repair';document.body.className='repair';
  // Scharfe Details ohne zweifaches Supersampling auf hochauflösenden Displays.
  pr=Math.min(QL>0?1.6:1,Math.max(devicePixelRatio,QL>0?1.20:1),Math.sqrt(4.6e6/(innerWidth*innerHeight)));
  renderer.setPixelRatio(pr);size();
  try{
    next.open(save.bike,view,shopSpot?.name||'Garage');
  }catch(error){
    next.abort?.abort();next.el?.remove();next.v?.dispose();
    pr=ratio;renderer.setPixelRatio(pr);size();
    mode=training?'garage':'ride';document.body.className=mode;
    if(!training)rideFocus.start();
    toast('Werkbank konnte nicht geladen werden.');console.error(error);return;
  }
  next.spot=shopSpot;next.ratio=ratio;repair=next;
  engEl.hidden=true;atShop=null;$('c').focus({preventScroll:true});
}
function leaveRepair() {
  if(!repair)return;
  const {spot,training,ratio}=repair;
  repair.close();repair=null;
  pr=ratio;renderer.setPixelRatio(pr);size();
  for(const k in K)K[k]=0;
  if(training){
    mode='garage';document.body.className='garage';
    riderPreview();$('motorB').focus({preventScroll:true});return;
  }
  wear.bind(save.bike,B);view.fx?.update(wearOf(save,save.bike),0,25);
  mode='ride';document.body.className='ride';document.body.classList.toggle('man',B.man);
  rideCam.reset();view.r.visible=true;B.reset(spot.x,spot.z,spot.yaw);
  rideFocus.start();resetRun();atShop=null;
  if(!B.dead){sound.alive=0;sound.ignite()}
}

// ---------------------------------------------------------------- Werkstatt

function coins(n) { if (n <= 0) return; save.coins += n; store(); $('coins').textContent = fmt(save.coins); const e = $('cplus'); e.textContent = '+' + n; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }
function fitBike(id) { const v = V[id]; if (!v) return; const f = fitOf(save, id, id === save.bike ? shop.try : null); mount(v, f); paint(v, id, paintOf(save, id, id === save.bike ? shop.draft : null), QL > 1); (v.fx ||= new BikeFX(v)).dress(); v.fx.key = ''; if (id === save.bike && B) { B.spec = specOf(id, f); sound.setTone(toneOf(id, f)); sound.spec = B.spec; if (sound.id !== sid(B.spec)) sound.setBike(B.spec, sid(B.spec)); $('bn').textContent = B.spec.name; } }
function shopOpen(on) {
  if(on && (shop.on || want!==save.bike || locked(save,save.bike)))return;
  if(demo)previewPose(0);
  const oldSuit=shop.draft.suit;
  clearTimeout(toast2.t);
  $('note').textContent='';
  shop.on=on;
  shop.try={};shop.draft={};
  rev=0;look=0;
  if(B)B.thr=0;
  document.body.classList.toggle('shop',on);
  document.body.classList.toggle('farben',on && shop.tab==='farben');
  menu.mark();
  if(!view)return;
  if(oldSuit)rider(save.bike);
  view.r.visible=showRider&&!on;
  fitBike(save.bike);
  showBars();
  if(on){shopDraw();$('shopIn').scrollTop=0;}else access(save.bike);
}
function rider(id) {
  const view=V[id];
  const apply=skin(id,shop.draft);
  for(const key of Object.keys(skinMem)){
    const old=skinMem[key],src=old.userData.src;
    if(!src || key!==id+src.uuid)continue;
    delete skinMem[key];
    const current=apply(src);
    view.root.traverse(o=>{if(o.material===old)o.material=current;});
    if(old.map&&old.map!==src.map)old.map.dispose();
    old.dispose();
  }
}

function shopDraw() {
  const id=save.bike, has=fitOf(save,id), fit=fitOf(save,id,shop.try);
  const parts=shop.tab==='teile';
  document.body.classList.toggle('farben',!parts);
  $('c2').textContent=fmt(save.coins);
  $('tabT').setAttribute('aria-pressed',parts);
  $('tabF').setAttribute('aria-pressed',!parts);
  view.r.visible=!parts && shop.area==='suit';
  let h='';
  if(parts) {
    for(const [k,name,opt] of slotsOf(id)){
      h+='<h3>'+name+'</h3><div class="opts">';
      for(const o in opt){
        const [label,,detail]=opt[o], owned=owns(save,id,k,o);
        const cost=price(id,k,o),missing=cost-save.coins;
        const dp=psOf(id,{...fit,[k]:o})-psOf(id,{...fit,[k]:'S'});
        const gain=dp?(dp>0?'+':'')+(Math.round(dp*10)/10).toLocaleString('de-AT')+' PS':'';
        const text=[detail,gain].filter(Boolean).join(' · ')||'Wie ab Werk';
        const state=has[k]===o?'Ausgerüstet':owned?'Gekauft':fmt(cost)+' CR';
        const hint=!owned&&missing>0?'<small>'+fmt(missing)+' CR fehlen</small>':'';
        h+='<button data-s="'+k+'" data-o="'+o+'" aria-pressed="'+(fit[k]===o)+'">'+
          '<b>'+label+'</b><span>'+text+'</span><em class="'+(owned?'':'price')+'">'+state+hint+'</em></button>';
      }
      h+='</div>';
    }
  } else {
    const P=paintOf(save,id,shop.draft),areas=AREAS.filter(([key])=>STOCK[id][key]);
    if(!STOCK[id][shop.area])shop.area='main';
    const color=P[shop.area],original=STOCK[id][shop.area];
    const same=(a,b)=>a.toLowerCase()===b.toLowerCase();
    h+='<h3>Bereich wählen <em>'+fmt(PAINT)+' CR je Änderung</em></h3><div class="sw">'+
      areas.map(([key,name])=>'<button data-a="'+key+'" aria-pressed="'+(key===shop.area)+'"><i style="background:'+P[key]+'"></i>'+name+'</button>').join('')+
      '</div><h3>Farbe für '+areas.find(([k])=>k===shop.area)[1]+'</h3><div class="cols">';
    for(const [i,[name,v]] of [['Original',original],...FARBEN].entries()){
      const [r,g,b]=[1,3,5].map(x=>parseInt(v.slice(x,x+2),16));
      const ink=r*.3+g*.59+b*.11>140?'#14161b':'#fff';
      h+='<button data-h="'+v+'" data-i="'+i+'" aria-label="'+name+'" title="'+name+'" style="background:'+v+';color:'+ink+
        '" aria-pressed="'+(same(v,color)&&(!i||!same(v,original)))+'">'+(i?'':name)+'</button>';
    }
    h+='</div><h3>Lack</h3><div class="sw fin">'+Object.entries(SHINE).map(([k,name])=>
      '<button data-f="'+k+'" aria-pressed="'+(P.fin===k)+'">'+name+'</button>').join('')+
      '</div><button id="orig">Alles wieder original · gratis</button>';
  }
  $('shopIn').innerHTML=h;
  shopFoot();
}

// Angebot, Bestätigung und Abbuchung nutzen dieselben Positionen.
function basket() {
  const id=save.bike,rows=[];
  if(shop.tab==='farben'){
    const paint=paintOf(save,id);
    for(const [k,v] of Object.entries(shop.draft)){
      if(v.toLowerCase()===paint[k].toLowerCase())continue;
      const area=AREAS.find(([a])=>a===k)?.[1];
      const label=k==='fin'?'Lack · '+SHINE[v]:area+' · '+(FARBEN.find(a=>a[1]===v)?.[0]||'Original');
      rows.push([label,PAINT]);
    }
  }else{
    const fit=fitOf(save,id);
    for(const [k,name,opt] of slotsOf(id)){
      const o=shop.try[k];
      if(o&&fit[k]!==o)rows.push([name===opt[o][0]?name:name+' · '+opt[o][0],owns(save,id,k,o)?0:price(id,k,o)]);
    }
  }
  const cost=rows.reduce((sum,[,p])=>sum+p,0);
  const key=JSON.stringify([id,shop.tab,shop.draft,shop.try,rows]);
  return {id,rows,cost,key};
}
function shopFoot() {
  const {cost,rows}=basket(),b=$('buy'),miss=cost-save.coins;
  b.disabled=!rows.length||miss>0;
  b.textContent=!rows.length?(shop.tab==='farben'?'Wähle eine Farbe':'Wähle ein Teil'):
    miss>0?fmt(cost)+' CR · Dir fehlen '+fmt(miss)+' CR':
    cost?'Kaufen · '+fmt(cost)+' CR':'Montieren · gratis';
  showBars();
}
function redraw(selector) {
  const y=$('shopIn').scrollTop;
  shopDraw();
  $('shopIn').scrollTop=y;
  if(selector)$('shopIn').querySelector(selector)?.focus({preventScroll:true});
}
$('shopIn').addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||!shop.on)return;
  const {s,o,a,h,i,f}=b.dataset,id=save.bike;
  if(s){
    if(fitOf(save,id)[s]===o)delete shop.try[s];
    else shop.try[s]=o;
    fitBike(id);
    redraw('[data-s="'+s+'"][data-o="'+o+'"]');
    if(['pops','hard','esd','hdr','map','luft'].includes(s))hear();
  }else if(a){
    shop.area=a;
    redraw('[data-a="'+a+'"]');
  }else if(h){
    shop.draft[shop.area]=h.toLowerCase();
    fitBike(id);
    if(shop.area==='suit')rider(id);
    redraw('[data-i="'+i+'"]');
  }else if(f){
    shop.draft.fin=f;fitBike(id);redraw('[data-f="'+f+'"]');
  }else if(b.id==='orig'){
    shop.draft={};
    save.paint[id]={};
    store();rider(id);fitBike(id);
    redraw('#orig');
    toast2('Originalfarben, kostet nix');
  }
});
// Auch am Bike selber: Teil antippen waehlt es aus
function pick(e) { if (!shop.on || shop.tab !== 'farben' || !view) return; const r = new THREE.Raycaster(); cam.updateMatrixWorld(); r.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam); for (const h of r.intersectObject(view.m, true)) { let o = h.object, ok = true; for (; o; o = o.parent) if (!o.visible) ok = false; if (!ok) continue; const a = view.trim?.find(t=>t.m===h.object.material)?.area || areaOf(h.object.material.name); if (a && STOCK[save.bike][a]) { shop.area = a; shopDraw(); } return; } }
function hear() { const id=save.bike;sound.start(); const go = () => { if(!shop.on||id!==save.bike)return; if (!sound.alive) sound.alive = 1; B.thr = 0; rev = 3.4; }; (sound.ready || Promise.resolve()).then(() => sound.bikeReady).then(go); }
function toast2(t) { $('note').textContent = t; clearTimeout(toast2.t); toast2.t = setTimeout(() => $('note').textContent = '', 2600); }
$('buy').onclick=()=>{
  const {id,rows,cost,key}=basket();
  if(!shop.on||!rows.length||locked(save,id)||want!==id||cost>save.coins)return;
  menu.confirm(SPECS[id].name,rows,cost,()=>{
    if(!shop.on||basket().key!==key||want!==id||locked(save,id)||!(cost<=save.coins))return;
    save.coins-=cost;
    if(shop.tab==='farben'){
      save.paint[id]={...save.paint[id],...shop.draft};
      shop.draft={};
      toast2('Frisch lackiert');
    }else{
      for(const [k,o] of Object.entries(shop.try))if(!owns(save,id,k,o))grantPart(save,id,k,o);
      save.fit[id]={...save.fit[id],...shop.try};
      shop.try={};
      toast2(cost?'Gekauft und montiert':'Montiert');
      hear();
    }
    store();
    if(cost)sound.bank(3000);
    fitBike(id);
    redraw();
  });
};
for(const [id,tab] of [['tabT','teile'],['tabF','farben']])$(id).onclick=()=>{
  shop.tab=tab;shopDraw();$('shopIn').scrollTop=0;
};
$('hear').onclick=hear;

// Knaller der 500er: Ton, Flamme, Funken und ein kleiner Ruck
function fire(dt) {
  const tuned=B.spec.hard||B.spec.pops;
  const active=(mode==='ride'&&!B.crash)||rev>0;
  const shots=exhaustFX.step(dt,B,active && tuned);
  if(tuned){
    two.reset();
    for(const {k,v} of shots){
      if(B.spec.two)sound.crack(v);else sound.bang(k,v);
      flames.fire(B.spec.two ? Math.min(k,1):k,v);
      if(leute)leute.bang=Math.min(1,leute.bang+.13);
    }
    // Schaltknaller auch mit Tuningteilen: Gas gilt als offen, damit nur die Schalt-Ereignisse kommen (Gas zu macht exhaustFX)
    if(active)for(const e of bang.step(dt,1,B.rpm,false))shot(e,1,false);else bang.reset();
    flames.step(dt,view.b,cam);
    return;
  }
  const on = mode === 'ride' && !B.crash || rev > 0, pop = sound.tn?.pop ?? 1, twoPops = (B.spec.pb || B.spec.cc > 50) && on; if (twoPops) for (const e of two.step(dt, B.thr, B.rpm, B.rpm > .985 && B.thr > .5)) { if (Math.random() > pop * 1.1) continue; e.v *= .45 + .55 * Math.min(1.15, pop); if (e.cut) { sound.miss = e.cut; continue; } sound.crack(e.v * (B.spec.cc ? .55 : 1), e.when); if (leute) leute.bang = Math.min(1, leute.bang + e.v * .2); } else two.reset();
  if (!on) { bang.reset(); flames.step(dt, view.b, cam); return; }
  // alle Bikes: Knallen und Flammen beim Schalten und beim Gas zumachen
  for (const e of bang.step(dt, B.thr, B.rpm, B.rpm > .985 && B.thr > .5)) shot(e, pop, twoPops);
  flames.step(dt, view.b, cam);
}
function shot(e, pop, quiet) { // ein Knaller: Ton (beim Zweitakter macht TwoPop schon Ton), Flamme, Funken
  pop = Math.max(pop, .85); // auch mit Serienauspuff knallt es zuverlaessig
  {
    if (Math.random() > pop * 1.1) return; e.v *= .45 + .55 * Math.min(1.15, pop); if (!quiet) { if (B.spec.two) sound.crack(e.v * (B.spec.cc ? .55 : 1)); else sound.bang(e.k, e.v); } flames.fire(B.spec.two ? Math.min(e.k, 1) : e.k, e.v); if (leute) leute.bang = Math.min(1, leute.bang + e.k * .16); const { P, D } = flames.tip(view.b);
    for (let i = 0; i < e.k * 4; i++) { const q = 3 + Math.random() * 6; puff(P.x, P.y, P.z, B.vx + D.x * q + (Math.random() - .5) * 2.4, D.y * q + (Math.random() - .5) * 2, B.vz + D.z * q + (Math.random() - .5) * 2.4, [1, .5 + Math.random() * .4, .12], 1, .018 + Math.random() * .02, .12 + Math.random() * .22, 6); }
    if (e.k === 2) puff(P.x + D.x * .4, P.y + .1, P.z + D.z * .4, B.vx * .6 + D.x * 2, .5, B.vz * .6 + D.z * 2, [.16, .15, .15], .22, .16, .55);
  }
}
function events() {
  for (const [n, d] of B.ev) {
    if (n === 'thump') { sound.thump(d); } if (n === 'shift' || n === 'down' && B.man) sound.shift(); if (n === 'ueberdreht') { two.was = bang.was = 1; two.over = 0; bang.over = bang.cool = 0; } if (n === 'shift' || n === 'down') bang.shift(n === 'shift', B.thr, B.rpm); if (n === 'land') { if (d.vn > 2.5) { rumble(d.vn / 14, d.vn / 9, 140 + d.vn * 12); sound.thump(d.vn / 10); for (let i = 0; i < 12; i++) puff(B.x, B.y + .1, B.z, (Math.random() - .5) * 6 + B.vx * .3, Math.random() * 1.6, (Math.random() - .5) * 6 + B.vz * .3, B.surf === 'asphalt' ? [.5, .5, .5] : [.45, .36, .22], .35, .3, .7); } T.land(d); }
    if (n === 'band') { view.b.updateWorldMatrix(true, false); const p = flames.tip(view.b).P; for (let i = 0; i < 9 * d; i++) puff(p.x, p.y, p.z, B.vx * .7 + (Math.random() - .5) * 1.6, .4 + Math.random() * .8, B.vz * .7 + (Math.random() - .5) * 1.6, [.74, .77, .82], .16, .16, .8); }
    if (n === 'scrape') { sound.thump(.35); }
    if (n === 'crash') { rumble(1, .8, 420); sound.crash(); T.lose(); $('why').textContent = d; $('why').classList.add('on'); for (let i = 0; i < 22; i++) puff(B.x, B.y + .4, B.z, (Math.random() - .5) * 8 + B.vx * .4, Math.random() * 4, (Math.random() - .5) * 8 + B.vz * .4, [.42, .38, .3], .5, .4, 1.1); }
  } B.ev.length = 0;
}
function camera(dt) {
  if (mode === 'repair') { repair.camera(cam, dt); return; }
  if (mode === 'garage') {
    gt += dt;
    const axis=PAD.gp?.axes[2]||0;
    if(!menu.open)look += ((K.KeyD||0)-(K.KeyA||0)+(Math.abs(axis)>.18?axis:0))*dt*1.9;
    workshop.frame(cam,view,B,look,demo,shop.on);
    return;
  }

  rideCam.follow(dt,cam,world,B,view);
}
const TUN = { d: 0 };
let hudT = 0;
const meterRange = 1.6;
let scrapeSeen=false;
$('bal').style.setProperty('--tip', (TIPPING_ANGLE / meterRange * 100) + '%');
function hud(dt) {
  const a = clamp((B.P - B.Ps) / meterRange, 0, 1);
  const showing = a > .07 && B.wh && !B.air && !B.crash;
  const meter = $('bal');
  meter.classList.toggle('on', showing);
  if (showing) {
    // Ohne Verzögerung anzeigen, auch bei kurzen Bremstipps.
    $('ba').style.left = (a * 100) + '%';
    meter.classList.toggle('hot', B.press > .55);
    meter.classList.toggle('scraping', B.scr > 0);
    const cue = $('scrapeCue'), brakeKey = PAD.gp ? 'A' : coarse ? 'Drift' : 'Leertaste';
    if(B.scr||I.scrape)scrapeSeen=true;
    const hint=!scrapeSeen&&!B.dead&&!B.tailCut&&!I.rear&&B.P-B.Ps>.62;
    cue.hidden=!(hint||B.scr||B.press>.08||I.scrape&&B.P-B.Ps>.5);
    if (!cue.hidden) {
      cue.style.setProperty('--load', Math.round(B.press * 100) + '%');
      const msg=hint?(PAD.gp?'↓ halten · Scrape':coarse?'Scrape halten':'V halten · Scrape'):
        B.press>.55?brakeKey+' · Abfangen':B.scr?'Scrape':I.rear?'Entlasten':'Heck senken';
      if (cue.textContent !== msg) cue.textContent = msg;
    }
  }
  $('rpm').style.transform = `scaleX(${clamp(B.rpm, 0, 1)})`;
  $('rpm').classList.toggle('red', B.rpm > .93);
  $('rpm').classList.toggle('pb', !!B.inBand && B.rpm <= .93);
  $('pbz').style.left = B.spec.pb ? B.spec.pb[1] * 100 + 4 + '%' : '100%';
  hudT -= dt;
  if (hudT > 0) return;
  hudT = .06;
  $('kmh').textContent = Math.round(B.speed * 3.6);
  $('gear').textContent = B.speed < .4 && !I.gas && !B.man ? 'N' : B.gear + 1;
  drawMap();
}

let acc = 0, t0 = 0, slow = 0, dustT = 0; const DT = 1 / 120;
function tick(dt) {
  pollPad(); if (rideFocus.paused) return;
  if (mode==='repair') {
    camera(dt);repair.update(dt);
    sound.update(B,false,dt,{helmet:false,cam:cam.position,yaw:0,cars:[],cows:[],boxes:[]});
    return;
  }
  if (mode === 'ride') {
    readInput();
    if (I.pose && B.air) { if (!B.poseK || B.pose < .05) B.poseK = I.pose; } const hold = B.air && I.pose && I.pose === B.poseK; B.pose = clamp(B.pose + (hold ? dt * 5 : -dt * 5.5), 0, 1); if (hold && B.pose > .6) T.pose[B.poseK] = (T.pose[B.poseK] || 0) + dt; if (!B.air && B.pose <= 0) B.poseK = '';
    acc += dt; while (acc >= DT) { stepCars(DT); B.wet = world.rdist(B.x, B.z) < 1.2; B.lockT = wear.lockT; B.step(DT, I); wear.step(DT, B, I, B.surf); if(!B.crash&&!B.air)coins(earnDistance(save,B.speed*DT)); acc -= DT; } events(); wearEvents(dt); T.step(dt); quests.step(dt,B,T); lap(dt); drag400(dt); menu.track(dt,B); if (B.tun) { TUN.d += B.speed * dt; if (TUN.d > 330) goal('tun'); } else TUN.d = 0; if (Math.hypot(B.x - 840, B.z - 75) < 40) goal('ok'); cones(dt); if (B.crash > 2.6) respawn();
    const v = B.speed; if (v * 3.6 >= 140) goal('v'); if (Math.hypot(B.x - 15, B.z + 350) < 45) goal('alm');
    for (const b of bells) if (b.o.visible) { const d = Math.hypot(b.o.position.x - B.x, b.o.position.y - B.y - .9, b.o.position.z - B.z); if (d < 2.7) { b.o.visible = false; save.bells.push(b.i); save.pts += 500; store(); sound.bell(); toast(`Kuhglocke ${save.bells.length} von ${bells.length}`); $('bells').textContent = save.bells.length; $('pts').textContent = fmt(save.pts); if (save.bells.length >= bells.length) goal('bell'); } }
    if (B.scr > .05 && v > 2) { const f = B.fwd(), hard = B.surf === 'asphalt' || B.surf === 'gravel'; for (let i = 0; i < (hard ? 10 : 1); i++) { const q = Math.random(), k = 2.5 + v * .35; if (hard) puff(B.tx + (Math.random() - .5) * .14, B.ty + .03, B.tz + (Math.random() - .5) * .14, B.vx * .45 - f.x * k * q + (Math.random() - .5) * 3, .6 + Math.random() * 2.6, B.vz * .45 - f.z * k * q + (Math.random() - .5) * 3, q < .3 ? [1, .95, .7] : [1, .55 + q * .25, .12], 1, .028 + Math.random() * .035, .25 + Math.random() * .5, 9); else puff(B.tx, B.ty + .05, B.tz, B.vx * .2, 1, B.vz * .2, [.36, .30, .2], .3, .25, .7); } }
    const sliding = !B.air && !B.crash && (Math.abs(B.beta) > .14 && v > 5 || I.rear && v > 4 || B.ov > .12); skid(sliding && B.surf === 'asphalt'); dustT -= dt; if (dustT < 0 && !B.air && !B.crash) { if (sliding && B.surf === 'asphalt' && (B.slideV > 3 || B.ov > .25)) { puff(B.x, B.y + .1, B.z, B.vx * .2, .5, B.vz * .2, [.72, .73, .75], .2, .28, 1); dustT = .035; } else if (B.surf === 'mud' && v > 1.5) { const f = B.fwd(); for (let i = 0; i < 3; i++) puff(B.x - f.x * .2, B.y + .15, B.z - f.z * .2, -f.x * (2 + v * .3) + (Math.random() - .5) * 3, 1.2 + Math.random() * 2.2, -f.z * (2 + v * .3) + (Math.random() - .5) * 3, [.24, .18, .11], .85, .05 + Math.random() * .05, .7, 9); dustT = .02; } else if (B.surf !== 'asphalt' && v > 5) { const f = B.fwd(); puff(B.x, B.y + .1, B.z, -f.x * 2 + (Math.random() - .5) * 2 + B.vx * .25, .7 + Math.random(), -f.z * 2 + (Math.random() - .5) * 2 + B.vz * .25, B.surf === 'gravel' ? [.62, .55, .42] : [.36, .34, .2], B.surf === 'gravel' ? .3 : .2, .3, .9); dustT = .04; } }
    hud(dt);
  } else { if (rev > 0) { rev -= dt; const t = 3.4 - rev, g = t < .5 ? 1 : t < .8 ? 0 : t < 1.7 ? 1 : 0; B.thr += clamp(g - B.thr, -dt * 9, dt * 7); B.rpm += ((g ? 1.03 : B.spec.idle) - B.rpm) * Math.min(1, dt * (g ? 5 : 1.9)); if (rev <= 0) { rev = 0; B.thr = 0; } } else B.rpm = B.spec.idle + .015 * Math.sin(performance.now() / 300); ignition(B,dt,rev>0&&B.spec.hard); stepCars(Math.min(dt, .05)); }
  for (const b of bells) { b.o.rotation.y += dt * 1.6; b.o.position.y = b.y + Math.sin(performance.now() / 500 + b.i) * .12; }
  if(demo) {
    demo.P = Math.PI/3 + Math.sin(gt*2.7)*.026;
    demo.om = Math.cos(gt*2.7)*.07;
    demo.stunt.update(dt,demo);
    view.update(dt,demo,{body:1},false);
  } else view.update(dt,B,I,mode==='garage' || B.speed<.6 && !B.air);
  view.fx?.update(wearOf(save, save.bike), mode === 'ride' ? wear.elastic : 0, mode === 'ride' ? wear.hdr : 25);
  stepShards(dt);
  camera(dt); fire(dt);
  if (mode === 'garage') {
    sound.update(B, rev > 0, dt, {helmet:false,cam:cam.position,yaw:0,cars:[],cows:[],boxes:[]});
    return;
  }
  stepParts(dt); sun(B.x, B.y, B.z); S.lod(cam.position.x, cam.position.z); S.grass(B.x + B.vx * .5, B.z + B.vz * .5); S.tick(dt); if (leute) leute.update(dt, B, mode === 'ride', LAUT[sid(B.spec)] * (sound.tn?.vol ?? 1) * (.12 + .88 * B.thr * B.rpm) * (B.rpm * .6 + .4), cam, sound); sound.update(B, mode === 'ride' || rev > 0, dt, { helmet: false, cam: cam.position, yaw: Math.atan2(-(B.x - cam.position.x), -(B.z - cam.position.z)), cars, cows: world.cows, boxes: world.boxes });
  if (B.dead && sound.eb) sound.eb.gain.setTargetAtTime(0, sound.ac.currentTime, .05);
}
function loop(t) { requestAnimationFrame(loop); if (rideFocus.paused) pollPad(); if (window.__hold || rideFocus.paused) { t0 = t; return; } const raw = (t - t0) / 1000; t0 = t; const dt = clamp(raw, .001, .05); if (raw < .2) { slow = slow * .97 + raw * .03; if (slow > .027 && pr > .75 && mode === 'ride') { pr = Math.max(.75, pr - .15); renderer.setPixelRatio(pr); size(); slow = .016; } } tick(dt); renderer.render(mode==='repair'?repair.scene:mode==='garage'?workshop.scene:scene, cam); }
window.__sm = { get B() { return B; }, get world() { return world; }, get leute() { return leute; }, getBike, get scene(){return mode==='repair'?repair.scene:mode==='garage'?workshop.scene:scene}, cam, renderer, save, T, ready, ride, garage, select, tick, set in(v) { testIn = v; }, get mode() { return mode; }, sound };
