apply(type,data,wheelie) {
    const out=request(2,{type,run:this.run,stats:this.stats,...data});
    this.run=out.run;
    if(out.addBike)this.data.catBikes.push(this.bike.spec.id);
    if(out.bikeDistance!==undefined)this.data.bikes[this.bike.spec.id]=out.bikeDistance;
    if(out.wheelie)Object.assign(wheelie,out.wheelie);
    for(const [key,value] of Object.entries(out.changes))this.best(key,value);
  }
  step(dt,b,tricks) {
    if(b.crash){if(this.bike)this.reset();return;}
    this.bike=b;
    this.clock+=dt;
    if(this.clock>=5)this.flush();
    const id=b.spec.id,w=tricks.act.w;
    this.apply('tick',{dt,v:b.speed,air:b.air,throttle:b.thr,surf:b.surf,lean:b.lean,man:b.man,
      tunnel:b.tun,family:family[id],two:b.spec.two,bikeDistance:this.data.bikes[id],x:b.x,z:b.z,
      spots,wheelie:w,key:b.stunt.key,age:b.stunt.age},w);
  }
  trick(key,a) {
    const id=this.bike?.spec.id;
    this.apply('trick',{key,a,poses:a.tricks?[...a.tricks]:[],newBike:!!id&&!this.data.catBikes.includes(id),count:this.data.catBikes.length});
  }
  land(flight,pose,b=this.bike){this.apply('land',{flight,pose,x:b?.x,z:b?.z});}
  combo(points,mult){this.apply('combo',{points,mult});}
  race(id,t){this.apply('race',{id,t,record:this.save.rec[id]});}
}
