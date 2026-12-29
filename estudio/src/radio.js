// La radio del carro: emisoras del juego, tus propios archivos o la música que ya suena en tu compu.
import {ev,opc,APP,pick} from './base.js';
import {PISTAS,suena,contexto} from './pistas.js';
import {guardaV,leeV} from './grabar.js';
import {aviso} from './ui.js';
import {tr} from './idioma.js';
import {mus} from './audio.js';
import {pulso} from './entrada.js';
const EM=['Alba FM','Radio Puerto','Nocturna 99','La Filmoteca','Centro AM','La Esquina FM','Frecuencia 62','Turbo 142','Radio Recuerdo','La Risa FM','Romántica 66','Estadio AM','Medianoche 54','Lluvia FM'];
export const ES=[{id:'ciudad',n:'Ciudad FM'},...PISTAS.map((p,i)=>({id:p.id,n:EM[i],p:p.n})),{id:'tuya',n:'Tu música'},{id:'no',n:'Radio apagada'}];
let son=null,el=null,on=false,iL=0,L=null,url=null;const lista=()=>L||(L=(()=>{try{return JSON.parse(localStorage.getItem('claqueta2_mp3')||'[]');}catch(e){return[];}})());
// en la versión de escritorio, los botones mandan la tecla de música del teclado (la obedece Spotify o lo que esté sonando)
export const tecla=k=>{const q=window.claquetaPC;if(q&&q.musica){q.musica(k);return true;}return false;};
const usaPC=()=>!lista().length&&!!(window.claquetaPC&&window.claquetaPC.musica);let pid=0,sonaba=false;const llama=k=>{pid=performance.now();tecla(k);};
// el reproductor contesta qué suena: así se sabe si hay algo abierto
if(window.claquetaPC&&window.claquetaPC.suena)window.claquetaPC.suena((e,n)=>{if(!on||opc.radio!=='tuya')return;if(e==='no')aviso('No encontré Spotify ni otro reproductor abierto. Ábrelo, dale play una vez y vuelve al carro.',5500);else{sonaba=e==='Playing';if(n.trim().length>2)aviso(tr(sonaba?'Suena':'En pausa')+' · '+n,2600);}});
const calla=()=>{if(son){son.para();son=null;}if(el){el.pause();}};
async function arch(i){const l=lista();if(!l.length)return;iL=(i+l.length)%l.length;const b=await leeV('mp3'+l[iL].k);if(!b||!on)return;if(!el){el=new Audio();el.onended=()=>arch(iL+1);}if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);el.src=url;el.volume=Math.min(1,opc.mus*opc.vol*1.2);el.play().catch(()=>{});aviso(tr('Tu música')+' · '+l[iL].n,2200);}
export async function pon(id,dice=true){if(on&&opc.radio==='tuya'&&id!=='tuya'&&usaPC())llama('para');opc.radio=id;const e=ES.find(q=>q.id===id)||ES[0];calla();mus.calla=on&&id!=='ciudad';if(dice)aviso(e.n===undefined?'':tr(e.n)+(e.p?' · «'+tr(e.p)+'»':''),2000);if(!on)return;if(PISTAS.some(p=>p.id===id)){const s=await suena(id,(Date.now()/1000)%400,Math.min(1,opc.mus*opc.vol*.9));if(on&&opc.radio===id){if(son)son.para();son=s;}else if(s)s.para();}
  else if(id==='tuya'){if(lista().length)arch(iL);else if(usaPC()){llama('pon');if(dice&&!opc.vioRadio){opc.vioRadio=1;ev.emit('guardaOpc');aviso('Tu Spotify suena en el carro. N pasa la canción, B regresa y J pausa.',5500);}}else if(dice)aviso(APP?'Pon Spotify o tu reproductor en la compu: N pasa la canción, B regresa y J pausa.':'Pon tu música en Spotify o donde quieras: el juego deja de sonar. También puedes cargar tus archivos en Ajustes.',6500);}}
addEventListener('beforeunload',()=>{if(on&&opc.radio==='tuya'&&usaPC())tecla('para');});
export function tickRadio(carro){if(!!carro!==on){on=!!carro;if(on)pon(opc.radio||'ciudad',false);else{if(opc.radio==='tuya'&&usaPC())llama('para');calla();mus.calla=false;}}if(!on)return;if(pulso('KeyR')){const i=ES.findIndex(q=>q.id===(opc.radio||'ciudad'));pon(ES[(i+1)%ES.length].id);ev.emit('interruptor');ev.emit('guardaOpc');}
  if(opc.radio==='tuya'){const f=lista().length;if(pulso('KeyN'))f?arch(iL+1):tecla('sig');if(pulso('KeyB'))f?arch(iL-1):tecla('ant');if(pulso('KeyJ')){if(f&&el)el.paused?el.play():el.pause();else tecla('pausa');}}}
ev.on('volumen',()=>{const v=Math.min(1,opc.mus*opc.vol);if(son)son.vol(v*.9);if(el)el.volume=v;});
export async function carga(F){const l=[];for(const f of[...F].slice(0,60)){const k=Date.now().toString(36)+l.length;await guardaV('mp3'+k,f);l.push({k,n:f.name.replace(/\.[^.]+$/,'').slice(0,60)});}L=l;localStorage.setItem('claqueta2_mp3',JSON.stringify(l));iL=0;return l.length;}
export const cuantas=()=>lista().length;export const borra=()=>{L=[];localStorage.removeItem('claqueta2_mp3');};
