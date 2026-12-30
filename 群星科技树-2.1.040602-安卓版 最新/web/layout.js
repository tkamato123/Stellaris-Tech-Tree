'use strict';
// Only a deliberate selection highlights direction. The saved detail card
// and the current camera position do not imply that a link is in focus.
const linkColors={normal:'#5488b8',incoming:'#ff55b8',outgoing:'#58d7ff',learned:'#f2c56f'};
function researchLinkState(from,to,focus,fromDone,toDone){
 if(fromDone&&toDone)return 'learned';
 if(to===focus&&!toDone)return 'incoming';
 if(from===focus&&!fromDone)return 'outgoing';
 return 'normal';
}

// Each cell has a clear channel on the right and below. Long links follow those
// channels, even when a tech points to its own tier or to an earlier one.
const CW=210,CH=72,DX=272,DY=108,MX=37,MY=24;
const anchors={
 physics:[
 'fission_power - lasers_1 - shields_1 - power_plant_1 - basic_science_lab_1 - - - hyper_drive_1 - pd_tracking_1 - reactor_boosters_1 space_exploration subspace_drive',
 'fusion_power - lasers_2 - shields_2 - power_plant_2 power_hub_1 physics_1 administrative_ai basic_science_lab_2 combat_computers_1 auxiliary_fire_control cryostasis_1 - - reactor_boosters_2',
 'cold_fusion_power plasma_1 lasers_3 disruptors_1 shields_3 cloaking_1 power_plant_3 power_hub_2 physics_2 self_aware_logic consumer_good_refinement_1 ftl_inhibitor hyper_drive_2 hyper_relays pd_tracking_2',
 'antimatter_power plasma_2 lasers_4 disruptors_2 shields_4 cloaking_2 power_plant_4 planetary_shield_generator physics_3 basic_science_lab_3 global_research_initiative combat_computers_2 hyper_drive_3 wormhole_stabilization cryostasis_2',
 'zero_point_power plasma_3 lasers_5 disruptors_3 shields_5 cloaking_3 energy_lance_1 arc_emitter_1 positronic_implants sapient_ai synchronized_defences combat_computers_3 gateway_activation',
 'jump_drive_1 dark_matter_power_core repeatable_weapon_type_energy_damage repeatable_weapon_type_energy_fire_rate dark_matter_deflector cloaking_dark_matter repeatable_improved_tile_energy_output repeatable_improved_shield_output'
 ],
 society:[
 'planetary_government - - - industrial_farming - basic_health - colonization_1 - planetary_defenses',
 'planetary_unification adaptive_bureaucracy cultural_heritage federation_code eco_simulation food_processing_1 genome_mapping frontier_health deep_sinkhole dense_jungle ground_defense_planning',
 'colonial_centralization galactic_halls - - - - - - terrestrial_sculpting',
 'galactic_administration ideology_projection_1',
 '- ideology_projection_2'
 ],
 engineering:[
 'mass_drivers_1 missiles_1 - ship_armor_1 thrusters_1 basic_industry - - space_construction - starbase_2 corvettes',
 'mass_drivers_2 missiles_2 torpedoes_1 ship_armor_2 afterburners_1 mining_1 powered_exoskeletons alloys_1 space_mining_1',
 'mass_drivers_3 missiles_3 swarmer_missiles_1 ship_armor_3',
 'mass_drivers_4 missiles_4 - ship_armor_4',
 'mass_drivers_5 missiles_5 - ship_armor_5'
 ]
};
function layout(items,domain,mode){
 const cells=new Map(),occupied=[],cols=[],links=[];
 let minTier=mode==='all'&&domain!=='events'?0:Math.min(5,...items.map(n=>n.tier));
 let maxTier=mode==='all'?5:Math.max(minTier,...items.map(n=>n.tier));
 for(let i=minTier;i<=maxTier;i++){
  const col={tier:i,x:MX+cols.length*DX,index:cols.length,items:items.filter(n=>n.tier===i)};
  if(!col.items.length&&mode!=='all')continue;
  cols.push(col);
  let taken=occupied[col.index]=new Set();
  const put=(n,row)=>{
   taken.add(row);
   cells.set(n.id,{n,row,col:col.index,x:col.x,y:MY+row*DY});
  };
  const fixed=mode==='all'?(anchors[domain]?.[i]||'').split(' '):[];
  for(const n of col.items){
   const row=fixed.indexOf(n.id.replace(/^tech_/,''));
   if(row>=0)put(n,row);
  }
  let rest=col.items.filter(n=>!cells.has(n.id));
  // Pull descendants to the row of their closest parent before filling gaps.
  const target=n=>n.groups.flat().map(k=>cells.get(k)).filter(Boolean).sort((a,b)=>b.col-a.col)[0];
  rest.sort((n,m)=>Number(!!target(m))-Number(!!target(n)));
  const bound=Math.max(col.items.length,Math.max(0,...taken)+1);
  for(const n of rest){
   const p=target(n);
   let row=0,best=Infinity;
   for(let j=0;j<bound;j++)if(!taken.has(j)){
    const score=p?Math.abs(j-p.row)+j*.03:j;
    if(score<best){row=j;best=score;}
   }
   put(n,row);
  }
 }
 for(const t of cells.values())for(const g of t.n.groups)for(const id of g){
   const s=cells.get(id);
   if(s)links.push({s,t,alt:g.length>1,cross:s.n.area!==t.n.area});
 }
 const maxRows=Math.max(1,...Array.from(cells.values(),p=>p.row+1));
 const w=Math.max(DX,cols.length*DX+2*MX-(DX-CW)),h=MY*2+maxRows*DY-(DY-CH);
 return {cols,cells,links,w,h};
}
function linkPoints(l){
 const {s,t}=l, x=s.x+CW,y=s.y+CH/2,u=t.x,v=t.y+CH/2;
 const offset=((s.row*13+t.row*7)%5-2)*3;
 if(t.col===s.col+1){
  if(y===v)return [[x,y],[u,v]];
  const mid=(x+u)/2;
  return [[x,y],[mid,y],[mid,v],[u,v]];
 }
 if(t.col===s.col){
  let edge=x+16+offset;
  return [[x,y],[edge,y],[edge,v],[u+CW,v]];
 }
 const ymid=s.y+(v>=y?(CH+DY)/2:(CH-DY)/2)+offset;
 return [[x,y],[x+22+offset,y],[x+22+offset,ymid],[u-21+offset,ymid],[u-21+offset,v],[u,v]];
}
function curve(pts){
 const xy=p=>p.join(' ');
 let d='M'+xy(pts[0]);
 for(let i=1;i<pts.length-1;i++){
   const p=pts[i],near=a=>{
     const x=a[0]-p[0],y=a[1]-p[1],len=Math.hypot(x,y)||1;
     const k=Math.min(.5,11/len);
     return [p[0]+x*k,p[1]+y*k];
   };
   d+='L'+xy(near(pts[i-1]))+'Q'+xy(p)+' '+xy(near(pts[i+1]));
 }
 return d+'L'+xy(pts[pts.length-1]);
}
