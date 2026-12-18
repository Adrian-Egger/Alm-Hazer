import { SIZE, HALF, PARK, FELD, KART, BRUCH } from './world.js';

// Ziel und Beschriftung in Weltkoordinaten. Die Namen stehen außerhalb
// des Straßennetzes, damit die engen Kehren im Tal lesbar bleiben.
const locations = [
  ['Alm', 15, -350, -60, -740],
  ['Crossstrecke', 0, -30, -785, -265],
  ['Trickplatz', PARK.x, PARK.z, -750, 455],
  ['Kartbahn', KART.x, KART.z, 368, 680],
  ['Flugplatz', FELD.x, FELD.z, -115, 860],
  ['Steinbruch', BRUCH.x, BRUCH.z, 756, -640],
  ['Oberkrach', 840, 75, 809, 488],
  ['Tunnel', 620, 160, 495, -115],
  ['Westtal', -1450, 120, -2100, 120],
  ['Hochalm West', -1560, -1125, -1050, -1350],
  ['Wildsee', -1665, 578, -1700, 1000],
  ['Südtal', 250, 1500, 250, 2200],
  ['Hochalm Süd', 1485, 1520, 1700, 1950],
  ['Südsee', -122, 1862, -700, 2050],
];

export function drawWorldMap(canvas, terrain, bike, bells) {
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
  for (const [label, x, z, tx, tz] of locations) {
    const cx = px(tx), cy = px(tz), h = 27 * unit;
    const w = Math.min(size * .24, g.measureText(label).width + 20 * unit);
    g.beginPath();
    g.moveTo(px(x), px(z));
    g.lineTo(cx, cy);
    g.strokeStyle = '#ffffffab';
    g.lineWidth = 3.5 * unit;
    g.stroke();
    g.strokeStyle = ink;
    g.lineWidth = 1.65 * unit;
    g.stroke();
    dot(px(x), px(z), 3.5 * unit, white, ink, 2 * unit);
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
  document.getElementById('remaining').textContent = remaining;
  const bearing = -bike.yaw;
  document.querySelector('#worldMap .here').style.setProperty('--bearing', bearing + 'rad');
  const directions = ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'];
  document.getElementById('heading').textContent = directions[Math.round(bearing * 4 / Math.PI) & 7];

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
