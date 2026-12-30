// Arranque y ciclo principal.
import {THREE,MOVIL,$,h,ev,opc,clamp,lerp,V3,angD,$$,pick,rnd} from './base.js';
import * as EN from './entrada.js';
import {T,M,pulso,tac} from './entrada.js';
import * as TA from './taller.js';
import * as MU from './mundo.js';
import {suelo} from './mundo.js';
import {S,pon,nueva,lee,guarda,leeOpc,guardaOpc,hora,nivel,AM,ITEMS,G_,ABRE,CIERRA} from './estado.js';
import {P,cam,hazCuerpo,tickJugador,teleporta,sincMios,mios,sube,baja,VH,refrescaItem,quitaTodos,ponCamara} from './jugador.js';
import * as CI from './cielo.js';
import {C,IM} from './cielo.js';
import {cargaAnims,plantilla,TODOS,Persona} from './gente.js';
import {cargaCarros,Carro} from './carros.js';
import * as CA from './calle.js';
import * as EF from './efectos.js';
import {tickCesped} from './cesped.js';
import {tickVida} from './vida.js';
import * as KM from './camara.js';
import {CAM} from './camara.js';
import * as ES from './estudio.js';
import {ACC,CERCA} from './acciones.js';
import * as UI from './ui.js';
import {aviso,titulo,hayVent,dial} from './ui.js';
import {cargaIdioma,tr} from './idioma.js';
import * as HUD from './hud.js';
import * as MOD from './modulos.js';
const cv=$('#gl');export const J={listo:false,jugando:false,pausa:false,t:0,fps:60,cine:false,vel:1};let R,escena;window.J=J;
export async function arranca(){leeOpc();await cargaIdioma();document.documentElement.lang=opc.idioma;if(opc.cal0===undefined){opc.cal=1;opc.cal0=1;}
  if(MOVIL){if(!opc.tel){opc.tel=1;opc.cal=1;opc.escala=1;}if(localStorage.getItem('claqueta2_viva')){localStorage.removeItem('claqueta2_viva');if(opc.cal>0){opc.cal=0;setTimeout(()=>aviso('El teléfono cerró el juego la última vez. Bajé un poco los detalles; puedes cambiarlo en Ajustes.',7000),9000);}}guardaOpc();localStorage.setItem('claqueta2_viva','1');}
  const viva=v=>{if(!MOVIL)return;v?localStorage.setItem('claqueta2_viva','1'):localStorage.removeItem('claqueta2_viva');};addEventListener('pagehide',()=>viva(0));document.addEventListener('visibilitychange',()=>viva(!document.hidden));
  let n=0;const N=8*2+11+10,b=$('#carga .lin i'),su=()=>{b.style.width=Math.min(100,++n/N*100)+'%';};
  try{R=new THREE.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance',stencil:false});}catch(e){$('#cargaT').textContent=tr('Este navegador no pudo iniciar los gráficos 3D. Prueba con Chrome o Edge actualizados y la aceleración por hardware activada.');return;}
  R.toneMapping=THREE.NoToneMapping;R.outputColorSpace=THREE.LinearSRGBColorSpace;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.info.autoReset=false;J.R=R;escena=new THREE.Scene();Persona.cal=opc.cal;Carro.lim=opc.cal===1&&!MOVIL?CI.NIV[clamp(opc.niv|0,0,5)].car:[22,34,48][opc.cal];cv.addEventListener('webglcontextlost',e=>{e.preventDefault();try{if(J.jugando){posicion();guarda();}}catch(x){}J.pausa=true;UI.ventana('gpu','La imagen se detuvo',[h('p',{text:tr('La tarjeta gráfica se quedó sin memoria o se reinició. Tu partida está guardada.')}),UI.bot(UI.bt('Recargar el juego',()=>location.reload(),'pri'))],{fija:1});});
  const [pb]=await Promise.all([fetch(new URL('../rec/props/props.json',import.meta.url)).then(r=>r.json()),TA.cargaMateriales(R,opc.cal,su),cargaAnims(),cargaCarros(su),document.fonts?document.fonts.load('600 20px "Barlow Condensed"').catch(()=>{}):0]);
  const g=lee();if(g)pon(g);MU.iniciaMundo(escena,pb);CI.iniciaCielo(R,escena);CI.iniciaImagen();EF.iniciaEfectos();CA.iniciaCalle();EN.iniciaEntrada(cv);EN.zona(()=>J.jugando&&!hayVent()&&!J.cine&&!HUD.telAb());
  const pri=[S.look.id,'aurelio','sara','nia','mateo','samuel','mei','carmen','luis','kenji'];await Promise.all([...new Set(pri)].map(i=>plantilla(i).then(()=>{su();}).catch(e=>console.warn(e))));
  MU.VARIOS.push(...['sara','nia','mateo','samuel','mei','carmen','luis','kenji'].filter(q=>q!==S.look.id));
  await hazCuerpo();ES.iniciaEstudio();HUD.iniciaHud();MOD.inicia(J);
  addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;CI.tam();});cam.aspect=innerWidth/innerHeight;
  // la zona de arranque completa antes de mostrar
  const e=MU.sitio.estudio.W(-6,3);teleporta(e[0],e[1],Math.PI*.12);let k=0;while(MU.vive(P.x,P.z,opc.cal,40)&&k++<400){if(MU.listas(P.x,P.z,60))break;await new Promise(r=>setTimeout(r,0));}
  J.listo=true;b.style.width='100%';ultimo=performance.now();requestAnimationFrame(ciclo);await MOD.portada();$('#carga').style.opacity=0;setTimeout(()=>{const q=$('#carga');q&&q.remove();},700);
  // el resto de la gente llega mientras tanto
  (async()=>{for(const i of TODOS)try{await plantilla(i);if(!['aurelio','lola','vega','chepe','flaco','lucia','novia','tito'].includes(i)&&!MU.VARIOS.includes(i)&&i!==S.look.id)MU.VARIOS.push(i);}catch(e){}})();}
