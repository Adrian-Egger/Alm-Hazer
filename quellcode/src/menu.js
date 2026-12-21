import { FLEET } from './fleet.js';
import { locked, exhaustFor } from './credits.js';

import { garageInput } from './garage-input.js';

const $ = id => document.getElementById(id);
const routes = [
  ['dorf','Dorf','Freie Fahrt'], ['park','Trickplatz','Rampen'], ['alm','Alm','Passstraße'],
  ['kart','Kartbahn','Zeitfahren'], ['cross','Cross','Offroad'], ['feld','Flugplatz','400 m'],
  ['ost','Steinbruch','Sprünge'], ['west','Westtal','Waldpass'], ['sued','Südtal','Seenrunde'],
];
const help = [
  ['W / S','Gas / Bremse'],['A / D','Lenken'],['W + Shift links','Wheelie'],
  ['1 / 2','Catwalk links / rechts'],['3 / 4','Side Kick / Seat Stand'],['Leertaste','Hinterbremse'],
  ['C','Kamera wechseln'],['M','Weltkarte'],['H','Alle Tasten'],['R','Aufstellen'],['P','Garage']
];

export function createMenu({save,quests,choose,bikeIds,specs,preview,store,fmt,
  inShop,workshop,swap,ride,pose}) {
  const panel=$('panel'), root=$('garage'), dialog=$('purchase');
  let group='Alle', lastPin='', refresh=0, pending, opener;
  let route=routes.find(r=>r[0]===save.route)||routes[0];
  const active=()=>panel.hidden ? (inShop()?'shop':'home') : panel.dataset.screen;
  const startFocus=()=>dialog.open?$('confirmOrder'):inShop()&&panel.hidden?$('tabT'):
    $('go').disabled ? ($('exBuy').disabled?$('bikesB'):$('exBuy')) : $('go');
  const input=garageInput({root,dialog,actions:{
    startFocus,back,swap,ride,
    home:()=>!dialog.open && active()==='home',
    pose:key=>{
      if(dialog.open)return;
      if(!panel.hidden)close(false);
      if(inShop())workshop(false);
      if(key)pose(key);else $('walkPreview').click();
      if(root.dataset.device==='pad')input.focus($('walkPreview'));
    },
    quests:()=>$('questB').click(),routes:()=>$('routesB').click(),
    jump:forward=>{
      if(!panel.hidden) {
        const list=$(panel.dataset.screen+'View');
        const items=list.querySelectorAll('button:enabled');
        input.focus(items[forward?items.length-1:0]||$('exitPanel'));
      } else if(inShop()) input.focus(forward?($('buy').disabled?$('hear'):$('buy')):$('tabT'));
      else swap(forward?1:-1);
    }
  }});
  function mark() {
    const current=active();
    root.dataset.view=current;
    for(const id of ['home','shop','quest','records','settings','routes']) {
      const match=current==='quests'?'quest':current==='bikes'?'home':current;
      if(match===id)$(id+'B').setAttribute('aria-current','page');
      else $(id+'B').removeAttribute('aria-current');
    }
    $('hints').dataset.type=panel.hidden?(inShop()?'shop':'home'):'panel';
    $('navBack').hidden=active()==='home'&&$('trickNav').hidden;
    root.classList.toggle('showPanel',!panel.hidden);
  }
  function open(screen,name,info='') {
    if(panel.hidden)opener=document.activeElement;
    panel.dataset.screen=screen;
    $('panelTitle').textContent=name;
    $('panelInfo').textContent=info;
    for(const section of panel.querySelectorAll('section'))section.hidden=section.id!==screen+'View';
    panel.hidden=false;
    $(screen+'View').scrollTop=0;
    mark();
  }
  function close(restore=true) {
    panel.hidden=true;
    mark();
    if(restore)input.focus(opener?.tagName==='BUTTON'&&opener.offsetWidth&&!opener.disabled?opener:startFocus());
    opener=null;
  }
  function back(){
    if(dialog.open)return cancel();
    if(!panel.hidden)return close();
    if(inShop()){$('back').click();return;}
    if(!$('trickNav').hidden){$('walkPreview').click();input.focus($('walkPreview'));return;}
    input.focus(startFocus());
  }
  $('navBack').onclick=$('exitPanel').onclick=back;
  $('homeB').onclick=()=>{
    if(active()==='home')return $('bikesB').click();
    close(false);
    if(inShop())workshop(false);
    input.focus(startFocus());
  };
  $('shopB').onclick=()=>{
    if(!panel.hidden)close(false);
    if(!inShop())workshop(true);
    input.focus($('tabT'));
  };
  $('back').onclick=()=>{workshop(false);input.focus($('shopB'));};
  $('recordsB').onclick=()=>{
    if(active()==='records')return close();
    open('records','Rekorde','Deine Bestleistungen');
    input.focus($('exitPanel'));
  };
  function gearbox(){
    $('transmission').textContent='Schaltung · '+(save.man?'Manuell':'Automatik');
  }
  $('settingsB').onclick=()=>{
    if(active()==='settings')return close();
    gearbox();open('settings','Einstellungen');
    input.focus($('settingsActions').querySelector('button'));
  };
  $('transmission').onclick=()=>{save.man=!save.man;store();gearbox();};
  $('quick').innerHTML=help.map(([key,label])=>'<div><dt>'+key+'</dt><dd>'+label+'</dd></div>').join('');
  $('locationName').textContent=route[1];
  $('routesB').onclick=()=>{
    if(active()==='routes')return close();
    open('routes','Startort','Wähle deinen Startpunkt');
    $('routeList').replaceChildren();
    for(const r of routes) {
      const button=document.createElement('button');
      button.dataset.route=r[0];
      button.innerHTML='<strong>'+r[1]+'</strong><span>'+r[2]+'</span>';
      button.setAttribute('aria-pressed',r===route);
      button.onpointerenter=button.onfocus=()=>preview(r[0]);
      button.onclick=()=>{
        route=r;save.route=r[0];store();
        $('locationName').textContent=r[1];
        close(false);input.focus(startFocus());
      };
      $('routeList').append(button);
    }
    input.focus($('routeList').querySelector('[aria-pressed=true]'));
  };
  $('bikesB').onclick=()=>{
    open('bikes','Fuhrpark',bikeIds.length+' Bikes');
    $('bikeList').innerHTML=bikeIds.map((id,i)=>{
      const [name,edition]=FLEET[id]||[specs[id].name,specs[id].typ];
      const cost=locked(save,id), need=cost?.price-save.coins;
      const used=id===save.bike;
      const status=cost?fmt(cost.price)+' CR':used?'Aktiv':exhaustFor(id)?'Gekauft':'Verfügbar';
      return '<button data-id="'+id+'" aria-pressed="'+used+'"><i>'+String(i+1).padStart(2,'0')+'</i>'+
        '<div><strong>'+name+'</strong><p>'+edition+'</p></div><em class="'+(cost?'price':'')+'">'+
        status+(need>0?'<small>'+fmt(need)+' CR fehlen</small>':'')+'</em></button>';
    }).join('');
    input.focus($('bikeList').querySelector('[aria-pressed=true]'));
  };
  $('bikeList').onclick=e=>{
    const b=e.target.closest('button');
    if(!b)return;
    close(false);
    choose(b.dataset.id);
    input.focus($('bikesB'));
  };

  function updateCount(items=quests.list()){
    const total=items.length,done=items.filter(q=>q.done).length;
    $('gs').textContent=done+'/'+total;
    return done+' / '+total+' erledigt';
  }
  function showQuests(first=false) {
    const pin=quests.pinned(), list=quests.list();
    if(first)open('quests','Quests',updateCount(list));
    for(const tab of $('qTabs').children)tab.setAttribute('aria-pressed',tab.textContent===group);
    const visible=list.filter(q=>group==='Alle'||q.group===group);
    visible.sort((a,b)=>Number(a.done)-Number(b.done)||Number(b.id===pin?.id)-Number(a.id===pin?.id));
    $('qList').innerHTML=visible.map(q=>{
      const active=pin?.id===q.id;
      const hint=q.done?'Geschafft':active?'◆ Angepinnt':q.location?'Auf Karte pinnen':'Anpinnen';
      return '<button class="quest" data-q="'+q.id+'" aria-pressed="'+active+'" aria-disabled="'+q.done+'">'+
        '<small>'+q.group+'<em>'+hint+'</em></small><strong>'+q.title+'</strong><p>'+q.text+'</p>'+
        '<span>'+q.label+'<em>+'+q.reward+' CR</em></span><i style="--progress:'+q.ratio*100+'%"></i></button>';
    }).join('');
    $('qList').scrollTop=0;
  }
  for(const name of ['Alle',...quests.groups]){
    const button=document.createElement('button');
    button.textContent=name;
    button.onclick=()=>{group=name;showQuests();};
    $('qTabs').append(button);
  }
  $('questB').onclick=()=>{
    if(active()==='quests')return close();
    group='Alle';showQuests(true);
    input.focus($('qList').firstElementChild);
  };
  $('qList').onclick=e=>{
    const b=e.target.closest('[data-q]');
    if(!b||b.getAttribute('aria-disabled')==='true')return;
    quests.pin(b.dataset.q);
    showQuests();
    input.focus($('qList').querySelector('[data-q="'+b.dataset.q+'"]'));
  };
  function track(dt=0,bike) {
    refresh -= dt;
    if (dt && refresh > 0) return;
    refresh = .15;
    const q = quests.pinned(), hud = $('pinned');
    const label = q?.location && bike ? fmt(Math.hypot(bike.x-q.location.x,bike.z-q.location.z))+' m' : q?.label;
    const key = q ? q.id + ':' + label : '';
    if (key === lastPin) return;
    lastPin = key;
    hud.hidden = !q;
    if (!q) return;
    hud.querySelector('strong').textContent = q.title;
    hud.querySelector('span').textContent = label;
    hud.querySelector('p').textContent = q.text;
    hud.style.setProperty('--progress', q.ratio*100+'%');
  }


  // Ausschließlich der hier hinterlegte Auftrag darf Credits abbuchen. Beim
  // Bestätigen prüft die Werkstatt den Inhalt gegen die aktuelle Auswahl.
  const orderList=$('orderList');
  function orderHint(){
    $('orderHint').hidden=!dialog.open||orderList.scrollHeight<=orderList.clientHeight+1;
  }
  new ResizeObserver(orderHint).observe(orderList);
  function confirm(title,items,cost,commit) {
    if(pending||dialog.open||!Number.isSafeInteger(cost)||cost<0||!(cost<=save.coins))return;
    if(!cost)return commit();
    pending={commit,opener:document.activeElement};
    $('orderName').textContent=title;
    orderList.replaceChildren(...items.map(([name,price])=>{
      const li=document.createElement('li'),v=document.createElement('span');
      v.textContent=price?fmt(price)+' CR':'Gekauft';
      li.append(name,v);
      return li;
    }));
    $('totalPrice').textContent=fmt(cost)+' CR';
    $('leftOver').textContent=fmt(save.coins-cost)+' CR';
    dialog.showModal();
    orderList.scrollTop=0;
    orderHint();
    input.focus($('confirmOrder'));
  }
  function cancel(){
    const previous=pending?.opener;
    pending=null;
    dialog.close();
    input.focus(previous?.tagName==='BUTTON'&&previous.offsetWidth&&!previous.disabled?previous:startFocus());
  }
  dialog.oncancel=e=>{e.preventDefault();cancel();};
  $('cancelOrder').onclick=cancel;
  $('confirmOrder').onclick=()=>{
    if(!dialog.open||!pending)return;
    const order=pending;
    pending=null;
    dialog.close();
    order.commit();
    input.focus(inShop()?$('hear'):startFocus());
  };
  mark();
  return {updateCount,track,mark,confirm,close,keydown:input.keydown,pad:input.pad,
    get route(){return route[0];},get open(){return !panel.hidden||dialog.open;}};
}
