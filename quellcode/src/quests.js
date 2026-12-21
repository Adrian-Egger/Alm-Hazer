// The game still owns its original goal awards. New IDs are independent of
// menu order, so adding a challenge does not invalidate an existing save.
const missions = [];
function add(group, rows) {
  for (const [stat, target, unit, reward, title, text] of rows)
    missions.push({id: stat + '-' + target, group, stat, target, unit, reward, title, text});
}

add('Catwalk', [
  ['left',1,'',80,'Links raus','Lande einen Wheelie mit Catwalk links.'],
  ['right',1,'',80,'Rechts raus','Lande einen Wheelie mit Catwalk rechts.'],
  ['catTime',2,'s',110,'In der Schwebe','Halte einen Catwalk 2 Sekunden am Stück und setze das Vorderrad ab.'],
  ['catBest',35,'m',140,'Laufsteg','Lande 35 m Catwalk am Stück.'],
  ['switch',1,'',170,'Seitenwechsel','Zeig beide Catwalks im selben Wheelie.'],
  ['catCount',5,'',130,'Stilsicher','Beende 5 Wheelies mit Catwalk.'],
  ['catTotal',250,'m',200,'Parade','Sammle 250 m Catwalk in gelungenen Wheelies.'],
  ['catTime',6,'s',230,'Wie festgewachsen','Halte einen Catwalk 6 Sekunden am Stück und setze sauber ab.'],
  ['catBest',100,'m',300,'Freischwinger','Lande 100 m Catwalk am Stück.'],
  ['catBoth',3,'',210,'Beidfüßig','Schaffe auf jeder Seite 3 Wheelies mit Catwalk.'],
  ['catFleet',3,'',240,'Alles eine Frage der Balance','Lande einen Catwalk auf 3 verschiedenen Bikes.'],
  ['catMix',1,'',220,'Tanz auf der Bank','Kombiniere Catwalk und Seat Stand in einem Wheelie.'],
]);

add('Stunts', [
  ['w',3,'',60,'Vorne leicht','Lande 3 Wheelies über je 5 m.'],
  ['kick',1,'',90,'Seitentreffer','Zeig einen Side Kick im Wheelie.'],
  ['stand',1,'',90,'Gute Aussicht','Lande einen Wheelie mit Seat Stand.'],
  ['variety',3,'',210,'Kür','Verbinde 3 verschiedene Posen in einem Wheelie.'],
  ['variety',4,'',350,'Volles Programm','Zeig alle 4 Posen in einem Wheelie.'],
  ['wTotal',1000,'m',180,'Einrad-Tour','Sammle 1 km auf dem Hinterrad.'],
  ['wTotal',5000,'m',360,'Einrad-Marathon','Sammle 5 km auf dem Hinterrad.'],
  ['s',3,'',100,'Auf der Nase','Lande 3 Stoppies über je 1,5 m.'],
  ['sTotal',50,'m',170,'Bremsprobe','Sammle 50 m in Stoppies.'],
  ['k',4,'',140,'Funkenflug','Schleife 4 Mal über jeweils mehr als 1 m.'],
  ['kTotal',125,'m',260,'Heißes Heck','Sammle 125 m beim Schleifen.'],
  ['d',5,'',110,'Quertreiber','Zieh 5 Drifts über je 6 m.'],
  ['dTotal',300,'m',170,'Radiergummi','Sammle 300 m Driftstrecke.'],
  ['dTotal',1200,'m',320,'Gummispur','Sammle 1,2 km in Drifts.'],
  ['discipline',4,'',160,'Bodenkür','Schaffe Wheelie, Stoppie, Drift und Schleifer in einer Fahrt ohne Sturz.'],
]);

