import { fitExhaust } from './exhaust-kit.js';
import { systemFor, ownsSystem } from './credits.js';
import { engine } from './engine.js';
import * as THREE from 'three';
import { SPECS } from './bike.js';
// Werkstatt: Teile, Preise, Leistung, Klang und Lack. Muenzen gibt es nur fuer Wheelies.
const F = { gelse: 1, gams: .6, hornisse: .75, krampus: 1, lawine: 1, foehn: 1.25 };
export const SLOTS = [
  ['hdr', 'Krümmer', { S: ['Serie', 0], B: ['KRACHER Edelstahl', 350, 'Zwei Kammern, dumpfer Schlag'], A: ['DONNER Titan', 450, 'Leichter und bissiger'] }],
  ['esd', 'Endschalldämpfer', { S: ['Serie', 0], B: ['KRACHER Alu', 500, 'Tief und richtig laut'], A: ['DONNER Titan', 600, 'Hell, scharf, am meisten Leistung'] }],
  ['luft', 'Luftfilter', { S: ['Serie', 0], A: ['Offener Sportfilter', 180, 'Mehr Luft, man hört ihn ansaugen'] }],
  ['map', 'Motorabstimmung', { S: ['Serie', 0], A: ['Rennabstimmung', 380, 'Mehr Druck und viel mehr Geknalle'] }],
  ['kit', 'Zylinder', { S: ['Serie', 0], A: ['Rennzylinder mit Kolben', 1400, 'Der große Brocken'] }],
  ['ritz', 'Übersetzung', { S: ['Serie', 0], K: ['Kurz', 160, 'Mehr Zug, leichter aufs Hinterrad'], L: ['Lang', 160, 'Mehr Topspeed'] }],
  ['reif', 'Reifen', { S: ['Serie', 0], A: ['Slicks', 260, 'Mehr Grip am Asphalt, weniger in der Wiesen'], C: ['Crossreifen', 260, 'Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt'] }],
];
// Fuers Moped gibt es eigene Teile: groessere Zylinder und einen dicken Sportkruemmer
const MOPED = [
  ['kit', 'Zylinder', { S: ['50 ccm Serie', 0], A: ['70 ccm Sportzylinder', 320, 'Dreht viel höher, geht endlich bergauf'], B: ['100 ccm Rennmotor', 900, 'Wassergekühlt, mit Kühler hinterm Beinschild'], C: ['125 ccm Big-Bore Rennmotor', 1600, 'Membraneinlass, riesiger Vergaser. Geht wie die Hölle'] }],
  ['gang', 'Getriebe', { S: ['2-Gang Automatik', 0, 'Schaltet von selber'], A: ['4-Gang Handschaltung', 250, 'Selber schalten, kürzer abgestuft, mehr Topspeed'], B: ['6-Gang Renngetriebe', 600, 'Eng gestuft, zieht in jedem Gang, am meisten Topspeed'] }],
  ['hdr', 'Krümmer', { S: ['Serie', 0], B: ['KRACHER Fetter Sportkrümmer', 120, 'Richtig dicke Birne, viel Druck'], A: ['DONNER Titan Reso', 170, 'Dreht am höchsten, schreit am meisten'] }],
  ['esd', 'Endschalldämpfer', { S: ['Serie', 0], B: ['KRACHER Alu', 90, 'Tiefer und laut'], A: ['DONNER Titan', 120, 'Hell und scharf'] }],
  ['luft', 'Vergaser', { S: ['Serie', 0], A: ['Rennvergaser, offener Filter', 80, 'Man hört ihn richtig ansaugen'] }],
  ['map', 'Zündung', { S: ['Serie', 0], A: ['Rennzündung', 90, 'Mehr Drehzahl und mehr Geknalle'] }],
  ['ritz', 'Übersetzung', { S: ['Serie', 0], K: ['Kurz', 40, 'Mehr Zug, leichter aufs Hinterrad'], L: ['Lang', 40, 'Mehr Topspeed'] }],
  ['reif', 'Reifen', { S: ['Serie', 0], A: ['Slicks', 70, 'Mehr Grip am Asphalt, weniger in der Wiesen'], C: ['Crossreifen', 70, 'Grobe Stollen: viel Grip in Wiese, Erde und Schotter, weniger am Asphalt'] }],
];
const REIF = { A: { asphalt: 1.09, grass: .86, dirt: .88, gravel: .92 }, C: { asphalt: .88, grass: 1.6, dirt: 1.3, gravel: 1.34 } };
export const slotsOf = id => {
  const slots = profile(id) === 'gelse' ? MOPED : SLOTS;
  // Die Auspuffanlage steckt bei den Nachbauten bereits in der Modellvariante.
  const list=FLEET[id]?slots.filter(([k])=>k!=='esd'&&k!=='hdr'):slots;
  const system=systemFor(id);
  if(system)list.unshift(['esd','Auspuffanlage',{
    S:['Serie',0,'Edelstahlkrümmer und Alu-Endtopf'],
    A:[system.name,system.price,'Geschweißter Titankrümmer und FMF 4.1']
  }]);
  return [
    ['pops','Pops & Bangs',{S:['Serie',0,'Normaler Motorsound'],A:['Pops & Bangs',200,'Knallen und kurze Flammen beim Gaswegnehmen']}],
    ['hard','Drehzahlbegrenzer',{S:['Serie',0,'Normaler Begrenzer'],A:['Hardcut',300,'Harte Zündaussetzer und Knallen am Drehzahllimit']}],
    ...list
  ];
};
const MG = { hdrA: .40, hdrB: .34, esdA: .10, esdB: .08, luftA: .12, mapA: .12 }, MK = { S: 2.2, A: 5.2, B: 9.6, C: 19 };
const GAIN = { hdrA: .035, hdrB: .028, esdA: .045, esdB: .038, luftA: .02, mapA: .045, kitA: .11 };
export const price = (id, slot, o) => {
  const cost=slotsOf(id).find(s=>s[0]===slot)[2][o][1];
  if(slot==='pops'||slot==='hard'||(slot==='esd'&&systemFor(id)))return cost;
  return Math.round(cost*F[profile(id)]/10)*10;
};
export const fitOf = (save, id, t) => Object.assign({ pops:'S',hard:'S',gang:'S',hdr: 'S', esd: ownsSystem(save,id)?'A':'S', luft: 'S', map: 'S', kit: 'S', ritz: 'S', reif: 'S' }, save.fit?.[id], t);
export const owns = (save, id, slot, o) => o === 'S' ||
  (slot==='esd' && systemFor(id) ? ownsSystem(save,id) : !!save.own?.[id]?.includes(slot + o));
