// Separate Werkbankbeleuchtung. Motor und Werkzeug arbeiten in Millimetern,
// Licht, Kamera und Bühnenmaße in Metern wie im Fahrspiel.
import * as T from 'three';
import {V,tau,group,mesh,box,cyl,disk,torus,line,pipe,plate,oval,batch,
        canvasMap,standard,randomStream} from './machine.js';
import {ratchet} from './motor-tools.js';

function benchMat(){
  const rand=randomStream(351);
  const t=canvasMap(2048,1536,(c,w,h)=>{
    c.fillStyle='#192329';c.fillRect(0,0,w,h);
    // Siebdruck auf einer matten, leicht genarbten Montageunterlage
    for(let i=0;i<121;i++){
      const p=24+i*20;
      c.strokeStyle=i%5?'#91b3c70f':'#a6c1cb27';c.lineWidth=i%5?.84:1.55;
      c.beginPath();c.moveTo(p,24);c.lineTo(p,h-24);c.moveTo(24,p);c.lineTo(w-24,p);c.stroke();
    }
    const im=c.getImageData(0,0,w,h);
    for(let i=0;i<im.data.length;i+=4){
      const f=rand()*11-5;for(let j=0;j<3;j++)im.data[i+j]+=f;
    }
    c.putImageData(im,0,0);
    for(let i=0;i<680;i++){
      const x=w*rand(),y=h*rand();
      c.strokeStyle=i%3?'#98c6dc0f':'#080a0c42';c.lineWidth=.6+1.6*rand();
      c.beginPath();c.moveTo(x,y);c.lineTo(x+153*(rand()-.5),y+134*(rand()-.5));c.stroke();
    }
    c.lineWidth=4;c.strokeStyle='#596364';c.strokeRect(25,25,w-50,h-50);
    for(const [x,y,a,b] of [[48,48,1,1],[w-48,48,-1,1],[w-48,h-48,-1,-1],[48,h-48,1,-1]]){
      c.strokeStyle='#c2df4c';c.lineWidth=5;c.beginPath();c.moveTo(x+a*95,y);c.lineTo(x,y);c.lineTo(x,y+72*b);c.stroke();
    }
    for(const s of [-1,1]){
      c.save();c.translate(w/2,h/2);c.rotate(s*Math.PI/2);
      c.fillStyle='#bacbc9';c.font='700 18px "Barlow Condensed",sans-serif';
      for(let i=-54;i<=54;i++){
        c.fillRect(i*12,594,i%5===0?2.3:1.2,i%5===0?21:10);
        if(i%5===0)c.fillText(String(Math.abs(i)),i*12-6,637);
      }
      c.fillStyle='#7d939b';c.font='italic 900 48px "Barlow Condensed",sans-serif';c.fillText('ALM HAZER',-570,576);
      c.fillStyle='#c8e44a';c.fillRect(-570,584,184,3);c.restore();
    }
    c.translate(w*.5,h*.5);
    c.strokeStyle='#7695a348';c.lineWidth=2;
    for(const r of [321,334]){c.beginPath();c.arc(0,0,r,0,tau);c.stroke()}
    for(let i=0;i<72;i++){
      c.rotate(tau/72);c.fillStyle=i%9===8?'#d9f36f8c':'#a2bfc267';
      c.fillRect(-1,339,i%9===8?4:2,i%9===8?20:8);
    }
  });
  return standard('#ffffff',.84,.045,{map:t});
}

function contact(g,x,y,z,w,d,opacity=.72){
  const t=canvasMap(128,128,c=>{
    const a=c.createRadialGradient(64,64,3,64,64,64);
    a.addColorStop(0,'#000');a.addColorStop(.4,'#000c');a.addColorStop(.67,'#0005');a.addColorStop(1,'#0000');
    c.fillStyle=a;c.fillRect(0,0,128,128);
  });
  const mat=new T.MeshBasicMaterial({color:'#05070a',map:t,transparent:true,opacity,depthWrite:false,toneMapped:false});
  const o=mesh(g,new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),mat,x,y,z);
  o.castShadow=o.receiveShadow=false;
}

