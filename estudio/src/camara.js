// La cámara de verdad: focal, diafragma, obturación, ISO, ND, enfoque, y una sola forma de calificar una toma.
import {cuadro} from './grabar.js';
import {THREE,clamp,lerp,rnd,$,h,ev,opc,V3,suave} from './base.js';
import {T,M,pulso,tac,eje} from './entrada.js';
import {S,G_,guarda} from './estado.js';
import {P,cam,objeto} from './jugador.js';
import {IM,C} from './cielo.js';
import {rayo,suelo,adentro} from './mundo.js';
import {peat,actores,fijos} from './calle.js';
import {dronMod,matPant} from './equipo.js';
import * as MU from './mundo.js';
import {tr} from './idioma.js';
import {H} from './acciones.js';
export const FS=[1.4,1.8,2,2.8,4,5.6,8,11,16],ISO=[100,200,400,800,1600,3200,6400,12800,25600],SH=[30,48,60,125,250,500,1000,2000,4000],ND=[0,2,4,6],WB=[3200,4300,5600,6500];
const LEN=[[26,52],[24,85],[24,120],[18,150],[16,200]],FMIN=[2.8,1.8,1.8,1.4,1.4];
export const CAM={visor:false,sel:0,rec:false,tRec:0,foco:4,focoV:4,dif:0,evE:12,ob:null,ev:null,gris:0,gx:0,gy:0,dron:null,extra:0,cb:null,modo:'foto'};
export const sujetos=new Set();const v=V3(),v2=V3(),v3=V3();
export const lim=()=>LEN[G_('lentes')],cs=()=>S.cs;
export const evCam=()=>Math.log2(cs().f*cs().f*cs().sh)-Math.log2(cs().iso/100)+cs().nd;
export let evSet=()=>null;export const ponEvSet=f=>evSet=f;   // luz del set del estudio
export function evEscena(p){const d=adentro(p.x,p.z,p.y);if(d){const q=evSet(p,d);if(q!==null)return q;return 7.2+(1-C.noche)*1.3;}let e=C.evF;if(C.noche>.3)e=Math.max(e,4.4);return e;}
// la luz del ambiente, sin las luces del set: es la que corresponde a la exposición normal de la imagen
function evAmb(p){const d=adentro(p.x,p.z,p.y);if(d)return evSet(p,d)!==null?6.6:7.2+(1-C.noche)*1.3;return C.noche>.3?Math.max(C.evF,4.4):C.evF;}
// caja del sujeto en pantalla
export function sujetoDe(per,n){return{n:n||per.id,per,alto:per.alto,r:.3,get p(){return per.g.position;}};}
const enF=(p)=>{v.copy(p).project(cam);return v;};
export function mide(s){const p=s.p,al=s.alto||1.7,sen=s.per&&/sentad|escribe|maneja/.test(s.per.cl)?.72:1,H=al*sen,ojo=s.per?H*.925:H*.6;v2.set(p.x,p.y+ojo,p.z);const d=v2.distanceTo(cam.position);const a=enF(v3.set(p.x,p.y,p.z)).clone(),b=enF(v3.set(p.x,p.y+H,p.z)).clone(),c=enF(v2).clone(),m=enF(v3.set(p.x,p.y+H*.5,p.z)).clone();return{d,f:Math.abs(b.y-a.y)/2,c,m,pie:a.y,cab:b.y,atras:c.z>1||c.z<-1,H};}
export const PLN={gen:'Plano general',med:'Plano medio',cerrado:'Primer plano',dial:'Toma con diálogo',mov:'Toma en movimiento',aereo:'Toma aérea',foto:'Foto'};
// tipo: gen med cerrado dial mov aereo foto. Devuelve calificación 0..1 y qué falta
export function evalua(s,tipo='foto',o={}){const q=mide(s),per=!!s.per,t=[],tol=.30+.035*G_('camara')+.03*G_('lentes');let enc,tam=1,plano;
  if(q.atras)return{q:0,enc:0,d:q.d,tips:['El sujeto está detrás de ti'],plano:'—',atras:1};
  plano=per?(q.f<.95?'gen':q.f<2.7?'med':'cerrado'):(q.f<.75?'gen':q.f<1.35?'med':'cerrado');
  const R={gen:per?[.13,.92]:[.12,1.0],med:per?[.95,2.8]:[.42,1.5],cerrado:per?[2.2,7]:[.85,4],dial:per?[.8,4.2]:[.4,2],mov:per?[.3,2.6]:[.2,1.6],aereo:[.01,.6],foto:per?[.35,5]:[.2,3]}[tipo];
  if(q.f<R[0]){tam=clamp(1-(R[0]-q.f)/R[0]*1.6);if(tam<=.88)t.push(tipo==='gen'||tipo==='aereo'?'Acércate un poco: el sujeto se ve muy pequeño':cs().foc>=lim()[1]*.97?'Camina hacia el sujeto: el lente ya no da más zoom':cs().foc>lim()[0]*1.6?'Acércate un paso más':'Acércate caminando o usa más zoom');}else if(q.f>R[1]){tam=clamp(1-(q.f-R[1])/R[1]*1.6);if(tam<=.88)t.push(tipo==='gen'?'Aléjate o abre el lente: tiene que verse completo':'Aléjate un poco o abre el lente');}
  const c=tipo==='gen'||tipo==='aereo'?q.m:q.c,as=cam.aspect/1.5;const x=c.x*as;const cand=[[0,tipo==='cerrado'?.12:0],[-.333,.2],[.333,.2],[0,.25]];let e=9;for(const[a,b]of cand)e=Math.min(e,Math.hypot(x-a,(c.y-b)*.9));enc=e<tol*.45?1:clamp(1-(e-tol*.45)/(tol*1.25));if(enc<.6){const dx=x,dy=c.y;t.push(Math.abs(dx)>Math.abs(dy)?(dx>0?'Gira a la derecha':'Gira a la izquierda'):(dy>0?'Sube la cámara':'Baja la cámara'));}
  // obstáculos
  v2.set(s.p.x,s.p.y+q.H*(per?.85:.55),s.p.z);v3.copy(v2).sub(cam.position);const D=v3.length();v3.normalize();let tapa=1;const libreD=rayo(cam.position,v3,D);if(libreD<D-(s.r||.3)-(per?.6:1.3)){tapa=.25;t.push('Algo tapa al sujeto: muévete');}
  let esp=1;if(per&&s.per.g&&['med','cerrado','dial'].includes(tipo)){const r=s.per.g.rotation.y,dx=cam.position.x-s.p.x,dz=cam.position.z-s.p.z,k=(Math.sin(r)*dx+Math.cos(r)*dz)/(Math.hypot(dx,dz)+.01);if(k<-.3){esp=.45;t.unshift('Está de espaldas: da la vuelta para verle la cara');}}
  // exposición, foco y firmeza
  const dif=evEscena(s.luz||s.p)-evCam();const ex=clamp(1.12-Math.abs(dif)/2.6);if(Math.abs(dif)>.9)t.push(dif>0?'Está quemada: cierra el diafragma, baja el ISO o pon ND':'Está oscura: abre el diafragma o sube el ISO');
  const coc=cocDe(q.d);const fo=clamp(1.15-coc/.0045);if(fo<.6)t.push('Fuera de foco: apunta al sujeto y espera al enfoque');
  let mo=1;const vid=tipo!=='foto';if(vid&&(cs().sh<40||cs().sh>140)){mo=.82;t.push('Para video usa obturación cerca de 1/48');}if(!vid&&cs().sh<cs().foc*.7&&!cs().auto){mo=.8;t.push('Obturación lenta: puede salir movida');}
  const es=clamp(1.1-CAM.gris*(vid?1.4:.6));if(es<.6)t.push('Mueve la cámara más suave');
  const ru=clamp(1.05-Math.max(0,Math.log2(cs().iso/400)-G_('camara')*.8)*.09),eq=.80+.035*G_('camara')+.025*G_('lentes');
  let r=Math.pow(enc,.8)*tam*tapa*(.35+.65*ex)*(.4+.6*fo)*mo*(.5+.5*es)*ru*eq*esp*(cs().auto?.96:1)*(o.luz??1);r=clamp(r*1.04);if(fo<.6||enc<.55)r=Math.min(r,.6);/* sin foco o mal encuadrada, nunca es «Buena» */
  return{q:r,enc,tam,tapa,ex,fo,es,d:q.d,dif,plano,tips:t,m:q};}