export const power = f => 1 + Object.keys(f).reduce((s, k) => s + (GAIN[k + f[k]] || 0), 0);
function powertrain(id,f) {
  const moped=profile(id)==='gelse';
  const multiplier=moped ? (MK[f.kit]/MK.S)*(1+Object.keys(f).reduce((s,k)=>s+(MG[k+f[k]]||0),0)) : power(systemFor(id)?{...f,esd:'S'}:f);
  return engine(id,f,multiplier,f.reif==='C');
}
export const psOf=(id,f)=>powertrain(id,f).ps;
export function specOf(id, f) {
  const S=SPECS[id], pb=S.pb&&[...S.pb];
  if(pb && f.hdr==='B'){pb[1]-=.05;pb[2]-=.05;}
  const extra={};
  if(profile(id)==='gelse'){
    const cc={S:50,A:70,B:100,C:125}[f.kit], gang={S:2,A:4,B:6}[f.gang||'S'];
    Object.assign(extra,{cc,auto:gang===2,name:S.base?S.name:S.name+' '+cc,typ:'Zweitakt · '+cc+' cm³ · '+gang+' Gänge'});
  }
  return {...S,id,pb,...extra,...powertrain(id,f),mu:REIF[f.reif],
    pops:f.pops==='A',hard:f.hard==='A',flame:id==='foehn'&&f.esd!=='S'};
}
// Klang: Serie ist gedaempft, Zubehoer macht auf. bas/mid/pk/hi sind Filter hinter dem Motor
export function toneOf(id, f) {
  const sport = ['voca','radical','puchti','rr125fmf'].includes(id) || (systemFor(id)&&f.esd==='A');
  const e = sport?'A':f.esd, h = sport?'A':f.hdr; if (profile(id) === 'gelse') return { vol: (e === 'S' ? .62 : e === 'A' ? 1 : 1.08) * (h === 'S' ? .85 : 1.05) * { S: .8, A: 1, B: 1.15, C: 1.3 }[f.kit], lp: e === 'S' ? 3400 : 20000, bas: e === 'B' ? 5 : 1, mid: h === 'B' ? [340, 4] : h === 'A' ? [620, 3] : [460, 0], pk: e === 'A' ? [2900, 3] : e === 'B' ? [1100, 2.5] : [2700, 0], hi: f.luft === 'A' ? 3 : 0, pop: (f.kit === 'S' ? 0 : h === 'S' ? .2 : .55) + (f.map === 'A' && h !== 'S' ? .3 : 0), deep: 1 }; return { vol: (e === 'S' ? (id === 'foehn' ? .46 : .60) : e === 'A' ? 1 : 1.10) * (h === 'S' ? 1 : 1.05), lp: e === 'S' ? 2900 : 20000, bas: e === 'B' ? 5 : e === 'S' ? 1.5 : 0, mid: h === 'A' ? [460, 3] : h === 'B' ? [270, 4] : [460, 0], pk: e === 'A' ? [2700, 3] : e === 'B' ? [950, 2.5] : [2700, 0], hi: f.luft === 'A' ? 3 : 0, pop: Math.min(1.35, (e === 'S' ? .10 : e === 'A' ? .72 : .85) + (h === 'S' ? 0 : .06) + (f.map === 'A' ? (e === 'S' ? .25 : .42) : 0)), deep: e === 'B' ? .87 : e === 'S' ? .95 : 1.03 };
}
export const coinsFor = m => m < 8 ? 0 : Math.round(Math.min(m, 100) / 6 + Math.max(0, Math.min(m, 400) - 100) / 4 + Math.max(0, m - 400) / 6);

