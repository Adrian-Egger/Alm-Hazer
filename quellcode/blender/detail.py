"""Feindetails fuer die Foehn 500: alles, was man erst aus der Naehe sieht"""
import math, bpy, numpy as np
from kit import *
from mathutils import Vector, Matrix
import surfaces
V = Vector
def cable(pts, r=.0032, m='cable'): return vtube([tuple(p) for p in pts], r, MATS[m], sides=6, n=5, cap=False)
_f = {}
def text3d(s, size, M, mat, depth=.0006, font=None):
    """echte erhabene Buchstaben, X = Leserichtung, Y = oben, Z = aus der Flaeche"""
    cu = bpy.data.curves.new('tx', 'FONT'); cu.body = s; cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.extrude = depth; cu.resolution_u = 2; p = font or surfaces.FB
    if p not in _f or _f[p].name not in bpy.data.fonts: _f[p] = bpy.data.fonts.load(p)
    cu.font = _f[p]; o = bpy.data.objects.new('tx', cu); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); me.materials.clear(); me.transform(M); r = link(me, 'tx', mat, False); return r
def face(pos, s, tilt=0):
    """Matrix fuer Schrift auf einer Seitenflaeche (s=1 rechts, -1 links)"""
    return Matrix.Translation(pos) @ (Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1))) if s > 0 else Matrix(((0, 0, -1, 0), (-1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))) @ Matrix.Rotation(math.radians(tilt), 4, 'Z')
def weld(pts, r, m, closed=False, step=.0032):
    """Schweissraupe mit Schuppen"""
    P = [V(p) for p in pts] + ([V(pts[0])] if closed else []); L = [0]
    for a, b in zip(P, P[1:]): L.append(L[-1] + (b - a).length)
    n = max(4, int(L[-1] / step)) * 2; Q = []; j = 0
    for i in range(n + 1):
        t = L[-1] * i / n
        while j < len(L) - 2 and L[j + 1] < t: j += 1
        Q.append(P[j].lerp(P[j + 1], (t - L[j]) / max(L[j + 1] - L[j], 1e-9)))
    return vtube([tuple(q) for q in Q], [r * (1.18 if i % 2 else .78) for i in range(n + 1)], m, sides=6, n=1, cap=False)
def ring(c, d, r, w, m, k=26):
    """Naht rund um ein Rohr"""
    d = V(d).normalized(); a = d.orthogonal().normalized(); b = d.cross(a); return weld([V(c) + (a * math.cos(t) + b * math.sin(t)) * r for t in (2 * math.pi * i / k for i in range(k))], w, m, True)
def coil(a, b, r, w, turns, m, hook=True):
    a, b = V(a), V(b); d = (b - a); L = d.length; d.normalize(); u = d.orthogonal().normalized(); v = d.cross(u); n = int(turns * 9); P = [tuple(a - d * r * 1.3)] if hook else []
    P += [tuple(a + d * L * i / n + (u * math.cos(i / 9 * 2 * math.pi) + v * math.sin(i / 9 * 2 * math.pi)) * r) for i in range(n + 1)]; P += [tuple(b + d * r * 1.3)] if hook else []; return vtube(P, w, m, sides=5, n=1)
def tie(c, d, r, m):
    """Kabelbinder"""
    c, d = V(c), V(d).normalized(); u = d.orthogonal().normalized(); return [vtube([c - d * .0013, c + d * .0013], r, m, sides=12, n=1, cap=False), box(c + u * r, (.004, .004, .004), m, bevel=.0005, seg=1)]
def grid(rows, n=1): return [[V(p) for p in r] for r in rows]
def on(G, u, v, off=0, side=1):
    R, C = len(G) - 1, len(G[0]) - 1; x, y = min(max(u, 0), .9999) * R, min(max(v, 0), .9999) * C; i, j = int(x), int(y); a, b = x - i, y - j; p = G[i][j].lerp(G[i + 1][j], a).lerp(G[i][j + 1].lerp(G[i + 1][j + 1], a), b); n = (G[i + 1][j] - G[i][j]).cross(G[i][j + 1] - G[i][j]).normalized(); n = n if n.x * side > 0 else -n; return p + n * off, n

