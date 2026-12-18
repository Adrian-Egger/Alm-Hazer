// Eigene Fahrzeuge, Modellmaße in Metern. Leistungswerte sind Spielabstimmungen.
export const FLEET = {
  rr555: ['Beta RR 125 2T', '555 · Carbon', 'Beta-RR-555-Carbon', 'hornisse', 'Rotes Hexagon Angel Eye, Carbonbirne, kurzer Dämpfer und geteilte Felgen.'],
  rr50: ['Beta RR 50', 'Track · Original', 'Beta-RR-50-Track-Original', 'hornisse', 'Leichte 50er mit hochgezogenem Serienauspuff und rotem Endtopf.'],
  radical: ['Beta RR 50', 'Radical Upper Chrome', 'Beta-RR-50-Track-Radical-Upper-Chrome', 'hornisse', 'Verchromter Upper und Carbon-Endtopf. Dreht oben raus länger.'],
  voca: ['Beta RR 50', 'VOCA Lower Titan', 'Beta-RR-50-Track-Voca-Lower', 'hornisse', 'Tiefer Titankrümmer mit blauen Schweißnähten und rotem VOCA-Endtopf.'],
  rr125: ['Beta RR 125 4T', 'Weiß · Serie', 'Beta-RR-125-Weiss-Serie', 'gams', 'Viertakter in Weiß und Rot mit Gussfelgen und Serienanlage.'],
  rr125fmf: ['Beta RR 125 4T', 'Weiß · Titan + FMF', 'Beta-RR-125-Weiss-Titan-FMF', 'gams', 'Polierter Titankrümmer und blauer FMF-Endtopf.'],
  puch: ['Puch Turbo', 'Serie', 'Puch-Turbo-Serie', 'gelse', 'Elfenbein, Chrom und der originale schwarze Auspuff. Schaltet automatisch.'],
  puchti: ['Puch Turbo', 'Titan Sport', 'Puch-Turbo-Zweitakt', 'gelse', 'Zweitakter mit geschweißter Titanbirne und mehr Durchzug.'],
  yz429: ['Yamaha YZ450F', '429 · Serie', 'YZ450F-429-Serie', 'lawine', 'Blaue 429 mit goldener Gabel und Serienauspuff.'],
  yzfmf: ['Yamaha YZ450F', '429 · Titan + FMF', 'YZ450F-429-Titan-FMF', 'lawine', 'Startnummer 429, Titananlage und FMF Factory 4.1.'],
  ruby: ['KTM 500 EXC', 'Ruby · DBR Titan', 'EXC-500-Supermoto-v04', 'foehn', 'Rotes Chromdekor, geschweißter DBR-Titankrümmer und FMF.'],
  midnight: ['KTM 500 EXC', 'Midnight', 'EXC-500-Supermoto-Midnight', 'foehn', 'Dunkles Dekor und blaue Sitzbank auf der 500er.'],
  factory: ['KTM 500 EXC', 'Factory', 'EXC-500-Supermoto-Factory', 'foehn', 'Schwarz und Orange im Factory-Dekor.'],
  classic: ['KTM 500 EXC', 'Classic', 'EXC-500-Supermoto-Classic', 'foehn', 'Klassische orange Verkleidung mit hellem Tank.']
};
export const profile = id => FLEET[id]?.[3] || id;
export const soundKey = id => profile(id) === 'gelse' ? 'gelse50' : profile(id);
export function installFleet(specs) {
  for (const [id,[name,variant,file,base,txt]] of Object.entries(FLEET)) {
    const puch = base === 'gelse', beta = file.startsWith('Beta'), small = base === 'hornisse' && id !== 'rr555';
    const wheelbase = puch ? 1.136 : beta ? 1.425 : 1.489;
    const S = specs[id] = { ...specs[base], base, name, variant, txt, s:wheelbase/1.485,
      r: puch ? .258 : beta ? .307 : .312,
      rf: puch ? .258 : beta ? .304 : .300,
      grip: puch ? [.275,1.027,-.288] : [.338,1.158,beta ? -.264 : -.296],
      ft: puch ? [.177,.26,.064] : [.166,.424,.141],
      sit: puch ? [-.166,.084,.13] : beta ? [-.042,.022,-.025] : base === 'lawine' ? [-.028,.01,-.025] : [.008,.015,-.02],
      tail: puch ? [[-.43,.23],[-.377,.49]] : beta && id !== 'rr555' ? [[-.395,.41],[-.298,.65]] : [[-.30,.65]],
    };
    if (small) Object.assign(S,{pop:9.4,typ:'Zweitakt · 50 cm³',slip:.42});
    if (id==='rr50') {delete S.pb;S.slip=.36;}
    if (id==='rr555') Object.assign(S, {typ:'Zweitakt · 125 cm³', angelEye:true});
  }
}
export function palette(id) {
  const b=profile(id), puch=b==='gelse', yz=b==='lawine', ktm=b==='foehn';
  const orange=['classic','factory'].includes(id), blue=id==='midnight';
  const accent=orange?'#ff6000':yz?'#214de6':blue?'#f2f2f2':'#ee1222';
  return {main:puch?'#ebe4d4':b==='gams'?'#fcfcff':blue?'#161f35':orange?'#ff6000':yz?'#234dd2':'#111216',
    acc:accent,seat:puch?'#131418':blue?'#203779':b==='gams'||b==='hornisse'?'#eb1023':'#19191e',
    rim:puch?'#c3c6c7':'#14161b',suit:puch?'#263049':blue?'#203777':accent};
}
export function paintModel(view,stock,P,hi) {
  if (!view.trim) {
    const trim=view.trim=[];
    view.m.traverse(o=>{
      if(!o.isMesh)return;
      const n=o.material.name.replace(/\.\d+$/,'');
      const part=(o.parent?.name || '')+' '+o.name;
      let area;
      if(/Sella|Sattel|Kunstleder/.test(n))area='seat';
      else if(n.includes('Felge')||n==='Leichtmetall')area='rim';
      else if(/Elfenbein|Midnight|Racing Orange/.test(n))area='main';
      else if(/Zinnober|Rosso corsa|Candy • Racing Red|Spiegelfolie/.test(n))area='acc';
      else if(n.includes('Yamaha • Racing Blue'))area=/13/.test(part)?'acc':'main';
      else if(/11|13|15|16/.test(part)&&/Beta • Weiß|Piano black|Onyx|Carbon • Klarlack/.test(n))area='main';
      if(!area)return;
      const m=o.material=o.material.clone();
      trim.push({m, area, color:m.color.clone(), rough:m.roughness, metal:m.metalness, coat:m.clearcoat});
    });
  }
  for(const {m,area,color,rough,metal,coat} of view.trim){
    if(P[area]===stock[area])m.color.copy(color);else m.color.set(P[area]);
    const matt=P.fin==='matt', shiny=P.fin==='metallic';
    m.roughness=matt?.88:shiny?.28:rough;
    m.metalness=matt?0:shiny?.72:metal;
    if(coat!==undefined)m.clearcoat=hi&&!matt?(shiny?1:coat):0;
  }
}
