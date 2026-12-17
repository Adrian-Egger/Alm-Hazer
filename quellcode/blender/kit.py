"""Kleine Modellier-Werkzeuge rund um bpy. Achsen: X rechts, Y vorwaerts, Z hoch."""
import bpy, bmesh, math
from mathutils import Vector, Matrix

MATS = {}

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()

def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c] + [1]

def mat(name, color='#888888', metal=0, rough=.5, img=None, emit=None, alpha=None, nrm=None, rmap=None, coat=0, own=False, ns=1):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = srgb(color)
    b.inputs['Metallic'].default_value = metal
    b.inputs['Roughness'].default_value = rough
    if emit:
        b.inputs['Emission Color'].default_value = srgb(emit)
        b.inputs['Emission Strength'].default_value = 1
    if img:
        t = m.node_tree.nodes.new('ShaderNodeTexImage')
        t.image = bpy.data.images.load(img)
        m.node_tree.links.new(t.outputs['Color'], b.inputs['Base Color'])
    nt = m.node_tree
    if nrm:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(nrm, check_existing=True); t.image.colorspace_settings.name = 'Non-Color'
        n = nt.nodes.new('ShaderNodeNormalMap'); n.inputs['Strength'].default_value = ns
        nt.links.new(t.outputs['Color'], n.inputs['Color']); nt.links.new(n.outputs['Normal'], b.inputs['Normal'])
    if rmap:
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(rmap, check_existing=True); t.image.colorspace_settings.name = 'Non-Color'
        n = nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(t.outputs['Color'], n.inputs[0]); nt.links.new(n.outputs[1], b.inputs['Roughness'])
    if coat:
        b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .08
    m['own'] = 1 if (own or img) else 0
    MATS[name] = m
    return m

def link(me, name, material, smooth=True):
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    if material:
        me.materials.append(material)
    for p in me.polygons:
        p.use_smooth = smooth
    return ob

def apply_mods(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    ob.data = me
    return ob

def catmull(pts, n):
    """n Abschnitte je Segment, Punkte als Vector beliebiger Dimension"""
    P = [Vector(p) for p in pts]
    if len(P) == 2:
        return [P[0].lerp(P[1], i / n) for i in range(n + 1)]
    out = []
    for i in range(len(P) - 1):
        p1, p2 = P[i], P[i + 1]
        p0 = P[i - 1] if i else p1 * 2 - p2
        p3 = P[i + 2] if i + 2 < len(P) else p2 * 2 - p1
        for k in range(n):
            t = k / n
            out.append(((p1 * 2) + (p2 - p0) * t + (p0 * 2 - p1 * 5 + p2 * 4 - p3) * t * t
                        + (p1 * 3 - p0 - p2 * 3 + p3) * t ** 3) * .5)
    out.append(P[-1].copy())
    return out

def catmull_c(pts, n, cr=()):
    ix = [0] + sorted(cr) + [len(pts) - 1]; out = []
    for a, b in zip(ix, ix[1:]):
        q = catmull(pts[a:b + 1], n); out += q if not out else q[1:]
    return out

def finish(ob, bevel=0, angle=40, crease=True):
    if bevel:
        m = ob.modifiers.new('b', 'BEVEL'); m.width = bevel; m.segments = 2; m.limit_method = 'ANGLE'; m.angle_limit = math.radians(50); m.harden_normals = False
        apply_mods(ob)
    me = ob.data
    for p in me.polygons: p.use_smooth = True
    me.set_sharp_from_angle(angle=math.radians(angle))
    if crease and 'cr' in me.attributes:
        at = me.attributes['cr'].data
        sh = me.attributes.get('sharp_edge') or me.attributes.new('sharp_edge', 'BOOLEAN', 'EDGE')
        at = me.attributes['cr'].data
        for i in range(len(me.edges)):
            if at[i].value: sh.data[i].value = True
    return ob

def patch(rows, material, nu=4, nv=3, thick=.004, mirror=False, name='patch', fu=False, cu=(), cv=(), rim=.0012):
    """Flaeche durch ein Punktgitter. rows: Reihen entlang der Laenge."""
    cols = [catmull_c(c, nu, cu) for c in zip(*rows)]
    grid = [catmull_c(r, nv, cv) for r in zip(*cols)]
    cset = {c * nv for c in cv}; rset = {c * nu for c in cu}
    obs = []
    for s in ((1, -1) if mirror else (1,)):
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new('UVMap')
        R, C = len(grid), len(grid[0])
        V = [[bm.verts.new((p.x * s, p.y, p.z)) for p in r] for r in grid]
        for i in range(R - 1):
            for j in range(C - 1):
                q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                if s < 0:
                    q.reverse()
                f = bm.faces.new([V[a][b] for a, b in q])
                for lp, (a, b) in zip(f.loops, q):
                    u = a / (R - 1)
                    lp[uv].uv = (1 - u if fu else u, 1 - b / (C - 1))
        if cset or rset:
            cl = bm.edges.layers.int.new('cr')
            for j in cset:
                for i in range(R - 1): bm.edges.get((V[i][j], V[i + 1][j]))[cl] = 1
            for i in rset:
                for j in range(C - 1): bm.edges.get((V[i][j], V[i][j + 1]))[cl] = 1
        me = bpy.data.meshes.new(name)
        bm.to_mesh(me); bm.free()
        ob = link(me, name, material)
        if thick:
            m = ob.modifiers.new('s', 'SOLIDIFY'); m.thickness = thick; m.offset = 0
            apply_mods(ob)
        finish(ob, rim if thick else 0, 50)
        obs.append(ob)
    return obs

def vtube(pts, radii, material, sides=10, n=4, name='tube', squash=1, cap=True):
    """Rohr mit veraenderlichem Radius"""
    if not isinstance(radii, (list, tuple)):
        radii = [radii] * len(pts)
    P = catmull([(*p, r) for p, r in zip(pts, radii)], n)
    C = [Vector(p[:3]) for p in P]
    bm = bmesh.new(); rings = []; uvl = bm.loops.layers.uv.new('UVMap')
    up = None
    for i, c in enumerate(C):
        t = (C[min(i + 1, len(C) - 1)] - C[max(i - 1, 0)]).normalized()
        if up is None:
            up = t.orthogonal().normalized()
            if abs(t.x) < .9:
                up = (Vector((1, 0, 0)) - t * t.x).normalized()
        up = (up - t * up.dot(t)).normalized()
        sd = t.cross(up)
        r = max(P[i][3], .0005)
        rings.append([bm.verts.new(c + (up * math.cos(a) * squash + sd * math.sin(a)) * r)
                      for a in (2 * math.pi * k / sides for k in range(sides))])
    for a, b in zip(rings, rings[1:]):
        for k in range(sides):
            f = bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k])); ia = rings.index(a) / (len(rings) - 1); ib = ia + 1 / (len(rings) - 1)
            for lp, q in zip(f.loops, ((ia, k), (ia, k + 1), (ib, k + 1), (ib, k))): lp[uvl].uv = (q[0], q[1] / sides)
    if cap:
        bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = link(me, name, material)
    ob.data.set_sharp_from_angle(angle=math.radians(45))
    return ob