add('Flugshow', [
  ['jump',3,'',60,'Bodenlos','Lande 3 Sprünge mit je mindestens 0,55 s Flugzeit.'],
  ['nohand',1,'',80,'Freihändig','Lande einen No Hander.'],
  ['nacnac',1,'',90,'Über Kreuz','Lande einen Nac Nac.'],
  ['heel',1,'',90,'Fersenklatscher','Lande einen Heel Clicker.'],
  ['poseSet',4,'',180,'Tricksammlung','Lande Superman, Heel Clicker, No Hander und Nac Nac.'],
  ['clean',5,'',110,'Butterweich','Hol dir 5 Mal den Bonus „Saubere Landung“.'],
  ['cleanStreak',3,'',150,'Punktlandung','Schaffe 3 saubere Landungen in Folge ohne Sturz.'],
  ['flight',30,'s',170,'Flugschein','Sammle 30 Sekunden Flugzeit mit gelandeten Sprüngen.'],
  ['jumpTotal',500,'m',200,'Weitenjagd','Springe insgesamt 500 m weit.'],
  ['front',1,'',180,'Kopfüber','Lande einen Frontflip.'],
  ['poseClean',3,'',190,'Federleicht','Lande 3 Sprünge mit Pose und sauberer Landung.'],
  ['longPose',1,'s',180,'Standbild','Halte eine Pose in der Luft 1 Sekunde lang und lande.'],
  ['flipPose',1,'',260,'Kunstflug','Kombiniere Flip und Pose in einem Sprung.'],
  ['jump',50,'',300,'Stammflieger','Lande 50 Sprünge.'],
]);

add('Touren', [
  ['road',500,'m',50,'Warmfahren','Fahre insgesamt 500 m.'],
  ['road',5000,'m',120,'Dorfrunde','Fahre insgesamt 5 km.'],
  ['road',25000,'m',270,'Tagesausflug','Fahre insgesamt 25 km.'],
  ['road',100000,'m',500,'Hundert am Tacho','Fahre insgesamt 100 km.'],
  ['safe',1500,'m',120,'Unfallfrei','Fahre 1,5 km ohne Sturz oder Neustart.'],
  ['safe',5000,'m',300,'Wie auf Schienen','Fahre 5 km ohne Sturz oder Neustart.'],
  ['gravel',500,'m',120,'Kieswerk','Sammle 500 m auf Schotter.'],
  ['dirt',800,'m',130,'Dreckspatz','Fahre 800 m auf dem Boden der Crossstrecke.'],
  ['manual',1000,'m',140,'Selbst geschaltet','Fahre 1 km mit manueller Schaltung.'],
  ['lean',250,'m',130,'Kurvenjäger','Sammle 250 m mit mindestens 25° Schräglage am Boden.'],
  ['coast',60,'m',120,'Leerlauf','Rolle 60 m am Stück ohne Gas.'],
  ['pace',10,'s',100,'Tempomat','Halte 10 Sekunden lang zwischen 30 und 60 km/h.'],
  ['fast',5,'s',140,'Schnellstraße','Bleibe 5 Sekunden am Stück über 100 km/h.'],
  ['tunnel',1000,'m',130,'Echo','Sammle 1 km im Tunnel.'],
]);

const spots = [
  ['park', -165,222,60,'Trickplatz'],
  ['mine', 905,-32,65,'Steinbruch'],
  ['field', 0,458,90,'Mitte der Landebahn am Flugplatz'],
  ['west', -1450,120,400,'Westtal'],
  ['south', 250,1500,400,'Südtal'],
  ['peakW', -1560,-1125,65,'Hochalm West'],
  ['peakS', 1485,1520,65,'Hochalm Süd'],
  ['lakeW', -1665,578,195,'Ufer des Wildsees'],
  ['lakeS', -122,1862,200,'Ufer des Südsees'],
];
add('Entdecken', [
  ...spots.map(([stat,,,,name],i) => [stat,1,'',i < 3 ? 60 : i < 5 ? 100 : 170,name,'Erreiche „' + name + '“ auf der Karte.']),
  ['spots',9,'',290,'Ortskundig','Besuche alle 9 Entdeckungsziele.'],
  ['peaks',2,'',330,'Gipfelkreuz','Besuche beide Hochalmen in einer Fahrt ohne Sturz.'],
  ['runway',110,'km/h',130,'Abflugbereit','Erreiche 110 km/h auf der Landebahn.'],
  ['parkJump',3,'',120,'Heimspiel','Lande 3 Sprünge auf dem Trickplatz.'],
  ['mineJump',1,'',140,'Sprengung','Lande einen Sprung im Steinbruch.'],
]);

