// HUD der Werkstatt. Die Teileliste bleibt beim Schrauben an derselben Stelle.
import {attachGuides,paintGuides,describe} from './motor-guides.js';
const paths={
  wrench:'M21 5a5 5 0 0 1-6.2 6.6l-9.2 9.2a2 2 0 0 1-2.8-2.8l9.1-9.2A5 5 0 0 1 18 2.5l-3.5 3.4.9 2.6 2.4.7z',
  motor:'M6 4h7M9 4v3M5 8h10l2 3h2V8h2v10h-2v-3h-2l-2 4H8l-3-3H3v-6h2zM1 9v8M10 10l-1 3h3l-1 3 4-5h-3l1-1',
  stack:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  slice:'M12 2v20M8 3a10 10 0 0 0 0 18M16 3a10 10 0 0 1 0 18M16 7l2-1M16 12l5-3M16 17l5-3',
  box:'M3 7l9-5 9 5v10l-9 5-9-5V7l9 5 9-5m-9 5v10',
  bike:'M9 16a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0zm13 0a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0zM5 16l4-7h6l-4 7H5m8-11h2l4 11M5 8l5 2',
  target:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  reset:'M3 3v6h6M3 9a9 9 0 1 1-.2 6',plus:'M5 12h14M12 5v14',minus:'M5 12h14',
  close:'M6 6l12 12M6 18 18 6',out:'M11 5H4v14h7M9 12h12m-5-5 5 5-5 5',
  check:'M4 13l5 5L20 6',arrow:'M4 12h15m-6-6 6 6-6 6',back:'M20 12H5m6-6-6 6 6 6',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
  next:'M8 4l8 8-8 8',inspect:'M19 11a8 8 0 1 1-16 0 8 8 0 1 1 16 0zm-2 6 5 5M8 11h6m-3-3v6',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0zM9 9a3 3 0 1 1 5 2c-2 1-2 1-2 3m0 3v.2',
  warn:'M12 3 2 21h20L12 3zm0 6v5m0 3v.25',
  bolt:'M8 3h8l5 9-5 9H8l-5-9zM10 9h4l2 3-2 3h-4l-2-3z',
  list:'M8 5h13M3 5h1M8 12h13M3 12h1M8 19h13M3 19h1',play:'M7 4v16l13-8z',pause:'M8 5v14m8-14v14'
};
export const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
export const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
export const num=n=>String(n).padStart(2,'0');
const dec=n=>String(n).replace('.',',');
const short={
  seite:'Seitenverkleidung',heck:'Heck',antrieb:'Kette und Ritzel',motor:'Motor ausheben',
  pv:'Auslasssteuerung',clips:'Sicherungsringe',kolben:'Kolben und Ringe',ot:'Oberer Totpunkt',
  bruecke:'Lagerbrücke',nocken:'Nockenwelle',ventile:'Ventile und Federn',stator:'Stator',
  kette:'Steuerkette',kupplung:'Kupplung',korb:'Kupplungskorb',gehaeuse:'Gehäuse trennen',kurbel:'Kurbelwelle'
};
export const title=s=>s?.key==='nocken'&&s.name.startsWith('Nockenwellen (')?'Nockenwellen':short[s?.key]||s?.name||'';
const toolButton=(act,label,img,key='')=>'<button data-cmd="'+act+'" title="'+label+(key?' · '+key:'')+'" aria-label="'+label+'">'+icon(img)+'</button>';
const tab=(id,text,img,key='')=>'<button data-mode="'+id+'" title="'+text+(key?' · '+key:'')+'">'+icon(img)+'<span>'+text+'</span></button>';
const key=(name,pad)=>'<kbd data-key="'+name+'" data-pad="'+pad+'">'+name+'</kbd>';