export function cocDe(z){const f=cs().foc,N=cs().f*(G_('camara')===0?5:G_('camara')===1?1.5:1),s=Math.max(.3,CAM.focoV)*1000;return f*f/(N*(s-f))*Math.abs(z-CAM.focoV)/Math.max(.05,z)/24;}
// qué hay en el centro, para enfocar
function alFrente(){let m=null,mj=1e9;const L=[...actores].concat(peat.map(o=>o.p),[...fijos.values()].map(o=>o.p));for(const p of L){if(!p.g.visible||p===P.per)continue;const q=p.g.position,al=p.alto*(/sentad|escribe|maneja/.test(p.cl)?.72:1);enF(v3.set(q.x,q.y+al,q.z));if(v.z>1)continue;const cy=v.y,cx=v.x*cam.aspect;enF(v3.set(q.x,q.y+al*.12,q.z));const f=(cy-v.y)/2;if(f<=.03||Math.abs(cx)>f*.42+.05||cy<-.12*f-.05||v.y>.1*f+.03)continue;const d=v3.distanceTo(cam.position)+Math.abs(cx)*2;if(d<mj){mj=d;m=p;}}return m;}
// lo que pide la toma tiene prioridad: si está cerca del centro y nada lo tapa, se enfoca eso y no lo que haya detrás
function alSujeto(){const t=H.toma&&H.toma()||H.set&&H.set(),s=t&&t.suj;if(!s)return null;const p=s.p,al=(s.alto||1.7)*(s.per&&/sentad|escribe|maneja/.test(s.per.cl)?.72:1),oj=al*(s.per?.925:.6),d=v3.set(p.x,p.y+oj,p.z).distanceTo(cam.position);if(d>90)return null;enF(v3);if(v.z>1)return null;const m=al/2/Math.max(.3,d)/Math.tan(cam.fov*Math.PI/360);if(Math.abs(v.x)*cam.aspect>Math.max(.42,m*.8)||Math.abs(v.y)>Math.max(.5,m*1.1))return null;v3.set(p.x,p.y+oj,p.z).sub(cam.position).normalize();if(rayo(cam.position,v3,d)<d-(s.r||.3)-(s.per?.6:1.3))return null;return[d,s.per||null,s];}
export function enfocaA(){const q=alSujeto();if(q)return q;const p=alFrente();cam.getWorldDirection(v2);if(p){p.cabeza(v3);const d=v3.distanceTo(cam.position);if(d<rayo(cam.position,v2.copy(v3).sub(cam.position).normalize(),d)+.6)return[d,p];}cam.getWorldDirection(v2);let d=rayo(cam.position,v2,80);if(v2.y<-.02){const y=suelo(cam.position.x,cam.position.z,cam.position.y);d=Math.min(d,(cam.position.y-y)/-v2.y);}return[Math.max(.4,d),null];}
export function autoexp(vid){const c=cs(),e=CAM.evE;if(vid)c.sh=48;let nd=c.nd,f=c.f,iso;const mn=FMIN[G_('lentes')];f=Math.max(mn,vid?2.8:Math.max(2.8,mn));if(!vid)c.sh=125;const calc=()=>Math.log2(f*f*c.sh)+nd-e;nd=0;iso=100*Math.pow(2,calc());while(iso<70&&nd<6&&vid){nd+=2;iso=100*Math.pow(2,calc());}while(iso<70&&f<16){f=FS[Math.min(FS.length-1,FS.indexOf(f)+1)]||16;iso=100*Math.pow(2,calc());if(!vid&&iso<70&&c.sh<4000){c.sh=SH[Math.min(SH.length-1,SH.indexOf(c.sh)+1)];iso=100*Math.pow(2,calc());}}c.f=f;c.nd=nd;c.iso=ISO.reduce((a,b)=>Math.abs(Math.log2(b/iso))<Math.abs(Math.log2(a/iso))?b:a);}
const KEY=['foc','foco','f','sh','iso','nd','wb'],NOM={foc:'Lente',foco:'Foco',f:'Diafragma',sh:'Obturación',iso:'ISO',nd:'ND',wb:'Color'};
const mts=d=>d<10?d.toFixed(1)+' m':d<60?Math.round(d)+' m':'∞';
// foco manual: la rueda lo mueve y T lo pasa, suave, a lo que esté en el centro
export const manF=()=>cs().af===false;export function cambiaF(){const c=cs();c.af=c.af===false;CAM.pull=null;if(c.af===false){CAM.sel=KEY.indexOf('foco');CAM.mF=CAM.focoV;}ev.emit('aviso',c.af===false?(tac.on?'Foco manual: − y + lo mueven. Toca «Foco» otra vez para volver al automático.':'Foco manual: la rueda lo mueve, T lo pasa a lo que esté en el centro y Z vuelve al automático.'):'Foco automático',c.af===false?4200:1400);}
export function pasaF(){const c=cs();if(c.af!==false){c.af=false;CAM.sel=KEY.indexOf('foco');CAM.mF=CAM.focoV;}const d=enfocaA()[0];CAM.pull={a:CAM.mF??CAM.focoV,b:d,t:0,d:CAM.velF||1.1};ev.emit('clicR');}
export const txtC=k=>k==='foco'?(manF()?'M · ':'A · ')+mts(CAM.focoV):k==='foc'?Math.round(cs().foc)+' mm':k==='f'?'f/'+cs().f:k==='sh'?'1/'+cs().sh:k==='iso'?String(cs().iso):k==='nd'?(cs().nd?'ND'+Math.pow(2,cs().nd):'no'):cs().wb+' K';
export function ajusta(k,d){const c=cs();if(k==='foco'){if(c.af!==false){c.af=false;CAM.mF=CAM.focoV;}CAM.pull=null;CAM.mT=clamp((CAM.mT??CAM.mF??CAM.focoV)*Math.pow(1.075,-d),.35,90);return;}if(k==='foc'){const[a,b]=lim();c.foc=clamp(c.foc*Math.pow(1.09,-d),a,b);return;}c.auto=false;const L={f:FS.filter(x=>x>=FMIN[G_('lentes')]),sh:SH,iso:ISO.slice(0,6+G_('camara')),nd:ND,wb:WB}[k];let i=L.indexOf(c[k]);if(i<0)i=0;c[k]=L[clamp(i+(k==='f'||k==='sh'?-d:-d),0,L.length-1)];ev.emit('clicR');}
const nodos=()=>{const z=$('#visor');if(z.firstChild)return;z.append(h('div',{class:'mar'}),h('div',{class:'ter'}),h('div',{class:'arr'},h('span',{class:'rec'}),h('span',{class:'mid'}),h('span',{class:'bat'})),h('div',{class:'afo'}),h('div',{class:'exp'},h('i')),h('div',{class:'aba'},KEY.map((k,i)=>h('div',{'data-k':k,onclick:()=>{if(k==='foco'&&(CAM.sel===i||tac.on))cambiaF();CAM.sel=i;}},tr(NOM[k]),h('b')))),h('div',{class:'aud'},h('i'),h('i')),h('canvas',{class:'hist',width:120,height:46}));};
export function entraVisor(){if(CAM.visor)return;nodos();CAM.visor=P.visor=true;$('#visor').classList.add('on');$('#mira').style.display='none';IM.dof=opc.cal>=0?1:0;ev.emit('visor',true);}
export function saleVisor(){if(!CAM.visor)return;/* la foto se toma en el próximo cuadro: si sueltas el visor antes, saldrían tus manos */if(pide&&performance.now()-pide.t0<150)return;if(CAM.rec)ev.emit('cortaV');/* soltar el visor corta y guarda la toma */CAM.visor=P.visor=false;CAM.rec=false;P.fovF=null;$('#visor').classList.remove('on');$('#mira').style.display='';IM.dof=0;IM.ruido=0;IM.temp=0;IM.desa=0;ev.emit('visor',false);}
let oy=0,op=0,hT=0;export let expBase=1;export const ponExp=e=>expBase=e;
export function tickCamara(dt){const it=P.item,cn=it==='cam'||it==='gim';const quiere=(cn&&P.apunta||CAM.dron)&&!P.sinControl;if(it==='dron'&&!CAM.dron&&pulso('clicD')&&!P.sinControl)lanza();else if(CAM.dron&&(it!=='dron'||pulso('clicD')||P.carro||P.sinControl))recoge();if(quiere||CAM.dron)entraVisor();else saleVisor();
  if(CAM.dron)vuela(dt);
  const w=angV(dt);CAM.gris=lerp(CAM.gris,w,Math.min(1,dt*6));if(!CAM.visor){if(!matPant.map)matPant.color.setHex(0x26343c);return;}
  const c=cs(),[a,b]=lim();if(c.af===false&&CAM.mF===undefined)CAM.mF=CAM.focoV;c.foc=clamp(c.foc,a,b);if(M.rueda){ajusta(KEY[CAM.sel],M.rueda);M.rueda=0;}if(pulso('KeyQ'))CAM.sel=(CAM.sel+KEY.length-1)%KEY.length;if(pulso('KeyR')&&!CAM.sinR)CAM.sel=(CAM.sel+1)%KEY.length;if(pulso('KeyZ'))cambiaF();if(pulso('KeyT'))pasaF();if(pulso('KeyX')){c.auto=!c.auto;ev.emit('aviso',c.auto?'Exposición automática':'Exposición manual',1400);}
  const fov=2*Math.atan(12/c.foc)*180/Math.PI/(CAM.dron?1:1);P.fovF=lerp(P.fovF||cam.fov,fov,Math.min(1,dt*14));
  const[d,p,sj]=enfocaA();CAM.ob=p;CAM.foco=d;if(c.af===false){if(CAM.pull){const q=CAM.pull;q.t+=dt/q.d;const k=suave(0,1,Math.min(1,q.t));CAM.mF=Math.exp(lerp(Math.log(q.a),Math.log(q.b),k));CAM.mT=CAM.mF;if(q.t>=1)CAM.pull=null;}else if(CAM.mT!==undefined)CAM.mF=lerp(CAM.mF,CAM.mT,Math.min(1,dt*9));CAM.focoV=CAM.mF??CAM.focoV;}else{CAM.focoV=lerp(CAM.focoV,d,Math.min(1,dt*(3+G_('camara')*1.6)));if(Math.abs(CAM.focoV-d)<.02)CAM.focoV=d;}
  cam.getWorldDirection(v2);v3.copy(cam.position).addScaledVector(v2,Math.min(d,6));if(sj)v3.copy(sj.luz||sj.p);else if(p)v3.copy(p.g.position).y+=1;CAM.evE=lerp(CAM.evE,evEscena(v3),Math.min(1,dt*4));if(c.auto)autoexp(CAM.modo!=='foto'||it==='gim'||!!CAM.dron);CAM.dif=CAM.evE-evCam();
  IM.exp=expBase*Math.pow(2,clamp(evAmb(v3)-evCam(),-7,7)*.85);IM.foco=CAM.focoV;IM.apertura=c.foc*c.foc/(c.f*(G_('camara')===0?5:G_('camara')===1?1.5:1)*(CAM.focoV*1000-c.foc))/24;IM.ruido=clamp((Math.log2(c.iso/800)-G_('camara')*.7)*.018,0,.12);IM.temp=clamp((c.wb-(C.dentro>.5?4300:C.noche>.5?4300:5600))/2600,-1,1);
  // pulso de la mano
  const g=it==='gim'?.12:CAM.dron?.08:1,am=.00055*g*(1+P.v*1.6)*Math.min(3,c.foc/35)*(P.agK>.5?.55:1)*(opc.movs?1:.4),t=performance.now()/1000;P.yaw+=(Math.sin(t*1.7)+Math.sin(t*3.1+1)*.6)*am*dt*22;P.pitch+=(Math.cos(t*1.3)+Math.sin(t*2.7)*.6)*am*dt*22;
  hud(dt);}