def lathe(profile, center, material, axis='x', steps=40, name='lathe', closed=False, rep=1, sharp=35):
    """profile: [(radius, seitlich)]"""
    bm = bmesh.new(); rings = []; uvl = bm.loops.layers.uv.new('UVMap')
    dl = [0]
    for p, q in zip(profile, profile[1:]): dl.append(dl[-1] + math.hypot(q[0] - p[0], q[1] - p[1]))
    for k in range(steps):
        a = 2 * math.pi * k / steps
        ring = []
        for r, s in profile:
            if axis == 'x': v = (s, r * math.cos(a), r * math.sin(a))
            elif axis == 'y': v = (r * math.sin(a), s, r * math.cos(a))
            else: v = (r * math.cos(a), r * math.sin(a), s)
            ring.append(bm.verts.new(Vector(v) + Vector(center)))
        rings.append(ring)
    m = len(profile)
    for k in range(steps):
        a, b = rings[k], rings[(k + 1) % steps]
        for i in range(m if closed else m - 1):
            j = (i + 1) % m
            f = bm.faces.new((a[i], a[j], b[j], b[i]))
            for lp, q in zip(f.loops, ((k, i), (k, j), (k + 1, j), (k + 1, i))): lp[uvl].uv = (q[0] / steps * rep, dl[q[1]] / dl[-1])
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = link(me, name, material)
    ob.data.set_sharp_from_angle(angle=math.radians(sharp))
    return ob

def box(center, size, material, rot=(0, 0, 0), bevel=.006, taper=1, name='box', seg=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        k = taper if v.co.z > 0 else 1
        v.co = Vector((v.co.x * size[0] * k, v.co.y * size[1] * k, v.co.z * size[2]))
    if bevel:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=seg, affect='EDGES', profile=.6)
    from mathutils import Euler
    bm.transform(Matrix.Translation(center) @ Euler([math.radians(a) for a in rot]).to_matrix().to_4x4())
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = link(me, name, material)
    ob.data.set_sharp_from_angle(angle=math.radians(40))
    return ob

