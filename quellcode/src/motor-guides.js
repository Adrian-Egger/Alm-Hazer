// Bewegte Beschriftungen für Schnitt und Explosionszeichnung. Die Verweise
// sitzen auf den 3D-Teilen und lassen sich wie die Teileliste anklicken.
const roles={
  kerze:'Der Funke entzündet das verdichtete Gemisch.',
  pv:'Die Auslasssteuerung verändert die Öffnung am Auslass.',
  kopf:'Der Kopf schließt den Brennraum nach oben ab.',
  zylinder:'Die Laufbahn führt den Kolben bei jedem Hub.',
  clips:'Die beiden Clips halten den Kolbenbolzen in Position.',
  kolben:'Der Kolben leitet den Verbrennungsdruck ans Pleuel weiter.',
  vdeckel:'Der Deckel schützt den Ventiltrieb und hält das Öl im Kopf.',
  ot:'Am oberen Totpunkt steht der Kolben ganz oben.',
  spanner:'Der Spanner hält die Steuerkette unter Spannung.',
  bruecke:'Die Lagerbrücke führt die Nockenwelle im Zylinderkopf.',
  nocken:'Die Nocken bestimmen, wann die Ventile öffnen.',
  ventile:'Ventile regeln den Gaswechsel. Die Federn schließen sie wieder.',
  zdeckel:'Der Deckel schützt Polrad und Stator.',
  polrad:'Das Polrad dreht sich mit der Kurbelwelle um den Stator.',
  stator:'In den feststehenden Spulen entsteht elektrische Spannung.',
  kette:'Die Steuerkette verbindet Kurbelwelle und Ventiltrieb.',
  kdeckel:'Der Deckel schützt die Kupplung und den Primärtrieb.',
  kupplung:'Die Kupplung trennt den Motor vom Getriebe.',
  korb:'Der Korb überträgt das Drehmoment auf die Reiblamellen.',
  primaer:'Dieses Zahnrad treibt die Kupplung an.',
  gehaeuse:'Im Gehäuse sitzen Lager, Kurbelwelle und Getriebe.',
  kurbel:'Das Pleuel dreht über den Hubzapfen die Kurbelwelle.'
};

export function describe(r){
  const s=r.sel,damage=r.o.bad(s);
  if(damage.length)return damage[0][2];
  if(s.key==='kupplung'&&r.o.plan.kind==='puch')return 'Bei steigender Drehzahl greifen die Fliehgewichte in die Glocke.';
  return roles[s.key]||s.name;
}

function markers(r){
  const {v,o,sel}=r;
  const {Z,G,gy,R,k,yh}=v.model.dims;
  const left=-1,right=1;
  if(r.mode==='slice')return [
    ['kerze','Zündkerze',o.plan.kind==='puch'?right:left,'plug',[0,19,0]],
    ...o.e.two?[]:[['nocken','Ventiltrieb',right,'cams',[5*k,yh+8*k,0]]],
    ['kolben','Kolben',right,'piston',[R,0,0]],
    ['kurbel','Pleuel',left,'rod',[6*k,0,0]],
    ['gehaeuse',o.plan.kind==='puch'?'Zahnradpaar':'Getriebe',left,'caseL',[0,gy,Z+G*.37]],
    ['kurbel','Kurbelwelle',right,'crank',[13*k,0,0]]
  ];
  if(r.mode!=='explode')return [];
  const defs=[
    ['kerze','Zündkerze',right],
    ['kopf','Zylinderkopf',left],
    ['zylinder','Zylinder',right],
    ['zdeckel','Zündungsdeckel',left],
    ['kdeckel','Kupplungsdeckel',right],
    ['kurbel','Kurbeltrieb',left],
  ];
  if(!defs.some(d=>d[0]===sel.key)){
    const axis=['polrad','stator','kette'].includes(sel.key)?left:right;
    defs.push([sel.key,sel.key==='ot'?'OT':sel.key==='gehaeuse'?'Gehäuse':null,axis]);
  }
  return defs;
}

