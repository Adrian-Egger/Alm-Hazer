import * as THREE from 'three';

// Weicher Lichtsaum entlang der sechs LED-Kanten, auch ohne Bloom-Pass.
function redHalo() {
  const size = 192, pixels = new Uint8Array(size * size * 4);
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    const x = Math.abs((i + .5) / size - .5) * .22;
    const y = Math.abs((j + .5) / size - .5) * .22;
    const d = Math.abs(Math.max(y, .8660254 * x + .5 * y) - .046);
    const intensity = .64 * Math.exp(-d / .008) + .25 * Math.exp(-d / .020);
    pixels.set([255, 12, 4, Math.round(255 * intensity)], 4 * (j * size + i));
  }
  const tex = new THREE.DataTexture(pixels, size, size);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = tex.needsUpdate = true;
  return new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false,
    blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
}

export function addAngelEye(steer) {
  // Mittelpunkt des Projektors in der lokalen Lenkgruppe der 555.
  const lamp = new THREE.Group();
  lamp.name = '555 · Hexagon Angel Eye';
  lamp.position.set(0, -.124, -.099);
  lamp.quaternion.copy(steer.quaternion).invert();
  lamp.rotateY(Math.PI);
  steer.add(lamp);
  const add = (geometry, material, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = z;
    lamp.add(mesh);
    return mesh;
  };
  const gunmetal = new THREE.MeshStandardMaterial({ color: 0x303138, metalness: .8, roughness: .28 });
  const rim = new THREE.MeshStandardMaterial({ color: 0x747881, metalness: .86, roughness: .21 });
  const black = new THREE.MeshStandardMaterial({ color: 0x09090d, metalness: .24, roughness: .44 });
  const led = color => new THREE.MeshBasicMaterial({ color, toneMapped: false });
  const barrel = (r1, r2, start, end, mat, sides = 6) => {
    const geo = new THREE.CylinderGeometry(r2, r1, end - start, sides, 1, false, Math.PI / 2);
    geo.rotateX(Math.PI / 2);
    return add(geo, mat, (start + end) / 2);
  };
  barrel(.073, .069, -.032, .007, black);
  barrel(.069, .065, .007, .011, gunmetal);
  add(new THREE.RingGeometry(.062, .064, 6), rim, .0112);
  barrel(.059, .058, .011, .015, led(0xff0012));
  add(new THREE.RingGeometry(.051, .055, 6), led(0xff5646), .0152);
  barrel(.047, .044, .0153, .017, black);
  barrel(.034, .031, .017, .020, gunmetal, 40);
  add(new THREE.RingGeometry(.028, .029, 40), rim, .0202);
  const glass = new THREE.MeshPhysicalMaterial({color: 0x0b1020, metalness: .34, roughness: .15,
    clearcoat: 1, clearcoatRoughness: .08 });
  add(new THREE.SphereGeometry(.027, 32, 16), glass, .020).scale.z = .35;
  add(new THREE.PlaneGeometry(.22, .22), redHalo(), .021);
}
