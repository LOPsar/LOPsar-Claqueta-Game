// Descarga del juego completo para jugar sin internet, y puesta al día de lo ya descargado.
import {h,MOVIL,opc,APP} from './base.js';
import {tr} from './idioma.js';
import {ventana,aviso} from './ui.js';
const C='claqueta-estudio',K='claqueta2_offline',U=p=>new URL('../'+p,import.meta.url).href;
export const puede=()=>!APP&&'serviceWorker' in navigator&&'caches' in window&&window.isSecureContext;
export const tiene=()=>!!localStorage.getItem(K);
let inst=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;});
const app=()=>navigator.standalone===true||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
const externos=['https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@500;600;700;800&display=swap',...['app','auth','firestore'].map(f=>`https://cdn.jsdelivr.net/npm/firebase@10.12.0/firebase-${f}-compat.js`)];
const lista=async()=>(await(await fetch(U('offline.json'),{cache:'no-store'})).json()).filter(([,,,g])=>g==='c'||g===(MOVIL?'t':'p')||g===opc.idioma);
// baja solo lo que falta o cambió; pr(hecho,total) en bytes
async function baja(L,pr){const c=await caches.open(C);let v={};try{v=JSON.parse(localStorage.getItem(K+'_v')||'{}');}catch(e){}
  const hay=new Set((await c.keys()).map(r=>r.url)),T=L.reduce((a,x)=>a+x[1],0);let n=0;const cola=[];for(const x of L){if(v[x[0]]===x[2]&&hay.has(U(x[0])))n+=x[1];else cola.push(x);}pr&&pr(n,T);
  const guarda=()=>localStorage.setItem(K+'_v',JSON.stringify(v));let mal=null;
  await Promise.all([0,1,2,3,4].map(async()=>{while(cola.length&&!mal){const x=cola.shift();for(let i=0;;i++)try{const r=await fetch(U(x[0])+'?v='+x[2],{cache:'no-store'});if(!r.ok)throw Error(x[0]+' '+r.status);await c.put(U(x[0]),r);break;}catch(e){if(i>2||e.name==='QuotaExceededError'){mal=e;break;}await new Promise(r=>setTimeout(r,800));}if(mal)break;v[x[0]]=x[2];n+=x[1];guarda();pr&&pr(n,T);}}));
  guarda();if(mal)throw mal;return cola;}
async function letras(){const c=await caches.open(C);for(const u of externos)try{const r=await fetch(u);if(!r.ok)continue;await c.put(u,r.clone());if(/css2/.test(u))for(const m of (await r.text()).matchAll(/url\((https:[^)]+)\)/g))await c.add(m[1]);}catch(e){}}
export async function inicia(){if(!puede())return;try{await navigator.serviceWorker.register(U('sw.js'),{scope:U('')});}catch(e){return;}
  if(tiene()&&navigator.onLine)setTimeout(async()=>{try{await baja(await lista());}catch(e){}},20000);}
const MB=n=>Math.round(n/1e6)+' MB';
export function ver(){const li=h('div',{class:'lin',hidden:''},h('i',{style:'width:0'})),tx=h('p',{role:'status'}),b=h('button',{class:'pri',text:'Descargar'}),q=h('button',{text:'Borrar la descarga'}),ic=h('button',{text:'Poner el ícono en la compu'});
  const pasos=IOS&&!app(),dib=()=>{q.hidden=!tiene();b.textContent=tr(tiene()?'Revisar la descarga':'Descargar');ic.hidden=!(inst&&tiene());};
  b.onclick=async()=>{b.disabled=true;li.hidden=false;tx.textContent=tr('Preparando…');try{navigator.storage&&navigator.storage.persist&&await navigator.storage.persist();await navigator.serviceWorker.ready;const L=await lista();await baja(L,(n,t)=>{li.firstChild.style.width=n/t*100+'%';tx.textContent=MB(n)+' / '+MB(t);});await letras();localStorage.setItem(K,'1');tx.textContent=tr('Listo. Ya puedes jugar sin internet.');}
    catch(e){tx.textContent=tr(e.name==='QuotaExceededError'?'No hay espacio suficiente en este aparato.':'La descarga se cortó. Tócalo de nuevo y sigue donde quedó.');}b.disabled=false;dib();};
  q.onclick=async()=>{await caches.delete(C);localStorage.removeItem(K);localStorage.removeItem(K+'_v');li.hidden=true;tx.textContent=tr('Descarga borrada. Tu partida sigue guardada.');dib();};
  ic.onclick=async()=>{const i=inst;inst=null;i.prompt();dib();};dib();
  ventana('offline','Jugar sin internet',[
    pasos?h('div',{},h('p',{text:'En iPhone hazlo en este orden, para que la descarga quede en el ícono:'}),h('ol',{},['Toca Compartir en Chrome o Safari y elige «Agregar a inicio».','Abre el juego desde ese ícono nuevo.','Entra aquí otra vez y toca Descargar.'].map(t=>h('li',{text:t})))):h('p',{text:MOVIL?'Descarga la versión de teléfono completa. Usa Wi-Fi y no cierres el juego hasta que termine.':'Descarga la versión de compu completa en este navegador. Después abre el mismo enlace o el ícono, aunque no haya internet.'}),
    li,tx,h('div',{class:'bot'},q,ic,pasos?null:b)]);}
