// Ein Kauf schaltet die Anlage für die zugehörigen Dekore dauerhaft frei.
const dbr = {key:'dbr', name:'DBR Titan + FMF', price:1350};
const yzTitan = {key:'yzfmf',name:'Titan + FMF',price:1150};
const exhausts = {
  puchti:{key:'puchti',name:'Titan Sport',price:350},
  radical:{key:'radical',name:'Radical Upper Chrome',price:450},
  voca:{key:'voca',name:'VOCA Lower Titan',price:650},
  rr125fmf:{key:'rr125fmf',name:'Titan + FMF',price:850},
};
// KTM und Yamaha haben eine gemeinsame Modellbasis je Bike. Die Anlage
// ist ein Werkstattteil. Die gekauften Schlüssel sind dieselben wie in 0.2.
const systems={yzworks:yzTitan, violet:dbr};
export const systemFor=id=>systems[id];
export const ownsSystem=(save,id)=>!!save.exhausts?.[systems[id]?.key];
export function grantPart(save,id,slot,option) {
  if(option==='S')return;
  if(slot==='esd' && systems[id]){
    (save.exhausts??={})[systems[id].key]=true;
    return;
  }
  const parts=save.own[id]??=[];
  if(!parts.includes(slot+option))parts.push(slot+option);
}
export const exhaustFor = id => exhausts[id];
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
