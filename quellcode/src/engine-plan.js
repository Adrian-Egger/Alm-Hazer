// Zerlegepläne der Motoren, Schritt für Schritt wie in Werkstatthandbuch und Videos.
// Quellen: Maxiscoot-Anleitung AM6 (4 Kopfmuttern, Polradabzieher, 3+3 Statorschrauben,
// 4 Kupplungsschrauben, 13 Gehäuseschrauben, Gehäuse über die Welle auspressen),
// KTM 450/500 Rebuild (Ventildeckel, OT, Spanner, Nockenwelle, zuerst die kleine
// Schraube im Kettenschacht, dann Kopf über Kreuz), Yamaha YZ450F Handbuch
// (Nockenwellenlagerdeckel, Kopfschrauben in Reihenfolge je ½ Umdrehung lösen,
// erst 40 N·m dann Endwert, Gehäuseschrauben je ¼ Umdrehung).
// Schraubenzahlen ohne Quelle sind am Original orientiert und auf ± 1 genau.
import { engineOf } from './wear.js';

// Arten: bolt (Schraube), nut (Mutter), clip (Sicherungsring), plug (Schraube ist das Teil)
// Aktion nach den Schrauben: lift (abnehmen), pull (Abzieher), press (auspressen),
// turn (Kurbelwelle drehen), spring (Ventilfedern spannen)
const S = (k, name, part, tool, n, o = {}) => ({ k, name, part, tool, n, kind: 'bolt', act: 'lift', cross: false, tq: 10, need: [], fix: [], ...o });

