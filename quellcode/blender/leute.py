"""Rentner: MakeHuman-Koerper (CC0, alte Gesichter), Gewand, Haare, Huete und Requisiten. Schreibt models/leute.json und blend/leute.blend
Achsen wie three.js: x rechts, y hoch, -z vorne, Fuesse bei y = 0. Knochen: Becken, Rumpf, Kopf, Oberarm/Unterarm rechts, links, Requisit"""
import sys, os, json, math, base64, gzip
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, scipy.sparse as sp
from scipy.spatial import cKDTree
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); MH = os.environ.get('MAKEHUMAN', '/tmp/dl/mh2/r/makehuman/data/'); RIG = os.environ.get('MHRIG', '/tmp/dl/mh/r/makehuman/data/rigs/')
A = np.array; nz = lambda v: v / np.linalg.norm(v); T = lambda P: np.stack([-P[..., 0], P[..., 1], -P[..., 2]], -1) / 10
lin = lambda h: A([(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))])
def frame(f, t, pole): Y = nz(f - t); Z = -pole; Z = nz(Z - Y * Z.dot(Y)); M = np.eye(4); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = np.cross(Y, Z), Y, Z, f; return M
BV, G = [], {}; g = None
for l in open(MH + '3dobjs/base.obj'):
    if l[:2] == 'v ': BV.append([float(x) for x in l.split()[1:4]])
    elif l[:2] == 'g ': g = l.split()[1]
    elif l[:2] == 'f ': G.setdefault(g, []).append([int(x.split('/')[0]) - 1 for x in l.split()[1:]])
BV = A(BV); NV = len(BV); SK = json.load(open(RIG + 'default.mhskel')); WB = json.load(open(RIG + 'default_weights.mhw'))['weights']
def targ(f):
    D = np.zeros((NV, 3))
    for l in open(MH + 'targets/' + f + '.target'):
        if l.strip() and l[0] not in '#"': a = l.split(); D[int(a[0])] = [float(x) for x in a[1:4]]
    return D
def tri(F): return A([t for f in F for t in ([f[0], f[1], f[2]], [f[0], f[2], f[3]])[:len(f) - 2]])
def normals(P, F): n = np.zeros_like(P); c = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); [np.add.at(n, F[:, k], c) for k in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-12)
def smooth(P, F, k, keep=None, lam=.5):
    n = len(P); r = np.r_[F[:, 0], F[:, 1], F[:, 2], F[:, 1], F[:, 2], F[:, 0]]; c = np.r_[F[:, 1], F[:, 2], F[:, 0], F[:, 0], F[:, 1], F[:, 2]]; D = sp.csr_matrix((np.ones(len(r)), (r, c)), (n, n)); d = np.maximum(A(D.sum(1)).ravel(), 1)[:, None]
    m = lam if keep is None else lam * (1 - keep)[:, None]
    for _ in range(k): P = P + m * ((D @ P) / d - P)
    return P
def subdiv(P, F, k=1):
    for _ in range(k):
        e = np.sort(np.r_[F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]], 1); u, i = np.unique(e, axis=0, return_inverse=True); i = i.ravel(); n = len(F); m = len(P) + i; a, b, c = m[:n], m[n:2 * n], m[2 * n:]; P = np.r_[P, (P[u[:, 0]] + P[u[:, 1]]) / 2]; F = np.r_[np.c_[F[:, 0], a, c], np.c_[a, F[:, 1], b], np.c_[c, b, F[:, 2]], np.c_[a, b, c]]
    return P, F
def rim(P, F, k): # Abstand zum Rand in Schritten, 0..1
    e = np.sort(np.r_[F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]], 1); u, c = np.unique(e, axis=0, return_counts=True); d = np.full(len(P), k, float); d[u[c == 1].ravel()] = 0
    for _ in range(k): np.minimum.at(d, u[:, 0], d[u[:, 1]] + 1); np.minimum.at(d, u[:, 1], d[u[:, 0]] + 1)
    return np.minimum(d / k, 1)
