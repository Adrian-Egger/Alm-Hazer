import { FLEET } from './fleet.js';
import { locked } from './credits.js';

const $ = id => document.getElementById(id);
const routes = [
  ['dorf','Dorf','Freie Fahrt'], ['park','Trickplatz','Rampen'], ['alm','Alm','Passstraße'],
  ['kart','Kartbahn','Zeitfahren'], ['cross','Cross','Offroad'], ['feld','Flugplatz','400 m'],
  ['ost','Steinbruch','Sprünge'], ['west','Westtal','Waldpass'], ['sued','Südtal','Seenrunde'],
];
const help = [
  ['W / S','Gas / Bremse'],['A / D','Lenken'],['W + Shift links','Wheelie'],
  ['1 / 2','Catwalk links / rechts'],['3 / 4','Side Kick / Seat Stand'],['Leertaste','Hinterbremse'],
  ['M','Weltkarte'],['H','Alle Tasten'],['R','Aufstellen'],['P','Garage']
];

export function createMenu({save, quests, choose, bikeIds, specs, preview, store, fmt}) {
  const panel = $('panel');
  let group = 'Alle', lastPin = '', refresh = 0;
  let route = routes.find(r => r[0] === save.route) || routes[0];

  function open(screen, name, info = '') {
    panel.dataset.screen = screen;
    $('panelTitle').textContent = name;
    $('panelInfo').textContent = info;
    for (const section of panel.querySelectorAll('section')) section.hidden = section.id !== screen + 'View';
    panel.showModal();
    $(screen + 'View').scrollTop = 0;
  }
  $('exitPanel').onclick = () => panel.close();
  panel.onclick = e => {
    const rect = panel.getBoundingClientRect();
    if (e.target === panel && (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom)) panel.close();
  };
  $('homeB').onclick = () => {
    if (document.body.classList.contains('shop')) $('back').click();
    else $('bikesB').click();
  };
  $('recordsB').onclick = () => open('records','Rekorde');
  function gearbox() {
    $('transmission').textContent = 'Schaltung · ' + (save.man ? 'Manuell' : 'Automatik');
  }
  $('settingsB').onclick = () => {gearbox(); open('settings','Einstellungen');};
  $('transmission').onclick = () => {save.man = !save.man; store(); gearbox();};
  $('quick').innerHTML = help.map(([key,label]) => '<div><dt>'+key+'</dt><dd>'+label+'</dd></div>').join('');

  $('locationName').textContent = route[1];
  $('routesB').onclick = () => {
    open('routes','Startort','Startpunkt wählen');
    $('routeList').replaceChildren();
    for (const r of routes) {
      const button = document.createElement('button');
      button.innerHTML = '<strong>'+r[1]+'</strong><span>'+r[2]+'</span>';
      button.setAttribute('aria-pressed', r === route);
      button.onpointerenter = button.onfocus = () => preview(r[0]);
      button.onclick = () => {
        route = r;
        save.route = r[0];
        store();
        $('locationName').textContent = r[1];
        panel.close();
        $('go').focus({preventScroll:true});
      };
      $('routeList').append(button);
    }
    $('routeList').querySelector('[aria-pressed=true]').focus();
    preview(route[0]);
  };

  $('bikesB').onclick = () => {
    open('bikes','Fuhrpark',bikeIds.length+' Bikes');
    $('bikeList').innerHTML = bikeIds.map(id => {
      const [name,edition] = FLEET[id] || [specs[id].name,specs[id].typ];
      const cost = locked(save,id);
      return '<button data-id="'+id+'" aria-pressed="'+(save.bike===id)+'"><div><strong>'+name+'</strong><p>'+edition+
        '</p></div><em>'+(cost?fmt(cost.price)+' CR':save.bike===id?'Aktiv':'›')+'</em></button>';
    }).join('');
    $('bikeList').querySelector('[aria-pressed=true]').focus();
  };
  $('bikeList').onclick = e => {
    const b = e.target.closest('button');
    if (b) { panel.close(); choose(b.dataset.id); }
  };

  function updateCount(items = quests.list()) {
    const total = items.length, done = items.filter(q=>q.done).length;
    $('gs').textContent = done + '/' + total;
    return done + ' / ' + total + ' erledigt';
  }
  function showQuests(first = false) {
    const pin = quests.pinned(), list = quests.list();
    if (first) open('quests','Quests',updateCount(list));
    for (const tab of $('qTabs').children) tab.setAttribute('aria-pressed',tab.textContent === group);
    const visible = list.filter(q => group==='Alle' || q.group === group);
    visible.sort((a,b) => Number(a.done)-Number(b.done) || Number(b.id===pin?.id)-Number(a.id===pin?.id));
    $('qList').innerHTML = visible.map(q => {
      const active = pin?.id===q.id;
      const hint = q.done ? 'Geschafft' : active ? '◆ Angepinnt' : q.location ? 'Auf Karte pinnen' : 'Anpinnen';
      return '<button class="quest" data-q="'+q.id+'" aria-pressed="'+active+'" '+(q.done?'disabled':'')+'>'+
        '<small>'+q.group+'<em>'+hint+'</em></small><strong>'+q.title+'</strong><p>'+q.text+'</p>'+
        '<span>'+q.label+'<em>+'+q.reward+' CR</em></span><i style="--progress:'+q.ratio*100+'%"></i></button>';
    }).join('');
    $('qList').scrollTop = 0;
  }
  for(const name of ['Alle',...quests.groups]) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => {group = name; showQuests();};
    $('qTabs').append(button);
  }
  $('questB').onclick = () => {group='Alle'; showQuests(true);};
  $('qList').onclick = e => {
    const b = e.target.closest('[data-q]');
    if (!b || b.disabled) return;
    quests.pin(b.dataset.q);
    showQuests();
    $('qList').firstElementChild?.focus({preventScroll:true});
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

  function pad(h, flick) {
    if (!panel.open) return false;
    const buttons = Array.from(panel.querySelectorAll('button:enabled')).filter(b=>b.offsetWidth);
    const step = h[12] || h[14] || h[4] || flick < 0 ? -1 : h[13] || h[15] || h[5] || flick > 0 ? 1 : 0;
    if (h[1] || h[9]) panel.close();
    else if (step) buttons[(buttons.indexOf(document.activeElement)+step+buttons.length)%buttons.length].focus();
    else if (h[0]) document.activeElement?.click();
    return true;
  }
  return {updateCount,track,pad,get route(){return route[0];}, get open(){return panel.open;}};
}