const NS='http://www.w3.org/2000/svg';
function svgElement(parent,type){
  const e=document.createElementNS(NS,type);parent.append(e);return e;
}
export function attachGuides(r,title){
  const root=r.$('#rpGuides');
  root.replaceChildren();
  r.guides=[];
  if(!['slice','explode'].includes(r.mode))return;
  const svg=svgElement(root,'svg');
  svg.setAttribute('aria-hidden','true');
  for(const [key,name,side,part,point] of markers(r)){
    const s=r.o.byKey[key],project=r.v.guide(part||s.part,point);
    if(!project)continue;
    const b=document.createElement('button');
    b.type='button';b.dataset.step=key;b.dataset.side=side;
    b.textContent=name||title(s);b.title='Einzelteil ansehen';
    const group=svgElement(svg,'g'),path=svgElement(group,'path'),dot=svgElement(group,'circle');
    const active=r.mode==='explode'&&s===r.sel;
    if(active){b.classList.add('current');group.classList.add('current')}
    dot.setAttribute('r',active?4:3);
    b.hidden=true;root.append(b);
    r.guides.push({b,group,path,dot,side,project,active});
  }
}
function hide(g){
  if(g.b.hidden)return;
  g.b.hidden=true;
  g.group.style.display='none';
}

export function paintGuides(r){
  const zone=r.v.rect;
  if(!r.guides.length||!zone)return;
  const {left,right,top,bottom,width:w,height:h}=zone;
  const narrow=w<524||h<290;
  const leftSet=[],rightSet=[];
  const mirror=r.mode==='slice'?Math.sin(r.v.yaw)<0:Math.cos(r.v.yaw)<0;
  for(const g of r.guides){
    const p=g.project();
    const side=mirror?-g.side:g.side;
    if(narrow||!p||p[0]<left||p[0]>right||p[1]<top||p[1]>bottom||
       (r.v.dist<r.v.baseDist*.63&&!g.active)){
      hide(g);continue;
    }
    g.x=p[0];g.y=p[1];
    (side===1?rightSet:leftSet).push(g);
  }
  // Je Rand die Reihenfolge der Anker beibehalten, mit Platz für die
  // Taktanzeige oben und die Aktionsleiste unten.
  const margin=Math.max(36,h*.105),gap=Math.min(h*.147,Math.max(33,h*.084));
  for(const [side,set] of [[-1,leftSet],[1,rightSet]]){
    const limit=bottom-margin*.72;
    let last=top+margin;
    const x=Math.round(side===1?right-w*.016:left+w*.016);
    set.sort((a,b)=>a.y-b.y);
    for(let i=0;i<set.length;i++){
      const g=set[i],{b,path,group,dot}=g;
      const close=Math.abs(x-g.x)<Math.min(186,w*.25);
      const ideal=close?g.y-(g.y>top+h*.5?1:-1)*gap*1.35:g.y;
      const y=Math.round(Math.min(limit-(set.length-i-1)*gap,Math.max(last,ideal)));
      last=y+gap;
      const anchorX=Math.round(g.x),anchorY=Math.round(g.y);
      if(Math.abs(x-anchorX)<Math.min(148,w*.21)&&Math.abs(y-anchorY)<22){hide(g);continue}
      b.hidden=false;group.style.display='';
      b.style.transform='translate3d('+x+'px,'+y+'px,0) translate('+(side===1?'-100%':'0')+',-50%)';
      const bend=anchorX+side*Math.min(Math.abs(y-anchorY)+12,Math.abs(x-anchorX)*.34);
      path.setAttribute('d','M'+anchorX+' '+anchorY+' L'+Math.round(bend)+' '+y+' H'+(x-side*12));
      dot.setAttribute('cx',anchorX);dot.setAttribute('cy',anchorY);
    }
  }
}
