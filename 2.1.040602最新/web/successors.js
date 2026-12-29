'use strict';
// The columns are graph distances. A direct successor wins a tie with a
// two-step path, but every prerequisite link between displayed nodes remains.
function successorGraph(root,next){
 const direct=[...new Set(next.get(root.id))];
 const visible=new Map(direct.map(t=>[t.id,t])),second=[];
 for(const p of direct)for(const t of next.get(p.id)){
  if(t.id===root.id||visible.has(t.id))continue;
  visible.set(t.id,t);second.push(t);
 }
 const depth=new Map([...visible.keys()].map((id,i)=>[id,i<direct.length?1:2]));
 const edges=[];
 for(const t of visible.values())for(const group of t.groups)for(const id of group){
  const p=visible.get(id);
  if(p)edges.push({from:p,to:t,sameColumn:depth.get(id)===depth.get(t.id),optional:group.length>1,cross:p.area!==t.area});
 }
 // Stack siblings together. A shared child belongs in just one row.
 const buckets=direct.map(()=>[]),order=new Map(direct.map((n,i)=>[n.id,i]));
 for(const child of second){
  const parents=child.groups.flat().filter(k=>order.has(k)).map(k=>order.get(k)).sort((a,b)=>a-b);
  buckets[parents[Math.floor((parents.length-1)/2)]].push(child);
 }
 const cols=direct.length?[{layer:1,nodes:direct}]:[];
 if(second.length)cols.push({layer:2,nodes:buckets.flat()});
 const slots=new Map(),rows=Math.max(direct.length,second.length);
 // Start at the top in both columns. A very large fan-out should not push
 // its only parent below the fold. Keep siblings close without blank rows.
 if(rows){
  const tall=cols.find(c=>c.nodes.length===rows);
  tall.nodes.forEach((n,i)=>slots.set(n,i));
  for(const c of cols)if(c!==tall){
   let last=-1;
   c.nodes.forEach((n,i)=>{
    const refs=edges.filter(e=>!e.sameColumn&&(e.from===n||e.to===n)).map(e=>slots.get(e.from===n?e.to:e.from));
    const preferred=refs.length?Math.min(Math.min(...refs)+1.5,refs.reduce((a,b)=>a+b,0)/refs.length):i;
    const slot=Math.max(last+1,Math.min(rows-c.nodes.length+i,preferred));
    slots.set(n,slot);last=slot;
   });
  }
 }
 return {root,visible,depth,cols,edges,slots,rows};
}

