import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import surfaces, detail, body
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEX = ROOT + '/tex'; OUT = ROOT + '/assets'
FB, FI = surfaces.FB, surfaces.FI
BIKES = {
    'gams':    dict(name='GAMS', cc='125', two=False, main='#c8101a', dark='#141518', light='#f3f2ee', acc='#c8101a', num='#f1f1ee', rim='#15161a', hub='#2a2b2f', fork='#1c1d20', frame='#b9bcc0', tube=False, spring='#c8101a', s=.97, plate='LL 125 GM', clamp='#1b1c1f', cover='#3a3c40'),
    'krampus': dict(name='KRAMPUS', cc='300', two=True, main='#121316', dark='#1d1f23', light='#e9ecea', acc='#00b8a6', num='#101114', rim='#0b0c0e', hub='#00a594', fork='#b27c22', frame='#00a594', tube=True, spring='#e8eceb', s=1.0, plate='LL 300 KR', clamp='#00a594', cover='#4a4c50'),
    'hornisse': dict(name='HORNISSE', cc='125', two=True, streif=True, main='#f2b705', dark='#141518', light='#f6f4ec', acc='#0b5d6b', num='#f1f1ee', rim='#17181b', hub='#0b5d6b', fork='#b9bdc2', frame='#0b5d6b', tube=True, spring='#f2b705', s=.97, plate='LL 125 HN', clamp='#2a2c30', cover='#55585c'),
    'lawine':  dict(name='LAWINE', cc='450', two=False, main='#eeeff0', dark='#15171c', light='#1440b8', acc='#1440b8', num='#f4f4f2', rim='#1440b8', hub='#1a1b1f', fork='#b27c22', frame='#9ea2a8', tube=False, spring='#f0c000', s=1.0, plate='LL 450 LW', clamp='#1440b8', cover='#4d463d'),
    'foehn':   dict(name='FOEHN', label='FÖHN', cc='500', two=False, pro=True, main='#8f9499', dark='#141518', light='#f2f2ef', acc='#6a22e0', num='#f2f2ef', rim='#6a22e0', hub='#1b1c20', fork='#b9bdc2', frame='#6a22e0', tube=True, spring='#f2f2ef', s=1.0, plate='LL 500 FN', clamp='#24272b', cover='#2c2d31'),
}
rgb = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def T(d, xy, s, size, fill, font=FI, anchor='mm', **k): d.text(xy, s, font=ImageFont.truetype(font, size), fill=fill, anchor=anchor, **k)
def tilt(im, xy, s, size, fill, ang=0, font=FI, stroke=0, sf=None):
    l = Image.new('RGBA', (size * max(3, len(s)), size * 2), (0, 0, 0, 0)); T(ImageDraw.Draw(l), (l.width // 2, l.height // 2), s, size, fill, font, stroke_width=stroke, stroke_fill=sf)
    l = l.rotate(ang, Image.BICUBIC, expand=True); im.paste(l, (int(xy[0] - l.width / 2), int(xy[1] - l.height / 2)), l)

def wear(im, k=1.):
    """leichter Staub und Kratzer, damit es nicht wie neu aus dem Rechner wirkt"""
    a = np.asarray(im).astype(np.float32); h, w = a.shape[:2]; n = surfaces.noise(h, w, 2, 12); y = np.linspace(0, 1, h)[:, None]
    m = np.clip((y - .55) * 1.1 + n * .35, 0, 1) * .16 * k; a = a * (1 - m[..., None]) + np.array([128, 112, 90]) * m[..., None]; return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

def decals(k, c):
    c = dict(c, name=c.get('label', c['name']))
    W, H = 2048, 1024; light_on = c['main'] != '#eeeff0'
    ink = '#ffffff' if light_on else c['acc']
    for side in 'RL':
        f = (lambda x: x) if side == 'L' else (lambda x: W - x); sg = 1 if side == 'L' else -1
        im = Image.new('RGB', (W * 1, H), c['main']); d = ImageDraw.Draw(im); P = lambda p, col: d.polygon([(f(x), y) for x, y in p], fill=col)
        if c.get('pro'): im = detail.contours(im, (214, 178, 98), 1, 2, 17, .42); d = ImageDraw.Draw(im)
        # Fronten: dunkle Schaufel, Keile, feine Linien
        P([(0, 1024), (0, 560), (380, 760), (1150, 1024)], c['dark'])
        P([(0, 548), (0, 455), (470, 735), (1400, 1024), (1170, 1024), (395, 752)], c['acc'] if light_on and c['acc'] != c['main'] else (c['light'] if k == 'gams' else c['acc']))
        P([(0, 430), (0, 412), (500, 705), (1560, 1024), (1470, 1024), (480, 722)], ink)
        P([(1180, 0), (1330, 0), (1880, 560), (2048, 640), (2048, 850), (1800, 700)], c['dark'])
        P([(1350, 0), (1385, 0), (1900, 520), (2048, 590), (2048, 625), (1885, 548)], ink)
        if c.get('streif'): # Hornissenstreifen, werden nach hinten duenner
            for i in range(5): x, b = 760 + i * 210, 120 - i * 20; P([(x, 1024), (x + b, 1024), (x + b + 330, 600), (x + 330, 600)], c['dark'])
        for i in range(0 if c.get('streif') else 26):                                       # Raster, das auslaeuft
            for j in range(9):
                r = 9 * (1 - i / 26); x, y = 640 + i * 30 + (j % 2) * 15, 790 + i * 9 + j * 26
                if y < 1024: d.ellipse([f(x) - r, y - r, f(x) + r, y + r], fill=c['dark'])
        sz = {4: 300, 5: 280, 6: 255, 7: 225, 8: 196}[len(c['name'])]
        tilt(im, (f(800) + 8, 330 + 8), c['name'], sz, c['dark'], -5 * sg); tilt(im, (f(800), 330), c['name'], sz, ink, -5 * sg)
        tilt(im, (f(1130), 520), c['cc'] + (' 2T' if c['two'] else ' 4T'), 92, ink, -8 * sg)
        tilt(im, (f(230), 800), 'GATSCH RACING', 58, '#ffffff', -27 * sg, FB); tilt(im, (f(1890), 300), 'VOLLGAS', 60, ink, -42 * sg, FB)
        if c.get('pro'): tilt(im, (f(1420), 640), '48.30 N  14.28 O', 40, '#d6b262', -8 * sg, FB); tilt(im, (f(330), 250), 'SM', 120, '#c8a04a', -5 * sg)
        wear(im, .35 if c.get('pro') else .8).save(f'{TEX}/{k}_shroud{side}.jpg', quality=88)
        im = Image.new('RGB', (W // 2, H // 2), c['num']); d = ImageDraw.Draw(im); W2 = W // 2; f = (lambda x: x) if side == 'L' else (lambda x: W2 - x)
        if c.get('pro'): im = detail.contours(im, (170, 150, 110), 5, 1, 13, .45); d = ImageDraw.Draw(im)
        nc = '#15161a' if c['num'] != '#101114' else '#ffffff'
        P([(690, 0), (1024, 0), (1024, 512), (860, 512)], c['main'] if k != 'lawine' else c['acc']); P([(650, 0), (690, 0), (860, 512), (820, 512)], c['acc'] if k != 'gams' else c['dark']); P([(0, 440), (800, 512), (0, 512)], c['dark'])
        tilt(im, (f(370), 225), '7', 400, nc, 0); tilt(im, (f(560), 420), 'LINZ SM CREW', 40, nc, 0, FB); tilt(im, (f(880), 120), c['cc'], 90, '#ffffff', 0)
        wear(im).save(f'{TEX}/{k}_side{side}.jpg', quality=90)
    if c.get('pro'): body.decals(TEX, k, c, T, tilt, wear)
    im = Image.new('RGB', (1024, 320), '#eef0f0'); d = ImageDraw.Draw(im); d.rectangle((0, 0, 1024, 14), fill='#c8141c'); d.rectangle((0, 306, 1024, 320), fill='#c8141c'); d.rectangle((14, 14, 92, 306), fill='#1d4fa8'); T(d, (53, 250), 'A', 70, '#fff', FB); T(d, (566, 166), c['plate'], 186, '#15171a', FB)
    im.resize((512, 160), Image.LANCZOS).save(f'{TEX}/{k}_plate.jpg', quality=92)
    if not c.get('pro'):
        # Maske vorne
        im = Image.new('RGB', (512, 512), c['main']); d = ImageDraw.Draw(im); d.polygon([(0, 0), (120, 0), (40, 300), (0, 330)], fill=c['acc'] if k != 'gams' else c['dark']); d.polygon([(512, 0), (392, 0), (472, 300), (512, 330)], fill=c['acc'] if k != 'gams' else c['dark']); tilt(im, (256, 60), '7', 130, ink if light_on else '#15161a'); im.transpose(Image.FLIP_LEFT_RIGHT).save(f'{TEX}/{k}_mask.jpg', quality=90)
    # Sitzbank: u laengs, v quer
    im = Image.new('RGB', (1024, 512), '#1b1c1f'); d = ImageDraw.Draw(im); d.rectangle((0, 0, 1024, 118), fill='#111214'); d.rectangle((0, 394, 1024, 512), fill='#111214')
    for y, fl in ((70, Image.FLIP_TOP_BOTTOM), (442, Image.FLIP_LEFT_RIGHT)):
        l = Image.new('RGBA', (420, 100), (0, 0, 0, 0)); T(ImageDraw.Draw(l), (210, 50), c['name'], 72, c['acc'] if k != 'lawine' else '#e9ebee'); l = l.transpose(fl); im.paste(l, (430, y - 50), l)
    im.save(f'{TEX}/{k}_seat.jpg', quality=90)
    h = np.zeros((512, 1024), np.float32); x = np.arange(1024)
    h[118:394] = np.clip(np.sin(x * 2 * np.pi / 42) * 2, -1, 1) * .5; h[112:118] = -1.4; h[394:400] = -1.4
    import cv2; surfaces.nrm(cv2.GaussianBlur(h, (0, 0), 2.2) + .12 * surfaces.noise(512, 1024, 60, 200), 1.9, f'seat_n.jpg')
    im = Image.new('RGB', (256, 128), '#0c1210'); d = ImageDraw.Draw(im); d.rectangle((8, 8, 248, 120), fill='#93a79b'); T(d, (110, 62), '0', 92, '#18211c', FB); T(d, (205, 88), 'km/h', 30, '#18211c', FB); d.rectangle((20, 14, 236, 20), fill='#18211c'); im.save(f'{TEX}/dash.jpg', quality=90)
    if c.get('pro'): # Titan-Endtopf: gebuerstet, Schweissnaht, Anlauffarben, Lasergravur
        w, h = 2048, 1024; b = np.repeat(surfaces.noise(1, w, 60, 700), h, 0) * .05 + surfaces.noise(h, w, 3, 30) * .06; x = np.linspace(0, 1, w)
        C = np.stack([np.interp(x, [0, .05, .11, .18, .30, .86, .95, 1], v) for v in ([96, 112, 164, 190, 176, 172, 178, 160], [84, 102, 138, 170, 170, 168, 164, 140], [128, 150, 120, 140, 162, 162, 148, 116])], -1)[None] * (1 + b[..., None]); im = Image.fromarray(np.clip(C, 0, 255).astype(np.uint8)); l = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(l)
        e = Image.new('RGBA', (960, 330), (0, 0, 0, 0)); d = ImageDraw.Draw(e); d.rounded_rectangle((4, 4, 956, 326), 26, fill=(20, 22, 25, 240), outline=(200, 160, 74, 255), width=6); T(d, (480, 140), 'DONNER', 215, '#efe9d8'); T(d, (480, 272), 'TITANIUM  OPEN RACE', 62, '#c8a04a', FB)
        e = e.resize((790, 152), Image.LANCZOS).transpose(Image.FLIP_LEFT_RIGHT); im.paste(e, (400, h // 2 - 76), e)
        im = Image.fromarray(np.roll(np.asarray(im), h // 2, 0)); im.save(f'{TEX}/{k}_can.jpg', quality=92)
    im = Image.new('RGB', (512, 128), c['acc'] if k != 'krampus' else '#17181b'); T(ImageDraw.Draw(im), (256, 64), c['name'], 104, '#ffffff'); im.save(f'{TEX}/{k}_pad.jpg', quality=90)

def brand_b(): # KRACHER: gebuerstetes Alu, rot-schwarzes Schild; Kruemmer Edelstahl mit Strohgelb
    w, h = 2048, 1024; b = np.repeat(surfaces.noise(1, w, 40, 900), h, 0) * .05 + surfaces.noise(h, w, 2, 40) * .07; C = np.ones((h, w, 3)) * [205, 207, 210] * (1 + b[..., None]); im = Image.fromarray(np.clip(C, 0, 255).astype(np.uint8))
    e = Image.new('RGBA', (1000, 360), (0, 0, 0, 0)); d = ImageDraw.Draw(e); d.polygon([(60, 4), (996, 4), (940, 356), (4, 356)], fill=(190, 20, 26, 255)); d.polygon([(34, 170), (970, 250), (952, 356), (4, 356)], fill=(18, 19, 22, 255)); T(d, (505, 140), 'KRACHER', 200, '#ffffff'); T(d, (470, 305), 'WERKSAUSPUFF  LINZ', 62, '#e8e6e0', FB)
    e = e.resize((730, 160), Image.LANCZOS).transpose(Image.FLIP_LEFT_RIGHT)
    im.paste(e, (270, h // 2 - 80), e); im = Image.fromarray(np.roll(np.asarray(im), h // 2, 0)); im.save(f'{TEX}/can_b.jpg', quality=92)
    x = np.linspace(0, 1, 1024); n = surfaces.noise(128, 1024, 8, 80) * .05; C = np.stack([np.interp(x, [0, .05, .12, .25, .5, 1], v) for v in ([88, 150, 206, 214, 206, 200], [70, 108, 168, 190, 190, 192], [112, 92, 104, 140, 160, 176])], -1)[None] * (1 + n[..., None]); Image.fromarray(np.clip(C, 0, 255).astype(np.uint8)).save(f'{TEX}/pipe_b.jpg', quality=92)

RA = (-.72, .305); FA = (.765, .30); RAKE = math.radians(26)
SU = Vector((0, -math.sin(RAKE), math.cos(RAKE))); SF = Vector((0, math.cos(RAKE), math.sin(RAKE))); S0 = Vector((0, .415, .90)); FO = .03
def sp(x, u, f): v = S0 + SU * u + SF * f; return (x, v.y, v.z)

def hose(pts, r=.011, clamps=True, m='hose', n=5):
    o = [vtube(pts, r, MATS[m], sides=10, n=n)]
    if clamps:
        for a, b in ((0, 1), (-1, -2)):
            p, q = Vector(pts[a]), Vector(pts[b]); d = (q - p).normalized(); o.append(vtube([p + d * .010, p + d * .020], r * 1.13, MATS['steel'], sides=12, n=1))
    return o
def cable(pts, r=.0032, m='cable'): return vtube(pts, r, MATS[m], sides=6, n=5, cap=False)

def wheel(c, yz, front):
    y, z = yz; C = (0, y, z); M = MATS; w = (.066 if front else .088) if c.get('pro') else .060 if front else .080; R = .30 if front else .305; o = []
    half = [(R, 0), (R - .0022, w * .28), (R - .0095, w * .55), (R - .0225, w * .80), (R - .037, w * .955)]
    tr = [(a, -b) for a, b in reversed(half)] + half[1:]
    o.append(lathe([tuple(p) for p in catmull(tr, 2)], C, M['tread'], steps=72, rep=9, sharp=60))
    sd = [(R - .037, w * .955), (R - .050, w * 1.0), (R - .064, w * .96), (R - .076, w * .84), (R - .084, w * .73)]
    for s in (1, -1): o.append(lathe([(a, b * s) for a, b in catmull(sd, 2)][::1], C, M['wall'], steps=72, rep=1 * s, sharp=60))
    q = [(.2235, .78), (.2235, .70), (.215, .66), (.2125, .52), (.200, .44), (.1965, .16), (.1965, -.16), (.200, -.44), (.2125, -.52), (.215, -.66), (.2235, -.70), (.2235, -.78), (.2205, -.79), (.2105, -.70), (.2075, -.53), (.194, -.45), (.1895, -.16), (.1895, .16), (.194, .45), (.2075, .53), (.2105, .70), (.2205, .79)]
    o.append(lathe([(a, b * w) for a, b in q], C, M['rim'], steps=72, closed=True, sharp=30))
    # Nabe
    o.append(lathe([(0, -.066), (.0125, -.066), (.014, -.058), (.026, -.056), (.0265, -.050), (.047, -.047), (.0475, -.040), (.030, -.034), (.0215, -.014), (.0215, .014), (.030, .034), (.0475, .040), (.047, .047), (.0265, .050), (.026, .056), (.014, .058), (.0125, .066), (0, .066)], C, M['hub'], steps=28, sharp=28))
    N = 36
    for i in range(N):
        a = 2 * math.pi * i / N; s = 1 if i % 2 else -1; b = a + (.5 if i % 4 < 2 else -.5); rh = .043
        p = Vector((s * .0435, y + rh * math.cos(b), z + rh * math.sin(b))); q = Vector((s * .010, y + .190 * math.cos(a), z + .190 * math.sin(a))); d = (q - p).normalized()
        o.append(vtube([p, q - d * .012], .00175, M['steel'], sides=5, n=1, cap=False)); o.append(vtube([q - d * .014, q], .0033, M['brass' if False else 'alu'], sides=6, n=1))
    o.append(vtube([(w * .2, y, z - .192), (w * .24, y, z - .158)], .0035, M['black'], sides=6, n=1))
    # Scheibe, gelocht und gewellt
    rd = .155 if front else .110; sx = -.079 if front else .079; nW = 10; th = .0020
    outer = [((rd - .0035 + .0035 * math.cos(nW * t)) * math.cos(t), (rd - .0035 + .0035 * math.cos(nW * t)) * math.sin(t)) for t in (2 * math.pi * i / 90 for i in range(90))]
    ri = rd * .745; inner = [((ri + .003 * math.cos(nW * t)) * math.cos(t), (ri + .003 * math.cos(nW * t)) * math.sin(t)) for t in (2 * math.pi * i / 50 for i in range(50))]
    H = [inner]
    for i in range(nW * 2):
        a = 2 * math.pi * i / (nW * 2)
        for rr, oo in ((.80, 0), (.865, .10), (.925, .20)): H.append(circ(rd * rr * math.cos(a + oo), rd * rr * math.sin(a + oo), .0033, 7))
    o.append(plate(outer, H, sx - th, sx + th, M['disc'], bevel=.0003, center=(0, y, z), res=0))
    arms = []                                                             # Traegerstern
    for i in range(6):
        a = 2 * math.pi * i / 6
        for da, rr in ((-.42, .046), (-.17, ri * .55), (-.085, ri * .86), (-.075, ri + .007), (.075, ri + .007), (.085, ri * .86), (.17, ri * .55)): arms.append((rr * math.cos(a + da), rr * math.sin(a + da)))
    o.append(plate(arms, [circ(0, 0, .030, 20)], sx * .93 - .0025, sx * .93 + .0025, M['hub'], bevel=.0012, center=(0, y, z)))
    for i in range(6):
        a = 2 * math.pi * i / 6; o.append(lathe([(0, -.005), (.0062, -.005), (.0062, .005), (0, .005)], (sx, y + ri * math.cos(a), z + ri * math.sin(a)), M['alu'], steps=10)); o.append(bolt((sx * .97, y + .042 * math.cos(a), z + .042 * math.sin(a)), 'x', 1 if sx > 0 else -1, .0055))
    if c.get('pro'): detail.rim(o, M, C, w, front)
    if not front:                                                          # Kettenrad
        nt = 42; rs = .104; teeth = []
        for i in range(nt):
            for da, rr in ((-.35, rs - .007), (-.14, rs), (.14, rs), (.35, rs - .007)): a = 2 * math.pi * (i + da) / nt; teeth.append((rr * math.cos(a), rr * math.sin(a)))
        H = [circ(0, 0, .034, 18)]
        for i in range(6):
            a = 2 * math.pi * i / 6; H.append(smoothpoly([(rr * math.cos(a + da), rr * math.sin(a + da)) for da, rr in ((-.34, .080), (0, .084), (.34, .080), (.24, .056), (-.24, .056))], 2))
        o.append(plate(teeth, H, -.0675, -.0615, M['sprocket'], bevel=.0008, center=(0, y, z), res=0))
        for i in range(6): a = 2 * math.pi * (i + .5) / 6; o.append(bolt((-.0675, y + .047 * math.cos(a), z + .047 * math.sin(a)), 'x', -1, .006, hexa=True))
    return o

def chain(F=(-.078, .362), Rr=None, rf=.031, rr=.100, cx=-.0645):
    """einzelne Glieder um Ritzel und Kettenrad"""
    F = Vector(F); Rr = Vector(Rr or RA); pts = []
    d = F - Rr; L = d.length; base = math.atan2(d.y, d.x); off = math.asin((rr - rf) / L); a1 = base + math.pi / 2 - off + 0; a2 = base - math.pi / 2 + off
    for i in range(40): t = a1 + (2 * math.pi - (a1 - a2)) * i / 39; pts.append(Rr + Vector((math.cos(t), math.sin(t))) * rr)
    for i in range(14): t = a2 + (a1 - a2) * i / 13; pts.append(F + Vector((math.cos(t), math.sin(t))) * rf)
    pts.append(pts[0]); cum = [0]
    for a, b in zip(pts, pts[1:]): cum.append(cum[-1] + (b - a).length)
    n = int(cum[-1] / .0159 / 2) * 2; st = cum[-1] / n; P = []; j = 0
    for i in range(n):
        while cum[j + 1] < i * st: j += 1
        P.append(pts[j].lerp(pts[j + 1], (i * st - cum[j]) / (cum[j + 1] - cum[j])))
    bm = bmesh.new(); hw = .0062
    for i in range(n):
        a, b = P[i], P[(i + 1) % n]; t = (b - a).normalized(); q = Vector((-t.y, t.x)); X = .0078 if i % 2 else .0052
        prof = [a - t * .0055 + q * .0028, a - t * .0020 + q * hw, a.lerp(b, .5) + q * hw * .72, b + t * .0020 + q * hw, b + t * .0055 + q * .0028, b + t * .0055 - q * .0028, b + t * .0020 - q * hw, a.lerp(b, .5) - q * hw * .72, a - t * .0020 - q * hw, a - t * .0055 - q * .0028]
        for s in (1, -1):
            A = [bm.verts.new((cx + s * X, p.x, p.y)) for p in prof]; B = [bm.verts.new((cx + s * (X + .0022), p.x, p.y)) for p in prof]
            for k in range(10): bm.faces.new((A[k], A[(k + 1) % 10], B[(k + 1) % 10], B[k]))
            bm.faces.new(A); bm.faces.new(B)
        rg = [[bm.verts.new((cx + x, a.x + .0048 * math.cos(u), a.y + .0048 * math.sin(u))) for u in (math.pi / 3 * k for k in range(6))] for x in (-.0052, .0052)]
        for k in range(6): bm.faces.new((rg[0][k], rg[0][(k + 1) % 6], rg[1][(k + 1) % 6], rg[1][k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('ch'); bm.to_mesh(me); bm.free(); return link(me, 'ch', MATS['chain'], False)

def materials(k, c):
    t = lambda f: f'{TEX}/{f}.jpg'; gl = dict(rmap=t('gloss_r')); cast = dict(nrm=t('cast_n'), rmap=t('cast_r'), ns=.32); br = dict(nrm=t('brush_n'), rmap=t('brush_r')); gr = dict(nrm=t('grain_n'))
    mat('main', c['main'], 0, .28, coat=.5, **gl); mat('accp', c['acc'], 0, .28, coat=.5, **gl); mat('dark', c['dark'], 0, .5, **gr); mat('black', '#1b1c1e', 0, .58, **gr)
    mat('hose', '#161719', 0, .62, **gr); mat('cable', '#101113', 0, .45); mat('tape', '#18191b', 0, .85, **gr); mat('rubber', '#1b1c1e', 0, .8, **gr)
    mat('steel', '#d0d2d5', 1, .22); mat('disc', '#b9bcbf', 1, .3, **br); mat('bolt', '#8f9296', 1, .32); mat('alu', '#b4b7ba', 1, .4, **br); mat('engine', '#8a8c8e', 1, .5, **cast); mat('case', '#5d6063', 1, .5, **cast); mat('cover', c['cover'], 1, .48, **cast)
    mat('anod', c['clamp'], .85, .36, **br); mat('frame', c['frame'], .25 if c['tube'] else 1, .4, **({} if c['tube'] else br)); mat('rim', c['rim'], .75, .3, **gl); mat('hub', c['hub'], .85, .34, **br); mat('fork', c['fork'], .9, .3, **br); mat('spring', c['spring'], 0, .28, coat=.5); mat('chrome', '#e6e8ea', 1, .07)
    mat('sprocket', c['acc'] if k != 'gams' else '#2a2b2f', .85, .35, **br); mat('chain', '#a5894a' if k != 'gams' else '#777a7e', 1, .42); mat('pipe', img=t('pipe_c'), metal=1, rough=.24); mat('can', '#a9acb0', 1, .34, **br); mat('carbon', '#141517', .1, .3, coat=.8)
    mat('tread', img=t('tread_c'), rough=.85, nrm=t('tread_n'), rmap=t('tread_r')); mat('wall', img=t('wall_c'), rough=.72, nrm=t('wall_n'))
    mat('seat', img=t(k + '_seat'), rough=.86, nrm=t('seat_n')); mat('mask', img=t(k + '_mask'), rough=.28, coat=.5); mat('dash', img=t('dash'), rough=.2); mat('pad', img=t(k + '_pad'), rough=.7)
    mat('mirror', '#eef2f5', 1, .02); mat('braid', '#9b9ea2', .9, .42, **cast)
    for n_, h_, me_, ro_ in (('weld', '#c9ccd0', 1, .34), ('thread', '#e9dfc2', 0, .7), ('conn', '#b9b4a4', 0, .5), ('pad_', '#3a2f28', .2, .8)): mat(n_, h_, me_, ro_)
    if c.get('pro'):
        for n_ in ('main', 'accp'): b_ = next(q for q in MATS[n_].node_tree.nodes if q.type == 'BSDF_PRINCIPLED'); b_.inputs['Metallic'].default_value = .55; b_.inputs['Coat Weight'].default_value = 1; b_.inputs['Coat Roughness'].default_value = .03
    mat('canpro', img=t('foehn_can'), metal=1, rough=.27); mat('canB', img=t('can_b'), metal=1, rough=.3, **dict(nrm=t('brush_n'))); mat('capB', '#1c1d20', .9, .36, **br); mat('canS', '#4a4c4e', .6, .5, **gr); mat('pipeS', '#8b8780', 1, .40, **br); mat('pipeB', img=t('pipe_b'), metal=1, rough=.2)
    detail.carbon_tex(); bpy.data.materials.remove(MATS.pop('carbon')); mat('carbon', img=t('carbon_c'), rough=.34, nrm=t('carbon_n'), coat=1, ns=.5)['own'] = 0
    for s in 'RL': mat('shroud' + s, img=t(f'{k}_shroud{s}'), rough=.28, coat=.5); mat('side' + s, img=t(f'{k}_side{s}'), rough=.32, coat=.4)
    mat('plate', img=t(k + '_plate'), rough=.45); mat('lens', '#dfe9f7', 0, .05, emit='#9db4d8'); mat('drl', '#ffffff', 0, .2, emit='#ffffff'); mat('smoke', '#17191d', .3, .06, coat=1); mat('red', '#8c0409', 0, .15, emit='#7a0206'); mat('amber', '#c25a00', 0, .15); mat('res', '#c8bd8c', 0, .25)

def engine4(ch, c, M):
    X = .088
    body = smoothpoly([(.205, .255), (.235, .33), (.205, .43), (.12, .475), (.0, .468), (-.095, .455), (-.165, .405), (-.178, .32), (-.14, .245), (-.04, .212), (.10, .212)], 3)
    ch.append(plate(body, [], -X, X, M['engine'], bevel=.010, res=2)); ch.append(plate(smoothpoly([(a * 1.02, b + (b - .34) * .03) for a, b in body[::3]], 3), [], -.004, .004, M['engine'], bevel=.001))
    # rechts: Kupplungs- und Zuenddeckel mehrstufig
    cl = smoothpoly([(.195, .30), (.205, .375), (.15, .435), (.06, .445), (-.02, .425), (-.075, .37), (-.06, .285), (.02, .238), (.12, .238)], 3)
    ch.append(plate(cl, [], X - .002, X + .020, M['cover'], bevel=.005, res=2))
    ch.append(lathe([(0, X + .040), (.050, X + .040), (.056, X + .037), (.060, X + .030), (.074, X + .028), (.078, X + .022), (.080, X + .014)], (0, .065, .335), M['cover'], steps=40, sharp=28))
    for i in range(6): a = i * math.pi / 3 + .3; ch.append(bolt((X + .028, .065 + .068 * math.cos(a), .335 + .068 * math.sin(a)), 'x', 1, .0055))
    for i in range(0, len(cl), 3): y, z = cl[i]; ch.append(bolt((X + .019, y * .95 + .065 * .05, z * .95 + .34 * .05), 'x', 1, .005))
    ch.append(lathe([(0, X + .034), (.011, X + .034), (.0125, X + .030), (.0125, X + .016)], (0, -.035, .395), M['black'], steps=12)); ch.append(lathe([(0, X + .034), (.021, X + .033), (.027, X + .026), (.028, X + .014)], (0, .168, .288), M['engine'], steps=22, sharp=28))
    # links: Zuendung, Ritzelabdeckung
    ig = smoothpoly([(.19, .28), (.20, .36), (.15, .42), (.06, .425), (.005, .37), (.01, .28), (.08, .235), (.15, .24)], 3)
    ch.append(plate(ig, [], -X - .018, -X + .002, M['cover'], bevel=.005, res=2)); ch.append(lathe([(0, -X - .032), (.040, -X - .031), (.047, -X - .026), (.050, -X - .016)], (0, .10, .33), M['cover'], steps=34, sharp=28))
    for i in range(0, len(ig), 4): y, z = ig[i]; ch.append(bolt((-X - .017, y * .94 + .006, z * .94 + .02), 'x', -1, .005))
    ch.append(plate(smoothpoly([(-.02, .40), (-.07, .425), (-.125, .40), (-.135, .345), (-.095, .305), (-.035, .315)], 3), [smoothpoly([(-.05 - .025 * i, .392), (-.062 - .025 * i, .392), (-.07 - .025 * i, .335), (-.058 - .025 * i, .335)], 2) for i in range(3)], -X - .014, -X - .008, M['black'], bevel=.0015))

def build(k):
    c = BIKES[k]; reset(); decals(k, c); materials(k, c); M = MATS; root = group('bike', (0, 0, 0), []); ch = []; two = c['two']
    # ================= Rahmen
    for s in (1, -1):
        if c['tube']:
            ch += [vtube([(s * .022, .398, .862), (s * .075, .27, .80), (s * .108, .05, .675), (s * .100, -.13, .545), (s * .092, -.175, .44), (s * .088, -.17, .34)], .0150, M['frame'], sides=12, n=5), vtube([(s * .028, .372, .775), (s * .090, .20, .695), (s * .105, .06, .668)], .0120, M['frame'], sides=10, n=4)]
            ch.append(plate([(.395, .865), (.31, .828), (.345, .775), (.385, .76)], [circ(.357, .808, .012, 12)], s * .026, s * .032, M['frame'], bevel=.001))
        else:
            ch.append(boxloft([(s * .030, .395, .842, .036, .100), (s * .070, .28, .806, .032, .088), (s * .112, .08, .705, .030, .076), (s * .108, -.09, .588, .032, .084), (s * .094, -.172, .46, .036, .082), (s * .088, -.172, .345, .034, .066)], M['frame'], n=5, power=5, sides=20))
            ch.append(vtube([(s * .068, .34, .862), (s * .078, .345, .80), (s * .070, .33, .742)], .0042, M['frame'], sides=6, n=3))           # Schweissnaht
        ch.append(vtube([(s * .016, .398, .785), (s * .030, .350, .57), (s * .062, .30, .325), (s * .082, .215, .212), (s * .084, .05, .196), (s * .084, -.11, .215), (s * .086, -.172, .33)], .0135, M['frame'], sides=12, n=5))
        ch += [vtube([(s * .088, -.08, .675), (s * .080, -.34, .795), (s * .062, -.68, .895)], .0095, M['alu'], sides=10, n=4), vtube([(s * .088, -.165, .50), (s * .080, -.35, .685), (s * .066, -.55, .845)], .0085, M['alu'], sides=10, n=3)]
        ch.append(plate([(-.145, .37), (-.205, .39), (-.215, .44), (-.185, .475), (-.145, .46)], [circ(-.17, .415, .011, 14)], s * .100, s * .108, M['alu'], bevel=.002)); ch.append(lathe([(0, s * .118), (.012, s * .118), (.0135, s * .114), (.0135, s * .100)], (0, -.17, .415), M['steel'], steps=6))
        ch.append(plate([(.18, .56), (.245, .50), (.30, .43), (.285, .41), (.20, .46), (.145, .50)], [circ(.215, .50, .009, 10)], s * .066, s * .071, M['alu'], bevel=.001))       # Motorhalter
        ch += [bolt((s * .071, .162, .512), 'x', s, .007, hexa=True), bolt((s * .071, .285, .425), 'x', s, .007, hexa=True)]
    ch += [vtube([S0 - SU * .125, S0 - SU * .115, S0 + SU * .028, S0 + SU * .036], [.037, .034, .034, .037], M['frame'], sides=24, n=1), vtube([(.0, .385, .862), (0, .22, .832), (0, .04, .775), (0, -.10, .69)], .0165, M['frame'], sides=10, n=3)]
    ch += [vtube([(-.108, .06, .668), (.108, .06, .668)], .012, M['frame'], sides=10, n=1), vtube([(-.092, -.172, .47), (.092, -.172, .47)], .018, M['frame'], sides=10, n=1), vtube([(-.085, -.10, .205), (.085, -.10, .205)], .011, M['frame'], sides=10, n=1)]
    # ================= Motor
    engine4(ch, c, M)
    lean = math.radians(16 if two else 12); up = Vector((0, math.sin(lean), math.cos(lean))); fw = Vector((0, math.cos(lean), -math.sin(lean))); cb = Vector((0, .080, .455)); deg = -math.degrees(lean)
    at = lambda x, f, u: tuple(cb + Vector((x, 0, 0)) + fw * f + up * u)
    def slab(u0, u1, hw, hd, m, bev=.010, pw=5, f=0): return boxloft([(0, *at(0, f, u)[1:], hw * 2 * q, hd * 2 * q) for u, q in ((u0, .965), (u0 + .004, 1), (u1 - .004, 1), (u1, .965))], M[m], n=1, power=pw, sides=24)
    if two:
        ch += [slab(0, .010, .062, .066, 'engine'), slab(.010, .105, .054, .058, 'engine', pw=4), slab(.105, .112, .060, .063, 'engine'), slab(.112, .146, .057, .060, 'case', pw=4)]
        ch += [lathe([(0, .156), (.018, .154), (.040, .148), (.048, .140)], (0, 0, 0), M['case'], axis='z', steps=24)]; o = ch[-1]; o.data.transform(Matrix.Translation(cb) @ Matrix.Rotation(-lean, 4, 'X'))
        for i in range(6): a = i * math.pi / 3 + .5; q = bolt((.044 * math.cos(a), .046 * math.sin(a), .146), 'z', 1, .0065, hexa=True); q.data.transform(Matrix.Translation(cb) @ Matrix.Rotation(-lean, 4, 'X')); ch.append(q)
        ch += [vtube([at(0, 0, .15), at(0, 0, .172)], .0085, M['alu'], n=1), vtube([at(0, 0, .165), at(0, 0, .198), at(0, -.016, .212), at(0, -.05, .208)], [.011, .012, .011, .006], M['black'], n=3), cable([at(0, -.05, .208), (.02, -.02, .72), (.04, .08, .80)], .0035)]
        ch.append(box(at(0, .062, .055), (.072, .022, .062), M['cover'], rot=(deg, 0, 0), bevel=.006)); ch += [bolt(at(s * .028, .073, .055 + t * .022), 'y', 1, .005) for s in (1, -1) for t in (1, -1)]                     # Auslasssteuerung
        ch.append(box(at(0, -.066, .040), (.084, .032, .056), M['engine'], rot=(deg - 12, 0, 0), bevel=.006)); ch.append(vtube([at(0, -.08, .046), at(0, -.115, .066)], .023, M['hose'], sides=16, n=1))
        cp = Vector(at(0, -.145, .082)); ch += [box(cp, (.052, .064, .056), M['alu'], rot=(deg - 14, 0, 0), bevel=.010), box(cp + Vector((0, 0, .046)), (.040, .042, .046), M['alu'], bevel=.008), box(cp + Vector((0, .004, -.050)), (.044, .052, .046), M['alu'], bevel=.012), lathe([(0, .078), (.018, .078), (.021, .072), (.021, .062)], cp, M['black'], axis='z', steps=14), vtube([cp + Vector((0, -.028, .006)), cp + Vector((0, -.062, .020))], [.028, .034], M['hose'], sides=16, n=1), bolt(cp + Vector((.026, .01, .0)), 'x', 1, .006), bolt(cp + Vector((.026, -.015, -.012)), 'x', 1, .005), cable([tuple(cp + Vector((0, 0, .078))), (.02, -.02, .76), (.04, .16, .86)])]
        hd = .146
    else:
        ch += [slab(0, .008, .060, .066, 'engine'), slab(.008, .072, .054, .060, 'engine', pw=5), slab(.072, .078, .060, .066, 'engine'), slab(.078, .142, .062, .064, 'engine', pw=6), slab(.142, .147, .066, .068, 'engine', pw=6), slab(.147, .182, .062, .062, 'cover', pw=5)]
        for i in range(3):
            for s in (1, -1): ch.append(box(at(s * .054, 0, .022 + i * .018), (.010, .096, .004), M['engine'], rot=(deg, 0, 0), bevel=.0012, seg=1))
        ch += [bolt(at(s * .046, f, .181), 'z', 1, .0055) for s in (1, -1) for f in (-.042, .042)]; ch += [vtube([at(0, 0, .18), at(0, 0, .205)], [.016, .018], M['black'], n=1, sides=14), box(at(0, -.012, .209), (.030, .048, .016), M['black'], rot=(deg, 0, 0), bevel=.005), cable([at(0, -.03, .21), (.03, -.02, .76), (.05, .08, .80)], .004)]
        ch.append(lathe([(0, .078), (.024, .077), (.030, .070), (.031, .058)], at(0, -.005, .115), M['cover'], steps=22, sharp=28)); ch += [bolt((.074, at(0, -.005 + .022 * math.cos(a), .115 + .022 * math.sin(a))[1], at(0, -.005 + .022 * math.cos(a), .115 + .022 * math.sin(a))[2]), 'x', 1, .0042) for a in (0, 2.1, 4.2)]
        tb = Vector(at(0, -.075, .118)); ch += [vtube([at(0, -.06, .112), tuple(tb)], .027, M['hose'], sides=16, n=1), vtube([tuple(tb), tuple(tb + Vector((0, -.052, .022)))], [.030, .030], M['alu'], sides=18, n=1), lathe([(0, .052), (.020, .052), (.022, .046), (.022, .026)], tb + Vector((0, -.026, .011)), M['black'], steps=16), vtube([tuple(tb + Vector((0, -.050, .021))), (0, -.135, .625)], [.032, .037], M['hose'], sides=16, n=1), vtube([tuple(tb + Vector((0, -.02, .03))), tuple(tb + Vector((0, -.012, .062)))], [.009, .007], M['black'], n=1), cable([tuple(tb + Vector((.045, -.03, .02))), (.06, .0, .74), (.05, .18, .86)])]
        hd = .142
    ch.append(box((0, -.225, .655), (.152, .165, .175), M['black'], rot=(12, 0, 0), bevel=.022)); ch.append(box((0, -.13, .60), (.07, .06, .06), M['hose'], rot=(25, 0, 0), bevel=.015))
    # ================= Kuehler mit Lamellen, Schlaeuche
    for s in (1, -1):
        R_ = Matrix.Translation((s * .108, .325, .688)) @ Matrix.Rotation(math.radians(-14), 4, 'X') @ Matrix.Rotation(s * math.radians(-9), 4, 'Z')
        def rb(cn, sz, m, bev=.003): q = box(cn, sz, M[m], bevel=bev, seg=1); q.data.transform(R_); return q
        ch += [rb((0, 0, .106), (.106, .036, .030), 'alu', .006), rb((0, 0, -.106), (.106, .036, .030), 'alu', .006), rb((0, 0, 0), (.096, .020, .19), 'dark', 0)] + [rb((q * .050, 0, 0), (.006, .034, .19), 'alu', .001) for q in (1, -1)]
        ch += [rb((0, .0115, -.090 + i * .0060), (.094, .003, .0016), 'alu', 0) for i in range(31)]
        for i in range(8): q = box((0, .030, -.085 + i * .024), (.104, .020, .0035), M['black'], rot=(-32, 0, 0), bevel=0); q.data.transform(R_); ch.append(q)
        ch += [rb((q * .051, .028, 0), (.006, .022, .20), 'black', .002) for q in (1, -1)]
        ch += hose([(s * .098, .300, .585), (s * .090, .262, .535), (s * .075 if s < 0 else .104, .222, .44), (s * .070 if s < 0 else .118, .180, .305)], .0105)
    ch += hose([at(.02, .055, hd - .02), (.045, .235, .66), (.085, .285, .755)], .0115); ch += hose([(-.085, .295, .782), (0, .275, .79), (.085, .295, .782)], .0095); ch.append(lathe([(0, .030), (.016, .030), (.018, .026), (.018, .010), (.022, .008), (.022, 0)], (.108, .292, .792), M['alu'], axis='z', steps=14, sharp=28))
    if c.get('pro'):
        for s in (1, -1):
            R_ = Matrix.Translation((s * .108, .325, .688)) @ Matrix.Rotation(math.radians(-14), 4, 'X') @ Matrix.Rotation(s * math.radians(-9), 4, 'Z')
            for pts in ([(s * .058, -.02, .112), (s * .062, .030, .108), (s * .062, .034, 0), (s * .062, .030, -.108), (s * .058, -.02, -.112)],): q = vtube(pts, .0048, M['anod'], sides=8, n=3); q.data.transform(R_); ch.append(q)
            ch.append(patch([[(s * .118, -.06, .60), (s * .124, -.085, .565), (s * .116, -.115, .545)], [(s * .112, -.115, .52), (s * .122, -.145, .50), (s * .112, -.175, .49)], [(s * .104, -.15, .42), (s * .114, -.172, .415), (s * .104, -.197, .41)]], M['carbon'], nu=5, nv=4, thick=.0025))
            ch.append(vtube([(s * .092, .30, .33), (s * .128, .27, .26), (s * .134, .10, .235), (s * .112, -.08, .215)], .0075, M['anod'], sides=10, n=4))
        ch += [plate(smoothpoly([(.12, .40), (.19, .365), (.175, .29), (.10, .262), (.02, .285), (.01, .36)], 3), [], .118, .1205, M['carbon'], bevel=.001), cable([(.10, .06, .72), (.085, -.02, .66), (.05, -.06, .60)], .0042, 'braid'), box((.088, .0, .675), (.018, .030, .020), M['accp'], bevel=.004)]
    # ================= Auspuff: S = Serie, A = DONNER, B = KRACHER, jeweils Kruemmer (h) und Endschalldaempfer (e) als eigenes Teil
    EX = {n: [] for n in ('hS', 'hA', 'hB', 'eS', 'eA', 'eB')}; sq = 1 if two else .84; V_ = Vector; bend = lambda q, r, l, m, sd=28: vtube([q[0] - q[1] * l, q[0] + q[1] * l], r, m, sides=sd, n=1, cap=False)
    def nodes(pts, k0=4): P = catmull(pts, k0); return [(V_(P[i][:3]), (V_(P[i + 1][:3]) - V_(P[i - 1][:3])).normalized(), P[i][3]) for i in range(1, len(P) - 1)]
    if two:
        pts = [at(0, .060, .052), (.010, .235, .478), (.045, .318, .415), (.108, .345, .315), (.155, .255, .248), (.163, .10, .262), (.160, -.03, .365), (.148, -.135, .505), (.137, -.215, .605), (.134, -.285, .672)]
        for v, m, f in (('S', 'pipeS', .92), ('A', 'pipe', 1), ('B', 'pipeB', 1.035)):
            rs = [.021, .025, .036, .054, .063, .064, .050, .033, .021, .0145]; rs = [r * (f if 1 < i < 8 else 1) for i, r in enumerate(rs)]; EX['h' + v].append(vtube(pts, rs, M[m], sides=28, n=7)); nd = nodes([(*p_, r) for p_, r in zip(pts[1:9], rs[1:9])])
            if v != 'S':
                for i, q in enumerate(nd):
                    if i % (2 if v == 'A' else 3) == 1: EX['h' + v].append(bend(q, q[2] + .0016, .0016, M['can' if v == 'A' else 'steel']))
        for s in (1, -1): ch.append(vtube([(s * .022, .168, .492), (s * .026, .225, .47)], .0035, M['steel'], sides=6, n=1))
        cn = [(.137, -.275, .665), (.142, -.318, .692), (.150, -.62, .806), (.150, -.650, .817)]; tip = [(.150, -.645, .815), (.150, -.690, .825)]; RR = dict(S=.034, A=.037, B=.036)
    else:
        pts = [at(.008, .062, .098), (.018, .235, .525), (.052, .282, .455), (.108, .262, .395), (.140, .155, .385), (.143, .02, .455), (.138, -.105, .560), (.143, -.215, .625), (.150, -.285, .652)]; rs = [.0195, .0205, .0205, .0205, .021, .0215, .0225, .0235, .0245]
        for v, m, f in (('S', 'pipeS', .90), ('A', 'pipe', 1), ('B', 'pipeB', 1.06)): EX['h' + v].append(vtube(pts, [r * f for r in rs], M[m], sides=22, n=7))
        for i, q in enumerate(nodes([(*p_, r) for p_, r in zip(pts[1:8], rs[1:8])])):
            if i % 2 == 0: EX['hA'].append(bend(q, q[2] + .0013, .0013, M['can'], 22))
        EX['hA'].append(vtube([(.1425, .085, .418), (.1440, .055, .435), (.1445, .015, .458), (.1435, -.012, .478)], [.022, .034, .034, .022], M['pipe'], sides=22, n=4))
        for y0 in (.100, .020): # zwei schlanke Kammern hintereinander
            q0, q1, q2, q3 = [V_((.1412, y, .455 + (.02 - y) * .52)) for y in (y0 + .032, y0 + .016, y0 - .016, y0 - .032)]; EX['hB'].append(vtube([tuple(q0), tuple(q1), tuple(q2), tuple(q3)], [.0225, .029, .029, .0225], M['pipeB'], sides=22, n=3))
        ch += [vtube([at(.008, .060, .098), at(.008, .070, .094)], .029, M['steel'], sides=16, n=1), vtube([(.142, -.118, .568), (.143, -.150, .588)], .0268, M['steel'], sides=18, n=1), bolt((.172, -.134, .578), 'x', 1, .006)]
        for v in 'SAB': EX['h' + v].append(patch([[(.120, .10, .435), (.164, .10, .415), (.172, .10, .375)], [(.118, -.02, .505), (.177, -.02, .480), (.182, -.02, .435)], [(.116, -.11, .578), (.168, -.11, .552), (.172, -.11, .510)]], M['black' if v == 'S' else 'carbon'], nu=4, nv=4, thick=.003))
        for s in (1, -1): EX['hA'].append(vtube([(.020 + s * .018, .205, .548), (.024 + s * .020, .232, .528)], .0030, M['steel'], sides=6, n=1))
        if c.get('pro'): cn = [(.152, -.275, .652), (.166, -.330, .676), (.182, -.655, .794), (.182, -.700, .810)]; tip = [(.182, -.690, .806), (.182, -.728, .820)]; RR = dict(S=.053, A=.058, B=.056)
        else: cn = [(.150, -.275, .650), (.160, -.322, .672), (.172, -.60, .772), (.172, -.640, .786)]; tip = [(.172, -.632, .783), (.172, -.672, .796)]; RR = dict(S=.048, A=.053, B=.051)
    for v, m, cap_, tr in (('S', 'canS', 'black', .0115 if two else .0135), ('A', 'canpro', 'carbon', .0155 if two else .0275 if c.get('pro') else .0245), ('B', 'canB', 'capB', .0150 if two else .0265 if c.get('pro') else .0235)):
        o = EX['e' + v]; R_ = RR[v]; c1, c2, c3 = V_(cn[1]), V_(cn[2]), V_(cn[3]); d = (c2 - c1).normalized(); body_ = [cn[0]] + [tuple(c1.lerp(c2, i / 6)) for i in range(7)]; rr0 = .018 if two else .027
        if v == 'B': # kantiges Profil, hinten schraeg abgeschnitten
            o.append(vtube([cn[0], tuple(c1), tuple(c1 + d * .014)], [rr0, R_ * .80, R_ * .98], M['capB'], sides=28, n=1, squash=sq)); o.append(vtube(body_[1:], [R_] * 7, M[m], sides=6, n=1, squash=sq))
            for t in (.035, .965): q = c1.lerp(c2, t); o.append(vtube([q - d * .009, q + d * .009], R_ + .0022, M['capB'], sides=6, n=1, squash=sq, cap=False))
            o.append(vtube([tuple(c2), tuple(c3 + d * .010)], [R_ + .0015, tr + .011], M['capB'], sides=6, n=1, squash=sq)); o.append(vtube([tuple(c3 + d * .0105), tuple(c3 + d * .018)], tr + .0045, M['accp'], sides=24, n=1, cap=False))
        else:
            o.append(vtube(body_, [rr0] + [R_] * 7, M[m], sides=44 if v == 'A' else 28, n=1, squash=sq))
            for t in (.02, .97): q = c1.lerp(c2, t); o.append(vtube([q - d * .006, q + d * .006], R_ + .0016, M['steel'] if two and v == 'A' else M['black'], sides=28, n=1, squash=sq, cap=False))
            o.append(vtube([tuple(c2), tuple(c3 + d * .004)], [R_ + .002, (R_ * .62 if v == 'S' else R_ * .8) + .002], M[cap_], sides=28, n=1, squash=sq))
        o.append(vtube(tip, tr, M['steel'], sides=18, n=1, cap=False)); o.append(vtube([tip[0], tuple(V_(tip[1]) - d * .004)], tr * .86, M['cable'], sides=16, n=1)); q = c1.lerp(c2, .55); o.append(vtube([q - d * .011, q + d * .011], R_ + .003, M['black'], sides=6 if v == 'B' else 28, n=1, squash=sq, cap=False))
        if v == 'A' and not two: detail.can(o, M, (cn[1], cn[2], R_, sq), tr)
    q = V_(cn[1]).lerp(V_(cn[2]), .55); ch.append(box(q + V_((-.035, 0, .050)), (.012, .03, .06), M['alu'], bevel=.003))
    # ================= Plastik und Sitz
    ch.append(patch([[(-.034, .372, .872), (-.030, .372, .905), (0, .372, .918), (.030, .372, .905), (.034, .372, .872)], [(-.092, .30, .862), (-.070, .30, .928), (0, .30, .948), (.070, .30, .928), (.092, .30, .862)], [(-.110, .19, .852), (-.078, .19, .922), (0, .19, .944), (.078, .19, .922), (.110, .19, .852)], [(-.105, .08, .828), (-.072, .08, .894), (0, .08, .912), (.072, .08, .894), (.105, .08, .828)]], M['dark'], nu=5, nv=4, cv=(1, 3)))
    ch.append(lathe([(0, .032), (.026, .032), (.031, .029), (.0325, .022), (.0325, .004), (.040, .003), (.041, -.004)], (0, .262, .946), M['black'], axis='z', steps=24, sharp=28)); ch += [lathe([(.0322, .006), (.0345, .010), (.0345, .022), (.0322, .026)], (.0 + 0, .262, .946), M['black'], axis='z', steps=12)]; ch.append(cable([(0, .262, .978), (.01, .31, .985), (.02, .36, .95)], .0035))
    seat = [[(-.074, .205, .872), (-.058, .205, .928), (-.034, .205, .947), (0, .205, .951), (.034, .205, .947), (.058, .205, .928), (.074, .205, .872)], [(-.092, .08, .828), (-.074, .08, .897), (-.046, .08, .921), (0, .08, .926), (.046, .08, .921), (.074, .08, .897), (.092, .08, .828)], [(-.118, -.10, .812), (-.104, -.10, .882), (-.070, -.10, .908), (0, -.10, .913), (.070, -.10, .908), (.104, -.10, .882), (.118, -.10, .812)],
            [(-.128, -.30, .828), (-.114, -.30, .896), (-.078, -.30, .920), (0, -.30, .925), (.078, -.30, .920), (.114, -.30, .896), (.128, -.30, .828)], [(-.108, -.50, .868), (-.094, -.50, .920), (-.062, -.50, .940), (0, -.50, .944), (.062, -.50, .940), (.094, -.50, .920), (.108, -.50, .868)], [(-.074, -.665, .908), (-.062, -.665, .940), (-.040, -.665, .953), (0, -.665, .956), (.040, -.665, .953), (.062, -.665, .940), (.074, -.665, .908)]]
    if c.get('pro'): seat = body.SEAT
    ch.append(patch(seat, M['seat'], nu=6, nv=3, thick=.006, cv=(1, 5)))
    for s, n in ((1, 'R'), (-1, 'L')):
        # Luftfuehrung innen (schwarz), darueber die lackierte Verkleidung
        if not c.get('pro'): ch.append(patch([[(s * .150, .470, .770), (s * .172, .462, .700), (s * .160, .432, .650), (s * .128, .395, .605)], [(s * .140, .360, .800), (s * .172, .350, .705), (s * .166, .325, .640), (s * .130, .300, .590)], [(s * .122, .220, .790), (s * .140, .215, .700), (s * .136, .200, .630), (s * .118, .185, .585)]], M['dark'], nu=5, nv=4, thick=.004))
        sh = [[(s * .150, .497, .828), (s * .176, .514, .790), (s * .197, .520, .742), (s * .186, .490, .688), (s * .172, .455, .648)],
              [(s * .128, .405, .884), (s * .168, .405, .832), (s * .208, .402, .762), (s * .194, .380, .682), (s * .172, .352, .612)],
              [(s * .106, .285, .922), (s * .146, .285, .862), (s * .194, .285, .778), (s * .184, .265, .694), (s * .160, .245, .624)],
              [(s * .094, .150, .910), (s * .122, .150, .858), (s * .162, .150, .790), (s * .160, .140, .730), (s * .146, .128, .682)],
              [(s * .094, .030, .872), (s * .112, .030, .840), (s * .134, .030, .795), (s * .136, .028, .764), (s * .130, .025, .738)]]
        if c.get('pro'): sh = body.shroud(s); ch += [patch(sh, M['shroud' + n], nu=3, nv=3, thick=.0045, fu=s > 0, cu=body.A1, cv=body.A1, rim=.0014), patch(body.blade(s), M['accp'], nu=3, nv=3, thick=.004, cu=body.A1, cv=(1,), rim=.0012)]
        else: ch.append(patch(sh, M['shroud' + n], nu=7, nv=4, thick=.0045, fu=s > 0, cv=(2,), rim=.0014))
        for y, z, x in () if c.get('pro') else ((.120, .838, .134), (.372, .660, .196)): ch.append(bolt((s * x, y, z), 'x', s, .0075))
        wd = .020 if s > 0 else 0
        sd = [[(s * .122, .010, .842), (s * .134, .0, .795), (s * .138, -.016, .748), (s * .128, -.045, .688)], [(s * .128, -.14, .822), (s * .150, -.15, .782), (s * (.158 + wd * .5), -.165, .728), (s * (.146 + wd * .4), -.185, .672)], [(s * .135, -.30, .838), (s * (.160 + wd), -.31, .806), (s * (.168 + wd * 2.0), -.325, .758), (s * (.154 + wd * 1.9), -.335, .712)],
              [(s * .126, -.46, .868), (s * (.150 + wd), -.465, .846), (s * (.157 + wd * 2.0), -.47, .812), (s * (.146 + wd * 1.9), -.472, .782)], [(s * .086, -.655, .914), (s * .100, -.655, .903), (s * .102, -.650, .888), (s * .094, -.645, .876)]]
        if c.get('pro'): ch.append(patch(body.side(s, wd), M['side' + n], nu=3, nv=3, thick=.004, fu=s > 0, cu=body.A1, cv=(1, 2), rim=.0014))
        else: ch.append(patch(sd, M['side' + n], nu=6, nv=4, thick=.004, fu=s > 0, cv=(1,), rim=.0014)); ch += [bolt((s * .137, -.03, .775), 'x', s, .0075), bolt((s * (.163 + wd * 1.4), -.40, .83), 'x', s, .0075)]
        # Fussraste mit Zacken
        fp = Matrix.Translation((s * .150, -.105, .362)); ot = [(-.034, -.026), (.030, -.026), (.040, -.014), (.040, .014), (.030, .026), (-.034, .026)]
        for i in range(8): q = box((-.030 + i * .0094, -.0245 + 0, .010), (.004, .004, .008), M['steel'], bevel=0); q.data.transform(fp); ch.append(q); q = box((-.030 + i * .0094, .0245, .010), (.004, .004, .008), M['steel'], bevel=0); q.data.transform(fp); ch.append(q)
        q = plate(ot, [[(-.028, -.019), (.028, -.019), (.034, -.010), (.034, .010), (.028, .019), (-.028, .019)]], -.008, .008, M['steel'], bevel=.001, axis='z'); q.data.transform(fp); ch.append(q); q = box((0, 0, 0), (.068, .006, .012), M['steel'], bevel=.001); q.data.transform(fp); ch.append(q); ch.append(box((s * .106, -.112, .358), (.030, .040, .042), M['alu'], bevel=.006)); ch.append(bolt((s * .112, -.105, .385), 'z', 1, .006))
    # Heck
    if c.get('pro'): ch += body.tail(M)
    else:
        ch.append(patch([[(-.094, -.50, .876), (-.076, -.50, .905), (-.030, -.50, .918), (0, -.50, .914), (.030, -.50, .918), (.076, -.50, .905), (.094, -.50, .876)], [(-.090, -.68, .915), (-.070, -.68, .945), (-.028, -.68, .957), (0, -.68, .952), (.028, -.68, .957), (.070, -.68, .945), (.090, -.68, .915)], [(-.072, -.84, .950), (-.056, -.84, .975), (-.024, -.84, .986), (0, -.84, .982), (.024, -.84, .986), (.056, -.84, .975), (.072, -.84, .950)], [(-.040, -.945, .975), (-.032, -.95, .990), (-.016, -.955, .997), (0, -.957, .995), (.016, -.955, .997), (.032, -.95, .990), (.040, -.945, .975)]], M['main'], nu=6, nv=3, thick=.004, cv=(1, 2, 4, 5)))
        ch.append(patch([[(-.080, -.46, .845), (0, -.46, .852), (.080, -.46, .845)], [(-.076, -.66, .895), (0, -.66, .902), (.076, -.66, .895)], [(-.050, -.90, .952), (0, -.90, .956), (.050, -.90, .952)]], M['black'], nu=4, nv=4, thick=.003))
        ch += [box((0, -.948, .966), (.060, .018, .016), M['red'], bevel=.005), box((0, -.940, .966), (.068, .016, .022), M['black'], bevel=.005), boxloft([(0, -.86, .945, .050, .016), (0, -.925, .885, .044, .012), (0, -.975, .790, .050, .008)], M['black'], n=3)]
    ch.append(patch([[(-.10, -.985, .858), (-.10, -1.005, .796)], [(.10, -.985, .858), (.10, -1.005, .796)]], M['plate'], nu=3, nv=2, thick=0)); ch.append(box((0, -.991, .827), (.206, .004, .070), M['black'], rot=(-18, 0, 0), bevel=.0015)); ch += [bolt((x, -.998, .830), 'y', -1, .005) for x in (-.07, .07)]; ch.append(box((0, -.972, .868), (.05, .022, .012), M['black'], bevel=.004))
    for s in (1, -1): ch += [vtube([(s * .022, -.945, .885), (s * .075, -.958, .888)], .0055, M['black'], sides=8, n=1), box((s * .096, -.958, .889), (.046, .020, .017), M['black'], bevel=.006), box((s * .096, -.9685, .889), (.038, .004, .010), M['amber'], bevel=.0015), box((s * .096, -.947, .889), (.038, .004, .010), M['red'], bevel=.0015)]
    ch.append(patch([[(-.104, .285, .262), (-.078, .31, .212), (0, .318, .198), (.078, .31, .212), (.104, .285, .262)], [(-.110, .10, .205), (-.076, .10, .182), (0, .10, .174), (.076, .10, .182), (.110, .10, .205)], [(-.106, -.11, .218), (-.076, -.11, .194), (0, -.11, .186), (.076, -.11, .194), (.106, -.11, .218)]], M['black'], nu=5, nv=4, thick=.004, cv=(1, 3)))
    # Hebel
    ch += [boxloft([(-.112, -.085, .385, .010, .014), (-.126, .0, .372, .010, .012), (-.130, .082, .392, .010, .012)], M['alu'], n=3, power=3), vtube([(-.126, .082, .392), (-.172, .086, .394)], .0075, M['rubber'], sides=10, n=1), lathe([(0, -.120), (.012, -.120), (.012, -.104), (0, -.104)], (0, -.085, .385), M['steel'], steps=12)]
    ch += [boxloft([(.112, -.135, .325, .010, .016), (.130, -.03, .292, .010, .013), (.136, .080, .318, .010, .012)], M['alu'], n=3, power=3), box((.152, .088, .324), (.040, .030, .008), M['steel'], bevel=.002), box((.112, -.175, .430), (.024, .022, .075), M['alu'], bevel=.006), box((.112, -.178, .488), (.026, .028, .030), M['res'], bevel=.006), cable([(.112, -.18, .40), (.118, -.23, .385), (.112, -.30, .43)], .0038)]
    ch += [vtube([(-.112, -.135, .30), (-.130, -.28, .335), (-.134, -.40, .372)], [.010, .0095, .009], M['alu'], sides=10, n=3), box((-.134, -.412, .372), (.030, .034, .012), M['steel'], rot=(20, 0, 0), bevel=.004)]
    # Federbein
    ch += [vtube([(0, -.165, .715), (0, -.180, .600)], .0245, M['alu'], sides=20, n=1), vtube([(0, -.18, .60), (0, -.205, .395)], .0085, M['chrome'], sides=12, n=1), vtube([(0, -.203, .425), (0, -.205, .395)], .026, M['anod'], sides=18, n=1), vtube([(0, -.168, .690), (0, -.1695, .678)], .041, M['anod'], sides=22, n=1), vtube([(0, -.202, .436), (0, -.2035, .426)], .041, M['anod'], sides=22, n=1), vtube([(.052, -.125, .735), (.052, -.215, .700)], .020, M['anod'], sides=16, n=1)]
    hel = [(.0335 * math.cos(i / 16 * 2 * math.pi), -.170 - .032 * i / 112 + .0335 * math.sin(i / 16 * 2 * math.pi), .676 - .238 * i / 112) for i in range(113)]; ch.append(vtube(hel, .0058, M['spring'], sides=8, n=1))
    ch += [cable([(.03, .36, .93), (.06, .30, .90), (.05, .10, .80), (.03, -.04, .74)], .006), cable([(-.03, .36, .92), (-.062, .28, .86), (-.085, .16, .62), (-.095, .10, .47)], .004)]
    if c.get('pro'): detail.chassis(ch, M, [[(abs(p[0]), p[1], p[2]) for p in r] for r in sh], seat, None, at)
    che = group('chassis', (0, 0, .45), ch, root)
    for n_, o_ in EX.items(): group(n_, (0, 0, .45), o_, che)
    # ================= Schwinge
    sw = []
    for s in (1, -1):
        sw.append(boxloft([(s * .088, -.150, .418, .030, .050), (s * .094, -.215, .418, .032, .070), (s * .102, -.34, .402, .030, .074), (s * .106, -.52, .356, .026, .056), (s * .106, -.69, .314, .024, .044), (s * .106, -.765, .303, .022, .044)], M['alu'], n=4, power=6, sides=20))
        sw.append(plate([(-.80, .283), (-.67, .290), (-.655, .305), (-.67, .322), (-.80, .328)], [], s * .112, s * .1195, M['anod'], bevel=.002)); sw.append(lathe([(0, s * .136), (.0125, s * .136), (.014, s * .132), (.014, s * .122), (.019, s * .1215), (.019, s * .118)], (0, *RA), M['steel'], steps=6)); sw.append(vtube([(s * .106, -.77, .303), (s * .106, -.805, .302)], .0045, M['steel'], sides=8, n=1))
    sw += [boxloft([(-.104, -.315, .406, .06, .062), (0, -.300, .410, .06, .058), (.104, -.315, .406, .06, .062)], M['alu'], n=3, power=5) if False else vtube([(-.100, -.318, .408), (0, -.305, .413), (.100, -.318, .408)], .031, M['alu'], sides=14, n=3), lathe([(.0, -.122), (.024, -.122), (.026, -.118), (.026, .118), (.024, .122), (0, .122)], (0, -.17, .415), M['alu'], steps=20)]
    # Bremszange hinten mit Schlauch
    sw += [plate(smoothpoly([(-.575, .392), (-.575, .430), (-.615, .448), (-.665, .440), (-.68, .41), (-.64, .392)], 3), [], .066, .094, M['anod'], bevel=.006), plate([(-.70, .33), (-.60, .375), (-.585, .395), (-.64, .41), (-.72, .345)], [], .090, .096, M['alu'], bevel=.002), bolt((.094, -.60, .422), 'x', 1, .0065), bolt((.094, -.650, .420), 'x', 1, .0065), cable([(.085, -.578, .432), (.112, -.50, .40), (.122, -.36, .44), (.114, -.26, .44), (.112, -.18, .42)], .0042)]
    sw += [chain(), plate([(-.50, .258), (-.585, .232), (-.595, .200), (-.575, .192), (-.49, .222), (-.485, .25)], [], -.080, -.050, M['black'], bevel=.003), box((-.068, -.21, .452), (.034, .09, .008), M['black'], rot=(6, 0, 0), bevel=.002)]
    if c.get('pro'): detail.swing(sw, M)
    swe = group('swing', (0, -.17, .415), sw, root); group('wheelR', (0, *RA), wheel(c, RA, False), swe)
    # ================= Lenkung
    st = []; d26 = math.degrees(RAKE)
    def rotp(o): o.data.transform(Matrix.Translation(S0) @ Matrix.Rotation(RAKE, 4, 'X')); return o           # lokale Gabelkoordinaten (x, f, u)
    for s in (1, -1):
        st += [vtube([sp(s * .098, .088, FO), sp(s * .098, .080, FO), sp(s * .098, -.15, FO), sp(s * .098, -.30, FO), sp(s * .098, -.318, FO)], [.0255, .0275, .0275, .0295, .0295], M['fork'], sides=26, n=1), vtube([sp(s * .098, -.316, FO), sp(s * .098, -.328, FO)], .0272, M['black'], sides=22, n=1), vtube([sp(s * .098, .086, FO), sp(s * .098, .098, FO)], [.021, .019], M['anod'], sides=6, n=1), vtube([sp(s * .098, .096, FO), sp(s * .098, .103, FO)], .008, M['red' if s > 0 else 'chrome'], sides=12, n=1)]
    def clamp(u, th, fy):
        ot = [(-.126, fy - .020), (-.126, fy + .022), (-.112, fy + .038), (-.084, fy + .038), (-.060, fy + .020), (.060, fy + .020), (.084, fy + .038), (.112, fy + .038), (.126, fy + .022), (.126, fy - .020), (.104, fy - .036), (.034, -.034), (-.034, -.034), (-.104, fy - .036)]
        return rotp(plate(ot, [smoothpoly([(q * .040, -.004), (q * .062, .0), (q * .062, .022), (q * .040, .026)], 2) for q in (1, -1)], u - th / 2, u + th / 2, M['anod'], bevel=.0035, axis='z', res=2))
    st += [clamp(.048, .024, FO), clamp(-.130, .036, FO), vtube([sp(0, .05, 0), sp(0, .075, 0)], [.019, .017], M['steel'], sides=6, n=1), vtube([sp(0, -.13, 0), sp(0, .05, 0)], .016, M['steel'], sides=12, n=1)]
    for s in (1, -1):
        for u in (.048, -.122, -.138): q = bolt((s * .127, FO + .006, u), 'x', s, .0055); st.append(rotp(q))
        st += [rotp(boxloft([(s * .048, -.012, .058, .034, .036), (s * .048, -.012, .100, .030, .034)], M['anod'], n=1)), box((s * .048, .392, 1.050), (.030, .046, .040), M['anod'], rot=(12, 0, 0), bevel=.005), bolt((s * .048, .407, 1.069), 'z', 1, .005), bolt((s * .048, .377, 1.071), 'z', 1, .005)]
    bar = [(-.405, .2735, 1.1305), (-.265, .310, 1.126), (-.175, .358, 1.092), (-.11, .390, 1.056), (0, .392, 1.050), (.11, .390, 1.056), (.175, .358, 1.092), (.265, .310, 1.126), (.405, .2735, 1.1305)]
    st.append(vtube(bar, [.011, .011, .0135, .0145, .0145, .0145, .0135, .011, .011], M['anod'] if k == 'krampus' else M['alu'], sides=16, n=5)); pd = vtube([(-.078, .388, 1.098), (-.074, .388, 1.098), (.074, .388, 1.098), (.078, .388, 1.098)], [.020, .026, .026, .020], M['black'], sides=18, n=1, squash=.9); st += [pd, patch([[(.066, .356, 1.1175), (.066, .3585, 1.1010), (.066, .3645, 1.088)], [(-.066, .356, 1.1175), (-.066, .3585, 1.1010), (-.066, .3645, 1.088)]], M['pad'], nu=3, nv=3, thick=.0006, fu=True)]
    for s in (1, -1):
        g0, g1 = Vector((s * .282, .3055, 1.1267)), Vector((s * .402, .2745, 1.1303)); dr = (g1 - g0).normalized(); rs = []; ps = []
        for i in range(22): t = i / 21; ps.append(tuple(g0.lerp(g1, t))); rs.append(.0162 + (.0014 if i % 2 else 0) + (.006 if i == 0 else 0))
        st += [vtube(ps, rs, M['rubber'], sides=16, n=1), vtube([g1, g1 + dr * .004, g1 + dr * .016, g1 + dr * .020], [.015, .0175, .0175, .013], M['anod'], sides=16, n=1)]
        h0 = Vector((s * .238, .3215, 1.1185)); st += [box(h0 + Vector((0, .006, 0)), (.030, .038, .034), M['alu'], rot=(0, 0, s * 20), bevel=.006), boxloft([(s * .236, .352, 1.117, .016, .016), (s * .262, .372, 1.114, .014, .018), (s * .320, .366, 1.111, .012, .013), (s * .385, .342, 1.111, .012, .011), (s * .412, .326, 1.112, .014, .014)], M['steel'], n=4, power=2.6) if False else vtube([(s * .236, .350, 1.117), (s * .262, .373, 1.113), (s * .320, .367, 1.110), (s * .385, .343, 1.111), (s * .412, .330, 1.114)], [.0085, .0085, .0060, .0055, .0075], M['alu'], sides=10, n=4, squash=.8), bolt((s * .250, .350, 1.130), 'z', 1, .006), box((s * .205, .338, 1.108), (.026, .036, .034), M['black'], rot=(0, 0, s * 28), bevel=.006)]
        # Handschuetzer: Buegelform mit Sicke
        if not c.get('pro'): st.append(patch([[(s * .236, .398, 1.142), (s * .240, .412, 1.118), (s * .238, .408, 1.094), (s * .244, .394, 1.076)], [(s * .300, .416, 1.160), (s * .306, .434, 1.126), (s * .304, .430, 1.094), (s * .306, .410, 1.062)], [(s * .370, .398, 1.162), (s * .380, .415, 1.126), (s * .378, .410, 1.092), (s * .372, .390, 1.064)], [(s * .418, .348, 1.150), (s * .428, .358, 1.122), (s * .427, .354, 1.096), (s * .418, .340, 1.078)], [(s * .434, .300, 1.140), (s * .440, .302, 1.122), (s * .439, .300, 1.104), (s * .434, .296, 1.092)]], M['main'], nu=4, nv=3, thick=.0035, cv=(1, 2))); st += [] if c.get('pro') else [vtube([(s * .236, .400, 1.106), (s * .205, .392, 1.092), (s * .165, .372, 1.092)], .0075, M['black'], sides=8, n=3), bolt((s * .262, .425, 1.108), 'y', 1, .007)]
    st += [box((.262, .352, 1.142), (.034, .036, .030), M['res'], rot=(0, 0, 18), bevel=.006), box((.262, .352, 1.159), (.037, .039, .007), M['black'], rot=(0, 0, 18), bevel=.0025), cable([(.232, .352, 1.112), (.17, .46, 1.06), (.06, .50, .98), (-.07, .47, .90), (-.118, .46, .82)], .0042), cable([(-.236, .345, 1.112), (-.16, .45, 1.08), (-.06, .45, .99), (-.03, .38, .93)], .0036), cable([(.222, .335, 1.108), (.15, .44, 1.09), (.06, .44, 1.0), (.04, .38, .94)], .0036), cable([(.216, .335, 1.100), (.14, .43, 1.07), (.05, .43, .99), (.03, .38, .93)], .0036)]
    if c.get('pro'): # Spiegel unter den Lenkerenden, Lenkungsdaempfer, Stahlflex
        for s in (1, -1):
            e = Vector((s * .414, .272, 1.1308)); st += [vtube([e - Vector((s * .004, 0, 0)), e + Vector((s * .016, -.004, 0))], .0178, M['anod'], sides=20, n=1), lathe([(0, s * .0175), (.006, s * .0175), (.0065, s * .016), (.013, s * .016), (.015, s * .012)], e, M['steel'], steps=16)]
            k0 = e + Vector((s * .006, .002, -.014)); k1 = Vector((s * .424, .262, 1.066)); ct = Vector((s * .398, .250, 1.030)); st += [boxloft([(*k0, .016, .012), (s * .430, .268, 1.094, .012, .009), (*k1, .013, .010), (s * .412, .254, 1.046, .014, .012)], M['anod'], n=4, power=2.6), bolt(k0 + Vector((s * .008, 0, 0)), 'x', s, .0055), vtube([ct + Vector((s * .012, .012, .012)), ct + Vector((0, .006, .002))], .0085, M['black'], sides=12, n=1)]
            tl = Matrix.Translation(ct) @ Matrix.Rotation(math.radians(-s * 9), 4, 'Z') @ Matrix.Rotation(math.radians(14), 4, 'X'); ol = [(.066 * math.copysign(abs(math.cos(a)) ** .80, math.cos(a)) + (-s) * .010 * math.sin(a), .036 * math.copysign(abs(math.sin(a)) ** .86, math.sin(a))) for a in (2 * math.pi * i / 44 for i in range(44))]
            for o in (plate(ol, [], -.0065, .0085, M['anod'], bevel=.0045, axis='y', res=2), plate([(x * .93, z * .90) for x, z in ol], [], -.0078, -.0060, M['mirror'], bevel=.0004, axis='y', res=0), plate([(x * .97, z * .955) for x, z in ol], [[(x * .925, z * .89) for x, z in ol]], -.0084, -.0060, M['black'], bevel=.0006, axis='y', res=0)): o.data.transform(tl); st.append(o)
        st += [vtube([sp(-.034, .088, .012), sp(.030, .088, .012)], .0135, M['accp'], sides=20, n=1), vtube([sp(.030, .088, .012), sp(.052, .088, .012)], .0050, M['chrome'], sides=10, n=1), vtube([sp(-.040, .088, .012), sp(-.034, .088, .012)], .0150, M['black'], sides=20, n=1), rotp(box((0, .012, .074), (.030, .034, .016), M['anod'], bevel=.003)), bolt(sp(.056, .088, .012), 'x', 1, .006)]
        st += [cable([(.232, .352, 1.112), (.175, .45, 1.055), (.07, .49, .975), (-.07, .465, .895), (-.118, .455, .82)], .0048, 'braid')]
    # Maske mit LED-Scheinwerfer
    mk = [[(-.112, .492, 1.052), (-.126, .512, .985), (-.112, .534, .905), (-.066, .556, .815)], [(-.070, .540, 1.082), (-.082, .566, .990), (-.072, .590, .900), (-.046, .600, .800)], [(0, .556, 1.092), (0, .586, .992), (0, .612, .900), (0, .616, .794)], [(.070, .540, 1.082), (.082, .566, .990), (.072, .590, .900), (.046, .600, .800)], [(.112, .492, 1.052), (.126, .512, .985), (.112, .534, .905), (.066, .556, .815)]]
    if c.get('pro'): st += body.mask(M)
    else:
        st.append(patch(mk, M['mask'], nu=5, nv=5, thick=.0045, cu=(1, 3)))
        hl = lambda sc, y0: [[(-.072 * sc, .562 + y0, .955 + .030 * sc), (-.076 * sc, .572 + y0, .945), (-.052 * sc, .588 + y0, .940 - .062 * sc)], [(0, .598 + y0, .955 + .028 * sc), (0, .606 + y0, .940), (0, .616 + y0, .940 - .074 * sc)], [(.072 * sc, .562 + y0, .955 + .030 * sc), (.076 * sc, .572 + y0, .945), (.052 * sc, .588 + y0, .940 - .062 * sc)]]
        st += [patch(hl(1.14, .002), M['black'], nu=7, nv=4, thick=.012), patch(hl(.98, .009), M['smoke'], nu=7, nv=4, thick=.004)]
        for x, z, r in ((-.030, .934, .019), (.030, .934, .019)):
            y = .596 + .012; q = [lathe([(0, .010), (r * .5, .0085), (r * .86, .003), (r * .9, 0)], (x, y, z), M['lens'], axis='y', steps=18), lathe([(r * .9, 0), (r * .98, .004), (r * 1.14, .004), (r * 1.2, -.004)], (x, y, z), M['chrome'], axis='y', steps=18)]; st += q
    for s in (1, -1): st += ([] if c.get('pro') else [vtube([(s * .066, .5775, .966), (s * .034, .600, .972), (s * .006, .611, .974)], .0024, M['drl'], sides=6, n=3)]) + [vtube([(s * .120, .492, .94), (s * .155, .488, .94)], .005, M['black'], sides=8, n=1), box((s * .174, .488, .941), (.044, .020, .017), M['black'], bevel=.006), box((s * .174, .4995, .941), (.036, .004, .010), M['amber'], bevel=.0015), vtube([(s * .098, .500, .985), (s * .100, .470, .965)], .006, M['rubber'], sides=8, n=1)]
    st += [box((0, .452, 1.086), (.092, .020, .054), M['black'], rot=(-58, 0, 0), bevel=.006), patch([[(.036, .463, 1.105), (.036, .433, 1.087)], [(-.036, .463, 1.105), (-.036, .433, 1.087)]], M['dash'], nu=1, nv=1, thick=0)]
    q = st[-1][0]; q.data.flip_normals() if q.data.polygons[0].normal.z < 0 else None
    # Kotfluegel mit Sicke
    if c.get('pro'): st += body.fender(M)
    else:
        st.append(patch([[(-.046, .405, .752), (-.040, .405, .768), (-.016, .405, .777), (0, .405, .773), (.016, .405, .777), (.040, .405, .768), (.046, .405, .752)], [(-.074, .52, .742), (-.062, .52, .770), (-.024, .52, .783), (0, .52, .778), (.024, .52, .783), (.062, .52, .770), (.074, .52, .742)], [(-.080, .66, .722), (-.066, .66, .754), (-.026, .66, .768), (0, .66, .762), (.026, .66, .768), (.066, .66, .754), (.080, .66, .722)], [(-.074, .80, .692), (-.060, .80, .724), (-.024, .80, .738), (0, .80, .733), (.024, .80, .738), (.060, .80, .724), (.074, .80, .692)], [(-.046, .925, .655), (-.038, .93, .678), (-.016, .937, .688), (0, .939, .685), (.016, .937, .688), (.038, .93, .678), (.046, .925, .655)]], M['main'], nu=6, nv=3, thick=.004, cv=(1, 2, 4, 5)))
    st += [bolt((s * .030, y, z), 'z', 1, .007) for s in (1, -1) for y, z in ((.455, .776), (.500, .779))]
    if c.get('pro'): detail.steer(st, M, sp, rotp)
    ste = group('steer', S0, st, root, rot_x=RAKE)
    # ================= Gabel unten
    fl = []
    for s in (1, -1):
        fl += [vtube([sp(s * .098, -.22, FO), sp(s * .098, -.585, FO)], .0235, M['chrome'], sides=24, n=1), boxloft([sp(s * .098, -.545, FO) + (.050, .052), sp(s * .098, -.600, FO) + (.052, .056), (s * .096, FA[0] - .004, FA[1] + .028, .044, .058), (s * .094, FA[0], FA[1] - .002, .036, .052), (s * .094, FA[0] + .004, FA[1] - .026, .030, .036)], M['alu'], n=3, power=3.4, sides=20), bolt((s * .118, FA[0] + .004, FA[1] + .030), 'x', s, .0055), bolt((s * .114, FA[0] + .010, FA[1] - .018), 'x', s, .0055)]
        fl.append(patch([[sp(s * .098, -.335, FO + .052), sp(s * .124, -.335, FO + .036), sp(s * .134, -.335, FO), sp(s * .122, -.335, FO - .034)], [sp(s * .098, -.46, FO + .050), sp(s * .122, -.46, FO + .035), sp(s * .132, -.46, FO), sp(s * .120, -.46, FO - .034)], [sp(s * .100, -.600, FO + .056), sp(s * .122, -.600, FO + .040), sp(s * .130, -.600, FO), sp(s * .120, -.592, FO - .036)]], M['main'], nu=5, nv=4, thick=.0032, cv=(1,))); fl += [bolt(sp(s * .131, -.575, FO + .02), 'x', s, .006), bolt(sp(s * .131, -.575, FO - .018), 'x', s, .006)]
    ca = smoothpoly([(FA[0] - .175, FA[1] + .060), (FA[0] - .165, FA[1] + .135), (FA[0] - .128, FA[1] + .152), (FA[0] - .100, FA[1] + .118), (FA[0] - .112, FA[1] + .040), (FA[0] - .150, FA[1] + .030)], 3)
    fl += [plate(ca, [], -.108, -.050, M['anod'], bevel=.008, res=2), plate([(FA[0] - .10, FA[1] + .13), (FA[0] - .04, FA[1] + .11), (FA[0] - .035, FA[1] + .04), (FA[0] - .10, FA[1] + .05)], [], -.095, -.085, M['alu'], bevel=.002), lathe([(0, -.112), (.016, -.112), (.018, -.108), (.018, -.104)], (0, FA[0] - .140, FA[1] + .112), M['steel'], steps=16), lathe([(0, -.112), (.016, -.112), (.018, -.108), (.018, -.104)], (0, FA[0] - .136, FA[1] + .066), M['steel'], steps=16), bolt((-.106, FA[0] - .112, FA[1] + .128), 'x', -1, .006), bolt((-.106, FA[0] - .112, FA[1] + .05), 'x', -1, .006)]
    fl += [cable([sp(-.118, -.08, FO + .04), sp(-.135, -.22, FO + .04), sp(-.138, -.36, FO - .02), (-.118, FA[0] - .17, FA[1] + .20), (-.085, FA[0] - .16, FA[1] + .145)], .0042), lathe([(0, -.128), (.0135, -.128), (.0145, -.124), (.0145, .124), (.0135, .128), (0, .128)], (0, *FA), M['steel'], steps=6)]
    if c.get('pro'): detail.fork(fl, M, sp, FA)
    fle = group('fork', (0, *FA), fl, ste); group('wheelF', (0, *FA), wheel(c, FA, True), fle)
    VA = {v: [bpy.data.objects[f'{q}{v}_mesh'] for q in 'he'] for v in 'SAB'}
    for v in 'SAB':
        for w in 'SAB':
            for o in VA[w]: o.hide_render = w != v
        ob_ = VA[v] if v != 'S' else [o for o in bpy.data.objects if o.type == 'MESH' and o not in VA['A'] + VA['B']]; bake_ao(only=ob_)
    for o in VA['S'] + VA['A'] + VA['B']: o.hide_render = False
    if '--prev' in sys.argv:
        for v in 'SAB':
            for w in 'SAB':
                for o in VA[w]: o.hide_render = w != v
            preview(f'{ROOT}/shots/ex_{k}_{v}.png', (1.9, -.55, .95), (.05, -.12, .55), lens=52, size=(620, 440), samples=20)
        for o in VA['S'] + VA['A'] + VA['B']: o.hide_render = False
    root.scale = (c['s'],) * 3
    if '--prev0' in sys.argv:
        for n, cam, ta, le in (*((('a', (1.5, 1.55, 1.15), (.05, .42, .80), 62), ('b', (.95, -.75, .85), (.1, -.15, .50), 50), ('d', (-.35, -.55, 1.55), (0, .36, 1.03), 50), ('e', (-1.15, .35, .62), (-.05, .05, .45), 48)) if c.get('pro') else ()), ('r', (2.75, 1.25, 1.0), (0, .02, .56), 52), ('l', (-2.4, -1.7, 1.0), (0, 0, .56), 52), ('z', (1.15, .62, .75), (.05, .10, .50), 45)):
            if n == 'r' or c.get('pro') or k == 'krampus' and n != 'r' or k == 'lawine': preview(f'{ROOT}/shots/{k}_{n}.png', cam, ta, lens=le, size=(1200, 800), samples=48)
    export(f'{OUT}/{k}.glb', vc='ACTIVE')

if __name__ == '__main__':
    os.makedirs(ROOT + '/shots', exist_ok=True)
    brand_b()
    for k in [a for a in sys.argv[1:] if a in BIKES] or BIKES: build(k)
