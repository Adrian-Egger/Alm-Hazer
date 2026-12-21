import fs from 'node:fs';
import {gzipSync} from 'node:zlib';
import {build} from 'esbuild';
import {REPLACED} from './src/roster.js';
import {FLEET} from './src/fleet.js';
const dev=process.argv.includes('--test');
const file='../daten.js', start='window.__D={';
let data=fs.readFileSync(file,'utf8');
if (!process.argv.includes('--ui') && fs.existsSync('assets')){
  const entries=[], sizes={};
  for(const [id,[,,name]] of Object.entries(FLEET)){
    const bin=fs.readFileSync('assets/'+name+'.glb');
    const payload=JSON.stringify({name:name+'.glb',format:'glb+gzip',base64:gzipSync(bin,{level:7}).toString('base64')});
    entries.push('"models/'+id+'-v4.json":'+payload+',');
    sizes[id]=payload.length;
  }
  const replace=[...Object.keys(FLEET),...Object.keys(REPLACED)];
  const lines=data.slice(start.length).split('\n').filter(l=>!replace.some(k=>l.startsWith('"models/'+k+'-v4.json"')));
  fs.writeFileSync(file,start+entries.join('\n')+'\n'+lines.join('\n'));
  const current=JSON.parse(fs.readFileSync('src/sizes.js','utf8').split('export default ')[1].split(';')[0]);
  for(const key of Object.keys(REPLACED))delete current[key];
  fs.writeFileSync('src/sizes.js','export default '+JSON.stringify({...current,...sizes})+';\n');
}
// Schrift und Lizenz mitliefern, damit das Menü auch offline gleich aussieht.
const fontDir = 'node_modules/@expo-google-fonts/barlow-condensed/';
const fonts = ['500Medium','700Bold','800ExtraBold_Italic','900Black_Italic'].map(name => {
  const data = fs.readFileSync(fontDir + name + '/BarlowCondensed_' + name + '.ttf', 'base64');
  return `@font-face{font-family:"Barlow Condensed";font-weight:${name.slice(0,3)};font-style:${name.endsWith('Italic')?'italic':'normal'};src:url(data:font/ttf;base64,${data}) format("truetype")}`;
}).join('\n');
const css = '/*\n'+fs.readFileSync(fontDir+'LICENSE_FONT','utf8')+'\n*/\n'+fonts+'\n'+fs.readFileSync('menu.css','utf8')+'\n'+fs.readFileSync('workshop.css','utf8');
const template = fs.readFileSync('garage.html','utf8').replace('/*GARAGE_CSS*/',()=>css);
fs.writeFileSync('../Spiel starten.html', template);
let src=fs.readFileSync('src/main.js','utf8');
if(dev)src+='\nwindow.qa={get repair(){return repair},enterRepair,leaveRepair,nearestShop,wear,get workshop(){return workshop},getBike,select,choose,ride,garage,IDS,ready,save,cam,get scene(){return mode===\'repair\'?repair.scene:mode===\'garage\'?workshop.scene:scene},V,I,rideCam,changeCamera,get world(){return world},get mode(){return mode},get view(){return view},get B(){return B},shopOpen,fitBike,shop,renderer,GP,quests,menu,spawn};';
await build({stdin:{contents:src,resolveDir:process.cwd()+'/src',sourcefile:'main.js'},bundle:true,minify:true,format:'iife',outfile:'../game.js'});
if (process.argv.includes('--single')) {
  let html = template;
  for (const asset of ['daten.js', 'game.js']) {
    const js = fs.readFileSync('../' + asset, 'utf8');
    if (/<\/script/i.test(js)) throw Error('Unerwartetes Script-Ende in ' + asset);
    html = html.replace(`<script src="${asset}"></script>`, () => `<script>\n${js}\n</script>`);
  }
  fs.writeFileSync('../Alm-Hazer-Wheelies.html', html);
}
console.log('Build OK',dev);
