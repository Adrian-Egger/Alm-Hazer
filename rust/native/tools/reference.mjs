// Refresh only on purpose. The ordinary Rust tests read committed samples;
// they never generate their own reference values or load a Wasm module.
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {specOf,fitOf} from '../../../quellcode/src/tuning.js';

const root=fileURLToPath(new URL('../../../',import.meta.url));
const buildDir=path.join(root,'rust/build');
fs.mkdirSync(buildDir,{recursive:true});
const require=createRequire(path.join(root,'quellcode/package.json'));
const {build}=require('esbuild');
const revision='58657d5',hash='a45c0797522fb777a3264e593217200cfbfe30673bbdf8472c2d11c2530125be';
const file=process.argv[2]||path.join(root,'rust/target/wasm32-unknown-unknown/release/hazer_sim.wasm');
const bytes=fs.readFileSync(file);
const bin=file.endsWith('.js')?Buffer.from(bytes.toString().match(/AGFzbQ[0-9A-Za-z+=/]{10000,}/)[0],'base64'):bytes;
assert.equal(createHash('sha256').update(bin).digest('hex'),hash,'Expected the original Windows 0.2.0 module');
const old=name=>execFileSync('git',['show',revision+':'+name],{cwd:root,encoding:'utf8'}).replaceAll('\r','');
const src=path.join(root,'quellcode/src');
const def=old('rust/sim/src/bike.rs').match(/pub struct Bike\s*\{([^}]+)\}/)[1];
const fields=Array.from(def.matchAll(/pub\s+(\w+)\s*:\s*f64/g),m=>m[1]);
const outfile=path.join(buildDir,'original.mjs');
const legacy=old('rust/bundle.mjs');
const engineAdapter=JSON.parse(legacy.match(/const code=("export function engine.*");/)[1]);
await build({
  stdin:{contents:`export {Bike,SPECS} from './bike.js';
    export {specOf,fitOf} from './tuning.js';
    export {stepRust,separate} from 'reference';`,resolveDir:src},
  define:{WASM:JSON.stringify(bin.toString('base64')),FIELDS:JSON.stringify(fields)},
  outfile,bundle:true,platform:'node',format:'esm',
  plugins:[{name:'original-0-2',setup(ctx){
    ctx.onResolve({filter:/^reference$/},()=>({path:'bridge',namespace:'frozen'}));
    ctx.onLoad({filter:/.*/,namespace:'frozen'},()=>({contents:old('rust/bridge.js').replace('Math.random(),Math.random()','0.37,0.61')}));
    ctx.onLoad({filter:/\.js$/},args=>{
      if(!args.path.startsWith(src+path.sep))return;
      const name=path.relative(src,args.path).replaceAll('\\','/');
      let contents=old('quellcode/src/'+name);
      if(name==='engine.js'){
        contents="import {request} from 'reference';\n"+contents.slice(0,contents.indexOf('function maxSpeed(S)'))+engineAdapter+contents.slice(contents.indexOf('export function ignition('));
      }
      return {contents};
    });
  }}]
});
const reference=await import(pathToFileURL(outfile));
const catalog=JSON.parse(fs.readFileSync(new URL('../assets/catalog.json',import.meta.url)));
// Keep all 20 legacy physics baselines, even the seven archived skins.
// Run the three new chassis with the corresponding old engine and every kit.
const archived=JSON.parse(fs.readFileSync(new URL('../tests/legacy-bikes.json',import.meta.url)));
const twins={rrworks:'rr555',violet:'foehn','violet-fmf':'ruby',yzworks:'yz429','yzworks-fmf':'yzfmf'};
// One segment is [ticks, gas, steering, front brake, body, rear brake, shift, scrape].
const tests=[
  {id:'Gerade',rows:[[840,1],[144,0],[180,0,0,.65],[120,0]]},
  {id:'Kurven',rows:[[280,1],[150,.48,.48],[180,.46,-.56],[102,.38,.16],[165,0,0,.58]]},
  {id:'Wheelie',rows:[[129,1],[73,1,0,0,1],[72,.22,.28,0,1],[59,.4,-.17,0,1],[72,0,0,0,0,.66],[130,.39]]},
  {id:'Schalten',manual:true,rows:[[224,1],[135,1,0,0,0,0,1],[98,1,0,0,0,0,1],[115,.03,0,.51],[178,.6,0,0,0,0,-1]]},
  {id:'Schotter',surface:1,rows:[[420,.85],[86,.36,.53,0,.5,.5],[122,.8,-.25],[83,0,0,.45]]},
  {id:'Hang',slope:[.021,-.042],surface:2,rows:[[362,1],[108,.58,.21],[124,.9,-.35],[135,0,0,.73]]},
  {id:'Wiese',surface:3,rows:[[372,1],[144,.77,.24],[105,.38,-.4],[128,0,0,.5,0,.2]]},
  {id:'Kontakt',post:[.08,-7,.41],rows:[[407,1],[149,0]]},
  {id:'Schleifen',rows:[[181,1],[149,1,0,0,1,0,0,1],[91,0,0,0,.85,.67],[89,0]]}
];
const interval=30;
let count=0,ticks=0,wheelies=0,crashes=0;
const models={};
for(const {id} of [...catalog.bikes,...catalog.systems,...archived]){
  const key=twins[id]||id;
  const s=reference.specOf(key,reference.fitOf({},key));
  // These three editions did not exist in 0.2.0. Use its matching original
  // powertrain with only the new measured contact points and wheelbase.
  if(twins[id]){
    const base=id.replace(/-fmf$/,'');
    const current=specOf(base,fitOf({},base,{esd:id===base?'S':'A'}));
    s.s=current.s;s.tail=current.tail;
  }
  const scenarios=[];
  for(const test of tests){
    const type=['asphalt','gravel','dirt','grass'][test.surface||0];
    const [sx,sz]=test.slope||[0,0];
    const road={ground:(x,z)=>({type,h:x*sx+z*sz}),near(x,z,visit){
      if(test.post)visit({x:test.post[0],z:test.post[1],r:test.post[2],kind:'mast',h:2});
    },boxes:[]};
    const b=new reference.Bike(road);
    b.spec=s;b.reset(0,0,0);b.man=!!test.manual&&!s.auto;
    b.doCrash=()=>{
      if(b.crash)return;
      const vector=()=>({set(){}});b.bail={p:vector(),v:vector(),r:vector(),w:vector()};
      reference.separate(b);
    };
    const trace=[];
    let tick=0;
    for(const [n,gas,steer=0,brake=0,body=0,rear=0,shift=0,scrape=0] of test.rows){
      if(shift && !s.auto && !b.crash){b.man=true;b.want=(b.want||0)+shift;}
      for(let j=0;j<n;j++){
        reference.stepRust(b,1/120,{gas,steer,brake,body,rear,scrape});
        tick++;ticks++;if(b.wh)wheelies++;if(b.crash)crashes++;
        if(tick%interval===0||j===n-1){
          count++;
          const sample=[tick,b.x,b.y,b.z,b.speed,b.P,b.lean,b.yaw,b.gear,+b.wh,+(b.crash>0),b.rpm,b.spin,b.spinF];
          assert(sample.every(Number.isFinite),id+' / '+test.id);
          trace.push(sample.map(x=>+x.toFixed(11)));
        }
      }
    }
    scenarios.push(trace);
  }
  models[id]={motor:key,scenarios};
}
const output={revision,hash,interval,tests,models};
console.log(Object.keys(models).length,'bikes',tests.length,'runs each',ticks,'steps',count,'samples',wheelies,'wheelie ticks',crashes,'crash ticks');
const dest=new URL('../tests/reference.json',import.meta.url);
fs.mkdirSync(new URL('.',dest),{recursive:true});
fs.writeFileSync(dest,JSON.stringify(output).replaceAll('],[[','],\n[[').replaceAll('],[' ,'],\n[')+'\n');