export function mountUI(r){
  const el=document.createElement('section');
  el.id='rp';el.setAttribute('aria-label','Motorwerkstatt');
  el.innerHTML=`
    <div id="rpZone"></div>
    <div id="rpGuides"></div>
    <header>
      <div class="rp-brand"><svg aria-hidden="true" viewBox="0 0 80 46"><path d="M1 41 36 4H46L35 41H22l6-17-15 17zm39 0L51 4h11L79 41H64l-7-19-5 19z"/></svg> <span>Motorwerkstatt</span></div>
      <nav aria-label="Ansicht">${r.training?'':tab('bike','Bike','bike')}${tab('bench','Werkbank','wrench','1')}${tab('explode','Explosionsansicht','stack','X')}${tab('slice','Schnitt','slice','C')}</nav>
      <div class="rp-money"></div>
      <button data-cmd="exit" id="rpExit">${key('Esc','B')}<span>${r.training?'Garage':'Zur Fahrt'}</span>${icon('out')}</button>
    </header>
    <aside id="rpMenu">
      <div class="rp-bike"></div>
      <div class="rp-toggle"><button data-cmd="take">Ausbauen</button><button data-cmd="fit">Einbauen</button></div>
      <div class="rp-meter"><span></span><i></i><b></b></div>
      <div id="rpSteps" role="group" aria-label="Bauteile"></div>
      <div class="rp-quick"></div>
      <button data-cmd="service" id="rpService"></button>
    </aside>
    <div id="rpTools">
      ${toolButton('list','Bauteile','list','Tab')}
      ${toolButton('focus','Zum Bauteil','target','F')}
      ${toolButton('frame','Gesamtansicht','reset','R')}
      ${toolButton('in','Näher','plus','+')}
      ${toolButton('out','Weiter weg','minus','−')}
      ${toolButton('help','Steuerung','help','H')}
    </div>
    <div class="rp-tag"></div>
    <div id="rpMessage" role="status"></div>
    <button id="rpPin" data-cmd="action" aria-label="Markiertes Teil bearbeiten"><span></span><i></i></button>
    <div id="rpCaption"></div>
    <footer><div id="rpAction"></div><div class="rp-legend"></div></footer>
    <div id="rpModal" hidden></div>`;
  document.body.append(el);
  const $=sel=>el.querySelector(sel);
  r.el=el;r.$=$;r.zone=$('#rpZone');r.pin=$('#rpPin');
}
function detail(r,a){
  const {kind,b,s}=a,n=s.bolts.length;
  const cross=s.cross&&kind==='loosen';
  if(kind==='turn')return s.phase==='placed'?'Zwei Umdrehungen bis zum Zünd-OT':'Kurbelwelle bis zum Zünd-OT drehen';
  if(kind==='clean')return 'Alte Dichtung von der Dichtfläche lösen';
  if(kind==='buy')return r.o.bad(s).map(d=>d[1]).join(' · ');
  if(kind==='ask')return s.ask==='spiel'?'Ventilspiel kontrollieren':s.ask==='nocken'?'Steuerzeiten prüfen':'Die Einbaurichtung kontrollieren';
  if(kind==='place')return s.gasket?'Neue Dichtung auflegen und Teil einsetzen':'Bauteil wieder einsetzen';
  if(kind==='refit')return 'Gelöste Schrauben wieder einsetzen';
  if(kind==='locked')return a.label;
  if(kind==='torque')return 'Über Kreuz · '+a.nm+' N·m'+(s.stages.length>1?' · Stufe '+(b.stage+1)+'/'+s.stages.length:'');
  if(kind==='lift')return s.act==='pull'?'Mit dem Abzieher von der Welle lösen':s.act==='press'?'Bauteil gleichmäßig auspressen':'Das Bauteil ist frei';
  if(cross)return (s.first&&b.lo===0?'Zuerst am Kettenschacht lösen':'Über Kreuz anlösen')+' · '+(b.lo+1)+' / '+n;
  if(s.kind==='plug')return kind==='thread'?'Zündkerze eindrehen':'Zündkerze aus dem Kopf drehen';
  const unit={spring:'Ventil',nut:'Mutter',clip:'Clip'}[s.kind]||'Schraube';
  return unit+' '+(b.i+1)+' / '+n+(kind==='thread'?(s.cross?' · Handfest':' · Festziehen'):s.cross?' · Herausdrehen':'');
}
function steps(r){
  const {o,$,sel,list,mode}=r;
  const off=list.filter(s=>s.phase==='out').length;
  const meter=$('.rp-meter');meter.children[0].textContent=r.fit?'Montiert':'Ausgebaut';
  const n=r.fit?list.filter(s=>o.fixed(s)).length:off;
  meter.style.setProperty('--done',(n/list.length*100)+'%');
  meter.children[2].textContent=num(n)+' / '+num(list.length);
  for(const k of ['take','fit'])$('[data-cmd="'+k+'"]').setAttribute('aria-pressed',(k==='fit')===r.fit);
  const box=$('#rpSteps'),old=box.scrollTop;
  const ordered=r.fit?[...list].reverse():list;
  box.innerHTML=ordered.map(s=>{
    const i=list.indexOf(s),removed=s.phase==='out',ready=r.fit?o.fixed(s):removed&&s.clean&&!o.bad(s).length;
    const tagged=removed&&(o.bad(s).length||!s.clean);
    const locked=!ready&&!tagged&&!!o.blockers(s,r.fit).length;
    const state=tagged?'inspect':ready?'done':locked?'lock':s.phase==='placed'||!o.fixed(s)?'busy':'ok';
    const mark=tagged?icon('warn'):ready?icon('check'):locked?icon('lock'):s===sel?icon('next'):'';
    const d=s.bolts.filter(b=>r.fit?b.state==='tight':b.state==='out').length;
    const progress=s.bolts.length&&!ready&&!locked&&!tagged?d+'/'+s.bolts.length:'';
    return '<button data-step="'+s.key+'" data-state="'+state+'" aria-pressed="'+(s===sel)+'" title="'+esc(s.name)+'"><i>'+num(i+1)+'</i><span>'+esc(title(s))+'</span><small>'+progress+'</small>'+mark+'</button>';
  }).join('');
  box.scrollTop=old;
  const active=box.querySelector('[aria-pressed=true]');
  if(active){
    const t=active.offsetTop,b=t+active.offsetHeight;
    if(t<box.scrollTop||b>box.scrollTop+box.clientHeight)box.scrollTop=Math.max(0,t-box.clientHeight*.37);
  }
  $('.rp-quick').innerHTML=!r.training&&mode==='bike'&&o.done?
    '<button data-cmd="quick">'+icon('motor')+'Motor auf die Werkbank'+icon('arrow')+'</button>':
    !r.training&&o.byKey.motor.fast&&o.engineDone?
    '<button data-cmd="quick">'+icon('bike')+'Motor einsetzen'+icon('arrow')+'</button>':'';
}

