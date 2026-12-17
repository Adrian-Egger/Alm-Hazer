// Verkleinert die Blender-Exporte (assets/*.glb) und packt sie als JSON nach models/
import fs from 'node:fs'; import zlib from 'node:zlib';
import { NodeIO, Logger, VertexLayout } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { dedup, prune, weld, quantize } from '@gltf-transform/functions';
fs.mkdirSync('models', { recursive: true }); const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).setVertexLayout(VertexLayout.SEPARATE), size = {};
for (const f of fs.readdirSync('assets')) if (f.endsWith('.glb')) {
  const d = await io.read('assets/' + f); d.setLogger(new Logger(Logger.Verbosity.ERROR)); for (const a of d.getRoot().listAccessors()) if (a.getType() === 'VEC2') { const r = a.getArray(); for (let i = 0; i < r.length; i++) r[i] = Math.round(r[i] * 4096) / 4096; }
  if (f === 'props.glb' || f === 'trees.glb') await d.transform(dedup()); else await d.transform(dedup(), weld(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 14, quantizeColor: 8, quantizeGeneric: 12 }), prune({ keepAttributes: true, keepLeaves: true, keepExtras: true }));
  const b = zlib.gzipSync(Buffer.from(await io.writeBinary(d)), { level: 9 }), n = f.replace('.glb', ''); fs.writeFileSync(`models/${n}.json`, JSON.stringify({ name: f, format: 'glb+gzip', base64: b.toString('base64') })); size[n] = fs.statSync(`models/${n}.json`).size;
}
console.log(size); fs.writeFileSync('src/sizes.js', 'export default ' + JSON.stringify(size) + ';\n');
