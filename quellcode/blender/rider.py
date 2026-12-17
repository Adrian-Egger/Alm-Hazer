"""Fahrer: MakeHuman-Koerper (CC0) in Sitzhaltung, Gewand mit Blender-Stoffsimulation, Stiefel/Helm/Handschuhe modelliert.
Rechnet in three.js-Achsen (x rechts, y hoch, -z vorne)."""
import sys, os, json, math, pickle
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from kit import *
import surfaces
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); TEX = ROOT + '/tex/'; OUT = ROOT + '/assets'
MH = os.environ.get('MAKEHUMAN', '/tmp/dl/mh/r/makehuman/data/')
A = np.array; nz = lambda v: v / np.linalg.norm(v)
PARTS = ['torso', 'ua0', 'fa0', 'ua1', 'fa1', 'th0', 'sh0', 'th1', 'sh1']
L_UA, L_FA, L_TH, L_SH = .2545, .262, .430, .437
HIP = A([0, .995, .13]); PITCH = -.42

def b3(p): return (p[0], -p[2], p[1])                       # three -> Blender
def frame(f, t, pole):
    Y = nz(f - t); Z = -pole; Z = nz(Z - Y * Z.dot(Y)); X = np.cross(Y, Z); M = np.eye(4); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = X, Y, Z, f; return M
def limb(root, tg, l1, l2, pole):
    d = np.linalg.norm(tg - root); u = (tg - root) / d; d = min(d, (l1 + l2) * .999); t = root + u * d; c = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d); s = math.sqrt(max(0, 1 - c * c)); q = nz(pole - u * pole.dot(u)); j = root + u * l1 * c + q * l1 * s; return frame(root, j, q), frame(j, t, q)
def load():
    V = []; F = []; g = None
    for l in open(MH + '3dobjs/base.obj'):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '): g = l.split()[1]
        elif l.startswith('f ') and g == 'body': F.append([int(x.split('/')[0]) - 1 for x in l.split()[1:]])
    V = A(V)
    for f in ('universal-male-young-averagemuscle-averageweight', 'caucasian-male-young'):
        for l in open(MH + f'targets/macrodetails/{f}.target'):
            if l.strip() and l[0] != '#': a = l.split(); V[int(a[0])] += [float(x) for x in a[1:4]]
    sk = json.load(open(MH + 'rigs/default.mhskel')); W = json.load(open(MH + 'rigs/default_weights.mhw'))['weights']
    T = lambda P: np.stack([-P[..., 0], P[..., 1], -P[..., 2]], -1) / 10
    V = T(V); J = lambda b, e='head': V[sk['joints'][sk['bones'][b][e]]].mean(0)
    return V, F, J, W

def prepare():
    V, F, J, W = load(); hipc = (J('upperleg01.L') + J('upperleg01.R')) / 2; V0 = V - hipc; j = lambda b, e='head': J(b, e) - hipc
    rest = {'torso': np.eye(4)}; jo = {}
    for i, S in ((0, 'R'), (1, 'L')):
        sh, el, wr = j('upperarm01.' + S), j('lowerarm01.' + S), j('wrist.' + S); u = nz(wr - sh); p = (el - sh) - u * (el - sh).dot(u); p = nz(p); rest[f'ua{i}'], rest[f'fa{i}'] = frame(sh, el, p), frame(el, wr, p)
        h, k, a = j('upperleg01.' + S), j('lowerleg01.' + S), j('foot.' + S); p = A([0, 0, -1.]); rest[f'th{i}'], rest[f'sh{i}'] = frame(h, k, p), frame(k, a, p); jo[i] = dict(sh=sh, el=el, wr=wr, h=h, k=k, a=a)
    m = lambda b: ('torso' if b.split('.')[0].rstrip('0123456789-') in ('spine', 'root', 'pelvis', 'neck', 'clavicle', 'breast', 'shoulder', 'head') else None) or next((p + ('0' if b.endswith('.R') else '1') for q, p in (('upperarm', 'ua'), ('lowerarm', 'fa'), ('wrist', 'fa'), ('finger', 'fa'), ('metacarpal', 'fa'), ('upperleg', 'th'), ('lowerleg', 'sh'), ('foot', 'sh'), ('toe', 'sh')) if b.startswith(q)), 'torso')
    w = np.zeros((len(V0), 9))
    for b, l in W.items():
        l = np.asarray(l, float)
        if len(l): w[l[:, 0].astype(int), PARTS.index(m(b))] += l[:, 1]
    w /= np.maximum(w.sum(1, keepdims=True), 1e-9)
    nb = len(V0); acc = [set() for _ in range(nb)]
    for f in F:
        for a, b in zip(f, f[1:] + f[:1]): acc[a].add(b); acc[b].add(a)
    import scipy.sparse as sp
    r = [i for i, s in enumerate(acc) for _ in s]; cc = [q for s in acc for q in s]; D = sp.csr_matrix((np.ones(len(r)), (r, cc)), (nb, nb)); dg = np.maximum(A(D.sum(1)).ravel(), 1)
    for _ in range(14): w = .5 * w + .5 * (D @ w) / dg[:, None]
    w /= np.maximum(w.sum(1, keepdims=True), 1e-9)
    # Sitzhaltung (gleiche Werte wie in src/bike.js)
    c, s = math.cos(PITCH), math.sin(PITCH); Rt = np.eye(4); Rt[:3, :3] = [[1, 0, 0], [0, c, -s], [0, s, c]]; Rt[:3, 3] = HIP; pose = {'torso': Rt}; at = lambda p: (Rt @ np.append(p, 1))[:3]
    for i in (0, 1):
        sg = -1 if i else 1; pose[f'ua{i}'], pose[f'fa{i}'] = limb(at(jo[i]['sh']), A([sg * .338, 1.190, -.197]), L_UA, L_FA, A([sg * .9, .30, .35])); pose[f'th{i}'], pose[f'sh{i}'] = limb(at(jo[i]['h']), A([sg * .172, .468, .150]), L_TH, L_SH, A([sg * .24, .35, -1]))
    G = np.stack([pose[p] @ np.linalg.inv(rest[p]) for p in PARTS]); P = np.einsum('vb,bij,vj->vi', w, G, np.c_[V0, np.ones(nb)])[:, :3]
    return dict(V0=V0, F=F, w=w, P=P, rest=rest, pose=pose, jo=jo, D=D, dg=dg, j=j)

