// Generated constants WASM and FIELDS come from the Rust build.
let current, previousSpec, previousFlex, memory;
const events=['','shift','down','ueberdreht','band','scrape','jump','thump'];
const failures=['','Lowside','Verlandet','Wand','Überschlag','Hintn obi','Haxn no oben','Quer aufkemma'];
const kinds=['','kuh','baum','haus','auto','heu','leit','zaun','mast','rentner','tunnel','reifen'];
const impacts=['','Muuuh!','Baum','Hauswand','Blechschaden','Heuballen','Leitschiene','Weidezaun','Mast','Hoit aus, Bua!','Tunnelwand'];
function query(x,y,z,traffic){
 const w=current.w;
 w.near(x,z,c=>{
  if(y<=c.h)sim.obstacle(kinds.indexOf(c.kind)>>>0,x-c.x,z-c.z,c.r,0,0,0,0,0,0);
 });
 for(const b of (traffic && current.boxesNow)||w.boxes){
  const dx=x-b.x,dz=z-b.z;
  if(y>b.top || Math.abs(dx)>b.r+1 || Math.abs(dz)>b.r+1)continue;
  sim.obstacle(kinds.indexOf(b.kind)>>>0,dx,dz,0,b.c,b.s,b.hw,b.hd,b.vx||0,b.vz||0);
 }
}
const module = new WebAssembly.Module(Uint8Array.from(atob(WASM),c=>c.charCodeAt(0)));
export const sim = new WebAssembly.Instance(module,{scene:{query,
  height:(x,z)=>current.w.ground(x,z).h,
  emit:(code,value)=>{
    if(code===3)current.overrev=Math.max(current.overrev||0,value);
    if(code===5)current.scrHit=value;
    current.emit(events[code],value);
  },
  land:(t,vn,flip,rot,dist,clean)=>current.emit('land',{t,vn,
    flips:Math.round(Math.abs(flip)/6.283+(Math.abs(flip)>4.6?.12:-.2)),
    back:flip>0, spin:Math.round(Math.abs(rot)/Math.PI)*180, dist, clean:!!clean})
}}).exports;
const fields=FIELDS;
const bools=new Set(['man','cut','wh','air','inBand','dead']);
const surfaces=['asphalt','gravel','dirt','grass','mud'];
const ptr=sim.frame(), length=sim.frame_size()/8;
if(length!==fields.length+6+8+8+32+16+22) throw Error('Rust frame layout mismatch');
function setup(m){
 const tail=m.tail || [[-.285*m.s,.49*m.s],[-.237*m.s,.655*m.s]];
 if(m.g.length>8||m.curve.length>16||tail.length>8)throw Error('Modell überschreitet das Speicherlayout');
 let k=fields.length+6;
 memory.set(m.g,k); k+=8;
 memory.set(m.pull,k); k+=8;
 memory.set(m.curve.flat(),k); k+=32;
 memory.set(tail.flat(),k); k+=16;
 memory.set([m.g.length,m.curve.length,tail.length,+!!m.auto,m.qs||0,m.limit,m.slip||0,m.idle,
   m.pb?.[1]||0,m.pb?.[2]||0,+!!m.hard,m.a,m.rolling,+!!m.knob,+!!m.two,m.c,m.pop,
   ...surfaces.map(s=>m.mu?.[s]||1)],k);
 previousSpec=m;
}
function sync(b){
 current=b;
 if(!memory || memory.buffer!==sim.memory.buffer) memory=new Float64Array(sim.memory.buffer,ptr,length);
 if(previousSpec!==b.spec)setup(b.spec);
 b.powerLoss=1-(b.health??1);
 // The rendered rear, contact points and sparks all follow the same bend.
 if(b.tailCut || b.tailBend || previousFlex){
  const m=b.spec,tail=m.tail || [[-.285*m.s,.49*m.s],[-.237*m.s,.655*m.s]];
  let k=fields.length+6+8+8+32;
  for(const [a,c] of tail){const [x,y]=b.tailPoint(a,c);memory[k++]=x;memory[k++]=y}
  previousFlex=!!(b.tailCut||b.tailBend);
 }
 for(let j=0;j<fields.length;j++) memory[j]=b[fields[j]]??0;
}
function read(b){
 if(memory.buffer!==sim.memory.buffer) memory=new Float64Array(sim.memory.buffer,ptr,length);
 for(let j=0;j<fields.length;j++){
  const name=fields[j]; b[name]=bools.has(name)?!!memory[j]:memory[j];
 }
 current=null;
}
function poseRider(b){
 const r=b.bail;
 r.p.set(b.ragX,b.ragY,b.ragZ);r.v.set(b.ragVX,b.ragVY,b.ragVZ);
 r.r.set(b.ragRX,b.ragRY,b.ragRZ);r.w.set(b.ragWX,b.ragWY,b.ragWZ);
 r.rest=b.ragRest;
}
export function separate(b){sync(b);sim.separate(Math.random(),Math.random());read(b);poseRider(b);}
export function stepRust(b,dt,i) {
 if(!b.crash)b.rollMiss(dt);
 sync(b);
 if(b.crash){sim.slide(dt);read(b);poseRider(b);return;}
 let k=fields.length;
 memory[k++]=i.gas;memory[k++]=i.brake;memory[k++]=i.rear;
 memory[k++]=i.steer;memory[k++]=i.body;memory[k]=+!!i.scrape;
 b.surf=b.w.ground(b.x,b.z).type;
 const status=sim.step(dt,Math.max(0,surfaces.indexOf(b.surf)));
 const hit=status?0:sim.contact();
 read(b);
 if(status===8)return;
 if(status)return b.doCrash(failures[status]);
 if(hit)return b.doCrash(impacts[hit]||'Eini grennt');
 b.stunt.update(dt,b);
}
const encoder=new TextEncoder(),decoder=new TextDecoder();
export function request(code,data){
 const payload=encoder.encode(JSON.stringify(data));
 const ptr=sim.reserve(payload.byteLength);
 new Uint8Array(sim.memory.buffer,ptr,payload.byteLength).set(payload);
 const n=sim.request(code);
 return JSON.parse(decoder.decode(new Uint8Array(sim.memory.buffer,sim.response(),n)));
}
const joints=['balance','thigh','knee','sway','ankle','pitch'];
const posePtr=sim.pose();
export class Catwalk{
 constructor(){
  this.data=new Float64Array(23);
  this.data[21]=.8;
  for(const name of joints)this[name]={value:name==='pitch'?.8:0,velocity:0};
 }
 update(dt,b,active,pose){
  const mem=new Float64Array(sim.memory.buffer,posePtr,23);
  mem.set(this.data);
  sim.update_pose(dt,+active,pose.key,b.acc||0,b.om||0,b.lean||0,b.lrV||0,b.st||0,b.P,b.speed);
  this.data.set(mem);
  for(let i=1;i<=4;i++)pose.weights[i]=mem[i];
  for(let i=0;i<6;i++){
   this[joints[i]].value=mem[11+i*2];
   this[joints[i]].velocity=mem[12+i*2];
  }
 }
}
const stride=sim.car_size()/8;
if(stride!==26)throw Error('Traffic layout mismatch');
export function traffic(cars,dt,bike,active){
 const base=sim.cars(cars.length);
 const mem=new Float64Array(sim.memory.buffer,base,stride*cars.length);
 for(let i=0;i<cars.length;i++){
  const c=cars[i],road=c.r.s,n=road.length,j=Math.floor(c.u)%n,a=road[j],b=road[(j+1)%n];
  mem.set([+(c.r.id==='ring'),n,c.r.step,c.u,c.dir,c.v,c.sp,c.near,
   a.x,a.h,a.z,a.dx,a.dz,b.x,b.h,b.z,b.dx,b.dz],i*stride);
 }
 sim.drive_cars(dt,bike.x,bike.z,bike.vx,bike.vz,+(active&&!bike.crash));
 for(let i=0;i<cars.length;i++){
  const c=cars[i],k=i*stride;
  c.u=mem[k+3];c.sp=mem[k+6];c.near=mem[k+7];c.bonus=mem[k+25];
  const x=mem[k+18],y=mem[k+19],z=mem[k+20],yaw=mem[k+21];
  c.g.position.set(x,y,z);
  c.g.rotation.set(mem[k+22],yaw,0,'YXZ');
  Object.assign(c.box,{x,z,c:Math.cos(yaw),s:Math.sin(yaw),top:y+1.35,vx:mem[k+23],vz:mem[k+24]});
 }
}
