import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Diese Kulisse bleibt beim Bikewechsel geladen. Sie teilt sich Renderer und
// Kamera mit der Fahrt, aber keine Weltkoordinaten, Schatten oder Partikel.
const lit = (color, roughness=.6, metalness=.1, extra={}) =>
  new T.MeshStandardMaterial({color, roughness, metalness, ...extra});
const unlit = (color, extra={}) => new T.MeshBasicMaterial({color,toneMapped:false,...extra});
function canvasMap(w,h,draw) {
  const c=document.createElement('canvas');
  c.width=w; c.height=h;
  const g=c.getContext('2d');
  let seed=726481;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  draw(g,w,h,random);
  const texture=new T.CanvasTexture(c);
  texture.colorSpace=T.SRGBColorSpace;
  return texture;
}

function valley() {
  // Verschiedene Kämme, Nebel im Tal und Fichten am nächsten Hang.
  return canvasMap(2048,768,(g,w,h,rand)=>{
    const sky=g.createLinearGradient(0,0,0,h*.76);
    sky.addColorStop(0,'#426384'); sky.addColorStop(.4,'#a5bacd');
    sky.addColorStop(.68,'#ffe4be'); sky.addColorStop(1,'#ffb890');
    g.fillStyle=sky; g.fillRect(0,0,w,h);
    const glow=g.createRadialGradient(1310,362,0,1310,362,430);
    glow.addColorStop(0,'#fffadaec'); glow.addColorStop(.55,'#ffbf7336');glow.addColorStop(1,'#ffb65c00');
    g.fillStyle=glow;g.fillRect(0,0,w,h);
    for(let i=0;i<100;i++){
      const x=rand()*w,y=100+rand()*245;
      g.fillStyle='rgba(255,239,222,'+rand()*.16+')';g.beginPath();
      g.ellipse(x,y,rand()*270,rand()*6,-.037,0,2*Math.PI);g.fill();
    }
    const ridge=(points,amount)=>{
      const heights=new Float32Array(w+1);
      const cut=(a,b,q)=>{
        if(b-a<2)return;
        const x=(a+b)>>1;
        heights[x]=(heights[a]+heights[b])*.5+(rand()-.5)*q;
        cut(a,x,q*.6);cut(x,b,q*.6);
      };
      for(let i=0;i<points.length;i++){
        const x=points[i][0]; heights[x]=points[i][1];
        if(i)cut(points[i-1][0],x,amount);
      }
      return heights;
    };
    const mountain=(line,top,base,trees)=>{
      const gradient=g.createLinearGradient(0,Math.min(...line),0,trees?h:590);
      gradient.addColorStop(0,top);gradient.addColorStop(1,base);
      g.fillStyle=gradient;g.beginPath();g.moveTo(0,h);
      for(let x=0;x<=w;x++)g.lineTo(x,line[x]);
      g.lineTo(w,h);g.fill();
      if(trees){
        for(let x=0;x<w;x+=3){
          const y=line[x],size=rand()*trees+7;
          g.beginPath();g.moveTo(x,y-size);g.lineTo(x+size*.19,y+6);g.lineTo(x-size*.19,y+6);g.fill();
        }
      } else {
        for(let x=0;x<w-8;x+=3) {
          const y=line[x],size=Math.max(0,370-y);
          const light=line[x+8]>y;
          g.fillStyle=light?'#ffe9d83c':'#2e45551e';g.beginPath();g.moveTo(x,y);
          g.lineTo(x+8,line[x+8]);g.lineTo(x+size*.36,y+rand()*(size+36));g.fill();
        }
      }
    };
    mountain(ridge([[0,315],[450,305],[701,192],[910,329],[1030,245],[1222,353],[1462,212],[1650,302],[1943,185],[w,270]],68),'#82909e','#fcceba');
    mountain(ridge([[0,428],[558,310],[942,419],[1177,347],[1283,412],[1709,277],[w,360]],58),'#4d6379','#c7b9b6');
    mountain(ridge([[0,356],[748,380],[1274,513],[1710,406],[w,345]],36),'#2f475f','#9da8ad',19);
    mountain(ridge([[0,431],[680,462],[1301,595],[w,437]],29),'#1c3446','#59727d',47);
    mountain(ridge([[0,552],[840,546],[1625,636],[w,527]],24),'#152a35','#152332',80);
  });
}

