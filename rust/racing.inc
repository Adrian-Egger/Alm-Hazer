const state=gameRequest(4,{track:L.r?.id,dt,near:br.id,index:bi,len:br.s.length,
    width:br.w,distance:Math.sqrt(best),last:L.last,acc:L.acc,t:L.t,on:L.on,out:L.out});
  Object.assign(L,state,{r:!state.track?null:state.track===br.id?br:L.r});
  if(state.finish>0){
    const t=state.finish,record=save.rec[br.id];
    quests.race(br.id,t);
    save.pts+=1500;
    $('pts').textContent=fmt(save.pts);
    const improved=!record||t<record;
    if(improved)save.rec[br.id]=t;
    toast(br.name+' · '+(improved?'Neue Bestzeit ':'')+sec(t));
    store();sound.bank(3000);
    if(state.goal)goal(br.id);
  }
  const e=$('lap');e.classList.toggle('on',!!L.r);
  if(L.r)e.textContent=L.r.name+'  '+(L.on?sec(L.t):'Über den Start fahren')+(save.rec[L.r.id]?'  Best '+sec(save.rec[L.r.id]):'');
}
const DR={on:0,t:0};
function drag400(dt){
  const e=$('lap');
  const state=gameRequest(5,{dt,on:DR.on,t:DR.t,speed:B.speed,x:B.x,dz:B.z-FELD.z,crash:!!B.crash});
  Object.assign(DR,state);
  if(!state.visible)return;
  if(state.finish){
    const improved=!save.rec.drag||DR.t<save.rec.drag;
    quests.race('drag',DR.t);
    save.pts+=1000;
    $('pts').textContent=fmt(save.pts);
    if(improved)save.rec.drag=DR.t;
    store();sound.bank(3000);
    DR.txt='400 m · '+DR.t.toFixed(2).replace('.',',')+' s mit '+Math.round(B.speed*3.6)+' km/h';
    toast((improved?'Neue Bestzeit! ':'')+DR.txt);
    if(state.goal)goal('drag');
  }