function illumination(scene,hdr,quality,wide){
  scene.environment=hdr;scene.environmentIntensity=wide?.56:.54;
  const key=new T.DirectionalLight('#fff0dc',2.24);
  key.position.set(1.35,2.1,-.82);key.castShadow=quality>0;
  const side=wide?1.67:.48,res=quality===2?2048:1024;
  key.shadow.mapSize.set(res,res);
  Object.assign(key.shadow.camera,{left:-side,right:side,top:side,bottom:-side,near:.12,far:6});
  key.shadow.normalBias=wide?.0015:.00031;key.shadow.bias=-.000045;key.shadow.radius=2.7;
  const edge=new T.DirectionalLight('#a2c9ff',2.15);edge.position.set(-1.6,1.36,2);
  const fill=new T.DirectionalLight('#fff1dd',.82);fill.position.set(-1,.36,-1);
  scene.add(key,key.target,edge,fill,new T.HemisphereLight('#cfdeff','#424043',.42));
  scene.background=new T.Color('#121922');
  scene.fog=wide?new T.FogExp2('#121923',.133):new T.Fog('#111821',1.04,3.54);
}

// Die Stecknüsse stehen abseits des aktiven Bauteils.
function tableTools(g,m){
  const rail=group(g,-332,3,-74);rail.rotation.y=.04;
  box(rail,m.black,0,2,0,60,8,325,3);
  box(rail,m.accent,0,6,0,48,5,316,2);
  for(let i=0;i<9;i++){
    const z=-133+28*i+.84*i*i,r=8.9+i*.89,h=i<5?28:38;
    disk(rail,m.chrome,'y',0,h/2+8,z,r,h,1.1,r*.69,25);
    disk(rail,m.steel,'y',0,h+4.5,z,r*.72,6,.45,r*.51,6);
    disk(rail,m.dark,'y',0,h-4,z,r*.7,6,.65,0,12);
    torus(rail,m.titan,'y',0,17,z,r,.58,22);
    torus(rail,i<5?m.blue:m.accent,'y',0,14,z,r,.97,22);
  }
  batch(rail);
  const socket=ratchet(m,'Nuss 13');g.add(socket);
  socket.position.set(-234,18,-111);socket.rotation.set(0,.15,-1.57);
  const driver=ratchet(m,'Kreuzschlitz');g.add(driver);
  driver.position.set(164,13,-315);driver.rotation.set(1.57,0,-.17);
  for(let j=0;j<3;j++){
    const pad=group(g,-125+58*j,2,325+j*7);
    pad.rotation.y=(j-.5)*.11;
    const r=7.6+1.9*j;
    box(pad,m.steel,0,3,-27,10+j,6,137,2.5);
    disk(pad,m.cut,'y',0,3,-104,r+4,7,1,r,12);
    box(pad,m.titan,0,6,-27,5,1.2,101,.46);
    for(const s of [1,-1])pipe(pad,m.chrome,5,[[0,3,35],[s*r,3,46],[s*(r+3),3,56],[s*r,3,69]]);
    batch(pad);
  }
  const bowl=group(g,255,1,245);
  disk(bowl,m.black,'y',0,4,0,66,8,2);
  disk(bowl,m.steel,'y',0,7,0,67,6,1.6);
  disk(bowl,m.graphite,'y',0,10,0,65,2,.81);
  disk(bowl,m.light,'y',0,16,0,67,15,.8,64);
  torus(bowl,m.chrome,'y',0,24,0,66,1.76);
  for(const [x,z,r] of [[18,24,8],[6,-14,10],[-24,-8,8],[-19,11,6]]){
    disk(bowl,m.copper,'y',x,12,z,r,1.6,.24,r*.72);
  }
  batch(bowl);
  return bowl;
}

