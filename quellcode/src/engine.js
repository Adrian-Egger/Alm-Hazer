// Drehmoment über Drehzahl. Die Quellwerte und die Annahmen stehen in FAHRWERTE.md.
// Masse fahrfertig ohne Fahrer, Luftwiderstandsfläche, Gangenden in km/h,
// Antriebswirkungsgrad (1 bei Hinterradmessung), Stützstellen in U/min und Nm.
function motor(kg, area, gears, eta, points) {
  return {kg,area,gears,eta,points};
}
export const motors = {
  puch: motor(56,.59,[25,45],.88,[[1000,1.5],[2400,2.95],[3500,3.55],[4600,3.21],[5200,2.55]]),
  puchti: motor(55,.59,[31,56],.88,[[1100,1.4],[2700,2.8],[4450,3.9],[5700,3.65],[6500,2.8]]),
  rr50: motor(93,.545,[17,24,31,37,42,45],.9,[[1250,.75],[3000,1.42],[4600,1.96],[6000,1.78],[6700,1.56]]),
  radical: motor(92,.59,[27,39,50,62,72,83],.91,[[1450,1.1],[4300,2.7],[6700,3.65],[8200,5.25],[9500,5.05],[10900,3.8]]),
  voca: motor(92,.59,[29,42,54,67,78,90],.91,[[1450,1],[4400,2.4],[7200,3.35],[9000,5.55],[10500,5.15],[11800,3.6]]),
  rr125: motor(112,.55,[37,54,71,87,101,115],.91,[[1500,5.4],[4000,8.5],[6200,10.6],[8000,12],[9600,11],[11000,8.6]]),
  rr555: motor(105,.59,[51,71,90,110,128,148],1,[[1550,3.9],[4200,6.6],[6600,9.1],[8050,15.7],[9900,20.6],[11000,20.33],[12100,13.8]]),
  yz429: motor(111,.61,[65,88,111,135,162],1,[[1800,21],[3400,33],[5100,40.5],[7200,45.83],[8650,44.5],[9600,41.02],[10800,32]]),
  // 500 EXC aufgemacht: rund 40 % mehr Drehmoment, laengere Uebersetzung
  exc: motor(118,.59,[59,84,107,131,155,183],1,[[1550,28.7],[3200,45.2],[5000,51.5],[7000,54.3],[8200,49.2],[9450,37.5]]),
  krampus: motor(111,.6,[54,78,98,118,138,159],1,[[1300,11],[3100,18],[4900,22],[6500,35],[7400,39.3],[8250,35.5],[9300,22]]),
};
export const variants = {
  violet:['exc',1.055], yzworks:['yz429',1.035], rrworks:['rr555',1],
  gelse:['puch',1.045], gams:['rr125',.97], hornisse:['rr555',.96],
  lawine:['yz429',.98], foehn:['exc',1], rr125fmf:['rr125',1.035]
};
export function driveOf(id,fit){
  const [key,trim]=variants[id]||[id,1];
  const series=(id==='yzworks'||id==='violet')&&fit.esd!=='A';
  return [key,series?1:trim];
}
const omega = Math.PI / 30;
const rolling = .015 * 9.81;
export function torqueAt(S, rpm) {
  const curve=S.curve;
  for(let i=1;i<curve.length;i++){
    const [x,y]=curve[i], [a,b]=curve[i-1];
    if(rpm<=x)return b+(y-b)*Math.max(0,(rpm-a)/(x-a));
  }
  return curve.at(-1)[1];
}
export function thrust(S, gear, rpm) {
  // Übersetzung / Radradius aus der Fahrgeschwindigkeit bei Nenndrehzahl.
  return torqueAt(S, rpm) * S.pull[gear];
}
function maxSpeed(S) {
  // Höchste Gleichgewichtsgeschwindigkeit auf ebener Straße.
  const gear=S.g.length-1, limit=S.g[gear];
  const resistance=v=>rolling+S.c*v*v+(S.knob ? .25 : 0);
  for(let i=1000;i>0;i--){
    const v=limit*i/1000;
    if(thrust(S,gear,S.limit*i/1000)>=resistance(v))return Math.round(v*3.6);
  }
  return 0;
}
export function engine(id,fit,gain,knob=false) {
  const [key,trim]=driveOf(id,fit), m=motors[key];
  const mass=m.kg+80, ratio=fit.ritz==='K' ? .91 : fit.ritz==='L'?1.08:1;
  const auto=key==='puch'||key==='puchti';
  const revScale=auto ? ({S:1,A:1.26,B:1.47,C:1.7}[fit.kit]||1) : fit.kit==='A'?1.035:1;
  const curve=m.points.map(([rpm,nm],i)=>[Math.round(rpm*revScale),
    nm*trim*gain/revScale*(fit.hdr==='B'&&i<m.points.length-2?1.035:1)]);
  // Moped-Getriebe aus der Werkstatt: mehr Gaenge, laengerer letzter Gang
  const N=auto?{A:4,B:6}[fit.gang]:0, top=m.gears.at(-1)*(N===6?1.45:1.25), low=N===6?.36:.42;
  const gears=N?Array.from({length:N},(_,i)=>top*low**((N-1-i)/(N-1))):m.gears;
  const limit=curve.at(-1)[0], g=gears.map(kmh=>kmh*ratio*revScale/3.6);
  const c=.5*1.225*m.area/mass;
  const pull=g.map(v=>omega*limit*m.eta/(mass*v));
  const [rpmPeak,torque]=curve.reduce((best,p)=>p[1]>best[1]?p:best);
  const watts=Math.max(...curve.map(([rpm,nm])=>rpm*nm*omega));
  const S={curve,limit,mass,c,g,pull,torque,rpmPeak,rolling,knob,
    idle:curve[0][0]/limit,p:watts*m.eta/mass,ps:Math.round(watts/73.549875)/10,
    a:Math.min(11.5,pull[0]*torque),red:limit.toLocaleString('de-AT')};
  S.vmax=maxSpeed(S);
  return S;
}
export function ignition(b, dt, enabled, atLimit=false) {
  const active=enabled && !b.crash && (atLimit || b.rpm>=.984) && b.thr>.56 && b.shift<=0;
  if(!active){ b.cutTimer=0; b.cut=false; return; }
  if(b.cutTimer<=0){ b.cutTimer=.112; b.cutCount++; }
  b.cut=b.cutTimer>.064;
  b.cutTimer-=dt;
}