// ---------------------------------------------------------------- Lack
export const STOCK = {
  gelse: { main: '#79b7a2', acc: '#f6f1e4', dark: '#1c1d20', frame: '#2a2c30', rim: '#c4c8cc', hub: '#8e9297', fork: '#b9bdc2', anod: '#b9bdc2', spring: '#d8dadc', cover: '#8c8f92', seat: '#1b1c1f', kette: '#a5894a', ritzel: '#8e9297', suit: '#3f7d6b' },
  gams: { main: '#c8101a', acc: '#c8101a', dark: '#141518', light: '#f3f2ee', num: '#f1f1ee', frame: '#b9bcc0', rim: '#15161a', hub: '#2a2b2f', fork: '#1c1d20', anod: '#1b1c1f', spring: '#c8101a', cover: '#3a3c40', seat: '#1b1c1f', kette: '#777a7e', ritzel: '#2a2b2f', suit: '#c8101a' },
  krampus: { main: '#121316', acc: '#00b8a6', dark: '#1d1f23', light: '#e9ecea', frame: '#00a594', rim: '#0b0c0e', hub: '#00a594', fork: '#b27c22', anod: '#00a594', spring: '#e8eceb', cover: '#4a4c50', seat: '#1b1c1f', kette: '#a5894a', ritzel: '#00b8a6', suit: '#00a896' },
  hornisse: { main: '#f2b705', acc: '#0b5d6b', dark: '#141518', light: '#f6f4ec', num: '#f1f1ee', frame: '#0b5d6b', rim: '#17181b', hub: '#0b5d6b', fork: '#b9bdc2', anod: '#2a2c30', spring: '#f2b705', cover: '#55585c', seat: '#1b1c1f', kette: '#a5894a', ritzel: '#0b5d6b', suit: '#e0a800' },
  lawine: { main: '#eeeff0', acc: '#1440b8', dark: '#15171c', num: '#f4f4f2', frame: '#9ea2a8', rim: '#1440b8', hub: '#1a1b1f', fork: '#b27c22', anod: '#1440b8', spring: '#f0c000', cover: '#4d463d', seat: '#1b1c1f', kette: '#a5894a', ritzel: '#1440b8', suit: '#1440b8' },
  foehn: { main: '#8f9499', acc: '#6a22e0', dark: '#141518', light: '#f2f2ef', num: '#f2f2ef', frame: '#6a22e0', rim: '#6a22e0', hub: '#1b1c20', fork: '#b9bdc2', anod: '#24272b', spring: '#f2f2ef', cover: '#2c2d31', seat: '#1b1c1f', kette: '#a5894a', ritzel: '#6a22e0', suit: '#6a22e0' },
};
for(const id of Object.keys(FLEET)) STOCK[id]=palette(id);
export const AREAS = [['main', 'Plastik'], ['acc', 'Dekor'], ['dark', 'Dunkles'], ['light', 'Schrift'], ['num', 'Nummer'], ['frame', 'Rahmen'], ['rim', 'Felgen'], ['hub', 'Naben'], ['fork', 'Gabel'], ['anod', 'Frästeile'], ['spring', 'Feder'], ['cover', 'Motor'], ['ritzel', 'Kettenrad'], ['kette', 'Kette'], ['seat', 'Sitzbank'], ['suit', 'Fahrer']];
// Feste Lackfarben zum Antippen
export const FARBEN = [['Weiß', '#f2f2ef'], ['Silber', '#b9bdc2'], ['Grau', '#5f646a'], ['Schwarz', '#141518'], ['Rot', '#d0111c'], ['Orange', '#ff6a00'], ['Gelb', '#ffc800'], ['Gold', '#b98a2e'], ['Giftgrün', '#5ed11a'], ['Dunkelgrün', '#14532d'], ['Mint', '#79b7a2'], ['Türkis', '#00a896'], ['Hellblau', '#3aa7f0'], ['Blau', '#1440b8'], ['Lila', '#6a22e0'], ['Pink', '#ff2d95']];
export const PAINT = 60, SHINE = { glanz: 'Glanz', matt: 'Matt', metallic: 'Metallic' };
export const paintOf = (save, id, d) => ({ ...STOCK[id], fin: 'glanz', ...save.paint?.[id], ...d });
const C = h => new THREE.Color(h), DIRECT = { main: 'main', accp: 'acc', dark: 'dark', frame: 'frame', rim: 'rim', hub: 'hub', fork: 'fork', anod: 'anod', spring: 'spring', cover: 'cover', sprocket: 'ritzel', chain: 'kette' };
// Flaechen mit Dekor: jede Grundfarbe der Textur wird im Shader gegen die gewaehlte getauscht, Kanten und Gebrauchsspuren bleiben
function pal(m, id) {
  const S = STOCK[id], n = m.name, t = k => [S[k], k]; let L;
  if (n === 'pad') L = [[id === 'krampus' ? '#17181b' : S.acc, id === 'krampus' ? 'dark' : 'acc'], ['#ffffff', null]]; else if (n === 'seat') L = [['#1b1c1f', 'seat'], ['#111214', 'seat2'], [id === 'lawine' ? '#e9ebee' : S.acc, id === 'lawine' ? null : 'acc']];
  else { L = [t('main'), t('dark')]; if (S.acc !== S.main) L.push(t('acc')); if (S.light) L.push(t('light'), ['#ffffff', 'light']); else L.push(['#ffffff', null]); if (n.startsWith('side') && S.num) { L = L.filter(q => q[1] !== 'light'); L.push(t('num')); } }
  while (L.length < 5) L.push(L[0]); const u = { pO: { value: L.map(q => C(q[0])) }, pN: { value: L.map(q => C(q[0])) } }; m.userData.pal = { L, u };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 pO[5];uniform vec3 pN[5];').replace('#include <map_fragment>', '#include <map_fragment>\n{vec3 g=pow(max(diffuseColor.rgb,0.),vec3(.4545)),D=vec3(0.);float W=0.;for(int i=0;i<5;i++){vec3 q=g-pow(pO[i],vec3(.4545));float w=dot(q,q)+1e-4;w=1./(w*w);D+=w*(pN[i]-pO[i]);W+=w;}diffuseColor.rgb=max(diffuseColor.rgb+D/W,0.);}'); }; m.customProgramCacheKey = () => 'pal'; m.needsUpdate = true;
}
export function paint(view, id, P, hi) {
  if(FLEET[id])return paintModel(view,STOCK[id],P,hi);
  view.mats ||= (() => { const M = new Set(); view.m.traverse(o => { if (o.isMesh) M.add(o.material); }); const L = [...M].filter(m => DIRECT[m.name] || /^(shroud|side|mask|pad|seat)/.test(m.name)); for (const m of L) { m.userData.o = { r: m.roughness, m: m.metalness, c: m.clearcoat || 0 }; if (!DIRECT[m.name]) pal(m, id); } return L; })();
  for (const m of view.mats) {
    const k = DIRECT[m.name]; if (k) m.color.set(P[k]); else { const { L, u } = m.userData.pal; L.forEach((q, i) => { const c = u.pN.value[i]; if (!q[1]) c.set(q[0]); else if (q[1] === 'seat2') c.set(P.seat).multiplyScalar(.55); else c.set(P[q[1]]); }); }
    if (/^(main|accp|shroud|side|mask)/.test(m.name)) { const o = m.userData.o, f = P.fin; m.roughness = f === 'matt' ? .95 : f === 'metallic' ? .42 : o.r; m.metalness = f === 'matt' ? 0 : f === 'metallic' ? .72 : o.m; if (m.clearcoat !== undefined) m.clearcoat = !hi || f === 'matt' ? 0 : f === 'metallic' ? 1 : o.c; }
  }
}
export function mount(view, f) {
  if(systemFor(view.S.id))fitExhaust(view,f.esd==='A');
  for (const [k, s] of [['h', f.hdr], ['e', f.esd], ['z', f.kit]]) for (const v of 'SAB') { const o = view.m.getObjectByName(k + v); if (o) o.visible = v === (k === 'z' && s === 'C' ? 'B' : s); } if (f.reif === 'C' && !view.knob) view.knob = [knobs(view.wheelF, true, view.S), knobs(view.wheelR, false, view.S)]; if (view.knob) for (const k of view.knob) k.visible = f.reif === 'C'; }