function angV(dt){const w=(Math.abs(Math.atan2(Math.sin(P.yaw-oy),Math.cos(P.yaw-oy)))+Math.abs(P.pitch-op))/Math.max(dt,.001);oy=P.yaw;op=P.pitch;return w*Math.min(3,cs().foc/35);}
function hud(dt){const z=$('#visor'),c=cs(),r=z.querySelector('.rec');const seg=CAM.tRec,p=n=>String(n|0).padStart(2,'0');r.textContent=CAM.rec?p(seg/60)+':'+p(seg%60)+':'+p(seg%1*24):CAM.modo==='foto'?'FOTO':'LISTO';r.classList.toggle('on',CAM.rec);z.querySelector('.mid').textContent=(CAM.modo==='foto'?'':c.fps+' p')+(c.auto?'  EXP AUTO':'  EXP M');z.querySelector('.bat').textContent=CAM.dron?Math.round(Math.hypot(CAM.dron.x-P.x,CAM.dron.z-P.z))+' m · '+Math.round(CAM.dron.y-P.y)+' m':'86 %';
  z.querySelectorAll('.aba div').forEach((e,i)=>{e.classList.toggle('a',i===CAM.sel);e.lastChild.textContent=txtC(KEY[i]);});z.querySelector('.exp i').style.left=50+clamp(CAM.dif,-3,3)*16+'%';z.querySelector('.exp i').style.background=Math.abs(CAM.dif)>.9?'var(--rec)':'var(--hue)';
  const f=z.querySelector('.afo');if(CAM.ob){CAM.ob.cabeza(v3);enF(v3);const s=clamp(.24/Math.tan(cam.fov*Math.PI/360)/v3.distanceTo(cam.position)*innerHeight*.5,26,innerHeight*.7);f.style.cssText=`left:${(v.x+1)*50}%;top:${(1-v.y)*50}%;width:${s}px;height:${s*1.15}px`;}else f.style.cssText='left:50%;top:50%;width:64px;height:44px';f.classList.toggle('ok',Math.abs(CAM.focoV-CAM.foco)<CAM.foco*.05);
  const au=z.querySelector('.aud');au.style.display=S.hot.includes('mic')&&CAM.modo!=='foto'?'block':'none';if(au.style.display==='block')au.querySelectorAll('i').forEach(e=>e.style.setProperty('--n',clamp(20+Math.random()*30+(CAM.ob&&CAM.ob.hab>0?38:0),5,96)+'%'));
  hT-=dt;if(hT<0){hT=.4;const k=z.querySelector('.hist').getContext('2d');k.clearRect(0,0,120,46);k.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<60;i++){const x=(i/60-.5)*6-CAM.dif*.8;k.fillRect(i*2,46,1.6,-(Math.exp(-x*x*.5)*34+Math.exp(-Math.pow(x+1.6,2)*2)*14+Math.random()*3));}}}