export function motorStage(model,env,quality){
  const scene=new T.Scene(),desk=group(scene),stage=group(scene);
  illumination(scene,env,quality,false);
  stage.add(model.root);
  const bounds=new T.Box3().setFromObject(model.root),center=bounds.getCenter(V());
  model.root.position.set(-center.x,0,-center.z);
  const floor=bounds.min.y-.029,m=model.mats;
  desk.position.y=floor;desk.scale.setScalar(.001);
  box(desk,m.graphite,0,-48,0,3150,83,2050,6).receiveShadow=true;
  box(desk,m.black,0,-3,0,924,9,688,4);
  const pad=mesh(desk,new T.PlaneGeometry(912,684).rotateX(-Math.PI/2),benchMat(),0,1.64,0);
  pad.castShadow=false;
  contact(desk,0,1.7,0,459,392,.89);
  const bowl=tableTools(desk,m);
  const reach=176*model.dims.k;
  bowl.position.set(reach+14,1,reach);
  const block=group(desk);
  const {W,Z,C}=model.dims;
  const ray=new T.Raycaster(),up=V(0,1,0);
  model.root.updateMatrixWorld(true);
  for(const s of [-1,1]){
    const x=s*W*.68;
    box(block,m.black,x,8,0,22,12,Math.max(124,Z*1.95),3);
    box(block,m.graphite,x,17,0,19,12,Math.max(120,Z*1.9),2.65);
    box(block,m.seal,x,28,0,18,16,Math.max(114,Z*1.85),2.55);
    // Auflager bis an die tatsächlich geneigte Gehäusekontur stellen.
    for(const z of [-Z*.44,0,Z*.44]){
      ray.set(V(x*.001,floor,z*.001),up);
      const hit=ray.intersectObjects([model.P.caseL,model.P.caseR],true)[0];
      if(!hit)continue;
      const top=(hit.point.y-floor)*1000+3;
      if(top>30)box(block,m.seal,x,(top+29)/2,z,19,top-29,23,2);
    }
    for(const q of [-1,1])box(block,m.accent,x,17,q*Math.max(60,Z*.95),15,4,1.6,.65);
  }
  box(block,m.steel,0,15,0,W*1.43,11,C*1.12,2);
  batch(block);
  const back=group(desk);
  for(const s of [-1,1]){
    for(let i=-2;i<3;i++){
      const z=970*i;
      box(back,m.black,620*s,240,z,128,548,916,12);
      for(let j=0;j<5;j++){
        box(back,j===4?m.graphite:m.dark,550*s,37+j*98,z,34,88,896,4);
        box(back,m.steel,524*s,63+j*98,z,24,12,778,4);
      }
      box(back,m.accent,529*s,506,z,9,9,896);
    }
    box(back,m.graphite,0,330,530*s,1260,715,48);
    for(let j=-1;j<2;j++)box(back,m.black,280*j,210,503*s,261,380,92,11);
  }
  // Größerer Orbit-Radius beim 500er. Kulisse hinter den Rand des Tisches.
  back.scale.set(4.1,2.4,4.1);
  back.position.y=-250;
  batch(back);back.traverse(o=>o.castShadow=false);
  const clean=new T.Color('#111720');
  const studio=new T.Scene();illumination(studio,env,quality,false);
  studio.background=clean;studio.fog=null;
  return {scene,studio,desk,stage,bowl,floor,center,block};
}

export function bikeStage(group_,env,q,m){
  const scene=new T.Scene();illumination(scene,env,q,true);
  scene.add(group_);
  const ground=mesh(scene,new T.PlaneGeometry(24,24).rotateX(-Math.PI/2),standard('#282e35',.78,.17));
  ground.castShadow=false;
  const mat=mesh(scene,new T.PlaneGeometry(3.35,2.48).rotateX(-Math.PI/2),benchMat(),0,.001,0);
  mat.rotation.y=Math.PI/2;mat.castShadow=false;
  contact(scene,0,.003,0,1.75,2.72);
  const top=.395,desk=group(scene);
  // Der Orbit kann außerhalb der Arbeitsbucht liegen. Alle Schränke
  // stehen deshalb hinter dem maximalen Kameraradius.
  const shop=group(scene);
  for(const s of [-1,1]){
    box(desk,m.lid,0,.04,s*.137,.44,.066,.059,.009);
    for(const q of [-1,1])line(desk,m.accent,[q*.141,.067,s*.137],[-q*.115,top-.036,s*.095],.018);
    box(desk,m.seal,0,top-.009,s*.096,.34,.018,.062,.007);
    for(let j=-2;j<3;j++){
      box(shop,m.graphite,j*1.33,1.1,s*2.35,1.31,2.54,.41,.026);
      box(shop,m.steel,j*1.33,1.19,s*2.13,1.15,.019,.012);
      box(shop,m.accent,j*1.33,.28,s*2.13,1.29,.03,.012);
    }
    box(shop,m.black,s*2.46,.65,0,.78,1.3,4);
    for(let k=0;k<8;k++)box(shop,m.lid,s*2.08,.12+k*.14,0,.12,.128,3.98,.007);
    box(shop,m.steel,s*2.36,1.26,0,.91,.08,4.1,.009);
  }
  box(desk,m.black,0,top-.04,0,.34,.035,.28,.009);
  shop.scale.set(4.4,1.35,4.4);
  batch(shop);shop.traverse(o=>o.castShadow=false);
  batch(desk);
  return scene;
}
