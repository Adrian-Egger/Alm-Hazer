import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------- Hilfen
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return lerp(lerp(hash(xi, yi), hash(xi + 1, yi), a), lerp(hash(xi, yi + 1), hash(xi + 1, yi + 1), a), b);
}
export function fbm(x, y, o = 4) { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); n += a; a *= .5; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; } return s / n; }

export const SIZE = 4900, N = 1400, CELL = SIZE / N, HALF = SIZE / 2, WATER = -2.2;
export const PARK = { x: -165, z: 222, w: 120, d: 84 };
export const KART = { x: 126, z: 233, w: 146, d: 134 };
const LAKE = { x: 325, z: 190, r: 78 };
// zwei grosse neue Taeler hinter den Bergen: Westtal und Suedtal
export const WEST = { x: -1450, z: 120, r: 560, h: 14, ax: 0, az: -1 }, SUED = { x: 250, z: 1500, r: 520, h: 10, ax: 1, az: 0 };
// Bergseen am Ende der Baeche
// Gemeinsame Fläche für Asphalt, Kollision und Hangars am Flugplatz.
const APRON = { halfWidth:110, front:12, back:43 };
export const LAKES = [{ x: -1665, z: 578, r: 64 }, { x: -122, z: 1862, r: 58 }];
const RIVERS = [
  { id: 'wildbach', w: 9, lake: 0, p: [[-1250, -1210], [-1262, -1030], [-1285, -850], [-1305, -670], [-1345, -515], [-1405, -390], [-1470, -285], [-1515, -175], [-1560, -60], [-1590, 60], [-1615, 180], [-1640, 300], [-1662, 420], [-1668, 530]] },
  { id: 'suedbach', w: 9, lake: 1, p: [[1580, 1228], [1390, 1240], [1200, 1255], [1020, 1268], [860, 1285], [720, 1310], [600, 1345], [490, 1400], [390, 1460], [300, 1530], [200, 1600], [100, 1660], [10, 1730], [-70, 1800], [-112, 1850]] },
];
// Osttal hinter dem Tunnel, Flugplatz im Sueden, Steinbruch mit Stufen
export const OST = { x: 885, z: 45, r: 285, h: 25 }, BRUCH = { x: 905, z: -32, w: 190, d: 124, t: 10.5 }, FELD = { x: 0, z: 458, w: 590, d: 62 }, LAKE2 = { x: 985, z: 128, r: 46, y: 18.6 };
const bruchD = (x, z) => Math.max(Math.abs(x - BRUCH.x) - BRUCH.w / 2, Math.abs(z - BRUCH.z) - BRUCH.d / 2) + (fbm(x / 26 + 4, z / 26, 2) - .5) * 13;
export const inBruch = (x, z) => Math.abs(x - BRUCH.x) < 110 && Math.abs(z - BRUCH.z) < 76 && bruchD(x, z) < 3;

// Passsaettel: breite Mulden durch die Berge, in denen die Hoehenstrassen ueber die Gipfel fuehren
const SATTEL = [[[[-1600, -1080], [-1380, -1060], [-1150, -980], [-920, -860], [-720, -700], [-560, -520], [-460, -300], [-410, -140], [-385, -40]], 125, 98, 20], [[[1470, 1470], [1560, 1420], [1640, 1300], [1660, 1120], [1600, 900], [1500, 700], [1380, 500], [1250, 320], [1140, 170], [1072, 60]], 135, 108, 25], [[[-1220, 380], [-1080, 520], [-900, 700], [-700, 880], [-500, 1060], [-300, 1220], [-160, 1330], [-100, 1380]], 75, 11, 10]].map(([p, h, a, b]) => ({ p, h, a, b, L: p.reduce((l, q, i) => i ? l + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0), x0: Math.min(...p.map(a => a[0])) - 300, x1: Math.max(...p.map(a => a[0])) + 300, z0: Math.min(...p.map(a => a[1])) - 300, z1: Math.max(...p.map(a => a[1])) + 300 }));
function lineD(x, z, p) { let b = 1e9, s = 0, l = 0; for (let i = 1; i < p.length; i++) { const [ax, az] = p[i - 1], [bx, bz] = p[i], ex = bx - ax, ez = bz - az, e = Math.hypot(ex, ez), t = clamp(((x - ax) * ex + (z - az) * ez) / (e * e), 0, 1), d = Math.hypot(x - ax - ex * t, z - az - ez * t); if (d < b) { b = d; s = l + t * e; } l += e; } return [b, s]; }
function baseH(x, z) {
  const r = Math.hypot(x, z);
  let h = (fbm(x / 150, z / 150, 3) - .5) * 13 + 3;
  const m = 122 * Math.exp(-(((x - 20) / 225) ** 2 + ((z + 335) / 180) ** 2));
  h += m + (fbm(x / 70 + 40, z / 70, 3) - .5) * m * .22;
  const rim = sstep(470, 690, r + (fbm(x / 120 + 9, z / 120, 2) - .5) * 120);
  const ro = Math.hypot((x - OST.x) / 1.02, (z - OST.z) / 1.0) + (fbm(x / 110 + 21, z / 110 + 5, 2) - .5) * 90, o = 1 - sstep(OST.r * .92, OST.r * 1.30, ro);
  // Westtal und Suedtal: auf einer Seite steigt ein breiter, sanfter Almhang bis aufs Hochplateau
  const lobe = V => { const dx = x - V.x, dz = z - V.z, d = Math.hypot(dx, dz), k = sstep(.5, .88, (dx * V.ax + dz * V.az) / (d || 1)); return [1 - sstep(V.r * .92, V.r * (1.3 + 1.15 * k), d + (fbm(x / 110 + V.r, z / 110 - 5, 2) - .5) * 90 * (1 - k * .6)), k * (1 - sstep(V.r * 2.3, V.r * 2.9, d))]; };
  const [ow, kw] = lobe(WEST), [os, ks] = lobe(SUED), rh = lerp(95 + fbm(x / 95 + 3, z / 95, 4) * 175, 112 + (fbm(x / 320 + 6, z / 320 + 2, 2) - .5) * 40, Math.max(kw, ks));
  h += rim * rh * (1 - Math.max(o, ow, os)); if (o > 0) h = lerp(h, OST.h + (fbm(x / 130 + 7, z / 130 + 3, 3) - .5) * 15, o);
  if (ow > 0) h = lerp(h, WEST.h + (fbm(x / 160 + 2, z / 160 + 9, 3) - .5) * 34, ow); if (os > 0) h = lerp(h, SUED.h + (fbm(x / 180 + 5, z / 180 + 1, 3) - .5) * 22, os);
  for (const S of SATTEL) { if (x < S.x0 || x > S.x1 || z < S.z0 || z > S.z1) continue; const [d, sl] = lineD(x, z, S.p), m = 1 - sstep(70, 250, d + (fbm(x / 90 + 1, z / 90 + 7, 2) - .5) * 70); if (m > 0) h = lerp(h, Math.min(h, S.h + (fbm(x / 200 + 4, z / 200, 2) - .5) * 26, S.a + 6 + sl * .1, S.b + 6 + (S.L - sl) * .1), m); }
  if (o > .5) { const d2 = Math.hypot(x - LAKE2.x, (z - LAKE2.z) / 1.1) + (fbm(x / 30, z / 30 + 8, 2) - .5) * 16; h = lerp(LAKE2.y - 6, h, sstep(LAKE2.r * .55, LAKE2.r * 1.3, d2)); }
  const dl = Math.hypot((x - LAKE.x) / 1.15, z - LAKE.z) + (fbm(x / 40, z / 40, 2) - .5) * 26;
  h = lerp(-8, h, sstep(LAKE.r * .55, LAKE.r * 1.25, dl));
  return h;
}

// ---------------------------------------------------------------- Strassen
const ROADS = [
  { id: 'tal', w: 8, closed: true, type: 'asphalt', p: [[-40, 150], [60, 165], [150, 130], [225, 70], [330, 60], [430, 110], [455, 200], [420, 290], [320, 320], [200, 300], [110, 330], [0, 370], [-130, 360], [-250, 320], [-330, 250], [-350, 150], [-300, 60], [-210, 40], [-130, 90]] },
  { id: 'pass', w: 7.2, type: 'asphalt', p: [[-210, 40], [-232, -20], [-190, -80], [-90, -95], [20, -88], [95, -105], [105, -150], [35, -172], [-80, -165], [-160, -185], [-165, -235], [-85, -257], [20, -245], [88, -275], [75, -325], [15, -350], [35, -400], [120, -410], [195, -365], [235, -295], [215, -225], [262, -165], [325, -115], [300, -50], [252, 10], [225, 70]] },
  { id: 'gasse', w: 6, type: 'asphalt', p: [[5, 158], [12, 205], [40, 250], [20, 310], [0, 370]] },
  { id: 'zufahrt', w: 6, type: 'asphalt', p: [[-130, 90], [-150, 130], [-162, 185]] },
  { id: 'schotter', w: 4.6, type: 'gravel', p: [[-350, 150], [-395, 60], [-385, -40], [-330, -120], [-310, -210], [-235, -295], [-130, -325], [-50, -322], [15, -350]] },
  { id: 'kart', w: 9, closed: true, type: 'asphalt', kerb: true, step: 2, name: 'Kartbahn', p: [[112, 183], [150, 180], [180, 190], [186, 210], [166, 224], [130, 214], [112, 228], [128, 246], [166, 242], [186, 258], [172, 284], [126, 290], [90, 280], [92, 252], [78, 228], [72, 200]] },
  { id: 'kartzu', w: 5.5, type: 'asphalt', p: [[30, 229], [52, 222], [76, 220]] },
  // grosse MX-Strecke: lange Gerade im Sueden, zwei Spitzkehren im Osten, S-Kurve in der Mitte, Rueckweg im Norden
  { id: 'cross', w: 8, closed: true, type: 'dirt', step: 1, name: 'Crossstrecke', p: [[-120, -62], [-60, -62], [0, -58], [60, -60], [120, -62], [168, -56], [196, -36], [194, -8], [170, 4], [125, -8], [80, -26], [40, -30], [6, -22], [-8, -4], [12, 16], [60, 16], [110, 22], [150, 34], [176, 50], [140, 64], [80, 62], [20, 60], [-40, 52], [-92, 46], [-138, 34], [-164, 6], [-158, -30]] },
  { id: 'crosszu', w: 4.6, type: 'gravel', p: [[-130, 90], [-118, 66], [-98, 50]] },
  { id: 'seeweg', w: 4.2, type: 'gravel', p: [[225, 70], [215, 140], [200, 200], [215, 260], [200, 300]] },
  { id: 'ring', w: 7.4, closed: true, type: 'asphalt', name: 'Osttal', p: [[757, 142], [800, 212], [885, 248], [985, 226], [1052, 160], [1072, 60], [1040, -50], [960, -122], [860, -134], [772, -88], [728, -8], [727, 75]] },
  { id: 'tunnel', w: 8, type: 'asphalt', lin: true, tun: 1, p: [[455, 200], [482, 196], [520, 182], [570, 168], [620, 160], [670, 158], [715, 152], [757, 142]] },
  { id: 'dorf', w: 6, type: 'asphalt', p: [[727, 75], [775, 62], [830, 72], [880, 96], [915, 150], [920, 200], [930, 242]] },
  { id: 'hoch', w: 7, type: 'asphalt', sm: 40, mx: .2, tun: 1, p: [[860, -134], [838, -182], [780, -205], [712, -198], [655, -232], [662, -290], [712, -330], [690, -382], [618, -392], [560, -352], [505, -322], [452, -346], [395, -382], [335, -384], [288, -346], [264, -310], [235, -295]] },
  { id: 'bruchzu', w: 5.4, type: 'gravel', p: [[960, -122], [955, -94], [928, -62], [890, -44], [856, -26]] },
  { id: 'feldzu', w: 6, type: 'asphalt', p: [[0, 370], [4, 402], [0, 446]] },
  { id: 'feld', w: 24, type: 'asphalt', lin: true, cw: 34, name: 'Flugplatz', p: [[-275, 458], [0, 458], [275, 458]] },
  // Westtal: Passstrasse mit Tunnels ueber die Berge, Ring ums Tal, Schotter quer durch
  { id: 'westpass', w: 7.4, type: 'asphalt', sm: 40, mx: .2, cap: .12, tun: 1, p: [[-330, 250], [-420, 300], [-540, 330], [-680, 320], [-820, 280], [-960, 230], [-1082, 152]] },
  { id: 'westring', w: 7.6, closed: true, type: 'asphalt', name: 'Westtal', p: [[-1080, 150], [-1120, -80], [-1260, -200], [-1450, -230], [-1640, -180], [-1780, -40], [-1810, 150], [-1740, 330], [-1580, 430], [-1400, 440], [-1220, 380], [-1110, 280]] },
  { id: 'westschotter', w: 5, type: 'gravel', p: [[-1260, -200], [-1330, -60], [-1420, 60], [-1470, 200], [-1540, 330], [-1580, 430]] },
  // Suedtal: zweite Passstrasse, Ring und eine lange Gerade fuer Topspeed
  { id: 'suedpass', w: 7.4, type: 'asphalt', sm: 40, mx: .2, cap: .12, tun: 1, p: [[320, 320], [360, 420], [380, 560], [350, 720], [300, 880], [262, 1010], [251, 1128]] },
  { id: 'suedring', w: 7.6, closed: true, type: 'asphalt', name: 'Südtal', p: [[250, 1130], [480, 1200], [600, 1380], [590, 1600], [450, 1790], [250, 1850], [40, 1780], [-90, 1600], [-100, 1380], [20, 1200]] },
  { id: 'suedgerade', w: 10, type: 'asphalt', lin: true, p: [[20, 1200], [450, 1790]] },
  // Bergstrassen: Serpentinen den Almhang hinauf zu den Hochalmen
  { id: 'westberg', w: 6.4, type: 'asphalt', sm: 14, cap: .12, dead: true, p: [[-1640, -180], [-1645, -300], [-1610, -400], [-1520, -450], [-1490, -470], [-1488, -495], [-1510, -512], [-1760, -610], [-1790, -628], [-1792, -655], [-1768, -672], [-1520, -775], [-1492, -795], [-1490, -820], [-1512, -837], [-1760, -940], [-1790, -958], [-1792, -985], [-1768, -1002], [-1600, -1080], [-1560, -1125]] },
  { id: 'suedberg', w: 6.4, type: 'asphalt', sm: 14, cap: .12, dead: true, p: [[613, 1491], [700, 1495], [800, 1505], [850, 1530], [880, 1620], [905, 1650], [930, 1652], [948, 1630], [1040, 1390], [1060, 1360], [1085, 1355], [1105, 1375], [1200, 1620], [1220, 1650], [1245, 1652], [1265, 1630], [1360, 1390], [1380, 1360], [1405, 1355], [1425, 1375], [1470, 1470], [1485, 1520]] },
  // Hoehenstrassen ueber die Berge: verbinden alle Taeler, mit Tunnels durch die Gipfel
  { id: 'hoehwest', w: 6.8, type: 'asphalt', sm: 40, mx: .2, cap: .12, tun: 1, p: SATTEL[0].p },
  { id: 'hoehsued', w: 6.8, type: 'asphalt', sm: 40, mx: .2, cap: .12, tun: 1, p: SATTEL[1].p },
  { id: 'panorama', w: 6.8, type: 'asphalt', sm: 40, mx: .2, cap: .12, tun: 1, p: SATTEL[2].p },
  { id: 'wald', w: 3.6, type: 'gravel', p: [[-395, 60], [-438, 78], [-462, 20], [-440, -30], [-470, -86], [-436, -134], [-458, -190], [-408, -222], [-392, -272], [-340, -262], [-310, -210]] },
];