add('Garage', [
  ['fleet',3,'',100,'Probefahrten','Fahre auf 3 Bikes jeweils mindestens 200 m.'],
  ['fleet',8,'',240,'Testpilot','Fahre auf 8 Bikes jeweils mindestens 200 m.'],
  ['fleet',15,'',420,'Fuhrpark','Fahre auf 15 Bikes jeweils mindestens 200 m.'],
  ['puch',500,'m',110,'Mopedliebe','Fahre 500 m auf einer Puch Turbo.'],
  ['rr50',1000,'m',120,'Kleine Klasse','Fahre 1 km auf einer Beta RR 50.'],
  ['rr555',555,'m',110,'Startnummer 555','Fahre 555 m auf der Beta RR 125 2T.'],
  ['rr125',1250,'m',140,'Weißes Trikot','Fahre 1.250 m auf einer Beta RR 125 4T.'],
  ['yamaha',120,'km/h',160,'Blaue Rakete','Erreiche 120 km/h auf einer Yamaha YZ450F.'],
  ['ktm',500,'m',170,'Orange Kurven','Fahre 500 m mit mindestens 20° Schräglage auf einer KTM 500 EXC.'],
  ['two',3000,'m',140,'Zweitaktfan','Fahre 3 km mit Zweitaktern.'],
  ['four',3000,'m',140,'Viertaktfan','Fahre 3 km mit Viertaktern.'],
]);

add('Wettkampf', [
  ['kart',1,'',80,'Ideallinie','Beende eine gezeitete Runde auf der Kartbahn.'],
  ['cross',1,'',100,'Staubwolke','Beende eine gezeitete Runde auf der Crossstrecke.'],
  ['drag',1,'',80,'Ampelstart','Beende einen 400-m-Sprint am Flugplatz.'],
  ['raceSet',3,'',170,'Dreikampf','Beende Kartbahn, Crossstrecke und 400-m-Sprint.'],
  ['kart',5,'',180,'Rundenjagd','Schließe 5 gezeitete Kartrunden ab.'],
  ['cross',3,'',210,'Geländecup','Schließe 3 gezeitete Crossrunden ab.'],
  ['drag',5,'',160,'Sprintserie','Beende 5 Sprints über 400 m.'],
  ['racePB',3,'',190,'Gegen die Uhr','Verbessere 3 Mal eine eigene Bestzeit.'],
  ['combos',10,'',100,'Punktesammler','Sichere 10 Combos.'],
  ['mult',4,'×',100,'Vierfach','Sichere eine Combo mit mindestens 4-fachem Multiplikator.'],
  ['mult',8,'×',210,'Achtfach','Sichere eine Combo mit mindestens 8-fachem Multiplikator.'],
  ['comboPts',50000,'Pkt.',200,'Auf Punktejagd','Sammle 50.000 Punkte aus gesicherten Combos.'],
  ['comboPts',250000,'Pkt.',400,'Highscore','Sammle 250.000 Punkte aus gesicherten Combos.'],
]);

const classics = {
  w50:['Auf dem Hinterrad',50,'m','wheelie'], w200:['Langstrecken-Wheelie',200,'m','wheelie'],
  sch:['Asphaltkontakt',10,'m','schliff'], sch50:['Funkenregen',50,'m','schliff'],
  st:['Hochkant',8,'m','stoppie'], dr:['Rutschpartie',40,'m','drift'],
  j25:['Überflieger',25,'m','sprung'], j50:['Weitsprung',50,'m','sprung'],
  air:['Schwerelos',2.2,'s','airtime'], flip:['Rückwärtsrolle'], sup:['Superheld'], spin:['Karussell'],
  c5:['Punktejäger',5000,'Pkt.','best'], c20:['Combo-König',20000,'Pkt.','best'],
  alm:['Almauftrieb'], v:['Vollgas',140,'km/h','speed'], car:['Haarscharf',5,'','cars'],
  bell:['Glockenspiel',21,'','bells'], kart:['Kartmeister'], cross:['Crossmeister'],
  drag:['Sprinter'], tun:['Licht am Ende'], ok:['Ortswechsel']
};
const family = {
  puch:'puch', puchti:'puch', rr50:'rr50', radical:'rr50', voca:'rr50',
  rr125:'rr125', rr125fmf:'rr125',
  violet:'ktm', yzworks:'yamaha', rrworks:'rr555',
};
const races = ['kart','cross','drag'];
const format = new Intl.NumberFormat('de-DE',{maximumFractionDigits:1});

