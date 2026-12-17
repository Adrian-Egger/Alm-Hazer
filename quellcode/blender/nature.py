"""Texturen fuer Boden, Haeuser und Pflanzen + Baeume in Blender samt Fernansicht"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, cv2
from PIL import Image
import surfaces
from surfaces import noise
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = ROOT + '/textures/'; os.makedirs(T, exist_ok=True)
R = np.random.default_rng(11)
def fb(n, lo=2, hi=200): return sum(noise(n, n, lo * 2 ** i, lo * 2 ** (i + 1)) / 2 ** (i * .75) for i in range(int(math.log2(hi / lo))))
def nz(a): a = a - a.min(); return a / a.max()
def jpg(f, a, q=86): cv2.imwrite(T + f, np.clip(a, 0, 255).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, q])
def normal(h, k, f): surfaces.T, o = T, surfaces.T; surfaces.nrm(h.astype(np.float32), k, f); surfaces.T = o
def col(m, a, b): return np.array(a)[None, None] * (1 - m[..., None]) + np.array(b)[None, None] * m[..., None]
def ground():
    n = 1024; h = np.zeros((n, n), np.float32); C = col(nz(fb(n, 3, 60)), (66, 84, 34), (92, 108, 46)).astype(np.float32) * .62        # Wiese aus Halmen
    for k in range(26000):
        x, y = R.integers(0, n, 2); a = R.normal(-1.57, .7); L = R.uniform(10, 34); z = k / 26000; c = np.array([(96, 122, 46), (120, 142, 60), (78, 106, 38), (146, 152, 78), (88, 118, 50)][R.integers(5)]) * (.55 + .6 * z); p = (int(x + L * math.cos(a)), int(y + L * math.sin(a)))
        for ox in (0, -n if p[0] > n or x > n - 40 else n): cv2.line(C, (int(x) + ox, int(y)), (p[0] + ox, p[1]), c.tolist(), 1 + (R.random() > .7), cv2.LINE_AA); cv2.line(h, (int(x) + ox, int(y)), (p[0] + ox, p[1]), float(z), 1, cv2.LINE_AA)
    C[:40] = C[:40] * np.linspace(0, 1, 40)[:, None, None] + C[-40:][::-1] * (1 - np.linspace(0, 1, 40)[:, None, None]); C = cv2.resize(C, (512, 512), interpolation=cv2.INTER_AREA); jpg('grass.jpg', C)
    n = 1024; r = 1 - np.abs(sum(noise(n, n, 3 * 2 ** i, 6 * 2 ** i) / 1.8 ** i for i in range(6))); st = np.sin(nz(fb(n, 2, 16)) * 60) * .12; cr = np.clip(np.abs(noise(n, n, 5, 22)) * 14, 0, 1); hh = nz(r * 1.4 + st + fb(n, 30, 400) * .35) * (.45 + .55 * cr)
    c = col(nz(hh + .3 * noise(n, n, 2, 8)), (92, 88, 82), (186, 181, 172)); c = c * (.82 + .3 * nz(fb(n, 60, 400)))[..., None]; jpg('rock.jpg', cv2.resize(c, (768, 768), interpolation=cv2.INTER_AREA)); normal(cv2.resize(hh.astype(np.float32), (768, 768), interpolation=cv2.INTER_AREA), 9, 'rock_n.jpg')
    n = 768; h = nz(fb(n, 4, 300)).astype(np.float32); st = np.zeros((n, n), np.float32)
    for _ in range(1500):
        x, y = R.integers(0, n, 2); s = R.gamma(2.2, 1.6) + 1.5; v = R.uniform(.5, 1)
        for ox in (-n, 0, n):
            for oy in (-n, 0, n): 
                if -20 < x + ox < n + 20 and -20 < y + oy < n + 20: cv2.ellipse(st, (int(x + ox), int(y + oy)), (int(s * 1.3), int(s)), float(R.integers(180)), 0, 360, float(v), -1, cv2.LINE_AA)
    c = col(h, (104, 80, 54), (160, 130, 94)); c = c * (1 - st[..., None] * .9) + col(h, (120, 112, 100), (176, 168, 154)) * st[..., None] * .9; jpg('dirt.jpg', c); normal(cv2.GaussianBlur(h * .5 + st * .6, (0, 0), 1), 4.5, 'dirt_n.jpg')
    g = noise(n, n, 110, 300) + .6 * noise(n, n, 50, 120); m = nz(g); c = col(m, (64, 65, 68), (126, 126, 126)) * (.92 + .14 * nz(fb(n, 2, 20)))[..., None]; c[m > .80] = c[m > .80] * 1.25; jpg('asphalt.jpg', c, 88); normal(g, 1.5, 'asphalt_n.jpg')
def house():
    n = 512; y, x = np.mgrid[0:n, 0:n]; g = fb(n, 8, 200); jpg('plaster.jpg', np.dstack([222 + 12 * g + 10 * noise(n, n, 2, 6)] * 3)); normal(g, 1.6, 'plaster_n.jpg')
    # Bretter: senkrecht, 5 Stueck je Kachel
    W = n / 5; b = (x / W).astype(int) % 5; e = np.minimum(x % W, W - x % W); gr = np.repeat(noise(1, n, 30, 256), n, 0) * .5 + cv2.resize(noise(64, n, 6, 200).astype(np.float32), (n, n)) * .8; ti = np.array([.86, 1.04, .94, 1.1, .97])[b]; L = 205 * ti * (1 + .20 * gr); L = L * np.clip(.25 + e / 5, 0, 1); jpg('wood.jpg', np.dstack([L * 1.02, L * .98, L * .94])); normal(np.clip(e / 5, 0, 1) * 2.2 + gr * .5, 1.8, 'wood_n.jpg')
    # Dachziegel: Reihen laufen entlang u
    rows, cols = 6, 8; H = n / rows; Wt = n / cols; r = (y / H).astype(int); xx = (x + (r % 2) * Wt / 2) % n; v = (y % H) / H; u = (xx % Wt) / Wt; hh = (1 - v) * .0 + v * 1.0 + .45 * np.sqrt(np.clip(1 - (2 * u - 1) ** 2, 0, 1)); hh[(v > .93)] *= .4; cid = (xx / Wt).astype(int) + r * 31; rr = np.random.default_rng(2).uniform(.78, 1.12, 400)[cid % 400]; L = 205 * rr * (.55 + .45 * np.clip(v * 3, 0, 1)) * np.clip(.4 + np.minimum(u, 1 - u) * 9, 0, 1) * (1 + .14 * fb(n, 4, 100)); moss = np.clip(noise(n, n, 2, 14) * 2 - .7, 0, 1)
    c = np.dstack([L, L * .97, L * .94]); c = c * (1 - moss[..., None] * .5) + np.array([96, 104, 78]) * moss[..., None] * .5; jpg('roof.jpg', c); normal(cv2.GaussianBlur(hh.astype(np.float32), (0, 0), 1.2), 5, 'roof_n.jpg')
    # Bruchstein
    P = np.random.default_rng(5).uniform(0, n, (46, 2)); d = np.stack([np.hypot(np.minimum(abs(x - a), n - abs(x - a)), 1.5 * np.minimum(abs(y - b), n - abs(y - b))) for a, b in P]); o = np.sort(d, 0); e = np.clip((o[1] - o[0]) / 9, 0, 1); i = d.argmin(0); t = np.random.default_rng(6).uniform(.7, 1.1, 46)[i]; L = 210 * t * (1 + .2 * g) * e + 130 * (1 - e); jpg('stone.jpg', np.dstack([L, L * .97, L * .92])); normal((e * 1.5 + .3 * g).astype(np.float32), 3, 'stone_n.jpg')
def waves(): normal(fb(256, 2, 60).astype(np.float32), 5, 'water_n.jpg')

# ---------------------------------------------------------------- Pflanzen-Atlas 2048 (je Feld 1024x512 / 512x512)
def needle_branch(w=2048, h=1024, seed=0):
    r = np.random.default_rng(seed); C = np.zeros((h, w, 3), np.float32); A = np.zeros((h, w), np.float32); S = 16
    def ln(p, q, c, t, a=1.): cv2.line(C, tuple(int(v * S) for v in p), tuple(int(v * S) for v in q), [float(x) for x in c], t, cv2.LINE_AA, 4); cv2.line(A, tuple(int(v * S) for v in p), tuple(int(v * S) for v in q), a, t, cv2.LINE_AA, 4)
    def twig(x, y, a, L, dep):
        n = int(L / 9); px, py = x, y
        for i in range(n):
            a += r.normal(0, .025); qx, qy = px + 9 * math.cos(a), py + 9 * math.sin(a); f = i / n; T_.append((px, py, qx, qy, dep, f, a))
            if dep < 2 and i > 1 and i % (5 if dep == 0 else 6) == 0:
                for s in (1, -1): twig(qx, qy, a + s * r.uniform(.75, 1.05), L * (1 - f) ** .75 * r.uniform(.30, .44) * (1 if dep else 1.05), dep + 1)
            px, py = qx, qy
    T_ = []; twig(20, h / 2, 0, w * .93, 0); T_.sort(key=lambda t: -t[4])
    for px, py, qx, qy, dep, f, a in T_:
        for _ in range(5):
            t = r.random(); s = r.choice((-1, 1)); b = a + s * r.uniform(.5, 1.2); L = r.uniform(15, 27); g = np.array([(30, 58, 34), (44, 76, 42), (58, 92, 50), (36, 66, 44)][r.integers(4)]) * r.uniform(.75, 1.25) * (1.25 if f > .75 else 1); x, y = px + (qx - px) * t, py + (qy - py) * t; ln((x, y), (x + L * math.cos(b), y + L * math.sin(b)), g, 2)
        ln((px, py), (qx, qy), (74, 54, 36), (9, 5, 3)[dep])
    return C, A
def leaf_cluster(n=1024, seed=0):
    r = np.random.default_rng(seed); C = np.zeros((n, n, 3), np.float32); A = np.zeros((n, n), np.float32)
    for k in range(520):
        a, d = r.uniform(0, 6.28), n * .43 * r.random() ** .6; x, y = n / 2 + d * math.cos(a), n / 2 + d * math.sin(a); L = r.uniform(30, 52); b = r.uniform(0, 6.28); t = np.linspace(0, 1, 9); w = L * .30 * np.sin(t * math.pi) ** .8; ux, uy = math.cos(b), math.sin(b); P = [(x + ux * L * i - uy * j, y + uy * L * i + ux * j) for i, j in zip(t, w)] + [(x + ux * L * i + uy * j, y + uy * L * i - ux * j) for i, j in zip(t[::-1], w[::-1])]; P = np.array(P, np.int32)
        z = k / 520; g = np.array([(62, 92, 30), (82, 116, 40), (100, 134, 50), (74, 108, 44)][r.integers(4)]) * (.5 + .65 * z) * r.uniform(.85, 1.15); cv2.fillPoly(C, [P], g.tolist(), cv2.LINE_AA); cv2.fillPoly(A, [P], 1., cv2.LINE_AA); cv2.line(C, (int(x), int(y)), (int(x + ux * L), int(y + uy * L)), (g * 1.25).tolist(), 1, cv2.LINE_AA)
    return C, A
def tuft(n=1024, seed=0, flowers=False):
    r = np.random.default_rng(seed); C = np.zeros((n, n, 3), np.float32); A = np.zeros((n, n), np.float32)
    for k in range(150):
        x = n * (.5 + r.normal(0, .15)); H = n * r.uniform(.35, .93); b = r.normal(0, .26) * n + (x - n / 2) * .6; w = r.uniform(5, 11); t = np.linspace(0, 1, 14); cx, cy = x + b * t ** 2, n - 2 - H * t * (1 - .12 * t); ww = w * (1 - t) ** .7; P = np.array([*zip(cx - ww, cy), *zip((cx + ww)[::-1], cy[::-1])], np.int32); z = k / 150; g = np.array([(96, 124, 44), (122, 146, 58), (84, 112, 40), (150, 158, 84)][r.integers(4)]) * (.6 + .5 * z)
        cv2.fillPoly(C, [P], g.tolist(), cv2.LINE_AA); cv2.fillPoly(A, [P], 1., cv2.LINE_AA)
        if flowers and k % 13 == 5:
            c = [(236, 232, 224), (222, 186, 44), (150, 96, 190), (214, 70, 84)][r.integers(4)]; p = (int(cx[-1]), int(cy[-1]))
            for i in range(7): q = (int(p[0] + 19 * math.cos(i * .9)), int(p[1] + 14 * math.sin(i * .9))); cv2.circle(C, q, 13, c, -1, cv2.LINE_AA); cv2.circle(A, q, 13, 1., -1, cv2.LINE_AA)
            cv2.circle(C, p, 9, (214, 170, 50), -1, cv2.LINE_AA)
    shade = np.linspace(1.05, .42, n)[:, None, None]; return C * shade, A
def bleed(C, A):
    """Farbe ueber den Rand ziehen, sonst gibt es dunkle Saeume"""
    out = C.copy(); m = (A > .5).astype(np.float32)
    for s in (3, 9, 27, 81): b = cv2.GaussianBlur(C * m[..., None], (0, 0), s); w = cv2.GaussianBlur(m, (0, 0), s)[..., None]; f = b / np.maximum(w, 1e-5); out = np.where((A[..., None] > .5) | (w < 1e-4), out, f) if s == 3 else np.where((out.sum(2, keepdims=True) > 8) | (w < 1e-5), out, f)
    return out
def atlas():
    At = np.zeros((2048, 2048, 4), np.float32); put = lambda C, A, x, y, w, h: At.__setitem__((slice(y, y + h), slice(x, x + w)), np.dstack([cv2.resize(bleed(C, A), (w, h), interpolation=cv2.INTER_AREA), np.clip(cv2.resize(A, (w, h), interpolation=cv2.INTER_AREA) * 255 * 1.25, 0, 255)]))
    for i in range(2): put(*needle_branch(seed=i), 0, i * 512, 1024, 512); put(*leaf_cluster(seed=i), 1024 + i * 512, 0, 512, 512); put(*tuft(seed=i, flowers=i == 1), 1024 + i * 512, 512, 512, 512)
    b = np.repeat(noise(1, 512, 10, 120), 512, 0) * .4 + cv2.resize(noise(128, 512, 8, 160).astype(np.float32), (512, 512)); L = 1 + .45 * b; At[1024:1536, 0:512] = np.dstack([92 * L, 76 * L, 60 * L, np.full((512, 512), 255)])
    Image.fromarray(np.clip(At, 0, 255).astype(np.uint8)).save(T + 'plants.webp', quality=84, alpha_quality=90, method=6, exact=True); Image.fromarray(np.clip(At, 0, 255).astype(np.uint8)).save('/tmp/plants.png')

def trees():
    from kit import reset, group, link, vtube, bpy, bmesh, Vector, Matrix, MATS
    reset(); m = bpy.data.materials.new('plants'); m.use_nodes = True; nt = m.node_tree; b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load('/tmp/plants.png'); nt.links.new(t.outputs[0], b.inputs['Base Color']); nt.links.new(t.outputs[1], b.inputs['Alpha']); b.inputs['Roughness'].default_value = .9; b.inputs['Specular IOR Level'].default_value = .1; m['own'] = 1; MATS['plants'] = m
    R = random.Random(5)
    def card(bm, uvl, rows, u0, v0, u1, v1):
        """rows: [(links, rechts)] entlang der Laenge"""
        n = len(rows) - 1; V = [[bm.verts.new(p) for p in r] for r in rows]
        for i in range(n):
            f = bm.faces.new((V[i][0], V[i + 1][0], V[i + 1][1], V[i][1])); q = [(i, 0), (i + 1, 0), (i + 1, 1), (i, 1)]
            for lp, (a, c) in zip(f.loops, q): lp[uvl].uv = (u0 + (u1 - u0) * a / n, 1 - (v0 + (v1 - v0) * c))
    def trunk(h, r, lean=0):
        o = vtube([(0, 0, -.6), (0, 0, h * .4), (lean, 0, h)], [r * 1.25, r * .8, r * .12], m, sides=7, n=1, cap=False)
        for l in o.data.uv_layers[0].data: l.uv = (.01 + l.uv[1] * .23, .26 + l.uv[0] * .23)
        return o
    def spruce(name, h, r0, lv, per):
        bm = bmesh.new(); uv = bm.loops.layers.uv.new('UVMap'); a0 = 0
        for i in range(lv):
            f = (i + .2 * R.random()) / lv; z = h * (.10 + .86 * f ** .80); L = r0 * (1 - f) ** .82 * R.uniform(.88, 1.1) + .28; n = max(3, round(per * (1 - f * .45))); a0 += 2.4
            for k in range(n):
                a = a0 + 2 * math.pi * k / n + R.uniform(-.22, .22); d = Vector((math.cos(a), math.sin(a), 0)); s = Vector((-d.y, d.x, 0)); l = L * R.uniform(.82, 1.12); w = l * .27 + .17; up = .42 * f + .04; dr = .72 * (1 - f) + .22; hang = R.uniform(.75, 1.15); rows = []
                for q in (0, .5, 1): c = Vector((0, 0, z)) + d * l * q + Vector((0, 0, l * (up * q - dr * q * q * .8 + (.10 * q ** 4)))); rows.append((c + s * w * .74 + Vector((0, 0, -w * hang)), c, c - s * w * .74 + Vector((0, 0, -w * hang))))
                j = R.randrange(2); card(bm, uv, [(a_, b_) for a_, b_, _ in rows], .01, j * .25, .49, j * .25 + .125); card(bm, uv, [(b_, c_) for _, b_, c_ in rows], .01, j * .25 + .125, .49, j * .25 + .25)
        for k in range(3): a = k * math.pi / 3; s = Vector((math.cos(a), math.sin(a), 0)) * .20; card(bm, uv, [(Vector((0, 0, h * .88)) + s, Vector((0, 0, h * .88)) - s), (Vector((0, 0, h * 1.03)) + s, Vector((0, 0, h * 1.03)) - s)], .22, 0, .49, .25)
        me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); return group(name, (0, 0, 0), [trunk(h * .97, h * .019), link(me, 'b', m, False)])
    def leaf(name, h, blobs, n):
        bm = bmesh.new(); uv = bm.loops.layers.uv.new('UVMap'); o = [trunk(h * .62, h * .024, .2)]
        for x, y, z, r in blobs:
            o.append(vtube([(.05, 0, h * .30), (x * .5, y * .5, (h * .3 + z) / 2 + .2), (x, y, z)], [h * .012, h * .008, .02], m, sides=5, n=1, cap=False))
            for l in o[-1].data.uv_layers[0].data: l.uv = (.01 + l.uv[1] * .12, .26 + l.uv[0] * .2)
            for k in range(n):
                g = 2.39996 * k; c = 1 - 2 * (k + .5) / n; s_ = math.sqrt(1 - c * c); d = Vector((s_ * math.cos(g), s_ * math.sin(g), c)); p = Vector((x, y, z)) + Vector((d.x, d.y, d.z * .8)) * r * R.uniform(.62, .95); nn = (d + Vector((R.uniform(-.6, .6), R.uniform(-.6, .6), R.uniform(-.2, .7)))).normalized(); s = nn.orthogonal().normalized(); s = Matrix.Rotation(R.uniform(0, 6.28), 3, nn) @ s; t_ = nn.cross(s); w = r * R.uniform(.50, .68); j = R.randrange(2); card(bm, uv, [(p - s * w - t_ * w, p - s * w + t_ * w), (p + s * w - t_ * w, p + s * w + t_ * w)], .5 + j * .25, 0, .75 + j * .25, .25)
        me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); o.append(link(me, 'b', m, False)); return group(name, (0, 0, 0), o)
    S = [spruce('fichteA', 14, 2.9, 17, 7), spruce('fichteB', 10, 2.5, 13, 7), leaf('laubA', 8.5, [(0, 0, 6.0, 2.1), (1.6, .5, 4.8, 1.6), (-1.5, .8, 5.0, 1.6), (.2, -1.6, 4.7, 1.6), (.3, .3, 7.3, 1.4)], 17), leaf('laubB', 6, [(0, 0, 4.1, 1.7), (1.1, .2, 3.3, 1.2), (-.9, -.6, 3.4, 1.2), (.1, .9, 3.5, 1.1)], 15)]
    for o in S: print(o.name, sum(len(p.vertices) - 2 for c in o.children for p in c.data.polygons))
    bpy.ops.export_scene.gltf(filepath=ROOT + '/assets/trees.glb', export_format='GLB', export_apply=True, export_yup=True, export_animations=False, export_materials='NONE'); bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=ROOT + '/blend/trees.blend', compress=True)
    # Fernbilder: jede Sorte einmal freigestellt gerendert, 4 x (256x512)
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 40; sc.cycles.use_denoising = False; sc.render.film_transparent = True; sc.cycles.transparent_max_bounces = 40; sc.render.resolution_x, sc.render.resolution_y = 512, 1024; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 1.25
    l = bpy.data.objects.new('s', bpy.data.lights.new('s', 'SUN')); l.data.energy = 1.2; l.rotation_euler = (.5, .2, 0); sc.collection.objects.link(l); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); cam.data.type = 'ORTHO'; sc.collection.objects.link(cam); sc.camera = cam; I = np.zeros((1024, 2048, 4), np.uint8)
    for i, (o, H) in enumerate(zip(S, (14.6, 10.5, 11.6, 8.4))):
        for q in S:
            for c in q.children: c.hide_render = q is not o
        cam.data.ortho_scale = H; cam.location = (0, -40, H / 2); cam.rotation_euler = (math.pi / 2, 0, 0); sc.render.filepath = '/tmp/imp.png'; bpy.ops.render.render(write_still=True); a = np.asarray(Image.open('/tmp/imp.png').convert('RGBA')).astype(np.float32); C, A = a[..., :3], a[..., 3] / 255; I[:, i * 512:i * 512 + 512] = np.dstack([bleed(C, A), np.clip(A * 1.3, 0, 1) * 255]).clip(0, 255)
    Image.fromarray(I).resize((1024, 512), Image.LANCZOS).save(T + 'far.webp', quality=86, alpha_quality=92, method=6, exact=True)
if __name__ == '__main__': ground(); house(); waves(); atlas(); trees()
