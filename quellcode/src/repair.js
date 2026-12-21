import {wearOf,partPrice} from './wear.js';
import {WorkOrder} from './work-order.js';
import {MotorView} from './motor-view.js';
import {mountUI,drawUI,paintHUD,title,icon,esc} from './motor-ui.js';
export {OUTER_KEYS} from './work-order.js';

const zero=()=>wearOf({},'training');
const timedBolt=new Set(['loosen','unscrew','torque','thread']);
const money=n=>n.toLocaleString('de-AT')+' CR';
const button=(txt,act,primary=false)=>'<button data-cmd="'+act+'"'+(primary?' class="accept"':'')+'>'+esc(txt)+icon('next')+'</button>';
const value=(l,v)=>'<dt>'+esc(l)+'</dt><dd>'+esc(v)+'</dd>';
const mods=['bench','explode','slice'];
const runId=s=>s.group==='bike'?'bike':'bench';

export class Repair{
  constructor(opts){Object.assign(this,opts)}
  get scene(){return this.v.scene}
  get model(){return this.v.model}
  get done(){return this.o.done}
  get insertReady(){
    return !this.training&&this.mode==='bench'&&this.fit&&this.o.byKey.motor.fast&&this.o.engineDone;
  }
  get byKey(){return this.o.byKey}
  get steps(){return this.o.steps}
  get list(){return this.mode==='bike'?this.o.bike:this.o.engine}
  open(id,view,shopName){
    this.id=id;this.view=view;this.shopName=shopName;
    this.w=this.training?zero():wearOf(this.save,id);
    this.o=new WorkOrder(id,this.w,this.training);
    this.v=new MotorView(this.o,this);
    this.fit=false;this.mode=this.training?'bench':'bike';
    this.keys={};this.repeat=null;this.job=null;this.padMode=false;
    this.held='';this.pointer=null;this.sliding=false;
    this.modal='';this.log='';this.scenario='clean';
    this.abort=new AbortController();
    mountUI(this);this.listen();
    this.choose(this.list[0],false,true);
  }
  choose(s,focus=true,snap=false){
    this.sel=s||this.list[0];
    this.act=this.o.action(this.sel,this.fit);
    this.v.show(this.mode,this.sel,this.act,snap);
    drawUI(this);
    if(focus&&!this.v.studio&&this.act?.kind!=='locked')this.v.focus();
  }
  viewMode(mode,s){
    if(mode==='bike'&&this.training)return;
    if(mode==='bench'&&!this.o.bench){
      if(this.o.done)return this.quick();
      return this.say('Zuerst den Motor aus dem Rahmen nehmen.');
    }
    const before=this.mode;
    if(!this.v.studio)this.lastStep=this.sel;
    if(mode===before&&this.v.studio&&mode!=='piece')return this.resume();
    this.mode=mode;this.release();this.pointer=null;
    const target=s||(this.list.includes(this.sel)?this.sel:this.list.includes(this.lastStep)?this.lastStep:null);
    this.choose(target||this.o.active(this.list,this.fit),false,true);
  }
  resume(){this.viewMode(this.o.bench?'bench':'bike',this.o.bench?this.sel:this.lastStep)}
  quick(){
    if(this.training)return;
    const o=this.o;
    if(o.bench&&!o.engineDone){
      this.fit=true;
      this.viewMode('bench',o.active(o.engine,true));
      this.v.focus();return this.say('Die offenen Arbeiten am Motor abschließen.');
    }
    const extra=o.bike.find(s=>!s.fast&&!o.fixed(s));
    if(o.byKey.motor.fast&&extra){
      this.fit=true;this.viewMode('bike',o.active(o.bike,true)||extra);this.v.focus();
      return this.say('Zuerst die restlichen Teile am Bike befestigen.');
    }
    if(!o.bench&&o.quickLift()){
      this.fit=false;
      this.viewMode('bench',o.engine[0]);this.say('Motor auf der Werkbank. Der Rahmen bleibt auf dem Ständer.');
    }else if(o.quickFit()){
      this.settle();this.fit=false;this.viewMode('bike',o.bike[0]);
    }else this.say('Erst die angefangenen Teile fertig montieren.');
  }
  settle(){
    const budget=this.save.coins;
    const due=this.o.settle(this.save);
    if(due){this.store();this.coins();this.fx();this.say('Reparatur abgeschlossen · '+money(Math.min(budget,due)))}
    else if(this.o.quote&&!this.training)this.say('Weitere Schäden offen. Noch nichts abgebucht.');
    else this.say(this.training?'Motor komplett montiert. Übung geschafft!':'Alles wieder montiert.');
  }
  select(s,stay=false){
    if(!s||this.job)return;
    this.release();
    if(!stay)this.el.classList.remove('list-open');
    if(this.v.studio){
      this.viewMode('piece',s);
      return;
    }
    if(s.phase==='out'&&s.clean&&!this.o.bad(s).length)this.fit=true;
    else if(this.o.fixed(s)&&!s.fast)this.fit=false;
    this.choose(s,true);
    if(this.act?.kind==='locked')this.say(this.act.label);
  }
  next(delta){
    const l=this.list,s=l[(l.indexOf(this.sel)+(this.fit?-delta:delta)+l.length)%l.length];
    this.choose(s,!this.v.studio,this.mode==='piece');
  }
  direction(fit){
    if(this.v.studio)this.resume();
    if(fit&&this.o.done){this.say('Alle Teile sitzen bereits.');return}
    const s=this.o.active(this.list,fit);
    if(!s&&fit&&this.mode==='bench'&&this.o.engineDone&&!this.training){
      if(this.o.byKey.motor.fast)return this.quick();
      this.fit=true;return this.viewMode('bike',this.o.byKey.motor);
    }
    if(!s){this.say(fit?'Alle Teile sitzen bereits.':'Alle Bauteile ausgebaut. Wähle Einbauen.');return}
    this.fit=fit;this.choose(s);
  }

