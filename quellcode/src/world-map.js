import { SIZE, HALF, PARK, FELD, BRUCH } from './world.js';

// Ziel und Beschriftung in Weltkoordinaten. Die Namen stehen außerhalb
// des Straßennetzes, damit die engen Kehren im Tal lesbar bleiben.
const locations = [
  ['Alm', 15, -350, -60, -740],
  ['Crossstrecke', -120, -62, -785, -265],
  ['Trickplatz', PARK.x, PARK.z, -750, 455],
  ['Kartbahn', 112, 183, 368, 680],
  ['Flugplatz', FELD.x, FELD.z, -115, 860],
  ['Steinbruch', BRUCH.x, BRUCH.z, 756, -640],
  ['Oberkrach', 840, 75, 809, 488],
  ['Tunnel', 534, 177, 495, -115],
  ['Westtal', -1450, 120, -2100, 120],
  ['Hochalm West', -1560, -1125, -1050, -1350],
  ['Wildsee', -1665, 578, -1700, 1000],
  ['Südtal', 250, 1500, 250, 2200],
  ['Hochalm Süd', 1485, 1520, 1700, 1950],
  ['Südsee', -122, 1862, -700, 2050],
];

export function drawWorldMap(canvas, terrain, bike, bells, world, q = null) {
  const size = canvas.clientWidth;
  if (!size) return;
  const pixels = Math.min(2560, Math.round(size * Math.max(2, devicePixelRatio)));
  canvas.width = canvas.height = pixels;
  const g = canvas.getContext('2d');
  g.scale(pixels / size, pixels / size);
  g.imageSmoothingQuality = 'high';
  g.drawImage(terrain, 0, 0, size, size);

  const k = size / SIZE, px = x => (x + HALF) * k;
  const unit = Math.min(1.3, Math.max(.68, size / 720));
  const ink = '#14161b', white = '#fffefa';
  function dot(x, y, r, color, edge, border) {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fillStyle = color;
    g.fill();
    g.lineWidth = border;
    g.strokeStyle = edge;
    g.stroke();
  }
  g.lineJoin = 'round';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = 'bold ' + Math.round(16 * unit) + 'px "Arial Narrow", Arial, sans-serif';
  // Tunnel gestrichelt markieren, mit Punkten an den tatsächlichen Portalen.
  const roads = [];
  for (const r of world?.roads ?? []) {
    for (let i = 0; i < r.s.length; i += 6) roads.push([px(r.s[i].x), px(r.s[i].z)]);
    for (const [a, b] of r.tuns ?? []) {
      g.beginPath();
      for (let i = a; i <= b; i++) g[i === a ? 'moveTo' : 'lineTo'](px(r.s[i].x), px(r.s[i].z));
      g.strokeStyle = white;
      g.lineWidth = 4 * unit;
      g.stroke();
      g.setLineDash([4 * unit, 3 * unit]);
      g.strokeStyle = ink;
      g.lineWidth = 2.4 * unit;
      g.stroke();
      g.setLineDash([]);
      for (const i of [a, b]) dot(px(r.s[i].x), px(r.s[i].z), 2.5 * unit, ink, white, unit);
    }
  }

  // Auf kleinen Displays liegen die Beschriftungen sonst über den Glocken
  // oder übereinander. Nur belegte Positionen durch nahe Alternativen ersetzen.
  const reserved = [];
  function reserve(x, y, w, h = w) { reserved.push({x, y, w, h}); }
  reserve(px(bike.x), px(bike.z), 40 * unit);
  const target = q?.location;
  if (target) reserve(px(target.x), px(target.z) - 10 * unit, 32 * unit, 42 * unit);
  reserve(size - 42 * unit, 42 * unit, 56 * unit);
  reserve(42 * unit, size - 28 * unit, 84 * unit, 52 * unit);
  for (const {o} of bells) if (o.visible) reserve(px(o.position.x), px(o.position.z), 14 * unit);
  const labels = locations.map(([label, wx, wz, tx, tz]) => {
    const x = px(wx), y = px(wz);
    reserve(x, y, 10 * unit);
    return { label, x, y, tx: px(tx), ty: px(tz) };
  });
  const h = Math.min(27 * unit, size * .058), edge = 4 * unit;
  for (const item of labels) {
    const { label, x, y, tx, ty } = item;
    const w = Math.min(size * .24, g.measureText(label).width + 20 * unit);
    let best = Infinity;
    function tryAt(a, b) {
      const cx = Math.max(edge + w / 2, Math.min(size - edge - w / 2, a));
      const cy = Math.max(edge + h / 2, Math.min(size - edge - h / 2, b));
      let cost = Math.hypot(cx - tx, cy - ty) + .25 * Math.hypot(cx - x, cy - y);
      if (cost >= best) return;
      for (const box of reserved) {
        const dx = (box.w + w) / 2 + edge - Math.abs(cx - box.x);
        const dy = (box.h + h) / 2 + edge - Math.abs(cy - box.y);
        if (dx > 0 && dy > 0) cost += size * 2 + dx * dy;
      }
      if (cost >= best) return;
      for (const p of roads) {
        if (Math.abs(p[0] - cx) < w / 2 + edge && Math.abs(p[1] - cy) < h / 2 + edge) cost += 2 * unit;
      }
      if (cost < best) { best = cost; Object.assign(item, { cx, cy, w }); }
    }
    tryAt(tx, ty);
    for (let ring = 1; ring <= 6; ring++) for (let i = 0; i < 16; i++) {
      const angle = i * Math.PI / 8;
      tryAt(tx + Math.cos(angle) * h * ring, ty + Math.sin(angle) * h * ring);
    }
    reserve(item.cx, item.cy, w, h);
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(item.cx, item.cy);
    g.strokeStyle = '#ffffffab';
    g.lineWidth = 3.5 * unit;
    g.stroke();
    g.strokeStyle = ink;
    g.lineWidth = 1.65 * unit;
    g.stroke();
  }
  for (const {label, x, y, cx, cy, w} of labels) {
    dot(x, y, 3.5 * unit, white, ink, 2 * unit);
    g.beginPath();
    g.roundRect(cx - w / 2, cy - h / 2, w, h, 4 * unit);
    g.fillStyle = ink;
    g.fill();
    g.fillStyle = white;
    g.fillText(label, cx, cy + unit, w - 12 * unit);
  }

  let remaining = 0;
  for (const {o} of bells) {
    if (!o.visible) continue;
    remaining++;
    dot(px(o.position.x), px(o.position.z), 4.7 * unit, '#ffb614', '#413119', 1.8 * unit);
  }
  if (target) {
    const x = px(target.x), y = px(target.z);
    const radius = Math.max(6 * unit, (target.r || 0) * k);
    dot(x, y, radius, '#daff3744', ink, 3 * unit);
    dot(x, y, radius, '#0000', '#daff37', 1.5 * unit);
    // Die Spitze zeigt genau aufs Ziel, die Raute bleibt auch bei Ankunft sichtbar.
    g.save();
    g.translate(x, y);
    g.scale(unit, unit);
    g.beginPath();
    g.moveTo(0, -2);
    g.lineTo(-11, -18);
    g.lineTo(0, -29);
    g.lineTo(11, -18);
    g.closePath();
    g.lineWidth = 2.5;
    g.strokeStyle = ink;
    g.fillStyle = '#daff37';
    g.fill();
    g.stroke();
    dot(0, -17, 3, ink, ink, 1);
    g.restore();
  }
  const bearing = -bike.yaw;
  if (canvas.id === 'overview') {
    document.getElementById('remaining').textContent = remaining;
    document.querySelector('#worldMap .here').style.setProperty('--bearing', bearing + 'rad');
    const directions = ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'];
    document.getElementById('heading').textContent = directions[Math.round(bearing * 4 / Math.PI) & 7];
  }

  // Maßstab in Metern und Nordpfeil.
  const pad = 22 * unit, width = 250 * k;
  g.font = 'bold ' + Math.round(16 * unit) + 'px Arial, sans-serif';
  g.beginPath();
  g.moveTo(pad, size - pad - 6 * unit);
  g.lineTo(pad, size - pad);
  g.lineTo(pad + width, size - pad);
  g.lineTo(pad + width, size - pad - 6 * unit);
  for (const [color, weight] of [[white, 5], [ink, 2.5]]) {
    g.strokeStyle = color;
    g.lineWidth = weight * unit;
    g.stroke();
  }
  g.strokeText('250 m', pad + width / 2, size - pad - 18 * unit);
  g.fillStyle = white;
  g.fillText('250 m', pad + width / 2, size - pad - 18 * unit);
  g.save();
  g.translate(size - 42 * unit, 42 * unit);
  g.scale(unit, unit);
  dot(0, 0, 24, ink, white, 2);
  g.font = 'bold 14px Arial, sans-serif';
  g.fillStyle = white;
  g.fillText('N', 0, -10);
  g.beginPath();
  g.moveTo(0, -3); g.lineTo(9, 15); g.lineTo(0, 11); g.lineTo(-9, 15);
  g.fill();
  g.restore();

  // Die Minikarte dreht mit, die Übersicht zeigt Norden immer oben.
  const margin = 15 * unit;
  const safe = v => Math.max(margin, Math.min(size - margin, px(v)));
  g.save();
  g.translate(safe(bike.x), safe(bike.z));
  g.rotate(bearing);
  g.scale(unit, unit);
  dot(0, 0, 21, '#d3141c30', '#fff9', 1.5);
  g.beginPath();
  g.moveTo(0, -15); g.lineTo(11, 12); g.lineTo(0, 7); g.lineTo(-11, 12);
  g.closePath();
  g.strokeStyle = ink;
  g.lineWidth = 6;
  g.stroke();
  g.strokeStyle = white;
  g.lineWidth = 4;
  g.stroke();
  g.fillStyle = '#ed101d';
  g.fill();
  g.restore();
}
