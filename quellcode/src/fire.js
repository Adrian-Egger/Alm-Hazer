import * as THREE from 'three';
import { clamp } from './world.js';
// Fehlzuendungen der 500er: entscheidet, wann es knallt. Ton und Flamme haengen am selben Ereignis.
export class Bang {
  constructor() { this.q = []; this.reset(); }
  reset() { this.q.length = 0; this.was = 0; this.over = 0; this.lim = 0; this.cool = 0; this.n = 0; }
  at(t, k, v) { this.q.push({ t, k, v }); }
  shift(up, thr, n) { // Zuendung kurz weg, unverbrannter Sprit brennt im Auspuff
    if (up && thr > .35) { this.at(.015, 2, 1); if (Math.random() < .6) this.at(.07 + Math.random() * .03, 1, .7); if (Math.random() < .4) this.at(.12 + Math.random() * .04, 0, .6); }
    else if (!up && n > .3) { this.at(.03, 1, .85); for (let i = 0, k = 1 + Math.random() * 3 | 0; i < k; i++) this.at(.09 + i * .055 + Math.random() * .03, 0, .5 + Math.random() * .4); }
  }
  step(dt, thr, n, hit) { // liefert die Knaller dieses Bildes
    if (hit) { this.lim -= dt; this.n++; if (this.lim <= 0) { this.lim = .078; this.beat = !this.beat; this.at(0, this.beat ? 2 : 1, .75 + Math.random() * .25); if (Math.random() < .5) this.at(.03 + Math.random() * .02, 0, .6); } } else this.lim = 0;
    if (thr > this.was) this.was = thr; else this.was = Math.max(thr, this.was - dt * 4);
    if (this.was > .55 && thr < .2 && n > .34 && this.over <= 0 && this.cool <= 0) { // Gas zu: erst ein Schlag, dann Geknatter
      this.over = .7 + n * 1.5; this.cool = .35; this.at(.05, 2, .7 + n * .3); if (n > .55) this.at(.13 + Math.random() * .04, 2, .8); this.gap = .2;
    }
    this.cool -= dt;
    if (this.over > 0) {
      this.over -= dt; if (thr > .3) this.over = 0; else if ((this.gap -= dt) <= 0) {
        const big = Math.random() < .22 + .22 * n, k = big ? 1 : 2 + Math.random() * 4 | 0; // Salven, dazwischen kurze Pausen
        for (let i = 0; i < k; i++) this.at(i * (.034 + Math.random() * .022), big ? 2 : Math.random() < .3 ? 1 : 0, big ? .85 : .45 + Math.random() * .5); this.gap = k * .045 + .05 + Math.random() * .16 * (1.5 - n);
      }
    } else if (thr < .1 && n > .5 && Math.random() < dt * 3) this.at(0, 0, .5);
    const out = []; for (let i = this.q.length; i--;) if ((this.q[i].t -= dt) <= 0) out.push(this.q.splice(i, 1)[0]); return out;
  }
}
// Zweitakter: wenige, dafuer harte Schlaege in Gruppen (bamm, bamm-bamm, bamm). Im Begrenzer setzt die Zuendung unregelmaessig aus
export class TwoPop {
  constructor() { this.reset(); }
  reset() { this.was = 0; this.over = 0; this.q = []; this.lim = 0; }
  step(dt, thr, n, hit) {
    const out = []; if (hit) {
      this.over = 0; this.q.length = 0; if ((this.lim -= dt) <= 0) { // Fehlzuendung: kurz weg, dann knallt der unverbrannte Sprit
        const big = Math.random() < .8, cut = .03 + Math.random() * .045; out.push({ cut, v: 0, when: 0 }); if (big) out.push({ v: .85 + Math.random() * .45, when: cut * .8 }); this.lim = cut + .045 + Math.random() * (Math.random() < .25 ? .15 : .05);
      } this.was = thr; return out;
    } this.lim = 0; this.was = Math.max(thr, this.was - dt * 4);
    if (this.was > .5 && thr < .2 && n > .34 && !this.over) { this.over = 1; let t = .07, v = 1.25; const N = 2 + Math.round(n * 2.4); for (let g = 0; g < N; g++) { const k = g ? 1 + Math.random() * 3 | 0 : 1; for (let i = 0; i < k; i++) { this.q.push({ t, v: v * (i ? .78 + Math.random() * .2 : 1) }); t += .085 + Math.random() * .045 + g * .006; } t += .10 + Math.random() * .14 + g * .02; v *= .86; } }
    if (thr > .25) { this.over = 0; this.q.length = 0; } for (const e of this.q) { e.t -= dt; if (e.t < 0) out.push({ v: e.v * (.55 + .45 * Math.min(1, n * 1.3)), when: Math.max(0, e.t + dt) }); } this.q = this.q.filter(e => e.t >= 0); if (!this.q.length && thr < .05 && this.was < .1) this.over = 0; return out;
  }
}
const NOISE = `uniform float t,seed,a;varying vec2 u;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed)*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
vec3 ramp(float q){return mix(mix(vec3(.95,.16,.02),vec3(1.,.55,.06),smoothstep(.1,.45,q)),vec3(1.,.96,.78),smoothstep(.45,.85,q));}`;
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const JET = NOISE + `void main(){float x=u.x,y=(u.y-.5)*2.;float f=fb(vec2(x*5.-t*38.,y*2.5+seed));y+=(f-.5)*.9*x;float w=mix(.20,.62,smoothstep(0.,.35,x))*(1.-smoothstep(.45,1.,x)*.85);
float q=(1.-smoothstep(0.,w,abs(y)))*(1.-smoothstep(.35,1.,x+(f-.5)*.9));q*=1.35;vec3 c=ramp(q);c=mix(c,vec3(.25,.5,1.),(1.-smoothstep(.03,.2,x))*.75);float al=smoothstep(.04,.4,q)*a;gl_FragColor=vec4(c*al,al*.55);}`;
const BALL = NOISE + `void main(){vec2 p=(u-.5)*2.;float r=length(p),an=atan(p.y,p.x);float f=fb(vec2(cos(an),sin(an))*2.2+vec2(r*3.-t*20.,seed));float q=1.-smoothstep(.10,.42+f*.55,r);vec3 c=ramp(q);float al=smoothstep(.05,.45,q)*a,g=pow(max(0.,1.-r),2.5)*.5*a;gl_FragColor=vec4(c*al+vec3(1.,.42,.10)*g,al*.6);}`;
const mat = fs => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms: { t: { value: 0 }, seed: { value: 0 }, a: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
export class Flames {
  constructor(scene) {
    const g = new THREE.PlaneGeometry(1, 1).translate(.5, 0, 0), b = new THREE.PlaneGeometry(1, 1); this.i = 0; this.P = new THREE.Vector3(); this.D = new THREE.Vector3(); this.X = new THREE.Vector3(1, 0, 0);
    this.f = [0, 1, 2, 3].map(() => { const j = mat(JET), k = mat(BALL), o = new THREE.Group(), s = new THREE.Mesh(b, k); for (const r of [0, Math.PI / 3, -Math.PI / 3]) { const m = new THREE.Mesh(g, j); m.rotation.x = r; m.frustumCulled = false; m.renderOrder = 5; o.add(m); } s.frustumCulled = false; s.renderOrder = 6; o.visible = s.visible = false; scene.add(o, s); return { o, s, j, k, l: 0, L: 1, z: 1 }; });
  }
  fire(k, v) { const f = this.f[this.i = (this.i + 1) % 4]; f.L = f.l = [.055, .085, .13][k] * (.85 + Math.random() * .4); f.z = [.26, .48, .85][k] * (.7 + v * .4) * (.85 + Math.random() * .3); f.j.uniforms.seed.value = f.k.uniforms.seed.value = Math.random() * 90; f.fresh = true; }
  tip(b) {
    b.updateWorldMatrix(true,false);
    const [x,y,z,slope]=b.userData.exhaustTip || [.182,.822,.735,.37];
    this.P.set(x,y,z).applyMatrix4(b.matrixWorld);
    this.D.set(0,slope,1).transformDirection(b.matrixWorld);
    return this;
  }
  step(dt, b, cam) {
    if (!this.f.some(f => f.l > 0)) { for (const f of this.f) f.o.visible = f.s.visible = false; return; } this.tip(b);
    for (const f of this.f) { // ein neuer Knaller ist mindestens ein Bild lang zu sehen
      if (!f.fresh) f.l -= dt; f.fresh = false; const on = f.l > 0; f.o.visible = f.s.visible = on; if (!on) continue; const x = 1 - f.l / f.L, len = f.z * (.55 + .6 * Math.sqrt(x)), al = 1 - clamp((x - .45) / .55, 0, 1) ** 1.5;
      f.o.position.copy(this.P); f.o.quaternion.setFromUnitVectors(this.X, this.D); f.o.scale.set(len, f.z * .46, f.z * .46); f.s.position.copy(this.P).addScaledVector(this.D, len * .34); f.s.quaternion.copy(cam.quaternion); f.s.scale.setScalar(f.z * (.62 + .25 * x));
      for (const m of [f.j, f.k]) { m.uniforms.t.value = x * f.L; m.uniforms.a.value = al; }
    }
  }
}
// Mündung relativ zum Bike, X rechts, Y oben, Z hinten, Steigung des Endrohrs.
export function outlet(id) {
  switch(id){
    case 'puch': return [.144,.152,.805,.053];
    case 'puchti': return [.144,.201,.854,.235];
    case 'voca': return [.194,.492,.832,.38];
    case 'rrworks': return [.162,.828,.728,.56];
    case 'radical': case 'rr50': return [.119,.798,.775,.64];
    case 'rr125': case 'rr125fmf': return [.080,.872,.922,.51];
    case 'gelse': return [.15,.341,.925,.20];
    case 'krampus': case 'hornisse': return [.15,.825,.696,.22];
    case 'gams': case 'lawine': return [.172,.796,.678,.325];
    case 'violet': return [.165,.836,.761,.48];
    case 'yzworks': return [.165,.836,.758,.48];
    case 'foehn': return [.182,.822,.735,.37];
    default: return [.075,.917,.984,.505];
  }
}

export class ExhaustFX {
  reset(b) {
    this.bike=b.spec.id; this.pulses=b.cutCount; this.loaded=false;
    this.queue=[]; this.peak=0;
  }
  step(dt,b,active) {
    if(!active || this.bike!==b.spec.id || this.pulses>b.cutCount) this.reset(b);
    if(!active)return [];
    const shots=[];
    if(b.spec.hard && b.cutCount!==this.pulses){
      this.pulses=b.cutCount;
      shots.push({k:b.cutCount%3===0?2:1,v:.76});
    }
    if(!b.spec.pops){this.queue=[];this.loaded=false;return shots;}
    if(b.thr>.56 && b.rpm>.47 && !b.shift){
      this.loaded=true;this.peak=b.rpm;this.queue=[];
    }
    if(this.loaded && b.thr<.18) {
      this.loaded=false;
      this.queue= this.peak>.74 ? [.025,.115,.26,.44] : [.036,.16];
    }
    if(b.thr>.32 || b.rpm<.22)this.queue=[];
    for(let i=0;i<this.queue.length;i++)this.queue[i]-=dt;
    while(this.queue.length && this.queue[0]<=0){
      const size=this.queue.length;
      this.queue.shift();
      shots.push({k:size>=4?2:size>=2?1:0,v:.38+.11*size});
    }
    return shots;
  }
}