  begin(source='tap'){
    if(this.job||this.modal||this.sliding)return;
    if(this.insertReady)return this.quick();
    if(this.mode==='slice')return this.command('play');
    if(this.mode==='piece')return this.command('explosion');
    if(this.mode==='explode')return this.command('piece');
    const a=this.act;
    if(!a)return;
    const s=a.s;
    if(a.kind==='locked'){
      if(s.fast)return this.quick();
      return a.target?this.select(a.target):this.direction(!this.fit);
    }
    if(a.kind==='buy')return this.receipt();
    if(a.kind==='ask')return this.quiz();
    if(a.kind==='place'||a.kind==='refit')this.fit=true;
    this.held=source;this.repeat=null;
    this.job={a,t:0,start:this.model.state.th,tick:0};
    this.pointer=null;this.chime(.42);
  }
  complete(a){
    const o=this.o,s=a.s,old=s.phase;
    if(!o.apply(a))return this.choose(s);
    this.chime(a.kind==='torque'?1.1:.7);
    this.v.resetMotion();
    if(a.kind==='turn')this.model.setCrank(0);
    const finished=s.phase==='in'&&o.fixed(s);
    let next=s,focus=false,wide=false;
    if(s.phase==='placed')this.fit=true;
    if(s.phase==='out'&&old!=='out'){
      this.fit=false;
      if(s.key==='motor'){
        this.say('Motor ausgehoben. Jetzt auf der Werkbank weiterschrauben.');
        return this.viewMode('bench',o.engine[0]);
      }
    }
    if(a.kind==='buy')this.say(this.training?'Ersatzteil eingesetzt.':'Teile vorgemerkt. Abrechnung nach vollständiger Montage.');
    if(a.kind==='clean')this.say('Dichtfläche sauber. Beim Einbau kommt die neue Dichtung drauf.');
    if(a.kind==='torque'&&finished)this.say(title(s)+' mit '+a.nm+' N·m montiert.');
    if(s.phase==='out'&&s.clean&&!o.bad(s).length||finished){
      next=o.active(this.list,this.fit);
      focus=!!next&&s!==next;
      if(!next&&this.mode==='bench'&&o.engineDone&&!this.training){
        if(!o.byKey.motor.fast){
          this.fit=true;return this.viewMode('bike',o.byKey.motor);
        }
        next=s;this.say('Motor fertig. Jetzt in den Rahmen einsetzen.');
      }else if(!next&&!this.fit){
        this.fit=true;next=o.active(this.list,true);
        this.say('Komplett zerlegt. Der Montageplan ist bereit.');
      }else if(o.done&&finished){
        this.settle();this.fit=false;next=this.list[0];wide=true;focus=false;
      }
    }else if(s.phase==='out'||a.kind==='place')focus=true;
    this.choose(next||s,focus,wide);
    if(a.kind==='loosen'&&this.act.kind==='unscrew')this.say('Alle angelöst. Jetzt herausdrehen.');
    if(this.act?.kind==='torque'&&a.kind==='thread')this.say('Alle angelegt. Jetzt über Kreuz anziehen.');
    if(a.b&&this.act.b&&s===this.sel){
      const h=this.v.mounts.get(a.b),k=this.v.mounts.get(this.act.b);
      if(h.dir.dot(k.dir)<.65||s.group==='bike'&&!this.v.overview)this.v.focus();
    }
    // Halten wiederholt nur dieselbe Schraubenrunde. Kein automatischer
    // Teilekauf, kein Bauteilwechsel und kein Überspringen einer Frage.
    if(this.held&&this.held!=='tap'&&timedBolt.has(a.kind)&&this.sel===s&&
      this.act.kind===a.kind&&this.act.nm===a.nm)this.repeat=.135;
    else this.held='';
  }
  release(source){
    if(this.held===source||!source){this.held='';this.repeat=null}
  }
  update(dt){
    if(this.job){
      const job=this.job,a=job.a;
      job.t=Math.min(1,job.t+dt/a.duration);
      this.v.animate(a,job.t,job.start);
      this.el.style.setProperty('--hold',job.t*100+'%');
      if(a.b&&job.t>(job.tick+1)/4&&job.tick<3){job.tick++;this.chime(.28)}
      if(job.t>=1){this.job=null;this.complete(a)}
    }else if(this.repeat!=null&&this.held){
      this.repeat-=dt;
      if(this.repeat<=0){this.repeat=null;this.begin(this.held)}
    }
    if(!this.modal)this.v.update(dt);
    if(this.fade>0&&(this.fade-=dt)<=0)this.$('#rpMessage').classList.remove('on');
    paintHUD(this);
  }
  camera(cam,dt){
    if(!this.modal){
      const down=k=>this.keys[k]?1:0;
      const x=down('KeyD')-down('KeyA')+(this.stickX||0),y=down('KeyW')-down('KeyS')+(this.stickY||0);
      if(x||y)this.v.drag(-x*dt*282,y*dt*220);
      if(this.zoomAxis)this.v.zoom(Math.exp(this.zoomAxis*dt*1.52));
    }
    this.v.camera(cam,dt,this.zone.getBoundingClientRect());
  }
  say(text){
    this.log=text;this.fade=3.1;
    const m=this.$('#rpMessage');m.textContent=text;m.classList.add('on');
  }
  chime(amp){
    const ctx=this.audio?.();
    if(!ctx||ctx.state!=='running')return;
    const gain=ctx.createGain(),now=ctx.currentTime;
    gain.gain.setValueAtTime(.043*amp,now);gain.gain.exponentialRampToValueAtTime(.0001,now+.071);
    gain.connect(ctx.destination);
    for(const hz of [1280,3480]){
      const beep=ctx.createOscillator();beep.type='triangle';beep.frequency.value=hz*(1+amp*.34);
      beep.connect(gain);beep.start(now);beep.stop(now+.08);
    }
  }

