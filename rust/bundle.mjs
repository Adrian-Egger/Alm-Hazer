import {createRequire} from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
process.chdir(root);
const {build}=createRequire(path.resolve('../quellcode/package.json'))('esbuild');
const wasm=fs.readFileSync('target/wasm32-unknown-unknown/release/hazer_sim.wasm');
const definition=fs.readFileSync('sim/src/bike.rs','utf8').match(/pub struct Bike\s*\{([^}]+)\}/)[1];
const fields=Array.from(definition.matchAll(/pub\s+(\w+)\s*:\s*f64/g),m=>m[1]);
fs.mkdirSync('build',{recursive:true});
function between(source,start,end,replacement){
 const i=source.indexOf(start),j=source.indexOf(end,i+1);
 if(i===-1||j===-1)throw Error('Source adapter is outdated: '+start);
 return source.slice(0,i)+replacement+source.slice(j);
}
const plugin={name:'hazer-rust',setup(ctx){
 ctx.onResolve({filter:/^hazer-bridge$/},()=>({path:path.resolve('bridge.js')}));
 ctx.onLoad({filter:/[\\/]wheelie\.js$/},args=>{
  const js=fs.readFileSync(args.path,'utf8');
  const pose=between(js,'// Gedämpfte','export class WheeliePose','');
  return {contents:"import {Catwalk} from 'hazer-bridge';\n"+pose.slice(0,pose.indexOf('    // Zwei gekoppelte'))+'    this.cat.update(dt,bike,active,this);\n  }\n}'};
 });
 ctx.onLoad({filter:/[\\/]tuning\.js$/},args=>{
  const js=fs.readFileSync(args.path,'utf8');
  return {contents:"import {sim} from 'hazer-bridge';\n"+js.replace(/export const coinsFor = .*?;/,'export const coinsFor = m => sim.wheelie_credits(m);')};
 });
 ctx.onLoad({filter:/[\\/]credits\.js$/},args=>{
  const js=fs.readFileSync(args.path,'utf8');
  return {contents:"import {sim} from 'hazer-bridge';\n"+js.replace('save.coins-=item.price;','save.coins=sim.spend(save.coins,item.price);').replace('Math.floor(save.distanceCredit/250)','sim.distance(save.distanceCredit)/10')};
 });
 ctx.onLoad({filter:/[\\/]quests\.js$/},args=>{
  const catalog=fs.readFileSync(args.path,'utf8');
  return {contents:"import {request} from 'hazer-bridge';\n"+
   catalog.slice(0,catalog.indexOf('  add(key, delta=1)')).replace('disciplines:new Set(), peaks:new Set(), clean:0','')+
   fs.readFileSync('quest-adapter.inc','utf8')};
 });
 ctx.onLoad({filter:/[\\/]engine\.js$/},args=>{
  const js=fs.readFileSync(args.path,'utf8');
  const code="export function engine(id,fit,gain,knob=false){const [key,trim]=driveOf(id,fit); const s=request(1,{motor:motors[key],auto:key==='puch'||key==='puchti',fit,gain,trim,knob});s.red=s.limit.toLocaleString('de-AT');return s;}\n";
  return {contents:"import {request} from 'hazer-bridge';\n"+between(js,'function maxSpeed(S)','export function ignition(',code)};
 });
 ctx.onLoad({filter:/[\\/]main\.js$/},args=>{
  let js="import {request as gameRequest,traffic as stepTraffic} from 'hazer-bridge';\n"+fs.readFileSync(args.path,'utf8');
  js=between(js,'function stepCars(dt) {','  B.boxesNow = B.boxesNow',`function stepCars(dt){
    stepTraffic(cars,dt,B,mode==='ride');
    for(const c of cars)if(c.bonus){
      T.add('Knapp vorbei',c.bonus,'car');
      save.cars=(save.cars||0)+1;
      if(save.cars>=5)goal('car');
    }
`);
  js=between(js,'  end(key, a) {','  step(dt) {',fs.readFileSync('scoring.inc','utf8')+'\n');
  js=between(js,'    quests.land(L,','  total() {',`    quests.land(L,this.pose,B);
    this.award({type:'land',flight:L,d:L.dist,pose:this.pose});
    this.pose={};
  },
`);
  js=between(js,'  bank() { const p =',' save.pts += p;',`  bank() {
    const score=gameRequest(3,{type:'combo',sum:this.sum,mult:this.mult});
    const p=score.combo;
    if(p>0){quests.combo(p,this.mult);coins(score.credits);`);
  js=between(js,"if (p >= 5000) goal('c5');","store(); sound.bank(p);","for(const id of score.goals)goal(id);");
  js=between(js,'  const off = Math.sqrt(best)',"  e.classList.add('on'); e.textContent = DR.on",fs.readFileSync('racing.inc','utf8')+'\n');
  return {contents:between(js.replace('window.__sm = {','window.__sm = { ids: IDS,'),'const store =','if (!save.gschenk)',"const store=()=>{const json=JSON.stringify(save);window.ipc.postMessage('save:'+json);try{localStorage.setItem('gatsch-v1',json)}catch{}};\n")};
 });
 ctx.onLoad({filter:/[\\/]bike\.js$/},args=>{
  const js=fs.readFileSync(args.path,'utf8');
  return {contents:"import {stepRust,separate} from 'hazer-bridge';\n"+between(js,'  step(dt, I) {','// ---------------------------------------------------------------- Sichtbares Modell',`  step(dt,I) {stepRust(this,dt,I);}
  doCrash(why) {
    if(this.crash)return;
    this.stunt=new WheeliePose();this.why=why;
    this.bail={p:new V3(),v:new V3(),r:new THREE.Euler(),w:new V3()};
    separate(this);this.emit('crash',why);
  }
}
`)};
 });
}};
const desktop = !process.argv.includes('--test');
const bundle=(entry,outfile)=>build({entryPoints:[entry],outfile,bundle:true,plugins:[plugin],
 format:desktop?'iife':'esm',platform:desktop?'browser':'node',minify:desktop,
 define:{WASM:JSON.stringify(wasm.toString('base64')),FIELDS:JSON.stringify(fields),
  ...(!desktop ? {'import.meta.url':JSON.stringify(new URL('../quellcode/',import.meta.url).href)} : {})}});
if(desktop){
 await bundle('../quellcode/src/main.js','build/game.js');
 const template=fs.readFileSync('../Spiel starten.html','utf8');
 fs.writeFileSync('build/index.html',template.replace('<script src="daten.js">','<script src="desktop.js"></script>\n<script src="daten.js">'));
}else {
 for(const name of ['rig-test','camera-test','wheelie-test','catwalk-test','speed-test','quest-test','map-test','wear-test','engine-plan-test','scrape-test','workshop-test']){
  await bundle('../quellcode/'+name+'.mjs','build/'+name+'.mjs');
  await import('./build/'+name+'.mjs');
 }
}
