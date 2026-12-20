// Nur die drei heutigen IDs erscheinen in der Garage. Alte Schlüssel bleiben
// als Sicherung im Profil. Spielstand und Questreihen behalten ihr Format.
export const REPLACED = {
  rr555:'rrworks', yz429:'yzworks', yzfmf:'yzworks',
  ruby:'violet', midnight:'violet', factory:'violet', classic:'violet'
};
export function migrateBikes(save) {
  const active = save.bike;
  for (const id of new Set(Object.values(REPLACED))) {
    const old = Object.keys(REPLACED).filter(k=>REPLACED[k]===id);
    const current = old.includes(active);
    // Bei mehreren alten Dekoren gewinnt das zuletzt gefahrene Setup.
    const keys = current ? [...old.filter(k=>k!==active),id,active] : [...old,id];
    const owned = new Set(keys.flatMap(k=>Array.isArray(save.own[k])?save.own[k]:[]));
    if (owned.size) save.own[id]=[...owned].sort();
    for (const data of [save.fit,save.paint]) {
      if (current || !Object.hasOwn(data,id)) {
        const choices = keys.filter(k=>data[k] && typeof data[k]==='object');
        if (choices.length) data[id]=Object.assign({},...choices.map(k=>data[k]));
      }
    }
    const quests=save.quests;
    if (quests?.bikes) {
      // Weiter am besten Stand. Alte Meter bleiben für „Fuhrpark“ gutgeschrieben.
      const distance=Math.max(0,...keys.map(k=>Number(quests.bikes[k])||0));
      if(distance)quests.bikes[id]=distance;
    }
    if(Array.isArray(quests?.catBikes) && old.some(k=>quests.catBikes.includes(k))) {
      quests.catBikes=[...new Set(quests.catBikes.map(k=>old.includes(k)?id:k))];
    }
    if(!current) continue;
    save.bike=id;
    // Eine frühere Serien-YZ bleibt Serie, auch wenn Titan bereits gekauft ist.
    if(id==='yzworks'||id==='violet') {
      const key=id==='violet'?'dbr':'yzfmf';
      (save.fit[id]??={}).esd=active!=='yz429' && save.exhausts?.[key]?'A':'S';
    }
  }
  return save;
}
