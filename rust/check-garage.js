// Nur mit --verify-save im getrennten Diagnostics-Profil. Der Rust-Host
// verwirft dabei alle Schreibbefehle. Keine Änderung des normalen Spielstands.
window.checkGarage=async game=>{
  const $=s=>document.querySelector(s), id=()=>document.activeElement?.id;
  const check=(test,msg)=>{if(!test)throw Error('Garage '+msg+' / '+(id()||document.activeElement?.dataset?.id||'-'));};
  const save=game.save,oldCoins=save.coins;
  const fixture={connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:17},()=>({value:0}))};
  const tick=()=>game.tick(1/120);
  const pad=i=>{
    fixture.buttons[i].value=1;tick();
    fixture.buttons[i].value=0;tick();
  };
  const stick=(axis,value)=>{
    fixture.axes[axis]=value;tick();
    fixture.axes[axis]=0;tick();
  };
  const key=code=>{
    for(const ev of ['keydown','keyup'])document.activeElement.dispatchEvent(new KeyboardEvent(ev,{code,bubbles:true,cancelable:true}));
  };
  const visible=s=>!!$(s)?.offsetWidth;
  const focus=s=>check(document.activeElement.matches(s),'Fokus '+s);
  const open=s=>check(visible(s),'Fehlt '+s);
  const closed=s=>check(!visible(s),'Offen '+s);
  const money=n=>check(save.coins===n,'Credits '+n+' vs '+save.coins);
  const find=(s,step,n=14)=>{
    for(let i=0;i<n&&!document.activeElement.matches(s);i++)step();
    focus(s);
  };
  const next=()=>key('Tab');
  const enter=()=>key('Enter'),esc=()=>key('Escape');
  const right=()=>pad(15),down=()=>pad(13),A=()=>pad(0),B=()=>pad(1);
  const old=Object.getOwnPropertyDescriptor(navigator,'getGamepads');
  Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[fixture]});
  try {
    tick();
    // Nur Tastatur. Alle Kataloge und Bestätigen / Abbrechen.
    key('KeyM');open('#routesView');check(document.querySelectorAll('[data-route]').length===9,'Startorte');
    key('ArrowDown');enter();closed('#routesView');focus('#go');
    key('KeyQ');check(document.querySelectorAll('.quest').length===116,'Quests');
    const before=save.quests.pin;
    enter();check(save.quests.pin!==before,'Anpinnen');esc();
    for(let n=1;n<=4;n++){
      key('Numpad'+n);tick();open('#trickNav');
      check($('[data-pose="'+n+'"]').getAttribute('aria-pressed')==='true','Trick '+n);
      key('Digit'+n);closed('#trickNav');
    }
    find('#bikesB',next);enter();
    check(document.querySelectorAll('[data-id]').length===16,'Fuhrpark');
    esc();
    find('#riderSwitch',next);enter();tick();
    check($('#riderSwitch').getAttribute('aria-pressed')==='true','Fahrer');
    enter();
    find('#recordsB',next);enter();open('#recordsView');esc();
    find('#settingsB',next);enter();open('#settingsView');open('#fullscreen');open('#quit');
    const man=!!save.man;
    find('#transmission',next);enter();check(!!save.man!==man,'Schalten');enter();esc();
    find('#shopB',next);enter();open('#shop');focus('#tabT');
    find('[data-s="pops"][data-o="A"]',next);enter();
    key('PageDown');focus('#buy');enter();open('#purchase');money(oldCoins);
    esc();money(oldCoins);closed('#purchase');focus('#buy');
    enter();enter();closed('#purchase');money(oldCoins-200);
    check(save.own.rrworks.filter(s=>s==='popsA').length===1 && save.fit.rrworks.pops==='A','Pops');
    esc();closed('#shop');
    // Nur Controller, inkl. Stick, Fokus in der Liste, Kauf und Lack.
    focus('#shopB');stick(0,1);focus('#questB');A();open('#questsView');
    stick(1,1);focus('.quest');
    B();closed('#questsView');
    pad(3);open('#questsView');B();
    pad(8);open('#routesView');down();A();closed('#routesView');focus('#go');
    pad(2);open('#trickNav');focus('#walkPreview');B();closed('#trickNav');
    const yaw=()=>game.scene.getObjectByProperty('name','bike').matrixWorld.elements[0];
    game.scene.updateMatrixWorld(true);const start=yaw();stick(2,.9);
    game.scene.updateMatrixWorld(true);check(yaw()!==start,'Drehen');
    find('#riderSwitch',right,3);A();
    check($('#riderSwitch').getAttribute('aria-pressed')==='true','Fahrer Pad');A();
    pad(12);find('#bikesB',right,3);A();open('#bikeList');B();
    pad(12);find('#recordsB',right,5);A();open('#recordsView');B();
    find('#settingsB',right,5);A();open('#settingsView');B();
    find('#shopB',right,5);A();open('#shop');
    find('[data-s="hard"][data-o="A"]',down);A();
    pad(5);focus('#buy');A();open('#purchase');B();money(oldCoins-200);
    A();focus('#confirmOrder');A();money(oldCoins-500);
    focus('#hear');A();
    pad(4);right();focus('#tabF');A();
    down();focus('[data-a]');find('[data-i]',down);
    find('[data-i="2"]',right,6);A();focus('[data-i="2"]');
    pad(5);focus('#buy');A();open('#purchase');A();money(oldCoins-560);
    B();closed('#shop');
    pad(9);check(game.mode==='ride','Fahrt');pad(9);check(game.mode==='garage','Zurück');
    // The full invoice can exceed the viewport. Test using actual paint changes.
    const balance=save.coins;
    game.select('gams');
    save.coins=2000;
    $('#shopB').click();$('#tabF').click();
    const areas=Array.from(document.querySelectorAll('#shopIn [data-a]'),el=>el.dataset.a).slice(0,10);
    for(const area of areas){
      $('#shopIn [data-a="'+area+'"]').click();
      $('#shopIn [data-i]:not([data-i="0"])[aria-pressed=false]').click();
    }
    pad(5);focus('#buy');A();open('#purchase');
    const order=$('#orderList');
    check(order.children.length===10 && !order.scrollTop,'Warenkorb');
    if(order.scrollHeight>order.clientHeight+1){
      open('#orderHint');down();check(order.scrollTop>0,'Scrollen mit Steuerkreuz');
      stick(1,-1);check(!order.scrollTop,'Scrollen mit Stick');
      pad(5);check(order.scrollTop+order.clientHeight>=order.scrollHeight-1,'Letzte Position');
      focus('#confirmOrder');key('PageUp');check(!order.scrollTop,'Bild auf');
      key('ArrowDown');check(order.scrollTop>0,'Scrollen mit Pfeiltaste');
      key('ArrowLeft');focus('#cancelOrder');key('ArrowRight');focus('#confirmOrder');
    }
    B();money(2000);A();open('#purchase');check(!order.scrollTop,'Liste beim Öffnen');
    B();B();money(2000);closed('#shop');
    save.coins=balance;
    game.select('rrworks');
    $('#settingsB').click();if(!save.man)$('#transmission').click();esc();
    const manual=()=>getComputedStyle($('#gear'),'::after').content.includes('M');
    pad(9);check(game.mode==='ride' && game.B.man && manual(),'Manuelle Ganganzeige');
    pad(9);game.select('puch');pad(9);
    check(!game.B.man && !manual() && save.man,'Automatik mit gespeicherter Handwahl');
    pad(9);game.select('rrworks');pad(9);
    check(game.B.man && manual(),'Handwahl wieder aktiv');
    key('KeyG');check(!game.B.man && !manual(),'Manuell aus');
    pad(9);money(balance);
    // Werkbank über den sichtbaren Menüknopf öffnen. Tastatur und Pad
    // benutzen dieselben Aktionen wie ein normaler Fensterstart.
    const beforeMotor=JSON.stringify(save.wear),far=game.cam.far;
    find('#motorB',next,28);enter();tick();
    check(game.mode==='repair'&&$('#rp').dataset.mode==='bench','Werkbank');
    open('#rpPin');
    const renderMotor=()=>{
      tick();game.renderer.render(game.scene,game.cam);
      check(game.renderer.info.render.triangles>2500,'Werkstatt zeichnen');
    };
    renderMotor();
    pad(5);check($('#rp').dataset.mode==='explode','Explosionsansicht');renderMotor();
    pad(5);check($('#rp').dataset.mode==='slice'&&game.renderer.localClippingEnabled,'Schnitt');renderMotor();
    const angle=$('#rpCrank').value;
    A();tick();const paused=$('#rpCrank').value;tick();
    check(paused===$('#rpCrank').value&&angle!==null,'Kurbeltrieb pausiert');
    B();check($('#rp').dataset.mode==='bench'&&!game.renderer.localClippingEnabled,'Zurück zur Werkbank');
    A();for(let i=0;i<92;i++)tick();
    check($('#rpSteps [data-step="kerze"]').dataset.state==='done','Kerze ausgebaut');
    key('KeyU');enter();
    for(let i=0;i<80;i++)tick();
    key('Space');for(let i=0;i<70;i++)tick();
    check($('#rpSteps [data-step="kerze"]').dataset.state!=='done','Kerze eingesetzt');
    pad(2);open('#rpModal');B();
    key('KeyH');open('#rpModal');esc();esc();tick();
    check(game.mode==='garage'&&!$('#rp')&&game.cam.far===far,'Rückkehr zur Garage und Sichtweite');
    check(beforeMotor===JSON.stringify(save.wear),'Übung ohne Verschleiß');money(balance);
    return {keyboard:true,controller:true,quests:116,bikes:16,shop:true,invoice:order.children.length,gear:true,workbench:true};
  }finally{
    if(old)Object.defineProperty(navigator,'getGamepads',old);
    else delete navigator.getGamepads;
  }
};
