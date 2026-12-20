// Eigene Fahrzeuge, Modellmaße in Metern. Leistungswerte sind Spielabstimmungen.
export const ORIGINAL = ['gelse', 'gams', 'hornisse', 'krampus', 'lawine', 'foehn'];
export const FLEET = {
  rrworks: ['Beta RR 125 2T', '555 · Works', 'Beta-RR-125-555-Works', 'hornisse', 'Rot-schwarze 555 mit Carbonbirne, kurzem Endschalldämpfer und geteilten 17-Zoll-Felgen.'],
  rr50: ['Beta RR 50', 'Track · Original', 'Beta-RR-50-Track-Original', 'hornisse', 'Leichte 50er mit hochgezogenem Serienauspuff und rotem Endtopf.'],
  radical: ['Beta RR 50', 'Radical Upper Chrome', 'Beta-RR-50-Track-Radical-Upper-Chrome', 'hornisse', 'Verchromter Upper und Carbon-Endtopf. Dreht oben raus länger.'],
  voca: ['Beta RR 50', 'VOCA Lower Titan', 'Beta-RR-50-Track-Voca-Lower', 'hornisse', 'Tiefer Titankrümmer mit blauen Schweißnähten und rotem VOCA-Endtopf.'],
  rr125: ['Beta RR 125 4T', 'Weiß · Serie', 'Beta-RR-125-Weiss-Serie', 'gams', 'Viertakter in Weiß und Rot mit Gussfelgen und Serienanlage.'],
  rr125fmf: ['Beta RR 125 4T', 'Weiß · Titan + FMF', 'Beta-RR-125-Weiss-Titan-FMF', 'gams', 'Polierter Titankrümmer und blauer FMF-Endtopf.'],
  puch: ['Puch Turbo', 'Serie', 'Puch-Turbo-Serie', 'gelse', 'Elfenbein, Chrom und der originale schwarze Auspuff. Schaltet automatisch.'],
  puchti: ['Puch Turbo', 'Titan Sport', 'Puch-Turbo-Zweitakt', 'gelse', 'Zweitakter mit geschweißter Titanbirne und mehr Durchzug.'],
  violet: ['KTM 500 EXC', 'Violet', 'KTM-500-EXC-Violet', 'foehn', 'Orange Sitzbank, violette Felgen und Speichenräder. DBR Titan mit blauem FMF in der Werkstatt.'],
  yzworks: ['Yamaha YZ450F', '429 · Works', 'YZ450F-429-Works', 'lawine', 'Blaue 429 mit goldener KYB-Gabel und Carbonrahmenschutz. Titan mit FMF in der Werkstatt.'],
};
// The studio editions have their own measured pivot locations. Save keys of the
// existing bikes stay stable so upgrades and records survive the update.
export const EDITIONS = {
  violet:  {base:1.488, seat:[.018,.015,-.02], saddle:{y:.965,slope:.097}, tip:[-.306,.659]},
  yzworks: {base:1.481, seat:[.010,.01,-.025], saddle:{y:.954,slope:.104}, tip:[-.321,.672]},
  rrworks: {base:1.477, seat:[.008,.022,-.025], saddle:{y:.950,slope:.108}, tip:[-.321,.665]},
};
export const profile = id => FLEET[id]?.[3] || id;
export const soundKey = id => profile(id) === 'gelse' ? 'gelse50' : profile(id);
export function installFleet(specs) {
  for (const [id,[name,variant,file,base,txt]] of Object.entries(FLEET)) {
    const puch = base === 'gelse', beta = file.startsWith('Beta'), edition = EDITIONS[id];
    const two125 = id === 'rrworks', small = base === 'hornisse' && !two125;
    const wheelbase = edition?.base ?? (puch ? 1.136 : beta ? 1.425 : 1.489);
    const S = specs[id] = { ...specs[base], id, base, name, variant, txt, s:wheelbase/1.485,
      r: puch ? .258 : beta ? .307 : .312,
      rf: puch ? .258 : beta ? .304 : .300,
      grip: puch ? [.275,1.027,-.288] : [.338,1.158,beta ? -.264 : -.296],
      ft: puch ? [.177,.26,.064] : [.166,.424,.141],
      sit: puch ? [-.166,.084,.13] : beta ? [-.042,.022,-.025] : base === 'lawine' ? [-.028,.01,-.025] : [.008,.015,-.02],
      tail: puch ? [[-.43,.23],[-.377,.49]] : beta && !two125 ? [[-.395,.41],[-.298,.65]] : [[-.30,.65]],
    };
    if (edition) Object.assign(S,{
      edition:true,r:.312,rf:.300,grip:[.338,1.189,-.263+(1.488-wheelbase)/2],
      ft:[.178,.476,.225],sit:edition.seat,saddle:edition.saddle,tail:[edition.tip],
    });
    if (small) Object.assign(S,{pop:9.4,typ:'Zweitakt · 50 cm³',slip:.42});
    if (id==='rr50') {delete S.pb;S.slip=.36;}
    if (two125) Object.assign(S, {typ:'Zweitakt · 125 cm³', angelEye:true});
  }
}
export function palette(id) {
  const b=profile(id), puch=b==='gelse', yz=b==='lawine';
  const orange=id==='violet';
  const accent=orange?'#ff6000':yz?'#214de6':'#ee1222';
  return {main:puch?'#ebe4d4':b==='gams'?'#fcfcff':orange?'#ff6000':yz?'#234dd2':'#111216',
    acc:id==='violet'?'#27232d':id==='yzworks'?'#9d1830':accent,seat:id==='violet'?'#ff5001':id==='rrworks'?'#1a1a1d':puch?'#131418':b==='gams'||b==='hornisse'?'#eb1023':'#19191e',
    rim:id==='violet'?'#900bcc':puch?'#c3c6c7':'#14161b',suit:puch?'#263049':accent};
}
export function paintModel(view,stock,P,hi) {
  if (!view.trim) {
    const trim=view.trim=[];
    view.m.traverse(o=>{
      if(!o.isMesh)return;
      const n=o.material.name.replace(/\.\d+$/,'');
      const part=(o.parent?.name || '')+' '+o.name;
      let area;
      if (/^MainFinish|^MainFoil /.test(n))area='main';
      else if(n==='SeatFinish')area='seat';
      else if(n==='AccentFinish')area='acc';
      else if(n==='WheelFinish')area='rim';
      else if(/Sella|Sattel|Kunstleder|Gripper/.test(n))area='seat';
      else if(n.includes('Felge')||n.includes('Amethyst')||n==='Leichtmetall')area='rim';
      else if(/Elfenbein|Midnight|Racing Orange/.test(n))area='main';
      else if(/Zinnober|Rosso corsa|Candy • Racing Red|Spiegelfolie/.test(n))area='acc';
      else if(n.includes('Yamaha • Racing Blue'))area=/13/.test(part)?'acc':'main';
      else if(/11|13|15|16/.test(part)&&/Beta • Weiß|Piano black|Onyx|Carbon • Klarlack|Prepreg/.test(n))area='main';
      if(!area)return;
      const m=o.material=o.material.clone();
      trim.push({m, area, vertices:m.vertexColors, color:m.color.clone(), rough:m.roughness, metal:m.metalness, coat:m.clearcoat});
    });
  }
  for(const {m,area,vertices,color,rough,metal,coat} of view.trim){
    const custom=P[area]!==stock[area];
    if(vertices && m.vertexColors===custom) {
      m.vertexColors=!custom;
      m.needsUpdate=true;
    }
    if(custom)m.color.set(P[area]);else m.color.copy(color);
    const matt=P.fin==='matt', shiny=P.fin==='metallic';
    m.roughness=matt?.88:shiny?.28:rough;
    m.metalness=matt?0:shiny?.72:metal;
    if(coat!==undefined)m.clearcoat=hi&&!matt?(shiny?1:coat):0;
  }
}