const top2T = (o) => [
  S('kerze', 'Zündkerze', 'plug', 'Kerzenschlüssel', 1, { kind: 'plug', tq: 20 }),
  ...(o.pv ? [S('pv', 'Deckel Auslasssteuerung', 'pvcover', 'Inbus 4', 2, { need: [], tq: 6 })] : []),
  S('kopf', 'Zylinderkopf', 'head', o.headTool, o.head, { kind: o.headNut ? 'nut' : 'bolt', cross: true, tq: o.headTq, stages: o.stages || [o.headTq], need: ['kerze'], fix: [] }),
  S('zylinder', 'Zylinder', 'cyl', o.baseTool || 'Hand', o.base, { kind: 'nut', cross: o.base > 0, tq: o.baseTq || 0, need: ['kopf', ...(o.pv ? ['pv'] : [])], fix: ['zylinder'], tip: o.base ? '' : 'Der Zylinder sitzt auf denselben Stehbolzen wie der Kopf: gerade nach oben abziehen und den Kolben dabei festhalten.' }),
  S('clips', 'Sicherungsringe Kolbenbolzen', 'piston', 'Spitzzange', 2, { kind: 'clip', act: 'none', need: ['zylinder'], tip: 'Lappen in die Gehäuseöffnung, damit kein Clip hineinfällt.' }),
  S('kolben', 'Kolben, Bolzen und Ringe', 'piston', 'Bolzenauszieher', 0, { act: 'press', need: ['clips'], fix: ['kolben', 'ringe', 'lager'], ask: 'pfeil' }),
];
const top4T = (o) => [
  S('kerze', 'Zündkerze', 'plug', 'Kerzenschlüssel', 1, { kind: 'plug', tq: 11 }),
  S('vdeckel', 'Ventildeckel', 'vcover', 'Inbus 5', o.cover, { tq: 10, need: ['kerze'] }),
  S('ot', 'Kurbelwelle auf OT drehen', 'crank', 'Nuss am Polrad', 0, { act: 'turn', need: ['vdeckel'], tip: o.lock ? 'Beide Nocken zeigen vom Kipphebel weg. Dann die Arretierschraube unten am Gehäuse eindrehen.' : 'Markierungen am Nockenrad fluchten mit der Kopfdichtfläche, beide Nocken zeigen nach außen.' }),
  S('spanner', 'Steuerkettenspanner', 'tens', 'Inbus 5', o.tens, { tq: 10, need: ['ot'], tip: 'Ohne Spanner wird die Kette locker: Kette mit Draht sichern, damit sie nicht ins Gehäuse fällt.' }),
  S('bruecke', o.dohc ? 'Nockenwellenlagerdeckel' : 'Nockenwellenlagerbrücke', 'bridge', 'Inbus 5', o.bridge, { cross: true, tq: 10, need: ['spanner'], ask: 'nocken' }),
  S('nocken', o.dohc ? 'Nockenwellen (Ein- und Auslass)' : 'Nockenwelle', 'cams', 'Hand', 0, { need: ['bruecke'], ask: 'spiel' }),
  S('kopf', 'Zylinderkopf', 'head', o.headTool, o.head, { cross: true, tq: o.headTq, stages: o.stages, first: o.first || 0, need: ['nocken'], tip: o.headTip }),
  S('ventile', 'Ventile ausbauen', 'valves', 'Ventilfederspanner', o.valves || 4, { kind: 'spring', act: 'lift', need: ['kopf'], fix: ['ventile', 'einlass', 'federn', 'shims'], tip: 'Federn spannen, Keile mit dem Magnet raus. Ventile nach Einbauort sortiert ablegen!' }),
  S('zylinder', 'Zylinder', 'cyl', o.baseTool || 'Hand', o.base, { tq: 10, need: ['kopf'], fix: ['zylinder'] }),
  S('clips', 'Sicherungsringe Kolbenbolzen', 'piston', 'Spitzzange', 2, { kind: 'clip', act: 'none', need: ['zylinder'], tip: 'Lappen in die Gehäuseöffnung, damit kein Clip hineinfällt.' }),
  S('kolben', 'Kolben, Bolzen und Ringe', 'piston', 'Hand', 0, { act: 'press', need: ['clips'], fix: ['kolben', 'ringe'], ask: 'pfeil' }),
];
const bottom = (o) => [
  S('zdeckel', 'Zündungsdeckel', 'coverL', 'Inbus 5', o.zd, { tq: 10, need: [] }),
  S('polrad', 'Polrad', 'rotor', 'Nuss ' + (o.rotorNut || 17), 1, { kind: 'nut', act: 'pull', tq: o.rotorTq || 40, need: ['zdeckel'], tip: 'Polradmutter lösen, dann mit dem Abzieher abziehen. Nie mit dem Hammer aufs Polrad!' }),
  S('stator', o.puch ? 'Grundplatte mit Zündung' : 'Stator und Grundplatte', 'stator', 'Kreuzschlitz', o.st, { tq: 6, need: ['polrad'] }),
  ...(o.four ? [S('kette', 'Steuerkette und Führungsschienen', 'chain', 'Inbus 5', 2, { tq: 10, need: ['stator', 'kopf'], fix: ['kette'] })] : []),
  S('kdeckel', 'Kupplungsdeckel', 'coverR', 'Inbus 5', o.kd, { tq: 10, need: [] }),
  S('kupplung', o.puch ? 'Fliehkraftkupplung' : 'Kupplung (Druckplatte und Lamellen)', 'clutch', o.puch ? 'Nuss 14' : 'Nuss 8', o.puch ? 1 : o.cs, { kind: o.puch ? 'nut' : 'bolt', cross: !o.puch, tq: o.puch ? 35 : 8, need: ['kdeckel'] }),
  ...(o.puch ? [] : [S('korb', 'Kupplungskorb (Mutter mit Sicherungsblech)', 'basket', 'Nuss 22', 1, { kind: 'nut', tq: 60, need: ['kupplung'] })]),
  S('primaer', 'Primärrad', 'primary', 'Nuss 17', o.puch ? 0 : 1, { kind: 'nut', tq: 60, need: [o.puch ? 'kupplung' : 'korb'] }),
  S('gehaeuse', 'Motorgehäuse trennen', 'caseR', 'Inbus 5', o.cases, { cross: true, tq: 10, act: 'press', need: ['stator', 'primaer', 'kolben', ...(o.four ? ['kette'] : [])], tip: 'Alle Schrauben je ¼ Umdrehung lösen, dann die Hälften über die Welle auspressen. Nicht mit dem Schraubenzieher in die Dichtfläche!', fix: [] }),
  S('kurbel', 'Kurbelwelle und Hauptlager', 'crank', 'Presse', 0, { act: 'press', need: ['gehaeuse'], fix: ['kurbel', 'hauptlager', 'simmerringe'], tip: 'Lagersitz mit dem Heißluftfön auf ~80 °C erwärmen, dann fällt das neue Lager von selbst hinein.' }),
];