export function drawUI(r){
  const {$,el,o,sel,mode,act:a,v}=r,part=esc(title(sel)),studio=v.studio;
  const e=o.e,tr=r.training,bike=mode==='bike';
  el.dataset.mode=mode;el.dataset.pad=r.padMode?'1':'0';
  for(const t of el.querySelectorAll('[data-mode]'))t.setAttribute('aria-pressed',mode===t.dataset.mode);
  const titleText=esc(r.name||e.name.split(',')[0]);
  $('.rp-money').innerHTML=tr?'<i>Übung</i>':'<i>CR</i> '+Math.max(0,r.save.coins-o.quote).toLocaleString('de-AT');
  $('.rp-bike').innerHTML='<div class="rp-eyebrow">'+(tr?'Trainingsmotor':esc(r.shopName))+'</div><h2>'+titleText+'</h2>'+
    '<p>'+dec(e.ccm)+' cm³ <i>/</i> '+(e.two?'2-Takt':/DOHC/.test(e.name)?'4-Takt DOHC':'4-Takt SOHC')+' <i>/</i> '+e.cool+'kühlung</p>';
  const fault=o.diag.filter(([k])=>!o.paid.has(k)).length;
  $('#rpService').innerHTML=(fault?icon('warn'):icon('motor'))+'<span>'+(tr?'Übungsfall wählen':'Diagnose & Service')+'</span><b>'+(fault?fault+(fault===1?' Befund':' Befunde'):tr?'Training':'OK')+'</b>';
  $('#rpService').classList.toggle('fault',!!fault);
  steps(r);attachGuides(r,title);
  const tag=mode==='piece'?'Einzelteil':mode==='slice'?'Schnittmodell':mode==='explode'?'Explosionsansicht':'';
  $('.rp-tag').innerHTML=tag?icon(mode==='piece'?'box':mode==='slice'?'slice':'stack')+tag:'';
  const foot=$('#rpAction'),caption=$('#rpCaption');
  const label=mode==='slice'?'Kurbeltrieb':part;
  const lead=(heading,sub,tool='wrench')=>'<div class="rp-tool">'+icon(tool)+'</div><div class="rp-keyline"><h3>'+heading+'</h3><span>'+sub+'</span></div>';
  const primary=(what,k='action')=>'<button class="rp-trigger" data-cmd="'+k+'">'+key('Leertaste','A')+'<strong>'+esc(what)+'</strong>'+icon('arrow')+'</button>';
  const close='<button class="rp-trigger" data-cmd="resume">'+key('Esc','B')+'<strong>Weiter</strong>'+icon('arrow')+'</button>';
  let content='';
  caption.hidden=mode!=='slice'&&a?.kind!=='turn';
  if(mode==='slice'){
    content=lead('Kurbeltrieb','Bohrung '+dec(e.bore)+' mm &nbsp; / &nbsp; Hub '+dec(e.stroke)+' mm','slice')+
    '<div class="rp-slide"><button data-cmd="play" aria-label="Animation anhalten oder starten">'+icon(v.playing?'pause':'play')+'</button><input id="rpCrank" aria-label="Kurbelwinkel" type="range" min="0" max="'+(e.two?360:720)+'" value="0"></div>'+close;
  }else if(mode==='explode'){
    content=lead(label,esc(sel?.tool||'Werkbank')+' · '+num(r.list.indexOf(sel)+1)+' / '+num(r.list.length),'stack')+
      '<label class="rp-slide"><span>Abstand</span><input id="rpSpread" aria-label="Explosionsabstand" type="range" min="0" max="140" value="'+Math.round(v.expand*100)+'"></label>'+
      '<button class="rp-minor" data-cmd="piece">'+icon('inspect')+'Detail</button>'+close;
  }else if(mode==='piece'){
    content=lead(label,esc(describe(r)),'box')+primary('Zur Übersicht','explosion')+close;
  }else if(r.insertReady){
    content=lead('Motor einbaufertig','Alle Baugruppen sind montiert. Der Rahmen steht bereit.','check')+primary('Motor einsetzen');
  }else if(!a){
    content=lead(o.done?'Alles montiert':'Montage bereit',o.done?'Du kannst die Werkstatt verlassen.':'Die Teile sind für den Einbau vorbereitet.','check')+
      primary(o.done?'Fertig':'Einbauen',o.done?'exit':'fit');
  }else{
    const hint=detail(r,a),tool=a.tool||a.s.tool||'Hand';
    const action=a.kind==='locked'?(a.target?'Zeigen':'Weiter'):a.label;
    const desc=a.kind==='buy'&&!tr?a.cost+' CR':a.kind==='locked'?'Arbeitsfolge':esc(tool);
    const mark=a.kind==='locked'?'lock':a.kind==='buy'?'warn':a.b?'bolt':'wrench';
    content=lead(part,'<em>'+desc+'</em><i></i>'+esc(hint),mark)+
      (!bike?'<button class="rp-minor" data-cmd="piece" title="Teil einzeln ansehen">'+icon('inspect')+'<span>Detail</span></button>':'')+primary(action);
  }
  foot.innerHTML=content;
  $('.rp-legend').innerHTML= r.padMode?'<b>Stick</b> Drehen <b>↑ ↓</b> Bauteil <b>LB RB</b> Ansicht <b>Y</b> Einbau <b>X</b> Service':
    '<b>Ziehen</b> Drehen <b>Mausrad</b> Zoom <b>↑ ↓</b> Bauteil <b>Leertaste halten</b> Schrauben <b>H</b> Hilfe';
  for(const k of el.querySelectorAll('kbd[data-pad]'))k.textContent=r.padMode?k.dataset.pad:k.dataset.key;
  r.pin.hidden=!a||studio||['buy','locked','ask','place','refit'].includes(a.kind);
  r.pin.firstElementChild.textContent=a?.b?String(a.kind==='loosen'?a.b.lo+1:a.kind==='torque'?a.b.ti+1:a.b.i+1):'+';
  r.pin.title=a?.label||'';
  r.bar=foot.querySelector('.rp-trigger');r.crank=$('#rpCrank');r.caption=caption;
  el.style.setProperty('--hold','0%');
}