def mesh(name, V, F, material=None):
    used = sorted({i for f in F for i in f}); mp = {a: i for i, a in enumerate(used)}; me = bpy.data.meshes.new(name); me.from_pydata([b3(V[i]) for i in used], [], [[mp[i] for i in f] for f in F]); me.update(); return link(me, name, material), A(used)
def vattr(ob, n, arr): a = ob.data.attributes.new(n, 'FLOAT_VECTOR', 'POINT'); a.data.foreach_set('vector', np.asarray(arr, np.float32).ravel())
def getv(me): a = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', a); return a.reshape(-1, 3)
def getattr_(me, n): a = np.empty(len(me.vertices) * 3); me.attributes[n].data.foreach_get('vector', a); return a.reshape(-1, 3)

def cloth(D):
    V0, F, w, P = D['V0'], D['F'], D['w'], D['P']; sc = bpy.context.scene
    # Koerper leicht glaetten, Protektoren aufdicken
    Q = P.copy()
    for _ in range(4): Q = .6 * Q + .4 * (D['D'] @ Q) / D['dg'][:, None]
    g = (np.exp(-((V0[:, 1] + .04) / .09) ** 2) * (V0[:, 2] > -.02) * (np.abs(V0[:, 0]) < .16))[:, None]
    for _ in range(60): Q = Q + g * .6 * ((D['D'] @ Q) / D['dg'][:, None] - Q)
    body, used = mesh('body', Q, F); nv = np.empty(len(used) * 3); body.data.vertices.foreach_get('normal', nv); nv = nv.reshape(-1, 3); co = getv(body.data); r0 = V0[used]
    add = np.full(len(used), .004)
    for i in (0, 1):
        k = D['jo'][i]['k']; d = np.linalg.norm((r0 - k) * [1, .62, 1], axis=1); add += .020 * np.exp(-(d / .085) ** 2) * (r0[:, 2] < k[2] + .03); e = D['jo'][i]['el']; add += .010 * np.exp(-(np.linalg.norm(r0 - e, axis=1) / .06) ** 2)
    add += .012 * np.exp(-((r0[:, 1] - .36) / .13) ** 2) * (np.abs(r0[:, 0]) < .2)
    co2 = co + nv * add[:, None]; body.data.vertices.foreach_set('co', co2.ravel()); body.data.update()
    m = body.modifiers.new('c', 'COLLISION'); body.collision.thickness_outer = .004; body.collision.cloth_friction = 18
    wr = lambda i: nz(D['jo'][i]['wr'] - D['jo'][i]['el']); arm = np.full(len(V0), -1.)
    for i in (0, 1): q = (V0 - D['jo'][i]['el']) @ wr(i) / L_FA; ok = w[:, 2 + 2 * i] > .5; arm[ok] = q[ok]
    waist = .085; shin = D['jo'][0]['k'][1] - .215; neck = .60
    res = []
    for name, keep, off in (('jersey', lambda y, a, x: (y > waist - .03) & (y < neck) & (a < .93), .016), ('hose', lambda y, a, x: (y < waist + .03) & (y > shin) & (a < 0), .018)):
        ids = {i for i in range(len(V0)) if keep(V0[i, 1], arm[i], 0)}; arms = {i for i in ids if w[i, 1:5].sum() > .5}
        if name == 'hose': ids -= arms
        Fk = [f for f in F if all(i in ids for i in f)]; ob, us = mesh(name, P, Fk); n = np.empty(len(us) * 3); body_n = np.zeros((len(V0), 3)); body_n[used] = nv
        co = getv(body.data); full = np.zeros((len(V0), 3)); full[used] = co; y = V0[us, 1]
        loose = np.full(len(us), off)
        if name == 'jersey': loose += .012 * np.exp(-((y - .17) / .09) ** 2); loose = np.where(arm[us] > .80, .006, loose); loose = np.where(y < waist + .015, .005, loose); loose = np.where((y > neck - .05) & (np.abs(V0[us, 0]) < .1), .008, loose)
        else: loose = np.where(y > waist - .03, .017, loose); loose = np.where(y < shin + .03, .016, loose); loose += .010 * np.exp(-((y + .22) / .10) ** 2)
        ob.data.vertices.foreach_set('co', (full[us] + body_n[us] * loose[:, None]).ravel())
        vattr(ob, 'rest', V0[us]); 
        for q in range(3): vattr(ob, f'_W{q}', w[us][:, q * 3:q * 3 + 3])
        pin = ob.vertex_groups.new(name='pin')
        for i, (yy, u) in enumerate(zip(y, us)):
            v = 0.
            if name == 'jersey': v = max(np.clip((waist + .012 - yy) / .02, 0, 1), np.clip((arm[u] - .84) / .06, 0, 1), np.clip((yy - neck + .045) / .03, 0, 1) if abs(V0[u, 0]) < .11 else 0)
            else: v = max(np.clip((yy - waist + .012) / .02, 0, 1), np.clip((shin + .035 - yy) / .03, 0, 1))
            if v > 0: pin.add([i], float(v), 'REPLACE')
        s = ob.modifiers.new('sub', 'SUBSURF'); s.levels = s.render_levels = 1; apply_mods(ob)
        c = ob.modifiers.new('cl', 'CLOTH'); t = c.settings; t.quality = 7; t.mass = .28; t.tension_stiffness = 22; t.compression_stiffness = 14; t.shear_stiffness = 7; t.bending_stiffness = .9 if name == 'jersey' else 2.2; t.air_damping = 1.5; t.vertex_group_mass = 'pin'; t.pin_stiffness = 1; t.shrink_min = -.075 if name == 'jersey' else -.055
        c.collision_settings.distance_min = .003; c.collision_settings.collision_quality = 3; c.collision_settings.use_self_collision = False; c.point_cache.frame_end = 60; res.append(ob)
    sc.frame_start = 1; sc.frame_end = 60
    for f in range(1, 47): sc.frame_set(f)
    out = []
    for ob in res:
        apply_mods(ob); bm = bmesh.new(); bm.from_mesh(ob.data)
        for _ in range(2): bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=.35, use_axis_x=True, use_axis_y=True, use_axis_z=True)
        bm.to_mesh(ob.data); bm.free(); out.append(ob); v = getv(ob.data); print(ob.name, len(v), v.min(0).round(2), v.max(0).round(2))
    return body, out