const PLANS = {
  am6: () => [...top2T({ head: 4, headNut: true, headTool: 'Nuss 13', headTq: 15, base: 0 }), ...bottom({ zd: 3, st: 6, kd: 9, cs: 4, cases: 13, rotorNut: 17 })],
  puch: () => [...top2T({ head: 4, headNut: true, headTool: 'Nuss 13', headTq: 14, base: 0 }), ...bottom({ puch: 1, zd: 3, st: 3, kd: 10, cases: 10, rotorNut: 14, rotorTq: 35 })],
  beta2t: () => [...top2T({ pv: 1, head: 6, headTool: 'Inbus 6', headTq: 25, base: 4, baseTool: 'Nuss 13', baseTq: 30 }), ...bottom({ zd: 3, st: 3, kd: 8, cs: 5, cases: 10 })],
  big2t: () => [...top2T({ pv: 1, head: 6, headTool: 'Inbus 6', headTq: 27, base: 5, baseTool: 'Nuss 13', baseTq: 35 }), ...bottom({ zd: 4, st: 3, kd: 10, cs: 6, cases: 12 })],
  beta4t: () => [...top4T({ cover: 4, tens: 2, bridge: 4, head: 6, headTool: 'Nuss 12', headTq: 22, stages: [12, 22], base: 1, lock: 0 }), ...bottom({ four: 1, zd: 6, st: 3, kd: 9, cs: 4, cases: 11, rotorNut: 22, rotorTq: 70 })],
  ktm500: () => [...top4T({ cover: 4, tens: 1, bridge: 6, head: 5, first: 1, headTool: 'Nuss 14', headTq: 50, stages: [20, 50], base: 0, lock: 1, headTip: 'Zuerst die kleine Schraube im Steuerkettenschacht! Dann die vier großen über Kreuz.' }), ...bottom({ four: 1, zd: 6, st: 3, kd: 12, cs: 6, cases: 14, rotorNut: 19, rotorTq: 60 })],
  yz450: () => [...top4T({ dohc: 1, cover: 2, tens: 2, bridge: 10, head: 6, headTool: 'Nuss 14', headTq: 50, stages: [40, 50], base: 1, lock: 0, headTip: 'Kopfschrauben in der Reihenfolge je ½ Umdrehung lösen. Beim Einbau erst alle auf 40 N·m, dann Endwert.' }), ...bottom({ four: 1, zd: 6, st: 3, kd: 10, cs: 6, cases: 12, rotorNut: 19, rotorTq: 65 })],
};
const KIND = { rr50: 'am6', radical: 'am6', voca: 'am6', puch: 'puch', puchti: 'puch', rrworks: 'beta2t', krampus: 'big2t', rr125: 'beta4t', violet: 'ktm500', yzworks: 'yz450' };
export function kindOf(id) {
  const e = engineOf(id);
  for (const [k, v] of Object.entries(KIND)) if (engineOf(k) === e) return v;
  return e.two ? 'beta2t' : 'beta4t';
}
export function planOf(id) {
  const kind = kindOf(id), steps = PLANS[kind]();
  for (const s of steps) { s.stages ||= [s.tq]; s.need = s.need.filter(k => steps.some(t => t.k === k)); }
  return { kind, steps, e: engineOf(id) };
}
// Welcher Schritt legt ein kaputtes Teil frei?
export const stepFor = (plan, key) => plan.steps.find(s => s.fix.includes(key));
// Über-Kreuz-Reihenfolge für n Schrauben im Kreis (1, gegenüber, 2, gegenüber …).
export function crossOrder(n, first = 0) {
  const ring = Array.from({ length: n - first }, (_, i) => i + first), out = [];
  for (let i = 0; out.length < ring.length; i++) { const a = ring[i], b = ring[(i + Math.floor(ring.length / 2)) % ring.length]; if (!out.includes(a)) out.push(a); if (!out.includes(b)) out.push(b); }
  return [...Array.from({ length: first }, (_, i) => i), ...out];
}
// Anziehen: die großen über Kreuz, die kleinen Zusatzschrauben zum Schluss.
export const tightOrder = (n, first = 0) => [...crossOrder(n, first).slice(first), ...Array.from({ length: first }, (_, i) => i)];