// ---------- tiempo del juego: 1 minuto por segundo
let ultimo=0,tG=0;function reloj(dt){if(hayVent()||J.pausa||J.cine||HUD.telAb()&&0)return;const a=S.min;S.min+=dt*J.vel;S.fat=clamp(S.fat+dt*.032*(P.corre?2.2:1),0,100);if(S.beb>0)S.beb=Math.max(0,S.beb-dt*.16);if(S.vida<100&&!P.herido)S.vida=Math.min(100,S.vida+dt*.25);if(a<CIERRA&&S.min>=CIERRA&&S.abierto)ES.cierraE();if(S.min>=1440){S.min-=1440;MOD.nuevoDia();}ev.emit('minuto',dt);tG+=dt;if(tG>25){tG=0;posicion();guarda();}}
export function posicion(){if(MU.arena())return;const c=P.carro,ys=c?suelo(c.x,c.z,c.y+1):P.y;S.pos={x:+P.x.toFixed(2),z:+P.z.toFixed(2),y:+ys.toFixed(2),yaw:+P.yaw.toFixed(2),c:c?1:0};if(c&&c.prop)Object.assign(c.a,{x:c.x,y:ys,z:c.z,r:c.h});}
// ---------- clima
let cl={t:60,n:.25,l:0};export const clima=cl;function tiempo(dt){cl.t-=dt;if(cl.t<=0){const r=Math.random(),tarde=S.min>780&&S.min<1080;cl.l=tarde&&r<.3?rnd(.5,1):0;cl.n=cl.l?1:pick([.1,.2,.3,.45,.7]);cl.t=cl.l?rnd(60,130):rnd(90,240);}C.nublado=lerp(C.nublado,cl.n,dt*.12);C.lluvia=lerp(C.lluvia,HUD.H.lluvia||(cl.n>.9&&C.nublado>.8?cl.l:0),dt*(HUD.H.lluvia?.6:.25));if(HUD.H.lluvia)C.nublado=lerp(C.nublado,1,dt*.8);C.mojado=clamp(C.mojado+(C.lluvia>.1?dt*.05:-dt*.012),C.noche>.6?.35:0,1);}
// ---------- interactuar
/* no se conversa a través de una pared */
const HAB=/^(Hablar|Talk)/,v0=V3(),v1=V3();function tapado(x,z){const d=Math.hypot(x-P.x,z-P.z);if(d<.9)return false;v0.set(P.x,P.y+1.5,P.z);v1.set((x-P.x)/d,0,(z-P.z)/d);return MU.rayo(v0,v1,d)<d-.55;}
let cand=null;const v=V3();function busca(){cand=null;if(P.sinControl||J.cine)return null;if(P.carro){return{txt:Math.abs(P.carro.v)<3?'Bajar':null,fn:baja,tecla:'E',mudo:1};}if(CAM.visor)return null;let m=null,mj=1e9;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);const pon=(q,x,z,r,y)=>{if(!q||!q.txt)return;const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);if(d>r)return;if(y!==undefined&&Math.abs(y-P.y-1)>1.9)return;const f=d>.5?(dx*fx+dz*fz)/d:1;if(f<(d<1?-.3:.25))return;const p=d-f*1.3+(q.p||0);if(p<mj){mj=p;m=q;}};
  for(const a of MU.acciones){const A=ACC[a.id];if(!A)continue;const dx=a.x-P.x,dz=a.z-P.z;if(dx*dx+dz*dz>(a.r+.6)**2)continue;const t=A.txt(a);if(t)pon({txt:t,fn:()=>A.fn(a)},a.x,a.z,a.r+.4,a.y);}
  for(const f of CERCA){const L=f();if(L)for(const q of [].concat(L))if(q&&!(HAB.test(q.txt)&&tapado(q.x,q.z)))pon(q,q.x,q.z,q.r||2,q.y);}
  if(P.item==='cam'||P.item==='gim'||!0){const l=ES.luzCerca();if(l)pon({txt:l.on?'Apagar la luz':'Encender la luz',fn:()=>ES.tocaLuz(l),alt:ES.E.lleva?'Soltar':'Mover',fnF:ES.cargaLuz,p:.4},l.p.x,l.p.z,1.7);}
  for(const[a,c]of mios)pon({txt:'Subir: '+(VH[a.t]?.n||'vehículo'),fn:()=>sube(a,c),p:.9},c.g.position.x,c.g.position.z,c.f.L*.5+1.2,c.g.position.y+1);
  if(!P.asi)for(const a of MU.asientos)a.oc||pon({txt:'Sentarse',fn:()=>{P.asi={...a};P.tp?0:0;},p:1.7},a.x,a.z,1.3,a.y+.6);
  return m;}