// Rampen: x, z, Blickrichtung (Grad, 0 = Nord, 90 = Ost), Typ
const RAMPS = [
  [-205, 238, 90, 'L'], [-140, 206, 270, 'L'], [-178, 252, 90, 'S'], [-135, 245, 270, 'S'],
  [-60, 345, 100, 'S', 1], [-262, -95, 10, 'L'], [-268, 240, 150, 'L'], [-20, -300, 170, 'L'], [60, -205, 180, 'S'], [-285, 180, 60, 'L'], [270, -20, 160, 'S'], [270, 35, 270, 'L'],
  [-1500, 0, 90, 'XL'], [-1650, 100, 0, 'XL'], [-1380, 250, 200, 'L'], [-1300, 160, 300, 'L'], [150, 1450, 90, 'XL'], [380, 1550, 250, 'L'],
  [868, -60, 90, 'XL'], [940, -4, 270, 'XL'], [905, 12, 90, 'L'], [846, -16, 100, 'L'], [972, -42, 180, 'S'], [760, 20, 350, 'L'],
];
export const RAMP = { S: { L: 4.5, W: 3.4, H: 1.15 }, L: { L: 8, W: 4.4, H: 2.5 }, XL: { L: 12, W: 6.6, H: 3.75 } };

function spline(p, closed, st = 3) {
  const c = new THREE.CatmullRomCurve3(p.map(a => new THREE.Vector3(a[0], 0, a[1])), closed, 'centripetal');
  const len = c.getLength(); c.arcLengthDivisions = 600; c.updateArcLengths();
  const n = Math.round(len / st), out = [];
  for (let i = 0; i < (closed ? n : n + 1); i++) { const q = c.getPointAt(i / n); out.push({ x: q.x, z: q.z, h: 0 }); }
  return { s: out, len, step: len / n };
}