function concrete() {
  const map=canvasMap(512,512,(g,w,h,random)=>{
    const pixels=g.createImageData(w,h);
    for(let i=0;i<pixels.data.length;i+=4){
      const a=186+random()*35+random()*14;
      pixels.data.set([a,a,a,255],i);
    }
    g.putImageData(pixels,0,0);
    for(let i=0;i<950;i++){
      g.fillStyle='#1920271a';g.fillRect(random()*w,random()*h,random()*3,random()*2);
    }
  });
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.repeat.set(5,5);map.anisotropy=4;
  return map;
}

// Der Hintergrund ist statisch. Ein kleiner, weicher Renderdurchgang beim
// Ändern der Kamera lässt die Kanten am Bike und am Fahrer scharf.
function backdrop(renderer,room,stage) {
  const size=new T.Vector2();
  const target=new T.WebGLRenderTarget(1,1);
  const blurred=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  const screen=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const uniforms={photo:{value:target.texture},texel:{value:size}};
  const material=new T.ShaderMaterial({
    uniforms,depthTest:false,depthWrite:false,
    vertexShader:`
      varying vec2 coord;
      void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}
    `,
    fragmentShader:`
      varying vec2 coord;
      uniform sampler2D photo;
      uniform vec2 texel;
      void main(){
        vec3 col=vec3(0.);
        float weight=0.;
        for(int i=-2; i<=2; i++)for(int j=-2; j<=2; j++){
          vec2 off=vec2(float(i),float(j));
          float f=exp(-0.49*dot(off,off));
          col+=f*texture2D(photo,coord+off*texel*1.35).rgb;
          weight+=f;
        }
        col/=weight;
        vec2 delta=(coord-vec2(.66,.65))*vec2(1.,.75);
        float falloff=smoothstep(.15,.55,length(delta));
        col*=mix(vec3(.69,.78,.85),vec3(.18,.24,.31),falloff);
        col+=vec3(.037,.045,.045)*smoothstep(.42,.88,coord.y);
        gl_FragColor=vec4(col,1.);
      }
    `
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),material));
  let last='';
  renderer.domElement.addEventListener('webglcontextrestored',()=>{last='';});
  return cam=>{
    const key=[cam.aspect,cam.position.y,cam.position.z,cam.view.offsetX/innerWidth,cam.view.offsetY/innerHeight].join('|');
    if(last===key)return;
    const h=Math.min(480,Math.round(1152/cam.aspect)),w=Math.max(16,Math.round(h*cam.aspect));
    target.setSize(w,h);
    blurred.setSize(w,h);
    size.set(1/w,1/h);
    const prev=renderer.getRenderTarget();
    try{
      renderer.setRenderTarget(target);renderer.render(room,cam);
      renderer.setRenderTarget(blurred);renderer.render(screen,camera);
      stage.background=blurred.texture;
      last=key;
    }finally{renderer.setRenderTarget(prev);}
  };
}

export class WorkshopStage {
  constructor(renderer,quality) {
    const scene=this.scene=new T.Scene();
    const group=this.group=new T.Group();
    scene.add(group);
    scene.background=new T.Color(0x151f2c);
    const env=new RoomEnvironment(), gen=new T.PMREMGenerator(renderer);
    scene.environment=gen.fromScene(env,.04).texture;
    scene.environmentIntensity=.78;
    gen.dispose();env.dispose();
    const key=new T.DirectionalLight(0xffefdc,2.25);
    key.position.set(3.1,5,2.3);
    key.castShadow=quality>0;
    const size=quality===2?2048:1024;
    key.shadow.mapSize.set(size,size);
    Object.assign(key.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:1,far:12});
    key.shadow.bias=-.00026;key.shadow.normalBias=.003;key.shadow.radius=3;
    const rim=new T.DirectionalLight(0xb9dbff,2.2);rim.position.set(-2,3,-4);
    scene.add(key,key.target,rim,new T.HemisphereLight(0xc8e4ff,0x535360,.53));