function teclas(){if(pulso('Escape')||pulso('KeyP')){if(HUD.telAb())HUD.tel(false);else MOD.pausa();return;}
  if(ES.E.lleva&&(pulso('KeyF')||pulso('KeyE'))){ES.cargaLuz();return;}
  if(cand){if(cand.txt&&pulso('KeyE'))cand.fn();else if(cand.fnF&&pulso('KeyF'))cand.fnF();}
  if(pulso('KeyV')&&!CAM.visor){P.tp=!P.tp;P.dC=0;opc.tp=P.tp;}if(pulso('Tab'))HUD.tel(!HUD.telAb());if(pulso('KeyM'))MOD.mapa();if(pulso('KeyI'))ev.emit('inventario');
  if(!CAM.visor&&!P.carro){for(let i=0;i<9;i++)if(pulso('Digit'+(i+1))){S.sel=i;ev.emit('clicR');}if(M.rueda){let n=S.sel;for(let i=0;i<9;i++){n=(n+Math.sign(M.rueda)+9)%9;if(S.hot[n])break;}S.sel=n;M.rueda=0;}}
  if(P.carro){M.rueda=0;if(pulso('KeyH')||pulso('clic'))ev.emit('bocina',P.ojo);if(pulso('KeyL'))P.carro.luz=!P.carro.luz;if(pulso('KeyF'))MOD.viaje();}
  else if(P.item==='cam'||P.item==='gim'){if(pulso('clic')){if(MOD.toma('clic')){}else if(CAM.visor||tac.on){if(!ES.fotoEstudio())MOD.fotoLibre();}else aviso('Clic derecho para mirar por la cámara.',1800);}if(pulso('sueltaI'))MOD.toma('suelta');}
  else if(P.item==='pis'||P.item==='rev'){if(pulso('clic'))ev.emit('dispara');if(pulso('KeyR'))ev.emit('recarga');}else if(P.item==='mic'||P.item==='dron'){if(pulso('clic')&&!MOD.toma('clic')&&CAM.dron)MOD.fotoLibre();if(pulso('sueltaI'))MOD.toma('suelta');}else if(pulso('clic'))ev.emit('mano');}
