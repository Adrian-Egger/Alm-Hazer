// Spielregeln der Werkstatt, unabhängig von Kamera, Pointer und 3D-Modell.
// Jede Änderung läuft über action() und apply(), auch bei Tastatur/Controller.
import {diagnose,partPrice} from './wear.js';
import {planOf,crossOrder,tightOrder} from './engine-plan.js';

// Außen am Bike: [Schlüssel, Name, Knoten, Material, muss vorher ab, Werkzeug, Art, Länge m, Befestigungspunkte]
// Punkte: [t von Hinterachse (0) zur Vorderachse (1), Höhe über Hinterachse, seitlich (+ rechts), Richtung]
export const OUTER = [
  ['sitz', 'Sitzbank', /Sitzbank|seat/i, /^seat$|SeatFinish|Sattel|Sella|Kunstleder|Gripper/, [], 'Inbus 6', 'bolt', .03, [[.33, .48, .12, 'x'], [.33, .48, -.12, 'x']]],
  ['seite', 'Seitenteile und Startnummern', /Startnummer|Seitent|Track •|13-chassisTrim|Verkleidung/i, /^side|^shroud/, ['sitz'], 'Inbus 5', 'bolt', .025, [[.42, .46, .14, 'x'], [.42, .46, -.14, 'x'], [.63, .55, .16, 'x'], [.63, .55, -.16, 'x']]],
  ['heck', 'Heck und Kotflügel', /Heck|Kennzeichen|Radschutz hinten|tail/i, /^plate$|MainFoil .*plate|tail/i, ['sitz', 'seite'], 'Inbus 6', 'bolt', .03, [[.2, .44, .1, 'x'], [.2, .44, -.1, 'x'], [.27, .4, .1, 'x'], [.27, .4, -.1, 'x']]],
  ['tank', 'Tank und Airbox', /Tank|Airbox/i, /^main$|MainFinish|MainFoil .*tank|Elfenbein|Racing Orange|Midnight/, ['seite'], 'Inbus 6', 'bolt', .03, [[.66, .55, .16, 'x'], [.66, .55, -.16, 'x'], [.48, .6, 0, 'y']]],
  ['esd', 'Endschalldämpfer', /09B|Endschall|silencer|^e[ABS]$/i, null, ['heck'], 'Inbus 6', 'bolt', .035, [[.22, .37, .16, 'x'], [.33, .39, .16, 'x']]],
  ['kruemmer', 'Krümmer', /09A|09C|header|^h[ABS]$|Krümmer|Resonanz|Auspuffanlage|Auspuffhalter/i, null, ['esd'], 'Nuss 10', 'nut', .012, [[.67, .22, .035, '-z'], [.67, .22, -.035, '-z']]],
  ['leitung', 'Kühler und Leitungen', /Leitungen|Kühler|radiator|hose/i, /^hose$|^cable$/, ['tank'], 'Schlitz', 'bolt', .015, [[.67, .4, .1, 'x'], [.67, .4, -.1, 'x'], [.58, .18, .1, 'x'], [.58, .18, -.1, 'x']]],
  ['hinterrad', 'Hinterrad', 'wheelR', null, ['esd'], 'Nuss 27', 'nut', .3, [[0, 0, .14, 'x']]],
  ['antrieb', 'Kette (Kettenschloss) und Ritzel', /Kette|chain|pinion/i, /^chain$|^sprocket$/, ['hinterrad'], 'Spitzzange', 'clip', .01, [[.06, .02, -.11, 'x']]],
  ['federbein', 'Federbein', /Federbein|rearShock|bellCrank/i, /^spring$/, ['heck', 'tank'], 'Nuss 17', 'bolt', .12, [[.44, .4, .07, 'x'], [.33, .1, .07, 'x']]],
  ['schwinge', 'Schwinge', 'swing', null, ['hinterrad', 'antrieb', 'federbein'], 'Nuss 22', 'bolt', .3, [[.47, .1, .13, 'x']]],
  ['vorderrad', 'Vorderrad', 'wheelF', null, [], 'Inbus 6', 'bolt', .05, [[1, 0, .12, 'x'], [1, .03, -.12, 'x'], [1, -.03, -.12, 'x']]],
  ['gabel', 'Gabel und Lenker', 'steer', null, ['vorderrad', 'tank'], 'Inbus 6', 'bolt', .03, [[.93, .74, .1, 'x'], [.93, .74, -.1, 'x'], [.93, .6, .1, 'x'], [.93, .6, -.1, 'x'], [.92, .8, 0, 'y']]],
  ['motor', 'Motor aus dem Rahmen', /Kurbelgeh|Zylinder|Motorgeh|Luftkühlung|engine/i, /^engine$|^cover$/, ['kruemmer', 'leitung', 'antrieb', 'schwinge'], 'Nuss 13', 'bolt', .22, [[.57, .32, .13, 'x'], [.63, .06, .13, 'x'], [.49, .03, .13, 'x']]],
];
export const OUTER_KEYS = OUTER.map(o => o[0]);