  dialog(id,heading,body){
    this.release();this.pointer=null;this.modal=id;
    const el=this.$('#rpModal');el.hidden=false;
    el.innerHTML='<article role="dialog" aria-modal="true" aria-labelledby="rpHeading"><h3 id="rpHeading">'+esc(heading)+'</h3>'+body+button('Zurück','cancel')+'</article>';
    el.querySelector('button').focus({preventScroll:true});
  }
  cancel(){
    this.modal='';const el=this.$('#rpModal');
    el.hidden=true;el.replaceChildren();this.canvas.focus({preventScroll:true});
  }
  receipt(){
    const a=this.act,s=a.s,items=this.o.bad(s),cost=a.cost;
    const rest=cost-items.reduce((x,[k])=>x+partPrice(this.id,k),0);
    const balance=Math.max(0,this.save.coins-this.o.quote);
    this.dialog('buy','Befund · '+title(s),items.map(([,name,note])=>'<p><b>'+esc(name)+'</b> · '+esc(note)+'</p>').join('')+
      (this.training?'<p>Im Training sind alle Ersatzteile kostenlos.</p>':
        '<dl>'+items.map(([k,name])=>value(name,money(partPrice(this.id,k)))).join('')+
        (rest?value('Dichtsatz',money(rest)):'')+'</dl><div class="rp-cost">Ersatzteile <b>'+money(cost)+'</b></div>'+
        '<p>Abbuchung nach der Montage. Noch verfügbar sind '+money(balance)+'.</p>'+
        (balance<cost?'<p>Die Werkstatt übernimmt die fehlenden '+money(cost-balance)+', damit das Bike wieder fährt.</p>':''))+
      button(this.training?'Teile ersetzen':'Für '+money(Math.min(balance,cost))+' vormerken','buy',true));
  }
  quiz(){
    const q=this.o.questions[this.sel.ask];
    this.choices=Math.random()<.5?[q[1],q[2]]:[q[2],q[1]];
    this.dialog('quiz',title(this.sel),'<p>'+esc(q[0])+'</p>'+
      button(this.choices[0],'answer0')+button(this.choices[1],'answer1')+'<p role="status" id="rpAnswer"></p>');
  }
  service(){
    const o=this.o;
    if(this.training){
      const what=o.e.two?'Kolbenreiber':'Ventilschaden';
      this.dialog('training','Übungsfall wählen','<p>Du arbeitest an einem separaten Motor. Deine Credits und dein Bike bleiben unverändert.</p>'+
        (!o.done?'<p>Wenn du den Übungsfall wechselst, beginnst du von vorne.</p>':'')+
        button('Gesunder Motor','case-clean')+button(what,'case-top')+button(what+' und Kurbelwellenschaden','case-deep'));
    }else{
      const missing=o.diag.filter(([key])=>!o.paid.has(key));
      const names=new Set(missing.map(([k])=>o.steps.find(s=>s.fix.includes(k))));
      const issues=[...names].filter(Boolean).map(s=>button(title(s)+' prüfen','find-'+s.key)).join('');
      this.dialog('service','Diagnose & Service',
        '<p>'+esc(o.e.name)+'</p><dl>'+value('Verschmutzung',Math.round(o.w.dirt*100)+' %')+value('Anlauffarben',Math.round(o.w.tint*100)+' %')+
        value('Heck',o.w.broken?'Abgerissen':o.w.bend>.12?'Verbogen':'OK')+value('Motor',o.w.fail?'Ausgefallen':missing.some(([k])=>k!=='heck')?'Verschlissen':'OK')+
        value('Vorgemerkt',money(o.quote))+'</dl>'+issues+
        (o.w.dirt>=.02?button('Waschen · 20 CR','wash'):'')+
        (o.w.tint>=.02?button('Krümmer polieren · 60 CR','polish'):'')+
        (o.done?button('Zurück zur Fahrt','exit'):''));
    }
  }
  help(){
    this.dialog('help','Steuerung','<p>Der grüne Ring zeigt den nächsten Griff. Antippen erledigt eine Aktion. Halten wiederholt die Schraubenrunde.</p>'+
      '<dl>'+value('Schrauben','Leertaste / A')+value('Bauteil wechseln','↑ ↓ / Steuerkreuz')+value('Einbau umschalten','U / Y')+
      value('Ansicht wechseln','1 · X · C / LB · RB')+value('Einzelteil','I')+value('Drehen','Ziehen / WASD / Stick')+
      value('Zoomen','Mausrad / LT · RT')+value('Teil anvisieren','F / R3')+value('Gesamtansicht','R / L3')+
      value(this.training?'Übung':'Service','E / X')+value('Zurück','Esc / B')+'</dl>'+
      '<p>Montageschritte und Drehmomente sind Spielwerte. Für echte Reparaturen gilt das Handbuch des Motorrads.</p>');
  }
  exit(){
    if(this.modal){this.cancel();return}
    if(this.el.classList.contains('list-open')){this.el.classList.remove('list-open');return}
    if(this.v.studio)return this.resume();
    if(this.done&&!this.o.quote)return this.leave();
    const text=this.training?'Deine Übung wird zurückgesetzt. Am Bike ändert sich nichts.':
      'Lose Teile werden zurückgesetzt. Offene Bestellungen werden verworfen. Abgeschlossene Arbeiten bleiben gespeichert.';
    this.dialog('exit',this.training?'Übung beenden?':'Arbeit abbrechen?','<p>'+text+'</p>'+
      button('Weiterschrauben','cancel',true)+button(this.training?'Zur Garage':'Zur Fahrt','discard'));
  }
  command(k){
    if(!k||this.job)return;
    const o=this.o,modal=this.modal;
    if(k==='cancel')return this.cancel();
    if(k==='discard'&&modal==='exit')return this.leave();
    if(k.startsWith('answer')&&modal==='quiz'){
      if(!o.answer(this.sel,this.choices[Number(k.at(-1))])){
        this.$('#rpAnswer').textContent=o.questions[this.sel.ask][3];return;
      }
      this.cancel();this.fit=true;this.choose(this.sel);return this.begin();
    }
    if(k==='buy'&&modal==='buy'){
      this.cancel();return this.complete(this.act);
    }
    if(k.startsWith('case-')&&modal==='training'&&this.training){
      this.cancel();const scenario=this.scenario=k.slice(5);
      Object.assign(this.w,zero());
      if(scenario!=='clean')Object.assign(this.w,o.e.two?{piston:1,fail:'kolben'}:{valve:1,contact:1,fail:'ventil'});
      this.w.crank=Number(scenario==='deep');
      this.v.dispose();
      this.o=new WorkOrder(this.id,this.w,true);this.v=new MotorView(this.o,this);
      this.fit=false;this.mode='bench';this.choose(this.list[0],false,true);
      this.say(scenario==='clean'?'Motor zurückgesetzt.':'Defekter Trainingsmotor. Baue die Teile zur Diagnose aus.');return;
    }
    if(modal==='service'){
      this.cancel();
      if(k.startsWith('find-')){
        const s=o.byKey[k.slice(5)];
        if(s.fast){
          if(!o.engineDone)return this.say('Die Motorarbeiten vor der Heckreparatur abschließen.');
          this.quick();if(s.fast)return;
        }
        if(runId(s)==='bench'&&!o.bench){
          if(o.done)this.quick();
          else return this.say('Zuerst den Motor ausheben.');
        }
        this.fit=false;
        this.viewMode(runId(s),s);this.select(s);return;
      }
      if(k==='wash'||k==='polish'){
        const fee=k==='wash'?20:60,field=k==='wash'?'dirt':'tint';
        if(o.w[field]<.02)return;
        if(this.save.coins-o.quote<fee)return this.say('Dafür fehlen Credits.');
        this.save.coins-=fee;o.w[field]=0;this.store();this.fx();this.coins();drawUI(this);
        this.say(k==='wash'?'Bike gewaschen.':'Krümmer poliert.');return;
      }
    }
    if(this.modal)return;
    this.release();
    switch(k){
      case 'exit': return this.exit();
      case 'quick':this.el.classList.remove('list-open');return this.quick();
      case 'action':return this.begin();
      case 'focus':return this.v.focus(true);
      case 'frame':return this.v.frame();
      case 'in':return this.v.zoom(.82);
      case 'out':return this.v.zoom(1.23);
      case 'service':return this.service();
      case 'help':return this.help();
      case 'list':this.el.classList.toggle('list-open');return;
      case 'take':case 'fit':return this.direction(k==='fit');
      case 'resume':return this.resume();
      case 'play':this.v.playing=!this.v.playing;drawUI(this);return;
      case 'piece':if(this.mode!=='bike')return this.viewMode('piece',this.sel);return;
      case 'explosion':return this.viewMode('explode');
      case 'slice':return this.viewMode('slice');
      case 'bench':return this.viewMode('bench');
    }
  }

