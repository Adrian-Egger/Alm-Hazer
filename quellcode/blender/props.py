import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = ROOT + '/assets'
random.seed(4)

# ------------------------------------------------------------------ Umgebung
def win(x, y, z, face, M, w=1.0, h=1.25, shut=True):
    """Fenster auf Wand, face: +-x oder +-y"""
    o = []; ax, s = face
    def b(du, dn, dz, su, sn, sz, m):
        if ax == 'y': o.append(box((x + du, y + s * dn, z + dz), (su, sn, sz), m, bevel=0))
        else: o.append(box((x + s * dn, y + du, z + dz), (sn, su, sz), m, bevel=0))
    b(0, .02, 0, w + .18, .07, h + .18, M['frame']); b(0, .05, 0, w, .04, h, M['glass'])
    b(0, .075, 0, .05, .02, h, M['frame']); b(0, .075, .15, w, .02, .05, M['frame'])
    if shut:
        for q in (1, -1): b(q * (w / 2 + .33), .03, 0, .46, .06, h + .1, M['shutter'])
    return o

def roof(w, l, z, pitch, M, over=1.1, t=.22, m='tile'):
    o = []; hw = w / 2 + over; rise = math.tan(pitch) * hw; top = z + math.tan(pitch) * w / 2
    for s in (1, -1):
        L = hw / math.cos(pitch)
        c = (s * hw / 2, 0, top - rise / 2 + t / 2)
        ob = box((0, 0, 0), (L, l + 2 * over, t), M[m], bevel=0); me = ob.data; uv = me.uv_layers.new(name='UVMap'); ob['own'] = 1
        for q in me.polygons:
            for li in q.loop_indices: v = me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv = (v.y / 2.4, (-v.x * s + v.z) / 2.4)
        ob.data.transform(Matrix.Translation(c) @ Matrix.Rotation(s * pitch, 4, 'Y')); o.append(ob)
        ob = box((0, 0, 0), (L, l + 2 * over - .3, .1), M['wood2'], bevel=0)
        ob.data.transform(Matrix.Translation((c[0], 0, c[2] - t * .75)) @ Matrix.Rotation(s * pitch, 4, 'Y')); o.append(ob)
    return o, top

def gable(w, l, z0, z1, pitch, m):
    h = math.tan(pitch) * w / 2; me = bpy.data.meshes.new('g'); a, b = w / 2, l / 2
    v = [(-a, -b, z0), (a, -b, z0), (a, -b, z1), (0, -b, z1 + h), (-a, -b, z1)]; v += [(x, b, z) for x, y, z in v]
    me.from_pydata(v, [], [(0, 1, 2, 3, 4), (9, 8, 7, 6, 5), (1, 6, 7, 2), (0, 4, 9, 5), (0, 5, 6, 1)])
    return link(me, 'g', m, False)