// ---------- cuadro
let hAnt=-1,tM=0,sF=0,nF=0;let sal=0,verF=null;function ciclo(t){requestAnimationFrame(ciclo);if(EN.deLado()){ultimo=t;EN.limpiaPulsos();return;}if(window.claquetaPC&&!document.hasFocus()&&++sal%4){return;}ritmo(t-ultimo,t);J.real=lerp(J.real||16,Math.min(200,t-ultimo),.06);paso(Math.min(.05,(t-ultimo)/1000),t);}
export function paso(dt,t){ultimo=t;if(dt<=0)dt=.001;J.fps=lerp(J.fps,1/dt,.04);J.t+=dt;R.info.reset();EN.leePad(dt);const jug=J.jugando&&!J.pausa;
  if(J.cine){MOD.cine(dt);}else if(jug&&!hayVent()){EN.bordes(dt);if(!HUD.telAb()){cand=busca();teclas();if(tac.on){const c=P.carro,it=P.item,tm=HUD.H.toma();EN.botones(c?'carro'+(c.tipo==='heli'?' heli':''):(CAM.dron?'visor dron':/pis|rev/.test(it)?'arma':/cam|gim|dron/.test(it||'')?(CAM.visor?'visor':'pie'):'nada')+(tm&&tm.video?' video':'')+(cand&&cand.fnF||ES.E.lleva?' f':''),tr);}}else{if(pulso('Tab')||pulso('Escape'))HUD.tel(false);M.dx=M.dy=0;}tickJugador(dt);KM.tickCamara(dt);HUD.prom(cand);}else{M.dx=M.dy=0;EN.limpiaPulsos();if(J.jugando){P.sinControl=true;tickJugador(J.pausa?0.0001:dt);P.sinControl=false;}else MOD.camPortada(dt);HUD.prom(null);if(CAM.visor)KM.saleVisor();}
  if(!J.pausa){reloj(dt);tiempo(dt);const q=J.cine||hayVent()?dt*.6:dt;CA.tickCalle(q,cam,{pocos:(J.cine?.6:1)*(CI.ni()?.ge??1)});ES.tickEstudio(jug&&!hayVent()?dt:J.jugando?dt*.0+.0001:dt);if(J.jugando||J.cine)MOD.tick(dt,jug&&!hayVent());}
  MU.vive(cam.position.x,cam.position.z,opc.cal,P.carro&&Math.abs(P.carro.v)>8?5:3);tM-=dt;if(tM<0){tM=.4;sincMios();}
  // luz
  const d=MU.adentro(cam.position.x,cam.position.z,cam.position.y);C.dentro=clamp(C.dentro+((d?1:0)-C.dentro)*Math.min(1,dt*3.5));const hh=(J.horaCine??S.min/60)%24;CI.ponHora(hh,cam,dt,Math.abs(hh-hAnt)>1);hAnt=hh;CI.reparteLuces(dt,cam);const ex=lerp(lerp(1.9,2.7,C.noche),2.3,C.dentro)*(1+C.nublado*.25*(1-C.noche));KM.ponExp(ex);if(!CAM.visor){IM.exp=lerp(IM.exp||ex,ex*(J.expo||1),Math.min(1,dt*3));IM.grano=.014;}IM.sat=1.05;
  if(CAM.neg>0){CAM.neg-=dt;IM.fundido=1;}else if(!J.cine)IM.fundido=0;IM.desa=P.mareo||(S.beb>45?(S.beb-45)*.00012:0);MU.reparteCopias(dt,cam.position.x,cam.position.z,-Math.sin(P.yaw),-Math.cos(P.yaw));EF.tickEfectos(dt,cam,C.dentro>.5);tickCesped(cam);if(!J.pausa)tickVida(dt,cam);
  if(J.mesa){J.mesa.tick(dt);}else if(J.vitrina){const V=J.vitrina;V.tick(dt);R.setRenderTarget(null);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.outputColorSpace=THREE.SRGBColorSpace;R.render(V.sc,V.cm);R.toneMapping=THREE.NoToneMapping;R.outputColorSpace=THREE.LinearSRGBColorSpace;}else if(!J.sinPinta)CI.pinta(cam);if(!J.sinPinta)KM.trasPinta(cv);sF+=dt;if(sF>.12){sF=0;HUD.refresca(J);if(opc.verFps||verF){verF=verF||document.body.appendChild(h('div',{id:'fps'}));verF.style.display=opc.verFps?'block':'none';verF.textContent=Math.round(1000/(J.real||16))+' fps';}}
  // si va lento, baja la resolución sola (teléfono; la compu usa ritmo())
  if((MOVIL||opc.cal<1)&&J.jugando&&!opc.fija&&(nF+=dt)>4){nF=0;if(J.fps<33&&(opc.escala||1)>(MOVIL?.75:.6)){opc.escala=Math.max(MOVIL?.75:.6,(opc.escala||1)-(J.fps<22?.2:.1));CI.tam();}else if(J.fps>57&&(opc.escala||1)<1){opc.escala=Math.min(1,(opc.escala||1)+.05);CI.tam();}}}