function makeSuccessorPanel({next,done,tone,names,img,esc,ico}){
 const graph=root=>successorGraph(root,next);
 const edgeClass=e=>done(e.from.id)&&done(e.to.id)?'learned':e.optional?'optional':e.cross?'cross':'regular';
 function render(m,large=false){
  const {cols,root,edges,visible,slots,rows}=m;
  if(!visible.size)return '';
  const two=cols.length===2,step=large?66:57;
  const label=cols.map(c=>'<div><b>'+(c.layer===1?'第一层':'第二层')+'</b><span>'+c.nodes.length+' 项</span></div>').join('');
  const cards=cols.map((c,col)=>c.nodes.map(n=>{
   const title=n.name+' · T'+n.tier+' · '+names[n.area]+(done(n.id)?' · 已研究':'');
   return '<button class="flow-node side-'+col+(done(n.id)?' researched':'')+
    '" style="--node:'+tone(n)+';top:'+Math.round(slots.get(n)*step)+'px" title="'+esc(title)+'" aria-label="'+esc(title)+'" data-layer="'+c.layer+'" data-jump="'+n.id+'">'+
    img(n)+'<span>'+esc(n.name)+'<small>T'+n.tier+' · '+names[n.area]+'</small></span>'+(done(n.id)?'<i>'+ico('check')+'</i>':'')+'</button>';
  }).join('')).join('');
  const margin=edges.some(e=>e.sameColumn);
  return '<div class="flow-view '+(two?'double':'single')+(large?' enlarged':'')+(margin?' looped':'')+'" style="--tone:'+tone(root)+'">'+
    '<div class="flow-cols">'+label+'</div>'+
    '<div class="flow-body" style="height:'+(rows*step-7)+'px"><svg class="flow-wires" aria-hidden="true"></svg>'+cards+'</div></div>';
 }
 // The links use actual button boundaries, so labels and hit targets stay
 // aligned when the WebView, inspector or expanded dialog is resized.
 const mounted=new Map();
 const observer=new ResizeObserver(entries=>{
  for(const {target} of entries)if(mounted.has(target))paint(target,mounted.get(target));
 });
 function paint(body,m){
  const svg=body.querySelector('svg'),rect=body.getBoundingClientRect();
  if(!rect.width)return;
  const coords=new Map([...body.querySelectorAll('.flow-node')].map(b=>{
   const r=b.getBoundingClientRect();
   return [b.dataset.jump,{left:r.left-rect.left,right:r.right-rect.left,y:r.top-rect.top+r.height/2}];
  }));
  const lanes=[[],[]];
  svg.innerHTML=m.edges.map(e=>{
   const a=coords.get(e.from.id),b=coords.get(e.to.id),same=e.sameColumn;
   const sign=same?(m.cols.length>1&&m.depth.get(e.from.id)===1?-1:1):(a.left<b.left?1:-1);
   const x=sign>0?a.right:a.left;
   const u=(same?sign<0:sign>0)?b.left:b.right;
   const y=a.y,v=b.y;
   const dir=same?-sign:sign;
   const finish=u-dir*5;
   let path;
   if(same){
    const tracks=lanes[sign<0?0:1],top=Math.min(y,v),bottom=Math.max(y,v);
    let k=tracks.findIndex(prev=>prev<top);
    if(k<0)k=tracks.length;tracks[k]=bottom;
    const side=x+sign*(9+Math.min(3,k)*2.3),turn=Math.sign(v-y)*6;
    path='M'+x+' '+y+' Q'+side+' '+y+' '+side+' '+(y+turn)+' V'+(v-turn)+' Q'+side+' '+v+' '+finish+' '+v;
   }else{
    const mid=(x+finish)/2;
    path='M'+x+' '+y+' C'+mid+' '+y+' '+mid+' '+v+' '+finish+' '+v;
   }
   return '<g class="edge '+edgeClass(e)+'" data-from="'+e.from.id+'" data-to="'+e.to.id+'"><path d="'+path+'"/><circle cx="'+x+'" cy="'+y+'" r="2.3"/><polygon points="'+u+','+v+' '+(u-dir*6)+','+(v-3.6)+' '+(u-dir*6)+','+(v+3.6)+'"/></g>';
  }).join('');
 }
 function unmount(container){
  for(const body of mounted.keys())if(!body.isConnected||container.contains(body)){
   observer.unobserve(body);mounted.delete(body);
  }
 }
 function mount(container,m){
  unmount(container);
  const body=container.querySelector('.flow-body');
  if(!body)return;
  mounted.set(body,m);observer.observe(body);paint(body,m);
  const highlight=el=>{
   const id=el?.closest?.('.flow-node')?.dataset.jump;
   const related=new Set([id]);
   body.querySelectorAll('.edge').forEach(line=>{
    const {from,to}=line.dataset,on=from===id||to===id;
    if(on){related.add(from);related.add(to)}
    line.classList.toggle('hot',on);line.classList.toggle('faint',!!id&&!on);
   });
   body.querySelectorAll('.flow-node').forEach(b=>b.classList.toggle('muted',!!id&&!related.has(b.dataset.jump)));
  };
  body.onpointerover=body.onfocusin=e=>highlight(e.target);
  body.onpointerleave=body.onfocusout=()=>highlight(null);
 }
 return {graph,render,mount,unmount};
}
