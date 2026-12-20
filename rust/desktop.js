// The only privileged operations available to the renderer are fixed shell commands.
(()=>{
 const host=window.almDesktop;
 const post=message=>window.ipc.postMessage(message);
 const $=id=>document.getElementById(id);
 function error(reason){
  const detail=String(reason?.stack || reason?.message || reason).slice(0,2000);
  post('error:'+detail);
  if($('msg')) $('msg').textContent='Startfehler · '+detail.slice(0,150);
 }
 addEventListener('error',e=>{if(e.message)error(e.error||e.message)});
 addEventListener('unhandledrejection',e=>error(e.reason));
 if(host.check) {window.__hold=true;localStorage.clear();localStorage.setItem('gatsch-q','0');post('verify:Load');}
 if(host.profile && (host.check || !sessionStorage.getItem('alm-seeded')))localStorage.setItem('gatsch-v1',host.profile);
 sessionStorage.setItem('alm-seeded','1');
 window.almSaveError=()=>{$('panelInfo').textContent='Fehler beim Speichern';$('settingsB').style.color='orange';};
 const full=document.createElement('button'),exit=document.createElement('button');
 window.setAlmFull=on=>{host.full=on;full.textContent='F11   ·   '+(on?'Fenstermodus':'Vollbild');};
 window.setAlmFull(host.full);
 full.onclick=()=>post('full');
 exit.textContent='Spiel beenden';
 exit.onclick=()=>post('quit');
 full.id='fullscreen';exit.id='quit';$('settingsActions').prepend(full,exit);
 $('settingsB').title='Einstellungen · Vollbild · Beenden';
 document.title='Alm Hazer';
 addEventListener('keydown',e=>{
  if(e.code==='F11'||(e.altKey&&e.code==='Enter')){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)post('full');}
 },true);
 if(host.check) addEventListener('DOMContentLoaded',async()=>{
  try{
   const game=window.__sm;
   if(!game)throw Error('Missing game module');
   post('verify:Loading 3D world');
   await game.ready;
   if(game.mode!=='garage')throw Error($('msg')?.textContent||'Garage');
   if(!$('gs').textContent.endsWith('/116'))throw Error('Quest count');
   if(host.restore){
    if(!host.profile || !game.save.quests.done.includes('left-1') || game.save.coins<720)throw Error('Profile not restored');
    let assets=0;
    for(const id of game.ids){
     const model=await game.getBike(id);
     if(!model.wheelF || !model.wheelR || !model.r)throw Error('Missing bike parts '+id);
     assets++;
    }
    if(assets!==16)throw Error('Incomplete bike list');
    const credits=game.save.coins;
    const input=await window.checkGarage(game);
    post('verify:OK '+JSON.stringify({restored:true,credits,quests:game.save.quests.done,assets,input}));
    return;
   }
   $('walkPreview').click();
   for(let i=0;i<30;i++)game.tick(1/40);
   game.renderer.render(game.scene,game.cam);
   const triangles=game.renderer.info.render.triangles;
   if(!triangles)throw Error('No rendered objects');
   $('questB').click();
   document.querySelector('.quest').click();$('exitPanel').click();
   post('verify:Garage ready');
   game.ride('feld');
   const b=game.B;
   const move=(body,gas,rear=0)=>{
    game.in={gas,body,rear,brake:0,steer:0,pose:''};
    game.tick(1/40);
   };
   for(let i=0;i<80&&b.P-b.Ps<.72;i++)move(1,1);
   if(!b.wh)throw Error('No wheelie');
   b.stunt.toggle(1,b);
   for(let i=0;i<108;i++){
    const a=b.P-b.Ps;
    move(1,+(a<.76||b.speed<6),+(a>.85&&b.om>-.23));
   }
   if(!b.wh||b.stunt.key!==1)throw Error('Catwalk');
   game.renderer.render(game.scene,game.cam);
   for(let i=0;i<95;i++)move(0,0);
   if(!game.save.quests.done.includes('left-1'))throw Error('Landing quest');
   if(!(game.T.total()>0 || game.save.pts>0))throw Error('Missing trick points');
   game.T.bank();
   b.doCrash('Diagnose');
   move(0,0);
   if(!b.bail || !Number.isFinite(b.bail.p.y))throw Error('Rider separation');
   game.renderer.render(game.scene,game.cam);
   for(let i=0;i<110;i++)move(0,0);
   if(b.crash || !Number.isFinite(b.x+b.y+b.z))throw Error('Failed to respawn');
   game.garage();
   post('verify:OK '+JSON.stringify({triangles,respawn:true,mode:game.mode,bike:b.spec.id,roads:game.world.roads.length,quests:$('gs').textContent,completed:game.save.quests.done,credits:game.save.coins,renderer:game.renderer.getContext().getParameter(0x1F02)}));
  }catch(e){error(e)}
 });
})();