    const mesh=(geo,mat,x=0,y=0,z=0,parent=scene)=>{
      const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m;
    };
    const room=new T.Scene();
    room.background=new T.Color(0x121e2c);
    room.environment=scene.environment;
    room.environmentIntensity=.39;
    const rearLamp=new T.DirectionalLight(0xffdbc1,1.5);
    rearLamp.position.set(-4,7,3);
    room.add(rearLamp,new T.HemisphereLight(0x92beee,0x151f29,.46));
    const lists=new Map();
    const box=(mat,x,y,z,w,h,d,angle=0)=>{
      if(!lists.has(mat)) lists.set(mat,[]);
      lists.get(mat).push(new T.Matrix4().makeRotationZ(angle).scale(new T.Vector3(w,h,d)).setPosition(x,y,z));
    };
    const steel=lit(0x263645,.41,.76),black=lit(0x0b1118,.58,.38);
    const nickel=lit(0x697683,.35,.72),stone=lit(0x424953,.77);
    const lamp=unlit(0xffefd7),signal=unlit(0xd7fa44),dim=unlit(0x778893);
    const grain=concrete();
    const floor=mesh(new T.PlaneGeometry(26,18),lit(0x394147,.62,.22,{map:grain}),0,-.078,0,room);
    floor.rotation.x=-Math.PI/2;
    floor.receiveShadow=false;
    for(let i=-5;i<=5;i++){
      box(black,i*1.6,-.077,0,.006,.003,14);box(black,0,-.077,i*1.6,18,.003,.006);
    }
    mesh(new T.PlaneGeometry(12,4.5),unlit(0xffffff,{map:valley()}),0,1.46,-4.32,room);
    box(steel,0,.29,-3.85,13,.74,.15);
    box(nickel,0,.68,-3.75,13,.045,.18);
    box(black,0,2.64,-3.85,13,.32,.2);
    box(steel,0,3,-3.85,13,.7,.33);
    box(black,0,1.87,-3.85,13,.03,.075);
    for(let i=-4;i<=4;i++) {
      const x=i*1.15+.18;
      box(black,x,1.56,-3.86,.047,1.85,.13);
      box(steel,x-.024,1.56,-3.79,.019,1.85,.028);
      if(i%2===0)box(steel,x,1.4,-3.71,.105,3.05,.17);
    }
    // Werkbank, Rollwagen und ein Stapel Slicks seitlich am Fenster.
    for(const s of [-1,1]) {
      box(black,s*4.44,1.55,-3.3,4.05,3.32,.32);
      for(let i=0;i<42;i++)box(steel,s*(2.45+i*.085),1.52,-3.1,.022,3.22,.07);
      box(steel,s*2.35,1.48,-3.22,.17,3.2,.35);
      box(lamp,s*2.37,1.59,-3.032,.021,1.74,.01);
      box(black,s*2.82,.38,-2.62,1.75,.88,.77);
      box(nickel,s*2.82,.83,-2.61,1.84,.041,.86);
      for(let i=0;i<2;i++)for(let j=0;j<5;j++){
        const x=s*(2.39+i*.85),y=.71-j*.151;
        box(steel,x,y,-2.22,.8,.137,.025);
        box(nickel,x,y+.05,-2.2,.74,.018,.023);
      }
      box(signal,s*2.82,.79,-2.205,1.69,.019,.01);
      box(black,s*2.94,1.94,-2.94,1.22,.56,.45);
      box(lamp,s*2.94,1.65,-2.87,1.18,.023,.24);
      for(let j=0;j<9;j++){
        const x=s*(2.45+j*.111);
        box(nickel,x,1.39,-3.032,.023,.22+.095*Math.sin(j),.02);
        box(j%4===0?signal:steel,x,1.23,-3.026,.039,.14,.035);
      }
      box(steel,s*2.73,.91,-2.65,.45,.122,.27);
      box(nickel,s*2.73,.982,-2.65,.46,.022,.28);
      box(black,s*1.35,2.77,-1.7,.1,.18,4.3);
      box(lamp,s*1.35,2.67,-1.7,.09,.015,4.3);
    }
    const slick=new T.LatheGeometry([
      [.207,.068],[.271,.068],[.295,.052],[.308,.028],[.308,-.028],[.295,-.052],[.271,-.068],[.207,-.068],[.207,.068]
    ].reverse().map(p=>new T.Vector2(...p)),44);
    const tire=lit(0x141820,.67,.08);
    for(let i=0;i<4;i++)mesh(slick,tire,1.77+i%2*.02,-.007+i*.14,-2.23,room);
    const turn=new T.CylinderGeometry(1.39,1.41,.071,128);
    mesh(turn,steel,0,-.041);
    const deck=mesh(new T.CylinderGeometry(1.37,1.37,.009,128),lit(0x383e45,.7,.39,{map:grain}),0,-.005);
    deck.receiveShadow=true;
    const ring=(r,width,mat,start=0,len=2*Math.PI)=>{
      const m=mesh(new T.RingGeometry(r-width,r,150,1,start,len),mat,0,.0001);
      m.rotation.x=-Math.PI/2;
    };
    ring(1.35,.007,dim);
    ring(1.26,.004,black);
    ring(1.31,.012,signal,-1.9,.65);
    ring(1.31,.012,signal,1.24,.65);
    ring(1.31,.012,signal,-.25,.5);
    ring(1.31,.012,signal,Math.PI-.25,.5);
    const ticks=[];
    for (let i=0;i<128;i++) {
      const t=i*Math.PI/64;
      ticks.push(new T.Matrix4().makeRotationY(t).scale(new T.Vector3(.006,.001,i%4?.021:.045))
        .setPosition(1.29*Math.sin(t),0,1.29*Math.cos(t)));
    }
    lists.set(unlit(0x92979c),ticks);
    const cube=new T.BoxGeometry();
    for(const [mat,matrices] of lists) {
      const set=new T.InstancedMesh(cube,mat,matrices.length);
      matrices.forEach((v,i)=>set.setMatrixAt(i,v));
      if(matrices===ticks)scene.add(set);else room.add(set);
    }
    this.background=backdrop(renderer,room,scene);
    const shadow=canvasMap(128,128,g=>{
      const gradient=g.createRadialGradient(64,64,0,64,64,64);
      gradient.addColorStop(0,'#00020aff');gradient.addColorStop(.45,'#05080db4');gradient.addColorStop(1,'#06080d00');
      g.fillStyle=gradient;g.fillRect(0,0,128,128);
    });
    const contact=(x,z,opacity)=>{
      const m=mesh(new T.PlaneGeometry(x,z),unlit(0xffffff,{transparent:true,map:shadow,depthWrite:false,opacity}),0,.001,0,group);
      m.rotation.x=-Math.PI/2;return m;
    };
    this.rear=contact(.31,.44,.95);
    this.front=contact(.28,.42,.95);
    this.under=contact(.95,2.55,.61);
  }

  frame(camera,view,bike,look,demo,shop) {
    const aspect=innerWidth/innerHeight, portrait=aspect<=1;
    const half=view.S.base ? view.S.s*1.485/2 : .72*view.s;
    const rider=view.r.visible, small=half<.63;
    // Das Hinterrad bildet auch beim Catwalk den Drehpunkt.
    const z=demo ? half*.37 : half;
    view.root.position.set(0,view.r0,z);
    view.root.rotation.set(demo ? view.root.rotation.x-bike.Ps : 0,0,0);
    this.rear.position.z=z;
    this.front.position.z=-half;
    this.under.position.z=demo ? z : 0;
    this.front.visible=!demo;
    this.under.scale.y=demo ? .38 : 1;
    const angle=demo?.stunt.key===1 ? 1.13 : demo ? -1.13 : -2.02;
    this.group.rotation.y=angle+look;
    const cx=portrait ? 0 : shop ? .18 : .141;
    const cy=portrait ? (shop ? .18 : .075) : .014;
    const catwalk=demo && demo.stunt.key<=2;
    const lengthwise=Math.max(0,Math.abs(Math.cos(angle+look))-.46);
    const bikeHeight=catwalk ? (small?3.29:3.46) : demo ? (small?2.95:3.17) : rider ? 2.67 : small ? 1.94 : 1.99;
    const width=demo ? 5.02 : rider ? 3.92 : small ? 3.56 : 3.67;
    const height=portrait ? Math.max(bikeHeight*(shop?2.33:1.55),2.72/aspect) :
      Math.max(bikeHeight+lengthwise*(demo ? .18:.45),width*(shop?1.12:1)/aspect);
    const focus=catwalk ? (small?1.082:1.22) : demo ? (small ? .943:1.074) : rider ? .877 : .615;
    const distance=height/(2*Math.tan(THREE_FOV*Math.PI/360));
    camera.fov=THREE_FOV;
    camera.near=.075;
    camera.position.set(0,focus+(demo ? .26 : .48),distance);
    camera.lookAt(0,focus,0);
    camera.setViewOffset(innerWidth,innerHeight,-cx*innerWidth,cy*innerHeight,innerWidth,innerHeight);
    this.background(camera);
  }
}
const THREE_FOV=28;