from PIL import Image, ImageDraw, ImageFont
FB, FI = surfaces.FB, surfaces.FI
RED = (200, 16, 26); INK = (22, 24, 29); WH = (240, 239, 235)
def txt(im, xy, s, size, fill, ang=0, font=FI, flip=False):
    l = Image.new('RGBA', (int(size * max(3, len(s))), size * 2), (0, 0, 0, 0)); ImageDraw.Draw(l).text((l.width // 2, l.height // 2), s, font=ImageFont.truetype(font, size), fill=fill, anchor='mm'); l = l.rotate(ang, Image.BICUBIC, expand=True)
    if flip: l = l.transpose(Image.FLIP_LEFT_RIGHT)
    im.paste(l, (int(xy[0] - l.width / 2), int(xy[1] - l.height / 2)), l)
# Atlas: links Vorderansicht, rechts Rueckansicht. Ruhepose x +-.55, y -.65 .. .65
PX = lambda x, back: (1024 if back else 0) + ((-x if not back else x) + .55) / 1.1 * 1024
PY = lambda y: (.66 - y) / 1.32 * 2048 / 1.0
def textures():
    im = Image.new('RGB', (2048, 2048), RED); d = ImageDraw.Draw(im); L = lambda pts, col, b: [d.polygon([(PX(x * q, b), PY(y)) for x, y in pts], fill=col) for q in (1, -1)]
    for b in (0, 1):
        L([(0, -.7), (.56, -.7), (.56, .075), (0, .075)], INK, b)                                   # Hose
        L([(0, .60), (.10, .60), (.145, .47), (.10, .33), (0, .28)], WH if not b else INK, b)
        L([(.10, .60), (.125, .60), (.168, .47), (.12, .31), (0, .25), (0, .28), (.10, .33), (.145, .47)], INK if not b else WH, b)
        L([(.10, .05), (.24, .05), (.24, .33), (.155, .24)], INK, b); L([(.085, .05), (.10, .05), (.155, .24), (.24, .33), (.24, .36), (.145, .25)], WH, b)
        # Aermel: Schulter (.188,.467) nach Hand (.49,.15)
        U = A([.302, -.317]); U = U / np.linalg.norm(U); N_ = A([-U[1], U[0]]); S_ = A([.188, .467]); q = lambda a, c: tuple(S_ + U * a + N_ * c)
        L([q(.10, -.12), q(.16, .12), q(.185, .12), q(.125, -.12)], WH, b); L([q(.14, -.12), q(.20, .12), q(.50, .12), q(.50, -.12)], INK, b); L([q(.33, -.12), q(.36, .12), q(.375, .12), q(.345, -.12)], RED, b)
        # Hose: Streifen und Kniepolster
        L([(.19, .075), (.215, .075), (.235, -.20), (.21, -.20)], RED, b); L([(.10, -.10), (.215, -.16), (.215, -.185), (.10, -.125)], WH, b); L([(.075, -.33), (.235, -.33), (.225, -.50), (.095, -.50)], (44, 47, 54), b); L([(.075, -.315), (.235, -.315), (.235, -.33), (.075, -.33)], RED, b)
        for i in range(5): L([(.095, -.36 - i * .026), (.215, -.36 - i * .026), (.215, -.366 - i * .026), (.095, -.366 - i * .026)], (20, 21, 25), b)
    txt(im, (PX(0, 0), PY(.40)), 'VOLLGAS', 70, INK); txt(im, (PX(0, 0), PY(.345)), 'SUPERMOTO', 38, RED, font=FB); txt(im, (PX(0, 1), PY(.44)), 'VOLLGAS', 78, WH); txt(im, (PX(0, 1), PY(.35)), '7', 250, WH); txt(im, (PX(0, 1), PY(.025)), 'GATSCH RACING', 46, WH, font=FB)
    for q, an in ((1, -40), (-1, 40)):
        txt(im, (PX(-.165 * 1 * q, 0), PY(-.06)), 'GATSCH', 50, WH, an * -2.1 if 0 else 0, font=FB)
    a = np.asarray(im).astype(np.float32); n = surfaces.noise(2048, 2048, 3, 40)[..., None]; w = surfaces.noise(2048, 2048, 300, 900)[..., None]; a = a * (1 + .10 * n + .16 * w)
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).resize((1536, 1536), Image.LANCZOS).save(TEX + 'suit.jpg', quality=88)
    im = Image.new('RGB', (1024, 1024), WH); d = ImageDraw.Draw(im)                         # Helm: oben rechte Seite, unten linke
    for h in (0, 1):
        # u: hinten 0 .. vorne 1 auf der rechten Seite (Fahrtrichtung rechts im Bild), links gespiegelt
        X = (lambda u: u * 1024) if h == 0 else (lambda u: 1024 - u * 1024); Y = lambda v: h * 512 + (1 - v) * 512; P = lambda pts, c: d.polygon([(X(u), Y(v)) for u, v in pts], fill=c)
        P([(0, .10), (.30, .22), (.55, .20), (.80, .34), (1, .30), (1, 0), (0, 0)], INK); P([(0, .24), (.28, .34), (.55, .28), (.80, .42), (1, .40), (1, .30), (.80, .34), (.55, .20), (.30, .22), (0, .10)], RED)
        P([(0, .62), (.25, .74), (.60, .97), (.30, .95), (0, .80)], RED); P([(0, .56), (.28, .69), (.68, .96), (.60, .97), (.25, .74), (0, .60)], INK)
    im.save(TEX + 'helmet.jpg', quality=90)
    im = Image.new('RGB', (1024, 96), INK); d = ImageDraw.Draw(im); d.rectangle((0, 0, 1024, 12), fill=RED); d.rectangle((0, 84, 1024, 96), fill=RED)
    for x in (170, 512, 854): txt(im, (x, 48), 'GATSCH', 62, WH)
    im.save(TEX + 'strap.jpg', quality=90)

def sdfmesh(fn, lo, hi, h, material, name, smooth=3, tris=None):
    from skimage.measure import marching_cubes
    ax = [np.arange(a, b, h) for a, b in zip(lo, hi)]; X, Y, Z = np.meshgrid(*ax, indexing='ij'); v, f, _, _ = marching_cubes(fn(X, Y, Z), 0.); v = v * h + A(lo)
    me = bpy.data.meshes.new(name); me.from_pydata(v.tolist(), [], f.tolist()); ob = link(me, name, material); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    for _ in range(smooth): bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=.4, use_axis_x=True, use_axis_y=True, use_axis_z=True)
    bm.to_mesh(me); bm.free(); return decim(ob, tris)