def prism(outline, x0, x1, material, bevel=.006, mirror=False, name='prism'):
    """Umriss in (y,z), gezogen von x0 nach x1"""
    obs = []
    for s in ((1, -1) if mirror else (1,)):
        bm = bmesh.new()
        a = [bm.verts.new((x0 * s, y, z)) for y, z in outline]
        b = [bm.verts.new((x1 * s, y, z)) for y, z in outline]
        n = len(outline)
        bm.faces.new(a); bm.faces.new(list(reversed(b)))
        for i in range(n):
            j = (i + 1) % n
            bm.faces.new((a[j], a[i], b[i], b[j]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if bevel:
            bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=2, affect='EDGES', profile=.6)
        me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
        ob = link(me, name, material)
        ob.data.set_sharp_from_angle(angle=math.radians(40))
        obs.append(ob)
    return obs

def eloft(rings, material, sides=16, n=3, name='eloft', power=2.3):
    """rings: [(x,y,z, rx, ry)] gestapelt ueber Z, geschlossen"""
    P = catmull(rings, n)
    bm = bmesh.new(); R = []
    for p in P:
        ring = []
        for k in range(sides):
            a = 2 * math.pi * k / sides
            c, s = math.cos(a), math.sin(a)
            e = 2 / power
            ring.append(bm.verts.new((p[0] + p[3] * math.copysign(abs(c) ** e, c),
                                      p[1] + p[4] * math.copysign(abs(s) ** e, s), p[2])))
        R.append(ring)
    for a, b in zip(R, R[1:]):
        for k in range(sides):
            bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
    bm.faces.new(R[0]); bm.faces.new(R[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    return link(me, name, material)

def plate(outer, holes, x0, x1, material, bevel=.0015, axis='x', center=(0, 0, 0), res=1):
    """Blech/Gussdeckel aus 2D-Umriss mit Loechern, Punkte (y,z) bzw. (a,b)"""
    cu = bpy.data.curves.new('pl', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
    cu.extrude = max(abs(x1 - x0) / 2 - bevel, .0002); cu.bevel_depth = bevel; cu.bevel_resolution = res; cu.offset = -bevel
    for pts in [outer] + list(holes):
        sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
        for p, q in zip(sp.points, pts): p.co = (q[0], q[1], 0, 1)
    tmp = bpy.data.objects.new('pl', cu); bpy.context.scene.collection.objects.link(tmp); bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(tmp)
    m = (x0 + x1) / 2
    M = {'x': Matrix(((0, 0, 1, m), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1))), 'z': Matrix(((1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 1, m), (0, 0, 0, 1))), 'y': Matrix(((1, 0, 0, 0), (0, 0, -1, m), (0, 1, 0, 0), (0, 0, 0, 1)))}[axis]
    me.transform(Matrix.Translation(center) @ M); me.materials.clear()
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6); bm.to_mesh(me); bm.free()
    ob = link(me, 'plate', material); ob.data.set_sharp_from_angle(angle=math.radians(38))
    return ob

def circ(y, z, r, n=16, a0=0):
    return [(y + r * math.cos(a0 + 2 * math.pi * i / n), z + r * math.sin(a0 + 2 * math.pi * i / n)) for i in range(n)]

def smoothpoly(pts, n=3):
    """geschlossener runder Umriss"""
    P = [Vector(p) for p in pts]; L = len(P); out = []
    for i in range(L):
        q = catmull([P[i - 1], P[i], P[(i + 1) % L], P[(i + 2) % L]], n)[n:2 * n]; out += [(v[0], v[1]) for v in q]
    return out

def bolt(pos, axis='x', s=1, r=.006, m=None, hexa=False):
    """Innensechskant- oder Flanschschraube"""
    m = m or MATS['bolt']; h = r * .9
    pr = [(0, h * .35), (r * .5, h * .35), (r * .52, h), (r * .88, h), (r, h * .82), (r, 0)] if not hexa else [(0, h), (r * .8, h), (r * .92, h * .8), (r * .92, h * .25), (r * 1.35, h * .2), (r * 1.35, 0)]
    return lathe([(a, b * s) for a, b in pr], pos, m, axis=axis, steps=6 if hexa else 10, sharp=30)

def boxloft(sections, material, sides=16, n=4, power=4, name='bl', cap=True):
    """Kastenprofil entlang X-konstantem Pfad: [(x,y,z,breite_x,hoehe)]"""
    P = catmull(sections, n); C = [Vector(p[:3]) for p in P]; bm = bmesh.new(); R = []
    for i, c in enumerate(C):
        t = (C[min(i + 1, len(C) - 1)] - C[max(i - 1, 0)]).normalized(); sx = (Vector((1, 0, 0)) - t * t.x).normalized(); up = t.cross(sx); e = 2 / power; ring = []
        for k in range(sides):
            a = 2 * math.pi * (k + .5) / sides; co, si = math.cos(a), math.sin(a)
            ring.append(bm.verts.new(c + sx * P[i][3] / 2 * math.copysign(abs(co) ** e, co) + up * P[i][4] / 2 * math.copysign(abs(si) ** e, si)))
        R.append(ring)
    for a, b in zip(R, R[1:]):
        for k in range(sides): bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
    if cap: bm.faces.new(R[0]); bm.faces.new(R[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = link(me, name, material); ob.data.set_sharp_from_angle(angle=math.radians(42)); return ob

def boxuv(ob, tile=.09):
    me = ob.data; uv = me.uv_layers.get('UVMap') or me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        n = p.normal; a = max(range(3), key=lambda i: abs(n[i])); u, v = ((1, 2), (0, 2), (0, 1))[a]
        for li in p.loop_indices:
            c = me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv = (c[u] / tile, c[v] / tile)

def bake_ao(dist=.22, samples=40, lo=.22, gamma=1.15, skip=(), only=None):
    """Umgebungsverdeckung in Vertexfarben"""
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.device = 'CPU'
    w = sc.world or bpy.data.worlds.new('w'); sc.world = w; w.light_settings.distance = dist
    obs = [o for o in bpy.data.objects if o.type == 'MESH' and o.name not in skip] if only is None else only; bpy.ops.object.select_all(action='DESELECT')
    for o in obs:
        c = o.data.color_attributes.new('Col', 'BYTE_COLOR', 'POINT'); o.data.color_attributes.active_color = c; o.data.color_attributes.render_color_index = 0; o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]; sc.render.bake.target = 'VERTEX_COLORS'
    bpy.ops.object.bake(type='AO')
    import numpy as np
    for o in obs:
        d = o.data.color_attributes['Col'].data; a = np.empty(len(d) * 4, np.float32); d.foreach_get('color', a); a = a.reshape(-1, 4); v = lo + (1 - lo) * np.clip(a[:, :1], 0, 1) ** gamma; a[:, :3] = v; a[:, 3] = 1; d.foreach_set('color', a.ravel())

def group(name, loc, obs, parent=None, rot_x=0):
    """Objekte verschmelzen und an ein Gelenk-Empty haengen"""
    flat = []
    for o in obs:
        flat.extend(o if isinstance(o, (list, tuple)) else [o])
    e = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(e)
    e.matrix_world = Matrix.Translation(loc) @ Matrix.Rotation(rot_x, 4, 'X')
    if parent:
        e.parent = parent
        e.matrix_parent_inverse = parent['mw_inv'] if False else parent.matrix_world.inverted()
        bpy.context.view_layer.update()
    if flat:
        for o in flat:
            if not o.data.materials[0].get('own') and not o.get('own'): boxuv(o, o.data.materials[0].get('tile', .09))
        bpy.ops.object.select_all(action='DESELECT')
        for o in flat: o.select_set(True)
        bpy.context.view_layer.objects.active = flat[0]
        bpy.ops.object.join()
        j = bpy.context.view_layer.objects.active
        j.name = name + '_mesh'
        if j.data.uv_layers:
            j.data.uv_layers[0].active = True; j.data.uv_layers[0].active_render = True
        bpy.context.view_layer.update()
        j.parent = e
        j.matrix_parent_inverse = e.matrix_world.inverted()
    bpy.context.view_layer.update()
    return e

def export(path, vc='NONE'):
    import os; bd = os.path.join(os.path.dirname(os.path.dirname(path)), 'blend'); os.makedirs(bd, exist_ok=True)
    bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=os.path.join(bd, os.path.basename(path)[:-4] + '.blend'), compress=True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_apply=True,
                              export_yup=True, export_animations=False, export_image_format='AUTO', export_vertex_color=vc, export_all_vertex_colors=False)
    tris = sum(len(p.vertices) - 2 for o in bpy.data.objects if o.type == 'MESH' for p in o.data.polygons)
    print(path, 'tris', tris)

def preview(path, cam, target, size=(900, 600), lens=50, samples=24):
    """Schnelles Kontrollbild mit Cycles/CPU"""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = size
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    bg = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = (.62, .7, .8, 1); bg.inputs[1].default_value = .8
    l = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); l.data.energy = 3.5; l.data.angle = .1
    l.rotation_euler = (.7, .35, .6); sc.collection.objects.link(l)
    me = bpy.data.meshes.new('floor'); me.from_pydata([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [], [(0, 1, 2, 3)])
    f = link(me, 'floor', mat('floor', '#8d9296', 0, .8), False)
    c = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); c.data.lens = lens; sc.collection.objects.link(c)
    c.location = cam
    c.rotation_euler = (Vector(target) - Vector(cam)).to_track_quat('-Z', 'Y').to_euler()
    sc.camera = c; sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
    for o in (l, f, c): bpy.data.objects.remove(o)