const HC = 10, HN = Math.ceil(SIZE / HC);
export class World {
  constructor() {
    this.roads = []; for (const r of ROADS) this.roads.push({ ...r, ...spline(this.square(r), r.closed, r.step) }); this.joins();
    this.hashGrid = new Map();
    this.kartH = baseH(KART.x, KART.z) * .4 + 2.2; this.parkH = baseH(PARK.x, PARK.z) * .5 + 1.5; this.feldH = 4.6; this.bruchH = OST.h - BRUCH.t;
    this.profile(); this.carve(); this.under(); this.index(); this.water();
    this.ramps = RAMPS.map(([x, z, deg, t, road]) => {
      const yaw = -deg * Math.PI / 180, R = RAMP[t], fx = -Math.sin(yaw), fz = -Math.cos(yaw);
      const a = this.ground(x - fx * R.L / 2, z - fz * R.L / 2, true).h, b = this.ground(x + fx * R.L / 2, z + fz * R.L / 2, true).h;
      return { x, z, yaw, t, ...R, fx, fz, a, b };
    });
    this.circles = []; this.boxes = []; this.cgrid = new Map();
    this.puddles(); this.shops = [];
  }
  // Gatschlacken auf Schotter, Erde und in nassen Wiesenmulden: Ellipsen in Fahrtrichtung.
  puddles() {
    const R = rng(909), P = this.pud = [], grid = this.pgrid = new Map();
    const add = (x, z, a, b, dx, dz) => { const q = { x, z, a, b, dx, dz, h: this.ground(x, z, true).h }; P.push(q); const k = Math.floor((z + HALF) / 12) * 420 + Math.floor((x + HALF) / 12); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const kk = k + j * 420 + i; let l = grid.get(kk); if (!l) grid.set(kk, l = []); l.push(q); } };
    for (const r of this.roads) {
      if (r.type === 'asphalt') continue; const gap = r.type === 'dirt' ? 30 : 46, n = r.s.length;
      for (let i = 4; i < n - 4; i += Math.max(1, Math.round(gap * (.6 + R() * .8) / r.step))) {
        const q = r.s[i]; if (Math.abs(q.sl) > .08 || q.tu) continue;
        const o = (R() - .5) * (r.w - 1.6); add(q.x - q.dz * o, q.z + q.dx * o, 1.1 + R() * 1.6, .7 + R() * .7, q.dx, q.dz);
      }
    }
    // Wiesen im Tal: nur in flachen, tiefen Mulden abseits der Straßen
    for (let i = 0, c = 0; i < 900 && c < 46; i++) {
      const x = (R() - .5) * 900, z = (R() - .5) * 900, g = this.ground(x, z, true); if (g.type !== 'grass' || g.d < 6 || g.h > 30 || g.h < WATER + 1.5) continue;
      if (Math.abs(this.terrain(x + 3, z) - this.terrain(x - 3, z)) + Math.abs(this.terrain(x, z + 3) - this.terrain(x, z - 3)) > .25) continue;
      const a = R() * 6.3; add(x, z, 1.8 + R() * 2.4, 1.2 + R() * 1.4, Math.cos(a), Math.sin(a)); c++;
    }
  }
  mudAt(x, z) { const l = this.pgrid?.get(Math.floor((z + HALF) / 12) * 420 + Math.floor((x + HALF) / 12)); if (l) for (const q of l) { const u = (x - q.x) * q.dx + (z - q.z) * q.dz, v = (x - q.x) * -q.dz + (z - q.z) * q.dx; if ((u / q.a) ** 2 + (v / q.b) ** 2 < 1) return q; } return null; }
  // neue Strassen setzen genau rechtwinklig an der bestehenden an
  square(r) {
    if (!['tunnel', 'hoch', 'dorf', 'bruchzu', 'feldzu', 'wald', 'westpass', 'suedpass', 'westschotter', 'westberg', 'suedberg', 'hoehwest', 'hoehsued', 'panorama'].includes(r.id)) return r.p; let p = r.p.map(a => [...a]);
    for (const e of [0, 1]) { if (e) p.reverse(); const j = this.parent(p[0][0], p[0][1]); if (j) { const { o, i } = j, s = o.s, n = s.length, q = s[i], a = s[(i + n - 1) % n], b = s[(i + 1) % n], l = Math.hypot(b.x - a.x, b.z - a.z); let nx = -(b.z - a.z) / l, nz = (b.x - a.x) / l; let k = 1; while (k < p.length - 2 && Math.hypot(p[k][0] - q.x, p[k][1] - q.z) < 30) k++; if ((p[k][0] - q.x) * nx + (p[k][1] - q.z) * nz < 0) { nx = -nx; nz = -nz; } p = [[q.x, q.z], [q.x + nx * 11, q.z + nz * 11], [q.x + nx * 22, q.z + nz * 22], ...p.slice(k)]; } if (e) p.reverse(); }
    return p;
  }
  parent(x, z, not) { let b = 8, j = null; for (const o of this.roads) { if (o === not) continue; o.s.forEach((q, i) => { const d = Math.hypot(q.x - x, q.z - z); if (d < b && (o.closed || i > 3 && i < o.s.length - 4)) { b = d; j = { o, i }; } }); } return j; }
  joins() { // alle Einmuendungen: Nebenstrasse r trifft bei Punkt i auf Hauptstrasse o
    this.J = []; for (const r of this.roads) if (!r.closed) for (const e of [0, 1]) { const s = r.s, q = s[e ? s.length - 1 : 0], j = this.parent(q.x, q.z, r); if (j && j.o.type !== 'dirt') this.J.push({ r, e, o: j.o, i: j.i }); }
  }
  flat(r, h) { // Hauptstrasse im Kreuzungsbereich flacher
    const n = h.length; for (const j of this.J) { if (j.o !== r) continue; const c = h[j.i], g = h.slice(); for (let i = 0; i < n; i++) { let k = Math.abs(i - j.i); if (r.closed) k = Math.min(k, n - k); const d = k * r.step; if (d < 60) g[i] = lerp(c + (h[i] - c) * .25, h[i], sstep(8, 60, d)); } for (let i = 0; i < n; i++) h[i] = g[i]; }
  }
  mouths() { // Ebene der Hauptstrasse in die ersten Meter der Nebenstrasse uebernehmen
    for (const j of this.J) {
      const s = j.e ? [...j.r.s].reverse() : j.r.s, q = j.o.s[j.i], k = s[Math.min(s.length - 1, Math.round(9 / j.r.step))], l = Math.hypot(k.x - s[0].x, k.z - s[0].z), ux = (k.x - s[0].x) / l, uz = (k.z - s[0].z) / l; let nx = -q.dz, nz = q.dx; if (nx * ux + nz * uz < 0) { nx = -nx; nz = -nz; }
      Object.assign(j, { x: s[0].x, z: s[0].z, q, ux, uz, vx: -uz, vz: ux, un: ux * nx + uz * nz, vn: -uz * nx + ux * nz, nx, nz, s, st: j.r.step, hw: j.r.w / 2, D0: j.o.w / 2 - .42, R: j.r.type === 'asphalt' ? 7 : 0 });
      const ps = j.o.s, pn = ps.length; j.plane = (x, z) => { const a = clamp(((x - q.x) * q.dx + (z - q.z) * q.dz) / j.o.step, -9, 9), f = Math.floor(a), g = k => ps[j.o.closed ? (j.i + k + pn) % pn : clamp(j.i + k, 0, pn - 1)].h; return lerp(g(f), g(f + 1), a - f); }; j.w = (x, z) => sstep(0, 15, Math.abs((x - q.x) * nx + (z - q.z) * nz) - j.o.w / 2 - 1);
      for (let i = 0; i < Math.min(s.length, 34 / j.st); i++) if (!s[i].j) s[i].j = j;
    }
  }
  side(q, x, z, h) {
    if (q.cross) {
      const b = q.cross, dx = x - b.x, dz = z - b.z;
      const plane = b.h + b.sl * (dx * b.dx + dz * b.dz);
      return lerp(plane, h, sstep(5, 9, Math.abs(dx * b.dz - dz * b.dx)));
    }
    return q.j ? lerp(q.j.plane(x, z), h, q.j.w(x, z)) : h;
  }
  mouth(j, x, z) { // Lage in der Einmuendung: Abstand vom Rand der Hauptstrasse und seitlich, sonst null
    const a = x - j.x, b = z - j.z; if (a * a + b * b > 420) return null; const t = a * j.ux + b * j.uz, o = a * j.vx + b * j.vz, k = t - (j.D0 - o * j.vn) / j.un; if (k < 0 || k > 9) return null; return Math.abs(o) < j.hw + this.flare(j, k) ? k : null;
  }
  flare(j, k) { const c = clamp(1 - k / j.R, 0, 1); return j.R ? j.R * (1 - Math.sqrt(1 - c * c)) * .9 : 0; }
  mouthH(j, x, z) { const t = clamp((x - j.x) * j.ux + (z - j.z) * j.uz, 0, 30) / j.st, i = Math.min(j.s.length - 2, t | 0); return lerp(j.plane(x, z), lerp(j.s[i].h, j.s[i + 1].h, Math.min(1, t - i)), j.w(x, z)); }
  roadH0(x, z) { let h = this.roadH1(x, z); const f = Math.max(Math.abs(x - FELD.x) - FELD.w / 2, Math.abs(z - FELD.z) - FELD.d / 2); if (f < 46) {
      const extra = z>FELD.z ? (APRON.back-FELD.d/2+4)*sstep(160,APRON.halfWidth,Math.abs(x-FELD.x)) : 0;
      h = lerp(this.feldH, h, sstep(2+extra, 46, f));
    }
    if (Math.abs(x - BRUCH.x) < 140 && Math.abs(z - BRUCH.z) < 106) { const q = -bruchD(x, z); if (q > -4) { const s = q / 13, i = Math.floor(s), k = clamp(i + sstep(.52, .98, s - i), 0, 3); h = lerp(h, OST.h - BRUCH.t * k / 3, sstep(-4, 1, q)); } } return h; }
  roadH1(x, z) { const d = Math.max(Math.abs(x - PARK.x) - PARK.w / 2, Math.abs(z - PARK.z) - PARK.d / 2); const e = Math.max(Math.abs(x - KART.x) - KART.w / 2, Math.abs(z - KART.z) - KART.d / 2); let h = baseH(x, z); if (e < 26) h = lerp(this.kartH + Math.sin(x * .03) * .7 + Math.cos(z * .04) * .5, h, sstep(0, 26, e)); return lerp(this.parkH, h, sstep(4, 34, d)); }
  // Der Waldweg quert die Höhenstraße. Beide Fahrbahnen brauchen dort
  // dieselbe Ebene. Die Auffahrten laufen bis zu den nächsten Kurven aus.
  forestCrossing(r, h) {
    const road = this.roads.find(o => o.id === 'hoehwest');
    let best = Infinity, at, q;
    for (let i = 0; i < r.s.length; i++) {
      const a = r.s[i];
      for (const b of road.s) {
        const d = (a.x - b.x) ** 2 + (a.z - b.z) ** 2;
        if (d < best) { best = d; at = i; q = b; }
      }
    }
    if (best > road.w ** 2) return;
    const rise = q.h - h[at];
    for (let i = 0; i < h.length; i++) {
      const a = r.s[i], d = Math.abs(i - at) * r.step;
      const plane = q.h + q.sl * ((a.x - q.x) * q.dx + (a.z - q.z) * q.dz);
      const run = Math.min(235, (i < at ? at : h.length - 1 - at) * r.step - 22);
      h[i] = lerp(plane, h[i] + rise * (1 - sstep(9, run, d)), sstep(9, 36, d));
      if (d < 12) a.cross = q;
    }
  }
  profile() {
    const done = [];
    for (const r of this.roads) {
      const s = r.s, n = s.length; let h = s.map(q => Math.max(this.roadH0(q.x, q.z), WATER + 2.2));
      const at = i => r.closed ? h[(i + n) % n] : h[clamp(i, 0, n - 1)];
      for (let k = 0; k < 3; k++) { const W = Math.round((r.sm || (r.type === 'gravel' ? 12 : r.type === 'dirt' ? 16 : 24)) / r.step); h = h.map((_, i) => { let a = 0; for (let j = -W; j <= W; j++) a += at(i + j); return a / (2 * W + 1); }); }
      if (r.mx) for (let k = 0; k < 4; k++) { const m = r.mx * r.step; let a = h.slice(), b = h.slice(); for (let i = 1; i < n; i++) a[i] = clamp(a[i], a[i - 1] - m, a[i - 1] + m); for (let i = n - 2; i >= 0; i--) b[i] = clamp(b[i], b[i + 1] - m, b[i + 1] + m); h = a.map((v, i) => { const t = i / (n - 1); return v * (1 - t) + b[i] * t; }); h = h.map((_, i) => { let q = 0; for (let j = -8; j <= 8; j++) q += at(i + j); return q / 17; }); }
      this.flat(r, h); if (r.lin) { const end = e => { let best = 1e9, bh = h[e]; for (const o of done) for (const q of o.s) { const d = Math.hypot(q.x - s[e].x, q.z - s[e].z); if (d < best) { best = d; bh = q.h; } } return best < 8 ? bh : r.id === 'feld' ? this.feldH : h[e]; }, a = end(0), b = end(n - 1); h = h.map((_, i) => lerp(a, b, r.id === 'feld' ? i / (n - 1) : sstep(0, 1, i / (n - 1)))); }
      if (!r.closed) for (const e of [0, n - 1]) {
        let best = 1e9, bh = null;
        for (const o of done) for (const q of o.s) { const d = Math.hypot(q.x - s[e].x, q.z - s[e].z); if (d < best) { best = d; bh = q.h; } }
        if (best < 8) { const k = 3 / r.step, off = bh - h[e]; for (let i = 0; i < n; i++) h[i] += off * (1 - sstep(3 * k, 34 * k, Math.abs(i - e))); }
      }
      if (r.cap) { // Steigung ueber die ganze Strasse begrenzen, die Enden an den Kreuzungen bleiben fest
        const m = r.cap * r.step, h0 = h[0], h1 = h[n - 1]; for (let i = 0; i < n; i++) { h[i] = clamp(h[i], h0 - m * i, h0 + m * i); if (!r.dead) h[i] = clamp(h[i], h1 - m * (n - 1 - i), h1 + m * (n - 1 - i)); }
        for (let k = 0; k < 3; k++) { for (let i = 1; i < n; i++) h[i] = clamp(h[i], h[i - 1] - m, h[i - 1] + m); for (let i = n - 2; i >= 0; i--) h[i] = clamp(h[i], h[i + 1] - m, h[i + 1] + m); }
        const g = h.slice(); for (let i = 3; i < n - 3; i++) { let q = 0; for (let j = -3; j <= 3; j++) q += g[i + j]; h[i] = q / 7; }
      }
      if (r.id === 'wald') this.forestCrossing(r, h);
      if (r.id === 'zufahrt') {
        // Die Parkplatte beginnt fünf Meter vor dem Ende der Zufahrt.
        for (let i = 0; i < n; i++) h[i] = lerp(h[i], this.parkH, sstep(35, 7, (n - 1 - i) * r.step));
      }
      s.forEach((q, i) => { q.h = h[i]; const a = s[r.closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = s[r.closed ? (i + 1) % n : Math.min(n - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z); q.dx = (b.x - a.x) / l; q.dz = (b.z - a.z) / l; q.hb = q.h; });
      if (r.tun) { // wo der Berg hoch genug darueber liegt, kommt ein Tunnel
        const de = s.map(q => this.roadH0(q.x, q.z) - q.h); r.tuns = []; for (let i = 0; i < n; i++) if (de[i] > 10) { let j = i; while (j + 1 < n && (de[j + 1] > 8.5 || de[j + 2] > 10)) j++; if ((j - i) * r.step > 24) r.tuns.push([i, j]); i = j; } s.forEach((q, i) => { const t = r.tuns.some(([a, b]) => i >= a - 1 && i <= b + 1); q.cw = t ? 12 : clamp(26 + Math.max(0, de[i]) * .4, 26, 38); q.tu = r.tuns.some(([a, b]) => i >= a && i <= b); });
      }
      if (r.type === 'dirt') this.jumps(r); s.forEach((q, i) => { const a = s[r.closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = s[r.closed ? (i + 1) % n : Math.min(n - 1, i + 1)]; q.sl = (b.h - a.h) / (2 * r.step); });
      done.push(r);
    } this.mouths();
  }
  jumps(r) { // Tables, Doubles und Waschbretter auf die geraden Stuecke setzen
    const s = r.s, n = s.length, bend = i => { const a = s[i % n], b = s[(i + 9) % n]; return Math.abs(a.dx * b.dz - a.dz * b.dx); }, up = (a, L, f) => { for (let k = 0; k <= L; k++) { const q = s[(a + k) % n]; q.h = q.hb + Math.max(q.h - q.hb, f(k)); } };
    const ease = t => t * t * (3 - 2 * t), K = [
      [26, k => 1.75 * ease(clamp(k / 7, 0, 1)) * ease(clamp((26 - k) / 11, 0, 1))], [30, k => k < 4 || k > 28 ? 0 : .42 * Math.sin((k - 4) / 24 * Math.PI * 10 - 1.57) + .42],
      [24, k => 1.35 * Math.max(ease(clamp(k / 5, 0, 1)) * ease(clamp((9 - k) / 4, 0, 1)), ease(clamp((k - 13) / 4, 0, 1)) * ease(clamp((24 - k) / 6, 0, 1)))], [20, k => 1.1 * Math.sin(Math.PI * k / 20) ** 2], [30, k => 2.2 * ease(clamp(k / 8, 0, 1)) * ease(clamp((30 - k) / 13, 0, 1))],
      // grosser Double: Absprung und Landehuegel mit Luecke dazwischen
      [38, k => 2.6 * Math.max(ease(clamp(k / 7, 0, 1)) * ease(clamp((11 - k) / 3, 0, 1)), ease(clamp((k - 21) / 4, 0, 1)) * ease(clamp((38 - k) / 11, 0, 1)))],
      // lange Wellen (Whoops)
      [44, k => k < 4 || k > 40 ? 0 : .55 * Math.sin((k - 4) / 36 * Math.PI * 12 - 1.57) + .55],
      // Step-up: kurzer Absprung auf ein hoeheres Plateau
      [32, k => Math.max(1.5 * ease(clamp(k / 6, 0, 1)) * ease(clamp((10 - k) / 3, 0, 1)), 1.9 * ease(clamp((k - 13) / 3, 0, 1)) * ease(clamp((32 - k) / 10, 0, 1)))]];
    let j = 0; r.feat = []; for (let i = 14; i < n - 30;) { const L = K[j % K.length][0]; let ok = true; for (let k = -6; k < L + 4; k++) if (bend(i + k + n) > .30) ok = false; if (ok) { up(i, L, K[j % K.length][1]); r.feat.push(i); j++; i += L + 14; } else i += 3; }
  }
  carve() {
    const M = N + 1, H = this.H = new Float32Array(M * M), D = this.D = new Float32Array(M * M).fill(99), RH = new Float32Array(M * M), CW = new Float32Array(M * M).fill(26), TU = this.TU = new Uint8Array(M * M);
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) H[j * M + i] = this.roadH0(i * CELL - HALF, j * CELL - HALF); this.H0 = H.slice();
    const R = 38;
    for (const r of this.roads) for (const q of r.s) {
      const i0 = Math.max(0, Math.ceil((q.x - R + HALF) / CELL)), i1 = Math.min(N, Math.floor((q.x + R + HALF) / CELL)), j0 = Math.max(0, Math.ceil((q.z - R + HALF) / CELL)), j1 = Math.min(N, Math.floor((q.z + R + HALF) / CELL));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const dx = i * CELL - HALF - q.x, dz = j * CELL - HALF - q.z, d = Math.hypot(dx, dz) - r.w / 2, k = j * M + i;
        if (d < D[k]) { D[k] = d; RH[k] = q.hb; CW[k] = q.cw || r.cw || 26; TU[k] = q.tu ? 1 : 0; }
      }
    }
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) if (Math.abs(i * CELL - HALF - PARK.x) < PARK.w / 2 + CELL && Math.abs(j * CELL - HALF - PARK.z) < PARK.d / 2 + CELL) H[j * M + i] = this.parkH - .16;
    for (let k = 0; k < H.length; k++) if (D[k] < 30) H[k] = lerp(RH[k] - .2, H[k], sstep(CW[k] < 20 ? 2.5 : 4.5, CW[k], D[k]));
    // Der Hang am südlichen Rollfeld darf nicht in die Halle hineinragen.
    for (let j=0;j<M;j++) {
      const z=j*CELL-HALF-FELD.z;
      if (z<APRON.front-CELL || z>APRON.back+CELL) continue;
      for(let i=0;i<M;i++) if(Math.abs(i*CELL-HALF-FELD.x)<APRON.halfWidth+CELL)
        H[j*M+i]=this.feldH-.1;
    }
    // Gelaende sicher unter jede Fahrbahn druecken, auch wenn sie steil ist
    for (const r of this.roads) { const s = r.s, n = s.length, e = r.w / 2 + CELL * 1.25; for (let m = 0; m < n; m++) { const q = s[m], a = s[r.closed ? (m + n - 1) % n : Math.max(0, m - 1)], b = s[r.closed ? (m + 1) % n : Math.min(n - 1, m + 1)], g = (b.hb - a.hb) / (2 * r.step); for (let j = Math.ceil((q.z - e + HALF) / CELL); j <= (q.z + e + HALF) / CELL; j++) for (let i = Math.ceil((q.x - e + HALF) / CELL); i <= (q.x + e + HALF) / CELL; i++) { const dx = i * CELL - HALF - q.x, dz = j * CELL - HALF - q.z, al = dx * q.dx + dz * q.dz; if (dx * dx + dz * dz > e * e || Math.abs(al) > r.step + .6) continue; const k = j * M + i, t = q.hb + g * al - .2; if (H[k] > t) H[k] = t; } } }
  }
  under() { const M = N + 1; for (const j of this.J) for (let b = Math.ceil((j.z - 22 + HALF) / CELL); b <= (j.z + 22 + HALF) / CELL; b++) for (let a = Math.ceil((j.x - 22 + HALF) / CELL); a <= (j.x + 22 + HALF) / CELL; a++) { const x = a * CELL - HALF, z = b * CELL - HALF, t = (x - j.x) * j.ux + (z - j.z) * j.uz, o = Math.abs((x - j.x) * j.vx + (z - j.z) * j.vz), n = Math.abs((x - j.q.x) * j.nx + (z - j.q.z) * j.nz); if (t > 0 && t < 22 && o < j.hw + 11 || n < j.o.w / 2 + 4 && o < 18) { const k = b * M + a, m = this.mouthH(j, x, z) - .22; if (this.H[k] > m) this.H[k] = m; else if (o < j.hw + 8 && t < 14) this.H[k] = Math.max(this.H[k], m - .25); } } }
  water() { // Baeche und Bergseen ins Gelaende graben
    const M = N + 1, H = this.H, RD = this.RD = new Float32Array(M * M).fill(99), RY = new Float32Array(M * M), RK = new Uint8Array(M * M);
    this.lakes = LAKES.map(l => { let m = 1e9; for (let a = 0; a < 6.28; a += .08) m = Math.min(m, this.terrain(l.x + Math.cos(a) * l.r * 1.25, l.z + Math.sin(a) * l.r * 1.25)); return { ...l, y: m - .5 }; });
    this.rivers = RIVERS.map(r => {
      const lk = this.lakes[r.lake], sp = spline(r.p, false, 4); let s = sp.s; const cut = s.findIndex(q => Math.hypot(q.x - lk.x, q.z - lk.z) < lk.r * .82); if (cut > 0) s = s.slice(0, cut + 1); const n = s.length;
      s.forEach((q, i) => { const a = s[Math.max(0, i - 1)], b = s[Math.min(n - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z); q.dx = (b.x - a.x) / l; q.dz = (b.z - a.z) / l; });
      // Wasserspiegel: immer bergab, unter beiden Ufern und unter jeder Bruecke
      let y = 1e9; for (const q of s) { let m = 1e9; for (const o of [-1, -.5, 0, .5, 1]) { const x = q.x - q.dz * o * (r.w / 2 + 2), z = q.z + q.dx * o * (r.w / 2 + 2), g = this.ground(x, z, true); m = Math.min(m, this.terrain(x, z) - .5, g.d < 1 ? g.h - 2.1 : 1e9); } y = Math.min(y, m); q.y = Math.max(y, lk.y + .05); }
      for (let k = 0; k < 2; k++) { const g = s.map(q => q.y); for (let i = 1; i < n - 1; i++) s[i].y = Math.min((g[i - 1] + g[i] + g[i + 1]) / 3, s[i - 1].y); }
      const R = r.w / 2 + 8; for (const q of s) {
        const i0 = Math.max(0, Math.ceil((q.x - R + HALF) / CELL)), i1 = Math.min(N, Math.floor((q.x + R + HALF) / CELL)), j0 = Math.max(0, Math.ceil((q.z - R + HALF) / CELL)), j1 = Math.min(N, Math.floor((q.z + R + HALF) / CELL));
        for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const k = j * M + i, d = Math.hypot(i * CELL - HALF - q.x, j * CELL - HALF - q.z) - r.w / 2; if (d < RD[k]) { RD[k] = d; RY[k] = q.y; RK[k] = 1; } }
      }
      return { ...r, s, step: sp.step };
    });
    for (const l of this.lakes) { const R = l.r * 1.5; for (let j = Math.max(0, Math.ceil((l.z - R + HALF) / CELL)); j <= Math.min(N, (l.z + R + HALF) / CELL); j++) for (let i = Math.max(0, Math.ceil((l.x - R + HALF) / CELL)); i <= Math.min(N, (l.x + R + HALF) / CELL); i++) { const x = i * CELL - HALF, z = j * CELL - HALF, k = j * M + i, d = Math.hypot(x - l.x, z - l.z) + (fbm(x / 28 + 3, z / 28, 2) - .5) * 18 - l.r; if (d < RD[k]) { RD[k] = d; RY[k] = l.y; RK[k] = 2; } } }
    for (let k = 0; k < H.length; k++) { const d = RD[k]; if (d > 8 || this.TU[k]) continue; const t = d < 0 ? RY[k] - (RK[k] === 2 ? .6 + 4.4 * sstep(0, -22, d) : .35 + .45 * sstep(0, -3, d)) : lerp(RY[k] + .3, H[k], sstep(0, 8, d)); if (t < H[k]) H[k] = t; }
  }
  rdist(x, z) { const M = N + 1; return this.RD ? this.RD[clamp(Math.round((z + HALF) / CELL), 0, N) * M + clamp(Math.round((x + HALF) / CELL), 0, N)] : 99; }
  index() {
    this.roads.forEach((r, ri) => {
      const n = r.s.length, m = r.closed ? n : n - 1;
      for (let i = 0; i < m; i++) {
        const a = r.s[i], b = r.s[(i + 1) % n], pad = r.w / 2 + 3;
        for (let cz = Math.floor((Math.min(a.z, b.z) - pad + HALF) / HC); cz <= Math.floor((Math.max(a.z, b.z) + pad + HALF) / HC); cz++)
          for (let cx = Math.floor((Math.min(a.x, b.x) - pad + HALF) / HC); cx <= Math.floor((Math.max(a.x, b.x) + pad + HALF) / HC); cx++) {
            const k = cz * HN + cx; let l = this.hashGrid.get(k); if (!l) this.hashGrid.set(k, l = []); l.push([ri, i]);
          }
      }
    });
  }
  terrain(x, z) {
    const u = clamp((x + HALF) / CELL, 0, N - .001), v = clamp((z + HALF) / CELL, 0, N - .001), i = u | 0, j = v | 0, a = u - i, b = v - j, M = N + 1, H = this.H, k = j * M + i;
    // gleiche Dreiecksteilung wie das Mesh
    return a + b < 1 ? H[k] + (H[k + 1] - H[k]) * a + (H[k + M] - H[k]) * b : H[k + M + 1] + (H[k + M] - H[k + M + 1]) * (1 - a) + (H[k + 1] - H[k + M + 1]) * (1 - b);
  }
  top(x, z) { const H = this.H; this.H = this.H0; const h = this.terrain(x, z); this.H = H; return h; }
  // Tunnel an dieser Stelle: Fahrbahnhoehe, Mitte und Breite
  tunnelAt(x, z) { let b = null, bd = 1e9; for (const r of this.roads) for (const [i, j] of r.tuns || []) for (let k = i; k <= j; k++) { const q = r.s[k], d = (q.x - x) ** 2 + (q.z - z) ** 2; if (d < bd) { bd = d; b = { q, w: r.w / 2 + 1.5 }; } } return b && bd < (b.w + 2) ** 2 ? b : null; }
  // Bodenhoehe + Belag
  ground(x, z, noRamp) {
    let h = this.terrain(x, z), type = 'grass', best = 9;
    const l = this.hashGrid.get(Math.floor((z + HALF) / HC) * HN + Math.floor((x + HALF) / HC));
    if (l) for (const [ri, i] of l) {
      const r = this.roads[ri], a = r.s[i], b = r.s[(i + 1) % r.s.length], ex = b.x - a.x, ez = b.z - a.z, t = clamp(((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez), 0, 1);
      const d = Math.hypot(x - a.x - ex * t, z - a.z - ez * t) - r.w / 2;
      if (d < best) { best = d; const sw = r.type === 'dirt' ? 2.4 : 1.2; if (d < sw) { let rh = lerp(a.h, b.h, t); if (a.j || b.j || a.cross || b.cross) rh = this.side(a.j || a.cross ? a : b, x, z, rh); h = d < 0 ? rh : lerp(rh, this.terrain(x, z), d / sw); if (d < .3) type = r.type; } }
    }
    if (Math.abs(x - PARK.x) < PARK.w / 2 && Math.abs(z - PARK.z) < PARK.d / 2) { h = this.parkH; type = 'asphalt'; }
    for (const j of this.J) if (type !== 'asphalt' && j.R) { const k = this.mouth(j, x, z); if (k !== null) { h = this.mouthH(j, x, z); type = 'asphalt'; best = -.1; } }
    if (Math.abs(x-FELD.x)<=APRON.halfWidth && z>=FELD.z+APRON.front && z<=FELD.z+APRON.back) {
      h=this.feldH; type='asphalt';
    }
    if (type === 'grass' && x > 780 && inBruch(x, z)) type = 'gravel';
    if (type === 'grass' && this.rdist(x, z) < .8) type = 'gravel'; // Bachbett und Seeufer
    if (type !== 'asphalt' && this.pgrid && this.mudAt(x, z)) type = 'mud';
    let ramp = null;
    if (!noRamp) for (const q of this.ramps) {
      const dx = x - q.x, dz = z - q.z; if (dx * dx + dz * dz > 60) continue;
      const f = dx * q.fx + dz * q.fz, s = dx * -q.fz + dz * q.fx;
      if (Math.abs(f) < q.L / 2 && Math.abs(s) < q.W / 2) { const t = f / q.L + .5, rh = lerp(q.a, q.b, t) + q.H * t ** 1.6 + .035; if (rh > h) { h = rh; type = 'asphalt'; ramp = q; } }
    }
    return { h, type, ramp, d: best };
  }
  // --- Hindernisse
  addCircle(x, z, r, h, kind) { const c = { x, z, r, h, kind }; const k = Math.floor((z + HALF) / 12) * 420 + Math.floor((x + HALF) / 12); let l = this.cgrid.get(k); if (!l) this.cgrid.set(k, l = []); l.push(c); return c; }
  near(x, z, cb) { for (const c of this.movers || []) if (Math.abs(c.x - x) < 3 && Math.abs(c.z - z) < 3) cb(c); const cx = Math.floor((x + HALF) / 12), cz = Math.floor((z + HALF) / 12); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const l = this.cgrid.get((cz + j) * 420 + cx + i); if (l) for (const c of l) cb(c); } }
  addBox(x, z, yaw, hw, hd, top, kind) { this.boxes.push({ x, z, c: Math.cos(yaw), s: Math.sin(yaw), hw, hd, top, kind, r: Math.hypot(hw, hd) }); }
}