def decim(ob, tris):
    n = sum(len(p.vertices) - 2 for p in ob.data.polygons)
    if tris and n > tris: m = ob.modifiers.new('d', 'DECIMATE'); m.ratio = tris / n; apply_mods(ob)
    for p in ob.data.polygons: p.use_smooth = True
    return ob
def wrap(ob, to, off):
    m = ob.modifiers.new('w', 'SHRINKWRAP'); m.target = to; m.offset = off; m.wrap_mode = 'ABOVE_SURFACE'; apply_mods(ob)
    for p in ob.data.polygons: p.use_smooth = True
    return ob
smin = lambda a, b, k: np.minimum(a, b) - np.maximum(k - np.abs(a - b), 0) ** 2 / (4 * k); smax = lambda a, b, k: -smin(-a, -b, k)

def helmet():
    M = MATS
    def shell(x, y, z, t=0.):
        sk = (np.sqrt((x / .119) ** 2 + ((y + .004) / .143) ** 2 + ((z - .142) / .122) ** 2) - 1) * .122
        ax = np.abs(x); r = ((ax / .104) ** 2.0 + (np.maximum(y - .0, 0) / .176) ** 1.75 + (np.minimum(y, 0) / .125) ** 2) ** .5; dr = np.abs(r - .93) * .125 - .010 + t; zc = .040 + np.maximum(y, 0) * .10; dz = np.abs(z - zc) - (.040 - .05 * np.clip(y, 0, .16)); bar = np.hypot(np.maximum(dr, 0), np.maximum(dz, 0)) + np.minimum(np.maximum(dr, dz), 0) - .008
        low = np.maximum((np.sqrt((x / .108) ** 2 + ((y + .012) / .128) ** 2) - 1) * .11, np.abs(z - .065) - .07)
        return smin(smin(sk, low, .03), bar, .022)
    def fn(x, y, z):
        d = shell(x, y, z); d = d - .0022 * np.clip(1 - np.abs(np.abs(x) - .040 - .01 * np.sin(z * 20)) / .012, 0, 1) * (z > .16) - .0016 * np.clip(1 - np.abs(z - .118 + .25 * y) / .010, 0, 1) * (y < .02)      # Sicken
        inn = np.minimum((np.sqrt((x / .096) ** 2 + ((y - .004) / .120) ** 2 + ((z - .125) / .105) ** 2) - 1) * .1, np.maximum((np.sqrt((x / .088) ** 2 + ((y - .015) / .128) ** 2) - 1) * .1, np.abs(z - .02) - .09))
        zt = .186 - .10 * np.abs(x); zb = .082 + .10 * np.maximum(np.abs(x) - .04, 0) + .018 * np.clip(1 - np.abs(x) / .03, 0, 1) * 0; port = np.maximum(np.maximum(z - zt, zb - z), .030 + .25 * np.abs(x) - y)
        v = np.full_like(x, 1.)
        for q in (1, -1): v = np.minimum(v, np.maximum(np.maximum(np.abs(z - .048 - .12 * (y - .10)) - .011, np.abs(y - .118) - .022), .06 - q * x))          # Luftschlitze am Kinn
        v = np.minimum(v, np.maximum(np.maximum(np.abs(z - .052) - .014, np.abs(x) - .030), .13 - y))
        return smax(smax(smax(smax(d, -inn, .004), -port, .006), -v, .003), -(z + .004 + .03 * np.clip(-y, 0, .1)), .006)
    sh = sdfmesh(fn, (-.15, -.17, -.03), (.15, .21, .285), .0031, M['helmet'], 'shell', 3, 13000)
    uv = sh.data.uv_layers.new(name='UVMap'); me = sh.data
    for p in me.polygons:
        r = p.center.x > 0
        for li in p.loop_indices: c = me.vertices[me.loops[li].vertex_index].co; u = (c.y + .16) / .36; v = (c.z + .02) / .30; uv.data[li].uv = (u, .5 + v / 2) if r else (1 - u, v / 2)
    H = [sh, sdfmesh(lambda x, y, z: (np.sqrt((x / .094) ** 2 + ((y - .002) / .118) ** 2 + ((z - .118) / .112) ** 2) - 1) * .1, (-.12, -.14, -.02), (.12, .15, .25), .010, M['liner'], 'liner', 1), vtube([(0, 0, -.045), (0, .0, .06)], [.060, .064], M['liner'], sides=20, n=1)]
    # Kinn-Gitter
    H.append(patch([[(-.034, .150, .036), (-.034, .151, .068)], [(0, .158, .036), (0, .159, .068)], [(.034, .150, .036), (.034, .151, .068)]], M['liner'], nu=4, nv=2, thick=.002)); H += [vtube([(-.032, .157, z), (0, .166, z), (.032, .157, z)], .0016, M['hblack'], sides=5, n=3) for z in (.046, .052, .058)]
    # Brille: Glas und Rahmen auf gekruemmter Flaeche
    def G(t, z, o=0): a = math.radians(t); return ((.098 + o) * math.sin(a), (.134 + o) * math.cos(a) - .10 * max(0, z - .15) + .0, z)
    per = []
    for i in range(48):
        a = 2 * math.pi * i / 48; c, s = math.cos(a), math.sin(a); t = 50 * math.copysign(abs(c) ** .55, c); z = .134 + .041 * math.copysign(abs(s) ** .6, s); z += .012 * math.exp(-(t / 9) ** 2) * (s < 0); per.append((t, z))
    H.append(vtube([G(t, z, .004) for t, z in per] + [G(*per[0], .004)], .0075, M['gframe'], sides=8, n=1, cap=False)); H.append(vtube([G(t * 1.10, .134 + (z - .134) * 1.16, -.004) for t, z in per] + [G(per[0][0] * 1.10, per[0][1], -.004)], .010, M['foam'], sides=8, n=1, cap=False))
    rows = []
    for i in range(13): t = -50 + 100 * i / 12; e = (1 - min(1, abs(t) / 51) ** 3.6) ** .45; rows.append([G(t, .134 + q * .041 * e + (.012 * math.exp(-(t / 9) ** 2) if q < 0 else 0), .006) for q in (1, .5, 0, -.5, -1)])
    H.append(patch(rows, M['visor'], nu=2, nv=2, thick=.0015, rim=0))
    n = 40; band = [];
    for i in range(n + 1): a = math.radians(50 + 260 * i / n); band.append([(.136 * math.sin(a), .160 * math.cos(a) - .004, .134 + q) for q in (.021, .007, -.007, -.021)])
    b = patch(band, M['strap'], nu=1, nv=1, thick=0, fu=True)[0]; wrap(b, sh, .0022); m = b.modifiers.new('s', 'SOLIDIFY'); m.thickness = .002; apply_mods(b); H.append(b)
    for s in (1, -1): H.append(box((s * .098, .083, .134), (.016, .024, .044), M['gframe'], rot=(0, 0, -s * 50), bevel=.004))
    # Schirm mit Sicken und Schrauben
    pk = [[(-.112, .040, .205), (-.094, .058, .232), (-.052, .072, .252), (-.022, .078, .264), (0, .080, .260), (.022, .078, .264), (.052, .072, .252), (.094, .058, .232), (.112, .040, .205)], [(-.104, .130, .212), (-.086, .138, .238), (-.050, .146, .255), (-.022, .150, .266), (0, .151, .261), (.022, .150, .266), (.050, .146, .255), (.086, .138, .238), (.104, .130, .212)], [(-.084, .214, .206), (-.070, .222, .228), (-.044, .232, .243), (-.020, .238, .252), (0, .240, .248), (.020, .238, .252), (.044, .232, .243), (.070, .222, .228), (.084, .214, .206)], [(-.050, .268, .200), (-.044, .274, .214), (-.030, .281, .224), (-.014, .285, .230), (0, .286, .227), (.014, .285, .230), (.030, .281, .224), (.044, .274, .214), (.050, .268, .200)]]
    H.append(patch(pk, M['peak'], nu=6, nv=2, thick=.0035, cv=(2, 3, 5, 6))); H += [patch([[(s * .118, .052, .196), (s * .103, .058, .224)], [(s * .124, -.012, .192), (s * .112, -.010, .212)], [(s * .122, -.045, .190), (s * .116, -.045, .200)]], M['peak'], nu=4, nv=2, thick=.003) for s in (1, -1)]
    H += [lathe([(0, s * .1285), (.008, s * .1285), (.0105, s * .126), (.0105, s * .115)], (0, -.020, .199), M['hblack'], steps=14) for s in (1, -1)]
    H += [vtube([(s * .03, .02, .262), (s * .032, -.03, .266)], .008, M['hblack'], sides=8, n=1, squash=.5) for s in (1, -1)]
    return group('head', (0, 0, 0), H)

