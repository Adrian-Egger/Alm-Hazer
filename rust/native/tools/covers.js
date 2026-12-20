// Browser-side bake only. The native target links the resulting PNGs.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {BikeView, SPECS, Bike} from '../../../quellcode/src/bike.js';
import {fitOf, specOf, mount} from '../../../quellcode/src/tuning.js';
import {FLEET, ORIGINAL} from '../../../quellcode/src/fleet.js';

import {systemFor} from '../../../quellcode/src/credits.js';
const roster=[...Object.keys(FLEET),...ORIGINAL];
const ids=[...roster,...roster.filter(id=>systemFor(id)).map(id=>id+'-fmf')];
const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
const bikeAtlas=canvas(4096,640*Math.ceil(ids.length/4)), fontAtlas=canvas(2048,2048);
const tiles=bikeAtlas.getContext('2d');
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.setSize(1024,640);renderer.setClearColor(0,0);
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.toneMappingExposure=.92;
const camera=new T.PerspectiveCamera(26,1.6,.02,48);
const scene=new T.Scene();
const env=new RoomEnvironment(),gen=new T.PMREMGenerator(renderer);
scene.environment=gen.fromScene(env,.04).texture;scene.environmentIntensity=.8;
gen.dispose();env.dispose();
for(const [x,y,z,tint,power] of [[3,5,2.4,0xfff0da,2.22],[-2,3,-4,0xb8deff,2.62],[0,2,5,0xffffff,.48]]){
  const light=new T.DirectionalLight(tint,power);light.position.set(x,y,z);scene.add(light);
}
scene.add(new T.HemisphereLight(0xc8e4ff,0x535360,.53));
const status=document.getElementById('status');
async function load(file){
  const encoded=window.__D['models/'+file+'.json'].base64;
  const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
  const raw=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  return (await new GLTFLoader().parseAsync(raw,'')).scene;
}

async function generate(){
  const rider=await load('rider');
  for(const [index,key] of ids.entries()){
    const id=key.replace(/-fmf$/,'');
    status.textContent=key;
    const source=await load(id+'-v4');
    const bike=new Bike({ground(){return {h:0,type:'asphalt'};}});
    const fit=fitOf({},id,{esd:key===id?'S':'A'}),spec=bike.spec=specOf(id,fit);
    const v=new BikeView(source,rider,undefined,SPECS[id]);
    mount(v,fit);bike.reset(0,0,0);v.r.visible=false;v.update(1/40,bike,{body:0},true);
    const pivot=new T.Group();
    scene.add(pivot);pivot.add(v.root);
    v.root.position.set(0,v.r0,spec.base?spec.s*1.485/2:.72*v.s);
    pivot.rotation.y=-2.115;
    camera.position.set(0,.95,4.87);
    camera.lookAt(0,.64,0);
    camera.updateMatrixWorld(true);
    pivot.updateMatrixWorld(true);
    const vp=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse);
    const box=new T.Box3(),point=new T.Vector3();
    pivot.traverseVisible(mesh=>{
      if(!mesh.geometry)return;
      const m=vp.clone().multiply(mesh.matrixWorld),pos=mesh.geometry.attributes.position;
      for(let i=0;i<pos.count;i++)box.expandByPoint(point.fromBufferAttribute(pos,i).applyMatrix4(m));
    });
    const center=box.getCenter(point);
    const zoom=1.904/Math.max(box.max.x-box.min.x,box.max.y-box.min.y);
    camera.zoom=zoom;
    camera.setViewOffset(1024,640,zoom*center.x*512,-zoom*center.y*320,1024,640);
    renderer.render(scene,camera);
    // Resolve the ground plane from both wheel centres in the final camera.
    // Shadows stay part of the static preview, independent of screen size.
    const [rear,front]=[v.wheelR,v.wheelF].map(wheel=>{
      const c=wheel.getWorldPosition(new T.Vector3());
      c.y=0;c.project(camera);
      return [(1+c.x)*512,(1-c.y)*320];
    });
    tiles.save();
    tiles.translate(index%4*1024,Math.floor(index/4)*640);
    tiles.beginPath();tiles.rect(0,0,1024,640);tiles.clip();
    const shadow=(x,y,w,h,a,r=0)=>{
      tiles.save();tiles.translate(x,y);tiles.rotate(r);tiles.scale(w,h);
      const gr=tiles.createRadialGradient(0,0,0,0,0,1);
      gr.addColorStop(0,'rgba(0,3,7,'+a+')');
      gr.addColorStop(.52,'rgba(0,3,7,'+a*.48+')');
      gr.addColorStop(1,'rgba(0,3,7,0)');
      tiles.fillStyle=gr;tiles.fillRect(-1,-1,2,2);
      tiles.restore();
    };
    const angle=Math.atan2(front[1]-rear[1],front[0]-rear[0]);
    shadow((rear[0]+front[0])/2,(rear[1]+front[1])/2-5,448,52,.73,angle);
    for(const [x,y] of [rear,front]){
      shadow(x,y-1,131,18,.89,.032);
      shadow(x,y-2,70,7,.99,.032);
    }
    tiles.drawImage(renderer.domElement,0,0);
    tiles.restore();
    camera.clearViewOffset();camera.zoom=1;camera.updateProjectionMatrix();
    scene.remove(pivot);
    source.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material?.dispose();}});
  }
  const glyphs=Array.from({length:95},(_,i)=>String.fromCodePoint(i+32)).join('')+'ÄÖÜäöüß°·³×–';
  const g=fontAtlas.getContext('2d'), widths=[];
  for(const [style,descriptor] of ['700 100px Barlow','italic 900 100px Barlow'].entries()){
    const fonts=await document.fonts.load(descriptor);
    if(!fonts.length)throw Error('Missing Barlow');
    g.font=descriptor;g.fillStyle='white';g.textBaseline='alphabetic';
    widths.push([...glyphs].map((c,i)=>{
      const x=i%16*128,y=(Math.floor(i/16)+style*8)*128;
      const measure=g.measureText(c);
      if(measure.actualBoundingBoxLeft>15||measure.actualBoundingBoxRight>111||measure.actualBoundingBoxDescent>34)throw Error('Glyph extent '+c);
      g.fillText(c,x+16,y+93);
      return +measure.width.toFixed(3);
    }));
  }
  status.textContent='OK';
  window.atlas={bikeAtlas,fontAtlas,meta:{ids,glyphs,widths}};
  for(const [name,data] of [['bikes.png',bikeAtlas],['type.png',fontAtlas],['layout.json',JSON.stringify(window.atlas.meta)]]){
    const link=document.createElement('a');
    link.download=name;link.textContent=name+' ';
    link.href=typeof data==='string'?URL.createObjectURL(new Blob([data])):data.toDataURL();
    document.body.append(link);
  }
}
generate().catch(e=>{status.textContent=e.stack||e;console.error(e);});