// Stollen fuer die Crossreifen, sitzen auf der Rundung vom Reifen
function knobs(wheel, front, S) {
  const R = wheel.userData.radius || S.r || (front ? .30 : .305), w = S.auto ? .052 : S.base ? (front ? .055 : .069) : S.pro ? (front ? .066 : .088) : front ? .060 : .080, n = 34, st = Math.PI * 2 / n, L = [], box = new THREE.BoxGeometry(1, 1, 1), O = new THREE.Object3D(); O.rotation.order = 'XYZ';
  for (let i = 0; i < n; i++) { const a = i * st, odd = i & 1; for (const [x, d, t, bw, bl] of odd ? [[-.17, .0008, .03, .30, .62], [.17, .0008, .03, .30, .62], [-.80, .0225, .62, .26, .60], [.80, .0225, .62, .26, .60]] : [[0, 0, 0, .34, .62], [-.52, .0088, .30, .30, .66], [.52, .0088, .30, .30, .66]]) L.push([a, x * w, R - d, Math.sign(x) * t, bw * w, bl * st * R]); }
  const m = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: '#1a1b1d', roughness: .92 }), L.length), P = new THREE.Matrix4(), Q = new THREE.Matrix4();
  L.forEach(([a, x, r, t, bw, bl], i) => { P.makeRotationX(a); O.position.set(x, r - .001, 0); O.rotation.set(0, 0, -t); O.scale.set(bw, .022, bl); O.updateMatrix(); m.setMatrixAt(i, Q.multiplyMatrices(P, O.matrix)); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; wheel.add(m); return m;
}
export const areaOf = n => DIRECT[n] || (/^(shroud|side|mask)/.test(n) ? 'main' : n === 'seat' ? 'seat' : n === 'pad' ? 'acc' : null);
import { FLEET, profile, palette, paintModel } from './fleet.js';
