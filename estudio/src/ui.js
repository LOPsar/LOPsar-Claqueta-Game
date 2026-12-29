// Ventanas, avisos, diálogos y el marcador de la pantalla.
import {$,h,ev,$$,clamp,opc} from './base.js';
import {suelta,captura,tac,limpiaPulsos,M} from './entrada.js';
import {tr} from './idioma.js';
export const pila=[];export const hayVent=()=>pila.length>0||dial.on;
export function ventana(id,tit,cont,o={}){if(!o.encima)while(pila.length)quita(pila.pop());const c=h('div',{class:'vent'+(o.ancho?' an':''),role:'dialog','aria-label':tit||id},tit!==null?h('div',{class:'cab'},h('div',{},h('h2',{text:tr(tit)}),o.sub?h('small',{text:tr(o.sub)}):null),o.fija?null:h('button',{class:'x','aria-label':tr('Cerrar'),onclick:()=>cierra()},'×')):null,cont);traduce(c);const f=h('div',{class:'fondo'+(o.lado?' lado':''),onclick:e=>{if(e.target===f&&!o.fija)cierra();}},c);const v={id,f,c,o};pila.push(v);$('#ui').append(f);suelta();document.body.classList.add('convent');ev.emit('ventana',id);const b=c.querySelector('button.pri,button:not(.x),input');b&&!tac.on&&b.focus({preventScroll:true});return v;}
const quita=v=>{v.f.remove();v.o.alCerrar&&v.o.alCerrar();};
export function cierra(todo){if(!pila.length)return;if(todo)while(pila.length)quita(pila.pop());else quita(pila.pop());if(!pila.length){M.x=M.y=.5;document.body.classList.remove('convent');if(!dial.on)setTimeout(()=>{if(!hayVent())captura();},40);ev.emit('cerrada');}}
export const arribaV=()=>pila[pila.length-1];
export function fila(t,s,...b){return h('div',{class:'fila'},h('div',{class:'tx'},h('b',{text:t}),s?h('small',{text:s}):null),b);}
export const bt=(t,f,c,d)=>h('button',{class:c||'',onclick:f,disabled:d},t);export const bot=(...b)=>h('div',{class:'bot'},b);
export function pregunta(t,s,si,o={}){ventana('preg',t,[h('p',{text:s}),bot(bt(o.no||'Cancelar',()=>cierra()),bt(o.si||'Sí',()=>{cierra();si();},'pri'))],{encima:o.encima});}
export function traduce(n){if(opc.idioma==='es')return n;const w=document.createTreeWalker(n,4);const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(t=>{const s=t.nodeValue,k=s.trim();if(k){const r=tr(k);if(r!==k)t.nodeValue=s.replace(k,r);}});return n;}
let nA=0;export function aviso(t,ms=3200,cl=''){const c=$('#avis');const e=h('div',{class:cl,text:tr(t)});if(c.children.length>3)c.firstChild.remove();c.append(e);setTimeout(()=>{e.classList.add('fin');setTimeout(()=>e.remove(),400);},ms);return e;}
export const titulo=(t,ms=2600)=>aviso(t,ms,'g');ev.on('aviso',(t,ms)=>aviso(t,ms));
// ---------- conversación
export const dial={on:false,sal:null};
export function dialogo(nom,txt,ops=[],o={}){const d=$('#dial');dial.on=true;dial.sal=o.alCerrar||null;d.style.display='flex';d.innerHTML='';const todas=ops.concat(o.sinAdios?[]:[[o.adios||'Hasta luego.',()=>finDial()]]);d.append(h('h3',{text:tr(nom)}),h('p',{text:tr(txt)}),h('div',{class:'ops'},todas.map(([t,f],i)=>h('button',{onclick:()=>f()},h('kbd',{text:i+1}),tr(t)))));dial.ops=todas;suelta();if(o.dice!==false)ev.emit('dice',txt,o.per,nom);}
export function finDial(){if(!dial.on)return;dial.on=false;$('#dial').style.display='none';const f=dial.sal;dial.sal=null;ev.emit('calla');f&&f();if(!pila.length)setTimeout(()=>{if(!hayVent())captura();},40);}
let tSub=0;export function subtitulo(t,quien,seg){const e=$('#sub');if(!t){e.style.display='none';return;}if(!opc.subt)return;e.innerHTML='';if(quien)e.append(h('b',{text:tr(quien)}));e.append(tr(t));e.style.display='block';clearTimeout(tSub);tSub=setTimeout(()=>e.style.display='none',(seg||Math.max(2,t.length*.062))*1000+500);}
export function negro(si,ms){const n=$('#negro');n.style.transitionDuration=(ms||350)+'ms';n.style.opacity=si?1:0;return new Promise(r=>setTimeout(r,(ms||350)+20));}
export async function corte(f){await negro(1);await f();await new Promise(r=>setTimeout(r,120));await negro(0);}
export const ICO={cam:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.6"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',gim:'<path d="M12 21v-8M8 21h8"/><rect x="6" y="4" width="12" height="7" rx="1.5"/><circle cx="12" cy="7.5" r="1.8"/>',dron:'<rect x="9" y="10" width="6" height="4" rx="1"/><path d="M9 11 5 8M15 11l4-3M9 13l-4 3M15 13l4 3M2.500 8h5M16.500 8h5M2.500 16h5M16.500 16h5"/>',pis:'<path d="M3 8h17v4h-8l-1 3H9l-1 5H4l1-8H3z"/>',rev:'<path d="M3 9h18v3h-9v3H9l-1 5H4l1-8H3z"/><circle cx="10" cy="10.500" r="1.200"/>'};
export const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
ev.on('tecla',k=>{if(pila.length){const v=arribaV();if(!v.o.fija&&(k==='Escape'||{inv:'KeyI',inventario:'KeyI',mapa:'KeyM',pausa:'KeyP'}[v.id]===k)){cierra();limpiaPulsos();}return;}if(!dial.on)return;const m=/^(?:Digit|Numpad)(\d)$/.exec(k);if(m&&dial.ops[m[1]-1]){dial.ops[m[1]-1][1]();limpiaPulsos();}else if(k==='Escape'&&dial.ops.length){dial.ops[dial.ops.length-1][1]();limpiaPulsos();}});
// en inglés, lo que se vuelve a dibujar dentro de una ventana o de la mesa se traduce solo
const ojoT=new MutationObserver(L=>{if(opc.idioma==='es')return;for(const m of L)for(const n of m.addedNodes){if(n.nodeType===1)traduce(n);else if(n.nodeType===3&&n.nodeValue.trim()){const k=n.nodeValue.trim(),r=tr(k);if(r!==k)n.nodeValue=n.nodeValue.replace(k,r);}}});
for(const q of['#ui','#dial'])document.querySelector(q)&&ojoT.observe(document.querySelector(q),{childList:true,subtree:true});
