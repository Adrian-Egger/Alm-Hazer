// Ein Kauf schaltet die Anlage für die zugehörigen Dekore dauerhaft frei.
const dbr = {key:'dbr', name:'DBR Titan + FMF', price:1350};
const exhausts = {
  puchti:{key:'puchti',name:'Titan Sport',price:350},
  radical:{key:'radical',name:'Radical Upper Chrome',price:450},
  voca:{key:'voca',name:'VOCA Lower Titan',price:650},
  rr125fmf:{key:'rr125fmf',name:'Titan + FMF',price:850},
  yzfmf:{key:'yzfmf',name:'Titan + FMF',price:1150},
  ruby:dbr, midnight:dbr, factory:dbr, classic:dbr
};
export function locked(save,id){
  const item=exhausts[id];
  return item && !save.exhausts?.[item.key] ? item : null;
}
export function unlock(save,id){
  const item=locked(save,id);
  if(!item||!Number.isFinite(save.coins)||save.coins<item.price)return false;
  save.exhausts ||= {};
  save.coins-=item.price;
  save.exhausts[item.key]=true;
  return true;
}
export function earnDistance(save,metres){
  save.distanceCredit=(save.distanceCredit||0)+metres;
  const blocks=Math.floor(save.distanceCredit/250);
  save.distanceCredit-=blocks*250;
  return 10*blocks;
}
