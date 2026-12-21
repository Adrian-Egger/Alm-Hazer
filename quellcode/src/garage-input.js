// Reihen werden aus dem tatsächlichen Layout gebildet. Damit bleiben auch
// umgebrochene Farbpaletten und gefilterte Quests am Controller erreichbar.
export function garageInput({root,dialog,actions}) {
  const hints=Array.from(root.querySelectorAll('kbd[data-pad]'),el=>[el,el.textContent]);
  let device, lastDir='', repeatAt=0;
  function setDevice(value) {
    if(device===value)return;
    device=value;
    root.dataset.device=value;
    for(const [el,text] of hints)el.textContent=value==='pad'?el.dataset.pad:text;
  }
  window.addEventListener('pointerdown',()=>setDevice('mouse'),true);
  setDevice('mouse');
  const enabled=el=>el && !el.disabled && el.offsetWidth>0;
  const current=()=>{
    const active=document.activeElement;
    if((dialog.open?dialog:root).contains(active)&&active.tagName==='BUTTON'&&enabled(active))return active;
    return null;
  };
  function focus(el) {
    if(!enabled(el))return;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
  }
  function rows() {
    const groups=[];
    const zones=dialog.open?[dialog]:[root.querySelector('header'),...root.querySelectorAll('#spec,.angle,#shop > .tabs,#shopIn,#shop .foot,#panel > .panelHead,#panel > section,footer')];
    for(const zone of zones) {
      if(!zone.offsetWidth)continue;
      const lines=[];
      for(const el of zone.querySelectorAll('button:enabled')) {
        if(!enabled(el))continue;
        const r=el.getBoundingClientRect();
        const y=r.top+r.height/2;
        let line=lines.find(row=>Math.abs(row.y-y)<Math.min(12,r.height*.38));
        if(!line){line={y,items:[]};lines.push(line);}
        line.items.push({el,x:r.left+r.width/2});
      }
      lines.sort((a,b)=>a.y-b.y);
      for(const line of lines)groups.push(line.items.sort((a,b)=>a.x-b.x));
    }
    return groups;
  }
  const order=dialog.querySelector('#orderList');
  function scrollOrder(step, edge=false) {
    const end=order.scrollHeight-order.clientHeight;
    if(end<=1)return false;
    const dy=(step==='down'?1:-1)*order.clientHeight*.7;
    order.scrollTop=edge?(dy>0?end:0):order.scrollTop+dy;
    return true;
  }
  function direction(step) {
    if(dialog.open && (step==='up'||step==='down') && scrollOrder(step))return;
    const active=current();
    if(actions.home() && (step==='left'||step==='right') && (!active || active.id==='go' || active.id==='bikesB' && device==='keys')) {
      actions.swap(step==='left'?-1:1);
      if(!current())focus(document.getElementById('bikesB'));
      return;
    }
    if(!active)return focus(actions.startFocus());
    const lines=rows();
    const row=lines.findIndex(l=>l.some(i=>i.el===active));
    if(row<0)return focus(actions.startFocus());
    const line=lines[row],col=line.findIndex(i=>i.el===active);
    const delta=step==='left'||step==='up'?-1:1;
    if(step==='left'||step==='right') {
      if(line.length>1)return focus(line[(col+delta+line.length)%line.length].el);
    }
    const next=lines[(row+delta+lines.length)%lines.length], x=line[col].x;
    focus(next.reduce((a,b)=>Math.abs(a.x-x)<Math.abs(b.x-x)?a:b).el);
  }
  const arrow={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'};
  const activate=()=>{ const el=current()||actions.startFocus(); if(enabled(el))el.click(); };
  function keydown(e) {
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const k=e.code;
    setDevice('keys');
    if(k==='Tab') {
      const row=rows().flat().map(i=>i.el);
      if(!row.length)return;
      e.preventDefault();
      const i=row.indexOf(current());
      focus(row[i===-1?(e.shiftKey?row.length-1:0):(i+(e.shiftKey?-1:1)+row.length)%row.length]);
      return;
    }
    if(arrow[k]){e.preventDefault();direction(arrow[k]);return;}
    if(k==='Escape'||k==='Enter'||k==='NumpadEnter'||k==='Space') {
      e.preventDefault();
      if(!e.repeat)k==='Escape'?actions.back():activate();
      return;
    }
    if(dialog.open && (k==='PageUp'||k==='PageDown')){
      e.preventDefault();
      scrollOrder(k==='PageDown'?'down':'up',true);
      return;
    }
    if(dialog.open||e.repeat)return;
    if(k==='KeyQ')actions.quests();
    if(k==='KeyM')actions.routes();
    if(/^(Digit|Numpad)[1-4]$/.test(k))actions.pose(+k.at(-1));
    if(k==='PageUp'||k==='PageDown')actions.jump(k==='PageDown');
  }
  function pad(edges,gp) {
    const sx=gp.axes[0]||0,sy=gp.axes[1]||0;
    const pressed=i=>(gp.buttons[i]?.value||0)>.5;
    const dir=pressed(12)?'up':pressed(13)?'down':pressed(14)?'left':pressed(15)?'right':
      Math.max(Math.abs(sx),Math.abs(sy))<.55?'':
      Math.abs(sx)>Math.abs(sy)?(sx<0?'left':'right'):(sy<0?'up':'down');
    if(!dir)lastDir='';
    if(!dir&&!edges.some(Boolean)&&Math.abs(gp.axes[2]||0)<.24)return;
    setDevice('pad');
    if(edges[1])return actions.back();
    if(edges[0])return activate();
    if(dialog.open && (edges[4]||edges[5]))return scrollOrder(edges[5]?'down':'up',true);
    if(!dialog.open) {
      if(edges[3])return actions.quests();
      if(edges[8])return actions.routes();
      if(edges[9])return actions.ride();
      if(edges[2])return actions.pose(0);
      if(edges[4]||edges[5]){
        actions.jump(edges[5]);
        if(!current())focus(document.getElementById('bikesB'));
        return;
      }
    }
    if(dir) {
      const now=performance.now();
      if(dir!==lastDir||now>=repeatAt){
        repeatAt=now+(dir===lastDir?125:370);
        lastDir=dir;
        direction(dir);
      }
    } else if(!current())focus(actions.startFocus());
  }
  return {focus,pad,keydown};
}
