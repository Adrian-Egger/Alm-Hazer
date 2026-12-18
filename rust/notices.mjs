import {execFileSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
const {packages}=JSON.parse(execFileSync("cargo",["metadata","--format-version","1",
 "--filter-platform","x86_64-pc-windows-gnu","--locked","--offline"],{encoding:"utf8",maxBuffer:8000000}));
const texts=new Map();
function add(label,file){
 const content=fs.readFileSync(file,"utf8").replace(/\r/g,"").trim();
 if(!texts.has(content))texts.set(content,[]);
 texts.get(content).push(label);
}
for(const dep of packages){
 if(!dep.source)continue;
 const dir=path.dirname(dep.manifest_path);
 const label=dep.name+" "+dep.version+" ("+(dep.license||"see license")+")";
 const files=fs.readdirSync(dir,{withFileTypes:true}).filter(e=>e.isFile()&&/^(license|copying|notice)/i.test(e.name));
 if(!files.length){
  if(dep.name.startsWith("webview2-com"))add(label,"notices/WebView2-rs-LICENSE.txt");
  else throw Error("No notices found for "+label);
 }
 for(const f of files)add(label,path.join(dir,f.name));
}
add("Three.js","../quellcode/node_modules/three/LICENSE");
add("Barlow Condensed","../quellcode/node_modules/@expo-google-fonts/barlow-condensed/LICENSE_FONT");
add("Microsoft WebView2 Loader 1.0.3800.47","notices/WebView2-LICENSE.txt");
add("Microsoft WebView2 Loader notices","notices/WebView2-NOTICE.txt");
const parts=["Alm Hazer 0.2.0  /  Third-party software notices"];
for(const [content,list] of texts)parts.push(list.join("\n")+"\n\n"+content);
fs.writeFileSync("dist/Alm-Hazer/NOTICES.txt",parts.join("\n\n"+"=".repeat(72)+"\n\n"));
