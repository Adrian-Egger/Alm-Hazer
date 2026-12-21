// Nur die Kopie auf dem Montageständer trennen. Die Werkbank hat ihre eigene,
// mechanisch zerlegbare Geometrie und übernimmt keine fremden GLB-Inseln.
import * as THREE from 'three';

const V = new THREE.Vector3();
// Inseln über verschweißte Positionen, damit harte Kanten (doppelte Vertices) nicht trennen
function islands(g, world) {
  const pos = g.attributes.position, idx = g.index, n = pos.count, par = new Int32Array(n);
  for (let i = 0; i < n; i++) par[i] = i;
  const f = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; }, u = (a, b) => { a = f(a); b = f(b); if (a !== b) par[a] = b; };
  const seen = new Map(); for (let i = 0; i < n; i++) { const k = Math.round(pos.getX(i) * 2e4) + ',' + Math.round(pos.getY(i) * 2e4) + ',' + Math.round(pos.getZ(i) * 2e4); const j = seen.get(k); j === undefined ? seen.set(k, i) : u(i, j); }
  const T = idx ? idx.count / 3 : n / 3, I = t => idx ? idx.getX(t) : t;
  for (let t = 0; t < T; t++) { u(I(3 * t), I(3 * t + 1)); u(I(3 * t), I(3 * t + 2)); }
  const box = new Map();
  for (let i = 0; i < n; i++) { const r = f(i); V.fromBufferAttribute(pos, i).applyMatrix4(world); let b = box.get(r); if (!b) box.set(r, b = new THREE.Box3()); b.expandByPoint(V); }
  return { root: f, box, T, I };
}
// Zwei Indexlisten statt Meshkopien für jedes einzelne Gussteil.
function sub(g,tris,I){
  const out=new THREE.BufferGeometry();
  for(const [name,attr] of Object.entries(g.attributes))out.setAttribute(name,attr);
  out.setIndex(tris.flatMap(t=>[I(3*t),I(3*t+1),I(3*t+2)]));
  return out;
}

// box: Motorraum in Weltkoordinaten (Bike steht unverdreht im Ursprung)
export function cutEngine(chassis, box) {
  const parts = [];
  chassis.updateMatrixWorld(true);
  // Sammel-Mesh (chassisParts) wird räumlich geschnitten, benannte Motorteile (RR 50, Puch) gehören ganz dazu
  const ENG = /Kurbelgeh|Zylinder|Motorgeh|Luftkühlung/i, named = o => { for (let q = o; q && q !== chassis; q = q.parent) if (ENG.test(q.name)) return true; return false; };
  const meshes = []; chassis.traverse(o => { if (o.isMesh && (/chassisParts/.test(o.name) || named(o))) meshes.push(o); });
  for (const o of meshes) {
    const g = o.geometry, is = islands(g, o.matrixWorld), keep = new Set(), whole = named(o);
    const sc = (box.max.x - box.min.x) / .4;
    // Motorschutz (breiter als der Motor) und Querrohre des Rahmens gehören nicht dazu
    for (const [r, b] of is.box) { const s = b.getSize(V); if (whole ? box.containsBox(b) : box.containsBox(b) && s.x < .2 * sc && !(s.x > .14 * sc && Math.max(s.y, s.z) < .05 * sc) && !(s.y < .014 && s.z > .14)) keep.add(r); }
    if (!keep.size) continue;
    const eng=[],rest=[];
    for(let t=0;t<is.T;t++)(keep.has(is.root(is.I(3*t)))?eng:rest).push(t);
    if(!eng.length)continue;
    if(!rest.length){parts.push(o);continue}
    const bikeRest=sub(g,rest,is.I),bikeEng=sub(g,eng,is.I);
    const em = new THREE.Mesh(bikeEng, o.material); em.name = 'engineShell'; em.position.copy(o.position); em.quaternion.copy(o.quaternion); em.scale.copy(o.scale); em.castShadow = em.receiveShadow = true; o.parent.add(em);
    o.geometry=bikeRest;parts.push(em);
  }
  return parts;
}