// en la compu: mide los cuadros de verdad y sube o baja un escalón de detalle
const rt_=[];let rT=0,bien=0,baj=0;const tope={};
J.ponNiv=n=>ponNiv(n);export function ponNiv(n){n=clamp(n,0,5);if(n===(opc.niv|0))return;opc.niv=n;Carro.lim=CI.NIV[n].car;CI.sombras();CI.tam();rT=-1.5;rt_.length=0;guardaOpc();}
function ritmo(ms,t){if(MOVIL||opc.cal<1||opc.fija||!J.jugando||J.pausa||J.mide||document.hidden||ms>1500)return;rT+=ms/1000;if(rT<0)return;rt_.push(ms);if(rT<2.5)return;rt_.sort((a,b)=>a-b);const m=rt_[rt_.length>>1],p=rt_[rt_.length*.9|0];rT=0;rt_.length=0;J.ms=m;const n=opc.niv|0;
  if(m>20.5||p>30&&m>17.5){bien=0;if(n<5&&++baj>=2){baj=0;tope[n]=t+(t-(ritmo.sub||-1e9)<40000?9e5:12e4);ponNiv(n+(m>34?2:1));}}else{baj=0;if(m<17.6&&p<21){bien+=2.5;if(bien>25&&n>0&&!(tope[n-1]>t)){bien=0;ritmo.sub=t;ponNiv(n-1);}}else bien=0;}}
ev.on('usa',()=>{if(cand&&cand.txt)cand.fn();});J.paso=paso;addEventListener('beforeunload',()=>{if(J.jugando){posicion();guarda();}});document.addEventListener('visibilitychange',()=>{if(document.hidden&&J.jugando){posicion();guarda();}});
arranca().catch(e=>{console.error(e);const q=$('#cargaT');if(q)q.textContent=tr('No se pudo cargar el juego')+': '+e.message;});
