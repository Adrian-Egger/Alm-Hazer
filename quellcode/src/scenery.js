// Zusätzliche Ausstattung der Welt: Motorradwerkstätten, Gatschlacken,
// Schneestangen am Pass, Marterl, Holzstapel und eine Tankstelle.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex, WATER } from './world.js';

const label = (lines, w = 1024, h = 256, bg = '#1c2a3a', fg = '#fff') => canvasTex(w, h, (g, W, H) => {
  g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach(([t, size, y]) => { g.font = `italic 800 ${size}px "Barlow Condensed",Arial`; g.fillText(t, W / 2, H * y); });
}, false);
// Box mit Vertexfarbe, für zusammengeführte Kleinteile
const vbox = (w, h, d, x, y, z, col, ry = 0, rz = 0) => { const g = new THREE.BoxGeometry(w, h, d); g.rotateZ(rz); g.rotateY(ry); g.translate(x, y, z); const c = new THREE.Color(col), a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) c.toArray(a, i); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g; };
const vcm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });

export const SHOP_SPOTS = [['Werkstatt Vollgasing', -60, 175], ['Werkstatt Oberkrach', 870, 110], ['Almwerkstatt', 70, -330], ['Werkstatt Westtal', -1100, 40], ['Werkstatt Südtal', 330, 1170], ['Hangarwerkstatt Flugplatz', 40, 405], ['Werkstatt am Steinbruch', 1050, -20]];

