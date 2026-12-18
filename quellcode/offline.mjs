import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
import {build} from 'esbuild';
import {FLEET} from './src/fleet.js';
const dev=process.argv.includes('--test');
const file='../daten.js', start='window.__D={';
let data=fs.readFileSync(file,'utf8');
if (fs.existsSync('assets')){
  const entries=[], sizes={};
  for(const [id,[,,name]] of Object.entries(FLEET)){
    const bin=fs.readFileSync('assets/'+name+'.glb');
    const payload=JSON.stringify({name:name+'.glb',format:'glb+gzip',base64:gzipSync(bin,{level:7}).toString('base64')});
    entries.push('"models/'+id+'-v4.json":'+payload+',');
    sizes[id]=payload.length;
  }
  const lines=data.slice(start.length).split('\n').filter(l=>!Object.keys(FLEET).some(k=>l.startsWith('"models/'+k+'-v4.json"')));
  fs.writeFileSync(file,start+entries.join('\n')+'\n'+lines.join('\n'));
  const current=JSON.parse(fs.readFileSync('src/sizes.js','utf8').split('export default ')[1].split(';')[0]);
  fs.writeFileSync('src/sizes.js','export default '+JSON.stringify({...current,...sizes})+';\n');
}
fs.copyFileSync('garage.html','../Spiel starten.html');
let src=fs.readFileSync('src/main.js','utf8');
if(dev)src+='\nwindow.qa={getBike,select,choose,ride,garage,IDS,ready,save,cam,scene,V,I,get mode(){return mode},get view(){return view},get B(){return B},shopOpen,fitBike,shop,renderer,GP};';
await build({stdin:{contents:src,resolveDir:process.cwd()+'/src',sourcefile:'main.js'},bundle:true,minify:true,format:'iife',outfile:'../game.js'});
if (process.argv.includes('--single')) {
  // Für den Doppelklick ohne Begleitdateien genügen die lokalen Systemschriften.
  let html = fs.readFileSync('garage.html', 'utf8').replace(/<link [^>]*fonts\.googleapis\.com[^>]*>/, '');
  for (const asset of ['daten.js', 'game.js']) {
    const js = fs.readFileSync('../' + asset, 'utf8');
    if (/<\/script/i.test(js)) throw Error('Unerwartetes Script-Ende in ' + asset);
    html = html.replace(`<script src="${asset}"></script>`, () => `<script>\n${js}\n</script>`);
  }
  fs.writeFileSync('../Alm-Hazer-Wheelies.html', html);
}
console.log('Build OK',dev);