def house(name, w, l, h1, h2, wall, shutter, sign=False):
    M = dict(MATS); M['shutter'] = mat('sh_' + shutter, shutter, 0, .7); wl = mat('wall_' + wall, wall, 0, .9); wl['tile'] = 3.0
    p = math.radians(24); o = []
    o.append(box((0, 0, -1.2), (w + .1, l + .1, 3.1), M['stone'], bevel=0))
    o.append(box((0, 0, h1 / 2), (w, l, h1), wl, bevel=0))
    o.append(gable(w + .12, l + .12, h1, h1 + h2, p, M['wood']))
    for i in range(int(l / .9)):                                      # Holzfugen
        y = -l / 2 + .45 + i * .9
        for s in (1, -1): o.append(box((s * (w / 2 + .07), y, h1 + h2 / 2), (.05, .06, h2), M['wood2'], bevel=0))
    r, top = roof(w, l, h1 + h2, p, M); o += r
    n = max(2, int(l / 3.2))
    for i in range(n):
        y = (i - (n - 1) / 2) * l / n
        for s in (1, -1):
            o += win(s * w / 2, y, h1 * .55, ('x', s), M); o += win(s * (w / 2 + .06), y, h1 + h2 * .5, ('x', s), M, h=1.05)
    for s in (1, -1):
        for x in (-w * .3, w * .3):
            o += win(x, s * l / 2, h1 * .55, ('y', s), M); o += win(x, s * (l / 2 + .06), h1 + h2 * .52, ('y', s), M, h=1.1)
    o += win(0, l / 2 + .06, h1 + h2 + .55, ('y', 1), M, w=.7, h=.7, shut=False)
    o.append(box((0, l / 2 + .03, 1.1), (1.15, .12, 2.2), M['wood2'], bevel=0)); o.append(box((0, l / 2 + .5, .06), (2, 1.1, .3), M['stone'], bevel=0))
    # Balkon mit Blumen
    z = h1 + .12
    o.append(box((0, l / 2 + .65, z), (w + .2, 1.25, .14), M['wood2'], bevel=0))
    o.append(box((0, l / 2 + 1.24, z + .95), (w + .2, .09, .1), M['wood2'], bevel=0))
    for i in range(int(w / .34)):
        o.append(box((-w / 2 + .2 + i * .34, l / 2 + 1.24, z + .5), (.2, .04, .86), M['wood'], bevel=0))
    for i in range(int(w / 1.5)):
        x = -w / 2 + 1 + i * 1.5
        o.append(box((x, l / 2 + 1.38, z + .88), (1.2, .22, .2), M['wood2'], bevel=0))
        o.append(box((x, l / 2 + 1.40, z + 1.03), (1.25, .34, .2), M['leaf'], bevel=0))
        for q in range(5): o.append(box((x - .5 + q * .25, l / 2 + 1.46 + .07 * (q % 2), z + 1.12 - .12 * (q % 2)), (.18, .24, .16), M['flower' if (i + q) % 3 else 'flower2'], bevel=0))
    o.append(box((w * .22, -l * .2, top + .15), (.7, .7, 1.9), wl, bevel=0)); o.append(box((w * .22, -l * .2, top + 1.15), (.9, .9, .14), M['stone'], bevel=0))
    if sign:
        o.append(box((0, l / 2 + .12, h1 - .55), (5.4, .12, .85), M['sign'], bevel=0))
    group(name, (0, 0, 0), o)

def spruce(name, h, layers, sides, r0, jag=.2):
    o = [vtube([(0, 0, -.6), (0, 0, h * .9)], [h * .022, .03], MATS['bark'], sides=5 if sides > 7 else 4, n=1, cap=False)]
    for i in range(layers):
        f = i / layers; z0 = h * (.12 + .80 * f); z1 = min(h, z0 + h * (1.35 / layers) * 1.15); r = r0 * (1 - f) ** .85 + .22
        bm = bmesh.new(); off = random.random() * 6; tip = bm.verts.new((0, 0, z1)); a = []; c = bm.verts.new((0, 0, z0 + .16 * r)); N = sides * 2 if jag else sides
        for k in range(N):
            rr = r * (1 if k % 2 or not jag else 1 - jag - random.random() * .14) * random.uniform(.92, 1.06)
            t = off + 2 * math.pi * k / N
            a.append(bm.verts.new((rr * math.cos(t), rr * math.sin(t), z0 - rr * .22 * random.uniform(.7, 1.2))))
        for k in range(N):
            bm.faces.new((a[k], a[(k + 1) % N], tip)); bm.faces.new((a[(k + 1) % N], a[k], c))
        me = bpy.data.meshes.new('l'); bm.to_mesh(me); bm.free()
        o.append(link(me, 'l', MATS['needle' if i % 2 else 'needle2'], False))
    group(name, (0, 0, 0), o)

