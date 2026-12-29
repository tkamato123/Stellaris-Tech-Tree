'use strict';
// These are annotations, never nodes in the research graph or checkable IDs.
function makeRequirementsPanel({by,nodes,done,tone,names,esc,img,ico,source}){
 const kinds={
  dlc:['扩展包','#baa1ff'],origin:['起源','#66d6c1'],perk:['飞升天赋','#f7c36f'],
  empire:['帝国','#7ddcba'],event:['获取途径','#dab0fe'],special:['特殊条件','#a5b0ff'],
  draw:['抽取条件','#efaa82'],gate:['层级','#6cbfff'],start:['开局','#66d6c1']
 };
 function rulesFor(n){
  const rules=[...(source[n.id]||[])];
  if(!n.start&&n.domain!=='events'&&n.tier>1&&n.factor!==0&&n.weight>0){
   const tier=n.tier-1;
   const known=nodes.filter(t=>t.area===n.area&&t.tier===tier&&done(t.id)).length;
   rules.push({kind:'gate',text:'T'+tier+' '+names[n.area]+' '+known+'/6 项',met:known>=6,
    hint:'常规抽取通常需完成 6 项 T'+tier+' '+names[n.area]+'科技，目前已研究 '+known+' 项。'});
  }
  return rules;
 }
 function box(rule){
  const [label,color]=kinds[rule.kind]||kinds.special;
  return '<div class="req-box'+(rule.met?' met':'')+'" data-kind="'+rule.kind+'" style="--ink:'+color+'"'+
    (rule.hint?' title="'+esc(rule.hint)+'"':'')+'><b>'+label+'</b><span>'+esc(rule.text)+'</span>'+
    (rule.met?ico('check'):'')+'</div>';
 }
 function row(n,rules,self=false){
  const researched=done(n.id);
  const tag=self?'div':'button';
  const extra=n.start?' · 起始':n.domain==='events'?' · 事件':'';
  const target='<'+tag+' class="item req-tech'+(researched?' done':'')+'" '+(self?'':'data-jump="'+n.id+'" ')+
    'style="--node:'+tone(n)+'" title="'+esc(n.name+' · '+n.id)+'">'+img(n)+
    '<span>'+esc(n.name)+'<small>T'+n.tier+' · '+names[n.area]+extra+'</small></span>'+
    (researched?ico('check'):self?'':ico('next'))+'</'+tag+'>';
  return '<div class="req-row '+(rules.length?'wired':'plain')+(self?' self':'')+'" data-tech="'+n.id+'">'+
   (rules.length?'<div class="req-inputs">'+rules.map(box).join('')+'</div><svg class="req-wires" aria-hidden="true"></svg>':'')+target+'</div>';
 }
 function render(n,route){
  const own=rulesFor(n);
  const hasGroup=g=>g.some(done),learned=n.groups.filter(hasGroup).length;
  const groupHTML=n.groups.map((group,i)=>{
   const optional=group.length>1;
   const label=optional?'任选一项':'必需';
   const heading=optional||n.groups.length>1?'<div class="req-rule"><span>'+
    (n.groups.length>1?'第 '+(i+1)+' 组 · ':'')+label+'</span>'+(hasGroup(group)?'<b>已满足</b>':'')+'</div>':'';
   return '<section class="req-group'+(optional?' alt':'')+'">'+heading+
     group.map(id=>row(by.get(id),rulesFor(by.get(id)))).join('')+'</section>';
  }).join('');
  const title=(text,more='')=>'<div class="titleline"><button class="req-toggle" data-action="foldReq" aria-expanded="true">'+text+ico('down')+'</button>'+more+'</div>';
  let html='';
  if(own.length)html+='<section class="requirements own-rules">'+title('前置条件')+'<div class="req-rows">'+row(n,own,true)+'</div></section>';
  if(n.groups.length){
   const info=n.groups.length>1?'已满足 '+learned+'/'+n.groups.length+' 组':learned+' / 1';
   const header='<small>'+info+'</small><button class="link" data-action="route">'+ico('route')+(route===n.id?'退出路线':'查看路线')+'</button>';
   html+='<section class="requirements required-tech">'+title('前置科技',header)+'<div class="req-rows">'+groupHTML+'</div></section>';
  }
  return html;
 }
 function paint(el){
  const svg=el.querySelector('.req-wires');
  const frame=svg.getBoundingClientRect();
  if(!frame.width||!frame.height)return;
  const boxes=[...el.querySelectorAll('.req-box')],mid=frame.height/2;
  const pitch=Math.min(6,24/Math.max(1,boxes.length-1));
  svg.innerHTML=boxes.map((box,i)=>{
   const rect=box.getBoundingClientRect(),y=rect.top-frame.top+rect.height/2;
   const v=mid+(i-(boxes.length-1)/2)*pitch,w=frame.width,x=w-5;
   const color=getComputedStyle(box).getPropertyValue('--ink');
   return '<g style="color:'+color+'"><circle cx="0" cy="'+y+'" r="1.9"/><path d="M0 '+y+' C'+w*.48+' '+y+' '+w*.48+' '+v+' '+x+' '+v+'"/><polygon points="'+w+','+v+' '+x+','+(v-3)+' '+x+','+(v+3)+'"/></g>';
  }).join('');
 }
 const watch=new ResizeObserver(entries=>entries.forEach(({target})=>{if(target.isConnected)paint(target)}));
 function mount(container){
  watch.disconnect();
  for(const el of container.querySelectorAll('.req-row.wired')){watch.observe(el);paint(el)}
 }
 return {render,mount};
}