const fmtN = n => String(n).replace('.', ',');

function chores(e) {
  const t = {};
  t.pfeil = ['Wohin zeigt der Pfeil auf dem Kolbenboden?', 'Auslass', 'Einlass', 'In diesem Motor zeigt der Pfeil zum Auslass.'];
  if (!e.two) {
    const [a, b] = e.aus, m = (Math.random() < .5 ? -1 : 1) * .05, now = (a + b) / 2 + m;
    t.spiel = [`Am Auslass sind es ${now.toFixed(2).replace('.', ',')} mm (Soll ${fmtN(a.toFixed(2))} bis ${fmtN(b.toFixed(2))} mm). Welches Plättchen kommt rein?`, m > 0 ? '0,05 mm dicker' : '0,05 mm dünner', m > 0 ? '0,05 mm dünner' : '0,05 mm dicker', 'Ein dickeres Plättchen verringert das Spiel.'];
    t.nocken = ['Nockenwelle einlegen. Worauf achtest du?', 'Markierungen fluchten mit der Kopfdichtfläche, Kolben im OT', 'Nockenrad um einen Zahn versetzen', 'Die Steuerzeiten stimmen so nicht. Kontrolliere die Markierungen.'];
  }
  return t;
}


const sealed=new Set(['vdeckel','kopf','zylinder','kdeckel','zdeckel','gehaeuse']);
const outerStep=([k,name,node,mat,need,tool,kind,len,pts])=>({
  k,name,node,mat,need,tool,kind,len,pts,n:pts.length,act:'lift',fix:k==='heck'?['heck']:[],group:'bike'
});