def props():
    reset()
    for n, c, r in [('stone', '#8f8b84', .95), ('wood', '#7a4f2d', .85), ('wood2', '#4c301c', .85), ('frame', '#f3f0e8', .6), ('tile', '#7d3b2b', .85), ('slate', '#4a4d52', .7),
                    ('leaf', '#3f6d2a', .9), ('flower', '#d8233a', .8), ('flower2', '#f08bb0', .8), ('bark', '#4f3b2a', .95), ('needle', '#2c5535', .95), ('needle2', '#234629', .95),
                    ('leafA', '#5c8f35', .95), ('leafB', '#4a7a2d', .95), ('sign', '#23482f', .6), ('copper', '#5d9c86', .55), ('churchw', '#f5efdf', .9), ('gold', '#e0a92e', .3),
                    ('ply', '#c79a5b', .75), ('red', '#cf1f22', .5), ('white', '#f2f2ef', .5), ('tyre', '#1b1c1e', .85), ('chrome', '#c3c7cb', .3), ('body', '#ffffff', .28), ('hay', '#cfae55', .95), ('cow', '#8a5a36', .85), ('cowl', '#eee3d2', .85), ('tail', '#b30d12', .4), ('rock', '#85857f', .95), ('dirt', '#8a6a45', .97)]:
        mat(n, c, .9 if n in ('chrome', 'gold') else 0, r)
    for n, t in (('wood', 1.6), ('wood2', 1.6), ('stone', 2.4), ('churchw', 3), ('tile', 2.4), ('slate', 2.4), ('ply', 2.4)): MATS[n]['tile'] = t
    mat('glass', '#26343f', .4, .12); mat('lamp', '#fff6d8', 0, .3, emit='#fff0c0')
    M = MATS
    house('houseA', 9, 11, 3.0, 2.7, '#f4ead6', '#2f5d3a'); house('houseB', 10.5, 13, 3.1, 2.8, '#f0d9a8', '#7c2a22')
    house('houseC', 8, 9.5, 2.9, 2.5, '#dfe6e6', '#2d4a66'); house('gasthaus', 13, 19, 3.5, 3.2, '#f3c98a', '#6e2420', True)
    # Stadl
    p = math.radians(27); o = [gable(8, 11, -2, 4, p, M['wood2'])]
    for i in range(22): o += [box((s * 4.03, -5.25 + i * .5, 1.5), (.06, .38, 5), M['wood'], bevel=0) for s in (1, -1)]
    for i in range(16): o += [box((-3.75 + i * .5, s * 5.53, 1.5), (.38, .06, 5), M['wood'], bevel=0) for s in (1, -1)]
    o.append(box((0, 5.6, 1.5), (3.2, .1, 3.1), M['wood2'], bevel=0)); r, _ = roof(8, 11, 4, p, M, over=.9, m='slate'); group('stadl', (0, 0, 0), o + r)
    # Kirche mit Zwiebelturm
    p = math.radians(46); o = [gable(10, 18, -2, 7.5, p, M['churchw'])]; r, _ = roof(10, 18, 7.5, p, M, over=.5); o += r
    for i in range(4):
        for s in (1, -1): o.append(box((s * 5.02, -6 + i * 4, 4.2), (.1, 1.1, 3.2), M['glass'], bevel=0)); o.append(box((s * 5.0, -6 + i * 4, 4.2), (.1, 1.5, 3.6), M['stone'], bevel=0))
    o += [box((0, 11, 8), (5, 5, 20), M['churchw'], bevel=0), box((0, 11, 18.1), (5.5, 5.5, .4), M['stone'], bevel=0), box((0, 13.55, 1.3), (1.8, .2, 3.4), M['wood2'], bevel=0)]
    for s in (1, -1):
        o += [box((0, 11 + s * 2.52, 15.6), (1.3, .1, 2.2), M['wood2'], bevel=0), box((s * 2.52, 11, 15.6), (.1, 1.3, 2.2), M['wood2'], bevel=0)]
        o.append(lathe([(0, s * 2.62), (1.0, s * 2.62), (1.0, s * 2.5)], (0, 11, 12.3), M['frame'], axis='y', steps=20))
        o += [box((0, 11 + s * 2.65, 12.6), (.1, .06, .75), M['tyre'], bevel=0), box((.25, 11 + s * 2.65, 12.3), (.55, .06, .1), M['tyre'], bevel=0)]
    o.append(lathe([(2.9, 0), (2.5, .5), (1.6, 1.1), (1.75, 1.7), (2.35, 2.6), (2.3, 3.5), (1.5, 4.5), (.6, 5.2), (.3, 6), (.12, 7.5), (0, 7.6)], (0, 11, 18.2), M['copper'], axis='z', steps=20))
    o += [lathe([(0, -.3), (.3, 0), (0, .3)], (0, 11, 26), M['gold'], axis='z', steps=10), box((0, 11, 27), (.1, .1, 1.6), M['gold'], bevel=0), box((0, 11, 27.2), (.8, .1, .1), M['gold'], bevel=0)]
    group('kirche', (0, 0, 0), o)
    # Baeume
    spruce('spruce', 11, 7, 8, 2.5); spruce('spruce2', 8, 6, 8, 2.1); spruce('spruceFar', 11, 3, 6, 2.4, jag=0)
    for nm, sub in (('laub', 2), ('laubFar', 1)):
        o = [vtube([(0, 0, -.5), (0, 0, 2), (.2, .1, 4)], [.28, .2, .1], M['bark'], sides=6, n=1, cap=False)]
        for i, (x, y, z, r) in enumerate([(0, 0, 5.2, 2.3), (1.4, .5, 4.2, 1.6), (-1.3, .7, 4.3, 1.5), (.2, -1.4, 4.1, 1.6), (.2, .2, 6.6, 1.5)]):
            bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
            for v in bm.verts: v.co *= random.uniform(.86, 1.1); v.co.z *= .85; v.co += Vector((x, y, z))
            me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); o.append(link(me, 'b', M['leafA' if i % 2 else 'leafB'], False))
        group(nm, (0, 0, 0), o)
    # Rampen: lokale Laenge 5 (Kicker), Absprung bei +Y
    def ramp(name, L, W, Hh, m, n=14):
        o = []; c = lambda t: Hh * t ** 1.6
        pts = [(-L / 2 + L * i / n, c(i / n)) for i in range(n + 1)]
        o.append(patch([[(-W / 2, y, z), (W / 2, y, z)] for y, z in pts], M[m], nu=1, nv=1, thick=.07))
        for s in (1, -1):
            o.append(prism([(L / 2, -.8)] + [(y, z - .03) for y, z in reversed(pts)] + [(-L / 2, -.8)], s * (W / 2 - .12), s * (W / 2 - .02), M['wood'], bevel=0))
        o.append(box((0, L / 2 - .03, Hh / 2 - .4), (W - .2, .06, Hh + .7), M['wood2'], bevel=0))
        for i in range(3): o.append(box((-W / 3 + i * W / 3, L / 2 + .012, Hh * .75), (W / 3 - .1, .03, Hh * .28), M['red' if i % 2 else 'white'], bevel=0))
        for s in (1, -1): o.append(vtube([(s * (W / 2 - .06), y, z + .05) for y, z in pts], .035, M['red'], sides=6, n=1))
        group(name, (0, 0, 0), o)
    ramp('rampS', 4.5, 3.4, 1.15, 'ply'); ramp('rampL', 8, 4.4, 2.5, 'ply')
    # Auto, Vorderseite +Y
    o = [prism([(-2.05, .32), (-2.1, .62), (-2.02, .92), (-.9, .97), (.85, .95), (1.85, .80), (2.08, .60), (2.05, .32)], -.86, .86, M['body'], bevel=.09)]
    cab = prism([(-1.95, .90), (-1.62, 1.40), (-.2, 1.47), (.28, 1.42), (1.05, .90)], -.74, .74, M['glass'], bevel=.07)[0]; o.append(cab)
    o.append(prism([(-1.60, 1.405), (-.2, 1.475), (.26, 1.43), (.26, 1.46), (-.2, 1.51), (-1.63, 1.44)], -.73, .73, M['body'], bevel=.012))
    for s in (1, -1):
        for a, b in (((-1.93, .92), (-1.60, 1.42)), ((1.03, .92), (.27, 1.44)), ((-.45, .92), (-.42, 1.47))): o.append(vtube([(s * .755, *a), (s * .735, *b)], .045, M['body'], sides=6, n=1))
        for y in (-1.28, 1.28):
            o.append(lathe([(0, s * .80), (.19, s * .82), (.21, s * .80), (.31, s * .83), (.33, s * .78), (.33, s * .62)], (0, y, .33), M['tyre'], steps=20)); o.append(lathe([(0, s * .835), (.16, s * .83), (.205, s * .81)], (0, y, .33), M['chrome'], steps=12))
        o += [box((s * .62, 2.03, .66), (.34, .12, .15), M['lamp'], bevel=.02), box((s * .66, -2.06, .74), (.28, .08, .14), M['tail'], bevel=.02), box((s * .95, .72, 1.0), (.17, .12, .13), M['body'], bevel=.03)]
    o += [box((0, 2.06, .48), (1.0, .05, .16), M['tyre'], bevel=0), box((0, -2.1, .56), (.5, .02, .12), M['white'], bevel=0), box((0, 0, .28), (1.6, 3.9, .12), M['tyre'], bevel=0)]
    group('auto', (0, 0, 0), o)
    # Kleinkram
    group('ballen', (0, 0, 0), [lathe([(0, -.6), (.6, -.6), (.66, -.5), (.66, .5), (.6, .6), (0, .6)], (0, 0, .62), M['hay'], steps=18)])
    group('reifen', (0, 0, 0), [lathe([(.17, -.1), (.28, -.12), (.33, 0), (.28, .12), (.17, .1)], (0, 0, .12 + i * .23), M['tyre' if i != 1 else 'white'], axis='z', steps=14, closed=True) for i in range(3)])
    group('pylone', (0, 0, 0), [lathe([(.15, .03), (.05, .5), (0, .52)], (0, 0, 0), M['red'], axis='z', steps=10), lathe([(.112, .22), (.087, .34)], (0, 0, 0), M['white'], axis='z', steps=10), box((0, 0, .02), (.38, .38, .04), M['red'], bevel=0)])
    o = [box((0, 0, .46), (1.7, .42, .07), M['ply'], bevel=.01), box((0, -.2, .75), (1.7, .06, .3), M['ply'], bevel=.01)] + [box((s * .65, 0, .22), (.1, .4, .44), M['stone'], bevel=0) for s in (1, -1)]
    group('bank', (0, 0, 0), o)
    group('zaun', (0, 0, 0), [box((s * 1.45, 0, .45), (.12, .12, 1.3), M['wood2'], bevel=0) for s in (1, -1)] + [box((0, .05, z), (3.1, .05, .13), M['wood'], bevel=0) for z in (.42, .85)])
    group('leit', (0, 0, 0), [box((0, 0, .65), (4.05, .05, .30), M['chrome'], bevel=.01), box((0, .03, .65), (4.05, .05, .08), M['chrome'], bevel=.01)] + [box((s * 1, -.07, .2), (.1, .08, 1.1), M['chrome'], bevel=0) for s in (1, -1)])
    group('pflock', (0, 0, 0), [box((0, 0, .5), (.12, .09, 1.1), M['white'], bevel=.01), box((0, 0, .86), (.13, .10, .2), M['tyre'], bevel=0), box((0, -.052, .86), (.05, .01, .13), M['lamp'], bevel=0), box((0, .052, .86), (.05, .01, .13), M['red'], bevel=0)])
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=2, radius=1)
    for v in bm.verts: v.co *= random.uniform(.75, 1.1); v.co.z *= .7
    me = bpy.data.meshes.new('r'); bm.to_mesh(me); bm.free(); group('fels', (0, 0, 0), [link(me, 'r', M['rock'], False)])
    o = [eloft([(0, -.95, 0, .12, .12), (0, -.8, 0, .36, .36), (0, 0, 0, .40, .42), (0, .7, 0, .33, .36), (0, .9, 0, .15, .18)], M['cow'])]
    for x in o: x.data.transform(Matrix.Identity(4))
    bpy.data.objects.remove(o[0])
    o = [box((0, 0, 1.05), (.68, 1.75, .72), M['cow'], bevel=.2, seg=3), box((0, .1, .82), (.5, 1.2, .5), M['cowl'], bevel=.15), box((0, 1.12, 1.32), (.34, .5, .36), M['cow'], rot=(-20, 0, 0), bevel=.1), box((0, 1.36, 1.2), (.26, .2, .22), M['cowl'], bevel=.07)]
    for s in (1, -1):
        o += [box((s * .23, y, .42), (.15, .17, .9), M['cowl'], bevel=.03) for y in (-.65, .62)]
        o += [vtube([(s * .13, 1.0, 1.48), (s * .26, 1.02, 1.56), (s * .27, 1.08, 1.68)], [.03, .025, .008], M['cowl'], sides=6), box((s * .26, 1.0, 1.4), (.2, .05, .1), M['cow'], bevel=.02)]
    o += [vtube([(0, -.87, 1.3), (0, -.95, 1.0), (0, -.93, .6)], [.03, .02, .04], M['cow'], sides=6), box((0, 1.05, 1.02), (.13, .1, .15), M['gold'], bevel=.02)]
    group('kuh', (0, 0, 0), o)
    group('kurve', (0, 0, 0), [box((0, 0, 1.15), (1.5, .04, .5), M['white'], bevel=0)] + [prism([(.1, .1)] * 0 or [(.025, z0), (.025, z1), (.03, z1), (.03, z0)], x0, x1, M['red'], bevel=0)[0] for x0, x1, z0, z1 in ((-.6, -.35, .95, 1.35), (-.1, .15, .95, 1.35), (.4, .65, .95, 1.35))] + [box((s * .55, -.03, .5), (.06, .05, 1.5), M['chrome'], bevel=0) for s in (1, -1)])
    group('laterne', (0, 0, 0), [vtube([(0, 0, -.4), (0, 0, 4.6), (0, .25, 5.0), (0, .9, 5.1)], [.075, .05, .045, .04], M['slate2'] if 'slate2' in M else mat('eisen', '#2f3338', .6, .5), sides=8, n=3), box((0, 1.05, 5.08), (.24, .55, .10), MATS['eisen'], bevel=.02), box((0, 1.05, 5.02), (.18, .45, .03), M['lamp'], bevel=0), lathe([(.14, 0), (.12, .35), (.08, .4)], (0, 0, 0), MATS['eisen'], axis='z', steps=10)])
    group('mast', (0, 0, 0), [vtube([(0, 0, -.8), (0, 0, 8.6)], [.15, .10], M['wood2'], sides=8, n=1), box((0, 0, 8.0), (2.2, .12, .14), M['wood2'], bevel=0)] + [lathe([(.04, 8.07), (.07, 8.12), (.05, 8.2), (.07, 8.26), (0, 8.3)], (x, 0, 0), M['copper'], axis='z', steps=8) for x in (-.95, 0, .95)])
    group('tafel', (0, 0, 0), [box((0, 0, 2.0), (2.1, .05, .72), M['white'], bevel=.01)] + [box((s * .9, -.05, 1.0), (.07, .05, 2.8), M['chrome'], bevel=0) for s in (1, -1)])
    group('strohq', (0, 0, 0), [box((0, 0, .24), (1.05, .5, .48), M['hay'], bevel=.04)])
    # Torbogen fuer den Trickpark
    group('tor', (0, 0, 0), [box((s * 5.5, 0, 2.4), (.5, .5, 5.6), M['red'], bevel=.03) for s in (1, -1)] + [box((0, 0, 5), (11.5, .4, 1.1), M['tyre'], bevel=.03)])
    export(OUT + '/props.glb')
    for ob in bpy.data.objects:
        if ob.type == 'MESH': print('  ', ob.name, sum(len(q.vertices) - 2 for q in ob.data.polygons))
    if '--prev' in sys.argv:
        pos = dict(houseA=(-22, 4), gasthaus=(-4, -4), kirche=(22, -14), stadl=(36, 6), spruce=(-31, 12), spruce2=(-27, 16), laub=(8, 12), auto=(-9, 16), rampL=(0, 18), rampS=(6, 20), kuh=(12, 22), ballen=(9, 22), fels=(-14, 18), bank=(-5, 20), reifen=(14, 22), tor=(22, 14))
        for ob in bpy.data.objects:
            if ob.type == 'EMPTY': ob.location = (*pos.get(ob.name, (0, -400)), 0)
        preview(ROOT + '/shots/props.png', (4, 52, 13), (2, 0, 5), size=(1300, 700), lens=32, samples=16)

props()