R = np.random.default_rng(5)
class Person:
    def __init__(s, name, sex, weight, skin, extra=()):
        s.name = name; D = targ(f'macrodetails/universal-{sex}-old-averagemuscle-{weight}') + targ(f'macrodetails/caucasian-{sex}-old')
        for f, k in extra: D += targ(f) * k
        s.V = T(BV + D); s.V -= [0, s.V[tri(G['body'])].min((0, 1))[1], 0]; s.F = tri(G['body']); e = 'expression/units/caucasian/'
        E = sum(targ(e + f) * k for f, k in (('eyebrows-left-down', 1.1), ('eyebrows-right-down', 1.1), ('eyebrows-left-extern-up', .35), ('eyebrows-right-extern-up', .35), ('nose-compression', .8), ('nose-left-elevation', .6), ('nose-right-elevation', .6), ('mouth-open', .75), ('mouth-depression', .45), ('mouth-retraction', .25), ('eye-left-opened-up', .3), ('eye-right-opened-up', .3))); s.E = T(E)
        J = lambda b, e='head': s.V[SK['joints'][SK['bones'][b][e]]].mean(0); s.J = J
        s.W = np.zeros((NV, 11)); ids = np.unique(s.F)
        def grp(b):
            if b.startswith('upperleg'): return 7 if b.endswith('R') else 9
            if b.startswith(('lowerleg', 'foot', 'toe')): return 8 if b.endswith('R') else 10
            if b.startswith(('pelvis', 'root', 'spine05')): return 0
            if b.startswith(('upperarm',)): return 3 if b.endswith('R') else 5
            if b.startswith(('lowerarm', 'wrist', 'metacarpal', 'finger')): return 4 if b.endswith('R') else 6
            if b.startswith(('clavicle', 'shoulder', 'breast', 'spine', 'neck01')): return 1
            return 2
        for b, l in WB.items():
            l = A(l, float)
            if len(l): s.W[l[:, 0].astype(int), grp(b)] += l[:, 1]
        s.W /= np.maximum(s.W.sum(1, keepdims=True), 1e-9); s.fist(); s.kd = cKDTree(s.V[ids]); s.ids = ids
        s.N = np.zeros_like(s.V); s.N[:] = normals(s.V, s.F); s.parts = []
        # Haut
        C = np.tile(lin(skin), (NV, 1)); m = s.mouth = s.V[SK['joints']['mouth' if 'mouth' in SK['joints'] else SK['bones']['oris05']['head']]].mean(0) if False else (J('oris05', 'tail') + J('oris01', 'tail')) / 2; s.eye = [J('eye.R'), J('eye.L')]; s.nose = s.V[ids][np.argmin(s.V[ids][:, 2] + 9 * (np.abs(s.V[ids][:, 1] - (m[1] + s.eye[0][1]) / 2) > .03) + 9 * (np.abs(s.V[ids][:, 0]) > .01))]
        red = lambda c, r, k: np.exp(-(np.linalg.norm((s.V - c), axis=1) / r) ** 2)[:, None] * k
        for c, r, k in ((s.nose, .020, .55), (s.nose + [.045, -.004, .035], .028, .45), (s.nose + [-.045, -.004, .035], .028, .45)): C = C * (1 - red(c, r, k) * [.02, .42, .38])
        for e_ in s.eye: C = C * (1 - red(e_ + [0, -.012, -.02], .022, .35) * [.6, 1, .8])
        L = smooth(s.V, s.F, 5); h = ((s.V - L) * s.N).sum(1)[:, None]; C = C * np.clip(1 + h * 190, .45, 1.25)              # Falten dunkler
        sp_ = R.random(NV) < .05; C[sp_] *= [.86, .76, .68]; s.CE = C * (1 + (A([1.08, .78, .72]) - 1) * s.W[:, 2:3]); s.C = C
    def fist(s):
        for S, cur in (('R', 1.), ('L', .62)):
            w = {b: A(WB[b], float) for b in WB if b.endswith('.' + S) and b.startswith('finger')}; J = s.J; f3 = J('finger3-1.' + S); d = nz(f3 - J('wrist.' + S)); ac = nz(J('finger2-1.' + S) - J('finger5-1.' + S)); n = nz(np.cross(d, ac)); tip = J('finger3-3.' + S, 'tail')
            if (tip - f3).dot(n) - 0 < (tip - f3).dot(d) * 0: n = -n
            P = s.V.copy(); jt = {}
            for f in range(1, 6):
                M = np.eye(4); ang = [0, .75, .6] if f == 1 else [1.25, 1.6, .9]
                for k in (1, 2, 3):
                    b = f'finger{f}-{k}.{S}'; p = J(b); fd = nz(J(b, 'tail') - p); ax = nz(np.cross(fd, n)); a = ang[k - 1] * cur; K = A([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); Rm = np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K; L = np.eye(4); L[:3, :3] = Rm; L[:3, 3] = p - Rm @ p; M = M @ L; jt[b] = M.copy()
            D = np.zeros_like(P)
            for b, l in w.items():
                i = l[:, 0].astype(int); D[i] += l[:, 1:2] * ((s.V[i] @ jt[b][:3, :3].T + jt[b][:3, 3]) - s.V[i])
            s.V = P + D; gp = (s.J('metacarpal3.' + S, 'tail') * .55 + s.J('wrist.' + S) * .45) if False else f3 * .75 + J('wrist.' + S) * .25 + n * .030
            if S == 'R': s.grip, s.gax = gp, ac
    def add(s, P, F, C, src=None, W=None, flat=False, CE=None):
        P = A(P, float); F = A(F); C = np.tile(lin(C), (len(P), 1)) if isinstance(C, str) else C
        if W is None or src is not None:
            i = s.ids[s.kd.query(P)[1]] if src is None else src
        E = np.zeros_like(P) if W is not None else s.E[i]; w = np.eye(12)[np.full(len(P), W)] if W is not None else np.c_[s.W[i][:, :7], np.zeros(len(P)), s.W[i][:, 7:]]
        if flat: P, C, E, w, F = P[F].reshape(-1, 3), C[F].reshape(-1, 3), E[F].reshape(-1, 3), w[F].reshape(-1, 12), np.arange(F.size).reshape(-1, 3)
        s.parts.append((P, F, C, E, w, C if CE is None else CE))
    def sub(s, F, P=None):
        u = np.unique(F); m = np.full(NV, -1); m[u] = np.arange(len(u)); return u, m[F]
    def skin(s, hide):
        F = s.F[~hide[s.F].all(1)]; u, f = s.sub(F); s.add(s.V[u], f, s.C[u], src=u, CE=s.CE[u])
    def shell(s, grp, sel, off, col, sm=3, warp=None, src=None, sd=0, taper=0):
        F = tri(G[grp]); u = np.unique(F); P = np.zeros_like(s.V); P[:] = s.V; N = normals(P, F); 
        if sd: # erst glaetten und verfeinern, dann zuschneiden: saubere Kanten
            u, f = s.sub(F); Q = smooth(P[u], f, sm); Q, f = subdiv(Q, f, sd); Q = smooth(Q, f, 2); K = sel(Q); f = f[K[f].all(1)]; w = np.unique(f); mp = np.full(len(Q), -1); mp[w] = np.arange(len(w)); Q, f = Q[w], mp[f]; b = rim(Q, f, 1) == 0; Q = np.where(b[:, None], smooth(Q, f, 2), Q)
        else: K = sel(P) if callable(sel) else sel; F = F[K[F].all(1)]; u, f = s.sub(F); Q = smooth(P[u], f, sm)
        Q0 = Q; o = off(Q) if callable(off) else off
        if taper: o = np.broadcast_to(o, len(Q)) * (.12 + .88 * np.sin(rim(Q, f, taper) * math.pi / 2)); Q = Q + normals(Q, f) * (o[:, None] if isinstance(o, np.ndarray) else o)
        if warp: Q = warp(Q)
        c = col(Q) if callable(col) else col; s.add(Q, f, c, src=s.ids[s.kd.query(Q0)[1]])
        if grp == 'helper-skirt': # Rock schwingt weich zwischen beiden Beinen
            p = list(s.parts[-1]); p[4] = smooth(p[4], f, 60); l = p[4][:, 8:].sum(1, keepdims=True); p[4][:, 8:] *= .75; p[4][:, 0:1] += l * .25; s.parts[-1] = tuple(p)
        return Q, f
    def tube(s, pts, r, col, n=8, **k):
        pts = A(pts, float); r = np.broadcast_to(r, len(pts)); t = np.gradient(pts, axis=0); P = []; a0 = nz(np.cross(t[0], [.3, .1, .9] if abs(nz(t[0])[2]) < .8 else [1, 0, 0]))
        for p, q, w in zip(pts, t, r): q = nz(q); a0 = nz(a0 - q * a0.dot(q)); b = np.cross(q, a0); P += [p + w * (a0 * math.cos(x) + b * math.sin(x)) for x in np.arange(n) / n * 2 * math.pi]
        F = []; m = len(pts)
        for i in range(m - 1):
            for j in range(n): a, b, c, d = i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j; F += [[a, c, b], [a, d, c]]
        P += [pts[0], pts[-1]]; F += [[m * n, (j + 1) % n, j] for j in range(n)] if False else [[m * n, j, (j + 1) % n] for j in range(n)]; F += [[m * n + 1, (m - 1) * n + (j + 1) % n, (m - 1) * n + j] for j in range(n)]; s.orient(P, F, col, **k)
    def orient(s, P, F, col, **k):
        P = A(P); F = A(F); v = np.einsum('ij,ij->i', P[F[:, 0]] - P.mean(0), np.cross(P[F[:, 1]] - P.mean(0), P[F[:, 2]] - P.mean(0))).sum(); s.add(P, F if v > 0 else F[:, ::-1], col, **k)
    def ball(s, c, r, col, n=14, sq=(1, 1, 1), **k):
        P, F = [], []
        for i in range(n // 2 + 1):
            for j in range(n): a, b = i / (n // 2) * math.pi, j / n * 2 * math.pi; P.append([math.sin(a) * math.cos(b), math.cos(a), math.sin(a) * math.sin(b)])
        for i in range(n // 2):
            for j in range(n): a, b, d, e = i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j; F += [[a, b, d], [a, d, e]]
        P = A(P); cc = col(P) if callable(col) else col; s.orient(P * r * A(sq) + c, F, cc, **k)
    def lathe(s, prof, c, col, n=28, sx=1, sz=1, tilt=0, warp=None, **k):
        P = []; m = len(prof)
        for r, y in prof: P += [[r * math.sin(a) * sx, y, r * math.cos(a) * sz] for a in np.arange(n) / n * 2 * math.pi]
        F = [];
        for i in range(m - 1):
            for j in range(n): a, b, d, e = i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j; F += [[a, b, d], [a, d, e]]
        P = A(P); cc = col(P) if callable(col) else col; P = warp(P) if warp else P; ct, st = math.cos(tilt), math.sin(tilt); P = np.stack([P[:, 0], P[:, 1] * ct - P[:, 2] * st, P[:, 1] * st + P[:, 2] * ct], 1); s.add(P + c, A(F), cc, **k); s.add(P + c - normals(P, A(F)) * .0015, A(F)[:, ::-1], cc * .6 if not isinstance(cc, str) else cc, **k)
    def head(s, hair=None, brow='#d9d7d2', glasses=None, mous=None, iris='#5b7d8c'):
        for e in s.eye: # Augapfel mit Iris
            ir = lin(iris); s.ball(e, .0122, lambda P: np.where((P[:, 2] < -.955)[:, None], lin('#0b0a0a'), np.where((P[:, 2] < -.84)[:, None], ir, lin('#e9e2d8'))), n=22, W=2)
        u = s.ids; V = s.V[u]
        srf = lambda x, y: (lambda d: V[np.argmin(d)])( (V[:, 0] - x) ** 2 + (V[:, 1] - y) ** 2 + np.where(V[:, 2] < s.eye[0][2] + .03, 0, 1))
        for q, e in ((1, s.eye[0]), (-1, s.eye[1])):
            p = A([srf(e[0] + q * x, e[1] + .0215 + y) + [0, 0, -.003] for x, y in ((-.017, -.002), (-.008, .002), (.003, .004), (.014, .002), (.024, -.005))]); s.tube(p, [.0026, .0046, .0050, .0042, .0018], brow, 6)
        if mous:
            m = s.mouth; p = [srf(x, m[1] + .0125 - abs(x) * .22 - max(0, abs(x) - .024) * .5) + [0, 0, -.005] for x in np.linspace(-.040, .040, 13)]; s.tube(p, [.002, .005, .0075, .0088, .009, .008, .0065, .008, .009, .0088, .0075, .005, .002], mous, 8)
        if glasses:
            for q, e in ((1, s.eye[0]), (-1, s.eye[1])):
                c = e + [0, -.003, -.0265]; s.tube([c + [.0225 * math.cos(a), .0185 * math.sin(a), abs(math.cos(a)) * .002] for a in np.linspace(0, 2 * math.pi, 19)], .0016, glasses, 5, W=2); s.tube([c + [q * .0225, .004, 0], c + [q * .034, .005, .012], e + [q * .043, .006, .09]], .0015, glasses, 5, W=2)
            s.tube([s.eye[0] + [-.0225, .0, -.0265], (s.eye[0] + s.eye[1]) / 2 + [0, .004, -.030], s.eye[1] + [.0225, .0, -.0265]], .0016, glasses, 5, W=2)
        hd = s.W[:, 2] > .6; top = V[:, 1].max(); s.top = top; ear = s.eye[0][1] - .012
        if hair:
            c, full = hair; ez = s.eye[0][2]; h = lambda P: np.interp(P[:, 2], [ez - .03, ez + .02, ez + .045, ez + .062, ez + .085, ez + .11, ez + .16], [.056, .050, .030, .012, .012, -.055, -.062])
            line = lambda P: (P[:, 1] > s.mouth[1] - .05) & (np.abs(P[:, 0]) < .12) & (P[:, 1] > s.eye[0][1] + h(P)) & (full | (P[:, 1] < top - .058 + .0 * P[:, 0])) & (full | (P[:, 2] > ez + .045))
            base = lin(c); s.shell('body', line, lambda Q: .008 + .008 * full + .0016 * np.sin(Q[:, 2] * 500 + Q[:, 1] * 120), lambda Q: base * (1 + .10 * R.standard_normal((len(Q), 1)) + .13 * np.sin(Q[:, 2:] * 500 + Q[:, 1:2] * 120)), sm=2, sd=1, taper=3)
def clothes(s, kind, c1, c2, c3, c4='#2b2a2a'):
    V = s.V; hip = s.J('upperleg01.R')[1]; knee = s.J('lowerleg01.R')[1]; ank = s.J('foot.R')[1]; wr = [s.J('wrist.R'), s.J('wrist.L')]; neck = s.J('neck01'); sh = s.J('upperarm01.R'); el = [s.J('lowerarm01.R'), s.J('lowerarm01.L')]
    arm = lambda P: np.abs(P[:, 0]) > abs(sh[0]) + .005 + np.maximum(0, neck[1] - .24 - P[:, 1]) * .42; towr = lambda P: np.minimum(np.linalg.norm(P - wr[0], axis=1), np.linalg.norm(P - wr[1], axis=1)); k1, k2, k3 = lin(c1), lin(c2), lin(c3)
    hem = hip - .05; jack = kind in ('janker', 'weste')
    def dots(Q): # Bluemchen: versetztes Raster rund um den Koerper
        a = np.arctan2(Q[:, 0], Q[:, 2]) * .16 / .032; b = Q[:, 1] / .032; i = np.round(b); a = a + (i % 2) * .5; j = np.round(a); d = np.hypot((a - j), (b - i)); return np.where(d < .30, 2 - ((i + j) % 3 > 0), 0)
    noise = lambda Q, a=.07: 1 + a * R.standard_normal((len(Q), 1))
    if kind in ('janker', 'weste'):
        def c(Q):
            front = (Q[:, 2] < neck[2] - .01) & ~arm(Q); w = .012 + .085 * np.clip((Q[:, 1] - (neck[1] - .30)) / .26, 0, 1); x = np.abs(Q[:, 0]); C = np.tile(k1, (len(Q), 1)) * noise(Q); C[front & (x < w)] = k2; C[front & (x >= w) & (x < w + .024) & (Q[:, 1] > neck[1] - .32)] = k3; C[towr(Q) < .05] = k3 if kind == 'janker' else k1 * .8; C[(Q[:, 1] < hem + .035) & ~arm(Q)] = k1 * .72 if kind == 'weste' else k3; return C
        s.shell('helper-tights', lambda P: (P[:, 1] > hem) & (P[:, 1] < neck[1] + .045) & (towr(P) > .012), lambda Q: np.where(arm(Q), .013, .019 + .020 * np.clip((hip + .20 - Q[:, 1]) / .2, 0, 1)), c, sm=5, sd=1)
        for i in range(4): y = neck[1] - .33 - i * .062; f = V[s.ids]; j = np.argmin((f[:, 0] - .026) ** 2 + (f[:, 1] - y) ** 2 + (f[:, 2] > neck[2])); s.ball(f[j] + [0, 0, -.026], .0085, '#8d7a55' if kind == 'janker' else '#3a2c22', 8, (1, 1, .4))
        for q in (1, -1): s.tube([neck + [q * .005, .030, -.062], neck + [q * .040, .040, -.045], neck + [q * .062, .046, .0], neck + [q * .038, .052, .042], neck + [0, .054, .052]], .0105, c2 if kind == 'weste' else c3, 7)
    elif kind == 'leiberl':
        def c(Q): C = np.tile(k1, (len(Q), 1)) * (1 - .10 * (np.sin(Q[:, :1] * 900) > 0)); h = np.abs(np.abs(Q[:, 0]) - .094) < .013; C[h] = k3; return C
        s.shell('helper-tights', lambda P: (P[:, 1] > hem) & ~arm(P) & (np.abs(P[:, 0]) < np.interp(P[:, 1], [sh[1] - .15, sh[1] - .10, sh[1] - .03, sh[1] + .05], [.5, .150, .122, .112])) & ((P[:, 1] < neck[1] - np.where(P[:, 2] < neck[2], .15, .07)) | (np.abs(P[:, 0]) > np.interp(P[:, 1], [neck[1] - .15, neck[1] - .09, neck[1] + .03], [.02, .062, .075]))), .010, c, sm=4, sd=1)
    else: # Kleid mit Bluemchen
        def c(Q): C = np.tile(k1, (len(Q), 1)); r = R.random(len(Q)); q = dots(Q); C[q == 1] = k2; C[q == 2] = k3; return C
        s.shell('helper-tights', lambda P: (P[:, 1] > hem) & (P[:, 1] < neck[1] + .01) & (towr(P) > (.015 if kind == 'kleid' else .24)), lambda Q: np.where(arm(Q), .013, .014), c, sm=4, sd=1)
    old = V[:, 1] < neck[1] + .02; hide = np.zeros(NV, bool); hide |= (V[:, 1] < neck[1] - (.16 if kind == 'leiberl' else .0)) & (V[:, 1] > hip - .03) & (V[:, 1] < neck[1] - (.22 if kind == 'leiberl' else .03)) & ~arm(V) & (np.abs(V[:, 0]) < abs(sh[0]) - (.05 if kind == 'leiberl' else 0)); s.hide = hide
    if kind not in ('leiberl',): hide |= arm(V) & (V[:, 1] > 0) & (towr(V) > (.06 if kind != 'kurz' else .30)) & (V[:, 1] > wr[0][1] + .0)
    if kind in ('kleid', 'kurz'): # Rock bis unter die Knie, mit Falten
        u = np.unique(tri(G['helper-skirt'])); ytop = V[u][:, 1].max(); bot = knee - .16
        def warp(Q):
            a = np.arctan2(Q[:, 0], Q[:, 2] - .0); t = np.clip((ytop - Q[:, 1]) / (ytop - bot), 0, 1); r = 1 + t * (.10 + .045 * np.sin(a * 11) + .02 * np.sin(a * 23)); Q = Q.copy(); Q[:, 0] *= r; Q[:, 2] *= r; return Q
        ap = kind == 'kurz'
        def c(Q):
            C = np.tile(k1, (len(Q), 1)); r = R.random(len(Q)); q = dots(Q); C[q == 1] = k2; C[q == 2] = k3
            if ap: f = (Q[:, 2] < -.02) & (np.abs(Q[:, 0]) < .15); C[f] = lin(c4) * (1 + .05 * R.standard_normal((f.sum(), 1)))
            return C
        s.shell('helper-skirt', lambda P: (P[:, 1] > bot), .016, c, sm=3, warp=warp, sd=1); hide |= (V[:, 1] > knee + .02) & (V[:, 1] < hip + .1) & (np.abs(V[:, 0]) < .26) & ~(arm(V))
        st = lin('#b79a86'); m = (V[:, 1] < knee + .05); s.C[m] = st; s.CE[m] = st
    else:
        kt = lin(c4); s.shell('helper-tights', lambda P: (P[:, 1] < hip + .015) & (P[:, 1] > ank - .045) & ~arm(P), lambda Q: np.interp(Q[:, 1], [ank, knee, hip - .12, hip], [.040, .034, .024, .012]), lambda Q: np.tile(kt, (len(Q), 1)) * noise(Q, .05), sm=9); hide |= (V[:, 1] < hip + .0) & (V[:, 1] > ank + .05) & ~arm(V)
    sho = lin('#3b2a1f' if kind != 'leiberl' else '#6d5a3c'); tt = V[:, 1] < ank - .005; s.shell('helper-tights', lambda P: P[:, 1] < ank + .012, .011, lambda Q: np.where((Q[:, 1] < .022)[:, None], sho * .4, sho), sm=3); hide |= V[:, 1] < ank - .005
    # verdeckte Haut einziehen, damit nichts durch den Stoff sticht
    cov = (V[:, 1] > hem + .02) & (V[:, 1] < neck[1] + (.02 if jack else -.02)) & ((towr(V) > (.03 if kind != 'kurz' else .265)) | ~arm(V))
    if kind == 'leiberl': cov = (V[:, 1] > hem) & ~arm(V) & (np.abs(V[:, 0]) < np.interp(V[:, 1], [sh[1] - .15, sh[1] - .10, sh[1] - .03, sh[1] + .05], [.5, .140, .112, .102])) & ((V[:, 1] < neck[1] - np.where(V[:, 2] < neck[2], .17, .09)) | (np.abs(V[:, 0]) > .075))
    if kind in ('janker', 'weste', 'leiberl'): cov |= (V[:, 1] < hip + .03) & (V[:, 1] > ank - .03) & ~arm(V)
    cov = smooth(np.repeat(cov[:, None].astype(float), 3, 1), s.F, 2); s.V = s.V - s.N * .022 * cov
    s.skin(hide)
def stick(s, crook=True):
    w = '#6b3f1f'; g_ = s.grip
    s.tube([g_ + [0, .012, -.072 - .0], g_ + [0, .02, -.04], g_ + [0, .012, .0], g_ + [0, -.04, .012], g_ + [0, -.45, .012], g_ + [0, -.84, .012]] if not crook else [g_ + [0, -.035, -.085], g_ + [0, -.005, -.090], g_ + [0, .020, -.070], g_ + [0, .026, -.035], g_ + [0, .014, -.002], g_ + [0, -.030, .014], g_ + [0, -.45, .014], g_ + [0, -.84, .014]], .0105, w, 9, W=7); s.tube([g_ + [0, -.835, .014], g_ + [0, -.865, .014]], .014, '#151515', 9, W=7)
PE = []
def person(*a, **k): p = Person(*a, **k); PE.append(p); return p
N_ = 'nose/nose-'
# 1 Opa mit Steirerhut, Janker und Stock
p = person('hut', 'male', 'averageweight', '#d9a183', extra=((N_ + 'volume-incr', .7), (N_ + 'scale-vert-incr', .5))); clothes(p, 'janker', '#5d615f', '#e8e4da', '#2f5a37', '#6a5a45'); p.head(hair=('#cfccc5', False), mous='#d6d3cc', brow='#cfccc6'); c = A([0, p.top - .052, p.eye[0][2] + .085])
p.lathe([(.150, -.004), (.146, .004), (.112, .002), (.098, .006), (.096, .050), (.090, .090), (.070, .108), (.035, .104), (.0, .100)], c, '#3d5a3c', sz=1.13, sx=.96, tilt=.07, warp=lambda P: P + np.stack([0 * P[:, 0], np.where(P[:, 1] < .005, np.abs(P[:, 0]) * .16 - .012, 0), 0 * P[:, 0]], 1), W=2); p.lathe([(.1005, .010), (.1005, .034), (.099, .036)], c, '#1f3323', sz=1.13, sx=.96, tilt=.07, W=2)
for i in range(16): a = R.normal(0, .16); p.tube([c + [.094, .03, .03], c + [.104 + a * .03, .085, .035 + a * .07], c + [.112 + a * .09, .150, .045 + a * .16]], [.003, .0035, .0012], '#8b7358', 4, W=2)
stick(p)
# 2 Opa mit Kapperl, Strickweste und Brille
p = person('kappe', 'male', 'maxweight', '#d69c80', extra=((N_ + 'scale-horiz-incr', .6),)); clothes(p, 'weste', '#7a3b2c', '#c9d3dc', '#5e2c20', '#77705f'); p.head(hair=('#b9b6b0', False), glasses='#3a2d22', brow='#b9b6b0'); c = A([0, p.top - .046, p.eye[0][2] + .078])
p.lathe([(.104, -.012), (.112, .012), (.112, .030), (.095, .047), (.06, .057), (.0, .060)], c, lambda P: lin('#6f6a5c') * (1 + .18 * np.sign(np.sin(np.arctan2(P[:, :1], P[:, 2:]) * 12) * np.sin(P[:, 1:2] * 260 + 1))), sz=1.17, tilt=.12, W=2); p.lathe([(.1, -.006), (.128, -.014), (.150, -.024)], c + [0, .0, -.004], '#5a5548', n=28, sx=.72, sz=1.06, tilt=.10, warp=lambda P: np.where((P[:, 2:] > -.03), P * [.72, 1, .72], P), W=2)
# 3 Oma mit Kopftuch, Schuerze und Nudelwalker
p = person('tuch', 'female', 'maxweight', '#dca68b', extra=((N_ + 'hump-incr', .6), (N_ + 'volume-incr', .5))); clothes(p, 'kurz', '#2f4a7a', '#4d6da3', '#e6e0d2', '#ded8ca'); p.head(brow='#a9a59d'); ey = p.eye[0]; V = p.V; hd = p.W[:, 2] > .45
ez = ey[2]
def kt(P): return (P[:, 1] > p.mouth[1] - .052) & (np.abs(P[:, 0]) < .12) & (P[:, 1] > ey[1] + np.interp(P[:, 2], [ez - .03, ez + .012, ez + .032, ez + .045, ez + .06], [.044, .036, .0, -.05, -.2]))
def kc(Q): C = np.tile(lin('#a81f2b'), (len(Q), 1)); a = np.arctan2(Q[:, 0], Q[:, 2] - ez - .07) * .09 / .022; b = Q[:, 1] / .022; i = np.round(b); a = a + (i % 2) * .5; C[np.hypot(a - np.round(a), b - i) < .27] = lin('#efe6d6'); return C
p.shell('body', kt, .015, kc, sm=14, sd=1, taper=3); k = A([0, p.mouth[1] - .060, p.mouth[2] + .030]); p.ball(k, .017, '#8f1a25', 10, W=2)
for q in (1, -1): p.tube([A([q * .062, p.mouth[1] - .005, ey[2] + .062]), A([q * .040, p.mouth[1] - .045, ey[2] + .040]), k], [.016, .014, .010], '#a81f2b', 8, W=2); p.tube([k, k + [q * .028, -.026, -.012], k + [q * .040, -.058, -.006]], [.008, .015, .004], '#a81f2b', 7, W=2)
g_ = p.grip; p.lathe([(0, -.030), (.013, -.028), (.013, .055), (.010, .060), (.010, .066), (.030, .068), (.031, .30), (.010, .302), (.010, .308), (.013, .312), (.014, .385), (.0, .392)], g_, '#c99a63', n=16, W=7)
# 4 Oma mit Dutt, Brille und Bluemchenkleid
p = person('dutt', 'female', 'averageweight', '#e0ad94', extra=((N_ + 'scale-vert-incr', .4),)); clothes(p, 'kleid', '#7d4f78', '#9c6e96', '#e2cfdc'); p.head(hair=('#c9c8ca', True), glasses='#7a2030', brow='#b7b4b0'); c = A([0, p.top - .012, p.eye[0][2] + .155]); p.ball(c, .043, lambda P: lin('#c4c3c5') * (1 + .16 * np.sin(np.arctan2(P[:, :1], P[:, 2:]) * 9 + P[:, 1:2] * 5)), 20, (1.05, .9, .95), W=2)
for i in range(13): a = i / 13 * 2 * math.pi; n = p.J('neck01'); p.ball(n + [.072 * math.sin(a), .002 - .022 * -math.cos(a) * -1 * .9 + .012, -.005 - .070 * math.cos(a)], .0062, '#efe9df', 8, W=1)
# 5 Opa im Leiberl mit Hosentraegern
p = person('leiberl', 'male', 'maxweight', '#d99d82', extra=((N_ + 'volume-incr', .9),)); clothes(p, 'leiberl', '#e9e7e0', '#e9e7e0', '#a32a24', '#4a5560'); p.head(hair=('#bdb9b1', False), mous='#b5afa5', brow='#a8a39a')

out = []; tot = 0; B64 = lambda a: base64.b64encode(a.tobytes()).decode()
for p in PE:
    o = 0; L = [[] for _ in range(6)]
    for P, F, C, E, w, CE in p.parts:
        for l, a in zip(L, (P, A(F) + o, C, E, w, CE)): l.append(a)
        o += len(P)
    P, F, C, E, w, CE = map(np.concatenate, L); n = np.concatenate([normals(a[0], A(a[1])) for a in p.parts]); ne = np.concatenate([normals(a[0] + a[3], A(a[1])) for a in p.parts]); k = np.argsort(-w, 1)[:, :4]; ww = np.take_along_axis(w, k, 1); ww /= ww.sum(1, keepdims=True); tot += len(F); p.data = (P, F, C)
    sc = np.abs(P).max(); j = p.J; bind = {'ru': [j('upperarm01.R'), j('lowerarm01.R'), j('wrist.R')], 'lu': [j('upperarm01.L'), j('lowerarm01.L'), j('wrist.L')], 'rl': [j('upperleg01.R'), j('lowerleg01.R'), j('foot.R')], 'll': [j('upperleg01.L'), j('lowerleg01.L'), j('foot.L')], 'neck': j('neck02'), 'spine': j('spine04'), 'hip': j('upperleg01.R'), 'grip': p.grip, 'eye': (p.eye[0] + p.eye[1]) / 2}
    out.append(dict(name=p.name, n=len(P), t=len(F), j={a: np.round(b, 4).tolist() for a, b in bind.items()}, pos=B64((P / 2.2 * 32767).round().astype('<i2')), nor=B64((n * 127).round().astype('i1')), col=B64((np.clip(C, 0, 1) ** .5 * 255).round().astype('u1')), idx=B64(F.astype('<u2')), si=B64(k.astype('u1')), sw=B64((ww * 255).round().astype('u1')), dp=B64((E / .08 * 32767).round().clip(-32767, 32767).astype('<i2')), dn=B64(((ne - n) * 63).round().clip(-127, 127).astype('i1')), dc=B64(((np.clip(CE, 0, 1) - np.clip(C, 0, 1)) * 127).round().astype('i1')))); print(p.name, len(P), len(F), 'hoehe', P[:, 1].max().round(2), 'grip', p.grip.round(2))
raw = json.dumps(out).encode(); json.dump(dict(name='leute', format='json+gzip', base64=base64.b64encode(gzip.compress(raw, 9)).decode()), open(ROOT + '/models/leute.json', 'w')); print('dreiecke', tot, os.path.getsize(ROOT + '/models/leute.json'))
if '--pre' in sys.argv or '--blend' in sys.argv:
    from kit import *
    reset(); m = bpy.data.materials.new('haut'); m.use_nodes = True; nt = m.node_tree; a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Col'; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); nt.links.new(a.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .75; obs = []
    for i, p in enumerate(PE):
        P, F, C = p.data
        if '--bos' in sys.argv: P = P + np.concatenate([q[3] for q in p.parts]); C = np.concatenate([q[5] for q in p.parts])
        me = bpy.data.meshes.new(p.name); X = (i - 2) * 1.0; me.from_pydata([(x + X, -z, y) for x, y, z in P], [], F.tolist()); c = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); c.data.foreach_set('color', np.c_[np.clip(C, 0, 1), np.ones(len(C))].astype('f4').ravel()); link(me, p.name, m); obs.append(p)
    if '--blend' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=ROOT + '/blend/leute.blend', compress=True)
    else:
        preview('/tmp/leute1.png', (0, 6.2, 1.2), (0, 0, .84), (1500, 620), 45, 20); preview('/tmp/leute2.png', (0, 4.6, 1.62), (0, 0, 1.53), (1600, 330), 38, 24)
