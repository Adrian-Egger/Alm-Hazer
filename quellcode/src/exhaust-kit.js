import * as THREE from 'three';

// Both finishes share the measured inlet, clamp positions and outlet of the
// detailed model. Keep the original material references for an exact rollback
// after previewing a kit, including its FMF badge and heat-tinted welds.
function kit(root) {
  const swaps=[];
  for(const name of ['09A-header','09B-silencer']){
    const header=name==='09A-header';
    const part=root.getObjectByName(name);
    part.traverse(mesh=>{
      if(!mesh.isMesh)return;
      const sport=mesh.material;
      if(sport.name==='Soft')return; // baffle
      if(sport.name==='Print fmf.png'){
        swaps.push(on=>{mesh.visible=on;});
        return;
      }
      const cap=sport.name==='Print twill.png';
      const finish=sport.clone();
      finish.name='Serie / '+(header?'Stahl':cap?'Endkappe':'Alu');
      finish.map=null;
      finish.metalness=cap?.53:.76;
      finish.roughness=cap?.41:header?.37:.32;
      finish.clearcoat=0;
      const geometry=mesh.geometry;
      let plain=geometry;
      if(cap){
        finish.vertexColors=false;
        finish.color.setHex(0x484c50);
      }else if(header){
        finish.vertexColors=false;
        finish.color.setHex(sport.name==='Polished'?0x99938c:0x888684);
      }else if(geometry.attributes.color){
        // Replace the blue anodising with brushed aluminium without flattening
        // the contrast on the stainless bands, rivets and mounting bracket.
        plain=geometry.clone();
        const c=plain.attributes.color, p=plain.attributes.position;
        for(let i=0;i<c.count;i++){
          const r=c.getX(i),g=c.getY(i),b=c.getZ(i);
          if(b>r*2 && b>g*1.6){
            const l=.54+.028*Math.sin((p.getZ(i)+.51*p.getY(i))*2200);
            c.setXYZ(i,l*.96,l*.98,l);
          }else if(r>b*1.15)c.setXYZ(i,.27,.26,.24);
        }
      }
      swaps.push(on=>{
        mesh.geometry=on?geometry:plain;
        mesh.material=on?sport:finish;
      });
    });
  }
  return on=>{for(const swap of swaps)swap(on);};
}
export function fitExhaust(view, sport){
  view.swapSystem??=kit(view.m);
  view.swapSystem(sport);
}