// ---------------------------------------------------------------- Texturen
export function canvasTex(w, h, draw, rep = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function speckle(g, w, h, n, a, b, al, r = 1.5, R = rng(3)) { for (let i = 0; i < n; i++) { const v = a + R() * (b - a) | 0; g.fillStyle = `rgba(${v},${v},${v},${al})`; const s = .5 + R() * r; g.fillRect(R() * w, R() * h, s, s); } }
const TX = {}, wind = { value: 0 }, nearC = { value: new THREE.Vector3() }, nearR = { value: 100 };
export async function loadTextures(onStep) {
  const L = new THREE.TextureLoader(), col = ['grass.jpg', 'rock.jpg', 'dirt.jpg', 'asphalt.jpg', 'plaster.jpg', 'wood.jpg', 'roof.jpg', 'stone.jpg', 'plants.webp', 'far.webp'], nor = ['rock_n.jpg', 'dirt_n.jpg', 'asphalt_n.jpg', 'plaster_n.jpg', 'wood_n.jpg', 'roof_n.jpg', 'stone_n.jpg', 'water_n.jpg'];
  await Promise.all([...col, ...nor].map(async f => { const t = await L.loadAsync('textures/' + f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (col.includes(f)) t.colorSpace = THREE.SRGBColorSpace; if (f.endsWith('webp')) { t.flipY = false; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; } TX[f.split('.')[0]] = t; onStep?.(); }));
}
const tile = (g, w, h, m, mpt, W) => { const i = TX[m].image, s = w / W * mpt; for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) g.drawImage(i, x, y, s + 1, s + 1); };
const wear = (g, w, h, xs, c, a, r = .12) => { for (const x of xs) { const G = g.createLinearGradient(w * (x - r), 0, w * (x + r), 0); G.addColorStop(0, c + '00'); G.addColorStop(.5, c + a); G.addColorStop(1, c + '00'); g.fillStyle = G; g.fillRect(0, 0, w, h); } };
function asphaltTex(kind, W) { // 12 m lang, W breit
  return canvasTex(1024, 1536, (g, w, h) => {
    const R = rng(8 + W), m = w / W; tile(g, w, h, 'asphalt', 3, W); wear(g, w, h, kind === 'kerb' ? [.5] : [.2, .33, .67, .8], '#1b1c1e', kind === 'kerb' ? '66' : '40', kind === 'kerb' ? .3 : .08);
    if (kind !== 'kerb') { for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(28,29,31,${.14 + R() * .14})`; g.fillRect((.08 + R() * .6) * w, R() * h, (1 + R() * 1.6) * m, (.7 + R() * 2) * m); } g.strokeStyle = '#1c1d1f99'; for (let k = 0; k < 11; k++) { g.lineWidth = 1 + R() * 2; let x = R() * w, y = R() * h, a = R() * 6; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 60; i++) { a += (R() - .5) * 1.1; g.lineTo(x += Math.cos(a) * 7, y += Math.sin(a) * 7 + 2); } g.stroke(); } }
    const line = (x, y, ww, hh) => { g.fillStyle = '#e6e5de'; g.globalAlpha = .86; g.fillRect(x, y, ww, hh); g.globalAlpha = 1; for (let i = 0; i < hh * ww / 55; i++) { g.fillStyle = `rgba(70,71,74,${R() * .6})`; g.fillRect(x + R() * ww, y + R() * hh, 1 + R() * 3, 1 + R() * 3); } };
    if (kind === 'kerb') { for (const x of [0, w - .62 * m]) for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#b8222a' : '#dedcd4'; g.fillRect(x, i * h / 12, .62 * m, h / 12); } speckle(g, .62 * m, h, 1500, 20, 90, .3, 3); line(.68 * m, 0, .1 * m, h); line(w - .78 * m, 0, .1 * m, h); }
    else { line(.18 * m, 0, .12 * m, h); line(w - .30 * m, 0, .12 * m, h); if (kind === 'line') { line(w / 2 - .06 * m, 0, .12 * m, h * .25); line(w / 2 - .06 * m, h * .5, .12 * m, h * .25); } }
  });
}
const earthTex = (W, mx) => canvasTex(1024, 1536, (g, w, h) => {
  const R = rng(5), m = w / W; tile(g, w, h, 'dirt', 2.6, W); if (mx) { g.fillStyle = '#4a321caa'; g.fillRect(0, 0, w, h); for (let k = 0; k < 26; k++) { const x0 = (.12 + R() * .76) * w; g.strokeStyle = `rgba(${R() < .6 ? '30,19,10' : '150,112,74'},${.16 + R() * .25})`; g.lineWidth = (.05 + R() * .13) * m; g.beginPath(); for (let y = -20; y <= h + 20; y += 32) g.lineTo(x0 + Math.sin(y / h * Math.PI * 2 + k) * .35 * m, y); g.stroke(); } } else { wear(g, w, h, [.28, .72], '#cdbb98', '88', .15); wear(g, w, h, [.5], '#5f7038', 'aa', .1); }
  if (!mx) for (const s of [0, 1]) for (let i = 0; i < 900; i++) { const x = R() ** 2 * .5 * m, y = R() * h; g.strokeStyle = ['#5d7433', '#6f8840', '#4c612c'][i % 3]; g.lineWidth = 2.5; g.beginPath(); g.moveTo(s ? w - x : x, y); g.lineTo((s ? w - x : x) + (R() - .5) * 16, y - 10 - R() * 12); g.stroke(); }
});
// Boden: Wiese, Erde und Fels nach Steilheit gemischt
function groundMat(low, dbl) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .96, side: dbl ? THREE.DoubleSide : THREE.FrontSide });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { tG: { value: TX.grass }, tR: { value: TX.rock }, tD: { value: TX.dirt }, nR: { value: TX.rock_n } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float mud;varying float vM;varying vec3 wP;varying vec3 wN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=mud;wP=position;wN=normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vM;varying vec3 wP;varying vec3 wN;uniform sampler2D tG,tR,tD,nR;float rk;vec3 tw;
vec3 rel(sampler2D t,vec2 u){return texture2D(t,u).rgb/max(textureLod(t,u,12.).rgb,vec3(.003));}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
vec3 gn=normalize(wN);float ds=length(vViewPosition);vec3 g1=rel(tG,wP.xz*.31),g2=rel(tG,wP.zx*.043+.37);float fa=smoothstep(12.,75.,ds);vec3 gr=mix(g1,mix(g2,vec3(1.),.35),fa);
float lg=dot(gr,vec3(.33));gr=mix(vec3(lg),gr,.55);tw=pow(abs(gn),vec3(4.));tw/=tw.x+tw.y+tw.z;
vec3 r1=rel(tR,wP.zy*.085)*tw.x+rel(tR,wP.xz*.085)*tw.y+rel(tR,wP.xy*.085)*tw.z;vec3 r2=rel(tR,wP.zy*.017)*tw.x+rel(tR,wP.xz*.017)*tw.y+rel(tR,wP.xy*.017)*tw.z;r2=mix(vec3(1.),r2,.55);
rk=smoothstep(.13,.25,1.-gn.y+(lg-1.)*.05);vec3 rc=mix(r1,vec3(1.),smoothstep(60.,260.,ds)*.6)*r2;vec3 dt=texture2D(tD,wP.xz*.36).rgb*.95;
diffuseColor.rgb*=mix(gr,rc,rk);diffuseColor.rgb=mix(diffuseColor.rgb,dt,clamp(vM*1.5-(lg-.6)*.45,0.,1.)*(1.-rk));`)
      .replace('#include <normal_fragment_maps>', low ? '#include <normal_fragment_maps>' : `#include <normal_fragment_maps>
if(rk>.02){vec3 a=texture2D(nR,wP.zy*.085).xyz*2.-1.,b=texture2D(nR,wP.xz*.085).xyz*2.-1.,c=texture2D(nR,wP.xy*.085).xyz*2.-1.;vec3 p=vec3(0.,a.y,a.x)*tw.x+vec3(b.x,0.,b.y)*tw.y+vec3(c.x,c.y,0.)*tw.z;normal=normalize(normal+(viewMatrix*vec4(p,0.)).xyz*rk*.75*(1.-smoothstep(90.,320.,ds)));}`);
  };
  return m;
}
// Pflanzen mit Wind
function plantMat(map, o = {}) {
  const m = new THREE.MeshStandardMaterial({ map, alphaTest: o.at || .42, side: THREE.DoubleSide, roughness: .92, color: o.color || '#ffffff' });
  m.onBeforeCompile = s => { s.uniforms.uT = wind; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;float sw=sin(uT*1.7+ip.x*.35+ip.z*.22)+.5*sin(uT*3.9+ip.x+position.y*1.3+position.x*2.);transformed.xz+=sw*${o.sway || '.012*max(position.y-1.,0.)'}*vec2(1.,.6);
#endif`).replace('#include <defaultnormal_vertex>', `#include <defaultnormal_vertex>`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);'); };
  return m;
}
const parkTex = () => canvasTex(2048, 1434, (g, w, h) => {
  const m = w / PARK.w; tile(g, w, h, 'asphalt', 6, PARK.w);
  g.strokeStyle = '#f1f1ec'; g.lineWidth = .18 * m; g.strokeRect(1 * m, 1 * m, w - 2 * m, h - 2 * m);
  for (let i = 0; i < w / m / 2; i++) for (const y of [0, h - 1 * m]) { g.fillStyle = i % 2 ? '#c9242b' : '#f0efe9'; g.fillRect(i * 2 * m, y, 2 * m, 1 * m); }
  // Wheelie-Gerade mit Metermarken
  g.fillStyle = '#f1f1ec'; g.font = `italic 800 ${2.6 * m}px "Barlow Condensed",Arial Narrow,Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillRect(6 * m, 12 * m, 108 * m, .14 * m); g.fillRect(6 * m, 19 * m, 108 * m, .14 * m);
  for (let d = 0; d <= 100; d += 10) { g.fillRect((10 + d) * m, 12 * m, .14 * m, 7 * m); if (d) g.fillText(d, (10 + d) * m, 10 * m); }
  g.fillText('WHEELIE', 16 * m, 22 * m);
  g.lineWidth = .16 * m; g.strokeStyle = '#ffffff99'; for (const [x, r] of [[30, 9], [90, 9]]) { g.beginPath(); g.arc(x * m, 70 * m > h ? h - 12 * m : 70 * m, r * m, 0, 7); g.stroke(); }
  g.strokeStyle = '#1c1c1e66'; g.lineWidth = .22 * m; const R = rng(12); for (let i = 0; i < 46; i++) { const a = R() * 6, r = (4 + R() * 10) * m; g.beginPath(); g.arc((12 + R() * 96) * m, (28 + R() * 46) * m, r, a, a + 1 + R() * 2); g.stroke(); }
}, false);

// ---------------------------------------------------------------- Aufbau der Szene
export const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88 });
export const glossMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .16, metalness: .25 });
export function bake(node, tint) {                // Materialfarben in Vertexfarben backen
  node.updateWorldMatrix(true, true); const inv = node.matrixWorld.clone().invert(), out = [[], []];
  node.traverse(m => {
    if (!m.isMesh) return; const g = m.geometry.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld)), c = m.material.color.clone();
    if (m.material.emissiveIntensity && m.material.emissive.r > .1) c.copy(m.material.emissive);
    if (tint && m.material.name === 'body') c.set(tint);
    const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
    out[m.material.roughness < .35 ? 1 : 0].push(g);
  });
  return out.map(l => l.length ? mergeGeometries(l) : null);
}

let HM; const houseMats = () => HM ||= Object.fromEntries(['plaster', 'wood', 'roof', 'stone'].map(k => [k, new THREE.MeshStandardMaterial({ vertexColors: true, map: TX[k], normalMap: TX[k + '_n'], roughness: k === 'roof' ? .8 : .92 })]));
const klass = n => /^wall_|churchw/.test(n) ? 'plaster' : /^(wood|ply)/.test(n) ? 'wood' : /^(tile|slate)/.test(n) ? 'roof' : n === 'stone' ? 'stone' : null;
function bakeTex(node) {
  node.updateWorldMatrix(true, true); const inv = node.matrixWorld.clone().invert(), G = {}; node.traverse(m => {
    if (!m.isMesh) return; const k = klass(m.material.name) || (m.material.roughness < .35 ? 'gloss' : 'vc'), tex = !['gloss', 'vc'].includes(k), g = m.geometry.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld)), c = m.material.color.clone(); if (tex) c.multiplyScalar(1.45); if (m.material.emissive?.r > .1) c.copy(m.material.emissive);
    const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); if (tex && !g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); for (const q of Object.keys(g.attributes)) if (!(tex ? ['position', 'normal', 'color', 'uv'] : ['position', 'normal', 'color']).includes(q)) g.deleteAttribute(q); (G[k] ||= []).push(g);
  }); return Object.entries(G).map(([k, l]) => [mergeGeometries(l), k === 'gloss' ? glossMat : k === 'vc' ? vcMat : houseMats()[k]]);
}

export function buildScene(world, props, scene, q, trees) {
  const low = q === 0;
  const P = n => props.getObjectByName(n), R = rng(77), dummy = new THREE.Object3D(), up = { tiles: [], water: null };
  const inst = (name, list, o = {}) => {
    if (!list.length) return []; const r = [];
    for (const [g, m] of bakeTex(P(name))) {
      const im = new THREE.InstancedMesh(g, m, list.length);
      list.forEach((q, i) => { dummy.position.set(q.x, q.y, q.z); dummy.rotation.set(q.pitch || 0, q.yaw || 0, 0, 'YXZ'); const s = q.s || 1; dummy.scale.set(s, s * (q.sy || 1), s); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); if (o.vary) im.setColorAt(i, new THREE.Color().setHSL(.25 + q.c * .06, .1 * q.c, .82 + q.c * .18)); });
      im.castShadow = o.shadow !== false; im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); r.push(im);
    }
    return r;
  };
  const gh = (x, z) => world.ground(x, z, true).h;

  // ---- Gelaende in Kacheln
  const tmat = groundMat(low);
  const M = N + 1, H = world.H, T = 50, col = new THREE.Color(), c2 = new THREE.Color();
  const nrm = (i, j) => { const l = H[j * M + Math.max(0, i - 1)], r = H[j * M + Math.min(N, i + 1)], a = H[Math.max(0, j - 1) * M + i], b = H[Math.min(N, j + 1) * M + i]; const v = new THREE.Vector3(l - r, 2 * CELL, a - b); return v.normalize(); };
  const C = { a: new THREE.Color('#6b8a3d'), b: new THREE.Color('#547433'), c: new THREE.Color('#94a052'), rock: new THREE.Color('#8b8a84'), rock2: new THREE.Color('#6e6c68'), snow: new THREE.Color('#f3f6fa'), dirt: new THREE.Color('#8d7a55'), forest: new THREE.Color('#3f5c2b'), kies: new THREE.Color('#9b9483'), bloom: new THREE.Color('#c9c36a') };
  world.forest = (x, z) => fbm(x / 90 + 31, z / 90 + 5, 3);
  for (let tj = 0; tj < N / T; tj++) for (let ti = 0; ti < N / T; ti++) {
    const far = (() => { const x = (ti + .5) * T * CELL - HALF, z = (tj + .5) * T * CELL - HALF; for (const r of world.roads) for (let i = 0; i < r.s.length; i += 6) if (Math.abs(r.s[i].x - x) < 235 && Math.abs(r.s[i].z - z) < 235) return false; return true; })(), st_ = far ? 2 : 1;
    // Auch grobe Kacheln teilen sich jeden Randpunkt mit ihren Nachbarn.
    // So bleiben die Nähte geschlossen, ohne das gesamte Fernfeld zu verfeinern.
    const n = T / st_ + 1, count = n * n + (far ? 4 * (n - 1) : 0);
    const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), cl = new Float32Array(count * 3), mud = new Float32Array(count), idx = [];
    function point(k, i, j) {
      const gi = ti * T + i * st_, gj = tj * T + j * st_, x = gi * CELL - HALF, z = gj * CELL - HALF, h = H[gj * M + gi], v = nrm(gi, gj);
      pos.set([x, h, z], k * 3); nor.set([v.x, v.y, v.z], k * 3);
      const q = fbm(x / 60, z / 60, 3), fld = hash(Math.floor((x + z * .3) / 46), Math.floor((z - x * .3) / 62));
      col.copy(C.a).lerp(C.b, sstep(.35, .65, q)); if (h < 25) col.lerp(C.c, fld > .62 ? .5 : fld > .4 ? .18 : 0);
      if (h < 60 && fld > .4) { const a = fld * 9, u = (x * Math.cos(a) + z * Math.sin(a)) / 7; col.multiplyScalar(Math.floor(u) % 2 ? 1.06 : .95); if (fld > .82) col.lerp(C.bloom, .22); } // gemähte Streifen, Blumenwiese
      if (world.forest(x, z) > .56) col.lerp(C.forest, .55);
      const st = 1 - v.y; col.lerp(c2.copy(C.rock).lerp(C.rock2, q), sstep(.17, .33, st + (q - .5) * .1));
      col.lerp(C.rock, sstep(125, 165, h + q * 30) * .8); col.lerp(C.snow, sstep(165, 200, h + q * 40) * sstep(.55, .3, st));
      if (h < WATER + 1.4) col.lerp(C.dirt, sstep(WATER + 1.4, WATER + .2, h));
      const rd = world.RD[gj * M + gi]; if (rd < 6) col.lerp(C.kies, sstep(6, .5, rd) * .8);
      const d = world.D[gj * M + gi]; mud[k] = Math.max(sstep(2.5, -1, rd) * .55, sstep(3.2, .2, d) * .75, h < WATER + 1.6 ? sstep(WATER + 1.6, WATER + .3, h) : 0, world.forest(x, z) > .58 && h < 130 ? .24 : 0, x > 780 && inBruch(x, z) ? .95 : 0, Math.hypot(x - LAKE2.x, z - LAKE2.z) < LAKE2.r * 1.5 ? sstep(LAKE2.y + 1.5, LAKE2.y + .3, h) : 0);
      const s = .9 + hash(gi, gj) * .16; cl.set([col.r * s, col.g * s, col.b * s], k * 3);
      return k;
    }
    let next = n * n;
    function triangle(a, b, c, ab, ac) {
      if (ab != null && ac != null) idx.push(a, ab, ac, ab, b, c, ab, c, ac);
      else if (ab != null) idx.push(a, ab, c, ab, b, c);
      else if (ac != null) idx.push(a, b, ac, ac, b, c);
      else idx.push(a, b, c);
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = point(j * n + i, i, j);
      if (i === n - 1 || j === n - 1) continue;
      triangle(k, k + n, k + 1,
        far && i === 0 ? point(next++, i, j + .5) : null,
        far && j === 0 ? point(next++, i + .5, j) : null);
      triangle(k + n + 1, k + 1, k + n,
        far && i === n - 2 ? point(next++, i + 1, j + .5) : null,
        far && j === n - 2 ? point(next++, i + .5, j + 1) : null);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(cl, 3)); g.setAttribute('mud', new THREE.BufferAttribute(mud, 1)); g.setIndex(idx);
    const m = new THREE.Mesh(g, tmat); m.receiveShadow = true; scene.add(m);
  }
  // ferne Berge
  { const n = 300, rows = 20, p = [], c = [], ix = []; for (let j = 0; j < rows; j++) for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), f = j / (rows - 1), r = HALF * 1.02 + f * 1300, pk = fbm(ca * 5 + 20, sa * 5 + 20, 4), rg = (1 - Math.abs(fbm(ca * r / 130, sa * r / 130, 5) * 2 - 1) * 2); const h = -20 + Math.sin(Math.min(1, f * 1.35) * Math.PI / 2) * (230 + pk * 620) * (f > .8 ? .9 : 1) + rg * 120 * f; p.push(ca * r, h, sa * r); col.copy(C.forest).lerp(C.rock, Math.max(sstep(90, 210, h), sstep(.02, .14, f))).lerp(C.snow, sstep(230, 330, h + rg * 60)); c.push(col.r, col.g, col.b); if (j < rows - 1 && i < n) { const k = j * (n + 1) + i; ix.push(k, k + n + 1, k + 1, k + 1, k + n + 1, k + n + 2); } }
    let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('mud', new THREE.Float32BufferAttribute(new Float32Array(p.length / 3), 1)); g.setIndex(ix); g.computeVertexNormals(); const N3 = g.attributes.normal; for (let i = 0; i < N3.count; i++) if (N3.getY(i) < 0) N3.setXYZ(i, -N3.getX(i), -N3.getY(i), -N3.getZ(i)); scene.add(new THREE.Mesh(g, groundMat(true, true))); }

  // ---- Strassen
  const an = (W, t) => { const n = TX[t].clone(); n.repeat.set(W / 2.2, 12 / 2.2); n.needsUpdate = true; return n; }, rmat = {}, road = r => { const k = r.kerb ? 'kerb' : r.w > 20 ? 'bahn' : r.type === 'asphalt' ? (r.w > 7 || r.id === 'hoch' ? 'line' : 'plain') : r.type; return rmat[k] ||= new THREE.MeshStandardMaterial({ map: r.type === 'asphalt' ? asphaltTex(k === 'bahn' ? 'line' : k, r.w) : earthTex(r.w, r.type === 'dirt'), normalMap: low ? null : an(r.w, r.type === 'asphalt' ? 'asphalt_n' : 'dirt_n'), roughness: r.type === 'asphalt' ? .84 : .97 }); };
  world.roads.forEach(r => {
    const s = r.s, n = s.length, p = [], uv = [], ix = [], nn = [], m = r.closed ? n + 1 : n; const tot = Math.round(r.len / 12), hw = r.w / 2;
    for (let i = 0; i < m; i++) { const q = s[i % n], v = i / (m - 1) * tot, sk = r.type === 'dirt' ? 2.4 : .5, dn = q.hb - q.h - .3; for (const [o, dy, u] of [[-hw - sk, dn, -sk / r.w], [-hw, 0, 0], [0, 0, .5], [hw, 0, 1], [hw + sk, dn, 1 + sk / r.w]]) { const X = q.x - q.dz * o, Z = q.z + q.dx * o; let Y = world.side(q, X, Z, q.h); if (q.j) { if (Math.abs((X - q.j.q.x) * q.j.nx + (Z - q.j.q.z) * q.j.nz) < q.j.o.w / 2 - .1) Y -= .04; } p.push(X, Y + dy - (q.cross ? .018 : r.id === 'zufahrt' ? .008 : 0), Z); uv.push(u, v); const L = Math.hypot(q.sl, 1); nn.push(-q.dx * q.sl / L, 1 / L, -q.dz * q.sl / L); } if (i < m - 1) for (let k = 0; k < 4; k++) { const a = i * 5 + k; ix.push(a, a + 1, a + 5, a + 1, a + 6, a + 5); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    const me = new THREE.Mesh(g, road(r)); me.receiveShadow = true; scene.add(me);
  });
  { // Trichter mit runden Ecken, der Randstrich der Hauptstrasse geht strichliert durch
    const nm = TX.asphalt_n.clone(); nm.needsUpdate = true; const m = new THREE.MeshStandardMaterial({ map: TX.asphalt, normalMap: low ? null : nm, roughness: .85 }), W = [], WI = []; for (const j of world.J) {
      if (!j.R) continue; const p = [], uv = [], ix = [], K = 14, C = 12, at = (k, o) => { const t = k + (j.D0 - o * j.vn) / j.un, x = j.x + j.ux * t + j.vx * o, z = j.z + j.uz * t + j.vz * o; return [x, world.mouthH(j, x, z), z]; };
      for (let a = 0; a <= K; a++) { const k = 9 * (a / K) ** 1.6, w = j.hw + world.flare(j, k) - .02; for (let c = 0; c <= C; c++) { const v = at(k, (c / C * 2 - 1) * w); p.push(v[0], v[1] + .012, v[2]); uv.push(v[0] / 3, v[2] / 3); if (a < K && c < C) { const i = a * (C + 1) + c; ix.push(i, i + 1, i + C + 1, i + 1, i + C + 2, i + C + 1); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); if (g.attributes.normal.getY(0) < 0) { for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; g.setIndex(ix); g.computeVertexNormals(); } const me = new THREE.Mesh(g, m); me.receiveShadow = true; scene.add(me);
      const e = j.hw + world.flare(j, .2) * .8; for (let o = -e; o < e - .6; o += 1.5) { const b = W.length / 3; for (const [k, q] of [[.12, o], [.12, o + .8], [.27, o + .8], [.27, o]]) { const v = at(k, q); W.push(v[0], v[1] + .02, v[2]); } WI.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(W, 3)); g.setIndex(WI); g.computeVertexNormals(); const me = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#d9d8d0', roughness: .85, side: THREE.DoubleSide })); me.receiveShadow = true; scene.add(me);
  }
  { const me = new THREE.Mesh(new THREE.PlaneGeometry(PARK.w, PARK.d).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: parkTex(), normalMap: low ? null : (() => { const n = TX.asphalt_n.clone(); n.repeat.set(50, 35); n.needsUpdate = true; return n; })(), roughness: .86 })); me.position.set(PARK.x, world.parkH + .015, PARK.z); me.receiveShadow = true; scene.add(me); }

  // ---- Wasser
  up.water = new THREE.Mesh(new THREE.CircleGeometry(120, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#1f5a5e', roughness: .06, metalness: .25, transparent: true, opacity: .9, normalMap: TX.water_n, normalScale: new THREE.Vector2(.16, .16), envMapIntensity: 1.6 })); up.water.position.set(LAKE.x, WATER, LAKE.z); TX.water_n.repeat.set(9, 9); scene.add(up.water); { const l = new THREE.Mesh(new THREE.CircleGeometry(LAKE2.r * 1.7, 40).rotateX(-Math.PI / 2), up.water.material); l.position.set(LAKE2.x, LAKE2.y, LAKE2.z); scene.add(l); }
  buildTunnels(world, scene);
  // ---- Baeche mit Stromschnellen, Bergseen und Bruecken
  { const rn = TX.water_n.clone(); rn.wrapS = rn.wrapT = THREE.RepeatWrapping; rn.repeat.set(1, 1); rn.needsUpdate = true; up.riverN = rn;
    const rm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .07, metalness: .2, transparent: true, opacity: .9, normalMap: rn, normalScale: new THREE.Vector2(.35, .35), envMapIntensity: 1.5, side: THREE.DoubleSide });
    const p = [], c = [], uv = [], nn = [], ix = [], cA = new THREE.Color('#2a6366'), cF = new THREE.Color('#e6f0f0'), cc = new THREE.Color();
    for (const rv of world.rivers) { const s = rv.s, n = s.length, b = p.length / 3; let v = 0;
      for (let i = 0; i < n; i++) { const q = s[i], sl = (s[Math.max(0, i - 1)].y - s[Math.min(n - 1, i + 1)].y) / (2 * rv.step); cc.copy(cA).lerp(cF, sstep(.035, .2, sl) * .85); if (i) v += Math.hypot(q.x - s[i - 1].x, q.z - s[i - 1].z) / 9; const hw = rv.w / 2 + 1.4;
        for (const o of [-1, 0, 1]) { p.push(q.x - q.dz * o * hw, q.y, q.z + q.dx * o * hw); c.push(cc.r, cc.g, cc.b); uv.push(o * .5 + .5, v); nn.push(0, 1, 0); }
        if (i < n - 1) for (let k = 0; k < 2; k++) { const a = b + i * 3 + k; ix.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setIndex(ix);
    const me = new THREE.Mesh(g, rm); me.receiveShadow = true; scene.add(me);
    for (const l of world.lakes) { const m = new THREE.Mesh(new THREE.CircleGeometry(l.r * 1.3, 56).rotateX(-Math.PI / 2), up.water.material); m.position.set(l.x, l.y, l.z); scene.add(m); }
    // Bruecken: Fahrbahnplatte, Mauern und Widerlager, wo eine Strasse ueber den Bach fuehrt
    const bx = [], box = (x, y, z, yaw, pitch, sx, sy, sz) => bx.push([x, y, z, yaw, pitch, sx, sy, sz]);
    for (const r of world.roads) { const s = r.s, n = s.length; let a = -1; for (let i = 0; i <= n; i++) { const on = i < n && !s[i].tu && world.rdist(s[i].x, s[i].z) < r.w / 2 + 2; if (on && a < 0) a = i; if (on || a < 0) continue;
      const i0 = Math.max(0, a - 3), i1 = Math.min(n - 1, i + 2);
      for (let k = i0; k < i1; k++) { const A = s[k], E = s[k + 1], L = Math.hypot(E.x - A.x, E.z - A.z), yaw = Math.atan2(E.x - A.x, E.z - A.z), pitch = -Math.atan2(E.h - A.h, L), mx = (A.x + E.x) / 2, mz = (A.z + E.z) / 2, my = (A.h + E.h) / 2, px = Math.cos(yaw), pz = -Math.sin(yaw);
        box(mx, my - .56, mz, yaw, pitch, r.w + 1.2, 1, L + .06);
        for (const sd of [1, -1]) { const o = r.w / 2 + .35; box(mx + px * o * sd, my + .5, mz + pz * o * sd, yaw, pitch, .4, 1.05, L + .06); world.addCircle(mx + px * o * sd, mz + pz * o * sd, .5, my + 1, 'leit'); world.addCircle(A.x + px * o * sd, A.z + pz * o * sd, .5, A.h + 1, 'leit'); } }
      for (const k of [a, i - 1]) { const q = s[k], yaw = Math.atan2(q.dx, q.dz); let bot = 1e9; for (const o of [-1, 0, 1]) bot = Math.min(bot, world.terrain(q.x - q.dz * o * r.w / 2, q.z + q.dx * o * r.w / 2)); const top = q.h - 1.04; if (top - bot > .3) box(q.x, (top + bot) / 2 - .4, q.z, yaw, 0, r.w + 1.2, top - bot + .8, 1.4); }
      a = -1; } }
    if (bx.length) { const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: '#8f8a82', roughness: .93 }), bx.length); bx.forEach(([x, y, z, yaw, pitch, sx, sy, sz], i) => { dummy.position.set(x, y, z); dummy.rotation.set(pitch, yaw, 0, 'YXZ'); dummy.scale.set(sx, sy, sz); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }); im.castShadow = im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); world.bridges = bx.length; }
  }

  // ---- Dorf
  const H_ = { houseA: [], houseB: [], houseC: [], gasthaus: [], stadl: [], kirche: [] }, dim = { houseA: [4.6, 6.2], houseB: [5.4, 7.2], houseC: [4.1, 5.5], gasthaus: [6.6, 10.2], stadl: [4.2, 5.7], kirche: [5.1, 11.3] };
  const put = (n, x, z, yaw) => { let y = 1e9; for (const [a, b] of [[0, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]) y = Math.min(y, gh(x + a * 4, z + b * 4)); y += .25; H_[n].push({ x, y, z, yaw }); const [hw, hd] = dim[n]; if (n === 'kirche') { const c = Math.cos(yaw), s = Math.sin(yaw); world.addBox(x, z, yaw, 5.1, 9.1, y + 12, 'haus'); world.addBox(x - 11 * s, z - 11 * c, yaw, 2.6, 2.6, y + 18, 'haus'); } else world.addBox(x, z, yaw, hw, hd, y + 6, 'haus'); };
  const lane = (x, z, w) => world.ramps.some(q => { const a = (x - q.x) * q.fx + (z - q.z) * q.fz; return a > -45 && a < 62 && Math.abs((x - q.x) * -q.fz + (z - q.z) * q.fx) < w; });
  const free = (x, z, r) => world.boxes.every(b => Math.hypot(b.x - x, b.z - z) > b.r + r);
  const roadGap = (x, z) => { let d = 99; for (const r of world.roads) for (const q of r.s) d = Math.min(d, Math.hypot(q.x - x, q.z - z) - r.w / 2); return d; };
  put('kirche', -34, 118, Math.PI * .5 + .2); put('gasthaus', 32, 138, Math.PI + .12);
  const types = ['houseA', 'houseB', 'houseC', 'houseA', 'houseB'];
  const along = (id, f0, f1, gap, off, sides, kind, rr = R) => { const r = world.roads.find(q => q.id === id), n = r.s.length; let k = 0; for (let i = f0 * n | 0; i < f1 * n; i += Math.round(gap / r.step)) for (const sd of sides) { const q = r.s[i % n], o = off + rr() * 4, x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd; k++; if (!free(x, z, 9) || lane(x, z, 12) || roadGap(x, z) < 7.5 || world.terrain(x, z) < WATER + 1.5 || world.rdist(x, z) < 12 || Math.hypot(x - LAKE2.x, z - LAKE2.z) < LAKE2.r * 1.55 || x > 780 && Math.abs(x - BRUCH.x) < BRUCH.w / 2 + 16 && Math.abs(z - BRUCH.z) < BRUCH.d / 2 + 16) continue; const yaw = Math.atan2(q.dz * sd, -q.dx * sd) + Math.PI + (rr() - .5) * .16; put(kind || types[(k + (rr() * 2 | 0)) % 5], x, z, yaw); } };
  along('gasse', .08, .92, 21, 13, [1, -1]); along('tal', .0, .12, 22, 15, [1, -1]); along('tal', .9, .995, 24, 15, [1, -1]); along('tal', .3, .52, 62, 19, [-1], 'houseC'); along('tal', .55, .85, 90, 24, [1, -1], 'stadl'); along('pass', .02, .12, 50, 20, [1, -1], 'stadl');
  put('gasthaus', -22, -362, .9); put('stadl', 62, -372, 2.2); put('stadl', -70, -292, .5); put('houseC', 120, -380, .4);
  put('kirche', 846, 172, Math.PI * .5 - .25); put('gasthaus', 812, 100, .12); along('dorf', .05, .95, 21, 13, [1, -1]); along('ring', .0, .34, 36, 17, [1, -1]); along('ring', .84, .98, 30, 16, [1, -1]); along('ring', .40, .62, 64, 20, [-1], 'stadl');
  // ---- Westtal und Suedtal: Hoefe am Ring, Gasthaeuser oben auf den Hochalmen und an den Bergseen
  const R2 = rng(4242);
  along('westring', .0, .10, 26, 14, [1, -1], null, R2); along('westring', .52, .64, 70, 19, [1, -1], 'stadl', R2); along('westring', .82, .92, 60, 18, [1], 'stadl', R2);
  along('suedring', .0, .09, 26, 14, [1, -1], null, R2); along('suedring', .30, .40, 70, 19, [-1], 'stadl', R2); along('suedring', .62, .72, 60, 18, [1, -1], 'houseC', R2);
  for (const [id, sd] of [['westberg', 1], ['suedberg', -1]]) { const r = world.roads.find(q => q.id === id), q = r.s[Math.round(.985 * (r.s.length - 1))], x = q.x - q.dz * 17 * sd, z = q.z + q.dx * 17 * sd; put('gasthaus', x, z, Math.atan2(-q.dz * sd, q.dx * sd)); }
  world.lakes.forEach((l, i) => { const a = i ? 2.5 : .55; put('gasthaus', l.x + Math.cos(a) * (l.r + 30), l.z + Math.sin(a) * (l.r + 30), Math.atan2(Math.cos(a), Math.sin(a))); });
  for (const k in H_) inst(k, H_[k]); world.houses = Object.entries(H_).flatMap(([n, l]) => l.map(q => ({ n, ...q })));
  // Gasthaus-Schilder
  const sign = (t, q) => { const tx = canvasTex(512, 80, (g, w, h) => { g.fillStyle = '#23482f'; g.fillRect(0, 0, w, h); g.fillStyle = '#f4e9c9'; g.font = '700 52px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 2); }, false); const m = new THREE.Mesh(new THREE.PlaneGeometry(5.3, .82), new THREE.MeshStandardMaterial({ map: tx, roughness: .6 })); m.rotation.y = q.yaw + Math.PI; m.position.set(q.x - Math.sin(q.yaw) * 9.7, q.y + 2.95, q.z - Math.cos(q.yaw) * 9.7); scene.add(m); };
  ['Hochalm Westblick', 'Hochalm Sonnseite', 'Seewirt am Wildsee', 'Fischerstube am Südsee'].forEach((t, i) => H_.gasthaus[3 + i] && sign(t, H_.gasthaus[3 + i])); sign('Gasthof Vollgas', H_.gasthaus[0]); sign('Almhütte Einsechsa', H_.gasthaus[1]); sign('Zum lauten Auspuff', H_.gasthaus[2]);

  // ---- Rampen, Trickplatz
  for (const t of ['S', 'L']) inst('ramp' + t, world.ramps.filter(r => r.t === t || t === 'L' && r.t === 'XL').map(r => ({ x: r.x, y: (r.a + r.b) / 2, z: r.z, yaw: r.yaw, pitch: Math.atan2(r.b - r.a, r.L), s: r.t === 'XL' ? 1.5 : 1 })));
  buildField(world, scene, inst);
  const ty = []; for (let i = 0; i < 30; i++) for (const s of [1, -1]) { const x = PARK.x + (i - 14.5) * 4, z = PARK.z + s * (PARK.d / 2 - .8); if (s < 0 && Math.abs(x + 162) < 9) continue; ty.push({ x, z, y: world.parkH }); world.addCircle(x, z, .45, world.parkH + .7, 'reifen'); }
  inst('reifen', ty);
  world.cones = []; for (let i = 0; i < 9; i++) world.cones.push({ x: PARK.x - 34 + i * 8, z: PARK.z - 14 + (i % 2) * 2.4, y: world.parkH }); up.cones = inst('pylone', world.cones);
  inst('tor', [{ x: -162, z: PARK.z - PARK.d / 2 + .5, y: world.parkH, yaw: 0 }]); for (const s of [1, -1]) world.addCircle(-162 + s * 5.5, PARK.z - PARK.d / 2 + .5, .4, 99, 'mast');
  { const tx = canvasTex(1024, 96, (g, w, h) => { g.fillStyle = '#15161a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'italic 800 78px "Barlow Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SUPERMOTO TRICKPLATZ', w / 2, h / 2 + 4); }, false); for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(11, 1), new THREE.MeshStandardMaterial({ map: tx })); m.position.set(-162, world.parkH + 5, PARK.z - PARK.d / 2 + .5 + s * .22); m.rotation.y = s > 0 ? 0 : Math.PI; scene.add(m); } }

  // ---- Strassenrand: Pfloecke + Leitschienen in Aussenkurven am Pass
  const pf = [], ls = [];
  for (const r of world.roads) {
    if (!['tal', 'pass', 'hoch', 'ring', 'tunnel', 'westberg', 'suedberg', 'westpass', 'suedpass', 'westring', 'suedring', 'hoehwest', 'hoehsued', 'panorama'].includes(r.id)) continue; const n = r.s.length;
    for (let i = 4; i < n - 4; i++) for (const s of [1, -1]) {
      if (r.s[i].tu) continue; const q = r.s[i], o = r.w / 2 + 1.1, x = q.x - q.dz * o * s, z = q.z + q.dx * o * s, yaw = Math.atan2(-q.dx, -q.dz);
      const drop = q.h - world.terrain(q.x - q.dz * (o + 13) * s, q.z + q.dx * (o + 13) * s), gap = world.ground(x, z, true).d;
      if (gap < .8) continue;
      if (['pass', 'hoch', 'westberg', 'suedberg', 'westpass', 'suedpass', 'hoehwest', 'hoehsued', 'panorama'].includes(r.id) && drop > 3.6) { const yl = yaw + Math.PI / 2; ls.push({ x, z, y: q.h - .12, yaw: yl, pitch: 0 }); if (i % 2 === 0) { world.addCircle(x, z, .5, q.h + .85, 'leit'); } world.addCircle(x + q.dx * 1.5, z + q.dz * 1.5, .5, q.h + .85, 'leit'); }
      else if (i % 11 === 0) { pf.push({ x, z, y: world.terrain(x, z) + .05, yaw: yaw + (s > 0 ? 0 : Math.PI) }); }
    }
  }
  inst('pflock', pf, { shadow: false }); inst('leit', ls.map(q => ({ ...q, s: .78 })));

  // ---- Rennstrecken: Startbogen, Reifen, Stroh
  const banner = (t, x, y, z, yaw) => { const tx = canvasTex(1024, 96, (g, w, h) => { g.fillStyle = '#15161a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'italic 800 78px "Barlow Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h / 2 + 4); }, false); for (const k of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(11, 1), new THREE.MeshStandardMaterial({ map: tx })); m.position.set(x + Math.sin(yaw) * k * .22, y, z + Math.cos(yaw) * k * .22); m.rotation.y = yaw + (k > 0 ? 0 : Math.PI); scene.add(m); } };
  const tors = [], tw = [], sb = []; for (const id of ['kart', 'cross']) { const r = world.roads.find(q => q.id === id), n = r.s.length, q = r.s[0], yaw = Math.atan2(-q.dx, -q.dz); tors.push({ x: q.x, z: q.z, y: q.h - .1, yaw }); banner(r.name.toUpperCase(), q.x, q.h + 4.9, q.z, yaw); for (const k of [1, -1]) world.addCircle(q.x - q.dz * 5.5 * k, q.z + q.dx * 5.5 * k, .4, 99, 'mast');
    const sp = id === 'kart' ? 1 : 2; for (let i = 0; i < n; i += sp) { const a = r.s[i], b = r.s[(i + Math.round(8 / r.step)) % n], c = a.dx * b.dz - a.dz * b.dx; if (Math.abs(c) < .24) continue; const k = c > 0 ? -1 : 1, o = r.w / 2 + (id === 'kart' ? 2.6 : 3.0), x = a.x - a.dz * o * k, z = a.z + a.dx * o * k; if (roadGap(x, z) < (id === 'kart' ? 2 : 2.4)) continue; const y = world.terrain(x, z); (id === 'kart' ? tw : sb).push({ x, z, y, yaw: Math.atan2(-a.dx, -a.dz) + Math.PI / 2, s: id === 'kart' ? 1 : 1.5 }); world.addCircle(x, z, id === 'kart' ? .42 : .7, y + .75, 'reifen'); } }
  inst('tor', tors); inst('reifen', tw); inst('strohq', sb);
  // ---- Laternen, Ortstafeln, Strommasten, Kurventafeln
  const lt = [], ch = [], ms = []; for (const [id, f0, f1, g] of [['dorf', .05, .95, 9], ['gasse', .05, .95, 9], ['tal', 0, .11, 10], ['tal', .91, .99, 10]]) { const r = world.roads.find(q => q.id === id), n = r.s.length; let sd = 1; for (let i = f0 * n | 0; i < f1 * n; i += g) { const q = r.s[i], o = r.w / 2 + 1.5, x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd; if (roadGap(x, z) > 1.2 && free(x, z, 1)) { lt.push({ x, z, y: gh(x, z), yaw: Math.atan2(-q.dz * -sd, -q.dx * sd) + (0) }); world.addCircle(x, z, .18, gh(x, z) + 4, 'mast'); } sd = -sd; } } inst('laterne', lt);
  for (const id of ['pass', 'hoch', 'westberg', 'suedberg', 'hoehwest', 'hoehsued', 'panorama']) { const r = world.roads.find(q => q.id === id), n = r.s.length; for (let i = 6; i < n - 6; i += 3) { const a = r.s[i - 4], b = r.s[i + 4], q = r.s[i], c = a.dx * b.dz - a.dz * b.dx; if (Math.abs(c) < .55 || q.tu) continue; const k = c > 0 ? -1 : 1, o = r.w / 2 + 2.4, x = q.x - q.dz * o * k, z = q.z + q.dx * o * k; if (roadGap(x, z) < 1.8) continue; ch.push({ x, z, y: Math.max(world.terrain(x, z), q.h - 1.1), yaw: Math.atan2(q.dz * k, -q.dx * k) }); } } inst('kurve', ch, { shadow: false });
  { const pl = [[-330, 205], [-262, 150], [-205, 108], [-160, 62], [-120, 72], [-20, 82], [70, 88], [150, 72], [235, 22], [300, 10]].filter(([x, z]) => roadGap(x, z) > 2 && free(x, z, 2)), wp = []; pl.forEach(([x, z], i) => { const a = pl[Math.max(0, i - 1)], b = pl[Math.min(pl.length - 1, i + 1)], yaw = Math.atan2(-(b[0] - a[0]), -(b[1] - a[1])); ms.push({ x, z, y: gh(x, z), yaw }); world.addCircle(x, z, .2, gh(x, z) + 8, 'mast'); }); inst('mast', ms); for (let i = 0; i + 1 < ms.length; i++) for (const o of [-.95, 0, .95]) { const e = k => [k.x + Math.cos(k.yaw) * o, k.y + 8.25, k.z - Math.sin(k.yaw) * o], A = e(ms[i]), E = e(ms[i + 1]); for (let t = 0; t < 10; t++) for (const u of [t / 10, (t + 1) / 10]) wp.push(lerp(A[0], E[0], u), lerp(A[1], E[1], u) - 2.4 * 4 * u * (1 - u) * .7, lerp(A[2], E[2], u)); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wp, 3)); scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#22252a' }))); }
  { const T = [['tal', .125, 1], ['tal', .885, -1], ['gasse', .97, -1], ['dorf', .02, -1, 1], ['dorf', .98, 1, 1], ['ring', .99, 1, 1], ['ring', .35, 1, 1]].map(([id, f, d, ok]) => { const r = world.roads.find(q => q.id === id), q = r.s[Math.floor(f * (r.s.length - 1))], o = r.w / 2 + 1.9, x = q.x - q.dz * o * -d, z = q.z + q.dx * o * -d; return { x, z, ok, y: gh(x, z), yaw: Math.atan2(q.dx * d, q.dz * d) + Math.PI }; }); inst('tafel', T); const [tA, tO] = ['Vollgasing', 'Oberkrach'].map(nm => canvasTex(512, 176, (g, w, h) => { g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, w, h); g.strokeStyle = '#1b3f96'; g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16); g.fillStyle = '#15161a'; g.font = '700 86px "Barlow Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nm, w / 2, h / 2 + 4); }, false)); for (const t of T) for (const k of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.08, .7), new THREE.MeshStandardMaterial({ map: t.ok ? tO : tA, roughness: .5 })); m.position.set(t.x + Math.sin(t.yaw) * .035 * k, t.y + 2, t.z + Math.cos(t.yaw) * .035 * k); m.rotation.y = t.yaw + (k > 0 ? 0 : Math.PI); scene.add(m); world.addCircle(t.x, t.z, .3, t.y + 2.4, 'mast'); } }
  // ---- Weidezaeune
  const zn = []; for (const [id, f0, f1, sd] of [['pass', .60, .71, 1], ['pass', .62, .72, -1], ['schotter', .80, .97, 1], ['tal', .60, .72, 1], ['tal', .72, .80, -1], ['crosszu', .1, .8, 1]]) { const r = world.roads.find(q => q.id === id), n = r.s.length; for (let i = f0 * n | 0; i < f1 * n; i++) { const q = r.s[i], o = r.w / 2 + 3.2, x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd; if (roadGap(x, z) < 2.5 || !free(x, z, 3) || lane(x, z, 5)) continue; const y = gh(x, z), x2 = x + q.dx * 1.5, z2 = z + q.dz * 1.5; zn.push({ x, z, y, yaw: Math.atan2(-q.dz, q.dx) }); world.addCircle(x, z, .45, y + .9, 'zaun'); world.addCircle(x2, z2, .45, y + .9, 'zaun'); } } inst('zaun', zn);

  // ---- Almen: Kuehe, Zaeune, Heuballen, Baenke, Felsen
  const cows = []; for (let i = 0; i < 34 && cows.length < 24; i++) { const a = i < 18, x = a ? -30 + (R() - .5) * 120 : 40 + (R() - .5) * 110, z = a ? -330 + (R() - .5) * 70 : 85 + (R() - .5) * 50; if (roadGap(x, z) < 5 || !free(x, z, 3) || world.ramps.some(q => Math.hypot(q.x - x, q.z - z) < 26)) continue; cows.push({ x, z, y: gh(x, z) - .03, yaw: R() * 6.3 }); world.addCircle(x, z, .75, gh(x, z) + 1.5, 'kuh'); }
  for (const [cx, cz, rr, nn] of [[-1450, 60, 330, 14], [250, 1500, 320, 12], [-1640, -800, 170, 8], [1150, 1500, 190, 8]]) for (let i = 0, c = 0; i < nn * 4 && c < nn; i++) { const x = cx + (R2() - .5) * 2 * rr, z = cz + (R2() - .5) * 2 * rr; if (roadGap(x, z) < 6 || !free(x, z, 3) || world.rdist(x, z) < 6 || world.ramps.some(q => Math.hypot(q.x - x, q.z - z) < 26)) continue; cows.push({ x, z, y: gh(x, z) - .03, yaw: R2() * 6.3 }); world.addCircle(x, z, .75, gh(x, z) + 1.5, 'kuh'); c++; }
  inst('kuh', cows); world.cows = cows;
  const hb = []; for (let i = 0; i < 90 && hb.length < 34; i++) { const x = -260 + R() * 420, z = 60 + R() * 300; if (roadGap(x, z) < 6 || !free(x, z, 4) || Math.hypot(x - PARK.x, (z - PARK.z) * 1.4) < 78 || world.ramps.some(q => Math.hypot(q.x - x, q.z - z) < 24)) continue; hb.push({ x, z, y: gh(x, z), yaw: R() * 3 }); world.addCircle(x, z, .75, gh(x, z) + 1.2, 'heu'); } inst('ballen', hb);
  const fe = []; for (let i = 0; i < 260; i++) { const x = (R() - .5) * 1150, z = (R() - .5) * 1150; if (roadGap(x, z) < 5 || !free(x, z, 4) || world.ramps.some(q => Math.hypot(q.x - x, q.z - z) < 26) || Math.hypot(x - PARK.x, z - PARK.z) < 80) continue; const h = gh(x, z); if (h < 30 && R() < .75) continue; const s = .5 + R() * 1.6; fe.push({ x, z, y: h - .1, yaw: R() * 6, s }); world.addCircle(x, z, s * .85, h + s * .6, 'fels'); } inst('fels', fe);
  inst('bank', [[14, 149, 3], [-8, 141, 3], [250, 160, 1.8], [248, 220, 1.2], [-2, -345, 2.4], [30, -335, .4]].filter(q => roadGap(q[0], q[1]) > 1).map(([x, z, yaw]) => ({ x, z, yaw, y: gh(x, z) })));
  { // Westtal und Suedtal: Heuballen, Felsen am Almhang und im Bach, Baenke an den Aussichtspunkten
    const hb2 = [], fe2 = [], bk = [];
    for (const [cx, cz, rr] of [[-1450, 120, 380], [250, 1500, 360]]) for (let i = 0, c = 0; i < 90 && c < 18; i++) { const x = cx + (R2() - .5) * 2 * rr, z = cz + (R2() - .5) * 2 * rr; if (roadGap(x, z) < 6 || !free(x, z, 4) || world.rdist(x, z) < 8 || world.ramps.some(q => Math.hypot(q.x - x, q.z - z) < 24)) continue; hb2.push({ x, z, y: gh(x, z), yaw: R2() * 3 }); world.addCircle(x, z, .75, gh(x, z) + 1.2, 'heu'); c++; }
    for (const [x0, x1, z0, z1] of [[-2050, -900, -1350, -380], [740, 1750, 950, 2050]]) for (let i = 0, c = 0; i < 900 && c < 150; i++) { const x = lerp(x0, x1, R2()), z = lerp(z0, z1, R2()), h = gh(x, z); if (h < 18 || roadGap(x, z) < 5 || !free(x, z, 4) || world.rdist(x, z) < 4) continue; const sc = .5 + R2() ** 2 * 2.4; fe2.push({ x, z, y: h - .15, yaw: R2() * 6, s: sc }); world.addCircle(x, z, sc * .85, h + sc * .6, 'fels'); c++; }
    for (const rv of world.rivers) for (let i = 3; i < rv.s.length - 3; i += 4) { if (R2() < .35) continue; const q = rv.s[i], o = (R2() - .5) * (rv.w + 7), x = q.x - q.dz * o, z = q.z + q.dx * o; if (roadGap(x, z) < 4) continue; const sc = .45 + R2() * 1.1, h = world.terrain(x, z); fe2.push({ x, z, y: h - .1, yaw: R2() * 6, s: sc }); world.addCircle(x, z, sc * .8, h + sc * .6, 'fels'); }
    for (const id of ['westberg', 'suedberg']) { const r = world.roads.find(q => q.id === id), q = r.s.at(-1), b = r.s[r.s.length - 12]; for (const o of [-6, 6]) { const x = q.x - q.dz * o + q.dx * 4, z = q.z + q.dx * o + q.dz * 4; bk.push({ x, z, y: gh(x, z), yaw: Math.atan2(b.x - q.x, b.z - q.z) }); } }
    for (const l of world.lakes) for (const a of [1.6, 3.3, 4.7]) { const x = l.x + Math.cos(a) * (l.r + 9), z = l.z + Math.sin(a) * (l.r + 9); if (roadGap(x, z) > 2 && free(x, z, 2)) bk.push({ x, z, y: gh(x, z), yaw: Math.atan2(l.x - x, l.z - z) + Math.PI }); }
    inst('ballen', hb2); inst('fels', fe2); inst('bank', bk);
  }

  // ---- Baeume: nahe als Modell, ferne als gerendertes Bild
  const kinds = ['fichteA', 'fichteB', 'laubA', 'laubB'], HT = [14.6, 10.5, 11.6, 8.4], T4 = [[], [], [], []], want = [5200, 10500, 17000][q] * (SIZE / 2450) ** 2; let cnt = 0; // gleiche Dichte auf der groesseren Welt
  for (let i = 0; i < 141000 * (SIZE / 2450) ** 2 && cnt < want; i++) {
    const x = (R() - .5) * (SIZE - 30), z = (R() - .5) * (SIZE - 30), f = world.forest(x, z); if (f < .55 && R() > (f < .42 ? .012 : .07)) continue;
    const i0 = Math.round((x + HALF) / CELL), j0 = Math.round((z + HALF) / CELL), hh = world.terrain(x, z); if (world.RD[j0 * M + i0] < 5 || world.D[j0 * M + i0] < 5.5 || world.TU[j0 * M + i0] && world.D[j0 * M + i0] < 22 || Math.abs(x - FELD.x) < FELD.w / 2 + 8 && Math.abs(z - FELD.z) < APRON.back + 4 || x > 780 && Math.abs(x - BRUCH.x) < BRUCH.w / 2 + 8 && Math.abs(z - BRUCH.z) < BRUCH.d / 2 + 8 || Math.hypot(x - LAKE2.x, z - LAKE2.z) < LAKE2.r * 1.6 && hh < LAKE2.y + 1.6) continue; if (hh < WATER + 2 || hh > 158 || nrm(i0, j0).y < .74) continue;
    if (Math.abs(x - PARK.x) < 72 && Math.abs(z - PARK.z) < 54 || Math.abs(x - KART.x) < KART.w / 2 && Math.abs(z - KART.z) < KART.d / 2 || !free(x, z, 4) || world.ramps.some(q => Math.hypot(q.x - x, q.z - z) < 12 || (a => a > -42 && a < 80 && Math.abs((x - q.x) * -q.fz + (z - q.z) * q.fx) < 7)((x - q.x) * q.fx + (z - q.z) * q.fz))) continue;
    const leaf = hh < 30 && R() < (f < .55 ? .6 : .14), k = (leaf ? 2 : 0) + (R() < .45 ? 1 : 0); T4[k].push({ x, y: hh - .12, z, yaw: R() * 6.3, s: .72 + R() * .55, sy: .9 + R() * .25, c: R() }); world.addCircle(x, z, leaf ? .26 : .24, hh + 6, 'baum'); cnt++;
  }
  // Hecken und Büsche entlang der Talstraßen und Feldraine (kleine Laubbäume, ohne Kollision)
  for (const r of world.roads) { if (!['tal', 'gasse', 'schotter', 'seeweg', 'dorf', 'ring', 'westring', 'suedring', 'westschotter'].includes(r.id)) continue; const n = r.s.length;
    for (let i = 3; i < n - 3; i += 2) { if (R() > .16) continue; const q = r.s[i], sd = R() < .5 ? 1 : -1, o = r.w / 2 + 4 + R() * 7, x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd, hh = world.terrain(x, z);
      if (roadGap(x, z) < 3.5 || !free(x, z, 3) || hh < WATER + 2 || world.rdist(x, z) < 3 || lane(x, z, 6)) continue;
      for (let k = 0; k < 2 + R() * 3; k++) T4[2 + (R() < .5 ? 1 : 0)].push({ x: x + q.dx * k * 1.6, y: world.terrain(x + q.dx * k * 1.6, z + q.dz * k * 1.6) - .5, z: z + q.dz * k * 1.6, yaw: R() * 6.3, s: .2 + R() * .14, sy: .7 + R() * .3, c: R() }); } }
  const pm = plantMat(TX.plants), tint = (c, o) => o.setRGB(1.0 + c * .5, 1.05 + c * .4, .95 + c * .3), tc = new THREE.Color(), cap = [420, 700, 1000][q], Rn = [62, 95, 125][q];
  const near = kinds.map((n, k) => { let g; trees.getObjectByName(n).traverse(o => { if (o.isMesh) g = o.geometry.clone(); }); const p = g.attributes.position, nn = new Float32Array(p.count * 3), v = new THREE.Vector3(); g.computeBoundingBox(); const top = g.boundingBox.max.y; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); if (k < 2) v.set(v.x, .55 + Math.hypot(v.x, v.z) * .2, v.z).normalize(); else { v.y -= top * .56; v.normalize(); v.y += .45; v.normalize(); } v.toArray(nn, i * 3); } g.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); const im = new THREE.InstancedMesh(g, pm, cap); im.count = 0; im.frustumCulled = false; im.castShadow = true; im.receiveShadow = !low; im.setColorAt(0, tc); scene.add(im); return im; });
  { // ein einziges Mesh fuer alle fernen Baeume
    const g = new THREE.PlaneGeometry(1, 1); g.translate(0, .5, 0); const ig = new THREE.InstancedBufferGeometry(); ig.index = g.index; ig.setAttribute('position', g.attributes.position); ig.setAttribute('uv', g.attributes.uv); ig.setAttribute('normal', g.attributes.normal); const A = [], B = [], C3 = []; T4.forEach((l, k) => l.forEach(t => { A.push(t.x, t.y + .1, t.z); B.push(HT[k] * t.s / 2, HT[k] * t.s * t.sy, k, t.c); tint(t.c, tc); C3.push(tc.r, tc.g, tc.b); })); ig.setAttribute('ip', new THREE.InstancedBufferAttribute(new Float32Array(A), 3)); ig.setAttribute('iq', new THREE.InstancedBufferAttribute(new Float32Array(B), 4)); ig.setAttribute('ic', new THREE.InstancedBufferAttribute(new Float32Array(C3), 3)); ig.instanceCount = A.length / 3;
    const m = new THREE.MeshStandardMaterial({ map: TX.far, alphaTest: .4, roughness: 1, side: THREE.DoubleSide }); m.onBeforeCompile = s => { s.uniforms.nC = nearC; s.uniforms.nR = nearR; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 ip,ic;attribute vec4 iq;varying vec3 vT;uniform vec3 nC;uniform float nR;').replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv=vec2((uv.x*.98+.01+iq.z)*.25,1.-uv.y);vT=ic;').replace('#include <beginnormal_vertex>', 'vec3 td=cameraPosition-ip;td.y=0.;td=normalize(td);vec3 objectNormal=normalize(vec3(td.x*.5,.75,td.z*.5)+cross(vec3(0,1,0),td)*position.x*1.1);').replace('#include <begin_vertex>', 'float hide=step(nR,distance(ip.xz,nC.xz));vec3 transformed=(ip+cross(vec3(0,1,0),td)*position.x*iq.x+vec3(0,position.y*iq.y,0))*1.;transformed=mix(vec3(0,-900.,0),transformed,hide);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vT;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=vT;').replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal=normalize(vNormal);'); };
    const me = new THREE.Mesh(ig, m); me.frustumCulled = false; scene.add(me);
  }
  nearR.value = Rn; let lx = 1e9, lz = 1e9; up.lod = (x, z) => {
    if (Math.hypot(x - lx, z - lz) < 9) return; lx = x; lz = z; nearC.value.set(x, 0, z); T4.forEach((l, k) => { const im = near[k]; let n = 0; for (const t of l) { const d = Math.hypot(t.x - x, t.z - z); if (d >= Rn || n >= cap) continue; dummy.position.set(t.x, t.y, t.z); dummy.rotation.set(0, t.yaw, 0); dummy.scale.set(t.s, t.s * t.sy, t.s); dummy.updateMatrix(); im.setMatrixAt(n, dummy.matrix); tint(t.c, tc); im.setColorAt(n++, tc); } im.count = n; im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; });
  };

  // ---- Gras rund um den Spieler
  { const n = [1500, 4600, 9000][q], W = [26, 36, 48][q], mk = (u0, fl) => { const g = new THREE.BufferGeometry(), p = [], u = [], nn = [], ix = []; for (let k = 0; k < 2; k++) { const a = k * Math.PI / 2 + .4, c = Math.cos(a) * .42, s = Math.sin(a) * .42, b = k * 4; p.push(-c, 0, -s, c, 0, s, c, fl, s, -c, fl, -s); u.push(u0 + .01, .5, u0 + .24, .5, u0 + .24, .256, u0 + .01, .256); for (let i = 0; i < 4; i++) nn.push(0, 1, 0); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; };
    const gm = plantMat(TX.plants, { sway: '.06*position.y', at: .35 }), Q = rng(6), F = []; for (const [u0, hh, cn] of [[.5, .40, n * .86 | 0], [.75, .46, n * .14 | 0]]) { const im = new THREE.InstancedMesh(mk(u0, hh), gm, cn); im.frustumCulled = false; im.receiveShadow = true; im.setColorAt(0, tc); scene.add(im); F.push([im, Array.from({ length: cn }, () => ({ u: Q() * W, v: Q() * W, r: Q() * 6.3, s: .55 + Q() * .75, c: Q(), kx: 1e9, kz: 1e9 }))]); }
    up.grass = (px, pz) => { for (const [im, O] of F) { let ch = false; for (let i = 0; i < O.length; i++) { const o = O[i], kx = Math.round((px - o.u) / W), kz = Math.round((pz - o.v) / W); if (kx === o.kx && kz === o.kz) continue; o.kx = kx; o.kz = kz; ch = true; const x = o.u + kx * W, z = o.v + kz * W, g = world.ground(x, z, true), ok = g.type === 'grass' && g.d > .5 && world.rdist(x, z) > 1.5 && !(g.d < 8 && world.TU[Math.round((z + HALF) / CELL) * (N + 1) + Math.round((x + HALF) / CELL)]) && g.h > WATER + .5 && g.h < 145 && !(world.forest(x, z) > .6 && o.c > .4); dummy.position.set(x, g.h - .03, z); dummy.rotation.set(0, o.r, 0); dummy.scale.setScalar(ok ? o.s * (g.d < 1.4 ? .6 : 1) : 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); tc.setRGB(1.45 + o.c * .5, 1.5 + o.c * .4, 1.15 + o.c * .4); im.setColorAt(i, tc); } if (ch) { im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true; } } }; }
  up.extra = { gh, free, roadGap, lane };
  up.tick = dt => { wind.value += dt; if (up.riverN) up.riverN.offset.y -= dt * .5; TX.water_n.offset.set(wind.value * .006, wind.value * .009); };
  return up;
}

export function makeSky(scene, renderer, q = 2) {
  const sun = new THREE.Vector3(-.45, .62, .5).normalize();
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { s: { value: sun } }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 d;uniform vec3 s;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.1+7.;a*=.5;}return v;}
    void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.60,.76,.90),vec3(.10,.30,.68),pow(y,.55));float k=max(dot(v,s),0.);c+=vec3(1.,.8,.5)*(pow(k,9.)*.18+pow(k,900.)*6.);
    if(v.y>.02){vec2 p=v.xz/(v.y+.12)*1.5;float f=fb(p);float m=smoothstep(.50,.78,f)*smoothstep(.02,.2,v.y);c=mix(c,mix(vec3(.78,.84,.9),vec3(1.15),smoothstep(.5,.9,f-.12+fb(p+s.xz*.18)*.25)),m*.9);}gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), mat); dome.frustumCulled = false; dome.renderOrder = -1;
  const es = new THREE.Scene(); es.add(dome); const gnd = new THREE.Mesh(new THREE.CircleGeometry(45, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#59683f' })); gnd.position.y = -3; es.add(gnd);
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(es, .02).texture; scene.environmentIntensity = .8; pm.dispose();
  scene.add(dome); scene.fog = new THREE.Fog('#a9c6dd', 220, 1500);
  const L = new THREE.DirectionalLight('#fff1d8', 3.3); L.castShadow = true; const c = L.shadow.camera; c.left = c.bottom = -34; c.right = c.top = 34; c.near = 1; c.far = 190; L.shadow.mapSize.set(2048, 2048); L.shadow.bias = -.0004; L.shadow.normalBias = .035; scene.add(L, L.target);
  if (q === 0) L.shadow.mapSize.set(1024, 1024);
  scene.add(new THREE.HemisphereLight('#bcd8f5', '#6b7a45', .55));
  return (x, y, z) => { const g = 68 / 2048 * 4; x = Math.round(x / g) * g; z = Math.round(z / g) * g; L.target.position.set(x, y, z); L.position.set(x + sun.x * 95, y + sun.y * 95, z + sun.z * 95); };
}

// ---------------------------------------------------------------- Tunnel
function ribbon(rows, uv, idxFlip) { const p = [], u = [], ix = [], n = rows[0].length; rows.forEach((r, i) => r.forEach((q, k) => { p.push(...q); u.push(...uv(i, k, q)); if (i < rows.length - 1 && k < n - 1) { const a = i * n + k; idxFlip ? ix.push(a, a + n, a + 1, a + 1, a + n, a + n + 1) : ix.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); } })); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; }
function buildTunnels(world, scene) {
  const tubeM = new THREE.MeshStandardMaterial({ color: '#b9b4a8', map: TX.plaster, normalMap: TX.plaster_n, roughness: .95, side: THREE.DoubleSide, emissive: '#3a3122', emissiveIntensity: .55 }), wallM = new THREE.MeshStandardMaterial({ map: TX.stone, normalMap: TX.stone_n, color: '#d8d4cb', roughness: .95, side: THREE.DoubleSide }), capM = groundMat(false, true), lamps = [];
  for (const r of world.roads) for (const [a, b] of r.tuns || []) {
    const W = r.w / 2 + 1.5, S = r.s.slice(a, b + 1), at = (q, o, y) => [q.x - q.dz * o, y, q.z + q.dx * o], arch = []; arch.push([-W, -.4], [-W, 1.4], [-W, 2.9]); for (let k = 1; k < 10; k++) { const t = Math.PI * (1 - k / 10); arch.push([Math.cos(t) * W, 2.9 + Math.sin(t) * 3.1]); } arch.push([W, 2.9], [W, 1.4], [W, -.4]);
    const tube = new THREE.Mesh(ribbon(S.map(q => arch.map(([o, y]) => at(q, o, q.h + y))), (i, k) => [i * r.step / 3, k * .55]), tubeM); tube.castShadow = true; tube.receiveShadow = true; scene.add(tube);
    S.forEach((q, i) => { if (i % 3 === 1) lamps.push([...at(q, 0, q.h + 5.78), Math.atan2(-q.dx, -q.dz)]); for (const s of [1, -1]) if (i % 1 === 0) { world.addCircle(...(v => [v[0], v[2]])(at(q, s * (W + .55), 0)), .62, q.h + 5, 'tunnel'); } });
    // Bergruecken darueber
    const O = []; for (let o = -22; o <= 22.1; o += 2) O.push(o); const cap = ribbon(S.map(q => O.map(o => { const v = at(q, o, 0), e = Math.abs(o) > 21; v[1] = world.top(v[0], v[2]) + (e ? -1.2 : .14); return v; })), () => [0, 0]); const n = cap.attributes.position.count, cl = new Float32Array(n * 3), N3 = cap.attributes.normal, c = new THREE.Color(), g = new THREE.Color('#547433'), rk = new THREE.Color('#8b8a84'), sn = new THREE.Color('#f3f6fa'); for (let i = 0; i < n; i++) { if (N3.getY(i) < 0) N3.setXYZ(i, -N3.getX(i), -N3.getY(i), -N3.getZ(i)); const h = cap.attributes.position.getY(i); c.copy(g).lerp(rk, Math.max(sstep(.17, .33, 1 - N3.getY(i)), sstep(125, 165, h) * .8)).lerp(sn, sstep(165, 205, h) * sstep(.55, .3, 1 - N3.getY(i))); c.toArray(cl, i * 3); } cap.setAttribute('color', new THREE.BufferAttribute(cl, 3)); cap.setAttribute('mud', new THREE.BufferAttribute(new Float32Array(n), 1)); const cm = new THREE.Mesh(cap, capM); cm.receiveShadow = true; scene.add(cm);
    // Portale aus Stein
    for (const [q, d] of [[S[0], -1], [S.at(-1), 1]]) {
      const rows = [[], []]; for (let o = -21; o <= 21.01; o += .5) { const v = at(q, o, 0), t = world.top(v[0], v[2]) + .55, inn = Math.abs(o) < W, lo = inn ? q.h + 2.9 + 3.1 * Math.sqrt(1 - (o / W) ** 2) : Math.min(world.terrain(v[0], v[2]), world.terrain(v[0] + q.dx * d * 5, v[2] + q.dz * d * 5)) - 1.5; const e = d * .05; rows[0].push([v[0] + q.dx * e, Math.min(lo, t), v[2] + q.dz * e]); rows[1].push([v[0] + q.dx * e, t, v[2] + q.dz * e]); if (Math.abs(Math.abs(o) - W) < .26) rows[0].at(-1)[1] = q.h - 1; }
      const g = ribbon(rows, (i, k, v) => [k * .5 / 3.2, v[1] / 3.2], false), w = new THREE.Mesh(g, wallM); w.receiveShadow = w.castShadow = true; scene.add(w);
      const ring = [0, .7].map(z => [[W, 0], [W + .75, .45]].map(([ww, hh]) => [z, ww, hh])).flat(), prof = (z, ww, hh) => { const P = []; P.push(at(q, -ww, q.h - .5)); for (let k = 0; k <= 12; k++) { const t = Math.PI * (1 - k / 12); P.push(at(q, Math.cos(t) * ww, q.h + 2.9 + Math.sin(t) * (3.1 + hh))); } P.push(at(q, ww, q.h - .5)); return P.map(v => [v[0] + q.dx * d * z, v[1], v[2] + q.dz * d * z]); }, K = [prof(.0, W, 0), prof(.7, W, 0), prof(.7, W + .8, .7), prof(0, W + .8, .7)];
      const rm = new THREE.Mesh(ribbon(K, (i, k) => [k * .5, i * .4]), tubeM); rm.castShadow = true; scene.add(rm);
    }
  }
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(.28, .09, 1.7), new THREE.MeshBasicMaterial({ color: '#fff0c9' }), lamps.length), o = new THREE.Object3D(); lamps.forEach((l, i) => { o.position.set(l[0], l[1], l[2]); o.rotation.y = l[3]; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.computeBoundingSphere(); scene.add(im);
}
// ---------------------------------------------------------------- Flugplatz
function buildField(world, scene, inst) {
  const y = world.feldH, z0 = FELD.z, M = (c, r = .85, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m }), add = (g, m, x, yy, z, ry = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, yy, z); q.rotation.y = ry; q.castShadow = q.receiveShadow = true; scene.add(q); return q; };
  const wht = new THREE.MeshStandardMaterial({ color: '#e6e5de', roughness: .8 }), flat = (x, z, w, d, m = wht) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), m); q.position.set(x, y + .022, z); q.receiveShadow = true; scene.add(q); };
  for (const s of [1, -1]) for (let i = 0; i < 8; i++) flat(s * 258, z0 - 9.6 + i * 2.75, 16, 1.25);
  const txt = (t, x, z, w, h, ry = -Math.PI / 2) => { const tx = canvasTex(512, 160, (g, W, H) => { g.fillStyle = '#e6e5de'; g.font = '800 130px "Barlow Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, W / 2, H / 2 + 6); }, false), q = new THREE.Mesh(new THREE.PlaneGeometry(w, h).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: .8 })); q.position.set(x, y + .026, z); q.rotation.y = ry; scene.add(q); };
  flat(-212, z0, .7, 22); txt('START', -206, z0, 12, 4); flat(188, z0, .7, 22); flat(190, z0, .7, 22); txt('ZIEL', 181, z0, 12, 4); for (const d of [100, 200, 300]) { flat(-212 + d, z0, .25, 22); txt(d + ' m', -216 + d, z0 + 7.4, 5, 2); }
  // Betonvorfeld und Standplatzmarkierungen
  const apron = new THREE.BoxGeometry(2*APRON.halfWidth,.23,APRON.back-APRON.front);
  add(apron,M('#74777b'),FELD.x,y-.115,z0+(APRON.back+APRON.front)/2);
  const gold = M('#ffc941');
  for(const x of [-92,-58,-28,24,58,88]){
    flat(x,z0+16,.16,7,gold);
    flat(x,z0+19.5,4,.16,gold);
  }
  flat(0,z0+14,2*APRON.halfWidth,.18,gold);
  // Hangars
  const tin = M('#9aa3a8', .55, .5), dark = M('#23272b', .9), wall = M('#c9ccc8', .8); for (const [x, c] of [[-92, '#b3262c'], [-58, '#2c4f7c'], [58, '#3f6b47']]) {
    const z = z0 + 27, W = 11, D = 18, roof = add(new THREE.CylinderGeometry(W, W, D, 24, 1, true, Math.PI / 2, Math.PI).rotateX(Math.PI / 2).scale(1, .62, 1), new THREE.MeshStandardMaterial({ color: c, roughness: .6, metalness: .3, side: THREE.DoubleSide }), x, y, z + 4);
    add(new THREE.CircleGeometry(W,24,0,Math.PI).scale(1,.62,1),wall,x,y,z+4+D/2-.05);
    add(new THREE.CircleGeometry(W, 24, 0, Math.PI).scale(1, .62, 1), wall, x, y, z + 4 - D / 2 + .05, Math.PI); add(new THREE.BoxGeometry(13, 4.6, .1), dark, x, y + 2.3, z + 4 - D / 2 - .03); for (const q of [-1, 1]) add(new THREE.BoxGeometry(3.4, 4.6, .16), tin, x + q * 4.9, y + 2.3, z + 4 - D / 2 - .12); world.addBox(x, z + 4, 0, W, D / 2, y + 6, 'haus');
  }
  // Kleinflugzeuge aus einfachen Teilen
  const plane = (x, z, ry, c) => { const G = new THREE.Group(), a = M(c, .35, .1), w = M('#f2f1ec', .4), gl = new THREE.MeshStandardMaterial({ color: '#223038', roughness: .1, metalness: .4 }), P = (g, m, px, py, pz, rx = 0, ry_ = 0, rz = 0) => { const q = new THREE.Mesh(g, m); q.position.set(px, py, pz); q.rotation.set(rx, ry_, rz); q.castShadow = true; G.add(q); };
    const pr = [[.02, 3.6], [.16, 3.3], [.34, 2.2], [.50, 1.0], [.56, 0], [.55, -.9], [.48, -1.5], [.40, -1.9], [.16, -2.05], [0, -2.1]].map(v => new THREE.Vector2(v[0], v[1])); P(new THREE.LatheGeometry(pr, 18).rotateX(Math.PI / 2).scale(.95, 1.15, 1), w, 0, 1.25, 0); P(new THREE.SphereGeometry(.52, 16, 10).scale(.92, .8, 1.5), gl, 0, 1.62, -.35); P(new THREE.BoxGeometry(9.4, .14, 1.35), w, 0, 2.12, -.35); P(new THREE.BoxGeometry(9.42, .15, .3), a, 0, 2.12, -.95); P(new THREE.BoxGeometry(2.9, .08, .75), w, 0, 1.38, 3.2); P(new THREE.BoxGeometry(.09, 1.25, .85), a, 0, 1.95, 3.25); P(new THREE.CylinderGeometry(.16, .05, .35, 12).rotateX(Math.PI / 2), a, 0, 1.25, -2.2); P(new THREE.BoxGeometry(1.75, .12, .04), M('#17181a'), 0, 1.25, -2.28, 0, 0, .5);
    for (const q of [1, -1]) { P(new THREE.CylinderGeometry(.03, .03, 1.75, 6), a, q * 1.25, 1.55, -.35, 0, 0, q * -1.0); P(new THREE.CylinderGeometry(.035, .035, .95, 6), w, q * .55, .66, -.2, 0, 0, q * .75); P(new THREE.TorusGeometry(.17, .075, 8, 16).rotateY(Math.PI / 2), M('#17181a'), q * .88, .25, -.2); } P(new THREE.CylinderGeometry(.03, .03, .7, 6), w, 0, .6, -1.5); P(new THREE.TorusGeometry(.14, .065, 8, 16).rotateY(Math.PI / 2), M('#17181a'), 0, .21, -1.5); G.position.set(x, y, z); G.rotation.y = ry; scene.add(G); world.addBox(x, z, ry, 1.1, 3, y + 2.4, 'haus'); for (const q of [-1, 1]) for (const e of [2, 3.2, 4.3]) world.addCircle(x + Math.cos(ry) * e * q, z - Math.sin(ry) * e * q, .35, 0, 'mast'); };
  plane(-28, z0 + 22, .5, '#c4161d'); plane(24, z0 + 21, -.35, '#1742c8'); plane(88, z0 + 22, 2.6, '#d9a520');
  // Windsack und Anzeigetafel
  add(new THREE.CylinderGeometry(.05, .07, 6, 8), wht, 120, y + 3, z0 + 18); const so = add(new THREE.CylinderGeometry(.42, .22, 2.3, 12, 3, true).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, color: '#f0641e', roughness: .9 }), 121.2, y + 5.8, z0 + 18); so.rotation.z = -.16; world.addCircle(120, z0 + 18, .15, y + 6, 'mast');
  const bt = canvasTex(1024, 200, (g, W, H) => { g.fillStyle = '#15161a'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.font = 'italic 800 120px "Barlow Condensed",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('400 METER', W / 2, H / 2 + 6); }, false); for (const x of [-212, 189]) { for (const s of [1, -1]) { add(new THREE.BoxGeometry(.4, 7, .4), M('#c4161d'), x, y + 3.5, z0 + s * 13); world.addCircle(x, z0 + s * 13, .35, 99, 'mast'); } for (const k of [1, -1]) add(new THREE.PlaneGeometry(26, 2), new THREE.MeshStandardMaterial({ map: bt, roughness: .6 }), x + k * .22, y + 6.6, z0, k * Math.PI / 2); add(new THREE.BoxGeometry(.4, 2.1, 26), M('#15161a'), x, y + 6.6, z0); }
}
