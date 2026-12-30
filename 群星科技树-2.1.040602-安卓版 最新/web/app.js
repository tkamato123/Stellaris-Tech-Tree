(async function(){
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=v=>Number(v).toLocaleString('zh-CN');
// Validate bundled data before opening or writing any personal profile.
if(!Array.isArray(window.ATLAS_DATA?.nodes)||window.ATLAS_DATA.nodes.length!==683)
 throw Error('安装包内的科技数据缺失或不完整。请用修复版 APK 覆盖安装，无需清除存档。');
if(!window.ATLAS_CONDITIONS||Object.keys(window.ATLAS_CONDITIONS).length!==460)
 throw Error('安装包内的前置条件缺失或不完整。请用修复版 APK 覆盖安装，无需清除存档。');
const N=window.ATLAS_DATA.nodes, by=new Map(N.map(n=>[n.id,n]));
const names={physics:'物理学',society:'社会学',engineering:'工程学',events:'事件科技'};
const palette={physics:'#63c4ff',society:'#56d9a3',engineering:'#f5b963',events:'#ba95ff'};
const domains=Object.keys(names), def={physics:'tech_lasers_2',society:'tech_galactic_halls',engineering:'tech_mass_drivers_2',events:'tech_cultural_envoys'};
const next=new Map(N.map(n=>[n.id,[]]));
for(const n of N){
 n.groups.flat().forEach(id=>next.get(id).push(n));
 n.search=[n.name,n.en,n.id,n.category,n.desc.join(' '),n.added?'意志力 willpower 4.6新增':''].join(' ').toLowerCase();
}
const idOf=x=>by.has(x)?x:String(x||'').split(':').pop();
const tone=n=>palette[n.area],img=n=>'<img class="techimg" draggable="false" alt="" src="'+n.icon+'">';
const clamp=(a,l,h)=>Math.max(l,Math.min(a,h));
const info=$('#info'),stage=$('#stage'),canvas=$('#canvas'),mini=$('#mini'),table=$('#table'),input=$('#search'),results=$('#results'),pop=$('#popover'),dlg=$('#dialog');
const key='stellaris-atlas-v2',native=window.atlas;
// Session-only selection for link highlighting. Never written to a profile.
let linkFocus=null;
const wideLayout=()=>innerWidth>=960&&innerHeight>=520;
let db,P,D,current,g,cam,items,route=null,stars=false,shown=wideLayout(),sortBy='tier',dir=1;
let filter={},draft={},activePop='',saveTimer,toastTimer,undo=null,saveChain=Promise.resolve(),lastError='',noWrite=false;
const level=id=>P.levels[id]||0, done=id=>level(id)>0, favorite=id=>P.favorites.includes(id);
const future=makeSuccessorPanel({next,done,tone,names,img,esc,ico});
const prereqs=makeRequirementsPanel({by,nodes:N,done,tone,names,img,esc,ico,source:window.ATLAS_CONDITIONS});
const hasGroup=group=>group.some(done),ready=n=>n.groups.every(hasGroup);
const domainItems=d=>N.filter(n=>n.domain===d);
const count=(a,fn)=>a.reduce((m,x)=>m+Number(fn(x)),0);
function toast(msg,allowUndo=false){
 if(conflict&&msg!==lastError)msg+='。'+lastError;
 clearTimeout(toastTimer);const t=$('#toast');
 t.hidden=false;t.innerHTML=esc(msg)+(allowUndo?'<button data-action="undo">撤销</button>':'');
 toastTimer=setTimeout(()=>t.hidden=true,allowUndo?5000:3100);
}
function modal(title,body){
 pop.hidden=true;activePop='';results.hidden=true;
 dlg.innerHTML='<div class="toolbar"><h2>'+esc(title)+'</h2><button class="icon" data-action="dismiss" title="关闭">'+ico('close')+'</button></div>'+body;
 if(!dlg.open)dlg.showModal();
 dlg.scrollTop=0;
}
dlg.addEventListener('close',()=>{if(!dlg.open){future.unmount(dlg);dlg.classList.remove('flow-dialog')}});
function endDialog(){dlg.close();dlg.innerHTML=''}
const actions=(label,act='ok')=>'<div class="err"></div><div class="actions"><button class="box" data-action="dismiss">取消</button><button class="primary" data-action="'+act+'">'+label+'</button></div>';
const uid=()=>crypto.randomUUID?.()||Math.random().toString(36).slice(2);
function make(name,data={}){
 const domain=domains.includes(data.activeDomain)?data.activeDomain:'physics',p={uid:uid(),name:String(name||'未命名档案').slice(0,40),activeDomain:domain,selection:{...def},levels:{},favorites:[],cameras:{},mode:data.mode==='list'?'list':'tree'};
 for(const d of domains){
  let id=idOf(data.selection?.[d]);if(by.get(id)?.domain===d)p.selection[d]=id;
  const c=data.cameras?.[d];
  if(c&&[c.x,c.y,c.k].every(Number.isFinite)&&c.k>=.05&&c.k<=2)p.cameras[d]={x:c.x,y:c.y,k:c.k};
 }
 const add=(key,v)=>{
  const id=idOf(key),n=by.get(id);
  if(n&&Number.isSafeInteger(v)&&v>0)p.levels[id]=Math.max(p.levels[id]||0,v);
 };
 if(data.levels)for(const [id,v] of Object.entries(data.levels))add(id,v);
 if(data.learned)for(const arr of Object.values(data.learned))if(Array.isArray(arr))arr.forEach(k=>add(k,1));
 p.favorites=Array.isArray(data.favorites)?[...new Set(data.favorites.filter(k=>by.has(k)))]:[];
 return p;
}
function normalize(data,restore=false){
 if(data?.schema!==2||!Array.isArray(data.profiles)||!data.profiles.length||!data.profiles.every(p=>p&&typeof p.levels==='object'&&p.levels&&typeof p.name==='string'))throw Error('无法识别档案格式');
 if(data.profiles.some(p=>Array.isArray(p.levels)))throw Error('档案的研究进度格式异常。');
 const seen=new Set(),profiles=data.profiles.map(src=>{
  const p=make(src.name,src);
  // Keep identity on restore. Explicit imports still create new profiles.
  if(restore&&typeof src.uid==='string'&&/^[\w-]{1,80}$/.test(src.uid)&&!seen.has(src.uid))p.uid=src.uid;
  seen.add(p.uid);return p;
 });
 return {schema:2,updated:Number(data.updated)||0,active:clamp(parseInt(data.active)||0,0,profiles.length-1),profiles};
}
function status(message,warning=false){
 $('#save span').textContent=message;
 $('#save').classList.toggle('warn',warning);
 $('#save').title=warning?lastError||message:'立即保存';
}
function remember(){
 if(cam&&!route&&!stars&&!Object.keys(filter).length&&P.mode==='tree')P.cameras[D]={...cam};
}
// Keep schema 2. Only replace the cache this window read or wrote.
let lastCache=null,cacheKnown=false,damagedCache=false,conflict=false,openingState='';
function cacheConflict(){
 if(conflict)return true;
 if(!cacheKnown||damagedCache)return false;
 try{if(localStorage.getItem(key)===lastCache)return false}
 catch{return false}
 conflict=true;lastError='其他窗口已更新档案。请先导出本窗口的进度，再重新打开科技树。';
 status('档案已变化',true);toast(lastError);
 return true;
}
function save(immediate=false){
 clearTimeout(saveTimer);saveTimer=null;
 if(cacheConflict())return;
 remember();
 if(JSON.stringify(db)!==openingState)db.updated=Date.now();
 const raw=JSON.stringify(db);
 let stored=false;
 try{
  if(damagedCache)throw Error('本地缓存损坏，已保留原内容。请导出档案。');
  if(!cacheKnown&&localStorage.getItem(key)!==null)throw Error('无法核对原缓存，请先导出档案。');
  if(raw!==lastCache)localStorage.setItem(key,raw);
  lastCache=raw;cacheKnown=true;stored=true;
 }catch(e){lastError=damagedCache?e.message:'无法写入本地缓存，请导出档案。'}
 if(stored)openingState=raw;
 if(!native||noWrite){
  if(stored&&!noWrite)lastError='';
  status(!stored?'保存失败':noWrite?'仅本地缓存':'已自动保存',!stored||noWrite);return;
 }
 status('保存中');
 const persist=()=>{
  saveTimer=null;
  saveChain=saveChain.then(async()=>{
   if(cacheConflict()||(stored&&raw!==lastCache))return;
   await native.backup(JSON.parse(raw));
   if(conflict)return;
   if(!stored)openingState=raw;
   lastError='';status('已自动保存');
  }).catch(e=>{
   if(conflict)return;
   lastError=e.message;status(stored?'仅本地缓存':'保存失败',true);toast(lastError);
  });
 };
 if(immediate)persist();else saveTimer=setTimeout(persist,260);
}
function resetScope(){route=null;filter={};stars=false;linkFocus=null}
function switchProfile(i){
 db.active=i;P=db.profiles[i];D=P.activeDomain;current=P.selection[D];undo=null;resetScope();
 shown=wideLayout();draw(true);table.scrollTop=0;
}
function matches(n,f=filter){
 return (!f.tier||n.tier===+f.tier)&&(!f.type||!!n[f.type])&&(!f.category||n.category===f.category)&&
 (!f.state||(f.state==='done'?done(n.id):f.state==='todo'?!done(n.id):!done(n.id)&&ready(n)));
}
function pathNodes(id){
 const ids=new Set();
 function visit(k){if(ids.has(k))return;ids.add(k);by.get(k).groups.flat().forEach(visit)}
 visit(id);return N.filter(n=>ids.has(n.id));
}
function renderTabs(){
 document.documentElement.style.setProperty('--accent',palette[D]);
 $('#profileName').textContent=P.name;
 $('#tabs').innerHTML=domains.map(d=>'<button class="tab '+(d===D&&!stars?'active':'')+'" style="--tone:'+palette[d]+'" data-domain="'+d+'" aria-pressed="'+(d===D&&!stars)+'">'+ico(d)+names[d]+'<em>'+domainItems(d).length+'</em></button>').join('');
 $('#starred').classList.toggle('active',stars);
 const f=Object.keys(filter).length;
 $('#filterCount').hidden=!f;$('#filterCount').textContent=f;
 $('#filters').classList.toggle('active',!!f);
 $('#treeBtn').classList.toggle('active',P.mode==='tree');
 $('#listBtn').classList.toggle('active',P.mode==='list');
 const a=stars||route?items:domainItems(D),m=count(a,n=>done(n.id));
 $('#progress').innerHTML='<strong>'+(stars?'全部收藏':route?'研究路线':names[D])+'</strong> 已研究 <b>'+m+' / '+a.length+'</b><i><i style="width:'+m/(a.length||1)*100+'%"></i></i><small>总进度　'+Object.keys(P.levels).length+' / '+N.length+'</small>';
}
function draw(reset=false){
 const prev=table.scrollTop;
 items=route?pathNodes(route):N.filter(n=>(stars?favorite(n.id):n.domain===D)&&matches(n));
 const all=!route&&!stars&&!Object.keys(filter).length;
 if(!all&&items.length&&!items.some(n=>n.id===current))current=items[0].id;
 if(!items.length||linkFocus!==current)linkFocus=null;
 const list=P.mode==='list';
 renderTabs();
 info.hidden=!shown||!current||!items.length;
 $('#mapTools').hidden=canvas.hidden=$('#tiers').hidden=list||!items.length;
 table.hidden=!list||!items.length;
 $('#empty').hidden=!!items.length;
 $('#empty h3').textContent=stars&&!P.favorites.length?'还没有收藏科技':'没有匹配的科技';
 $('#empty button').textContent=stars?'返回科技树':'清除筛选';
 $('#routebar').hidden=!route&&!stars;
 $('#routebar').innerHTML=route?'<b>'+esc(by.get(route).name)+' · 全部前置</b><button data-action="leave">退出路线 '+ico('close')+'</button>':stars?'<b>全部收藏 · '+items.length+'</b><button data-action="leave">退出收藏 '+ico('close')+'</button>':'';
 stage.classList.toggle('scoped',!!route||stars);
 if(items.length){
  g=layout(items,D,all?'all':'partial');
  if(list){renderTable();table.scrollTop=reset?0:prev}
  else{
   renderGraph();
   if(reset||!cam){
    cam=all&&P.cameras[D]?{...P.cameras[D]}:startCamera();
    if(route)fit();else if((!all||!P.cameras[D])&&!onScreen(current))center(current);
   }
   transform();
  }
 }else g=null;
 renderInfo();
}
function renderInfo(keep=false){
 const n=by.get(current);if(info.hidden||!n)return;
 const scroll=keep?info.scrollTop:0;
 const title=(t,num='',more='')=>'<div class="titleline">'+t+'<small>'+num+'</small>'+more+'</div>';
 const model=future.graph(n);
 const section=model.visible.size?
  '<section class="flow-section">'+title('<button class="flow-toggle" data-action="foldFuture" aria-expanded="true">后续科技 '+ico('down')+'</button>',model.visible.size,'<button class="link" data-action="expandFuture" title="放大后续关系图">'+ico('expand')+'放大</button>')+
  '<div class="flow-content">'+future.render(model)+'</div></section>':
  title('后续科技')+'<div class="explain">无后续科技</div>';
 const e=n.desc.map(s=>'<div>'+esc(s).replace(/^([^：]+：)/,'<em>$1</em>').replace(/([+−-]\d[.\d]*%?)/g,'<b>$1</b>')+'</div>').join('');
 const tag=(s,k='')=>'<span class="tag '+k+'">'+s+'</span>';
 info.style.setProperty('--tone',tone(n));
 info.innerHTML='<section class="cover"><div class="infobar"><span>'+ico('layers')+'科技详情</span><button class="icon" data-action="closeInfo" title="收起详情">'+ico('close')+'</button></div>'+
 '<div class="headline">'+img(n)+'<div><h2>'+esc(n.name)+'</h2><small>'+esc(n.en)+'</small></div></div><div class="tags">'+tag(ico(n.area)+names[n.area],'tone')+tag('T'+n.tier)+tag(n.category)+(n.rare?tag('稀有','rare'):'')+(n.danger?tag('危险','danger'):'')+(n.levels?tag('可重复'):'')+(n.start?tag('起始'):'')+(n.domain==='events'?tag('事件'):'')+'</div></section>'+
 '<div class="detail"><div class="stats"><div>'+ico('flask')+'<div><small>研究成本</small><strong>'+fmt(n.cost)+'</strong></div></div><div title="原始权重，固定倍率 ×'+(n.factor??1)+'，实际抽取还受帝国等条件影响">'+ico('weight')+'<div><small>基础权重</small><strong>'+fmt(n.weight)+'</strong></div></div></div>'+
 '<section class="research-effects">'+title('研究效果')+'<div class="effects">'+e+'</div></section>'+
 '<div class="actions"><button class="'+(done(n.id)?'box learned':'primary')+'" data-learn="'+n.id+'">'+ico('check')+(done(n.id)?'已研究 · 取消标记':'标记为已研究')+'</button><button class="star box '+(favorite(n.id)?'on':'')+'" data-star="'+n.id+'" title="'+(favorite(n.id)?'取消收藏':'收藏科技')+'">'+ico('star')+'</button></div>'+
 (n.levels?'<div class="pair note">研究等级 <button class="icon" data-action="less">'+ico('minus')+'</button><b>'+level(n.id)+(n.levels>0?' / '+n.levels:'')+'</b><button class="icon" data-action="more">'+ico('plus')+'</button></div>':'')+
 prereqs.render(n,route)+section+
 '<div class="footlinks"><button data-action="copy" title="复制科技 ID">'+esc(n.id)+ico('copy')+'</button><a href="https://qunxing.huijiwiki.com/wiki/Item%3ATechnology/'+encodeURIComponent(n.id)+'" rel="noopener">中文维基 '+ico('external')+'</a></div></div>';
 prereqs.mount(info);
 future.mount(info,model);
 info.scrollTop=scroll;
}
function renderTable(){
 const col=(key,text)=>'<th><button data-sort="'+key+'">'+text+(key===sortBy?(dir===1?' ↑':' ↓'):'')+'</button></th>';
 const arr=items.slice().sort((a,b)=>dir*(typeof a[sortBy]==='string'?a[sortBy].localeCompare(b[sortBy],'zh-CN'):a[sortBy]-b[sortBy]));
 table.innerHTML='<table><thead><tr>'+col('name','科技名称')+col('tier','层级')+col('category','子领域')+col('cost','成本')+col('weight','权重')+'<th>研究 / 收藏</th></tr></thead><tbody>'+arr.map(n=>'<tr data-id="'+n.id+'" class="'+(current===n.id?'active':'')+'"><td><button class="row">'+img(n)+'<span style="color:'+tone(n)+'">'+esc(n.name)+'</span></button></td><td>T'+n.tier+'</td><td>'+n.category+'</td><td>'+fmt(n.cost)+'</td><td>'+n.weight+'</td><td><button title="切换研究状态" data-learn="'+n.id+'" class="check '+(done(n.id)?'on':'')+'">'+(done(n.id)?ico('check'):'')+'</button><button class="star '+(favorite(n.id)?'on':'')+'" data-star="'+n.id+'" title="收藏">'+ico('star')+'</button></td></tr>').join('')+'</tbody></table>';
}
function renderGraph(){
 const linked=new Set(),lines=[];
 for(const link of g.links){
  const {s,t,alt,cross}=link,a=s.n.id,b=t.n.id;
  const state=researchLinkState(a,b,linkFocus,done(a),done(b));
  const gold=state==='learned',lit=state==='incoming'||state==='outgoing';
  if(lit){linked.add(a);linked.add(b)}
  const col=linkColors[state],dash=gold?'':alt?'4 4':cross?'9 5':'';
  const points=linkPoints(link),d=curve(points),style=state+(lit?' lit':'');
  const dot=p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(lit?3.7:2.7)+'" fill="'+col+'"/>';
  const html='<g class="'+style+'" data-from="'+a+'" data-to="'+b+'" opacity="'+(lit||gold?1:.68)+'"><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+(lit?2.5:1.35)+'" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>'+dot(points[0])+dot(points.at(-1))+'</g>';
  lines.push({lit,html});
 }
 $('#lines').innerHTML=lines.sort((a,b)=>a.lit-b.lit).map(l=>l.html).join('');
 $('#world').style.width=g.w+'px';$('#world').style.height=g.h+'px';
 $('#columns').innerHTML=g.cols.slice(1).map(c=>'<div style="left:'+(c.x-(DX-CW)/2)+'px"></div>').join('');
 $('#cards').innerHTML=Array.from(g.cells.values(),({n,x,y})=>{
  const id=n.id,ok=done(id),star=favorite(id);
  const status=ok?'<span class="badge">'+ico('check')+(level(id)>1?level(id):'')+'</span>':star?'<span class="badge favorite">'+ico('star')+'</span>':'';
  return '<button data-id="'+id+'" class="card '+(id===current?'selected':linked.has(id)?'related':'')+(ok?' done':'')+'" aria-pressed="'+(current===id)+'" title="'+esc(n.name+' · T'+n.tier+' · '+n.category+' · '+n.id)+'" style="--tone:'+tone(n)+';left:'+x+'px;top:'+y+'px;width:'+CW+'px;height:'+CH+'px">'+img(n)+'<div class="cap"><strong class="'+(n.name.length>8?'long':'')+'">'+esc(n.name)+'</strong><div class="sub">'+ico('flask')+'<b>'+(n.cost?fmt(n.cost):n.start?'起始':'特殊')+'</b><i></i>'+n.category+'</div></div>'+status+((n.danger||n.rare)?'<i class="rarity '+(n.danger?'danger':'')+'"></i>':'')+'</button>';
 }).join('');
 $('#tiers').innerHTML=g.cols.map(c=>'<div class="tier"><b>T'+c.tier+'</b><span>'+(c.tier?['','一','二','三','四','五'][c.tier]+'阶科技':'初始科技')+'</span></div>').join('');
}
const dims=()=>[stage.clientWidth,stage.clientHeight];
const topY=()=>innerHeight<=520?(route||stars?70:30):(route||stars?94:45);
function startCamera(){
 const [w]=dims(), k=clamp(w/1040,.72,1.12);
 return {x:0,y:topY(),k};
}
function onScreen(id){
 const p=g?.cells.get(id);if(!p||!cam)return false;
 const [w,h]=dims(),{x,y,k}=cam;
 return p.x*k+x>=0&&(p.x+CW)*k+x<=w&&p.y*k+y>=topY()-6&&(p.y+CH)*k+y<=h-22;
}
function transform(){
 if(!cam||!g||canvas.hidden)return;
 const [w,h]=dims(),k=cam.k;
 const minX=Math.min(0,w-g.w*k),minY=Math.min(topY(),h-g.h*k-64);
 cam.x=clamp(cam.x,minX-12,Math.max(0,(w-g.w*k)/2)+12);
 cam.y=clamp(cam.y,minY,Math.max(topY(),(h-g.h*k+topY())/2)+4);
 $('#world').style.transform='translate('+cam.x+'px,'+cam.y+'px) scale('+k+')';
 $('#zoom').textContent=Math.round(k*100)+'%';
 const tiers=$('#tiers').children;
 g.cols.forEach(({x},i)=>{
   const el=tiers[i];if(!el)return;
   el.style.left=x*k+cam.x+'px';el.style.width=CW*k+'px';el.lastChild.hidden=k<.59;
   el.style.visibility=k<.17?'hidden':'visible';
 });
 const c=mini.getContext('2d'),sx=mini.width/g.w,sy=mini.height/g.h;
 c.clearRect(0,0,mini.width,mini.height);
 c.fillStyle='#0a1525';c.fillRect(0,0,mini.width,mini.height);
 for(const p of g.cells.values()){
   c.fillStyle=done(p.n.id)?'#eabd67':p.n.id===current?'#fff':tone(p.n)+'8a';
   const rw=CW*sx*.77,rh=Math.max(1,CH*sy*.69);
   c.fillRect((p.x+CW/2)*sx-rw/2,Math.round((p.y+CH/2)*sy-rh/2),rw,rh);
 }
 c.fillStyle='#68c6ff30';c.strokeStyle='#86ccff';c.lineWidth=2.5;
 let rect=[clamp(-cam.x/k*sx,1,mini.width-1),clamp((topY()-cam.y)/k*sy,1,mini.height-1),Math.min(w/k*sx,mini.width-2),Math.min((h-topY())/k*sy,mini.height-2)];
 c.fillRect(...rect);c.strokeRect(...rect);
}
function center(id,normal=true){
 if(P.mode==='list'){table.querySelector('[data-id="'+id+'"]')?.scrollIntoView({block:'center'});return}
 const p=g?.cells.get(id);if(!p)return;
 const [w,h]=dims(),k=normal?Math.max(innerHeight<=520 ? .76 : .90,Math.min(cam.k,1.15)):cam.k;
 cam={k,x:w/2-(p.x+CW/2)*k,y:(h+topY())/2-(p.y+CH/2)*k};transform();
}
function zoom(k,x=stage.clientWidth/2,y=stage.clientHeight/2){
 if(!g||canvas.hidden)return;
 const min=Math.min(.26,(stage.clientHeight-topY()-30)/g.h,(stage.clientWidth-24)/g.w);
 k=clamp(k,Math.max(.025,min),1.85);
 cam={k,x:x-(x-cam.x)*k/cam.k,y:y-(y-cam.y)*k/cam.k};transform();
}
function fit(){
 if(!g||canvas.hidden)return;
 const [w,h]=dims(),k=Math.max(.025,Math.min(1.05,(w-16)/g.w,(h-topY()-74)/g.h));
 cam={k,x:(w-g.w*k)/2,y:topY()+3};transform();
}
let pan=null,ignoreClick=false,dragged=false,lastHit='',hitAt=-1000;
function clearLinkFocus(){
 if(!linkFocus)return;
 linkFocus=null;
 if(g&&P.mode==='tree')renderGraph();
}
canvas.addEventListener('click',e=>{
 if(!ignoreClick&&!e.target.closest('[data-id]'))clearLinkFocus();
});
installAtlasTouch({canvas,stage,camera:()=>cam,zoom,transform,save,toggle});
canvas.addEventListener('pointerdown',e=>{
 if(e.pointerType==='touch')return;
 if(!g||e.button!==0||!e.isPrimary)return;
 ignoreClick=false;pan={x:e.clientX,y:e.clientY,ox:cam.x,oy:cam.y};dragged=false;
});
canvas.addEventListener('pointermove',e=>{
 if(!pan||!g||!e.isPrimary)return;
 const dx=e.clientX-pan.x,dy=e.clientY-pan.y;
 if(!dragged&&Math.hypot(dx,dy)<4)return;
 if(!dragged){canvas.setPointerCapture(e.pointerId);canvas.classList.add('panning')}
 dragged=true;cam.x=pan.ox+dx;cam.y=pan.oy+dy;transform();
});
function endPan(){
 if(pan&&dragged){ignoreClick=true;setTimeout(()=>ignoreClick=false,60);save()}
 pan=null;dragged=false;canvas.classList.remove('panning');
}
window.addEventListener('pointerup',endPan);window.addEventListener('pointercancel',endPan);
canvas.addEventListener('pointerleave',()=>{if(!dragged)pan=null});
let wheelTimer;
canvas.addEventListener('wheel',e=>{
 e.preventDefault();const r=stage.getBoundingClientRect();
 if(e.shiftKey){cam.x-=e.deltaY;transform()}
 else zoom(cam.k*Math.exp(-clamp(e.deltaY,-150,150)*.0014),e.clientX-r.left,e.clientY-r.top);
 clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>save(),240);
},{passive:false});
function miniMove(e){
 if(!g)return;
 const r=mini.getBoundingClientRect();
 cam.x=stage.clientWidth/2-(e.clientX-r.left)/r.width*g.w*cam.k;
 cam.y=(stage.clientHeight+topY())/2-(e.clientY-r.top)/r.height*g.h*cam.k;
 transform();
}
mini.onpointerdown=e=>{mini.setPointerCapture(e.pointerId);miniMove(e)};
mini.onpointermove=e=>{if(mini.hasPointerCapture(e.pointerId))miniMove(e)};
mini.onpointerup=()=>save();
window.addEventListener('resize',()=>{closePop();transform()});
new ResizeObserver(()=>{if(P&&g&&!canvas.hidden)transform()}).observe(stage);
if(!wideLayout())mini.parentElement.classList.add('collapsed');
window.addEventListener('blur',endPan);
function goto(id,focus=true){
 const n=by.get(id);if(!n)return;
 remember();
 if(!items.includes(n)||(!route&&!stars&&D!==n.domain)){
  resetScope();D=P.activeDomain=n.domain;cam=null;
 }
 current=id;linkFocus=id;
 if(!route&&!stars&&D===n.domain)P.selection[D]=id;
 shown=true;
 if(focus)draw(!cam);
 else{
  const before=info.hidden;info.hidden=false;
  if(P.mode==='tree'){renderGraph();transform()}else renderTable();
  renderInfo();if(before&&!onScreen(id))focus=true;
 }
 if(focus||P.mode==='tree'&&cam.k<.52)center(id);
 save();
}
function leave(){
 resetScope();D=P.activeDomain;current=P.selection[D];draw(true);
}
function switchDomain(d){
 remember();resetScope();D=P.activeDomain=d;current=P.selection[d];
 draw(true);if(P.mode==='list')center(current);save();
}
function update(id,v){
 const n=by.get(id);if(!n||v<0||v===level(id))return;
 if(n.levels>0&&v>n.levels){toast('已经达到研究上限');return}
 undo={id,old:level(id)};
 if(v)P.levels[id]=v;else delete P.levels[id];
 const s=info.scrollTop;
 draw();info.scrollTop=s;save(true);
 toast(n.name+(v?(n.levels?' · 已研究至 '+v+' 级':' · 已标记为已研究'):' · 已取消研究标记'),true);
}
function toggle(id){
 if(done(id)){
  const blocked=next.get(id).filter(n=>done(n.id)&&n.groups.some(g=>g.includes(id)&&!g.some(x=>x!==id&&done(x))));
  if(blocked.length){
   modal('取消研究标记','<p>以下已研究科技依赖「'+esc(by.get(id).name)+'」。继续将只取消当前标记，并保留后续科技的进度。</p><p>'+blocked.map(n=>esc(n.name)).join('、')+'</p>'+actions('仅取消此项','unlearn'));
   dlg.querySelector('[data-action=unlearn]').onclick=()=>{endDialog();update(id,0)};return;
  }
 }
 update(id,done(id)?0:1);
}
function toggleStar(id){
 const on=favorite(id);
 P.favorites=on?P.favorites.filter(k=>k!==id):[...P.favorites,id];
 const s=info.scrollTop;draw();info.scrollTop=s;save(true);toast(on?'已移除收藏':'已收藏 · '+by.get(id).name);
}
const scores=(q,n)=>n.id===q||n.name===q||n.en.toLowerCase()===q?0:n.added&&q==='4.6'?0:n.name.includes(q)||n.en.toLowerCase().includes(q)?1:n.id.includes(q)?2:3;
let hits=[],cursor=0;
function search(){
 const q=input.value.trim().toLowerCase(),parts=q.split(/\s+/);
 hits=q?N.filter(n=>parts.every(p=>n.search.includes(p))).sort((a,b)=>scores(q,a)-scores(q,b)||a.tier-b.tier):N.filter(n=>n.added);
 cursor=0;results.hidden=false;
 results.innerHTML='<div class="subhead">'+(q?'全部领域 · '+hits.length+' 项结果':'4.6 新增科技')+'</div>'+hits.map((n,i)=>'<button class="entry '+(!i?'active':'')+'" data-search="'+n.id+'">'+img(n)+'<span class="caption">'+esc(n.name)+'<small>'+esc(n.en)+' · '+esc(n.id)+'</small></span><span style="color:'+palette[n.domain]+'">'+names[n.domain]+' · T'+n.tier+'</span></button>').join('')+(!hits.length?'<p class="note">试试科技简称、英文名或 tech_ 开头的 ID。</p>':'');
 results.scrollTop=0;
}
input.onfocus=input.oninput=()=>{closePop();search()};
input.onclick=()=>{if(results.hidden)search()};
function pick(id){
 input.value='';input.blur();results.hidden=true;
 remember();resetScope();cam=null;D=P.activeDomain=by.get(id).domain;goto(id);
}
input.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Escape'){input.value='';results.hidden=true;input.blur();return}
 if(!hits.length)return;
 if(e.key==='Enter'){e.preventDefault();pick(hits[cursor].id)}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();const entries=results.querySelectorAll('.entry');
  entries[cursor].classList.remove('active');cursor=(cursor+(e.key==='ArrowDown'?1:-1)+hits.length)%hits.length;
  entries[cursor].classList.add('active');entries[cursor].scrollIntoView({block:'nearest'});
 }
};
function closePop(){pop.hidden=true;activePop=''}
function menu(name,html,refresh=false){
 if(activePop===name&&!refresh)return closePop();
 activePop=name;results.hidden=true;
 pop.className='pop'+(name==='filters'?' filter':'');pop.innerHTML=html;pop.hidden=false;
 const r=$('#'+name).getBoundingClientRect();
 pop.style.left=Math.max(5,Math.min(innerWidth-pop.offsetWidth-8,r.right-pop.offsetWidth))+'px';
 const top=name==='legend'?r.top-pop.offsetHeight-5:r.bottom+5;
 pop.style.top=clamp(top,4,Math.max(4,innerHeight-pop.offsetHeight-4))+'px';
}
function filters(refresh=false){
 if(!refresh)draft={...filter};
 const group=(title,k,options)=>'<h3>'+title+'</h3><div class="chips">'+Object.entries(options).map(([v,s])=>'<button class="'+((draft[k]||'')===v?'active':'')+'" data-filter="'+k+'" data-value="'+v+'">'+s+'</button>').join('')+'</div>';
 const a=stars?N.filter(n=>favorite(n.id)):domainItems(D);
 const cats=[...new Set(a.map(n=>n.category))];
 menu('filters',group('研究进度','state',{'':'全部',done:'已研究',todo:'未研究',ready:'前置满足'})+group('科技层级','tier',Object.fromEntries([0,1,2,3,4,5].map(i=>[i,'T'+i])))+group('科技类型','type',{'':'全部',rare:'稀有',danger:'危险',levels:'可重复',start:'起始',added:'4.6 新增'})+group('子领域','category',Object.fromEntries(cats.map(c=>[c,c])))+
 '<div class="explain">“前置满足”只核对直接依赖，不含层级、DLC 与帝国条件。</div><div class="toolbar"><button class="tool" data-action="clear">重置</button><button class="primary" data-action="apply">显示 '+a.filter(n=>matches(n,draft)).length+' 项</button></div>',refresh);
}
const option=(symbol,label,act)=>'<button class="entry" data-action="'+act+'">'+ico(symbol)+label+'</button>';
function manage(){
 modal('科技树档案',db.profiles.map((p,i)=>'<div class="archive '+(i===db.active?'active':'')+'"><button class="entry" data-open="'+i+'">'+ico(i===db.active?'check':'folder')+'<span>'+esc(p.name)+'<small>已研究 '+Object.keys(p.levels).length+' 项　收藏 '+p.favorites.length+' 项</small></span></button><button class="icon" data-rename="'+i+'" title="重命名">'+ico('edit')+'</button><button class="icon" data-del="'+i+'" title="删除档案">'+ico('trash')+'</button></div>').join('')+
 '<div class="actions">'+(native?'<button class="tool" data-action="folder">本地备份</button>':'')+'<button class="box" data-action="import">'+ico('import')+'导入</button><button class="primary" data-action="new">'+ico('plus')+'新建档案</button></div>');
}
function unique(base){
 base=String(base||'新档案').trim().slice(0,40);let name=base,i=1;
 while(db.profiles.some(p=>p.name===name))name=base.slice(0,33)+' ('+(++i)+')';
 return name;
}
function addProfiles(profiles,index=0){
 const start=db.profiles.length;
 for(const p of profiles){p.name=unique(p.name);db.profiles.push(p)}
 endDialog();switchProfile(start+index);save(true);
}
function editProfile(i=-1){
 const fresh=i<0;
 modal(fresh?'新建科技树档案':'重命名档案','<label for="newname">档案名称</label><input id="newname" maxlength="40" placeholder="输入档案名称">'+actions(fresh?'创建':'保存'));
 const name=$('#newname');name.value=fresh?unique('新档案'):db.profiles[i].name;name.focus();name.select();
 const confirm=()=>{
  const val=name.value.trim();
  if(!val||db.profiles.some((p,j)=>i!==j&&p.name===val)){$('#dialog .err').textContent=val?'名称已存在':'请填写档案名称';return}
  if(fresh)addProfiles([make(val)]);
  else{db.profiles[i].name=val;renderTabs();save(true);manage()}
 };
 dlg.querySelector('[data-action=ok]').onclick=confirm;name.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)confirm()};
}
function deleteProfile(i){
 modal('删除档案','<p>确定删除「'+esc(db.profiles[i].name)+'」和其中的进度吗？已导出的文件不会受影响。</p>'+actions('确认删除'));
 dlg.querySelector('[data-action=ok]').onclick=()=>{
  db.profiles.splice(i,1);
  if(!db.profiles.length)db.profiles.push(make('默认档案'));
  switchProfile(Math.max(0,db.profiles.indexOf(P)));save(true);manage();
 };
}
function importer(){
 modal('导入研究进度','<p>选择《群星》的 <b>.sav</b> 存档，或导入本版、v2.x 和 v1.4 的 <b>.json</b> 档案。每次导入都会新建档案，保留当前进度。</p><div class="note">本机只读解析。将电脑上的 .sav 或 JSON 文件传到手机，再通过系统文件选择器打开。支持文本格式的单人及多人存档。</div><div class="actions"><button class="primary" data-action="choose">'+ico('folder')+'选择本地文件</button></div>');
}
let loading=0;
$('#file').onchange=async e=>{
 const file=e.target.files[0];e.target.value='';if(!file)return;
 const token=++loading;
 modal('正在读取','<p>正在本机解析存档…</p>');
 try{
  const signature=new Uint8Array(await file.slice(0,2).arrayBuffer());
  if(/\.sav$/i.test(file.name)||(signature[0]===80&&signature[1]===75)){
   const {version,date,countries}=await window.readStellarisSave(file);
   if(token!==loading||!dlg.open)return;
   modal('选择帝国','<p>'+esc(version)+'　'+esc(date)+'</p><label>帝国或势力</label><select id="empire">'+countries.map((c,i)=>'<option value="'+i+'">'+(c.player?'[玩家] ':'')+esc(c.name)+' · #'+esc(c.id)+'</option>').join('')+'</select><label>新档案名称</label><input id="newname" maxlength="40"><p id="matched"></p>'+actions('导入为新档案'));
   const emp=$('#empire'),nm=$('#newname');let p;
   emp.onchange=()=>{
    const c=countries[+emp.value];
    nm.value=unique(c.name+' '+date);p=make(nm.value,{levels:c.techs});
    const matched=Object.keys(p.levels).length,lost=Object.keys(c.techs).length-matched;
    $('#matched').textContent='已匹配 '+matched+' 项已研究科技'+(lost?'，另有 '+lost+' 项不在当前科技库中，将跳过。':'。');
   };
   emp.onchange();dlg.querySelector('[data-action=ok]').onclick=()=>{p.name=nm.value.trim()||p.name;addProfiles([p]);toast('游戏研究进度已导入')};
  }else{
   if(file.size>16*1024*1024)throw Error('科技树 JSON 超过 16 MB');
   const raw=JSON.parse((await file.text()).replace(/^\uFEFF/,''));
   if(token!==loading||!dlg.open)return;
   let profiles,index=0;
   if(raw?.profiles){const converted=normalize(raw);profiles=converted.profiles;index=converted.active}
   else{
    const data=raw?.data??raw;
    if(!data||(!data.levels&&!data.learned)||typeof(data.levels??data.learned)!=='object'||Array.isArray(data.levels))throw Error('没有找到科技树的研究进度');
    profiles=[make(data.name||file.name.replace(/\.tech\.json$/i,''),data)];
   }
   modal('导入科技树','<p>将新增 '+profiles.length+' 份档案，重名时会自动添加序号。</p>'+profiles.slice(0,10).map(p=>'<p>'+esc(p.name)+' · 已研究 '+Object.keys(p.levels).length+' 项</p>').join('')+actions('确认导入'));
   dlg.querySelector('[data-action=ok]').onclick=()=>{addProfiles(profiles,index);toast('已导入 '+profiles.length+' 份档案')};
  }
 }catch(e){if(token===loading&&dlg.open)modal('导入失败','<p>'+esc(e instanceof SyntaxError?'JSON 格式无效，请检查档案是否完整。':String(e.message).replace('WebView2、Edge 或 Chrome','Android System WebView'))+'</p>'+actions('重新选择','choose'))}
};
function download(blob,suffix){
 const a=document.createElement('a');
 a.download=P.name.replace(/[\\/:*?"<>|]/g,'_')+suffix;
 if(native?.exportFile){native.exportFile(blob,a.download).catch(e=>toast(e.message));return}
 const url=URL.createObjectURL(blob);a.href=url;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
async function png(){
 if(!g)return toast('当前没有可导出的科技');
 try{
  toast('正在生成科技树图片…');
  const b=await window.exportTreePng({graph:g,title:P.name+' · '+(route?by.get(route).name+'研究路线':stars?'收藏':names[D]),levels:P.levels,favorites:P.favorites,active:current,linkFocus,palette});
  download(b,'-'+names[D]+'.png');if(!native)toast('已生成 PNG 图片');
 }catch(e){toast('导出失败 · '+e.message)}
}
function help(){
 modal('群星科技树 · 2.1.040602','<p>面向《群星》4.6.2，收录 '+N.length+' 项独立科技。事件科技单独列出，研究进度按科技 ID 统一记录。</p>'+
 '<h3>使用方法</h3><p>单指拖动，双指缩放，双击卡片定位。轻点查看详情，长按约半秒快速标记或取消研究。点右上角的关闭按钮可收起详情。收藏可跨学科查看，点击“查看路线”追溯所有前置。</p>'+
 '<p>点击未研究的科技，亮粉线连接它的直接前置，亮蓝线连接它的直接后续。点画布空白处取消高亮。两端都已研究的连线始终为金色。</p>'+
 '<p><kbd>Ctrl K</kbd> 搜索　<kbd>Ctrl S</kbd> 保存　<kbd>Ctrl Z</kbd> 撤销标记</p><p><kbd>F</kbd> 全览　<kbd>C</kbd> 定位　<kbd>Esc</kbd> 关闭或返回</p>'+
 '<h3>两层后续</h3><p>第一层是当前科技的直接后续，第二层是第一层的直接后续。卡片上的 T 代表游戏中的科技阶级。同一项科技只在最近的一层显示，所有关联仍保留。悬停高亮连线，点击卡片跳转。</p><h3>前置条件与科技</h3><p>文字框连向其适用的科技。飞升、起源及帝国条件单独展示，常规抽取限制和其他获取途径不会计入前置科技进度。多组科技需逐组满足，标注任选的组只需其中一项。</p>'+
 '<h3>研究条件</h3><p>常规 T2 至 T5 科技通常要求同学科前一阶已研究 6 项。路线列出直接和间接依赖，可手动跳过。成本和权重为基础值，条件提示未覆盖所有特殊情况，实际抽取还受 DLC、帝国特性、事件和局内修正影响。</p>'+
 '<p>档案自动保存在'+(native?'应用内，点档案名中的「本地备份」可导出最近两份备份。':'当前浏览器中。')+'建议定期导出 JSON。导入 .sav 仅读取研究记录，不会写回游戏。</p>'+
 '<p>数据来自 <a rel="noopener" href="https://qunxing.huijiwiki.com/wiki/科技树">群星中文维基</a>、v1.4 模板及 <a rel="noopener" href="https://github.com/LindaKuiper/stellaris-tech-tree/tree/master/corona-borealis-4.6.1">4.6.1 科技库</a>。对照 <a rel="noopener" href="https://steamcommunity.com/games/281990/announcements/detail/687524138834726267">4.6.2 补丁说明</a> 更新，详见《更新日志》。</p>');
}

function handle(act){
 if(!act)return;
 if(!['filters','export','legend','clear'].includes(act))closePop();
 switch(act){
 case 'closeInfo':info.hidden=true;shown=false;clearLinkFocus();transform();break;
 case 'reset':case 'leave':leave();break;
 case 'filters':filters();break;
 case 'clear':draft={};filters(true);break;
 case 'apply':remember();filter=draft;route=null;current=P.selection[D];draw(true);break;
 case 'legend':menu('legend',[
  [linkColors.normal,'普通连线'],[linkColors.learned,'两端均已研究'],
  [linkColors.incoming,'直接前置 → 选中科技'],[linkColors.outgoing,'选中科技 → 直接后续'],
  ['#a6bad1','跨学科前置','9 5'],['#a6bad1','任选其一','4 4']
 ].map(([c,t,d])=>'<div class="legendline"><svg width="32" height="6" aria-hidden="true"><path d="M0 3H32" stroke="'+c+'" stroke-width="2.4" stroke-dasharray="'+(d||'none')+'"/></svg>'+t+'</div>').join('')+
 '<div class="subhead">点选未研究科技时高亮前置与后续。<br>点击画布空白处取消高亮。</div><div class="subhead">紫色菱形 · 稀有　红色菱形 · 危险</div>');break;
 case 'foldFuture':{
  const body=info.querySelector('.flow-content');
  body.hidden=!body.hidden;
  info.querySelector('.flow-toggle').setAttribute('aria-expanded',String(!body.hidden));break;
 }
 case 'expandFuture':{
  const n=by.get(current),m=future.graph(n);
  dlg.classList.add('flow-dialog');
  modal(n.name+' · 后续科技','<div class="flow-root">'+img(n)+'<span>T'+n.tier+'　'+esc(n.name)+'</span><small>'+names[n.area]+'　·　共 '+m.visible.size+' 项后续</small></div>'+future.render(m,true));
  future.mount(dlg,m);break;
 }
 case 'route':
  if(route===current)return leave();
  remember();route=current;filter={};stars=false;P.mode='tree';shown=wideLayout();draw(true);break;
 case 'starred':if(stars)return leave();remember();resetScope();stars=true;draw(true);break;
 case 'treeBtn':case 'listBtn':{
  const mode=act==='treeBtn'?'tree':'list';if(mode===P.mode)break;
  remember();P.mode=mode;draw(true);if(mode==='tree'&&!onScreen(current)&&!route)center(current);save();break;
 }
 case 'dismiss':loading++;endDialog();break;
 case 'save':save(true);saveChain.then(()=>toast(lastError||'已保存当前档案'));break;
 case 'archives':manage();break;
 case 'folder':
  modal('本地备份','<p>应用保留最近两次不同的进度。将备份导出到手机后，可通过「导入存档」恢复为新档案。卸载或清除数据前请先导出。</p><div class="actions"><button class="box" data-action="previousBackup">导出上次备份</button><button class="primary" data-action="latestBackup">导出自动备份</button></div><div class="err"></div>');break;
 case 'previousBackup':case 'latestBackup':
  try{native.exportBackup(act==='previousBackup')}catch(e){dlg.querySelector('.err').textContent=e.message}break;
 case 'new':editProfile();break;
 case 'import':importer();break;
 case 'choose':$('#file').click();break;
 case 'export':menu('export',option('download','导出当前档案 · JSON','json')+option('folder','备份全部档案 · JSON','alljson')+option('picture','导出科技树 · PNG','png'));break;
 case 'json':case 'alljson':remember();download(new Blob([JSON.stringify(act==='json'?{game:window.ATLAS_DATA.version,...P}:db,null,2)],{type:'application/json'}),act==='json'?'.tech.json':'-全部档案.json');break;
 case 'png':png();break;
 case 'help':help();break;
 case 'undo':if(undo){const {id,old}=undo;update(id,old);undo=null;toast('已撤销上次标记')}break;
 case 'less':case 'more':update(current,level(current)+(act==='more'?1:-1));break;
 case 'copy':{
  const id=current,fallback=()=>modal('长按复制科技 ID','<input readonly value="'+esc(id)+'">');
  if(!navigator.clipboard?.writeText)fallback();
  else navigator.clipboard.writeText(id).then(()=>toast('已复制 '+id)).catch(fallback);
  break;
 }
 case 'minimap':mini.parentElement.classList.toggle('collapsed');break;
 case 'fit':fit();save();break;
 case 'center':if(!items.some(n=>n.id===current))leave();center(current);save();break;
 case 'out':case 'in':case 'one':if(cam){zoom(act==='one'?1:cam.k*(act==='in'?1.16:1/1.16));save()}break;
 }
}
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('.finder'))results.hidden=true;
 if(!e.target.closest('#popover,#filters,#legend,#export'))closePop();
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button,[data-id],a');
 if(!el)return;
 const d=el.dataset;
 if(d.filter){
  if(d.value&&draft[d.filter]!==d.value)draft[d.filter]=d.value;else delete draft[d.filter];
  filters(true);return;
 }
 if(d.search)return pick(d.search);
 if(d.domain)return switchDomain(d.domain);
 if(d.open!=null){endDialog();switchProfile(+d.open);save(true);return}
 if(d.rename!=null)return editProfile(+d.rename);
 if(d.del!=null)return deleteProfile(+d.del);
 if(d.action==='foldReq'){
  const rows=el.closest('.requirements').querySelector('.req-rows');
  rows.hidden=!rows.hidden;el.setAttribute('aria-expanded',String(!rows.hidden));return;
 }
 if(d.jump){if(dlg.open)endDialog();return goto(d.jump)}
 if(d.star)return toggleStar(d.star);
 if(d.learn)return toggle(d.learn);
 if(d.sort){dir=d.sort===sortBy?-dir:1;sortBy=d.sort;renderTable();table.scrollTop=0;return}
 const target=el.closest('[data-id]');
 if(target&&!ignoreClick){
  const id=target.dataset.id;
  if(e.shiftKey)return toggle(id);
  const twice=lastHit===id&&performance.now()-hitAt<380;lastHit=id;hitAt=performance.now();
  if(twice&&linkFocus===id&&!table.contains(target)){center(id);save();return}
  goto(id,false);return;
 }
 handle(d.action||el.id);
});
document.addEventListener('contextmenu',e=>{
 const el=e.target.closest('[data-id]');if(el){e.preventDefault();toggle(el.dataset.id)}
});
document.addEventListener('keydown',e=>{
 if(dlg.open||e.isComposing)return;
 const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
 if(mod&&k==='k'){e.preventDefault();input.focus();input.select();return}
 if(e.target===input)return;
 const action=mod?({s:'save',z:'undo'})[k]:({f:'fit',c:'center','+':'in','=':'in','-':'out',n:'new','?':'help'})[k];
 if(action){e.preventDefault();handle(action);return}
 if(k==='escape'){if(!pop.hidden)closePop();else if(route||stars)leave();else if(shown)handle('closeInfo');else if(Object.keys(filter).length)leave()}
});
window.atlasBack=()=>{
 if(dlg.open){handle('dismiss');return true}
 if(!results.hidden||document.activeElement===input){input.blur();results.hidden=true;return true}
 if(!pop.hidden){closePop();return true}
 if(route||stars){leave();return true}
 if(shown){handle('closeInfo');return true}
 if(Object.keys(filter).length){leave();return true}
 return false;
};
window.atlasFlush=()=>{if(P&&!conflict&&saveTimer!==null)save(true)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.atlasFlush()});
window.addEventListener('pagehide',()=>{
 if(!P||conflict)return;
 clearTimeout(wheelTimer);remember();
 // A window with no edits must not rotate backups or promote an old copy.
 if(saveTimer!=null||JSON.stringify(db)!==openingState)save(true);
});
let local=null,backup=null;
try{lastCache=localStorage.getItem(key);cacheKnown=true;
 if(lastCache!==null)local=normalize(JSON.parse(lastCache),true);
}catch{damagedCache=cacheKnown;lastError=damagedCache?'本地缓存损坏，已保留原内容。请导出档案。':'本地缓存不可用，建议导出档案。'}
if(native){
 try{const raw=await native.readBackup();if(raw)backup=normalize(raw,true)}
 catch(e){noWrite=true;lastError=e.message}
}
db=backup&&(!local||backup.updated>=local.updated)?backup:local||{schema:2,updated:Date.now(),active:0,profiles:[make('默认档案')]};
switchProfile(db.active);
remember();openingState=JSON.stringify(db);
status(lastError?'检查存档':'已自动保存',!!lastError);
if(lastError)toast(lastError);
// Create the first device-local file only after a successful load. Never rotate
// an existing backup on launch, or replace unreadable content with a blank file.
if(native&&!backup&&cacheKnown&&!damagedCache&&!noWrite&&!lastError)save(true);
})().catch(e=>{console.error(e);const t=document.querySelector('#toast');t.hidden=false;t.textContent='加载失败 · '+e.message});
