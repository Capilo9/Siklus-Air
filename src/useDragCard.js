import {useEffect,useRef} from 'react';

// Visual sementara tidak masuk ke progres. Pointer capture menjaga seret di layar sentuh.
export function useDragCard(findTarget,onPlace){
 const active=useRef(null),suppress=useRef(false);
 const clear=()=>{const d=active.current;if(!d)return;d.ghost?.remove();d.source.classList.remove('drag-card-source');d.target?.classList.remove('drag-card-target');active.current=null;};
 useEffect(()=>{const cancel=e=>{if(!e||e.type==='blur'||e.key==='Escape'){if(active.current)suppress.current=true;clear();}};window.addEventListener('blur',cancel);window.addEventListener('keydown',cancel);return()=>{clear();window.removeEventListener('blur',cancel);window.removeEventListener('keydown',cancel);};},[]);
 const move=e=>{const d=active.current;if(!d||d.pointer!==e.pointerId)return;
  if(!d.ghost&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>8){
   const r=d.source.getBoundingClientRect(),ghost=d.source.cloneNode(true);
   ghost.removeAttribute('id');ghost.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));ghost.setAttribute('aria-hidden','true');ghost.setAttribute('inert','');ghost.tabIndex=-1;
   ghost.classList.add('drag-card-ghost');Object.assign(ghost.style,{position:'fixed',left:'0',top:'0',width:r.width+'px',height:r.height+'px',margin:'0'});
   (d.source.closest('.app')||document.body).appendChild(ghost);d.ghost=ghost;d.offsetX=d.x-r.left;d.offsetY=d.y-r.top;d.source.classList.add('drag-card-source');
  }
  if(!d.ghost)return;
  d.ghost.style.transform=`translate3d(${e.clientX-d.offsetX}px,${e.clientY-d.offsetY}px,0)`;
  const target=findTarget(e.clientX,e.clientY);if(d.target!==target){d.target?.classList.remove('drag-card-target');target?.classList.add('drag-card-target');d.target=target;}
 };
 return (item,onClick)=>({draggable:false,'data-drag-card':item===null?undefined:'true',onDragStart:e=>e.preventDefault(),
  onPointerDown:e=>{if(item===null||e.button!==0||active.current)return;suppress.current=false;active.current={source:e.currentTarget,pointer:e.pointerId,x:e.clientX,y:e.clientY,item};e.currentTarget.setPointerCapture(e.pointerId);},
  onPointerMove:move,onPointerUp:e=>{const d=active.current;if(!d||d.pointer!==e.pointerId)return;move(e);const target=d.target,dragged=!!d.ghost;suppress.current=dragged;clear();if(dragged&&target)onPlace(target,d.item);},
  onPointerCancel:()=>{suppress.current=true;clear();},onLostPointerCapture:clear,
  onKeyDown:()=>{suppress.current=false;},onClick:()=>{if(suppress.current){suppress.current=false;return;}onClick?.();}
 });
}