export class QuestBook {
  constructor(save, goals, store, reward) {
    this.save = save;
    this.store = store;
    this.reward = reward;
    this.data = save.quests ??= {stats:{}, done:[], pin:null, bikes:{}, catBikes:[]};
    this.stats = this.data.stats;
    this.done = new Set(this.data.done);
    this.catalog = missions.concat(goals.map(([id,text]) => {
      const [title, target=1, unit='', stat] = classics[id] || [text];
      return {id, group:'Klassiker', title, text, target, unit, stat, reward:100, legacy:true};
    }));
    this.groups = [...new Set(this.catalog.map(q => q.group))];
    this.byId = new Map(this.catalog.map(q => [q.id,q]));
    this.byStat = new Map();
    for (const q of missions) {
      if (!this.byStat.has(q.stat)) this.byStat.set(q.stat,[]);
      this.byStat.get(q.stat).push(q);
    }
    this.clock = 0;
    this.reset();
  }

  describe(q) {
    const {save, stats} = this;
    const done = q.legacy ? save.done.includes(q.id) : this.done.has(q.id);
    let value = stats[q.stat] || 0;
    if (q.legacy) {
      if (q.stat === 'bells') value = save.bells.length;
      else if (q.stat === 'best' || q.stat === 'cars') value = save[q.stat] || 0;
      else if (q.stat) value = save.rec[q.stat] || value;
    }
    value = done ? q.target : Math.min(value, q.target);
    const scale = q.unit === 's' ? 10 : 1;
    const label = done ? 'Erledigt' : q.target === 1 && !q.unit ? 'Offen'
      : format.format(Math.floor(value*scale)/scale) + ' / ' + format.format(q.target) + (q.unit ? ' ' + q.unit : '');
    const spot = spots.find(s => s[0] === q.stat);
    const location = spot && {x:spot[1],z:spot[2],r:spot[3]};
    return {...q, done, value, ratio:value/q.target, label, location};
  }
  list() { return this.catalog.map(q => this.describe(q)); }
  pin(id) {
    const q = this.byId.get(id);
    this.data.pin = q && this.data.pin !== id && !this.describe(q).done ? id : null;
    this.store();
    return this.pinned();
  }
  pinned() {
    const q = this.byId.get(this.data.pin);
    if (!q) return null;
    const item = this.describe(q);
    return item.done ? null : item;
  }
  flush() {
    if (this.dirty) this.store();
    this.dirty = false;
    this.clock = 0;
  }
  reset() {
    this.flush();
    this.run = {disciplines:new Set(), peaks:new Set(), clean:0};
    this.bike = null;
  }

  // Check only changed counters. Mark paid before the game's credits callback
  // persists the profile to prevent duplicate rewards on a reload.
  best(key, value) {
    if (!(value > (this.stats[key] || 0))) return;
    this.stats[key] = value;
    this.dirty = true;
    const goals = this.byStat.get(key);
    if (!goals) return;
    for (const q of goals) {
      if (value < q.target || this.done.has(q.id)) continue;
      this.done.add(q.id);
      this.data.done.push(q.id);
      if (this.data.pin === q.id) this.data.pin = null;
      this.reward(this.describe(q));
    }
  }
  add(key, delta=1) { this.best(key,(this.stats[key] || 0) + delta); }
  streak(key, active, delta) {
    this.run[key] = active ? (this.run[key] || 0) + delta : 0;
    this.best(key, this.run[key]);
  }