export function paintHUD(r){
  const {v,act:a,pin}=r;
  paintGuides(r);
  if(!pin.hidden){
    const point=v.target(),rect=v.rect;
    if(!rect)return;
    const px=point?.x??rect.right,py=point?.y??rect.top+rect.height*.5;
    const size=pin.offsetWidth||38;
    const x=Math.max(rect.left+size*.51,Math.min(rect.right-size*1.6,px));
    const y=Math.max(rect.top+size*1.08,Math.min(rect.bottom-size*.6,py));
    pin.style.transform='translate3d('+x+'px,'+y+'px,0)';
    const off=!point||Math.abs(px-x)>size*.5||Math.abs(py-y)>size*.5;
    const behind=off||v.away;
    if(pin.classList.toggle('behind',behind)){
      if(pin.title!=='Teil ins Bild holen')pin.title='Teil ins Bild holen';
    }else if(pin.title!==a.label)pin.title=a.label;
    pin.classList.toggle('working',!!r.job);
  }
  if(!r.caption.hidden){
    const th=v.model.state.th,cycle=r.o.e.two?360:720,deg=(Math.round(th*180/Math.PI)%cycle+cycle)%cycle;
    if(r.crank&&!r.sliding)r.crank.value=deg;
    const phase=r.o.e.two?['Arbeit','Verdichtung']:['Arbeit','Ausstoß','Ansaugen','Verdichtung'];
    const label=a?.kind==='turn'&&!v.studio?'Zünd-OT':phase[Math.floor(deg/180)];
    const msg=label+'  /  '+deg+'°';
    if(r.caption.textContent!==msg)r.caption.textContent=msg;
  }
}
