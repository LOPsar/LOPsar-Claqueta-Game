// Teclado, mouse (con o sin captura), pantalla táctil y control.
import {opc,ev,clamp,$} from './base.js';
export const T={};export const M={dx:0,dy:0,izq:false,der:false,rueda:0,preso:false,x:.5,y:.5};export const tac={on:false,x:0,y:0,ap:false};
export let libreMouse=false;let tL=0,cv,puede=()=>true;export const zona=f=>puede=f;
const pul=new Set();export const pulso=k=>{const r=pul.has(k);pul.delete(k);return r;};export const limpiaPulsos=()=>pul.clear();export const pulsa=k=>pul.add(k);
export function iniciaEntrada(canvas){cv=canvas;
  addEventListener('keydown',e=>{const en=e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);if(en)return;if(['Tab','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','F1'].includes(e.code)||e.ctrlKey&&e.code==='KeyS')e.preventDefault();if(e.repeat)return;T[e.code]=true;pul.add(e.code);ev.emit('tecla',e.code,e);});
  addEventListener('keyup',e=>{T[e.code]=false;});addEventListener('blur',()=>{for(const k in T)T[k]=false;M.izq=M.der=false;});
  cv.addEventListener('mousedown',e=>{if(tac.on)return;if(!puede())return;if(!M.preso&&!opc.sinCaptura&&!libreMouse){captura();if(e.button===0)return;}if(e.button===0){M.izq=true;pul.add('clic');}if(e.button===2){M.der=true;pul.add('clicD');}if(opc.sinCaptura||libreMouse)M.arr=e.button===1||e.button===0;});
  addEventListener('mouseup',e=>{if(e.button===0){M.izq=false;pul.add('sueltaI');}if(e.button===2)M.der=false;M.arr=false;});cv.addEventListener('contextmenu',e=>e.preventDefault());
  addEventListener('mousemove',e=>{M.x=e.clientX/innerWidth;M.y=e.clientY/innerHeight;if(M.preso){if(performance.now()-tL<90)return;M.dx+=clamp(e.movementX,-160,160);M.dy+=clamp(e.movementY,-160,160);}else if((opc.sinCaptura||libreMouse)&&M.arr&&puede()){M.dx+=e.movementX*1.6;M.dy+=e.movementY*1.6;}});
  addEventListener('wheel',e=>{if(puede())M.rueda+=Math.sign(e.deltaY);},{passive:true});
  document.addEventListener('pointerlockchange',()=>{const a=M.preso;M.preso=document.pointerLockElement===cv;tL=performance.now();if(M.preso&&!puede()){suelta();}if(a&&!M.preso){if(!adrede)ev.emit('suelto');adrede=false;}});
  document.addEventListener('pointerlockerror',()=>{libreMouse=true;});
  if(matchMedia('(pointer:coarse)').matches)tactil();addEventListener('touchstart',tactil,{once:true,passive:true});}
export function captura(){if(tac.on||opc.sinCaptura||M.preso||libreMouse)return;try{const p=cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{});}catch(e){libreMouse=true;}}
let adrede=false;export function suelta(){if(M.preso){adrede=true;document.exitPointerLock();}}
// sin captura: el cursor cerca del borde gira la vista
export function bordes(dt){if(M.preso||tac.on||!(opc.sinCaptura||libreMouse)||!puede())return;const f=(v)=>{const d=v-.5;return Math.abs(d)>.34?(d-Math.sign(d)*.34)/.16:0;};M.dx+=f(M.x)*820*dt;M.dy+=f(M.y)*480*dt;}
function tactil(){if(tac.on)return;tac.on=true;document.body.classList.add('tactil');const p=$('#palanca'),b=$('#palanca i');let id=null,cx=0,cy=0,gi=null,gx=0,gy=0;
  addEventListener('touchstart',e=>{for(const t of e.changedTouches){if(t.target.closest('#ui .vent,button,.pan,a,input'))continue;if(!puede())continue;if(t.clientX<innerWidth*.42&&id===null){id=t.identifier;cx=t.clientX;cy=t.clientY;p.style.cssText=`display:block;left:${cx}px;top:${cy}px`;}else if(gi===null){gi=t.identifier;gx=t.clientX;gy=t.clientY;}}},{passive:true});
  addEventListener('touchmove',e=>{for(const t of e.changedTouches){if(t.identifier===id){let x=(t.clientX-cx)/52,y=(t.clientY-cy)/52;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}tac.x=x;tac.y=y;b.style.transform=`translate(${x*34}px,${y*34}px)`;}else if(t.identifier===gi){M.dx+=(t.clientX-gx)*2.1;M.dy+=(t.clientY-gy)*2.1;gx=t.clientX;gy=t.clientY;}}},{passive:true});
  const fin=e=>{for(const t of e.changedTouches){if(t.identifier===id){id=null;tac.x=tac.y=0;p.style.display='none';b.style.transform='';}if(t.identifier===gi)gi=null;}};addEventListener('touchend',fin);addEventListener('touchcancel',fin);
  document.querySelectorAll('#tac [data-k]').forEach(q=>{const k=q.dataset.k;q.addEventListener('touchstart',e=>{e.preventDefault();if(k==='clic'){M.izq=true;pul.add('clic');}else if(k==='der'){tac.ap=!tac.ap;M.der=tac.ap;pul.add('clicD');}else{T[k]=true;pul.add(k);ev.emit('tecla',k,{});}});q.addEventListener('touchend',e=>{e.preventDefault();if(k==='clic'){M.izq=false;pul.add('sueltaI');}else if(k!=='der')T[k]=false;});});}
// control de consola
const an={};export const pad={x:0,y:0,gas:0,on:false};
export function leePad(dt){const g=(navigator.getGamepads?[...navigator.getGamepads()]:[]).find(q=>q&&q.connected);pad.on=!!g;if(!g){pad.x=pad.y=0;return;}const z=v=>Math.abs(v)<.16?0:v;pad.x=z(g.axes[0]);pad.y=z(g.axes[1]);M.dx+=z(g.axes[2])*900*dt;M.dy+=z(g.axes[3])*620*dt;const B={0:'Space',1:'Escape',2:'KeyE',3:'KeyV',4:'q-',5:'q+',8:'KeyM',9:'Escape',12:'Tab',10:'ShiftLeft',14:'KeyF',15:'KeyR'};
  g.buttons.forEach((b,i)=>{const p=b.pressed;if(p!==!!an[i]){an[i]=p;if(i===7){M.izq=p;pul.add(p?'clic':'sueltaI');}else if(i===6){M.der=p;if(p)pul.add('clicD');}else if(B[i]){const k=B[i];if(k==='q-'||k==='q+'){if(p)M.rueda+=k==='q+'?1:-1;}else{T[k]=p;if(p){pul.add(k);ev.emit('tecla',k,{});}}}}});pad.gas=(g.buttons[7]?.value||0)-(g.buttons[6]?.value||0);}
export const eje=()=>{let x=(T.KeyD||T.ArrowRight?1:0)-(T.KeyA||T.ArrowLeft?1:0),y=(T.KeyS||T.ArrowDown?1:0)-(T.KeyW||T.ArrowUp?1:0);x+=tac.x+pad.x;y+=tac.y+pad.y;const l=Math.hypot(x,y);return l>1?[x/l,y/l]:[x,y];};