  step(dt, b, tricks) {
    if (b.crash) {
      if (this.bike) this.reset();
      return;
    }
    this.bike = b;
    this.clock += dt;
    if (this.clock >= 5) this.flush();
    const speed = b.speed, kmh = speed * 3.6;
    this.best('speed', kmh);
    this.streak('fast', kmh > 100, dt);
    this.streak('pace', kmh >= 30 && kmh <= 60, dt);
    this.streak('coast', b.thr < .05 && !b.air && speed > .5, speed * dt);
    if (b.air || speed < .1) return;
    const d = speed * dt, lean = Math.abs(b.lean) * 180 / Math.PI;
    this.add('road',d);
    this.streak('safe',true,d);
    if (b.surf === 'gravel' || b.surf === 'dirt') this.add(b.surf,d);
    if (b.man) this.add('manual',d);
    if (lean >= 25) this.add('lean',d);
    if (b.tun) this.add('tunnel',d);
    const id = b.spec.id, model = family[id];
    this.add(b.spec.two ? 'two' : 'four',d);
    if (model === 'yamaha') this.best(model,kmh);
    else if (model && (model !== 'ktm' || lean >= 20)) this.add(model,d);
    const perBike = this.data.bikes;
    if ((perBike[id] || 0) < 200) {
      perBike[id] = (perBike[id] || 0) + d;
      if (perBike[id] >= 200) this.add('fleet');
    }
    for (const [spot,x,z,r] of spots) {
      if ((b.x-x)**2 + (b.z-z)**2 > r*r) continue;
      if (!this.stats[spot]) { this.best(spot,1); this.add('spots'); }
      if (spot === 'peakW' || spot === 'peakS') this.best('peaks',this.run.peaks.add(spot).size);
    }
    if (Math.abs(b.x) <= 295 && Math.abs(b.z-458) <= 31) this.best('runway',kmh);

    // Keep unbanked pose data on the active wheelie itself. A crash or
    // cancelled trick discards it along with that attempt.
    const w = tricks.act.w, key = b.stunt.key;
    if (!w) return;
    if (w.off || (key !== 1 && key !== 2)) { w.side = 0; return; }
    if (w.side !== key) { w.side = key; w.metres = 0; }
    w.metres += d;
    w.catBest = Math.max(w.catBest || 0,w.metres);
    w.catTime = Math.max(w.catTime || 0,b.stunt.age);
    w.catTotal = (w.catTotal || 0) + d;
  }

  trick(key, a) {
    if (!(a.d > ({w:5,k:1,s:1.5,d:6})[key])) return;
    this.add(key);
    this.add(key+'Total',a.d);
    this.best('discipline',this.run.disciplines.add(key).size);
    if (key !== 'w' || !a.tricks) return;
    const poses = a.tricks;
    this.best('variety',poses.size);
    for (const id of poses) this.add(['','left','right','kick','stand'][id]);
    if (!poses.has(1) && !poses.has(2)) return;
    if (poses.has(1) && poses.has(2)) this.add('switch');
    if (poses.has(4)) this.add('catMix');
    this.best('catBoth', Math.min(this.stats.left || 0,this.stats.right || 0));
    this.add('catCount');
    this.add('catTotal',a.catTotal || 0);
    this.best('catTime',a.catTime);
    this.best('catBest',a.catBest);
    const id = this.bike?.spec.id;
    if (id && !this.data.catBikes.includes(id)) {
      // Retired variants may have earned separate credits before their IDs merged.
      const count = Math.max(this.stats.catFleet || 0, this.data.catBikes.length);
      this.data.catBikes.push(id);
      this.best('catFleet',count + 1);
    }
  }

  land(L, pose, b=this.bike) {
    if (L.t < .55) return;
    this.add('jump');
    this.add('jumpTotal',L.dist);
    this.add('flight',L.t);
    this.best('airtime',L.t);
    if (L.clean) this.add('clean');
    this.streak('cleanStreak',L.clean,1);
    if (L.flips > 0 && !L.back) this.add('front');
    let held = false;
    for (const key of ['super','nohand','heel','nacnac']) {
      if (!(pose[key] > .25)) continue;
      if (!this.stats[key]) this.add('poseSet');
      this.add(key);
      this.best('longPose',pose[key]);
      held = true;
    }
    if (held && L.clean) this.add('poseClean');
    if (held && L.flips > 0) this.add('flipPose');
    if (b && Math.abs(b.x+165) <= 60 && Math.abs(b.z-222) <= 42) this.add('parkJump');
    if (b && Math.abs(b.x-905) <= 95 && Math.abs(b.z+32) <= 62) this.add('mineJump');
  }
  combo(points,mult) {
    if (!(points > 0)) return;
    this.add('combos');
    this.add('comboPts',points);
    this.best('mult',mult);
  }
  race(id, seconds) {
    if (!races.includes(id) || !(seconds > 0)) return;
    if (seconds < this.save.rec[id]) this.add('racePB');
    if (!this.stats[id]) this.add('raceSet');
    this.add(id);
  }
}
