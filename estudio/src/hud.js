// Marcador: reloj, objetivo, mapa pequeño, barra de objetos, energía, y panel de la toma.
import {tickGps} from './gps.js';
import {$,h,ev,$$,clamp,opc} from './base.js';
import {S,hora,ITEMS,AM,nivel,LL} from './estado.js';
import {LVX} from './datos.js';
import {P} from './jugador.js';
import {CAM,evalua,PLN} from './camara.js';
import {ICO,svg,aviso,titulo} from './ui.js';
import {tr} from './idioma.js';
import * as TEL from './telefono.js';
import * as MAP from './mapa.js';
import {panelToma} from './estudio.js';
import * as LI from './libre.js';
import {DN,distrito,arena as MU_a} from './mundo.js';
import {C} from './cielo.js';
import {metros} from './guia.js';
import {H} from './acciones.js';export {H};let din=0;const sem=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
export const telAb=()=>TEL.abierto(),tel=v=>TEL.abre(v);
export function iniciaHud(){const b=$('#barra');for(let i=0;i<9;i++)b.append(h('div',{onclick:()=>{S.sel=i;}},h('em',{text:i+1}),h('span')));$('#vit').append(...[['Salud','v'],['Energía','e'],['Tragos','b']].map(([n,k])=>h('div',{'data-k':k},h('span',{text:tr(n)}),h('i',{},h('u')))));TEL.inicia();
  ev.on('dinero',n=>{const e=$('#rel .din i');if(e){e.textContent=(n>0?'+':'−')+$$(Math.abs(n));e.style.opacity=1;e.style.color=n>0?'var(--ok)':'var(--gri)';clearTimeout(din);din=setTimeout(()=>e.style.opacity=0,2200);}});ev.on('nivel',n=>{titulo('Nivel '+n,2800);aviso('Hay equipo, encargos y vehículos nuevos disponibles.');});ev.on('logro',(n,p)=>{titulo(n,2600);aviso('Logro · +'+$$(p));});}
let ult='';export function refresca(J){document.body.classList.toggle('sinhud',!J.jugando||J.cine);if(!J.jugando)return;const r=$('#rel');r.children[0].textContent=hora();r.children[1].textContent=tr('Día')+' '+S.dia+', '+tr(sem[(S.dia)%7])+' · '+tr('nivel')+' '+nivel();const d=r.children[2];if(!d.firstChild)d.append('',h('i'));d.firstChild.nodeValue=$$(S.cash);
  {let e=r.querySelector('.est');const v=S.abierto&&(S.staff.recep>0||S.hoy.n>0);if(!e)r.append(e=h('span',{class:'est'}));e.style.display=v?'block':'none';if(v){const x=tr('Estudio abierto')+' · '+S.hoy.n+' '+tr(S.hoy.n===1?'cliente':'clientes')+' · '+$$(S.hoy.solo||0);if(e.textContent!==x)e.textContent=x;}}
  const O=H.obj().filter(Boolean).slice(0,3),k=JSON.stringify(O);if(k!==ult){ult=k;const o=$('#obj');o.innerHTML='';O.forEach((q,i)=>o.append(h('div',{class:i?'s':''},h('b',{text:tr(q[0])}),tr(q[1]))));}
  const V={v:S.vida,e:100-S.fat,b:S.beb};$('#vit').childNodes.forEach(e=>{const x=V[e.dataset.k];e.lastChild.firstChild.style.width=x+'%';e.classList.toggle('baja',e.dataset.k!=='b'&&x<25);e.style.display=e.dataset.k==='b'&&x<2?'none':'';});
  const dr=distrito(P.x,P.z);$('#zona').textContent=tr(MU_a()?MU_a().n:DN[dr]||'');$('#mapa').style.display=CAM.visor||panel()||MU_a()?'none':'';$('#zona').style.display=CAM.visor||panel()?'none':'';if(!CAM.visor){MAP.mini($('#mapa canvas'));tickGps(.05);}
  $('#barra').childNodes.forEach((e,i)=>{const it=S.hot[i],ok=it&&ITEMS[it]&&ITEMS[it].own();e.classList.toggle('a',i===S.sel);e.classList.toggle('v',!ok&&i!==S.sel);const q=e.lastChild,z=ok?it:'';if(q.dataset.i!==z){q.dataset.i=z;q.innerHTML=ok?svg(ICO[it]):'';}});$('#barra').style.display=P.carro||CAM.visor?'none':'flex';$('#vit').style.visibility=CAM.visor?'hidden':'';
  const v=$('#vel');v.style.display=P.carro?'block':'none';if(P.carro)v.firstChild.textContent=Math.round(Math.abs(P.carro.v)*3.6);$('#mira').style.opacity=P.tp&&!P.apunta||P.carro?0:1;$('#dano').style.opacity=S.vida<40?(1-S.vida/40)*.8:0;
  // panel de la toma
  {const d=MAP.D.dest,e=$('#dist'),v=d&&!CAM.visor&&!panel();e.style.display=v?'block':'none';if(v)e.textContent=metros(Math.hypot(d.x-P.x,d.z-P.z));}
  const t=H.toma()||panelToma(),z=$('#toma');if(!t){z.style.display='none';return;}z.style.display='block';const e=t.suj&&CAM.visor?evalua(t.suj,t.tt,{luz:t.luz?t.luz[0]:1}):null;const li=(ok,x)=>h('li',{class:ok?'ok':'',text:tr(x)});z.classList.toggle('libre',!!t.libre);z.onclick=t.libre?()=>LI.menu():null;z.innerHTML='';z.append(h('h3',{text:t.t}),h('div',{text:tr(t.s)}));const u=h('ul');(t.req||[]).forEach(([ok,x])=>u.append(li(ok,x)));if(e){u.append(li(e.enc>.7&&!e.atras,'Encuadre'),li(e.tam>.85&&!e.atras,PLN[t.tt]||'Plano'),li(e.ex>.8,'Exposición'),li(e.fo>.75,'Foco'));if(t.luz)u.append(li(t.luz[0]>.94,'Luz'));const tp=e.tips[0]||(t.luz&&t.luz[1]);z.append(u,h('small',{text:tr(tp||(t.video?'Mantén clic izquierdo para grabar':'Dispara'))}));}else{z.append(u,h('small',{text:tr(t.ay||'Clic derecho para mirar por la cámara')}));}if(t.prog!==undefined)z.append(h('div',{class:'lin'},h('i',{style:`width:${clamp(t.prog)*100}%`})));}
const panel=()=>!!(H.toma()||panelToma());
export function prom(c){const e=$('#prom');if(!c||!c.txt||C.oculta){e.style.display='none';e.dataset.t='';return;}const k=c.txt+(c.alt||'');e.style.display='flex';e.style.top=P.carro?'86%':'';if(e.dataset.t===k)return;e.dataset.t=k;e.innerHTML='';e.ontouchstart=q=>{q.preventDefault();ev.emit('usa');};e.append(h('kbd',{text:'E'}),tr(c.txt));if(c.alt)e.append(h('kbd',{text:'F'}),h('span',{class:'alt',text:tr(c.alt)}));}