function step(s){
  const lo=crossOrder(s.n,s.first),ti=tightOrder(s.n,s.first);
  const bolts=Array.from({length:s.n},(_,i)=>({i,lo:lo.indexOf(i),ti:ti.indexOf(i),state:'tight',stage:0}));
  return {...s,bolts,phase:'in',key:s.k,gasket:sealed.has(s.k),clean:true};
}
export class WorkOrder {
  constructor(id,w,training=false){
    this.plan=planOf(id);this.id=id;this.e=this.plan.e;
    this.training=training;this.w=w;
    this.bike=training?[]:OUTER.map(o=>step(outerStep(o)));
    this.engine=this.plan.steps.map(s=>step({...s,group:'motor',
      need:training?s.need:[...s.need,'motor']}));
    this.steps=this.bike.concat(this.engine);
    this.byKey=Object.fromEntries(this.steps.map(s=>[s.key,s]));
    for(const s of this.steps)s.dependents=this.steps.filter(t=>t.need.includes(s.key));
    this.questions=chores(this.e);
    this.paid=new Set();
    this.quote=0;this.serial=0;
    this.diag=diagnose(id,w);
    if(training)this.diag=this.diag.filter(([key])=>key!=='heck');
  }
  get bench(){return this.training||this.byKey.motor.phase==='out'}
  fixed(s){return s.phase==='in'&&s.bolts.every(b=>b.state==='tight')}
  get done(){return this.steps.every(s=>this.fixed(s))}
  get engineDone(){return this.engine.every(s=>this.fixed(s))}
  blockers(s,fit){
    return fit?s.dependents.filter(t=>!this.fixed(t)):
      s.need.map(k=>this.byKey[k]).filter(t=>t.phase!=='out');
  }
  bad(s){return this.diag.filter(([k])=>s.fix.includes(k)&&!this.paid.has(k))}
  cost(s){
    const bill=this.bad(s);
    if(!bill.length)return 0;
    const consumable=s.group==='bike'?0:partPrice(this.id,s.key==='kurbel'?'gehaeuse':'dichtung');
    return consumable+bill.reduce((sum,[k])=>sum+partPrice(this.id,k),0);
  }
  // Ein kompletter Ausbau am Ständer ist optional. Ein bereits begonnener
  // manueller Ausbau bleibt manuell, damit keine lose Schraube verschwindet.
  quickLift(){
    if(this.training||!this.done)return false;
    const move=s=>{
      for(const key of s.need)move(this.byKey[key]);
      if(s.phase==='out')return;
      s.phase='out';s.fast=true;s.bolts.forEach(b=>b.state='out');
    };
    move(this.byKey.motor);this.serial++;return true;
  }
  quickFit(){
    if(this.training||!this.byKey.motor.fast||!this.engineDone||
        this.bike.some(s=>!s.fast&&!this.fixed(s)))return false;
    for(const s of this.bike)if(s.fast){
      s.fast=false;s.phase='in';s.bolts.forEach(b=>b.state='tight');
    }
    this.serial++;return true;
  }
  active(list,fit){
    // Begonnene Aktionen, sichtbare Schäden und eine alte Dichtung haben Vorrang.
    const running=list.find(s=>s.phase==='placed'||s.phase==='free'||s.phase==='in'&&!this.fixed(s));
    if(running)return running;
    const prep=list.find(s=>s.phase==='out'&&(!s.clean||this.bad(s).length)&&!s.fast);
    if(prep)return prep;
    return (fit?[...list].reverse():list).find(s=>!s.fast&&
      (fit?s.phase==='out':s.phase==='in')&&!this.blockers(s,fit).length);
  }
  action(s,fit=false){
    if(!s)return null;
    const make=(kind,label,duration=0,b=null,extra={})=>({s,kind,label,duration,b,serial:this.serial,...extra});
    if(s.fast)return make('locked','Mit dem Motor einsetzen');
    const off=s.phase==='out',placed=s.phase==='placed';
    if(off&&!s.clean)return make('clean','Dichtung entfernen',.57,null,{tool:'Dichtungsschaber'});
    if(off&&this.bad(s).length)return make('buy',this.training?'Teile ersetzen':'Teile bestellen',0,null,{cost:this.cost(s)});
    const back=off||placed||fit;
    const blockers=this.blockers(s,back);
    if(blockers.length)return make('locked','Zuerst '+blockers[0].name,0,null,{target:blockers[0]});
    if(off){
      if(this.questions[s.ask]&&!s.answered)return make('ask','Einbau prüfen');
      return make('place',s.act==='turn'?'OT prüfen':'Einsetzen',.54);
    }
    if(fit&&!placed){
      if(!this.fixed(s))return make('refit','Wieder ansetzen',.24);
      return make('locked','Bereits montiert');
    }
    if(s.act==='turn')return make('turn','Auf OT drehen',placed?3.5:2.1);
    const bolt=(kind,label,b,t,extra={})=>make(kind,label,t,b,extra);
    const clip=s.kind==='clip',spring=s.kind==='spring',plug=s.kind==='plug';
    if(placed){
      const b=s.bolts.find(b=>b.state==='out');
      if(b)return bolt('thread',clip?'Clip einsetzen':spring?'Feder einsetzen':'Eindrehen',b,clip?.34:.46);
      const next=s.bolts.filter(b=>b.state==='snug').sort((a,b)=>a.stage-b.stage||a.ti-b.ti)[0];
      if(next)return bolt('torque','Anziehen',next,.46,{nm:s.stages[next.stage]});
      throw Error('Montage ohne Folgeschritt '+s.key);
    }
    if(s.cross){
      const first=s.bolts.filter(b=>b.state==='tight').sort((a,b)=>a.lo-b.lo)[0];
      if(first)return bolt('loosen','Anlösen',first,.31);
    }
    const b=s.bolts.find(b=>b.state!=='out');
    if(b)return bolt('unscrew',clip?'Clip abziehen':spring?'Feder spannen':plug?'Herausdrehen':'Lösen',b,
      spring?.72:clip?.4:plug?.67:.43);
    return make('lift',s.act==='pull'?'Abziehen':s.act==='press'?'Auspressen':'Abnehmen',
      s.act==='pull'||s.act==='press'?.92:.42);
  }
  apply(a){
    if(!a || a.serial!==this.serial || this.byKey[a.s?.key]!==a.s)return false;
    const {s,b,kind}=a;
    const check=this.action(s,kind==='refit');
    if(!check||kind!==check.kind||b!==check.b||a.nm!==check.nm)return false;
    const remove=()=>{s.phase='out';s.clean=!s.gasket};
    const finish=()=>{s.phase='in';s.answered=false};
    switch(kind){
      case 'loosen': b.state='loose';break;
      case 'unscrew':
        b.state='out';
        if(s.bolts.every(p=>p.state==='out')){
          if(s.act==='none'||s.kind==='plug')remove();else s.phase='free';
        }
        break;
      case 'lift': remove();break;
      case 'clean': s.clean=true;break;
      case 'buy': {
        const due=this.cost(s);
        if(!due||due!==a.cost)return false;
        this.quote+=due;
        this.bad(s).forEach(([key])=>this.paid.add(key));break;
      }
      case 'place':
      case 'refit':
        s.phase='placed';
        for(const x of s.bolts){
          x.stage=0;
          if(x.state!=='out')x.state=s.cross?'snug':'tight';
        }
        if(s.act!=='turn'&&s.bolts.every(b=>b.state==='tight'))finish();
        break;
      case 'thread':
        b.state=s.cross?'snug':'tight';b.stage=0;
        if(!s.cross&&s.bolts.every(b=>b.state==='tight'))finish();
        break;
      case 'torque':
        if(++b.stage===s.stages.length)b.state='tight';
        if(s.bolts.every(b=>b.state==='tight'))finish();
        break;
      case 'turn':
        if(s.phase==='placed')finish();else remove();
        break;
      default:return false;
    }
    this.serial++;return true;
  }
  answer(s,text){
    if(this.action(s)?.kind!=='ask'||text!==this.questions[s.ask]?.[1])return false;
    s.answered=true;this.serial++;return true;
  }
  // Teile und Kosten gemeinsam buchen. Beim Abbrechen bleibt der alte
  // Spielstand vollständig erhalten, auch nach einem Teilekauf im Dialog.
  settle(save){
    if(this.training||!this.done||!this.paid.size)return 0;
    const left=this.diag.filter(([k])=>k!=='heck'&&!this.paid.has(k));
    if(left.length&&[...this.paid].some(k=>k!=='heck'))return 0;
    if(this.paid.has('heck'))Object.assign(this.w,{bend:0,side:0,broken:0,crack:0});
    if(!left.length&&this.diag.some(([k])=>k!=='heck')){
      Object.assign(this.w,{piston:0,valve:0,contact:0,crank:0,fail:''});
    }
    const due=this.quote;
    save.coins=Math.max(0,save.coins-due);
    this.diag=diagnose(this.id,this.w);this.quote=0;this.paid.clear();
    return due;
  }
}