// ---------- dron
function lanza(){const m=dronMod(G_('dron'));const s=-Math.sin(P.yaw),k=-Math.cos(P.yaw);const d=CAM.dron={m,x:P.x+s*1.4,y:P.y+1.6,z:P.z+k*1.4,vx:0,vy:1.5,vz:0};MU.escena.add(m);P.dron=d;CAM.sel=0;ev.emit('dron',true);ev.emit('aviso','Dron en el aire: WASD mover · Espacio subir · C bajar · clic derecho regresar',4200);}
export function recoge(){if(!CAM.dron)return;MU.escena.remove(CAM.dron.m);CAM.dron=null;P.dron=null;ev.emit('dron',false);}
function vuela(dt){const d=CAM.dron,[ex,ey]=eje(),s=Math.sin(P.yaw),k=Math.cos(P.yaw),sp=S.gear.dron>1?15:10,up=(T.Space?1:0)-(T.KeyC||T.ControlLeft?1:0);const f=Math.min(1,dt*1.8);d.vx+=((ex*k+ey*s)*sp-d.vx)*f;d.vz+=((-ex*s+ey*k)*sp-d.vz)*f;d.vy+=(up*5-d.vy)*f;const n={x:d.x+d.vx*dt,z:d.z+d.vz*dt};if(MU.resuelve(n,.35,d.y-.2,.5,0)){d.vx*=.2;d.vz*=.2;}const R=G_('dron')>1?160:95,q=Math.hypot(n.x-P.x,n.z-P.z);if(q<R){d.x=n.x;d.z=n.z;}else{d.vx=d.vz=0;}d.y=clamp(d.y+d.vy*dt,suelo(d.x,d.z,d.y)+.6,P.y+70);d.m.position.set(d.x,d.y,d.z);d.m.rotation.set(clamp(d.vz*.02,-.3,.3),P.yaw,0);d.m.userData.he.forEach(e=>e.rotation.y+=dt*60);cam.position.set(d.x,d.y-.12,d.z);d.m.visible=false;cam.updateMatrixWorld();cam.fr.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));}
// ---------- captura de la imagen ya terminada
let pide=null;export function captura(w,hh,cb,q=.72){pide={w,hh,cb,q,t0:performance.now()};}
export function trasPinta(cv){cuadro(cv);if(!pide)return;const{w,hh,cb,q}=pide;pide=null;const c=document.createElement('canvas');c.width=w;c.height=hh;const a=cv.width/cv.height,b=w/hh;let sx=0,sy=0,sw=cv.width,sh=cv.height;if(a>b){sw=sh*b;sx=(cv.width-sw)/2;}else{sh=sw/b;sy=(cv.height-sh)/2;}c.getContext('2d').drawImage(cv,sx,sy,sw,sh,0,0,w,hh);cb(c.toDataURL('image/jpeg',q));}
export function guardaFoto(u,t,q){S.fotos.unshift({u,t,q,d:S.dia});if(S.fotos.length>24)S.fotos.length=24;}
export function disparo(cb){ev.emit('obturador');captura(480,320,u=>{CAM.neg=.09;cb(u);});}