export function buildExtras(world, scene, X) {
  const { gh, free, roadGap, lane } = X, dummy = new THREE.Object3D();
  // ---------------------------------------------------------------- Werkstätten
  const plaster = new THREE.MeshStandardMaterial({ color: '#ebe5d6', roughness: .92 }), roof = new THREE.MeshStandardMaterial({ color: '#4a3326', roughness: .8 });
  const door = new THREE.MeshStandardMaterial({ map: label([['MOTORRAD', 150, .34], ['WERKSTATT · SERVICE · TEILE', 64, .74]], 1024, 512, '#c7ccd1', '#1c2a3a'), roughness: .5, metalness: .4 });
  const board = new THREE.MeshStandardMaterial({ map: label([['WERKSTATT', 150, .5]], 1024, 256, '#f2c318', '#15161a'), roughness: .5 });
  const ring = new THREE.MeshBasicMaterial({ color: '#f2c318', transparent: true, opacity: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  const roads = world.roads.filter(r => r.type === 'asphalt' && !['kart', 'cross', 'feld', 'tunnel'].includes(r.id));
  for (const [name, tx, tz] of SHOP_SPOTS) {
    let best = 1e9, q = null; for (const r of roads) for (const p of r.s) { const d = Math.hypot(p.x - tx, p.z - tz); if (d < best && !p.tu) { best = d; q = p; } }
    let spot = null;
    for (let k = 0; k < 40 && !spot; k++) {
      const sd = k % 2 ? -1 : 1, along = (Math.floor(k / 4) * 9) * (k % 4 < 2 ? 1 : -1), o = 17 + (k % 3) * 3;
      const cx = q.x + q.dx * along - q.dz * o * sd, cz = q.z + q.dz * along + q.dx * o * sd, h = world.terrain(cx, cz);
      let lo = 1e9, hi = -1e9; for (const [a, b] of [[4, 5], [-4, 5], [4, -5], [-4, -5]]) { const y = world.terrain(cx + a, cz + b); lo = Math.min(lo, y); hi = Math.max(hi, y); }
      if (hi - lo < 2.6 && roadGap(cx, cz) > 8 && free(cx, cz, 8) && !lane(cx, cz, 10) && h > WATER + 2 && world.rdist(cx, cz) > 10) spot = { cx, cz, sd, y: lo, n: [q.dz * sd, -q.dx * sd] };
    }
    if (!spot) continue;
    const { cx, cz, y, n } = spot, yaw = Math.atan2(n[0], n[1]); // Tor schaut zur Straße
    const g = new THREE.Group(); g.position.set(cx, y, cz); g.rotation.y = yaw; scene.add(g);
    const add = (geo, mat, x, yy, z, rx = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, yy, z); m.rotation.set(rx, 0, rz); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    add(new THREE.BoxGeometry(8, 4.4, 9), plaster, 0, 2.2 - .2, 0);
    for (const s of [1, -1]) add(new THREE.BoxGeometry(4.9, .22, 9.8), roof, s * 2.15, 4.85, 0, 0, -s * .55);
    add(new THREE.PlaneGeometry(5.2, 3.3), door, 0, 1.75, 4.51);
    const tg = new THREE.Group(); tg.position.set(0, 0, 0); g.add(tg);
    for (let i = 0; i < 4; i++) add(new THREE.TorusGeometry(.32, .12, 8, 16), new THREE.MeshStandardMaterial({ color: '#16171a', roughness: .9 }), 3.4, .12 + i * .24, 5, Math.PI / 2);
    world.addBox(cx, cz, yaw, 4.1, 4.6, y + 5, 'haus');
    // Hinweisschild an der Straße und gelber Haltekreis vor dem Tor
    const fx = cx + n[0] * 8.5, fz = cz + n[1] * 8.5, sx = cx + n[0] * 13 + n[1] * 5, sz = cz + n[1] * 13 - n[0] * 5;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 3.2), new THREE.MeshStandardMaterial({ color: '#808890', metalness: .6, roughness: .4 })); pole.position.set(sx, gh(sx, sz) + 1.6, sz); scene.add(pole);
    for (const k of [1, -1]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .55), board); b.position.set(sx + Math.sin(yaw) * .03 * k, gh(sx, sz) + 3, sz + Math.cos(yaw) * .03 * k); b.rotation.y = yaw + (k > 0 ? 0 : Math.PI); scene.add(b); }
    world.addCircle(sx, sz, .2, gh(sx, sz) + 3.3, 'mast');
    const rg = new THREE.RingGeometry(2.2, 2.6, 40).rotateX(-Math.PI / 2), rp = rg.attributes.position; for (let i = 0; i < rp.count; i++) rp.setY(i, gh(fx + rp.getX(i), fz + rp.getZ(i)) + .05);
    const rm = new THREE.Mesh(rg, ring); rm.position.set(fx, 0, fz); scene.add(rm);
    world.shops.push({ name, x: fx, z: fz, yaw: Math.atan2(n[0], n[1]) + Math.PI, mark: rm });
  }

  // ---------------------------------------------------------------- Gatschlacken
  { const p = [], ix = []; for (const q of world.pud) { const b = p.length / 3, S = 18; p.push(q.x, gh(q.x, q.z) + .03, q.z); for (let i = 0; i < S; i++) { const a = i / S * Math.PI * 2, w = .85 + .15 * Math.sin(a * 3 + q.x), u = Math.cos(a) * q.a * w, v = Math.sin(a) * q.b * w, x = q.x + q.dx * u - q.dz * v, z = q.z + q.dz * u + q.dx * v; p.push(x, gh(x, z) + .03, z); ix.push(b, b + 1 + (i + 1) % S, b + 1 + i); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#3a2c1d', roughness: .1, metalness: .2, envMapIntensity: 1.3, transparent: true, opacity: .93, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); m.receiveShadow = true; scene.add(m); }

  // ---------------------------------------------------------------- Schneestangen am Berg
  { const tex = canvasTex(16, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f4f0' : '#d42020'; g.fillRect(0, i * h / 8, w, h / 8); } }, false), list = [];
    for (const r of world.roads) { if (!['pass', 'hoch', 'westberg', 'suedberg', 'westpass', 'suedpass', 'hoehwest', 'hoehsued', 'panorama'].includes(r.id)) continue; const every = Math.max(1, Math.round(26 / r.step));
      for (let i = 2; i < r.s.length - 2; i += every) { const q = r.s[i]; if (q.h < 55 || q.tu) continue; for (const sd of [1, -1]) { const o = r.w / 2 + 1.7, x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd; if (roadGap(x, z) < 1.2) continue; list.push([x, gh(x, z) - .1, z]); } } }
    const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(.022, .026, 2.3, 6).translate(0, 1.15, 0), new THREE.MeshStandardMaterial({ map: tex, roughness: .5 }), list.length);
    list.forEach(([x, y, z], i) => { dummy.position.set(x, y, z); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); }); im.castShadow = true; scene.add(im); world.poles = list.length; }

  // ---------------------------------------------------------------- Marterl an Kreuzungen und Holzstapel bei den Stadln
  { const wood = '#6b4a2c', dark = '#3e2b1b', G = mergeGeometries([vbox(.14, 1.7, .14, 0, .85, 0, wood), vbox(.62, .62, .4, 0, 1.95, 0, '#ece6d6'), vbox(.4, .42, .05, 0, 1.95, .19, '#24324a'), vbox(.46, .06, .56, -.2, 2.36, 0, dark, 0, .55), vbox(.46, .06, .56, .2, 2.36, 0, dark, 0, -.55), vbox(.04, .2, .03, 0, 2.02, .22, '#d8b44a'), vbox(.14, .04, .03, 0, 2.06, .22, '#d8b44a')]);
    const spots = []; for (const j of world.J) { if (spots.length > 22) break; for (const sd of [1, -1]) { const x = j.x + j.vx * (j.hw + 3.2) * sd - j.ux * 3, z = j.z + j.vz * (j.hw + 3.2) * sd - j.uz * 3; if (roadGap(x, z) > 1.8 && free(x, z, 2) && !lane(x, z, 4)) { spots.push({ x, z, yaw: Math.atan2(-j.ux, -j.uz) }); break; } } }
    const im = new THREE.InstancedMesh(G, vcm, spots.length); spots.forEach((s, i) => { dummy.position.set(s.x, gh(s.x, s.z), s.z); dummy.rotation.set(0, s.yaw, 0); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); world.addCircle(s.x, s.z, .3, gh(s.x, s.z) + 2.2, 'mast'); }); im.castShadow = true; scene.add(im);
    const logs = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#4a321e'; g.fillRect(0, 0, w, h); for (let y = 10; y < h; y += 19) for (let x = 10 + (y % 2) * 9; x < w; x += 19) { g.fillStyle = '#c9a36b'; g.beginPath(); g.arc(x, y, 8.5, 0, 7); g.fill(); g.strokeStyle = '#8a6a40'; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.stroke(); } }, false);
    const piles = []; for (const hs of world.houses || []) { if (hs.n !== 'stadl' && hs.n !== 'houseA') continue; const s = Math.sin(hs.yaw), c = Math.cos(hs.yaw), x = hs.x + c * 6.6, z = hs.z - s * 6.6; if (roadGap(x, z) > 2.5) piles.push({ x, z, yaw: hs.yaw }); }
    const pm = new THREE.InstancedMesh(new THREE.BoxGeometry(.8, 1.3, 3).translate(0, .65, 0), new THREE.MeshStandardMaterial({ map: logs, roughness: .95 }), piles.length);
    piles.forEach((p, i) => { dummy.position.set(p.x, gh(p.x, p.z) - .05, p.z); dummy.rotation.set(0, p.yaw, 0); dummy.updateMatrix(); pm.setMatrixAt(i, dummy.matrix); world.addCircle(p.x, p.z, .9, gh(p.x, p.z) + 1.3, 'heu'); }); pm.castShadow = pm.receiveShadow = true; scene.add(pm); }

  // ---------------------------------------------------------------- Tankstelle am Ortseingang
  { const r = world.roads.find(q => q.id === 'tal'); let site = null; for (let i = Math.round(r.s.length * .93); i < r.s.length && !site; i += 2) for (const sd of [1, -1]) { const q = r.s[i], o = r.w / 2 + 9, x = q.x - q.dz * o * sd, z = q.z + q.dx * o * sd; if (roadGap(x, z) > 5 && free(x, z, 9) && !lane(x, z, 8)) { site = { x, z, yaw: Math.atan2(-q.dx, -q.dz) }; break; } }
    if (site) { const g = new THREE.Group(), y = gh(site.x, site.z); g.position.set(site.x, y, site.z); g.rotation.y = site.yaw; scene.add(g);
      const steel = new THREE.MeshStandardMaterial({ color: '#e7eaee', roughness: .4, metalness: .3 }), red = new THREE.MeshStandardMaterial({ color: '#c41d24', roughness: .5 });
      const add = (geo, m, x, yy, z) => { const me = new THREE.Mesh(geo, m); me.position.set(x, yy, z); me.castShadow = me.receiveShadow = true; g.add(me); };
      add(new THREE.BoxGeometry(9, .45, 7), steel, 0, 4.6, 0); add(new THREE.BoxGeometry(9.05, .28, 7.05), red, 0, 4.3, 0);
      const pumpTex = new THREE.MeshStandardMaterial({ map: label([['SUPER 95', 110, .32], ['DIESEL · 98', 70, .72]], 512, 512, '#c41d24'), roughness: .5 });
      for (const [x, z] of [[-3.8, -2.8], [3.8, -2.8], [-3.8, 2.8], [3.8, 2.8]]) { add(new THREE.CylinderGeometry(.14, .14, 4.4), steel, x, 2.2, z); const c = new THREE.Vector3(x, 0, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), site.yaw); world.addCircle(site.x + c.x, site.z + c.z, .3, y + 4.5, 'mast'); }
      for (const x of [-1.6, 1.6]) { add(new THREE.BoxGeometry(.8, 1.7, .5), pumpTex, x, .85, 0); const c = new THREE.Vector3(x, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), site.yaw); world.addCircle(site.x + c.x, site.z + c.z, .55, y + 1.7, 'mast'); }
      add(new THREE.BoxGeometry(4.5, .1, 1.2), new THREE.MeshStandardMaterial({ color: '#b9b9b4', roughness: .9 }), 0, .03, 0);
      const sign = new THREE.MeshStandardMaterial({ map: label([['TANKE', 160, .5]], 512, 256, '#c41d24'), roughness: .4 }); add(new THREE.BoxGeometry(1.6, .9, .12), sign, 5.6, 4.6, -3); add(new THREE.CylinderGeometry(.07, .07, 4.2), steel, 5.6, 2.1, -3);
      world.fuel = site; }
  }
}
