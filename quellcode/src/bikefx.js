// Sichtbarer Verschleiß am geladenen Modell: das Heck biegt sich wirklich
// (Vertices um die Befestigung am Rahmen gedreht), Dreck sammelt sich unten
// am Bike, und der Krümmer glüht und läuft an wie echter Stahl oder Titan.
import * as THREE from 'three';
import { tailPivot } from './bike.js';

const SKIP = /chain|Kette|pinion|rearShock|Federbein|Seitenst|stand|silencer|09B|09A|09C|Endschall|Auspuff|^[eh][ABS]|exhaust|header|Resonanz|Schwinge|swing/i;
const HEADER = /09A|header|^h[ABS]$|Resonanz|Auspuffanlage/i, NOGLOW = /^can|carbon|Print|Soft|weave/i;
const V = new THREE.Vector3(), M = new THREE.Matrix4();

// Gemeinsamer Shader-Zusatz. Dreck: unten mehr, in Spritzern. Hitze: Glühen nach
// Planckscher Strahlung und Anlauffarben vom Auslass weg.
const GLSL = `
uniform float uDirt, uGround, uHeat, uTint, uLen; uniform vec3 uPort; varying vec3 vFxP; varying float vFxH, vFxD;
float fxH(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.71)))*43758.55);}
float fxN(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(fxH(i),fxH(i+vec3(1,0,0)),f.x),mix(fxH(i+vec3(0,1,0)),fxH(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(fxH(i+vec3(0,0,1)),fxH(i+vec3(1,0,1)),f.x),mix(fxH(i+vec3(0,1,1)),fxH(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 fxBody(float t){ // Glühfarbe ab ca. 500 °C
 return t<650.?mix(vec3(.25,0.,0.),vec3(1.,.08,0.),smoothstep(500.,650.,t)):t<850.?mix(vec3(1.,.08,0.),vec3(1.,.42,.06),smoothstep(650.,850.,t)):vec3(1.,.75,.35);}
vec3 fxTint(float a){ // Strohgelb, Gold, Bronze, Violett, Blau
 return a<.3?mix(vec3(1.),vec3(.95,.8,.45),a/.3):a<.55?mix(vec3(.95,.8,.45),vec3(.7,.42,.2),(a-.3)/.25):a<.8?mix(vec3(.7,.42,.2),vec3(.5,.28,.6),(a-.55)/.25):mix(vec3(.5,.28,.6),vec3(.32,.45,.8),(a-.8)/.2);}
`;
function patch(mat, U, heat) {
  if (mat.userData.fx === (heat ? 2 : 1)) return mat;
  if (heat) { mat = mat.clone(); mat.userData = { ...mat.userData, fx: 2 }; } else mat.userData.fx = 1;
  const u = heat ? { ...U, uPort: { value: heat.port }, uLen: { value: heat.len } } : { ...U, uPort: { value: new THREE.Vector3() }, uLen: { value: 1 }, uHeat: { value: 0 }, uTint: { value: 0 } };
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + GLSL)
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvec4 fxW=modelMatrix*vec4(transformed,1.);vFxH=fxW.y-uGround;vFxP=position*length(modelMatrix[0].xyz);vFxD=distance(position,uPort)/uLen;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GLSL)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float fxG=clamp(1.-vFxD,0.,1.);
      if(uTint>0.)diffuseColor.rgb*=mix(vec3(1.),fxTint(uTint*fxG),min(1.,uTint*1.5)*fxG*.85);
      // Spritzer von unten nach oben: tief und hinten dicht, oben nur Staubfilm
      float fxn=fxN(vFxP*9.)*.55+fxN(vFxP*31.)*.3+fxN(vFxP*90.)*.15, fxl=smoothstep(1.05,.12,vFxH), fxk=uDirt*fxl;
      float fxm=(1.-smoothstep(fxk*.85-.14,fxk*.85,fxn))*.92;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.82+vec3(.05,.04,.02),uDirt*.5);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.27,.21,.14)*(.7+.6*fxn),fxm);`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.96,fxm);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif(uHeat>480.)totalEmissiveRadiance+=fxBody(uHeat)*smoothstep(480.,900.,uHeat)*3.2*pow(fxG,1.6);');
  };
  const key = mat.customProgramCacheKey?.call(mat) || '';
  mat.customProgramCacheKey = () => key + '|fx' + (heat ? 'h' : '');
  mat.needsUpdate = true;
  return mat;
}
const under = (o, top, re) => { for (; o && o !== top; o = o.parent) if (re.test(o.name)) return true; return false; };

const BOX = new THREE.Box3();
export class BikeFX {
  constructor(view) {
    this.view = view; this.U = { uDirt: { value: 0 }, uGround: { value: 0 }, uHeat: { value: 0 }, uTint: { value: 0 } };
    this.heads = []; this.key = '';
    const b = view.b; b.updateMatrixWorld(true);
    const s = this.s = new THREE.Vector3().setFromMatrixScale(b.matrixWorld).x;
    const toB = new THREE.Matrix4().copy(b.matrixWorld).invert();
    const axle = b.worldToLocal(view.wheelR.getWorldPosition(new THREE.Vector3())).multiplyScalar(s);
    const S = view.S, pts = S.tail || [[-.285 * (S.s || 1), .49 * (S.s || 1)], [-.237 * (S.s || 1), .655 * (S.s || 1)]];
    const rear = pts.reduce((a, p) => p[0] < a[0] ? p : a), [pa, pb] = tailPivot({ ...S, s: S.s || 1 });
    this.pivot = new THREE.Vector3(0, axle.y + pb, axle.z - pa);
    const len = this.len = (axle.z - rear[0]) - this.pivot.z, yMin = axle.y + Math.min(.28, rear[1] - .1);
    this.parts = [];
    view.chassis.traverse(o => {
      if (!o.isMesh || under(o, view.chassis, SKIP)) return;
      const g = o.geometry, p = g.attributes.position, m = new THREE.Matrix4().multiplyMatrices(toB, o.matrixWorld), idx = [], rest = [], w = [];
      for (let i = 0; i < p.count; i++) {
        V.fromBufferAttribute(p, i).applyMatrix4(m).multiplyScalar(s);
        if (V.z > this.pivot.z && V.y > yMin) { idx.push(i); rest.push(V.x, V.y, V.z); w.push((V.z - this.pivot.z) / len); }
      }
      if (!idx.length) return;
      o.geometry = g.clone();
      this.parts.push({ mesh: o, idx, rest, w, back: m.clone().invert() });
    });
  }
  // Materialien patchen. Nach jedem Umbau aufrufen, die Werkstatt tauscht Materialien.
  dress() {
    const view = this.view, b = view.b; b.updateMatrixWorld(true);
    const toB = new THREE.Matrix4().copy(b.matrixWorld).invert();
    view.m.traverse(o => {
      if (!o.isMesh) return;
      for (let q = o.parent; q; q = q.parent) if (q === view.r) return;
      const hot = under(o, view.chassis, HEADER) && !NOGLOW.test(o.material.name);
      if (hot) {
        if (o.material.userData.fx === 2) return;
        // Auslass: der vorderste, oberste Punkt des Krümmers im Rahmen des Bikes.
        const g = o.geometry.attributes.position, m = new THREE.Matrix4().multiplyMatrices(toB, o.matrixWorld);
        let best = -1e9, port = new THREE.Vector3();
        for (let i = 0; i < g.count; i += 3) { V.fromBufferAttribute(g, i).applyMatrix4(m); const sc = -V.z + .3 * V.y; if (sc > best) { best = sc; port.fromBufferAttribute(g, i); } }
        const sc = new THREE.Vector3().setFromMatrixScale(o.matrixWorld).x || 1;
        o.material = patch(o.material, this.U, { port, len: .55 / sc });
      } else if (Array.isArray(o.material)) o.material.forEach(m => patch(m, this.U));
      else patch(o.material, this.U);
    });
  }
  // w: Spielstand-Verschleiß, elastic: momentane Federung, hdr: Krümmer in °C
  update(w, elastic = 0, hdr = 25, ground = null) {
    const U = this.U; U.uDirt.value = w.dirt; U.uHeat.value = hdr; U.uTint.value = w.tint;
    U.uGround.value = ground ?? BOX.setFromObject(this.view.wheelR).min.y;
    const bend = w.broken ? Math.max(0, w.bend) : w.bend + elastic, key = bend.toFixed(3) + w.side.toFixed(3) + w.broken;
    if (key === this.key) return; this.key = key;
    const P = this.pivot, c = Math.cos(bend), sn = Math.sin(bend), cut = this.len * .38;
    for (const t of this.parts) {
      const a = t.mesh.geometry.attributes.position;
      for (let k = 0; k < t.idx.length; k++) {
        const wk = Math.min(1.3, t.w[k]), f = wk ** 1.6, th = bend * f, cc = Math.cos(th), ss = Math.sin(th);
        let dx = t.rest[k * 3] - P.x, dy = t.rest[k * 3 + 1] - P.y, dz = t.rest[k * 3 + 2] - P.z;
        if (w.broken && dz > cut) dz = cut + (dz - cut) * .02;
        const nz = dz * cc - dy * ss, ny = dz * ss + dy * cc;
        V.set(P.x + dx + dz * w.side * f, P.y + ny, P.z + nz).multiplyScalar(1 / this.s).applyMatrix4(t.back);
        a.setXYZ(t.idx[k], V.x, V.y, V.z);
      }
      a.needsUpdate = true;
    }
  }
  // Abgerissenes Stück als eigenes Mesh in Weltkoordinaten (vor dem Abschneiden aufrufen).
  shard() {
    const g = new THREE.Group(), cut = .45;
    for (const t of this.parts) {
      const src = t.mesh.geometry, pos = src.attributes.position, ix = src.index, sel = new Map(t.idx.map((v, k) => [v, k])), keep = [];
      const n = ix ? ix.count : pos.count;
      for (let i = 0; i < n; i += 3) { const v = [0, 1, 2].map(j => ix ? ix.getX(i + j) : i + j); if (v.every(q => sel.has(q) && t.w[sel.get(q)] > cut)) keep.push(...v); }
      if (!keep.length) continue;
      const out = new THREE.BufferGeometry(), p = new Float32Array(keep.length * 3);
      t.mesh.updateMatrixWorld(true);
      keep.forEach((v, i) => { V.fromBufferAttribute(pos, v).applyMatrix4(t.mesh.matrixWorld).toArray(p, i * 3); });
      out.setAttribute('position', new THREE.BufferAttribute(p, 3));
      for (const k of ['uv', 'color']) if (src.attributes[k]) { const A = src.attributes[k], d = new Float32Array(keep.length * A.itemSize); keep.forEach((v, i) => { for (let c = 0; c < A.itemSize; c++) d[i * A.itemSize + c] = A.getComponent(v, c); }); out.setAttribute(k, new THREE.BufferAttribute(d, A.itemSize)); }
      out.computeVertexNormals();
      const me = new THREE.Mesh(out, t.mesh.material); me.castShadow = true; g.add(me);
    }
    if (!g.children.length) return null;
    const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3());
    for (const me of g.children) me.geometry.translate(-c.x, -c.y, -c.z);
    g.position.copy(c);
    return g;
  }
}