  navigateModal(code){
    const choices=[...this.$('#rpModal').querySelectorAll('button')],i=choices.indexOf(document.activeElement);
    if(code==='Escape')this.cancel();
    else if(code==='Enter'||code==='Space')choices[Math.max(0,i)]?.click();
    else if(code==='Tab'||code.startsWith('Arrow')){
      const delta=['ArrowLeft','ArrowUp'].includes(code)?-1:1;
      choices[(Math.max(0,i)+delta+choices.length)%choices.length]?.focus();
    }
  }
  key(e){
    if(e.altKey||e.ctrlKey||e.metaKey||e.code==='F11')return;
    if(e.code==='Tab'&&!this.modal&&!matchMedia('(max-width:820px),(max-aspect-ratio:6/5)').matches)return;
    const k=e.code;
    if(e.target instanceof HTMLInputElement&&e.target.type==='range'&&k.startsWith('Arrow'))return;
    e.preventDefault();
    if(e.repeat)return;
    if(this.modal)return this.navigateModal(k);
    if(k==='Enter'&&this.el.contains(e.target)&&e.target.tagName==='BUTTON'){
      e.target.click();return;
    }
    if(this.job)return;
    if(this.padMode){this.padMode=false;drawUI(this)}
    this.keys[k]=1;
    if(k==='Space'||k==='Enter')return this.begin('keyboard');
    if(k==='ArrowUp'||k==='ArrowDown')return this.next(k==='ArrowUp'?-1:1);
    if(k==='ArrowRight'||k==='ArrowLeft')return this.cycle(k==='ArrowRight'?1:-1);
    this.command(({Escape:'exit',Tab:'list',KeyR:'frame',KeyF:'focus',KeyE:'service',KeyH:'help',
      Equal:'in',Minus:'out',NumpadAdd:'in',NumpadSubtract:'out',Digit1:'bench',KeyX:'explosion',
      KeyC:'slice',KeyI:'piece',KeyU:this.fit?'take':'fit',KeyL:'quick'})[k]);
  }
  cycle(dir){
    const views=this.training?mods:['bike',...mods];
    const i=views.indexOf(this.mode);
    this.viewMode(views[(i+dir+views.length)%views.length]);
  }
  pad(h,gp){
    const axis=k=>Math.abs(gp?.axes[k]||0)>.16?gp.axes[k]:0;
    this.stickX=axis(2)||axis(0);this.stickY=-axis(3)||-axis(1);
    this.zoomAxis=(gp?.buttons[6]?.value||0)-(gp?.buttons[7]?.value||0);
    if(!gp?.buttons[0]?.pressed&&!((gp?.buttons[0]?.value||0)>.5))this.release('pad');
    if(!gp||!h.some(Boolean))return;
    if(!this.padMode){this.padMode=true;drawUI(this)}
    if(this.job)return;
    if(this.modal){
      const code=h[1]?'Escape':h[0]?'Enter':h[12]?'ArrowUp':h[13]?'ArrowDown':'';
      return this.navigateModal(code);
    }
    if(h[1])return this.exit();
    if(h[0])return this.begin('pad');
    if(h[4]||h[5])return this.cycle(h[5]?1:-1);
    if(h[12]||h[13])return this.next(h[12]?-1:1);
    if(h[14]||h[15])return this.command(h[14]?'take':'fit');
    if(h[2])return this.service();
    if(h[3])return this.direction(!this.fit);
    if(h[8])return this.help();
    if(h[9]&&!this.training)return this.quick();
    if(h[10])return this.v.frame();
    if(h[11])return this.v.focus(true);
  }
  listen(){
    const bind=(el,event,fn,opts={})=>el.addEventListener(event,fn,{...opts,signal:this.abort.signal});
    bind(window,'keyup',e=>{
      this.keys[e.code]=0;
      if(e.code==='Space'||e.code==='Enter')this.release('keyboard');
    });
    const up=e=>{
      this.release('pointer');this.sliding=false;
      const p=this.pointer;this.pointer=null;
      if(!p||!e||p.drag||e.button!==0||this.modal||this.job)return;
      const hit=this.v.pick(e.clientX,e.clientY);
      if(!hit)return;
      if(!this.v.studio&&hit===this.sel)this.begin();
      else this.select(hit);
    };
    bind(window,'pointerup',up);
    bind(window,'pointercancel',()=>up(null));
    bind(window,'blur',()=>{up(null);this.release();this.keys={}});
    bind(this.canvas,'contextmenu',e=>e.preventDefault());
    bind(this.canvas,'wheel',e=>{
      e.preventDefault();if(!this.modal)this.v.zoom(e.deltaY>0?1.115:.897);
    },{passive:false});
    bind(this.canvas,'pointerdown',e=>{
      if(this.modal)return;
      if(this.el.classList.contains('list-open')){this.el.classList.remove('list-open');return}
      this.canvas.setPointerCapture?.(e.pointerId);
      this.pointer={x:e.clientX,y:e.clientY,id:e.pointerId};
    });
    bind(this.canvas,'pointermove',e=>{
      const p=this.pointer;
      if(!p||p.id!==e.pointerId)return;
      const dx=e.clientX-p.x,dy=e.clientY-p.y;
      if(!p.drag&&Math.hypot(dx,dy)<4)return;
      p.drag=true;p.x=e.clientX;p.y=e.clientY;this.v.drag(dx,dy);
    });
    bind(this.el,'pointerdown',e=>{
      const b=e.target.closest('button');
      if(!b||e.button!==0||b.dataset.cmd!=='action')return;
      e.preventDefault();
      if(b===this.pin&&b.classList.contains('behind')){this.v.focus();return}
      this.begin('pointer');
    });
    bind(this.el,'click',e=>{
      if(this.job)return;
      const b=e.target.closest('button');
      if(!b)return;
      const d=b.dataset;
      if(d.cmd==='action'&&e.detail>0)return;
      if(d.cmd)this.command(d.cmd);
      else if(!this.modal&&d.mode)this.viewMode(d.mode);
      else if(!this.modal&&d.step)this.select(this.byKey[d.step]);
    });
    bind(this.el,'input',e=>{
      const input=e.target,v=this.v;
      if(input.id==='rpSpread'){
        v.expand=Number(input.value)/100;v.sync();
        if(v.overview)v.frame();
      }else if(input.id==='rpCrank'){
        this.sliding=true;v.playing=false;v.model.setCrank(Number(input.value)*Math.PI/180);
        this.$('[data-cmd=play]').innerHTML=icon('play');
      }
    });
    bind(this.el,'change',()=>this.sliding=false);
  }
  close(){
    this.abort.abort();
    this.v.dispose();
    this.el.remove();
  }
}
