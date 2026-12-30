'use strict';

// Android WebView. Only the tree owns its touch gestures. Mouse, keyboard,
// scrolling panels, dialogs and the minimap keep their original handlers.
function installAtlasTouch({canvas,stage,camera,zoom,transform,save,toggle}){
 const points=new Map(),slop=8,holdMs=520;
 let last=null,card=null,panning=false,consumed=false,frame=0,hold=0;

 function measure(){
  const [a,b]=points.values();
  if(!b)return {x:a.x,y:a.y,span:0};
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(8,Math.hypot(b.x-a.x,b.y-a.y))};
 }
 function paint(){
  frame=0;
  const cam=camera();
  if(!cam||canvas.hidden||!points.size||!panning)return;
  const now=measure(),dx=now.x-last.x,dy=now.y-last.y;
  // Translate first, then scale about the moving centroid. zoom() already
  // enforces the tree's scale limits, clamps the camera and updates the map.
  cam.x+=dx;cam.y+=dy;
  if(last.span&&now.span!==last.span){
   const r=stage.getBoundingClientRect();
   zoom(cam.k*now.span/last.span,now.x-r.left,now.y-r.top);
  }else if(dx||dy)transform();
  last=now;
 }
 function flush(){
  if(frame){cancelAnimationFrame(frame);paint()}
 }
 function stopHold(){
  clearTimeout(hold);hold=0;
 }
 function start(e){
  if(e.pointerType!=='touch'||canvas.hidden||!camera())return;
  flush();stopHold();
  if(!points.size){
   card=e.target.closest('.card[data-id]');
   consumed=false;panning=false;
   // A tap in the tree also dismisses a search keyboard.
   if(document.activeElement?.matches('input,textarea'))document.activeElement.blur();
   if(card)hold=setTimeout(()=>{
    consumed=true;
    if(card.isConnected&&!canvas.hidden)toggle(card.dataset.id);
   },holdMs);
  }else panning=true;
  points.set(e.pointerId,{x:e.clientX,y:e.clientY});
  last=measure();
  // Keep tracking if a card is replaced by renderGraph() or a finger leaves it.
  canvas.setPointerCapture(e.pointerId);
 }
 function track(e){
  const point=points.get(e.pointerId);
  point.x=e.clientX;point.y=e.clientY;
  if(!panning&&Math.hypot(point.x-last.x,point.y-last.y)<slop)return;
  stopHold();panning=true;
  if(!frame)frame=requestAnimationFrame(paint);
 }
 function move(e){
  if(e.pointerType!=='touch')return;
  // The desktop pointerdown still dismisses popovers. Its pan handler must
  // never see these moves, or the primary finger would pan a second time.
  e.stopImmediatePropagation();
  if(points.has(e.pointerId))track(e);
 }
 function finish(e){
  if(!points.has(e.pointerId))return;
  if(e.type==='pointerup')track(e);
  else consumed=true;
  stopHold();flush();points.delete(e.pointerId);
  if(points.size){last=measure();return}
  if(panning)save();
  else if(!consumed&&!canvas.hidden){
   // Route taps through the original click path, including its double tap
   // detection, card selection, and blank-space highlight reset.
   if(!card)canvas.click();
   else if(card.isConnected)card.click();
  }
  card=null;last=null;panning=false;
 }
 function cancel(){
  if(!points.size)return;
  stopHold();flush();points.clear();
  if(panning)save();
  card=null;last=null;panning=false;
 }
 function suppressNative(e){
  if(e.pointerType==='touch'||e.sourceCapabilities?.firesTouchEvents||
     (e.type==='contextmenu'&&points.size)){
   e.preventDefault();e.stopImmediatePropagation();
  }
 }
 // Prevent a delayed compatibility click or context menu after a touch.
 // The programmatic tap above remains available to the app.
 canvas.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});
 canvas.addEventListener('contextmenu',suppressNative,true);
 canvas.addEventListener('click',suppressNative,true);
 canvas.addEventListener('pointerdown',start,true);
 canvas.addEventListener('pointermove',move,true);
 canvas.addEventListener('pointerup',finish,true);
 canvas.addEventListener('pointercancel',finish,true);
 canvas.addEventListener('lostpointercapture',e=>{if(e.target===canvas)finish(e)});
 window.addEventListener('blur',cancel);
 window.addEventListener('pagehide',cancel);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()});
}