def carbon_tex():
    n = 512; k = 32; w = n // k; y, x = np.mgrid[0:n, 0:n]; i, j = x // w, y // w; over = ((i + j) % 4) < 2; u, v = (x % w) / w - .5, (y % w) / w - .5; c = np.where(over, np.cos(u * 2.6), np.cos(v * 2.6)); fib = np.where(over, np.sin(x * 2.4), np.sin(y * 2.4)) * .05; L = np.where(over, 46, 25) * (.55 + .45 * c) * (1 + fib)
    import cv2; cv2.imwrite(surfaces.T + 'carbon_c.jpg', np.dstack([L * 1.04, L, L * .98]).astype(np.uint8), [1, 92]); surfaces.nrm((c * .5 + fib).astype(np.float32), 1.6, 'carbon_n.jpg')
def contours(im, col, seed=0, width=2, levels=15, alpha=.5):
    """Hoehenlinien wie auf einer Wanderkarte, unser eigenes Dekor"""
    from PIL import Image, ImageDraw; from skimage.measure import find_contours
    w, h = im.size; surfaces.R = np.random.default_rng(seed + 20); z = surfaces.noise(h // 4, w // 4, 1, 5) + .22 * surfaces.noise(h // 4, w // 4, 5, 12); l = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(l)
    for q, lv in enumerate(np.linspace(z.min() * .9, z.max() * .9, levels)):
        for c in find_contours(z, lv):
            if len(c) > 12: d.line([(float(b) * 4, float(a) * 4) for a, b in c], fill=(*col, int(255 * alpha * (1 if q % 5 == 0 else .55))), width=width * (2 if q % 5 == 0 else 1), joint='curve')
    im.paste(l, (0, 0), l); return im

def can(out, M, spec, tr):
    a, b, rr, sq = spec; a, b = V(a), V(b); d = (b - a).normalized(); up = V((1, 0, 0)); up = (up - d * up.dot(d)).normalized(); sd = d.cross(up)
    for t in (.045, .945):
        for i in range(16):
            g = 2 * math.pi * (i + .5) / 16; n_ = up * math.cos(g) * sq + sd * math.sin(g); p = a.lerp(b, t) + n_ * (rr + .0016); q = lathe([(0, .0016), (.0016, .0013), (.0026, .0004), (.0028, 0)], (0, 0, 0), M['bolt'], axis='z', steps=8); q.data.transform(Matrix.Translation(p) @ n_.to_track_quat('Z', 'Y').to_matrix().to_4x4()); out.append(q)
    out.append(weld([a.lerp(b, i / 30) + (sd * -1) * (rr + .0003) for i in range(31)], .0013, M['steel'])); e = b + d * .052
    for i in range(-3, 4): h = math.sqrt(max(0, (tr * .855) ** 2 - (i * (tr * .24)) ** 2)); out += [vtube([e + up * i * (tr * .24) - sd * h, e + up * i * (tr * .24) + sd * h], .0007, M['steel'], sides=4, n=1), vtube([e + sd * i * (tr * .24) - up * h, e + sd * i * (tr * .24) + up * h], .0007, M['steel'], sides=4, n=1)]

def chassis(ch, M, shroud, seat, can, at):
    W = M['weld']; blk = M['black']
    # Schweissnaehte am Rahmen
    for s in (1, -1):
        for c, d, r in (((s * .022, .398, .862), (s * .05, -.13, -.06), .0155), ((s * .108, .05, .675), (s * .01, -.2, -.12), .0158), ((s * .092, -.175, .44), (0, 0, 1), .0158), ((s * .028, .372, .775), (s * .06, -.17, -.08), .0126), ((s * .016, .398, .785), (s * .01, -.04, -.2), .0142), ((s * .086, -.172, .33), (0, .2, -.8), .0142)): ch.append(ring(c, d, r, .0021, W))
        ch += [weld([(s * .033, .395, .865), (s * .033, .31, .829), (s * .033, .345, .775), (s * .033, .386, .76)], .0019, W, True), bolt((s * .104, -.17, .455), 'x', s, .0055)]
        # Tankverkleidung: erhabene Zierlinie und Luftschlitze, der Oberflaeche nachgefuehrt
        G = grid([[(p[0] * s, p[1], p[2]) for p in r] for r in shroud]); 
        for u, v in ((.93, .30), (.90, .62), (.55, .22)): p, n_ = on(G, u, v, .0015, s); ch += [lathe([(0, s * .0012), (.0085, s * .0012), (.0095, s * .0004), (.0095, -s * .001)], p, M['accp'], steps=16), bolt(p + n_ * .0008, 'x', s, .0052)]
        # Ziernaht an der Sitzbank
        S = [[V(p) for p in r] for r in seat]; line = catmull([r[1 if s < 0 else 5] for r in S], 26); line2 = catmull([r[2 if s < 0 else 4] for r in S], 26)
        for q, (a, b, c) in enumerate(zip(line[::2], line[1::2], line2[::2])): o = (a - c).normalized() * .004; up = V((0, 0, .0030)); ch.append(vtube([a + up - o * .6, a.lerp(b, .72) + up - o * .6], .00085, M['thread'], sides=4, n=1))
    ch += [weld([(x, .345, .857), (x * .6, .31, .852)], .002, W) for x in (.03, -.03)]
    # Motor: Gravuren, Entlueftung, Oelschauglas, Stehbolzen, Dichtungen, Guss-Rippen
    X = .088; ch += [text3d('FÖHN', .030, face((X + .0405, .065, .344), 1), M['bolt'], .0008, surfaces.FI), text3d('510', .019, face((X + .0405, .065, .319), 1), M['bolt'], .0008), text3d('LINZ', .016, face((-X - .0325, .10, .340), -1), M['bolt'], .0007), text3d('DOHC', .013, face((-X - .0325, .10, .321), -1), M['bolt'], .0007)]
    ch += [lathe([(0, X + .0235), (.0085, X + .0235), (.0105, X + .0245), (.0125, X + .0235), (.0125, X + .016)], (0, .150, .395), M['alu'], steps=18), lathe([(0, X + .0238), (.0085, X + .0238)], (0, .150, .395), M['res'], steps=16), bolt((X + .019, -.045, .30), 'x', 1, .008, hexa=True)]
    for i in range(9): a = i * .698 + .2; ch.append(box((X + .0325, .065 + .050 * math.cos(a), .335 + .050 * math.sin(a)), (.003, .013, .0022), M['cover'], rot=(math.degrees(a), 0, 0), bevel=.0006, seg=1))
    for i in range(7): y = -.12 + i * .045; ch.append(box((0, y, .2095 + .00012 * 0), (.13, .005, .010), M['engine'], bevel=.001, seg=1))
    for s in (1, -1):
        for f in (-.052, .052): ch += [lathe([(0, .010), (.0065, .010), (.0075, .008), (.0075, 0)], at(s * .049, f, .078), M['bolt'], axis='z', steps=6), vtube([at(s * .049, f, .078), at(s * .049, f, .096)], .0036, M['bolt'], sides=8, n=1)]
        ch.append(text3d('FÖHN DOHC', .0155, face(at(s * .0628, 0, .165), s, -12 * s), M['bolt'], .0006, surfaces.FI))
    ch += [cable([at(-.03, -.05, .17), (-.05, -.01, .70), (-.045, -.10, .66), (-.02, -.19, .74)], .0060), cable([at(.0, -.062, .16), (.03, -.04, .69), (.06, -.12, .70), (.06, -.20, .74)], .0045)] + [w for q in ((-.05, -.01, .70), (.03, -.04, .69)) for w in tie(q, (0, -1, .2), .0068, M['thread'])]
    # Kupplungsnehmer, Gangsensor, Steckverbinder, Kabelbaum
    ch += [lathe([(0, -X - .034), (.015, -X - .034), (.017, -X - .031), (.017, -X - .010)], (0, -.055, .440), M['anod'], steps=22, sharp=28), bolt((-X - .030, -.055, .459), 'x', -1, .0045), bolt((-X - .030, -.038, .428), 'x', -1, .0045), cable([(-X - .022, -.055, .455), (-.118, -.03, .52), (-.112, .06, .62), (-.085, .20, .74), (-.05, .31, .86), (-.04, .37, .95)], .0042, 'braid')]
    loom = [(-.030, .375, .885), (-.074, .29, .835), (-.100, .14, .735), (-.104, .0, .655), (-.094, -.12, .62), (-.086, -.28, .742), (-.074, -.48, .822)]; ch.append(vtube(loom, .0058, M['tape'], sides=8, n=6)); P = catmull(loom, 5)
    for i in range(2, len(P) - 1, 4): ch += tie(P[i], P[i + 1] - P[i - 1], .0070, M['thread'])
    for p, c in (((-.112, .045, .690), 'black'), ((-.108, -.055, .636), 'conn'), ((-.104, .085, .712), 'conn')): ch += [box(p, (.014, .026, .016), M[c], bevel=.002), box(V(p) + V((0, -.016, 0)), (.011, .010, .013), blk, bevel=.0015), cable([V(p) + V((0, -.02, 0)), V(p) + V((.008, -.045, -.02)), V(p) + V((.02, -.07, -.045))], .0020)]
    # Luefter am linken Kuehler
    c = V((-.112, .288, .690)); T = Matrix.Translation(c) @ Matrix.Rotation(math.radians(-14), 4, 'X')
    f = [lathe([(.047, .010), (.050, .010), (.050, -.010), (.047, -.010)], (0, 0, 0), blk, axis='y', steps=30, closed=True), lathe([(0, -.012), (.015, -.012), (.017, -.009), (.017, .008), (0, .008)], (0, 0, 0), blk, axis='y', steps=18)]
    for i in range(7): a = i * .8976; b = box((0, 0, .031), (.016, .002, .030), blk, rot=(0, 0, 32), bevel=.0004, seg=1); b.data.transform(Matrix.Rotation(a, 4, 'Y')); f.append(b)
    for i in range(3): a = i * 2.094 + .4; f.append(vtube([(0, -.011, 0), (.048 * math.cos(a), -.011, .048 * math.sin(a))], .0022, blk, sides=6, n=1))
    for o in f: o.data.transform(T)
    ch += f
    # Auspuff: Federn, Nieten, Gitter, Hitzeschutz-Lochung
    for s in (1, -1): ch.append(coil((.018 + s * .024, .200, .548), (.026 + s * .024, .232, .526), .0035, .0009, 7, M['steel']))
    # Staender- und Rastenfedern, Pedalspitze, Bremspumpe, Rueckstrahler, Kennzeichenlicht
    ch += [coil((-.122, -.15, .318), (-.130, -.24, .336), .0052, .0012, 13, M['steel'])] + [coil((s * .118, -.135, .352), (s * .140, -.135, .354), .0065, .0012, 4, M['steel'], False) for s in (1, -1)]
    ch += [box((.112, -.175, .4705), (.026, .004, .016), M['res'], bevel=.001), bolt((.118, -.166, .504), 'z', 1, .0035), bolt((.106, -.190, .504), 'z', 1, .0035), coil((.112, -.168, .385), (.112, -.150, .335), .0048, .0011, 9, M['steel']), box((0, -.968, .856), (.030, .012, .008), M['drl'], bevel=.002), box((0, -1.004, .792), (.050, .005, .014), M['red'], bevel=.002)]
    ch += [box((.152 + dx, .088, .3295), (.004, .026, .004), M['steel'], bevel=.0008, seg=1) for dx in (-.014, -.007, 0, .007, .014)]
    # Tankdeckel mit Sechskant und Kette
    ch += [lathe([(0, .0385), (.011, .0385), (.0125, .0365), (.0125, .031)], (0, .262, .946), M['accp'], axis='z', steps=6)] + [box((.0325 * math.cos(t), .262 + .0325 * math.sin(t), .959), (.003, .0035, .014), blk, rot=(0, 0, math.degrees(t)), bevel=.0006, seg=1) for t in (2 * math.pi * i / 18 for i in range(18))]
    ch += [text3d('FÖHN', .0085, Matrix.Translation((0, .262, .9852)) @ Matrix.Rotation(0, 4, 'Z'), M['bolt'], .0003)]

def swing(sw, M):
    W = M['weld']
    for s in (1, -1):
        sw += [ring((s * .096, -.312, .409), (s, 0, .05), .0318, .0022, W, 34), weld([(s * .121, -.60, .342), (s * .120, -.655, .330), (s * .120, -.70, .321)], .002, W), weld([(s * .104, -.235, .449), (s * .112, -.33, .436), (s * .116, -.43, .411)], .0019, W), text3d('FÖHN RACING', .021, face((s * .1208, -.455, .3745), s, 15 * s), M['accp'], .0004, surfaces.FI)]
        sw += [box((s * .1200, -.700 - i * .008, .3225), (.0012, .0012, .006 if i % 2 else .010), M['bolt'], bevel=0) for i in range(8)]; sw += [bolt((s * .1195, -.678, .306), 'x', s, .0045), lathe([(0, -.806), (.007, -.806), (.008, -.803), (.008, -.799)], (s * .106, 0, .302), M['bolt'], axis='y', steps=6)]
    # Sattel hinten: Kolben, Belaege, Entlueftung; Kettenschleifer, Schlauchklemmen
    for y in (-.600, -.645): sw += [lathe([(0, .0665), (.0115, .0665), (.0125, .065), (.0125, .058)], (0, y, .415), M['steel'], steps=18)]
    sw += [box((.0845 + q * .004, -.622, .412), (.004, .060, .026), M[m], bevel=.001) for q, m in ((-1, 'pad_'), (1, 'pad_'))]; sw += [vtube([(.080, -.585, .442), (.080, -.585, .455)], .0035, M['steel'], sides=8, n=1), vtube([(.080, -.585, .454), (.080, -.585, .461)], .0048, M['rubber'], sides=8, n=1), text3d('GRIFF', .013, face((.0943, -.622, .4355), 1, 6), M['weld'], .0004, surfaces.FI)]
    for p, d in (((.113, -.50, .405), (0, 1, .1)), ((.121, -.36, .438), (0, 1, 0))): sw += [vtube([V(p) - V(d) * .004, V(p) + V(d) * .004], .0062, M['anod'], sides=12, n=1), bolt(V(p) + V((.004, 0, -.008)), 'x', 1, .0038)]

def steer(st, M, sp, rotp):
    blk = M['black']
    # Schaltereinheiten: links Licht/Blinker/Hupe, rechts Not-Aus und Starter
    for s in (1, -1):
        c = V((s * .212, .330, 1.112)); R_ = Matrix.Translation(c) @ Matrix.Rotation(math.radians(s * 28), 4, 'Z') @ Matrix.Rotation(math.radians(28), 4, 'X'); q = [box((0, 0, 0), (.030, .034, .042), blk, bevel=.006), box((0, -.0168, 0), (.026, .003, .037), M['dark'], bevel=.0012)]
        q += [box((.000, -.0195, .011), (.016, .005, .009), M['red' if s > 0 else 'conn'], bevel=.0015), box((0, -.0195, -.002), (.018, .005, .006), M['thread'], bevel=.0012), box((0, -.0195, -.013), (.012, .005, .008), M['amber' if s < 0 else 'drl'], bevel=.0015)] + [bolt((x, 0, .0215), 'z', 1, .0028) for x in (-.009, .009)]
        for o in q: o.data.transform(R_)
        st += q; st += [lathe([(0, .012), (.0075, .012), (.0085, .010), (.0085, -.008), (0, -.008)], (s * .262, .372, 1.113), M['accp'], axis='z', steps=14), coil((s * .252, .356, 1.113), (s * .262, .364, 1.113), .0035, .0007, 5, M['steel'], False), text3d('GRIFF', .0068, Matrix.Translation((s * .318, .3595, 1.1162)) @ Matrix.Rotation(math.radians(-s * 10), 4, 'Z') @ Matrix.Rotation(math.radians(55), 4, 'X'), M['accp'], .0002)]
        # Griffe mit Rautenprofil
        g0, g1 = V((s * .290, .3035, 1.1270)), V((s * .396, .2760, 1.1301)); d = (g1 - g0).normalized(); u = d.orthogonal().normalized(); w = d.cross(u)
        for i in range(15):
            for k in range(10): a = 2 * math.pi * (k + (i % 2) * .5) / 10; n_ = u * math.cos(a) + w * math.sin(a); p = g0.lerp(g1, i / 14) + n_ * .0176; b = box((0, 0, 0), (.0042, .0062, .0016), M['rubber'], bevel=0); b.data.transform(Matrix.Translation(p) @ Matrix((d, n_.cross(d), n_)).transposed().to_4x4()); st.append(b)
        st += [vtube([sp(s * .098, .098, .03), sp(s * .098, .1045, .03)], .0125, M['accp'], sides=6, n=1), vtube([sp(s * .098, .104, .03), sp(s * .098, .1085, .03)], .0045, M['chrome'], sides=6, n=1)]
        for t in (.60, .80): st.append(vtube([sp(s * .098, -.30 * t - .004, .03), sp(s * .098, -.30 * t + .004, .03)], .0285, M['accp'], sides=26, n=1, cap=False))
    st += [rotp(text3d('FÖHN', .020, Matrix.Translation((0, .026, .0606)) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Identity(4), M['weld'], .0006, surfaces.FI))]
    for x in (-.0215, 0, .0215): st += [lathe([(0, .0010), (.0042, .0010), (.0048, .0004), (.0048, -.001)], (x, .4395 - .004, 1.0865), M['thread'], axis='z', steps=12)]
    # Zuendschloss mit Schluessel, Hupe, Kabel mit Bindern
    st += [lathe([(0, .012), (.011, .012), (.013, .010), (.013, -.010), (0, -.010)], (.050, .432, 1.012), M['steel'], axis='z', steps=18), box((.050, .432, 1.034), (.0022, .012, .026), M['steel'], bevel=.0006), box((.050, .432, 1.052), (.005, .020, .018), blk, bevel=.0022), vtube([(.050, .432, 1.061), (.054, .424, 1.054), (.058, .418, 1.030)], .0012, M['steel'], sides=5, n=4), box((.060, .417, 1.020), (.012, .002, .020), M['accp'], bevel=.0008)]
    st += [lathe([(0, .522), (.018, .522), (.026, .518), (.028, .512), (.028, .500), (0, .500)], (-.045, 0, .862), blk, axis='y', steps=24, sharp=28), lathe([(0, .5235), (.010, .5235), (.012, .522)], (-.045, 0, .862), M['chrome'], axis='y', steps=16)]
    for p, d in (((.15, .44, 1.085), (1, -.4, .4)), ((-.15, .45, 1.075), (1, .3, .4)), ((.06, .445, .99), (.6, 0, .7))): st += tie(p, d, .0085, M['thread'])

def fork(fl, M, sp, FA):
    for s in (1, -1):
        fl += [vtube([sp(s * .098, -.322, .03), sp(s * .098, -.330, .03)], .0262, M['rubber'], sides=24, n=1, cap=False), bolt((s * .118, FA[0] - .012, FA[1] + .012), 'x', s, .0048), lathe([(0, s * .1205), (.0095, s * .1205), (.011, s * .119), (.011, s * .112)], (0, FA[0] + .002, FA[1] - .040), M['accp'], steps=6)]
        fl += [bolt(sp(s * .1325, u, .0), 'x', s, .0045) for u in (-.36, -.47)]
    for y, z in ((-.140, .112), (-.136, .066)):
        fl += [lathe([(.0182, -.1088), (.0196, -.1088), (.0196, -.106)], (0, FA[0] + y, FA[1] + z), M['accp'], steps=20), bolt((-.112, FA[0] + y, FA[1] + z), 'x', -1, .0075, hexa=True)]
    fl += [text3d('GRIFF', .0215, face((-.1085, FA[0] - .118, FA[1] + .090), -1, 62), M['weld'], .0005, surfaces.FI), box((-.0745, FA[0] - .137, FA[1] + .088), (.004, .030, .075), M['pad_'], bevel=.001), box((-.0835, FA[0] - .137, FA[1] + .088), (.004, .030, .075), M['pad_'], bevel=.001), vtube([(-.080, FA[0] - .150, FA[1] + .150), (-.080, FA[0] - .152, FA[1] + .164)], .0034, M['steel'], sides=8, n=1), vtube([(-.080, FA[0] - .152, FA[1] + .163), (-.080, FA[0] - .153, FA[1] + .171)], .0047, M['rubber'], sides=8, n=1), lathe([(0, .0035), (.008, .0035), (.0085, 0)], (-.085, FA[0] - .160, FA[1] + .147), M['accp'], axis='z', steps=6)]

def rim(o, M, C, w, front):
    """Felgenschriftzug, Ventilkappe, Wuchtgewicht, Nippel-Verstaerkung"""
    x0, y, z = C; r = .2066
    for s in (1, -1):
        for base in (math.pi / 2, math.pi / 2 + 2.0944, math.pi / 2 + 4.1888):
            txt = 'FÖHN RACING'; n = len(txt)
            for i, chx in enumerate(txt):
                if chx == ' ': continue
                a = base + (i - (n - 1) / 2) * .036 * (-1); sgn = s; yy, zz = r * math.cos(a) * sgn, r * math.sin(a); T_ = Matrix.Translation((s * (w * .48 + .0030), y + yy, z + zz)); R0 = face((0, 0, 0), s); ang = (math.pi / 2 - a) * -1; o.append(text3d(chx, .0118, T_ @ R0 @ Matrix.Rotation(ang, 4, 'Z') @ Matrix.Rotation(math.radians(21), 4, 'X'), M['thread'], .0002, surfaces.FI))
    o += [vtube([(w * .24, y, z - .160), (w * .245, y, z - .150)], .0044, M['accp'], sides=10, n=1)] + [box((w * .30, y + .188 * math.sin(t), z - .188 * math.cos(t)), (.012, .012, .0035), M['steel'], rot=(math.degrees(t), 0, 0), bevel=.0008) for t in (.35, .42, .49)]
