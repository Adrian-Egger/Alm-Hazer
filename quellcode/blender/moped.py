"""Gelse 50: eigenes Blechmoped mit Doppelrohrrahmen, Beinschild und langer Bank. Tuningteile als eigene Gruppen
h = Kruemmer, e = Endschalldaempfer, z = Zylinder, jeweils S (Serie), A, B"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bikes as BK; from bikes import *
from kit import *
RA = (-.72, .268); FA = (.46, .268); RAKE = math.radians(26); S0 = Vector((0, .205, .80)); WR = .268
C = dict(name='GELSE', cc='50', two=True, main='#79b7a2', dark='#1c1d20', light='#f6f1e4', acc='#f6f1e4', num='#f6f1e4', rim='#c4c8cc', hub='#8e9297', fork='#b9bdc2', frame='#2a2c30', tube=True, spring='#d8dadc', s=1, plate='', clamp='#b9bdc2', cover='#8c8f92')
K = 'gelse'
def tex():
    decals(K, C)
    for side in 'RL':
        W, H = 1024, 512; f = (lambda x: x) if side == 'R' else (lambda x: W - x); im = Image.new('RGB', (W, H), C['main']); d = ImageDraw.Draw(im); P = lambda p, c: d.polygon([(f(x), y) for x, y in p], fill=c)
        P([(0, 330), (1024, 250), (1024, 330), (0, 410)], C['acc']); P([(0, 426), (1024, 346), (1024, 362), (0, 442)], C['acc']); P([(0, 512), (0, 470), (1024, 400), (1024, 512)], C['dark'])
        tilt(im, (f(470), 170), 'GELSE', 190, C['light'], 4 if side == 'R' else -4); tilt(im, (f(850), 180), '50', 120, C['dark'], 0); wear(im, .4).save(f'{TEX}/{K}_side{side}.jpg', quality=90)
    im = Image.new('RGB', (512, 512), C['main']); d = ImageDraw.Draw(im)
    for x in (150, 182): d.rectangle((x, 0, x + (20 if x == 150 else 8), 512), fill=C['acc']); d.rectangle((512 - x - (20 if x == 150 else 8), 0, 512 - x, 512), fill=C['acc'])
    l = Image.new('RGBA', (512, 130), (0, 0, 0, 0)); im.transpose(Image.FLIP_LEFT_RIGHT).save(f'{TEX}/{K}_mask.jpg', quality=90)
    im = Image.new('RGB', (512, 320), '#b5121b'); d = ImageDraw.Draw(im); d.rounded_rectangle((10, 10, 502, 310), 18, outline='#fff', width=8); T(d, (256, 105), 'LL', 130, '#fff', FB); T(d, (256, 228), '50 GL', 120, '#fff', FB); im.save(f'{TEX}/{K}_plate.jpg', quality=92)
def wheel(yz, front):
    M = MATS; y, z = yz; c = (0, y, z); w = .052; R = WR; o = []; half = [(R, 0), (R - .0016, w * .28), (R - .008, w * .56), (R - .019, w * .82), (R - .031, w * .96)]
    o.append(lathe([tuple(p) for p in catmull([(a, -b) for a, b in reversed(half)] + half[1:], 2)], c, M['tread'], steps=64, rep=8, sharp=60)); sd = [(R - .031, w * .96), (R - .042, w), (R - .054, w * .92), (R - .062, w * .76)]
    for s in (1, -1): o.append(lathe([(a, b * s) for a, b in catmull(sd, 2)], c, M['wall'], steps=64, rep=s, sharp=60))
    q = [(.209, .80), (.205, .72), (.196, .62), (.188, .40), (.185, 0), (.188, -.40), (.196, -.62), (.205, -.72), (.209, -.80), (.204, -.82), (.192, -.68), (.180, -.42), (.172, -.20), (.172, .20), (.180, .42), (.192, .68), (.204, .82)]; o.append(lathe([(a, b * w) for a, b in q], c, M['rim'], steps=64, closed=True, sharp=30))
    ol = [(.178 * math.cos(t), .178 * math.sin(t)) for t in (2 * math.pi * i / 80 for i in range(80))]; H = [circ(0, 0, .040, 24)]
    for i in range(6): # sechs runde Felder, dazwischen breite Stege
        a = 2 * math.pi * i / 6; H.append(smoothpoly([(r * math.cos(a + d), r * math.sin(a + d)) for d, r in ((-.36, .150), (0, .160), (.36, .150), (.30, .098), (0, .074), (-.30, .098))], 4))
    o.append(plate(ol, H, -.007, .007, M['rim'], bevel=.0028, center=c, res=1))
    o.append(lathe([(0, -.052), (.011, -.052), (.012, -.044), (.052, -.042), (.056, -.037), (.056, -.020), (.034, -.012), (.034, .020), (.050, .028), (.052, .038), (.012, .042), (.011, .052), (0, .052)], c, M['hub'], steps=40, sharp=28))
    for i in range(16): a = 2 * math.pi * i / 16; o.append(box((-.030, y + .0565 * math.cos(a), z + .0565 * math.sin(a)), (.018, .003, .006), M['hub'], rot=(math.degrees(a), 0, 0), bevel=.0008, seg=1))
    if not front:
        t = []; n = 36; rs = .088
        for i in range(n):
            for da, rr in ((-.35, rs - .006), (-.14, rs), (.14, rs), (.35, rs - .006)): a = 2 * math.pi * (i + da) / n; t.append((rr * math.cos(a), rr * math.sin(a)))
        o.append(plate(t, [circ(0, 0, .030, 18)] + [circ(.055 * math.cos(a), .055 * math.sin(a), .013, 12) for a in (math.pi / 3 * i for i in range(6))], -.0625, -.0575, M['sprocket'], bevel=.0007, center=c, res=0)); o.append(lathe([(.030, -.060), (.030, -.045), (.020, -.045)], c, M['hub'], steps=20))
    return o
def build():
    reset(); tex(); materials(K, C); M = MATS; root = group('bike', (0, 0, 0), []); ch = []
    tb = lambda pts, r, m, sd=12, n=5: vtube(pts, r, M[m], sides=sd, n=n)
    # ------------------------------ Rahmen: zwei Rohre vom Lenkkopf tief durch und hinauf unter die Bank
    for s in (1, -1):
        ch += [tb([(s * .020, .200, .765), (s * .050, .150, .600), (s * .066, .060, .455), (s * .070, -.060, .410), (s * .074, -.200, .435), (s * .084, -.360, .560), (s * .080, -.520, .640), (s * .066, -.700, .660)], .0150, 'frame'),
               tb([(s * .018, .215, .700), (s * .050, .120, .480), (s * .060, .040, .350), (s * .060, -.060, .330)], .0110, 'frame', 10), tb([(s * .070, -.205, .435), (s * .064, -.215, .360), (s * .060, -.190, .300)], .0125, 'frame', 10, 4), tb([(s * .078, -.30, .500), (s * .074, -.42, .520), (s * .078, -.50, .625)], .0085, 'frame', 8, 3)]
        ch += [plate([(-.17, .40), (-.23, .41), (-.245, .365), (-.215, .325), (-.17, .335)], [circ(-.205, .365, .010, 14)], s * .066, s * .074, M['frame'], bevel=.002), bolt((s * .078, -.205, .365), 'x', s, .0085, hexa=True), bolt((s * .071, -.03, .335), 'x', s, .006, hexa=True)]
        # Trittbretter mit Gummirippen
        ch.append(plate([(.27, .245), (.275, .262), (-.02, .250), (-.02, .236)], [], s * .070, s * .200, M['black'], bevel=.004)); ch += [box((s * .135, y, .2545 + (y + .02) * .042), (.116, .008, .006), M['rubber'], bevel=.0015, seg=1) for y in [i * .022 + .0 for i in range(12)]]
        ch += [tb([(s * .060, .16, .40), (s * .085, .20, .30), (s * .100, .20, .25)], .0075, 'frame', 8, 3), tb([(s * .060, -.02, .33), (s * .080, .0, .27), (s * .10, .0, .245)], .0075, 'frame', 8, 3)]
    ch += [vtube([S0 + SU * -.085, S0 + SU * -.078, S0 + SU * .052, S0 + SU * .060], [.030, .027, .027, .030], M['frame'], sides=22, n=1)] + [vtube([(-.072, y, z), (.072, y, z)], .010, M['frame'], sides=10, n=1) for y, z in ((.060, .455), (-.30, .512), (-.60, .650))]
    # ------------------------------ Beinschild mit Wulst, Handschuhfach
    sh = [[(x * a, .262 + b, z) for x, a, b in ((-.5, w, -.052), (-.36, w, -.010), (-.16, w, .012), (0, w, .016), (.16, w, .012), (.36, w, -.010), (.5, w, -.052))] for z, w in ((.745, .25),)]; sh = []
    for z, w, y in ((.760, .230, .268), (.690, .340, .256), (.590, .400, .226), (.480, .390, .192), (.385, .330, .168), (.318, .240, .158)): sh.append([(-w / 2, y - .060, z), (-w * .40, y - .020, z), (-w * .2, y, z), (0, y + .006, z), (w * .2, y, z), (w * .40, y - .020, z), (w / 2, y - .060, z)])
    ch.append(patch(sh, M['mask'], nu=5, nv=4, thick=.004)); L = [r[0] for r in sh]; R_ = [r[-1] for r in sh]; ch.append(vtube(L[::-1] + [tuple(Vector(sh[0][k]) + Vector((0, 0, .004))) for k in (1, 2, 3, 4, 5)] + R_, .0055, M['accp'], sides=8, n=4))
    ch.append(boxloft([(0, .205, .640, .20, .13), (0, .150, .636, .19, .125), (0, .128, .634, .17, .105)], M['dark'], n=3, power=5, sides=24)); ch += [box((0, .1225, .640), (.10, .006, .016), M['black'], bevel=.002), lathe([(0, .0), (.009, .0), (.009, .004), (0, .004)], (.062, .122, .655), M['steel'], axis='y', steps=14)]
    # ------------------------------ Heckverkleidung, Bank, Kotfluegel
    for s, n in ((1, 'R'), (-1, 'L')):
        pn = [[(s * .090, -.160, .690), (s * .120, -.165, .610), (s * .112, -.185, .520), (s * .088, -.215, .455)], [(s * .112, -.300, .705), (s * .143, -.300, .620), (s * .140, -.310, .530), (s * .104, -.330, .470)], [(s * .112, -.480, .712), (s * .146, -.480, .645), (s * .144, -.485, .575), (s * .108, -.500, .530)], [(s * .100, -.660, .722), (s * .126, -.665, .680), (s * .122, -.665, .630), (s * .092, -.665, .598)], [(s * .076, -.790, .735), (s * .094, -.790, .710), (s * .090, -.788, .680), (s * .068, -.780, .660)]]
        ch.append(patch(pn[::-1], M['side' + n], nu=6, nv=4, thick=.004, cv=(1,), fu=n == 'L')); ch += [bolt((s * .146, -.29, .60), 'x', s, .007), bolt((s * .130, -.64, .665), 'x', s, .007)]
        ch += [tb([(s * .100, -.34, .742), (s * .122, -.50, .750), (s * .118, -.74, .765), (s * .070, -.850, .785), (0, -.872, .790)], .0065, 'chrome', 10, 5)]
        ch += [tb([(s * .075, -.770, .70), (s * .135, -.790, .70)], .005, 'black', 8, 1), boxloft([(s * .128, -.79, .70, .046, .036), (s * .160, -.79, .70, .040, .034)], M['amber'], n=1, power=4)]
    ch.append(patch([[(-.088, -.158, .690), (0, -.150, .712), (.088, -.158, .690)], [(-.120, -.162, .60), (0, -.148, .61), (.120, -.162, .60)], [(-.090, -.212, .452), (0, -.196, .452), (.090, -.212, .452)]], M['main'], nu=5, nv=5, thick=.004)); ch.append(patch([[(-.076, -.79, .735), (0, -.805, .742), (.076, -.79, .735)], [(-.092, -.79, .70), (0, -.812, .70), (.092, -.79, .70)], [(-.068, -.78, .66), (0, -.80, .655), (.068, -.78, .66)]], M['main'], nu=4, nv=5, thick=.004))
    rows = []
    for y, w, z, h in ((-.125, .070, .712, .020), (-.160, .104, .715, .046), (-.300, .124, .716, .060), (-.470, .126, .724, .058), (-.600, .124, .730, .068), (-.760, .108, .742, .058), (-.815, .078, .750, .022)): rows.append([(-w, y, z - .010), (-w * .98, y, z + h * .55), (-w * .62, y, z + h), (0, y, z + h * 1.05), (w * .62, y, z + h), (w * .98, y, z + h * .55), (w, y, z - .010)])
    ch.append(patch(rows, M['seat'], nu=6, nv=4, thick=.006)); ch.append(vtube([rows[0][0]] + [r[0] for r in rows[1:]] + [(0, -.838, .742)] + [r[-1] for r in rows[::-1]], .0048, M['chrome'], sides=8, n=4))
    fd = lambda R, w, a0, a1, yz, n=9: [[(x * w, yz[0] + (R - abs(x) ** 2.2 * .045) * math.cos(a), yz[1] + (R - abs(x) ** 2.2 * .045) * math.sin(a)) for x in (-1, -.86, -.45, 0, .45, .86, 1)] for a in (math.radians(a0 + (a1 - a0) * i / (n - 1)) for i in range(n))]
    ch.append(patch(fd(.318, .046, 155, 58, RA, 9), M['main'], nu=3, nv=3, thick=.003)); pl = Matrix.Translation((0, -1.000, .500)) @ Matrix.Rotation(math.radians(14), 4, 'X')
    q = box((0, 0, 0), (.126, .004, .084), M['dark'], bevel=.003); q.data.transform(pl); ch.append(q); P4 = [pl @ Vector((x, -.0035, z)) for x, z in ((-.058, .037), (.058, .037), (-.058, -.037), (.058, -.037))]; q = patch([[P4[0], P4[1]], [P4[2], P4[3]]], M['plate'], nu=1, nv=1, thick=0); ch.append(q)
    for lp in q[0].data.uv_layers[0].data: u, v = lp.uv; lp.uv = (1 - v, 1 - u)
    ch += [tb([(0, -.82, .66), (0, -.93, .60), (0, -.995, .545)], .016, 'dark', 12, 3), boxloft([(0, -.880, .640, .080, .050), (0, -.930, .628, .074, .046)], M['red'], n=1, power=5), box((0, -.880, .640), (.088, .016, .058), M['chrome'], bevel=.004)]
    # ------------------------------ Motor: liegender Zylinder, Fliehkraftkupplung, Kickstarter
    cs = smoothpoly([(-.215, .300), (-.215, .235), (-.150, .205), (-.040, .205), (.020, .245), (.020, .315), (-.040, .345), (-.150, .345)], 4); ch.append(plate(cs, [], -.052, .052, M['engine'], bevel=.008, res=2))
    ch += [lathe([(0, .084), (.050, .084), (.062, .078), (.066, .066), (.066, .048)], (0, -.065, .272), M['cover'], steps=36, sharp=28), lathe([(0, .072), (.032, .072), (.040, .066), (.042, .048)], (0, -.165, .268), M['cover'], steps=28, sharp=28), lathe([(0, -.080), (.052, -.080), (.060, -.074), (.062, -.048)], (0, -.060, .275), M['cover'], steps=36, sharp=28)] + [bolt((.083, -.065 + .052 * math.cos(a), .272 + .052 * math.sin(a)), 'x', 1, .0042) for a in (math.pi / 3 * i for i in range(6))]
    ch += [text3d_('GELSE', .020, Matrix.Translation((.0845, -.065, .272)) @ Matrix.Rotation(math.pi / 2, 4, 'Z') @ Matrix.Rotation(math.pi / 2, 4, 'X'), M['dark'])]
    ch += [tb([(.072, -.165, .268), (.086, -.165, .268)], .008, 'steel', 10, 1), tb([(.084, -.165, .268), (.092, -.205, .330), (.098, -.225, .400)], .0075, 'steel', 10, 3), tb([(.094, -.226, .404), (.140, -.232, .408)], .011, 'rubber', 12, 1)]
    ch += [lathe([(0, -.072), (.012, -.072), (.030, -.066), (.030, -.058), (.0, -.058)], (0, -.190, .300), M['sprocket'], steps=20)]
    EX = {a + b: [] for a in 'hez' for b in 'SAB'}; d0 = Vector((0, .985, .17)).normalized(); u0 = Vector((0, -.17, .985)).normalized(); cb = Vector((0, .010, .283)); at = lambda f, u=0, x=0: tuple(cb + d0 * f + u0 * u + Vector((x, 0, 0)))
    ang = math.degrees(math.atan2(.17, .985))
    for v, (hw, ln, nf, rc) in dict(S=(.046, .076, 7, .030), A=(.056, .086, 9, .036), B=(.060, .098, 0, .046)).items():
        o = EX['z' + v]; m = M['engine' if v == 'S' else 'alu']; o.append(vtube([at(0), at(ln + .012)], rc, m, sides=28, n=1))
        if nf:
            for i in range(nf): q = boxloft([(*at(.010 + i * ln / nf)[:3], hw * 2, hw * 1.9), (*at(.010 + i * ln / nf + .0042), hw * 2, hw * 1.9)], m, n=1, power=6, sides=24); o.append(q)
            for i in range(5): o.append(box(at(ln + .022, 0, (i - 2) * hw * .42), (.004, .030, hw * 1.7), m if v == 'S' else M['anod'], rot=(ang, 0, 0), bevel=.001, seg=1))
            o.append(boxloft([(*at(ln + .004), hw * 1.9, hw * 1.8), (*at(ln + .016), hw * 1.9, hw * 1.8)], m if v == 'S' else M['anod'], n=1, power=5, sides=24))
        else: # 100er Rennmotor: wassergekuehlt, mit Kuehler hinterm Beinschild
            o += [boxloft([(*at(.004), .112, .108), (*at(.094), .112, .108)], M['engine'], n=2, power=5, sides=24), boxloft([(*at(.094), .120, .116), (*at(.122), .116, .112)], M['anod'], n=1, power=5, sides=24), boxloft([(0, -.10, .276, .150, .170), (0, .004, .282, .132, .140)], M['alu'], n=2, power=5, sides=24)] + [bolt(at(.122, b * .042, a * .044), 'y', 1, .006, hexa=True) for a in (1, -1) for b in (1, -1)]
            o += [box((0, .146, .470), (.170, .030, .130), M['alu'], rot=(-20, 0, 0), bevel=.005)] + [box((0, .128 - i * .0038, .412 + i * .0125), (.150, .006, .003), M['dark'], rot=(-20, 0, 0), bevel=0, seg=1) for i in range(10)]; o += [tb([at(.108, .050, .02), (.050, .130, .37), (.070, .140, .42)], .010, 'accp', 12, 5), tb([at(.02, .050, -.03), (-.060, .05, .37), (-.072, .130, .50), (-.060, .138, .52)], .010, 'accp', 12, 5)]
        o += [vtube([at(ln + .010), at(ln + .044)], .0075, M['steel'], sides=10, n=1), tb([at(ln + .036), at(ln + .060), at(ln + .066, .020), (0, .120, .40), (.02, .04, .45)], [.010, .011, .010, .005, .004], 'black' if v == 'S' else 'red', 10, 4)]
        cw = dict(S=.018, A=.022, B=.027)[v]; c0 = Vector((-.004, -.010, .365)); o += [tb([at(.030, .030, -.004), tuple(c0 + Vector((0, .012, -.01)))], cw, 'alu', 16, 1), box(c0 + Vector((0, -.030, .012)), (cw * 2.2, .052, cw * 2.6), M['alu'], bevel=.006), lathe([(0, .040), (cw * .8, .040), (cw * .9, .030), (cw * .9, .0)], c0 + Vector((0, -.030, .026)), M['black'], axis='z', steps=18), tb([tuple(c0 + Vector((0, -.052, .014))), tuple(c0 + Vector((0, -.090, .030)))], cw * 1.1, 'hose', 16, 1)]
        if v == 'S': o.append(box(c0 + Vector((0, -.135, .040)), (.090, .085, .080), M['dark'], bevel=.014))
        else: o.append(lathe([(0, -.050), (cw * 1.2, -.050), (cw * 1.7, -.044), (cw * 1.9, .030), (cw * 1.3, .040)], c0 + Vector((0, -.125, .038)), M['accp' if v == 'A' else 'red'], axis='y', steps=28, sharp=40))
    # ------------------------------ Auspuff
    p0 = at(.050, -.042, .010); RRR = [(.030, .125, .205), (.085, .130, .180), (.118, .050, .188), (.128, -.080, .198), (.130, -.220, .205), (.132, -.340, .222), (.135, -.430, .245)]
    def run(v, m, rs, rings, rm):
        pts = [p0] + RRR; EX['h' + v].append(vtube(pts, rs, M[m], sides=26, n=7)); P = catmull([(*a, r) for a, r in zip(pts, rs)], 4)
        for i in range(3, len(P) - 2, rings) if rings else []: q = Vector(P[i][:3]); t = (Vector(P[i + 1][:3]) - Vector(P[i - 1][:3])).normalized() * .0014; EX['h' + v].append(vtube([q - t, q + t], P[i][3] + .0014, M[rm], sides=26, n=1, cap=False))
    run('S', 'pipeS', [.0115] * 6 + [.012, .0125], 0, ''); run('A', 'pipe', [.014, .015, .021, .036, .050, .052, .033, .0145], 2, 'can'); run('B', 'pipeB', [.015, .017, .026, .046, .060, .058, .034, .0150], 3, 'steel')
    a, b = Vector((.135, -.430, .245)), Vector((.150, -.930, .345))
    g = lambda t: a.lerp(b, t)
    def sil(v, t0, t1, r, m, cap_, tr, sd=28):
        o = EX['e' + v]; d = (b - a).normalized(); n0 = [a - d * .01, g(t0 * .6), g(t0)] + [g(t0 + (t1 - t0) * i / 5) for i in range(1, 6)]; o.append(vtube([tuple(x) for x in n0], [.0135, .014, r] + [r] * 5, M[m], sides=sd, n=1)); e = g(t1)
        for t in (t0 + .01, t1 - .01): o.append(vtube([g(t) - d * .006, g(t) + d * .006], r + .0014, M[cap_], sides=sd, n=1, cap=False))
        o += [vtube([tuple(e), tuple(e + d * .030)], [r + .001, tr + .008], M[cap_], sides=sd, n=1), vtube([tuple(e + d * .02), tuple(e + d * .062)], tr, M['steel'], sides=16, n=1, cap=False), vtube([tuple(e + d * .02), tuple(e + d * .058)], tr * .85, M['cable'], sides=14, n=1)]; q = g(t0 + (t1 - t0) * .88); o += [vtube([q - d * .009, q + d * .009], r + .0025, M['black'], sides=sd, n=1, cap=False), tb([tuple(q + Vector((-.02, 0, r))), (.112, q.y + .02, .40), (.090, q.y + .05, .52)], .006, 'black', 8, 2)]
    sil('S', .05, .84, .033, 'canS', 'chrome', .0085); sil('A', .30, .86, .036, 'canpro', 'carbon', .0125); sil('B', .28, .84, .036, 'canB', 'capB', .0130, 6)
    che = group('chassis', (0, 0, .45), ch, root)
    for n_, o_ in EX.items(): group(n_, (0, 0, .45), o_, che)
    # ------------------------------ Schwinge, Federbeine, Kette
    sw = []
    for s in (1, -1):
        sw += [boxloft([(s * .076, -.205, .365, .022, .036), (s * .082, -.45, .318, .022, .034), (s * .080, -.755, .266, .020, .034)], M['frame'], n=4, power=5, sides=18), lathe([(0, s * .104), (.010, s * .104), (.011, s * .098), (.011, s * .090), (.017, s * .090), (.017, s * .086)], (0, *RA), M['steel'], steps=16)]
    sw += [vtube([(-.070, -.205, .365), (.070, -.205, .365)], .018, M['frame'], sides=14, n=1), chain((-.190, .300), RA, .022, .084, -.060), vtube([(-.072, -.30, .352), (.072, -.30, .352)], .011, M['frame'], sides=10, n=1)]
    sw.append(plate(smoothpoly([(-.15, .350), (-.40, .372), (-.70, .372), (-.82, .330), (-.80, .312), (-.69, .350), (-.40, .350), (-.17, .330)], 3), [], -.078, -.072, M['accp'], bevel=.002))
    for s in (1, -1): sw += [coil_((s * .100, -.655, .300), (s * .094, -.560, .590), .0205, .0042, 11, M['spring']), vtube([(s * .100, -.665, .270), (s * .098, -.625, .395)], .012, M['dark'], sides=14, n=1), vtube([(s * .098, -.625, .395), (s * .094, -.560, .600)], .006, M['chrome'], sides=12, n=1), vtube([(s * .0945, -.566, .575), (s * .094, -.556, .612)], .020, M['dark'], sides=16, n=1)]
    swe = group('swing', (0, -.205, .365), sw, root); group('wheelR', (0, *RA), wheel(RA, False), swe)
    # ------------------------------ Lenkung, Gabel, Lampe
    sp = lambda x, u, f=0: tuple(S0 + SF * f + SU * u + Vector((x, 0, 0))); st = []
    for s in (1, -1):
        st += [vtube([sp(s * .062, .074), sp(s * .062, -.330)], .0145, M['chrome'], sides=20, n=1), vtube([sp(s * .062, .000), sp(s * .062, -.130)], .0215, M['main'], sides=22, n=1)]
        g0, g1 = Vector((s * .240, .172, 1.018)), Vector((s * .360, .138, 1.022)); dr = (g1 - g0).normalized(); st.append(vtube([tuple(g0.lerp(g1, i / 18)) for i in range(19)], [.0150 + (.0016 if i % 2 else 0) + (.005 if i in (0, 18) else 0) for i in range(19)], M['rubber'], sides=16, n=1)); st += [box(g0 - dr * .022, (.036, .034, .032), M['black'], rot=(0, 0, -s * 16), bevel=.006), tb([tuple(g0 + Vector((0, .020, 0))), tuple(g0 + Vector((s * .03, .052, -.004))), tuple(g1 + Vector((-s * .01, .050, -.006)))], [.006, .0055, .0065], 'alu', 8, 4)]
        st += [tb([tuple(g0 - dr * .030), (s * .175, .205, 1.10), (s * .170, .200, 1.165)], .0048, 'black', 8, 4)]; q = boxloft([(s * .172, .212, 1.195, .120, .072), (s * .172, .196, 1.195, .126, .078)], M['black'], n=1, power=3.4, sides=28); st.append(q); st.append(boxloft([(s * .172, .1955, 1.195, .114, .066), (s * .172, .1945, 1.195, .114, .066)], M['mirror'], n=1, power=3.4, sides=28))
        st += [tb([(s * .070, .300, .880), (s * .128, .300, .880)], .005, 'black', 8, 1), boxloft([(s * .122, .300, .880, .046, .036), (s * .154, .300, .880, .040, .034)], M['amber'], n=1, power=4)]
    st.append(vtube([(-.345, .142, 1.0215), (-.235, .174, 1.018), (-.165, .196, .985), (-.095, .205, .915), (-.050, .200, .885), (0, .198, .882), (.050, .200, .885), (.095, .205, .915), (.165, .196, .985), (.235, .174, 1.018), (.345, .142, 1.0215)], .0105, M['chrome'], sides=14, n=5))
    br = lambda u, t: (lambda o: (o.data.transform(Matrix.Translation(S0) @ Matrix.Rotation(RAKE, 4, 'X')), o)[1])(plate(smoothpoly([(-.084, -.006), (-.070, .022), (0, .028), (.070, .022), (.084, -.006), (.060, -.026), (-.060, -.026)], 3), [], u - t / 2, u + t / 2, M['anod'], bevel=.003, axis='z', res=2))
    st += [br(.070, .012), br(-.092, .020), vtube([sp(0, .06), sp(0, .088)], .014, M['steel'], sides=6, n=1), box((0, .196, .888), (.066, .034, .032), M['anod'], rot=(-20, 0, 0), bevel=.005)]
    lr = lambda y, sc, dz=0: (0, y, .868 + dz, .176 * sc, .132 * sc) # eckige Lampe
    st += [boxloft([lr(.205, .60), lr(.232, .90), lr(.300, 1.0), lr(.330, 1.0)], M['main'], n=3, power=5, sides=32), boxloft([lr(.328, 1.03), lr(.346, 1.02)], M['chrome'], n=1, power=5, sides=32), boxloft([lr(.344, .90), lr(.351, .88), lr(.354, .70)], M['lens'], n=1, power=5, sides=32), boxloft([(0, .240, .955, .112, .050), (0, .205, .968, .112, .056)], M['black'], n=1, power=5, sides=24), patch([[(.044, .196, .988), (.044, .1985, .950)], [(-.044, .196, .988), (-.044, .1985, .950)]], M['dash'], nu=1, nv=1, thick=0)]
    q = st[-1][0]; q.data.flip_normals() if q.data.polygons[0].normal.y > 0 else None
    st += [cable([(-.245, .190, 1.01), (-.16, .28, 1.00), (-.06, .30, .95), (-.02, .24, .84)], .0038), cable([(.245, .190, 1.01), (.17, .28, .995), (.07, .31, .94), (.02, .24, .84)], .0038), cable([(.0, .22, .955), (.05, .30, .80), (.066, .40, .55), (.050, .455, .33)], .0038)]
    ste = group('steer', S0, st, root, rot_x=RAKE); fl = []
    for s in (1, -1): fl += [vtube([sp(s * .062, -.300), sp(s * .062, -.318), sp(s * .062, -.560), sp(s * .062, -.590)], [.0215, .0225, .0215, .016], M['fork'], sides=22, n=1), vtube([sp(s * .062, -.275), sp(s * .062, -.302)], [.017, .022], M['rubber'], sides=18, n=1), lathe([(0, s * .084), (.010, s * .084), (.011, s * .080), (.011, s * .060)], (0, *FA), M['steel'], steps=6), tb([sp(s * .062, -.40, -.01), (s * .052, .335, .36), (s * .046, .205, .41)], .0045, 'chrome', 8, 3)]
    fl.append(patch(fd(.302, .044, 168, 34, FA, 11), M['main'], nu=3, nv=3, thick=.003)); fle = group('fork', (0, *FA), fl, ste); group('wheelF', (0, *FA), wheel(FA, True), fle)
    VA = {v: [bpy.data.objects[f'{q}{v}_mesh'] for q in 'hez'] for v in 'SAB'}
    for v in 'SAB':
        for w in 'SAB':
            for o in VA[w]: o.hide_render = w != v
        bake_ao(only=VA[v] if v != 'S' else [o for o in bpy.data.objects if o.type == 'MESH' and o not in VA['A'] + VA['B']])
    if '--prev' in sys.argv:
        for v in 'SAB':
            for w in 'SAB':
                for o in VA[w]: o.hide_render = w != v
            preview(f'{ROOT}/shots/gel_{v}.png', (2.5, .75, .95), (0, -.12, .52), lens=52, size=(900, 600), samples=20)
        preview(f'{ROOT}/shots/gel_B.png', (1.0, 2.3, 1.0), (0, -.05, .52), lens=52, size=(900, 600), samples=20)
        preview(f'{ROOT}/shots/gel_l.png', (-1.9, -1.8, 1.15), (0, -.12, .50), lens=52, size=(900, 600), samples=20)
    for o in VA['S'] + VA['A'] + VA['B']: o.hide_render = False
    export(f'{OUT}/{K}.glb', vc='ACTIVE')
def coil_(a, b, r, w, n, m): a, b = Vector(a), Vector(b); d = (b - a).normalized(); u = d.orthogonal().normalized(); v = d.cross(u); N = n * 10; return vtube([tuple(a.lerp(b, i / N) + (u * math.cos(2 * math.pi * i / 10) + v * math.sin(2 * math.pi * i / 10)) * r) for i in range(N + 1)], w, m, sides=7, n=1)
def text3d_(t, h, mx, m): import detail; return detail.text3d(t, h, mx, m, .0008)
if __name__ == '__main__': os.makedirs(ROOT + '/shots', exist_ok=True); build()