def boots():
    M = MATS; S = []
    sh = [(0, -.012, -.105, .064, .074), (0, -.014, -.14, .064, .076), (0, -.018, -.20, .062, .075), (0, -.012, -.27, .054, .067), (0, -.004, -.34, .046, .058), (0, .000, -.40, .043, .056), (0, .002, -.445, .042, .055), (0, .002, -.475, .030, .040)]
    S.append(eloft(sh, M['boot'], sides=32, n=4, power=2.35)); S.append(eloft([(0, -.012, -.090, .066, .076), (0, -.012, -.108, .0675, .0775), (0, -.013, -.122, .0665, .077)], M['sole'], sides=32, n=2, power=2.35))
    S += [patch([[(-.046, .046, -.120), (-.024, .066, -.118), (0, .071, -.117), (.024, .066, -.118), (.046, .046, -.120)], [(-.046, .042, -.21), (-.024, .062, -.21), (0, .068, -.21), (.024, .062, -.21), (.046, .042, -.21)], [(-.038, .044, -.32), (-.020, .060, -.32), (0, .066, -.32), (.020, .060, -.32), (.038, .044, -.32)], [(-.034, .044, -.40), (-.018, .060, -.405), (0, .065, -.41), (.018, .060, -.405), (.034, .044, -.40)]], M['bplate'], nu=5, nv=3, thick=.007, cv=(1, 3)),
          patch([[(-.040, -.074, -.135), (0, -.095, -.135), (.040, -.074, -.135)], [(-.040, -.078, -.23), (0, -.099, -.23), (.040, -.078, -.23)], [(-.030, -.058, -.33), (0, -.073, -.33), (.030, -.058, -.33)]], M['bplate'], nu=4, nv=4, thick=.007)]
    S += [box((0, .075, -.165 - i * .030), (.030, .006, .012), M['baccent'], bevel=.002) for i in range(3)]
    for z, rx, ry, cy in ((-.165, .0665, .0785, -.016), (-.245, .061, .0745, -.015), (-.325, .0515, .063, -.006)):
        pts = [(rx * math.copysign(abs(math.cos(a)) ** .87, math.cos(a)) * 1.02, cy + ry * math.copysign(abs(math.sin(a)) ** .87, math.sin(a)) * 1.02) for a in (2 * math.pi * i / 36 for i in range(37))]
        S.append(patch([[(x, y, z + .0125 + .010 * x / rx), (x, y, z - .0125 + .010 * x / rx)] for x, y in pts], M['strapb'], nu=1, nv=1, thick=.0035, rim=.0008)); S += [box((rx * 1.09, cy + .012, z + .010), (.010, .046, .022), M['buckle'], rot=(0, 0, -6), bevel=.003), box((rx * 1.15, cy + .018, z + .010), (.005, .030, .012), M['baccent'], bevel=.0015)]
    group('shaft', (0, 0, 0), S)
    F = []; sec = [(-.066, -.070, -.018, .034), (-.060, -.078, .022, .068), (-.035, -.080, .052, .084), (.0, -.080, .062, .088), (.04, -.080, .048, .087), (.085, -.080, .016, .092), (.13, -.080, -.006, .101), (.175, -.079, -.018, .100), (.212, -.076, -.026, .080), (.232, -.070, -.036, .045)]
    P = catmull(sec, 4); bm = bmesh.new(); R = []
    for y, b, t, w in P:
        zc, h = (b + t) / 2, (t - b) / 2; R.append([bm.verts.new((w / 2 * math.copysign(abs(math.cos(a)) ** .78, math.cos(a)), y, zc + h * math.copysign(abs(math.sin(a)) ** (.95 if math.sin(a) > 0 else .6), math.sin(a)))) for a in (2 * math.pi * i / 28 for i in range(28))])
    for a, b in zip(R, R[1:]):
        for i in range(28): bm.faces.new((a[i], a[(i + 1) % 28], b[(i + 1) % 28], b[i]))
    bm.faces.new(R[0]); bm.faces.new(R[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('foot'); bm.to_mesh(me); bm.free(); F.append(link(me, 'ftm', M['boot']))
    ol = smoothpoly([(0, .240), (.034, .224), (.053, .175), (.053, .12), (.044, .06), (.041, .0), (.043, -.04), (.028, -.072), (0, -.078), (-.028, -.072), (-.043, -.04), (-.041, 0), (-.044, .06), (-.053, .12), (-.053, .175), (-.034, .224)], 3)
    F.append(plate(ol, [], -.094, -.076, M['sole'], bevel=.004, axis='z')); F.append(plate([(x * 1.015, y * 1.01) for x, y in ol], [], -.079, -.072, M['baccent'], bevel=.002, axis='z')); F += [box((0, y, -.096), (.088 if y > .07 else .074, .010, .008), M['sole'], bevel=.002) for y in (-.055, -.037, -.019, .085, .105, .125, .145, .165, .185)]
    F.append(patch([[(-.0525, .150, -.066), (-.044, .155, -.022), (0, .158, -.008), (.044, .155, -.022), (.0525, .150, -.066)], [(-.050, .195, -.066), (-.040, .200, -.034), (0, .205, -.020), (.040, .200, -.034), (.050, .195, -.066)], [(-.026, .232, -.066), (-.020, .236, -.048), (0, .240, -.036), (.020, .236, -.048), (.026, .232, -.066)]], M['bplate'], nu=5, nv=3, thick=.004))
    F.append(patch([[(-.045, .035, .016), (-.026, .050, .044), (0, .054, .052), (.026, .050, .044), (.045, .035, .016)], [(-.047, .080, -.006), (-.028, .092, .016), (0, .097, .022), (.028, .092, .016), (.047, .080, -.006)], [(-.052, .128, -.026), (-.032, .137, -.004), (0, .141, .002), (.032, .137, -.004), (.052, .128, -.026)]], M['bplate'], nu=5, nv=3, thick=.005, cv=(1, 3)))
    F += [patch([[(-.0475, .052, -.030), (-.0475, .078, -.034)], [(-.040, .066, .030), (-.041, .094, .014)], [(0, .078, .056 - .012), (0, .106, .030)], [(.040, .066, .030), (.041, .094, .014)], [(.0475, .052, -.030), (.0475, .078, -.034)]], M['strapb'], nu=4, nv=1, thick=.004), box((.0475, .068, .004), (.010, .030, .036), M['buckle'], bevel=.003)]
    for s in (1, -1): F += [lathe([(0, s * .052), (.010, s * .052), (.012, s * .049), (.024, s * .048), (.027, s * .044), (.027, s * .036)], (0, 0, .008), M['bplate'], steps=24, sharp=28), bolt((s * .051, 0, .008), 'x', s, .007), patch([[(s * .046, -.045, -.052), (s * .043, -.048, .010)], [(s * .047, .0, -.055), (s * .0465, .0, -.022)], [(s * .047, .045, -.058), (s * .046, .045, -.036)]], M['bplate'], nu=4, nv=3, thick=.004)]
    group('foot', (0, 0, 0), F)

def glove(D):
    """Hand um den Griff geschlossen. Gruppe 'hand': Ursprung = Griffmitte, rechte Hand"""
    V, F, J, W = load(); S = '.R'; wr = J('wrist' + S); mc = {f: J(f'finger{f}-1' + S) for f in (2, 3, 4, 5)}; mid = (mc[3] + mc[4]) / 2; d = nz(mid - wr); a = mc[2] - mc[5]; a = nz(a - d * a.dot(d)); n = np.cross(d, a); t3, h3 = J('finger3-3' + S, 'tail'), J('finger3-3' + S); s1 = nz(J('finger3-2' + S) - mc[3]); n *= np.sign((nz(t3 - h3) - s1).dot(n))
    def rot(ax, deg): t = math.radians(deg); K = A([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); return np.eye(3) + math.sin(t) * K + (1 - math.cos(t)) * K @ K
    ax = np.cross(d, n); T = {}
    for f in (2, 3, 4, 5):
        M = np.eye(4)
        for q, g in ((1, 58), (2, 82), (3, 52)): p = J(f'finger{f}-{q}' + S); X = np.eye(4); X[:3, :3] = rot(ax, g); X[:3, 3] = p - X[:3, :3] @ p; M = M @ X; T[f'finger{f}-{q}' + S] = M
    M = np.eye(4); tb = J('finger1-1' + S)
    for q, (x, g) in ((1, (nz(d * .9 + a * .35), None)), (2, (a, None)), (3, (a, None))): pass
    X = np.eye(4); X[:3, :3] = rot(d, 38 * np.sign(np.cross(d, a).dot(n))) @ rot(ax, 12); X[:3, 3] = tb - X[:3, :3] @ tb; T['finger1-1' + S] = X; M = X
    for q, g in ((2, 28), (3, 38)): p = J(f'finger1-{q}' + S); td = nz(J(f'finger1-{q}' + S, 'tail') - p); ax2 = nz(np.cross(td, nz(n * .55 - a * .7))); Y = np.eye(4); Y[:3, :3] = rot(ax2, g); Y[:3, 3] = p - Y[:3, :3] @ p; M = M @ Y; T[f'finger1-{q}' + S] = M
    w0 = np.zeros(len(V)); P = np.zeros((len(V), 3)); Vh = np.c_[V, np.ones(len(V))]
    for b, l in W.items():
        if not len(l): continue
        l = np.asarray(l, float); i = l[:, 0].astype(int); w0[i] += l[:, 1]; P[i] += l[:, 1:2] * (Vh[i] @ T.get(b, np.eye(4)).T)[:, :3]
    P /= np.maximum(w0, 1e-9)[:, None]; ids = set(np.where(((V - wr) @ d > -.040) & (np.linalg.norm(V - wr, axis=1) < .25) & (V[:, 0] > .2))[0]); fk = [f for f in F if all(i in ids for i in f)]
    C = mid + d * -.002 + n * .0305; dw = nz(A([0, -.30, -.954])); nw = nz(A([0, -.954, .30])); B = np.stack([d, n, np.cross(d, n)], 1); Bw = np.stack([dw, nw, np.cross(dw, nw)], 1)
    if np.sign((Bw @ B.T @ a)[0]) > 0: print('Hand gespiegelt?')
    Rm = Bw @ B.T; Q = (P - C) @ Rm.T; ob, us = mesh('glove', Q, fk, MATS['glove']); m = ob.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 1; apply_mods(ob); me = ob.data; nv = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('normal', nv); co = getv(me); me.vertices.foreach_set('co', (co + nv.reshape(-1, 3) * .0026).ravel()); decim(ob, 7000); wp = Rm @ (wr - C)
    q = lambda p: Vector(b3(Rm @ (p - C))); G = [ob]; kn = [J(f'finger{f}-1' + S) for f in (2, 3, 4, 5)]
    G += [box(q(p - n * .0125 - d * .010), (.013, .020, .004), MATS['baccent'], rot=(-12, 0, 0), bevel=.0018) for p in kn]; c0 = q(wr - d * .016); dd = Vector(b3(Rm @ d)); G.append(vtube([c0 - dd * .014, c0 + dd * .014], .0345, MATS['hblack'], sides=22, n=1, squash=1.02, cap=False))
    group('hand', (0, 0, 0), G); return wp

def colors():
    t = lambda f: TEX + f + '.jpg'
    mat('suit', img=t('suit'), rough=.86); mat('helmet', img=t('helmet'), rough=.18, coat=1); mat('strap', img=t('strap'), rough=.8); mat('liner', '#0d0e10', 0, .95); mat('hblack', '#17181b', 0, .5); mat('gframe', '#15161a', 0, .35); mat('foam', '#1d1e21', 0, 1); mat('visor', '#b5541a', 1, .06); mat('peak', '#c8101a', 0, .3, coat=.6)
    mat('boot', '#1a1b1e', 0, .55, nrm=t('grain_n')); mat('bplate', '#e6e6e2', 0, .35, rmap=t('gloss_r')); mat('sole', '#0f1012', 0, .85); mat('baccent', '#c8101a', 0, .4); mat('strapb', '#26282c', 0, .5); mat('buckle', '#b9bcc0', 1, .35); mat('glove', '#1c1d21', 0, .8, nrm=t('grain_n')); mat('bolt', '#8f9296', 1, .32); mat('belt', '#15161a', 0, .6)

def assemble(D, gs, wp):
    pose = D['pose']; body = []
    for ob, n in zip(gs, (21000, 15000)):
        decim(ob, n); me = ob.data; me.materials.clear(); me.materials.append(MATS['suit']); r = getattr_(me, 'rest'); nm = A([p.normal[:] for p in me.polygons]); uv = me.uv_layers.new(name='UVMap'); W = np.concatenate([getattr_(me, f'_W{q}') for q in range(3)], 1); Ri = np.stack([D['rest'][p][:3, :3] @ pose[p][:3, :3].T for p in PARTS])
        for p in me.polygons:
            i = list(p.vertices); w = W[i].mean(0); n3 = A([nm[p.index][0], nm[p.index][2], -nm[p.index][1]]); nr = np.einsum('b,bij,j->i', w, Ri, n3); b = nr[2] > 0
            for li, v in zip(p.loop_indices, i): uv.data[li].uv = (PX(r[v][0], False) / 2048 if not b else PX(r[v][0], True) / 2048, 1 - PY(r[v][1]) / 2048)
        me.attributes.remove(me.attributes['rest']); body.append(ob)
    # Guertel und Kragen als Baender am Rumpf
    Rt = pose['torso']; V0 = D['V0']; 
    for y0, hh, off, mt, lim in ((.088, .019, .014, 'belt', .3), (.578, .014, .003, 'suit', .10)):
        s = np.abs(V0[:, 1] - y0) < .022; s &= np.abs(V0[:, 0]) < lim; pts = V0[s]; c = A([0, y0, (pts[:, 2].min() + pts[:, 2].max()) / 2]); rows = []; an = np.arctan2(pts[:, 2] - c[2], pts[:, 0]); rr = np.hypot(pts[:, 2] - c[2], pts[:, 0]); rad = []
        for i in range(40): t = 2 * math.pi * i / 40; e = np.abs(np.angle(np.exp(1j * (an - t)))) < .16; rad.append(rr[e].max() if e.any() else rr.mean())
        rad = np.convolve(np.r_[rad[-2:], rad, rad[:2]], np.ones(5) / 5, 'valid') + off
        for i in range(41): t = 2 * math.pi * i / 40; rows.append([b3((Rt @ A([rad[i % 40] * math.cos(t) * (1 + .03 * 0), y0 + q * hh, c[2] + rad[i % 40] * math.sin(t), 1]))[:3]) for q in (1, 0, -1)])
        o = patch(rows, MATS[mt], nu=1, nv=2, thick=.004, rim=0)[0]; n = len(o.data.vertices); w = np.zeros((n, 9)); w[:, 0] = 1
        if mt == 'suit':
            for l in o.data.uv_layers[0].data: l.uv = (PX(.12, 0) / 2048, 1 - PY(.30) / 2048)
        for q in range(3): vattr(o, f'_W{q}', w[:, q * 3:q * 3 + 3])
        body.append(o)
    bpy.ops.object.select_all(action='DESELECT')
    for o in body: o.select_set(True)
    bpy.context.view_layer.objects.active = body[0]; bpy.ops.object.join(); j = bpy.context.view_layer.objects.active; j.name = 'suit'
    if 'Col' not in j.data.color_attributes: pass
    root = bpy.data.objects.new('rig', None); bpy.context.scene.collection.objects.link(root); j.parent = root
    root['bind'] = json.dumps({p: [round(float(x), 5) for x in pose[p].T.ravel()] for p in PARTS}); root['wrist'] = json.dumps([round(float(x), 5) for x in wp]); root['foot'] = json.dumps([0, 0, 0]); return j

def prev_pose(D, wp):
    """nur fuer Kontrollbilder: Teile an die Haltung setzen"""
    C3 = np.eye(4); C3[:3, :3] = A([[1, 0, 0], [0, 0, -1], [0, 1, 0]]); toB = lambda M: Matrix((C3 @ M @ C3.T).tolist()); keep = []
    def put(n, M):
        src = bpy.data.objects[n].children[0]; o = src.copy(); bpy.context.scene.collection.objects.link(o); o.parent = None; o.matrix_world = toB(M); keep.append(o)
    Rt = D['pose']['torso']; H = np.eye(4); c, s = math.cos(-.05), math.sin(-.05); H[:3, :3] = [[1, 0, 0], [0, c, -s], [0, s, c]]; H[:3, 3] = (Rt @ A([0, .60, -.02, 1]))[:3]; put('head', H)
    for i in (0, 1):
        sg = -1 if i else 1; S = D['pose'][f'sh{i}']; put('shaft', S); F = np.eye(4); t = math.radians(-8); F[:3, :3] = A([[math.cos(.10 * sg), 0, -math.sin(.10 * sg)], [0, 1, 0], [math.sin(.10 * sg), 0, math.cos(.10 * sg)]]).T @ A([[1, 0, 0], [0, math.cos(t), -math.sin(t)], [0, math.sin(t), math.cos(t)]]); F[:3, 3] = (S @ A([0, -.437, 0, 1]))[:3]; put('foot', F)
        G = np.diag([sg, 1, 1, 1.]); G[:3, 3] = [sg * .338, 1.128, -.291]; put('hand', G)
    for n in ('head', 'shaft', 'foot', 'hand'): bpy.data.objects[n].children[0].hide_render = True
    return keep

if __name__ == '__main__':
    pk = '/tmp/cloth.pkl'; D = prepare()
    if '--sim' in sys.argv or not os.path.exists(pk):
        reset(); body, gs = cloth(D); pickle.dump([(getv(o.data), [list(p.vertices) for p in o.data.polygons], {n: getattr_(o.data, n) for n in ('rest', '_W0', '_W1', '_W2')}) for o in gs], open(pk, 'wb'))
    textures(); reset(); colors(); gs = []
    for v, f, at in pickle.load(open(pk, 'rb')):
        me = bpy.data.meshes.new('g'); me.from_pydata(v.tolist(), [], f); o = link(me, 'g', MATS['suit']); gs.append(o)
        for n, a in at.items(): vattr(o, n, a)
    helmet(); boots(); wp = glove(D); print('Handgelenk', wp.round(3)); assemble(D, gs, wp)
    keep = prev_pose(D, wp)
    if '--prev' in sys.argv:
        for i, (cam, ta, le) in enumerate((((2.5, 1.9, 1.4), (0, .05, .98), 50), ((-1.7, -2.4, 1.6), (0, .0, .98), 50), ((.75, 1.15, 1.75), (0, .25, 1.45), 50), ((1.5, .3, .5), (.15, .05, .55), 50), ((.75, .95, 1.5), (.3, .25, 1.15), 60))): preview(f'{ROOT}/shots/rd{i}.png', cam, ta, size=(900, 900), lens=le, samples=32)
    # AO aus der Sitzhaltung in die Originale uebernehmen
    sc = bpy.context.scene; src = {n: bpy.data.objects[n].children[0] for n in ('head', 'shaft', 'foot', 'hand')}; first = {}
    for o in keep: first.setdefault(o.data.name, o)
    for o in list(keep):
        if first[o.data.name] is not o: bpy.data.objects.remove(o)
    for n in src: src[n].hide_render = True
    use = list(first.values()) + [bpy.data.objects['suit']]; sk = [o.name for o in bpy.data.objects if o not in use]
    for n in src: src[n].hide_set(True)
    bake_ao(dist=.20, samples=48, lo=.30, skip=sk)
    for o in first.values(): bpy.data.objects.remove(o)
    for n in src: src[n].hide_render = False; src[n].hide_set(False)
    import kit; orig = bpy.ops.export_scene.gltf
    bpy.ops.object.select_all(action='DESELECT'); bd = ROOT + '/blend'; bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=bd + '/rider.blend', compress=True)
    bpy.ops.export_scene.gltf(filepath=OUT + '/rider.glb', export_format='GLB', export_apply=True, export_yup=True, export_animations=False, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_attributes=True, export_extras=True)
    print('tris', sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == 'MESH' for p in o.data.polygons))
