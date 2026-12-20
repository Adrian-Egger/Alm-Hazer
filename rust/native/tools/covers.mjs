import {createRequire} from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../../../',import.meta.url));
const buildDir=path.join(root,'rust/build'),nm=path.join(root,'quellcode/node_modules');
const {build}=createRequire(path.join(root,'quellcode/package.json'))('esbuild');
fs.mkdirSync(buildDir,{recursive:true});
await build({entryPoints:[fileURLToPath(new URL('./covers.js',import.meta.url))],outfile:path.join(buildDir,'covers.js'),nodePaths:[nm],bundle:true,format:'iife'});
function face(name){
 const font=fs.readFileSync(path.join(nm,'@expo-google-fonts/barlow-condensed',name,'BarlowCondensed_'+name+'.ttf'),'base64');
 return '@font-face{font-family:Barlow;font-weight:'+name.slice(0,3)+';font-style:'+(name.includes('Italic')?'italic':'normal')+';src:url(data:font/ttf;base64,'+font+')}';
}
fs.writeFileSync(path.join(buildDir,'covers.html'),`<!doctype html><meta charset="utf-8"><style>${face('700Bold')}${face('900Black_Italic')}</style>
<p id="status">…</p><script src="../../daten.js"></script><script src="covers.js"></script>`);
console.log('Open rust/build/covers.html in Chromium and save the three files into rust/native/assets.');
