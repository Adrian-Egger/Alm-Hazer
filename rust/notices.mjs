import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
const native=process.argv.includes("--native");
const name=native?"alm-hazer-native":"alm-hazer";
const folder=native?"Alm-Hazer-Phase-1":"Alm-Hazer";
const {packages,resolve}=JSON.parse(execFileSync("cargo",["metadata","--format-version","1",
 "--filter-platform","x86_64-pc-windows-gnu","--locked"],{encoding:"utf8",maxBuffer:24000000}));
// Follow only the selected artifact's dependency graph. This keeps Wry and
// the WebView loader out of the notices for the standalone native program.
const root=packages.find(p=>p.name===name && !p.source);
const nodes=new Map(resolve.nodes.map(n=>[n.id,n.deps]));
const used=new Set();
function visit(id){
 if(used.has(id))return;
 used.add(id);
 for(const dep of nodes.get(id))if(dep.dep_kinds.some(k=>k.kind!=="dev"))visit(dep.pkg);
}
visit(root.id);
const texts=new Map();
function add(label,file){
 const content=fs.readFileSync(file,"utf8").replace(/\r/g,"").trim();
 if(!texts.has(content))texts.set(content,[]);
 texts.get(content).push(label);
}
for(const dep of packages){
 if(!dep.source||!used.has(dep.id))continue;
 const dir=path.dirname(dep.manifest_path);
 const label=dep.name+" "+dep.version+" ("+(dep.license||"see license")+")";
 const files=fs.readdirSync(dir,{withFileTypes:true}).filter(e=>e.isFile()&&/^(license|copying|notice)/i.test(e.name));
 if(!files.length){
  if(dep.name.startsWith("webview2-com"))add(label,"notices/WebView2-rs-LICENSE.txt");
  else if(["profiling","spirv"].includes(dep.name)&&dep.license.includes("Apache-2.0")){
    // Both crates declare Apache-2.0 but ship no copy of that text.
    const wgpu=packages.find(p=>p.name==="wgpu"&&used.has(p.id));
    add(label+"  "+dep.repository,path.join(path.dirname(wgpu.manifest_path),"LICENSE.APACHE"));
  }else throw Error("No notices found for "+label);
 }
 for(const f of files)add(label,path.join(dir,f.name));
}
if(!native)add("Three.js","../quellcode/node_modules/three/LICENSE");
add("Barlow Condensed","../quellcode/node_modules/@expo-google-fonts/barlow-condensed/LICENSE_FONT");
if(!native)add("Microsoft WebView2 Loader 1.0.3800.47","notices/WebView2-LICENSE.txt");
if(!native)add("Microsoft WebView2 Loader notices","notices/WebView2-NOTICE.txt");
const parts=[name+" "+root.version+"  /  Third-party software notices"];
for(const [content,list] of texts)parts.push(list.join("\n")+"\n\n"+content);
fs.writeFileSync("dist/"+folder+"/NOTICES.txt",parts.join("\n\n"+"=".repeat(72)+"\n\n"));
